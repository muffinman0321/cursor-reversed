async runTurnLoop(parentCtx, rootPromptExecutor, stateHandler, initialTurn, toolsGenerator, mcpTools, repositoryInfo, requestContext, onStateUpdate) {
        const env_5 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource62(env_5, createSpan(parentCtx.withName("runTurnLoop")), false);
          const ctx = span.ctx;
          await this.cancelPendingAgentResponseComparison();
          this.responseComparisonPendingUiAttempted = false;
          this.responseComparisonModelStepStarted = false;
          this.responseComparisonWarmupsInTurn = 0;
          this.responseComparisonCandidate = void 0;
          const turnStartTime = performance.now();
          let totalToolCallsInTurn = 0;
          const turnToolCountingState = new ToolCountingStateTracker();
          const turnToolCountingMiddleware = createToolCountingMiddleware(turnToolCountingState);
          const wrappedRootPromptExecutor = turnToolCountingMiddleware(rootPromptExecutor);
          const hadPreviousAssistantMessage = wrappedRootPromptExecutor.getMessages().some(message => message.role === "assistant");
          const initialTodos = await Promise.all(stateHandler.todos.map(todoRef => todoRef.get(ctx)));
          const initialTodoCount = initialTodos.length;
          const hadUnfinishedTodosAtStart = initialTodos.some(todo => todo.status === TodoStatus.PENDING || todo.status === TodoStatus.IN_PROGRESS);
          const unfinishedTodosAtStart = initialTodos.filter(todo => todo.status === TodoStatus.PENDING || todo.status === TodoStatus.IN_PROGRESS).length;
          let turn = initialTurn;
          let currentMcpTools = mcpTools;
          let assistantMessagesSinceLastReflectGeneral = 0;
          const cliReflectGeneralReminderInterval = this.config.featureFlags?.cliReflectGeneralConfig?.stepsUntilForcedFollowUp ?? DEFAULT_CLI_REFLECT_GENERAL_REMINDER_INTERVAL;
          const cliReflectGeneralMaxFollowUpsPerTurn = this.config.featureFlags?.cliReflectGeneralConfig?.maxForcedFollowUpsPerTurn ?? DEFAULT_CLI_REFLECT_GENERAL_MAX_FOLLOW_UPS_PER_TURN;
          const cliReflectGeneralReminderText = this.config.featureFlags?.cliReflectGeneralConfig?.forcedFollowUpMessage ?? DEFAULT_CLI_REFLECT_GENERAL_REMINDER_TEXT;
          let cliReflectGeneralFollowUpsSentInTurn = 0;
          const userMessage = await initialTurn.userMessage.get(ctx);
          stateHandler.setMode(stateHandler.resolveTurnMode(userMessage));
          const stepLimit = Math.min(this.config.maxSteps, this.config.clientMaxSteps ?? Number.POSITIVE_INFINITY);
          if (!Number.isFinite(stepLimit) || stepLimit <= 0) {
            throw new Error("Max steps must be a finite number greater than 0");
          }
          const fileOperationLockManager = new FileOperationLockManager();
          await this.maybeAdoptPendingSummary(ctx, stateHandler, rootPromptExecutor, requestContext);
          this.markRestoredTokenDetailsStaleAfterCompaction(ctx, stateHandler, rootPromptExecutor);
          try {
            let previousStepCount = turn.steps.length;
            let previousMode = stateHandler.mode;
            let previousQueuedMessageSource = "none";
            let finalAssistantMessageCharacterCount;
            let finalAssistantMessageUxStats;
            const emptyResponseRetryTurnBudget = {
              retriesUsed: 0
            };
            const singleMessageLoopKeepTurnBudget = {
              repliesKept: 0
            };
            let conflictBarrierInjectionsRemaining = 2;
            for (let step = 0; step < stepLimit && !ctx.signal.aborted; step++) {
              try {
                const currentMode = stateHandler.mode;
                if (previousMode !== void 0 && currentMode !== void 0 && currentMode !== previousMode) {
                  const modeReminder = stateHandler.generateModeChangeContent(this.config, requestContext, previousMode);
                  logger73.info(ctx, "Mode changed, adding nudge", {
                    previousMode,
                    newMode: currentMode
                  });
                  if (modeReminder) {
                    await rootPromptExecutor.appendMessages(toRedactedCoreMessages([{
                      role: "user",
                      content: modeReminder
                    }], stateHandler.getPrivacyMode()));
                  }
                  previousMode = currentMode;
                }
                const readPathsBefore = new Set(stateHandler.readPaths);
                const {
                  hasToolCall,
                  responseMessages,
                  toolCallIdentityResolver
                } = await this.executeStepWithMetrics(ctx, turn, {
                  wrappedPromptExecutor: wrappedRootPromptExecutor,
                  rootPromptExecutor
                }, stateHandler, toolsGenerator, currentMcpTools, repositoryInfo, requestContext, fileOperationLockManager, onStateUpdate, previousQueuedMessageSource, emptyResponseRetryTurnBudget, singleMessageLoopKeepTurnBudget);
                const toolCallsInStep = responseMessages.filter(message => message.role === "tool").length;
                totalToolCallsInTurn += toolCallsInStep;
                const assistantMessagesInStep = countAssistantMessages(responseMessages);
                const hasReflectGeneralCall = hasReflectGeneralToolCall(responseMessages, toolCallIdentityResolver);
                if (hasReflectGeneralCall) {
                  assistantMessagesSinceLastReflectGeneral = 0;
                } else {
                  assistantMessagesSinceLastReflectGeneral += assistantMessagesInStep;
                }
                previousStepCount = turn.steps.length;
                await this.applyPostStepProcessing(ctx, turn, rootPromptExecutor, stateHandler, hasToolCall, responseMessages, onStateUpdate);
                const isLastIteration = step === stepLimit - 1;
                let updatedTurn = turn;
                let hasQueuedMessages = false;
                let queuedMessageSource = "none";
                let hasQueuedUserTurn = false;
                let updatedMcpTools = currentMcpTools;
                const queuedAction = await this.conversationActionReceiver.peek(ctx);
                if (queuedAction?.action.case === "asyncAskQuestionCompletionAction") {
                  logger73.info(ctx, "Found queued AsyncAskQuestionCompletionAction - processing immediately", {
                    originalToolCallId: queuedAction.action.value.originalToolCallId
                  });
                  await this.conversationActionReceiver.pop(ctx);
                  const completionAction = queuedAction.action.value;
                  const application = await applyAskQuestionCompletion(ctx, {
                    action: completionAction,
                    stateHandler,
                    turn,
                    rootPromptExecutor,
                    resultFormat: "json-object"
                  });
                  if (application.outcome === "applied") {
                    const syntheticModelCallId = (0, import_node_crypto31.randomUUID)();
                    await this.interactionListener.sendUpdate(ctx, RedactedUpdates.toolCallStarted(application.recordedToolCallId, application.toolCall, syntheticModelCallId));
                    await this.interactionListener.sendUpdate(ctx, RedactedUpdates.toolCallCompleted(application.recordedToolCallId, application.toolCall, syntheticModelCallId));
                    logger73.info(ctx, "Injected async completion into current turn", {
                      originalToolCallId: completionAction.originalToolCallId,
                      resultCase: completionAction.result?.result.case
                    });
                    totalToolCallsInTurn += 1;
                    hasQueuedMessages = true;
                    queuedMessageSource = "asyncAskQuestionCompletion";
                  } else {
                    logger73.info(ctx, "Dropped queued async completion", {
                      originalToolCallId: completionAction.originalToolCallId,
                      outcome: application.outcome
                    });
                  }
                }
                if (!isLastIteration) {
                  const modeBeforeQueuedTurns = stateHandler.mode;
                  const result = await this.consumeQueuedUserMessagesAndMaybeCreateNewTurns(ctx, stateHandler, turn, currentMcpTools, onStateUpdate);
                  if (stateHandler.mode !== modeBeforeQueuedTurns) {
                    previousMode = stateHandler.mode;
                  }
                  updatedTurn = result.turn;
                  hasQueuedMessages = hasQueuedMessages || result.hasQueuedMessages;
                  if (result.hasQueuedMessages) {
                    queuedMessageSource = "consumeQueuedUserMessages";
                  }
                  hasQueuedUserTurn = result.hasQueuedMessages;
                  updatedMcpTools = result.mcpTools;
                }
                const crossedReflectReminderThreshold = !hasReflectGeneralCall && assistantMessagesInStep > 0 && Math.floor((assistantMessagesSinceLastReflectGeneral - assistantMessagesInStep) / cliReflectGeneralReminderInterval) < Math.floor(assistantMessagesSinceLastReflectGeneral / cliReflectGeneralReminderInterval);
                const canInjectReflectReminderThisTurn = cliReflectGeneralMaxFollowUpsPerTurn === -1 || cliReflectGeneralFollowUpsSentInTurn < cliReflectGeneralMaxFollowUpsPerTurn;
                if (!isLastIteration && !hasQueuedUserTurn && crossedReflectReminderThreshold && canInjectReflectReminderThisTurn && (await this.shouldInjectCliReflectGeneralFollowUp(ctx, stateHandler, turn, toolsGenerator, updatedMcpTools, repositoryInfo, requestContext, fileOperationLockManager))) {
                  updatedTurn = await this.createCliReflectGeneralFollowUpTurn(ctx, stateHandler, turn, cliReflectGeneralReminderText, requestContext, onStateUpdate);
                  hasQueuedMessages = true;
                  queuedMessageSource = "cliReflectGeneralFollowUp";
                  cliReflectGeneralFollowUpsSentInTurn += 1;
                  logger73.info(ctx, "Injected CLI reflect-general follow-up", {
                    assistantMessagesSinceLastReflectGeneral,
                    cliReflectGeneralFollowUpsSentInTurn,
                    cliReflectGeneralMaxFollowUpsPerTurn
                  });
                }
                turn = updatedTurn;
                currentMcpTools = updatedMcpTools;
                const hostRequestedTurnEnd = this.config.isTurnEndRequested?.() === true;
                const hasEnded = !hasToolCall && !hasQueuedMessages || isLastIteration || hostRequestedTurnEnd;
                if (!hasToolCall && !hasQueuedMessages && conflictBarrierInjectionsRemaining > 0 && !isLastIteration && this.config.featureFlags?.enableAgentStoreConflictNotices === true && (await this.maybeInjectPreFinalConflictBarrier(ctx, rootPromptExecutor, stateHandler.getPrivacyMode()))) {
                  conflictBarrierInjectionsRemaining -= 1;
                  this.responseComparisonCandidate = void 0;
                  continue;
                }
                if (!hasEnded) {
                  this.responseComparisonCandidate = void 0;
                } else if (hasToolCall || hasQueuedMessages) {
                  this.responseComparisonCandidate = void 0;
                  await this.finalizePendingAgentResponseComparison(false);
                }
                if (hasEnded) {
                  try {
                    finalAssistantMessageCharacterCount = getFinalAssistantMessageCharacterCount(responseMessages);
                  } catch (error3) {
                    logger73.error(ctx, "Failed to count final assistant message characters", error3);
                    finalAssistantMessageCharacterCount = void 0;
                  }
                  if (this.config.featureFlags?.collectModelUxStats !== false) {
                    let uxStatsObservation;
                    try {
                      uxStatsObservation = getFinalAssistantMessageUxStatsObservation(responseMessages, {
                        replaceRe2js: this.config.featureFlags?.replaceRe2js === true
                      });
                      finalAssistantMessageUxStats = uxStatsObservation?.stats;
                    } catch (error3) {
                      logger73.error(ctx, "Failed to analyze final assistant message UX stats", error3);
                      finalAssistantMessageUxStats = void 0;
                    }
                    if (uxStatsObservation !== void 0) {
                      try {
                        recordFinalAssistantMessageUxStatsDurations(ctx, uxStatsObservation.timings);
                      } catch (error3) {
                        logger73.error(ctx, "Failed to record final assistant message UX stats duration", error3);
                      }
                    }
                  }
                }
                previousQueuedMessageSource = queuedMessageSource;
                if (hasEnded && stateHandler.backgroundSummarizationPromiseInfo !== null) {
                  const backgroundSummarizationPromiseInfo = stateHandler.backgroundSummarizationPromiseInfo;
                  const tokenDetails = stateHandler.tokenDetails;
                  const isSelfSummary = backgroundSummarizationPromiseInfo.summarizerType === "self";
                  const shouldPersistForTokenThreshold = shouldPersistBackgroundSummarization(tokenDetails.usedTokens, tokenDetails.maxTokens, this.config.backgroundSummarizationProps);
                  const endOfTurnMessages = this.promptMessageReadCache.unwrap(rootPromptExecutor.getMessages());
                  const imageCountAtTurnEnd = countImagePartsInMessages(endOfTurnMessages);
                  const shouldPersistForImageThreshold = imageCountAtTurnEnd >= IMAGE_SUMMARIZATION_TRIGGER_COUNT;
                  const shouldPersist = shouldPersistForTokenThreshold || shouldPersistForImageThreshold || persistsWithoutThreshold(backgroundSummarizationPromiseInfo);
                  const completedPersistTriggerReason = shouldPersistForImageThreshold ? "approaching_image_limit" : isSelfSummary ? "self_summary_completed" : "threshold_met";
                  if (shouldPersist) {
                    if (stateHandler.backgroundSummarizationHasCompleted) {
                      if (stateHandler.shouldSuppressSelfSummaryAfterInputLimitFailure(tokenDetails.usedTokens)) {
                        emitSummaryLifecycleDeferred(ctx, backgroundSummarizationPromiseInfo, "self_summary_suppressed_after_input_limit");
                        logger73.info(ctx, "[summarization-discard] At end of turn, suppressing completed self-summary persistence after input-limit failure", {
                          usedTokens: tokenDetails.usedTokens,
                          selfSummaryInputLimitFailureTokenCount: stateHandler.selfSummaryInputLimitFailureTokenCount,
                          imageCountAtTurnEnd,
                          imageThreshold: IMAGE_SUMMARIZATION_TRIGGER_COUNT,
                          shouldPersistForImageThreshold
                        });
                      } else {
                        logger73.info(ctx, "[summarization-persist] At end of turn, background summarization has completed and persistence threshold has been hit. Persisting summarization.", {
                          usedTokens: tokenDetails.usedTokens,
                          maxTokens: tokenDetails.maxTokens,
                          imageCountAtTurnEnd,
                          imageThreshold: IMAGE_SUMMARIZATION_TRIGGER_COUNT,
                          shouldPersistForImageThreshold
                        });
                        await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
                          backgroundSummarizationMode: BackgroundSummarizationMode.BackgroundAndPersistIfCompleted,
                          currentInvocationId: stateHandler.lastStepInvocationId,
                          isToolCall: totalToolCallsInTurn > 0,
                          triggerReason: completedPersistTriggerReason,
                          resourceAccessor: this.resourceAccessor
                        });
                      }
                    } else {
                      const overageThreshold = getSignificantOverageThreshold(tokenDetails.maxTokens);
                      const shouldBlockForTokenOverage = isSignificantlyOverTokenLimit(tokenDetails);
                      const shouldBlockForImageThreshold = shouldPersistForImageThreshold;
                      if (shouldBlockForTokenOverage || shouldBlockForImageThreshold) {
                        logger73.info(ctx, shouldBlockForImageThreshold ? "[summarization-persist] At end of turn, blocking on background summarization before persistence because image count reached threshold" : "[summarization-persist] At end of turn, blocking on background summarization because token usage significantly exceeds max tokens", {
                          usedTokens: tokenDetails.usedTokens,
                          maxTokens: tokenDetails.maxTokens,
                          overageThreshold,
                          imageCountAtTurnEnd,
                          imageThreshold: IMAGE_SUMMARIZATION_TRIGGER_COUNT,
                          blockedForImageThreshold: shouldBlockForImageThreshold,
                          blockedForTokenOverage: shouldBlockForTokenOverage
                        });
                        await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
                          backgroundSummarizationMode: BackgroundSummarizationMode.WaitForCompletion,
                          currentInvocationId: stateHandler.lastStepInvocationId,
                          isToolCall: totalToolCallsInTurn > 0,
                          triggerReason: shouldBlockForImageThreshold ? "approaching_image_limit" : "significantly_over_token_limit",
                          resourceAccessor: this.resourceAccessor
                        });
                      } else {
                        emitSummaryLifecycleDeferred(ctx, backgroundSummarizationPromiseInfo, "generation_running_at_turn_end");
                        logger73.info(ctx, "[summarization-discard] At end of turn, persistence threshold is met, but we are discarding background summarization as it has not completed", {
                          usedTokens: tokenDetails.usedTokens,
                          maxTokens: tokenDetails.maxTokens,
                          imageCountAtTurnEnd,
                          imageThreshold: IMAGE_SUMMARIZATION_TRIGGER_COUNT,
                          shouldPersistForImageThreshold
                        });
                        backgroundSummarizationDiscarded.increment(ctx, 1, {
                          reason: "not_completed",
                          model: backgroundSummarizationPromiseInfo.modelId
                        });
                      }
                    }
                  } else {
                    if (isSelfSummary) {
                      emitSummaryLifecycleDeferred(ctx, backgroundSummarizationPromiseInfo, "persistence_threshold_not_met");
                      logger73.info(ctx, "[summarization-discard] At end of turn, discarding self-summary as persistence threshold is not met", {
                        usedTokens: tokenDetails.usedTokens,
                        maxTokens: tokenDetails.maxTokens,
                        imageCountAtTurnEnd,
                        imageThreshold: IMAGE_SUMMARIZATION_TRIGGER_COUNT,
                        shouldPersistForImageThreshold,
                        backgroundSummarizationHasCompleted: stateHandler.backgroundSummarizationHasCompleted
                      });
                      backgroundSummarizationDiscarded.increment(ctx, 1, {
                        reason: "self_summary_persist_threshold_not_met",
                        model: backgroundSummarizationPromiseInfo.modelId
                      });
                    } else {
                      logger73.info(ctx, "[summarization-discard] At end of turn, we are discarding background summarization as persistence threshold is not met", {
                        usedTokens: tokenDetails.usedTokens,
                        maxTokens: tokenDetails.maxTokens,
                        imageCountAtTurnEnd,
                        imageThreshold: IMAGE_SUMMARIZATION_TRIGGER_COUNT,
                        shouldPersistForImageThreshold,
                        backgroundSummarizationConfig: this.config.backgroundSummarizationProps,
                        backgroundSummarizationHasCompleted: stateHandler.backgroundSummarizationHasCompleted
                      });
                      const completed = stateHandler.backgroundSummarizationHasCompleted;
                      const triggerThreshold = getBackgroundSummarizationTriggerThreshold(tokenDetails.maxTokens, this.config.backgroundSummarizationProps);
                      let reason = completed ? "threshold_not_met_completed" : "threshold_not_met_not_completed";
                      const thresholdSignificantlyGreaterThanUsedTokens = triggerThreshold !== void 0 && tokenDetails.usedTokens < triggerThreshold * .6;
                      if (thresholdSignificantlyGreaterThanUsedTokens) {
                        reason = "incorrectly_triggered_summarization";
                      }
                      emitSummaryLifecycleDeferred(ctx, backgroundSummarizationPromiseInfo, thresholdSignificantlyGreaterThanUsedTokens ? "incorrectly_triggered" : "persistence_threshold_not_met");
                      backgroundSummarizationDiscarded.increment(ctx, 1, {
                        reason,
                        model: backgroundSummarizationPromiseInfo.modelId
                      });
                    }
                  }
                }
                if (hasEnded && stateHandler.backgroundSummarizationPromiseInfo !== null) {
                  const backgroundSummarizationPromiseInfo = stateHandler.backgroundSummarizationPromiseInfo;
                  const messagesUndergoingSummarization = stateHandler.messagesUndergoingSummarization;
                  if (backgroundSummarizationPromiseInfo.kind === "live_generation" && messagesUndergoingSummarization !== null && this.config.conversationId !== void 0) {
                    this.config.pendingSummaryStore?.reparkPendingGeneration?.({
                      conversationId: this.config.conversationId,
                      promiseInfo: backgroundSummarizationPromiseInfo,
                      messagesSummarized: messagesUndergoingSummarization
                    });
                  }
                  if (stateHandler.backgroundSummarizationCancellationToken) {
                    stateHandler.backgroundSummarizationCancellationToken.cancelled = true;
                    stateHandler.backgroundSummarizationCancellationToken.onCancelled?.();
                  }
                  logBackgroundSummarizationFailure(backgroundSummarizationPromiseInfo.promise, backgroundSummarizationPromiseInfo.modelId, ctx.get(loggerKey));
                }
                if (hasEnded && !hasToolCall && !hasQueuedMessages) {
                  await this.finalizePendingAgentResponseComparison(true);
                }
                const lastTurn = await stateHandler.turns.at(-1)?.get(ctx);
                if (lastTurn instanceof AgentConversationTurnHandle) {
                  const lastStep = await lastTurn.steps.at(-1)?.get(ctx);
                  if (lastStep?.message.case === "toolCall" && lastStep.message.value.tool.case === "createPlanToolCall" && lastStep.message.value.tool.value.result?.result?.case === "success") {
                    logger73.info(ctx, "Plan created, breaking out of turn loop");
                    this.responseComparisonCandidate = void 0;
                    await this.cancelPendingAgentResponseComparison();
                    break;
                  }
                }
                if (hostRequestedTurnEnd) {
                  logger73.info(ctx, "Host requested turn end after this step");
                  break;
                }
                if (!hasToolCall && !hasQueuedMessages) {
                  break;
                }
                if (!this.config.doNotFailOnMaxSteps && isLastIteration) {
                  throw new MaxStepsReachedError2(stepLimit);
                }
              } finally {
                agentStepCount.increment(ctx, 1, {});
              }
            }
            try {
              const finalTodos = await Promise.all(stateHandler.todos.map(todoRef => todoRef.get(ctx)));
              const unfinishedTodoCount = finalTodos.filter(todo => todo.status === TodoStatus.PENDING || todo.status === TodoStatus.IN_PROGRESS).length;
              if (unfinishedTodoCount > 0) {
                unfinishedTodosMetric.increment(ctx, unfinishedTodoCount);
                logger73.info(ctx, "Turn ended with unfinished todos", {
                  unfinishedTodoCount
                });
              }
              const eventTracker = getAgentEventTracker(ctx);
              const finalTodoCount = finalTodos.length;
              eventTracker.trackUnfinishedTodos(ctx, {
                unfinishedTodoCount
              });
              if (finalTodoCount > initialTodoCount) {
                const createdTodoCount = finalTodoCount - initialTodoCount;
                eventTracker.trackUnfinishedTodosWhenCreatedTodos(ctx, {
                  unfinishedTodoCount,
                  createdTodoCount
                });
              }
              if (hadUnfinishedTodosAtStart) {
                eventTracker.trackUnfinishedTodosWhenHadUnfinishedTodosAtStart(ctx, {
                  unfinishedTodosAtEnd: unfinishedTodoCount,
                  unfinishedTodosAtStart
                });
              }
            } catch (error3) {
              logger73.error(ctx, "Failed to track unfinished todos metric", error3);
            }
            const turnDuration = performance.now() - turnStartTime;
            agentTurnDuration.histogram(ctx, turnDuration);
            agentTurnResult.increment(ctx, 1, {
              outcome: "success",
              error_class: "none",
              newConversation: hadPreviousAssistantMessage ? "false" : "true",
              isauto: getIsAutoFromContext(ctx) ? "true" : "false",
              ispremium: getIsPremiumFromContext(ctx) ? "true" : "false",
              isanysphereteam: getIsAnysphereTeamFromContext(ctx) ? "true" : "false",
              isuserapikey: getIsUserApiKeyFromContext(ctx) ? "true" : "false",
              issubagent: getIsSubagentFromContext(ctx) ? "true" : "false",
              autoroutingreason: getAutoRoutingReasonFromContext(ctx)
            });
            if (finalAssistantMessageCharacterCount !== void 0) {
              try {
                finalAssistantMessageCharacters.histogram(ctx, finalAssistantMessageCharacterCount);
              } catch (error3) {
                logger73.error(ctx, "Failed to record final assistant message character metric", error3);
              }
            }
            if (finalAssistantMessageUxStats !== void 0) {
              try {
                for (const stat25 of FINAL_ASSISTANT_MESSAGE_UX_STAT_NAMES) {
                  finalAssistantMessageUxStatsMetric.histogram(ctx, finalAssistantMessageUxStats[stat25], {
                    stat: stat25
                  });
                }
              } catch (error3) {
                logger73.error(ctx, "Failed to record final assistant message UX stats metric", error3);
              }
            }
            await this.interactionListener.sendUpdate(ctx, RedactedUpdates.stepCompleted(stateHandler.getPrivacyMode(), turn.steps.length, Math.round(turnDuration)));
            const getFeedbackRequestDetails = this.config.featureFlags?.getFeedbackRequestDetails;
            if (getFeedbackRequestDetails !== void 0 && !getIsSubagentFromContext(ctx)) {
              const feedbackRequestId = getRequestId(ctx);
              if (feedbackRequestId !== void 0) {
                this.interactionListener.enqueuePostTurnEndedWork?.(async () => {
                  try {
                    if (!hadPreviousAssistantMessage) {
                      return;
                    }
                    const feedbackRequestDetails = await getFeedbackRequestDetails({
                      canonicalModelName: this.config.canonicalModelName
                    });
                    if (feedbackRequestDetails === void 0) {
                      return;
                    }
                    await this.interactionListener.sendUpdate(ctx, RedactedUpdates.feedbackRequest(feedbackRequestId, this.config.canonicalModelName, stateHandler.getPrivacyMode(), feedbackRequestDetails.categories, feedbackRequestDetails.categoryGroups ?? [], {
                      title: feedbackRequestDetails.title,
                      negativeTitle: feedbackRequestDetails.negativeTitle,
                      commentPlaceholder: feedbackRequestDetails.commentPlaceholder
                    }));
                  } catch (err) {
                    logger73.error(ctx, "Failed to emit feedback request", err);
                  }
                });
              }
            }
            agentToolCallsPerTurn.histogram(ctx, totalToolCallsInTurn, {
              outcome: "success",
              ...getClientVersionMetricTagsFromContext(ctx),
              ...getSdkFlavorMetricTagFromContext(ctx),
              "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
            });
            const modelName = this.config.modelId ?? "unknown";
            unifiedHandlerNumberOfToolCalls.histogram(ctx, totalToolCallsInTurn, {
              model: modelName,
              hasFailedToolCalls: turnToolCountingState.hasFailedToolCalls(),
              hasUnexpectedToolCallErrors: turnToolCountingState.hasUnexpectedToolCallErrors(),
              success: "true",
              errorName: "none"
            });
            const eventTrackerForToolCalls = getAgentEventTracker(ctx);
            eventTrackerForToolCalls.trackNumberOfToolCalls(ctx, {
              numberOfToolCalls: totalToolCallsInTurn,
              numberOfFailedToolCalls: turnToolCountingState.getFailedToolCallCount(),
              numberOfUnexpectedToolCallErrors: turnToolCountingState.getUnexpectedToolCallErrorCount(),
              success: true
            });
          } catch (error3) {
            await this.cancelPendingAgentResponseComparison();
            const turnDuration = performance.now() - turnStartTime;
            let outcome = "error";
            if (ctx.signal.aborted) {
              outcome = "aborted";
            }
            const failureTelemetry = getTurnFailureTelemetrySink(ctx);
            const turnResultLabels = {
              outcome,
              error_class: outcome === "error" ? classifyTurnError(error3) : "none",
              newConversation: hadPreviousAssistantMessage ? "false" : "true",
              isauto: getIsAutoFromContext(ctx) ? "true" : "false",
              ispremium: getIsPremiumFromContext(ctx) ? "true" : "false",
              isanysphereteam: getIsAnysphereTeamFromContext(ctx) ? "true" : "false",
              isuserapikey: getIsUserApiKeyFromContext(ctx) ? "true" : "false",
              issubagent: getIsSubagentFromContext(ctx) ? "true" : "false",
              autoroutingreason: getAutoRoutingReasonFromContext(ctx)
            };
            failureTelemetry.book(() => {
              agentTurnDuration.histogram(ctx, turnDuration);
              agentTurnResult.increment(ctx, 1, turnResultLabels);
            });
            const toolCallsPerTurnLabels = {
              outcome,
              ...getClientVersionMetricTagsFromContext(ctx),
              ...getSdkFlavorMetricTagFromContext(ctx),
              "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
            };
            const modelName = this.config.modelId ?? "unknown";
            const errorName = error3 instanceof Error ? errorNameTag(error3) : "unknown";
            const toolCallCountLabels = {
              model: modelName,
              hasFailedToolCalls: turnToolCountingState.hasFailedToolCalls(),
              hasUnexpectedToolCallErrors: turnToolCountingState.hasUnexpectedToolCallErrors(),
              success: "false",
              errorName
            };
            const numberOfToolCalls = {
              numberOfToolCalls: totalToolCallsInTurn,
              numberOfFailedToolCalls: turnToolCountingState.getFailedToolCallCount(),
              numberOfUnexpectedToolCallErrors: turnToolCountingState.getUnexpectedToolCallErrorCount(),
              success: false
            };
            failureTelemetry.book(() => {
              agentToolCallsPerTurn.histogram(ctx, totalToolCallsInTurn, toolCallsPerTurnLabels);
              unifiedHandlerNumberOfToolCalls.histogram(ctx, totalToolCallsInTurn, toolCallCountLabels);
              getAgentEventTracker(ctx).trackNumberOfToolCalls(ctx, numberOfToolCalls);
            });
            await this.interactionListener.sendUpdate(ctx, RedactedUpdates.stepCompleted(stateHandler.getPrivacyMode(), turn.steps.length, Math.round(turnDuration)));
            throw error3;
          }
        } catch (e_5) {
          env_5.error = e_5;
          env_5.hasError = true;
        } finally {
          __disposeResources62(env_5);
        }
      }