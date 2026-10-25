const eC = (0, u.h)("@anysphere/agent");
      async function tC(e, t) {
        try {
          const e = await (0, m.wj)(t(), 5e3);
          return void 0 !== e && e.length > 0 ? e : void 0;
        } catch (t) {
          return void eC.warn(e, "[summarization] active subscriptions block unavailable; compacting without it", {
            error: t instanceof Error ? t.message : String(t)
          });
        }
      }
      function rC(e) {
        let t = 0,
          r = 0,
          n = 0,
          s = 0,
          o = 0;
        for (const i of e) switch (i.role) {
          case "user":
            t++;
            break;
          case "system":
            r++;
            break;
          case "assistant":
            if (n++, Array.isArray(i.content)) for (const e of i.content) "tool-call" === e.type && o++;
            break;
          case "tool":
            s++;
            break;
          default:
            throw new Error(`Unknown message role: ${String(i)}`);
        }
        return {
          userMessages: t,
          systemMessages: r,
          assistantMessages: n,
          toolMessages: s,
          toolCalls: o
        };
      }
      const nC = (0, p.v5)("agenticComposer.summarizationTime", {
          description: "Time taken for summarization in milliseconds",
          labelNames: ["strategy", "triggerReason", "model", "summarizerType"]
        }),
        sC = (0, p.v5)("agenticComposer.summarizationGenerationTime", {
          description: "Time spent generating a summary in milliseconds",
          labelNames: ["strategy", "triggerReason", "model", "summarizerType", "outcome"]
        }),
        oC = (0, p.Pu)("agenticComposer.summarization", {
          description: "Number of summarizations performed",
          labelNames: ["strategy", "triggerReason", "isToolCall", "model", "summarizerType", "clientversion", "clienttype"]
        }),
        iC = (0, p.Pu)("agent.background_summarization.started", {
          description: "Background summarizations started",
          labelNames: ["model"]
        }),
        aC = (0, p.Pu)("agent.background_summarization.discarded", {
          description: "Background summarizations discarded at end of turn",
          labelNames: ["reason", "model"]
        }),
        cC = (0, p.Pu)("agent.background_summarization.persisted", {
          description: "Background summarizations persisted",
          labelNames: ["hadError", "errorKind", "model"]
        }),
        lC = (0, p.v5)("agent.background_summarization.time_saved_ms", {
          description: "Milliseconds saved by running summarization in the background (generation duration minus persist wait)",
          labelNames: ["model"]
        }),
        uC = (0, p.v5)("agent.background_summarization.persisted_estimated_tokens", {
          description: "Estimated token count of all messages after background summarization is persisted (replacement + unsummarized)",
          labelNames: ["model"]
        }),
        dC = (0, p.v5)("agent.background_summarization.persisted_additional_messages", {
          description: "Number of additional messages (arrived after background summarization started) that are appended when a background summarization is persisted, bucketed by message kind",
          labelNames: ["model", "kind"]
        });
      function pC(e, t) {
        return !0 === e.enableTranscriptInSummary && e.agentType !== yi.BACKGROUND ? t.env?.agentTranscriptsFolder : void 0;
      }
      class mC {
        constructor(e, t, r, n) {
          this.externalSummarizer = e, this.selfSummarizerFactory = t, this.backgroundSummarizationProps = r, this.canUseSelfSummaryNow = n, this.compactionSegmentWrites = Promise.resolve();
        }
        async flushCompactionSegmentWrites(e = 5e3) {
          await (0, m.wj)(this.compactionSegmentWrites, e).catch(() => {});
        }
        shouldStartBackgroundSummarization(e, t, r) {
          const n = void 0 !== r ? C(r) : void 0;
          if (void 0 !== r && void 0 !== n && e.usedTokens >= n) return eC.info(r, "[summarization] using eval override for max tokens before summarization", {
            evalMaxTokensBeforeSummarization: n,
            usedTokens: e.usedTokens,
            maxTokens: e.maxTokens
          }), !0;
          const s = this.backgroundSummarizationProps && (0, c.Xx)(e.usedTokens, e.maxTokens, this.backgroundSummarizationProps),
            o = this.selfSummarizerFactory && (this.canUseSelfSummaryNow?.() ?? !0) && function (e, t, r, n) {
              const s = void 0 !== t?.usedTokens && Number.isFinite(t.usedTokens) && t.usedTokens > 0 ? t.usedTokens : Ge(e, {
                  includeNonTextContent: !0
                }),
                o = void 0 !== r ? P(r) : void 0;
              void 0 !== o && void 0 !== r && ze.info(r, "[self-summary] using eval override token limit", {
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
        async handleSummarization(e, t, r, n, o, i, l) {
          const u = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const p = QE(u, (0, d.VI)(e.withName("handleSummarization")), !1).ctx,
              m = () => l.launchTokenDetails ?? t.tokenDetails,
              {
                lastMode: h,
                isRootProject: f
              } = await sl(p, t);
            if (l.backgroundSummarizationMode === c.X.Background && !1 === l.canStartBackgroundSummary?.()) return;
            f && (t.isRootProjectConversation = !0);
            const y = vb(t.resolveStepMode({
                mode: h
              }), o, i, void 0, {
                isUserTurn: !1
              }),
              w = t.isRootProjectConversation ? function (e = {}) {
                const t = Yb(e);
                return void 0 === t ? void 0 : `${t}\n\nAfter compaction, do not follow any first-turn or "send two messages and stop" guidance in the Project prompt; continue the in-progress work.`;
              }({
                promptText: o.projectPromptTextGenerator?.(),
                guidanceText: o.projectPromptGuidanceGenerator?.(),
                sendMessageToolName: Zn(t) ? t.getProjectSendMessageToolName() : void 0,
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
              v = void 0 !== w ? `<system_reminder>\n${w}\n</system_reminder>` : void 0,
              _ = r.getMessages();
            if (!_.find(e => "system" === e.role)) throw eC.warn(p, "Compaction skipped due to missing system message", {
              summarization: {
                allMessagesCount: _.length
              }
            }), new Error("No system prompt found");
            const {
                messagesForSummarization: b
              } = (0, c.YO)(_),
              S = this.getSummarizer(t, n, o, l);
            let k = S.getMetricsModelLabel(),
              I = {
                summarizationMode: l.backgroundSummarizationMode,
                triggerReason: l.triggerReason,
                model: k
              };
            const x = l.fullSummarization ? "v5NalFull" : "v5NalPartial",
              E = l.triggerReason;
            let C = !0 !== l.forceExternalModel && this.canUseSelfSummary(l) ? "self" : "external";
            const T = wi(o.selfSummaryConfig),
              P = "external" === C || "anthropic-explicit" === T || "openai-compact" === T;
            let A = _;
            if (l.backgroundSummarizationMode === c.X.Background && !0 !== l.fullSummarization && P && void 0 !== l.settledMessageCount && l.settledMessageCount < _.length) {
              const e = _.slice(0, l.settledMessageCount);
              e.some(e => "system" === e.role) && (A = e);
            }
            let J = !1;
            if (null !== t.backgroundSummarizationPromiseInfo && null !== t.messagesUndergoingSummarization) {
              const e = t.messagesUndergoingSummarization;
              e.every((e, t) => {
                return r = e, void 0 !== (n = _[t]) && (r === n || r.role === n.role && vS((0, g.$P)(r, g.P$.UNSAFE_ALWAYS_ALLOWED)) === vS((0, g.$P)(n, g.P$.UNSAFE_ALWAYS_ALLOWED)));
                var r, n;
              }) ? (k = t.backgroundSummarizationPromiseInfo.modelId, C = t.backgroundSummarizationPromiseInfo.summarizerType, I = {
                ...I,
                model: k
              }, eC.info(p, "Summarization with valid prefix is already underway.", {
                summarization: {
                  ...I,
                  messagesInCurrentSummarizeRequestCount: b.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), J = !0) : (eC.info(p, "Summarization prefix invalid. Clearing in-progress state.", {
                summarization: {
                  ...I,
                  messagesInCurrentSummarizeRequestCount: b.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), l.backgroundSummarizationMode === c.X.BackgroundAndPersistIfCompleted && eC.warn(p, "Clearing state in mode BackgroundAndPersistIfCompleted", {
                summarization: {
                  ...I,
                  messagesInCurrentSummarizeRequestCount: b.length,
                  messagesAlreadyUndergoingSummarizationCount: e.length
                }
              }), aC.increment(p, 1, {
                reason: "prefix_invalid",
                model: t.backgroundSummarizationPromiseInfo.modelId
              }), Vx(p, t.backgroundSummarizationPromiseInfo, "prefix_invalid"), t.clearBackgroundSummarizationState());
            }
            if (!J) {
              if (l.backgroundSummarizationMode === c.X.WaitForCompletionIfStarted) return void eC.info(p, "No in-flight background summarization in WaitForCompletionIfStarted mode. Returning without starting one.", {
                summarization: {
                  ...I,
                  messagesInCurrentSummarizeRequestCount: b.length
                }
              });
              l.backgroundSummarizationMode === c.X.BackgroundAndPersistIfCompleted && eC.warn(p, "Starting summarization in BackgroundAndPersistIfCompleted mode which should only be called for a completed summarization", {
                summarization: {
                  ...I,
                  messagesInCurrentSummarizeRequestCount: b.length
                }
              });
              const e = {
                  cancelled: !1
                },
                r = () => {
                  e.cancelled || (e.cancelled = !0, e.onCancelled?.());
                };
              p.signal.addEventListener("abort", r, {
                once: !0
              }), p.canceled && r();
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
                summarizationModelId: k,
                mainModelId: o.modelId,
                summarizerType: C
              });
              !function (e, t) {
                const r = zx(t);
                void 0 !== r && "created" === r.status && (r.status = "started", se(e).trackSummaryLifecycle(e, {
                  ...Gx(r),
                  phase: "started"
                }));
              }(p, n);
              const s = l.backgroundSummarizationMode === c.X.Background ? o.pendingSummaryStore?.detachedGenerationTimeoutMs : void 0,
                [a, u] = void 0 === s ? [p, void 0] : p.withDetached().withTimeoutAndCancel(s),
                d = (async () => {
                  const s = performance.now();
                  try {
                    eC.info(p, "Starting new background summarization", {
                      summarization: {
                        ...I,
                        messagesToSummarizeCount: b.length,
                        settledMessagesCount: A.length,
                        allMessagesCount: _.length,
                        summarizerModel: k,
                        summarizationMode: l.backgroundSummarizationMode,
                        triggerReason: l.triggerReason
                      }
                    }), iC.increment(p, 1, {
                      model: k
                    });
                    const r = Promise.all(t.todos.map(e => e.get(p))),
                      u = o.getActiveSubscriptionsSummaryBlock,
                      [d, h] = void 0 === u ? [await r, void 0] : await Promise.all([r, tC(p, u)]),
                      f = function (e) {
                        if (0 === e.length) return;
                        return VE(e.map(e => (0, Ze.oaR)(e, g.P$.UNSAFE_ALWAYS_ALLOWED))).map(e => `- **${KE(e.status).toUpperCase()}**: ${e.content} (id: ${e.id})`).join("\n");
                      }(d),
                      w = await S.summarize(a, A, {
                        privacyMode: t.getPrivacyMode(),
                        fullSummarization: l.fullSummarization,
                        currentPlan: l.currentPlan,
                        modePrompt: y,
                        projectRootPrompt: v,
                        agentTranscriptsFolder: pC(o, i),
                        conversationId: o.conversationId,
                        subagentId: o.subagentId,
                        automationTriggerContext: l.automationTriggerContext,
                        activeSubscriptionsContext: h,
                        todoContent: f,
                        customModeSkillBlock: !0 === o.featureFlags?.dropCustomPromptContext || 0 === t.durableSkillBlocks.length ? void 0 : t.durableSkillBlocks.join("\n\n"),
                        backgroundSummarizationMode: l.backgroundSummarizationMode,
                        triggerReason: l.triggerReason,
                        enableRetryOutputTokenLimit: l.backgroundSummarizationMode === c.X.WaitForCompletion || void 0,
                        cancellationToken: e,
                        contextWindowTokens: m().maxTokens
                      }),
                      T = performance.now() - s;
                    return sC.histogram(p, T, {
                      strategy: x,
                      triggerReason: E,
                      model: k,
                      summarizerType: C,
                      outcome: "success"
                    }), function (e, t, r) {
                      const n = zx(t);
                      void 0 !== n && "started" === n.status && (n.status = "completed", se(e).trackSummaryLifecycle(e, {
                        ...Gx(n),
                        phase: "completed",
                        outcome: r
                      }));
                    }(p, n, !0 === w.hadError ? "fallback" : "generated"), t.setBackgroundSummarizationHasCompleted(T), eC.info(p, "Background summarization completed", {
                      summarization: {
                        ...I,
                        messagesToSummarizeCount: b.length
                      }
                    }), w;
                  } catch (e) {
                    const r = performance.now() - s,
                      o = (0, c.iM)(e, {
                        transientRetryDelayMs: 0
                      }).errorType;
                    throw sC.histogram(p, r, {
                      strategy: x,
                      triggerReason: E,
                      model: k,
                      summarizerType: C,
                      outcome: "error"
                    }), eC.error(p, "Background summarization failed, clearing state", e, {
                      summarization: {
                        ...I
                      }
                    }), "self" !== C || "InputTokenLimitError" !== o && "InputTooLargeError" !== o && "OutputTokensLimitExceededError" !== o || t.setSelfSummaryInputLimitFailureTokenCount(m().usedTokens), Vx(p, n, "generation_failed"), t.clearBackgroundSummarizationState(), e;
                  } finally {
                    p.signal.removeEventListener("abort", r), u?.();
                  }
                })();
              d.catch(() => {});
              const h = {
                kind: "live_generation",
                promise: d,
                modelId: k,
                summarizerType: C,
                startInvocationId: l.currentInvocationId,
                startUsedTokens: m().usedTokens,
                startMaxTokens: m().maxTokens,
                triggerReason: l.triggerReason,
                lifecycle: n
              };
              t.setBackgroundSummarizationState(h, A, e), void 0 !== o.pendingSummaryStore && void 0 !== o.conversationId && (bE({
                ctx: p,
                store: o.pendingSummaryStore,
                conversationId: o.conversationId,
                privacyMode: t.getPrivacyMode(),
                summarizationPromise: d,
                cancellationToken: e,
                messagesSummarized: A,
                modelId: k,
                summarizerType: C,
                startInvocationId: l.currentInvocationId,
                startUsedTokens: m().usedTokens,
                startMaxTokens: m().maxTokens,
                usedTokensThresholdToStartBackgroundSummarization: o.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                usedTokensThresholdToPersistBackgroundSummarization: o.backgroundSummarizationProps.usedTokensThresholdToPersistBackgroundSummarization,
                triggerReason: l.triggerReason,
                summaryLifecycleId: n.summaryLifecycleId,
                logFields: I
              }), o.pendingSummaryStore.trackPendingGeneration?.({
                conversationId: o.conversationId,
                promiseInfo: h,
                messagesSummarized: A
              }));
            }
            switch (l.backgroundSummarizationMode) {
              case c.X.Background:
                return void eC.info(p, "Background summarization in progress in Background mode. Returning without awaiting completion.", {
                  summarization: I
                });
              case c.X.BackgroundAndPersistIfCompleted:
                if (!t.backgroundSummarizationHasCompleted) return void eC.info(p, "Background summarization is not completed yet in BackgroundAndPersistIfCompleted mode. REturning without awaiting completion.", {
                  summarization: I
                });
                eC.info(p, "Background summarization has completed in BackgroundAndPersistIfCompleted mode. Going to persist summary.", {
                  summarization: I
                });
                break;
              case c.X.WaitForCompletion:
                t.backgroundSummarizationHasCompleted ? eC.info(p, "Background summarization has completed in WaitForCompletion mode. Going to persist summary.", {
                  summarization: I
                }) : eC.info(p, "Background summarization is not completed in WaitForCompletion mode. Going to wait for completion and then persist summary.", {
                  summarization: I
                });
                break;
              case c.X.WaitForCompletionIfStarted:
                t.backgroundSummarizationHasCompleted ? eC.info(p, "In-flight background summarization has completed in WaitForCompletionIfStarted mode. Going to persist summary.", {
                  summarization: I
                }) : eC.info(p, "In-flight background summarization is not completed in WaitForCompletionIfStarted mode. Going to wait for completion and then persist summary.", {
                  summarization: I
                });
                break;
              default:
                l.backgroundSummarizationMode;
                throw new Error(`Unknown background summarization mode: ${l.backgroundSummarizationMode}`);
            }
            const {
                contextWindowSize: R,
                contextTokens: B,
                contextUsagePercent: M
              } = function (e) {
                const t = e.maxTokens,
                  r = e.usedTokens;
                return {
                  contextWindowSize: t,
                  contextTokens: r,
                  contextUsagePercent: t > 0 ? r / t * 100 : 0
                };
              }(t.tokenDetails),
              q = 0 === t.summaryArchives.length && 0 === t.selfSummaryCount,
              D = "force_option" === l.triggerReason || "force_dev_testing" === l.triggerReason ? "manual" : "auto";
            let N;
            if (o.enableExecuteHookExec && xt(i.hooksConfig?.configuredSteps, "preCompact")) try {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const t = QE(e, (0, d.VI)(p.withName("agent.lifecycleHook.preCompact")), !1).ctx,
                  r = l.resourceAccessor.get(gt.bob);
                if (r) {
                  const e = new vt.Mq({
                      request: new vt.Kw({
                        request: {
                          case: "preCompact",
                          value: new _t.Ks({
                            trigger: D,
                            contextUsagePercent: M,
                            contextTokens: BigInt(B),
                            contextWindowSize: BigInt(R),
                            messageCount: _.length,
                            messagesToCompact: b.length,
                            isFirstCompaction: q,
                            conversationId: (0, O.Hv)(p) ?? void 0,
                            generationId: (0, O.RE)(p) ?? void 0,
                            model: k
                          })
                        }
                      })
                    }),
                    n = await r.execute(t, e);
                  if ("preCompact" === n.response?.response.case) {
                    const e = n.response.response.value.userMessage;
                    e && (N = e, eC.info(t, "[summarization] preCompact hook message", {
                      summarization: {
                        userMessage: N
                      }
                    }));
                  }
                }
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                XE(e);
              }
            } catch (e) {
              eC.warn(p, "[summarization] preCompact hook execution failed", {
                summarization: {
                  error: e
                }
              });
            }
            let U = !1;
            try {
              l.backgroundSummarizationMode !== c.X.WaitForCompletion && l.backgroundSummarizationMode !== c.X.WaitForCompletionIfStarted && l.backgroundSummarizationMode !== c.X.BackgroundAndPersistIfCompleted || (await n.sendUpdate(p, iI.P.summaryStarted(Ye.Y.UNSPECIFIED)));
              const e = performance.now(),
                s = t.messagesUndergoingSummarization,
                u = t.backgroundSummarizationPromiseInfo;
              if (null === s || null === u) return U = !0, void eC.warn(p, "Background summarization state cleared during handleSummarization; skipping", {
                summarization: I
              });
              const d = u.modelId,
                m = await u.promise,
                {
                  messagesActuallySummarized: h,
                  newSummaryMessage: f,
                  preservedOriginalTailMessages: y,
                  rawSummary: w,
                  summary: v,
                  fullReplacementMessages: S,
                  compactionSegmentsDir: T,
                  onPersisted: P
                } = m,
                A = performance.now() - e,
                J = !0 === m.errorKind?.toLowerCase()?.includes("abort"),
                R = m.hadError && p.canceled,
                B = J || R || "Cancelled" === m.errorKind;
              if (!1 !== this.backgroundSummarizationProps?.discardOnError && m.hadError && (l.backgroundSummarizationMode !== c.X.WaitForCompletion && l.backgroundSummarizationMode !== c.X.WaitForCompletionIfStarted || J || R)) return U = !0, t.clearBackgroundSummarizationState(), aC.increment(p, 1, {
                reason: J || R ? "abort_error" : "summarization_error",
                model: d
              }), Vx(p, u, B ? "candidate_aborted" : "candidate_error"), void eC.warn(p, "Discarding background summarization due to generation error", {
                summarization: {
                  ...I,
                  errorKind: m.errorKind ?? "unknown",
                  runWasCancelled: R
                }
              });
              if (!0 === m.isPlaceholder) {
                U = !0, t.clearBackgroundSummarizationState(), aC.increment(p, 1, {
                  reason: B ? "abort_error" : "placeholder_summary",
                  model: d
                }), Vx(p, u, B ? "candidate_aborted" : "candidate_error");
                const e = m.errorKind ?? "unknown",
                  r = {
                    summarization: {
                      ...I,
                      errorKind: e,
                      summarizationMode: l.backgroundSummarizationMode
                    }
                  };
                if (B ? eC.warn(p, "Discarding a placeholder summary from an aborted summarization", r) : eC.error(p, "Refusing to persist a placeholder summary; keeping the pre-summary context", r), !B && (l.backgroundSummarizationMode === c.X.WaitForCompletion || l.backgroundSummarizationMode === c.X.WaitForCompletionIfStarted)) throw new c.Y$({
                  errorKind: e,
                  summarizerModelId: d,
                  cause: w.rateLimitError
                });
                return;
              }
              const M = SS(t.getPrivacyMode()),
                q = b.length - h.length;
              q < 0 && eC.warn(p, "Clamping negative windowTail during compaction", {
                summarization: {
                  messagesForSummarizationCount: b.length,
                  messagesActuallySummarizedCount: h.length,
                  rawWindowTail: q
                }
              }), t.pushSummaryArchive((0, Ze.y2v)(t.getPrivacyMode(), {
                summarizedMessages: await Promise.all(h.filter(e => !e.providerOptions?.cursor?.isSummary).map(async e => {
                  const r = M.serialize(e),
                    n = await (0, a.Bk)(r);
                  return await t.getBlobStore().setBlob(p, n, r), n;
                })),
                summary: v.summary,
                summaryMessage: await (async () => {
                  const e = M.serialize(f),
                    r = await (0, a.Bk)(e);
                  return await t.getBlobStore().setBlob(p, r, e), r;
                })(),
                windowTail: Math.max(0, q)
              }));
              const D = t.backgroundSummarizationGenerationDurationMs;
              t.clearBackgroundSummarizationState(), t.tokenDetailsStaleAfterSummarization = !0;
              const N = void 0 !== o.getNamedAgentSelfDocument ? await async function (e, t, r, n) {
                let s;
                try {
                  s = await r();
                } catch (r) {
                  return Yx.warn(e, "[self-document] refresh load failed; keeping stale copy", {
                    error: r
                  }), t;
                }
                let o = !1,
                  i = !1;
                const a = t.map(e => {
                  if (o || "user" !== e.role) return e;
                  const t = (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED);
                  if ("user" !== t.role) return e;
                  const r = t.content;
                  if ("string" == typeof r) {
                    const a = nE(r, s);
                    return void 0 === a ? e : (o = !0, a === r ? e : (i = !0, (0, g.uT)({
                      ...t,
                      content: a
                    }, n)));
                  }
                  let a = !1;
                  const c = r.map(e => {
                    if (o || "text" !== e.type) return e;
                    const t = nE(e.text, s);
                    return void 0 === t ? e : (o = !0, t === e.text ? e : (a = !0, {
                      ...e,
                      text: t
                    }));
                  });
                  return a ? (i = !0, (0, g.uT)({
                    ...t,
                    content: c
                  }, n)) : e;
                });
                return i ? a : t;
              }(p, S, o.getNamedAgentSelfDocument, t.getPrivacyMode()) : S;
              r.clearMessages(), r.appendMessages(N);
              const F = _.slice(s.length);
              r.appendMessages(F), t.messageCountAtLastCompaction = r.getMessages().length, t.retainCompletedAskQuestionReceipts(function (e) {
                const t = new Set();
                for (const r of e) if ("assistant" === r.role && Array.isArray(r.content)) for (const e of r.content) {
                  if ("tool-call" !== e.type || !kE(e.toolName)) continue;
                  const r = SE(e.args) ?? e.toolCallId;
                  r.length > 0 && t.add(r);
                }
                return t;
              }(r.getMessages()));
              const $ = Ge(N) + Ge(F),
                L = k,
                j = rC(F);
              if (eC.info(p, "Persisted completed summarization", {
                summarization: {
                  ...I,
                  messagesSummarizedCount: s.length,
                  messagesNotSummarizedCount: F.length,
                  additionalMessagesUserCount: j.userMessages,
                  additionalMessagesSystemCount: j.systemMessages,
                  additionalMessagesAssistantCount: j.assistantMessages,
                  additionalMessagesToolMessageCount: j.toolMessages,
                  additionalMessagesToolCallCount: j.toolCalls,
                  persistedEstimatedTokens: $,
                  hadError: !0 === m.hadError,
                  errorKind: !0 === m.hadError ? m.errorKind ?? "unknown" : "none",
                  model: L
                }
              }), cC.increment(p, 1, {
                hadError: !0 === m.hadError ? "true" : "false",
                errorKind: !0 === m.hadError ? m.errorKind ?? "unknown" : "none",
                model: d
              }), uC.histogram(p, $, {
                model: d
              }), dC.histogram(p, j.userMessages, {
                model: d,
                kind: "user_message"
              }), dC.histogram(p, j.systemMessages, {
                model: d,
                kind: "system_message"
              }), dC.histogram(p, j.assistantMessages, {
                model: d,
                kind: "assistant_message"
              }), dC.histogram(p, j.toolMessages, {
                model: d,
                kind: "tool_message"
              }), dC.histogram(p, j.toolCalls, {
                model: d,
                kind: "tool_call"
              }), t.clearSelfSummaryInputLimitFailureTokenCount(), P?.(), void 0 !== T && (this.compactionSegmentWrites = mE(this.compactionSegmentWrites, p.withDetached(), l.resourceAccessor, {
                compactionDir: T,
                messages: s,
                rawSummary: w.text
              })), nC.histogram(p, A, {
                strategy: x,
                triggerReason: E,
                model: L,
                summarizerType: C
              }), null !== D) {
                const e = Math.max(0, D - A);
                lC.histogram(p, e, {
                  model: d
                });
              }
              oC.increment(p, 1, {
                strategy: x,
                triggerReason: E,
                isToolCall: !0 === l.isToolCall ? "true" : "false",
                model: L,
                summarizerType: C,
                ...(0, O.Kw)(p)
              });
              const G = rC(h),
                z = se(p);
              !function (e, t) {
                Kx(e, t, {
                  phase: "persisted"
                });
              }(p, u), z.trackSummarizationTriggered(p, {
                userMessageCountBeforeSummarization: G.userMessages,
                toolCallCountBeforeSummarization: G.toolCalls,
                summaryLengthInChars: v.summary.length,
                summarizationModelId: d,
                mainModelId: o.modelId,
                summarizerType: C,
                summarizationStartInvocationId: u.startInvocationId,
                summarizationPersistInvocationId: l.currentInvocationId,
                triggerTokensUsed: u.startUsedTokens,
                triggerTokensMax: u.startMaxTokens,
                additionalMessagesCount: F.length,
                additionalUserMessageCount: j.userMessages,
                additionalSystemMessageCount: j.systemMessages,
                additionalAssistantMessageCount: j.assistantMessages,
                additionalToolMessageCount: j.toolMessages,
                additionalToolCallCount: j.toolCalls,
                summaryLifecycleId: u.lifecycle?.summaryLifecycleId
              });
              const H = [...y, ...F],
                W = new Set(y),
                K = new Set(S.flatMap((e, t) => W.has(e) ? [t] : [])),
                V = [...N.filter((e, t) => e === f || !0 === e.providerOptions?.cursor?.isSummary || K.has(t)), ...F];
              return z.trackSummarizationPersistedForQualityGrading?.(p, {
                preSummarizationMessages: h,
                modelSummaryText: v.summary.safeTransform(() => w.text),
                persistedSummaryMessage: f,
                effectiveContextMessages: V,
                preservedTailMessages: H,
                summarizerType: C,
                summarizationHadError: !0 === m.hadError,
                summarizationErrorKind: !0 === m.hadError ? m.errorKind ?? "unknown" : void 0,
                summarizationModelId: d,
                mainModelId: o.modelId,
                summarizationStartInvocationId: u.startInvocationId,
                summarizationPersistInvocationId: l.currentInvocationId
              }), void 0 !== pC(o, i) && eC.info(p, "Summary includes transcript pointer", {
                summarization: {
                  conversationId: o.conversationId
                }
              }), v.summary;
            } catch (e) {
              throw U = !0, e;
            } finally {
              l.backgroundSummarizationMode !== c.X.WaitForCompletion && l.backgroundSummarizationMode !== c.X.WaitForCompletionIfStarted && l.backgroundSummarizationMode !== c.X.BackgroundAndPersistIfCompleted || (await n.sendUpdate(p, (0, Ze.btc)(s.L.summaryCompleted(N, !!U || void 0), Ye.Y.UNSPECIFIED)));
            }
          } catch (e) {
            u.error = e, u.hasError = !0;
          } finally {
            XE(u);
          }
        }
      }