"use strict";

      r.d(t, {
        uU: () => Se,
        KC: () => he,
        rw: () => me
      });
      var n = r(73024),
        s = r(48161),
        o = r(76760),
        i = r(75919),
        a = r(14507),
        c = r(56215),
        l = r(17479),
        u = r(81958);
      function d(e) {
        try {
          return n.readFileSync(e, "utf8");
        } catch (e) {
          if ((0, a._)(e, "ENOENT")) return;
          throw e;
        }
      }
      const p = u.Yj().regex(/^[0-9a-f]{64}$/, "is not a sha256 hex digest");
      function m(e, t, {
        where: r,
        noun: n
      }) {
        const s = e.safeParse(t);
        if (!s.success) {
          const e = s.error.issues[0],
            t = void 0 === e ? "" : ` at ${e.path.join(".") || "<root>"}`;
          throw new Error(`${r}: invalid ${n}${t}: ${e?.message ?? "unknown"}`);
        }
        return s.data;
      }
      function h(e, t) {
        const r = d(e);
        return void 0 === r ? void 0 : t(JSON.parse(r), e);
      }
      function f(e, t) {
        !function (e, t) {
          n.mkdirSync(o.dirname(e), {
            recursive: !0
          });
          const r = `${e}.${process.pid}.${Date.now().toString(36)}`;
          try {
            n.writeFileSync(r, t), n.renameSync(r, e);
          } catch (e) {
            throw n.rmSync(r, {
              force: !0
            }), e;
          }
        }(e, `${JSON.stringify(t, null, 2)}\n`);
      }
      const g = u.Ik({
        schema: u.eu(1),
        generation: p,
        label: u.Yj(),
        builtAt: u.Yj().optional(),
        servedAt: u.Yj(),
        pid: u.ai().int().nonnegative()
      });
      function y(e, t) {
        return m(g, e, {
          where: t,
          noun: "last-served record"
        });
      }
      function w(e) {
        return o.join(e, "last-served.json");
      }
      u.Ik({
        schema: u.eu(1),
        pid: u.ai().int().nonnegative(),
        writtenAt: u.Yj(),
        enabledBy: u.k5(["gate", "env"]),
        interfaceRevision: u.ai().int(),
        requiredCapabilities: u.YO(u.Yj()),
        natives: u.YO(u.Yj()),
        clientVersion: u.Yj().optional(),
        floor: u.Ik({
          generation: u.Yj(),
          label: u.Yj(),
          builtAt: u.Yj().optional(),
          commit: u.Yj().optional(),
          source: u.k5(["floor", "static"])
        }),
        timing: u.Ik({
          pollIntervalMs: u.ai().nullable(),
          requestIdleTimeoutMs: u.ai().nullable()
        }).optional()
      });
      function v(e, t = process.pid) {
        return o.join(e, "hosts", `${t}.json`);
      }
      var _ = r(28967);
      const b = u.Ik({
        schema: u.eu(1),
        pid: u.ai().int().positive(),
        attempts: u.YO(u.Ik({
          generation: p,
          install: u.Yj(),
          phase: u.k5(["evaluate", "turn"]),
          since: u.Yj()
        })),
        reportedBy: u.ai().int().positive().optional()
      });
      function S(e) {
        return o.join(e, "attempts");
      }
      function k(e, t) {
        return o.join(S(e), `${t}.json`);
      }
      function I(e, t) {
        n.rmSync(k(e, t), {
          force: !0
        });
      }
      function x(e) {
        if (e === process.pid) return !0;
        try {
          return process.kill(e, 0), !0;
        } catch (e) {
          return !(0, a._)(e, "ESRCH");
        }
      }
      u.Ik({
        schema: u.eu(1),
        pid: u.ai().int().nonnegative(),
        writtenAt: u.Yj(),
        generations: u.YO(p)
      });
      function E(e, t) {
        return o.join(function (e) {
          return o.join(e, "serving");
        }(e), `${t}.json`);
      }
      function C(e) {
        n.rmSync(E(e, process.pid), {
          force: !0
        });
      }
      var T = r(84990);
      function P(e) {
        return {
          mainVersion: e.mainVersion,
          builtAt: e.builtAt,
          rollback: "rollback" === e.kind
        };
      }
      function A({
        versionsDir: e,
        generation: t
      }) {
        if (void 0 !== t && /^[A-Za-z0-9._-]+$/.test(t)) try {
          return P((0, T.WI)(o.join(e, t)));
        } catch {
          return;
        }
      }
      function J(e, t, r) {
        return !0 === e.rollback || void 0 === t || (0, T.Oj)(t, r) >= 0;
      }
      function R(e, t, {
        lastServed: r
      } = {}) {
        const n = void 0 === e.builtAt ? Number.NaN : Date.parse(e.builtAt);
        if (Number.isNaN(n)) return;
        const s = (0, T.K1)({
            candidateBuiltAt: t.builtAt,
            floorBuiltAt: e.builtAt
          }),
          o = void 0 === e.version ? void 0 : (0, T.VW)(e.version);
        if (void 0 === o) return void 0 === s ? void 0 : {
          check: "floor",
          message: s
        };
        const i = void 0 === t.mainVersion ? void 0 : (0, T.VW)(t.mainVersion);
        return function (e, t, r) {
          const n = Date.parse(t.builtAt);
          return n >= e && (void 0 === r || n >= Date.parse(r.builtAt));
        }(n, t, r) && J(t, i, o) ? void 0 : void 0 !== o.pre ? void 0 !== s ? {
          check: "floor",
          message: s
        } : J(t, i, o) ? void 0 : {
          check: "older",
          message: `records ${t.mainVersion}, older than this client's ${e.version}, and is not a rollback`
        } : void 0 === i ? {
          check: "floor",
          message: s ?? `packed ${t.builtAt}, before the module this client last served (packed ${r?.builtAt})`
        } : function (e, t) {
          return e.major > t.major || e.major === t.major && e.minor > t.minor;
        }(i, o) ? void 0 : {
          check: "before_cut",
          message: `records ${t.mainVersion}, from before the ${o.major}.${o.minor} release branch was cut; this client's built-in module already has that code`
        };
      }
      var B = r(75405);
      const M = 864e5,
        q = u.Ik({
          generation: p,
          label: u.Yj(),
          install: u.Yj(),
          clientVersion: u.Yj().optional(),
          revertedAt: u.Yj(),
          trigger: u.Yj(),
          pid: u.ai().int().nonnegative()
        }),
        O = u.Ik({
          schema: u.eu(1),
          reverts: u.YO(q)
        });
      function D(e) {
        return o.join(e, "reverted.json");
      }
      function N(e) {
        return h(D(e), (e, t) => m(O, e, {
          where: t,
          noun: "reverted record"
        }));
      }
      function U(e, t) {
        const r = Date.parse(e.revertedAt);
        return !Number.isNaN(r) && r <= t && t - r < M;
      }
      const F = 6e5;
      class $ {
        constructor(e) {
          this.options = e, this.mine = new Map(), this.finished = new Set(), this.said = new Set();
        }
        held(e) {
          try {
            return function (e, {
              install: t,
              clientVersion: r,
              now: n
            }) {
              return e?.reverts.find(e => e.install === t && e.clientVersion === r && U(e, n));
            }(N(this.options.rootDir), {
              install: e,
              clientVersion: this.options.clientVersion,
              now: this.options.now()
            });
          } catch (e) {
            return void this.sayOnce(`ignoring ${D(this.options.rootDir)}: ${(0, l.g)(e)}`);
          }
        }
        hold(e) {
          const t = this.options.now(),
            {
              clientVersion: r
            } = this.options,
            n = {
              ...e,
              ...(void 0 === r ? {} : {
                clientVersion: r
              }),
              revertedAt: new Date(t).toISOString(),
              pid: process.pid
            };
          let s = [];
          try {
            s = N(this.options.rootDir)?.reverts ?? [];
          } catch (e) {
            this.sayOnce(`replacing ${D(this.options.rootDir)}: ${(0, l.g)(e)}`);
          }
          try {
            !function (e, t, r, n) {
              const s = {
                schema: 1,
                reverts: [...t.filter(e => e.generation !== r.generation && U(e, n)), r].slice(-16)
              };
              f(D(e), s);
            }(this.options.rootDir, s, n, t);
          } catch (t) {
            this.sayOnce(`revert of ${e.generation.slice(0, 12)} not recorded: ${(0, l.g)(t)}`), this.options.onWriteFailed?.("reverted", t);
          }
          return n;
        }
        crashLoop({
          generation: e,
          install: t,
          label: r
        }) {
          const n = this.options.now(),
            s = this.deadRecords().filter(e => e.attempts.some(e => e.install === t && n - Date.parse(e.since) < F));
          if (!(s.length < 2)) return this.options.log(`${s.length} extension hosts (pid ${s.map(e => e.pid).join(", ")}) died with ${e.slice(0, 12)} unfinished within 10 minutes`), this.hold({
            generation: e,
            label: r(),
            install: t,
            trigger: "crash_loop"
          });
        }
        lostHosts() {
          const e = this.options.now(),
            t = [];
          for (const r of this.deadRecords()) if (void 0 === r.reportedBy) {
            for (const e of r.attempts) t.push({
              pid: r.pid,
              generation: e.generation,
              phase: e.phase
            });
            this.write({
              ...r,
              reportedBy: process.pid
            });
          } else {
            r.attempts.every(t => e - Date.parse(t.since) >= F) && this.remove(r.pid);
          }
          return t;
        }
        begin({
          generation: e,
          install: t
        }, r) {
          const n = `${t}:${r}`,
            s = this.mine.get(n);
          void 0 === s ? (this.mine.set(n, {
            attempt: {
              generation: e,
              install: t,
              phase: r,
              since: new Date(this.options.now()).toISOString()
            },
            open: 1
          }), this.writeMine()) : s.open += 1;
        }
        end(e, t) {
          const r = `${e}:${t}`,
            n = this.mine.get(r);
          void 0 !== n && (n.open -= 1, n.open <= 0 && (this.mine.delete(r), this.writeMine()));
        }
        turnStarted(e) {
          this.finished.has(e.install) || this.begin(e, "turn");
        }
        turnSettled(e) {
          this.end(e, "turn");
        }
        turnCompleted(e) {
          this.finished.add(e), this.mine.delete(`${e}:turn`) && this.writeMine();
        }
        removeMine() {
          this.remove(process.pid);
        }
        deadRecords() {
          let e;
          try {
            e = function (e) {
              let t;
              try {
                t = n.readdirSync(S(e));
              } catch (e) {
                if ((0, a._)(e, "ENOENT")) return {
                  records: [],
                  unreadable: []
                };
                throw e;
              }
              const r = [],
                s = [];
              for (const n of t) {
                if (!/^\d+\.json$/.test(n)) continue;
                const t = o.join(S(e), n);
                try {
                  const e = d(t);
                  if (void 0 === e) continue;
                  const o = b.safeParse(JSON.parse(e));
                  if (!o.success || `${o.data.pid}.json` !== n) {
                    s.push(`${t}: not an attempts record for its pid`);
                    continue;
                  }
                  const {
                    reportedBy: i,
                    ...a
                  } = o.data;
                  r.push({
                    ...a,
                    ...(void 0 === i ? {} : {
                      reportedBy: i
                    })
                  });
                } catch (e) {
                  s.push(`${t}: ${(0, l.g)(e)}`);
                }
              }
              return {
                records: r,
                unreadable: s
              };
            }(this.options.rootDir);
          } catch (e) {
            return this.sayOnce(`attempts not read: ${(0, l.g)(e)}`), [];
          }
          for (const t of e.unreadable) this.sayOnce(`ignoring ${t}`);
          return e.records.filter(e => e.pid !== process.pid && !this.options.isProcessAlive(e.pid));
        }
        writeMine() {
          this.write({
            schema: 1,
            pid: process.pid,
            attempts: [...this.mine.values()].map(({
              attempt: e
            }) => e)
          });
        }
        write(e) {
          try {
            !function (e, t) {
              0 !== t.attempts.length ? f(k(e, t.pid), t) : I(e, t.pid);
            }(this.options.rootDir, e);
          } catch (t) {
            this.sayOnce(`attempts of pid ${e.pid} not written: ${(0, l.g)(t)}`), this.options.onWriteFailed?.("attempts", t);
          }
        }
        remove(e) {
          try {
            I(this.options.rootDir, e);
          } catch (t) {
            this.sayOnce(`attempts of pid ${e} not removed: ${(0, l.g)(t)}`), this.options.onWriteFailed?.("attempts", t);
          }
        }
        sayOnce(e) {
          this.said.has(e) || (this.said.add(e), this.options.log(e));
        }
      }
      function L(e, t, r, n, s) {
        const o = void 0 === r ? t : {
            ...t,
            channel: r
          },
          i = {
            interfaceRevision: e.HARNESS_INTERFACE_REVISION,
            capabilities: n,
            harness: t
          },
          a = [];
        let c = !1;
        return {
          describe: () => i,
          createTransport(t) {
            if (c) throw new Error("agent harness: generation is disposed");
            const r = e.activate(function (e, t) {
              const {
                metrics: r,
                holdTurnFailure: n
              } = t;
              return {
                module: e,
                backendTransport: t.backendTransport,
                get privacyMode() {
                  return t.getPrivacyModeEnum();
                },
                ...(void 0 === t.checkFeatureGate ? {} : {
                  checkFeatureGate: t.checkFeatureGate
                }),
                telemetry: {
                  tags: t.spanAttributes,
                  log: t.log,
                  increment: e => r.increment(e),
                  distribution: e => r.distribution(e),
                  gauge: e => r.gauge(e),
                  ...(void 0 === n ? {} : {
                    holdTurnFailure: n
                  })
                }
              };
            }(o, t));
            if (!(r instanceof Promise)) return r.transport;
            const n = r.then(e => e.transport);
            return a.push(n), n.catch(e => s(`activate failed: ${(0, l.g)(e)}`)), {
              call: e => n.then(t => t.call(e)),
              dispose() {
                n.then(e => e.dispose(), () => {}).catch(e => s(`transport dispose failed: ${(0, l.g)(e)}`));
              }
            };
          },
          dispose() {
            c || (c = !0, "static" !== t.source && Promise.allSettled(a).then(() => function (e, t) {
              const r = e => {
                t(`deactivate failed: ${(0, l.g)(e)}`);
              };
              let n;
              try {
                n = e.deactivate();
              } catch (e) {
                return void r(e);
              }
              Promise.resolve(n).catch(r);
            }(e, s)));
          }
        };
      }
      var j = r(98995),
        G = r(73136);
      const z = o.join("..", "..", "cursor-agent-exec", "dist", "node_modules"),
        H = new Map([["@napi-rs/canvas", "pdf-parse"]]),
        W = (0, G.fileURLToPath)(require("url").pathToFileURL(__filename).href);
      function K(e = W) {
        const t = o.resolve(o.dirname(e), z),
          r = (0, j.createRequire)(e),
          s = function (e) {
            for (;;) {
              const t = o.join(e, "node_modules", "@anysphere", "agent", "package.json");
              if (n.existsSync(t)) return t;
              const r = o.dirname(e);
              if (r === e) return;
              e = r;
            }
          }(o.dirname(e)),
          i = {};
        for (const e of _.Q$) {
          const n = Y(() => r.resolve(o.join(t, e))) ?? (void 0 === s ? void 0 : Y(() => V(s, e)));
          void 0 !== n && (i[e] = n);
        }
        return i;
      }
      function V(e, t) {
        const r = (0, j.createRequire)(e),
          n = H.get(t);
        return (void 0 === n ? r : (0, j.createRequire)(r.resolve(n))).resolve(t);
      }
      function Y(e) {
        try {
          return e();
        } catch (e) {
          if ((0, a._)(e, "MODULE_NOT_FOUND")) return;
          throw e;
        }
      }
      var Z = r(78877);
      const Q = require("node:vm");
      class X extends Error {
        constructor(e) {
          super(e), this.name = "HarnessRejectedError";
        }
      }
      class ee extends X {
        constructor(e, t = {}) {
          super(`${e} ${t.why ?? `is not installed (no ${T.h1})`}`), this.state = "is not installed", this.name = "HarnessNotInstalledError";
        }
      }
      class te extends ee {
        constructor(e) {
          super(e.dir, {
            why: `is not loaded until this host can list it in ${e.marker} (${e.problem})`
          }), this.state = "is not loaded yet", this.name = "HarnessNotClaimedError";
        }
      }
      class re extends X {
        constructor(e) {
          super(`reverted by extension host pid ${e.pid} at ${e.revertedAt} (${e.trigger}); held back until it is re-staged, the client updates or 24 hours pass`), this.name = "HarnessRevertHeldError";
        }
      }
      function ne({
        dir: e,
        entryFile: t,
        sha256: r,
        natives: s,
        declaredNatives: i
      }) {
        const a = o.resolve(e, t),
          c = n.readFileSync(a);
        if ((0, T.fg)(c) !== r) throw new X(`${t}: sha256 differs from the manifest's`);
        const l = c.toString("utf8"),
          u = {
            exports: {}
          };
        (function (e) {
          Z.setFlagsFromString("--no-compilation-cache");
          try {
            return e();
          } finally {
            Z.setFlagsFromString("--compilation-cache");
          }
        })(() => Q.compileFunction(l, ["exports", "require", "module", "__filename", "__dirname"], {
          filename: a
        }))(u.exports, e => {
          if ((0, j.isBuiltin)(e)) return (0, j.createRequire)(a)(e);
          if (!(0, _.d3)(e)) throw (0, _._r)(`${t} requires "${e}", which is neither a node builtin nor a host-provided native (${_.Q$.join(", ")}); the generation was packed wrong`);
          if (!(0, _.d3)(e, i)) throw (0, _._r)(`${t} requires "${e}", which its manifest does not declare (natives: ${i.join(", ") || "none"})`);
          return (0, j.createRequire)(a)((0, _.pg)(s, e));
        }, u, a, o.dirname(a));
        const d = u.exports;
        if (!function (e) {
          return "object" == typeof e && null !== e && "activate" in e && "function" == typeof e.activate && "deactivate" in e && "function" == typeof e.deactivate && "HARNESS_INTERFACE_REVISION" in e && "number" == typeof e.HARNESS_INTERFACE_REVISION;
        }(d)) throw new Error(`${t} does not export activate, deactivate and HARNESS_INTERFACE_REVISION`);
        return d;
      }
      function se(e, t) {
        return "client" === e || "floor" === e || "before_cut" === e || "older" === e ? {
          verdict: "not_applicable",
          reason: e
        } : "revision" === e || "capabilities" === e || "natives" === e || "describe" === e && t instanceof X ? {
          verdict: "incompatible",
          reason: e
        } : "evaluate" === e || "describe" === e ? {
          verdict: "failed",
          reason: e
        } : {
          verdict: "refused",
          reason: e
        };
      }
      const oe = new WeakMap();
      function ie(e, t) {
        return "object" == typeof e && null !== e && oe.set(e, t), e;
      }
      function ae(e) {
        return "object" == typeof e && null !== e ? oe.get(e) : void 0;
      }
      function ce(e) {
        return e instanceof te ? "not_claimed" : e instanceof re ? "revert" : e instanceof ee ? "not_installed" : "rejected";
      }
      const le = "floor",
        ue = "channel",
        de = "sequence";
      function pe(e) {
        return /^[A-Za-z0-9._-]+$/.test(e);
      }
      function me(e) {
        return e.length > 12 ? e.slice(0, 12) : e;
      }
      function he(e) {
        return `${e.label} (gen ${me(e.generation)}, commit ${void 0 === e.commit ? "?" : e.commit.slice(0, 12)}, ${e.source})`;
      }
      function fe({
        rootDir: e,
        floorDir: t,
        log: r
      }) {
        const n = s.homedir(),
          o = [[e, "<root>"]];
        return void 0 !== t && o.push([t, "<floor>"]), n.length > 1 && o.push([n, "~"]), e => r(o.reduce((e, [t, r]) => e.split(t).join(r), e));
      }
      function ge(e, t) {
        const r = t.describe();
        if (2 !== e.HARNESS_INTERFACE_REVISION || 2 !== r.interfaceRevision) throw new X(`interface revision ${r.interfaceRevision} (entry ${e.HARNESS_INTERFACE_REVISION}); host requires 2`);
        return r;
      }
      function ye(e, t) {
        try {
          return t();
        } catch (t) {
          throw e.dispose(), t;
        }
      }
      const we = new Map(),
        ve = new Set();
      let _e = !1;
      class be extends Error {
        constructor(e) {
          super(`generation ${e} is already loading on this host`), this.generation = e, this.name = "HarnessLoadInFlightError";
        }
      }