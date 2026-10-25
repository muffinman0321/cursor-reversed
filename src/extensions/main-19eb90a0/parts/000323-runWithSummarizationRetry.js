async runWithSummarizationRetry(e, t, r, n, s, o, i, a) {
          const u = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const p = FP(u, (0, d.VI)(e.withName("runWithSummarizationRetry")), !1).ctx,
              m = this.getAutomationTriggerContext(r.getMessages());
            let h;
            for (let e = 0; e < 5; e++) {
              e > 0 && this.throwIfAbortedDuringSummarizationRetry(p);
              try {
                const e = T(p),
                  u = (0, c.TL)(this.promptMessageReadCache.unwrap(r.getMessages()), e);
                if (void 0 !== u && (LP.info(p, "[summarization-trigger] Force summarization triggered", {
                  evalCompletionMode: e,
                  mode: u
                }), await this.orchestrator.handleSummarization(p, t, r, this.interactionListener, this.config, n, {
                  backgroundSummarizationMode: u,
                  fullSummarization: !0,
                  triggerReason: "force_dev_testing",
                  currentInvocationId: t.lastStepInvocationId,
                  resourceAccessor: this.resourceAccessor,
                  tools: s,
                  extraT: o,
                  descriptionProps: i,
                  automationTriggerContext: m
                })), null !== t.backgroundSummarizationPromiseInfo && t.backgroundSummarizationHasCompleted && !t.shouldSuppressSelfSummaryAfterInputLimitFailure(t.tokenDetails.usedTokens)) {
                  const e = t.tokenDetails,
                    a = (0, c.rh)(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps),
                    l = (0, c.Xx)(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps),
                    u = !0 === this.config.backgroundSummarizationProps.requireTriggerThresholdForMidLoopPersist,
                    d = jA(this.promptMessageReadCache.unwrap(r.getMessages())),
                    h = d >= zP,
                    f = h || !u || l || nk(t.backgroundSummarizationPromiseInfo);
                  LP.info(p, "[summarization-persist] Mid-loop background summarization persistence: checking persist threshold", {
                    usedTokens: e.usedTokens,
                    maxTokens: e.maxTokens,
                    unusedTokens: e.maxTokens - e.usedTokens,
                    wouldMeetPersistThreshold: a,
                    wouldMeetTriggerThreshold: l,
                    requireTriggerThreshold: u,
                    imageCountMidLoop: d,
                    imageThreshold: zP,
                    shouldPersistForImageThresholdMidLoop: h,
                    shouldPersistMidLoop: f,
                    triggerThreshold: (0, c.B)(e.maxTokens, this.config.backgroundSummarizationProps),
                    persistConfig: {
                      unusedTokensThreshold: this.config.backgroundSummarizationProps.unusedTokensThresholdToPersistBackgroundSummarization,
                      unusedPercentTokensThreshold: this.config.backgroundSummarizationProps.unusedPercentTokensThresholdToPersistBackgroundSummarization
                    }
                  }), f ? await this.orchestrator.handleSummarization(p, t, r, this.interactionListener, this.config, n, {
                    backgroundSummarizationMode: c.X.BackgroundAndPersistIfCompleted,
                    triggerReason: h && !l ? "approaching_image_limit" : "approaching_token_limit",
                    currentInvocationId: t.lastStepInvocationId,
                    resourceAccessor: this.resourceAccessor,
                    tools: s,
                    extraT: o,
                    descriptionProps: i,
                    automationTriggerContext: m
                  }) : Wx(p, t.backgroundSummarizationPromiseInfo, "persistence_threshold_not_met");
                }
                if (null !== t.backgroundSummarizationPromiseInfo && !t.backgroundSummarizationHasCompleted) {
                  const e = t.tokenDetails;
                  WP(e) && (LP.info(p, "[summarization-persist] Blocking on background summarization because token usage significantly exceeds max tokens", {
                    usedTokens: e.usedTokens,
                    maxTokens: e.maxTokens,
                    overageThreshold: HP(e.maxTokens)
                  }), await (0, O.S2)(p, "preAgentSummarizationMs", () => this.orchestrator.handleSummarization(p, t, r, this.interactionListener, this.config, n, {
                    backgroundSummarizationMode: c.X.WaitForCompletion,
                    triggerReason: "significantly_over_token_limit",
                    currentInvocationId: t.lastStepInvocationId,
                    resourceAccessor: this.resourceAccessor,
                    tools: s,
                    extraT: o,
                    descriptionProps: i,
                    automationTriggerContext: m
                  })));
                }
                const d = jA(this.promptMessageReadCache.unwrap(r.getMessages()));
                if (d >= zP && (LP.info(p, "Image count reached threshold; starting background summarization", {
                  imageCount: d,
                  triggerCount: zP
                }), await this.orchestrator.handleSummarization(p, t, r, this.interactionListener, this.config, n, {
                  backgroundSummarizationMode: c.X.Background,
                  triggerReason: "approaching_image_limit",
                  currentInvocationId: t.lastStepInvocationId,
                  resourceAccessor: this.resourceAccessor,
                  tools: s,
                  extraT: o,
                  descriptionProps: i,
                  automationTriggerContext: m
                })), 1 === this.config.maxSteps && !0 === this.config.featureFlags?.cloudAgentProactiveTokenLimitError && !t.tokenDetailsStaleAfterSummarization) {
                  const e = t.tokenDetails;
                  if ((0, c.rh)(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps) && !(await this.shouldDeferProactiveCompaction(p, e))) {
                    const t = !0 === this.config.featureFlags?.cloudAgentProactiveSelfSummarization;
                    throw LP.info(p, t ? "[cloud-summarization] Token usage hit configured threshold, throwing ProactiveSummarizationThresholdError to trigger compaction" : "[cloud-summarization] Token usage hit configured threshold, throwing InputTokenLimitError to trigger external compaction", {
                      usedTokens: e.usedTokens,
                      maxTokens: e.maxTokens,
                      useProactiveSelfSummarization: t
                    }), t ? new l.wm() : new l.R1();
                  }
                }
                return await a(p);
              } catch (e) {
                const a = e instanceof l.wm,
                  u = c.o5.isTokenLimitError(e),
                  d = (0, c.f5)(e);
                if (a || u || d) {
                  this.throwIfAbortedDuringSummarizationRetry(p);
                  const l = this.orchestrator.canUseSelfSummary({
                    tools: s,
                    extraT: o
                  });
                  LP.info(p, d ? "[summarization-trigger] Hit image limit error, running blocking summarization in order to compress context" : a ? "[summarization-trigger] Hit configured summarization threshold, running blocking summarization in order to compress context" : "[summarization-trigger] Hit token limit error, running blocking summarization in order to compress context");
                  const f = !(!u && !d) || void 0,
                    g = {
                      backgroundSummarizationMode: c.X.WaitForCompletion,
                      currentInvocationId: t.lastStepInvocationId,
                      triggerReason: d ? "approaching_image_limit" : a ? "approaching_token_limit" : l ? "fallback_on_limit_error" : "input_token_limit_error",
                      resourceAccessor: this.resourceAccessor,
                      forceExternalModel: f,
                      tools: s,
                      extraT: o,
                      descriptionProps: i,
                      automationTriggerContext: m
                    };
                  await (0, O.S2)(p, "preAgentSummarizationMs", async () => {
                    try {
                      await this.orchestrator.handleSummarization(p, t, r, this.interactionListener, this.config, n, g);
                    } catch (e) {
                      const s = l && c.o5.isInputOrOutputTokenLimitError(e),
                        o = !0 === f && s;
                      if (!(o || !0 === this.config.featureFlags?.cloudAgentProactiveSelfSummarization && !0 !== f && s)) throw e;
                      LP.info(p, o ? "[summarization-trigger] Adopted in-flight self-summary hit token limit, running the forced external summarization" : "[summarization-trigger] Self-summary hit token limit, falling back to external summarization"), await this.orchestrator.handleSummarization(p, t, r, this.interactionListener, this.config, n, {
                        ...g,
                        triggerReason: "fallback_on_limit_error",
                        forceExternalModel: !0
                      });
                    }
                  }), h = e;
                  continue;
                }
                throw e;
              }
            }
            throw this.throwIfAbortedDuringSummarizationRetry(p), new NA("summarization-retries", {
              cause: h
            });
          } catch (e) {
            u.error = e, u.hasError = !0;
          } finally {
            $P(u);
          }
        }
        throwIfAbortedDuringSummarizationRetry(e) {
          e.signal.aborted && !0 === this.config.stopSummarizationRetriesOnAbort?.() && (LP.info(e, "[summarization-trigger] Step aborted; not retrying summarization", (0, aI.R)(e.signal.reason)), e.signal.throwIfAborted());
        }
        async runTurnLoop(e, t, r, n, s, o, i, a, l) {
          const p = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const m = FP(p, (0, d.VI)(e.withName("runTurnLoop")), !1).ctx;
            await this.cancelPendingAgentResponseComparison(), this.responseComparisonPendingUiAttempted = !1, this.responseComparisonModelStepStarted = !1, this.responseComparisonWarmupsInTurn = 0, this.responseComparisonCandidate = void 0;
            const h = performance.now();
            let f = 0;
            const y = new hC(),
              w = fC(y)(t),
              v = w.getMessages().some(e => "assistant" === e.role),
              _ = await Promise.all(r.todos.map(e => e.get(m))),
              b = _.length,
              S = _.some(e => e.status === is.Vj.PENDING || e.status === is.Vj.IN_PROGRESS),
              k = _.filter(e => e.status === is.Vj.PENDING || e.status === is.Vj.IN_PROGRESS).length;
            let I = n,
              x = o,
              E = 0;
            const C = this.config.featureFlags?.cliReflectGeneralConfig?.stepsUntilForcedFollowUp ?? 10,
              T = this.config.featureFlags?.cliReflectGeneralConfig?.maxForcedFollowUpsPerTurn ?? -1,
              P = this.config.featureFlags?.cliReflectGeneralConfig?.forcedFollowUpMessage ?? "<system_reminder>You MUST now use the Reflect tool to reflect on your current progress</system_reminder>";
            let A = 0;
            const R = await n.userMessage.get(m);
            r.setMode(r.resolveTurnMode(R));
            const B = Math.min(this.config.maxSteps, this.config.clientMaxSteps ?? Number.POSITIVE_INFINITY);
            if (!Number.isFinite(B) || B <= 0) throw new Error("Max steps must be a finite number greater than 0");
            const M = new Yk();
            await this.maybeAdoptPendingSummary(m, r, t, a), this.markRestoredTokenDetailsStaleAfterCompaction(m, r, t);
            try {
              let e,
                n,
                o = I.steps.length,
                d = r.mode,
                p = "none";
              const _ = {
                  retriesUsed: 0
                },
                R = {
                  repliesKept: 0
                };
              let q = 2;
              for (let h = 0; h < B && !m.signal.aborted; h++) try {
                const y = r.mode;
                if (void 0 !== d && void 0 !== y && y !== d) {
                  const e = r.generateModeChangeContent(this.config, a, d);
                  LP.info(m, "Mode changed, adding nudge", {
                    previousMode: d,
                    newMode: y
                  }), e && (await t.appendMessages((0, g.hr)([{
                    role: "user",
                    content: e
                  }], r.getPrivacyMode()))), d = y;
                }
                new Set(r.readPaths);
                const {
                    hasToolCall: v,
                    responseMessages: b,
                    toolCallIdentityResolver: S
                  } = await this.executeStepWithMetrics(m, I, {
                    wrappedPromptExecutor: w,
                    rootPromptExecutor: t
                  }, r, s, x, i, a, M, l, p, _, R),
                  k = b.filter(e => "tool" === e.role).length;
                f += k;
                const O = YP(b),
                  D = hA(b, S);
                D ? E = 0 : E += O, o = I.steps.length, await this.applyPostStepProcessing(m, I, t, r, v, b, l);
                const N = h === B - 1;
                let U = I,
                  F = !1,
                  $ = "none",
                  L = !1,
                  j = x;
                const G = await this.conversationActionReceiver.peek(m);
                if ("asyncAskQuestionCompletionAction" === G?.action.case) {
                  LP.info(m, "Found queued AsyncAskQuestionCompletionAction - processing immediately", {
                    originalToolCallId: G.action.value.originalToolCallId
                  }), await this.conversationActionReceiver.pop(m);
                  const e = G.action.value,
                    n = await eP(m, {
                      action: e,
                      stateHandler: r,
                      turn: I,
                      rootPromptExecutor: t,
                      resultFormat: "json-object"
                    });
                  if ("applied" === n.outcome) {
                    const t = (0, J.randomUUID)();
                    await this.interactionListener.sendUpdate(m, iI.P.toolCallStarted(n.recordedToolCallId, n.toolCall, t)), await this.interactionListener.sendUpdate(m, iI.P.toolCallCompleted(n.recordedToolCallId, n.toolCall, t)), LP.info(m, "Injected async completion into current turn", {
                      originalToolCallId: e.originalToolCallId,
                      resultCase: e.result?.result.case
                    }), f += 1, F = !0, $ = "asyncAskQuestionCompletion";
                  } else LP.info(m, "Dropped queued async completion", {
                    originalToolCallId: e.originalToolCallId,
                    outcome: n.outcome
                  });
                }
                if (!N) {
                  const e = r.mode,
                    t = await this.consumeQueuedUserMessagesAndMaybeCreateNewTurns(m, r, I, x, l);
                  r.mode !== e && (d = r.mode), U = t.turn, F = F || t.hasQueuedMessages, t.hasQueuedMessages && ($ = "consumeQueuedUserMessages"), L = t.hasQueuedMessages, j = t.mcpTools;
                }
                const z = !D && O > 0 && Math.floor((E - O) / C) < Math.floor(E / C);
                !N && !L && z && (-1 === T || A < T) && (await this.shouldInjectCliReflectGeneralFollowUp(m, r, I, s, j, i, a, M)) && (U = await this.createCliReflectGeneralFollowUpTurn(m, r, I, P, a, l), F = !0, $ = "cliReflectGeneralFollowUp", A += 1, LP.info(m, "Injected CLI reflect-general follow-up", {
                  assistantMessagesSinceLastReflectGeneral: E,
                  cliReflectGeneralFollowUpsSentInTurn: A,
                  cliReflectGeneralMaxFollowUpsPerTurn: T
                })), I = U, x = j;
                const H = !0 === this.config.isTurnEndRequested?.(),
                  W = !v && !F || N || H;
                if (!v && !F && q > 0 && !N && !0 === this.config.featureFlags?.enableAgentStoreConflictNotices && (await this.maybeInjectPreFinalConflictBarrier(m, t, r.getPrivacyMode()))) {
                  q -= 1, this.responseComparisonCandidate = void 0;
                  continue;
                }
                if (W ? (v || F) && (this.responseComparisonCandidate = void 0, await this.finalizePendingAgentResponseComparison(!1)) : this.responseComparisonCandidate = void 0, W) {
                  try {
                    e = mA(b);
                  } catch (t) {
                    LP.error(m, "Failed to count final assistant message characters", t), e = void 0;
                  }
                  if (!1 !== this.config.featureFlags?.collectModelUxStats) {
                    let e;
                    try {
                      e = pA(b, {
                        replaceRe2js: !0 === this.config.featureFlags?.replaceRe2js
                      }), n = e?.stats;
                    } catch (e) {
                      LP.error(m, "Failed to analyze final assistant message UX stats", e), n = void 0;
                    }
                    if (void 0 !== e) try {
                      EP(m, e.timings);
                    } catch (e) {
                      LP.error(m, "Failed to record final assistant message UX stats duration", e);
                    }
                  }
                }
                if (p = $, W && null !== r.backgroundSummarizationPromiseInfo) {
                  const e = r.backgroundSummarizationPromiseInfo,
                    n = r.tokenDetails,
                    s = "self" === e.summarizerType,
                    o = (0, c.rh)(n.usedTokens, n.maxTokens, this.config.backgroundSummarizationProps),
                    i = jA(this.promptMessageReadCache.unwrap(t.getMessages())),
                    l = i >= zP,
                    u = o || l || nk(e),
                    d = l ? "approaching_image_limit" : s ? "self_summary_completed" : "threshold_met";
                  if (u) {
                    if (r.backgroundSummarizationHasCompleted) r.shouldSuppressSelfSummaryAfterInputLimitFailure(n.usedTokens) ? (Wx(m, e, "self_summary_suppressed_after_input_limit"), LP.info(m, "[summarization-discard] At end of turn, suppressing completed self-summary persistence after input-limit failure", {
                      usedTokens: n.usedTokens,
                      selfSummaryInputLimitFailureTokenCount: r.selfSummaryInputLimitFailureTokenCount,
                      imageCountAtTurnEnd: i,
                      imageThreshold: zP,
                      shouldPersistForImageThreshold: l
                    })) : (LP.info(m, "[summarization-persist] At end of turn, background summarization has completed and persistence threshold has been hit. Persisting summarization.", {
                      usedTokens: n.usedTokens,
                      maxTokens: n.maxTokens,
                      imageCountAtTurnEnd: i,
                      imageThreshold: zP,
                      shouldPersistForImageThreshold: l
                    }), await this.orchestrator.handleSummarization(m, r, t, this.interactionListener, this.config, a, {
                      backgroundSummarizationMode: c.X.BackgroundAndPersistIfCompleted,
                      currentInvocationId: r.lastStepInvocationId,
                      isToolCall: f > 0,
                      triggerReason: d,
                      resourceAccessor: this.resourceAccessor
                    }));else {
                      const s = HP(n.maxTokens),
                        o = WP(n),
                        u = l;
                      o || u ? (LP.info(m, u ? "[summarization-persist] At end of turn, blocking on background summarization before persistence because image count reached threshold" : "[summarization-persist] At end of turn, blocking on background summarization because token usage significantly exceeds max tokens", {
                        usedTokens: n.usedTokens,
                        maxTokens: n.maxTokens,
                        overageThreshold: s,
                        imageCountAtTurnEnd: i,
                        imageThreshold: zP,
                        blockedForImageThreshold: u,
                        blockedForTokenOverage: o
                      }), await this.orchestrator.handleSummarization(m, r, t, this.interactionListener, this.config, a, {
                        backgroundSummarizationMode: c.X.WaitForCompletion,
                        currentInvocationId: r.lastStepInvocationId,
                        isToolCall: f > 0,
                        triggerReason: u ? "approaching_image_limit" : "significantly_over_token_limit",
                        resourceAccessor: this.resourceAccessor
                      })) : (Wx(m, e, "generation_running_at_turn_end"), LP.info(m, "[summarization-discard] At end of turn, persistence threshold is met, but we are discarding background summarization as it has not completed", {
                        usedTokens: n.usedTokens,
                        maxTokens: n.maxTokens,
                        imageCountAtTurnEnd: i,
                        imageThreshold: zP,
                        shouldPersistForImageThreshold: l
                      }), aC.increment(m, 1, {
                        reason: "not_completed",
                        model: e.modelId
                      }));
                    }
                  } else if (s) Wx(m, e, "persistence_threshold_not_met"), LP.info(m, "[summarization-discard] At end of turn, discarding self-summary as persistence threshold is not met", {
                    usedTokens: n.usedTokens,
                    maxTokens: n.maxTokens,
                    imageCountAtTurnEnd: i,
                    imageThreshold: zP,
                    shouldPersistForImageThreshold: l,
                    backgroundSummarizationHasCompleted: r.backgroundSummarizationHasCompleted
                  }), aC.increment(m, 1, {
                    reason: "self_summary_persist_threshold_not_met",
                    model: e.modelId
                  });else {
                    LP.info(m, "[summarization-discard] At end of turn, we are discarding background summarization as persistence threshold is not met", {
                      usedTokens: n.usedTokens,
                      maxTokens: n.maxTokens,
                      imageCountAtTurnEnd: i,
                      imageThreshold: zP,
                      shouldPersistForImageThreshold: l,
                      backgroundSummarizationConfig: this.config.backgroundSummarizationProps,
                      backgroundSummarizationHasCompleted: r.backgroundSummarizationHasCompleted
                    });
                    const t = r.backgroundSummarizationHasCompleted,
                      s = (0, c.B)(n.maxTokens, this.config.backgroundSummarizationProps);
                    let o = t ? "threshold_not_met_completed" : "threshold_not_met_not_completed";
                    const a = void 0 !== s && n.usedTokens < .6 * s;
                    a && (o = "incorrectly_triggered_summarization"), Wx(m, e, a ? "incorrectly_triggered" : "persistence_threshold_not_met"), aC.increment(m, 1, {
                      reason: o,
                      model: e.modelId
                    });
                  }
                }
                if (W && null !== r.backgroundSummarizationPromiseInfo) {
                  const e = r.backgroundSummarizationPromiseInfo,
                    t = r.messagesUndergoingSummarization;
                  "live_generation" === e.kind && null !== t && void 0 !== this.config.conversationId && this.config.pendingSummaryStore?.reparkPendingGeneration?.({
                    conversationId: this.config.conversationId,
                    promiseInfo: e,
                    messagesSummarized: t
                  }), r.backgroundSummarizationCancellationToken && (r.backgroundSummarizationCancellationToken.cancelled = !0, r.backgroundSummarizationCancellationToken.onCancelled?.()), KP(e.promise, e.modelId, m.get(u._O));
                }
                !W || v || F || (await this.finalizePendingAgentResponseComparison(!0));
                const K = await r.turns.at(-1)?.get(m);
                if (K instanceof Wk) {
                  const e = await K.steps.at(-1)?.get(m);
                  if ("toolCall" === e?.message.case && "createPlanToolCall" === e.message.value.tool.case && "success" === e.message.value.tool.value.result?.result?.case) {
                    LP.info(m, "Plan created, breaking out of turn loop"), this.responseComparisonCandidate = void 0, await this.cancelPendingAgentResponseComparison();
                    break;
                  }
                }
                if (H) {
                  LP.info(m, "Host requested turn end after this step");
                  break;
                }
                if (!v && !F) break;
                if (!this.config.doNotFailOnMaxSteps && N) throw new UA(B);
              } finally {
                gA.increment(m, 1, {});
              }
              try {
                const e = await Promise.all(r.todos.map(e => e.get(m))),
                  t = e.filter(e => e.status === is.Vj.PENDING || e.status === is.Vj.IN_PROGRESS).length;
                t > 0 && (CA.increment(m, t), LP.info(m, "Turn ended with unfinished todos", {
                  unfinishedTodoCount: t
                }));
                const n = se(m),
                  s = e.length;
                if (n.trackUnfinishedTodos(m, {
                  unfinishedTodoCount: t
                }), s > b) {
                  const e = s - b;
                  n.trackUnfinishedTodosWhenCreatedTodos(m, {
                    unfinishedTodoCount: t,
                    createdTodoCount: e
                  });
                }
                S && n.trackUnfinishedTodosWhenHadUnfinishedTodosAtStart(m, {
                  unfinishedTodosAtEnd: t,
                  unfinishedTodosAtStart: k
                });
              } catch (e) {
                LP.error(m, "Failed to track unfinished todos metric", e);
              }
              const D = performance.now() - h;
              if (bA.histogram(m, D), SA.increment(m, 1, {
                outcome: "success",
                error_class: "none",
                newConversation: v ? "false" : "true",
                isauto: (0, O.FN)(m) ? "true" : "false",
                ispremium: (0, O.DS)(m) ? "true" : "false",
                isanysphereteam: (0, O.kE)(m) ? "true" : "false",
                isuserapikey: (0, O.o8)(m) ? "true" : "false",
                issubagent: (0, O.jg)(m) ? "true" : "false",
                autoroutingreason: (0, O.jj)(m)
              }), void 0 !== e) try {
                IA.histogram(m, e);
              } catch (e) {
                LP.error(m, "Failed to record final assistant message character metric", e);
              }
              if (void 0 !== n) try {
                for (const e of XP) xA.histogram(m, n[e], {
                  stat: e
                });
              } catch (e) {
                LP.error(m, "Failed to record final assistant message UX stats metric", e);
              }
              await this.interactionListener.sendUpdate(m, iI.P.stepCompleted(r.getPrivacyMode(), I.steps.length, Math.round(D)));
              const N = this.config.featureFlags?.getFeedbackRequestDetails;
              if (void 0 !== N && !(0, O.jg)(m)) {
                const e = (0, O.RE)(m);
                void 0 !== e && this.interactionListener.enqueuePostTurnEndedWork?.(async () => {
                  try {
                    if (!v) return;
                    const t = await N({
                      canonicalModelName: this.config.canonicalModelName
                    });
                    if (void 0 === t) return;
                    await this.interactionListener.sendUpdate(m, iI.P.feedbackRequest(e, this.config.canonicalModelName, r.getPrivacyMode(), t.categories, t.categoryGroups ?? [], {
                      title: t.title,
                      negativeTitle: t.negativeTitle,
                      commentPlaceholder: t.commentPlaceholder
                    }));
                  } catch (e) {
                    LP.error(m, "Failed to emit feedback request", e);
                  }
                });
              }
              kA.histogram(m, f, {
                outcome: "success",
                ...(0, O.Kw)(m),
                ...(0, O._N)(m),
                "user.is_dev": (0, O.bx)(m) ? "true" : "false"
              });
              const U = this.config.modelId ?? "unknown";
              EA.histogram(m, f, {
                model: U,
                hasFailedToolCalls: y.hasFailedToolCalls(),
                hasUnexpectedToolCallErrors: y.hasUnexpectedToolCallErrors(),
                success: "true",
                errorName: "none"
              });
              se(m).trackNumberOfToolCalls(m, {
                numberOfToolCalls: f,
                numberOfFailedToolCalls: y.getFailedToolCallCount(),
                numberOfUnexpectedToolCallErrors: y.getUnexpectedToolCallErrorCount(),
                success: !0
              });
            } catch (e) {
              await this.cancelPendingAgentResponseComparison();
              const t = performance.now() - h;
              let n = "error";
              m.signal.aborted && (n = "aborted");
              const s = function (e) {
                  return e.get(ST);
                }(m),
                o = {
                  outcome: n,
                  error_class: "error" === n ? FA(e) : "none",
                  newConversation: v ? "false" : "true",
                  isauto: (0, O.FN)(m) ? "true" : "false",
                  ispremium: (0, O.DS)(m) ? "true" : "false",
                  isanysphereteam: (0, O.kE)(m) ? "true" : "false",
                  isuserapikey: (0, O.o8)(m) ? "true" : "false",
                  issubagent: (0, O.jg)(m) ? "true" : "false",
                  autoroutingreason: (0, O.jj)(m)
                };
              s.book(() => {
                bA.histogram(m, t), SA.increment(m, 1, o);
              });
              const i = {
                  outcome: n,
                  ...(0, O.Kw)(m),
                  ...(0, O._N)(m),
                  "user.is_dev": (0, O.bx)(m) ? "true" : "false"
                },
                a = this.config.modelId ?? "unknown",
                c = e instanceof Error ? function (e) {
                  return xI(e) ?? II(e.name) ?? "Error";
                }(e) : "unknown",
                l = {
                  model: a,
                  hasFailedToolCalls: y.hasFailedToolCalls(),
                  hasUnexpectedToolCallErrors: y.hasUnexpectedToolCallErrors(),
                  success: "false",
                  errorName: c
                },
                u = {
                  numberOfToolCalls: f,
                  numberOfFailedToolCalls: y.getFailedToolCallCount(),
                  numberOfUnexpectedToolCallErrors: y.getUnexpectedToolCallErrorCount(),
                  success: !1
                };
              throw s.book(() => {
                kA.histogram(m, f, i), EA.histogram(m, f, l), se(m).trackNumberOfToolCalls(m, u);
              }), await this.interactionListener.sendUpdate(m, iI.P.stepCompleted(r.getPrivacyMode(), I.steps.length, Math.round(t))), e;
            }
          } catch (e) {
            p.error = e, p.hasError = !0;
          } finally {
            $P(p);
          }
        }
        async consumeQueuedUserMessagesAndMaybeCreateNewTurns(e, t, r, n, s) {
          let o = r,
            i = !1,
            a = n;
          for (;;) {
            const r = await this.conversationActionReceiver.peek(e);
            if ("asyncAskQuestionCompletionAction" === r?.action.case) {
              LP.warn(e, "Found AsyncAskQuestionCompletionAction in queue handler - should have been handled by inline handler", {
                originalToolCallId: r.action.value.originalToolCallId
              });
              break;
            }
            if ("userMessageAction" !== r?.action.case) break;
            const {
              userMessage: c,
              requestContext: l
            } = r.action.value;
            if (!c) throw new Error("User message is required");
            let u = !1;
            !0 === this.conversationActionReceiver.peekIsClaimedInjection?.() && (await this.conversationActionReceiver.pop(e), u = !0);
            const d = await o.userMessage.get(e),
              p = d.messageId !== c.messageId;
            if (p && void 0 !== l || LP.info(e, "Queued user message consumption decision", {
              queuedMessageId: c.messageId,
              currentTurnMessageId: d.messageId,
              decision: p ? "new_turn_created" : "already_has_turn",
              missingQueuedRequestContext: void 0 === l,
              immediatelyUpdateStateOnNewTurn: this.config.immediatelyUpdateStateOnNewTurn,
              fireAndForgetCheckpoints: this.config.fireAndForgetCheckpoints
            }), p) {
              try {
                Kk(c);
                const r = (0, Ze.Pj2)(c, g.P$.UNSAFE_ALWAYS_ALLOWED);
                u && (r.turnSteer = !0), await this.interactionListener.sendUpdate(e, iI.P.userMessageAppended(u ? (0, Ze.S$T)(r, t.getPrivacyMode()) : c)), o = await t.createAgentTurn(e, r, l ? (0, Ze.ROD)(l, g.P$.UNSAFE_ALWAYS_ALLOWED) : new ri.bb(), this.config, this.resourceAccessor), t.setMode(t.resolveTurnMode(r));
              } catch (e) {
                throw u && this.conversationActionReceiver.failConsumedInjectionDelivery?.(), e;
              }
              if (i = !0, this.config.immediatelyUpdateStateOnNewTurn) if (this.config.fireAndForgetCheckpoints) t.computeNewStructure(e).then(async t => {
                s && (await s(e, t));
              }).catch(t => {
                LP.error(e, "Failed to persist checkpoint after creating queued turn", {
                  error: t
                });
              });else {
                const r = await t.computeNewStructure(e);
                s && (await s(e, r));
              }
            }
            u || (await this.conversationActionReceiver.pop(e));
            const m = l?.tools?.map(e => (0, Ze.qQx)(e, g.P$.UNSAFE_ALWAYS_ALLOWED)) ?? [];
            a = this.mergeRequestContextTools(n, m);
          }
          return {
            turn: o,
            hasQueuedMessages: i,
            mcpTools: a
          };
        }
        async shouldInjectCliReflectGeneralFollowUp(e, t, r, n, s, o, i, a) {
          if (!0 !== this.config.featureFlags?.enableCliReflectGeneralTool) return !1;
          const c = await r.userMessage.get(e),
            l = t.resolveStepMode(c);
          return n({
            resourceAccessor: this.resourceAccessor,
            stateHandler: t,
            agentSessionId: this.config.agentSessionId,
            mcpTools: s,
            repositoryInfos: o,
            blobStore: t.getBlobStore(),
            mode: l,
            loggingContext: e,
            requestContext: i,
            fileOperationLockManager: a,
            smartModeClassifierMode: this.config.smartModeClassifierMode,
            smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
            autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
          }).hasTool("REFLECT_GENERAL");
        }