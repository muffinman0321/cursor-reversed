var init_feature_flag_wire = __esm({
  "../agent/dist/utils/feature-flag-wire.js"() {
    "use strict";

    init_exclude_tools();
    BOOLEAN_FLAG_KEYS = ["metaAgentNotes", "codexCloudToolFiltering", "projectRootCoordinatorPrompt", "projectRootCoordinatorLocalParityPrompt", "projectSendMessageReplyTo", "projectCoordinatorWorkerFileLinks", "agentStorePathsAdvertisedInPrompt", "slackThreadRepliesAsFollowups", "serializeSubagentStatesAsBlobRefs", "inlineSubagentStateSummaries", "deferSubagentStateRefLoads", "chunkedStepWrites", "protectLoopSkillDescription", "aliasSkillCatalogPathPrefixes", "askQuestionSystemPromptGuidance", "promptContextUsageTree", "planModePromptCitation", "useNewPlanModePrompts", "enableMCPFileSystem", "enableAgentChatLinks", "shiftDsv3McpFilesInstructionsToUserMsg", "enableReadonlyShell", "newConversationalSummary", "useMinimalHarness", "compactShellDescription", "enablePiTools", "dropCustomPromptContext", "enableComposer2CustomUserRules", "enableTahomaUserRuleIntervention", "enableDsv30226CommunicationV2", "useGrok46CommunicationV2", "enableVegaFrontendUserRuleIntervention", "enableTahomaPlanCommitment", "enableAffirmativePlanLanguage", "enableComposer2CustomPlanModeFollowup", "enableMatterhornPromptTweaks", "cloudAgentContinualLearning", "cloudAgentTmuxShellGuidance", "sharedTerminalEnvSetup", "cloudAgentAsyncInstallStatusPromptFix", "cloudAgentStartScriptStatusPrompt", "cloudAgentSelfHostedMachine", "cloudAgentSelfHostedMyMachine", "cloudAgentGhCliReadWrite", "cloudAgentPushAfterTesting", "backgroundComposerMultiPrs", "interactivePrCodeTour", "prCodeTourAgentWrites", "enableGoalTools", "enableShellBlockUntilMsComposer", "closeStdin", "disableTerminalOutputUiStreaming", "enablePromptMessageReadCache", "longRunningJobs", "userMessageTimestamps", "localAgentMarkdownImages", "agentPreviewCard", "agentPreviewCardXmllint", "dynamicToolsDirectToolRecovery", "mcpSteerReleaseReadOnlyTools", "mcpMetaToolFallback", "enableExploreSubagent", "enableExploreParentModelInheritance", "enableBrowserSubagent", "enableBrowserSubagentGating", "enableShellSubagent", "enableDebugSubagent", "enableGrindSwarmSubagent", "enableNestedSubagents", "enableSubagentTaskDepthLimit", "updateCurrentStepOnAllSubagents", "enableWatchVideoInIdeSubagent", "enableSlackVideoAttachments", "enableCloudAgentVideoAttachments", "enableCiInvestigatorSubagent", "enableBugbotSubagent", "enableSecurityReviewSubagent", "enableFsdSubagent", "enableReviewAgentNaturalLanguageDescription", "enableProactiveBugbotReviewSubagent", "enableCoAuthoredByTrailer", "enableEmptyResponseRetry", "emptyResponseRetryKeepsStoppedStep", "compactionSkipsSimulatedUserTurns", "enableReadToolNegativeOffset", "enableReadFileExplicitOffsetLimitDescription", "enableSandboxSharedBuildCache", "enablePastConversationExplorerSubagent", "useClientSideSubagent", "enableCloudAsyncSubagents", "defaultSubagentsRunInBackground", "subagentSupportInterrupt", "allowResumeSelfFork", "environmentParamForSubagent", "requestedEnvironmentBuildParamForSubagent", "cloudSubagentTargeting", "babysitV2Prompt", "prCreationForgeGuidance", "enableMultitaskMode", "enableAntiAskQuestionUserRule", "enableAntiAskQuestionSysReminder", "enableAntiAskQuestionToolDescription", "enableBoundedSubagentAwait", "enableAwaitForSubagents", "fixClaudeSubagentAwait", "glassMetaParentAgent", "cloudCoordinatorToolsEnabled", "cloudCoordinatorConnectScmEnabled", "cloudCoordinatorProgressEnabled", "cloudCoordinatorTaskEnabled", "cloudCoordinatorSteerFollowupsEnabled", "cloudCoordinatorPlacementConsentEnabled", "cloudCoordinatorCrossEnvironmentPlacementEnabled", "cloudCoordinatorRepoPlacementEnabled", "cloudCoordinatorAskQuestionEnabled", "cloudWorkerParentMessagingEnabled", "cloudMidLevelParentMessagingEnabled", "enableSetActiveBranch", "enableConnectScm", "scmAlreadyConnected", "allowInteractiveMcpAuth", "omitEditBeforeAfterFileStates", "omitEditDiffString", "overlapPreTurnStateSnapshot", "skipPreTurnStateSnapshot", "enableTrackedGitRepoState", "enhancedBranchChangeReminder", "boostSemanticSearch", "gemini38ToolEfficiencyPrompt", "enableGrepBroadGlobGuard", "enableCliReflectGeneralTool", "cloudAgentProactiveTokenLimitError", "cloudAgentProactiveSelfSummarization", "omitTestingInstructions", "grokCloudTestingInSystemPrompt", "hasRestrictedEgress", "cloudAgentEgressAllowlistButtons", "cloudAgentEnvSetupWithDockerfiles", "generalizedEnvSetup", "disableBackgroundTaskFollowUp", "enableHookAdditionalContext", "enableAgentStoreConflictNotices", "agentStorePrincipalAutoMount", "enableBackgroundTaskProgress", "nalLoopDetection", "collectModelUxStats", "replaceRe2js", "rerenderUserInfoOnRequestContextRecovery", "rerenderUserInfoOnSummarization", "rerenderUserInfoOnTeamRulesChange", "deferUserInfoCatalogRerender", "stripCredentialedUrls", "enableGenerateVideo"];
    NUMBER_FLAG_KEYS = ["semanticSearchReminderMinPatterns", "geminiVideoAttachmentInlineMaxBytes", "geminiVideoAttachmentSignedUrlMaxBytes", "agentStateRestoreBlobFetchConcurrency", "chunkedStepWriteMinValues", "writeBarrierTimeoutMs", "outputNotificationLimit"];
    STRING_UNION_FLAG_KEYS = ["dynamicToolProfile"];
    STRING_UNION_FLAG_MEMBERS = {
      dynamicToolProfile: DYNAMIC_TOOL_PROFILES
    };
  }
});
var init_model_info = __esm({
  "../agent/dist/utils/model-info.js"() {
    "use strict";
  }
});
function isPathWithinAllowedPrefixes(targetPath, allowedPrefixes) {
  const resolved = nodePath.resolve(targetPath);
  return allowedPrefixes.some(prefix => {
    const resolvedPrefix = nodePath.resolve(prefix);
    return resolved === resolvedPrefix || resolved.startsWith(resolvedPrefix + nodePath.sep);
  });
}
function createAllowlistWriteExecutor(base, allowedPrefixes) {
  return {
    async execute(ctx, args) {
      if (!isPathWithinAllowedPrefixes(args.path, allowedPrefixes)) {
        return new WriteResult({
          result: {
            case: "permissionDenied",
            value: new WritePermissionDenied({
              path: args.path,
              error: `Write denied: path "${args.path}" is outside the allowed directories.`,
              isReadonly: false
            })
          }
        });
      }
      return base.execute(ctx, args);
    }
  };
}
function createAllowlistDeleteExecutor(base, allowedPrefixes) {
  return {
    async execute(ctx, args) {
      if (!isPathWithinAllowedPrefixes(args.path, allowedPrefixes)) {
        return new DeleteResult({
          result: {
            case: "permissionDenied",
            value: new DeletePermissionDenied({
              path: args.path,
              clientVisibleError: `Delete denied: path "${args.path}" is outside the allowed directories.`,
              isReadonly: false
            })
          }
        });
      }
      return base.execute(ctx, args);
    }
  };
}
function createPathRestrictedResourceAccessor(baseAccessor, allowedWritePrefixes) {
  const baseWrite = baseAccessor.get(writeExecutorResource);
  const baseDelete = baseAccessor.get(deleteExecutorResource);
  return new CombinedResourceAccessor(baseAccessor, [[writeExecutorResource, createAllowlistWriteExecutor(baseWrite, allowedWritePrefixes)], [deleteExecutorResource, createAllowlistDeleteExecutor(baseDelete, allowedWritePrefixes)]]);
}
var nodePath;
var init_readonly_resource_accessor2 = __esm({
  "../agent/dist/utils/readonly-resource-accessor.js"() {
    "use strict";

    nodePath = __toESM(require("node:path"), 1);
    init_dist8();
    init_delete_exec_pb();
    init_write_exec_pb();
  }
});
var DEFAULT_ROUTING_MAX_TOTAL_BYTES;
var init_routing_conversation = __esm({
  "../agent/dist/utils/routing-conversation.js"() {
    "use strict";

    init_dist12();
    init_serde2();
    DEFAULT_ROUTING_MAX_TOTAL_BYTES = 1024 * 1024;
  }
});
function isUserInitiatedSimulatedReason(reason) {
  switch (reason) {
    case void 0:
    case SimulatedMsgReason.UNSPECIFIED:
    case SimulatedMsgReason.PLAN_EXECUTION:
    case SimulatedMsgReason.BUILD_IN_PARALLEL:
    case SimulatedMsgReason.MULTITASK:
    case SimulatedMsgReason.MULTITASK_SPLIT_PRS:
    case SimulatedMsgReason.DIFF_TAB_COMMIT:
    case SimulatedMsgReason.DIFF_TAB_COMMIT_AND_PUSH:
    case SimulatedMsgReason.DIFF_TAB_PUSH:
    case SimulatedMsgReason.DIFF_TAB_CREATE_PR:
    case SimulatedMsgReason.DIFF_TAB_CREATE_BRANCH:
    case SimulatedMsgReason.DIFF_TAB_UPDATE_BRANCH:
    case SimulatedMsgReason.DIFF_TAB_FIX_MERGE_CONFLICTS:
    case SimulatedMsgReason.APPLY_LOCALLY:
    case SimulatedMsgReason.CHECKOUT_BRANCH:
    case SimulatedMsgReason.BABYSIT_PR_IN_CLOUD:
    case SimulatedMsgReason.CI_PANEL_INVESTIGATE_FAILURE:
    case SimulatedMsgReason.PR_TAB_BUGBOT_FIX:
    case SimulatedMsgReason.USER_SENT_TO_SUBAGENT:
    case SimulatedMsgReason.USER_INTERRUPTED_SUBAGENT:
    case SimulatedMsgReason.USER_QUEUED_TO_SUBAGENT:
    case SimulatedMsgReason.FSD_START:
    case SimulatedMsgReason.FSD_APPLY_FINDING:
    case SimulatedMsgReason.FSD_UNDO_FINDING:
    case SimulatedMsgReason.RUN_BUGBOT_REVIEW:
    case SimulatedMsgReason.RUN_SECURITY_REVIEW:
    case SimulatedMsgReason.MARKDOWN_PROMPT_BUTTON:
    case SimulatedMsgReason.USER_QUICK_ACTION:
      return true;
    case SimulatedMsgReason.BACKGROUND_TASK_COMPLETION:
    case SimulatedMsgReason.COMMIT_REMINDER:
    case SimulatedMsgReason.GOAL_CONTINUATION:
    case SimulatedMsgReason.AGENT_STORE_CONFLICT:
    case SimulatedMsgReason.FSD_PR_INTERRUPT:
    case SimulatedMsgReason.SUBSCRIPTION:
    case SimulatedMsgReason.PROJECT_KICKOFF:
    case SimulatedMsgReason.INTERACTION_RESPONSE:
      return false;
    default:
      {
        const _exhaustive = reason;
        return false;
      }
  }
}
function isUserInitiatedActionCase(actionCase) {
  switch (actionCase) {
    case "userMessageAction":
    case "startPlanAction":
    case "executePlanAction":
    case "shellCommandAction":
      return true;
    case void 0:
    case "resumeAction":
    case "cancelAction":
    case "summarizeAction":
    case "asyncAskQuestionCompletionAction":
    case "cancelSubagentAction":
    case "backgroundTaskCompletionAction":
    case "backgroundShellAction":
    case "backgroundSubagentAction":
    case "subscriptionNotificationAction":
    case "goalContinuationAction":
    case "injectContextAction":
      return false;
    default:
      {
        const _exhaustive = actionCase;
        return false;
      }
  }
}
function isUserInitiatedAgentRequest(action) {
  if (!isUserInitiatedActionCase(action?.action.case)) {
    return false;
  }
  if (action?.action.case === "userMessageAction") {
    return isUserInitiatedSimulatedReason(action.action.value.userMessage?.simulatedMsgReason);
  }
  return true;
}
var init_user_initiated_request = __esm({
  "../agent/dist/utils/user-initiated-request.js"() {
    "use strict";

    init_agent_pb();
  }
});
function finalizeNeedsRootPrompt(config2) {
  return config2.reminders !== void 0 && config2.reminders.length > 0 || config2.messageHistoryModifier !== void 0;
}
function withModelCallState(ctx, stateHandler, bindConversationMessageInputs) {
  const withEpoch = ctx.with(compactionEpochKey, () => stateHandler.summaryArchives.length);
  if (!bindConversationMessageInputs) {
    return withEpoch;
  }
  const readCtx = ctx.withDetached();
  const failures = input => ({
    isPermanent: isBlobNotFoundError,
    onFailed: (error3, willRetry) => {
      logger113.warn(ctx, "Conversation-message input read failed", {
        input,
        willRetry,
        error: error3
      });
    }
  });
  const summarizedMessageCountOf = createSideReadCache(archive => stateHandler.readSummarizedMessageCount(readCtx, archive), failures("summarized_message_count"));
  const simulatedFieldsOf = createSideReadCache(turn => stateHandler.readUserMessageSimulatedFields(readCtx, turn), failures("simulated_fields"));
  const summarizedMessageCount = createSummarizedMessageCountGetter(() => stateHandler.summaryArchives, summarizedMessageCountOf);
  const latestUserMessageSimulatedFields = () => {
    const latestTurn = stateHandler.turns.at(-1);
    return latestTurn === void 0 ? void 0 : simulatedFieldsOf(latestTurn);
  };
  summarizedMessageCount();
  latestUserMessageSimulatedFields();
  return withEpoch.with(summarizedMessageCountKey, summarizedMessageCount).with(currentUserMessageSimulatedFieldsKey, latestUserMessageSimulatedFields);
}
function recordTurnPrepPrewarm(ctx, outcome, residualWaitMs) {
  ctx.get(cloudAgentTurnPrepPrewarmRecorderKey)?.({
    outcome,
    residualWaitMs
  });
}
var __addDisposableResource113, __disposeResources113, logger113, stateDeserializationDuration, actionHandlerDuration, finalizeRootPromptRestoreMode, overlapSetupStateHandle, AnysphereAgent;