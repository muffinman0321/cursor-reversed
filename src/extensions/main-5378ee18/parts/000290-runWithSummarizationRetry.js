async runWithSummarizationRetry(e, t, r, n, o, s, i, a) {
          const l = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = HAe(l, (0, ph.VI)(e.withName("runWithSummarizationRetry")), !1).ctx,
              u = this.getAutomationTriggerContext(r.getMessages());
            let d;
            for (let e = 0; e < 5; e++) {
              e > 0 && this.throwIfAbortedDuringSummarizationRetry(c);
              try {
                const e = Th(c),
                  l = rh(this.promptMessageReadCache.unwrap(r.getMessages()), e);
                if (void 0 !== l && (GAe.info(c, "[summarization-trigger] Force summarization triggered", {
                  evalCompletionMode: e,
                  mode: l
                }), await this.orchestrator.handleSummarization(c, t, r, this.interactionListener, this.config, n, {
                  backgroundSummarizationMode: l,
                  fullSummarization: !0,
                  triggerReason: "force_dev_testing",
                  currentInvocationId: t.lastStepInvocationId,
                  resourceAccessor: this.resourceAccessor,
                  tools: o,
                  extraT: s,
                  descriptionProps: i,
                  automationTriggerContext: u
                })), null !== t.backgroundSummarizationPromiseInfo && t.backgroundSummarizationHasCompleted && !t.shouldSuppressSelfSummaryAfterInputLimitFailure(t.tokenDetails.usedTokens)) {
                  const e = t.tokenDetails,
                    a = Jt(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps),
                    l = jt(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps),
                    d = !0 === this.config.backgroundSummarizationProps.requireTriggerThresholdForMidLoopPersist,
                    p = YPe(this.promptMessageReadCache.unwrap(r.getMessages())),
                    h = p >= KAe,
                    m = h || !d || l || vxe(t.backgroundSummarizationPromiseInfo);
                  GAe.info(c, "[summarization-persist] Mid-loop background summarization persistence: checking persist threshold", {
                    usedTokens: e.usedTokens,
                    maxTokens: e.maxTokens,
                    unusedTokens: e.maxTokens - e.usedTokens,
                    wouldMeetPersistThreshold: a,
                    wouldMeetTriggerThreshold: l,
                    requireTriggerThreshold: d,
                    imageCountMidLoop: p,
                    imageThreshold: KAe,
                    shouldPersistForImageThresholdMidLoop: h,
                    shouldPersistMidLoop: m,
                    triggerThreshold: qt(e.maxTokens, this.config.backgroundSummarizationProps),
                    persistConfig: {
                      unusedTokensThreshold: this.config.backgroundSummarizationProps.unusedTokensThresholdToPersistBackgroundSummarization,
                      unusedPercentTokensThreshold: this.config.backgroundSummarizationProps.unusedPercentTokensThresholdToPersistBackgroundSummarization
                    }
                  }), m ? await this.orchestrator.handleSummarization(c, t, r, this.interactionListener, this.config, n, {
                    backgroundSummarizationMode: Ut.BackgroundAndPersistIfCompleted,
                    triggerReason: h && !l ? "approaching_image_limit" : "approaching_token_limit",
                    currentInvocationId: t.lastStepInvocationId,
                    resourceAccessor: this.resourceAccessor,
                    tools: o,
                    extraT: s,
                    descriptionProps: i,
                    automationTriggerContext: u
                  }) : lEe(c, t.backgroundSummarizationPromiseInfo, "persistence_threshold_not_met");
                }
                if (null !== t.backgroundSummarizationPromiseInfo && !t.backgroundSummarizationHasCompleted) {
                  const e = t.tokenDetails;
                  XAe(e) && (GAe.info(c, "[summarization-persist] Blocking on background summarization because token usage significantly exceeds max tokens", {
                    usedTokens: e.usedTokens,
                    maxTokens: e.maxTokens,
                    overageThreshold: ZAe(e.maxTokens)
                  }), await Em(c, "preAgentSummarizationMs", () => this.orchestrator.handleSummarization(c, t, r, this.interactionListener, this.config, n, {
                    backgroundSummarizationMode: Ut.WaitForCompletion,
                    triggerReason: "significantly_over_token_limit",
                    currentInvocationId: t.lastStepInvocationId,
                    resourceAccessor: this.resourceAccessor,
                    tools: o,
                    extraT: s,
                    descriptionProps: i,
                    automationTriggerContext: u
                  })));
                }
                const d = YPe(this.promptMessageReadCache.unwrap(r.getMessages()));
                if (d >= KAe && (GAe.info(c, "Image count reached threshold; starting background summarization", {
                  imageCount: d,
                  triggerCount: KAe
                }), await this.orchestrator.handleSummarization(c, t, r, this.interactionListener, this.config, n, {
                  backgroundSummarizationMode: Ut.Background,
                  triggerReason: "approaching_image_limit",
                  currentInvocationId: t.lastStepInvocationId,
                  resourceAccessor: this.resourceAccessor,
                  tools: o,
                  extraT: s,
                  descriptionProps: i,
                  automationTriggerContext: u
                })), 1 === this.config.maxSteps && !0 === this.config.featureFlags?.cloudAgentProactiveTokenLimitError && !t.tokenDetailsStaleAfterSummarization) {
                  const e = t.tokenDetails;
                  if (Jt(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps) && !(await this.shouldDeferProactiveCompaction(c, e))) {
                    const t = !0 === this.config.featureFlags?.cloudAgentProactiveSelfSummarization;
                    throw GAe.info(c, t ? "[cloud-summarization] Token usage hit configured threshold, throwing ProactiveSummarizationThresholdError to trigger compaction" : "[cloud-summarization] Token usage hit configured threshold, throwing InputTokenLimitError to trigger external compaction", {
                      usedTokens: e.usedTokens,
                      maxTokens: e.maxTokens,
                      useProactiveSelfSummarization: t
                    }), t ? new zc() : new Jc();
                  }
                }
                return await a(c);
              } catch (e) {
                const a = e instanceof zc,
                  l = ih.isTokenLimitError(e),
                  p = ep(e);
                if (a || l || p) {
                  this.throwIfAbortedDuringSummarizationRetry(c);
                  const h = this.orchestrator.canUseSelfSummary({
                    tools: o,
                    extraT: s
                  });
                  GAe.info(c, p ? "[summarization-trigger] Hit image limit error, running blocking summarization in order to compress context" : a ? "[summarization-trigger] Hit configured summarization threshold, running blocking summarization in order to compress context" : "[summarization-trigger] Hit token limit error, running blocking summarization in order to compress context");
                  const m = !(!l && !p) || void 0,
                    f = {
                      backgroundSummarizationMode: Ut.WaitForCompletion,
                      currentInvocationId: t.lastStepInvocationId,
                      triggerReason: p ? "approaching_image_limit" : a ? "approaching_token_limit" : h ? "fallback_on_limit_error" : "input_token_limit_error",
                      resourceAccessor: this.resourceAccessor,
                      forceExternalModel: m,
                      tools: o,
                      extraT: s,
                      descriptionProps: i,
                      automationTriggerContext: u
                    };
                  await Em(c, "preAgentSummarizationMs", async () => {
                    try {
                      await this.orchestrator.handleSummarization(c, t, r, this.interactionListener, this.config, n, f);
                    } catch (e) {
                      const o = h && ih.isInputOrOutputTokenLimitError(e),
                        s = !0 === m && o;
                      if (!(s || !0 === this.config.featureFlags?.cloudAgentProactiveSelfSummarization && !0 !== m && o)) throw e;
                      GAe.info(c, s ? "[summarization-trigger] Adopted in-flight self-summary hit token limit, running the forced external summarization" : "[summarization-trigger] Self-summary hit token limit, falling back to external summarization"), await this.orchestrator.handleSummarization(c, t, r, this.interactionListener, this.config, n, {
                        ...f,
                        triggerReason: "fallback_on_limit_error",
                        forceExternalModel: !0
                      });
                    }
                  }), d = e;
                  continue;
                }
                throw e;
              }
            }
            throw this.throwIfAbortedDuringSummarizationRetry(c), new JPe("summarization-retries", {
              cause: d
            });
          } catch (e) {
            l.error = e, l.hasError = !0;
          } finally {
            WAe(l);
          }
        }
        throwIfAbortedDuringSummarizationRetry(e) {
          e.signal.aborted && !0 === this.config.stopSummarizationRetriesOnAbort?.() && (GAe.info(e, "[summarization-trigger] Step aborted; not retrying summarization", Cke(e.signal.reason)), e.signal.throwIfAborted());
        }
        async runTurnLoop(e, t, r, n, o, s, i, a, l) {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const u = HAe(c, (0, ph.VI)(e.withName("runTurnLoop")), !1).ctx;
            await this.cancelPendingAgentResponseComparison(), this.responseComparisonPendingUiAttempted = !1, this.responseComparisonModelStepStarted = !1, this.responseComparisonWarmupsInTurn = 0, this.responseComparisonCandidate = void 0;
            const d = performance.now();
            let p = 0;
            const h = new TCe(),
              m = ECe(h)(t),
              f = m.getMessages().some(e => "assistant" === e.role),
              g = await Promise.all(r.todos.map(e => e.get(u))),
              y = g.length,
              v = g.some(e => e.status === Qe.Vj.PENDING || e.status === Qe.Vj.IN_PROGRESS),
              w = g.filter(e => e.status === Qe.Vj.PENDING || e.status === Qe.Vj.IN_PROGRESS).length;
            let b = n,
              _ = s,
              S = 0;
            const x = this.config.featureFlags?.cliReflectGeneralConfig?.stepsUntilForcedFollowUp ?? 10,
              k = this.config.featureFlags?.cliReflectGeneralConfig?.maxForcedFollowUpsPerTurn ?? -1,
              T = this.config.featureFlags?.cliReflectGeneralConfig?.forcedFollowUpMessage ?? "<system_reminder>You MUST now use the Reflect tool to reflect on your current progress</system_reminder>";
            let E = 0;
            const C = await n.userMessage.get(u);
            r.setMode(r.resolveTurnMode(C));
            const I = Math.min(this.config.maxSteps, this.config.clientMaxSteps ?? Number.POSITIVE_INFINITY);
            if (!Number.isFinite(I) || I <= 0) throw new Error("Max steps must be a finite number greater than 0");
            const A = new dke();
            await this.maybeAdoptPendingSummary(u, r, t, a), this.markRestoredTokenDetailsStaleAfterCompaction(u, r, t);
            try {
              let e,
                n,
                s = b.steps.length,
                c = r.mode,
                g = "none";
              const C = {
                  retriesUsed: 0
                },
                P = {
                  repliesKept: 0
                };
              let M = 2;
              for (let d = 0; d < I && !u.signal.aborted; d++) try {
                const h = r.mode;
                if (void 0 !== c && void 0 !== h && h !== c) {
                  const e = r.generateModeChangeContent(this.config, a, c);
                  GAe.info(u, "Mode changed, adding nudge", {
                    previousMode: c,
                    newMode: h
                  }), e && (await t.appendMessages(Nr([{
                    role: "user",
                    content: e
                  }], r.getPrivacyMode()))), c = h;
                }
                new Set(r.readPaths);
                const {
                    hasToolCall: f,
                    responseMessages: y,
                    toolCallIdentityResolver: v
                  } = await this.executeStepWithMetrics(u, b, {
                    wrappedPromptExecutor: m,
                    rootPromptExecutor: t
                  }, r, o, _, i, a, A, l, g, C, P),
                  w = y.filter(e => "tool" === e.role).length;
                p += w;
                const R = tPe(y),
                  O = wPe(y, v);
                O ? S = 0 : S += R, s = b.steps.length, await this.applyPostStepProcessing(u, b, t, r, f, y, l);
                const D = d === I - 1;
                let N = b,
                  F = !1,
                  L = "none",
                  U = !1,
                  B = _;
                const $ = await this.conversationActionReceiver.peek(u);
                if ("asyncAskQuestionCompletionAction" === $?.action.case) {
                  GAe.info(u, "Found queued AsyncAskQuestionCompletionAction - processing immediately", {
                    originalToolCallId: $.action.value.originalToolCallId
                  }), await this.conversationActionReceiver.pop(u);
                  const e = $.action.value,
                    n = await cAe(u, {
                      action: e,
                      stateHandler: r,
                      turn: b,
                      rootPromptExecutor: t,
                      resultFormat: "json-object"
                    });
                  if ("applied" === n.outcome) {
                    const t = (0, Ah.randomUUID)();
                    await this.interactionListener.sendUpdate(u, Eke.toolCallStarted(n.recordedToolCallId, n.toolCall, t)), await this.interactionListener.sendUpdate(u, Eke.toolCallCompleted(n.recordedToolCallId, n.toolCall, t)), GAe.info(u, "Injected async completion into current turn", {
                      originalToolCallId: e.originalToolCallId,
                      resultCase: e.result?.result.case
                    }), p += 1, F = !0, L = "asyncAskQuestionCompletion";
                  } else GAe.info(u, "Dropped queued async completion", {
                    originalToolCallId: e.originalToolCallId,
                    outcome: n.outcome
                  });
                }
                if (!D) {
                  const e = r.mode,
                    t = await this.consumeQueuedUserMessagesAndMaybeCreateNewTurns(u, r, b, _, l);
                  r.mode !== e && (c = r.mode), N = t.turn, F = F || t.hasQueuedMessages, t.hasQueuedMessages && (L = "consumeQueuedUserMessages"), U = t.hasQueuedMessages, B = t.mcpTools;
                }
                const q = !O && R > 0 && Math.floor((S - R) / x) < Math.floor(S / x);
                !D && !U && q && (-1 === k || E < k) && (await this.shouldInjectCliReflectGeneralFollowUp(u, r, b, o, B, i, a, A)) && (N = await this.createCliReflectGeneralFollowUpTurn(u, r, b, T, a, l), F = !0, L = "cliReflectGeneralFollowUp", E += 1, GAe.info(u, "Injected CLI reflect-general follow-up", {
                  assistantMessagesSinceLastReflectGeneral: S,
                  cliReflectGeneralFollowUpsSentInTurn: E,
                  cliReflectGeneralMaxFollowUpsPerTurn: k
                })), b = N, _ = B;
                const j = !0 === this.config.isTurnEndRequested?.(),
                  J = !f && !F || D || j;
                if (!f && !F && M > 0 && !D && !0 === this.config.featureFlags?.enableAgentStoreConflictNotices && (await this.maybeInjectPreFinalConflictBarrier(u, t, r.getPrivacyMode()))) {
                  M -= 1, this.responseComparisonCandidate = void 0;
                  continue;
                }
                if (J ? (f || F) && (this.responseComparisonCandidate = void 0, await this.finalizePendingAgentResponseComparison(!1)) : this.responseComparisonCandidate = void 0, J) {
                  try {
                    e = vPe(y);
                  } catch (t) {
                    GAe.error(u, "Failed to count final assistant message characters", t), e = void 0;
                  }
                  if (!1 !== this.config.featureFlags?.collectModelUxStats) {
                    let e;
                    try {
                      e = yPe(y, {
                        replaceRe2js: !0 === this.config.featureFlags?.replaceRe2js
                      }), n = e?.stats;
                    } catch (e) {
                      GAe.error(u, "Failed to analyze final assistant message UX stats", e), n = void 0;
                    }
                    if (void 0 !== e) try {
                      MAe(u, e.timings);
                    } catch (e) {
                      GAe.error(u, "Failed to record final assistant message UX stats duration", e);
                    }
                  }
                }
                if (g = L, J && null !== r.backgroundSummarizationPromiseInfo) {
                  const e = r.backgroundSummarizationPromiseInfo,
                    n = r.tokenDetails,
                    o = "self" === e.summarizerType,
                    s = Jt(n.usedTokens, n.maxTokens, this.config.backgroundSummarizationProps),
                    i = YPe(this.promptMessageReadCache.unwrap(t.getMessages())),
                    l = i >= KAe,
                    c = s || l || vxe(e),
                    d = l ? "approaching_image_limit" : o ? "self_summary_completed" : "threshold_met";
                  if (c) {
                    if (r.backgroundSummarizationHasCompleted) r.shouldSuppressSelfSummaryAfterInputLimitFailure(n.usedTokens) ? (lEe(u, e, "self_summary_suppressed_after_input_limit"), GAe.info(u, "[summarization-discard] At end of turn, suppressing completed self-summary persistence after input-limit failure", {
                      usedTokens: n.usedTokens,
                      selfSummaryInputLimitFailureTokenCount: r.selfSummaryInputLimitFailureTokenCount,
                      imageCountAtTurnEnd: i,
                      imageThreshold: KAe,
                      shouldPersistForImageThreshold: l
                    })) : (GAe.info(u, "[summarization-persist] At end of turn, background summarization has completed and persistence threshold has been hit. Persisting summarization.", {
                      usedTokens: n.usedTokens,
                      maxTokens: n.maxTokens,
                      imageCountAtTurnEnd: i,
                      imageThreshold: KAe,
                      shouldPersistForImageThreshold: l
                    }), await this.orchestrator.handleSummarization(u, r, t, this.interactionListener, this.config, a, {
                      backgroundSummarizationMode: Ut.BackgroundAndPersistIfCompleted,
                      currentInvocationId: r.lastStepInvocationId,
                      isToolCall: p > 0,
                      triggerReason: d,
                      resourceAccessor: this.resourceAccessor
                    }));else {
                      const o = ZAe(n.maxTokens),
                        s = XAe(n),
                        c = l;
                      s || c ? (GAe.info(u, c ? "[summarization-persist] At end of turn, blocking on background summarization before persistence because image count reached threshold" : "[summarization-persist] At end of turn, blocking on background summarization because token usage significantly exceeds max tokens", {
                        usedTokens: n.usedTokens,
                        maxTokens: n.maxTokens,
                        overageThreshold: o,
                        imageCountAtTurnEnd: i,
                        imageThreshold: KAe,
                        blockedForImageThreshold: c,
                        blockedForTokenOverage: s
                      }), await this.orchestrator.handleSummarization(u, r, t, this.interactionListener, this.config, a, {
                        backgroundSummarizationMode: Ut.WaitForCompletion,
                        currentInvocationId: r.lastStepInvocationId,
                        isToolCall: p > 0,
                        triggerReason: c ? "approaching_image_limit" : "significantly_over_token_limit",
                        resourceAccessor: this.resourceAccessor
                      })) : (lEe(u, e, "generation_running_at_turn_end"), GAe.info(u, "[summarization-discard] At end of turn, persistence threshold is met, but we are discarding background summarization as it has not completed", {
                        usedTokens: n.usedTokens,
                        maxTokens: n.maxTokens,
                        imageCountAtTurnEnd: i,
                        imageThreshold: KAe,
                        shouldPersistForImageThreshold: l
                      }), vCe.increment(u, 1, {
                        reason: "not_completed",
                        model: e.modelId
                      }));
                    }
                  } else if (o) lEe(u, e, "persistence_threshold_not_met"), GAe.info(u, "[summarization-discard] At end of turn, discarding self-summary as persistence threshold is not met", {
                    usedTokens: n.usedTokens,
                    maxTokens: n.maxTokens,
                    imageCountAtTurnEnd: i,
                    imageThreshold: KAe,
                    shouldPersistForImageThreshold: l,
                    backgroundSummarizationHasCompleted: r.backgroundSummarizationHasCompleted
                  }), vCe.increment(u, 1, {
                    reason: "self_summary_persist_threshold_not_met",
                    model: e.modelId
                  });else {
                    GAe.info(u, "[summarization-discard] At end of turn, we are discarding background summarization as persistence threshold is not met", {
                      usedTokens: n.usedTokens,
                      maxTokens: n.maxTokens,
                      imageCountAtTurnEnd: i,
                      imageThreshold: KAe,
                      shouldPersistForImageThreshold: l,
                      backgroundSummarizationConfig: this.config.backgroundSummarizationProps,
                      backgroundSummarizationHasCompleted: r.backgroundSummarizationHasCompleted
                    });
                    const t = r.backgroundSummarizationHasCompleted,
                      o = qt(n.maxTokens, this.config.backgroundSummarizationProps);
                    let s = t ? "threshold_not_met_completed" : "threshold_not_met_not_completed";
                    const a = void 0 !== o && n.usedTokens < .6 * o;
                    a && (s = "incorrectly_triggered_summarization"), lEe(u, e, a ? "incorrectly_triggered" : "persistence_threshold_not_met"), vCe.increment(u, 1, {
                      reason: s,
                      model: e.modelId
                    });
                  }
                }
                if (J && null !== r.backgroundSummarizationPromiseInfo) {
                  const e = r.backgroundSummarizationPromiseInfo,
                    t = r.messagesUndergoingSummarization;
                  "live_generation" === e.kind && null !== t && void 0 !== this.config.conversationId && this.config.pendingSummaryStore?.reparkPendingGeneration?.({
                    conversationId: this.config.conversationId,
                    promiseInfo: e,
                    messagesSummarized: t
                  }), r.backgroundSummarizationCancellationToken && (r.backgroundSummarizationCancellationToken.cancelled = !0, r.backgroundSummarizationCancellationToken.onCancelled?.()), QAe(e.promise, e.modelId, u.get(dt._O));
                }
                !J || f || F || (await this.finalizePendingAgentResponseComparison(!0));
                const z = await r.turns.at(-1)?.get(u);
                if (z instanceof lke) {
                  const e = await z.steps.at(-1)?.get(u);
                  if ("toolCall" === e?.message.case && "createPlanToolCall" === e.message.value.tool.case && "success" === e.message.value.tool.value.result?.result?.case) {
                    GAe.info(u, "Plan created, breaking out of turn loop"), this.responseComparisonCandidate = void 0, await this.cancelPendingAgentResponseComparison();
                    break;
                  }
                }
                if (j) {
                  GAe.info(u, "Host requested turn end after this step");
                  break;
                }
                if (!f && !F) break;
                if (!this.config.doNotFailOnMaxSteps && D) throw new zPe(I);
              } finally {
                _Pe.increment(u, 1, {});
              }
              try {
                const e = await Promise.all(r.todos.map(e => e.get(u))),
                  t = e.filter(e => e.status === Qe.Vj.PENDING || e.status === Qe.Vj.IN_PROGRESS).length;
                t > 0 && (RPe.increment(u, t), GAe.info(u, "Turn ended with unfinished todos", {
                  unfinishedTodoCount: t
                }));
                const n = lf(u),
                  o = e.length;
                if (n.trackUnfinishedTodos(u, {
                  unfinishedTodoCount: t
                }), o > y) {
                  const e = o - y;
                  n.trackUnfinishedTodosWhenCreatedTodos(u, {
                    unfinishedTodoCount: t,
                    createdTodoCount: e
                  });
                }
                v && n.trackUnfinishedTodosWhenHadUnfinishedTodosAtStart(u, {
                  unfinishedTodosAtEnd: t,
                  unfinishedTodosAtStart: w
                });
              } catch (e) {
                GAe.error(u, "Failed to track unfinished todos metric", e);
              }
              const R = performance.now() - d;
              if (EPe.histogram(u, R), CPe.increment(u, 1, {
                outcome: "success",
                error_class: "none",
                newConversation: f ? "false" : "true",
                isauto: Pm(u) ? "true" : "false",
                ispremium: Mm(u) ? "true" : "false",
                isanysphereteam: Rm(u) ? "true" : "false",
                isuserapikey: Om(u) ? "true" : "false",
                issubagent: Nm(u) ? "true" : "false",
                autoroutingreason: Lm(u)
              }), void 0 !== e) try {
                APe.histogram(u, e);
              } catch (e) {
                GAe.error(u, "Failed to record final assistant message character metric", e);
              }
              if (void 0 !== n) try {
                for (const e of oPe) PPe.histogram(u, n[e], {
                  stat: e
                });
              } catch (e) {
                GAe.error(u, "Failed to record final assistant message UX stats metric", e);
              }
              await this.interactionListener.sendUpdate(u, Eke.stepCompleted(r.getPrivacyMode(), b.steps.length, Math.round(R)));
              const O = this.config.featureFlags?.getFeedbackRequestDetails;
              if (void 0 !== O && !Nm(u)) {
                const e = Kh(u);
                void 0 !== e && this.interactionListener.enqueuePostTurnEndedWork?.(async () => {
                  try {
                    if (!f) return;
                    const t = await O({
                      canonicalModelName: this.config.canonicalModelName
                    });
                    if (void 0 === t) return;
                    await this.interactionListener.sendUpdate(u, Eke.feedbackRequest(e, this.config.canonicalModelName, r.getPrivacyMode(), t.categories, t.categoryGroups ?? [], {
                      title: t.title,
                      negativeTitle: t.negativeTitle,
                      commentPlaceholder: t.commentPlaceholder
                    }));
                  } catch (e) {
                    GAe.error(u, "Failed to emit feedback request", e);
                  }
                });
              }
              IPe.histogram(u, p, {
                outcome: "success",
                ...um(u),
                ...dm(u),
                "user.is_dev": Dm(u) ? "true" : "false"
              });
              const D = this.config.modelId ?? "unknown";
              MPe.histogram(u, p, {
                model: D,
                hasFailedToolCalls: h.hasFailedToolCalls(),
                hasUnexpectedToolCallErrors: h.hasUnexpectedToolCallErrors(),
                success: "true",
                errorName: "none"
              });
              lf(u).trackNumberOfToolCalls(u, {
                numberOfToolCalls: p,
                numberOfFailedToolCalls: h.getFailedToolCallCount(),
                numberOfUnexpectedToolCallErrors: h.getUnexpectedToolCallErrorCount(),
                success: !0
              });
            } catch (e) {
              await this.cancelPendingAgentResponseComparison();
              const t = performance.now() - d;
              let n = "error";
              u.signal.aborted && (n = "aborted");
              const o = function (e) {
                  return e.get(OIe);
                }(u),
                s = {
                  outcome: n,
                  error_class: "error" === n ? HPe(e) : "none",
                  newConversation: f ? "false" : "true",
                  isauto: Pm(u) ? "true" : "false",
                  ispremium: Mm(u) ? "true" : "false",
                  isanysphereteam: Rm(u) ? "true" : "false",
                  isuserapikey: Om(u) ? "true" : "false",
                  issubagent: Nm(u) ? "true" : "false",
                  autoroutingreason: Lm(u)
                };
              o.book(() => {
                EPe.histogram(u, t), CPe.increment(u, 1, s);
              });
              const i = {
                  outcome: n,
                  ...um(u),
                  ...dm(u),
                  "user.is_dev": Dm(u) ? "true" : "false"
                },
                a = this.config.modelId ?? "unknown",
                l = e instanceof Error ? function (e) {
                  return Jke(e) ?? jke(e.name) ?? "Error";
                }(e) : "unknown",
                c = {
                  model: a,
                  hasFailedToolCalls: h.hasFailedToolCalls(),
                  hasUnexpectedToolCallErrors: h.hasUnexpectedToolCallErrors(),
                  success: "false",
                  errorName: l
                },
                m = {
                  numberOfToolCalls: p,
                  numberOfFailedToolCalls: h.getFailedToolCallCount(),
                  numberOfUnexpectedToolCallErrors: h.getUnexpectedToolCallErrorCount(),
                  success: !1
                };
              throw o.book(() => {
                IPe.histogram(u, p, i), MPe.histogram(u, p, c), lf(u).trackNumberOfToolCalls(u, m);
              }), await this.interactionListener.sendUpdate(u, Eke.stepCompleted(r.getPrivacyMode(), b.steps.length, Math.round(t))), e;
            }
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            WAe(c);
          }
        }
        async consumeQueuedUserMessagesAndMaybeCreateNewTurns(e, t, r, n, o) {
          let s = r,
            i = !1,
            a = n;
          for (;;) {
            const r = await this.conversationActionReceiver.peek(e);
            if ("asyncAskQuestionCompletionAction" === r?.action.case) {
              GAe.warn(e, "Found AsyncAskQuestionCompletionAction in queue handler - should have been handled by inline handler", {
                originalToolCallId: r.action.value.originalToolCallId
              });
              break;
            }
            if ("userMessageAction" !== r?.action.case) break;
            const {
              userMessage: l,
              requestContext: c
            } = r.action.value;
            if (!l) throw new Error("User message is required");
            let u = !1;
            !0 === this.conversationActionReceiver.peekIsClaimedInjection?.() && (await this.conversationActionReceiver.pop(e), u = !0);
            const d = await s.userMessage.get(e),
              p = d.messageId !== l.messageId;
            if (p && void 0 !== c || GAe.info(e, "Queued user message consumption decision", {
              queuedMessageId: l.messageId,
              currentTurnMessageId: d.messageId,
              decision: p ? "new_turn_created" : "already_has_turn",
              missingQueuedRequestContext: void 0 === c,
              immediatelyUpdateStateOnNewTurn: this.config.immediatelyUpdateStateOnNewTurn,
              fireAndForgetCheckpoints: this.config.fireAndForgetCheckpoints
            }), p) {
              try {
                cke(l);
                const r = Iz(l, Zt.UNSAFE_ALWAYS_ALLOWED);
                u && (r.turnSteer = !0), await this.interactionListener.sendUpdate(e, Eke.userMessageAppended(u ? Cz(r, t.getPrivacyMode()) : l)), s = await t.createAgentTurn(e, r, c ? KD(c, Zt.UNSAFE_ALWAYS_ALLOWED) : new Q.bb(), this.config, this.resourceAccessor), t.setMode(t.resolveTurnMode(r));
              } catch (e) {
                throw u && this.conversationActionReceiver.failConsumedInjectionDelivery?.(), e;
              }
              if (i = !0, this.config.immediatelyUpdateStateOnNewTurn) if (this.config.fireAndForgetCheckpoints) t.computeNewStructure(e).then(async t => {
                o && (await o(e, t));
              }).catch(t => {
                GAe.error(e, "Failed to persist checkpoint after creating queued turn", {
                  error: t
                });
              });else {
                const r = await t.computeNewStructure(e);
                o && (await o(e, r));
              }
            }
            u || (await this.conversationActionReceiver.pop(e));
            const h = c?.tools?.map(e => wC(e, Zt.UNSAFE_ALWAYS_ALLOWED)) ?? [];
            a = this.mergeRequestContextTools(n, h);
          }
          return {
            turn: s,
            hasQueuedMessages: i,
            mcpTools: a
          };
        }
        async shouldInjectCliReflectGeneralFollowUp(e, t, r, n, o, s, i, a) {
          if (!0 !== this.config.featureFlags?.enableCliReflectGeneralTool) return !1;
          const l = await r.userMessage.get(e),
            c = t.resolveStepMode(l);
          return n({
            resourceAccessor: this.resourceAccessor,
            stateHandler: t,
            agentSessionId: this.config.agentSessionId,
            mcpTools: o,
            repositoryInfos: s,
            blobStore: t.getBlobStore(),
            mode: c,
            loggingContext: e,
            requestContext: i,
            fileOperationLockManager: a,
            smartModeClassifierMode: this.config.smartModeClassifierMode,
            smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
            autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
          }).hasTool("REFLECT_GENERAL");
        }