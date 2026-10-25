function rI(e, t, r) {
        const n = t.trim();
        if (0 === n.length) return;
        const s = Xk(e, n);
        let o = void 0 === s ? void 0 : Qk.get(s);
        if (!0 !== o?.exitReported) {
          if (void 0 === o) {
            const e = Number(n);
            o = {
              shellId: Number.isFinite(e) ? e : void 0,
              pid: void 0,
              conversationId: void 0,
              toolCallId: void 0,
              hasOutputNotification: void 0,
              source: void 0,
              exitReported: !1
            }, void 0 !== s && (Qk.set(s, o), eI());
          }
          o.exitReported = !0, Zk.info(e, "agent.background_shell_exited", {
            event: "agent.background_shell_exited",
            shell_id: o.shellId,
            pid: o.pid,
            conversation_id: o.conversationId,
            tool_call_id: o.toolCallId,
            has_output_notification: o.hasOutputNotification,
            source: o.source,
            exit_code: r.exitCode,
            aborted: r.aborted,
            reason: r.aborted ? "aborted" : "exited"
          });
        }
      }
      var nI = r(25442),
        sI = r(53145);
      async function oI(e, t, r) {
        const n = t.goalState;
        if (void 0 === n || n.status !== sI.O4.PAUSED) return;
        const s = n.clone();
        s.status = sI.O4.ACTIVE, s.idleContinuationsWithoutToolCalls = 0, Object.assign(s, (0, nI.fT)(s, Date.now())), t.setGoalState(s), await r(e, await t.computeNewStructure(e));
      }
      var iI = r(73877);
      var aI = r(70144);
      const cI = (0, p.Pu)("agent.long_reasoning_reminder.lifecycle", {
          description: "Lifecycle transitions for the delayed long-reasoning reminder experiment",
          labelNames: ["event", "arm", "threshold_tokens", "delay_calls"]
        }),
        lI = (0, p.v5)("agent.long_reasoning_reminder.reasoning_tokens", {
          description: "Per-call hidden reasoning tokens at eligible experiment opportunities",
          labelNames: ["arm"]
        });
      function uI(e) {
        return {
          arm: e.arm,
          threshold_tokens: String(e.thresholdTokens),
          delay_calls: String(e.delayCalls)
        };
      }
      function dI(e, t, r) {
        cI.increment(e, 1, {
          event: r,
          ...uI(t)
        });
      }
      var pI = r(27129),
        mI = r(91434);
      function hI(e, t, r, n) {
        if ("retry_once" !== t?.responseAction || void 0 === t.isOutboundMessageTool || !t.isOutboundMessageTool(r)) return n;
        const s = Qr(e);
        return async function* () {
          const e = new Xe(),
            t = new qe();
          for await (const r of n) {
            if (t.addText({
              newText: e.push(r),
              caller: s
            })) {
              const e = t.getSingleLineLoopInfo();
              throw new be({
                loopType: "singleMessage",
                loopKind: null !== e ? "single_message_single_line" : "single_message_multi_line",
                repetitions: e?.repetitions ?? t.getMultiLineLoopInfo()?.repetitions ?? 0,
                period: e?.period
              });
            }
            yield r;
          }
        }();
      }
      class fI {
        constructor() {
          this.calls = [], this.settleReminders = new Map();
        }
        track(e, t, r, n = () => !1) {
          const s = {
            toolCallId: e,
            toolName: t,
            done: !1,
            failed: !1,
            settled: r.then(e => {
              s.done = !0, s.failed = n(e);
            }, () => {
              s.done = !0, s.failed = !0;
            })
          };
          this.calls.push(s);
        }
        async waitForEarlierCalls(e, t, r) {
          const n = this.earlierCalls(e, r?.toolNames);
          if (void 0 === n) return;
          const s = n.filter(e => !e.done);
          if (0 === s.length) {
            if (!0 !== r?.includeSettled || 0 === n.length) return;
            return {
              waitedOn: n.map(e => e.toolName),
              settled: !0,
              waitMs: 0
            };
          }
          const o = Date.now();
          let i;
          const a = await Promise.race([Promise.all(s.map(e => e.settled)).then(() => !0), new Promise(e => {
            i = setTimeout(() => e(!1), t);
          })]);
          return clearTimeout(i), {
            waitedOn: s.map(e => e.toolName),
            settled: a,
            waitMs: Date.now() - o
          };
        }
        async earlierCallsSettled(e, t) {
          const r = this.earlierCalls(e, t) ?? [];
          return await Promise.all(r.map(e => e.settled)), r.map(e => e.toolCallId);
        }
        failedCalls() {
          return this.calls.filter(e => e.failed).map(e => e.toolCallId);
        }
        remindOnSettle(e, t) {
          this.settleReminders.set(e, t);
        }
        takeSettledReminders() {
          const e = new Map();
          for (const [t, r] of this.settleReminders) {
            const n = r();
            void 0 !== n && e.set(t, n);
          }
          return this.settleReminders.clear(), e;
        }
        earlierCalls(e, t) {
          const r = this.calls.findIndex(t => t.toolCallId === e);
          if (-1 !== r) return this.calls.slice(0, r).filter(e => t?.has(e.toolName) ?? !0);
        }
      }
      const gI = (0, k.cF)(Symbol.for("@anysphere/agent/toolStep"), void 0),
        yI = (0, k.cF)(Symbol("modelStreamChunkObserver"), void 0);
      const wI = new Set(["text-delta", "tool-call-streaming-start", "tool-call-delta", "tool-call"]),
        vI = new Set(["reasoning", "reasoning-signature", "redacted-reasoning"]),
        _I = "steer_preempted_idle_sample";
      class bI {
        constructor(e) {
          this.options = e, this.idle = !0, this.sawThinking = !1, this.stopped = !1, this.didPreempt = !1, this.now = e.now ?? (() => Date.now()), this.setTimer = e.setTimer ?? ((e, t) => setTimeout(e, t)), this.clearTimer = e.clearTimer ?? (e => clearTimeout(e)), this.startedAtMs = this.now();
        }
        get preempted() {
          return this.didPreempt;
        }
        get preemptedAfterMs() {
          return this.didPreempt ? this.now() - this.startedAtMs : void 0;
        }
        get phase() {
          return this.sawThinking ? "thinking" : "no_output";
        }
        start() {
          this.stopped || (this.unsubscribe = this.options.signal.onUserInjectionAdmitted(() => this.arm()), this.options.signal.hasPendingUserInjections() && this.arm());
        }
        observeChunk(e) {
          vI.has(e) ? this.sawThinking = !0 : this.idle && wI.has(e) && (this.idle = !1, this.disarm());
        }
        stop() {
          this.stopped || (this.stopped = !0, this.disarm(), this.unsubscribe?.(), this.unsubscribe = void 0);
        }
        arm() {
          if (this.stopped || !this.idle || this.didPreempt || void 0 !== this.timer) return;
          const e = this.options.policy.pendingSinceMs(),
            t = void 0 === e ? 0 : Math.max(0, this.now() - e),
            r = Math.max(0, this.options.policy.graceMs - t);
          this.timer = this.setTimer(() => {
            this.timer = void 0, this.fire();
          }, r);
        }
        disarm() {
          void 0 !== this.timer && (this.clearTimer(this.timer), this.timer = void 0);
        }
        fire() {
          !this.stopped && this.idle && !this.didPreempt && this.options.signal.hasPendingUserInjections() && (this.didPreempt = !0, this.options.cancel({
            intentional: !0,
            reason: _I
          }));
        }
      }
      const SI = /^[A-Za-z_$][\w$]{0,63}$/,
        kI = [...("function" == typeof DOMException ? [[DOMException, "DOMException"]] : []), [AggregateError, "AggregateError"], [EvalError, "EvalError"], [RangeError, "RangeError"], [ReferenceError, "ReferenceError"], [SyntaxError, "SyntaxError"], [TypeError, "TypeError"], [URIError, "URIError"]];
      function II(e) {
        return "string" == typeof e && SI.test(e) ? e : void 0;
      }
      function xI(e) {
        return II(e.constructor?.telemetryName);
      }
      function EI(e) {
        const t = xI(e);
        if (void 0 !== t) return t;
        if (e instanceof B.T) return "ConnectError";
        for (const [t, r] of kI) if (e instanceof t) return r;
        return "Error";
      }
      function CI(e) {
        if ("object" != typeof e || null === e) return {};
        const t = e.toolCallFailureDetail;
        return "object" != typeof t || null === t ? {} : {
          ...("string" == typeof t.kind ? {
            failureKind: t.kind
          } : {}),
          ...("string" == typeof t.cause ? {
            failureCause: t.cause
          } : {}),
          ...("number" == typeof t.waitedMs && Number.isFinite(t.waitedMs) ? {
            failureWaitedMs: t.waitedMs
          } : {})
        };
      }
      const TI = "DeferredInteractionResponseError";
      function PI(e) {
        return e instanceof i.l4 ? TI : e instanceof Error ? EI(e) : "Error";
      }
      function AI(e) {
        let t = 0,
          r = 0;
        for (const n of e.content) "text" === n.type ? t += n.text.length : "image" === n.type && (r += 1);
        return {
          resultChars: t,
          resultImages: r
        };
      }
      const JI = (0, k.cF)(Symbol("toolCallEventRecorder"), void 0);
      function RI(e, t, r) {
        try {
          e.recordToolCall(t, r);
        } catch {}
      }
      function BI(e, t, r) {
        const n = e.get(O.A6),
          s = e.get(O.V8),
          o = e.get(O.UI),
          i = e.get(O.OR),
          a = e.get(O.Ah),
          c = e.get(O.ku);
        return {
          ...(void 0 !== n ? {
            conversationId: n
          } : {}),
          ...(void 0 !== s ? {
            subagentType: s
          } : {}),
          ...(void 0 !== o ? {
            parentRequestId: o
          } : {}),
          ...(void 0 !== i ? {
            rootParentRequestId: i
          } : {}),
          ...(void 0 !== a ? {
            parentAgentToolCallId: a
          } : {}),
          ...(void 0 !== c ? {
            requestId: c
          } : {}),
          ...(void 0 !== r.invocationId ? {
            invocationId: r.invocationId
          } : {}),
          ...(void 0 !== r.modelId ? {
            modelId: r.modelId
          } : {}),
          ...t
        };
      }
      class MI {
        constructor(e) {
          this.options = e, this.pending = [], this.stepEnded = !1;
        }
        recordToolCall(e, t) {
          t.errorClass !== TI && (this.pending.push({
            ctx: e,
            observation: t
          }), this.flush());
        }
        attachStep(e) {
          e.invocationId.then(e => {
            this.invocationId = e;
          }, () => {}), e.response.then(() => this.endStep(), () => this.endStep());
        }
        endStep(e) {
          void 0 !== e && (this.invocationId = e), this.stepEnded = !0, this.flush();
        }
        flush() {
          if (!this.stepEnded || 0 === this.pending.length) return;
          const e = this.options.getModelId?.(),
            t = this.pending.splice(0).map(({
              ctx: t,
              observation: r
            }) => BI(t, r, {
              invocationId: this.invocationId,
              modelId: e
            }));
          try {
            this.options.onEvents(t);
          } catch {}
        }
      }
      function qI(e) {
        return t => ({
          appendMessages(e) {
            return t.appendMessages(e), this;
          },
          getMessages: () => t.getMessages(),
          getState: () => t.getState(),
          clearMessages() {
            t.clearMessages();
          },
          executeToolStream(r, n, s, o, i, a, c, l) {
            const u = new MI(e),
              d = t.executeToolStream(r.with(JI, u), n, s, o, i, a, c, l);
            return u.attachStep(d), d;
          },
          executeModelStreamOnly: (e, r, n, s, o, i) => t.executeModelStreamOnly(e, r, n, s, o, i),
          stream: (e, r, n, s) => t.stream(e, r, n, s),
          async runWithToolCallEventRecorder(t, r) {
            const n = new MI(e);
            try {
              return await r(t.with(JI, n));
            } finally {
              n.endStep((0, hn.uw)(t));
            }
          }
        });
      }
      const OI = new Map(Object.entries({
        ANTHROPIC_COMPUTER_USE: "async",
        GEMINI_COMPUTER_USE: "async",
        OPENAI_COMPUTER_USE: "async",
        CODE_LINEAGE: "core",
        RECORD_SCREEN: "async",
        REFLECT: "async",
        REFLECT_GENERAL: "async",
        REPLACE_ENV: "async",
        SETUP_VM_ENVIRONMENT: "async",
        BLAME_BY_FILE_PATH_BUGBOT: "bugbot",
        GREP_BUGBOT: "bugbot",
        LS_BUGBOT: "bugbot",
        READ_BUGBOT: "bugbot",
        FINISH_AND_REPORT_BUGS: "bugbot",
        REPORT_BUG: "bugbot",
        REPORT_BUGFIX_RESULTS: "bugbot",
        PR_MANAGEMENT: "async",
        FETCH_CLOUD_AGENT_DATA: "async",
        PLATFORM_ACTION: "async",
        PI_BASH: "data-infra",
        PI_EDIT: "data-infra",
        PI_FIND: "data-infra",
        PI_GREP: "data-infra",
        PI_LS: "data-infra",
        PI_READ: "data-infra",
        PI_WRITE: "data-infra",
        APPLY_PATCH: "agent-quality",
        ASK_QUESTION: "agent-quality",
        AWAIT: "agent-quality",
        CREATE_PLAN: "agent-quality",
        CREATE_PLAN_V2: "agent-quality",
        CREATE_GOAL: "agent-quality",
        COMMUNICATE_UPDATE: "async",
        SEND_FINAL_SUMMARY: "async",
        SEND_MESSAGE: "async",
        SEND_TO_USER: "agent-quality",
        CREATE_TASK: "async",
        DELETE: "agent-quality",
        EDIT_NOTEBOOK: "agent-quality",
        FETCH: "agent-quality",
        FETCH_MCP_RESOURCE: "connectors-manager",
        GENERATE_IMAGE: "agent-quality",
        GENERATE_VIDEO: "agent-quality",
        GET_MCP_TOOLS: "connectors-manager",
        GET_PR_CODE_TOUR: "async",
        GLOB: "agent-quality",
        GREP: "agent-quality",
        LIST_MCP_RESOURCES: "connectors-manager",
        LS: "agent-quality",
        MCP: "connectors-manager",
        MCP_AUTH: "connectors-manager",
        MINI_SWE_AGENT_BASH: "data-infra",
        CONNECT_SCM: "bugbot",
        MOCK_READ_LINTS: "agent-quality",
        MULTI_STR_REPLACE: "agent-quality",
        READ: "agent-quality",
        READ_LINTS: "agent-quality",
        SEMANTIC_SEARCH: "agent-quality",
        SEARCH_CONVERSATIONS: "agent-quality",
        SET_ACTIVE_BRANCH: "agent-quality",
        SEND_TO_TASK: "async",
        SHELL: "agent-quality",
        STR_REPLACE: "agent-quality",
        SWITCH_MODE: "agent-quality",
        TASK: "agent-quality",
        CLOUD_AGENT: "async",
        TODO_WRITE: "agent-quality",
        RECORD_CI_INVESTIGATION_FINDINGS: "async",
        UPDATE_PR_CODE_TOUR: "async",
        UPDATE_GOAL: "agent-quality",
        WEB_FETCH: "agent-quality",
        WEB_SEARCH: "agent-quality",
        X_SEARCH: "agent-quality",
        WRITE_CANVAS: "extensibility",
        READ_CANVAS: "extensibility",
        WRITE: "agent-quality",
        BROWSER_NAVIGATE: "async",
        BROWSER_SNAPSHOT: "async",
        BROWSER_TAKE_SCREENSHOT: "async",
        BROWSER_WAIT_FOR_LOAD: "async",
        BROWSER_CLICK: "async",
        BROWSER_TYPE: "async",
        BROWSER_FILL: "async",
        BROWSER_SECURE_FILL: "async",
        BROWSER_SELECT_OPTION: "async",
        BROWSER_PRESS_KEY: "async",
        BROWSER_SCROLL: "async",
        BROWSER_DRAG: "async",
        BROWSER_HIGHLIGHT: "async",
        BROWSER_GET_BOUNDING_BOX: "async",
        BROWSER_MOUSE_CLICK_XY: "async",
        BROWSER_TABS: "async",
        BROWSER_CDP: "async",
        BROWSER_LOCK: "async",
        BROWSER_UNLOCK: "async",
        DESKTOP_EXECUTOR: "async",
        REQUEST_USER_HELP: "async",
        REQUEST_BOX_HELP: "async",
        REQUEST_USER_FORM: "async",
        REQUEST_VIRTUAL_CARD: "async",
        UPLOAD_FILE: "async",
        DOWNLOAD_FILE: "async",
        SEND_FEEDBACK: "async",
        CHECK_SUBSCRIPTION_USAGE: "async",
        OFFER_TEAM_ACCESS: "async",
        OFFER_SLACK_CONNECT: "async",
        REQUEST_SCM_CONNECT: "async",
        REQUEST_ONEPASSWORD_CONNECT: "async",
        SET_ONEPASSWORD_PREFERENCE: "async",
        SET_STATUS: "async",
        CLEAR_STATUS: "async",
        SEARCH_MCP_SERVERS: "connectors-manager",
        INSTALL_MCP_SERVER: "connectors-manager",
        ENABLE_TEAM_MCP_SERVER: "connectors-manager",
        ADD_MCP_SERVER: "connectors-manager",
        UNINSTALL_MCP_SERVER: "connectors-manager",
        SEARCH_PLUGINS: "extensibility",
        GET_PLUGIN: "extensibility",
        INSTALL_PLUGIN: "extensibility",
        UNINSTALL_PLUGIN: "extensibility",
        GET_MCP_SERVER_STATUS: "connectors-manager",
        SET_MCP_INSTRUCTIONS: "connectors-manager",
        RESTART_MCP_SERVERS: "connectors-manager",
        AUTHENTICATE_MCP_SERVER: "connectors-manager",
        REMOVE_MCP_ACCOUNT: "connectors-manager",
        RENAME_MCP_ACCOUNT: "connectors-manager",
        LIST_CREDENTIALS: "extensibility",
        FILL_CREDENTIAL: "extensibility",
        LIST_AVAILABLE_SECURE_VALUES: "async",
        CHECK_SUBAGENT: "async",
        MESSAGE_SUBAGENT: "async",
        STOP_SUBAGENT: "async",
        READ_AGENT_ACTIVITY: "async",
        LIST_MACHINES: "async",
        COPY_TO_BOX: "async",
        COPY_FROM_BOX: "async",
        WAKE_PARENT: "async",
        FETCH_CONNECTED_ACTIVITY: "async",
        FIND_IMESSAGE_CHATS: "async",
        CHAT_ITEMS: "async",
        SEARCH_IMESSAGES: "async",
        IMESSAGE_ACTIVITY: "async",
        FETCH_IMESSAGE_ATTACHMENT: "async",
        SEND_IMESSAGE: "async",
        CHECK_IMESSAGE_PERMISSIONS: "async",
        FIND_CONTACTS: "async"
      }));
      function DI(e) {
        return OI.get(e) ?? "agent-quality";
      }
      function NI(e) {
        return void 0 === e ? [] : e.flatMap(e => {
          const t = (0, wt.Rp)(e);
          return void 0 === t ? [] : [t];
        });
      }
      function UI(e, t) {
        const r = (0, wt.Rp)(t);
        return void 0 === r || "tool" !== e.role ? e : {
          ...e,
          content: e.content.map(e => "tool-result" !== e.type ? e : {
            ...e,
            result: "string" == typeof e.result ? `${e.result}\n${r}` : e.result ?? r,
            experimental_content: [...(e.experimental_content ?? []), {
              type: "text",
              text: r
            }]
          })
        };
      }
      const FI = /^[A-Za-z_$@][A-Za-z0-9_.$@-]{0,63}$/;
      function $I(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function LI(e) {
        const t = e.filter(e => FI.test(e));
        return {
          keys: t.slice(0, 25).join(","),
          unlogged: e.length - t.length
        };
      }
      function jI(e) {
        if (!Object.hasOwn(e, "arguments")) return {};
        const t = e.arguments;
        return $I(t) ? {
          nestedArguments: "object",
          nestedKeys: LI(Object.keys(t)).keys
        } : {
          nestedArguments: (r = t, null === r ? "null" : Array.isArray(r) ? "array" : typeof r)
        };
        var r;
      }
      function GI(e) {
        const t = Object.keys(e);
        if (0 === t.length) return {
          kind: "empty_object",
          keyCount: 0
        };
        const r = LI(t);
        return {
          kind: "object",
          keyCount: t.length,
          keys: r.keys,
          ...(r.unlogged > 0 ? {
            unloggedKeys: r.unlogged
          } : {}),
          ...jI(e)
        };
      }
      function zI(e) {
        if ("" === e.trim()) return {
          kind: "empty_text",
          textLength: e.length
        };
        const t = function (e) {
          try {
            const t = JSON.parse(e);
            return $I(t) ? t : void 0;
          } catch {
            return;
          }
        }(e);
        return void 0 === t ? {
          kind: "text",
          textLength: e.length
        } : {
          ...GI(t),
          textLength: e.length
        };
      }
      function HI(e) {
        return $I(e) ? GI(e) : Array.isArray(e) ? {
          kind: "array",
          keyCount: e.length
        } : "string" == typeof e ? zI(e) : {
          kind: "other"
        };
      }
      async function WI(e, t) {
        if (void 0 === t) return e;
        let r;
        const n = new Promise(t => {
          r = setTimeout(() => t(e), 50);
        });
        try {
          return await Promise.race([t.catch(() => e), n]);
        } finally {
          clearTimeout(r);
        }
      }
      const KI = new WeakMap();
      function VI(e) {
        return KI.get(e) ?? [];
      }
      const YI = new WeakSet();
      function ZI(e) {
        return void 0 !== e && "customToolFormat" in e && void 0 !== e.customToolFormat;
      }
      function QI(e) {
        const t = function (e) {
          if ("object" != typeof e || null === e) return;
          const t = e.toolCallAuditOutcome;
          return "denied" === t || "cancelled" === t ? t : void 0;
        }(e);
        return void 0 === t ? {} : {
          auditOutcome: t
        };
      }
      const XI = (0, u.h)("chat-inference/tool-call"),
        ex = (0, k.cF)(Symbol("agent.toolCallId"), void 0),
        tx = "semantic_search",
        rx = "agentStoreConflict";
      function nx(e) {
        return "mcp" !== e ? "" : "snapshots";
      }
      const sx = (0, p.v5)("tool_call.duration_ms", {
        description: "Duration of tool call execution in milliseconds",
        labelNames: ["toolName", "outcome", "team", "mcp_version", "clientversion", "clienttype", "remoteType", "isdynamic", "user.is_dev"]
      });
      const ox = (0, p.Pu)("tool_call.result", {
          description: "Result status of tool call execution",
          labelNames: ["toolName", "outcome", "team", "mcp_version", "clientversion", "clienttype", "remoteType", "os", "issubagent", "isuserapikey", "isdynamic", "user.is_dev"]
        }),
        ix = (0, p.v5)("agent.tool_call.input_tokens", {
          description: "Approximate number of tokens in raw model-produced tool call arguments (argsText.length / 4)",
          labelNames: ["tool_name"]
        }),
        ax = (0, p.Pu)("agent.duplicate_inbound_tool_call_id", {
          description: "Tool-call stream chunks whose id collided with an already-handled or in-flight tool call in the same model response",
          labelNames: ["chunkType", "disposition"]
        });
      function cx(e, t) {
        return e in t ? t[e].toolIdentifier : "other";
      }
      function lx(e) {
        return {
          ...e.harnessToolAttributes,
          harnessToolName: e.harnessToolName,
          ...(e.isDynamic ? {
            isDynamicToolCall: !0
          } : {})
        };
      }
      function ux(e, t, r = !1, n = e.name) {
        const s = rr({
          tool: e,
          args: t,
          isDirectDynamicTool: r,
          ...(n === e.name ? {} : {
            executionAlias: n
          })
        });
        return {
          ...s,
          loggedToolName: "unknown" === s.toolIdentifier ? "other" : s.toolIdentifier.toLowerCase(),
          team: "ownerTeam" in e && void 0 !== e.ownerTeam && s.toolIdentifier === e.toolIdentifier ? e.ownerTeam : DI(s.toolIdentifier)
        };
      }
      const dx = U({
        name: "tool_calls_per_response_cap"
      });
      class px {
        constructor(e, t, r) {
          this.lastInnerWrite = Promise.resolve(), this.toolCallId = e, this.toolName = t, this.inner = r, this.written = "", this.resolveCompletedArgs = () => {}, this.resolveCompletedArgsText = () => {}, this.completedArgs = new Promise(e => {
            this.resolveCompletedArgs = e;
          }), this.completedArgsText = new Promise(e => {
            this.resolveCompletedArgsText = e;
          });
        }
        async write(e, t) {
          this.written += t, this.writePreview(t), this.forwardToInner(e, t);
        }
        async complete(e, t) {
          const r = t.slice(this.written.length);
          r.length > 0 && (this.written += r, this.writePreview(r), this.forwardToInner(e, r));
        }
        resolveArgs(e) {
          this.resolveCompletedArgs(e);
        }
        resolveArgsText(e) {
          this.resolveCompletedArgsText(e);
        }
        async close() {
          const e = this.inner;
          void 0 !== e && this.lastInnerWrite.then(() => e.close());
        }
        forwardToInner(e, t) {
          void 0 !== this.inner && (this.lastInnerWrite = this.inner.write(t).catch(t => {
            t instanceof mI.W2 || XI.error(e, "Error writing to tool call stream", t);
          }));
        }
        writePreview(e) {
          try {
            this.previewArgsDelta?.(e);
          } catch {
            this.previewArgsDelta = void 0;
          }
        }
      }
      function mx(e, t, r, n) {
        void 0 !== r && "previewStreamingArgs" in r && (n.previewArgsDelta = r.previewStreamingArgs?.(e, t, n.toolCallId));
      }
      function hx(e) {
        return async function* () {
          yield e;
        }();
      }
      function fx(e) {
        if (void 0 === e) return {};
        if (null !== e && "object" == typeof e && !Array.isArray(e)) return e;
        if ("string" == typeof e) {
          try {
            const t = JSON.parse(e);
            if (null !== t && "object" == typeof t && !Array.isArray(t)) return t;
          } catch {}
          return e;
        }
      }
      function gx(e) {
        return yx(e)?.args ?? fx(e);
      }
      function yx(e) {
        if ("string" != typeof e || !e.trimStart().startsWith("{")) return;
        const t = Dc(e);
        return void 0 === t?.envelopeFields ? t : void 0;
      }
      function wx(e) {
        const t = {};
        for (const r of e) {
          t[r.name] = r;
          for (const e of r.executionAliases ?? []) t[e] ??= r;
        }
        return t;
      }
      function vx(e) {
        return new Set(e.filter(e => "invocation" === e.dynamicToolMetaRole).map(e => e.name));
      }
      function _x(e, t) {
        if (!vx(t.modelVisibleTools).has(e.toolName)) return e;
        const r = new Set(nr(t).map(e => e.name));
        if (null === e.args || "object" != typeof e.args || Array.isArray(e.args)) return e;
        const n = e.args.namespace,
          s = e.args.toolName;
        if (n !== gt.jnL || "string" != typeof s || !r.has(s)) return e;
        const o = gx(e.args.arguments);
        return void 0 === o ? e : {
          ...e,
          effectiveNativeToolCall: {
            toolName: s,
            args: o
          }
        };
      }
      function bx(e) {
        return null === e || "object" != typeof e || Array.isArray(e) ? void 0 : e;
      }
      const Sx = new WeakSet();
      function kx(e) {
        if (Sx.has(e)) return !0;
        const t = e.providerOptions?.cursor;
        return !0 === t?.highLevelToolCallResult?.isError;
      }
      function Ix(e) {
        return Array.isArray(e) ? e.some(Ix) : null !== e && "object" == typeof e && Object.entries(e).some(([e, t]) => "outputLocation" === e ? void 0 !== bx(t)?.filePath : void 0 !== t && Ix(t));
      }
      function xx(e) {
        return e.effectiveNativeToolCall?.toolName ?? e.toolName;
      }
      function Ex(e) {
        return e.effectiveNativeToolCall?.args ?? e.args;
      }
      async function Cx(e) {
        for await (const t of e);
      }