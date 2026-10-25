function W0(e, t = {}) {
        const r = {};
        for (const t of j0) {
          const n = e.get(t);
          "boolean" == typeof n && (r[t] = n);
        }
        const n = {};
        for (const t of G0) {
          const r = e.get(t);
          "number" == typeof r && (n[t] = r);
        }
        const s = {};
        for (const r of z0) {
          const n = e.get(r);
          if (void 0 === n) continue;
          const o = H0[r],
            i = o.find(e => e === n);
          void 0 !== i ? s[r] = i : t.onUnrecognizedValue?.({
            key: r,
            value: n,
            knownValues: o
          });
        }
        return {
          ...r,
          ...n,
          ...s
        };
      }
      function K0(e, t) {
        const r = Ss.resolve(e);
        return t.some(e => {
          const t = Ss.resolve(e);
          return r === t || r.startsWith(t + Ss.sep);
        });
      }
      function V0(e, t) {
        return {
          execute: async (r, n) => K0(n.path, t) ? e.execute(r, n) : new eL.Pi({
            result: {
              case: "permissionDenied",
              value: new eL.QG({
                path: n.path,
                clientVisibleError: `Delete denied: path "${n.path}" is outside the allowed directories.`,
                isReadonly: !1
              })
            }
          })
        };
      }
      function Y0(e, t) {
        const r = e.get(gt.Lnu),
          n = e.get(gt.RpG);
        return new gt.dSv(e, [[gt.Lnu, (s = r, o = t, {
          execute: async (e, t) => K0(t.path, o) ? s.execute(e, t) : new ks.v3({
            result: {
              case: "permissionDenied",
              value: new ks.U7({
                path: t.path,
                error: `Write denied: path "${t.path}" is outside the allowed directories.`,
                isReadonly: !1
              })
            }
          })
        })], [gt.RpG, V0(n, t)]]);
        var s, o;
      }
      function Z0(e) {
        return !!function (e) {
          switch (e) {
            case "userMessageAction":
            case "startPlanAction":
            case "executePlanAction":
            case "shellCommandAction":
              return !0;
            default:
              return !1;
          }
        }(e?.action.case) && ("userMessageAction" !== e?.action.case || function (e) {
          switch (e) {
            case void 0:
            case ts.c_h.UNSPECIFIED:
            case ts.c_h.PLAN_EXECUTION:
            case ts.c_h.BUILD_IN_PARALLEL:
            case ts.c_h.MULTITASK:
            case ts.c_h.MULTITASK_SPLIT_PRS:
            case ts.c_h.DIFF_TAB_COMMIT:
            case ts.c_h.DIFF_TAB_COMMIT_AND_PUSH:
            case ts.c_h.DIFF_TAB_PUSH:
            case ts.c_h.DIFF_TAB_CREATE_PR:
            case ts.c_h.DIFF_TAB_CREATE_BRANCH:
            case ts.c_h.DIFF_TAB_UPDATE_BRANCH:
            case ts.c_h.DIFF_TAB_FIX_MERGE_CONFLICTS:
            case ts.c_h.APPLY_LOCALLY:
            case ts.c_h.CHECKOUT_BRANCH:
            case ts.c_h.BABYSIT_PR_IN_CLOUD:
            case ts.c_h.CI_PANEL_INVESTIGATE_FAILURE:
            case ts.c_h.PR_TAB_BUGBOT_FIX:
            case ts.c_h.USER_SENT_TO_SUBAGENT:
            case ts.c_h.USER_INTERRUPTED_SUBAGENT:
            case ts.c_h.USER_QUEUED_TO_SUBAGENT:
            case ts.c_h.FSD_START:
            case ts.c_h.FSD_APPLY_FINDING:
            case ts.c_h.FSD_UNDO_FINDING:
            case ts.c_h.RUN_BUGBOT_REVIEW:
            case ts.c_h.RUN_SECURITY_REVIEW:
            case ts.c_h.MARKDOWN_PROMPT_BUTTON:
            case ts.c_h.USER_QUICK_ACTION:
              return !0;
            case ts.c_h.BACKGROUND_TASK_COMPLETION:
            case ts.c_h.COMMIT_REMINDER:
            case ts.c_h.GOAL_CONTINUATION:
            case ts.c_h.AGENT_STORE_CONFLICT:
            case ts.c_h.FSD_PR_INTERRUPT:
            case ts.c_h.SUBSCRIPTION:
            case ts.c_h.PROJECT_KICKOFF:
            case ts.c_h.INTERACTION_RESPONSE:
            default:
              return !1;
          }
        }(e.action.value.userMessage?.simulatedMsgReason));
      }
      var Q0 = function (e, t, r) {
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
        X0 = function (e) {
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
      const e1 = (0, u.h)("@anysphere/agent"),
        t1 = (0, p.v5)("agent.ttft.stateDeserializationMs", {
          description: "Time to deserialize conversation state from blob store in runStream"
        }),
        r1 = (0, p.v5)("agent.ttft.actionHandlerMs", {
          description: "Time for the action handler (handle) to complete in runStream"
        }),
        n1 = (0, p.Pu)("agent.finalize_step.root_prompt_restore_mode", {
          description: "Counts whether finalizeStep restores loaded root prompt blobs or used skip mode.",
          labelNames: ["mode"]
        }),
        s1 = (0, p.Pu)("cloud_agents.overlap_setup_state_handle", {
          description: "Whether a prewarmed model-step state handle was adopted or discarded, and why.",
          labelNames: ["outcome", "reason"]
        });
      function o1(e, t, r) {
        const n = e.with(l.Qt, () => t.summaryArchives.length);
        if (!r) return n;
        const s = e.withDetached(),
          o = t => ({
            isPermanent: a.h4,
            onFailed: (r, n) => {
              e1.warn(e, "Conversation-message input read failed", {
                input: t,
                willRetry: n,
                error: r
              });
            }
          }),
          i = hR(e => t.readSummarizedMessageCount(s, e), o("summarized_message_count")),
          c = hR(e => t.readUserMessageSimulatedFields(s, e), o("simulated_fields")),
          u = (d = () => t.summaryArchives, p = i, () => {
            let e = 0,
              t = !0;
            for (const r of d()) {
              const n = p(r);
              void 0 === n ? t = !1 : e += n;
            }
            return t ? e : void 0;
          });
        var d, p;
        const m = () => {
          const e = t.turns.at(-1);
          return void 0 === e ? void 0 : c(e);
        };
        return u(), m(), n.with(l.Nf, u).with(l.Gb, m);
      }
      function i1(e, t, r) {
        e.get(O.Eo)?.({
          outcome: t,
          residualWaitMs: r
        });
      }
      class a1 {
        shouldTrackAgentTypeChange(e) {
          return "userMessageAction" === e || "subscriptionNotificationAction" === e || "goalContinuationAction" === e || "resumeAction" === e || "executePlanAction" === e;
        }
        stateHandleOptions(e) {
          return {
            ...e,
            serializeSubagentStatesAsBlobRefs: !0 === this.config.featureFlags?.serializeSubagentStatesAsBlobRefs,
            inlineSubagentStateSummaries: !0 === this.config.featureFlags?.inlineSubagentStateSummaries,
            restoreBlobFetchConcurrency: this.config.featureFlags?.agentStateRestoreBlobFetchConcurrency,
            deferSubagentStateRefLoads: !0 === this.config.featureFlags?.deferSubagentStateRefLoads,
            chunkedStepWrites: !0 === this.config.featureFlags?.chunkedStepWrites,
            chunkedStepWriteMinValues: this.config.featureFlags?.chunkedStepWriteMinValues,
            persistedStateHygiene: this.config.persistedStateHygiene
          };
        }
        constructor(e, t, r, n, s, o, i) {
          if (this.promptSession = t, this.interactionListener = r, this.resourceAccessor = n, this.blobStore = s, this.summarizationHandler = o, this.conversationActionReceiver = i, this.prewarmDiscardedBeforeSetup = !1, void 0 === e.systemPromptGenerator) throw new Error("systemPromptGenerator is required");
          this.config = {
            planSystemReminderGenerator: () => "",
            askSystemReminderGenerator: e => "",
            debugSystemReminderGenerator: (e, t) => "",
            triageSystemReminderGenerator: () => "",
            backgroundSummarizationProps: c.rA,
            formattingOptions: {
              shouldUseFormatCodeblock: !0,
              gpt5StyleLineNumbers: !1,
              gpt5CodexCatN: !1
            },
            nonFileRules: [],
            immediatelyUpdateStateOnNewTurn: !1,
            smartModeClassifierMode: !1,
            smartModeClassifierShadowMode: !1,
            doNotFailOnMaxSteps: !1,
            enableAgentNotes: !1,
            enableTerminalFiles: !0,
            enableImageFiles: !1,
            enableLongCodeSelectionSpillToFile: !0,
            enableToolArgPreservation: !0,
            strictArgParsing: !1,
            enableExecuteHookExec: !1,
            enableTranscriptInSummary: !0,
            summarizeActionClearTurns: !1,
            summarizeActionMode: "full",
            fireAndForgetCheckpoints: !1,
            bindConversationMessageInputs: !1,
            skipErrorStateCheckpoint: !1,
            enablePrependedUserActions: !0,
            ...e,
            maxSteps: e.maxSteps ?? 512
          }, this.config.nonFileRules = bv(this.config.nonFileRules, this.config.actorIdentity);
          const a = this.config.selfSummaryConfig ? (e, t, r, n, s) => {
              const o = this.config.modelId ?? "self-summary",
                i = this.config.selfSummaryConfig,
                a = i.promptSession,
                c = wi(i),
                l = {
                  enableReduceInputsRetry: i.enableReduceInputsRetry ?? !0,
                  enableRetryUncategorizedErrors: i.enableRetryUncategorizedErrors ?? !0,
                  descriptionProps: s
                };
              switch (i.onSelfSummaryStart?.(), c) {
                case "xai-compact":
                  return new mR(a, e, t, r, n, o, {
                    ...l,
                    enableRetryNoSummaryResponse: i.enableRetryNoSummaryResponse ?? !0,
                    enableTranscriptEnrichment: i.enableTranscriptEnrichment ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "openai-compact":
                  return new cR(a, e, t, r, n, o, {
                    ...l,
                    enableRetryNoSummaryResponse: i.openAiCompactionEnableRetryNoSummaryResponse ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "anthropic-explicit":
                  return new zn(a, e, t, r, n, o, {
                    ...l,
                    enableRetryNoSummaryResponse: i.anthropicCompactionEnableRetryNoSummaryResponse ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "generic":
                  return new Mn(a, e, t, r, n, o, {
                    ...l,
                    enableRetryNoSummaryResponse: i.enableRetryNoSummaryResponse ?? !0
                  }, i.enableTranscriptEnrichment ?? !1, i.promptVariant, i.preserveUserDeliveryTail);
                default:
                  return c;
              }
            } : void 0,
            l = new mC(this.summarizationHandler, a, this.config.backgroundSummarizationProps, this.config.selfSummaryConfig?.canUseSelfSummary);
          this.orchestrator = l, this.actionHandlers = new Map();
          const u = new Uq(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l);
          this.actionHandlers.set("userMessageAction", u), this.actionHandlers.set("subscriptionNotificationAction", new aB(u)), this.actionHandlers.set("goalContinuationAction", new sB(u, this.config.toolsGenerator, this.resourceAccessor, this.config.agentSessionId)), this.actionHandlers.set("resumeAction", new fB(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l)), this.actionHandlers.set("summarizeAction", new dB(this.config, this.resourceAccessor, this.interactionListener, l, this.conversationActionReceiver)), this.actionHandlers.set("shellCommandAction", new iB(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver)), this.actionHandlers.set("cancelAction", new SR(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver)), this.actionHandlers.set("executePlanAction", new YR(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l)), this.actionHandlers.set("asyncAskQuestionCompletionAction", new wR(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l)), this.actionHandlers.set("backgroundTaskCompletionAction", new ZJ(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l)), this.actionHandlers.set("backgroundShellAction", new _R()), this.actionHandlers.set("backgroundSubagentAction", new bR());
        }
        async runStream(e, t, r, n, i, a) {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = Q0(c, (0, d.VI)(e.withName("runStream")), !1);
            let p = (0, u.o1)(l.ctx, {
              action: r.action.case,
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            });
            void 0 !== this.config.conversationGroupId && (p = p.with(O.bG, this.config.conversationGroupId)), void 0 !== this.config.conversationId && (p = p.with(O.A6, this.config.conversationId)), !0 === this.config.isBackground && (p = p.with(O.gH, !0));
            const y = this.promptSession.getExecutor(),
              w = new qx(y, Ye.Y.UNSPECIFIED);
            let v;
            const _ = performance.now(),
              b = await Vk.fromConversationStateStructure(p, this.blobStore, t, w, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(r.action.case),
                loadRootPromptBlobs: !0,
                ...(void 0 !== a?.onRootPromptImagePresence ? {
                  onRootPromptImagePresence: e => {
                    v = e;
                  }
                } : {})
              })),
              S = performance.now() - _;
            t1.histogram(p, S), a?.onStateDeserialized?.(S), void 0 !== v && a?.onRootPromptImagePresence?.(v);
            const k = r;
            let I = t;
            const x = {
              inputTokens: 0,
              outputTokens: 0,
              cacheReadTokens: 0,
              cacheWriteTokens: 0,
              reasoningTokens: 0
            };
            if (void 0 === k.action.case) throw new Error("Action is required");
            if ("startPlanAction" === k.action.case) throw new Error("startPlanAction is deprecated; use userMessageAction with UserMessage.mode = PLAN");
            l.span.setAttribute("action", k.action.case);
            const E = this.actionHandlers.get(k.action.case);
            if (!E) throw new Error(`Unsupported action type: ${k.action.case}`);
            const C = async (e, t) => {
              const r = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const n = Q0(r, (0, d.VI)(e.withName("onStateUpdateWithFlush")), !1);
                await this.blobStore.flush(n.ctx), await i?.(n.ctx, (0, Ze.eqd)(t, g.P$.UNSAFE_ALWAYS_ALLOWED));
              } catch (e) {
                r.error = e, r.hasError = !0;
              } finally {
                X0(r);
              }
            };
            let T = Promise.resolve();
            try {
              const e = performance.now();
              I = await E.handle(o1(p, b, this.config.bindConversationMessageInputs), r.action.value, w, b, n, C);
              const t = performance.now() - e;
              r1.histogram(p, t, {
                action: k.action.case ?? "unknown"
              });
              const i = b.getTurnUsageAndReset();
              for (x.inputTokens += i.inputTokens, x.outputTokens += i.outputTokens, x.cacheReadTokens += i.cacheReadTokens, x.cacheWriteTokens += i.cacheWriteTokens, x.reasoningTokens += i.reasoningTokens ?? 0, this.config.fireAndForgetCheckpoints ? T = T.then(() => C(p, I)).catch(e => {
                e1.error(p, "Failed to flush and update state", {
                  error: e
                });
              }) : await C(p, I);;) {
                const e = await this.conversationActionReceiver.peek(p);
                if (!e || !e.action.case) break;
                const t = this.actionHandlers.get(e.action.case);
                if (!t) {
                  await this.conversationActionReceiver.pop(p);
                  continue;
                }
                await this.conversationActionReceiver.pop(p), w.clearMessages();
                const r = await Vk.fromConversationStateStructure(p, this.blobStore, I, w, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                  shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(e.action.case),
                  loadRootPromptBlobs: !0
                }));
                I = await t.handle(o1(p, r, this.config.bindConversationMessageInputs), e.action.value, w, r, n, C);
                const s = r.getTurnUsageAndReset();
                x.inputTokens += s.inputTokens, x.outputTokens += s.outputTokens, x.cacheReadTokens += s.cacheReadTokens, x.cacheWriteTokens += s.cacheWriteTokens, x.reasoningTokens += s.reasoningTokens ?? 0, this.config.fireAndForgetCheckpoints ? T = T.then(() => C(p, I)).catch(e => {
                  e1.error(p, "Failed to flush and update state", {
                    error: e
                  });
                }) : await C(p, I);
              }
              if (!a?.skipTurnEndedUpdate) {
                const e = x.inputTokens > 0 || x.outputTokens > 0 || x.cacheReadTokens > 0 || x.cacheWriteTokens > 0;
                await this.interactionListener.sendUpdate(p, (0, Ze.btc)(s.L.turnEnded(e ? x : void 0, BigInt(Date.now())), r._privacyMode));
              }
              return await (0, o.h8)(p, this.interactionListener), await T, await this.orchestrator.flushCompactionSegmentWrites(), await this.blobStore.flush(p), a?.onTimings?.({
                stateDeserializationMs: S,
                actionHandlerMs: t
              }), (0, Ze.eqd)(I, g.P$.UNSAFE_ALWAYS_ALLOWED);
            } catch (e) {
              throw await async function (e, t) {
                const r = t.timeoutMs ?? 5e3;
                try {
                  await (0, m.wj)(Promise.all([t.pendingCheckpoints, t.flush()]), r, `Abort drain of pending blob writes timed out after ${r}ms`), f.increment(e, 1, {
                    outcome: "succeeded"
                  });
                } catch (t) {
                  const n = t instanceof m.MU ? "timed_out" : "failed";
                  f.increment(e, 1, {
                    outcome: n
                  }), h.warn(e, "Abort drain of pending blob writes did not complete", {
                    error: t,
                    outcome: n,
                    timeoutMs: r
                  });
                }
              }(p, {
                pendingCheckpoints: T,
                flush: () => this.blobStore.flush(p)
              }), e;
            }
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            X0(c);
          }
        }
        buildSingleStepStateHandle(e, t, r, n) {
          return Vk.fromConversationStateStructure(e, this.blobStore, t, r, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
            shouldTrackAgentTypeChange: n,
            loadRootPromptBlobs: !0
          }));
        }
        prewarmSingleStepStateHandle(e, t, r) {
          const n = this.shouldTrackAgentTypeChange(r),
            s = (0, u.o1)(e.withName("prewarmSingleStepStateHandle"), {
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            }),
            o = new qx(this.promptSession.getExecutor(), Ye.Y.UNSPECIFIED),
            i = this.buildSingleStepStateHandle(s, t, o, n);
          i.catch(() => {}), this.prewarmedSingleStepStateHandle = {
            trackAgentTypeChange: n,
            baseExecutor: o,
            handlePromise: i
          }, this.prewarmDiscardedBeforeSetup = !1;
        }
        async discardPrewarmedSingleStepStateHandle(e, t) {
          const r = this.prewarmedSingleStepStateHandle;
          this.prewarmedSingleStepStateHandle = void 0, void 0 !== r && (this.prewarmDiscardedBeforeSetup = !0, void 0 !== e && (i1(e, "discarded"), void 0 !== t && s1.increment(e, 1, {
            outcome: "discarded",
            reason: t
          })), await r.handlePromise.catch(() => {}));
        }
        async setupSingleStep(e, t, r, n) {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = Q0(s, (0, d.VI)(e.withName("setupSingleStep")), !1);
            let i = (0, u.o1)(o.ctx, {
              action: r.action.case,
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            });
            void 0 !== this.config.conversationGroupId && (i = i.with(O.bG, this.config.conversationGroupId)), void 0 !== this.config.conversationId && (i = i.with(O.A6, this.config.conversationId)), !0 === this.config.isBackground && (i = i.with(O.gH, !0));
            const a = this.shouldTrackAgentTypeChange(r.action.case),
              c = this.prewarmedSingleStepStateHandle;
            this.prewarmedSingleStepStateHandle = void 0;
            const l = this.prewarmDiscardedBeforeSetup;
            this.prewarmDiscardedBeforeSetup = !1;
            const p = async () => {
              const e = new qx(this.promptSession.getExecutor(), Ye.Y.UNSPECIFIED);
              return {
                baseExecutor: e,
                stateHandler: await this.buildSingleStepStateHandle(i, t, e, a)
              };
            };
            let m, h;
            if (void 0 !== c && c.trackAgentTypeChange === a) {
              const e = performance.now();
              try {
                m = c.baseExecutor, h = await c.handlePromise, i1(i, "adopted", performance.now() - e), s1.increment(i, 1, {
                  outcome: "adopted",
                  reason: "adopted"
                });
              } catch {
                i1(i, "discarded"), s1.increment(i, 1, {
                  outcome: "discarded",
                  reason: "prewarm_build_failed"
                }), {
                  baseExecutor: m,
                  stateHandler: h
                } = await p();
              }
            } else void 0 !== c ? (s1.increment(i, 1, {
              outcome: "discarded",
              reason: "track_agent_type_change_mismatch"
            }), await c.handlePromise.catch(() => {}), i1(i, "discarded")) : i1(i, l ? "discarded" : "not_started"), {
              baseExecutor: m,
              stateHandler: h
            } = await p();
            if (void 0 === r.action.case) throw new Error("Action is required");
            if ("startPlanAction" === r.action.case) throw new Error("startPlanAction is deprecated; use userMessageAction with UserMessage.mode = PLAN");
            o.span.setAttribute("action", r.action.case);
            const f = this.actionHandlers.get(r.action.case);
            if (!f) throw new Error(`Unsupported action type: ${r.action.case}`);
            return {
              ctx: i,
              baseExecutor: m,
              stateHandler: h,
              handler: f,
              onStateUpdateWithFlush: async (e, t) => {
                const r = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const s = Q0(r, (0, d.VI)(e.withName("onStateUpdateWithFlush")), !1);
                  await this.blobStore.flush(s.ctx), await n?.(s.ctx, (0, Ze.eqd)(t, g.P$.UNSAFE_ALWAYS_ALLOWED));
                } catch (e) {
                  r.error = e, r.hasError = !0;
                } finally {
                  X0(r);
                }
              }
            };
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            X0(s);
          }
        }
        async runSingleStep(e, t, r, n, s) {
          const {
            ctx: o,
            baseExecutor: i,
            stateHandler: a,
            handler: c,
            onStateUpdateWithFlush: l
          } = await this.setupSingleStep(e, t, r, s);
          if (!this.isSingleStepHandler(c)) throw new Error(`Action handler for ${r.action.case} does not support single-step execution`);
          const u = await c.handleSingleStep(o, r.action.value, i, a, n, l);
          return await l(o, u.state), {
            state: (0, Ze.eqd)(u.state, g.P$.UNSAFE_ALWAYS_ALLOWED),
            hasToolCall: u.hasToolCall
          };
        }
        getSplitStepHandler(e) {
          if (void 0 !== e) {
            const t = this.actionHandlers.get(e);
            if (t instanceof YA) return t;
            if (t instanceof aB) return t.getUserMessageActionHandler();
            if (t instanceof sB) return t.getUserMessageActionHandler();
            throw new Error(`Action handler for ${e} does not support split-step execution`);
          }
          for (const e of this.actionHandlers.values()) if (e instanceof YA) return e;
          throw new Error("No AbstractUserMessageActionHandler found");
        }
        async runModelStep(e, t, r, n, s) {
          const o = performance.now(),
            {
              ctx: i,
              baseExecutor: a,
              stateHandler: c,
              handler: l,
              onStateUpdateWithFlush: u
            } = await this.setupSingleStep(e, t, r, s),
            d = performance.now() - o;
          if (!this.isSplitStepHandler(l)) throw new Error(`Action handler for ${r.action.case} does not support split-step execution`);
          const p = await l.handleModelStep(i, r.action.value, a, c, n, u);
          return await u(i, p.state), {
            state: (0, Ze.eqd)(p.state, g.P$.UNSAFE_ALWAYS_ALLOWED),
            toolCallDescriptors: p.toolCallDescriptors,
            splitStepData: {
              ...p.splitStepData,
              actionCase: r.action.case
            },
            setupSingleStepMs: d
          };
        }
        async executeToolCall(e, t, r, n, s, o, a) {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = Q0(c, (0, d.VI)(e.withName("executeToolCall")), !1),
              u = !0 === this.config.isBackground ? l.ctx.with(O.gH, !0) : l.ctx,
              p = new qx(this.promptSession.getExecutor(), Ye.Y.UNSPECIFIED),
              m = await Vk.fromConversationStateStructure(u, this.blobStore, t, p, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(s.actionCase),
                loadRootPromptBlobs: !1
              })),
              h = this.getSplitStepHandler(s.actionCase);
            try {
              return await h.executeToolCall(u, r, m, n, s, s.requestContext ?? new ri.bb(), o);
            } catch (e) {
              if (e instanceof i.l4) if ("function" != typeof a) e1.error(u, "executeToolCall missing onStateUpdate; cannot persist pending AskQuestion before pause");else try {
                const e = await m.computeNewStructure(u);
                await a(u, (0, Ze.eqd)(e, g.P$.UNSAFE_ALWAYS_ALLOWED));
              } catch (e) {
                e1.error(u, "Failed to persist pending AskQuestion before pause", {
                  error: e
                });
              }
              throw e;
            }
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            X0(c);
          }
        }
        async prepareSubagent(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = Q0(i, (0, d.VI)(e.withName("prepareSubagent")), !1).ctx,
              c = new qx(this.promptSession.getExecutor(), Ye.Y.UNSPECIFIED),
              l = await Vk.fromConversationStateStructure(a, this.blobStore, t, c, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(s.actionCase),
                loadRootPromptBlobs: !0
              }));
            return this.getSplitStepHandler(s.actionCase).prepareSubagent(a, r, l, n, s, s.requestContext ?? new ri.bb(), o);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            X0(i);
          }
        }
        async finalizeStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Q0(i, (0, d.VI)(e.withName("finalizeStep")), !1).ctx,
              c = new qx(this.promptSession.getExecutor(), Ye.Y.UNSPECIFIED),
              l = !(void 0 !== (a = this.config).reminders && a.reminders.length > 0 || void 0 !== a.messageHistoryModifier);
            n1.increment(s, 1, {
              mode: l ? "skipped" : "loaded"
            });
            const u = await Vk.fromConversationStateStructure(s, this.blobStore, t, c, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(r.actionCase),
                loadRootPromptBlobs: !l
              })),
              p = async (e, t) => {
                const r = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const n = Q0(r, (0, d.VI)(e.withName("onStateUpdateWithFlush")), !1);
                  await o?.(n.ctx, (0, Ze.eqd)(t, g.P$.UNSAFE_ALWAYS_ALLOWED)), await this.blobStore.flush(n.ctx);
                } catch (e) {
                  r.error = e, r.hasError = !0;
                } finally {
                  X0(r);
                }
              },
              m = this.getSplitStepHandler(r.actionCase),
              h = await m.finalizeStep(s, r, n, c, u, p);
            return await p(s, h.state), {
              state: (0, Ze.eqd)(h.state, g.P$.UNSAFE_ALWAYS_ALLOWED),
              hasToolCall: h.hasToolCall
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            X0(i);
          }
          var a;
        }
        shouldPrecomputeSummary(e) {
          return this.orchestrator.shouldStartBackgroundSummarization(e, []);
        }
        async computeSummarizedConversationState(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Q0(n, (0, d.VI)(e.withName("computeSummarizedConversationState")), !1).ctx,
              o = {
                sendUpdate: async () => {},
                query: () => Promise.reject(new Error("Interaction queries are not supported during summarization"))
              },
              i = new qx(this.promptSession.getExecutor(), Ye.Y.UNSPECIFIED),
              a = await Vk.fromConversationStateStructure(s, this.blobStore, t, i, this.config.formattingOptions, this.config.modelId, this.config.agentType, {
                shouldTrackAgentTypeChange: !1
              });
            if (void 0 === (await this.orchestrator.handleSummarization(s, a, i, o, this.config, r, {
              backgroundSummarizationMode: c.X.WaitForCompletion,
              triggerReason: "approaching_token_limit",
              resourceAccessor: this.resourceAccessor,
              forceExternalModel: !0,
              currentInvocationId: a.lastStepInvocationId
            }))) return;
            const l = Ge(i.getMessages());
            a.setTokenDetails((0, Ze.zcK)(a.getPrivacyMode(), {
              usedTokens: l,
              maxTokens: a.tokenDetails.maxTokens,
              breakdown: void 0,
              promptContextUsageTree: a.tokenDetails.promptContextUsageTree
            }));
            const u = await a.computeNewStructure(s);
            return (0, Ze.eqd)(u, g.P$.UNSAFE_ALWAYS_ALLOWED);
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            X0(n);
          }
        }
        isSingleStepHandler(e) {
          return "handleSingleStep" in e;
        }
        isSplitStepHandler(e) {
          return "handleModelStep" in e;
        }
      }