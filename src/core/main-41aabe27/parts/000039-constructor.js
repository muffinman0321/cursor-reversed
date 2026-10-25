constructor(t, n = Object.create(null)) {
          this.path = t, this.options = n, this.scanEpoch = 0, this.scanChildKills = new Set(), this.heavyInProcessScanTail = Promise.resolve(), this.closed = !1, this.rewriting = !1, this.lastCursorKVKeys = [], this.statsQueryCount = 0, this.statsTotalTimeMs = 0, this.statsMaxTimeMs = 0, this.statsTimingBuckets = [0, 0, 0, 0, 0, 0, 0], this.name = kt(this.path), this.logger = new IW(n.logging), this.whenConnected = this.connect(this.path);
        }
        get onDidChangeItemsExternal() {
          return O.None;
        }
        classifySQL(t) {
          const n = t.trim().replace(/\s+/g, " ").toLowerCase();
          return n === "begin transaction" ? "transaction_begin" : n === "end transaction" || n === "commit" ? "transaction_end" : n.startsWith("pragma incremental_vacuum") ? "pragma_incremental_vacuum" : n === "vacuum" ? "vacuum" : n.startsWith("pragma ") ? "pragma" : n.startsWith("create table") ? "create_table" : n.includes("cursordiskkv") ? n.startsWith("select key") && n.includes("where key >= ? and key < ?") ? "cursor_kv_prefix_scan" : n.startsWith("select") ? "cursor_kv_get" : n.startsWith("insert") ? "cursor_kv_upsert" : n.startsWith("delete") ? n.includes("where key >= ? and key < ?") || n.includes("where key like ? || '%'") ? "cursor_kv_prefix_delete" : n === "delete from cursordiskkv" ? "cursor_kv_clear_all" : "cursor_kv_delete" : "cursor_kv_other" : n.includes("itemtable") ? n.startsWith("select") ? "item_table_load" : n.startsWith("insert") ? "item_table_upsert" : n.startsWith("delete") ? "item_table_delete" : "item_table_other" : "other";
        }
        trackCursorKVKey(t) {
          this.lastCursorKVKeys.push(t), this.lastCursorKVKeys.length > Tt.MAX_LAST_CURSOR_KV_KEYS && this.lastCursorKVKeys.shift();
        }
        isAsciiString(t) {
          for (let n = 0; n < t.length; n++) if (t.charCodeAt(n) > 127) return !1;
          return !0;
        }
        collectionSchema(t) {
          const n = Ek[t];
          if (!n) throw new Error(`[storage ${this.name}] unknown collection: ${t}`);
          return n;
        }
        collectionInsertSQL(t, n) {
          const r = [n.pkColumn, ...n.columns.map(a => a.name), "value"],
            s = r.map(() => "?").join(", "),
            i = [...n.columns.map(a => a.name), "value"].map(a => `${a} = excluded.${a}`).join(", ");
          return `INSERT INTO ${t} (${r.join(", ")}) VALUES (${s}) ON CONFLICT(${n.pkColumn}) DO UPDATE SET ${i}`;
        }
        collectionRowParams(t, n) {
          return [n.pk, ...t.columns.map(r => n.columns[r.name] ?? null), n.value];
        }
        collectionPrefers(t, n, r) {
          if (t.conflictStrategy === "stickyArchiveRecency") try {
            return SW(JSON.parse(n), JSON.parse(r));
          } catch {
            return !0;
          }
          return !0;
        }
        async collectionBulkInsert(t, n) {
          if (n.length === 0) return;
          const r = this.collectionSchema(t),
            s = await this.whenConnected,
            i = this.collectionInsertSQL(t, r);
          try {
            await this.transaction(s, () => {
              for (const a of n) s.db.run(i, this.collectionRowParams(r, a));
            });
          } catch (a) {
            throw this.logger.error(`[storage ${this.name}] collectionBulkInsert(${t}): ${a}`), a;
          }
        }
        async collectionUpsertIfPreferred(t, n) {
          const r = [];
          if (n.length === 0) return {
            applied: 0,
            rejected: r
          };
          const s = this.collectionSchema(t),
            i = await this.whenConnected,
            a = `SELECT value FROM ${t} WHERE ${s.pkColumn} = ?`,
            o = [];
          for (const l of n) {
            const d = await this.getParams(i, a, [l.pk]);
            !d || typeof d.value != "string" || this.collectionPrefers(s, l.value, d.value) ? o.push(l) : r.push(l.pk);
          }
          if (o.length > 0) {
            const l = this.collectionInsertSQL(t, s);
            try {
              await this.transaction(i, () => {
                for (const d of o) i.db.run(l, this.collectionRowParams(s, d));
              });
            } catch (d) {
              throw this.logger.error(`[storage ${this.name}] collectionUpsertIfPreferred(${t}): ${d}`), d;
            }
          }
          return {
            applied: o.length,
            rejected: r
          };
        }
        async collectionDeleteMany(t, n) {
          if (n.length === 0) return;
          const r = this.collectionSchema(t),
            s = await this.whenConnected,
            i = `DELETE FROM ${t} WHERE ${r.pkColumn} = ?`;
          try {
            await this.transaction(s, () => {
              for (const a of n) s.db.run(i, [a]);
            });
          } catch (a) {
            throw this.logger.error(`[storage ${this.name}] collectionDeleteMany(${t}): ${a}`), a;
          }
        }
        async collectionQuery(t, n) {
          const r = this.collectionSchema(t),
            s = await this.whenConnected,
            i = new Set([r.pkColumn, ...r.columns.map(d => d.name)]),
            a = [];
          let o = `SELECT value FROM ${t}`;
          const l = n?.where ? Object.entries(n.where) : [];
          if (l.length > 0) {
            const d = [];
            for (const [u, m] of l) {
              if (!i.has(u)) throw new Error(`[storage ${this.name}] collectionQuery(${t}): unknown column ${u}`);
              d.push(`${u} = ?`), a.push(m);
            }
            o += ` WHERE ${d.join(" AND ")}`;
          }
          if (n?.orderByDesc) {
            if (!i.has(n.orderByDesc)) throw new Error(`[storage ${this.name}] collectionQuery(${t}): unknown orderBy ${n.orderByDesc}`);
            o += ` ORDER BY ${n.orderByDesc} DESC, ${r.pkColumn} DESC`;
          }
          if (n?.limit !== void 0) {
            if (!Number.isInteger(n.limit) || n.limit < 0) throw new Error(`[storage ${this.name}] collectionQuery(${t}): invalid limit ${n.limit}`);
            o += " LIMIT ?", a.push(n.limit);
          }
          try {
            return (await this.allParams(s, o, a)).map(u => u.value).filter(u => typeof u == "string");
          } catch (d) {
            return this.logger.error(`[storage ${this.name}] collectionQuery(${t}): ${d}`), [];
          }
        }
        async cursorDiskKVGet(t, n) {
          n?.(`[storage ${this.name}] cursorDiskKVGet: ${t}`);
          const r = await this.whenConnected;
          this.trackCursorKVKey(t);
          try {
            const s = await this.getParams(r, "SELECT value FROM cursorDiskKV WHERE key = ?", [t]);
            if (!s) {
              n?.(`[storage ${this.name}] cursorDiskKVGet: ${t} res=undefined`);
              return;
            }
            const i = s.value;
            if (i == null || typeof i != "string") {
              n?.(`[storage ${this.name}] cursorDiskKVGet: ${t} res=${typeof i}`);
              return;
            }
            return i;
          } catch (s) {
            n?.(`[storage ${this.name}] cursorDiskKVGet: ${t} error=${s.stack}`), this.logger.error(`[storage ${this.name}] cursorDiskKVGet(${t}): ${s}`);
            return;
          }
        }
        async cursorDiskKVGetWithLogs(t) {
          const n = [];
          return {
            result: await this.cursorDiskKVGet(t, s => n.push(`${Date.now()} ${s}`)),
            logs: n
          };
        }
        async cursorDiskKVGetBatch(t) {
          const n = await this.whenConnected,
            r = [];
          if (t.length === 0) return r;
          for (const s of t.slice(0, 5)) this.trackCursorKVKey(s);
          try {
            for (let i = 0; i < t.length; i += 500) {
              const a = t.slice(i, i + 500),
                l = `SELECT key, value FROM cursorDiskKV WHERE key IN (${a.map(() => "?").join(",")})`,
                d = await this.allParams(n, l, a);
              for (const u of d) u.value !== void 0 && u.value !== null && typeof u.value == "string" && r.push([u.key, u.value]);
            }
            return r;
          } catch (s) {
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVGetBatch(): ${s}`), s;
          }
        }
        async cursorDiskKVSet(t, n) {
          if (n == null) return this.cursorDiskKVDelete(t);
          const r = await this.whenConnected;
          this.trackCursorKVKey(t);
          try {
            await this.runParams(r, "INSERT INTO cursorDiskKV (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value WHERE value IS NOT excluded.value", [t, n]);
          } catch (s) {
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVSet(${t}): ${s}`), s;
          }
        }
        async cursorDiskKVSetIfAbsent(t, n) {
          const r = await this.whenConnected;
          this.trackCursorKVKey(t);
          try {
            return await this.afterAtomicBatch(() => new Promise((s, i) => {
              r.db.run("INSERT INTO cursorDiskKV (key, value) SELECT ?, ? WHERE NOT EXISTS (SELECT 1 FROM cursorDiskKV WHERE key = ?)", [t, n, t], function (a) {
                if (a) return i(a);
                s(this.changes === 1);
              });
            }));
          } catch (s) {
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVSetIfAbsent(${t}): ${s}`), s;
          }
        }
        async cursorDiskKVReplaceIfEquals(t, n, r) {
          const s = await this.whenConnected;
          this.trackCursorKVKey(t);
          try {
            return await this.afterAtomicBatch(() => new Promise((i, a) => {
              s.db.run("UPDATE cursorDiskKV SET value = ? WHERE key = ? AND value = ?", [r, t, n], function (o) {
                if (o) return a(o);
                i(this.changes === 1);
              });
            }));
          } catch (i) {
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVReplaceIfEquals(${t}): ${i}`), i;
          }
        }
        async cursorDiskKVDelete(t, n) {
          const r = await this.whenConnected;
          this.trackCursorKVKey(t);
          try {
            n !== void 0 ? await this.runParams(r, "DELETE FROM cursorDiskKV WHERE key = ? AND value = ?", [t, n]) : await this.runParams(r, "DELETE FROM cursorDiskKV WHERE key = ?", [t]);
          } catch (s) {
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVDelete(${t}): ${s}`), s;
          }
        }
        async cursorDiskKVSetBinary(t, n) {
          const r = await this.whenConnected;
          this.trackCursorKVKey(t);
          try {
            await this.runParams(r, "INSERT INTO cursorDiskKV (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value WHERE value != excluded.value", [t, Buffer.from(n)]);
          } catch (s) {
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVSetBinary(${t}): ${s}`), s;
          }
        }
        async cursorDiskKVSetBinaryBatch(t) {
          const n = await this.whenConnected;
          if (t.length !== 0) {
            for (const [r] of t.slice(0, 5)) this.trackCursorKVKey(r);
            try {
              const r = Math.max(1, Math.floor(Tt.MAX_HOST_PARAMETERS / 2));
              await this.transaction(n, () => {
                for (let s = 0; s < t.length; s += r) {
                  const i = t.slice(s, s + r),
                    a = [];
                  for (const [o, l] of i) a.push(o, Buffer.from(l));
                  this.prepare(n, `INSERT INTO cursorDiskKV (key, value) VALUES ${new Array(i.length).fill("(?, ?)").join(",")} ON CONFLICT (key) DO UPDATE SET value = excluded.value WHERE value != excluded.value`, o => o.run(a), () => `Entries: ${i.length}`);
                }
              });
            } catch (r) {
              throw this.logger.error(`[storage ${this.name}] cursorDiskKVSetBinaryBatch(): ${r}`), r;
            }
          }
        }
        async cursorDiskKVSetBatch(t, n) {
          const r = await this.whenConnected,
            s = new Map(t);
          if (s.size === 0) return !0;
          const i = [],
            a = [];
          for (const [l, d] of s) d === void 0 ? a.push(l) : i.push([l, d]);
          for (const [l] of t.slice(0, 5)) this.trackCursorKVKey(l);
          const o = new CW();
          try {
            const l = Math.max(1, Math.floor(Tt.MAX_HOST_PARAMETERS / 2));
            return await this.transactionAtomic(r, d => {
              n && this.prepare(r, "SELECT CASE WHEN json_valid(value) THEN json_extract(value, ?) END AS observed FROM cursorDiskKV WHERE key = ?", u => u.get([n.jsonPath, n.key], (m, f) => {
                m ? d(m) : f?.observed !== n.equals && d(o);
              }), () => `Precondition: ${n.key} ${n.jsonPath}`, d);
              for (let u = 0; u < i.length; u += l) {
                const m = i.slice(u, u + l);
                this.prepare(r, `INSERT INTO cursorDiskKV (key, value) VALUES ${new Array(m.length).fill("(?, ?)").join(",")} ON CONFLICT (key) DO UPDATE SET value = excluded.value WHERE value IS NOT excluded.value`, f => f.run(m.flat()), () => `Entries: ${m.length}`, d);
              }
              for (let u = 0; u < a.length; u += Tt.MAX_HOST_PARAMETERS) {
                const m = a.slice(u, u + Tt.MAX_HOST_PARAMETERS);
                this.prepare(r, `DELETE FROM cursorDiskKV WHERE key IN (${new Array(m.length).fill("?").join(",")})`, f => f.run(m), () => `Keys: ${m.length}`, d);
              }
            }), !0;
          } catch (l) {
            if (l === o) return !1;
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVSetBatch(): ${l}`), l;
          }
        }
        async cursorDiskKVGetBinary(t) {
          const n = await this.whenConnected;
          this.trackCursorKVKey(t);
          try {
            const r = await this.getParams(n, "SELECT value FROM cursorDiskKV WHERE key = ?", [t]);
            if (!r) return;
            const s = r.value;
            return s == null ? void 0 : Buffer.isBuffer(s) ? new Uint8Array(s) : void 0;
          } catch (r) {
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVGetBinary(${t}): ${r}`), r;
          }
        }
        async cursorDiskKVClearPrefix(t) {
          const n = await this.whenConnected;
          this.trackCursorKVKey(`prefix:${t}`);
          try {
            if (t.length === 0) {
              await this.runParams(n, "DELETE FROM cursorDiskKV", []);
              return;
            }
            if (this.isAsciiString(t)) {
              const r = t.charCodeAt(t.length - 1),
                s = `${t.slice(0, -1)}${String.fromCharCode(r + 1)}`;
              await this.runParams(n, "DELETE FROM cursorDiskKV WHERE key >= ? AND key < ?", [t, s]);
              return;
            }
            await this.runParams(n, "DELETE FROM cursorDiskKV WHERE key LIKE ? || '%'", [t]);
          } catch (r) {
            throw this.logger.error(`[storage ${this.name}] cursorDiskKVClearPrefix(${t}): ${r}`), r;
          }
        }
        async cursorDiskKVGetPrefix(t) {
          const n = await this.whenConnected;
          this.trackCursorKVKey(`prefix:${t}`);
          try {
            if (t.length === 0) throw new Error("cursorDiskKVGetPrefix requires a non-empty prefix");
            if (!this.isAsciiString(t)) throw new Error("cursorDiskKVGetPrefix requires an ASCII-only prefix");
            const r = t.charCodeAt(t.length - 1),
              s = `${t.slice(0, -1)}${String.fromCharCode(r + 1)}`;
            return (await this.allParams(n, "SELECT key, value FROM cursorDiskKV WHERE key >= ? AND key < ?", [t, s])).filter(a => typeof a.value == "string").map(a => [a.key, a.value]);
          } catch (r) {
            return this.logger.error(`[storage ${this.name}] cursorDiskKVGetPrefix(${t}): ${r}`), [];
          }
        }
        async cursorDiskKVGetPrefixKeys(t) {
          const n = await this.whenConnected;
          this.trackCursorKVKey(`prefixKeys:${t}`);
          try {
            if (t.length === 0) throw new Error("cursorDiskKVGetPrefixKeys requires a non-empty prefix");
            if (!this.isAsciiString(t)) throw new Error("cursorDiskKVGetPrefixKeys requires an ASCII-only prefix");
            const r = t.charCodeAt(t.length - 1),
              s = `${t.slice(0, -1)}${String.fromCharCode(r + 1)}`;
            return (await this.allParams(n, "SELECT key FROM cursorDiskKV WHERE key >= ? AND key < ?", [t, s])).map(a => a.key);
          } catch (r) {
            return this.logger.error(`[storage ${this.name}] cursorDiskKVGetPrefixKeys(${t}): ${r}`), [];
          }
        }
        async cursorDiskKVGetPrefixBinary(t) {
          const n = await this.whenConnected;
          this.trackCursorKVKey(`prefixBinary:${t}`);
          try {
            if (t.length === 0) throw new Error("cursorDiskKVGetPrefixBinary requires a non-empty prefix");
            if (!this.isAsciiString(t)) throw new Error("cursorDiskKVGetPrefixBinary requires an ASCII-only prefix");
            const r = t.charCodeAt(t.length - 1),
              s = `${t.slice(0, -1)}${String.fromCharCode(r + 1)}`,
              i = await this.allParams(n, "SELECT key, value FROM cursorDiskKV WHERE key >= ? AND key < ?", [t, s]),
              a = [];
            for (const o of i) {
              const l = o.value;
              Buffer.isBuffer(l) && a.push([o.key, new Uint8Array(l)]);
            }
            return a;
          } catch (r) {
            return this.logger.error(`[storage ${this.name}] cursorDiskKVGetPrefixBinary(${t}): ${r}`), [];
          }
        }
        async getItems() {
          const t = await this.whenConnected;
          let n = new Map();
          (await this.all(t, "SELECT * FROM ItemTable")).forEach(i => n.set(i.key, i.value));
          const s = this.itemValueCodec = this.options.itemValueCodec?.(n);
          if (s) {
            const i = n,
              a = new Map();
            if (n = new Map(), i.forEach((o, l) => {
              const d = s.decode(l, o);
              if (d === void 0) return;
              n.set(l, d);
              let u;
              try {
                u = s.encode(l, d);
              } catch {
                return;
              }
              d !== o != (u !== d) && a.set(l, u);
            }), a.size > 0) try {
              await this.doUpdateItems(t, {
                insert: a
              });
            } catch (o) {
              this.logger.error(`[storage ${this.name}] getItems(): rewriting ${a.size} rows in their persisted form failed: ${o}`);
            }
          }
          return this.logger.isTracing && this.logger.trace(`[storage ${this.name}] getItems(): ${n.size} rows`), n;
        }
        async updateItems(t) {
          const n = await this.whenConnected,
            r = this.itemValueCodec;
          if (!r || !t.insert) return this.doUpdateItems(n, t);
          const s = new Map();
          return t.insert.forEach((i, a) => {
            try {
              s.set(a, r.encode(a, i));
            } catch {
              s.set(a, i);
            }
          }), this.doUpdateItems(n, {
            insert: s,
            delete: t.delete
          });
        }
        doUpdateItems(t, n) {
          return this.logger.isTracing && this.logger.trace(`[storage ${this.name}] updateItems(): insert(${n.insert ? HFe(n.insert) : "0"}), delete(${n.delete ? qFe(n.delete) : "0"})`), this.transaction(t, () => {
            const r = n.insert,
              s = n.delete;
            if (r && r.size > 0) {
              const i = [];
              i.push([]);
              let a = 0;
              r.forEach((o, l) => {
                let d = i[a];
                d.length > Tt.MAX_HOST_PARAMETERS && (a++, d = [], i.push(d)), d.push(l, o);
              }), i.forEach(o => {
                this.prepare(t, `INSERT INTO ItemTable VALUES ${new Array(o.length / 2).fill("(?,?)").join(",")} ON CONFLICT (key) DO UPDATE SET value = excluded.value WHERE value != excluded.value`, l => l.run(o), () => {
                  const l = [];
                  let d = 0;
                  return r.forEach((u, m) => {
                    l.push(m), d += u.length;
                  }), `Keys: ${l.join(", ")} Length: ${d}`;
                });
              });
            }
            if (s && s.size) {
              const i = [];
              i.push([]);
              let a = 0;
              s.forEach(o => {
                let l = i[a];
                l.length > Tt.MAX_HOST_PARAMETERS && (a++, l = [], i.push(l)), l.push(o);
              }), i.forEach(o => {
                this.prepare(t, `DELETE FROM ItemTable WHERE key IN (${new Array(o.length).fill("?").join(",")})`, l => l.run(o), () => {
                  const l = [];
                  return s.forEach(d => {
                    l.push(d);
                  }), `Keys: ${l.join(", ")}`;
                });
              });
            }
          });
        }
        async optimize(t) {
          const n = await this.whenConnected;
          if (typeof t?.incrementalPages == "number") {
            if (!Number.isFinite(t.incrementalPages)) this.logger.trace(`[storage ${this.name}] ignoring incremental_vacuum with non-finite page count`);else {
              const r = Math.max(1, Math.min(Math.trunc(t.incrementalPages), 1e6));
              this.logger.trace(`[storage ${this.name}] incremental_vacuum(${r})`), await this.exec(n, `PRAGMA incremental_vacuum(${r});`);
            }
          } else t?.checkpointWal || (await this.rewrite(n));
          t?.checkpointWal && (this.logger.trace(`[storage ${this.name}] wal_checkpoint(TRUNCATE)`), await this.exec(n, "PRAGMA wal_checkpoint(TRUNCATE);"));
        }
        async rewrite(t) {
          if (!t.isInMemory && this.path !== Tt.IN_MEMORY_PATH) {
            const {
                pageSize: n,
                pageCount: r,
                freelistCount: s
              } = await this.readPageStats(t),
              {
                shortfall: i
              } = await this.measureVacuumDiskSpace(Math.max(0, r - s) * n);
            if (i) throw new Error(`Not enough free disk to rewrite ${this.name}: it needs ${i.neededBytes} bytes and ${i.availableBytes} are free`);
          }
          this.logger.trace(`[storage ${this.name}] vacuum()`);
          try {
            await this.afterAtomicBatch(() => new Promise((n, r) => {
              if (this.closed) return r(new ct());
              this.rewriting = !0, t.db.exec("VACUUM", s => s ? r(s) : n());
            }));
          } catch (n) {
            throw this.isSqliteInterruptError(n) ? new ct() : (this.logger.error(`[storage ${this.name}] vacuum(): ${n}`), this.markCorruptionFoundByVacuum(t, n), n);
          } finally {
            this.rewriting = !1;
          }
          if (!this.closed) try {
            await this.execUnchecked(t, "PRAGMA wal_checkpoint(TRUNCATE);");
          } catch (n) {
            if (this.isSqliteInterruptError(n)) return;
            throw this.logger.error(`[storage ${this.name}] vacuum(): wal_checkpoint(TRUNCATE): ${n}`), n;
          }
        }
        async getVacuumState() {
          const t = await this.whenConnected;
          if (this.closed || t.isInMemory || this.path === Tt.IN_MEMORY_PATH) return;
          const n = await this.getPragmaNumber(t, "auto_vacuum"),
            {
              pageSize: r,
              pageCount: s,
              freelistCount: i
            } = await this.readPageStats(t),
            a = Math.max(0, s - i) * r,
            {
              shortfall: o
            } = await this.measureVacuumDiskSpace(a);
          return {
            autoVacuum: n === Tt.AUTO_VACUUM_INCREMENTAL ? "incremental" : n === Tt.AUTO_VACUUM_FULL ? "full" : "none",
            freeBytes: i * r,
            liveBytes: a,
            diskShortfall: o
          };
        }
        async getStorageStats() {
          const t = {
            queryCount: this.statsQueryCount,
            timingBuckets: [...this.statsTimingBuckets],
            totalTimeMs: this.statsTotalTimeMs,
            maxTimeMs: this.statsMaxTimeMs
          };
          return this.statsQueryCount = 0, this.statsTotalTimeMs = 0, this.statsMaxTimeMs = 0, this.statsTimingBuckets = [0, 0, 0, 0, 0, 0, 0], t;
        }
        async getStorageSizeBreakdown(t) {
          if (this.closed) throw new Error("SQLite storage is closed");
          const n = this.scanEpoch,
            r = t?.phase === Td || typeof t?.phase == "string" && Dp.includes(t.phase),
            s = await this.ensureScanConnection(r);
          if (this.scanEpoch !== n || this.closed) throw new ct();
          try {
            if (t) {
              const a = await this.measureStorageSizePhase(s, t.phase, n);
              return this.throwIfScanCancelled(n), a;
            }
            let i = UC();
            i = xC(i, await this.measureStorageSizePhase(s, "overview", n)), this.throwIfScanCancelled(n);
            for (const a of lW) i = xC(i, await this.measureStorageSizePhase(s, a, n)), this.throwIfScanCancelled(n);
            return hWe(i);
          } catch (i) {
            throw us(i) || this.isSqliteInterruptError(i) ? us(i) ? i : new ct() : (this.logger.error(`[storage ${this.name}] getStorageSizeBreakdown(): ${i}`), i);
          }
        }
        async cancelStorageSizeBreakdown() {
          this.scanEpoch++;
          for (const t of this.scanChildKills) t();
          this.scanChildKills.clear(), await this.disposeScanConnection();
        }
        throwIfScanCancelled(t) {
          if (this.scanEpoch !== t || this.closed) throw new ct();
        }
        async ensureScanConnection(t = !1) {
          if (this.closed) throw new Error("SQLite storage is closed");
          if (await this.whenConnected, this.closed) throw new Error("SQLite storage is closed");
          if (this.path === Tt.IN_MEMORY_PATH) return this.whenConnected;
          if (t) {
            if (this.heavyScanConnection) return this.heavyScanConnection;
            const r = this.scanEpoch;
            if (!this.heavyScanConnectionPromise) {
              const s = this.doConnectScan(this.path).then(async i => {
                if (this.scanEpoch !== r || this.closed) throw await this.disposeScanHandle(i), new ct();
                return this.heavyScanConnection = i, i;
              }).finally(() => {
                this.heavyScanConnectionPromise === s && (this.heavyScanConnectionPromise = void 0);
              });
              this.heavyScanConnectionPromise = s;
            }
            return this.heavyScanConnectionPromise;
          }
          if (this.scanConnection) return this.scanConnection;
          const n = this.scanEpoch;
          if (!this.scanConnectionPromise) {
            const r = this.doConnectScan(this.path).then(async s => {
              if (this.scanEpoch !== n || this.closed) throw await this.disposeScanHandle(s), new ct();
              return this.scanConnection = s, s;
            }).finally(() => {
              this.scanConnectionPromise === r && (this.scanConnectionPromise = void 0);
            });
            this.scanConnectionPromise = r;
          }
          return this.scanConnectionPromise;
        }
        async disposeScanConnection() {
          const t = this.scanConnection,
            n = this.heavyScanConnection;
          this.scanConnection = void 0, this.heavyScanConnection = void 0;
          const r = this.scanConnectionPromise,
            s = this.heavyScanConnectionPromise;
          await Promise.all([t?.isScan ? this.disposeScanHandle(t) : Promise.resolve(), n?.isScan ? this.disposeScanHandle(n) : Promise.resolve(), r?.then(void 0, () => {}) ?? Promise.resolve(), s?.then(void 0, () => {}) ?? Promise.resolve()]);
        }
        async disposeScanHandle(t) {
          this.interruptConnection(t), await this.closeConnectionQuiet(t);
        }
        interruptConnection(t) {
          try {
            t.db.interrupt();
          } catch {}
        }
        closeConnectionQuiet(t) {
          return new Promise(n => {
            t.db.close(() => n());
          });
        }
        isSqliteInterruptError(t) {
          if (!t || typeof t != "object") return /SQLITE_INTERRUPT|interrupted/i.test(String(t));
          const n = "code" in t ? String(t.code ?? "") : "",
            r = t instanceof Error ? t.message : String(t);
          return n === "SQLITE_INTERRUPT" || /SQLITE_INTERRUPT|interrupted/i.test(r);
        }
        async measureStorageSizePhase(t, n, r) {
          if (n === "overview") return this.measureStorageSizeOverview(t);
          if (n === "wal" || n === "sqliteFree" || n === "sqliteOverhead") return UC();
          const s = new Map(),
            i = (o, l, d) => {
              const u = s.get(o) ?? {
                bytes: 0,
                keyCount: 0
              };
              s.set(o, {
                bytes: u.bytes + l,
                keyCount: u.keyCount + d
              });
            };
          if (n === Td) {
            this.throwIfScanCancelled(r);
            for (const o of await this.measureAllKvCategories(t, r)) i(o.id, o.bytes, o.keyCount);
            return await this.addUserTableBytes(t, "otherKv", i), this.totalsToBreakdown(s);
          }
          const a = nW("key", n);
          if (a) {
            this.throwIfScanCancelled(r);
            const o = Dp.includes(n),
              l = o ? await this.measureIsolatedKvPhase(n, r) : void 0;
            if (l) for (const d of l.categories) i(d.id, d.bytes, d.keyCount);else if (o) {
              const d = await this.withHeavyInProcessScan(() => this.measureKvCategoryBytes(t, a));
              i(n, d.bytes, d.keyCount);
            } else {
              const d = await this.measureKvCategoryBytes(t, a);
              i(n, d.bytes, d.keyCount);
            }
          }
          if (n === "composerIndex" || n === "settings") {
            this.throwIfScanCancelled(r);
            const o = n === "composerIndex" ? "key LIKE 'composer.%'" : "key NOT LIKE 'composer.%'",
              d = (await this.allParamsUnchecked(t, `SELECT COUNT(*) AS keyCount, SUM(LENGTH(key) + COALESCE(LENGTH(value), 0)) AS bytes FROM ItemTable WHERE ${o}`, []))[0];
            i(n, Number(d?.bytes ?? 0), Number(d?.keyCount ?? 0));
          }
          return (n === "composerIndex" || n === "otherKv") && (await this.addUserTableBytes(t, n, i)), this.totalsToBreakdown(s);
        }
        totalsToBreakdown(t) {
          return {
            fileBytes: 0,
            walBytes: 0,
            freeBytes: 0,
            categories: [...t.entries()].filter(([, n]) => n.bytes > 0 || n.keyCount > 0).map(([n, r]) => ({
              id: n,
              bytes: r.bytes,
              keyCount: r.keyCount
            }))
          };
        }
        async addUserTableBytes(t, n, r) {
          const s = await this.allParamsUnchecked(t, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT IN ('ItemTable', 'cursorDiskKV')", []);
          for (const i of s) {
            const a = String(i.name ?? "");
            if (!EW(a) || uWe(a) !== n) continue;
            const o = await this.measureUserTableBytes(t, a);
            o && r(n, o.bytes, o.keyCount);
          }
        }
        async measureStorageSizeOverview(t) {
          const n = await this.getUnchecked(t, "PRAGMA page_count"),
            r = await this.getUnchecked(t, "PRAGMA page_size"),
            s = await this.getUnchecked(t, "PRAGMA freelist_count"),
            i = Number(r?.page_size ?? 0),
            a = Number(s?.freelist_count ?? 0) * i;
          let o = Number(n?.page_count ?? 0) * i,
            l = 0;
          if (this.path !== Tt.IN_MEMORY_PATH) {
            try {
              o = (await Bi.promises.stat(this.path)).size;
            } catch {}
            try {
              l = (await Bi.promises.stat(`${this.path}-wal`)).size;
            } catch {}
          }
          const d = [];
          return l > 0 && d.push({
            id: "wal",
            bytes: l,
            keyCount: 0
          }), a > 0 && d.push({
            id: "sqliteFree",
            bytes: a,
            keyCount: 0
          }), {
            fileBytes: o,
            walBytes: l,
            freeBytes: a,
            categories: d
          };
        }
        async measureKvCategoryBytes(t, n) {
          const r = await this.allParamsUnchecked(t, `SELECT COUNT(*) AS keyCount, COALESCE(SUM(${tW()}), 0) AS bytes FROM cursorDiskKV WHERE ${n}`, []);
          return {
            keyCount: Number(r[0]?.keyCount ?? 0),
            bytes: Number(r[0]?.bytes ?? 0)
          };
        }
        async measureAllKvCategories(t, n) {
          const r = await this.measureIsolatedKvPhase(Td, n);
          return r ? r.categories : (this.throwIfScanCancelled(n), IWe(RWe(t.db)));
        }
        async withHeavyInProcessScan(t) {
          const n = this.heavyInProcessScanTail;
          let r;
          this.heavyInProcessScanTail = new Promise(s => {
            r = s;
          }), await n;
          try {
            return await t();
          } finally {
            r();
          }
        }
        async measureIsolatedKvPhase(t, n) {
          if (this.path === Tt.IN_MEMORY_PATH) return;
          let r = 0;
          try {
            r = (await Bi.promises.stat(this.path)).size;
          } catch {
            return;
          }
          if (r <= dW) return;
          const s = t === Td ? void 0 : t;
          try {
            const i = EWe(this.path, s);
            this.scanChildKills.add(i.kill);
            try {
              const a = await i.promise;
              return this.throwIfScanCancelled(n), a;
            } finally {
              this.scanChildKills.delete(i.kill);
            }
          } catch (i) {
            throw us(i) || this.scanEpoch !== n ? us(i) ? i : new ct() : (this.logger.error(`[storage ${this.name}] isolated size scan failed: ${i}`), i);
          }
        }
        async close(t) {
          this.logger.trace(`[storage ${this.name}] close()`), this.closed = !0, await this.cancelStorageSizeBreakdown();
          const n = await this.whenConnected;
          return this.rewriting && this.interruptConnection(n), this.doClose(n, t);
        }