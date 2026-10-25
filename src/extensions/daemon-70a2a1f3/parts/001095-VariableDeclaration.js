var init_goal_continuation_action_handler = __esm({
  "../agent/dist/actions/goal-continuation-action-handler.js"() {
    "use strict";

    import_node_crypto34 = require("node:crypto");
    init_dist7();
    init_dist2();
    init_agent_pb();
    init_goal_tool_pb();
    init_agent_v1();
    init_goal_metrics();
    init_state();
    init_tool_counting_middleware();
    init_file_operation_lock_manager();
    init_prompt_xml_escape();
    init_request_id();
    MAX_IDLE_CONTINUATIONS_WITHOUT_TOOL_CALLS = 3;
    GOAL_NOTIFICATION_SOURCE_ATTRIBUTE = 'source="goal"';
    GOAL_CONTINUATION_USER_MESSAGE_OPTIONS = {
      pausedGoalReactivation: "suppress"
    };
    GoalContinuationActionHandler = class {
      constructor(userMessageActionHandler, toolsGenerator, resourceAccessor, agentSessionId) {
        this.userMessageActionHandler = userMessageActionHandler;
        this.toolsGenerator = toolsGenerator;
        this.resourceAccessor = resourceAccessor;
        this.agentSessionId = agentSessionId;
      }
      getUserMessageActionHandler() {
        return this.userMessageActionHandler;
      }
      liveToolNames(ctx, stateHandler, mcpTools) {
        const tools = this.toolsGenerator({
          resourceAccessor: this.resourceAccessor,
          stateHandler,
          agentSessionId: this.agentSessionId,
          mcpTools,
          repositoryInfos: [],
          blobStore: stateHandler.getBlobStore(),
          mode: stateHandler.mode ?? AgentMode.AGENT,
          loggingContext: ctx,
          fileOperationLockManager: new FileOperationLockManager()
        });
        return {
          todoWriteToolName: tools.getTool("TODO_WRITE")?.name,
          updateGoalToolName: tools.getTool("UPDATE_GOAL")?.name
        };
      }
      async adaptAction(ctx, stateHandler, mcpTools, onStateUpdate) {
        const conversationId = getConversationId(ctx);
        const goalState = stateHandler.goalState;
        if (conversationId === void 0 || !isGoalStateShapeValid(goalState, {
          conversationId,
          agentSessionId: this.agentSessionId
        })) {
          return void 0;
        }
        if (goalState.idleContinuationsWithoutToolCalls >= MAX_IDLE_CONTINUATIONS_WITHOUT_TOOL_CALLS) {
          const stalled = goalState.clone();
          stalled.status = GoalStatus.PAUSED;
          Object.assign(stalled, goalClockOnDeactivation(stalled, Date.now()));
          stateHandler.setGoalState(stalled);
          recordGoalTerminalTransition(ctx, {
            status: "paused",
            reason: "anti_spin",
            continuationCount: goalState.continuationCount
          });
          await onStateUpdate(ctx, await stateHandler.computeNewStructure(ctx));
          return void 0;
        }
        const liveToolNames = this.liveToolNames(ctx, stateHandler, mcpTools);
        const started = goalState.clone();
        started.idleContinuationsWithoutToolCalls += 1;
        started.continuationCount += 1;
        const nowMs = Date.now();
        if (started.lastAccruedAtMs !== void 0) {
          const spanMs = Math.max(0, nowMs - Number(started.lastAccruedAtMs));
          started.activeDurationMs = (started.activeDurationMs ?? BigInt(0)) + BigInt(spanMs);
        }
        started.lastAccruedAtMs = BigInt(nowMs);
        stateHandler.setGoalState(started);
        recordGoalContinuationStarted(ctx);
        await onStateUpdate(ctx, await stateHandler.computeNewStructure(ctx));
        const userMessage = new UserMessage({
          text: buildGoalContinuationPrompt({
            goalState,
            ...liveToolNames
          }),
          messageId: (0, import_node_crypto34.randomUUID)(),
          mode: stateHandler.mode,
          isSimulatedMsg: true,
          simulatedMsgReason: SimulatedMsgReason.GOAL_CONTINUATION
        });
        ensureUserMessageTiming(userMessage);
        return createRedactedUserMessageAction(stateHandler.getPrivacyMode(), {
          userMessage: toRedactedUserMessage2(userMessage, stateHandler.getPrivacyMode()),
          sendToInteractionListener: true
        });
      }
      async handle(ctx, _action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const adapted = await this.adaptAction(ctx, stateHandler, mcpTools, onStateUpdate);
        if (adapted === void 0) {
          return stateHandler.computeNewStructure(ctx);
        }
        const toolCalls = new ToolCountingStateTracker();
        const state = await this.userMessageActionHandler.handle(ctx, adapted, createToolCountingMiddleware(toolCalls)(rootPromptExecutor), stateHandler, mcpTools, onStateUpdate, GOAL_CONTINUATION_USER_MESSAGE_OPTIONS);
        if (toolCalls.toolCallCount === 0) {
          return state;
        }
        const cleared = await this.clearIdleContinuationStreak(ctx, stateHandler, onStateUpdate);
        return cleared ?? state;
      }
      async clearIdleContinuationStreak(ctx, stateHandler, onStateUpdate) {
        const current = stateHandler.goalState;
        if (current === void 0 || current.idleContinuationsWithoutToolCalls === 0) {
          return void 0;
        }
        const worked = current.clone();
        worked.idleContinuationsWithoutToolCalls = 0;
        stateHandler.setGoalState(worked);
        const structure = await stateHandler.computeNewStructure(ctx);
        await onStateUpdate(ctx, structure);
        return structure;
      }
      async handleSingleStep(ctx, _action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const adapted = await this.adaptAction(ctx, stateHandler, mcpTools, onStateUpdate);
        if (adapted === void 0) {
          return {
            state: await stateHandler.computeNewStructure(ctx),
            hasToolCall: false
          };
        }
        const result = await this.userMessageActionHandler.handleSingleStep(ctx, adapted, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate, GOAL_CONTINUATION_USER_MESSAGE_OPTIONS);
        if (!result.hasToolCall) {
          return result;
        }
        const cleared = await this.clearIdleContinuationStreak(ctx, stateHandler, onStateUpdate);
        return {
          ...result,
          state: cleared ?? result.state
        };
      }
      async handleModelStep(ctx, _action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const adapted = await this.adaptAction(ctx, stateHandler, mcpTools, onStateUpdate);
        if (adapted === void 0) {
          return {
            state: await stateHandler.computeNewStructure(ctx),
            toolCallDescriptors: [],
            splitStepData: {
              modelResponseMessages: [],
              stateOnlyStep: true
            }
          };
        }
        const result = await this.userMessageActionHandler.handleModelStep(ctx, adapted, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate, GOAL_CONTINUATION_USER_MESSAGE_OPTIONS);
        if (result.toolCallDescriptors.length === 0) {
          return result;
        }
        const cleared = await this.clearIdleContinuationStreak(ctx, stateHandler, onStateUpdate);
        return {
          ...result,
          state: cleared ?? result.state
        };
      }
    };
  }
});
var logger79, ShellCommandActionHandler;
var init_shell_command_action_handler = __esm({
  "../agent/dist/actions/shell-command-action-handler.js"() {
    "use strict";

    init_server();
    init_dist8();
    init_dist();
    init_agent_pb();
    init_dist23();
    init_dist12();
    init_common5();
    init_project_workspace_mcp_tools();
    init_composer2_cloud_testing_sections();
    init_system();
    init_user_info();
    init_file_operation_lock_manager();
    init_formatters2();
    init_mcp_meta_tool();
    init_request_context4();
    init_request_id();
    init_common12();
    init_meta_agent_notes();
    logger79 = createLogger("@anysphere/agent/actions/shell-command-action-handler");
    ShellCommandActionHandler = class {
      constructor(config2, resourceAccessor, interactionListener, summarizationHandler, conversationActionReceiver) {
        this.config = config2;
        this.resourceAccessor = resourceAccessor;
        this.interactionListener = interactionListener;
        this.summarizationHandler = summarizationHandler;
        this.conversationActionReceiver = conversationActionReceiver;
      }
      async handle(ctx, action, rootPromptExecutor, stateHandler, mcpTools, _onStateUpdate) {
        const shellCommand = action.shellCommand;
        if (!shellCommand) {
          throw new Error("Shell command is required");
        }
        const command = shellCommand.command;
        const turn = await stateHandler.createShellTurn(ctx, shellCommand);
        let stdout = createRedactedString("", DataClassification.CODE, "stdout", action._privacyMode);
        let stderr = createRedactedString("", DataClassification.CODE, "stderr", action._privacyMode);
        let combinedOutput = createRedactedString("", DataClassification.CODE, "combinedOutput", action._privacyMode);
        let exitCode = 0;
        const shellExec = this.resourceAccessor.get(shellStreamExecutorResource);
        const clientRanCommand = !!action.execId;
        const args = createRedactedShellArgs(action._privacyMode, {
          command,
          parsingResult: createRedactedShellCommandParsingResult(action._privacyMode, {}),
          skipApproval: true,
          conversationId: clientRanCommand ? void 0 : getConversationId(ctx)
        });
        const result = shellExec.execute(ctx, fromRedactedShellArgs(args, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED), {
          execId: action.execId
        });
        try {
          for await (const unredStream of result) {
            const stream3 = toRedactedShellStream(unredStream, action._privacyMode);
            switch (stream3.event.case) {
              case "start":
                if (!clientRanCommand) {
                  await this.interactionListener.sendUpdate(ctx, RedactedUpdates.shellOutputDelta(stream3._privacyMode, {
                    case: "start",
                    value: createRedactedShellStreamStart(stream3._privacyMode, {
                      sandboxPolicy: stream3.event.value.sandboxPolicy,
                      command
                    })
                  }));
                }
                break;
              case "stdout":
                {
                  const unwrappedData = stream3.event.value.data.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
                  stdout = stdout.safeTransform(s3 => s3 + unwrappedData);
                  combinedOutput = combinedOutput.safeTransform(s3 => s3 + unwrappedData);
                  if (!clientRanCommand) {
                    await this.interactionListener.sendUpdate(ctx, RedactedUpdates.shellOutputDelta(stream3._privacyMode, {
                      case: "stdout",
                      value: createRedactedShellStreamStdout(stream3._privacyMode, {
                        data: stream3.event.value.data
                      })
                    }));
                  }
                  break;
                }
              case "stderr":
                {
                  const unwrappedData2 = stream3.event.value.data.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
                  stderr = stderr.safeTransform(s3 => s3 + unwrappedData2);
                  combinedOutput = combinedOutput.safeTransform(s3 => s3 + unwrappedData2);
                  if (!clientRanCommand) {
                    await this.interactionListener.sendUpdate(ctx, RedactedUpdates.shellOutputDelta(stream3._privacyMode, {
                      case: "stderr",
                      value: createRedactedShellStreamStderr(stream3._privacyMode, {
                        data: stream3.event.value.data
                      })
                    }));
                  }
                  break;
                }
              case "exit":
                exitCode = stream3.event.value.code | 0;
                if (!clientRanCommand) {
                  await this.interactionListener.sendUpdate(ctx, RedactedUpdates.shellOutputDelta(stream3._privacyMode, {
                    case: "exit",
                    value: createRedactedShellStreamExit(stream3._privacyMode, {
                      code: stream3.event.value.code,
                      aborted: stream3.event.value.aborted
                    })
                  }));
                }
                break;
            }
          }
        } catch (error3) {
          logger79.error(ctx, "Shell command action handler error", error3);
        }
        turn.recordShellOutput(createRedactedShellOutput(action._privacyMode, {
          stdout,
          stderr,
          exitCode
        }));
        const toolCallId = crypto.randomUUID();
        let text4 = `Run the following command: ${command.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)}`;
        if (stateHandler.isDsv3()) {
          text4 = `<user_query>
${text4}
</user_query>`;
        }
        const userMessage = {
          role: "user",
          content: [{
            type: "text",
            text: text4
          }]
        };
        const toolName = stateHandler.isDsv3() ? "run_terminal_cmd" : "Shell";
        const assistantMessage = {
          role: "assistant",
          content: [{
            type: "tool-call",
            toolCallId,
            toolName,
            args: {
              command: command.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
            }
          }]
        };
        const toolCallResult2 = {
          role: "tool",
          id: toolCallId,
          content: [{
            type: "tool-result",
            toolCallId,
            toolName,
            result: stateHandler.isDsv3() ? formatShellResultDsv3({
              combinedOutput: combinedOutput.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED),
              exitCode,
              command: command.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
            }, command.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)) : formatShellResult({
              combinedOutput: combinedOutput.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED),
              exitCode
            })
          }]
        };
        const needsToAddSystemPrompt = rootPromptExecutor.getMessages().length === 0;
        if (needsToAddSystemPrompt) {
          const requestContext = await getRequestContext(ctx, void 0, this.resourceAccessor, buildRequestContextOptions(this.config));
          const rules = getAllRules(requestContext, this.config.nonFileRules, this.config.featureFlags);
          const modeForPrompt = stateHandler.mode ?? AgentMode.AGENT;
          const toolSetHandle = this.config.toolsGenerator({
            resourceAccessor: this.resourceAccessor,
            stateHandler,
            agentSessionId: this.config.agentSessionId,
            mcpTools,
            repositoryInfos: requestContext.repositoryInfo,
            blobStore: stateHandler.getBlobStore(),
            mode: modeForPrompt,
            loggingContext: ctx,
            requestContext,
            fileOperationLockManager: new FileOperationLockManager(),
            smartModeClassifierMode: this.config.smartModeClassifierMode,
            smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
            autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
          });
          rootPromptExecutor.appendMessages(toRedactedCoreMessages([{
            role: "system",
            content: this.config.systemPromptGenerator({
              requestContext,
              cursorRules: rules,
              env: requestContext.env,
              browserTools: getBrowserToolNames(mcpTools),
              cloudRule: requestContext.cloudRule ?? void 0,
              mode: modeForPrompt
            }, toolSetHandle)
          }], stateHandler.getPrivacyMode()));
          if (!this.config.userInfoDisplayOptions?.disable) {
            const isRootProject = await isProjectWorkspaceConversation(ctx, stateHandler);
            const userInfoCloudTestingSectionsPlacement = getComposer2CloudTestingSectionsPlacement({
              modelInfo: this.config.modelInfo,
              enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection,
              backgroundAgentSource: this.config.backgroundAgentSource,
              agentType: this.config.agentType,
              enableCloudTesting: this.config.enableCloudTesting,
              featureFlags: this.config.featureFlags,
              namedAgentSessionKind: this.config.namedAgentSessionKind,
              isCloudMetaAgentParent: this.config.isCloudMetaAgentParent
            });
            const userInfoPromptVariant = this.config.getUserInfoPromptVariant?.();
            const skillCatalogToolName = this.config.userInfoDisplayOptions?.skillCatalogToolName;
            const userInfoMcpMetaToolOptions = getUserInfoMcpMetaToolOptions(requestContext.mcpMetaToolOptions, mcpTools, toolSetHandle);
            rootPromptExecutor.appendMessages(toRedactedCoreMessages([{
              role: "user",
              content: UserInfo({
                cursorRules: rules,
                agentSkills: requestContext.agentSkills,
                env: requestContext.env,
                gitRepos: requestContext.gitRepos,
                gitRepoInfoComplete: requestContext.gitRepoInfoComplete,
                cloudRule: requestContext.cloudRule ?? void 0,
                mode: modeForPrompt,
                isRootProject,
                dsv3: stateHandler.isDsv3(),
                displayOptions: this.config.userInfoDisplayOptions,
                mcpInfoComplete: requestContext.mcpInfoComplete,
                mcpInstructions: requestContext.mcpInstructions,
                mcpFileSystemOptions: requestContext.mcpFileSystemOptions,
                mcpMetaToolOptions: userInfoMcpMetaToolOptions,
                userIntentSummary: requestContext.userIntentSummary,
                featureFlags: this.config.featureFlags,
                enableFilterEditToolsInAskMode: this.config.enableFilterEditToolsInAskMode,
                skipMcpInstructions: (requestContext.mcpFileSystemOptions?.enabled ?? false) || (userInfoMcpMetaToolOptions?.enabled ?? false),
                hooksAdditionalContext: requestContext.hooksAdditionalContext,
                automationInstructions: this.config.automationInstructions,
                ...(this.config.enableTerminalFiles !== false && {
                  terminalsFolder: requestContext.env?.terminalsFolder
                }),
                ...buildUserInfoAgentNotesProps(this.config, requestContext.env),
                designatedBranches: this.config.designatedBranches,
                startedAsNewProject: this.config.startedAsNewProject,
                newProjectSeededEmptyRoot: this.config.newProjectSeededEmptyRoot,
                branchPrefix: this.config.branchPrefix,
                branchSuffix: this.config.branchSuffix,
                preferCurrentBranchInMultiPrMode: this.config.preferCurrentBranchInMultiPrMode,
                toolInfo: extractToolInfo(toolSetHandle),
                browserTools: getBrowserToolNames(mcpTools),
                agentType: this.config.agentType,
                backgroundAgentSource: this.config.backgroundAgentSource,
                isSlackV1_5: this.config.isSlackV1_5,
                namedAgentSessionKind: this.config.namedAgentSessionKind,
                enableCloudTesting: this.config.enableCloudTesting,
                useLocalAgentPrompting: this.config.useLocalAgentPrompting,
                isRepoless: this.config.isRepoless,
                repolessPromptVariant: this.config.repolessPromptVariant,
                modelInfo: this.config.modelInfo,
                agentTokenLimit: this.config.agentTokenLimit,
                enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection
              }),
              ...((userInfoCloudTestingSectionsPlacement !== void 0 || userInfoPromptVariant !== void 0 || skillCatalogToolName !== void 0) && {
                providerOptions: {
                  cursor: {
                    ...(userInfoCloudTestingSectionsPlacement !== void 0 && {
                      composer2CloudTestingSectionsPlacement: userInfoCloudTestingSectionsPlacement
                    }),
                    ...(userInfoPromptVariant !== void 0 && {
                      userInfoPromptVariant
                    }),
                    ...(skillCatalogToolName !== void 0 && {
                      userInfoSkillCatalogToolName: skillCatalogToolName
                    })
                  }
                }
              })
            }], stateHandler.getPrivacyMode()));
          }
        }
        rootPromptExecutor.appendMessages(toRedactedCoreMessages([userMessage, assistantMessage, toolCallResult2], stateHandler.getPrivacyMode()));
        return await stateHandler.computeNewStructure(ctx);
      }
    };
  }
});
function delegateOptions(action) {
  return {
    forcePrependedUserMessages: true,
    maxPrependedUserMessages: action.notifications.length
  };
}
function adaptSubscriptionNotificationAction(action) {
  for (const notification of action.notifications) {
    ensureUserMessageTiming(notification);
  }
  const userMessage = action.notifications.at(-1);
  if (userMessage === void 0) {
    throw new Error("Subscription notification action requires at least one notification");
  }
  return createRedactedUserMessageAction(action._privacyMode, {
    userMessage,
    prependUserMessages: action.notifications.slice(0, -1),
    requestContext: action.requestContext,
    sendToInteractionListener: action.sendToInteractionListener
  });
}
var SubscriptionNotificationActionHandler;
var init_subscription_notification_action_handler = __esm({
  "../agent/dist/actions/subscription-notification-action-handler.js"() {
    "use strict";

    init_agent_v1();
    init_state();
    SubscriptionNotificationActionHandler = class {
      constructor(userMessageActionHandler) {
        this.userMessageActionHandler = userMessageActionHandler;
      }
      getUserMessageActionHandler() {
        return this.userMessageActionHandler;
      }
      async handle(ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        return await this.userMessageActionHandler.handle(ctx, adaptSubscriptionNotificationAction(action), rootPromptExecutor, stateHandler, mcpTools, onStateUpdate, delegateOptions(action));
      }
      async handleSingleStep(ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        return await this.userMessageActionHandler.handleSingleStep(ctx, adaptSubscriptionNotificationAction(action), rootPromptExecutor, stateHandler, mcpTools, onStateUpdate, delegateOptions(action));
      }
      async handleModelStep(ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        return await this.userMessageActionHandler.handleModelStep(ctx, adaptSubscriptionNotificationAction(action), rootPromptExecutor, stateHandler, mcpTools, onStateUpdate, delegateOptions(action));
      }
    };
  }
});
function summarizedConversationCharCount(messages) {
  let total = 0;
  for (const message of messages) {
    if (message.role !== "user" || message.providerOptions?.cursor?.isSummary !== true) {
      continue;
    }
    total += extractTextContent(message).length;
  }
  return total;
}
function conversationCharCount(messages) {
  const {
    conversation
  } = collectMessageCategorySegments(fromRedactedCoreMessages(messages, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
  return conversation.reduce((total, segment) => total + segment.length, 0);
}
function settledUnlessAborted(promise, signal) {
  if (signal.aborted) return Promise.resolve(void 0);
  return new Promise(resolve31 => {
    const onAbort = () => resolve31(void 0);
    signal.addEventListener("abort", onAbort, {
      once: true
    });
    promise.then(resolve31, () => resolve31(void 0)).finally(() => {
      signal.removeEventListener("abort", onAbort);
    });
  });
}
var logger80, SummarizeActionHandler;
var init_summarize_action_handler = __esm({
  "../agent/dist/actions/summarize-action-handler.js"() {
    "use strict";

    init_server();
    init_dist19();
    init_dist();
    init_agent_pb();
    init_agent_v1();
    init_dist12();
    init_token_estimate3();
    init_file_operation_lock_manager();
    init_prompt_token_breakdown();
    init_request_context4();
    init_common12();
    init_meta_agent_notes();
    init_summarization_tool_context();
    logger80 = createLogger("@anysphere/agent:summarize");
    SummarizeActionHandler = class {
      constructor(config2, resourceAccessor, interactionListener, orchestrator, conversationActionReceiver) {
        this.config = config2;
        this.resourceAccessor = resourceAccessor;
        this.interactionListener = interactionListener;
        this.orchestrator = orchestrator;
        this.conversationActionReceiver = conversationActionReceiver;
      }
      async handle(ctx, _action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const hasAnyMessages = rootPromptExecutor.getMessages().length > 0;
        if (!hasAnyMessages) {
          return await stateHandler.computeNewStructure(ctx);
        }
        const hasSystem = rootPromptExecutor.getMessages().some(m2 => m2.role === "system");
        if (!hasSystem) {
          const requestContext2 = await getRequestContext(ctx, void 0, this.resourceAccessor, buildRequestContextOptions(this.config));
          const toolSetHandle = this.config.toolsGenerator({
            resourceAccessor: this.resourceAccessor,
            stateHandler,
            agentSessionId: this.config.agentSessionId,
            mcpTools: [],
            repositoryInfos: requestContext2.repositoryInfo,
            blobStore: stateHandler.getBlobStore(),
            mode: stateHandler.mode ?? AgentMode.AGENT,
            loggingContext: ctx,
            requestContext: requestContext2,
            fileOperationLockManager: new FileOperationLockManager(),
            smartModeClassifierMode: this.config.smartModeClassifierMode,
            smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
            autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
          });
          rootPromptExecutor.appendMessages(toRedactedCoreMessages([{
            role: "system",
            content: this.config.systemPromptGenerator({
              cursorRules: [],
              mode: stateHandler.mode ?? AgentMode.AGENT
            }, toolSetHandle)
          }], stateHandler.getPrivacyMode()));
        }
        const requestContext = await getRequestContext(ctx, void 0, this.resourceAccessor, buildRequestContextOptions(this.config));
        const automationTriggerContext = this.config.automationInstructions !== void 0 ? extractAutomationTriggerContext(rootPromptExecutor.getMessages()) : void 0;
        if (this.config.summarizeActionMode === "threshold") {
          return await this.launchThresholdShapedSummary(ctx, stateHandler, rootPromptExecutor, mcpTools, requestContext, automationTriggerContext);
        }
        const summary = await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
          fullSummarization: true,
          backgroundSummarizationMode: BackgroundSummarizationMode.WaitForCompletion,
          triggerReason: "force_option",
          resourceAccessor: this.resourceAccessor,
          automationTriggerContext
        });
        if (!summary) {
          throw new Error("No summary generated, even though background summarization mode is WaitForCompletion");
        }
        stateHandler.setSummary(createRedactedConversationSummary(stateHandler.getPrivacyMode(), {
          summary
        }));
        await this.interactionListener.sendUpdate(ctx, RedactedUpdates.summary(summary));
        if (this.config.summarizeActionClearTurns) {
          await stateHandler.clearTurns();
        }
        const postSummarizeMessages = rootPromptExecutor.getMessages();
        const newSummarizedConversationCharCount = summarizedConversationCharCount(postSummarizeMessages);
        const newConversationCharCount = conversationCharCount(postSummarizeMessages);
        const previousRedactedBreakdown = stateHandler.tokenDetails.breakdown;
        const previousSnapshot = previousRedactedBreakdown !== void 0 ? fromRedactedPromptTokenBreakdownSnapshot(previousRedactedBreakdown, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0;
        const usedTokens = estimatePostSummarizeUsedTokens({
          previousUsedTokens: stateHandler.tokenDetails.usedTokens,
          previousSnapshot,
          newSummarizedConversationCharCount,
          newConversationCharCount,
          messagesEstimate: estimateTokenCount2(postSummarizeMessages)
        });
        const refreshedBreakdown = previousSnapshot !== void 0 ? toRedactedPromptTokenBreakdownSnapshot(buildSummarizeRefreshSnapshot({
          previousSnapshot,
          newSummarizedConversationCharCount,
          newConversationCharCount,
          totalUsedTokens: usedTokens,
          maxTokens: stateHandler.tokenDetails.maxTokens
        }), stateHandler.getPrivacyMode()) : previousRedactedBreakdown;
        stateHandler.setTokenDetails(createRedactedConversationTokenDetails(stateHandler.getPrivacyMode(), {
          usedTokens,
          maxTokens: stateHandler.tokenDetails.maxTokens,
          breakdown: refreshedBreakdown,
          promptContextUsageTree: stateHandler.tokenDetails.promptContextUsageTree
        }));
        if (onStateUpdate) {
          if (this.config.fireAndForgetCheckpoints) {
            void stateHandler.computeNewStructure(ctx).then(async checkpoint => {
              await onStateUpdate(ctx, checkpoint);
            }).catch(error3 => {
              logger80.error(ctx, "Failed to persist summarization checkpoint", {
                error: error3
              });
            });
          } else {
            const checkpoint = await stateHandler.computeNewStructure(ctx);
            await onStateUpdate(ctx, checkpoint);
          }
        }
        return await stateHandler.computeNewStructure(ctx);
      }
      async launchThresholdShapedSummary(ctx, stateHandler, rootPromptExecutor, mcpTools, requestContext, automationTriggerContext) {
        const {
          tools,
          extraT,
          descriptionProps
        } = await buildSummarizationToolContext({
          ctx,
          config: this.config,
          toolsGenerator: this.config.toolsGenerator,
          resourceAccessor: this.resourceAccessor,
          stateHandler,
          mode: stateHandler.mode ?? AgentMode.AGENT,
          mcpTools,
          repositoryInfos: requestContext.repositoryInfo,
          requestContext,
          fileOperationLockManager: new FileOperationLockManager(),
          contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
        });
        const options2 = {
          triggerReason: "idle_timer",
          currentInvocationId: stateHandler.lastStepInvocationId,
          resourceAccessor: this.resourceAccessor,
          automationTriggerContext,
          tools,
          extraT,
          descriptionProps
        };
        await this.orchestrator.handleSummarization(ctx.withDetached(), stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
          ...options2,
          backgroundSummarizationMode: BackgroundSummarizationMode.Background
        });
        const launched = stateHandler.backgroundSummarizationPromiseInfo;
        const token = stateHandler.backgroundSummarizationCancellationToken;
        if (launched === null || token === null) {
          return await stateHandler.computeNewStructure(ctx);
        }
        const completed = await settledUnlessAborted(launched.promise, ctx.signal);
        if (completed !== void 0 && completed.hadError !== true && stateHandler.backgroundSummarizationPromiseInfo === launched) {
          await this.orchestrator.handleSummarization(ctx, stateHandler, rootPromptExecutor, this.interactionListener, this.config, requestContext, {
            ...options2,
            backgroundSummarizationMode: BackgroundSummarizationMode.WaitForCompletionIfStarted
          });
          return await stateHandler.computeNewStructure(ctx);
        }
        launched.promise.catch(error3 => {
          logger80.error(ctx, "Idle background summarization failed", {
            error: error3,
            model: launched.modelId
          });
        }).finally(() => {
          token.cancelled = true;
          token.onCancelled?.();
        });
        return await stateHandler.computeNewStructure(ctx);
      }
    };
  }
});
function collectCompletedToolResults(messages) {
  const completed = new Map();
  for (const message of messages) {
    if (message.role !== "tool") continue;
    for (const part of message.content) {
      if (part.type === "tool-result") {
        completed.set(part.toolCallId, message);
      }
    }
  }
  return completed;
}
function splitPendingMessages(pendingMessages) {
  const lastAssistantIndex = pendingMessages.findLastIndex(message => message.role === "assistant");
  if (lastAssistantIndex === -1) {
    return void 0;
  }
  const lastMessage = pendingMessages[lastAssistantIndex];
  return {
    messages: pendingMessages.slice(0, lastAssistantIndex + 1),
    lastMessage,
    completedToolResults: collectCompletedToolResults(pendingMessages.slice(lastAssistantIndex + 1))
  };
}
var init_pending_messages = __esm({
  "../agent/dist/actions/user-message-action/pending-messages.js"() {
    "use strict";
  }
});
var __addDisposableResource67, __disposeResources67, ResumeActionHandler;