async doClose(t, n) {
          await this.reclaimFreePagesOnClose(t);
          const r = Date.now(),
            s = new dc(() => {
              this.logger.sentryException(new Error(`[storage ${this.name}] close() wal_checkpoint still running after ${Tt.STUCK_CLOSE_WAL_CHECKPOINT_TIMEOUT}ms`), {
                tags: {
                  cursor_storage_event: "close_wal_checkpoint_stuck",
                  storage_name: this.name
                },
                extra: {
                  stuck_threshold_ms: Tt.STUCK_CLOSE_WAL_CHECKPOINT_TIMEOUT
                },
                fingerprint: ["close_wal_checkpoint_stuck", this.name],
                level: "warning"
              });
            }, Tt.STUCK_CLOSE_WAL_CHECKPOINT_TIMEOUT);
          try {
            await this.exec(t, "PRAGMA wal_checkpoint(TRUNCATE);");
          } catch (i) {
            this.logger.sentryException(i, {
              tags: {
                cursor_storage_event: "close_wal_checkpoint_failed",
                storage_name: this.name
              },
              extra: {
                wal_checkpoint_ms: Date.now() - r
              }
            });
          } finally {
            s.dispose();
          }
          return new Promise((i, a) => {
            t.db.close(o => (o && this.handleSQLiteError(t, `[storage ${this.name}] close(): ${o}`), this.path === Tt.IN_MEMORY_PATH ? i() : !t.isErroneous && !t.isInMemory ? this.options.disableBackup?.() === !0 ? (this.logger.trace(`[storage ${this.name}] backup(): skipped because backups are disabled`), i()) : this.backup().then(i, l => (this.logger.error(`[storage ${this.name}] backup(): ${l}`), this.logger.sentryException(l, {
              tags: {
                cursor_storage_event: "close_backup_failed",
                storage_name: this.name
              },
              extra: {
                db_path_type: "disk"
              },
              level: "warning"
            }), i())) : typeof n == "function" ? (this.logger.sentryException(new Error("[storage] sqlite close: attempting recovery"), {
              tags: {
                cursor_storage_event: "close_recovery_attempt",
                storage_name: this.name
              },
              extra: {
                db_path_type: this.path === Tt.IN_MEMORY_PATH ? "in_memory" : "disk",
                connection_is_erroneous: t.isErroneous === !0,
                connection_is_in_memory: t.isInMemory === !0
              }
            }), i()) : a(o || new Error("Database has errors or is in-memory without recovery option"))));
          });
        }
        async reclaimFreePagesOnClose(t) {
          if (this.path === Tt.IN_MEMORY_PATH || t.isErroneous || t.isInMemory || this.options.incrementalAutoVacuumOnClose?.() !== !0) return;
          const n = Date.now(),
            r = this.options.closeVacuumBudgetMs ?? Tt.CLOSE_VACUUM_BUDGET_MS,
            s = new dc(() => this.interruptConnection(t), r);
          let i, a;
          try {
            const o = await this.getPragmaNumber(t, "auto_vacuum");
            if (o !== Tt.AUTO_VACUUM_NONE && o !== Tt.AUTO_VACUUM_INCREMENTAL) return;
            const {
              pageSize: l,
              pageCount: d,
              freelistCount: u
            } = await this.readPageStats(t);
            i = {
              pageSize: l,
              freelistCount: u,
              liveBytes: Math.max(0, d - u) * l,
              maxBytes: this.options.closeVacuumMaxBytes ?? Tt.CLOSE_VACUUM_MAX_BYTES
            }, a = o === Tt.AUTO_VACUUM_NONE ? await this.migrateToIncrementalAutoVacuum(t, i) : await this.incrementalVacuumOnClose(t, i, n + r);
          } catch (o) {
            this.logger.error(`[storage ${this.name}] close(): incremental auto-vacuum failed: ${o}`), a = {
              outcome: "failed",
              error: o
            }, this.markCorruptionFoundByVacuum(t, o);
          } finally {
            s.dispose();
          }
          this.reportCloseVacuumOutcome(a, i, Date.now() - n);
        }
        markCorruptionFoundByVacuum(t, n) {
          const r = n?.code;
          (r === "SQLITE_CORRUPT" || r === "SQLITE_NOTADB") && (t.isErroneous = !0, t.lastError = String(n));
        }
        async measureVacuumDiskSpace(t) {
          const n = Tt.AUTO_VACUUM_MIGRATION_DISK_HEADROOM_BYTES,
            r = await RW(it(this.path)),
            s = await RW(await NWe()),
            i = 2 * t + n,
            a = t + n;
          let o;
          return r < i ? o = {
            neededBytes: i,
            availableBytes: r
          } : s < a && (o = {
            neededBytes: a,
            availableBytes: s
          }), {
            dbVolumeFreeBytes: r,
            tempVolumeFreeBytes: s,
            shortfall: o
          };
        }
        async migrateToIncrementalAutoVacuum(t, {
          pageSize: n,
          freelistCount: r,
          liveBytes: s,
          maxBytes: i
        }) {
          if (s > i) return this.logger.trace(`[storage ${this.name}] close(): skipping auto_vacuum migration, live data over the quit-time cap (live: ${s}b, cap: ${i}b)`), {
            outcome: "skipped_over_cap"
          };
          const {
            dbVolumeFreeBytes: a,
            tempVolumeFreeBytes: o,
            shortfall: l
          } = await this.measureVacuumDiskSpace(s);
          if (l) return this.logger.trace(`[storage ${this.name}] close(): skipping auto_vacuum migration, not enough free disk (live: ${s}b, db volume free: ${a}b, temp volume free: ${o}b)`), {
            outcome: "skipped_low_disk",
            dbVolumeFreeBytes: a,
            tempVolumeFreeBytes: o
          };
          const d = r * n;
          return this.logger.trace(`[storage ${this.name}] close(): migrating to auto_vacuum = INCREMENTAL (live: ${s}b, free: ${d}b)`), await this.execUnchecked(t, "VACUUM;"), {
            outcome: "converted",
            freedBytes: d
          };
        }
        async incrementalVacuumOnClose(t, {
          pageSize: n,
          freelistCount: r,
          maxBytes: s
        }, i) {
          const a = Math.min(r, Math.floor(s / n)),
            o = Math.max(1, Math.min(Tt.CLOSE_INCREMENTAL_VACUUM_CHUNK_MAX_PAGES, Math.floor(Tt.CLOSE_INCREMENTAL_VACUUM_CHUNK_BYTES / n)));
          let l = 1,
            d = 0;
          for (; d < a;) {
            const u = Math.min(l, a - d);
            this.logger.trace(`[storage ${this.name}] close(): incremental_vacuum(${u})`);
            const m = Date.now();
            try {
              await this.execUnchecked(t, `PRAGMA incremental_vacuum(${u});`);
            } catch (T) {
              if (this.isSqliteInterruptError(T)) break;
              throw T;
            }
            d += u;
            const f = Date.now();
            if (f >= i) break;
            const v = Math.max(1, f - m) / u;
            l = Math.max(1, Math.min(o, 2 * u, Math.floor((i - f) / v)));
          }
          return {
            outcome: "incremental",
            freedBytes: d * n
          };
        }
        reportCloseVacuumOutcome(t, n, r) {
          const {
              outcome: s
            } = t,
            i = r > Tt.SLOW_CLOSE_VACUUM_THRESHOLD,
            a = this.options.storageKind ?? "unknown",
            o = s === "converted" || s === "incremental" ? t.freedBytes : 0;
          this.logger.trace(`[storage ${this.name}] close(): auto_vacuum ${s} in ${r}ms (freed: ${o}b)`);
          const l = s === "failed" ? t.error : new Error(`[storage ${this.name}] close(): auto_vacuum ${s} on ${a} store (live: ${n?.liveBytes}b, freed: ${o}b)`);
          this.logger.sentryException(l, {
            tags: {
              cursor_storage_event: "close_auto_vacuum_outcome",
              outcome: s,
              storage_name: this.name,
              storage_kind: a,
              slow: String(i)
            },
            extra: {
              elapsed_ms: r,
              live_bytes: n?.liveBytes,
              free_bytes: n && n.freelistCount * n.pageSize,
              freed_bytes: o,
              max_bytes: n?.maxBytes,
              ...(s === "skipped_low_disk" ? {
                db_volume_free_bytes: t.dbVolumeFreeBytes,
                temp_volume_free_bytes: t.tempVolumeFreeBytes
              } : void 0)
            },
            fingerprint: ["close_auto_vacuum_outcome", s, String(i)],
            level: i || s === "failed" ? "warning" : "info"
          });
        }
        async readPageStats(t) {
          return {
            pageSize: await this.getPragmaNumber(t, "page_size"),
            pageCount: await this.getPragmaNumber(t, "page_count"),
            freelistCount: await this.getPragmaNumber(t, "freelist_count")
          };
        }
        async getPragmaNumber(t, n) {
          const r = await this.getUnchecked(t, `PRAGMA ${n}`),
            s = Number(r?.[n]);
          if (!Number.isFinite(s)) throw new Error(`PRAGMA ${n} returned no value`);
          return s;
        }
        backup() {
          const t = this.toBackupPath(this.path);
          return ae.copy(this.path, t, {
            preserveSymlinks: !1
          });
        }
        toBackupPath(t) {
          return `${t}.backup`;
        }
        toCorruptedPath(t) {
          return `${t}.corrupted.${Date.now()}`;
        }
        async checkIntegrity(t) {
          this.logger.trace(`[storage ${this.name}] checkIntegrity(full: ${t})`);
          const n = await this.whenConnected,
            r = await this.get(n, t ? "PRAGMA integrity_check" : "PRAGMA quick_check"),
            s = t ? r.integrity_check : r.quick_check;
          return n.isErroneous ? `${s} (last error: ${n.lastError})` : n.isInMemory ? `${s} (in-memory!)` : s;
        }
        async connect(t, n = !0) {
          this.logger.trace(`[storage ${this.name}] open(${t}, retryOnBusy: ${n})`);
          try {
            return await this.doConnect(t);
          } catch (r) {
            this.logger.error(`[storage ${this.name}] open(): Unable to open DB due to ${r}`);
            const s = r,
              i = typeof s?.code == "string" ? s.code : void 0,
              a = t === Tt.IN_MEMORY_PATH ? "in_memory" : "disk";
            if (i === "SQLITE_BUSY" && n) return await Rn(Tt.BUSY_OPEN_TIMEOUT), this.connect(t, !1);
            if (this.logger.sentryException(r, {
              tags: {
                cursor_storage_event: "open_failed",
                storage_name: this.name,
                sqlite_error_code: i ?? "unknown"
              },
              extra: {
                db_path_type: a,
                retry_on_busy: n,
                busy_open_timeout_ms: Tt.BUSY_OPEN_TIMEOUT
              }
            }), i === "SQLITE_BUSY") throw r;
            try {
              const o = Bi.existsSync(t),
                l = this.toBackupPath(t),
                d = Bi.existsSync(l);
              if (o) {
                const m = this.toCorruptedPath(t);
                await ae.rename(t, m, !1);
              }
              let u = !1;
              try {
                await ae.rename(this.toBackupPath(t), t, !1), u = !0;
              } catch (m) {
                this.logger.sentryException(m, {
                  tags: {
                    cursor_storage_event: "open_backup_rename_failed",
                    storage_name: this.name,
                    sqlite_error_code: i ?? "unknown"
                  },
                  extra: {
                    db_path_type: a,
                    db_existed_before_move: o,
                    backup_existed_before_rename: d
                  }
                });
              }
              return this.logger.sentryException(new Error("[storage] sqlite open failed: moved corrupted db file"), {
                tags: {
                  cursor_storage_event: "open_moved_corrupted_db_file",
                  storage_name: this.name,
                  sqlite_error_code: i ?? "unknown"
                },
                extra: {
                  db_path_type: a,
                  db_existed_before_move: o,
                  backup_existed_before_rename: d
                }
              }), await this.doConnect(t).then(m => (u && this.logger.sentryException(new Error("[storage] sqlite open failed: backup reconnect succeeded"), {
                tags: {
                  cursor_storage_event: "open_backup_reconnect_succeeded",
                  storage_name: this.name,
                  sqlite_error_code: i ?? "unknown"
                },
                extra: {
                  db_path_type: a,
                  db_existed_before_move: o,
                  backup_existed_before_rename: d
                }
              }), m));
            } catch (o) {
              throw this.logger.error(`[storage ${this.name}] open(): Unable to use backup due to ${o}`), this.logger.sentryException(o, {
                tags: {
                  cursor_storage_event: "open_failed_no_fallback",
                  storage_name: this.name,
                  sqlite_error_code: i ?? "unknown"
                },
                extra: {
                  db_path_type: a
                }
              }), o;
            }
          }
        }
        handleSQLiteError(t, n) {
          if (this.closed && !n.startsWith(`[storage ${this.name}] close(): `) && /SQLITE_MISUSE: Database (handle )?is closed/.test(n)) {
            this.logger.trace(n);
            return;
          }
          const r = t.isErroneous === !0;
          t.isErroneous = !0, t.lastError = n, this.logger.error(n), r || this.logger.sentryException(new Error(n), {
            tags: {
              cursor_storage_event: "runtime_sqlite_error",
              storage_name: this.name
            },
            extra: {
              db_path_type: t.isInMemory ? "in_memory" : "disk"
            },
            level: "error"
          });
        }
        doConnectScan(t) {
          return new Promise((n, r) => {
            import("@vscode/sqlite3").then(s => {
              const i = s.default,
                a = {
                  db: new i.Database(t, i.OPEN_READONLY, o => o ? a.db ? a.db.close(() => r(o)) : r(o) : this.execUnchecked(a, "PRAGMA query_only = ON; PRAGMA busy_timeout = 2000; PRAGMA cache_size = -65536; PRAGMA temp_store = MEMORY;").then(() => n(a), l => a.db.close(() => r(l)))),
                  isInMemory: !1,
                  isScan: !0
                };
              a.db.on("error", o => {
                this.isSqliteInterruptError(o) || this.logger.trace(`[storage ${this.name}] scan Error (event): ${o}`);
              });
            }, r);
          });
        }
        doConnect(t) {
          return new Promise((n, r) => {
            import("@vscode/sqlite3").then(s => {
              const i = this.logger.isTracing ? s.default.verbose().Database : s.default.Database,
                a = {
                  db: new i(t, o => {
                    if (o) return a.db && o.code !== "SQLITE_CANTOPEN" ? a.db.close(() => r(o)) : r(o);
                    const l = ["PRAGMA auto_vacuum = INCREMENTAL;", "PRAGMA user_version = 1;", "PRAGMA journal_mode = WAL;", "PRAGMA synchronous = NORMAL;", "PRAGMA wal_autocheckpoint = 1000;"];
                    return l.push("CREATE TABLE IF NOT EXISTS ItemTable (key TEXT UNIQUE ON CONFLICT REPLACE, value BLOB);", "CREATE TABLE IF NOT EXISTS cursorDiskKV (key TEXT UNIQUE ON CONFLICT REPLACE, value BLOB);", ...MWe()), this.exec(a, l.join("")).then(() => this.migrateCollectionColumns(a)).then(() => n(a), d => a.db.close(() => r(d)));
                  }),
                  isInMemory: t === Tt.IN_MEMORY_PATH
                };
              a.db.on("error", o => this.handleSQLiteError(a, `[storage ${this.name}] Error (event): ${o}`));
              {
                const o = this.logger.hasSentryException ? {
                  textEncoder: new TextEncoder(),
                  lastRequests: [],
                  maxLastRequests: 10,
                  maxSqlLength: 2e3,
                  lastReported: Date.now()
                } : void 0;
                a.db.on("profile", (l, d) => {
                  this.statsQueryCount++, this.statsTotalTimeMs += d, this.statsMaxTimeMs = Math.max(this.statsMaxTimeMs, d);
                  const u = d < 1 ? 0 : d < 10 ? 1 : d < 100 ? 2 : d < 1e3 ? 3 : d < 1e4 ? 4 : d < 1e5 ? 5 : 6;
                  if (this.statsTimingBuckets[u]++, o) {
                    const m = l.length > o.maxSqlLength ? `${l.slice(0, o.maxSqlLength)}\u2026` : l,
                      f = l.includes("cursorDiskKV");
                    if (o.lastRequests.push([m, d]), o.lastRequests.length > o.maxLastRequests && o.lastRequests.shift(), d > 1e3 && Date.now() - o.lastReported > 6e4) {
                      o.lastReported = Date.now();
                      const v = {
                        db_path_type: a.isInMemory ? "in_memory" : "disk",
                        time_ms: d,
                        sql: m
                      };
                      f && this.lastCursorKVKeys.length > 0 && (v.recent_cursor_kv_keys = [...this.lastCursorKVKeys]);
                      let T = o.lastRequests.map(([S, k]) => `${S} ${k}`).join(`
`);
                      f && this.lastCursorKVKeys.length > 0 && (T += `

--- Recent cursorKV keys ---
` + this.lastCursorKVKeys.join(`
`)), this.logger.sentryException(new Error(`[storage ${this.name}] Profile (event): slow sqlite request`), {
                        tags: {
                          cursor_storage_event: "profile_slow_request",
                          storage_name: this.name,
                          storage_kind: this.options.storageKind ?? "unknown",
                          sql_class: this.classifySQL(l),
                          is_cursor_kv_query: f ? "true" : "false",
                          is_use_wal: "true"
                        },
                        extra: v,
                        level: "warning",
                        attachments: [{
                          filename: "profile.txt",
                          data: o.textEncoder.encode(T),
                          contentType: "text/plain"
                        }]
                      });
                    }
                  }
                });
              }
              this.logger.isTracing && a.db.on("trace", o => this.logger.trace(`[storage ${this.name}] Trace (event): ${o}`));
            }, r);
          });
        }
        async migrateCollectionColumns(t) {
          const n = async (r, s) => {
            const i = new Set((await this.allParams(t, `PRAGMA table_info(${r})`, [])).map(a => String(a.name ?? "")));
            return s.columns.filter(a => !i.has(a.name));
          };
          for (const [r, s] of Object.entries(Ek)) if ((await n(r, s)).length !== 0) {
            await this.exec(t, "BEGIN IMMEDIATE");
            try {
              const i = (await n(r, s)).map(a => `ALTER TABLE ${r} ADD COLUMN ${a.name} ${a.type};`);
              i.length > 0 && (await this.exec(t, i.join(""))), await this.exec(t, "COMMIT");
            } catch (i) {
              throw await this.execUnchecked(t, "ROLLBACK").catch(() => {}), i;
            }
          }
        }
        afterAtomicBatch(t) {
          const n = this.atomicBatch;
          return n ? n.then(() => this.afterAtomicBatch(t)) : t();
        }
        exec(t, n) {
          return this.afterAtomicBatch(() => new Promise((r, s) => {
            t.db.exec(n, i => i ? (this.handleSQLiteError(t, `[storage ${this.name}] exec(): ${i}`), s(i)) : r());
          }));
        }
        getUnchecked(t, n) {
          return this.afterAtomicBatch(() => new Promise((r, s) => {
            t.db.get(n, (i, a) => i ? s(this.isSqliteInterruptError(i) ? new ct() : i) : r(a));
          }));
        }
        execUnchecked(t, n) {
          return this.afterAtomicBatch(() => new Promise((r, s) => {
            t.db.exec(n, i => i ? s(i) : r());
          }));
        }
        get(t, n) {
          return this.afterAtomicBatch(() => new Promise((r, s) => {
            t.db.get(n, (i, a) => i ? (this.handleSQLiteError(t, `[storage ${this.name}] get(): ${i}`), s(i)) : r(a));
          }));
        }
        getParams(t, n, r) {
          return this.afterAtomicBatch(() => new Promise((s, i) => {
            t.db.get(n, r, (a, o) => a ? (this.handleSQLiteError(t, `[storage ${this.name}] getParams(): ${a}`), i(a)) : s(o));
          }));
        }
        allParamsUnchecked(t, n, r = []) {
          return this.afterAtomicBatch(() => new Promise((s, i) => {
            t.db.all(n, r, (a, o) => a ? i(this.isSqliteInterruptError(a) ? new ct() : a) : s(o || []));
          }));
        }
        async measureUserTableBytes(t, n) {
          try {
            const r = bW(n),
              i = (await this.allParamsUnchecked(t, `PRAGMA table_info(${r})`)).map(d => String(d.name ?? "")).filter(d => EW(d));
            if (i.length === 0) return;
            const a = i.map(d => `COALESCE(LENGTH(CAST(${bW(d)} AS BLOB)), 0)`).join(" + "),
              l = (await this.allParamsUnchecked(t, `SELECT COUNT(*) AS keyCount, SUM(${a}) AS bytes FROM ${r}`))[0];
            return {
              keyCount: Number(l?.keyCount ?? 0),
              bytes: Number(l?.bytes ?? 0)
            };
          } catch (r) {
            this.logger.trace(`[storage ${this.name}] getStorageSizeBreakdown skipped table ${n}: ${r}`);
            return;
          }
        }
        allParams(t, n, r) {
          return this.afterAtomicBatch(() => new Promise((s, i) => {
            t.db.all(n, r, (a, o) => a ? (this.handleSQLiteError(t, `[storage ${this.name}] allParams(): ${a}`), i(a)) : s(o || []));
          }));
        }
        all(t, n) {
          return this.afterAtomicBatch(() => new Promise((r, s) => {
            t.db.all(n, (i, a) => i ? (this.handleSQLiteError(t, `[storage ${this.name}] all(): ${i}`), s(i)) : r(a));
          }));
        }
        transaction(t, n) {
          return this.afterAtomicBatch(() => new Promise((r, s) => {
            t.db.serialize(() => {
              t.db.run("BEGIN TRANSACTION"), n(), t.db.run("END TRANSACTION", i => i ? (this.handleSQLiteError(t, `[storage ${this.name}] transaction(): ${i}`), s(i)) : r());
            });
          }));
        }
        transactionAtomic(t, n) {
          return this.afterAtomicBatch(() => {
            const r = new Promise((i, a) => {
                t.db.serialize(() => {
                  let o;
                  const l = f => {
                      o ??= f;
                    },
                    d = f => {
                      this.handleSQLiteError(t, `[storage ${this.name}] transactionAtomic(): ${f}`), l(f);
                    };
                  t.db.run("BEGIN TRANSACTION", f => {
                    f && d(f);
                  }), n(l);
                  const u = t.db.prepare("END TRANSACTION", f => {
                      if (f) return d(f);
                      if (o) return u.finalize();
                      u.run(v => {
                        if (v) {
                          d(v), t.db.run("ROLLBACK", T => {
                            T && d(T), a(o ?? v);
                          });
                          return;
                        }
                        i();
                      }).finalize();
                    }),
                    m = t.db.prepare("ROLLBACK", f => {
                      if (f) return d(f), a(o ?? f);
                      if (!o) return m.finalize();
                      m.run(v => {
                        v && d(v);
                      }).finalize(() => a(o));
                    });
                });
              }),
              s = r.then(() => {}, () => {});
            return this.atomicBatch = s, s.then(() => {
              this.atomicBatch === s && (this.atomicBatch = void 0);
            }), r;
          });
        }
        prepare(t, n, r, s, i) {
          const a = t.db.prepare(n),
            o = l => {
              this.handleSQLiteError(t, `[storage ${this.name}] prepare(): ${l} (${n}). Details: ${s()}`), i?.(l);
            };
          a.on("error", o), r(a), a.finalize(l => {
            l && o(l), a.removeListener("error", o);
          });
        }
        runParams(t, n, r) {
          return this.afterAtomicBatch(() => new Promise((s, i) => {
            t.db.run(n, r, a => a ? (this.handleSQLiteError(t, `[storage ${this.name}] runParams(): ${a}`), i(a)) : s());
          }));
        }