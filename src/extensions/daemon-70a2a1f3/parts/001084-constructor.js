constructor(config2, resourceAccessor, interactionListener, summarizationHandler, conversationActionReceiver, orchestrator) {
        this.config = config2;
        this.resourceAccessor = resourceAccessor;
        this.interactionListener = interactionListener;
        this.summarizationHandler = summarizationHandler;
        this.conversationActionReceiver = conversationActionReceiver;
        this.orchestrator = orchestrator;
        this.cachedAutomationTriggerContext = null;
        this.promptMessageReadCache = new PromptMessageReadCache(() => this.config.featureFlags?.enablePromptMessageReadCache === true);
        this.responseComparisonSequence = 0;
        this.responseComparisonPendingUiAttempted = false;
        this.responseComparisonModelStepStarted = false;
        this.responseComparisonWarmupsInTurn = 0;
      }
      resolveWriteBarrierTimeoutMs() {
        return resolveWriteBarrierTimeoutMs(this.config);
      }
      getAutomationTriggerContext(messages) {
        if (this.config.automationInstructions === void 0) {
          return void 0;
        }
        if (this.cachedAutomationTriggerContext !== null) {
          return this.cachedAutomationTriggerContext;
        }
        const result = extractAutomationTriggerContext(messages);
        this.cachedAutomationTriggerContext = result;
        return result;
      }
      getUserPermissionsFileAutoRunInstructions(ctx, requestContext) {
        return getUserPermissionsFileAutoRunInstructions(ctx, this.config, requestContext);
      }
      getProjectPermissionsFileAutoRunInstructions(requestContext) {
        return getProjectPermissionsFileAutoRunInstructions(requestContext);
      }
      observeLongReasoningReminderCall(ctx, turn, reasoningTokens) {
        const config2 = this.config.longReasoningReminder;
        if (config2 === void 0) {
          return;
        }
        const previousPending = turn.getPendingLongReasoningReminder();
        const transition = advanceLongReasoningReminder(config2, previousPending, reasoningTokens);
        if (transition.opportunity && reasoningTokens !== void 0) {
          recordLongReasoningReminderOpportunity(ctx, config2, reasoningTokens);
          if (!turn.hasLoggedLongReasoningReminderExposure()) {
            turn.markLongReasoningReminderExposureLogged();
            try {
              config2.onFirstEligibleOpportunity?.();
            } catch (error3) {
              logger73.warn(ctx, "Long-reasoning reminder exposure hook failed open", {
                error: error3
              });
            }
          }
        }
        if (transition.scheduled) {
          recordLongReasoningReminderLifecycle(ctx, config2, "scheduled");
        }
        if (transition.coalesced) {
          recordLongReasoningReminderLifecycle(ctx, config2, "coalesced");
        }
        if (previousPending?.remainingDelayCalls !== transition.nextPending?.remainingDelayCalls) {
          turn.setPendingLongReasoningReminder(transition.nextPending);
        }
      }
      applyLongReasoningReminderAfterStep(ctx, turn, rootPromptExecutor, privacyMode, hasToolCall) {
        const config2 = this.config.longReasoningReminder;
        const pending = turn.getPendingLongReasoningReminder();
        if (config2 === void 0 || pending === void 0) {
          return;
        }
        if (!hasToolCall) {
          turn.setPendingLongReasoningReminder(void 0);
          recordLongReasoningReminderLifecycle(ctx, config2, "expired");
          return;
        }
        if (pending.remainingDelayCalls > 0) {
          return;
        }
        rootPromptExecutor.appendMessages(toRedactedCoreMessages([{
          role: "user",
          content: `<system_reminder>${sanitizeSystemReminderContent(config2.reminderText)}</system_reminder>`
        }], privacyMode));
        turn.setPendingLongReasoningReminder(void 0);
        recordLongReasoningReminderLifecycle(ctx, config2, "injected");
      }
      tapAgentResponseComparisonWarmup(ctx, fullStream, messages, tools) {
        const capability = this.config.agentResponseComparison;
        if (capability?.warm === void 0 || messages === void 0 || tools === void 0 || this.pendingResponseComparison === void 0) {
          return fullStream;
        }
        const maybeWarm = () => this.maybeWarmAgentResponseComparison(ctx, capability, messages, tools);
        return (async function* () {
          let warmTriggered = false;
          for await (const part of fullStream) {
            if (!warmTriggered && part.type === "text-delta") {
              warmTriggered = true;
              maybeWarm();
            }
            yield part;
          }
        })();
      }
      maybeWarmAgentResponseComparison(ctx, capability, messages, tools) {
        const pending = this.pendingResponseComparison;
        if (pending === void 0 || capability.warm === void 0 || this.responseComparisonWarmupsInTurn >= MAX_RESPONSE_COMPARISON_WARMUPS_PER_TURN) {
          return;
        }
        this.responseComparisonWarmupsInTurn += 1;
        void capability.warm({
          ctx,
          selection: pending.preparedAttempt.selection,
          messages,
          tools
        }).catch(error3 => {
          logger73.warn(ctx, "Agent response comparison warmup failed open", {
            error: error3
          });
        });
      }
      async preparePendingAgentResponseComparison(args) {
        const capability = this.config.agentResponseComparison;
        if (this.responseComparisonPendingUiAttempted || capability?.supportsPendingUi !== true || capability.preselect === void 0 || this.interactionListener.enqueuePostTurnEndedWork === void 0 || args.privacyMode !== PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED) {
          return;
        }
        this.responseComparisonPendingUiAttempted = true;
        let preparedAttempt;
        try {
          preparedAttempt = await capability.preselect({
            isByok: getIsUserApiKeyFromContext(args.ctx),
            isSubagent: getIsSubagentFromContext(args.ctx)
          });
        } catch (error3) {
          logger73.warn(args.ctx, "Agent response comparison preselection failed open", {
            error: error3
          });
          return;
        }
        if (preparedAttempt === void 0) {
          return;
        }
        const pending = {
          kind: "awaiting-parent",
          ...args,
          preparedAttempt,
          comparisonId: (0, import_node_crypto31.randomUUID)(),
          alternateInvocationId: getInvocationId(args.ctx)
        };
        this.pendingResponseComparison = pending;
        try {
          await this.sendAgentResponseComparisonEvent({
            ctx: args.ctx,
            privacyMode: args.privacyMode,
            comparisonId: pending.comparisonId,
            event: {
              case: "started",
              value: new ResponseComparisonStarted({
                displayOrder: preparedAttempt.selection.displayOrder === "parent-first" ? ResponseComparisonDisplayOrder.PARENT_FIRST : ResponseComparisonDisplayOrder.ALTERNATE_FIRST,
                parentInvocationId: args.parentInvocationId,
                alternateInvocationId: pending.alternateInvocationId,
                parentResponse: "",
                comparisonConfigId: preparedAttempt.selection.comparisonConfigId,
                alternateModelId: alternateModelIdForAnalytics(preparedAttempt.selection)
              })
            }
          });
        } catch (error3) {
          this.pendingResponseComparison = void 0;
          logger73.warn(args.ctx, "Agent response comparison pending update failed open", {
            error: error3
          });
        }
      }
      async finalizePendingAgentResponseComparison(shouldCompare) {
        const pending = this.pendingResponseComparison;
        if (pending === void 0) {
          return;
        }
        if (!shouldCompare || pending.kind !== "parent-ready") {
          await this.cancelPendingAgentResponseComparison();
          return;
        }
        this.pendingResponseComparison = void 0;
        this.interactionListener.enqueuePostTurnEndedWork?.(() => this.runAgentResponseComparison({
          ctx: pending.ctx,
          parentInvocationId: pending.parentInvocationId,
          parentResponse: pending.parentResponse,
          messages: pending.messages,
          tools: pending.tools,
          privacyMode: pending.privacyMode,
          selection: pending.preparedAttempt.selection,
          preparedAttempt: pending.preparedAttempt,
          pendingUi: true,
          comparisonId: pending.comparisonId,
          alternateInvocationId: pending.alternateInvocationId
        }));
      }
      async cancelPendingAgentResponseComparison(reason = ResponseComparisonSkipReason.CANCELLED) {
        const pending = this.pendingResponseComparison;
        if (pending === void 0) {
          return;
        }
        this.pendingResponseComparison = void 0;
        try {
          await this.sendAgentResponseComparisonEvent({
            ctx: pending.ctx,
            privacyMode: pending.privacyMode,
            comparisonId: pending.comparisonId,
            event: {
              case: "skipped",
              value: new ResponseComparisonSkipped({
                reason
              })
            }
          });
        } catch (error3) {
          logger73.warn(pending.ctx, "Agent response comparison skip update failed open", {
            error: error3
          });
        }
      }
      async checkpointToolResultsCompletedBeforeDeferral({
        ctx,
        stateHandler,
        pendingToolCalls,
        completedToolResults,
        onStateUpdate
      }) {
        if (completedToolResults.length === 0 || onStateUpdate === void 0) {
          return;
        }
        try {
          const current = await stateHandler.computeNewStructure(ctx);
          current.pendingToolCalls = [...pendingToolCalls, ...completedToolResults.map(message => JSON.stringify(message))].map(p2 => createRedactedString(p2, DataClassification.CODE, "pendingToolCalls", PrivacyMode.UNSPECIFIED));
          await onStateUpdate(ctx, current);
        } catch (error3) {
          logger73.error(ctx, "Failed to checkpoint tool results completed before the deferred interaction", {
            error: error3
          });
        }
      }
      async enqueueAgentResponseComparisonIfEligible(args) {
        const capability = this.config.agentResponseComparison;
        if (capability === void 0 || this.interactionListener.enqueuePostTurnEndedWork === void 0) {
          return;
        }
        if (capability.supportsPendingUi && this.responseComparisonPendingUiAttempted) {
          const pending = this.pendingResponseComparison;
          if (pending === void 0) {
            return;
          }
          if (args.privacyMode !== PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED || containsToolCall(args.responseMessages)) {
            await this.cancelPendingAgentResponseComparison();
            return;
          }
          let finalAssistantMessage2;
          for (let index = args.responseMessages.length - 1; index >= 0; index--) {
            const message = args.responseMessages[index];
            if (message?.role === "assistant") {
              finalAssistantMessage2 = message;
              break;
            }
          }
          const responseText2 = finalAssistantMessage2 === void 0 ? void 0 : extractAssistantText(finalAssistantMessage2);
          if (responseText2 === void 0 || !pending.preparedAttempt.isParentLengthEligible(responseText2)) {
            await this.cancelPendingAgentResponseComparison();
            return;
          }
          this.pendingResponseComparison = {
            ...pending,
            kind: "parent-ready",
            parentInvocationId: args.parentInvocationId,
            parentResponse: responseText2,
            messages: args.messages,
            tools: args.tools
          };
          return;
        }
        if (args.privacyMode !== PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED) {
          this.responseComparisonCandidate = void 0;
          return;
        }
        if (containsToolCall(args.responseMessages)) {
          this.responseComparisonCandidate = void 0;
          return;
        }
        let finalAssistantMessage;
        for (let index = args.responseMessages.length - 1; index >= 0; index--) {
          const message = args.responseMessages[index];
          if (message?.role === "assistant") {
            finalAssistantMessage = message;
            break;
          }
        }
        const responseText = finalAssistantMessage === void 0 ? void 0 : extractAssistantText(finalAssistantMessage);
        if (responseText === void 0 || responseText.length === 0) {
          this.responseComparisonCandidate = void 0;
          return;
        }
        const sequence = ++this.responseComparisonSequence;
        this.responseComparisonCandidate = {
          ctx: args.ctx,
          parentInvocationId: args.parentInvocationId,
          responseText,
          messages: args.messages,
          tools: args.tools,
          privacyMode: args.privacyMode,
          sequence
        };
        this.interactionListener.enqueuePostTurnEndedWork(() => this.runPendingAgentResponseComparison(capability, sequence));
      }
      async runPendingAgentResponseComparison(capability, sequence) {
        const candidate = this.responseComparisonCandidate;
        if (candidate === void 0 || candidate.sequence !== sequence) {
          return;
        }
        this.responseComparisonCandidate = void 0;
        if (candidate.privacyMode !== PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED) {
          return;
        }
        let preparedAttempt;
        try {
          preparedAttempt = await capability.resolve({
            responseText: candidate.responseText,
            isByok: getIsUserApiKeyFromContext(candidate.ctx),
            isSubagent: getIsSubagentFromContext(candidate.ctx)
          });
        } catch (error3) {
          logger73.warn(candidate.ctx, "Agent response comparison selection failed open", {
            error: error3
          });
          return;
        }
        if (preparedAttempt === void 0) {
          return;
        }
        await this.runAgentResponseComparison({
          ctx: candidate.ctx,
          parentInvocationId: candidate.parentInvocationId,
          parentResponse: candidate.responseText,
          messages: candidate.messages,
          tools: candidate.tools,
          privacyMode: candidate.privacyMode,
          selection: preparedAttempt.selection,
          preparedAttempt,
          pendingUi: false
        });
      }
      async runAgentResponseComparison(args) {
        const capability = this.config.agentResponseComparison;
        if (capability === void 0) {
          return;
        }
        if (args.privacyMode !== PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED) {
          return;
        }
        const comparisonId = args.comparisonId ?? (0, import_node_crypto31.randomUUID)();
        const alternateInvocationId = args.alternateInvocationId ?? getInvocationId(args.ctx);
        const comparisonCtx = args.ctx.withTimeout(AGENT_RESPONSE_COMPARISON_TIMEOUT_MS);
        const sendEvent = async (event, eventCtx = comparisonCtx) => {
          await this.sendAgentResponseComparisonEvent({
            ctx: eventCtx,
            privacyMode: args.privacyMode,
            comparisonId,
            event
          });
        };
        let result;
        try {
          let selection = args.selection;
          if (capability.refineSelection !== void 0) {
            try {
              const refined = await capability.refineSelection({
                ctx: comparisonCtx,
                parentResponse: args.parentResponse,
                messages: args.messages,
                selection
              });
              if (refined === void 0) {
                await sendEvent({
                  case: "skipped",
                  value: new ResponseComparisonSkipped({
                    reason: ResponseComparisonSkipReason.CANCELLED
                  })
                });
                return;
              }
              selection = refined;
            } catch (error3) {
              logger73.warn(args.ctx, "Agent response comparison selection refinement failed open", {
                error: error3
              });
            }
          }
          if (!args.pendingUi) {
            await sendEvent({
              case: "started",
              value: new ResponseComparisonStarted({
                displayOrder: selection.displayOrder === "parent-first" ? ResponseComparisonDisplayOrder.PARENT_FIRST : ResponseComparisonDisplayOrder.ALTERNATE_FIRST,
                parentInvocationId: args.parentInvocationId,
                alternateInvocationId,
                parentResponse: args.parentResponse,
                comparisonConfigId: selection.comparisonConfigId,
                alternateModelId: alternateModelIdForAnalytics(selection)
              })
            });
          }
          result = capability.execute({
            ctx: comparisonCtx,
            selection,
            messages: args.messages,
            tools: args.tools,
            invocationId: alternateInvocationId
          });
          let sawToolCall = false;
          let exceededMaxResponseChars = false;
          let bufferedTextLength = 0;
          const bufferedTextDeltas = [];
          for await (const part of result.fullStream) {
            if (part.type === "tool-call-streaming-start" || part.type === "tool-call-delta" || part.type === "tool-call") {
              sawToolCall = true;
              continue;
            }
            if (!sawToolCall && !exceededMaxResponseChars && part.type === "text-delta") {
              bufferedTextLength += part.textDelta.length;
              if (bufferedTextLength > args.preparedAttempt.maxResponseChars) {
                exceededMaxResponseChars = true;
                bufferedTextDeltas.length = 0;
                continue;
              }
              bufferedTextDeltas.push(part.textDelta);
            }
          }
          const response = await result.response;
          if (sawToolCall || containsToolCall(response.messages)) {
            await sendEvent({
              case: "skipped",
              value: new ResponseComparisonSkipped({
                reason: ResponseComparisonSkipReason.ALTERNATE_TOOL_CALL
              })
            });
            return;
          }
          if (response.error !== void 0) {
            throw response.error;
          }
          if (exceededMaxResponseChars) {
            await sendEvent({
              case: "skipped",
              value: new ResponseComparisonSkipped({
                reason: ResponseComparisonSkipReason.CANCELLED
              })
            });
            return;
          }
          const alternateResponse = bufferedTextDeltas.join("");
          if (alternateResponse.trim().length === 0) {
            throw new Error("Alternate response completed without text");
          }
          if (!args.preparedAttempt.hasSufficientCharacterDiff(args.parentResponse, alternateResponse)) {
            await sendEvent({
              case: "skipped",
              value: new ResponseComparisonSkipped({
                reason: ResponseComparisonSkipReason.CANCELLED
              })
            });
            return;
          }
          if (!args.pendingUi && !(await args.preparedAttempt.commitCooldown())) {
            await sendEvent({
              case: "skipped",
              value: new ResponseComparisonSkipped({
                reason: ResponseComparisonSkipReason.CANCELLED
              })
            });
            return;
          }
          if (args.pendingUi) {
            await sendEvent({
              case: "started",
              value: new ResponseComparisonStarted({
                displayOrder: selection.displayOrder === "parent-first" ? ResponseComparisonDisplayOrder.PARENT_FIRST : ResponseComparisonDisplayOrder.ALTERNATE_FIRST,
                parentInvocationId: args.parentInvocationId,
                alternateInvocationId,
                parentResponse: args.parentResponse,
                comparisonConfigId: selection.comparisonConfigId,
                alternateModelId: alternateModelIdForAnalytics(selection)
              })
            });
          }
          await sendEvent({
            case: "textDelta",
            value: new ResponseComparisonTextDelta({
              text: alternateResponse
            })
          });
          if (args.pendingUi) {
            if (!(await args.preparedAttempt.commitCooldown())) {
              await sendEvent({
                case: "skipped",
                value: new ResponseComparisonSkipped({
                  reason: ResponseComparisonSkipReason.CANCELLED
                })
              });
              return;
            }
          }
          await sendEvent({
            case: "completed",
            value: new ResponseComparisonCompleted()
          });
        } catch (error3) {
          const reason = args.ctx.signal.aborted ? ResponseComparisonSkipReason.CANCELLED : comparisonCtx.signal.aborted ? ResponseComparisonSkipReason.TIMEOUT : ResponseComparisonSkipReason.INFERENCE_ERROR;
          try {
            await sendEvent({
              case: "skipped",
              value: new ResponseComparisonSkipped({
                reason
              })
            }, args.ctx);
          } catch (sendError) {
            logger73.warn(args.ctx, "Agent response comparison failed open", {
              error: error3,
              sendError
            });
          }
        } finally {
          if (result !== void 0) {
            void Promise.allSettled([result.response, result.usage, result.extendedUsage, result.providerMetadata, result.invocationId]);
          }
        }
      }
      async sendAgentResponseComparisonEvent(args) {
        await this.interactionListener.sendUpdate(args.ctx, toRedactedInteractionUpdate(new InteractionUpdate({
          message: {
            case: "responseComparison",
            value: new ResponseComparisonUpdate({
              comparisonId: args.comparisonId,
              event: args.event
            })
          }
        }), args.privacyMode));
      }
      createAfterAgentThoughtCallback(invocationId, requestContext) {
        return async (hookCtx, params) => {
          const env_1 = {
            stack: [],
            error: void 0,
            hasError: false
          };
          try {
            const span = __addDisposableResource62(env_1, createSpan(hookCtx.withName("agent.lifecycleHook.afterAgentThought")), false);
            await executeRemoteAfterAgentThoughtHook({
              ctx: span.ctx,
              text: params.text,
              durationMs: params.durationMs,
              requestContext: {
                toolCallId: `after-agent-thought:${this.config.conversationId ?? invocationId}:${invocationId}:v1`,
                conversationId: this.config.conversationId,
                generationId: invocationId,
                model: this.config.modelId,
                modelId: this.config.model?.mcid,
                modelParams: this.config.model?.parameters !== void 0 ? [...this.config.model.parameters] : void 0
              },
              options: {
                resourceAccessor: this.resourceAccessor,
                enableExecuteHookExec: this.config.enableExecuteHookExec,
                configuredSteps: requestContext.hooksConfig?.configuredSteps,
                model: this.config.modelId,
                modelId: this.config.model?.mcid,
                modelParams: this.config.model?.parameters !== void 0 ? [...this.config.model.parameters] : void 0
              }
            });
          } catch (e_1) {
            env_1.error = e_1;
            env_1.hasError = true;
          } finally {
            __disposeResources62(env_1);
          }
        };
      }
      async replyToMessageSender(ctx, turn, userMessage) {
        const frameMessageSender = this.config.frameMessageSender;
        if (userMessage.sender === void 0 || frameMessageSender === void 0) {
          return void 0;
        }
        const sender = fromRedactedUserMessage2(userMessage, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED).sender;
        if (sender === void 0 || !frameMessageSender(sender)) {
          return void 0;
        }
        for (let index = turn.steps.length - 1; index >= 0; index--) {
          const step = await turn.steps[index].get(ctx);
          if (step.message.case !== "toolCall") {
            continue;
          }
          const tool = step.message.value.tool;
          if (tool.case !== "sendToAgentToolCall" || !sendToAgentTargetNamesSender(tool.value.args?.agentId ?? "", sender)) {
            return {
              sender,
              answered: false
            };
          }
          const result = tool.value.result?.result;
          return {
            sender,
            answered: result?.case === "success" && result.value.deliveredAs !== MAIN_BOT_PROGRESS_DELIVERY
          };
        }
        return {
          sender,
          answered: false
        };
      }
      async maybeRetryProjectCoordinatorWithoutSendMessage(args) {
        if (args.hasToolCall || !args.hasSendMessageCapability || !args.isProjectCoordinator || args.isSimulatedUserMessage || args.turn.hasSendMessageCall() || args.replyToMessageSender?.answered === true) {
          return;
        }
        if (args.visibilityReminderAlreadyInjected) {
          const awaitingMessageSenderAnswer = args.replyToMessageSender !== void 0;
          const keepsResponse = this.config.featureFlags?.emptyResponseRetryKeepsStoppedStep === true;
          logger73.warn(args.ctx, "nal.project_send_message_missing_after_reminder", {
            awaitingMessageSenderAnswer,
            keepsResponse
          });
          projectSendMessageMissingAfterReminder.increment(args.ctx, 1, {
            awaitingMessageSenderAnswer: awaitingMessageSenderAnswer ? "true" : "false",
            keepsResponse: keepsResponse ? "true" : "false"
          });
          return;
        }
        const alreadyRetried = args.maxOutputTokenRetryDebug?.didRetryAfterEmptyResponse === true;
        const isLastRetryLoopIteration = (args.maxOutputTokenRetryDebug?.retryLoopIteration ?? 0) >= MAX_RETRY_ITERATIONS - 1;
        const shouldRetry = this.config.featureFlags?.enableEmptyResponseRetry === true && args.mode !== AgentMode.MULTITASK && !alreadyRetried && !isLastRetryLoopIteration;
        const retryInfo = {
          alreadyRetried,
          isLastRetryLoopIteration,
          shouldRetry,
          awaitingMessageSenderAnswer: args.replyToMessageSender !== void 0
        };
        logger73.warn(args.ctx, "nal.project_send_message_missing", retryInfo);
        emptyResponseRetryClassification.increment(args.ctx, 1, {
          retryAction: "retry_missing_send_message",
          didRetry: shouldRetry ? "true" : "false"
        });
        if (!shouldRetry) {
          return;
        }
        await this.cancelPendingAgentResponseComparison();
        const awaitingSender = args.replyToMessageSender?.sender;
        throw new EmptyResponseRetryError("retry_missing_send_message", true, awaitingSender === void 0 ? void 0 : createProjectSendMessageVisibilityReminder(messageSenderReplyContinuationMessage(awaitingSender)), args.stoppedStep);
      }