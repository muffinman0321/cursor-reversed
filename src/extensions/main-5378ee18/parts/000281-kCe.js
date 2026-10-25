class kCe {
        constructor(e, t, r, n) {
          this.externalSummarizer = e, this.selfSummarizerFactory = t, this.backgroundSummarizationProps = r, this.canUseSelfSummaryNow = n, this.compactionSegmentWrites = Promise.resolve();
        }
        async flushCompactionSegmentWrites(e = 5e3) {
          await (0, au.wj)(this.compactionSegmentWrites, e).catch(() => {});
        }
        shouldStartBackgroundSummarization(e, t, r) {
          const n = void 0 !== r ? kh(r) : void 0;
          if (void 0 !== r && void 0 !== n && e.usedTokens >= n) return dCe.info(r, "[summarization] using eval override for max tokens before summarization", {
            evalMaxTokensBeforeSummarization: n,
            usedTokens: e.usedTokens,
            maxTokens: e.maxTokens
          }), !0;
          const o = this.backgroundSummarizationProps && jt(e.usedTokens, e.maxTokens, this.backgroundSummarizationProps),
            s = this.selfSummarizerFactory && (this.canUseSelfSummaryNow?.() ?? !0) && function (e, t, r, n) {
              const o = void 0 !== t?.usedTokens && Number.isFinite(t.usedTokens) && t.usedTokens > 0 ? t.usedTokens : Nf(e, {
                  includeNonTextContent: !0
                }),
                s = void 0 !== r ? Eh(r) : void 0;
              void 0 !== s && void 0 !== r && Ff.info(r, "[self-summary] using eval override token limit", {
                evalOverrideLimit: s,
                configTokenLimit: n
              });
              const i = void 0 !== t?.maxTokens && t.maxTokens > 0 ? Math.floor(.9 * t.maxTokens) : void 0,
                a = s ?? n ?? i;
              return void 0 !== a && o >= a;
            }(t, e, r);
          return !!o || !!s;
        }
        canUseSelfSummary(e) {
          return void 0 !== this.selfSummarizerFactory && (this.canUseSelfSummaryNow?.() ?? !0) && void 0 !== e.tools && void 0 !== e.extraT;
        }
        getSummarizer(e, t, r, n) {
          return n.forceExternalModel ? (r.onExternalSummarizationStart?.(), this.externalSummarizer) : this.canUseSelfSummary(n) ? this.selfSummarizerFactory(e, t, n.tools, n.extraT, n.descriptionProps) : (r.onExternalSummarizationStart?.(), this.externalSummarizer);
        }
        async handleSummarization(e, t, r, n, o, s, i) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = cCe(a, (0, ph.VI)(e.withName("handleSummarization")), !1).ctx,
              c = () => i.launchTokenDetails ?? t.tokenDetails,
              {
                lastMode: u,
                isRootProject: d
              } = await k2(l, t);
            if (i.backgroundSummarizationMode === Ut.Background && !1 === i.canStartBackgroundSummary?.()) return;
            d && (t.isRootProjectConversation = !0);
            const p = D_e(t.resolveStepMode({
                mode: u
              }), o, s, void 0, {
                isUserTurn: !1
              }),
              h = t.isRootProjectConversation ? function (e = {}) {
                const t = dSe(e);
                return void 0 === t ? void 0 : `${t}\n\nAfter compaction, do not follow any first-turn or "send two messages and stop" guidance in the Project prompt; continue the in-progress work.`;
              }({
                promptText: o.projectPromptTextGenerator?.(),
                guidanceText: o.projectPromptGuidanceGenerator?.(),
                sendMessageToolName: XV(t) ? t.getProjectSendMessageToolName() : void 0,
                coordinatorToolsEnabled: !0 === o.featureFlags?.cloudCoordinatorToolsEnabled,
                coordinatorProgressEnabled: !0 === o.featureFlags?.cloudCoordinatorProgressEnabled,
                coordinatorSteerFollowupsEnabled: !0 === o.featureFlags?.cloudCoordinatorSteerFollowupsEnabled,
                coordinatorPlacementConsentEnabled: !0 === o.featureFlags?.cloudCoordinatorPlacementConsentEnabled,
                coordinatorCrossEnvironmentPlacementEnabled: !0 === o.featureFlags?.cloudCoordinatorCrossEnvironmentPlacementEnabled,
                coordinatorRepoPlacementEnabled: !0 === o.featureFlags?.cloudCoordinatorRepoPlacementEnabled,
                coordinatorAskQuestionEnabled: !1 !== o.featureFlags?.cloudCoordinatorAskQuestionEnabled,
                agentChatLinksEnabled: !1 !== o.featureFlags?.enableAgentChatLinks,
                workerFileLinksEnabled: !0 === o.featureFlags?.projectCoordinatorWorkerFileLinks
              }) : void 0,
              m = void 0 !== h ? `<system_reminder>\n${h}\n</system_reminder>` : void 0,
              f = r.getMessages();
            if (!f.find(e => "system" === e.role)) throw dCe.warn(l, "Compaction skipped due to missing system message", {
              summarization: {
                allMessagesCount: f.length
              }
            }), new Error("No system prompt found");
            const {
                messagesForSummarization: g
              } = gp(f),
              y = this.getSummarizer(t, n, o, i);
            let v = y.getMetricsModelLabel(),
              w = {
                summarizationMode: i.backgroundSummarizationMode,
                triggerReason: i.triggerReason,
                model: v
              };
            const b = i.fullSummarization ? "v5NalFull" : "v5NalPartial",
              _ = i.triggerReason;
            let S = !0 !== i.forceExternalModel && this.canUseSelfSummary(i) ? "self" : "external";
            const x = qX(o.selfSummaryConfig),
              k = "external" === S || "anthropic-explicit" === x || "openai-compact" === x;
            let T = f;
            if (i.backgroundSummarizationMode === Ut.Background && !0 !== i.fullSummarization && k && void 0 !== i.settledMessageCount && i.settledMessageCount < f.length) {
              const e = f.slice(0, i.settledMessageCount);
              e.some(e => "system" === e.role) && (T = e);
            }
            let E = !1;
            if (null !== t.backgroundSummarizationPromiseInfo && null !== t.messagesUndergoingSummarization) {
              const e = t.messagesUndergoingSummarization;
              e.every((e, t) => {
                return r = e, void 0 !== (n = f[t]) && (r === n || r.role === n.role && DSe(Dr(r, Zt.UNSAFE_ALWAYS_ALLOWED)) === DSe(Dr(n, Zt.UNSAFE_ALWAYS_ALLOWED)));
                var r, n;
              }) ? (v = t.backgroundSummarizationPromiseInfo.modelId, S = t.backgroundSummarizationPromiseInfo.summarizerType, w = {
                ...w,
                model: v
              }, dCe.info(l, "Summarization with valid prefix is already underway.", {
                summarization: {
                  ...w,
                  messagesInCurrentSummarizeRequestCount: g.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), E = !0) : (dCe.info(l, "Summarization prefix invalid. Clearing in-progress state.", {
                summarization: {
                  ...w,
                  messagesInCurrentSummarizeRequestCount: g.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), i.backgroundSummarizationMode === Ut.BackgroundAndPersistIfCompleted && dCe.warn(l, "Clearing state in mode BackgroundAndPersistIfCompleted", {
                summarization: {
                  ...w,
                  messagesInCurrentSummarizeRequestCount: g.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), vCe.increment(l, 1, {
                reason: "prefix_invalid",
                model: t.backgroundSummarizationPromiseInfo.modelId
              }), uEe(l, t.backgroundSummarizationPromiseInfo, "prefix_invalid"), t.clearBackgroundSummarizationState());
            }
            if (!E) {
              if (i.backgroundSummarizationMode === Ut.WaitForCompletionIfStarted) return void dCe.info(l, "No in-flight background summarization in WaitForCompletionIfStarted mode. Returning without starting one.", {
                summarization: {
                  ...w,
                  messagesInCurrentSummarizeRequestCount: g.length
                }
              });
              i.backgroundSummarizationMode === Ut.BackgroundAndPersistIfCompleted && dCe.warn(l, "Starting summarization in BackgroundAndPersistIfCompleted mode which should only be called for a completed summarization", {
                summarization: {
                  ...w,
                  messagesInCurrentSummarizeRequestCount: g.length
                }
              });
              const e = {
                  cancelled: !1
                },
                r = () => {
                  e.cancelled || (e.cancelled = !0, e.onCancelled?.());
                };
              l.signal.addEventListener("abort", r, {
                once: !0
              }), l.canceled && r();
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
                summarizationModelId: v,
                mainModelId: o.modelId,
                summarizerType: S
              });
              !function (e, t) {
                const r = iEe(t);
                void 0 !== r && "created" === r.status && (r.status = "started", lf(e).trackSummaryLifecycle(e, {
                  ...sEe(r),
                  phase: "started"
                }));
              }(l, n);
              const a = i.backgroundSummarizationMode === Ut.Background ? o.pendingSummaryStore?.detachedGenerationTimeoutMs : void 0,
                [u, d] = void 0 === a ? [l, void 0] : l.withDetached().withTimeoutAndCancel(a),
                h = (async () => {
                  const a = performance.now();
                  try {
                    dCe.info(l, "Starting new background summarization", {
                      summarization: {
                        ...w,
                        messagesToSummarizeCount: g.length,
                        settledMessagesCount: T.length,
                        allMessagesCount: f.length,
                        summarizerModel: v,
                        summarizationMode: i.backgroundSummarizationMode,
                        triggerReason: i.triggerReason
                      }
                    }), yCe.increment(l, 1, {
                      model: v
                    });
                    const r = Promise.all(t.todos.map(e => e.get(l))),
                      d = o.getActiveSubscriptionsSummaryBlock,
                      [h, x] = void 0 === d ? [await r, void 0] : await Promise.all([r, pCe(l, d)]),
                      k = function (e) {
                        if (0 === e.length) return;
                        return iCe(e.map(e => lS(e, Zt.UNSAFE_ALWAYS_ALLOWED))).map(e => `- **${sCe(e.status).toUpperCase()}**: ${e.content} (id: ${e.id})`).join("\n");
                      }(h),
                      E = await y.summarize(u, T, {
                        privacyMode: t.getPrivacyMode(),
                        fullSummarization: i.fullSummarization,
                        currentPlan: i.currentPlan,
                        modePrompt: p,
                        projectRootPrompt: m,
                        agentTranscriptsFolder: xCe(o, s),
                        conversationId: o.conversationId,
                        subagentId: o.subagentId,
                        automationTriggerContext: i.automationTriggerContext,
                        activeSubscriptionsContext: x,
                        todoContent: k,
                        customModeSkillBlock: !0 === o.featureFlags?.dropCustomPromptContext || 0 === t.durableSkillBlocks.length ? void 0 : t.durableSkillBlocks.join("\n\n"),
                        backgroundSummarizationMode: i.backgroundSummarizationMode,
                        triggerReason: i.triggerReason,
                        enableRetryOutputTokenLimit: i.backgroundSummarizationMode === Ut.WaitForCompletion || void 0,
                        cancellationToken: e,
                        contextWindowTokens: c().maxTokens
                      }),
                      C = performance.now() - a;
                    return fCe.histogram(l, C, {
                      strategy: b,
                      triggerReason: _,
                      model: v,
                      summarizerType: S,
                      outcome: "success"
                    }), function (e, t, r) {
                      const n = iEe(t);
                      void 0 !== n && "started" === n.status && (n.status = "completed", lf(e).trackSummaryLifecycle(e, {
                        ...sEe(n),
                        phase: "completed",
                        outcome: r
                      }));
                    }(l, n, !0 === E.hadError ? "fallback" : "generated"), t.setBackgroundSummarizationHasCompleted(C), dCe.info(l, "Background summarization completed", {
                      summarization: {
                        ...w,
                        messagesToSummarizeCount: g.length
                      }
                    }), E;
                  } catch (e) {
                    const r = performance.now() - a,
                      o = rp(e, {
                        transientRetryDelayMs: 0
                      }).errorType;
                    throw fCe.histogram(l, r, {
                      strategy: b,
                      triggerReason: _,
                      model: v,
                      summarizerType: S,
                      outcome: "error"
                    }), dCe.error(l, "Background summarization failed, clearing state", e, {
                      summarization: {
                        ...w
                      }
                    }), "self" !== S || "InputTokenLimitError" !== o && "InputTooLargeError" !== o && "OutputTokensLimitExceededError" !== o || t.setSelfSummaryInputLimitFailureTokenCount(c().usedTokens), uEe(l, n, "generation_failed"), t.clearBackgroundSummarizationState(), e;
                  } finally {
                    l.signal.removeEventListener("abort", r), d?.();
                  }
                })();
              h.catch(() => {});
              const x = {
                kind: "live_generation",
                promise: h,
                modelId: v,
                summarizerType: S,
                startInvocationId: i.currentInvocationId,
                startUsedTokens: c().usedTokens,
                startMaxTokens: c().maxTokens,
                triggerReason: i.triggerReason,
                lifecycle: n
              };
              t.setBackgroundSummarizationState(x, T, e), void 0 !== o.pendingSummaryStore && void 0 !== o.conversationId && (OEe({
                ctx: l,
                store: o.pendingSummaryStore,
                conversationId: o.conversationId,
                privacyMode: t.getPrivacyMode(),
                summarizationPromise: h,
                cancellationToken: e,
                messagesSummarized: T,
                modelId: v,
                summarizerType: S,
                startInvocationId: i.currentInvocationId,
                startUsedTokens: c().usedTokens,
                startMaxTokens: c().maxTokens,
                usedTokensThresholdToStartBackgroundSummarization: o.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                usedTokensThresholdToPersistBackgroundSummarization: o.backgroundSummarizationProps.usedTokensThresholdToPersistBackgroundSummarization,
                triggerReason: i.triggerReason,
                summaryLifecycleId: n.summaryLifecycleId,
                logFields: w
              }), o.pendingSummaryStore.trackPendingGeneration?.({
                conversationId: o.conversationId,
                promiseInfo: x,
                messagesSummarized: T
              }));
            }
            switch (i.backgroundSummarizationMode) {
              case Ut.Background:
                return void dCe.info(l, "Background summarization in progress in Background mode. Returning without awaiting completion.", {
                  summarization: w
                });
              case Ut.BackgroundAndPersistIfCompleted:
                if (!t.backgroundSummarizationHasCompleted) return void dCe.info(l, "Background summarization is not completed yet in BackgroundAndPersistIfCompleted mode. REturning without awaiting completion.", {
                  summarization: w
                });
                dCe.info(l, "Background summarization has completed in BackgroundAndPersistIfCompleted mode. Going to persist summary.", {
                  summarization: w
                });
                break;
              case Ut.WaitForCompletion:
                t.backgroundSummarizationHasCompleted ? dCe.info(l, "Background summarization has completed in WaitForCompletion mode. Going to persist summary.", {
                  summarization: w
                }) : dCe.info(l, "Background summarization is not completed in WaitForCompletion mode. Going to wait for completion and then persist summary.", {
                  summarization: w
                });
                break;
              case Ut.WaitForCompletionIfStarted:
                t.backgroundSummarizationHasCompleted ? dCe.info(l, "In-flight background summarization has completed in WaitForCompletionIfStarted mode. Going to persist summary.", {
                  summarization: w
                }) : dCe.info(l, "In-flight background summarization is not completed in WaitForCompletionIfStarted mode. Going to wait for completion and then persist summary.", {
                  summarization: w
                });
                break;
              default:
                i.backgroundSummarizationMode;
                throw new Error(`Unknown background summarization mode: ${i.backgroundSummarizationMode}`);
            }
            const {
                contextWindowSize: C,
                contextTokens: I,
                contextUsagePercent: A
              } = function (e) {
                const t = e.maxTokens,
                  r = e.usedTokens;
                return {
                  contextWindowSize: t,
                  contextTokens: r,
                  contextUsagePercent: t > 0 ? r / t * 100 : 0
                };
              }(t.tokenDetails),
              P = 0 === t.summaryArchives.length && 0 === t.selfSummaryCount,
              M = "force_option" === i.triggerReason || "force_dev_testing" === i.triggerReason ? "manual" : "auto";
            let R;
            if (o.enableExecuteHookExec && IG(s.hooksConfig?.configuredSteps, "preCompact")) try {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const t = cCe(e, (0, ph.VI)(l.withName("agent.lifecycleHook.preCompact")), !1).ctx,
                  r = i.resourceAccessor.get(GW.bob);
                if (r) {
                  const e = new oe.Mq({
                      request: new oe.Kw({
                        request: {
                          case: "preCompact",
                          value: new TG.Ks({
                            trigger: M,
                            contextUsagePercent: A,
                            contextTokens: BigInt(I),
                            contextWindowSize: BigInt(C),
                            messageCount: f.length,
                            messagesToCompact: g.length,
                            isFirstCompaction: P,
                            conversationId: em(l) ?? void 0,
                            generationId: Kh(l) ?? void 0,
                            model: v
                          })
                        }
                      })
                    }),
                    n = await r.execute(t, e);
                  if ("preCompact" === n.response?.response.case) {
                    const e = n.response.response.value.userMessage;
                    e && (R = e, dCe.info(t, "[summarization] preCompact hook message", {
                      summarization: {
                        userMessage: R
                      }
                    }));
                  }
                }
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                uCe(e);
              }
            } catch (e) {
              dCe.warn(l, "[summarization] preCompact hook execution failed", {
                summarization: {
                  error: e
                }
              });
            }
            let O = !1;
            try {
              i.backgroundSummarizationMode !== Ut.WaitForCompletion && i.backgroundSummarizationMode !== Ut.WaitForCompletionIfStarted && i.backgroundSummarizationMode !== Ut.BackgroundAndPersistIfCompleted || (await n.sendUpdate(l, Eke.summaryStarted(bd.UNSPECIFIED)));
              const e = performance.now(),
                a = t.messagesUndergoingSummarization,
                c = t.backgroundSummarizationPromiseInfo;
              if (null === a || null === c) return O = !0, void dCe.warn(l, "Background summarization state cleared during handleSummarization; skipping", {
                summarization: w
              });
              const u = c.modelId,
                d = await c.promise,
                {
                  messagesActuallySummarized: p,
                  newSummaryMessage: h,
                  preservedOriginalTailMessages: m,
                  rawSummary: y,
                  summary: x,
                  fullReplacementMessages: k,
                  compactionSegmentsDir: T,
                  onPersisted: E
                } = d,
                C = performance.now() - e,
                I = !0 === d.errorKind?.toLowerCase()?.includes("abort"),
                A = d.hadError && l.canceled,
                P = I || A || "Cancelled" === d.errorKind;
              if (!1 !== this.backgroundSummarizationProps?.discardOnError && d.hadError && (i.backgroundSummarizationMode !== Ut.WaitForCompletion && i.backgroundSummarizationMode !== Ut.WaitForCompletionIfStarted || I || A)) return O = !0, t.clearBackgroundSummarizationState(), vCe.increment(l, 1, {
                reason: I || A ? "abort_error" : "summarization_error",
                model: u
              }), uEe(l, c, P ? "candidate_aborted" : "candidate_error"), void dCe.warn(l, "Discarding background summarization due to generation error", {
                summarization: {
                  ...w,
                  errorKind: d.errorKind ?? "unknown",
                  runWasCancelled: A
                }
              });
              if (!0 === d.isPlaceholder) {
                O = !0, t.clearBackgroundSummarizationState(), vCe.increment(l, 1, {
                  reason: P ? "abort_error" : "placeholder_summary",
                  model: u
                }), uEe(l, c, P ? "candidate_aborted" : "candidate_error");
                const e = d.errorKind ?? "unknown",
                  r = {
                    summarization: {
                      ...w,
                      errorKind: e,
                      summarizationMode: i.backgroundSummarizationMode
                    }
                  };
                if (P ? dCe.warn(l, "Discarding a placeholder summary from an aborted summarization", r) : dCe.error(l, "Refusing to persist a placeholder summary; keeping the pre-summary context", r), !P && (i.backgroundSummarizationMode === Ut.WaitForCompletion || i.backgroundSummarizationMode === Ut.WaitForCompletionIfStarted)) throw new jd({
                  errorKind: e,
                  summarizerModelId: u,
                  cause: y.rateLimitError
                });
                return;
              }
              const M = LSe(t.getPrivacyMode()),
                R = g.length - p.length;
              R < 0 && dCe.warn(l, "Clamping negative windowTail during compaction", {
                summarization: {
                  messagesForSummarizationCount: g.length,
                  messagesActuallySummarizedCount: p.length,
                  rawWindowTail: R
                }
              }), t.pushSummaryArchive(function (e, t) {
                return {
                  summarizedMessages: [],
                  summary: br("", Vt.CODE, "summary", e),
                  windowTail: 0,
                  summaryMessage: new Uint8Array(),
                  ...t,
                  _privacyMode: e
                };
              }(t.getPrivacyMode(), {
                summarizedMessages: await Promise.all(p.filter(e => !e.providerOptions?.cursor?.isSummary).map(async e => {
                  const r = M.serialize(e),
                    n = await ut(r);
                  return await t.getBlobStore().setBlob(l, n, r), n;
                })),
                summary: x.summary,
                summaryMessage: await (async () => {
                  const e = M.serialize(h),
                    r = await ut(e);
                  return await t.getBlobStore().setBlob(l, r, e), r;
                })(),
                windowTail: Math.max(0, R)
              }));
              const D = t.backgroundSummarizationGenerationDurationMs;
              t.clearBackgroundSummarizationState(), t.tokenDetailsStaleAfterSummarization = !0;
              const N = void 0 !== o.getNamedAgentSelfDocument ? await async function (e, t, r, n) {
                let o;
                try {
                  o = await r();
                } catch (r) {
                  return dEe.warn(e, "[self-document] refresh load failed; keeping stale copy", {
                    error: r
                  }), t;
                }
                let s = !1,
                  i = !1;
                const a = t.map(e => {
                  if (s || "user" !== e.role) return e;
                  const t = Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED);
                  if ("user" !== t.role) return e;
                  const r = t.content;
                  if ("string" == typeof r) {
                    const a = vEe(r, o);
                    return void 0 === a ? e : (s = !0, a === r ? e : (i = !0, Or({
                      ...t,
                      content: a
                    }, n)));
                  }
                  let a = !1;
                  const l = r.map(e => {
                    if (s || "text" !== e.type) return e;
                    const t = vEe(e.text, o);
                    return void 0 === t ? e : (s = !0, t === e.text ? e : (a = !0, {
                      ...e,
                      text: t
                    }));
                  });
                  return a ? (i = !0, Or({
                    ...t,
                    content: l
                  }, n)) : e;
                });
                return i ? a : t;
              }(l, k, o.getNamedAgentSelfDocument, t.getPrivacyMode()) : k;
              r.clearMessages(), r.appendMessages(N);
              const F = f.slice(a.length);
              r.appendMessages(F), t.messageCountAtLastCompaction = r.getMessages().length, t.retainCompletedAskQuestionReceipts(function (e) {
                const t = new Set();
                for (const r of e) if ("assistant" === r.role && Array.isArray(r.content)) for (const e of r.content) {
                  if ("tool-call" !== e.type || !NEe(e.toolName)) continue;
                  const r = DEe(e.args) ?? e.toolCallId;
                  r.length > 0 && t.add(r);
                }
                return t;
              }(r.getMessages()));
              const L = Nf(N) + Nf(F),
                U = v,
                B = hCe(F);
              if (dCe.info(l, "Persisted completed summarization", {
                summarization: {
                  ...w,
                  messagesSummarizedCount: a.length,
                  messagesNotSummarizedCount: F.length,
                  additionalMessagesUserCount: B.userMessages,
                  additionalMessagesSystemCount: B.systemMessages,
                  additionalMessagesAssistantCount: B.assistantMessages,
                  additionalMessagesToolMessageCount: B.toolMessages,
                  additionalMessagesToolCallCount: B.toolCalls,
                  persistedEstimatedTokens: L,
                  hadError: !0 === d.hadError,
                  errorKind: !0 === d.hadError ? d.errorKind ?? "unknown" : "none",
                  model: U
                }
              }), wCe.increment(l, 1, {
                hadError: !0 === d.hadError ? "true" : "false",
                errorKind: !0 === d.hadError ? d.errorKind ?? "unknown" : "none",
                model: u
              }), _Ce.histogram(l, L, {
                model: u
              }), SCe.histogram(l, B.userMessages, {
                model: u,
                kind: "user_message"
              }), SCe.histogram(l, B.systemMessages, {
                model: u,
                kind: "system_message"
              }), SCe.histogram(l, B.assistantMessages, {
                model: u,
                kind: "assistant_message"
              }), SCe.histogram(l, B.toolMessages, {
                model: u,
                kind: "tool_message"
              }), SCe.histogram(l, B.toolCalls, {
                model: u,
                kind: "tool_call"
              }), t.clearSelfSummaryInputLimitFailureTokenCount(), E?.(), void 0 !== T && (this.compactionSegmentWrites = async function (e, t, r, n) {
                const o = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
                await e, await (0, au.cb)(0);
                const [s, i] = t.withTimeoutAndCancel(15e3);
                try {
                  const e = await TEe(s, r, {
                    ...n,
                    timestamp: o
                  });
                  bEe.increment(t, 1, {
                    outcome: e ? "written" : "write_failed"
                  });
                } catch (e) {
                  bEe.increment(t, 1, {
                    outcome: "error"
                  }), wEe.warn(t, "[xai-compaction] compaction segment persistence failed", {
                    summarization: {
                      error: e
                    }
                  });
                } finally {
                  i();
                }
              }(this.compactionSegmentWrites, l.withDetached(), i.resourceAccessor, {
                compactionDir: T,
                messages: a,
                rawSummary: y.text
              })), mCe.histogram(l, C, {
                strategy: b,
                triggerReason: _,
                model: U,
                summarizerType: S
              }), null !== D) {
                const e = Math.max(0, D - C);
                bCe.histogram(l, e, {
                  model: u
                });
              }
              gCe.increment(l, 1, {
                strategy: b,
                triggerReason: _,
                isToolCall: !0 === i.isToolCall ? "true" : "false",
                model: U,
                summarizerType: S,
                ...um(l)
              });
              const $ = hCe(p),
                q = lf(l);
              !function (e, t) {
                cEe(e, t, {
                  phase: "persisted"
                });
              }(l, c), q.trackSummarizationTriggered(l, {
                userMessageCountBeforeSummarization: $.userMessages,
                toolCallCountBeforeSummarization: $.toolCalls,
                summaryLengthInChars: x.summary.length,
                summarizationModelId: u,
                mainModelId: o.modelId,
                summarizerType: S,
                summarizationStartInvocationId: c.startInvocationId,
                summarizationPersistInvocationId: i.currentInvocationId,
                triggerTokensUsed: c.startUsedTokens,
                triggerTokensMax: c.startMaxTokens,
                additionalMessagesCount: F.length,
                additionalUserMessageCount: B.userMessages,
                additionalSystemMessageCount: B.systemMessages,
                additionalAssistantMessageCount: B.assistantMessages,
                additionalToolMessageCount: B.toolMessages,
                additionalToolCallCount: B.toolCalls,
                summaryLifecycleId: c.lifecycle?.summaryLifecycleId
              });
              const j = [...m, ...F],
                J = new Set(m),
                z = new Set(k.flatMap((e, t) => J.has(e) ? [t] : [])),
                H = [...N.filter((e, t) => e === h || !0 === e.providerOptions?.cursor?.isSummary || z.has(t)), ...F];
              return q.trackSummarizationPersistedForQualityGrading?.(l, {
                preSummarizationMessages: p,
                modelSummaryText: x.summary.safeTransform(() => y.text),
                persistedSummaryMessage: h,
                effectiveContextMessages: H,
                preservedTailMessages: j,
                summarizerType: S,
                summarizationHadError: !0 === d.hadError,
                summarizationErrorKind: !0 === d.hadError ? d.errorKind ?? "unknown" : void 0,
                summarizationModelId: u,
                mainModelId: o.modelId,
                summarizationStartInvocationId: c.startInvocationId,
                summarizationPersistInvocationId: i.currentInvocationId
              }), void 0 !== xCe(o, s) && dCe.info(l, "Summary includes transcript pointer", {
                summarization: {
                  conversationId: o.conversationId
                }
              }), x.summary;
            } catch (e) {
              throw O = !0, e;
            } finally {
              i.backgroundSummarizationMode !== Ut.WaitForCompletion && i.backgroundSummarizationMode !== Ut.WaitForCompletionIfStarted && i.backgroundSummarizationMode !== Ut.BackgroundAndPersistIfCompleted || (await n.sendUpdate(l, wW(je.summaryCompleted(R, !!O || void 0), bd.UNSPECIFIED)));
            }
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            uCe(a);
          }
        }
      }
      class TCe {
        constructor() {
          this.toolCallCount = 0, this.resultClassificationCounts = new Map();
        }
        getFailedToolCallCount() {
          return Array.from(this.resultClassificationCounts.values()).reduce((e, t) => e + t, 0);
        }
        getUnexpectedToolCallErrorCount() {
          return (this.resultClassificationCounts.get(cY.TIMEOUT) ?? 0) + (this.resultClassificationCounts.get(cY.PROVIDER_ERROR) ?? 0) + (this.resultClassificationCounts.get(cY.BAD_USER_DEVICE_STATE) ?? 0) + (this.resultClassificationCounts.get(cY.OTHER_ERROR) ?? 0);
        }
        hasFailedToolCalls() {
          return this.getFailedToolCallCount() > 0 ? "true" : "false";
        }
        hasUnexpectedToolCallErrors() {
          return this.getUnexpectedToolCallErrorCount() > 0 ? "true" : "false";
        }
      }
      function ECe(e) {
        return t => ({
          appendMessages(e) {
            return t.appendMessages(e), this;
          },
          getState: () => t.getState(),
          getMessages: () => t.getMessages(),
          clearMessages() {
            t.clearMessages();
          },
          executeToolStream: (r, n, o, s, i, a, l, c) => t.executeToolStream(r, n, o, s, i, async (t, r, n, o) => {
            if (await a(t, r, n, o), e.toolCallCount++, void 0 !== o) {
              const t = e.resultClassificationCounts.get(o) ?? 0;
              e.resultClassificationCounts.set(o, t + 1);
            }
          }, l, c),
          executeModelStreamOnly: (e, r, n, o, s, i) => t.executeModelStreamOnly(e, r, n, o, s, i),
          stream: (e, r, n, o) => t.stream(e, r, n, o)
        });
      }
      function CCe(e, t) {
        return function (e, t) {
          return e.trimEnd().endsWith(t);
        }(e, t) ? e : `${e}\n${t}`;
      }