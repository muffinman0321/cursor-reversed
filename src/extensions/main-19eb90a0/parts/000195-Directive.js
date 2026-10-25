"use strict";

      function n(e) {
        const t = e.replace(/\\/g, "/").split("/"),
          r = t[t.length - 1] ?? "";
        return "SKILL.md" === r && t.length >= 2 ? t[t.length - 2] ?? "" : r;
      }
      r.d(t, {
        rFE: () => xt,
        jnL: () => "cursor",
        riQ: () => _t,
        acw: () => bt,
        iKs: () => St,
        dSv: () => Be,
        yJV: () => Xt,
        yWW: () => yn,
        R10: () => rt,
        sn5: () => "local",
        dwX: () => Me,
        gl4: () => yt,
        FHy: () => "mcps",
        J6s: () => "tools",
        cME: () => Lt.c,
        Jdl: () => Rt,
        YH2: () => st,
        y7k: () => cn,
        f9i: () => dn,
        ha6: () => Re,
        orm: () => Pe,
        Eyz: () => "$file:",
        CWo: () => Yr.C,
        n6O: () => J,
        Thz: () => nn.Th,
        mHV: () => nn.mH,
        RZw: () => nn.RZ,
        Pwd: () => an.Pw,
        qLf: () => Ye.qL,
        nRD: () => wn,
        VMj: () => _n,
        HwP: () => vr,
        KHj: () => In.K,
        iul: () => Ue,
        YhQ: () => $e,
        OkD: () => We,
        QCH: () => un,
        kUN: () => Ct,
        sOX: () => nt,
        IGV: () => or,
        iZk: () => it,
        uwM: () => Ge,
        d_R: () => He,
        qwl: () => je,
        eG3: () => ze,
        e7l: () => Le,
        ryB: () => at,
        $bB: () => tn,
        uaw: () => zr,
        mA: () => Gr,
        Zg0: () => Te,
        hv_: () => mn,
        RpG: () => ct,
        vr_: () => hr,
        w4j: () => lt,
        zyy: () => Ve,
        Qw5: () => Et,
        IjH: () => wt,
        IGA: () => dt,
        PEk: () => Qr,
        I2x: () => gn,
        oGr: () => en,
        jH1: () => pt,
        u8v: () => mt,
        UOG: () => bn,
        bob: () => gt,
        zNu: () => rn,
        _1u: () => Bt,
        Yg2: () => Jt,
        anv: () => qt,
        rn8: () => Ut,
        bL4: () => vt,
        ODj: () => jt,
        Lxn: () => Dt,
        Yib: () => Nt,
        Hvh: () => At,
        ggl: () => Ot,
        pY2: () => $t,
        sfj: () => Mt,
        JP: () => _r,
        mku: () => Pt,
        TGP: () => Gt,
        Nw4: () => Vr,
        TIN: () => ln,
        TZ: () => br,
        PiX: () => Sr,
        ghi: () => kr,
        Rdb: () => Ir,
        qNu: () => xr,
        T0F: () => Er,
        ohZ: () => Cr,
        rSS: () => kn,
        _As: () => er,
        mlu: () => Ft,
        pq5: () => Hr,
        Mfc: () => tr,
        MZM: () => Wr,
        VNS: () => Je,
        oAs: () => Xr,
        GuN: () => Zr,
        qkk: () => Rr,
        wve: () => Br,
        ujx: () => u,
        kQm: () => l,
        ci8: () => n,
        OOW: () => c,
        Ls6: () => m,
        XPF: () => sn,
        rz0: () => fn,
        ZnQ: () => hn,
        vx3: () => ot,
        N1y: () => It,
        NSZ: () => et,
        sC3: () => xn,
        TQC: () => Ke,
        Lnu: () => Mr
      });
      const s = "Description is required",
        o = "Failed to read skill file: ",
        i = "Invalid skill frontmatter: ";
      function a(e) {
        return e instanceof Error ? e.message : String(e);
      }
      function c(e) {
        return o + a(e);
      }
      function l(e) {
        return i + a(e);
      }
      function u(e, t) {
        return e || t ? void 0 : s;
      }
      new Set(["EACCES", "EPERM", "ENOENT", "ENOTDIR", "EISDIR", "ELOOP", "ENAMETOOLONG"]);
      const d = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
      function p(e) {
        return e.toLocaleString("en-US");
      }
      function m({
        fullPath: e,
        name: t,
        description: r,
        body: s
      }) {
        const o = [],
          i = n(e);
        i.length > 64 && o.push(`Name is ${p(i.length)} characters; the limit is 64. Rename the skill's folder.`), d.test(i) || o.push('Name should be lowercase letters and numbers joined by single hyphens, like "pdf-helper". Rename the skill\'s folder.'), void 0 !== t && t !== i && o.push(`Frontmatter name ${JSON.stringify(t)} doesn't match the folder name ${JSON.stringify(i)}, which is the name the skill goes by. Make them the same.`);
        const a = r?.trim().length ?? 0;
        a > 1024 && o.push(`Description is ${p(a)} characters; the limit is ${p(1024)}.`);
        const c = Math.round(s.length / 4);
        return c > 5e3 && o.push(`Body is about ${p(c)} tokens; the recommended limit is ${p(5e3)}. Move details into reference files that SKILL.md links to.`), o;
      }
      var h = r(37949),
        f = r(46144),
        g = r(55094),
        y = r(91434),
        w = r(95339);
      const v = / \[git: ([^\]]*)\]/,
        _ = 2048;
      function b(e, t, r) {
        if ("object" != typeof t || null === t) return e;
        if (v.test(e)) return e;
        const n = t,
          s = [];
        if ("string" == typeof n.gitErrorCode && n.gitErrorCode.length > 0 && s.push(`gitErrorCode=${n.gitErrorCode}`), "number" == typeof n.exitCode && Number.isFinite(n.exitCode) && s.push(`exitCode=${n.exitCode}`), 0 === s.length) return e;
        let o = `${e} [git: ${s.join(" ")}]`;
        var i;
        return !0 === r?.includeStderr && "string" == typeof n.stderr && n.stderr.length > 0 && (o += `\n--- git stderr ---\n${i = (0, w.ix)(n.stderr), i.length <= _ ? i : `${i.slice(0, _)}… [truncated to 2048 chars]`}`), o;
      }
      const S = (0, h.h)("SimpleControlledExecManager"),
        k = (0, f.v5)("agent_exec.controlled.exec.duration_ms", {
          description: "Duration of controlled exec operations in milliseconds",
          labelNames: ["exec_case"]
        }),
        I = (0, f.Pu)("agent_exec.controlled.exec.success", {
          description: "Count of successful controlled exec operations",
          labelNames: ["exec_case"]
        }),
        x = (0, f.Pu)("agent_exec.controlled.exec.error", {
          description: "Count of failed controlled exec operations",
          labelNames: ["exec_case"]
        }),
        E = {
          computerUseArgs: "Computer use is not enabled for this environment, so the Computer tool and the computerUse subagent cannot run here. Do not retry computer actions; verify with non-GUI methods (automated tests, shell commands) instead. (No computer-use handler is registered on this exec daemon.)",
          recordScreenArgs: "Screen recording is not enabled for this environment, so recordings cannot be captured here. Do not retry; skip the recording and present other evidence instead. (No record-screen handler is registered on this exec daemon.)"
        };
      class C extends Error {
        constructor(e) {
          super(e), this.name = "ControlledExecDisposedError";
        }
      }
      function T(e) {
        return e instanceof C ? "EXEC_BACKEND_UNAVAILABLE" : e instanceof Error && "AgentExecStreamStartTimeoutError" === e.name ? "AGENT_EXEC_STREAM_START_TIMEOUT" : void 0;
      }
      class P {
        constructor(e, t, r) {
          this.exec = e, this.deserializeArgs = t, this.serializeResult = r;
        }
        handle(e, t) {
          const r = this.deserializeArgs(t);
          if (void 0 === r) return;
          const {
            id: n,
            args: s
          } = r;
          return async function* (r) {
            const o = performance.now(),
              i = [],
              a = await r.exec.execute(e, s, {
                execId: t.execId,
                hookContextCollector: i,
                deliverAgentStoreConflictNotices: !0 === t.acceptHookAdditionalContexts
              }),
              c = r.serializeResult(n, a);
            c.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - o)), i.length > 0 && (c.hookAdditionalContexts = i), yield c;
          }(this);
        }
      }
      class A {
        constructor(e, t, r) {
          this.exec = e, this.deserializeArgs = t, this.serializeStream = r;
        }
        handle(e, t) {
          const r = this.deserializeArgs(t);
          if (void 0 === r) return;
          const {
            id: n,
            args: s
          } = r;
          return async function* (r) {
            const o = performance.now(),
              i = [],
              a = r.exec.execute(e, s, {
                execId: t.execId,
                hookContextCollector: i,
                deliverAgentStoreConflictNotices: !0 === t.acceptHookAdditionalContexts
              });
            try {
              for await (const e of a) {
                const t = r.serializeStream(n, e);
                t.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - o)), yield t;
              }
            } finally {
              const e = i.filter(e => "agentStoreConflict" === e.hookEventName);
              e.length > 0 && (yield new g.yT({
                id: n,
                hookAdditionalContexts: e
              }));
            }
          }(this);
        }
      }
      class J {
        constructor(e) {
          this.handlers = [], this.runningExecs = new Map();
          const t = e?.includeGitStderrInThrows ?? !1;
          this.includeGitStderrInThrows = "function" == typeof t ? t : () => t;
        }
        register(e) {
          this.handlers.push(e);
        }
        handleControlMessage(e) {
          if ("abort" === e.message.case) {
            const t = e.message.value.id,
              r = this.runningExecs.get(t);
            r && r();
          }
        }
        handle(e, t) {
          const [r, n] = e.withCancel();
          this.runningExecs.set(t.id, n);
          const s = t.message.case ?? "unknown";
          for (const e of this.handlers) {
            const o = e.handle(r, t);
            if (void 0 === o) continue;
            const i = o,
              a = (0, y.Jt)();
            let c;
            const l = () => {
              c = setTimeout(() => {
                a.write(new g.$Y({
                  message: {
                    case: "heartbeat",
                    value: new g.VA({
                      id: t.id
                    })
                  }
                })).then(l).catch(() => {});
              }, 3e3);
            };
            l();
            const u = performance.now();
            return (async () => {
              try {
                for await (const e of i) await a.write(e);
                await a.write(new g.$Y({
                  message: {
                    case: "streamClose",
                    value: new g.D9({
                      id: t.id
                    })
                  }
                })), I.increment(r, 1, {
                  exec_case: s
                });
              } catch (e) {
                if (e instanceof y.W2) return;
                x.increment(r, 1, {
                  exec_case: s
                }), await a.write(new g.$Y({
                  message: {
                    case: "throw",
                    value: new g.Fu({
                      id: t.id,
                      error: e instanceof Error ? b(e.message, e, {
                        includeStderr: this.includeGitStderrInThrows()
                      }) : "Unknown error",
                      stackTrace: e instanceof Error ? e.stack : void 0,
                      errorCode: T(e)
                    })
                  }
                }));
              } finally {
                const e = performance.now() - u;
                k.histogram(r, e, {
                  exec_case: s
                }), clearTimeout(c), a.close(), this.runningExecs.delete(t.id), n();
              }
            })(), a;
          }
          this.runningExecs.delete(t.id), n();
          const o = t.message.case,
            i = (void 0 === o ? void 0 : E[o]) ?? `No handler found for server message of type ${o}`;
          return S.error(e, i, {
            messageCase: o
          }), x.increment(e, 1, {
            exec_case: s
          }), async function* () {
            yield new g.$Y({
              message: {
                case: "throw",
                value: new g.Fu({
                  id: t.id,
                  error: i
                })
              }
            }), yield new g.$Y({
              message: {
                case: "streamClose",
                value: new g.D9({
                  id: t.id
                })
              }
            });
          }();
        }
        static fromResources(e, t) {
          const r = new J(t);
          for (const [t, n] of e.entries()) t.registerControlledImplementation(n, r);
          return r;
        }
      }
      var R = r(98875);
      async function B(e) {
        const t = e[Symbol.asyncIterator](),
          r = await t.next();
        if (r.done) return;
        const n = {
          async *[Symbol.asyncIterator]() {
            for (;;) {
              const e = await t.next();
              if (e.done) return;
              yield e.value;
            }
          }
        };
        return {
          firstItem: r.value,
          rest: n
        };
      }
      var M = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        q = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const O = (0, h.h)("ExecutorResource"),
        D = (0, f.Pu)("agent_exec.hook_additional_context.delivered", {
          description: "Hook additional_context carriers drained into the caller collector",
          labelNames: ["hook_event_name"]
        });
      class N {
        constructor(e, t, r) {
          this.execManager = e, this.serializeArgs = t, this.deserializeResult = r;
        }
        async execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = M(n, (0, R.VI)(e.withName("ExecutorResource.execute")), !1),
              o = s.ctx;
            void 0 !== r?.execId && s.span.setAttribute("exec.id", r.execId);
            const i = (0, R.mJ)(o),
              a = i ? new g.Kg(i) : void 0,
              c = this.execManager.createExecInstance(o, e => {
                const n = this.serializeArgs(e, t);
                return new g.Ye({
                  id: n.id,
                  message: n.message,
                  execId: r?.execId,
                  machineId: r?.machineId,
                  spanContext: a,
                  acceptHookAdditionalContexts: void 0 !== r?.hookContextCollector
                });
              }),
              l = await B(c);
            if (void 0 === l) throw new Error("No exec result");
            let {
              firstItem: u,
              rest: d
            } = l;
            const p = e => {
              if (void 0 !== r?.hookContextCollector && e.hookAdditionalContexts.length > 0) {
                r.hookContextCollector.push(...e.hookAdditionalContexts);
                for (const t of e.hookAdditionalContexts) D.increment(o, 1, {
                  hook_event_name: t.hookEventName
                });
              }
            };
            p(u);
            let m = this.deserializeResult(u);
            for (; void 0 === m;) {
              const e = await B(d);
              if (void 0 === e) throw new Error("No result value");
              u = e.firstItem, d = e.rest, p(u), m = this.deserializeResult(u);
            }
            return (async () => {
              try {
                for await (const e of d) p(e);
              } catch (e) {
                O.info(o, "Ignoring exec stream shutdown during detached drain", {
                  error: e
                });
              }
            })().catch(() => {}), m;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            q(n);
          }
        }
      }
      class U {
        constructor(e, t, r) {
          this.execManager = e, this.serializeArgs = t, this.deserializeStream = r;
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = M(n, (0, R.VI)(e.withName("StreamExecutorResource.execute")), !1).ctx,
              o = (0, R.mJ)(s),
              i = o ? new g.Kg(o) : void 0,
              a = this.execManager.createExecInstance(s, e => {
                const n = this.serializeArgs(e, t);
                return new g.Ye({
                  id: n.id,
                  message: n.message,
                  execId: r?.execId,
                  machineId: r?.machineId,
                  spanContext: i,
                  acceptHookAdditionalContexts: void 0 !== r?.hookContextCollector || !0 === r?.deliverAgentStoreConflictNotices
                });
              });
            for await (const e of a) {
              void 0 !== r?.hookContextCollector && e.hookAdditionalContexts.length > 0 && r.hookContextCollector.push(...e.hookAdditionalContexts);
              const t = this.deserializeStream(e);
              void 0 !== t && (yield t);
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            q(n);
          }
        }
      }
      const F = "agent-store-conflict-executor",
        $ = "agent-store-conflict-notice-executor",
        L = "background-shell-executor",
        j = "canvas-diagnostics-executor",
        G = "computer-use-executor",
        z = "conversation-search-executor",
        H = "delete-executor",
        W = "diagnostics-executor",
        K = "fetch-executor",
        V = "force-background-shell-executor",
        Y = "force-background-subagent-executor",
        Z = "git-diff-executor",
        Q = "grep-executor",
        X = "hook-executor",
        ee = "list-mcp-resources-executor",
        te = "ls-executor",
        re = "mcp-allowlist-precheck-executor",
        ne = "mcp-executor",
        se = "mcp-state-executor",
        oe = "mini-swe-agent-bash-executor",
        ie = "pi-bash-executor",
        ae = "pi-edit-executor",
        ce = "pi-find-executor",
        le = "pi-grep-executor",
        ue = "pi-ls-executor",
        de = "pi-read-executor",
        pe = "pi-write-executor",
        me = "read-executor",
        he = "read-mcp-resource-executor",
        fe = "record-screen-executor",
        ge = "redacted-read-executor",
        ye = "request-context-executor",
        we = "shell-allowlist-precheck-executor",
        ve = "shell-executor",
        _e = "shell-stream-executor",
        be = "smart-mode-classifier-executor",
        Se = "subagent-await-executor",
        ke = "subagent-executor",
        Ie = "web-fetch-allowlist-precheck-executor",
        xe = "write-background-shell-input-executor",
        Ee = "write-executor";
      function Ce(e) {
        return Symbol.for(`@anysphere/agent-exec/resource/${e}`);
      }
      function Te(e, t, r) {
        return {
          name: e,
          symbol: Ce(e),
          remoteImplementation: t,
          registerControlledImplementation: r
        };
      }
      class Pe {
        constructor(e) {
          this.remoteExecManager = e;
        }
        get(e) {
          return e.remoteImplementation(this.remoteExecManager);
        }
      }
      class Ae {
        constructor(e, t) {
          this.resource = e, this.value = t;
        }
      }
      function Je(e, t) {
        return [e, t];
      }
      class Re {
        constructor() {
          this.resources = new Map();
        }
        register(e, t) {
          this.resources.set(e.symbol, new Ae(e, t));
        }
        get(e) {
          return this.resources.get(e.symbol)?.value;
        }
        entries() {
          return Array.from(this.resources.values()).map(e => [e.resource, e.value]);
        }
      }
      class Be {
        constructor(e, t) {
          this.baseAccessor = e, this.localResources = new Map();
          for (const [e, r] of t) this.localResources.set(e.symbol, {
            resource: e,
            implementation: r
          });
        }
        get(e) {
          const t = this.localResources.get(e.symbol);
          return t ? t.implementation : this.baseAccessor.get(e);
        }
      }
      class Me {
        constructor(e, t) {
          this.remoteAccessor = e, this.localResources = new Map();
          for (const [e, r] of t) this.localResources.set(e.symbol, {
            resource: e,
            implementation: r
          });
        }
        get(e) {
          const t = this.localResources.get(e.symbol);
          return t ? t.implementation : this.remoteAccessor.get(e);
        }
        *entries() {
          for (const {
            resource: e,
            implementation: t
          } of this.localResources.values()) yield [e, t];
          for (const e of this.remoteAccessor.entries()) this.localResources.has(e[0].symbol) || (yield e);
        }
      }
      function qe(e) {
        return function (t, r) {
          return new g.Ye({
            id: t,
            message: {
              case: e,
              value: r
            }
          });
        };
      }
      function Oe(e) {
        return t => {
          if (t.message.case === e) return t.message.value;
        };
      }
      function De(e) {
        return function (t, r) {
          const n = {
            case: e,
            value: r
          };
          return new g.yT({
            id: t,
            message: n
          });
        };
      }
      function Ne(e) {
        return function (t) {
          if (t.message.case === e) return {
            id: t.id,
            args: t.message.value
          };
        };
      }
      const Ue = Te(F, e => new N(e, qe("agentStoreConflictArgs"), Oe("agentStoreConflictResult")), (e, t) => {
        t.register(new P(e, Ne("agentStoreConflictArgs"), De("agentStoreConflictResult")));
      });
      new Set(["write_conflict", "create_conflict", "truncate_conflict_failed", "conflict_fallback_failed", "quota_exceeded", "gap"]);
      class Fe {
        async execute(e, t) {
          return "ack" === t.op ? {
            kind: "acked",
            count: 0
          } : "release" === t.op ? {
            kind: "released",
            count: 0
          } : "noteDeferredEagerWrittenPaths" === t.op ? {
            kind: "noted",
            count: 0
          } : {
            kind: "not-applicable"
          };
        }
      }
      const $e = Te($, e => new Fe(), (e, t) => {});
      async function Le(e, t, r, n) {
        return await e.execute(t, {
          op: "syncAndPeek",
          ...(void 0 !== r?.conversationId ? {
            conversationId: r.conversationId
          } : {}),
          ...(void 0 !== r?.writtenPaths ? {
            writtenPaths: r.writtenPaths
          } : {}),
          ...(void 0 !== r?.timeoutMs ? {
            timeoutMs: r.timeoutMs
          } : {}),
          ...(!0 === r?.eager ? {
            eager: !0
          } : {})
        }, n);
      }
      async function je(e, t, r, n) {
        return await e.execute(t, {
          op: "peek",
          ...(void 0 !== r?.conversationId ? {
            conversationId: r.conversationId
          } : {})
        }, n);
      }
      async function Ge(e, t, r, n, s) {
        0 !== r.length && (await e.execute(t, {
          op: "ack",
          eventIds: r,
          ...(void 0 !== n?.conversationId ? {
            conversationId: n.conversationId
          } : {})
        }, s));
      }
      async function ze(e, t, r, n, s) {
        0 !== r.length && (await e.execute(t, {
          op: "release",
          eventIds: r,
          ...(void 0 !== n?.conversationId ? {
            conversationId: n.conversationId
          } : {})
        }, s));
      }
      async function He(e, t, r, n, s) {
        0 !== r.length && (await e.execute(t, {
          op: "noteDeferredEagerWrittenPaths",
          writtenPaths: r,
          ...(void 0 !== n?.conversationId ? {
            conversationId: n.conversationId
          } : {})
        }, s));
      }
      const We = Te(L, e => new N(e, qe("backgroundShellSpawnArgs"), Oe("backgroundShellSpawnResult")), (e, t) => {
          t.register(new P(e, Ne("backgroundShellSpawnArgs"), De("backgroundShellSpawnResult")));
        }),
        Ke = Te(xe, e => new N(e, qe("writeShellStdinArgs"), Oe("writeShellStdinResult")), (e, t) => {
          t.register(new P(e, Ne("writeShellStdinArgs"), De("writeShellStdinResult")));
        });
      function Ve(e) {
        const t = {};
        return "string" == typeof e.title && e.title.trim().length > 0 && (t.title = e.title), "string" == typeof e.cwd && e.cwd.trim().length > 0 && (t.cwd = e.cwd), "number" == typeof e.startTimeMs && Number.isFinite(e.startTimeMs) && e.startTimeMs > 0 && (t.startTimeMs = String(Math.floor(e.startTimeMs))), Object.keys(t).length > 0 ? t : void 0;
      }
      var Ye = r(11491);
      function Ze(e, t) {
        if (e.some(e => e.conversationId === t.conversationId && e.id === t.id)) return {
          queue: [...e]
        };
        const r = {
          ...t
        };
        if (void 0 === t.groupKey) return {
          queue: [...e, r]
        };
        const n = e.findIndex(e => e.conversationId === t.conversationId && e.groupKey === t.groupKey);
        if (-1 === n) return {
          queue: [...e, r]
        };
        const s = [...e],
          o = s[n];
        return s[n] = r, {
          queue: s,
          replaced: o
        };
      }
      class Qe {
        constructor() {
          this.pending = [], this.inFlightById = new Map(), this.acceptedKeys = new Set(), this.suppressedIdsByConversation = new Map(), this.revision = 0;
        }
        acceptedKey(e, t) {
          return `${e}\0${t}`;
        }
        enqueue(e) {
          const t = e.id.trim(),
            r = this.acceptedKey(e.conversationId, t);
          if (0 === t.length || this.acceptedKeys.has(r)) return;
          if (this.suppressedIdsByConversation.get(e.conversationId)?.has(t)) return;
          this.acceptedKeys.add(r);
          const {
            queue: n,
            replaced: s
          } = Ze(this.pending, {
            ...e,
            id: t
          });
          this.pending = n, s && this.acceptedKeys.delete(this.acceptedKey(s.conversationId, s.id)), this.revision++;
        }
        pull(e) {
          const t = this.suppressedIdsByConversation.get(e),
            r = [],
            n = [];
          let s = 0;
          for (const o of this.pending) o.conversationId === e ? t?.has(o.id) ? (this.acceptedKeys.delete(this.acceptedKey(e, o.id)), s++) : (r.push(o), this.inFlightById.set(o.id, o)) : n.push(o);
          return (r.length > 0 || s > 0) && (this.pending = n, this.revision++), r.map(e => ({
            ...e
          }));
        }
        pullAll() {
          return [...new Set(this.pending.map(e => e.conversationId))].flatMap(e => this.pull(e));
        }
        ack(e) {
          const t = [];
          for (const r of e) {
            const e = r.trim(),
              n = this.inFlightById.get(e);
            n && (this.acceptedKeys.delete(this.acceptedKey(n.conversationId, e)), t.push(n)), this.inFlightById.delete(e);
          }
          return t;
        }
        nack(e, t) {
          const r = new Set(e.map(e => e.trim())),
            n = [];
          for (const [e, t] of this.inFlightById) r.has(e) && (n.push(t), this.inFlightById.delete(e));
          if (!t.requeue) {
            for (const e of n) this.acceptedKeys.delete(this.acceptedKey(e.conversationId, e.id));
            return;
          }
          if (0 === n.length) return;
          let s = n;
          for (const e of this.pending) {
            const {
              queue: t,
              replaced: r
            } = Ze(s, e);
            s = t, r && this.acceptedKeys.delete(this.acceptedKey(r.conversationId, r.id));
          }
          this.pending = s, this.revision++;
        }
        suppress(e, t) {
          const r = t.trim();
          if (0 === r.length) return;
          const n = this.suppressedIdsByConversation.get(e) ?? new Set();
          n.add(r), this.suppressedIdsByConversation.set(e, n);
          let s = !1;
          const o = this.pending.length;
          this.pending = this.pending.filter(t => t.conversationId !== e || t.id !== r), this.pending.length !== o && (this.acceptedKeys.delete(this.acceptedKey(e, r)), s = !0);
          const i = this.inFlightById.get(r);
          i && i.conversationId === e && (this.inFlightById.delete(r), this.acceptedKeys.delete(this.acceptedKey(e, r)), s = !0), s && this.revision++;
        }
        unsuppress(e, t) {
          const r = this.suppressedIdsByConversation.get(e);
          r?.delete(t.trim()) && 0 === r.size && this.suppressedIdsByConversation.delete(e);
        }
        unsuppressId(e) {
          const t = e.trim();
          for (const e of this.suppressedIdsByConversation.keys()) this.unsuppress(e, t);
        }
        clear(e) {
          let t = !1;
          const r = this.pending.length;
          this.pending = this.pending.filter(t => t.conversationId !== e), this.pending.length !== r && (t = !0);
          for (const [r, n] of this.inFlightById) n.conversationId === e && (this.inFlightById.delete(r), t = !0);
          const n = this.acceptedKey(e, "");
          for (const e of this.acceptedKeys) e.startsWith(n) && (this.acceptedKeys.delete(e), t = !0);
          const s = this.suppressedIdsByConversation.delete(e);
          (t || s) && this.revision++;
        }
        hasPending(e) {
          return void 0 === e ? this.pending.length > 0 : this.pending.some(t => t.conversationId === e);
        }
        hasPendingMatching(e, t) {
          return this.pending.some(r => r.conversationId === e && t(r.payload));
        }
        getPendingCount() {
          return this.pending.length;
        }
        getUnsettledCount() {
          return this.acceptedKeys.size;
        }
        getRevision() {
          return this.revision;
        }
      }
      const Xe = "local";
      function et(e) {
        if (void 0 !== e) switch (e) {
          case "task_finished":
            return Ye.U6.TASK_FINISHED;
          case "task_progress":
            return Ye.U6.TASK_PROGRESS;
          default:
            return e;
        }
      }
      function tt(e, t) {
        return !t || (!t.kind || e.kind === t.kind) && (!t.state || e.state === t.state) && (!t.ownerId || e.ownerId === t.ownerId);
      }
      class rt {
        constructor() {
          this.records = new Map(), this.wakeups = new Qe();
        }
        upsertWork(e) {
          this.records.set(e.id, e);
        }
        clearWork(e) {
          const t = this.records.delete(e);
          return this.wakeups.unsuppressId(e), t;
        }
        abortWork(e) {
          const t = this.records.get(e);
          return !!t && (t.abort && t.abort(), this.records.delete(e), this.wakeups.unsuppressId(e), !0);
        }
        hasRunningWork(e) {
          for (const t of this.records.values()) if ("running" === t.state && tt(t, e)) return !0;
          return !1;
        }
        abortAllWork(e) {
          let t = 0;
          for (const r of [...this.records.values()]) tt(r, e) && (r.abort && r.abort(), t++, this.records.delete(r.id), this.wakeups.unsuppressId(r.id));
          return t;
        }
        listWork(e) {
          const t = [];
          for (const r of this.records.values()) tt(r, e) && t.push({
            id: r.id,
            kind: r.kind,
            state: r.state,
            ownerId: r.ownerId,
            hasAbort: Boolean(r.abort),
            metadata: r.metadata
          });
          return t;
        }
        enqueue(e) {
          this.wakeups.enqueue(e);
        }
        pull(e) {
          return this.wakeups.pull(e);
        }
        ack(e) {
          return this.wakeups.ack(e);
        }
        nack(e, t) {
          this.wakeups.nack(e, t);
        }
        suppress(e, t) {
          this.wakeups.suppress(e, t);
        }
        enqueueCompletion(e) {
          this.enqueue({
            conversationId: Xe,
            id: e.taskId,
            payload: e,
            source: e.kind
          });
        }
        drainCompletions() {
          const e = this.wakeups.pullAll();
          return this.ack(e.map(e => e.id)), e.map(e => e.payload);
        }
        hasPendingCompletions(e) {
          return this.wakeups.hasPending(e);
        }
        markAwaitedCompletion(e) {
          this.suppress(Xe, e);
        }
        getWakeupRevision() {
          return this.wakeups.getRevision();
        }
      }
      const nt = Te(j, e => new N(e, qe("canvasDiagnosticsArgs"), Oe("canvasDiagnosticsResult")), (e, t) => {
        t.register(new P(e, Ne("canvasDiagnosticsArgs"), De("canvasDiagnosticsResult")));
      });
      class st extends Error {
        constructor(e) {
          super(e), this.code = "NO_GIT_API", this.name = "NoGitAPIError", Error.captureStackTrace && Error.captureStackTrace(this, st);
        }
      }
      function ot(e) {
        const t = {
          mouse_move: 0,
          click: 0,
          mouse_down: 0,
          mouse_up: 0,
          drag: 0,
          scroll: 0,
          type: 0,
          key: 0,
          wait: 0,
          screenshot: 0,
          cursor_position: 0
        };
        for (const r of e) switch (r.action.case) {
          case "mouseMove":
            t.mouse_move += 1;
            break;
          case "click":
            t.click += 1;
            break;
          case "mouseDown":
            t.mouse_down += 1;
            break;
          case "mouseUp":
            t.mouse_up += 1;
            break;
          case "drag":
            t.drag += 1;
            break;
          case "scroll":
            t.scroll += 1;
            break;
          case "type":
            t.type += 1;
            break;
          case "key":
            t.key += 1;
            break;
          case "wait":
            t.wait += 1;
            break;
          case "screenshot":
            t.screenshot += 1;
            break;
          case "cursorPosition":
            t.cursor_position += 1;
        }
        return {
          actionCount: e.length,
          actionCounts: t
        };
      }