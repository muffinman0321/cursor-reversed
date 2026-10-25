async consumeQueuedUserMessagesAndMaybeCreateNewTurns(ctx, stateHandler, currentTurn, currentMcpTools, onStateUpdate) {
        let turn = currentTurn;
        let hasQueuedMessages = false;
        let mcpTools = currentMcpTools;
        while (true) {
          const queuedAction = await this.conversationActionReceiver.peek(ctx);
          if (queuedAction?.action.case === "asyncAskQuestionCompletionAction") {
            logger73.warn(ctx, "Found AsyncAskQuestionCompletionAction in queue handler - should have been handled by inline handler", {
              originalToolCallId: queuedAction.action.value.originalToolCallId
            });
            break;
          }
          if (queuedAction?.action.case !== "userMessageAction") {
            break;
          }
          const {
            userMessage: queuedMsg,
            requestContext: queuedReqContext
          } = queuedAction.action.value;
          if (!queuedMsg) {
            throw new Error("User message is required");
          }
          let consumedClaimedInjection = false;
          if (this.conversationActionReceiver.peekIsClaimedInjection?.() === true) {
            await this.conversationActionReceiver.pop(ctx);
            consumedClaimedInjection = true;
          }
          const turnMsg = await turn.userMessage.get(ctx);
          const shouldCreateNewTurn = turnMsg.messageId !== queuedMsg.messageId;
          if (!shouldCreateNewTurn || queuedReqContext === void 0) {
            logger73.info(ctx, "Queued user message consumption decision", {
              queuedMessageId: queuedMsg.messageId,
              currentTurnMessageId: turnMsg.messageId,
              decision: shouldCreateNewTurn ? "new_turn_created" : "already_has_turn",
              missingQueuedRequestContext: queuedReqContext === void 0,
              immediatelyUpdateStateOnNewTurn: this.config.immediatelyUpdateStateOnNewTurn,
              fireAndForgetCheckpoints: this.config.fireAndForgetCheckpoints
            });
          }
          if (shouldCreateNewTurn) {
            try {
              ensureUserMessageTiming(queuedMsg);
              const persistedUserMessage = fromRedactedUserMessage2(queuedMsg, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
              if (consumedClaimedInjection) {
                persistedUserMessage.turnSteer = true;
              }
              await this.interactionListener.sendUpdate(ctx, RedactedUpdates.userMessageAppended(consumedClaimedInjection ? toRedactedUserMessage2(persistedUserMessage, stateHandler.getPrivacyMode()) : queuedMsg));
              turn = await stateHandler.createAgentTurn(ctx, persistedUserMessage, queuedReqContext ? fromRedactedRequestContext(queuedReqContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : new RequestContext(), this.config, this.resourceAccessor);
              stateHandler.setMode(stateHandler.resolveTurnMode(persistedUserMessage));
            } catch (error3) {
              if (consumedClaimedInjection) {
                this.conversationActionReceiver.failConsumedInjectionDelivery?.();
              }
              throw error3;
            }
            hasQueuedMessages = true;
            if (this.config.immediatelyUpdateStateOnNewTurn) {
              if (this.config.fireAndForgetCheckpoints) {
                void stateHandler.computeNewStructure(ctx).then(async newState => {
                  if (onStateUpdate) {
                    await onStateUpdate(ctx, newState);
                  }
                }).catch(error3 => {
                  logger73.error(ctx, "Failed to persist checkpoint after creating queued turn", {
                    error: error3
                  });
                });
              } else {
                const newState = await stateHandler.computeNewStructure(ctx);
                if (onStateUpdate) {
                  await onStateUpdate(ctx, newState);
                }
              }
            }
          }
          if (!consumedClaimedInjection) {
            await this.conversationActionReceiver.pop(ctx);
          }
          const unredactedTools = queuedReqContext?.tools?.map(t => fromRedactedMcpToolDefinition(t, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)) ?? [];
          mcpTools = this.mergeRequestContextTools(currentMcpTools, unredactedTools);
        }
        return {
          turn,
          hasQueuedMessages,
          mcpTools
        };
      }
      async shouldInjectCliReflectGeneralFollowUp(ctx, stateHandler, turn, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager) {
        if (this.config.featureFlags?.enableCliReflectGeneralTool !== true) {
          return false;
        }
        const userMessage = await turn.userMessage.get(ctx);
        const mode = stateHandler.resolveStepMode(userMessage);
        return toolsGenerator({
          resourceAccessor: this.resourceAccessor,
          stateHandler,
          agentSessionId: this.config.agentSessionId,
          mcpTools,
          repositoryInfos: repositoryInfo,
          blobStore: stateHandler.getBlobStore(),
          mode,
          loggingContext: ctx,
          requestContext,
          fileOperationLockManager,
          smartModeClassifierMode: this.config.smartModeClassifierMode,
          smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
          autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
        }).hasTool("REFLECT_GENERAL");
      }
      async maybeInjectPreFinalConflictBarrier(ctx, rootPromptExecutor, privacyMode) {
        let executor;
        try {
          executor = this.resourceAccessor.get(agentStoreConflictNoticeExecutorResource);
        } catch {
          executor = void 0;
        }
        if (executor === void 0) {
          return false;
        }
        const isAbortSignalAborted = () => ctx.signal?.aborted === true;
        if (isAbortSignalAborted()) {
          return false;
        }
        const releaseConflictNoticeEvents = async eventIds => {
          if (eventIds.length === 0) {
            return;
          }
          try {
            await conflictNoticeRelease(executor, ctx, eventIds, this.config.conversationId !== void 0 ? {
              conversationId: this.config.conversationId
            } : void 0);
          } catch (releaseError) {
            logger73.warn(ctx, "Conflict barrier release failed", {
              error: releaseError
            });
          }
        };
        try {
          const result = await conflictNoticeSyncAndPeek(executor, ctx, {
            ...(this.config.conversationId !== void 0 ? {
              conversationId: this.config.conversationId
            } : {})
          });
          const timedOut = result.kind === "timed-out" ? "true" : "false";
          if (result.kind === "mount-passive") {
            agentStoreConflictBarrier.increment(ctx, 1, {
              outcome: "mount_passive",
              timed_out: timedOut
            });
            return false;
          }
          const reminder = result.kind === "completed" || result.kind === "timed-out" ? result.reminder : void 0;
          const eventIds = result.kind === "completed" || result.kind === "timed-out" ? result.events.map(event => event.eventId) : [];
          if (isAbortSignalAborted()) {
            await releaseConflictNoticeEvents(eventIds);
            return false;
          }
          if (reminder === void 0 || reminder.length === 0) {
            agentStoreConflictBarrier.increment(ctx, 1, {
              outcome: "checked",
              timed_out: timedOut
            });
            return false;
          }
          const sanitizedReminder = sanitizeSystemReminderContent(reminder);
          try {
            await rootPromptExecutor.appendMessages(toRedactedCoreMessages([{
              role: "user",
              content: `<system_reminder>
${sanitizedReminder}
</system_reminder>`
            }], privacyMode));
          } catch (error3) {
            await releaseConflictNoticeEvents(eventIds);
            throw error3;
          }
          try {
            await conflictNoticeAck(executor, ctx, eventIds, this.config.conversationId !== void 0 ? {
              conversationId: this.config.conversationId
            } : void 0);
          } catch (error3) {
            logger73.warn(ctx, "Conflict barrier ack failed", {
              error: error3
            });
            await releaseConflictNoticeEvents(eventIds);
          }
          agentStoreConflictBarrier.increment(ctx, 1, {
            outcome: "rescued",
            timed_out: timedOut
          });
          logger73.info(ctx, "Local-sync conflict turn-end barrier injected", {
            eventCount: eventIds.length,
            timedOut: result.kind === "timed-out"
          });
          return true;
        } catch (error3) {
          agentStoreConflictBarrier.increment(ctx, 1, {
            outcome: "error",
            timed_out: "false"
          });
          logger73.warn(ctx, "Conflict turn-end barrier failed", {
            error: error3
          });
          return false;
        }
      }
      async createCliReflectGeneralFollowUpTurn(ctx, stateHandler, _turn, reminderText, requestContext, onStateUpdate) {
        const syntheticUserMessage = new UserMessage({
          text: reminderText,
          messageId: (0, import_node_crypto31.randomUUID)(),
          isSimulatedMsg: true
        });
        ensureUserMessageTiming(syntheticUserMessage);
        await this.interactionListener.sendUpdate(ctx, toRedactedInteractionUpdate(Updates.userMessageAppended(syntheticUserMessage), stateHandler.getPrivacyMode()));
        const newTurn = await stateHandler.createAgentTurn(ctx, syntheticUserMessage, requestContext, this.config, this.resourceAccessor);
        if (this.config.immediatelyUpdateStateOnNewTurn) {
          if (this.config.fireAndForgetCheckpoints) {
            void stateHandler.computeNewStructure(ctx).then(async newState => {
              if (onStateUpdate) {
                await onStateUpdate(ctx, newState);
              }
            }).catch(error3 => {
              logger73.error(ctx, "Failed to persist checkpoint after creating CLI reflect-general follow-up turn", {
                error: error3
              });
            });
          } else {
            const newState = await stateHandler.computeNewStructure(ctx);
            if (onStateUpdate) {
              await onStateUpdate(ctx, newState);
            }
          }
        }
        return newTurn;
      }
      async shouldDeferProactiveCompaction(ctx, tokenDetails) {
        const shouldDefer = this.config.shouldDeferProactiveCompaction;
        if (shouldDefer === void 0 || isSignificantlyOverTokenLimit(tokenDetails)) {
          return false;
        }
        try {
          const deferred = await shouldDefer(ctx, tokenDetails);
          if (deferred) {
            logger73.info(ctx, "[cloud-summarization] Deferring proactive compaction while a background summarization is in flight", {
              usedTokens: tokenDetails.usedTokens,
              maxTokens: tokenDetails.maxTokens
            });
          }
          return deferred;
        } catch (error3) {
          logger73.warn(ctx, "[cloud-summarization] Proactive compaction deferral check failed; compacting", {
            error: error3
          });
          return false;
        }
      }
      markRestoredTokenDetailsStaleAfterCompaction(ctx, stateHandler, rootPromptExecutor) {
        if (this.config.maxSteps === 1) {
          return;
        }
        if (stateHandler.tokenDetailsStaleAfterSummarization) {
          return;
        }
        const tokenDetails = stateHandler.tokenDetails;
        const messages = rootPromptExecutor.getMessages();
        const wouldLaunchForRestoredCounts = this.orchestrator.shouldStartBackgroundSummarization(tokenDetails, messages, ctx);
        if (!wouldLaunchForRestoredCounts) {
          return;
        }
        const stale = computeRestoredTokenStaleness({
          messages,
          messageCountAtLastCompaction: stateHandler.messageCountAtLastCompaction
        });
        if (!stale) {
          return;
        }
        stateHandler.tokenDetailsStaleAfterSummarization = true;
        logger73.info(ctx, "[summarization-trigger] Restored token details predate the last compaction (no model call since); suppressing turn-start trigger until fresh usage arrives", {
          restoredUsedTokens: tokenDetails.usedTokens,
          maxTokens: tokenDetails.maxTokens,
          messageCountAtLastCompaction: stateHandler.messageCountAtLastCompaction,
          messageCount: messages.length
        });
      }
      async maybeAdoptPendingSummary(ctx, stateHandler, rootPromptExecutor, requestContext) {
        const store = this.config.pendingSummaryStore;
        const conversationId = this.config.conversationId;
        if (store === void 0 || conversationId === void 0) {
          return;
        }
        if (this.config.maxSteps === 1) {
          return;
        }
        if (stateHandler.backgroundSummarizationPromiseInfo !== null) {
          return;
        }
        const pendingGeneration = store.claimPendingGeneration?.(conversationId);
        if (pendingGeneration !== void 0) {
          const {
            promiseInfo,
            messagesSummarized
          } = pendingGeneration;
          stateHandler.setBackgroundSummarizationState(promiseInfo, messagesSummarized, {
            cancelled: false
          });
          return;
        }
        let adoptedModelId = "unknown";
        try {
          const currentMessages = rootPromptExecutor.getMessages();
          const adoption = await takePendingSummaryForAdoption({
            ctx,
            store,
            conversationId,
            privacyMode: stateHandler.getPrivacyMode(),
            currentMessages,
            stillWarrantsCompaction: record4 => {
              if (persistsWithoutThreshold(record4)) {
                return true;
              }
              const tokenDetails = stateHandler.tokenDetails;
              const backgroundSummarizationProps = {
                ...this.config.backgroundSummarizationProps,
                usedTokensThresholdToStartBackgroundSummarization: record4.usedTokensThresholdToStartBackgroundSummarization ?? this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                usedTokensThresholdToPersistBackgroundSummarization: record4.usedTokensThresholdToPersistBackgroundSummarization ?? this.config.backgroundSummarizationProps.usedTokensThresholdToPersistBackgroundSummarization
              };
              return shouldPersistBackgroundSummarization(tokenDetails.usedTokens, tokenDetails.maxTokens, backgroundSummarizationProps) || shouldStartBackgroundSummarization(record4.startUsedTokens, record4.startMaxTokens, backgroundSummarizationProps) || countImagePartsInMessages(this.promptMessageReadCache.unwrap(currentMessages)) >= IMAGE_SUMMARIZATION_TRIGGER_COUNT;
            }
          });
          if (adoption === void 0) {
            return;
          }
          const {
            record: record3,
            result,
            prefixMessages
          } = adoption;
          adoptedModelId = record3.modelId;
          if (record3.summarizerType === "self") {
            result.onPersisted = () => stateHandler.incrementSelfSummaryCount();
          }
          stateHandler.setBackgroundSummarizationState({
            kind: "pending_adoption",
            promise: Promise.resolve(result),
            modelId: record3.modelId,
            summarizerType: record3.summarizerType,
            startInvocationId: record3.startInvocationId,
            startUsedTokens: record3.startUsedTokens,
            startMaxTokens: record3.startMaxTokens,
            triggerReason: record3.triggerReason,
            lifecycle: record3.summaryLifecycleId === void 0 ? void 0 : resumeSummaryLifecycle({
              summaryLifecycleId: record3.summaryLifecycleId,
              summarizationModelId: record3.modelId,
              mainModelId: this.config.modelId,
              summarizerType: record3.summarizerType
            })
          }, prefixMessages, {
            cancelled: false
          });
          stateHandler.setBackgroundSummarizationHasCompleted(0);
          const persistedSummary = await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
            backgroundSummarizationMode: BackgroundSummarizationMode.BackgroundAndPersistIfCompleted,
            triggerReason: "pending_summary_adopted",
            currentInvocationId: stateHandler.lastStepInvocationId,
            resourceAccessor: this.resourceAccessor
          });
          const persisted = persistedSummary !== void 0;
          pendingSummaryAdoption.increment(ctx, 1, {
            model: record3.modelId,
            outcome: persisted ? "adopted" : "persist_declined"
          });
          logger73.info(ctx, persisted ? "[summarization-adopt] Adopted pending summary" : "[summarization-adopt] Pending summary passed validation but was not persisted", {
            model: record3.modelId,
            summarizerType: record3.summarizerType,
            messagesSummarizedCount: record3.messagesSummarizedCount,
            stashAgeMs: Date.now() - record3.createdAtMs
          });
        } catch (error3) {
          pendingSummaryAdoption.increment(ctx, 1, {
            model: adoptedModelId,
            outcome: "error"
          });
          logger73.warn(ctx, "[summarization-adopt] Failed to adopt pending summary; falling back to normal behavior", {
            error: error3
          });
          stateHandler.clearBackgroundSummarizationState();
        }
      }
      mergeRequestContextTools(existingTools, requestContextTools) {
        const mergedTools = [...existingTools];
        for (const maybeRedTool of requestContextTools) {
          const tool = "_privacyMode" in maybeRedTool ? fromRedactedMcpToolDefinition(maybeRedTool, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : maybeRedTool;
          const exists = mergedTools.some(t => t.name === tool.name);
          if (!exists) {
            mergedTools.push({
              name: tool.name,
              providerIdentifier: tool.providerIdentifier,
              toolName: tool.toolName,
              description: tool.description,
              inputSchema: mcpInputSchemaToJson(tool),
              clientKey: tool.providerIdentifier
            });
          }
        }
        return mergedTools;
      }
      async executeStepWithMetrics(ctx, turn, executors, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, onStateUpdate, previousQueuedMessageSource, emptyResponseRetryTurnBudget, singleMessageLoopKeepTurnBudget) {
        const {
          result,
          stepToolCountingState,
          toolCallIdentityResolver
        } = await this.executeStepWithCommonMetrics(ctx, turn, executors, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, (innerCtx, wrappedPromptExecutor, maxOutputTokenRetryDebug) => this.runStep(innerCtx, turn, wrappedPromptExecutor, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, onStateUpdate, previousQueuedMessageSource, maxOutputTokenRetryDebug), emptyResponseRetryTurnBudget, singleMessageLoopKeepTurnBudget);
        return {
          ...result,
          stepToolCountingState,
          toolCallIdentityResolver
        };
      }
      async buildStepSummarizationContext(ctx, turn, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager) {
        const userMessage = await turn.userMessage.get(ctx);
        const {
          tools,
          extraT,
          descriptionProps,
          toolSetHandle
        } = await buildSummarizationToolContext({
          ctx,
          config: this.config,
          toolsGenerator,
          resourceAccessor: this.resourceAccessor,
          stateHandler,
          mode: stateHandler.resolveStepMode(userMessage),
          mcpTools,
          repositoryInfos: repositoryInfo,
          requestContext,
          fileOperationLockManager,
          contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
        });
        return {
          tools,
          extraT,
          descriptionProps,
          toolCallIdentityResolver: toolSetHandle
        };
      }
      recordStepToolCallMetrics(ctx, stepToolCountingState) {
        const baseParallelToolCallTags = {
          hasFailedToolCalls: stepToolCountingState.hasFailedToolCalls(),
          hasUnexpectedToolCallErrors: stepToolCountingState.hasUnexpectedToolCallErrors(),
          success: "true",
          errorName: "none"
        };
        numberOfParallelToolCalls.histogram(ctx, stepToolCountingState.toolCallCount, baseParallelToolCallTags);
        if (stepToolCountingState.toolCallCount > 0) {
          numberOfParallelToolCallsWithAtLeastOneCall.histogram(ctx, stepToolCountingState.toolCallCount, {
            ...baseParallelToolCallTags,
            ...getClientVersionMetricTagsFromContext(ctx),
            "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
          });
        }
      }
      async executeStepWithCommonMetrics(ctx, turn, executors, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, runStep, emptyResponseRetryTurnBudget, singleMessageLoopKeepTurnBudget) {
        const stepToolCountingState = new ToolCountingStateTracker();
        const stepToolCountingMiddleware = createToolCountingMiddleware(stepToolCountingState);
        const stepWrappedExecutor = stepToolCountingMiddleware(executors.wrappedPromptExecutor);
        const {
          tools,
          extraT,
          descriptionProps,
          toolCallIdentityResolver
        } = await this.buildStepSummarizationContext(ctx, turn, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager);
        const result = await this.runWithSummarizationRetry(ctx, stateHandler, executors.rootPromptExecutor, requestContext, tools, extraT, descriptionProps, innerCtx => this.runWithMaxTokensRetry(innerCtx, executors.rootPromptExecutor, (retryCtx, maxOutputTokenRetryDebug) => {
          this.longReasoningStepAttemptUsage = void 0;
          return runStep(retryCtx, stepWrappedExecutor, maxOutputTokenRetryDebug);
        }, emptyResponseRetryTurnBudget, singleMessageLoopKeepTurnBudget));
        const acceptedAttemptUsage = this.longReasoningStepAttemptUsage;
        this.longReasoningStepAttemptUsage = void 0;
        if (acceptedAttemptUsage !== void 0) {
          this.observeLongReasoningReminderCall(ctx, turn, acceptedAttemptUsage.reasoningTokens);
        }
        this.recordStepToolCallMetrics(ctx, stepToolCountingState);
        return {
          result,
          stepToolCountingState,
          tools,
          toolCallIdentityResolver
        };
      }
      async applyPostStepProcessing(ctx, turn, rootPromptExecutor, stateHandler, hasToolCall, responseMessages, onStateUpdate) {
        if (hasToolCall && this.config.reminders && this.config.reminders.length > 0) {
          const currentTodos = await Promise.all(stateHandler.todos.map(t => t.get(ctx)));
          stateHandler.assertRootPromptBlobsLoadedForFullPromptRead();
          const conversationMessages = this.promptMessageReadCache.unwrap(rootPromptExecutor.getMessages());
          await applyRemindersToToolResults(responseMessages, this.config.reminders, currentTodos.map(t => fromRedactedTodoItem(t, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)), conversationMessages);
        }
        if (shouldTagToolCallIdsForCurrentContext(ctx)) {
          appendToolCallIdTagsToToolResults(responseMessages);
        }
        turn.appendPromptMessages(toRedactedCoreMessages(responseMessages, stateHandler.getPrivacyMode()));
        this.applyLongReasoningReminderAfterStep(ctx, turn, rootPromptExecutor, stateHandler.getPrivacyMode(), hasToolCall);
        if (this.config.messageHistoryModifier) {
          stateHandler.assertRootPromptBlobsLoadedForFullPromptRead();
          const currentMessages = fromRedactedCoreMessages(rootPromptExecutor.getMessages(), PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
          const modifiedHistory = this.config.messageHistoryModifier(currentMessages);
          if (modifiedHistory) {
            stateHandler.invalidateRootPromptPrefix();
            rootPromptExecutor.clearMessages();
            rootPromptExecutor.appendMessages(toRedactedCoreMessages(modifiedHistory, stateHandler.getPrivacyMode()));
          }
        }
        let persisted = Promise.resolve();
        if (this.config.fireAndForgetCheckpoints) {
          persisted = stateHandler.computeNewStructure(ctx).then(async currentState => {
            await onStateUpdate(ctx, currentState);
          }).catch(error3 => {
            logger73.error(ctx, "Failed to persist checkpoint after step", {
              error: error3
            });
          });
        } else {
          const currentState = await stateHandler.computeNewStructure(ctx);
          await onStateUpdate(ctx, currentState);
        }
        this.config.afterStepCheckpoint?.(ctx, persisted);
      }
      async setupStep(ctx, stateHandler, turn) {
        const setupStepStartMs = performance.now();
        const userMessage = await turn.userMessage.get(ctx);
        if (stateHandler.mode === void 0) {
          stateHandler.setMode(stateHandler.resolveTurnMode(userMessage));
        }
        const fileOperationLockManager = new FileOperationLockManager();
        ctx.get(cloudAgentTurnPrepGlueMsRecorderKey)?.("setupStepMs", performance.now() - setupStepStartMs);
        return {
          fileOperationLockManager
        };
      }
      async runSingleStep(parentCtx, rootPromptExecutor, stateHandler, turn, toolsGenerator, mcpTools, repositoryInfo, requestContext, onStateUpdate) {
        const env_6 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource62(env_6, createSpan(parentCtx.withName("runSingleStep")), false);
          const ctx = span.ctx;
          const {
            fileOperationLockManager
          } = await this.setupStep(ctx, stateHandler, turn);
          try {
            const {
              hasToolCall,
              responseMessages
            } = await this.executeStepWithMetrics(ctx, turn, {
              wrappedPromptExecutor: rootPromptExecutor,
              rootPromptExecutor
            }, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, onStateUpdate);
            await this.applyPostStepProcessing(ctx, turn, rootPromptExecutor, stateHandler, hasToolCall, responseMessages, onStateUpdate);
            return {
              hasToolCall
            };
          } finally {
            agentStepCount.increment(ctx, 1, {});
          }
        } catch (e_6) {
          env_6.error = e_6;
          env_6.hasError = true;
        } finally {
          __disposeResources62(env_6);
        }
      }
      async buildToolExecutionContext(ctx, stateHandler, toolCallRecorder, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, allowedToolNames, admittedEffectiveToolName) {
        const invocationId = getInvocationId(ctx);
        if (stateHandler.mode === void 0) {
          throw new Error("stateHandler.mode must be set before building tool execution context");
        }
        const mode = stateHandler.mode;
        const toolSetHandle = this.config.toolsGenerator({
          resourceAccessor: this.resourceAccessor,
          stateHandler,
          agentSessionId: this.config.agentSessionId,
          mcpTools,
          repositoryInfos: repositoryInfo,
          blobStore: stateHandler.getBlobStore(),
          mode,
          loggingContext: ctx,
          requestContext,
          fileOperationLockManager,
          smartModeClassifierMode: this.config.smartModeClassifierMode,
          smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
          autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
        });
        const modelVisibleTools = toolSetHandle.getStaticTools();
        const scopedModelVisibleTools = allowedToolNames === void 0 ? modelVisibleTools : modelVisibleTools.filter(tool => allowedToolNames.has(tool.name) || tool.name === admittedEffectiveToolName);
        const toolExecutionSet = toolSetHandle.getToolExecutionSet(scopedModelVisibleTools);
        const executableTools = getExecutableTools(toolExecutionSet);
        const directDynamicToolNames = getDirectDynamicToolNames(toolExecutionSet);
        const toolMap = createToolMap(executableTools);
        const renderProps = {
          allTools: extractToolMetadataMap(executableTools)
        };
        const userAutoRunInstructions = await this.getUserPermissionsFileAutoRunInstructions(ctx, requestContext);
        const projectAutoRunInstructions = this.getProjectPermissionsFileAutoRunInstructions(requestContext);
        const extraT = {
          repositoryInfos: repositoryInfo,
          shouldQueryProd: requestContext.repositoryInfoShouldQueryProd,
          stateHandler,
          strictArgParsing: this.config.strictArgParsing === true,
          modelVendor: this.config.modelInfo?.vendor,
          enableToolArgPreservation: this.config.enableToolArgPreservation === true,
          enableHookAdditionalContext: this.config.featureFlags?.enableHookAdditionalContext === true,
          enableAgentStoreConflictNoticeCollector: this.config.featureFlags?.enableAgentStoreConflictNotices === true,
          enableAgentStoreConflictNotices: this.config.featureFlags?.enableAgentStoreConflictNotices === true,
          writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
          onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
          workspacePaths: requestContext.env?.workspacePaths,
          userAutoRunInstructions,
          projectAutoRunInstructions,
          cursorRules: getAllRules(requestContext, this.config.nonFileRules, this.config.featureFlags),
          agentSkills: requestContext.agentSkills ?? [],
          contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
        };
        const interactionHandler = new InteractionHandler(toUnredactedInteractionListener(this.interactionListener, stateHandler.getPrivacyMode()), toolCallRecorder, invocationId, void 0, this.config.thinkingStyle, resolveAgentSingleMessageLoopDetection(this.config), this.createAfterAgentThoughtCallback(invocationId, requestContext));
        return {
          toolMap,
          interactionHandler,
          extraT,
          renderProps,
          directDynamicToolNames,
          recordToolCallResult: interactionHandler.recordToolCallResult.bind(interactionHandler)
        };
      }
      async buildDeferredToolExecutionContext(ctx, descriptor, stateHandler, mcpTools, splitStepData, requestContext, fileOperationLockManager, logMessage) {
        const lastTurnRef = stateHandler.turns[stateHandler.turns.length - 1];
        if (!lastTurnRef) {
          throw new Error("No turns in conversation state");
        }
        const turn = await lastTurnRef.get(ctx);
        if (!(turn instanceof AgentConversationTurnHandle)) {
          throw new Error("Expected last turn to be an agent turn");
        }
        const {
          stateHandler: splitStateHandler,
          toolCallRecorder,
          stateOps
        } = createSplitStepStateHandler(stateHandler, turn);
        const allowedToolNames = splitStepData.allowedToolNames ? new Set(splitStepData.allowedToolNames) : void 0;
        const admittedEffectiveToolName = getAdmittedEffectiveToolName(descriptor, allowedToolNames);
        const mergedMcpTools = this.mergeRequestContextTools(mcpTools, requestContext.tools);
        const executionContext = await this.buildToolExecutionContext(ctx, splitStateHandler, toolCallRecorder, mergedMcpTools, requestContext.repositoryInfo, requestContext, fileOperationLockManager, allowedToolNames, admittedEffectiveToolName);
        if (allowedToolNames !== void 0 && !allowedToolNames.has(executionContext.toolMap[descriptor.toolName]?.name ?? descriptor.toolName) && !executionContext.directDynamicToolNames.has(getEffectiveToolCallName(descriptor))) {
          logger73.warn(ctx, logMessage, {
            toolCallId: descriptor.toolCallId,
            toolName: descriptor.toolName,
            allowedToolCount: allowedToolNames.size
          });
        }
        splitStepData.stepReadPathDedup ??= new Set();
        executionContext.extraT.stepReadPathDedup = splitStepData.stepReadPathDedup;
        return {
          stateOps,
          ...executionContext
        };
      }
      async runModelStep(parentCtx, rootPromptExecutor, stateHandler, turn, toolsGenerator, mcpTools, repositoryInfo, requestContext, onStateUpdate) {
        const env_7 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource62(env_7, createSpan(parentCtx.withName("runModelStep")), false);
          const ctx = span.ctx;
          const {
            fileOperationLockManager
          } = await this.setupStep(ctx, stateHandler, turn);
          const {
            toolCallDescriptors,
            responseMessages,
            availableToolNames,
            steerPreemptedIdleSample
          } = await this.executeModelStepWithMetrics(ctx, turn, {
            wrappedPromptExecutor: rootPromptExecutor,
            rootPromptExecutor
          }, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, onStateUpdate);
          return {
            toolCallDescriptors,
            splitStepData: {
              modelResponseMessages: responseMessages,
              requestContext,
              allowedToolNames: availableToolNames,
              ...(steerPreemptedIdleSample === true ? {
                steerPreemptedIdleSample: true
              } : {})
            }
          };
        } catch (e_7) {
          env_7.error = e_7;
          env_7.hasError = true;
        } finally {
          __disposeResources62(env_7);
        }
      }
      async executeToolCall(ctx, descriptor, stateHandler, mcpTools, splitStepData, requestContext, fileOperationLockManager) {
        const {
          stateOps,
          toolMap,
          interactionHandler,
          extraT,
          recordToolCallResult,
          renderProps,
          directDynamicToolNames
        } = await this.buildDeferredToolExecutionContext(ctx, descriptor, stateHandler, mcpTools, splitStepData, requestContext, fileOperationLockManager, "Rejected deferred split-step tool call outside model-visible tool allowlist");
        const resultMessage = await executeDeferredToolCall(ctx, descriptor, toolMap, interactionHandler, extraT, recordToolCallResult, renderProps, void 0, void 0, directDynamicToolNames);
        return {
          toolCallId: descriptor.toolCallId,
          resultMessage,
          stateOps
        };
      }
      async prepareSubagent(ctx, descriptor, stateHandler, mcpTools, splitStepData, requestContext, fileOperationLockManager) {
        const {
          toolMap,
          extraT
        } = await this.buildDeferredToolExecutionContext(ctx, descriptor, stateHandler, mcpTools, splitStepData, requestContext, fileOperationLockManager, "Rejected deferred split-step subagent preparation outside model-visible tool allowlist");
        const effectiveToolName = getEffectiveToolCallName(descriptor);
        const tool = toolMap[effectiveToolName];
        if (tool === void 0) {
          throw new Error(`Tool not found: ${effectiveToolName}`);
        }
        if (tool.prepareSubagent === void 0) {
          throw new Error(`Tool does not support subagent preparation: ${effectiveToolName}`);
        }
        return await tool.prepareSubagent(ctx.with(toolCallNameKey, toolCallTelemetryName(tool, effectiveToolName)), getEffectiveToolCallArgs(descriptor), {
          toolCallId: descriptor.toolCallId,
          ...extraT
        });
      }