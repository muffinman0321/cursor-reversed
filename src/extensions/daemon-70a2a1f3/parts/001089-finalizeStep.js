async finalizeStep(parentCtx, splitStepData, toolCallResults, rootPromptExecutor, stateHandler, onStateUpdate) {
        const env_8 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource62(env_8, createSpan(parentCtx.withName("finalizeStep")), false);
          const ctx = span.ctx;
          const lastTurnRef = stateHandler.turns[stateHandler.turns.length - 1];
          if (!lastTurnRef) {
            return {
              state: await stateHandler.computeNewStructure(ctx),
              hasToolCall: false
            };
          }
          const turn = await lastTurnRef.get(ctx);
          if (!(turn instanceof AgentConversationTurnHandle)) {
            throw new Error("Expected last turn to be an agent turn");
          }
          const responseMessages = [...splitStepData.modelResponseMessages, ...toolCallResults.map(r => r.resultMessage)];
          const hasToolCall = toolCallResults.length > 0;
          for (const stateOp of conversationStateOpsInReplayOrder(toolCallResults)) {
            await applyConversationStateOp(ctx, stateHandler, turn, stateOp);
          }
          try {
            await this.applyPostStepProcessing(ctx, turn, rootPromptExecutor, stateHandler, hasToolCall, responseMessages, onStateUpdate);
            const state = await stateHandler.computeNewStructure(ctx);
            return {
              state,
              hasToolCall
            };
          } finally {
            agentStepCount.increment(ctx, 1, {});
          }
        } catch (e_8) {
          env_8.error = e_8;
          env_8.hasError = true;
        } finally {
          __disposeResources62(env_8);
        }
      }
      async executeModelStepWithMetrics(ctx, turn, executors, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, onStateUpdate) {
        const {
          result,
          tools
        } = await this.executeStepWithCommonMetrics(ctx, turn, executors, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, (innerCtx, wrappedPromptExecutor, maxOutputTokenRetryDebug) => this.runModelOnlyStep(innerCtx, turn, wrappedPromptExecutor, stateHandler, toolsGenerator, mcpTools, repositoryInfo, requestContext, fileOperationLockManager, onStateUpdate, maxOutputTokenRetryDebug));
        return {
          ...result,
          availableToolNames: tools.map(tool => tool.name)
        };
      }
      async runModelOnlyStep(parentCtx, turn, rootPromptExecutor, stateHandler, toolsGenerator, mcpTools, repositoryInfos, requestContext, fileOperationLockManager, onStateUpdate, maxOutputTokenRetryDebug) {
        const env_9 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource62(env_9, createSpan(parentCtx.withName("runModelOnlyStep")), false);
          const ctx = spanCtxt.ctx;
          const invocationId = getInvocationId(ctx);
          stateHandler.lastStepInvocationId = invocationId;
          spanCtxt.span.setAttribute("invocationId", invocationId);
          logger73.info(ctx, "Running model-only step");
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
          const [cancellableStreamCtx, cancelStream] = ctx.withCancel();
          const idleSamplePreempter = createIdleModelSamplePreempter(this.conversationActionReceiver.getContextInjectionToolSignal?.(), cancelStream);
          const streamCtx = idleSamplePreempter === void 0 ? cancellableStreamCtx : withModelStreamChunkObserver(cancellableStreamCtx, type2 => idleSamplePreempter.observeChunk(type2));
          idleSamplePreempter?.start();
          let result;
          try {
            result = rootPromptExecutor.executeModelStreamOnly(stepModelCallContext(streamCtx, maxOutputTokenRetryDebug), stateHandler, interactionHandler, toolSetHandle.getToolExecutionSet(), toolSetHandle.getDescriptionProps(), void 0);
          } catch (error3) {
            idleSamplePreempter?.stop();
            await this.cancelPendingAgentResponseComparison();
            throw error3;
          }
          const isCloudAgentSingleStep = this.config.maxSteps === 1;
          const tokenDetails = stateHandler.tokenDetails;
          const shouldSuppressSelfSummaryAfterInputLimitFailure = stateHandler.shouldSuppressSelfSummaryAfterInputLimitFailure(tokenDetails.usedTokens);
          const shouldStartBg = !isCloudAgentSingleStep && !stateHandler.tokenDetailsStaleAfterSummarization && !shouldSuppressSelfSummaryAfterInputLimitFailure && this.orchestrator.shouldStartBackgroundSummarization(tokenDetails, rootPromptExecutor.getMessages(), ctx);
          if (shouldStartBg) {
            const wouldMeetPersistThreshold = shouldPersistBackgroundSummarization(tokenDetails.usedTokens, tokenDetails.maxTokens, this.config.backgroundSummarizationProps);
            logger73.info(ctx, "Mid-loop background summarization trigger (model-stream-only): checking persist threshold", {
              usedTokens: tokenDetails.usedTokens,
              maxTokens: tokenDetails.maxTokens,
              unusedTokens: tokenDetails.maxTokens - tokenDetails.usedTokens,
              wouldMeetPersistThreshold,
              triggerThreshold: getBackgroundSummarizationTriggerThreshold(tokenDetails.maxTokens, this.config.backgroundSummarizationProps),
              backgroundSummarizationConfig: this.config.backgroundSummarizationProps,
              persistConfig: {
                unusedTokensThreshold: this.config.backgroundSummarizationProps.unusedTokensThresholdToPersistBackgroundSummarization,
                unusedPercentTokensThreshold: this.config.backgroundSummarizationProps.unusedPercentTokensThresholdToPersistBackgroundSummarization
              }
            });
            await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
              backgroundSummarizationMode: BackgroundSummarizationMode.Background,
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
                modelVendor: this.config.modelInfo?.vendor,
                enableToolArgPreservation: this.config.enableToolArgPreservation === true,
                enableHookAdditionalContext: this.config.featureFlags?.enableHookAdditionalContext === true,
                enableAgentStoreConflictNoticeCollector: this.config.featureFlags?.enableAgentStoreConflictNotices === true,
                enableAgentStoreConflictNotices: this.config.featureFlags?.enableAgentStoreConflictNotices === true,
                writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                workspacePaths: requestContext.env?.workspacePaths,
                userAutoRunInstructions: await this.getUserPermissionsFileAutoRunInstructions(ctx, requestContext),
                projectAutoRunInstructions: this.getProjectPermissionsFileAutoRunInstructions(requestContext),
                cursorRules: getAllRules(requestContext, this.config.nonFileRules, this.config.featureFlags),
                agentSkills: requestContext.agentSkills ?? []
              },
              automationTriggerContext: this.getAutomationTriggerContext(rootPromptExecutor.getMessages())
            });
          }
          let response;
          let extendedUsage;
          let usage;
          let toolCallDescriptors;
          let finalInvocationId;
          const finishPreemptedSample = async (preempter, rejectedAfterCancel) => {
            await this.cancelPendingAgentResponseComparison();
            const preemptedAfterMs = preempter.preemptedAfterMs ?? 0;
            logger73.info(ctx, "Model sample preempted by pending steer", {
              invocationId,
              phase: preempter.phase,
              preemptedAfterMs,
              rejectedAfterCancel,
              graceMs: this.conversationActionReceiver.getContextInjectionToolSignal?.()?.idleModelSamplePreemption?.graceMs
            });
            steerIdleSamplePreempted.increment(ctx, 1, {
              phase: preempter.phase
            });
            steerIdleSamplePreemptedAfterMs.histogram(ctx, preemptedAfterMs);
            return {
              toolCallDescriptors: [],
              responseMessages: [],
              steerPreemptedIdleSample: true
            };
          };
          try {
            [response, extendedUsage, usage, toolCallDescriptors, finalInvocationId] = await Promise.all([result.response, result.extendedUsage, result.usage, result.toolCallDescriptors, result.invocationId, interactionHandler.consumeStream(streamCtx, this.tapAgentResponseComparisonWarmup(ctx, result.fullStream, responseComparisonMessages, responseComparisonTools), turn)]);
          } catch (error3) {
            if (idleSamplePreempter?.preempted === true) {
              return await finishPreemptedSample(idleSamplePreempter, true);
            }
            await this.cancelPendingAgentResponseComparison();
            throw error3;
          } finally {
            idleSamplePreempter?.stop();
          }
          if (idleSamplePreempter?.preempted === true) {
            return await finishPreemptedSample(idleSamplePreempter, false);
          }
          if (finalInvocationId !== invocationId) {
            logger73.error(ctx, "Invocation ID mismatch. Bug in executeModelStreamOnly", void 0, {
              initialInvocationId: invocationId,
              finalInvocationId
            });
          }
          logger73.debug(ctx, "Setting token details for client token ring (model-stream-only)", {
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
          const hasSendMessageCapability = toolSetHandle.getTool("SEND_MESSAGE") !== void 0;
          await this.maybeRetryProjectCoordinatorWithoutSendMessage({
            ctx,
            turn,
            hasToolCall: toolCallDescriptors.length > 0,
            hasSendMessageCapability,
            isProjectCoordinator: isProjectSendMessageEnabled(stateHandler),
            isSimulatedUserMessage: userMessage.isSimulatedMsg === true,
            visibilityReminderAlreadyInjected: hasSendMessageCapability && hasProjectSendMessageReminderForCurrentRequest(initialMessages),
            replyToMessageSender: toolCallDescriptors.length > 0 ? void 0 : await this.replyToMessageSender(ctx, turn, userMessage),
            mode,
            stoppedStep: {
              messages: response.messages,
              privacyMode: stateHandler.getPrivacyMode()
            },
            maxOutputTokenRetryDebug
          });
          if (toolCallDescriptors.length === 0 && responseComparisonMessages !== void 0 && responseComparisonTools !== void 0) {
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
          if (toolCallDescriptors.length === 0) {
            await this.finalizePendingAgentResponseComparison(true);
          }
          const listedCount = countStartingToolRequests(toolCallDescriptors, toolSetHandle.getToolExecutionSet());
          if (listedCount > 0) {
            await interactionHandler.sendToolRequestsListed(ctx, listedCount);
          }
          return {
            toolCallDescriptors,
            responseMessages: response.messages
          };
        } catch (e_9) {
          env_9.error = e_9;
          env_9.hasError = true;
        } finally {
          __disposeResources62(env_9);
        }
      }