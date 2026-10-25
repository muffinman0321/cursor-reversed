async runWithMaxTokensRetry(parentCtx, rootPromptExecutor, fn, emptyResponseRetryTurnBudget, singleMessageLoopKeepTurnBudget) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource62(env_3, createSpan(parentCtx.withName("runWithMaxTokensRetry")), false);
          const ctx = spanCtxt.ctx;
          let didAddOutputTokenReminder = false;
          let outputTokenLimitRetryCount = 0;
          let didRetryAfterSingleMessageLoop = false;
          let didRetryAfterEmptyResponse = false;
          let didRetryAfterProviderDecodeError = false;
          let lastSingleMessageLoopKind;
          let lastSingleMessageLoopFingerprint;
          let lastRetryError;
          const singleMessageLoopDetection = resolveAgentSingleMessageLoopDetection(this.config);
          const isSingleMessageLoopRetryEnabled = singleMessageLoopDetection?.responseAction === "retry_once";
          const reportSingleMessageLoopStage = stage => {
            if (lastSingleMessageLoopKind === void 0 || lastSingleMessageLoopFingerprint === void 0) {
              return;
            }
            reportLoopMitigationObservation(singleMessageLoopDetection?.reporting, {
              loopKind: lastSingleMessageLoopKind,
              evidenceFingerprint: lastSingleMessageLoopFingerprint,
              mitigation: "single_message_retry",
              stage
            });
          };
          const countLoopRetryOutcome = (outcome, loopKind) => incrementLoopRetryOutcome(ctx, outcome, loopKind, singleMessageLoopDetection?.loopedAgainAction ?? "fail");
          const turnCanKeepLoopedAgain = singleMessageLoopKeepTurnBudget !== void 0 && singleMessageLoopKeepTurnBudget.repliesKept < MAX_KEPT_LOOPED_AGAIN_REPLIES_PER_TURN;
          for (let i = 0; i < MAX_RETRY_ITERATIONS; i++) {
            let loopedAgain;
            const retryDebug = {
              didAddOutputTokenReminder,
              outputTokenLimitRetryCount,
              didRetryAfterEmptyResponse,
              didRetryAfterProviderDecodeError,
              retryLoopIteration: i,
              emptyResponseRetryTurnBudget,
              singleMessageLoopDetection: didRetryAfterSingleMessageLoop && turnCanKeepLoopedAgain && singleMessageLoopDetection?.loopedAgainAction === "keep" ? observeLoopedAgain(singleMessageLoopDetection, observation => {
                loopedAgain ??= observation;
              }) : singleMessageLoopDetection
            };
            try {
              const result = await fn(ctx, retryDebug);
              if (loopedAgain !== void 0) {
                if (singleMessageLoopKeepTurnBudget !== void 0) {
                  singleMessageLoopKeepTurnBudget.repliesKept += 1;
                }
                countLoopRetryOutcome("kept", loopedAgain.loopKind);
                reportSingleMessageLoopStage("kept");
                logShimFiring(ctx, singleMessageLoopKeep.applied(void 0, {
                  log: {
                    loop_kind: loopedAgain.loopKind
                  }
                }));
                logger73.warn(ctx, "Single-message loop detected again after retry; keeping the reply", {
                  loopKind: loopedAgain.loopKind,
                  repetitions: loopedAgain.repetitions,
                  period: loopedAgain.period
                });
              } else if (didRetryAfterSingleMessageLoop) {
                countLoopRetryOutcome("recovered", lastSingleMessageLoopKind);
              }
              if (didRetryAfterProviderDecodeError) {
                incrementProviderDecodeRetryOutcome(ctx, "recovered");
              }
              return result;
            } catch (error3) {
              if (loopedAgain !== void 0 && (error3 instanceof OutputTokensLimitExceededError || error3 instanceof EmptyResponseRetryError && !didRetryAfterEmptyResponse || willRetryProviderDecodeError(error3, retryDebug))) {
                countLoopRetryOutcome("looped_again", loopedAgain.loopKind);
                reportSingleMessageLoopStage("looped_again");
                logger73.warn(ctx, "Single-message loop detected again after retry", {
                  loopKind: loopedAgain.loopKind,
                  repetitions: loopedAgain.repetitions,
                  period: loopedAgain.period
                });
                throw new AgentLoopError({
                  loopType: "singleMessage",
                  loopKind: loopedAgain.loopKind,
                  repetitions: loopedAgain.repetitions,
                  period: loopedAgain.period,
                  evidenceFingerprint: loopedAgain.evidenceFingerprint
                });
              }
              if (error3 instanceof OutputTokensLimitExceededError) {
                outputTokenLimitRetryCount += 1;
                if (!didAddOutputTokenReminder) {
                  didAddOutputTokenReminder = true;
                  rootPromptExecutor.appendMessages(toRedactedCoreMessages([{
                    role: "user",
                    content: "<system_reminder>Your response was cut off because it exceeded the output token limit. Please break your work into smaller pieces. Continue from where you left off.</system_reminder>"
                  }], PrivacyMode.UNSPECIFIED));
                  logger73.info(ctx, "Hit max tokens error, added reminder");
                } else {
                  logger73.info(ctx, "Hit max tokens error, but already added reminder");
                }
              } else if (error3 instanceof EmptyResponseRetryError && !didRetryAfterEmptyResponse) {
                didRetryAfterEmptyResponse = true;
                if (emptyResponseRetryTurnBudget !== void 0) {
                  emptyResponseRetryTurnBudget.retriesUsed += 1;
                }
                const keptStoppedStep = error3.stoppedStep !== void 0 && this.config.featureFlags?.emptyResponseRetryKeepsStoppedStep === true && hasStreamedAssistantOutput(error3.stoppedStep.messages) ? error3.stoppedStep : void 0;
                if (keptStoppedStep !== void 0) {
                  rootPromptExecutor.appendMessages(toRedactedCoreMessages(keptStoppedStep.messages, keptStoppedStep.privacyMode));
                }
                if (error3.needsContinuationMessage || keptStoppedStep !== void 0) {
                  const continuationMessage = error3.continuationMessage ?? (error3.retryAction === "retry_missing_send_message" ? createProjectSendMessageVisibilityReminder() : {
                    role: "user",
                    content: EMPTY_RESPONSE_CONTINUATION_MESSAGE
                  });
                  rootPromptExecutor.appendMessages(toRedactedCoreMessages([continuationMessage], PrivacyMode.UNSPECIFIED));
                }
                logger73.info(ctx, "nal.empty_response.retrying", {
                  retryAction: error3.retryAction,
                  needsContinuationMessage: error3.needsContinuationMessage,
                  keptStoppedStep: keptStoppedStep !== void 0,
                  turnRetriesUsed: emptyResponseRetryTurnBudget?.retriesUsed,
                  maxEmptyResponseRetriesPerTurn: MAX_EMPTY_RESPONSE_RETRIES_PER_TURN
                });
              } else if (isSingleMessageLoopRetryEnabled && error3 instanceof AgentLoopError && error3.loopType === "singleMessage") {
                if (didRetryAfterSingleMessageLoop) {
                  countLoopRetryOutcome("looped_again", error3.singleMessageLoopKind);
                  reportSingleMessageLoopStage("looped_again");
                  lastSingleMessageLoopKind = error3.singleMessageLoopKind;
                  logger73.warn(ctx, "Single-message loop detected again after retry", {
                    loopKind: error3.singleMessageLoopKind,
                    repetitions: error3.repetitions,
                    period: error3.period
                  });
                  throw error3;
                }
                didRetryAfterSingleMessageLoop = true;
                lastSingleMessageLoopKind = error3.singleMessageLoopKind;
                lastSingleMessageLoopFingerprint = error3.evidenceFingerprint;
                countLoopRetryOutcome("retried", lastSingleMessageLoopKind);
                reportSingleMessageLoopStage("applied");
                logShimFiring(ctx, singleMessageLoopRetry.applied(void 0, {
                  log: {
                    loop_kind: lastSingleMessageLoopKind ?? "single_message_multi_line"
                  }
                }));
                const reminder = createLoopReminderMessage({
                  kind: error3.singleMessageLoopKind ?? "single_message_multi_line"
                });
                rootPromptExecutor.appendMessages(toRedactedCoreMessages([reminder], PrivacyMode.UNSPECIFIED));
                logger73.info(ctx, "Single-message loop detected, added reminder and retrying", {
                  loopKind: error3.singleMessageLoopKind,
                  repetitions: error3.repetitions,
                  period: error3.period
                });
              } else if (willRetryProviderDecodeError(error3, retryDebug)) {
                didRetryAfterProviderDecodeError = true;
                incrementProviderDecodeRetryOutcome(ctx, "retried");
                logger73.info(ctx, "Provider rejected sampled output before any tool ran; retrying step");
              } else {
                if (isProviderDecodeError(error3)) {
                  incrementProviderDecodeRetryOutcome(ctx, didRetryAfterProviderDecodeError ? "failed_again" : "ineligible");
                }
                if (didRetryAfterSingleMessageLoop) {
                  reportSingleMessageLoopStage("failed");
                }
                throw error3;
              }
              lastRetryError = error3;
            }
          }
          if (didRetryAfterSingleMessageLoop) {
            countLoopRetryOutcome("exhausted", lastSingleMessageLoopKind);
            reportSingleMessageLoopStage("exhausted");
          }
          throw new StepRetriesExhaustedError("step-retries", {
            cause: lastRetryError
          });
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources62(env_3);
        }
      }
      async runWithSummarizationRetry(parentCtx, stateHandler, rootPromptExecutor, requestContext, tools, extraT, descriptionProps, fn) {
        const env_4 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource62(env_4, createSpan(parentCtx.withName("runWithSummarizationRetry")), false);
          const ctx = spanCtxt.ctx;
          const automationTriggerContext = this.getAutomationTriggerContext(rootPromptExecutor.getMessages());
          let lastRetryError;
          for (let i = 0; i < 5; i++) {
            if (i > 0) {
              this.throwIfAbortedDuringSummarizationRetry(ctx);
            }
            try {
              const evalCompletionMode = EVAL_ENFORCED_WAIT_FOR_SUMMARIZATION_COMPLETION(ctx);
              const forcedSummarizationMode = shouldForceSummarizationForTesting(this.promptMessageReadCache.unwrap(rootPromptExecutor.getMessages()), evalCompletionMode);
              if (forcedSummarizationMode !== void 0) {
                logger73.info(ctx, "[summarization-trigger] Force summarization triggered", {
                  evalCompletionMode,
                  mode: forcedSummarizationMode
                });
                await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
                  backgroundSummarizationMode: forcedSummarizationMode,
                  fullSummarization: true,
                  triggerReason: "force_dev_testing",
                  currentInvocationId: stateHandler.lastStepInvocationId,
                  resourceAccessor: this.resourceAccessor,
                  tools,
                  extraT,
                  descriptionProps,
                  automationTriggerContext
                });
              }
              if (stateHandler.backgroundSummarizationPromiseInfo !== null && stateHandler.backgroundSummarizationHasCompleted && !stateHandler.shouldSuppressSelfSummaryAfterInputLimitFailure(stateHandler.tokenDetails.usedTokens)) {
                const midLoopTokenDetails = stateHandler.tokenDetails;
                const wouldMeetPersistThreshold = shouldPersistBackgroundSummarization(midLoopTokenDetails.usedTokens, midLoopTokenDetails.maxTokens, this.config.backgroundSummarizationProps);
                const wouldMeetTriggerThreshold = shouldStartBackgroundSummarization(midLoopTokenDetails.usedTokens, midLoopTokenDetails.maxTokens, this.config.backgroundSummarizationProps);
                const requireTriggerThreshold = this.config.backgroundSummarizationProps.requireTriggerThresholdForMidLoopPersist === true;
                const imageCountMidLoop = countImagePartsInMessages(this.promptMessageReadCache.unwrap(rootPromptExecutor.getMessages()));
                const shouldPersistForImageThresholdMidLoop = imageCountMidLoop >= IMAGE_SUMMARIZATION_TRIGGER_COUNT;
                const shouldPersistMidLoop = shouldPersistForImageThresholdMidLoop || !requireTriggerThreshold || wouldMeetTriggerThreshold || persistsWithoutThreshold(stateHandler.backgroundSummarizationPromiseInfo);
                logger73.info(ctx, "[summarization-persist] Mid-loop background summarization persistence: checking persist threshold", {
                  usedTokens: midLoopTokenDetails.usedTokens,
                  maxTokens: midLoopTokenDetails.maxTokens,
                  unusedTokens: midLoopTokenDetails.maxTokens - midLoopTokenDetails.usedTokens,
                  wouldMeetPersistThreshold,
                  wouldMeetTriggerThreshold,
                  requireTriggerThreshold,
                  imageCountMidLoop,
                  imageThreshold: IMAGE_SUMMARIZATION_TRIGGER_COUNT,
                  shouldPersistForImageThresholdMidLoop,
                  shouldPersistMidLoop,
                  triggerThreshold: getBackgroundSummarizationTriggerThreshold(midLoopTokenDetails.maxTokens, this.config.backgroundSummarizationProps),
                  persistConfig: {
                    unusedTokensThreshold: this.config.backgroundSummarizationProps.unusedTokensThresholdToPersistBackgroundSummarization,
                    unusedPercentTokensThreshold: this.config.backgroundSummarizationProps.unusedPercentTokensThresholdToPersistBackgroundSummarization
                  }
                });
                if (shouldPersistMidLoop) {
                  await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
                    backgroundSummarizationMode: BackgroundSummarizationMode.BackgroundAndPersistIfCompleted,
                    triggerReason: shouldPersistForImageThresholdMidLoop && !wouldMeetTriggerThreshold ? "approaching_image_limit" : "approaching_token_limit",
                    currentInvocationId: stateHandler.lastStepInvocationId,
                    resourceAccessor: this.resourceAccessor,
                    tools,
                    extraT,
                    descriptionProps,
                    automationTriggerContext
                  });
                } else {
                  emitSummaryLifecycleDeferred(ctx, stateHandler.backgroundSummarizationPromiseInfo, "persistence_threshold_not_met");
                }
              }
              if (stateHandler.backgroundSummarizationPromiseInfo !== null && !stateHandler.backgroundSummarizationHasCompleted) {
                const currentTokenDetails = stateHandler.tokenDetails;
                if (isSignificantlyOverTokenLimit(currentTokenDetails)) {
                  logger73.info(ctx, "[summarization-persist] Blocking on background summarization because token usage significantly exceeds max tokens", {
                    usedTokens: currentTokenDetails.usedTokens,
                    maxTokens: currentTokenDetails.maxTokens,
                    overageThreshold: getSignificantOverageThreshold(currentTokenDetails.maxTokens)
                  });
                  await withCloudAgentPreAgentTurnPrepPhase(ctx, "preAgentSummarizationMs", () => this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
                    backgroundSummarizationMode: BackgroundSummarizationMode.WaitForCompletion,
                    triggerReason: "significantly_over_token_limit",
                    currentInvocationId: stateHandler.lastStepInvocationId,
                    resourceAccessor: this.resourceAccessor,
                    tools,
                    extraT,
                    descriptionProps,
                    automationTriggerContext
                  }));
                }
              }
              const messagesBeforeImageCompaction = this.promptMessageReadCache.unwrap(rootPromptExecutor.getMessages());
              const imageCount = countImagePartsInMessages(messagesBeforeImageCompaction);
              if (imageCount >= IMAGE_SUMMARIZATION_TRIGGER_COUNT) {
                logger73.info(ctx, "Image count reached threshold; starting background summarization", {
                  imageCount,
                  triggerCount: IMAGE_SUMMARIZATION_TRIGGER_COUNT
                });
                await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
                  backgroundSummarizationMode: BackgroundSummarizationMode.Background,
                  triggerReason: "approaching_image_limit",
                  currentInvocationId: stateHandler.lastStepInvocationId,
                  resourceAccessor: this.resourceAccessor,
                  tools,
                  extraT,
                  descriptionProps,
                  automationTriggerContext
                });
              }
              if (this.config.maxSteps === 1 && this.config.featureFlags?.cloudAgentProactiveTokenLimitError === true && !stateHandler.tokenDetailsStaleAfterSummarization) {
                const td = stateHandler.tokenDetails;
                if (shouldPersistBackgroundSummarization(td.usedTokens, td.maxTokens, this.config.backgroundSummarizationProps) && !(await this.shouldDeferProactiveCompaction(ctx, td))) {
                  const useProactiveSelfSummarization = this.config.featureFlags?.cloudAgentProactiveSelfSummarization === true;
                  logger73.info(ctx, useProactiveSelfSummarization ? "[cloud-summarization] Token usage hit configured threshold, throwing ProactiveSummarizationThresholdError to trigger compaction" : "[cloud-summarization] Token usage hit configured threshold, throwing InputTokenLimitError to trigger external compaction", {
                    usedTokens: td.usedTokens,
                    maxTokens: td.maxTokens,
                    useProactiveSelfSummarization
                  });
                  throw useProactiveSelfSummarization ? new ProactiveSummarizationThresholdError() : new InputTokenLimitError();
                }
              }
              return await fn(ctx);
            } catch (error3) {
              const isProactiveSummarizationThresholdError = error3 instanceof ProactiveSummarizationThresholdError;
              const isTokenLimitError = SummarizationHandler.isTokenLimitError(error3);
              const isImagePartsLimitError = isTooManyImagesOrDocumentsError(error3);
              if (isProactiveSummarizationThresholdError || isTokenLimitError || isImagePartsLimitError) {
                this.throwIfAbortedDuringSummarizationRetry(ctx);
                const wouldUseSelfSummary = this.orchestrator.canUseSelfSummary({
                  tools,
                  extraT
                });
                logger73.info(ctx, isImagePartsLimitError ? "[summarization-trigger] Hit image limit error, running blocking summarization in order to compress context" : isProactiveSummarizationThresholdError ? "[summarization-trigger] Hit configured summarization threshold, running blocking summarization in order to compress context" : "[summarization-trigger] Hit token limit error, running blocking summarization in order to compress context");
                const forceExternalModel = isTokenLimitError || isImagePartsLimitError ? true : void 0;
                const summarizationOptions = {
                  backgroundSummarizationMode: BackgroundSummarizationMode.WaitForCompletion,
                  currentInvocationId: stateHandler.lastStepInvocationId,
                  triggerReason: isImagePartsLimitError ? "approaching_image_limit" : isProactiveSummarizationThresholdError ? "approaching_token_limit" : wouldUseSelfSummary ? "fallback_on_limit_error" : "input_token_limit_error",
                  resourceAccessor: this.resourceAccessor,
                  forceExternalModel,
                  tools,
                  extraT,
                  descriptionProps,
                  automationTriggerContext
                };
                await withCloudAgentPreAgentTurnPrepPhase(ctx, "preAgentSummarizationMs", async () => {
                  try {
                    await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, summarizationOptions);
                  } catch (summarizationError) {
                    const selfSummaryHitTokenLimit = wouldUseSelfSummary && SummarizationHandler.isInputOrOutputTokenLimitError(summarizationError);
                    const adoptedSelfSummaryHitTokenLimit = forceExternalModel === true && selfSummaryHitTokenLimit;
                    const shouldFallbackToExternalSummarization = adoptedSelfSummaryHitTokenLimit || this.config.featureFlags?.cloudAgentProactiveSelfSummarization === true && forceExternalModel !== true && selfSummaryHitTokenLimit;
                    if (!shouldFallbackToExternalSummarization) {
                      throw summarizationError;
                    }
                    logger73.info(ctx, adoptedSelfSummaryHitTokenLimit ? "[summarization-trigger] Adopted in-flight self-summary hit token limit, running the forced external summarization" : "[summarization-trigger] Self-summary hit token limit, falling back to external summarization");
                    await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
                      ...summarizationOptions,
                      triggerReason: "fallback_on_limit_error",
                      forceExternalModel: true
                    });
                  }
                });
                lastRetryError = error3;
                continue;
              }
              throw error3;
            }
          }
          this.throwIfAbortedDuringSummarizationRetry(ctx);
          throw new StepRetriesExhaustedError("summarization-retries", {
            cause: lastRetryError
          });
        } catch (e_4) {
          env_4.error = e_4;
          env_4.hasError = true;
        } finally {
          __disposeResources62(env_4);
        }
      }
      throwIfAbortedDuringSummarizationRetry(ctx) {
        if (!ctx.signal.aborted || this.config.stopSummarizationRetriesOnAbort?.() !== true) {
          return;
        }
        logger73.info(ctx, "[summarization-trigger] Step aborted; not retrying summarization", getAbortReasonInfo(ctx.signal.reason));
        ctx.signal.throwIfAborted();
      }