class hie {
        constructor(e, t, r, n) {
          this.externalSummarizer = e, this.selfSummarizerFactory = t, this.backgroundSummarizationProps = r, this.canUseSelfSummaryNow = n, this.compactionSegmentWrites = Promise.resolve();
        }
        async flushCompactionSegmentWrites(e = 5e3) {
          await (0, Ec.wj)(this.compactionSegmentWrites, e).catch(() => {});
        }
        shouldStartBackgroundSummarization(e, t, r) {
          const n = void 0 !== r ? zu(r) : void 0;
          if (void 0 !== r && void 0 !== n && e.usedTokens >= n) return tie.info(r, "[summarization] using eval override for max tokens before summarization", {
            evalMaxTokensBeforeSummarization: n,
            usedTokens: e.usedTokens,
            maxTokens: e.maxTokens
          }), !0;
          const s = this.backgroundSummarizationProps && je(e.usedTokens, e.maxTokens, this.backgroundSummarizationProps),
            o = this.selfSummarizerFactory && (this.canUseSelfSummaryNow?.() ?? !0) && function (e, t, r, n) {
              const s = void 0 !== t?.usedTokens && Number.isFinite(t.usedTokens) && t.usedTokens > 0 ? t.usedTokens : Xp(e, {
                  includeNonTextContent: !0
                }),
                o = void 0 !== r ? Hu(r) : void 0;
              void 0 !== o && void 0 !== r && Zp.info(r, "[self-summary] using eval override token limit", {
                evalOverrideLimit: o,
                configTokenLimit: n
              });
              const i = void 0 !== t?.maxTokens && t.maxTokens > 0 ? Math.floor(.9 * t.maxTokens) : void 0,
                a = o ?? n ?? i;
              return void 0 !== a && s >= a;
            }(t, e, r);
          return !!s || !!o;
        }
        canUseSelfSummary(e) {
          return void 0 !== this.selfSummarizerFactory && (this.canUseSelfSummaryNow?.() ?? !0) && void 0 !== e.tools && void 0 !== e.extraT;
        }
        getSummarizer(e, t, r, n) {
          return n.forceExternalModel ? (r.onExternalSummarizationStart?.(), this.externalSummarizer) : this.canUseSelfSummary(n) ? this.selfSummarizerFactory(e, t, n.tools, n.extraT, n.descriptionProps) : (r.onExternalSummarizationStart?.(), this.externalSummarizer);
        }
        async handleSummarization(e, t, r, n, s, o, i) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const u = Zoe(a, (0, Ju.VI)(e.withName("handleSummarization")), !1).ctx,
              d = () => i.launchTokenDetails ?? t.tokenDetails,
              {
                lastMode: p,
                isRootProject: m
              } = await aX(u, t);
            if (i.backgroundSummarizationMode === Fe.Background && !1 === i.canStartBackgroundSummary?.()) return;
            m && (t.isRootProjectConversation = !0);
            const h = vee(t.resolveStepMode({
                mode: p
              }), s, o, void 0, {
                isUserTurn: !1
              }),
              f = t.isRootProjectConversation ? function (e = {}) {
                const t = Yee(e);
                return void 0 === t ? void 0 : `${t}\n\nAfter compaction, do not follow any first-turn or "send two messages and stop" guidance in the Project prompt; continue the in-progress work.`;
              }({
                promptText: s.projectPromptTextGenerator?.(),
                guidanceText: s.projectPromptGuidanceGenerator?.(),
                sendMessageToolName: hH(t) ? t.getProjectSendMessageToolName() : void 0,
                coordinatorToolsEnabled: !0 === s.featureFlags?.cloudCoordinatorToolsEnabled,
                coordinatorProgressEnabled: !0 === s.featureFlags?.cloudCoordinatorProgressEnabled,
                coordinatorSteerFollowupsEnabled: !0 === s.featureFlags?.cloudCoordinatorSteerFollowupsEnabled,
                coordinatorPlacementConsentEnabled: !0 === s.featureFlags?.cloudCoordinatorPlacementConsentEnabled,
                coordinatorCrossEnvironmentPlacementEnabled: !0 === s.featureFlags?.cloudCoordinatorCrossEnvironmentPlacementEnabled,
                coordinatorRepoPlacementEnabled: !0 === s.featureFlags?.cloudCoordinatorRepoPlacementEnabled,
                coordinatorAskQuestionEnabled: !1 !== s.featureFlags?.cloudCoordinatorAskQuestionEnabled,
                agentChatLinksEnabled: !1 !== s.featureFlags?.enableAgentChatLinks,
                workerFileLinksEnabled: !0 === s.featureFlags?.projectCoordinatorWorkerFileLinks
              }) : void 0,
              g = void 0 !== f ? `<system_reminder>\n${f}\n</system_reminder>` : void 0,
              y = r.getMessages();
            if (!y.find(e => "system" === e.role)) throw tie.warn(u, "Compaction skipped due to missing system message", {
              summarization: {
                allMessagesCount: y.length
              }
            }), new Error("No system prompt found");
            const {
                messagesForSummarization: w
              } = ql(y),
              v = this.getSummarizer(t, n, s, i);
            let _ = v.getMetricsModelLabel(),
              b = {
                summarizationMode: i.backgroundSummarizationMode,
                triggerReason: i.triggerReason,
                model: _
              };
            const S = i.fullSummarization ? "v5NalFull" : "v5NalPartial",
              k = i.triggerReason;
            let x = !0 !== i.forceExternalModel && this.canUseSelfSummary(i) ? "self" : "external";
            const E = CV(s.selfSummaryConfig),
              I = "external" === x || "anthropic-explicit" === E || "openai-compact" === E;
            let T = y;
            if (i.backgroundSummarizationMode === Fe.Background && !0 !== i.fullSummarization && I && void 0 !== i.settledMessageCount && i.settledMessageCount < y.length) {
              const e = y.slice(0, i.settledMessageCount);
              e.some(e => "system" === e.role) && (T = e);
            }
            let C = !1;
            if (null !== t.backgroundSummarizationPromiseInfo && null !== t.messagesUndergoingSummarization) {
              const e = t.messagesUndergoingSummarization;
              e.every((e, t) => {
                return r = e, void 0 !== (n = y[t]) && (r === n || r.role === n.role && vte(Bt(r, Xe.UNSAFE_ALWAYS_ALLOWED)) === vte(Bt(n, Xe.UNSAFE_ALWAYS_ALLOWED)));
                var r, n;
              }) ? (_ = t.backgroundSummarizationPromiseInfo.modelId, x = t.backgroundSummarizationPromiseInfo.summarizerType, b = {
                ...b,
                model: _
              }, tie.info(u, "Summarization with valid prefix is already underway.", {
                summarization: {
                  ...b,
                  messagesInCurrentSummarizeRequestCount: w.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), C = !0) : (tie.info(u, "Summarization prefix invalid. Clearing in-progress state.", {
                summarization: {
                  ...b,
                  messagesInCurrentSummarizeRequestCount: w.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), i.backgroundSummarizationMode === Fe.BackgroundAndPersistIfCompleted && tie.warn(u, "Clearing state in mode BackgroundAndPersistIfCompleted", {
                summarization: {
                  ...b,
                  messagesInCurrentSummarizeRequestCount: w.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), cie.increment(u, 1, {
                reason: "prefix_invalid",
                model: t.backgroundSummarizationPromiseInfo.modelId
              }), Qse(u, t.backgroundSummarizationPromiseInfo, "prefix_invalid"), t.clearBackgroundSummarizationState());
            }
            if (!C) {
              if (i.backgroundSummarizationMode === Fe.WaitForCompletionIfStarted) return void tie.info(u, "No in-flight background summarization in WaitForCompletionIfStarted mode. Returning without starting one.", {
                summarization: {
                  ...b,
                  messagesInCurrentSummarizeRequestCount: w.length
                }
              });
              i.backgroundSummarizationMode === Fe.BackgroundAndPersistIfCompleted && tie.warn(u, "Starting summarization in BackgroundAndPersistIfCompleted mode which should only be called for a completed summarization", {
                summarization: {
                  ...b,
                  messagesInCurrentSummarizeRequestCount: w.length
                }
              });
              const e = {
                  cancelled: !1
                },
                r = () => {
                  e.cancelled || (e.cancelled = !0, e.onCancelled?.());
                };
              u.signal.addEventListener("abort", r, {
                once: !0
              }), u.canceled && r();
              const n = function (e) {
                return {
                  summaryLifecycleId: crypto.randomUUID(),
                  summarizationModelId: e.summarizationModelId,
                  mainModelId: e.mainModelId,
                  summarizerType: e.summarizerType,
                  emittedDeferrals: new Set(),
                  status: "created"
                };
              }({
                summarizationModelId: _,
                mainModelId: s.modelId,
                summarizerType: x
              });
              !function (e, t) {
                const r = Hse(t);
                void 0 !== r && "created" === r.status && (r.status = "started", Ep(e).trackSummaryLifecycle(e, {
                  ...Wse(r),
                  phase: "started"
                }));
              }(u, n);
              const a = i.backgroundSummarizationMode === Fe.Background ? s.pendingSummaryStore?.detachedGenerationTimeoutMs : void 0,
                [c, l] = void 0 === a ? [u, void 0] : u.withDetached().withTimeoutAndCancel(a),
                p = (async () => {
                  const a = performance.now();
                  try {
                    tie.info(u, "Starting new background summarization", {
                      summarization: {
                        ...b,
                        messagesToSummarizeCount: w.length,
                        settledMessagesCount: T.length,
                        allMessagesCount: y.length,
                        summarizerModel: _,
                        summarizationMode: i.backgroundSummarizationMode,
                        triggerReason: i.triggerReason
                      }
                    }), aie.increment(u, 1, {
                      model: _
                    });
                    const r = Promise.all(t.todos.map(e => e.get(u))),
                      l = s.getActiveSubscriptionsSummaryBlock,
                      [p, m] = void 0 === l ? [await r, void 0] : await Promise.all([r, rie(u, l)]),
                      f = function (e) {
                        if (0 === e.length) return;
                        return Yoe(e.map(e => Pv(e, Xe.UNSAFE_ALWAYS_ALLOWED))).map(e => `- **${Voe(e.status).toUpperCase()}**: ${e.content} (id: ${e.id})`).join("\n");
                      }(p),
                      E = await v.summarize(c, T, {
                        privacyMode: t.getPrivacyMode(),
                        fullSummarization: i.fullSummarization,
                        currentPlan: i.currentPlan,
                        modePrompt: h,
                        projectRootPrompt: g,
                        agentTranscriptsFolder: mie(s, o),
                        conversationId: s.conversationId,
                        subagentId: s.subagentId,
                        automationTriggerContext: i.automationTriggerContext,
                        activeSubscriptionsContext: m,
                        todoContent: f,
                        customModeSkillBlock: !0 === s.featureFlags?.dropCustomPromptContext || 0 === t.durableSkillBlocks.length ? void 0 : t.durableSkillBlocks.join("\n\n"),
                        backgroundSummarizationMode: i.backgroundSummarizationMode,
                        triggerReason: i.triggerReason,
                        enableRetryOutputTokenLimit: i.backgroundSummarizationMode === Fe.WaitForCompletion || void 0,
                        cancellationToken: e,
                        contextWindowTokens: d().maxTokens
                      }),
                      I = performance.now() - a;
                    return oie.histogram(u, I, {
                      strategy: S,
                      triggerReason: k,
                      model: _,
                      summarizerType: x,
                      outcome: "success"
                    }), function (e, t, r) {
                      const n = Hse(t);
                      void 0 !== n && "started" === n.status && (n.status = "completed", Ep(e).trackSummaryLifecycle(e, {
                        ...Wse(n),
                        phase: "completed",
                        outcome: r
                      }));
                    }(u, n, !0 === E.hadError ? "fallback" : "generated"), t.setBackgroundSummarizationHasCompleted(I), tie.info(u, "Background summarization completed", {
                      summarization: {
                        ...b,
                        messagesToSummarizeCount: w.length
                      }
                    }), E;
                  } catch (e) {
                    const r = performance.now() - a,
                      s = kl(e, {
                        transientRetryDelayMs: 0
                      }).errorType;
                    throw oie.histogram(u, r, {
                      strategy: S,
                      triggerReason: k,
                      model: _,
                      summarizerType: x,
                      outcome: "error"
                    }), tie.error(u, "Background summarization failed, clearing state", e, {
                      summarization: {
                        ...b
                      }
                    }), "self" !== x || "InputTokenLimitError" !== s && "InputTooLargeError" !== s && "OutputTokensLimitExceededError" !== s || t.setSelfSummaryInputLimitFailureTokenCount(d().usedTokens), Qse(u, n, "generation_failed"), t.clearBackgroundSummarizationState(), e;
                  } finally {
                    u.signal.removeEventListener("abort", r), l?.();
                  }
                })();
              p.catch(() => {});
              const m = {
                kind: "live_generation",
                promise: p,
                modelId: _,
                summarizerType: x,
                startInvocationId: i.currentInvocationId,
                startUsedTokens: d().usedTokens,
                startMaxTokens: d().maxTokens,
                triggerReason: i.triggerReason,
                lifecycle: n
              };
              t.setBackgroundSummarizationState(m, T, e), void 0 !== s.pendingSummaryStore && void 0 !== s.conversationId && (Soe({
                ctx: u,
                store: s.pendingSummaryStore,
                conversationId: s.conversationId,
                privacyMode: t.getPrivacyMode(),
                summarizationPromise: p,
                cancellationToken: e,
                messagesSummarized: T,
                modelId: _,
                summarizerType: x,
                startInvocationId: i.currentInvocationId,
                startUsedTokens: d().usedTokens,
                startMaxTokens: d().maxTokens,
                usedTokensThresholdToStartBackgroundSummarization: s.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                usedTokensThresholdToPersistBackgroundSummarization: s.backgroundSummarizationProps.usedTokensThresholdToPersistBackgroundSummarization,
                triggerReason: i.triggerReason,
                summaryLifecycleId: n.summaryLifecycleId,
                logFields: b
              }), s.pendingSummaryStore.trackPendingGeneration?.({
                conversationId: s.conversationId,
                promiseInfo: m,
                messagesSummarized: T
              }));
            }
            switch (i.backgroundSummarizationMode) {
              case Fe.Background:
                return void tie.info(u, "Background summarization in progress in Background mode. Returning without awaiting completion.", {
                  summarization: b
                });
              case Fe.BackgroundAndPersistIfCompleted:
                if (!t.backgroundSummarizationHasCompleted) return void tie.info(u, "Background summarization is not completed yet in BackgroundAndPersistIfCompleted mode. REturning without awaiting completion.", {
                  summarization: b
                });
                tie.info(u, "Background summarization has completed in BackgroundAndPersistIfCompleted mode. Going to persist summary.", {
                  summarization: b
                });
                break;
              case Fe.WaitForCompletion:
                t.backgroundSummarizationHasCompleted ? tie.info(u, "Background summarization has completed in WaitForCompletion mode. Going to persist summary.", {
                  summarization: b
                }) : tie.info(u, "Background summarization is not completed in WaitForCompletion mode. Going to wait for completion and then persist summary.", {
                  summarization: b
                });
                break;
              case Fe.WaitForCompletionIfStarted:
                t.backgroundSummarizationHasCompleted ? tie.info(u, "In-flight background summarization has completed in WaitForCompletionIfStarted mode. Going to persist summary.", {
                  summarization: b
                }) : tie.info(u, "In-flight background summarization is not completed in WaitForCompletionIfStarted mode. Going to wait for completion and then persist summary.", {
                  summarization: b
                });
                break;
              default:
                i.backgroundSummarizationMode;
                throw new Error(`Unknown background summarization mode: ${i.backgroundSummarizationMode}`);
            }
            const {
                contextWindowSize: P,
                contextTokens: A,
                contextUsagePercent: R
              } = function (e) {
                const t = e.maxTokens,
                  r = e.usedTokens;
                return {
                  contextWindowSize: t,
                  contextTokens: r,
                  contextUsagePercent: t > 0 ? r / t * 100 : 0
                };
              }(t.tokenDetails),
              M = 0 === t.summaryArchives.length && 0 === t.selfSummaryCount,
              J = "force_option" === i.triggerReason || "force_dev_testing" === i.triggerReason ? "manual" : "auto";
            let O;
            if (s.enableExecuteHookExec && GG(o.hooksConfig?.configuredSteps, "preCompact")) try {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const t = Zoe(e, (0, Ju.VI)(u.withName("agent.lifecycleHook.preCompact")), !1).ctx,
                  r = i.resourceAccessor.get(DG.bob);
                if (r) {
                  const e = new FG.Mq({
                      request: new FG.Kw({
                        request: {
                          case: "preCompact",
                          value: new UG.Ks({
                            trigger: J,
                            contextUsagePercent: R,
                            contextTokens: BigInt(A),
                            contextWindowSize: BigInt(P),
                            messageCount: y.length,
                            messagesToCompact: w.length,
                            isFirstCompaction: M,
                            conversationId: bd(u) ?? void 0,
                            generationId: yd(u) ?? void 0,
                            model: _
                          })
                        }
                      })
                    }),
                    n = await r.execute(t, e);
                  if ("preCompact" === n.response?.response.case) {
                    const e = n.response.response.value.userMessage;
                    e && (O = e, tie.info(t, "[summarization] preCompact hook message", {
                      summarization: {
                        userMessage: O
                      }
                    }));
                  }
                }
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                eie(e);
              }
            } catch (e) {
              tie.warn(u, "[summarization] preCompact hook execution failed", {
                summarization: {
                  error: e
                }
              });
            }
            let B = !1;
            try {
              i.backgroundSummarizationMode !== Fe.WaitForCompletion && i.backgroundSummarizationMode !== Fe.WaitForCompletionIfStarted && i.backgroundSummarizationMode !== Fe.BackgroundAndPersistIfCompleted || (await n.sendUpdate(u, dne.summaryStarted(Vc.Y.UNSPECIFIED)));
              const e = performance.now(),
                a = t.messagesUndergoingSummarization,
                d = t.backgroundSummarizationPromiseInfo;
              if (null === a || null === d) return B = !0, void tie.warn(u, "Background summarization state cleared during handleSummarization; skipping", {
                summarization: b
              });
              const p = d.modelId,
                m = await d.promise,
                {
                  messagesActuallySummarized: h,
                  newSummaryMessage: f,
                  preservedOriginalTailMessages: g,
                  rawSummary: v,
                  summary: E,
                  fullReplacementMessages: I,
                  compactionSegmentsDir: T,
                  onPersisted: C
                } = m,
                P = performance.now() - e,
                A = !0 === m.errorKind?.toLowerCase()?.includes("abort"),
                R = m.hadError && u.canceled,
                M = A || R || "Cancelled" === m.errorKind;
              if (!1 !== this.backgroundSummarizationProps?.discardOnError && m.hadError && (i.backgroundSummarizationMode !== Fe.WaitForCompletion && i.backgroundSummarizationMode !== Fe.WaitForCompletionIfStarted || A || R)) return B = !0, t.clearBackgroundSummarizationState(), cie.increment(u, 1, {
                reason: A || R ? "abort_error" : "summarization_error",
                model: p
              }), Qse(u, d, M ? "candidate_aborted" : "candidate_error"), void tie.warn(u, "Discarding background summarization due to generation error", {
                summarization: {
                  ...b,
                  errorKind: m.errorKind ?? "unknown",
                  runWasCancelled: R
                }
              });
              if (!0 === m.isPlaceholder) {
                B = !0, t.clearBackgroundSummarizationState(), cie.increment(u, 1, {
                  reason: M ? "abort_error" : "placeholder_summary",
                  model: p
                }), Qse(u, d, M ? "candidate_aborted" : "candidate_error");
                const e = m.errorKind ?? "unknown",
                  r = {
                    summarization: {
                      ...b,
                      errorKind: e,
                      summarizationMode: i.backgroundSummarizationMode
                    }
                  };
                if (M ? tie.warn(u, "Discarding a placeholder summary from an aborted summarization", r) : tie.error(u, "Refusing to persist a placeholder summary; keeping the pre-summary context", r), !M && (i.backgroundSummarizationMode === Fe.WaitForCompletion || i.backgroundSummarizationMode === Fe.WaitForCompletionIfStarted)) throw new ll({
                  errorKind: e,
                  summarizerModelId: p,
                  cause: v.rateLimitError
                });
                return;
              }
              const J = Ste(t.getPrivacyMode()),
                O = w.length - h.length;
              O < 0 && tie.warn(u, "Clamping negative windowTail during compaction", {
                summarization: {
                  messagesForSummarizationCount: w.length,
                  messagesActuallySummarizedCount: h.length,
                  rawWindowTail: O
                }
              }), t.pushSummaryArchive((c = t.getPrivacyMode(), l = {
                summarizedMessages: await Promise.all(h.filter(e => !e.providerOptions?.cursor?.isSummary).map(async e => {
                  const r = J.serialize(e),
                    n = await de(r);
                  return await t.getBlobStore().setBlob(u, n, r), n;
                })),
                summary: E.summary,
                summaryMessage: await (async () => {
                  const e = J.serialize(f),
                    r = await de(e);
                  return await t.getBlobStore().setBlob(u, r, e), r;
                })(),
                windowTail: Math.max(0, O)
              }, {
                summarizedMessages: [],
                summary: bt("", Ye.CODE, "summary", c),
                windowTail: 0,
                summaryMessage: new Uint8Array(),
                ...l,
                _privacyMode: c
              }));
              const D = t.backgroundSummarizationGenerationDurationMs;
              t.clearBackgroundSummarizationState(), t.tokenDetailsStaleAfterSummarization = !0;
              const q = void 0 !== s.getNamedAgentSelfDocument ? await async function (e, t, r, n) {
                let s;
                try {
                  s = await r();
                } catch (r) {
                  return Xse.warn(e, "[self-document] refresh load failed; keeping stale copy", {
                    error: r
                  }), t;
                }
                let o = !1,
                  i = !1;
                const a = t.map(e => {
                  if (o || "user" !== e.role) return e;
                  const t = Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED);
                  if ("user" !== t.role) return e;
                  const r = t.content;
                  if ("string" == typeof r) {
                    const a = ooe(r, s);
                    return void 0 === a ? e : (o = !0, a === r ? e : (i = !0, Ot({
                      ...t,
                      content: a
                    }, n)));
                  }
                  let a = !1;
                  const c = r.map(e => {
                    if (o || "text" !== e.type) return e;
                    const t = ooe(e.text, s);
                    return void 0 === t ? e : (o = !0, t === e.text ? e : (a = !0, {
                      ...e,
                      text: t
                    }));
                  });
                  return a ? (i = !0, Ot({
                    ...t,
                    content: c
                  }, n)) : e;
                });
                return i ? a : t;
              }(u, I, s.getNamedAgentSelfDocument, t.getPrivacyMode()) : I;
              r.clearMessages(), r.appendMessages(q);
              const N = y.slice(a.length);
              r.appendMessages(N), t.messageCountAtLastCompaction = r.getMessages().length, t.retainCompletedAskQuestionReceipts(function (e) {
                const t = new Set();
                for (const r of e) if ("assistant" === r.role && Array.isArray(r.content)) for (const e of r.content) {
                  if ("tool-call" !== e.type || !xoe(e.toolName)) continue;
                  const r = koe(e.args) ?? e.toolCallId;
                  r.length > 0 && t.add(r);
                }
                return t;
              }(r.getMessages()));
              const F = Xp(q) + Xp(N),
                U = _,
                L = nie(N);
              if (tie.info(u, "Persisted completed summarization", {
                summarization: {
                  ...b,
                  messagesSummarizedCount: a.length,
                  messagesNotSummarizedCount: N.length,
                  additionalMessagesUserCount: L.userMessages,
                  additionalMessagesSystemCount: L.systemMessages,
                  additionalMessagesAssistantCount: L.assistantMessages,
                  additionalMessagesToolMessageCount: L.toolMessages,
                  additionalMessagesToolCallCount: L.toolCalls,
                  persistedEstimatedTokens: F,
                  hadError: !0 === m.hadError,
                  errorKind: !0 === m.hadError ? m.errorKind ?? "unknown" : "none",
                  model: U
                }
              }), lie.increment(u, 1, {
                hadError: !0 === m.hadError ? "true" : "false",
                errorKind: !0 === m.hadError ? m.errorKind ?? "unknown" : "none",
                model: p
              }), die.histogram(u, F, {
                model: p
              }), pie.histogram(u, L.userMessages, {
                model: p,
                kind: "user_message"
              }), pie.histogram(u, L.systemMessages, {
                model: p,
                kind: "system_message"
              }), pie.histogram(u, L.assistantMessages, {
                model: p,
                kind: "assistant_message"
              }), pie.histogram(u, L.toolMessages, {
                model: p,
                kind: "tool_message"
              }), pie.histogram(u, L.toolCalls, {
                model: p,
                kind: "tool_call"
              }), t.clearSelfSummaryInputLimitFailureTokenCount(), C?.(), void 0 !== T && (this.compactionSegmentWrites = async function (e, t, r, n) {
                const s = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
                await e, await (0, Ec.cb)(0);
                const [o, i] = t.withTimeoutAndCancel(15e3);
                try {
                  const e = await hoe(o, r, {
                    ...n,
                    timestamp: s
                  });
                  loe.increment(t, 1, {
                    outcome: e ? "written" : "write_failed"
                  });
                } catch (e) {
                  loe.increment(t, 1, {
                    outcome: "error"
                  }), coe.warn(t, "[xai-compaction] compaction segment persistence failed", {
                    summarization: {
                      error: e
                    }
                  });
                } finally {
                  i();
                }
              }(this.compactionSegmentWrites, u.withDetached(), i.resourceAccessor, {
                compactionDir: T,
                messages: a,
                rawSummary: v.text
              })), sie.histogram(u, P, {
                strategy: S,
                triggerReason: k,
                model: U,
                summarizerType: x
              }), null !== D) {
                const e = Math.max(0, D - P);
                uie.histogram(u, e, {
                  model: p
                });
              }
              iie.increment(u, 1, {
                strategy: S,
                triggerReason: k,
                isToolCall: !0 === i.isToolCall ? "true" : "false",
                model: U,
                summarizerType: x,
                ...Rd(u)
              });
              const $ = nie(h),
                j = Ep(u);
              !function (e, t) {
                Yse(e, t, {
                  phase: "persisted"
                });
              }(u, d), j.trackSummarizationTriggered(u, {
                userMessageCountBeforeSummarization: $.userMessages,
                toolCallCountBeforeSummarization: $.toolCalls,
                summaryLengthInChars: E.summary.length,
                summarizationModelId: p,
                mainModelId: s.modelId,
                summarizerType: x,
                summarizationStartInvocationId: d.startInvocationId,
                summarizationPersistInvocationId: i.currentInvocationId,
                triggerTokensUsed: d.startUsedTokens,
                triggerTokensMax: d.startMaxTokens,
                additionalMessagesCount: N.length,
                additionalUserMessageCount: L.userMessages,
                additionalSystemMessageCount: L.systemMessages,
                additionalAssistantMessageCount: L.assistantMessages,
                additionalToolMessageCount: L.toolMessages,
                additionalToolCallCount: L.toolCalls,
                summaryLifecycleId: d.lifecycle?.summaryLifecycleId
              });
              const G = [...g, ...N],
                z = new Set(g),
                W = new Set(I.flatMap((e, t) => z.has(e) ? [t] : [])),
                H = [...q.filter((e, t) => e === f || !0 === e.providerOptions?.cursor?.isSummary || W.has(t)), ...N];
              return j.trackSummarizationPersistedForQualityGrading?.(u, {
                preSummarizationMessages: h,
                modelSummaryText: E.summary.safeTransform(() => v.text),
                persistedSummaryMessage: f,
                effectiveContextMessages: H,
                preservedTailMessages: G,
                summarizerType: x,
                summarizationHadError: !0 === m.hadError,
                summarizationErrorKind: !0 === m.hadError ? m.errorKind ?? "unknown" : void 0,
                summarizationModelId: p,
                mainModelId: s.modelId,
                summarizationStartInvocationId: d.startInvocationId,
                summarizationPersistInvocationId: i.currentInvocationId
              }), void 0 !== mie(s, o) && tie.info(u, "Summary includes transcript pointer", {
                summarization: {
                  conversationId: s.conversationId
                }
              }), E.summary;
            } catch (e) {
              throw B = !0, e;
            } finally {
              i.backgroundSummarizationMode !== Fe.WaitForCompletion && i.backgroundSummarizationMode !== Fe.WaitForCompletionIfStarted && i.backgroundSummarizationMode !== Fe.BackgroundAndPersistIfCompleted || (await n.sendUpdate(u, Qj($.summaryCompleted(O, !!B || void 0), Vc.Y.UNSPECIFIED)));
            }
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            eie(a);
          }
          var c, l;
        }
      }
      class fie {
        constructor() {
          this.toolCallCount = 0, this.resultClassificationCounts = new Map();
        }
        getFailedToolCallCount() {
          return Array.from(this.resultClassificationCounts.values()).reduce((e, t) => e + t, 0);
        }
        getUnexpectedToolCallErrorCount() {
          return (this.resultClassificationCounts.get(Ez.TIMEOUT) ?? 0) + (this.resultClassificationCounts.get(Ez.PROVIDER_ERROR) ?? 0) + (this.resultClassificationCounts.get(Ez.BAD_USER_DEVICE_STATE) ?? 0) + (this.resultClassificationCounts.get(Ez.OTHER_ERROR) ?? 0);
        }
        hasFailedToolCalls() {
          return this.getFailedToolCallCount() > 0 ? "true" : "false";
        }
        hasUnexpectedToolCallErrors() {
          return this.getUnexpectedToolCallErrorCount() > 0 ? "true" : "false";
        }
      }
      function gie(e) {
        return t => ({
          appendMessages(e) {
            return t.appendMessages(e), this;
          },
          getState: () => t.getState(),
          getMessages: () => t.getMessages(),
          clearMessages() {
            t.clearMessages();
          },
          executeToolStream: (r, n, s, o, i, a, c, l) => t.executeToolStream(r, n, s, o, i, async (t, r, n, s) => {
            if (await a(t, r, n, s), e.toolCallCount++, void 0 !== s) {
              const t = e.resultClassificationCounts.get(s) ?? 0;
              e.resultClassificationCounts.set(s, t + 1);
            }
          }, c, l),
          executeModelStreamOnly: (e, r, n, s, o, i) => t.executeModelStreamOnly(e, r, n, s, o, i),
          stream: (e, r, n, s) => t.stream(e, r, n, s)
        });
      }
      function yie(e, t) {
        return function (e, t) {
          return e.trimEnd().endsWith(t);
        }(e, t) ? e : `${e}\n${t}`;
      }