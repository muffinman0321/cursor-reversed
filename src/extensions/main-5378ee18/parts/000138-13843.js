13843(e, t, r) {
      "use strict";

      function n(e) {
        const t = e.replace(/\\/g, "/").split("/"),
          r = t[t.length - 1] ?? "";
        return "SKILL.md" === r && t.length >= 2 ? t[t.length - 2] ?? "" : r;
      }
      r.d(t, {
        rFE: () => He,
        jnL: () => "cursor",
        riQ: () => $e,
        acw: () => qe,
        iKs: () => je,
        dSv: () => ue,
        yJV: () => gt,
        sn5: () => "local",
        QHB: () => ie,
        FHy: () => "mcps",
        J6s: () => "tools",
        cME: () => st.c,
        y7k: () => br,
        f9i: () => Sr,
        ha6: () => ce,
        Eyz: () => "$file:",
        CWo: () => dr.C,
        Thz: () => yr.Th,
        mHV: () => yr.mH,
        RZw: () => yr.RZ,
        Pwd: () => wr.Pw,
        HwP: () => Ft,
        KHj: () => Er.K,
        iul: () => ge,
        YhQ: () => ve,
        OkD: () => ke,
        kUN: () => Ge,
        sOX: () => Ce,
        IGV: () => St,
        iZk: () => Ae,
        uwM: () => _e,
        d_R: () => xe,
        qwl: () => be,
        eG3: () => Se,
        e7l: () => we,
        ryB: () => Pe,
        $bB: () => gr,
        uaw: () => lr,
        mA: () => ar,
        Zg0: () => se,
        RpG: () => Me,
        vr_: () => Mt,
        w4j: () => Re,
        zyy: () => Ee,
        Qw5: () => We,
        IjH: () => Ue,
        IGA: () => De,
        PEk: () => hr,
        I2x: () => Tr,
        oGr: () => fr,
        jH1: () => Ne,
        u8v: () => Fe,
        bob: () => Le,
        _1u: () => Ze,
        rn8: () => rt,
        bL4: () => Be,
        ODj: () => it,
        Lxn: () => et,
        Yib: () => tt,
        Hvh: () => Ve,
        ggl: () => Qe,
        pY2: () => ot,
        sfj: () => Xe,
        JP: () => Lt,
        TGP: () => at,
        TIN: () => _r,
        TZ: () => Ut,
        PiX: () => Bt,
        ghi: () => $t,
        Rdb: () => qt,
        qNu: () => jt,
        T0F: () => Jt,
        ohZ: () => zt,
        _As: () => yt,
        mlu: () => nt,
        pq5: () => cr,
        Mfc: () => vt,
        MZM: () => ur,
        VNS: () => le,
        oAs: () => mr,
        GuN: () => pr,
        qkk: () => Vt,
        wve: () => Kt,
        ci8: () => n,
        XPF: () => vr,
        rz0: () => kr,
        ZnQ: () => xr,
        vx3: () => Ie,
        N1y: () => ze,
        sC3: () => Cr,
        TQC: () => Te,
        Lnu: () => Zt
      });
      new Set(["EACCES", "EPERM", "ENOENT", "ENOTDIR", "EISDIR", "ELOOP", "ENAMETOOLONG"]);
      var o = r(37949),
        s = r(13807),
        i = r(55094);
      (0, o.h)("SimpleControlledExecManager"), (0, s.v5)("agent_exec.controlled.exec.duration_ms", {
        description: "Duration of controlled exec operations in milliseconds",
        labelNames: ["exec_case"]
      }), (0, s.Pu)("agent_exec.controlled.exec.success", {
        description: "Count of successful controlled exec operations",
        labelNames: ["exec_case"]
      }), (0, s.Pu)("agent_exec.controlled.exec.error", {
        description: "Count of failed controlled exec operations",
        labelNames: ["exec_case"]
      });
      Error;
      class a {
        constructor(e, t, r) {
          this.exec = e, this.deserializeArgs = t, this.serializeResult = r;
        }
        handle(e, t) {
          const r = this.deserializeArgs(t);
          if (void 0 === r) return;
          const {
            id: n,
            args: o
          } = r;
          return async function* (r) {
            const s = performance.now(),
              i = [],
              a = await r.exec.execute(e, o, {
                execId: t.execId,
                hookContextCollector: i,
                deliverAgentStoreConflictNotices: !0 === t.acceptHookAdditionalContexts
              }),
              l = r.serializeResult(n, a);
            l.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - s)), i.length > 0 && (l.hookAdditionalContexts = i), yield l;
          }(this);
        }
      }
      class l {
        constructor(e, t, r) {
          this.exec = e, this.deserializeArgs = t, this.serializeStream = r;
        }
        handle(e, t) {
          const r = this.deserializeArgs(t);
          if (void 0 === r) return;
          const {
            id: n,
            args: o
          } = r;
          return async function* (r) {
            const s = performance.now(),
              a = [],
              l = r.exec.execute(e, o, {
                execId: t.execId,
                hookContextCollector: a,
                deliverAgentStoreConflictNotices: !0 === t.acceptHookAdditionalContexts
              });
            try {
              for await (const e of l) {
                const t = r.serializeStream(n, e);
                t.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - s)), yield t;
              }
            } finally {
              const e = a.filter(e => "agentStoreConflict" === e.hookEventName);
              e.length > 0 && (yield new i.yT({
                id: n,
                hookAdditionalContexts: e
              }));
            }
          }(this);
        }
      }
      var c = r(98875);
      async function u(e) {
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
      var d = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        p = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const h = (0, o.h)("ExecutorResource"),
        m = (0, s.Pu)("agent_exec.hook_additional_context.delivered", {
          description: "Hook additional_context carriers drained into the caller collector",
          labelNames: ["hook_event_name"]
        });
      class f {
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
            const o = d(n, (0, c.VI)(e.withName("ExecutorResource.execute")), !1),
              s = o.ctx;
            void 0 !== r?.execId && o.span.setAttribute("exec.id", r.execId);
            const a = (0, c.mJ)(s),
              l = a ? new i.Kg(a) : void 0,
              p = this.execManager.createExecInstance(s, e => {
                const n = this.serializeArgs(e, t);
                return new i.Ye({
                  id: n.id,
                  message: n.message,
                  execId: r?.execId,
                  machineId: r?.machineId,
                  spanContext: l,
                  acceptHookAdditionalContexts: void 0 !== r?.hookContextCollector
                });
              }),
              f = await u(p);
            if (void 0 === f) throw new Error("No exec result");
            let {
              firstItem: g,
              rest: y
            } = f;
            const v = e => {
              if (void 0 !== r?.hookContextCollector && e.hookAdditionalContexts.length > 0) {
                r.hookContextCollector.push(...e.hookAdditionalContexts);
                for (const t of e.hookAdditionalContexts) m.increment(s, 1, {
                  hook_event_name: t.hookEventName
                });
              }
            };
            v(g);
            let w = this.deserializeResult(g);
            for (; void 0 === w;) {
              const e = await u(y);
              if (void 0 === e) throw new Error("No result value");
              g = e.firstItem, y = e.rest, v(g), w = this.deserializeResult(g);
            }
            return (async () => {
              try {
                for await (const e of y) v(e);
              } catch (e) {
                h.info(s, "Ignoring exec stream shutdown during detached drain", {
                  error: e
                });
              }
            })().catch(() => {}), w;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            p(n);
          }
        }
      }
      class g {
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
            const o = d(n, (0, c.VI)(e.withName("StreamExecutorResource.execute")), !1).ctx,
              s = (0, c.mJ)(o),
              a = s ? new i.Kg(s) : void 0,
              l = this.execManager.createExecInstance(o, e => {
                const n = this.serializeArgs(e, t);
                return new i.Ye({
                  id: n.id,
                  message: n.message,
                  execId: r?.execId,
                  machineId: r?.machineId,
                  spanContext: a,
                  acceptHookAdditionalContexts: void 0 !== r?.hookContextCollector || !0 === r?.deliverAgentStoreConflictNotices
                });
              });
            for await (const e of l) {
              void 0 !== r?.hookContextCollector && e.hookAdditionalContexts.length > 0 && r.hookContextCollector.push(...e.hookAdditionalContexts);
              const t = this.deserializeStream(e);
              void 0 !== t && (yield t);
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            p(n);
          }
        }
      }
      const y = "agent-store-conflict-executor",
        v = "agent-store-conflict-notice-executor",
        w = "background-shell-executor",
        b = "canvas-diagnostics-executor",
        _ = "computer-use-executor",
        S = "conversation-search-executor",
        x = "delete-executor",
        k = "diagnostics-executor",
        T = "fetch-executor",
        E = "force-background-shell-executor",
        C = "force-background-subagent-executor",
        I = "git-diff-executor",
        A = "grep-executor",
        P = "hook-executor",
        M = "list-mcp-resources-executor",
        R = "ls-executor",
        O = "mcp-allowlist-precheck-executor",
        D = "mcp-executor",
        N = "mcp-state-executor",
        F = "mini-swe-agent-bash-executor",
        L = "pi-bash-executor",
        U = "pi-edit-executor",
        B = "pi-find-executor",
        $ = "pi-grep-executor",
        q = "pi-ls-executor",
        j = "pi-read-executor",
        J = "pi-write-executor",
        z = "read-executor",
        H = "read-mcp-resource-executor",
        W = "record-screen-executor",
        G = "redacted-read-executor",
        Y = "request-context-executor",
        V = "shell-allowlist-precheck-executor",
        K = "shell-executor",
        Z = "shell-stream-executor",
        X = "smart-mode-classifier-executor",
        Q = "subagent-await-executor",
        ee = "subagent-executor",
        te = "web-fetch-allowlist-precheck-executor",
        re = "write-background-shell-input-executor",
        ne = "write-executor";
      function oe(e) {
        return Symbol.for(`@anysphere/agent-exec/resource/${e}`);
      }
      function se(e, t, r) {
        return {
          name: e,
          symbol: oe(e),
          remoteImplementation: t,
          registerControlledImplementation: r
        };
      }
      class ie {
        constructor(e, t) {
          this.resourceEntries = new Map(), this.remoteExecManager = e, void 0 !== t && this.registerAll(t);
        }
        register(e) {
          this.resourceEntries.set(e, e.remoteImplementation(this.remoteExecManager));
        }
        set(e, t) {
          this.resourceEntries.set(e, t);
        }
        registerAll(e) {
          for (const t of e) this.register(t);
        }
        get(e) {
          return this.resourceEntries.get(e);
        }
        entries() {
          return this.resourceEntries.entries();
        }
      }
      class ae {
        constructor(e, t) {
          this.resource = e, this.value = t;
        }
      }
      function le(e, t) {
        return [e, t];
      }
      class ce {
        constructor() {
          this.resources = new Map();
        }
        register(e, t) {
          this.resources.set(e.symbol, new ae(e, t));
        }
        get(e) {
          return this.resources.get(e.symbol)?.value;
        }
        entries() {
          return Array.from(this.resources.values()).map(e => [e.resource, e.value]);
        }
      }
      class ue {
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
      class de {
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
      function pe(e) {
        return function (t, r) {
          return new i.Ye({
            id: t,
            message: {
              case: e,
              value: r
            }
          });
        };
      }
      function he(e) {
        return t => {
          if (t.message.case === e) return t.message.value;
        };
      }
      function me(e) {
        return function (t, r) {
          const n = {
            case: e,
            value: r
          };
          return new i.yT({
            id: t,
            message: n
          });
        };
      }
      function fe(e) {
        return function (t) {
          if (t.message.case === e) return {
            id: t.id,
            args: t.message.value
          };
        };
      }
      const ge = se(y, e => new f(e, pe("agentStoreConflictArgs"), he("agentStoreConflictResult")), (e, t) => {
        t.register(new a(e, fe("agentStoreConflictArgs"), me("agentStoreConflictResult")));
      });
      new Set(["write_conflict", "create_conflict", "truncate_conflict_failed", "conflict_fallback_failed", "quota_exceeded", "gap"]);
      class ye {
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
      const ve = se(v, e => new ye(), (e, t) => {});
      async function we(e, t, r, n) {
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
      async function be(e, t, r, n) {
        return await e.execute(t, {
          op: "peek",
          ...(void 0 !== r?.conversationId ? {
            conversationId: r.conversationId
          } : {})
        }, n);
      }
      async function _e(e, t, r, n, o) {
        0 !== r.length && (await e.execute(t, {
          op: "ack",
          eventIds: r,
          ...(void 0 !== n?.conversationId ? {
            conversationId: n.conversationId
          } : {})
        }, o));
      }
      async function Se(e, t, r, n, o) {
        0 !== r.length && (await e.execute(t, {
          op: "release",
          eventIds: r,
          ...(void 0 !== n?.conversationId ? {
            conversationId: n.conversationId
          } : {})
        }, o));
      }
      async function xe(e, t, r, n, o) {
        0 !== r.length && (await e.execute(t, {
          op: "noteDeferredEagerWrittenPaths",
          writtenPaths: r,
          ...(void 0 !== n?.conversationId ? {
            conversationId: n.conversationId
          } : {})
        }, o));
      }
      const ke = se(w, e => new f(e, pe("backgroundShellSpawnArgs"), he("backgroundShellSpawnResult")), (e, t) => {
          t.register(new a(e, fe("backgroundShellSpawnArgs"), me("backgroundShellSpawnResult")));
        }),
        Te = se(re, e => new f(e, pe("writeShellStdinArgs"), he("writeShellStdinResult")), (e, t) => {
          t.register(new a(e, fe("writeShellStdinArgs"), me("writeShellStdinResult")));
        });
      function Ee(e) {
        const t = {};
        return "string" == typeof e.title && e.title.trim().length > 0 && (t.title = e.title), "string" == typeof e.cwd && e.cwd.trim().length > 0 && (t.cwd = e.cwd), "number" == typeof e.startTimeMs && Number.isFinite(e.startTimeMs) && e.startTimeMs > 0 && (t.startTimeMs = String(Math.floor(e.startTimeMs))), Object.keys(t).length > 0 ? t : void 0;
      }
      const Ce = se(b, e => new f(e, pe("canvasDiagnosticsArgs"), he("canvasDiagnosticsResult")), (e, t) => {
        t.register(new a(e, fe("canvasDiagnosticsArgs"), me("canvasDiagnosticsResult")));
      });
      Error;
      function Ie(e) {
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
      const Ae = se(_, e => new f(e, pe("computerUseArgs"), he("computerUseResult")), (e, t) => {
          t.register(new a(e, fe("computerUseArgs"), me("computerUseResult")));
        }),
        Pe = se(S, e => new f(e, pe("conversationSearchArgs"), he("conversationSearchResult")), (e, t) => {
          t.register(new a(e, fe("conversationSearchArgs"), me("conversationSearchResult")));
        }),
        Me = se(x, e => new f(e, pe("deleteArgs"), he("deleteResult")), (e, t) => {
          t.register(new a(e, fe("deleteArgs"), me("deleteResult")));
        }),
        Re = se(k, e => new f(e, pe("diagnosticsArgs"), he("diagnosticsResult")), (e, t) => {
          t.register(new a(e, fe("diagnosticsArgs"), me("diagnosticsResult")));
        });
      var Oe = r(33002);
      (0, Oe.cF)(Symbol("execConversationId"), void 0), (0, Oe.cF)(Symbol("execRequestId"), void 0), (0, Oe.cF)(Symbol("execBrowserOperationSource"), void 0);
      const De = se(T, e => new f(e, pe("fetchArgs"), he("fetchResult")), (e, t) => {
          t.register(new a(e, fe("fetchArgs"), me("fetchResult")));
        }),
        Ne = se(I, e => new f(e, pe("gitDiffRequest"), he("gitDiffResponse")), (e, t) => {
          t.register(new a(e, fe("gitDiffRequest"), me("gitDiffResponse")));
        }),
        Fe = se(A, e => new f(e, pe("grepArgs"), he("grepResult")), (e, t) => {
          t.register(new a(e, fe("grepArgs"), me("grepResult")));
        });
      r(307);
      const Le = se(P, e => new f(e, pe("executeHookArgs"), he("executeHookResult")), (e, t) => {
        t.register(new a(e, fe("executeHookArgs"), me("executeHookResult")));
      });
      (0, Oe.cF)(Symbol("execHookConversationId"), void 0), (0, Oe.cF)(Symbol("execHookGenerationId"), void 0), (0, Oe.cF)(Symbol("execHookModel"), void 0);
      const Ue = (0, Oe.cF)(Symbol("execHookWorkspaceRoots"), void 0),
        Be = se(R, e => new f(e, pe("lsArgs"), he("lsResult")), (e, t) => {
          t.register(new a(e, fe("lsArgs"), me("lsResult")));
        }),
        $e = "cursor-ide-browser",
        qe = "cursor-dev-control",
        je = "custom-user-tools",
        Je = new Set(["cursor-app-control", "cursor-backend-control", "cursor-browser-extension", $e, qe, je, "fsd", "cursor-subscriptions", "cursor-cloud", "suggestions", "Cursor Slack Tools", "Cursor Automation Tools"]);
      function ze(e) {
        return !Je.has(e);
      }
      const He = new Set([qe, $e]);
      function We(e) {
        if (void 0 !== e && 0 !== Object.keys(e).length) try {
          return JSON.stringify(e);
        } catch {
          return;
        }
      }
      function Ge(e) {
        return {
          name: e.toolName,
          description: e.description,
          arguments: e.inputSchema,
          outputSchema: e.outputSchema,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId
        };
      }
      function Ye(e) {
        if (void 0 !== e) try {
          return JSON.parse(e);
        } catch {
          return;
        }
      }
      function Ve(e) {
        return Ye(e.inputSchemaJson) ?? e.inputSchema?.toJson();
      }
      var Ke;
      function Ze(e) {
        return void 0 === e || void 0 === e.serverIdentifiers;
      }
      function Xe(...e) {
        const [t, r] = e;
        return e.length < 2 ? t : Ze(r) ? {
          serverIdentifiers: void 0,
          reason: t?.reason ?? r?.reason
        } : void 0 === t ? r : Ze(t) ? {
          serverIdentifiers: void 0,
          reason: t.reason ?? r?.reason
        } : {
          serverIdentifiers: [...new Set([...(t.serverIdentifiers ?? []), ...(r?.serverIdentifiers ?? [])])],
          reason: t.reason ?? r?.reason
        };
      }
      function Qe(e) {
        switch (e) {
          case "needsAuth":
            return "This MCP server requires authentication before its tools can be used.";
          case "error":
            return "This MCP server failed during live tool discovery. Its tools are unavailable until the connection is fixed.";
          case "loading":
            return "This MCP server is still loading; tools may not be available yet.";
          default:
            return;
        }
      }
      function et(e) {
        switch (e.kind) {
          case "ready":
            return "connected";
          case "requires_authentication":
            return "needsAuth";
          case "error":
            return "error";
          default:
            return "loading";
        }
      }
      !function (e) {
        e.Snapshots = "cursor_mcp_lease_snapshot_store", e.Status = "cursor_mcp_lease_server_status", e.Settings = "cursor_mcp_lease_settings", e.Providers = "cursor_mcp_lease_providers", e.Unknown = "cursor_mcp_lease_unknown";
      }(Ke || (Ke = {}));
      const tt = se(D, e => new f(e, pe("mcpArgs"), he("mcpResult")), (e, t) => {
          t.register(new a(e, fe("mcpArgs"), me("mcpResult")));
        }),
        rt = se(M, e => new f(e, pe("listMcpResourcesExecArgs"), he("listMcpResourcesExecResult")), (e, t) => {
          t.register(new a(e, fe("listMcpResourcesExecArgs"), me("listMcpResourcesExecResult")));
        }),
        nt = se(H, e => new f(e, pe("readMcpResourceExecArgs"), he("readMcpResourceExecResult")), (e, t) => {
          t.register(new a(e, fe("readMcpResourceExecArgs"), me("readMcpResourceExecResult")));
        }),
        ot = se(N, e => new f(e, pe("mcpStateExecArgs"), he("mcpStateExecResult")), (e, t) => {
          t.register(new a(e, fe("mcpStateExecArgs"), me("mcpStateExecResult")));
        });
      var st = r(88107);
      const it = se(O, e => new f(e, pe("mcpAllowlistPrecheckArgs"), he("mcpAllowlistPrecheckResult")), (e, t) => {
        t.register(new a(e, fe("mcpAllowlistPrecheckArgs"), me("mcpAllowlistPrecheckResult")));
      });
      function at(e) {
        try {
          const t = JSON.parse(e);
          return "string" == typeof t.name && t.name.length > 0 ? t.name : "string" == typeof t.toolName && t.toolName.length > 0 ? t.toolName : void 0;
        } catch {
          return;
        }
      }
      var lt = r(20941),
        ct = r(11197),
        ut = r(88623),
        dt = r(90066),
        pt = r(65716),
        ht = r(13342);
      const mt = new TextEncoder();
      async function ft(e) {
        const t = mt.encode(e),
          r = await crypto.subtle.digest("SHA-256", t);
        return {
          sha256: [...new Uint8Array(r)].map(e => e.toString(16).padStart(2, "0")).join(""),
          bytes: t.byteLength
        };
      }
      class gt {
        constructor(e) {
          this.inner = e;
        }
        async execute(e, t, r) {
          if (!0 !== t.digestOnly) return this.inner.execute(e, t, r);
          const n = new ut.a2({
            ...t,
            digestOnly: void 0
          });
          return async function (e) {
            if ("success" !== e.result.case) return e;
            const t = e.result.value;
            if ("content" !== t.output.case) return e;
            const {
              sha256: r,
              bytes: n
            } = await ft(t.output.value);
            return new ut.sV({
              result: {
                case: "success",
                value: new ut.mE({
                  ...t,
                  output: {
                    case: void 0
                  },
                  outputBlobId: void 0,
                  sha256: r,
                  sizeBytes: BigInt(n)
                })
              }
            });
          }(await this.inner.execute(e, n, r));
        }
      }
      const yt = se(z, e => new f(e, pe("readArgs"), he("readResult")), (e, t) => {
          t.register(new a(e, fe("readArgs"), me("readResult")));
        }),
        vt = se(G, e => new f(e, pe("redactedReadArgs"), he("redactedReadResult")), (e, t) => {
          t.register(new a(e, fe("redactedReadArgs"), me("redactedReadResult")));
        }),
        wt = "$file:",
        bt = lt.p;
      function _t(e) {
        if ("string" != typeof e || !e.startsWith(wt)) return;
        const t = e.slice(6);
        return (0, dt.Z1)(t) ? t : void 0;
      }
      function St(e) {
        const t = new Set(),
          r = e => {
            const n = _t(e);
            void 0 !== n ? t.add(n) : Array.isArray(e) ? e.forEach(r) : null !== e && "object" == typeof e && Object.values(e).forEach(r);
          };
        return r(e), [...t];
      }
      const xt = (0, s.Pu)("mcp.symbolic_args.expansion", {
          description: "Outcome of late-binding $file:/abs/path MCP argument expansion at the executor boundary",
          labelNames: ["route", "outcome"]
        }),
        kt = (0, s.v5)("mcp.symbolic_args.bytes", {
          description: "Total bytes substituted into one MCP tool call by $file:/abs/path arguments",
          labelNames: ["route"]
        }),
        Tt = (0, s.Pu)("mcp.symbolic_args.describe", {
          description: "Per-file $file:/abs/path describe reads: `vm_digest` when the read executor hashed the file where it lives, `outdated_executor` when it returned the text instead (it predates $file: expansion, so the call is refused)",
          labelNames: ["source"]
        }),
        Et = (0, s.v5)("mcp.symbolic_args.paths", {
          description: "Number of distinct $file:/abs/path arguments expanded in one MCP tool call",
          labelNames: ["route"]
        });
      function Ct(e, t, r) {
        return {
          kind: e,
          message: `Could not resolve the symbolic argument "${wt}${t}": ${r} A string argument of the form "${wt}/absolute/path" is replaced with that file's contents before the tool runs; pass the literal text instead if you did not intend that.`
        };
      }
      class It extends Error {
        constructor(e) {
          super(e.message), this.failure = e;
        }
      }
      async function At(e, t, r, n, o, {
        maxFileBytes: s = bt,
        maxTotalBytes: i = 16777216
      }) {
        if (t.length > 4) throw new It(Ct("too_many", t[4] ?? "", `at most 4 symbolic arguments may be used in one call (${t.length} given). Split the call or pass paths to tools that accept them.`));
        const a = r();
        if (void 0 === a) throw new It(Ct("no_read_executor", t[0] ?? "", "this environment cannot read files on behalf of a tool call."));
        const l = await (0, pt.xb)(t, t => async function (e, t, r, n, o, s) {
          const i = await t.execute(e, new ut.a2({
            path: r,
            toolCallId: n,
            ...(s ? {
              digestOnly: !0
            } : {})
          }));
          switch (i.result.case) {
            case "success":
              {
                const t = i.result.value,
                  n = s && void 0 !== t.sha256 && void 0 !== t.sizeBytes ? {
                    sha256: t.sha256,
                    bytes: Number(t.sizeBytes)
                  } : void 0;
                if (void 0 === n && "content" !== t.output.case) throw new It(Ct("not_text", r, "the file is not a text file."));
                if (s && (Tt.increment(e, 1, {
                  source: void 0 !== n ? "vm_digest" : "outdated_executor"
                }), void 0 === n)) throw new It(Ct("outdated_executor", r, "the computer that would run this tool has an older tool runner that cannot substitute files. Read the file and pass its contents instead."));
                const a = "content" === t.output.case ? t.output.value : void 0,
                  {
                    sha256: l,
                    bytes: c
                  } = n ?? (await ft(a ?? ""));
                if (t.truncated || c > o) throw new It(Ct("too_large", r, `the file is too large to inline (${Number(t.fileSize) || c} bytes; at most ${o} bytes per file may be substituted). Pass the path to a tool that accepts one, or read a range of it.`));
                return {
                  content: a,
                  bytes: c,
                  sha256: l
                };
              }
            case "fileNotFound":
              throw new It(Ct("not_found", r, "the file does not exist."));
            case "permissionDenied":
              throw new It(Ct("permission_denied", r, "reading it was not permitted."));
            case "rejected":
              throw new It(Ct("rejected", r, `${i.result.value.reason || "the read was rejected"}. Only files the Read tool can read without approval can be substituted; read it with Read instead.`));
            case "invalidFile":
              throw new It(Ct("not_text", r, "the file cannot be read as text."));
            case "error":
              throw new It(Ct("read_error", r, i.result.value.error));
            default:
              throw new It(Ct("read_error", r, "the read returned no result."));
          }
        }(e, a, t, n, s, o), {
          max: 4
        });
        let c = 0;
        for (const [e, r] of l) if (c += r.bytes, c > i) throw new It(Ct("over_budget", e, `together the ${t.length} symbolic arguments exceed the ${i} bytes that may be substituted per call. Pass paths to tools that accept them instead.`));
        return l;
      }
      function Pt(e, t) {
        return e instanceof It ? e.failure : Ct("read_error", t, e instanceof Error ? e.message : String(e));
      }
      async function Mt(e, {
        paths: t,
        getReadExecutor: r,
        toolCallId: n,
        ...o
      }) {
        const s = [...new Set(t)];
        try {
          const t = await At(e, s, r, n, !0, o);
          return xt.increment(e, 1, {
            route: "review",
            outcome: "described"
          }), {
            kind: "described",
            descriptors: s.map(e => {
              const r = t.get(e);
              return new ct.n({
                path: e,
                sha256: r?.sha256 ?? "",
                sizeBytes: BigInt(r?.bytes ?? 0)
              });
            })
          };
        } catch (t) {
          const r = Pt(t, s[0] ?? "");
          return xt.increment(e, 1, {
            route: "review",
            outcome: r.kind
          }), {
            kind: "failed",
            failure: r
          };
        }
      }
      async function Rt(e, t, {
        route: r,
        getReadExecutor: n,
        ...o
      }) {
        if (0 === t.symbolicPathArguments.length) return {
          kind: "none"
        };
        const s = new Map(t.symbolicPathArguments.map(e => [e.path, e])),
          i = [...s.keys()],
          a = t => (xt.increment(e, 1, {
            route: r,
            outcome: t.kind
          }), {
            kind: "failed",
            failure: t,
            result: new ct.iz({
              result: {
                case: "error",
                value: new ct.Nh({
                  error: t.message
                })
              }
            })
          });
        let l;
        try {
          l = await At(e, i, n, t.toolCallId, !1, o);
        } catch (e) {
          return a(Pt(e, i[0] ?? ""));
        }
        let c = 0;
        for (const [e, t] of l) {
          c += t.bytes;
          const r = s.get(e);
          if (r?.sha256 !== t.sha256) return a(Ct("content_changed", e, `the file changed after the call was reviewed (${r?.sizeBytes ?? 0} bytes then, ${t.bytes} bytes now), so its new contents were not sent. Re-run the call to review the current contents.`));
        }
        const u = new Map([...l].map(([e, t]) => [e, t.content ?? ""])),
          d = function (e, t) {
            const r = e => {
              const n = _t(e);
              return void 0 !== n ? t.get(n) ?? e : Array.isArray(e) ? e.map(r) : null !== e && "object" == typeof e ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, r(t)])) : e;
            };
            return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, r(t)]));
          }(Object.fromEntries(Object.entries(t.args).map(([e, t]) => [e, t.toJson()])), u),
          p = t.clone();
        return p.args = Object.fromEntries(Object.entries(d).map(([e, t]) => [e, ht.Value.fromJson(t)])), p.symbolicPathArguments = [], p.argumentsRepaired = !1, xt.increment(e, 1, {
          route: r,
          outcome: "expanded"
        }), kt.record(e, c, {
          route: r
        }), Et.record(e, i.length, {
          route: r
        }), {
          kind: "expanded",
          expansion: {
            args: p,
            files: [...l].map(([e, t]) => ({
              path: e,
              bytes: t.bytes
            })),
            paths: i.length,
            bytes: c
          }
        };
      }
      const Ot = /\b413\b|payload too large|request entity too large|body.*too large|too large.*body|ECONNRESET|EPIPE|socket hang up|max(?:imum)? (?:body|payload|request|content) (?:size|length)/i;
      function Dt(e, t, r, n) {
        return Ot.test(t) ? (xt.increment(e, 1, {
          route: n,
          outcome: "server_rejected_body"
        }), `${t}\n\nThe request carried ${r.bytes} bytes of file contents substituted from ${r.paths} "${wt}/abs/path" argument(s), and the server appears to have rejected the request body as too large. Do not retry the same call: pass a smaller file or a range of it, or use a tool that accepts a path or upload instead.`) : t;
      }
      function Nt(e) {
        return e.files.map(e => `"${wt}${e.path}" was replaced with the contents of ${e.path} (${e.bytes} bytes) before the call.`).join("\n");
      }
      class Ft {
        constructor(e, t) {
          this.inner = e, this.getReadExecutor = t;
        }
        isBackendRouted(e) {
          return this.inner.isBackendRouted?.(e) ?? !1;
        }
        async execute(e, t, r) {
          if (0 === t.symbolicPathArguments.length) return this.inner.execute(e, t, r);
          const n = await Rt(e, t, {
            route: "local",
            getReadExecutor: this.getReadExecutor
          });
          if ("none" === n.kind) return this.inner.execute(e, t, r);
          if ("failed" === n.kind) return n.result;
          let o;
          try {
            o = await this.inner.execute(e, n.expansion.args, r);
          } catch (t) {
            throw t instanceof Error && (t.message = Dt(e, t.message, n.expansion, "local")), t;
          }
          return function (e, t, r, n) {
            const o = t.clone();
            return "success" === o.result.case ? o.result.value.content.push(new ct._Z({
              content: {
                case: "text",
                value: new ct.zN({
                  text: Nt(r)
                })
              }
            })) : "error" === o.result.case && (o.result.value.error = Dt(e, o.result.value.error, r, n)), o;
          }(e, o, n.expansion, "local");
        }
      }
      const Lt = se(F, e => new f(e, pe("miniSweAgentBashArgs"), he("miniSweAgentBashResult")), (e, t) => {
          t.register(new a(e, fe("miniSweAgentBashArgs"), me("miniSweAgentBashResult")));
        }),
        Ut = se(L, e => new f(e, pe("piBashArgs"), he("piBashResult")), (e, t) => {
          t.register(new a(e, fe("piBashArgs"), me("piBashResult")));
        }),
        Bt = se(U, e => new f(e, pe("piEditArgs"), he("piEditResult")), (e, t) => {
          t.register(new a(e, fe("piEditArgs"), me("piEditResult")));
        }),
        $t = se(B, e => new f(e, pe("piFindArgs"), he("piFindResult")), (e, t) => {
          t.register(new a(e, fe("piFindArgs"), me("piFindResult")));
        }),
        qt = se($, e => new f(e, pe("piGrepArgs"), he("piGrepResult")), (e, t) => {
          t.register(new a(e, fe("piGrepArgs"), me("piGrepResult")));
        }),
        jt = se(q, e => new f(e, pe("piLsArgs"), he("piLsResult")), (e, t) => {
          t.register(new a(e, fe("piLsArgs"), me("piLsResult")));
        }),
        Jt = se(j, e => new f(e, pe("piReadArgs"), he("piReadResult")), (e, t) => {
          t.register(new a(e, fe("piReadArgs"), me("piReadResult")));
        }),
        zt = se(J, e => new f(e, pe("piWriteArgs"), he("piWriteResult")), (e, t) => {
          t.register(new a(e, fe("piWriteArgs"), me("piWriteResult")));
        });
      var Ht = r(44498),
        Wt = r(19260),
        Gt = r(62671),
        Yt = r(19950);
      const Vt = se(K, e => new f(e, pe("shellArgs"), he("shellResult")), (e, t) => {
          t.register(new a(e, fe("shellArgs"), me("shellResult")));
        }),
        Kt = se(Z, e => new g(e, pe("shellStreamArgs"), he("shellStream")), (e, t) => {
          t.register(new l(e, fe("shellStreamArgs"), me("shellStream")));
        }),
        Zt = se(ne, e => new f(e, pe("writeArgs"), he("writeResult")), (e, t) => {
          t.register(new a(e, fe("writeArgs"), me("writeResult")));
        });
      function Xt(e, t) {
        return new Gt.jn({
          command: t.command ?? "",
          workingDirectory: t.workingDirectory ?? "",
          error: e,
          isReadonly: !0
        });
      }
      function Qt(e) {
        return {
          execute: async (t, r) => new Gt.W4({
            result: {
              case: "permissionDenied",
              value: Xt(e, r)
            }
          })
        };
      }
      function er(e) {
        return {
          async *execute(t, r) {
            yield new Gt.FI({
              event: {
                case: "permissionDenied",
                value: Xt(e, r)
              }
            });
          }
        };
      }
      function tr(e) {
        return {
          execute: async (t, r) => new Ht.Lt({
            result: {
              case: "permissionDenied",
              value: Xt(e, r)
            }
          })
        };
      }
      function rr(e) {
        return {
          execute: async (t, r) => new Yt.v3({
            result: {
              case: "permissionDenied",
              value: new Yt.U7({
                path: r.path,
                error: e,
                isReadonly: !0
              })
            }
          })
        };
      }
      function nr(e) {
        return {
          execute: async (t, r) => new Wt.Pi({
            result: {
              case: "permissionDenied",
              value: new Wt.QG({
                path: r.path,
                clientVisibleError: e,
                isReadonly: !0
              })
            }
          })
        };
      }
      function or(e) {
        return {
          execute: async (t, r) => new ct.iz({
            result: {
              case: "permissionDenied",
              value: new ct.HQ({
                error: `${e} Tool: ${r.name}`,
                isReadonly: !0
              })
            }
          })
        };
      }
      function sr(e) {
        return {
          execute: async (t, r) => new Ht.nt({
            result: {
              case: "error",
              value: new Ht.Gv({
                error: e
              })
            }
          })
        };
      }
      function ir(e) {
        const t = [[Zt, rr(e.errorMessage)], [Me, nr(e.errorMessage)], [tt, or(e.errorMessage)]];
        return e.wrapShell && t.push([Vt, Qt(e.errorMessage)], [Kt, er(e.errorMessage)], [ke, tr(e.errorMessage)]), e.includeWriteBackgroundShellStdin && t.push([Te, sr(e.errorMessage)]), t;
      }
      function ar(e, t) {
        return new ue(e, ir({
          errorMessage: "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts write operations.",
          wrapShell: t,
          includeWriteBackgroundShellStdin: !1
        }));
      }
      function lr(e) {
        return new de(e, ir({
          errorMessage: "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts shell, write, delete, and MCP operations.",
          wrapShell: !0,
          includeWriteBackgroundShellStdin: !0
        }));
      }
      const cr = se(W, e => new f(e, pe("recordScreenArgs"), he("recordScreenResult")), (e, t) => {
          t.register(new a(e, fe("recordScreenArgs"), me("recordScreenResult")));
        }),
        ur = se(Y, e => new f(e, pe("requestContextArgs"), he("requestContextResult")), (e, t) => {
          t.register(new a(e, fe("requestContextArgs"), me("requestContextResult")));
        });
      var dr = r(82589);
      const pr = se(V, e => new f(e, pe("shellAllowlistPrecheckArgs"), he("shellAllowlistPrecheckResult")), (e, t) => {
          t.register(new a(e, fe("shellAllowlistPrecheckArgs"), me("shellAllowlistPrecheckResult")));
        }),
        hr = se(E, e => new f(e, pe("forceBackgroundShellArgs"), he("forceBackgroundShellResult")), (e, t) => {
          t.register(new a(e, fe("forceBackgroundShellArgs"), me("forceBackgroundShellResult")));
        });
      function mr(e, t) {
        e.hookApprovalRequirement = void 0 !== t ? new Gt.In(t) : void 0;
      }
      function fr(e) {
        return e.hookApprovalRequirement;
      }
      function gr(e) {
        return new Gt.In({
          kind: Gt.b.FORCE_PROMPT,
          reason: e
        });
      }
      var yr = r(18846);
      const vr = se(X, e => new f(e, pe("smartModeClassifierArgs"), he("smartModeClassifierResult")), (e, t) => {
        t.register(new a(e, fe("smartModeClassifierArgs"), me("smartModeClassifierResult")));
      });
      var wr = r(12544);
      const br = "Sub-agent is currently running. You may send the follow-up message when it has completed.",
        _r = (0, Oe.cF)(Symbol("pendingSubagentReplay"), void 0);
      const Sr = "If you intended to interrupt this agent, you may retry with `interrupt` set to true";
      Error;
      const xr = se(ee, e => new f(e, pe("subagentArgs"), he("subagentResult")), (e, t) => {
          t.register(new a(e, fe("subagentArgs"), me("subagentResult")));
        }),
        kr = se(Q, e => new f(e, pe("subagentAwaitArgs"), he("subagentAwaitResult")), (e, t) => {
          t.register(new a(e, fe("subagentAwaitArgs"), me("subagentAwaitResult")));
        }),
        Tr = se(C, e => new f(e, pe("forceBackgroundSubagentArgs"), he("forceBackgroundSubagentResult")), (e, t) => {
          t.register(new a(e, fe("forceBackgroundSubagentArgs"), me("forceBackgroundSubagentResult")));
        });
      var Er = r(83508);
      const Cr = se(te, e => new f(e, pe("webFetchAllowlistPrecheckArgs"), he("webFetchAllowlistPrecheckResult")), (e, t) => {
        t.register(new a(e, fe("webFetchAllowlistPrecheckArgs"), me("webFetchAllowlistPrecheckResult")));
      });
    }