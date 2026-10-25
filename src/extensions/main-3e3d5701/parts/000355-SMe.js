class SMe {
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
            backgroundSummarizationProps: Ue,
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
          }, this.config.nonFileRules = S8(this.config.nonFileRules, this.config.actorIdentity);
          const a = this.config.selfSummaryConfig ? (e, t, r, n, s) => {
              const o = this.config.modelId ?? "self-summary",
                i = this.config.selfSummaryConfig,
                a = i.promptSession,
                c = CV(i),
                l = {
                  enableReduceInputsRetry: i.enableReduceInputsRetry ?? !0,
                  enableRetryUncategorizedErrors: i.enableRetryUncategorizedErrors ?? !0,
                  descriptionProps: s
                };
              switch (i.onSelfSummaryStart?.(), c) {
                case "xai-compact":
                  return new dde(a, e, t, r, n, o, {
                    ...l,
                    enableRetryNoSummaryResponse: i.enableRetryNoSummaryResponse ?? !0,
                    enableTranscriptEnrichment: i.enableTranscriptEnrichment ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "openai-compact":
                  return new ide(a, e, t, r, n, o, {
                    ...l,
                    enableRetryNoSummaryResponse: i.openAiCompactionEnableRetryNoSummaryResponse ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "anthropic-explicit":
                  return new cH(a, e, t, r, n, o, {
                    ...l,
                    enableRetryNoSummaryResponse: i.anthropicCompactionEnableRetryNoSummaryResponse ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "generic":
                  return new QW(a, e, t, r, n, o, {
                    ...l,
                    enableRetryNoSummaryResponse: i.enableRetryNoSummaryResponse ?? !0
                  }, i.enableTranscriptEnrichment ?? !1, i.promptVariant, i.preserveUserDeliveryTail);
                default:
                  return c;
              }
            } : void 0,
            c = new hie(this.summarizationHandler, a, this.config.backgroundSummarizationProps, this.config.selfSummaryConfig?.canUseSelfSummary);
          this.orchestrator = c, this.actionHandlers = new Map();
          const l = new Uhe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, c);
          this.actionHandlers.set("userMessageAction", l), this.actionHandlers.set("subscriptionNotificationAction", new spe(l)), this.actionHandlers.set("goalContinuationAction", new tpe(l, this.config.toolsGenerator, this.resourceAccessor, this.config.agentSessionId)), this.actionHandlers.set("resumeAction", new ppe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, c)), this.actionHandlers.set("summarizeAction", new cpe(this.config, this.resourceAccessor, this.interactionListener, c, this.conversationActionReceiver)), this.actionHandlers.set("shellCommandAction", new npe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver)), this.actionHandlers.set("cancelAction", new _de(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver)), this.actionHandlers.set("executePlanAction", new Hde(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, c)), this.actionHandlers.set("asyncAskQuestionCompletionAction", new gde(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, c)), this.actionHandlers.set("backgroundTaskCompletionAction", new Vue(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, c)), this.actionHandlers.set("backgroundShellAction", new wde()), this.actionHandlers.set("backgroundSubagentAction", new vde());
        }
        async runStream(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = mMe(i, (0, Ju.VI)(e.withName("runStream")), !1);
            let c = (0, pe.o1)(a.ctx, {
              action: r.action.case,
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            });
            void 0 !== this.config.conversationGroupId && (c = c.with(md, this.config.conversationGroupId)), void 0 !== this.config.conversationId && (c = c.with(hd, this.config.conversationId)), !0 === this.config.isBackground && (c = c.with(gd, !0));
            const l = this.promptSession.getExecutor(),
              u = new qse(l, Vc.Y.UNSPECIFIED);
            let d;
            const p = performance.now(),
              m = await Vre.fromConversationStateStructure(c, this.blobStore, t, u, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(r.action.case),
                loadRootPromptBlobs: !0,
                ...(void 0 !== o?.onRootPromptImagePresence ? {
                  onRootPromptImagePresence: e => {
                    d = e;
                  }
                } : {})
              })),
              h = performance.now() - p;
            gMe.histogram(c, h), o?.onStateDeserialized?.(h), void 0 !== d && o?.onRootPromptImagePresence?.(d);
            const f = r;
            let g = t;
            const y = {
              inputTokens: 0,
              outputTokens: 0,
              cacheReadTokens: 0,
              cacheWriteTokens: 0,
              reasoningTokens: 0
            };
            if (void 0 === f.action.case) throw new Error("Action is required");
            if ("startPlanAction" === f.action.case) throw new Error("startPlanAction is deprecated; use userMessageAction with UserMessage.mode = PLAN");
            a.span.setAttribute("action", f.action.case);
            const w = this.actionHandlers.get(f.action.case);
            if (!w) throw new Error(`Unsupported action type: ${f.action.case}`);
            const v = async (e, t) => {
              const r = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const n = mMe(r, (0, Ju.VI)(e.withName("onStateUpdateWithFlush")), !1);
                await this.blobStore.flush(n.ctx), await s?.(n.ctx, Q$(t, Xe.UNSAFE_ALWAYS_ALLOWED));
              } catch (e) {
                r.error = e, r.hasError = !0;
              } finally {
                hMe(r);
              }
            };
            let _ = Promise.resolve();
            try {
              const e = performance.now();
              g = await w.handle(_Me(c, m, this.config.bindConversationMessageInputs), r.action.value, u, m, n, v);
              const t = performance.now() - e;
              yMe.histogram(c, t, {
                action: f.action.case ?? "unknown"
              });
              const s = m.getTurnUsageAndReset();
              for (y.inputTokens += s.inputTokens, y.outputTokens += s.outputTokens, y.cacheReadTokens += s.cacheReadTokens, y.cacheWriteTokens += s.cacheWriteTokens, y.reasoningTokens += s.reasoningTokens ?? 0, this.config.fireAndForgetCheckpoints ? _ = _.then(() => v(c, g)).catch(e => {
                fMe.error(c, "Failed to flush and update state", {
                  error: e
                });
              }) : await v(c, g);;) {
                const e = await this.conversationActionReceiver.peek(c);
                if (!e || !e.action.case) break;
                const t = this.actionHandlers.get(e.action.case);
                if (!t) {
                  await this.conversationActionReceiver.pop(c);
                  continue;
                }
                await this.conversationActionReceiver.pop(c), u.clearMessages();
                const r = await Vre.fromConversationStateStructure(c, this.blobStore, g, u, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                  shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(e.action.case),
                  loadRootPromptBlobs: !0
                }));
                g = await t.handle(_Me(c, r, this.config.bindConversationMessageInputs), e.action.value, u, r, n, v);
                const s = r.getTurnUsageAndReset();
                y.inputTokens += s.inputTokens, y.outputTokens += s.outputTokens, y.cacheReadTokens += s.cacheReadTokens, y.cacheWriteTokens += s.cacheWriteTokens, y.reasoningTokens += s.reasoningTokens ?? 0, this.config.fireAndForgetCheckpoints ? _ = _.then(() => v(c, g)).catch(e => {
                  fMe.error(c, "Failed to flush and update state", {
                    error: e
                  });
                }) : await v(c, g);
              }
              if (!o?.skipTurnEndedUpdate) {
                const e = y.inputTokens > 0 || y.outputTokens > 0 || y.cacheReadTokens > 0 || y.cacheWriteTokens > 0;
                await this.interactionListener.sendUpdate(c, Qj($.turnEnded(e ? y : void 0, BigInt(Date.now())), r._privacyMode));
              }
              return await async function (e, t) {
                await t.flushPostTurnEndedWork?.(e);
              }(c, this.interactionListener), await _, await this.orchestrator.flushCompactionSegmentWrites(), await this.blobStore.flush(c), o?.onTimings?.({
                stateDeserializationMs: h,
                actionHandlerMs: t
              }), Q$(g, Xe.UNSAFE_ALWAYS_ALLOWED);
            } catch (e) {
              throw await async function (e, t) {
                const r = t.timeoutMs ?? 5e3;
                try {
                  await (0, Ec.wj)(Promise.all([t.pendingCheckpoints, t.flush()]), r, `Abort drain of pending blob writes timed out after ${r}ms`), Bu.increment(e, 1, {
                    outcome: "succeeded"
                  });
                } catch (t) {
                  const n = t instanceof Ec.MU ? "timed_out" : "failed";
                  Bu.increment(e, 1, {
                    outcome: n
                  }), Ou.warn(e, "Abort drain of pending blob writes did not complete", {
                    error: t,
                    outcome: n,
                    timeoutMs: r
                  });
                }
              }(c, {
                pendingCheckpoints: _,
                flush: () => this.blobStore.flush(c)
              }), e;
            }
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            hMe(i);
          }
        }
        buildSingleStepStateHandle(e, t, r, n) {
          return Vre.fromConversationStateStructure(e, this.blobStore, t, r, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
            shouldTrackAgentTypeChange: n,
            loadRootPromptBlobs: !0
          }));
        }
        prewarmSingleStepStateHandle(e, t, r) {
          const n = this.shouldTrackAgentTypeChange(r),
            s = (0, pe.o1)(e.withName("prewarmSingleStepStateHandle"), {
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            }),
            o = new qse(this.promptSession.getExecutor(), Vc.Y.UNSPECIFIED),
            i = this.buildSingleStepStateHandle(s, t, o, n);
          i.catch(() => {}), this.prewarmedSingleStepStateHandle = {
            trackAgentTypeChange: n,
            baseExecutor: o,
            handlePromise: i
          }, this.prewarmDiscardedBeforeSetup = !1;
        }
        async discardPrewarmedSingleStepStateHandle(e, t) {
          const r = this.prewarmedSingleStepStateHandle;
          this.prewarmedSingleStepStateHandle = void 0, void 0 !== r && (this.prewarmDiscardedBeforeSetup = !0, void 0 !== e && (bMe(e, "discarded"), void 0 !== t && vMe.increment(e, 1, {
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
            const o = mMe(s, (0, Ju.VI)(e.withName("setupSingleStep")), !1);
            let i = (0, pe.o1)(o.ctx, {
              action: r.action.case,
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            });
            void 0 !== this.config.conversationGroupId && (i = i.with(md, this.config.conversationGroupId)), void 0 !== this.config.conversationId && (i = i.with(hd, this.config.conversationId)), !0 === this.config.isBackground && (i = i.with(gd, !0));
            const a = this.shouldTrackAgentTypeChange(r.action.case),
              c = this.prewarmedSingleStepStateHandle;
            this.prewarmedSingleStepStateHandle = void 0;
            const l = this.prewarmDiscardedBeforeSetup;
            this.prewarmDiscardedBeforeSetup = !1;
            const u = async () => {
              const e = new qse(this.promptSession.getExecutor(), Vc.Y.UNSPECIFIED);
              return {
                baseExecutor: e,
                stateHandler: await this.buildSingleStepStateHandle(i, t, e, a)
              };
            };
            let d, p;
            if (void 0 !== c && c.trackAgentTypeChange === a) {
              const e = performance.now();
              try {
                d = c.baseExecutor, p = await c.handlePromise, bMe(i, "adopted", performance.now() - e), vMe.increment(i, 1, {
                  outcome: "adopted",
                  reason: "adopted"
                });
              } catch {
                bMe(i, "discarded"), vMe.increment(i, 1, {
                  outcome: "discarded",
                  reason: "prewarm_build_failed"
                }), {
                  baseExecutor: d,
                  stateHandler: p
                } = await u();
              }
            } else void 0 !== c ? (vMe.increment(i, 1, {
              outcome: "discarded",
              reason: "track_agent_type_change_mismatch"
            }), await c.handlePromise.catch(() => {}), bMe(i, "discarded")) : bMe(i, l ? "discarded" : "not_started"), {
              baseExecutor: d,
              stateHandler: p
            } = await u();
            if (void 0 === r.action.case) throw new Error("Action is required");
            if ("startPlanAction" === r.action.case) throw new Error("startPlanAction is deprecated; use userMessageAction with UserMessage.mode = PLAN");
            o.span.setAttribute("action", r.action.case);
            const m = this.actionHandlers.get(r.action.case);
            if (!m) throw new Error(`Unsupported action type: ${r.action.case}`);
            return {
              ctx: i,
              baseExecutor: d,
              stateHandler: p,
              handler: m,
              onStateUpdateWithFlush: async (e, t) => {
                const r = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const s = mMe(r, (0, Ju.VI)(e.withName("onStateUpdateWithFlush")), !1);
                  await this.blobStore.flush(s.ctx), await n?.(s.ctx, Q$(t, Xe.UNSAFE_ALWAYS_ALLOWED));
                } catch (e) {
                  r.error = e, r.hasError = !0;
                } finally {
                  hMe(r);
                }
              }
            };
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            hMe(s);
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
            state: Q$(u.state, Xe.UNSAFE_ALWAYS_ALLOWED),
            hasToolCall: u.hasToolCall
          };
        }
        getSplitStepHandler(e) {
          if (void 0 !== e) {
            const t = this.actionHandlers.get(e);
            if (t instanceof Kle) return t;
            if (t instanceof spe) return t.getUserMessageActionHandler();
            if (t instanceof tpe) return t.getUserMessageActionHandler();
            throw new Error(`Action handler for ${e} does not support split-step execution`);
          }
          for (const e of this.actionHandlers.values()) if (e instanceof Kle) return e;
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
            state: Q$(p.state, Xe.UNSAFE_ALWAYS_ALLOWED),
            toolCallDescriptors: p.toolCallDescriptors,
            splitStepData: {
              ...p.splitStepData,
              actionCase: r.action.case
            },
            setupSingleStepMs: d
          };
        }
        async executeToolCall(e, t, r, n, s, o, i) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = mMe(a, (0, Ju.VI)(e.withName("executeToolCall")), !1),
              l = !0 === this.config.isBackground ? c.ctx.with(gd, !0) : c.ctx,
              u = new qse(this.promptSession.getExecutor(), Vc.Y.UNSPECIFIED),
              d = await Vre.fromConversationStateStructure(l, this.blobStore, t, u, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(s.actionCase),
                loadRootPromptBlobs: !1
              })),
              p = this.getSplitStepHandler(s.actionCase);
            try {
              return await p.executeToolCall(l, r, d, n, s, s.requestContext ?? new cM.bb(), o);
            } catch (e) {
              if (e instanceof Q) if ("function" != typeof i) fMe.error(l, "executeToolCall missing onStateUpdate; cannot persist pending AskQuestion before pause");else try {
                const e = await d.computeNewStructure(l);
                await i(l, Q$(e, Xe.UNSAFE_ALWAYS_ALLOWED));
              } catch (e) {
                fMe.error(l, "Failed to persist pending AskQuestion before pause", {
                  error: e
                });
              }
              throw e;
            }
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            hMe(a);
          }
        }
        async prepareSubagent(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = mMe(i, (0, Ju.VI)(e.withName("prepareSubagent")), !1).ctx,
              c = new qse(this.promptSession.getExecutor(), Vc.Y.UNSPECIFIED),
              l = await Vre.fromConversationStateStructure(a, this.blobStore, t, c, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(s.actionCase),
                loadRootPromptBlobs: !0
              }));
            return this.getSplitStepHandler(s.actionCase).prepareSubagent(a, r, l, n, s, s.requestContext ?? new cM.bb(), o);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            hMe(i);
          }
        }
        async finalizeStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = mMe(i, (0, Ju.VI)(e.withName("finalizeStep")), !1).ctx,
              c = new qse(this.promptSession.getExecutor(), Vc.Y.UNSPECIFIED),
              l = !(void 0 !== (a = this.config).reminders && a.reminders.length > 0 || void 0 !== a.messageHistoryModifier);
            wMe.increment(s, 1, {
              mode: l ? "skipped" : "loaded"
            });
            const u = await Vre.fromConversationStateStructure(s, this.blobStore, t, c, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(r.actionCase),
                loadRootPromptBlobs: !l
              })),
              d = async (e, t) => {
                const r = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const n = mMe(r, (0, Ju.VI)(e.withName("onStateUpdateWithFlush")), !1);
                  await o?.(n.ctx, Q$(t, Xe.UNSAFE_ALWAYS_ALLOWED)), await this.blobStore.flush(n.ctx);
                } catch (e) {
                  r.error = e, r.hasError = !0;
                } finally {
                  hMe(r);
                }
              },
              p = this.getSplitStepHandler(r.actionCase),
              m = await p.finalizeStep(s, r, n, c, u, d);
            return await d(s, m.state), {
              state: Q$(m.state, Xe.UNSAFE_ALWAYS_ALLOWED),
              hasToolCall: m.hasToolCall
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            hMe(i);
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
            const s = mMe(n, (0, Ju.VI)(e.withName("computeSummarizedConversationState")), !1).ctx,
              o = {
                sendUpdate: async () => {},
                query: () => Promise.reject(new Error("Interaction queries are not supported during summarization"))
              },
              i = new qse(this.promptSession.getExecutor(), Vc.Y.UNSPECIFIED),
              a = await Vre.fromConversationStateStructure(s, this.blobStore, t, i, this.config.formattingOptions, this.config.modelId, this.config.agentType, {
                shouldTrackAgentTypeChange: !1
              });
            if (void 0 === (await this.orchestrator.handleSummarization(s, a, i, o, this.config, r, {
              backgroundSummarizationMode: Fe.WaitForCompletion,
              triggerReason: "approaching_token_limit",
              resourceAccessor: this.resourceAccessor,
              forceExternalModel: !0,
              currentInvocationId: a.lastStepInvocationId
            }))) return;
            const c = Xp(i.getMessages());
            a.setTokenDetails(q$(a.getPrivacyMode(), {
              usedTokens: c,
              maxTokens: a.tokenDetails.maxTokens,
              breakdown: void 0,
              promptContextUsageTree: a.tokenDetails.promptContextUsageTree
            }));
            return Q$(await a.computeNewStructure(s), Xe.UNSAFE_ALWAYS_ALLOWED);
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            hMe(n);
          }
        }
        isSingleStepHandler(e) {
          return "handleSingleStep" in e;
        }
        isSplitStepHandler(e) {
          return "handleModelStep" in e;
        }
      }
      "function" == typeof SuppressedError && SuppressedError;
      function kMe(e) {
        return void 0 !== e.subagentTypeName && "" !== e.subagentTypeName;
      }
      const xMe = e => String(e).replace(/[\r\n]/g, "");
      const EMe = "relayedAttemptFailure",
        IMe = ys.Ik({
          transport: ys.zM(),
          stallAborted: ys.zM(),
          errorName: ys.Yj(),
          connectCode: ys.ai().optional(),
          connectCodeName: ys.Yj().optional(),
          connectCause: ys.Ik({
            code: ys.KC([ys.Yj(), ys.ai()]).optional(),
            name: ys.Yj().optional()
          }).optional(),
          transportFailureKind: ys.Yj().optional(),
          loop: ys.Yj().optional(),
          transportMode: ys.Yj().optional()
        });
      function TMe(e) {
        const t = e?.details?.additionalInfo[EMe];
        if (void 0 !== t) try {
          const e = IMe.safeParse(JSON.parse(t));
          return e.success ? e.data : void 0;
        } catch {
          return;
        }
      }
      class CMe extends Error {
        constructor(e, t = {}) {
          super(e), Object.setPrototypeOf(this, new.target.prototype), this.cause = t.cause, this.requestId = t.requestId, this.displayInfo = t.displayInfo, this.isTransport = t.isTransport;
        }
        get name() {
          return this.kind;
        }
      }
      class PMe extends CMe {
        get kind() {
          return "RetriableError";
        }
      }
      class AMe extends CMe {
        constructor(e, t, r = {}) {
          super(e, r), this.action = t;
        }
        get kind() {
          return "ActionRequiredError";
        }
      }
      class RMe extends CMe {
        get kind() {
          return "NonRetriableError";
        }
      }
      class MMe extends CMe {
        get kind() {
          return "CancelledError";
        }
      }
      const JMe = new Set([Yu.yM.NOT_LOGGED_IN, Yu.yM.AGENT_REQUIRES_LOGIN, Yu.yM.AUTH_TOKEN_NOT_FOUND, Yu.yM.AUTH_TOKEN_EXPIRED, Yu.yM.INVALID_AUTH_ID, Yu.yM.UNAUTHORIZED, Yu.yM.GITHUB_NO_USER_CREDENTIALS, Yu.yM.GITHUB_USER_NO_ACCESS]),
        OMe = new Set([Yu.yM.FREE_USER_USAGE_LIMIT, Yu.yM.FREE_USER_RATE_LIMIT_EXCEEDED, Yu.yM.PRO_USER_ONLY, Yu.yM.PRO_USER_USAGE_LIMIT, Yu.yM.PRO_USER_RATE_LIMIT_EXCEEDED, Yu.yM.RATE_LIMITED, Yu.yM.RATE_LIMITED_CHANGEABLE, Yu.yM.GENERIC_RATE_LIMIT_EXCEEDED]),
        BMe = new Set([Yu.yM.USAGE_PRICING_REQUIRED, Yu.yM.USAGE_PRICING_REQUIRED_CHANGEABLE]),
        DMe = new Set([Yu.yM.BAD_API_KEY, Yu.yM.BAD_USER_API_KEY, Yu.yM.OUTDATED_CLIENT]),
        qMe = new Set([Yu.yM.USER_ABORTED_REQUEST, Yu.yM.DEBOUNCED]),
        NMe = new Set([Yu.yM.CUSTOM_MESSAGE]),
        FMe = new Map([[Xu.C.PermissionDenied, "Permission Denied"]]),
        UMe = ["NGHTTP2", "ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EPIPE", "socket hang up", "Premature close", "UND_ERR_SOCKET", "ERR_STREAM", "protocol error", "http/2 stream", "ERR_HTTP2_SESSION_ERROR", "Session closed with error code", "connection aborted"],
        LMe = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL", "ENODATA", "ESERVFAIL", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ECONNABORTED"]),
        $Me = new RegExp(`\\b(${[...LMe].join("|")})\\b`),
        jMe = "x-cursor-inference-request-error-type";
      function GMe(e, t = {}) {
        const {
          requestId: r
        } = t;
        if (e instanceof CMe) return e;
        if (zMe(e)) return function (e, t) {
          const r = HMe(e),
            n = r.code,
            s = KMe(e),
            o = void 0 === s ? void 0 : function (e) {
              if (void 0 === e.details?.additionalInfo[EMe]) return e;
              const t = e.clone();
              return void 0 !== t.details && (delete t.details.additionalInfo[EMe], t.details.equals(new Yu.ej()) && (t.details = void 0)), t;
            }(s),
            i = {
              title: o?.details?.title,
              detail: o?.details?.detail,
              isRetryable: o?.details?.isRetryable,
              connectCode: n,
              errorCode: o?.error,
              inferenceRequestErrorType: VMe(r, jMe) ?? VMe(e, jMe),
              errorDetails: o
            },
            a = {
              cause: e,
              requestId: t,
              displayInfo: i,
              ...(!0 === TMe(s)?.transport ? {
                isTransport: !0
              } : {})
            };
          if (n === Xu.C.Canceled || n === Xu.C.Aborted) return eJe(e) ? new PMe(e.message, a) : new MMe(e.message, a);
          if (void 0 !== o?.error) {
            const t = o.error;
            if (qMe.has(t)) return new MMe(QMe(e, o), a);
            const r = o.details?.analyticsMetadata?.actionRequired;
            if (void 0 !== r && "" !== r) return new AMe(QMe(e, o), r, a);
            if (JMe.has(t)) return new AMe(QMe(e, o), "login", a);
            if (OMe.has(t)) return new AMe(QMe(e, o), "upgrade", a);
            if (BMe.has(t)) return new AMe(QMe(e, o), "payment", a);
            if (DMe.has(t)) return new AMe(QMe(e, o), "config", a);
            if (NMe.has(t) && !0 !== o.details?.isRetryable) return new RMe(QMe(e, o), a);
            if (!1 === o.details?.isRetryable) return new RMe(QMe(e, o), a);
          }
          if (n === Xu.C.Unauthenticated) return new AMe(e.message, "login", {
            ...a,
            displayInfo: WMe(i, "Sign in required", r)
          });
          const c = FMe.get(n);
          if (void 0 !== c && !0 !== o?.details?.isRetryable && !eJe(e)) return new RMe(QMe(e, o), {
            ...a,
            displayInfo: WMe(i, c, r)
          });
          return new PMe(e.message, a);
        }(e, r);
        const n = ke(e);
        if (void 0 !== n) return new RMe(n.message, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Conversation data missing",
            detail: n.message,
            isRetryable: !1
          }
        });
        const s = function (e) {
          const t = new Set();
          let r = e;
          for (; r instanceof Error && !t.has(r);) {
            if (r.name === XMe) return r;
            t.add(r), r = r.cause;
          }
          return;
        }(e);
        if (void 0 !== s) return new RMe(s.message, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Context summarization failed",
            detail: s.message,
            isRetryable: !1
          }
        });
        if (function (e) {
          const t = new Set();
          let r = e;
          for (; r instanceof Error && !t.has(r);) {
            const {
              code: e,
              errcode: n
            } = r;
            if ("ENOSPC" === e || "ERR_SQLITE_ERROR" === e && "number" == typeof n && 13 == (255 & n)) return !0;
            t.add(r), r = r.cause;
          }
          return !1;
        }(e)) return new RMe(ZMe, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Out of disk space",
            detail: ZMe,
            isRetryable: !1
          }
        });
        if (e instanceof Error) {
          if ("AbortError" === e.name) return new MMe(e.message, {
            cause: e,
            requestId: r
          });
          if ("AgentWebSocketDeliveryAmbiguousError" === e.name) return new PMe(e.message, {
            cause: e,
            requestId: r,
            isTransport: !0
          });
          if (eJe(e)) return new PMe(e.message, {
            cause: e,
            requestId: r
          });
        }
        const o = e instanceof Error ? e.message : String(e);
        return new PMe(o, {
          cause: e instanceof Error ? e : void 0,
          requestId: r
        });
      }
      function zMe(e) {
        if (null === e || "object" != typeof e || !("code" in e) || !("name" in e)) return !1;
        if ("ConnectError" === e.name) return !0;
        const t = e;
        return "string" == typeof t.rawMessage && Array.isArray(t.details) && "function" == typeof t.findDetails;
      }
      function WMe(e, t, r) {
        return {
          ...e,
          title: e.title || t,
          detail: e.detail || YMe(r),
          isRetryable: e.isRetryable ?? !1
        };
      }
      function HMe(e) {
        let t = e;
        for (let e = 0; e < 10 && t.code === Xu.C.Unknown; e++) {
          const e = t.cause;
          if (!zMe(e)) break;
          t = e;
        }
        return t;
      }
      function KMe(e) {
        let t = e;
        for (let e = 0; e < 10 && zMe(t); e++) {
          try {
            const e = t.findDetails?.(Yu.vj);
            if (void 0 !== e && e.length > 0) return e[0];
          } catch {}
          t = t.cause;
        }
      }
      function VMe(e, t) {
        const r = e.metadata;
        if (null !== r && "object" == typeof r && "function" == typeof r.get) return r.get(t) ?? void 0;
      }
      function YMe(e) {
        const t = e.rawMessage;
        return "string" == typeof t ? t : e.message.replace(/^\[[a-z_]+\] /, "");
      }
      function QMe(e, t) {
        if (t?.details) {
          const {
            title: r,
            detail: n
          } = t.details;
          return r && n ? `${r} ${n}` : r || n || e.message;
        }
        return e.message;
      }
      const XMe = "SummaryPlaceholderRejectedError";