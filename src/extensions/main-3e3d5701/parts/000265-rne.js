function rne(e, t, r) {
        const n = t.trim();
        if (0 === n.length) return;
        const s = Zre(e, n);
        let o = void 0 === s ? void 0 : Xre.get(s);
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
            }, void 0 !== s && (Xre.set(s, o), ene());
          }
          o.exitReported = !0, Qre.info(e, "agent.background_shell_exited", {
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
      function nne(e, t) {
        const r = e?.lastAccruedAtMs;
        return function (e, t, r) {
          return void 0 === t ? e : e + Math.max(0, r - t);
        }(function (e) {
          return Number(e?.activeDurationMs ?? BigInt(0));
        }(e), void 0 === r ? void 0 : Number(r), t);
      }
      function sne(e, t) {
        return {
          activeDurationMs: e?.activeDurationMs ?? BigInt(0),
          lastAccruedAtMs: BigInt(t)
        };
      }
      function one(e, t) {
        return {
          activeDurationMs: BigInt(nne(e, t)),
          lastAccruedAtMs: void 0
        };
      }
      const ine = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      function ane(e, t) {
        return void 0 !== e && cne(e, t) && 1 === e.status && ine.test(e.goalId);
      }
      function cne(e, t) {
        return void 0 === e.agentSessionId ? e.conversationId === t.conversationId : function (e, t) {
          if (void 0 === e.agentSessionId) return !0;
          return e.agentSessionId.length > 0 && void 0 !== t && t.length > 0 && e.agentSessionId === t;
        }(e, t.agentSessionId);
      }
      async function lne(e, t, r) {
        const n = t.goalState;
        if (void 0 === n || n.status !== fk.O4.PAUSED) return;
        const s = n.clone();
        s.status = fk.O4.ACTIVE, s.idleContinuationsWithoutToolCalls = 0, Object.assign(s, sne(s, Date.now())), t.setGoalState(s), await r(e, await t.computeNewStructure(e));
      }
      function une(e, t) {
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
      const dne = {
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
          const s = t._privacyMode;
          return {
            _privacyMode: s,
            messageStartedAtMs: n,
            message: {
              case: "toolCallDelta",
              value: {
                _privacyMode: s,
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
          const s = t._privacyMode;
          return {
            _privacyMode: s,
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "partialToolCall",
              value: {
                _privacyMode: s,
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
              state: une(e, r)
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
        feedbackRequest(e, t, r, n, s = [], o = {}) {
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
                categoryGroups: s.map(e => ({
                  _privacyMode: r,
                  id: e.id,
                  prompt: e.prompt,
                  categories: e.categories.map(i)
                })),
                showFormImmediately: !1,
                title: o.title,
                negativeTitle: o.negativeTitle,
                commentPlaceholder: o.commentPlaceholder
              }
            }
          };
        }
      };
      function pne(e) {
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
      const mne = (0, te.Pu)("agent.long_reasoning_reminder.lifecycle", {
          description: "Lifecycle transitions for the delayed long-reasoning reminder experiment",
          labelNames: ["event", "arm", "threshold_tokens", "delay_calls"]
        }),
        hne = (0, te.v5)("agent.long_reasoning_reminder.reasoning_tokens", {
          description: "Per-call hidden reasoning tokens at eligible experiment opportunities",
          labelNames: ["arm"]
        });
      function fne(e) {
        return {
          arm: e.arm,
          threshold_tokens: String(e.thresholdTokens),
          delay_calls: String(e.delayCalls)
        };
      }
      function gne(e, t, r) {
        mne.increment(e, 1, {
          event: r,
          ...fne(t)
        });
      }
      var yne = r(27647),
        wne = r(91434);
      function vne(e, t, r, n) {
        if ("retry_once" !== t?.responseAction || void 0 === t.isOutboundMessageTool || !t.isOutboundMessageTool(r)) return n;
        const s = yW(e);
        return async function* () {
          const e = new SG(),
            t = new Hp();
          for await (const r of n) {
            if (t.addText({
              newText: e.push(r),
              caller: s
            })) {
              const e = t.getSingleLineLoopInfo();
              throw new Up({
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
      class _ne {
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
      const bne = (0, we.cF)(Symbol.for("@anysphere/agent/toolStep"), void 0),
        Sne = (0, we.cF)(Symbol("modelStreamChunkObserver"), void 0);
      const kne = new Set(["text-delta", "tool-call-streaming-start", "tool-call-delta", "tool-call"]),
        xne = new Set(["reasoning", "reasoning-signature", "redacted-reasoning"]),
        Ene = "steer_preempted_idle_sample";
      class Ine {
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
          xne.has(e) ? this.sawThinking = !0 : this.idle && kne.has(e) && (this.idle = !1, this.disarm());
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
            reason: Ene
          }));
        }
      }
      const Tne = /^[A-Za-z_$][\w$]{0,63}$/,
        Cne = [...("function" == typeof DOMException ? [[DOMException, "DOMException"]] : []), [AggregateError, "AggregateError"], [EvalError, "EvalError"], [RangeError, "RangeError"], [ReferenceError, "ReferenceError"], [SyntaxError, "SyntaxError"], [TypeError, "TypeError"], [URIError, "URIError"]];
      function Pne(e) {
        return "string" == typeof e && Tne.test(e) ? e : void 0;
      }
      function Ane(e) {
        return Pne(e.constructor?.telemetryName);
      }
      function Rne(e) {
        const t = Ane(e);
        if (void 0 !== t) return t;
        if (e instanceof Qu.T) return "ConnectError";
        for (const [t, r] of Cne) if (e instanceof t) return r;
        return "Error";
      }
      function Mne(e) {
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
      const Jne = "DeferredInteractionResponseError";
      function One(e) {
        return e instanceof Q ? Jne : e instanceof Error ? Rne(e) : "Error";
      }
      function Bne(e) {
        let t = 0,
          r = 0;
        for (const n of e.content) "text" === n.type ? t += n.text.length : "image" === n.type && (r += 1);
        return {
          resultChars: t,
          resultImages: r
        };
      }
      const Dne = (0, we.cF)(Symbol("toolCallEventRecorder"), void 0);
      function qne(e, t, r) {
        try {
          e.recordToolCall(t, r);
        } catch {}
      }
      const Nne = new Map(Object.entries({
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
      function Fne(e) {
        return Nne.get(e) ?? "agent-quality";
      }
      function Une(e) {
        return void 0 === e ? [] : e.flatMap(e => {
          const t = (0, NG.Rp)(e);
          return void 0 === t ? [] : [t];
        });
      }
      function Lne(e, t) {
        const r = (0, NG.Rp)(t);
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
      const $ne = /^[A-Za-z_$@][A-Za-z0-9_.$@-]{0,63}$/;
      function jne(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function Gne(e) {
        const t = e.filter(e => $ne.test(e));
        return {
          keys: t.slice(0, 25).join(","),
          unlogged: e.length - t.length
        };
      }
      function zne(e) {
        if (!Object.hasOwn(e, "arguments")) return {};
        const t = e.arguments;
        return jne(t) ? {
          nestedArguments: "object",
          nestedKeys: Gne(Object.keys(t)).keys
        } : {
          nestedArguments: (r = t, null === r ? "null" : Array.isArray(r) ? "array" : typeof r)
        };
        var r;
      }
      function Wne(e) {
        const t = Object.keys(e);
        if (0 === t.length) return {
          kind: "empty_object",
          keyCount: 0
        };
        const r = Gne(t);
        return {
          kind: "object",
          keyCount: t.length,
          keys: r.keys,
          ...(r.unlogged > 0 ? {
            unloggedKeys: r.unlogged
          } : {}),
          ...zne(e)
        };
      }
      function Hne(e) {
        if ("" === e.trim()) return {
          kind: "empty_text",
          textLength: e.length
        };
        const t = function (e) {
          try {
            const t = JSON.parse(e);
            return jne(t) ? t : void 0;
          } catch {
            return;
          }
        }(e);
        return void 0 === t ? {
          kind: "text",
          textLength: e.length
        } : {
          ...Wne(t),
          textLength: e.length
        };
      }
      function Kne(e) {
        return jne(e) ? Wne(e) : Array.isArray(e) ? {
          kind: "array",
          keyCount: e.length
        } : "string" == typeof e ? Hne(e) : {
          kind: "other"
        };
      }
      async function Vne(e, t) {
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
      const Yne = new WeakMap();
      function Qne(e) {
        return Yne.get(e) ?? [];
      }
      const Xne = new WeakSet();
      function Zne(e) {
        return void 0 !== e && "customToolFormat" in e && void 0 !== e.customToolFormat;
      }
      function ese(e) {
        const t = function (e) {
          if ("object" != typeof e || null === e) return;
          const t = e.toolCallAuditOutcome;
          return "denied" === t || "cancelled" === t ? t : void 0;
        }(e);
        return void 0 === t ? {} : {
          auditOutcome: t
        };
      }
      const tse = (0, pe.h)("chat-inference/tool-call"),
        rse = (0, we.cF)(Symbol("agent.toolCallId"), void 0),
        nse = "semantic_search",
        sse = "agentStoreConflict";
      function ose(e) {
        return "mcp" !== e ? "" : "snapshots";
      }
      const ise = (0, te.v5)("tool_call.duration_ms", {
        description: "Duration of tool call execution in milliseconds",
        labelNames: ["toolName", "outcome", "team", "mcp_version", "clientversion", "clienttype", "remoteType", "isdynamic", "user.is_dev"]
      });
      const ase = (0, te.Pu)("tool_call.result", {
          description: "Result status of tool call execution",
          labelNames: ["toolName", "outcome", "team", "mcp_version", "clientversion", "clienttype", "remoteType", "os", "issubagent", "isuserapikey", "isdynamic", "user.is_dev"]
        }),
        cse = (0, te.v5)("agent.tool_call.input_tokens", {
          description: "Approximate number of tokens in raw model-produced tool call arguments (argsText.length / 4)",
          labelNames: ["tool_name"]
        }),
        lse = (0, te.Pu)("agent.duplicate_inbound_tool_call_id", {
          description: "Tool-call stream chunks whose id collided with an already-handled or in-flight tool call in the same model response",
          labelNames: ["chunkType", "disposition"]
        });
      function use(e, t) {
        return e in t ? t[e].toolIdentifier : "other";
      }
      function dse(e) {
        return {
          ...e.harnessToolAttributes,
          harnessToolName: e.harnessToolName,
          ...(e.isDynamic ? {
            isDynamicToolCall: !0
          } : {})
        };
      }
      function pse(e, t, r = !1, n = e.name) {
        const s = bz({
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
          team: "ownerTeam" in e && void 0 !== e.ownerTeam && s.toolIdentifier === e.toolIdentifier ? e.ownerTeam : Fne(s.toolIdentifier)
        };
      }
      const mse = ap({
        name: "tool_calls_per_response_cap"
      });
      class hse {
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
            t instanceof wne.W2 || tse.error(e, "Error writing to tool call stream", t);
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
      function fse(e, t, r, n) {
        void 0 !== r && "previewStreamingArgs" in r && (n.previewArgsDelta = r.previewStreamingArgs?.(e, t, n.toolCallId));
      }
      function gse(e) {
        return async function* () {
          yield e;
        }();
      }
      function yse(e) {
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
      function wse(e) {
        return vse(e)?.args ?? yse(e);
      }
      function vse(e) {
        if ("string" != typeof e || !e.trimStart().startsWith("{")) return;
        const t = GQ(e);
        return void 0 === t?.envelopeFields ? t : void 0;
      }
      function _se(e) {
        const t = {};
        for (const r of e) {
          t[r.name] = r;
          for (const e of r.executionAliases ?? []) t[e] ??= r;
        }
        return t;
      }
      function bse(e) {
        return new Set(e.filter(e => "invocation" === e.dynamicToolMetaRole).map(e => e.name));
      }
      function Sse(e, t) {
        if (!bse(t.modelVisibleTools).has(e.toolName)) return e;
        const r = new Set(Sz(t).map(e => e.name));
        if (null === e.args || "object" != typeof e.args || Array.isArray(e.args)) return e;
        const n = e.args.namespace,
          s = e.args.toolName;
        if (n !== DG.jnL || "string" != typeof s || !r.has(s)) return e;
        const o = wse(e.args.arguments);
        return void 0 === o ? e : {
          ...e,
          effectiveNativeToolCall: {
            toolName: s,
            args: o
          }
        };
      }
      function kse(e) {
        return null === e || "object" != typeof e || Array.isArray(e) ? void 0 : e;
      }
      const xse = new WeakSet();
      function Ese(e) {
        if (xse.has(e)) return !0;
        const t = e.providerOptions?.cursor;
        return !0 === t?.highLevelToolCallResult?.isError;
      }
      function Ise(e) {
        return Array.isArray(e) ? e.some(Ise) : null !== e && "object" == typeof e && Object.entries(e).some(([e, t]) => "outputLocation" === e ? void 0 !== kse(t)?.filePath : void 0 !== t && Ise(t));
      }
      function Tse(e) {
        return e.effectiveNativeToolCall?.toolName ?? e.toolName;
      }
      function Cse(e) {
        return e.effectiveNativeToolCall?.args ?? e.args;
      }
      async function Pse(e) {
        for await (const t of e);
      }