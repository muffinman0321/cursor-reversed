8898(e, t, r) {
      "use strict";

      r.d(t, {
        DH: () => c
      });
      var n = r(73024),
        s = r(76760),
        o = r(77314),
        i = r(22544);
      const a = "session.sqlite";
      class c {
        constructor(e, t) {
          if (this.storageDir = e, this.observer = t, 0 === e.length) throw new Error("Agent host storage needs a non-empty storageDir");
          this.sessionsDir = s.join(e, "sessions"), this.globalDbPath = s.join(e, "data.sqlite");
        }
        openGlobalStore() {
          return this.open("global", this.globalDbPath);
        }
        sessionDir(e) {
          return (0, o.M)(e), s.join(this.sessionsDir, e);
        }
        sessionDbPath(e) {
          return s.join(this.sessionDir(e), a);
        }
        sessionDbRelPath(e) {
          return this.relPath(this.sessionDbPath(e));
        }
        hasSessionStore(e) {
          return (0, i.Is)(this.sessionDbPath(e));
        }
        openSessionStore(e) {
          return this.open("session", this.sessionDbPath(e));
        }
        readSessionStore(e) {
          const t = this.sessionDbPath(e);
          return i.Zg.openReadOnly(t, {
            store: "session",
            relPath: this.relPath(t),
            observer: this.observer
          });
        }
        open(e, t) {
          return i.Zg.open(t, {
            store: e,
            relPath: this.relPath(t),
            observer: this.observer
          });
        }
        deleteSessionDir(e) {
          const t = this.sessionDir(e);
          try {
            n.rmSync(t, {
              recursive: !0,
              force: !0
            });
          } catch (e) {
            throw (0, i.rD)(e, this.relPath(t));
          }
        }
        relPath(e) {
          return s.relative(this.storageDir, e).split(s.sep).join("/");
        }
        listSessionIds() {
          let e;
          try {
            e = n.readdirSync(this.sessionsDir, {
              withFileTypes: !0
            });
          } catch (e) {
            if ("ENOENT" === (0, i.CA)(e).code) return [];
            throw (0, i.rD)(e, this.relPath(this.sessionsDir));
          }
          return e.filter(e => e.isDirectory() && (0, o._)(e.name) && (0, i.Ze)(s.join(this.sessionsDir, e.name, a))).map(e => e.name).sort();
        }
      }
    },
    42956(e, t, r) {
      "use strict";

      r.d(t, {
        V: () => s,
        a: () => o
      });
      const n = new WeakMap();
      function s(e, t) {
        return n.set(e, t), e;
      }
      function o(e) {
        return n.get(e);
      }
    },
    47825(e, t, r) {
      "use strict";

      r.d(t, {
        I: () => s,
        g: () => o
      });
      const n = (0, r(33002).cF)(Symbol("agent-host.blob-reads"), void 0);
      function s(e, t) {
        const r = {
          source: t,
          counts: {
            hits: 0,
            misses: 0,
            errors: 0
          }
        };
        return {
          ctx: e.with(n, r),
          ...r
        };
      }
      function o(e, t, r) {
        const s = e.get(n);
        void 0 !== s && s.source === t && ("hit" === r ? s.counts.hits++ : "miss" === r ? s.counts.misses++ : s.counts.errors++);
      }
    },
    67640(e, t, r) {
      "use strict";

      r.d(t, {
        Pz: () => p,
        Qf: () => f,
        zj: () => g
      });
      var n = r(33002),
        s = r(37949),
        o = r(98875),
        i = r(47825),
        a = r(22544);
      const c = 6e4,
        l = {
          component: "storage"
        },
        u = (0, s.h)("agent-host:storage"),
        d = {
          hydrate: "agentHostStorage.hydrateSession",
          checkpoint: "agentHostStorage.writeCheckpoint",
          list: "agentHostStorage.listSessions"
        };
      class p {
        constructor(e, t) {
          this.args = e, this.lastWarnAtMs = new Map(), this.storageObserver = e => {
            try {
              this.observe(e);
            } catch (e) {
              this.reportSinkFailure(e);
            }
          }, this.runWithSpan = t?.runWithSpan ?? o.uj, this.sessionEnabled = void 0 !== e.ctx || void 0 !== e.metrics || void 0 !== e.onStorageFault;
        }
        reportBlobReads(e, t, r, n) {
          const s = n.hits + n.misses + n.errors;
          this.distribution("blob_read_count", n.hits, {
            source: r,
            result: "hit"
          }), this.distribution("blob_read_count", n.misses, {
            source: r,
            result: "miss"
          }), this.distribution("blob_read_count", n.errors, {
            source: r,
            result: "error"
          }), this.observeSink(() => {
            const t = (0, o.fU)(e);
            void 0 !== t && m(t, {
              "agent_host.storage.blob_read.source": r,
              "agent_host.storage.blob_read.count": s,
              "agent_host.storage.blob_read.hit_count": n.hits,
              "agent_host.storage.blob_read.miss_count": n.misses,
              "agent_host.storage.blob_read.error_count": n.errors
            });
          }), this.observeSink(() => {
            u.info(e, "Turn terminal blob reads", {
              ...l,
              sessionId: t,
              source: r,
              count: s,
              hits: n.hits,
              misses: n.misses,
              errors: n.errors
            });
          }), "host_sqlite" === r && n.misses > 0 && this.runtimeFault("host_blob_missing");
        }
        beginBlobReadSummary(e, t, r) {
          if (void 0 === r) return {
            ctx: e,
            finish: () => {}
          };
          const n = (0, i.I)(e, r);
          return {
            ctx: n.ctx,
            finish: () => this.reportBlobReads(n.ctx, t, n.source, n.counts)
          };
        }
        runtimeFault(e) {
          this.distribution(e, 1, {
            store: "session"
          }), this.fault({
            kind: e,
            store: "session"
          });
        }
        rejectHostOwnedLegacyBlobRead() {
          throw this.runtimeFault("host_owned_legacy_blob_read"), new Error("Host-owned session attempted a legacy blob read");
        }
        async timeAsync(e, t, r, n) {
          if (!this.sessionEnabled) return r(t);
          const s = performance.now();
          try {
            const o = await this.runWithParentedSpan(e, t, r, n);
            return this.distribution(`${e}_ms`, performance.now() - s, {
              outcome: "ok"
            }), o;
          } catch (t) {
            throw this.distribution(`${e}_ms`, performance.now() - s, {
              outcome: "error"
            }), t;
          }
        }
        time(e, t, r, n) {
          if (!this.sessionEnabled) return r();
          const s = Date.now(),
            o = performance.now();
          try {
            const i = r(),
              a = performance.now() - o;
            return this.distribution(`${e}_ms`, a, {
              outcome: "ok"
            }), this.recordCompletedSpan(e, t, s, a, () => ({
              outcome: "ok",
              ...n?.(i)
            })), i;
          } catch (r) {
            const n = performance.now() - o;
            throw this.distribution(`${e}_ms`, n, {
              outcome: "error"
            }), this.recordCompletedSpan(e, t, s, n, () => h(r)), r;
          }
        }
        async runWithParentedSpan(e, t, r, n) {
          if (void 0 === (0, o.fU)(t) || !0 === t.get(o.n3)) return r(t);
          let s;
          try {
            return await this.runWithSpan(t.withName(d[e]), async (e, t) => {
              s = (async () => {
                try {
                  return {
                    kind: "ok",
                    value: await r(e)
                  };
                } catch (e) {
                  return {
                    kind: "error",
                    error: e
                  };
                }
              })();
              const o = await s;
              if ("ok" === o.kind) return this.observeSink(() => {
                m(t, {
                  outcome: "ok",
                  ...n?.(o.value)
                });
              }), o.value;
              throw this.observeSink(() => {
                m(t, h(o.error));
              }), o.error;
            });
          } catch (e) {
            if (void 0 !== s) {
              const t = await s;
              if ("error" === t.kind) throw e !== t.error && this.reportSinkFailure(e), t.error;
              return this.reportSinkFailure(e), t.value;
            }
            return this.reportSinkFailure(e), r(t);
          }
        }
        recordCompletedSpan(e, t, r, n, s) {
          void 0 !== (0, o.fU)(t) && !0 !== t.get(o.n3) && this.observeSink(() => {
            (0, o.xd)(t.withName(d[e]), {
              startTime: r,
              attributes: s()
            }, r + n);
          });
        }
        observeSink(e) {
          try {
            e();
          } catch (e) {
            this.reportSinkFailure(e);
          }
        }
        observe(e) {
          const t = {
            ...l,
            store: e.store,
            relPath: e.relPath
          };
          switch (e.kind) {
            case "opened":
              return this.distribution("open_ms", e.durationMs, {
                store: e.store,
                outcome: "ok",
                created: String(e.created)
              }), this.debug("Agent host store opened", {
                ...t,
                created: e.created,
                durationMs: e.durationMs
              }), void this.warnIfSlow(e, t);
            case "open_failed":
              return this.distribution("open_ms", e.durationMs, {
                store: e.store,
                outcome: "error"
              }), e.error instanceof a.C8 ? void this.debug("Agent host store is not committed yet", {
                ...t,
                durationMs: e.durationMs
              }) : void (this.warnIfContention(e, t) || (this.fault({
                ...e,
                kind: "open_failed"
              }), this.debug("Agent host store open failed", {
                ...t,
                code: e.code,
                sqliteErrcode: e.sqliteErrcode,
                durationMs: e.durationMs
              })));
            case "transaction":
              return this.distribution("transaction_ms", e.durationMs, {
                store: e.store,
                outcome: e.outcome
              }), void ("committed" === e.outcome ? (this.debug("Agent host store transaction committed", {
                ...t,
                durationMs: e.durationMs
              }), this.warnIfSlow(e, t)) : "rollback_failed" === e.outcome ? (this.fault({
                kind: "rollback_failed",
                store: e.store,
                relPath: e.relPath,
                durationMs: e.durationMs,
                code: e.code,
                sqliteErrcode: e.sqliteErrcode
              }), this.error("Agent host store transaction failed and could not roll back; the file may be inconsistent", {
                ...t,
                code: e.code,
                sqliteErrcode: e.sqliteErrcode,
                durationMs: e.durationMs
              })) : this.warnIfContention(e, t) || this.debug("Agent host store transaction rolled back", {
                ...t,
                code: e.code,
                sqliteErrcode: e.sqliteErrcode,
                durationMs: e.durationMs
              }));
            case "closed_store_use":
              return void this.warnRateLimited("closed", e.relPath, "Agent host store used after close", t);
          }
        }
        fault(e) {
          try {
            this.args.onStorageFault?.(e);
          } catch (e) {
            this.reportSinkFailure(e);
          }
        }
        distribution(e, t, r) {
          try {
            this.args.metrics?.distribution({
              stat: `agent_host.storage.${e}`,
              value: t,
              ...(void 0 === r ? {} : {
                tags: r
              })
            });
          } catch (e) {
            this.reportSinkFailure(e);
          }
        }
        reportSinkFailure(e) {
          const t = Date.now(),
            r = this.lastWarnAtMs.get("sink:");
          void 0 !== r && t - r < c || (this.lastWarnAtMs.set("sink:", t), y("Agent host storage sink failed", e));
        }
        ctx() {
          return this.args.ctx?.() ?? (0, n.q6)();
        }
        debug(e, t) {
          void 0 !== this.args.ctx && u.debug(this.args.ctx(), e, t);
        }
        error(e, t) {
          u.error(this.ctx(), e, void 0, t);
        }
        warnIfSlow(e, t) {
          e.durationMs > 1e3 && this.warnRateLimited("slow", e.relPath, `Agent host store ${"opened" === e.kind ? "open" : "transaction"} waited on a peer`, {
            ...t,
            durationMs: e.durationMs
          });
        }
        warnIfContention(e, t) {
          return (5 === (r = e.sqliteErrcode) || 6 === r) && (this.fault({
            kind: "busy_exhausted",
            store: e.store,
            relPath: e.relPath,
            durationMs: e.durationMs,
            code: e.code,
            sqliteErrcode: e.sqliteErrcode
          }), this.warnRateLimited("busy", e.relPath, `Agent host store ${"open_failed" === e.kind ? "open" : "transaction"} gave up waiting for a peer`, {
            ...t,
            sqliteErrcode: e.sqliteErrcode,
            durationMs: e.durationMs
          }), !0);
          var r;
        }
        warnRateLimited(e, t, r, n) {
          const s = `${e}:${t}`,
            o = Date.now(),
            i = this.lastWarnAtMs.get(s);
          void 0 !== i && o - i < c || (this.lastWarnAtMs.set(s, o), u.warn(this.ctx(), r, n));
        }
      }
      function m(e, t) {
        for (const [r, n] of Object.entries(t)) e.setAttribute(r, n);
      }
      function h(e) {
        const {
          code: t,
          sqliteErrcode: r
        } = (0, a.CA)(e);
        return {
          outcome: "error",
          "error.type": e instanceof Error ? e.name : typeof e,
          ...(void 0 === t ? {} : {
            "error.code": t
          }),
          ...(void 0 === r ? {} : {
            "error.sqlite_errcode": r
          })
        };
      }
      function f(e) {
        const t = t => t.split(e.storageDir).join("<storageDir>");
        let r;
        const n = e => {
          try {
            e();
          } catch (e) {
            const t = Date.now();
            if (void 0 !== r && t - r < c) return;
            r = t, y("Agent host storage logger failed", e);
          }
        };
        return {
          info: r => {
            n(() => u.info(e.ctx(), t(r), l));
          },
          warn: r => {
            n(() => u.warn(e.ctx(), t(r), l));
          },
          error: (r, s, o) => {
            n(() => u.error(e.ctx(), t(r), g(s, e.storageDir), {
              ...Object.fromEntries(Object.entries(o ?? {}).map(([e, r]) => [e, "string" == typeof r ? t(r) : r])),
              ...l
            }));
          }
        };
      }
      function g(e, t) {
        if (void 0 === e) return;
        const r = e => e.split(t).join("<storageDir>");
        if (!(e instanceof Error)) return new Error(r(String(e)));
        const n = new Error(r(e.message));
        return n.name = e.name, n.stack = void 0 === e.stack ? void 0 : r(e.stack), n;
      }
      function y(e, t) {
        try {
          console.warn(e, t instanceof Error ? t.name : typeof t);
        } catch (e) {
          e instanceof Error && e.name;
        }
      }
      p.none = new p({});
    },
    77314(e, t, r) {
      "use strict";

      r.d(t, {
        M: () => o,
        _: () => s
      });
      const n = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
      function s(e) {
        return n.test(e) && !e.includes("..");
      }
      function o(e) {
        if (!s(e)) throw new Error(`Invalid sessionId ${JSON.stringify(e)}: must be one path segment, start with a letter or digit, use only [A-Za-z0-9._-], and be at most 128 chars`);
      }
    },
    22544(e, t, r) {
      "use strict";

      r.d(t, {
        Zg: () => E,
        C8: () => y,
        df: () => w,
        CA: () => m,
        Ze: () => v,
        Is: () => _,
        rD: () => h
      });
      var n = r(73024),
        s = r(76760);
      const o = "PRAGMA auto_vacuum = INCREMENTAL;",
        i = "PRAGMA user_version = 1;",
        a = "PRAGMA journal_mode = WAL;",
        c = "PRAGMA synchronous = NORMAL;",
        l = "PRAGMA wal_autocheckpoint = 1000;",
        u = ["CREATE TABLE IF NOT EXISTS ItemTable (key TEXT UNIQUE ON CONFLICT REPLACE, value BLOB);", "CREATE TABLE IF NOT EXISTS cursorDiskKV (key TEXT UNIQUE ON CONFLICT REPLACE, value BLOB);"];
      function d() {
        return process.getBuiltinModule("node:sqlite");
      }
      const p = 5e3;
      function m(e) {
        if (!(e instanceof Error)) return {};
        const t = "code" in e ? e.code : void 0,
          r = "errcode" in e ? e.errcode : void 0;
        return {
          code: "string" == typeof t ? t : void 0,
          sqliteErrcode: "number" == typeof r ? r : void 0
        };
      }
      function h(e, t) {
        const {
          code: r
        } = m(e);
        return void 0 === r ? e : Object.assign(new Error(`${r} on ${t}`), {
          code: r
        });
      }
      function f(e, t) {
        return e.prepare(`PRAGMA ${t}`).get()?.[t];
      }
      function g(e) {
        const t = new (d().DatabaseSync)(e, {
          enableForeignKeyConstraints: !1
        });
        try {
          return t.exec("PRAGMA busy_timeout = 5000;"), 2 !== f(t, "auto_vacuum") && t.exec(o), 1 !== f(t, "user_version") && t.exec(i), function (e) {
            const t = performance.now() + p,
              r = new Int32Array(new SharedArrayBuffer(4));
            for (;;) try {
              return void e.exec(a);
            } catch (e) {
              if (5 !== m(e).sqliteErrcode || performance.now() >= t) throw e;
              Atomics.wait(r, 0, 0, 10);
            }
          }(t), t.exec(c + l + u.join("")), t;
        } catch (e) {
          throw t.close(), e;
        }
      }
      class y extends Error {
        constructor(e) {
          super(`${e} exists but holds no store yet`), this.name = "AgentHostStoreEmptyError";
        }
      }
      class w extends Error {
        constructor(e) {
          super(`${e} exists and is not a regular file`), this.name = "AgentHostStoreNotAFileError";
        }
      }
      function v(e) {
        try {
          return n.lstatSync(e).isFile();
        } catch {
          return !1;
        }
      }
      function _(e) {
        try {
          return n.lstatSync(e), !0;
        } catch (e) {
          const {
            code: t
          } = m(e);
          return "ENOENT" !== t && "ENOTDIR" !== t;
        }
      }
      function b(e) {
        const t = Array.from(e, e => e.codePointAt(0) ?? 0);
        for (; t.length > 0;) {
          const e = t[t.length - 1];
          if (e < 1114111) {
            const r = e + 1;
            return t[t.length - 1] = r >= 55296 && r <= 57343 ? 57344 : r, String.fromCodePoint(...t);
          }
          t.pop();
        }
        return new Uint8Array(0);
      }
      function S(e) {
        if (e.includes("\0") || !e.isWellFormed()) throw new TypeError(`Key must be well-formed text without NUL: ${JSON.stringify(e)}`);
      }
      class k {
        constructor(e, t, r) {
          this.guard = r, this.getStmt = e.prepare(`SELECT value FROM ${t} WHERE key = ?`), this.setStmt = e.prepare(function (e) {
            return function (e) {
              return `INSERT INTO ${e} (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value WHERE value IS NOT excluded.value`;
            }(e).replace("VALUES (?, ?)", "VALUES (?, COALESCE(?, X''))");
          }(t)), this.deleteStmt = e.prepare(`DELETE FROM ${t} WHERE key = ?`);
          const n = "WHERE key >= ? AND key < ? AND value IS NOT NULL ORDER BY key";
          this.keysStmt = e.prepare(`SELECT key FROM ${t} ${n}`), this.entriesStmt = e.prepare(`SELECT key, value FROM ${t} ${n}`);
        }
        get(e) {
          return S(e), this.guard(() => this.getStmt.get(e)?.value ?? void 0);
        }
        set(e, t) {
          S(e), this.guard(() => this.setStmt.run(e, t));
        }
        delete(e) {
          S(e), this.guard(() => this.deleteStmt.run(e));
        }
        keys(e) {
          return S(e), this.guard(() => this.keysStmt.all(e, b(e)).map(e => String(e.key)));
        }
        entries(e) {
          return S(e), this.guard(() => this.entriesStmt.all(e, b(e)).map(e => ({
            key: String(e.key),
            value: e.value
          })));
        }
      }
      class I {
        constructor(e) {
          this.raw = e;
        }
        get(e) {
          const t = this.raw.get(e);
          return void 0 === t ? void 0 : this.parse(t, e);
        }
        set(e, t) {
          null == t ? this.raw.delete(e) : this.raw.set(e, JSON.stringify(t));
        }
        delete(e) {
          this.raw.delete(e);
        }
        keys(e = "") {
          return this.raw.keys(e);
        }
        entries(e = "") {
          return this.raw.entries(e).map(({
            key: e,
            value: t
          }) => ({
            key: e,
            value: this.parse(t, e)
          }));
        }
        parse(e, t) {
          const r = e instanceof Uint8Array ? new TextDecoder().decode(e) : e;
          if ("string" != typeof r) throw new Error(`Unexpected column type for key ${t}`);
          try {
            return JSON.parse(r);
          } catch (e) {
            throw new Error(`Value at key ${t} is not valid JSON`, {
              cause: e
            });
          }
        }
      }
      class x {
        constructor(e) {
          this.raw = e;
        }
        get(e) {
          const t = this.raw.get(e);
          return void 0 === t ? void 0 : this.bytes(t, e);
        }
        set(e, t) {
          if (!(t instanceof Uint8Array)) throw new TypeError(`Blob for key ${e} must be a Uint8Array`);
          this.raw.set(e, t);
        }
        delete(e) {
          this.raw.delete(e);
        }
        keys(e = "") {
          return this.raw.keys(e);
        }
        entries(e = "") {
          return this.raw.entries(e).map(({
            key: e,
            value: t
          }) => ({
            key: e,
            value: this.bytes(t, e)
          }));
        }
        bytes(e, t) {
          if (e instanceof Uint8Array) return e;
          if ("string" == typeof e) return new TextEncoder().encode(e);
          throw new Error(`Unexpected column type for key ${t}`);
        }
      }
      class E {
        constructor(e, t, r, n, s) {
          this.db = e, this.path = t, this.relPath = r, this.created = n, this.emit = s, this.closed = !1;
          const o = e => this.guard(e);
          this.items = new I(new k(e, "ItemTable", o)), this.blobs = new x(new k(e, "cursorDiskKV", o));
        }
        static open(e, t) {
          return E.openWith(e, t, !1);
        }
        static openReadOnly(e, t) {
          return E.openWith(e, t, !0);
        }
        static openWith(e, t, r) {
          const o = t?.relPath ?? s.basename(e),
            {
              store: i,
              observer: a
            } = t ?? {},
            c = void 0 !== i && void 0 !== a ? e => a({
              ...e,
              store: i,
              relPath: o
            }) : () => {},
            l = performance.now();
          let u,
            p = !1;
          try {
            r || (p = function (e, t) {
              try {
                n.mkdirSync(s.dirname(e), {
                  recursive: !0,
                  mode: 448
                });
                let r = !0;
                try {
                  n.writeFileSync(e, new Uint8Array(), {
                    mode: 384,
                    flag: "wx"
                  });
                } catch (e) {
                  if ("EEXIST" !== m(e).code) throw e;
                  r = !1;
                }
                if (!v(e)) throw new w(t);
                return r;
              } catch (e) {
                throw h(e, t);
              }
            }(e, o));
            const t = r ? function (e, t) {
              if (_(e) && !v(e)) throw new w(t);
              const r = new (d().DatabaseSync)(e, {
                readOnly: !0,
                enableForeignKeyConstraints: !1
              });
              try {
                r.exec("PRAGMA busy_timeout = 5000;");
                if (0 === ("object" == typeof (n = r.prepare("SELECT count(*) AS n FROM sqlite_master WHERE name = 'ItemTable'").get()) && null !== n && "n" in n && "number" == typeof n.n ? n.n : 0)) throw new y(t);
                return r;
              } catch (e) {
                throw r.close(), e;
              }
              var n;
            }(e, o) : g(e);
            try {
              u = new E(t, e, o, p, c);
            } catch (e) {
              throw t.close(), e;
            }
          } catch (e) {
            throw c({
              kind: "open_failed",
              durationMs: performance.now() - l,
              error: e,
              ...m(e)
            }), e;
          }
          try {
            c({
              kind: "opened",
              created: p,
              durationMs: performance.now() - l
            });
          } catch (e) {
            throw u.close(), e;
          }
          return u;
        }
        transaction(e) {
          return this.guard(() => this.runTransaction(e));
        }
        dataVersion() {
          const e = this.guard(() => f(this.db, "data_version"));
          if ("number" == typeof e) return e;
          if ("bigint" == typeof e) return Number(e);
          throw new Error(`Unexpected data_version for ${this.relPath}`);
        }
        runTransaction(e) {
          const t = performance.now();
          let r;
          try {
            this.db.exec("BEGIN IMMEDIATE");
            const t = e();
            if (("object" == typeof (n = t) || "function" == typeof n) && null !== n && "then" in n && "function" == typeof n.then) throw new TypeError(`Transaction on ${this.relPath} needs a synchronous callback; it returned a promise`);
            return this.guard(() => this.db.exec("COMMIT")), t;
          } catch (e) {
            if (r = {
              outcome: "rolled_back",
              error: e
            }, !this.closed) try {
              this.db.exec("ROLLBACK");
            } catch (t) {
              if (!(t instanceof Error && t.message.includes("no transaction is active"))) throw r = {
                outcome: "rollback_failed",
                error: t
              }, new AggregateError([e, t], `Transaction on ${this.relPath} failed and could not roll back`);
            }
            throw e;
          } finally {
            this.emit({
              kind: "transaction",
              durationMs: performance.now() - t,
              outcome: r?.outcome ?? "committed",
              ...m(r?.error)
            });
          }
          var n;
        }
        get isClosed() {
          return this.closed;
        }
        close() {
          this.closed || (this.closed = !0, this.db.close());
        }
        guard(e) {
          if (this.closed) throw this.emit({
            kind: "closed_store_use"
          }), new Error(`Agent host store ${this.relPath} is closed`);
          return e();
        }
      }
    },
    47030(e, t, r) {
      "use strict";

      r.d(t, {
        Bk: () => a,
        Fo: () => i,
        We: () => d,
        d_: () => o,
        ve: () => u
      });
      var n = r(46144),
        s = r(20600);
      function o(e, t) {
        return e.isBlobDurable?.(t) ?? !0;
      }
      function i(e) {
        const t = e.buffer;
        return "undefined" != typeof SharedArrayBuffer && t instanceof SharedArrayBuffer ? new Uint8Array(e) : new Uint8Array(t, e.byteOffset, e.byteLength);
      }
      async function a(e) {
        const t = await crypto.subtle.digest("SHA-256", i(e));
        return new Uint8Array(t);
      }
      const c = (0, n.v5)("agent_kv.in_memory.get_blob.duration_ms", {
          description: "Duration of InMemoryBlobStore getBlob operations in milliseconds"
        }),
        l = (0, n.v5)("agent_kv.in_memory.set_blob.duration_ms", {
          description: "Duration of InMemoryBlobStore setBlob operations in milliseconds"
        });
      class u {
        constructor() {
          this.blobs = new Map();
        }
        getBlob(e, t) {
          const r = performance.now();
          try {
            const e = this.blobs.get((0, s.nj)(t));
            return Promise.resolve(e);
          } finally {
            const t = performance.now() - r;
            c.histogram(e, t);
          }
        }
        setBlob(e, t, r) {
          const n = performance.now();
          try {
            return this.blobs.set((0, s.nj)(t), r), Promise.resolve();
          } finally {
            const t = performance.now() - n;
            l.histogram(e, t);
          }
        }
        setBlobLocallyOnly(e, t, r) {
          return this.setBlob(e, t, r);
        }
        flush(e) {
          return Promise.resolve();
        }
      }
      class d {
        constructor() {
          this.store = new Map();
        }
        set(e, t) {
          this.store.set(e, t);
        }
        subscribe(e, t) {
          return () => {};
        }
        get(e) {
          const t = this.store.get(e);
          if (void 0 === t) throw new Error(`Key ${String(e)} not found in store`);
          return t;
        }
      }
    }