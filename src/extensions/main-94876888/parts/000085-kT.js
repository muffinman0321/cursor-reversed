class kT extends ST {
      constructor(e) {
        super(), this.traceId = "", this.spanId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new kT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new kT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new kT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(kT, e, t);
      }
      static $() {
        return ["SpanContext|1 trace_id 9|2 span_id 9|3 trace_flags 13?|4 trace_state 9?"];
      }
    }
    class ET extends ST {
      constructor(e) {
        super(), this.id = 0, this.execId = "", this.message = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ET().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ET().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ET().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ET, e, t);
      }
      static $() {
        return ["ExecServerMessage|1 id 13|15 exec_id 9|57 machine_id 9?|2 shell_args #0 message|3 write_args #1 message|4 delete_args #2 message|5 grep_args #3 message|7 read_args #4 message|29 redacted_read_args #4 message|8 ls_args #5 message|9 diagnostics_args #6 message|10 request_context_args #7 message|11 mcp_args #8 message|14 shell_stream_args #0 message|16 background_shell_spawn_args #9 message|17 list_mcp_resources_exec_args #10 message|18 read_mcp_resource_exec_args #11 message|36 mcp_state_exec_args #12 message|20 fetch_args #13 message|21 record_screen_args #14 message|22 computer_use_args #15 message|23 write_shell_stdin_args #16 message|27 execute_hook_args #17 message|28 subagent_args #18 message|30 force_background_shell_args #19 message|31 force_background_subagent_args #20 message|37 subagent_await_args #21 message|38 smart_mode_classifier_args #22 message|40 canvas_diagnostics_args #23 message|41 shell_allowlist_precheck_args #24 message|42 mcp_allowlist_precheck_args #25 message|43 web_fetch_allowlist_precheck_args #26 message|44 git_diff_request #27 message|45 pi_read_args #28 message|46 pi_bash_args #29 message|47 pi_edit_args #30 message|48 pi_write_args #31 message|49 pi_grep_args #32 message|50 pi_find_args #33 message|51 pi_ls_args #34 message|52 mini_swe_agent_bash_args #0 message|53 conversation_search_args #35 message|54 agent_store_conflict_args #36 message|19 span_context #37?|55 accept_hook_additional_contexts 8?", G_, gv, Ev, Nv, Kv, tw, hw, Yw, _b, Qb, qb, Kb, Nb, cS, gS, OS, nS, TT, nE, W_, hE, iE, SE, OE, NE, jE, qE, LE, tx, ix, fx, vx, xx, Cx, Mx, Bx, Yx, kT];
      }
    }
    class xT extends ST {
      constructor(e) {
        super(), this.id = 0, this.execId = "", this.hookAdditionalContexts = [], this.message = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new xT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new xT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new xT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(xT, e, t);
      }
      static $() {
        return ["ExecClientMessage|1 id 13|15 exec_id 9|39 local_execution_time_ms 5?|45 hook_additional_contexts #0*|2 shell_result #1 message|3 write_result #2 message|4 delete_result #3 message|5 grep_result #4 message|7 read_result #5 message|29 redacted_read_result #5 message|8 ls_result #6 message|9 diagnostics_result #7 message|10 request_context_result #8 message|11 mcp_result #9 message|14 shell_stream #10 message|16 background_shell_spawn_result #11 message|17 list_mcp_resources_exec_result #12 message|18 read_mcp_resource_exec_result #13 message|36 mcp_state_exec_result #14 message|20 fetch_result #15 message|21 record_screen_result #16 message|22 computer_use_result #17 message|23 write_shell_stdin_result #18 message|27 execute_hook_result #19 message|28 subagent_result #20 message|30 force_background_shell_result #21 message|31 force_background_subagent_result #22 message|37 subagent_await_result #23 message|38 smart_mode_classifier_result #24 message|40 canvas_diagnostics_result #25 message|41 shell_allowlist_precheck_result #26 message|42 mcp_allowlist_precheck_result #27 message|43 web_fetch_allowlist_precheck_result #28 message|44 git_diff_response #29 message|46 pi_read_result #30 message|47 pi_bash_result #31 message|48 pi_edit_result #32 message|49 pi_write_result #33 message|50 pi_grep_result #34 message|51 pi_find_result #35 message|52 pi_ls_result #36 message|53 conversation_search_result #37 message|54 agent_store_conflict_result #38 message|55 mini_swe_agent_bash_result #1 message", R_, X_, yv, xv, Mv, Wv, rw, mw, Zw, wb, cv, eS, Ub, Wb, Mb, uS, yS, zS, sS, IT, oE, H_, mE, aE, EE, CE, ME, DE, UE, KE, rx, ax, hx, wx, Tx, Ax, Jx, zx, Gx];
      }
    }
    class TT extends ST {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new TT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new TT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new TT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(TT, e, t);
      }
      static $() {
        return ["ExecuteHookArgs|1 request #0", PT];
      }
    }
    class IT extends ST {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new IT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new IT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new IT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(IT, e, t);
      }
      static $() {
        return ["ExecuteHookResult|1 response #0", OT];
      }
    }
    class PT extends ST {
      constructor(e) {
        super(), this.request = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new PT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new PT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new PT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(PT, e, t);
      }
      static $() {
        return ["ExecuteHookRequest|1 pre_compact #0 request|2 subagent_start #1 request|3 subagent_stop #2 request|4 pre_tool_use #3 request|5 post_tool_use #4 request|6 post_tool_use_failure #5 request|7 before_submit_prompt #6 request|8 after_agent_response #7 request|9 after_agent_thought #8 request|11 stop #9 request", tT, nT, oT, gT, _T, wT, cT, lT, pT, hT];
      }
    }
    class OT extends ST {
      constructor(e) {
        super(), this.response = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new OT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new OT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new OT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(OT, e, t);
      }
      static $() {
        return ["ExecuteHookResponse|1 pre_compact #0 response|2 subagent_start #1 response|3 subagent_stop #2 response|4 pre_tool_use #3 response|5 post_tool_use #4 response|6 post_tool_use_failure #5 response|7 before_submit_prompt #6 response|8 after_agent_response #7 response|9 after_agent_thought #8 response|11 stop #9 response", rT, sT, iT, yT, vT, bT, uT, dT, fT, mT];
      }
    }
    (0, mr.h)("SimpleControlledExecManager"), Dr("agent_exec.controlled.exec.duration_ms", {
      description: "Duration of controlled exec operations in milliseconds",
      labelNames: ["exec_case"]
    }), jr("agent_exec.controlled.exec.success", {
      description: "Count of successful controlled exec operations",
      labelNames: ["exec_case"]
    }), jr("agent_exec.controlled.exec.error", {
      description: "Count of failed controlled exec operations",
      labelNames: ["exec_case"]
    });
    Error;
    class CT {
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
    class AT {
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
            e.length > 0 && (yield new xT({
              id: n,
              hookAdditionalContexts: e
            }));
          }
        }(this);
      }
    }
    async function RT(e) {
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
    var $T = function (e, t, r) {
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
      NT = function (e) {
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
    const MT = (0, mr.h)("ExecutorResource"),
      JT = jr("agent_exec.hook_additional_context.delivered", {
        description: "Hook additional_context carriers drained into the caller collector",
        labelNames: ["hook_event_name"]
      });
    class jT {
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
          const s = $T(n, Rr(e.withName("ExecutorResource.execute")), !1),
            o = s.ctx;
          void 0 !== r?.execId && s.span.setAttribute("exec.id", r.execId);
          const i = Cr(o),
            a = i ? new kT(i) : void 0,
            c = this.execManager.createExecInstance(o, e => {
              const n = this.serializeArgs(e, t);
              return new ET({
                id: n.id,
                message: n.message,
                execId: r?.execId,
                machineId: r?.machineId,
                spanContext: a,
                acceptHookAdditionalContexts: void 0 !== r?.hookContextCollector
              });
            }),
            u = await RT(c);
          if (void 0 === u) throw new Error("No exec result");
          let {
            firstItem: l,
            rest: d
          } = u;
          const p = e => {
            if (void 0 !== r?.hookContextCollector && e.hookAdditionalContexts.length > 0) {
              r.hookContextCollector.push(...e.hookAdditionalContexts);
              for (const t of e.hookAdditionalContexts) JT.increment(o, 1, {
                hook_event_name: t.hookEventName
              });
            }
          };
          p(l);
          let f = this.deserializeResult(l);
          for (; void 0 === f;) {
            const e = await RT(d);
            if (void 0 === e) throw new Error("No result value");
            l = e.firstItem, d = e.rest, p(l), f = this.deserializeResult(l);
          }
          return (async () => {
            try {
              for await (const e of d) p(e);
            } catch (e) {
              MT.info(o, "Ignoring exec stream shutdown during detached drain", {
                error: e
              });
            }
          })().catch(() => {}), f;
        } catch (e) {
          n.error = e, n.hasError = !0;
        } finally {
          NT(n);
        }
      }
    }
    class DT {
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
          const s = $T(n, Rr(e.withName("StreamExecutorResource.execute")), !1).ctx,
            o = Cr(s),
            i = o ? new kT(o) : void 0,
            a = this.execManager.createExecInstance(s, e => {
              const n = this.serializeArgs(e, t);
              return new ET({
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
          NT(n);
        }
      }
    }
    const FT = "agent-store-conflict-executor",
      qT = "agent-store-conflict-notice-executor",
      UT = "background-shell-executor",
      BT = "canvas-diagnostics-executor",
      zT = "computer-use-executor",
      LT = "conversation-search-executor",
      VT = "delete-executor",
      KT = "diagnostics-executor",
      WT = "fetch-executor",
      HT = "force-background-shell-executor",
      YT = "force-background-subagent-executor",
      ZT = "git-diff-executor",
      GT = "grep-executor",
      XT = "hook-executor",
      QT = "list-mcp-resources-executor",
      eI = "ls-executor",
      tI = "mcp-allowlist-precheck-executor",
      rI = "mcp-executor",
      nI = "mcp-state-executor",
      sI = "mini-swe-agent-bash-executor",
      oI = "pi-bash-executor",
      iI = "pi-edit-executor",
      aI = "pi-find-executor",
      cI = "pi-grep-executor",
      uI = "pi-ls-executor",
      lI = "pi-read-executor",
      dI = "pi-write-executor",
      pI = "read-executor",
      fI = "read-mcp-resource-executor",
      hI = "record-screen-executor",
      mI = "redacted-read-executor",
      gI = "request-context-executor",
      yI = "shell-allowlist-precheck-executor",
      _I = "shell-executor",
      vI = "shell-stream-executor",
      wI = "smart-mode-classifier-executor",
      bI = "subagent-await-executor",
      SI = "subagent-executor",
      kI = "web-fetch-allowlist-precheck-executor",
      EI = "write-background-shell-input-executor",
      xI = "write-executor";
    function TI(e) {
      return Symbol.for(`@anysphere/agent-exec/resource/${e}`);
    }
    function II(e, t, r) {
      return {
        name: e,
        symbol: TI(e),
        remoteImplementation: t,
        registerControlledImplementation: r
      };
    }
    function PI(e) {
      return function (t, r) {
        return new ET({
          id: t,
          message: {
            case: e,
            value: r
          }
        });
      };
    }
    function OI(e) {
      return t => {
        if (t.message.case === e) return t.message.value;
      };
    }
    function CI(e) {
      return function (t, r) {
        return new xT({
          id: t,
          message: {
            case: e,
            value: r
          }
        });
      };
    }
    function AI(e) {
      return function (t) {
        if (t.message.case === e) return {
          id: t.id,
          args: t.message.value
        };
      };
    }
    II(FT, e => new jT(e, PI("agentStoreConflictArgs"), OI("agentStoreConflictResult")), (e, t) => {
      t.register(new CT(e, AI("agentStoreConflictArgs"), CI("agentStoreConflictResult")));
    });
    new Set(["write_conflict", "create_conflict", "truncate_conflict_failed", "conflict_fallback_failed", "quota_exceeded", "gap"]);
    class RI {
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
    II(qT, e => new RI(), (e, t) => {});
    II(UT, e => new jT(e, PI("backgroundShellSpawnArgs"), OI("backgroundShellSpawnResult")), (e, t) => {
      t.register(new CT(e, AI("backgroundShellSpawnArgs"), CI("backgroundShellSpawnResult")));
    }), II(EI, e => new jT(e, PI("writeShellStdinArgs"), OI("writeShellStdinResult")), (e, t) => {
      t.register(new CT(e, AI("writeShellStdinArgs"), CI("writeShellStdinResult")));
    }), II(BT, e => new jT(e, PI("canvasDiagnosticsArgs"), OI("canvasDiagnosticsResult")), (e, t) => {
      t.register(new CT(e, AI("canvasDiagnosticsArgs"), CI("canvasDiagnosticsResult")));
    });
    Error;
    II(zT, e => new jT(e, PI("computerUseArgs"), OI("computerUseResult")), (e, t) => {
      t.register(new CT(e, AI("computerUseArgs"), CI("computerUseResult")));
    }), II(LT, e => new jT(e, PI("conversationSearchArgs"), OI("conversationSearchResult")), (e, t) => {
      t.register(new CT(e, AI("conversationSearchArgs"), CI("conversationSearchResult")));
    }), II(VT, e => new jT(e, PI("deleteArgs"), OI("deleteResult")), (e, t) => {
      t.register(new CT(e, AI("deleteArgs"), CI("deleteResult")));
    }), II(KT, e => new jT(e, PI("diagnosticsArgs"), OI("diagnosticsResult")), (e, t) => {
      t.register(new CT(e, AI("diagnosticsArgs"), CI("diagnosticsResult")));
    }), (0, yr.cF)(Symbol("execConversationId"), void 0), (0, yr.cF)(Symbol("execRequestId"), void 0), (0, yr.cF)(Symbol("execBrowserOperationSource"), void 0), II(WT, e => new jT(e, PI("fetchArgs"), OI("fetchResult")), (e, t) => {
      t.register(new CT(e, AI("fetchArgs"), CI("fetchResult")));
    }), II(ZT, e => new jT(e, PI("gitDiffRequest"), OI("gitDiffResponse")), (e, t) => {
      t.register(new CT(e, AI("gitDiffRequest"), CI("gitDiffResponse")));
    }), II(GT, e => new jT(e, PI("grepArgs"), OI("grepResult")), (e, t) => {
      t.register(new CT(e, AI("grepArgs"), CI("grepResult")));
    });
    const $I = "stop",
      NI = "beforeSubmitPrompt",
      MI = "sessionStart",
      JI = "sessionEnd",
      jI = "preCompact",
      DI = "subagentStop",
      FI = "preToolUse",
      qI = "postToolUse",
      UI = "postToolUseFailure",
      BI = {
        PreToolUse: FI,
        PermissionRequest: null,
        PostToolUse: qI,
        UserPromptSubmit: NI,
        Stop: $I,
        SubagentStop: DI,
        SessionStart: MI,
        SessionEnd: JI,
        PreCompact: jI,
        Notification: null
      };
    Object.fromEntries(Object.entries(BI).filter(e => null !== e[1]).map(([e, t]) => [t, e]));
    new Set([MI, NI, FI, qI, UI]);
    II(XT, e => new jT(e, PI("executeHookArgs"), OI("executeHookResult")), (e, t) => {
      t.register(new CT(e, AI("executeHookArgs"), CI("executeHookResult")));
    });
    (0, yr.cF)(Symbol("execHookConversationId"), void 0), (0, yr.cF)(Symbol("execHookGenerationId"), void 0), (0, yr.cF)(Symbol("execHookModel"), void 0), (0, yr.cF)(Symbol("execHookWorkspaceRoots"), void 0), II(eI, e => new jT(e, PI("lsArgs"), OI("lsResult")), (e, t) => {
      t.register(new CT(e, AI("lsArgs"), CI("lsResult")));
    });
    const zI = "cursor-ide-browser",
      LI = "cursor-dev-control";
    new Set(["cursor-app-control", "cursor-backend-control", "cursor-browser-extension", zI, LI, "custom-user-tools", "fsd", "cursor-subscriptions", "cursor-cloud", "suggestions", "Cursor Slack Tools", "Cursor Automation Tools"]);
    new Set([LI, zI]);
    var VI;
    !function (e) {
      e.Snapshots = "cursor_mcp_lease_snapshot_store", e.Status = "cursor_mcp_lease_server_status", e.Settings = "cursor_mcp_lease_settings", e.Providers = "cursor_mcp_lease_providers", e.Unknown = "cursor_mcp_lease_unknown";
    }(VI || (VI = {}));
    II(rI, e => new jT(e, PI("mcpArgs"), OI("mcpResult")), (e, t) => {
      t.register(new CT(e, AI("mcpArgs"), CI("mcpResult")));
    }), II(QT, e => new jT(e, PI("listMcpResourcesExecArgs"), OI("listMcpResourcesExecResult")), (e, t) => {
      t.register(new CT(e, AI("listMcpResourcesExecArgs"), CI("listMcpResourcesExecResult")));
    }), II(fI, e => new jT(e, PI("readMcpResourceExecArgs"), OI("readMcpResourceExecResult")), (e, t) => {
      t.register(new CT(e, AI("readMcpResourceExecArgs"), CI("readMcpResourceExecResult")));
    }), II(nI, e => new jT(e, PI("mcpStateExecArgs"), OI("mcpStateExecResult")), (e, t) => {
      t.register(new CT(e, AI("mcpStateExecArgs"), CI("mcpStateExecResult")));
    }), II(tI, e => new jT(e, PI("mcpAllowlistPrecheckArgs"), OI("mcpAllowlistPrecheckResult")), (e, t) => {
      t.register(new CT(e, AI("mcpAllowlistPrecheckArgs"), CI("mcpAllowlistPrecheckResult")));
    });
    new TextEncoder();
    II(pI, e => new jT(e, PI("readArgs"), OI("readResult")), (e, t) => {
      t.register(new CT(e, AI("readArgs"), CI("readResult")));
    }), II(mI, e => new jT(e, PI("redactedReadArgs"), OI("redactedReadResult")), (e, t) => {
      t.register(new CT(e, AI("redactedReadArgs"), CI("redactedReadResult")));
    });
    jr("mcp.symbolic_args.expansion", {
      description: "Outcome of late-binding $file:/abs/path MCP argument expansion at the executor boundary",
      labelNames: ["route", "outcome"]
    }), Dr("mcp.symbolic_args.bytes", {
      description: "Total bytes substituted into one MCP tool call by $file:/abs/path arguments",
      labelNames: ["route"]
    }), jr("mcp.symbolic_args.describe", {
      description: "Per-file $file:/abs/path describe reads: `vm_digest` when the read executor hashed the file where it lives, `outdated_executor` when it returned the text instead (it predates $file: expansion, so the call is refused)",
      labelNames: ["source"]
    }), Dr("mcp.symbolic_args.paths", {
      description: "Number of distinct $file:/abs/path arguments expanded in one MCP tool call",
      labelNames: ["route"]
    });
    Error;
    II(sI, e => new jT(e, PI("miniSweAgentBashArgs"), OI("miniSweAgentBashResult")), (e, t) => {
      t.register(new CT(e, AI("miniSweAgentBashArgs"), CI("miniSweAgentBashResult")));
    }), II(oI, e => new jT(e, PI("piBashArgs"), OI("piBashResult")), (e, t) => {
      t.register(new CT(e, AI("piBashArgs"), CI("piBashResult")));
    }), II(iI, e => new jT(e, PI("piEditArgs"), OI("piEditResult")), (e, t) => {
      t.register(new CT(e, AI("piEditArgs"), CI("piEditResult")));
    }), II(aI, e => new jT(e, PI("piFindArgs"), OI("piFindResult")), (e, t) => {
      t.register(new CT(e, AI("piFindArgs"), CI("piFindResult")));
    }), II(cI, e => new jT(e, PI("piGrepArgs"), OI("piGrepResult")), (e, t) => {
      t.register(new CT(e, AI("piGrepArgs"), CI("piGrepResult")));
    }), II(uI, e => new jT(e, PI("piLsArgs"), OI("piLsResult")), (e, t) => {
      t.register(new CT(e, AI("piLsArgs"), CI("piLsResult")));
    }), II(lI, e => new jT(e, PI("piReadArgs"), OI("piReadResult")), (e, t) => {
      t.register(new CT(e, AI("piReadArgs"), CI("piReadResult")));
    }), II(dI, e => new jT(e, PI("piWriteArgs"), OI("piWriteResult")), (e, t) => {
      t.register(new CT(e, AI("piWriteArgs"), CI("piWriteResult")));
    }), II(_I, e => new jT(e, PI("shellArgs"), OI("shellResult")), (e, t) => {
      t.register(new CT(e, AI("shellArgs"), CI("shellResult")));
    }), II(vI, e => new DT(e, PI("shellStreamArgs"), OI("shellStream")), (e, t) => {
      t.register(new AT(e, AI("shellStreamArgs"), CI("shellStream")));
    }), II(xI, e => new jT(e, PI("writeArgs"), OI("writeResult")), (e, t) => {
      t.register(new CT(e, AI("writeArgs"), CI("writeResult")));
    });
    II(hI, e => new jT(e, PI("recordScreenArgs"), OI("recordScreenResult")), (e, t) => {
      t.register(new CT(e, AI("recordScreenArgs"), CI("recordScreenResult")));
    }), II(gI, e => new jT(e, PI("requestContextArgs"), OI("requestContextResult")), (e, t) => {
      t.register(new CT(e, AI("requestContextArgs"), CI("requestContextResult")));
    }), II(yI, e => new jT(e, PI("shellAllowlistPrecheckArgs"), OI("shellAllowlistPrecheckResult")), (e, t) => {
      t.register(new CT(e, AI("shellAllowlistPrecheckArgs"), CI("shellAllowlistPrecheckResult")));
    }), II(HT, e => new jT(e, PI("forceBackgroundShellArgs"), OI("forceBackgroundShellResult")), (e, t) => {
      t.register(new CT(e, AI("forceBackgroundShellArgs"), CI("forceBackgroundShellResult")));
    }), II(wI, e => new jT(e, PI("smartModeClassifierArgs"), OI("smartModeClassifierResult")), (e, t) => {
      t.register(new CT(e, AI("smartModeClassifierArgs"), CI("smartModeClassifierResult")));
    });
    (0, yr.cF)(Symbol("pendingSubagentReplay"), void 0);
    Error;
    II(SI, e => new jT(e, PI("subagentArgs"), OI("subagentResult")), (e, t) => {
      t.register(new CT(e, AI("subagentArgs"), CI("subagentResult")));
    }), II(bI, e => new jT(e, PI("subagentAwaitArgs"), OI("subagentAwaitResult")), (e, t) => {
      t.register(new CT(e, AI("subagentAwaitArgs"), CI("subagentAwaitResult")));
    }), II(YT, e => new jT(e, PI("forceBackgroundSubagentArgs"), OI("forceBackgroundSubagentResult")), (e, t) => {
      t.register(new CT(e, AI("forceBackgroundSubagentArgs"), CI("forceBackgroundSubagentResult")));
    }), II(kI, e => new jT(e, PI("webFetchAllowlistPrecheckArgs"), OI("webFetchAllowlistPrecheckResult")), (e, t) => {
      t.register(new CT(e, AI("webFetchAllowlistPrecheckArgs"), CI("webFetchAllowlistPrecheckResult")));
    });
    var KI = r(623);
    function WI(e) {
      const t = e.adminToolPolicyByServer;
      return {
        enabledServerIds: e.enabledServerIds,
        toolAllowlistByServer: e.toolAllowlistByServer,
        userDisabledToolKeys: e.userDisabledToolKeys,
        adminToolPolicyByServer: void 0 === t ? void 0 : Object.fromEntries(Object.entries(t).map(([e, t]) => [e, "custom" === t.mode ? (0, KI.ht)({
          mode: "custom",
          tools: t.tools
        }) : {
          mode: t.mode
        }])),
        userToolGroupPolicyByServer: e.userToolGroupPolicyByServer
      };
    }
    function HI({
      policy: e,
      serverIdentifier: t,
      toolName: r,
      annotations: n
    }) {
      if (!e.enabledServerIds.includes(t)) return !1;
      const s = e.adminToolPolicyByServer?.[t];
      if (void 0 !== s) {
        if (!(0, KI.rh)(s, {
          name: r,
          annotations: n
        })) return !1;
      } else {
        const n = e.toolAllowlistByServer[t];
        if (void 0 !== n && !(0, KI.rh)({
          mode: "custom",
          tools: n
        }, {
          name: r
        })) return !1;
      }
      const o = e.userToolGroupPolicyByServer?.[t];
      if (void 0 !== o) {
        const s = o["declared_read" === (0, xh.X5)(n) ? "reads" : "writes"];
        return "off" !== s && ("custom" !== s || !e.userDisabledToolKeys.includes(`${t}|${r}`));
      }
      return !e.userDisabledToolKeys.includes(`${t}|${r}`);
    }
    const YI = no({
        description: Qs().optional()
      }).passthrough(),
      ZI = no({
        properties: so(Qs(), YI).optional(),
        required: ro(Qs()).optional()
      }).passthrough();