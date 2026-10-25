async runStep(parentCtx, turn, rootPromptExecutor, stateHandler, toolsGenerator, mcpTools, repositoryInfos, requestContext, fileOperationLockManager, onStateUpdate, previousQueuedMessageSource, maxOutputTokenRetryDebug) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource62(env_2, createSpan(parentCtx.withName("runStep")), false);
          const ctx = spanCtxt.ctx;
          const invocationId = getInvocationId(ctx);
          stateHandler.lastStepInvocationId = invocationId;
          spanCtxt.span.setAttribute("invocationId", invocationId);
          logger73.info(ctx, "Running step");
          const stepSetupStart = performance.now();
          const isFirstStep = turn.steps.length === 0;
          const isResponseComparisonFirstModelStep = !this.responseComparisonModelStepStarted;
          this.responseComparisonModelStepStarted = true;
          const interactionHandler = new InteractionHandler(toUnredactedInteractionListener(this.interactionListener, stateHandler.getPrivacyMode()), turn, invocationId, void 0, this.config.thinkingStyle, maxOutputTokenRetryDebug?.singleMessageLoopDetection ?? resolveAgentSingleMessageLoopDetection(this.config), this.createAfterAgentThoughtCallback(invocationId, requestContext));
          const userMessage = await turn.userMessage.get(ctx);
          const mode = stateHandler.resolveStepMode(userMessage);
          const toolsBuildStartMs = performance.now();
          const toolSetHandle = toolsGenerator({
            resourceAccessor: this.resourceAccessor,
            stateHandler,
            agentSessionId: this.config.agentSessionId,
            mcpTools,
            repositoryInfos,
            blobStore: stateHandler.getBlobStore(),
            mode,
            loggingContext: ctx,
            requestContext,
            fileOperationLockManager,
            smartModeClassifierMode: this.config.smartModeClassifierMode,
            smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
            autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
          });
          ctx.get(cloudAgentTurnPrepGlueMsRecorderKey)?.("toolsBuildMs", performance.now() - toolsBuildStartMs);
          const initialMessages = this.promptMessageReadCache.unwrap(rootPromptExecutor.getMessages());
          if (isFirstStep) {
            warnIfLongTrailingUserMessageRun(ctx, initialMessages, invocationId);
            const firstStepSetupMs = performance.now() - stepSetupStart;
            firstStepSetupDuration.histogram(ctx, firstStepSetupMs);
            ctx.get(firstStepSetupMsRecorderKey)?.(firstStepSetupMs);
          }
          trackPromptTokenUsage({
            ctx,
            mcpTools,
            requestContext,
            messages: initialMessages,
            selectedContext: userMessage.selectedContext,
            userInfoDisplayOptions: this.config.userInfoDisplayOptions,
            agentTokenLimit: this.config.agentTokenLimit,
            readToolName: toolSetHandle.getTool("READ")?.name,
            invocationId,
            modelInfo: this.config.modelInfo,
            featureFlags: this.config.featureFlags,
            stateHandler,
            mcpMetaToolServerCount: getToolSetMcpMetaToolServerCount(toolSetHandle),
            messageTokenEstimates: this.promptMessageReadCache.tokenEstimates,
            skillCatalogToolBudget: getSkillCatalogToolBudget(toolSetHandle, this.config.userInfoDisplayOptions)
          });
          const userAutoRunInstructions = await this.getUserPermissionsFileAutoRunInstructions(ctx, requestContext);
          const projectAutoRunInstructions = this.getProjectPermissionsFileAutoRunInstructions(requestContext);
          let responseComparisonMessages = this.config.agentResponseComparison === void 0 ? void 0 : [...initialMessages];
          let responseComparisonTools = this.config.agentResponseComparison === void 0 ? void 0 : Object.freeze(toAgentTools(toolSetHandle.getStaticTools(), toolSetHandle.getDescriptionProps()));
          if (isResponseComparisonFirstModelStep && responseComparisonMessages !== void 0 && responseComparisonTools !== void 0) {
            await this.preparePendingAgentResponseComparison({
              ctx,
              parentInvocationId: invocationId,
              messages: responseComparisonMessages,
              tools: responseComparisonTools,
              privacyMode: stateHandler.getPrivacyMode()
            });
          }
          let result;
          let checkpointedPendingToolCalls;
          let pendingToolCallsCheckpointWrite;
          try {
            result = rootPromptExecutor.executeToolStream(stepModelCallContext(ctx, maxOutputTokenRetryDebug), stateHandler, interactionHandler, toolSetHandle.getToolExecutionSet(), {
              repositoryInfos,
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
            }, interactionHandler.recordToolCallResult.bind(interactionHandler), toolSetHandle.getDescriptionProps(), this.config.maxSteps === 1 ? void 0 : async pending => {
              const pendingToolCallStartedAtMs = Date.now();
              const toolExecutionSet = toolSetHandle.getToolExecutionSet();
              const allowedToolNames = toolExecutionSet.modelVisibleTools.map(tool => tool.name);
              const pendingWithContracts = (pending ?? []).map(p2 => enrichPendingToolCallJson(p2, {
                resolveIdentity: input => toolSetHandle.resolveToolCallIdentity(input),
                toolExecutionSet,
                allowedToolNames,
                pendingToolCallStartedAtMs
              }));
              checkpointedPendingToolCalls = pendingWithContracts;
              if (this.config.fireAndForgetCheckpoints) {
                pendingToolCallsCheckpointWrite = stateHandler.computeNewStructure(ctx).then(async current => {
                  current.pendingToolCalls = pendingWithContracts.map(p2 => createRedactedString(p2, DataClassification.CODE, "pendingToolCalls", PrivacyMode.UNSPECIFIED));
                  if (onStateUpdate) {
                    await onStateUpdate(ctx, current);
                  }
                }).catch(error3 => {
                  logger73.error(ctx, "Failed to persist checkpoint with pending tool calls", {
                    error: error3
                  });
                });
              } else {
                const current = await stateHandler.computeNewStructure(ctx);
                current.pendingToolCalls = pendingWithContracts.map(p2 => createRedactedString(p2, DataClassification.CODE, "pendingToolCalls", PrivacyMode.UNSPECIFIED));
                if (onStateUpdate) {
                  await onStateUpdate(ctx, current);
                }
              }
            });
          } catch (error3) {
            await this.cancelPendingAgentResponseComparison();
            throw error3;
          }
          const tokenDetails = stateHandler.tokenDetails;
          const isCloudAgentSingleStep = this.config.maxSteps === 1;
          const shouldSuppressSelfSummaryAfterInputLimitFailure = stateHandler.shouldSuppressSelfSummaryAfterInputLimitFailure(tokenDetails.usedTokens);
          const shouldStartBg = !isCloudAgentSingleStep && !stateHandler.tokenDetailsStaleAfterSummarization && !shouldSuppressSelfSummaryAfterInputLimitFailure && this.orchestrator.shouldStartBackgroundSummarization(tokenDetails, rootPromptExecutor.getMessages(), ctx);
          const startBackgroundSummary = async (canStartBackgroundSummary, launchTokenDetails) => {
            const accounting = launchTokenDetails ?? tokenDetails;
            logger73.info(ctx, "[summarization-trigger] Triggering background summarization since we are below free token threshold", {
              usedTokens: accounting.usedTokens,
              maxTokens: accounting.maxTokens,
              backgroundSummarizationConfig: this.config.backgroundSummarizationProps
            });
            await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
              backgroundSummarizationMode: BackgroundSummarizationMode.Background,
              canStartBackgroundSummary,
              launchTokenDetails,
              settledMessageCount: initialMessages.length,
              triggerReason: "approaching_token_limit",
              currentInvocationId: invocationId,
              resourceAccessor: this.resourceAccessor,
              tools: toolSetHandle.getStaticTools(),
              descriptionProps: toolSetHandle.getDescriptionProps(),
              extraT: {
                repositoryInfos,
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
                agentSkills: requestContext.agentSkills ?? []
              },
              automationTriggerContext: this.getAutomationTriggerContext(rootPromptExecutor.getMessages())
            });
          };
          if (shouldStartBg) {
            await startBackgroundSummary();
          }
          let stepClosed = false;
          let responseSummarySetup;
          const reportResponseSummaryFailure = error3 => {
            logger73.warn(ctx, "Failed to start response-time background summarization", {
              error: error3
            });
          };
          const responseSummaryLaunch = result.extendedUsage.then(currentUsage => {
            const threshold = this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization;
            const canStart = () => !stepClosed && !ctx.signal.aborted && !isCloudAgentSingleStep && stateHandler.backgroundSummarizationPromiseInfo === null && (this.config.selfSummaryConfig?.canUseSelfSummary?.() ?? false) && this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization === threshold && !stateHandler.shouldSuppressSelfSummaryAfterInputLimitFailure(currentUsage.inputTokens + currentUsage.outputTokens) && shouldStartBackgroundSummarization(currentUsage.inputTokens, currentUsage.maxTokens, {
              usedTokensThresholdToStartBackgroundSummarization: threshold
            });
            if (canStart()) {
              responseSummarySetup = startBackgroundSummary(canStart, {
                usedTokens: currentUsage.inputTokens + currentUsage.outputTokens,
                maxTokens: currentUsage.maxTokens
              }).catch(reportResponseSummaryFailure);
              return responseSummarySetup;
            }
            return void 0;
          }).catch(reportResponseSummaryFailure);
          let response;
          let extendedUsage;
          let usage;
          let finalInvocationId;
          try {
            [response, extendedUsage, usage, finalInvocationId] = await Promise.all([result.response, result.extendedUsage, result.usage, result.invocationId, interactionHandler.consumeStream(ctx, this.tapAgentResponseComparisonWarmup(ctx, result.fullStream, responseComparisonMessages, responseComparisonTools), turn), responseSummaryLaunch]);
          } catch (error3) {
            stepClosed = true;
            await this.cancelPendingAgentResponseComparison();
            if (error3 instanceof DeferredInteractionResponseError && checkpointedPendingToolCalls !== void 0) {
              await pendingToolCallsCheckpointWrite;
              await this.checkpointToolResultsCompletedBeforeDeferral({
                ctx,
                stateHandler,
                pendingToolCalls: checkpointedPendingToolCalls,
                completedToolResults: getToolResultsCompletedBeforeDeferral(error3),
                onStateUpdate
              });
            }
            throw error3;
          } finally {
            stepClosed = true;
            await responseSummarySetup;
          }
          if (finalInvocationId !== invocationId) {
            logger73.error(ctx, "Invocation ID mismatch. Bug in executeToolStream", void 0, {
              initialInvocationId: invocationId,
              finalInvocationId
            });
          }
          logger73.debug(ctx, "Setting token details for client token ring", {
            usedTokens: usage.totalTokens,
            maxTokens: extendedUsage.maxTokens,
            inputTokens: extendedUsage.inputTokens,
            outputTokens: extendedUsage.outputTokens,
            cacheReadTokens: extendedUsage.cacheReadTokens,
            cacheWriteTokens: extendedUsage.cacheWriteTokens
          });
          const promptContextDetails = nextRedactedPromptContextDetails(ctx, this.config, stateHandler, {
            messages: initialMessages,
            tools: toolSetHandle.getStaticTools(),
            descriptionProps: toolSetHandle.getDescriptionProps(),
            totalUsedTokens: usage.totalTokens,
            maxTokens: extendedUsage.maxTokens
          });
          stateHandler.setTokenDetails(createRedactedConversationTokenDetails(stateHandler.getPrivacyMode(), {
            usedTokens: usage.totalTokens,
            maxTokens: extendedUsage.maxTokens,
            breakdown: promptContextDetails.breakdown,
            promptContextUsageTree: promptContextDetails.promptContextUsageTree
          }));
          if (response.error || ctx.signal.aborted) {
            await this.cancelPendingAgentResponseComparison();
            if (this.config.skipErrorStateCheckpoint !== true && !willRetryProviderDecodeError(response.error, maxOutputTokenRetryDebug)) {
              turn.appendPromptMessages(toRedactedCoreMessages(response.messages, stateHandler.getPrivacyMode()));
              const currentState = await stateHandler.computeNewStructure(ctx);
              if (onStateUpdate) {
                await onStateUpdate(ctx, currentState);
              }
            }
            throw response.error ?? new ConnectError("User aborted request", Code.Canceled);
          }
          stateHandler.addTurnUsage({
            inputTokens: extendedUsage.inputTokens,
            outputTokens: extendedUsage.outputTokens,
            cacheReadTokens: extendedUsage.cacheReadTokens,
            cacheWriteTokens: extendedUsage.cacheWriteTokens,
            reasoningTokens: extendedUsage.reasoningTokens
          });
          this.longReasoningStepAttemptUsage = {
            reasoningTokens: extendedUsage.reasoningTokens
          };
          const hasToolCall = containsToolCall(response.messages);
          const hasSendMessageCapability = toolSetHandle.getTool("SEND_MESSAGE") !== void 0;
          const isProjectCoordinator = isProjectSendMessageEnabled(stateHandler);
          const visibilityReminderAlreadyInjected = hasSendMessageCapability && hasProjectSendMessageReminderForCurrentRequest(initialMessages);
          const replyToMessageSender = hasToolCall ? void 0 : await this.replyToMessageSender(ctx, turn, userMessage);
          const repliedToMessageSender = replyToMessageSender?.answered === true;
          await this.maybeRetryProjectCoordinatorWithoutSendMessage({
            ctx,
            turn,
            hasToolCall,
            hasSendMessageCapability,
            isProjectCoordinator,
            isSimulatedUserMessage: userMessage.isSimulatedMsg === true,
            visibilityReminderAlreadyInjected,
            replyToMessageSender,
            mode,
            stoppedStep: {
              messages: response.messages,
              privacyMode: stateHandler.getPrivacyMode()
            },
            maxOutputTokenRetryDebug
          });
          if (!hasToolCall && responseComparisonMessages !== void 0 && responseComparisonTools !== void 0) {
            try {
              await this.enqueueAgentResponseComparisonIfEligible({
                ctx,
                parentInvocationId: finalInvocationId,
                responseMessages: response.messages,
                messages: responseComparisonMessages,
                tools: responseComparisonTools,
                privacyMode: stateHandler.getPrivacyMode()
              });
            } finally {
              responseComparisonMessages = void 0;
              responseComparisonTools = void 0;
            }
          }
          if (extendedUsage) {
            let currentToolCallName = "userMessage";
            for (const msg of response.messages) {
              if (msg.role === "assistant" && Array.isArray(msg.content)) {
                for (const part of msg.content) {
                  if (part.type === "tool-call") {
                    currentToolCallName = part.toolName;
                    break;
                  }
                }
                if (currentToolCallName !== "userMessage") break;
              }
            }
            const argsTags = {
              toolCallName: currentToolCallName
            };
            toolCallArgsOutputTokens.histogram(ctx, extendedUsage.outputTokens, argsTags);
            toolCallArgsCacheWriteTokens.histogram(ctx, extendedUsage.cacheWriteTokens, argsTags);
            let priorToolCallName = "userMessage";
            if (turn.steps.length > 0) {
              const lastStepRef = turn.steps[turn.steps.length - 1];
              const lastStep = await lastStepRef.get(ctx);
              if (lastStep.message.case === "toolCall") {
                const toolCase = lastStep.message.value.tool.case;
                if (toolCase !== void 0) {
                  priorToolCallName = toolCase.replace("ToolCall", "").replace(/_/g, "-");
                }
              }
            }
            const resultTags = {
              toolCallName: priorToolCallName
            };
            toolCallResultInputTokens.histogram(ctx, extendedUsage.inputTokens, resultTags);
            toolCallResultCachedReadTokens.histogram(ctx, extendedUsage.cacheReadTokens, resultTags);
          }
          const sendMessageCallRequirementSatisfied = hasSendMessageCapability && isProjectCoordinator && (turn.hasSendMessageCall() || visibilityReminderAlreadyInjected || userMessage.isSimulatedMsg === true);
          const turnBudget = maxOutputTokenRetryDebug?.emptyResponseRetryTurnBudget;
          if (!hasToolCall && hasEmptyAssistantText(response.messages)) {
            const executorMessages = rootPromptExecutor.getMessages();
            const taskToolName = toolSetHandle.getTool("TASK")?.name ?? (this.config.modelInfo !== void 0 ? getTaskToolName(this.config.modelInfo) : void 0);
            const unwrappedExecutorMessages = fromRedactedCoreMessages(executorMessages, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
            const isTrailingTaskToolCall = isTrailingTaskToolCallMessage(unwrappedExecutorMessages, taskToolName, toolSetHandle);
            const executorMessageCount = executorMessages.length;
            const lastExecutorMsg = executorMessages.at(-1);
            const lastExecutorMsgRole = lastExecutorMsg?.role ?? "unknown";
            let thinkingChars = 0;
            for (const msg of response.messages) {
              if (msg.role === "assistant" && Array.isArray(msg.content)) {
                for (const part of msg.content) {
                  if (part.type === "reasoning" && "text" in part && typeof part.text === "string") {
                    thinkingChars += part.text.length;
                  }
                }
              }
            }
            const emptyResponseAttrs = {
              outputTokens: extendedUsage.outputTokens,
              inputTokens: extendedUsage.inputTokens,
              invocationId,
              earlyStopDebug: {
                hasThinkingContent: thinkingChars > 0,
                thinkingChars,
                lastExecutorMsgRole,
                executorMessageCount,
                previousQueuedMessageSource: previousQueuedMessageSource ?? "none",
                actionClass: this.actionClass,
                maxOutputTokenRetry: maxOutputTokenRetryDebug ?? {
                  didAddOutputTokenReminder: false,
                  outputTokenLimitRetryCount: 0
                }
              }
            };
            if (lastExecutorMsgRole === "assistant") {
              logger73.warn(ctx, "nal.empty_response.sent_assistant_message", emptyResponseAttrs);
            }
            if (lastExecutorMsgRole === "tool") {
              logger73.warn(ctx, "nal.empty_response.sent_tool", emptyResponseAttrs);
            }
            if (thinkingChars > 0) {
              logger73.warn(ctx, "nal.empty_response.received_only_thinking", emptyResponseAttrs);
            }
            if (extendedUsage.outputTokens === 0) {
              logger73.warn(ctx, "nal.empty_response.received_no_output_tokens", emptyResponseAttrs);
            }
            logger73.warn(ctx, "nal.empty_response", emptyResponseAttrs);
            let retryAction;
            if (this.emptyResponseRetryAction !== void 0) {
              retryAction = this.emptyResponseRetryAction;
            } else if (lastExecutorMsgRole === "tool") {
              retryAction = "retry_tool_result";
            } else if (lastExecutorMsgRole === "user") {
              retryAction = "retry_user_msg";
            } else if (extendedUsage.outputTokens === 0) {
              retryAction = "retry_no_output_tokens";
            } else if (thinkingChars > 0) {
              retryAction = "retry_thinking_only";
            } else {
              retryAction = "fallthrough";
            }
            const trailingUserMsg = lastExecutorMsg === void 0 ? void 0 : fromRedactedCoreMessages([lastExecutorMsg], PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)[0];
            const isTrailingNotificationUserMsg = retryAction === "retry_user_msg" && trailingUserMsg !== void 0 && isNotificationOnlyUserMessage(trailingUserMsg) && !isRequestBearingNotificationMessage(trailingUserMsg);
            const hasTrailingToolFailure = trailingToolBatchHasFailure(unwrappedExecutorMessages);
            const isRetryEnabled = this.config.featureFlags?.enableEmptyResponseRetry === true;
            const isMetaParentAgent = this.config.featureFlags?.glassMetaParentAgent === true;
            const isMultitaskMode = mode === AgentMode.MULTITASK;
            const alreadyRetried = maxOutputTokenRetryDebug?.didRetryAfterEmptyResponse === true;
            const isLastRetryLoopIteration = (maxOutputTokenRetryDebug?.retryLoopIteration ?? 0) >= MAX_RETRY_ITERATIONS - 1;
            const turnRetriesUsed = turnBudget?.retriesUsed ?? 0;
            const turnBudgetExhausted = turnBudget !== void 0 && turnRetriesUsed >= MAX_EMPTY_RESPONSE_RETRIES_PER_TURN;
            const shouldRetry = isRetryEnabled && !isMetaParentAgent && !isMultitaskMode && !alreadyRetried && !isLastRetryLoopIteration && !turnBudgetExhausted && !isTrailingNotificationUserMsg && !sendMessageCallRequirementSatisfied && !repliedToMessageSender && this.emptyResponseRetryAction === void 0 && retryAction !== "fallthrough";
            const needsContinuationMessage2 = retryAction !== "retry_user_msg" && !isTrailingTaskToolCall;
            const retryInfo = {
              retryAction,
              isRetryEnabled,
              isMetaParentAgent,
              isMultitaskMode,
              isTrailingTaskToolCall,
              isTrailingNotificationUserMsg,
              hasSendMessageCapability,
              hasTrailingToolFailure,
              sendMessageCallRequirementSatisfied,
              repliedToMessageSender,
              alreadyRetried,
              isLastRetryLoopIteration,
              turnRetriesUsed,
              turnBudgetExhausted,
              maxEmptyResponseRetriesPerTurn: MAX_EMPTY_RESPONSE_RETRIES_PER_TURN
            };
            logger73.warn(ctx, "nal.empty_response.retry_dry_run", {
              ...emptyResponseAttrs,
              retryInfo,
              shouldRetry
            });
            emptyResponseRetryClassification.increment(ctx, 1, {
              retryAction,
              didRetry: shouldRetry ? "true" : "false"
            });
            if (shouldRetry) {
              await this.cancelPendingAgentResponseComparison();
              throw new EmptyResponseRetryError(retryAction, needsContinuationMessage2, void 0, isTrailingTaskToolCall ? void 0 : {
                messages: response.messages,
                privacyMode: stateHandler.getPrivacyMode()
              });
            } else {
              if (turnBudgetExhausted) {
                logger73.warn(ctx, "nal.empty_response.turn_budget_exceeded", {
                  ...emptyResponseAttrs,
                  retryInfo
                });
              }
              logger73.warn(ctx, "nal.empty_response.did_not_retry", {
                ...emptyResponseAttrs,
                retryInfo
              });
            }
          }
          return {
            hasToolCall,
            responseMessages: response.messages
          };
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources62(env_2);
        }
      }