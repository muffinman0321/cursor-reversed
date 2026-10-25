function yke(e, t, r) {
        const n = t.trim();
        if (0 === n.length) return;
        const o = mke(e, n);
        let s = void 0 === o ? void 0 : hke.get(o);
        if (!0 !== s?.exitReported) {
          if (void 0 === s) {
            const e = Number(n);
            s = {
              shellId: Number.isFinite(e) ? e : void 0,
              pid: void 0,
              conversationId: void 0,
              toolCallId: void 0,
              hasOutputNotification: void 0,
              source: void 0,
              exitReported: !1
            }, void 0 !== o && (hke.set(o, s), fke());
          }
          s.exitReported = !0, pke.info(e, "agent.background_shell_exited", {
            event: "agent.background_shell_exited",
            shell_id: s.shellId,
            pid: s.pid,
            conversation_id: s.conversationId,
            tool_call_id: s.toolCallId,
            has_output_notification: s.hasOutputNotification,
            source: s.source,
            exit_code: r.exitCode,
            aborted: r.aborted,
            reason: r.aborted ? "aborted" : "exited"
          });
        }
      }
      function vke(e, t) {
        const r = e?.lastAccruedAtMs;
        return function (e, t, r) {
          return void 0 === t ? e : e + Math.max(0, r - t);
        }(function (e) {
          return Number(e?.activeDurationMs ?? BigInt(0));
        }(e), void 0 === r ? void 0 : Number(r), t);
      }
      function wke(e, t) {
        return {
          activeDurationMs: e?.activeDurationMs ?? BigInt(0),
          lastAccruedAtMs: BigInt(t)
        };
      }
      function bke(e, t) {
        return {
          activeDurationMs: BigInt(vke(e, t)),
          lastAccruedAtMs: void 0
        };
      }
      const _ke = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      function Ske(e, t) {
        return void 0 !== e && xke(e, t) && 1 === e.status && _ke.test(e.goalId);
      }
      function xke(e, t) {
        return void 0 === e.agentSessionId ? e.conversationId === t.conversationId : function (e, t) {
          if (void 0 === e.agentSessionId) return !0;
          return e.agentSessionId.length > 0 && void 0 !== t && t.length > 0 && e.agentSessionId === t;
        }(e, t.agentSessionId);
      }
      async function kke(e, t, r) {
        const n = t.goalState;
        if (void 0 === n || n.status !== YT.O4.PAUSED) return;
        const o = n.clone();
        o.status = YT.O4.ACTIVE, o.idleContinuationsWithoutToolCalls = 0, Object.assign(o, wke(o, Date.now())), t.setGoalState(o), await r(e, await t.computeNewStructure(e));
      }
      function Tke(e, t) {
        const r = e;
        switch (t.kind) {
          case "queued":
            return {
              _privacyMode: r,
              state: {
                case: "queued",
                value: {
                  _privacyMode: r
                }
              }
            };
          case "delivered":
            return {
              _privacyMode: r,
              state: {
                case: "delivered",
                value: {
                  _privacyMode: r,
                  step: t.step,
                  deliveryBatchId: t.deliveryBatchId,
                  deliveredAtMs: BigInt(t.deliveredAtMs)
                }
              }
            };
          case "queued_for_next_turn":
            return {
              _privacyMode: r,
              state: {
                case: "queuedForNextTurn",
                value: {
                  _privacyMode: r
                }
              }
            };
          case "cancelled":
            return {
              _privacyMode: r,
              state: {
                case: "cancelled",
                value: {
                  _privacyMode: r
                }
              }
            };
          case "rejected":
            return {
              _privacyMode: r,
              state: {
                case: "rejected",
                value: {
                  _privacyMode: r,
                  reason: t.reason
                }
              }
            };
        }
      }
      const Eke = {
        textDelta(e, t) {
          const r = e.__privacyMode;
          return {
            _privacyMode: r,
            messageStartedAtMs: t,
            message: {
              case: "textDelta",
              value: {
                _privacyMode: r,
                text: e,
                isServerNotice: !1
              }
            }
          };
        },
        toolCallStarted(e, t, r) {
          const n = t._privacyMode;
          return {
            _privacyMode: n,
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "toolCallStarted",
              value: {
                _privacyMode: n,
                callId: e,
                toolCall: t,
                modelCallId: r
              }
            }
          };
        },
        toolCallCompleted(e, t, r) {
          const n = t._privacyMode;
          return {
            _privacyMode: n,
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "toolCallCompleted",
              value: {
                _privacyMode: n,
                callId: e,
                toolCall: t,
                modelCallId: r
              }
            }
          };
        },
        toolCallDelta(e, t, r, n) {
          const o = t._privacyMode;
          return {
            _privacyMode: o,
            messageStartedAtMs: n,
            message: {
              case: "toolCallDelta",
              value: {
                _privacyMode: o,
                callId: e,
                toolCallDelta: t,
                modelCallId: r
              }
            }
          };
        },
        thinkingDelta(e, t, r) {
          const n = e.__privacyMode;
          return {
            _privacyMode: n,
            messageStartedAtMs: r,
            message: {
              case: "thinkingDelta",
              value: {
                _privacyMode: n,
                text: e,
                thinkingStyle: t
              }
            }
          };
        },
        thinkingCompleted: (e, t, r) => ({
          _privacyMode: e,
          messageStartedAtMs: r,
          message: {
            case: "thinkingCompleted",
            value: {
              _privacyMode: e,
              thinkingDurationMs: t
            }
          }
        }),
        userMessageAppended(e) {
          const t = e._privacyMode;
          return {
            _privacyMode: t,
            messageStartedAtMs: e.startedAtMs,
            message: {
              case: "userMessageAppended",
              value: {
                _privacyMode: t,
                userMessage: e
              }
            }
          };
        },
        partialToolCall(e, t, r, n) {
          const o = t._privacyMode;
          return {
            _privacyMode: o,
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "partialToolCall",
              value: {
                _privacyMode: o,
                callId: e,
                toolCall: t,
                modelCallId: r,
                argsTextDelta: n
              }
            }
          };
        },
        tokenDelta: (e, t) => ({
          _privacyMode: e,
          message: {
            case: "tokenDelta",
            value: {
              _privacyMode: e,
              tokens: t
            }
          }
        }),
        summary(e) {
          const t = e.__privacyMode;
          return {
            _privacyMode: t,
            message: {
              case: "summary",
              value: {
                _privacyMode: t,
                summary: e
              }
            }
          };
        },
        summaryStarted: e => ({
          _privacyMode: e,
          message: {
            case: "summaryStarted",
            value: {
              _privacyMode: e
            }
          }
        }),
        heartbeat: e => ({
          _privacyMode: e,
          message: {
            case: "heartbeat",
            value: {
              _privacyMode: e
            }
          }
        }),
        contextInjectionState: (e, t, r) => ({
          _privacyMode: e,
          message: {
            case: "contextInjectionState",
            value: {
              _privacyMode: e,
              injectionId: t,
              state: Tke(e, r)
            }
          }
        }),
        summaryCompleted: (e, t, r) => ({
          _privacyMode: e,
          message: {
            case: "summaryCompleted",
            value: {
              _privacyMode: e,
              hookMessage: t,
              failed: r
            }
          }
        }),
        shellOutputDelta: (e, t) => ({
          _privacyMode: e,
          message: {
            case: "shellOutputDelta",
            value: {
              _privacyMode: e,
              event: t
            }
          }
        }),
        turnEnded: (e, t, r) => ({
          _privacyMode: e,
          message: {
            case: "turnEnded",
            value: {
              _privacyMode: e,
              ...(t && {
                inputTokens: BigInt(t.inputTokens),
                outputTokens: BigInt(t.outputTokens),
                cacheReadTokens: BigInt(t.cacheReadTokens),
                cacheWriteTokens: BigInt(t.cacheWriteTokens),
                reasoningTokens: BigInt(t.reasoningTokens ?? 0)
              }),
              ...(void 0 !== r ? {
                endedAtMs: r
              } : {})
            }
          }
        }),
        stepStarted: (e, t) => ({
          _privacyMode: e,
          message: {
            case: "stepStarted",
            value: {
              _privacyMode: e,
              stepId: BigInt(t)
            }
          }
        }),
        toolRequestsListed: (e, t) => ({
          _privacyMode: e,
          message: {
            case: "toolRequestsListed",
            value: {
              _privacyMode: e,
              callCount: Math.max(0, t)
            }
          }
        }),
        stepCompleted: (e, t, r) => ({
          _privacyMode: e,
          message: {
            case: "stepCompleted",
            value: {
              _privacyMode: e,
              stepId: BigInt(t),
              stepDurationMs: BigInt(r)
            }
          }
        }),
        activeBranchChange(e, t) {
          const r = e.__privacyMode;
          return {
            _privacyMode: r,
            message: {
              case: "activeBranchChange",
              value: {
                _privacyMode: r,
                path: e,
                branchName: t
              }
            }
          };
        },
        feedbackRequest(e, t, r, n, o = [], s = {}) {
          const i = e => ({
            _privacyMode: r,
            id: e.id,
            label: e.label
          });
          return {
            _privacyMode: r,
            message: {
              case: "feedbackRequest",
              value: {
                _privacyMode: r,
                requestId: e,
                canonicalModelName: t,
                categories: n.map(i),
                categoryGroups: o.map(e => ({
                  _privacyMode: r,
                  id: e.id,
                  prompt: e.prompt,
                  categories: e.categories.map(i)
                })),
                showFormImmediately: !1,
                title: s.title,
                negativeTitle: s.negativeTitle,
                commentPlaceholder: s.commentPlaceholder
              }
            }
          };
        }
      };
      function Cke(e) {
        return e instanceof Error ? {
          abortReasonType: "error",
          abortReasonName: e.name,
          abortReasonMessage: e.message
        } : "string" == typeof e ? {
          abortReasonType: "string",
          abortReasonMessage: e
        } : void 0 === e ? {
          abortReasonType: "undefined"
        } : {
          abortReasonType: typeof e
        };
      }
      const Ike = (0, et.Pu)("agent.long_reasoning_reminder.lifecycle", {
          description: "Lifecycle transitions for the delayed long-reasoning reminder experiment",
          labelNames: ["event", "arm", "threshold_tokens", "delay_calls"]
        }),
        Ake = (0, et.v5)("agent.long_reasoning_reminder.reasoning_tokens", {
          description: "Per-call hidden reasoning tokens at eligible experiment opportunities",
          labelNames: ["arm"]
        });
      function Pke(e) {
        return {
          arm: e.arm,
          threshold_tokens: String(e.thresholdTokens),
          delay_calls: String(e.delayCalls)
        };
      }
      function Mke(e, t, r) {
        Ike.increment(e, 1, {
          event: r,
          ...Pke(t)
        });
      }
      function Rke(e, t, r, n) {
        if ("retry_once" !== t?.responseAction || void 0 === t.isOutboundMessageTool || !t.isOutboundMessageTool(r)) return n;
        const o = tV(e);
        return async function* () {
          const e = new zW(),
            t = new Pf();
          for await (const r of n) {
            if (t.addText({
              newText: e.push(r),
              caller: o
            })) {
              const e = t.getSingleLineLoopInfo();
              throw new xf({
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
      class Oke {
        constructor() {
          this.calls = [], this.settleReminders = new Map();
        }
        track(e, t, r, n = () => !1) {
          const o = {
            toolCallId: e,
            toolName: t,
            done: !1,
            failed: !1,
            settled: r.then(e => {
              o.done = !0, o.failed = n(e);
            }, () => {
              o.done = !0, o.failed = !0;
            })
          };
          this.calls.push(o);
        }
        async waitForEarlierCalls(e, t, r) {
          const n = this.earlierCalls(e, r?.toolNames);
          if (void 0 === n) return;
          const o = n.filter(e => !e.done);
          if (0 === o.length) {
            if (!0 !== r?.includeSettled || 0 === n.length) return;
            return {
              waitedOn: n.map(e => e.toolName),
              settled: !0,
              waitMs: 0
            };
          }
          const s = Date.now();
          let i;
          const a = await Promise.race([Promise.all(o.map(e => e.settled)).then(() => !0), new Promise(e => {
            i = setTimeout(() => e(!1), t);
          })]);
          return clearTimeout(i), {
            waitedOn: o.map(e => e.toolName),
            settled: a,
            waitMs: Date.now() - s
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
      const Dke = (0, yt.cF)(Symbol.for("@anysphere/agent/toolStep"), void 0),
        Nke = (0, yt.cF)(Symbol("modelStreamChunkObserver"), void 0);
      const Fke = new Set(["text-delta", "tool-call-streaming-start", "tool-call-delta", "tool-call"]),
        Lke = new Set(["reasoning", "reasoning-signature", "redacted-reasoning"]),
        Uke = "steer_preempted_idle_sample";
      class Bke {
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
          Lke.has(e) ? this.sawThinking = !0 : this.idle && Fke.has(e) && (this.idle = !1, this.disarm());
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
            reason: Uke
          }));
        }
      }
      const $ke = /^[A-Za-z_$][\w$]{0,63}$/,
        qke = [...("function" == typeof DOMException ? [[DOMException, "DOMException"]] : []), [AggregateError, "AggregateError"], [EvalError, "EvalError"], [RangeError, "RangeError"], [ReferenceError, "ReferenceError"], [SyntaxError, "SyntaxError"], [TypeError, "TypeError"], [URIError, "URIError"]];
      function jke(e) {
        return "string" == typeof e && $ke.test(e) ? e : void 0;
      }
      function Jke(e) {
        return jke(e.constructor?.telemetryName);
      }
      function zke(e) {
        const t = Jke(e);
        if (void 0 !== t) return t;
        if (e instanceof Mh) return "ConnectError";
        for (const [t, r] of qke) if (e instanceof t) return r;
        return "Error";
      }
      function Hke(e) {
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
      const Wke = "DeferredInteractionResponseError";
      function Gke(e) {
        return e instanceof Ke ? Wke : e instanceof Error ? zke(e) : "Error";
      }
      function Yke(e) {
        let t = 0,
          r = 0;
        for (const n of e.content) "text" === n.type ? t += n.text.length : "image" === n.type && (r += 1);
        return {
          resultChars: t,
          resultImages: r
        };
      }
      const Vke = (0, yt.cF)(Symbol("toolCallEventRecorder"), void 0);
      function Kke(e, t, r) {
        try {
          e.recordToolCall(t, r);
        } catch {}
      }
      const Zke = new Map(Object.entries({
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
      function Xke(e) {
        return Zke.get(e) ?? "agent-quality";
      }
      function Qke(e) {
        return void 0 === e ? [] : e.flatMap(e => {
          const t = pG(e);
          return void 0 === t ? [] : [t];
        });
      }
      function eTe(e, t) {
        const r = pG(t);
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
      const tTe = /^[A-Za-z_$@][A-Za-z0-9_.$@-]{0,63}$/;
      function rTe(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function nTe(e) {
        const t = e.filter(e => tTe.test(e));
        return {
          keys: t.slice(0, 25).join(","),
          unlogged: e.length - t.length
        };
      }
      function oTe(e) {
        if (!Object.hasOwn(e, "arguments")) return {};
        const t = e.arguments;
        return rTe(t) ? {
          nestedArguments: "object",
          nestedKeys: nTe(Object.keys(t)).keys
        } : {
          nestedArguments: (r = t, null === r ? "null" : Array.isArray(r) ? "array" : typeof r)
        };
        var r;
      }
      function sTe(e) {
        const t = Object.keys(e);
        if (0 === t.length) return {
          kind: "empty_object",
          keyCount: 0
        };
        const r = nTe(t);
        return {
          kind: "object",
          keyCount: t.length,
          keys: r.keys,
          ...(r.unlogged > 0 ? {
            unloggedKeys: r.unlogged
          } : {}),
          ...oTe(e)
        };
      }
      function iTe(e) {
        if ("" === e.trim()) return {
          kind: "empty_text",
          textLength: e.length
        };
        const t = function (e) {
          try {
            const t = JSON.parse(e);
            return rTe(t) ? t : void 0;
          } catch {
            return;
          }
        }(e);
        return void 0 === t ? {
          kind: "text",
          textLength: e.length
        } : {
          ...sTe(t),
          textLength: e.length
        };
      }
      function aTe(e) {
        return rTe(e) ? sTe(e) : Array.isArray(e) ? {
          kind: "array",
          keyCount: e.length
        } : "string" == typeof e ? iTe(e) : {
          kind: "other"
        };
      }
      async function lTe(e, t) {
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
      const cTe = new WeakMap();
      function uTe(e) {
        return cTe.get(e) ?? [];
      }
      const dTe = new WeakSet();
      function pTe(e) {
        return void 0 !== e && "customToolFormat" in e && void 0 !== e.customToolFormat;
      }
      function hTe(e) {
        const t = function (e) {
          if ("object" != typeof e || null === e) return;
          const t = e.toolCallAuditOutcome;
          return "denied" === t || "cancelled" === t ? t : void 0;
        }(e);
        return void 0 === t ? {} : {
          auditOutcome: t
        };
      }
      const mTe = (0, dt.h)("chat-inference/tool-call"),
        fTe = (0, yt.cF)(Symbol("agent.toolCallId"), void 0),
        gTe = "semantic_search",
        yTe = "agentStoreConflict";
      function vTe(e) {
        return "mcp" !== e ? "" : "snapshots";
      }
      const wTe = (0, et.v5)("tool_call.duration_ms", {
        description: "Duration of tool call execution in milliseconds",
        labelNames: ["toolName", "outcome", "team", "mcp_version", "clientversion", "clienttype", "remoteType", "isdynamic", "user.is_dev"]
      });
      const bTe = (0, et.Pu)("tool_call.result", {
          description: "Result status of tool call execution",
          labelNames: ["toolName", "outcome", "team", "mcp_version", "clientversion", "clienttype", "remoteType", "os", "issubagent", "isuserapikey", "isdynamic", "user.is_dev"]
        }),
        _Te = (0, et.v5)("agent.tool_call.input_tokens", {
          description: "Approximate number of tokens in raw model-produced tool call arguments (argsText.length / 4)",
          labelNames: ["tool_name"]
        }),
        STe = (0, et.Pu)("agent.duplicate_inbound_tool_call_id", {
          description: "Tool-call stream chunks whose id collided with an already-handled or in-flight tool call in the same model response",
          labelNames: ["chunkType", "disposition"]
        });
      function xTe(e, t) {
        return e in t ? t[e].toolIdentifier : "other";
      }
      function kTe(e) {
        return {
          ...e.harnessToolAttributes,
          harnessToolName: e.harnessToolName,
          ...(e.isDynamic ? {
            isDynamicToolCall: !0
          } : {})
        };
      }
      function TTe(e, t, r = !1, n = e.name) {
        const o = sY({
          tool: e,
          args: t,
          isDirectDynamicTool: r,
          ...(n === e.name ? {} : {
            executionAlias: n
          })
        });
        return {
          ...o,
          loggedToolName: "unknown" === o.toolIdentifier ? "other" : o.toolIdentifier.toLowerCase(),
          team: "ownerTeam" in e && void 0 !== e.ownerTeam && o.toolIdentifier === e.toolIdentifier ? e.ownerTeam : Xke(o.toolIdentifier)
        };
      }
      const ETe = $m({
        name: "tool_calls_per_response_cap"
      });
      class CTe {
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
            t instanceof Zhe.W2 || mTe.error(e, "Error writing to tool call stream", t);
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
      function ITe(e, t, r, n) {
        void 0 !== r && "previewStreamingArgs" in r && (n.previewArgsDelta = r.previewStreamingArgs?.(e, t, n.toolCallId));
      }
      function ATe(e) {
        return async function* () {
          yield e;
        }();
      }
      function PTe(e) {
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
      function MTe(e) {
        return RTe(e)?.args ?? PTe(e);
      }
      function RTe(e) {
        if ("string" != typeof e || !e.trimStart().startsWith("{")) return;
        const t = s1(e);
        return void 0 === t?.envelopeFields ? t : void 0;
      }
      function OTe(e) {
        const t = {};
        for (const r of e) {
          t[r.name] = r;
          for (const e of r.executionAliases ?? []) t[e] ??= r;
        }
        return t;
      }
      function DTe(e) {
        return new Set(e.filter(e => "invocation" === e.dynamicToolMetaRole).map(e => e.name));
      }
      function NTe(e, t) {
        if (!DTe(t.modelVisibleTools).has(e.toolName)) return e;
        const r = new Set(iY(t).map(e => e.name));
        if (null === e.args || "object" != typeof e.args || Array.isArray(e.args)) return e;
        const n = e.args.namespace,
          o = e.args.toolName;
        if (n !== GW.jnL || "string" != typeof o || !r.has(o)) return e;
        const s = MTe(e.args.arguments);
        return void 0 === s ? e : {
          ...e,
          effectiveNativeToolCall: {
            toolName: o,
            args: s
          }
        };
      }
      function FTe(e) {
        return null === e || "object" != typeof e || Array.isArray(e) ? void 0 : e;
      }
      const LTe = new WeakSet();
      function UTe(e) {
        if (LTe.has(e)) return !0;
        const t = e.providerOptions?.cursor;
        return !0 === t?.highLevelToolCallResult?.isError;
      }
      function BTe(e) {
        return Array.isArray(e) ? e.some(BTe) : null !== e && "object" == typeof e && Object.entries(e).some(([e, t]) => "outputLocation" === e ? void 0 !== FTe(t)?.filePath : void 0 !== t && BTe(t));
      }
      function $Te(e) {
        return e.effectiveNativeToolCall?.toolName ?? e.toolName;
      }
      function qTe(e) {
        return e.effectiveNativeToolCall?.args ?? e.args;
      }
      async function jTe(e) {
        for await (const t of e);
      }