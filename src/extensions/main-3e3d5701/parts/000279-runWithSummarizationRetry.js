async runWithSummarizationRetry(e, t, r, n, s, o, i, a) {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = Nce(c, (0, Ju.VI)(e.withName("runWithSummarizationRetry")), !1).ctx,
              u = this.getAutomationTriggerContext(r.getMessages());
            let d;
            for (let e = 0; e < 5; e++) {
              e > 0 && this.throwIfAbortedDuringSummarizationRetry(l);
              try {
                const e = Wu(l),
                  c = ku(this.promptMessageReadCache.unwrap(r.getMessages()), e);
                if (void 0 !== c && (Uce.info(l, "[summarization-trigger] Force summarization triggered", {
                  evalCompletionMode: e,
                  mode: c
                }), await this.orchestrator.handleSummarization(l, t, r, this.interactionListener, this.config, n, {
                  backgroundSummarizationMode: c,
                  fullSummarization: !0,
                  triggerReason: "force_dev_testing",
                  currentInvocationId: t.lastStepInvocationId,
                  resourceAccessor: this.resourceAccessor,
                  tools: s,
                  extraT: o,
                  descriptionProps: i,
                  automationTriggerContext: u
                })), null !== t.backgroundSummarizationPromiseInfo && t.backgroundSummarizationHasCompleted && !t.shouldSuppressSelfSummaryAfterInputLimitFailure(t.tokenDetails.usedTokens)) {
                  const e = t.tokenDetails,
                    a = Ge(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps),
                    c = je(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps),
                    d = !0 === this.config.backgroundSummarizationProps.requireTriggerThresholdForMidLoopPersist,
                    p = Lle(this.promptMessageReadCache.unwrap(r.getMessages())),
                    m = p >= jce,
                    h = m || !d || c || nre(t.backgroundSummarizationPromiseInfo);
                  Uce.info(l, "[summarization-persist] Mid-loop background summarization persistence: checking persist threshold", {
                    usedTokens: e.usedTokens,
                    maxTokens: e.maxTokens,
                    unusedTokens: e.maxTokens - e.usedTokens,
                    wouldMeetPersistThreshold: a,
                    wouldMeetTriggerThreshold: c,
                    requireTriggerThreshold: d,
                    imageCountMidLoop: p,
                    imageThreshold: jce,
                    shouldPersistForImageThresholdMidLoop: m,
                    shouldPersistMidLoop: h,
                    triggerThreshold: $e(e.maxTokens, this.config.backgroundSummarizationProps),
                    persistConfig: {
                      unusedTokensThreshold: this.config.backgroundSummarizationProps.unusedTokensThresholdToPersistBackgroundSummarization,
                      unusedPercentTokensThreshold: this.config.backgroundSummarizationProps.unusedPercentTokensThresholdToPersistBackgroundSummarization
                    }
                  }), h ? await this.orchestrator.handleSummarization(l, t, r, this.interactionListener, this.config, n, {
                    backgroundSummarizationMode: Fe.BackgroundAndPersistIfCompleted,
                    triggerReason: m && !c ? "approaching_image_limit" : "approaching_token_limit",
                    currentInvocationId: t.lastStepInvocationId,
                    resourceAccessor: this.resourceAccessor,
                    tools: s,
                    extraT: o,
                    descriptionProps: i,
                    automationTriggerContext: u
                  }) : Vse(l, t.backgroundSummarizationPromiseInfo, "persistence_threshold_not_met");
                }
                if (null !== t.backgroundSummarizationPromiseInfo && !t.backgroundSummarizationHasCompleted) {
                  const e = t.tokenDetails;
                  zce(e) && (Uce.info(l, "[summarization-persist] Blocking on background summarization because token usage significantly exceeds max tokens", {
                    usedTokens: e.usedTokens,
                    maxTokens: e.maxTokens,
                    overageThreshold: Gce(e.maxTokens)
                  }), await Hd(l, "preAgentSummarizationMs", () => this.orchestrator.handleSummarization(l, t, r, this.interactionListener, this.config, n, {
                    backgroundSummarizationMode: Fe.WaitForCompletion,
                    triggerReason: "significantly_over_token_limit",
                    currentInvocationId: t.lastStepInvocationId,
                    resourceAccessor: this.resourceAccessor,
                    tools: s,
                    extraT: o,
                    descriptionProps: i,
                    automationTriggerContext: u
                  })));
                }
                const d = Lle(this.promptMessageReadCache.unwrap(r.getMessages()));
                if (d >= jce && (Uce.info(l, "Image count reached threshold; starting background summarization", {
                  imageCount: d,
                  triggerCount: jce
                }), await this.orchestrator.handleSummarization(l, t, r, this.interactionListener, this.config, n, {
                  backgroundSummarizationMode: Fe.Background,
                  triggerReason: "approaching_image_limit",
                  currentInvocationId: t.lastStepInvocationId,
                  resourceAccessor: this.resourceAccessor,
                  tools: s,
                  extraT: o,
                  descriptionProps: i,
                  automationTriggerContext: u
                })), 1 === this.config.maxSteps && !0 === this.config.featureFlags?.cloudAgentProactiveTokenLimitError && !t.tokenDetailsStaleAfterSummarization) {
                  const e = t.tokenDetails;
                  if (Ge(e.usedTokens, e.maxTokens, this.config.backgroundSummarizationProps) && !(await this.shouldDeferProactiveCompaction(l, e))) {
                    const t = !0 === this.config.featureFlags?.cloudAgentProactiveSelfSummarization;
                    throw Uce.info(l, t ? "[cloud-summarization] Token usage hit configured threshold, throwing ProactiveSummarizationThresholdError to trigger compaction" : "[cloud-summarization] Token usage hit configured threshold, throwing InputTokenLimitError to trigger external compaction", {
                      usedTokens: e.usedTokens,
                      maxTokens: e.maxTokens,
                      useProactiveSelfSummarization: t
                    }), t ? new cc() : new ac();
                  }
                }
                return await a(l);
              } catch (e) {
                const a = e instanceof cc,
                  c = Tu.isTokenLimitError(e),
                  p = bl(e);
                if (a || c || p) {
                  this.throwIfAbortedDuringSummarizationRetry(l);
                  const m = this.orchestrator.canUseSelfSummary({
                    tools: s,
                    extraT: o
                  });
                  Uce.info(l, p ? "[summarization-trigger] Hit image limit error, running blocking summarization in order to compress context" : a ? "[summarization-trigger] Hit configured summarization threshold, running blocking summarization in order to compress context" : "[summarization-trigger] Hit token limit error, running blocking summarization in order to compress context");
                  const h = !(!c && !p) || void 0,
                    f = {
                      backgroundSummarizationMode: Fe.WaitForCompletion,
                      currentInvocationId: t.lastStepInvocationId,
                      triggerReason: p ? "approaching_image_limit" : a ? "approaching_token_limit" : m ? "fallback_on_limit_error" : "input_token_limit_error",
                      resourceAccessor: this.resourceAccessor,
                      forceExternalModel: h,
                      tools: s,
                      extraT: o,
                      descriptionProps: i,
                      automationTriggerContext: u
                    };
                  await Hd(l, "preAgentSummarizationMs", async () => {
                    try {
                      await this.orchestrator.handleSummarization(l, t, r, this.interactionListener, this.config, n, f);
                    } catch (e) {
                      const s = m && Tu.isInputOrOutputTokenLimitError(e),
                        o = !0 === h && s;
                      if (!(o || !0 === this.config.featureFlags?.cloudAgentProactiveSelfSummarization && !0 !== h && s)) throw e;
                      Uce.info(l, o ? "[summarization-trigger] Adopted in-flight self-summary hit token limit, running the forced external summarization" : "[summarization-trigger] Self-summary hit token limit, falling back to external summarization"), await this.orchestrator.handleSummarization(l, t, r, this.interactionListener, this.config, n, {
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
            throw this.throwIfAbortedDuringSummarizationRetry(l), new Dle("summarization-retries", {
              cause: d
            });
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            Fce(c);
          }
        }
        throwIfAbortedDuringSummarizationRetry(e) {
          e.signal.aborted && !0 === this.config.stopSummarizationRetriesOnAbort?.() && (Uce.info(e, "[summarization-trigger] Step aborted; not retrying summarization", pne(e.signal.reason)), e.signal.throwIfAborted());
        }
        async runTurnLoop(e, t, r, n, s, o, i, a, c) {
          const l = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const u = Nce(l, (0, Ju.VI)(e.withName("runTurnLoop")), !1).ctx;
            await this.cancelPendingAgentResponseComparison(), this.responseComparisonPendingUiAttempted = !1, this.responseComparisonModelStepStarted = !1, this.responseComparisonWarmupsInTurn = 0, this.responseComparisonCandidate = void 0;
            const d = performance.now();
            let p = 0;
            const m = new fie(),
              h = gie(m)(t),
              f = h.getMessages().some(e => "assistant" === e.role),
              g = await Promise.all(r.todos.map(e => e.get(u))),
              y = g.length,
              w = g.some(e => e.status === ee.Vj.PENDING || e.status === ee.Vj.IN_PROGRESS),
              v = g.filter(e => e.status === ee.Vj.PENDING || e.status === ee.Vj.IN_PROGRESS).length;
            let _ = n,
              b = o,
              S = 0;
            const k = this.config.featureFlags?.cliReflectGeneralConfig?.stepsUntilForcedFollowUp ?? 10,
              x = this.config.featureFlags?.cliReflectGeneralConfig?.maxForcedFollowUpsPerTurn ?? -1,
              E = this.config.featureFlags?.cliReflectGeneralConfig?.forcedFollowUpMessage ?? "<system_reminder>You MUST now use the Reflect tool to reflect on your current progress</system_reminder>";
            let I = 0;
            const T = await n.userMessage.get(u);
            r.setMode(r.resolveTurnMode(T));
            const C = Math.min(this.config.maxSteps, this.config.clientMaxSteps ?? Number.POSITIVE_INFINITY);
            if (!Number.isFinite(C) || C <= 0) throw new Error("Max steps must be a finite number greater than 0");
            const P = new Yre();
            await this.maybeAdoptPendingSummary(u, r, t, a), this.markRestoredTokenDetailsStaleAfterCompaction(u, r, t);
            try {
              let e,
                n,
                o = _.steps.length,
                l = r.mode,
                g = "none";
              const T = {
                  retriesUsed: 0
                },
                A = {
                  repliesKept: 0
                };
              let R = 2;
              for (let d = 0; d < C && !u.signal.aborted; d++) try {
                const m = r.mode;
                if (void 0 !== l && void 0 !== m && m !== l) {
                  const e = r.generateModeChangeContent(this.config, a, l);
                  Uce.info(u, "Mode changed, adding nudge", {
                    previousMode: l,
                    newMode: m
                  }), e && (await t.appendMessages(Dt([{
                    role: "user",
                    content: e
                  }], r.getPrivacyMode()))), l = m;
                }
                new Set(r.readPaths);
                const {
                    hasToolCall: f,
                    responseMessages: y,
                    toolCallIdentityResolver: w
                  } = await this.executeStepWithMetrics(u, _, {
                    wrappedPromptExecutor: h,
                    rootPromptExecutor: t
                  }, r, s, b, i, a, P, c, g, T, A),
                  v = y.filter(e => "tool" === e.role).length;
                p += v;
                const M = Kce(y),
                  J = ple(y, w);
                J ? S = 0 : S += M, o = _.steps.length, await this.applyPostStepProcessing(u, _, t, r, f, y, c);
                const O = d === C - 1;
                let B = _,
                  D = !1,
                  q = "none",
                  N = !1,
                  F = b;
                const U = await this.conversationActionReceiver.peek(u);
                if ("asyncAskQuestionCompletionAction" === U?.action.case) {
                  Uce.info(u, "Found queued AsyncAskQuestionCompletionAction - processing immediately", {
                    originalToolCallId: U.action.value.originalToolCallId
                  }), await this.conversationActionReceiver.pop(u);
                  const e = U.action.value,
                    n = await ece(u, {
                      action: e,
                      stateHandler: r,
                      turn: _,
                      rootPromptExecutor: t,
                      resultFormat: "json-object"
                    });
                  if ("applied" === n.outcome) {
                    const t = (0, Vu.randomUUID)();
                    await this.interactionListener.sendUpdate(u, dne.toolCallStarted(n.recordedToolCallId, n.toolCall, t)), await this.interactionListener.sendUpdate(u, dne.toolCallCompleted(n.recordedToolCallId, n.toolCall, t)), Uce.info(u, "Injected async completion into current turn", {
                      originalToolCallId: e.originalToolCallId,
                      resultCase: e.result?.result.case
                    }), p += 1, D = !0, q = "asyncAskQuestionCompletion";
                  } else Uce.info(u, "Dropped queued async completion", {
                    originalToolCallId: e.originalToolCallId,
                    outcome: n.outcome
                  });
                }
                if (!O) {
                  const e = r.mode,
                    t = await this.consumeQueuedUserMessagesAndMaybeCreateNewTurns(u, r, _, b, c);
                  r.mode !== e && (l = r.mode), B = t.turn, D = D || t.hasQueuedMessages, t.hasQueuedMessages && (q = "consumeQueuedUserMessages"), N = t.hasQueuedMessages, F = t.mcpTools;
                }
                const L = !J && M > 0 && Math.floor((S - M) / k) < Math.floor(S / k);
                !O && !N && L && (-1 === x || I < x) && (await this.shouldInjectCliReflectGeneralFollowUp(u, r, _, s, F, i, a, P)) && (B = await this.createCliReflectGeneralFollowUpTurn(u, r, _, E, a, c), D = !0, q = "cliReflectGeneralFollowUp", I += 1, Uce.info(u, "Injected CLI reflect-general follow-up", {
                  assistantMessagesSinceLastReflectGeneral: S,
                  cliReflectGeneralFollowUpsSentInTurn: I,
                  cliReflectGeneralMaxFollowUpsPerTurn: x
                })), _ = B, b = F;
                const $ = !0 === this.config.isTurnEndRequested?.(),
                  j = !f && !D || O || $;
                if (!f && !D && R > 0 && !O && !0 === this.config.featureFlags?.enableAgentStoreConflictNotices && (await this.maybeInjectPreFinalConflictBarrier(u, t, r.getPrivacyMode()))) {
                  R -= 1, this.responseComparisonCandidate = void 0;
                  continue;
                }
                if (j ? (f || D) && (this.responseComparisonCandidate = void 0, await this.finalizePendingAgentResponseComparison(!1)) : this.responseComparisonCandidate = void 0, j) {
                  try {
                    e = dle(y);
                  } catch (t) {
                    Uce.error(u, "Failed to count final assistant message characters", t), e = void 0;
                  }
                  if (!1 !== this.config.featureFlags?.collectModelUxStats) {
                    let e;
                    try {
                      e = ule(y, {
                        replaceRe2js: !0 === this.config.featureFlags?.replaceRe2js
                      }), n = e?.stats;
                    } catch (e) {
                      Uce.error(u, "Failed to analyze final assistant message UX stats", e), n = void 0;
                    }
                    if (void 0 !== e) try {
                      xce(u, e.timings);
                    } catch (e) {
                      Uce.error(u, "Failed to record final assistant message UX stats duration", e);
                    }
                  }
                }
                if (g = q, j && null !== r.backgroundSummarizationPromiseInfo) {
                  const e = r.backgroundSummarizationPromiseInfo,
                    n = r.tokenDetails,
                    s = "self" === e.summarizerType,
                    o = Ge(n.usedTokens, n.maxTokens, this.config.backgroundSummarizationProps),
                    i = Lle(this.promptMessageReadCache.unwrap(t.getMessages())),
                    c = i >= jce,
                    l = o || c || nre(e),
                    d = c ? "approaching_image_limit" : s ? "self_summary_completed" : "threshold_met";
                  if (l) {
                    if (r.backgroundSummarizationHasCompleted) r.shouldSuppressSelfSummaryAfterInputLimitFailure(n.usedTokens) ? (Vse(u, e, "self_summary_suppressed_after_input_limit"), Uce.info(u, "[summarization-discard] At end of turn, suppressing completed self-summary persistence after input-limit failure", {
                      usedTokens: n.usedTokens,
                      selfSummaryInputLimitFailureTokenCount: r.selfSummaryInputLimitFailureTokenCount,
                      imageCountAtTurnEnd: i,
                      imageThreshold: jce,
                      shouldPersistForImageThreshold: c
                    })) : (Uce.info(u, "[summarization-persist] At end of turn, background summarization has completed and persistence threshold has been hit. Persisting summarization.", {
                      usedTokens: n.usedTokens,
                      maxTokens: n.maxTokens,
                      imageCountAtTurnEnd: i,
                      imageThreshold: jce,
                      shouldPersistForImageThreshold: c
                    }), await this.orchestrator.handleSummarization(u, r, t, this.interactionListener, this.config, a, {
                      backgroundSummarizationMode: Fe.BackgroundAndPersistIfCompleted,
                      currentInvocationId: r.lastStepInvocationId,
                      isToolCall: p > 0,
                      triggerReason: d,
                      resourceAccessor: this.resourceAccessor
                    }));else {
                      const s = Gce(n.maxTokens),
                        o = zce(n),
                        l = c;
                      o || l ? (Uce.info(u, l ? "[summarization-persist] At end of turn, blocking on background summarization before persistence because image count reached threshold" : "[summarization-persist] At end of turn, blocking on background summarization because token usage significantly exceeds max tokens", {
                        usedTokens: n.usedTokens,
                        maxTokens: n.maxTokens,
                        overageThreshold: s,
                        imageCountAtTurnEnd: i,
                        imageThreshold: jce,
                        blockedForImageThreshold: l,
                        blockedForTokenOverage: o
                      }), await this.orchestrator.handleSummarization(u, r, t, this.interactionListener, this.config, a, {
                        backgroundSummarizationMode: Fe.WaitForCompletion,
                        currentInvocationId: r.lastStepInvocationId,
                        isToolCall: p > 0,
                        triggerReason: l ? "approaching_image_limit" : "significantly_over_token_limit",
                        resourceAccessor: this.resourceAccessor
                      })) : (Vse(u, e, "generation_running_at_turn_end"), Uce.info(u, "[summarization-discard] At end of turn, persistence threshold is met, but we are discarding background summarization as it has not completed", {
                        usedTokens: n.usedTokens,
                        maxTokens: n.maxTokens,
                        imageCountAtTurnEnd: i,
                        imageThreshold: jce,
                        shouldPersistForImageThreshold: c
                      }), cie.increment(u, 1, {
                        reason: "not_completed",
                        model: e.modelId
                      }));
                    }
                  } else if (s) Vse(u, e, "persistence_threshold_not_met"), Uce.info(u, "[summarization-discard] At end of turn, discarding self-summary as persistence threshold is not met", {
                    usedTokens: n.usedTokens,
                    maxTokens: n.maxTokens,
                    imageCountAtTurnEnd: i,
                    imageThreshold: jce,
                    shouldPersistForImageThreshold: c,
                    backgroundSummarizationHasCompleted: r.backgroundSummarizationHasCompleted
                  }), cie.increment(u, 1, {
                    reason: "self_summary_persist_threshold_not_met",
                    model: e.modelId
                  });else {
                    Uce.info(u, "[summarization-discard] At end of turn, we are discarding background summarization as persistence threshold is not met", {
                      usedTokens: n.usedTokens,
                      maxTokens: n.maxTokens,
                      imageCountAtTurnEnd: i,
                      imageThreshold: jce,
                      shouldPersistForImageThreshold: c,
                      backgroundSummarizationConfig: this.config.backgroundSummarizationProps,
                      backgroundSummarizationHasCompleted: r.backgroundSummarizationHasCompleted
                    });
                    const t = r.backgroundSummarizationHasCompleted,
                      s = $e(n.maxTokens, this.config.backgroundSummarizationProps);
                    let o = t ? "threshold_not_met_completed" : "threshold_not_met_not_completed";
                    const a = void 0 !== s && n.usedTokens < .6 * s;
                    a && (o = "incorrectly_triggered_summarization"), Vse(u, e, a ? "incorrectly_triggered" : "persistence_threshold_not_met"), cie.increment(u, 1, {
                      reason: o,
                      model: e.modelId
                    });
                  }
                }
                if (j && null !== r.backgroundSummarizationPromiseInfo) {
                  const e = r.backgroundSummarizationPromiseInfo,
                    t = r.messagesUndergoingSummarization;
                  "live_generation" === e.kind && null !== t && void 0 !== this.config.conversationId && this.config.pendingSummaryStore?.reparkPendingGeneration?.({
                    conversationId: this.config.conversationId,
                    promiseInfo: e,
                    messagesSummarized: t
                  }), r.backgroundSummarizationCancellationToken && (r.backgroundSummarizationCancellationToken.cancelled = !0, r.backgroundSummarizationCancellationToken.onCancelled?.()), Wce(e.promise, e.modelId, u.get(pe._O));
                }
                !j || f || D || (await this.finalizePendingAgentResponseComparison(!0));
                const G = await r.turns.at(-1)?.get(u);
                if (G instanceof Hre) {
                  const e = await G.steps.at(-1)?.get(u);
                  if ("toolCall" === e?.message.case && "createPlanToolCall" === e.message.value.tool.case && "success" === e.message.value.tool.value.result?.result?.case) {
                    Uce.info(u, "Plan created, breaking out of turn loop"), this.responseComparisonCandidate = void 0, await this.cancelPendingAgentResponseComparison();
                    break;
                  }
                }
                if ($) {
                  Uce.info(u, "Host requested turn end after this step");
                  break;
                }
                if (!f && !D) break;
                if (!this.config.doNotFailOnMaxSteps && O) throw new qle(C);
              } finally {
                hle.increment(u, 1, {});
              }
              try {
                const e = await Promise.all(r.todos.map(e => e.get(u))),
                  t = e.filter(e => e.status === ee.Vj.PENDING || e.status === ee.Vj.IN_PROGRESS).length;
                t > 0 && (Ele.increment(u, t), Uce.info(u, "Turn ended with unfinished todos", {
                  unfinishedTodoCount: t
                }));
                const n = Ep(u),
                  s = e.length;
                if (n.trackUnfinishedTodos(u, {
                  unfinishedTodoCount: t
                }), s > y) {
                  const e = s - y;
                  n.trackUnfinishedTodosWhenCreatedTodos(u, {
                    unfinishedTodoCount: t,
                    createdTodoCount: e
                  });
                }
                w && n.trackUnfinishedTodosWhenHadUnfinishedTodosAtStart(u, {
                  unfinishedTodosAtEnd: t,
                  unfinishedTodosAtStart: v
                });
              } catch (e) {
                Uce.error(u, "Failed to track unfinished todos metric", e);
              }
              const M = performance.now() - d;
              if (vle.histogram(u, M), _le.increment(u, 1, {
                outcome: "success",
                error_class: "none",
                newConversation: f ? "false" : "true",
                isauto: Qd(u) ? "true" : "false",
                ispremium: Xd(u) ? "true" : "false",
                isanysphereteam: Zd(u) ? "true" : "false",
                isuserapikey: ep(u) ? "true" : "false",
                issubagent: rp(u) ? "true" : "false",
                autoroutingreason: sp(u)
              }), void 0 !== e) try {
                Sle.histogram(u, e);
              } catch (e) {
                Uce.error(u, "Failed to record final assistant message character metric", e);
              }
              if (void 0 !== n) try {
                for (const e of Qce) kle.histogram(u, n[e], {
                  stat: e
                });
              } catch (e) {
                Uce.error(u, "Failed to record final assistant message UX stats metric", e);
              }
              await this.interactionListener.sendUpdate(u, dne.stepCompleted(r.getPrivacyMode(), _.steps.length, Math.round(M)));
              const J = this.config.featureFlags?.getFeedbackRequestDetails;
              if (void 0 !== J && !rp(u)) {
                const e = yd(u);
                void 0 !== e && this.interactionListener.enqueuePostTurnEndedWork?.(async () => {
                  try {
                    if (!f) return;
                    const t = await J({
                      canonicalModelName: this.config.canonicalModelName
                    });
                    if (void 0 === t) return;
                    await this.interactionListener.sendUpdate(u, dne.feedbackRequest(e, this.config.canonicalModelName, r.getPrivacyMode(), t.categories, t.categoryGroups ?? [], {
                      title: t.title,
                      negativeTitle: t.negativeTitle,
                      commentPlaceholder: t.commentPlaceholder
                    }));
                  } catch (e) {
                    Uce.error(u, "Failed to emit feedback request", e);
                  }
                });
              }
              ble.histogram(u, p, {
                outcome: "success",
                ...Rd(u),
                ...Md(u),
                "user.is_dev": tp(u) ? "true" : "false"
              });
              const O = this.config.modelId ?? "unknown";
              xle.histogram(u, p, {
                model: O,
                hasFailedToolCalls: m.hasFailedToolCalls(),
                hasUnexpectedToolCallErrors: m.hasUnexpectedToolCallErrors(),
                success: "true",
                errorName: "none"
              });
              Ep(u).trackNumberOfToolCalls(u, {
                numberOfToolCalls: p,
                numberOfFailedToolCalls: m.getFailedToolCallCount(),
                numberOfUnexpectedToolCallErrors: m.getUnexpectedToolCallErrorCount(),
                success: !0
              });
            } catch (e) {
              await this.cancelPendingAgentResponseComparison();
              const t = performance.now() - d;
              let n = "error";
              u.signal.aborted && (n = "aborted");
              const s = function (e) {
                  return e.get(kae);
                }(u),
                o = {
                  outcome: n,
                  error_class: "error" === n ? Nle(e) : "none",
                  newConversation: f ? "false" : "true",
                  isauto: Qd(u) ? "true" : "false",
                  ispremium: Xd(u) ? "true" : "false",
                  isanysphereteam: Zd(u) ? "true" : "false",
                  isuserapikey: ep(u) ? "true" : "false",
                  issubagent: rp(u) ? "true" : "false",
                  autoroutingreason: sp(u)
                };
              s.book(() => {
                vle.histogram(u, t), _le.increment(u, 1, o);
              });
              const i = {
                  outcome: n,
                  ...Rd(u),
                  ...Md(u),
                  "user.is_dev": tp(u) ? "true" : "false"
                },
                a = this.config.modelId ?? "unknown",
                c = e instanceof Error ? function (e) {
                  return Ane(e) ?? Pne(e.name) ?? "Error";
                }(e) : "unknown",
                l = {
                  model: a,
                  hasFailedToolCalls: m.hasFailedToolCalls(),
                  hasUnexpectedToolCallErrors: m.hasUnexpectedToolCallErrors(),
                  success: "false",
                  errorName: c
                },
                h = {
                  numberOfToolCalls: p,
                  numberOfFailedToolCalls: m.getFailedToolCallCount(),
                  numberOfUnexpectedToolCallErrors: m.getUnexpectedToolCallErrorCount(),
                  success: !1
                };
              throw s.book(() => {
                ble.histogram(u, p, i), xle.histogram(u, p, l), Ep(u).trackNumberOfToolCalls(u, h);
              }), await this.interactionListener.sendUpdate(u, dne.stepCompleted(r.getPrivacyMode(), _.steps.length, Math.round(t))), e;
            }
          } catch (e) {
            l.error = e, l.hasError = !0;
          } finally {
            Fce(l);
          }
        }
        async consumeQueuedUserMessagesAndMaybeCreateNewTurns(e, t, r, n, s) {
          let o = r,
            i = !1,
            a = n;
          for (;;) {
            const r = await this.conversationActionReceiver.peek(e);
            if ("asyncAskQuestionCompletionAction" === r?.action.case) {
              Uce.warn(e, "Found AsyncAskQuestionCompletionAction in queue handler - should have been handled by inline handler", {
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
            if (p && void 0 !== l || Uce.info(e, "Queued user message consumption decision", {
              queuedMessageId: c.messageId,
              currentTurnMessageId: d.messageId,
              decision: p ? "new_turn_created" : "already_has_turn",
              missingQueuedRequestContext: void 0 === l,
              immediatelyUpdateStateOnNewTurn: this.config.immediatelyUpdateStateOnNewTurn,
              fireAndForgetCheckpoints: this.config.fireAndForgetCheckpoints
            }), p) {
              try {
                Kre(c);
                const r = i$(c, Xe.UNSAFE_ALWAYS_ALLOWED);
                u && (r.turnSteer = !0), await this.interactionListener.sendUpdate(e, dne.userMessageAppended(u ? o$(r, t.getPrivacyMode()) : c)), o = await t.createAgentTurn(e, r, l ? xM(l, Xe.UNSAFE_ALWAYS_ALLOWED) : new cM.bb(), this.config, this.resourceAccessor), t.setMode(t.resolveTurnMode(r));
              } catch (e) {
                throw u && this.conversationActionReceiver.failConsumedInjectionDelivery?.(), e;
              }
              if (i = !0, this.config.immediatelyUpdateStateOnNewTurn) if (this.config.fireAndForgetCheckpoints) t.computeNewStructure(e).then(async t => {
                s && (await s(e, t));
              }).catch(t => {
                Uce.error(e, "Failed to persist checkpoint after creating queued turn", {
                  error: t
                });
              });else {
                const r = await t.computeNewStructure(e);
                s && (await s(e, r));
              }
            }
            u || (await this.conversationActionReceiver.pop(e));
            const m = l?.tools?.map(e => jx(e, Xe.UNSAFE_ALWAYS_ALLOWED)) ?? [];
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