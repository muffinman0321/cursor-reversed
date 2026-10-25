class hQe {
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
        constructor(e, t, r, n, o, s, i) {
          if (this.promptSession = t, this.interactionListener = r, this.resourceAccessor = n, this.blobStore = o, this.summarizationHandler = s, this.conversationActionReceiver = i, this.prewarmDiscardedBeforeSetup = !1, void 0 === e.systemPromptGenerator) throw new Error("systemPromptGenerator is required");
          this.config = {
            planSystemReminderGenerator: () => "",
            askSystemReminderGenerator: e => "",
            debugSystemReminderGenerator: (e, t) => "",
            triageSystemReminderGenerator: () => "",
            backgroundSummarizationProps: Bt,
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
          }, this.config.nonFileRules = Lwe(this.config.nonFileRules, this.config.actorIdentity);
          const a = this.config.selfSummaryConfig ? (e, t, r, n, o) => {
              const s = this.config.modelId ?? "self-summary",
                i = this.config.selfSummaryConfig,
                a = i.promptSession,
                l = qX(i),
                c = {
                  enableReduceInputsRetry: i.enableReduceInputsRetry ?? !0,
                  enableRetryUncategorizedErrors: i.enableRetryUncategorizedErrors ?? !0,
                  descriptionProps: o
                };
              switch (i.onSelfSummaryStart?.(), l) {
                case "xai-compact":
                  return new vRe(a, e, t, r, n, s, {
                    ...c,
                    enableRetryNoSummaryResponse: i.enableRetryNoSummaryResponse ?? !0,
                    enableTranscriptEnrichment: i.enableTranscriptEnrichment ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "openai-compact":
                  return new hRe(a, e, t, r, n, s, {
                    ...c,
                    enableRetryNoSummaryResponse: i.openAiCompactionEnableRetryNoSummaryResponse ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "anthropic-explicit":
                  return new WV(a, e, t, r, n, s, {
                    ...c,
                    enableRetryNoSummaryResponse: i.anthropicCompactionEnableRetryNoSummaryResponse ?? !1,
                    deliveryTail: i.preserveUserDeliveryTail,
                    promptVariant: i.promptVariant
                  });
                case "generic":
                  return new NV(a, e, t, r, n, s, {
                    ...c,
                    enableRetryNoSummaryResponse: i.enableRetryNoSummaryResponse ?? !0
                  }, i.enableTranscriptEnrichment ?? !1, i.promptVariant, i.preserveUserDeliveryTail);
                default:
                  return l;
              }
            } : void 0,
            l = new kCe(this.summarizationHandler, a, this.config.backgroundSummarizationProps, this.config.selfSummaryConfig?.canUseSelfSummary);
          this.orchestrator = l, this.actionHandlers = new Map();
          const c = new WNe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l);
          this.actionHandlers.set("userMessageAction", c), this.actionHandlers.set("subscriptionNotificationAction", new dOe(c)), this.actionHandlers.set("goalContinuationAction", new lOe(c, this.config.toolsGenerator, this.resourceAccessor, this.config.agentSessionId)), this.actionHandlers.set("resumeAction", new wOe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l)), this.actionHandlers.set("summarizeAction", new fOe(this.config, this.resourceAccessor, this.interactionListener, l, this.conversationActionReceiver)), this.actionHandlers.set("shellCommandAction", new uOe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver)), this.actionHandlers.set("cancelAction", new CRe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver)), this.actionHandlers.set("executePlanAction", new eOe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l)), this.actionHandlers.set("asyncAskQuestionCompletionAction", new xRe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l)), this.actionHandlers.set("backgroundTaskCompletionAction", new rRe(this.config, this.resourceAccessor, this.interactionListener, this.summarizationHandler, this.conversationActionReceiver, l)), this.actionHandlers.set("backgroundShellAction", new TRe()), this.actionHandlers.set("backgroundSubagentAction", new ERe());
        }
        async runStream(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = oQe(i, (0, ph.VI)(e.withName("runStream")), !1);
            let l = (0, dt.o1)(a.ctx, {
              action: r.action.case,
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            });
            void 0 !== this.config.conversationGroupId && (l = l.with(Wh, this.config.conversationGroupId)), void 0 !== this.config.conversationId && (l = l.with(Gh, this.config.conversationId)), !0 === this.config.isBackground && (l = l.with(Vh, !0));
            const c = this.promptSession.getExecutor(),
              u = new KTe(c, bd.UNSPECIFIED);
            let d;
            const p = performance.now(),
              h = await uke.fromConversationStateStructure(l, this.blobStore, t, u, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(r.action.case),
                loadRootPromptBlobs: !0,
                ...(void 0 !== s?.onRootPromptImagePresence ? {
                  onRootPromptImagePresence: e => {
                    d = e;
                  }
                } : {})
              })),
              m = performance.now() - p;
            aQe.histogram(l, m), s?.onStateDeserialized?.(m), void 0 !== d && s?.onRootPromptImagePresence?.(d);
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
            const v = this.actionHandlers.get(f.action.case);
            if (!v) throw new Error(`Unsupported action type: ${f.action.case}`);
            const w = async (e, t) => {
              const r = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const n = oQe(r, (0, ph.VI)(e.withName("onStateUpdateWithFlush")), !1);
                await this.blobStore.flush(n.ctx), await o?.(n.ctx, wH(t, Zt.UNSAFE_ALWAYS_ALLOWED));
              } catch (e) {
                r.error = e, r.hasError = !0;
              } finally {
                sQe(r);
              }
            };
            let b = Promise.resolve();
            try {
              const e = performance.now();
              g = await v.handle(dQe(l, h, this.config.bindConversationMessageInputs), r.action.value, u, h, n, w);
              const t = performance.now() - e;
              lQe.histogram(l, t, {
                action: f.action.case ?? "unknown"
              });
              const o = h.getTurnUsageAndReset();
              for (y.inputTokens += o.inputTokens, y.outputTokens += o.outputTokens, y.cacheReadTokens += o.cacheReadTokens, y.cacheWriteTokens += o.cacheWriteTokens, y.reasoningTokens += o.reasoningTokens ?? 0, this.config.fireAndForgetCheckpoints ? b = b.then(() => w(l, g)).catch(e => {
                iQe.error(l, "Failed to flush and update state", {
                  error: e
                });
              }) : await w(l, g);;) {
                const e = await this.conversationActionReceiver.peek(l);
                if (!e || !e.action.case) break;
                const t = this.actionHandlers.get(e.action.case);
                if (!t) {
                  await this.conversationActionReceiver.pop(l);
                  continue;
                }
                await this.conversationActionReceiver.pop(l), u.clearMessages();
                const r = await uke.fromConversationStateStructure(l, this.blobStore, g, u, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                  shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(e.action.case),
                  loadRootPromptBlobs: !0
                }));
                g = await t.handle(dQe(l, r, this.config.bindConversationMessageInputs), e.action.value, u, r, n, w);
                const o = r.getTurnUsageAndReset();
                y.inputTokens += o.inputTokens, y.outputTokens += o.outputTokens, y.cacheReadTokens += o.cacheReadTokens, y.cacheWriteTokens += o.cacheWriteTokens, y.reasoningTokens += o.reasoningTokens ?? 0, this.config.fireAndForgetCheckpoints ? b = b.then(() => w(l, g)).catch(e => {
                  iQe.error(l, "Failed to flush and update state", {
                    error: e
                  });
                }) : await w(l, g);
              }
              if (!s?.skipTurnEndedUpdate) {
                const e = y.inputTokens > 0 || y.outputTokens > 0 || y.cacheReadTokens > 0 || y.cacheWriteTokens > 0;
                await this.interactionListener.sendUpdate(l, wW(je.turnEnded(e ? y : void 0, BigInt(Date.now())), r._privacyMode));
              }
              return await async function (e, t) {
                await t.flushPostTurnEndedWork?.(e);
              }(l, this.interactionListener), await b, await this.orchestrator.flushCompactionSegmentWrites(), await this.blobStore.flush(l), s?.onTimings?.({
                stateDeserializationMs: m,
                actionHandlerMs: t
              }), wH(g, Zt.UNSAFE_ALWAYS_ALLOWED);
            } catch (e) {
              throw await async function (e, t) {
                const r = t.timeoutMs ?? 5e3;
                try {
                  await (0, au.wj)(Promise.all([t.pendingCheckpoints, t.flush()]), r, `Abort drain of pending blob writes timed out after ${r}ms`), mh.increment(e, 1, {
                    outcome: "succeeded"
                  });
                } catch (t) {
                  const n = t instanceof au.MU ? "timed_out" : "failed";
                  mh.increment(e, 1, {
                    outcome: n
                  }), hh.warn(e, "Abort drain of pending blob writes did not complete", {
                    error: t,
                    outcome: n,
                    timeoutMs: r
                  });
                }
              }(l, {
                pendingCheckpoints: b,
                flush: () => this.blobStore.flush(l)
              }), e;
            }
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            sQe(i);
          }
        }
        buildSingleStepStateHandle(e, t, r, n) {
          return uke.fromConversationStateStructure(e, this.blobStore, t, r, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
            shouldTrackAgentTypeChange: n,
            loadRootPromptBlobs: !0
          }));
        }
        prewarmSingleStepStateHandle(e, t, r) {
          const n = this.shouldTrackAgentTypeChange(r),
            o = (0, dt.o1)(e.withName("prewarmSingleStepStateHandle"), {
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            }),
            s = new KTe(this.promptSession.getExecutor(), bd.UNSPECIFIED),
            i = this.buildSingleStepStateHandle(o, t, s, n);
          i.catch(() => {}), this.prewarmedSingleStepStateHandle = {
            trackAgentTypeChange: n,
            baseExecutor: s,
            handlePromise: i
          }, this.prewarmDiscardedBeforeSetup = !1;
        }
        async discardPrewarmedSingleStepStateHandle(e, t) {
          const r = this.prewarmedSingleStepStateHandle;
          this.prewarmedSingleStepStateHandle = void 0, void 0 !== r && (this.prewarmDiscardedBeforeSetup = !0, void 0 !== e && (pQe(e, "discarded"), void 0 !== t && uQe.increment(e, 1, {
            outcome: "discarded",
            reason: t
          })), await r.handlePromise.catch(() => {}));
        }
        async setupSingleStep(e, t, r, n) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = oQe(o, (0, ph.VI)(e.withName("setupSingleStep")), !1);
            let i = (0, dt.o1)(s.ctx, {
              action: r.action.case,
              modelName: this.config.modelId,
              ...(void 0 !== this.config.canonicalModelName && {
                canonicalModelName: this.config.canonicalModelName
              })
            });
            void 0 !== this.config.conversationGroupId && (i = i.with(Wh, this.config.conversationGroupId)), void 0 !== this.config.conversationId && (i = i.with(Gh, this.config.conversationId)), !0 === this.config.isBackground && (i = i.with(Vh, !0));
            const a = this.shouldTrackAgentTypeChange(r.action.case),
              l = this.prewarmedSingleStepStateHandle;
            this.prewarmedSingleStepStateHandle = void 0;
            const c = this.prewarmDiscardedBeforeSetup;
            this.prewarmDiscardedBeforeSetup = !1;
            const u = async () => {
              const e = new KTe(this.promptSession.getExecutor(), bd.UNSPECIFIED);
              return {
                baseExecutor: e,
                stateHandler: await this.buildSingleStepStateHandle(i, t, e, a)
              };
            };
            let d, p;
            if (void 0 !== l && l.trackAgentTypeChange === a) {
              const e = performance.now();
              try {
                d = l.baseExecutor, p = await l.handlePromise, pQe(i, "adopted", performance.now() - e), uQe.increment(i, 1, {
                  outcome: "adopted",
                  reason: "adopted"
                });
              } catch {
                pQe(i, "discarded"), uQe.increment(i, 1, {
                  outcome: "discarded",
                  reason: "prewarm_build_failed"
                }), {
                  baseExecutor: d,
                  stateHandler: p
                } = await u();
              }
            } else void 0 !== l ? (uQe.increment(i, 1, {
              outcome: "discarded",
              reason: "track_agent_type_change_mismatch"
            }), await l.handlePromise.catch(() => {}), pQe(i, "discarded")) : pQe(i, c ? "discarded" : "not_started"), {
              baseExecutor: d,
              stateHandler: p
            } = await u();
            if (void 0 === r.action.case) throw new Error("Action is required");
            if ("startPlanAction" === r.action.case) throw new Error("startPlanAction is deprecated; use userMessageAction with UserMessage.mode = PLAN");
            s.span.setAttribute("action", r.action.case);
            const h = this.actionHandlers.get(r.action.case);
            if (!h) throw new Error(`Unsupported action type: ${r.action.case}`);
            return {
              ctx: i,
              baseExecutor: d,
              stateHandler: p,
              handler: h,
              onStateUpdateWithFlush: async (e, t) => {
                const r = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const o = oQe(r, (0, ph.VI)(e.withName("onStateUpdateWithFlush")), !1);
                  await this.blobStore.flush(o.ctx), await n?.(o.ctx, wH(t, Zt.UNSAFE_ALWAYS_ALLOWED));
                } catch (e) {
                  r.error = e, r.hasError = !0;
                } finally {
                  sQe(r);
                }
              }
            };
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            sQe(o);
          }
        }
        async runSingleStep(e, t, r, n, o) {
          const {
            ctx: s,
            baseExecutor: i,
            stateHandler: a,
            handler: l,
            onStateUpdateWithFlush: c
          } = await this.setupSingleStep(e, t, r, o);
          if (!this.isSingleStepHandler(l)) throw new Error(`Action handler for ${r.action.case} does not support single-step execution`);
          const u = await l.handleSingleStep(s, r.action.value, i, a, n, c);
          return await c(s, u.state), {
            state: wH(u.state, Zt.UNSAFE_ALWAYS_ALLOWED),
            hasToolCall: u.hasToolCall
          };
        }
        getSplitStepHandler(e) {
          if (void 0 !== e) {
            const t = this.actionHandlers.get(e);
            if (t instanceof tMe) return t;
            if (t instanceof dOe) return t.getUserMessageActionHandler();
            if (t instanceof lOe) return t.getUserMessageActionHandler();
            throw new Error(`Action handler for ${e} does not support split-step execution`);
          }
          for (const e of this.actionHandlers.values()) if (e instanceof tMe) return e;
          throw new Error("No AbstractUserMessageActionHandler found");
        }
        async runModelStep(e, t, r, n, o) {
          const s = performance.now(),
            {
              ctx: i,
              baseExecutor: a,
              stateHandler: l,
              handler: c,
              onStateUpdateWithFlush: u
            } = await this.setupSingleStep(e, t, r, o),
            d = performance.now() - s;
          if (!this.isSplitStepHandler(c)) throw new Error(`Action handler for ${r.action.case} does not support split-step execution`);
          const p = await c.handleModelStep(i, r.action.value, a, l, n, u);
          return await u(i, p.state), {
            state: wH(p.state, Zt.UNSAFE_ALWAYS_ALLOWED),
            toolCallDescriptors: p.toolCallDescriptors,
            splitStepData: {
              ...p.splitStepData,
              actionCase: r.action.case
            },
            setupSingleStepMs: d
          };
        }
        async executeToolCall(e, t, r, n, o, s, i) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = oQe(a, (0, ph.VI)(e.withName("executeToolCall")), !1),
              c = !0 === this.config.isBackground ? l.ctx.with(Vh, !0) : l.ctx,
              u = new KTe(this.promptSession.getExecutor(), bd.UNSPECIFIED),
              d = await uke.fromConversationStateStructure(c, this.blobStore, t, u, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(o.actionCase),
                loadRootPromptBlobs: !1
              })),
              p = this.getSplitStepHandler(o.actionCase);
            try {
              return await p.executeToolCall(c, r, d, n, o, o.requestContext ?? new Q.bb(), s);
            } catch (e) {
              if (e instanceof Ke) if ("function" != typeof i) iQe.error(c, "executeToolCall missing onStateUpdate; cannot persist pending AskQuestion before pause");else try {
                const e = await d.computeNewStructure(c);
                await i(c, wH(e, Zt.UNSAFE_ALWAYS_ALLOWED));
              } catch (e) {
                iQe.error(c, "Failed to persist pending AskQuestion before pause", {
                  error: e
                });
              }
              throw e;
            }
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            sQe(a);
          }
        }
        async prepareSubagent(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = oQe(i, (0, ph.VI)(e.withName("prepareSubagent")), !1).ctx,
              l = new KTe(this.promptSession.getExecutor(), bd.UNSPECIFIED),
              c = await uke.fromConversationStateStructure(a, this.blobStore, t, l, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(o.actionCase),
                loadRootPromptBlobs: !0
              }));
            return this.getSplitStepHandler(o.actionCase).prepareSubagent(a, r, c, n, o, o.requestContext ?? new Q.bb(), s);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            sQe(i);
          }
        }
        async finalizeStep(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = oQe(i, (0, ph.VI)(e.withName("finalizeStep")), !1).ctx,
              l = new KTe(this.promptSession.getExecutor(), bd.UNSPECIFIED),
              c = !(void 0 !== (a = this.config).reminders && a.reminders.length > 0 || void 0 !== a.messageHistoryModifier);
            cQe.increment(o, 1, {
              mode: c ? "skipped" : "loaded"
            });
            const u = await uke.fromConversationStateStructure(o, this.blobStore, t, l, this.config.formattingOptions, this.config.modelId, this.config.agentType, this.stateHandleOptions({
                shouldTrackAgentTypeChange: this.shouldTrackAgentTypeChange(r.actionCase),
                loadRootPromptBlobs: !c
              })),
              d = async (e, t) => {
                const r = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const n = oQe(r, (0, ph.VI)(e.withName("onStateUpdateWithFlush")), !1);
                  await s?.(n.ctx, wH(t, Zt.UNSAFE_ALWAYS_ALLOWED)), await this.blobStore.flush(n.ctx);
                } catch (e) {
                  r.error = e, r.hasError = !0;
                } finally {
                  sQe(r);
                }
              },
              p = this.getSplitStepHandler(r.actionCase),
              h = await p.finalizeStep(o, r, n, l, u, d);
            return await d(o, h.state), {
              state: wH(h.state, Zt.UNSAFE_ALWAYS_ALLOWED),
              hasToolCall: h.hasToolCall
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            sQe(i);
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
            const o = oQe(n, (0, ph.VI)(e.withName("computeSummarizedConversationState")), !1).ctx,
              s = {
                sendUpdate: async () => {},
                query: () => Promise.reject(new Error("Interaction queries are not supported during summarization"))
              },
              i = new KTe(this.promptSession.getExecutor(), bd.UNSPECIFIED),
              a = await uke.fromConversationStateStructure(o, this.blobStore, t, i, this.config.formattingOptions, this.config.modelId, this.config.agentType, {
                shouldTrackAgentTypeChange: !1
              });
            if (void 0 === (await this.orchestrator.handleSummarization(o, a, i, s, this.config, r, {
              backgroundSummarizationMode: Ut.WaitForCompletion,
              triggerReason: "approaching_token_limit",
              resourceAccessor: this.resourceAccessor,
              forceExternalModel: !0,
              currentInvocationId: a.lastStepInvocationId
            }))) return;
            const l = Nf(i.getMessages());
            a.setTokenDetails(sH(a.getPrivacyMode(), {
              usedTokens: l,
              maxTokens: a.tokenDetails.maxTokens,
              breakdown: void 0,
              promptContextUsageTree: a.tokenDetails.promptContextUsageTree
            }));
            return wH(await a.computeNewStructure(o), Zt.UNSAFE_ALWAYS_ALLOWED);
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            sQe(n);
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
      function mQe(e) {
        return void 0 !== e.subagentTypeName && "" !== e.subagentTypeName;
      }
      const fQe = e => String(e).replace(/[\r\n]/g, "");
      const gQe = "relayedAttemptFailure",
        yQe = ys.Ik({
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
      function vQe(e) {
        const t = e?.details?.additionalInfo[gQe];
        if (void 0 !== t) try {
          const e = yQe.safeParse(JSON.parse(t));
          return e.success ? e.data : void 0;
        } catch {
          return;
        }
      }
      class wQe extends Error {
        constructor(e, t = {}) {
          super(e), Object.setPrototypeOf(this, new.target.prototype), this.cause = t.cause, this.requestId = t.requestId, this.displayInfo = t.displayInfo, this.isTransport = t.isTransport;
        }
        get name() {
          return this.kind;
        }
      }
      class bQe extends wQe {
        get kind() {
          return "RetriableError";
        }
      }
      class _Qe extends wQe {
        constructor(e, t, r = {}) {
          super(e, r), this.action = t;
        }
        get kind() {
          return "ActionRequiredError";
        }
      }
      class SQe extends wQe {
        get kind() {
          return "NonRetriableError";
        }
      }
      class xQe extends wQe {
        get kind() {
          return "CancelledError";
        }
      }
      const kQe = new Set([R.yM.NOT_LOGGED_IN, R.yM.AGENT_REQUIRES_LOGIN, R.yM.AUTH_TOKEN_NOT_FOUND, R.yM.AUTH_TOKEN_EXPIRED, R.yM.INVALID_AUTH_ID, R.yM.UNAUTHORIZED, R.yM.GITHUB_NO_USER_CREDENTIALS, R.yM.GITHUB_USER_NO_ACCESS]),
        TQe = new Set([R.yM.FREE_USER_USAGE_LIMIT, R.yM.FREE_USER_RATE_LIMIT_EXCEEDED, R.yM.PRO_USER_ONLY, R.yM.PRO_USER_USAGE_LIMIT, R.yM.PRO_USER_RATE_LIMIT_EXCEEDED, R.yM.RATE_LIMITED, R.yM.RATE_LIMITED_CHANGEABLE, R.yM.GENERIC_RATE_LIMIT_EXCEEDED]),
        EQe = new Set([R.yM.USAGE_PRICING_REQUIRED, R.yM.USAGE_PRICING_REQUIRED_CHANGEABLE]),
        CQe = new Set([R.yM.BAD_API_KEY, R.yM.BAD_USER_API_KEY, R.yM.OUTDATED_CLIENT]),
        IQe = new Set([R.yM.USER_ABORTED_REQUEST, R.yM.DEBOUNCED]),
        AQe = new Set([R.yM.CUSTOM_MESSAGE]),
        PQe = new Map([[Ih.PermissionDenied, "Permission Denied"]]),
        MQe = ["NGHTTP2", "ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EPIPE", "socket hang up", "Premature close", "UND_ERR_SOCKET", "ERR_STREAM", "protocol error", "http/2 stream", "ERR_HTTP2_SESSION_ERROR", "Session closed with error code", "connection aborted"],
        RQe = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL", "ENODATA", "ESERVFAIL", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ECONNABORTED"]),
        OQe = new RegExp(`\\b(${[...RQe].join("|")})\\b`),
        DQe = "x-cursor-inference-request-error-type";
      function NQe(e, t = {}) {
        const {
          requestId: r
        } = t;
        if (e instanceof wQe) return e;
        if (FQe(e)) return function (e, t) {
          const r = UQe(e),
            n = r.code,
            o = BQe(e),
            s = void 0 === o ? void 0 : function (e) {
              if (void 0 === e.details?.additionalInfo[gQe]) return e;
              const t = e.clone();
              return void 0 !== t.details && (delete t.details.additionalInfo[gQe], t.details.equals(new R.ej()) && (t.details = void 0)), t;
            }(o),
            i = {
              title: s?.details?.title,
              detail: s?.details?.detail,
              isRetryable: s?.details?.isRetryable,
              connectCode: n,
              errorCode: s?.error,
              inferenceRequestErrorType: $Qe(r, DQe) ?? $Qe(e, DQe),
              errorDetails: s
            },
            a = {
              cause: e,
              requestId: t,
              displayInfo: i,
              ...(!0 === vQe(o)?.transport ? {
                isTransport: !0
              } : {})
            };
          if (n === Ih.Canceled || n === Ih.Aborted) return HQe(e) ? new bQe(e.message, a) : new xQe(e.message, a);
          if (void 0 !== s?.error) {
            const t = s.error;
            if (IQe.has(t)) return new xQe(jQe(e, s), a);
            const r = s.details?.analyticsMetadata?.actionRequired;
            if (void 0 !== r && "" !== r) return new _Qe(jQe(e, s), r, a);
            if (kQe.has(t)) return new _Qe(jQe(e, s), "login", a);
            if (TQe.has(t)) return new _Qe(jQe(e, s), "upgrade", a);
            if (EQe.has(t)) return new _Qe(jQe(e, s), "payment", a);
            if (CQe.has(t)) return new _Qe(jQe(e, s), "config", a);
            if (AQe.has(t) && !0 !== s.details?.isRetryable) return new SQe(jQe(e, s), a);
            if (!1 === s.details?.isRetryable) return new SQe(jQe(e, s), a);
          }
          if (n === Ih.Unauthenticated) return new _Qe(e.message, "login", {
            ...a,
            displayInfo: LQe(i, "Sign in required", r)
          });
          const l = PQe.get(n);
          if (void 0 !== l && !0 !== s?.details?.isRetryable && !HQe(e)) return new SQe(jQe(e, s), {
            ...a,
            displayInfo: LQe(i, l, r)
          });
          return new bQe(e.message, a);
        }(e, r);
        const n = St(e);
        if (void 0 !== n) return new SQe(n.message, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Conversation data missing",
            detail: n.message,
            isRetryable: !1
          }
        });
        const o = function (e) {
          const t = new Set();
          let r = e;
          for (; r instanceof Error && !t.has(r);) {
            if (r.name === JQe) return r;
            t.add(r), r = r.cause;
          }
          return;
        }(e);
        if (void 0 !== o) return new SQe(o.message, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Context summarization failed",
            detail: o.message,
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
        }(e)) return new SQe(zQe, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Out of disk space",
            detail: zQe,
            isRetryable: !1
          }
        });
        if (e instanceof Error) {
          if ("AbortError" === e.name) return new xQe(e.message, {
            cause: e,
            requestId: r
          });
          if ("AgentWebSocketDeliveryAmbiguousError" === e.name) return new bQe(e.message, {
            cause: e,
            requestId: r,
            isTransport: !0
          });
          if (HQe(e)) return new bQe(e.message, {
            cause: e,
            requestId: r
          });
        }
        const s = e instanceof Error ? e.message : String(e);
        return new bQe(s, {
          cause: e instanceof Error ? e : void 0,
          requestId: r
        });
      }
      function FQe(e) {
        if (null === e || "object" != typeof e || !("code" in e) || !("name" in e)) return !1;
        if ("ConnectError" === e.name) return !0;
        const t = e;
        return "string" == typeof t.rawMessage && Array.isArray(t.details) && "function" == typeof t.findDetails;
      }
      function LQe(e, t, r) {
        return {
          ...e,
          title: e.title || t,
          detail: e.detail || qQe(r),
          isRetryable: e.isRetryable ?? !1
        };
      }
      function UQe(e) {
        let t = e;
        for (let e = 0; e < 10 && t.code === Ih.Unknown; e++) {
          const e = t.cause;
          if (!FQe(e)) break;
          t = e;
        }
        return t;
      }
      function BQe(e) {
        let t = e;
        for (let e = 0; e < 10 && FQe(t); e++) {
          try {
            const e = t.findDetails?.(R.vj);
            if (void 0 !== e && e.length > 0) return e[0];
          } catch {}
          t = t.cause;
        }
      }
      function $Qe(e, t) {
        const r = e.metadata;
        if (null !== r && "object" == typeof r && "function" == typeof r.get) return r.get(t) ?? void 0;
      }
      function qQe(e) {
        const t = e.rawMessage;
        return "string" == typeof t ? t : e.message.replace(/^\[[a-z_]+\] /, "");
      }
      function jQe(e, t) {
        if (t?.details) {
          const {
            title: r,
            detail: n
          } = t.details;
          return r && n ? `${r} ${n}` : r || n || e.message;
        }
        return e.message;
      }
      const JQe = "SummaryPlaceholderRejectedError";
      const zQe = "Out of disk space. Free some space and try again.";