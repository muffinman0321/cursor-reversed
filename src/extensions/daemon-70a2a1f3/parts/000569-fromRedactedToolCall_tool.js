function fromRedactedToolCall_tool(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "shellToolCall":
      return {
        case: "shellToolCall",
        value: fromRedactedShellToolCall(oneof.value, purpose, opts)
      };
    case "deleteToolCall":
      return {
        case: "deleteToolCall",
        value: fromRedactedDeleteToolCall(oneof.value, purpose, opts)
      };
    case "globToolCall":
      return {
        case: "globToolCall",
        value: fromRedactedGlobToolCall(oneof.value, purpose, opts)
      };
    case "grepToolCall":
      return {
        case: "grepToolCall",
        value: fromRedactedGrepToolCall(oneof.value, purpose, opts)
      };
    case "readToolCall":
      return {
        case: "readToolCall",
        value: fromRedactedReadToolCall(oneof.value, purpose, opts)
      };
    case "updateTodosToolCall":
      return {
        case: "updateTodosToolCall",
        value: fromRedactedUpdateTodosToolCall(oneof.value, purpose, opts)
      };
    case "readTodosToolCall":
      return {
        case: "readTodosToolCall",
        value: fromRedactedReadTodosToolCall(oneof.value, purpose, opts)
      };
    case "editToolCall":
      return {
        case: "editToolCall",
        value: fromRedactedEditToolCall(oneof.value, purpose, opts)
      };
    case "lsToolCall":
      return {
        case: "lsToolCall",
        value: fromRedactedLsToolCall(oneof.value, purpose, opts)
      };
    case "readLintsToolCall":
      return {
        case: "readLintsToolCall",
        value: fromRedactedReadLintsToolCall(oneof.value, purpose, opts)
      };
    case "mcpToolCall":
      return {
        case: "mcpToolCall",
        value: fromRedactedMcpToolCall(oneof.value, purpose, opts)
      };
    case "semSearchToolCall":
      return {
        case: "semSearchToolCall",
        value: fromRedactedSemSearchToolCall(oneof.value, purpose, opts)
      };
    case "createPlanToolCall":
      return {
        case: "createPlanToolCall",
        value: fromRedactedCreatePlanToolCall(oneof.value, purpose, opts)
      };
    case "webSearchToolCall":
      return {
        case: "webSearchToolCall",
        value: fromRedactedWebSearchToolCall(oneof.value, purpose, opts)
      };
    case "taskToolCall":
      return {
        case: "taskToolCall",
        value: fromRedactedTaskToolCall(oneof.value, purpose, opts)
      };
    case "listMcpResourcesToolCall":
      return {
        case: "listMcpResourcesToolCall",
        value: fromRedactedListMcpResourcesToolCall(oneof.value, purpose, opts)
      };
    case "readMcpResourceToolCall":
      return {
        case: "readMcpResourceToolCall",
        value: fromRedactedReadMcpResourceToolCall(oneof.value, purpose, opts)
      };
    case "applyAgentDiffToolCall":
      return {
        case: "applyAgentDiffToolCall",
        value: fromRedactedApplyAgentDiffToolCall(oneof.value, purpose, opts)
      };
    case "askQuestionToolCall":
      return {
        case: "askQuestionToolCall",
        value: fromRedactedAskQuestionToolCall(oneof.value, purpose, opts)
      };
    case "fetchToolCall":
      return {
        case: "fetchToolCall",
        value: fromRedactedFetchToolCall(oneof.value, purpose, opts)
      };
    case "switchModeToolCall":
      return {
        case: "switchModeToolCall",
        value: fromRedactedSwitchModeToolCall(oneof.value, purpose, opts)
      };
    case "generateImageToolCall":
      return {
        case: "generateImageToolCall",
        value: fromRedactedGenerateImageToolCall(oneof.value, purpose, opts)
      };
    case "recordScreenToolCall":
      return {
        case: "recordScreenToolCall",
        value: fromRedactedRecordScreenToolCall(oneof.value, purpose, opts)
      };
    case "computerUseToolCall":
      return {
        case: "computerUseToolCall",
        value: fromRedactedComputerUseToolCall(oneof.value, purpose, opts)
      };
    case "writeShellStdinToolCall":
      return {
        case: "writeShellStdinToolCall",
        value: fromRedactedWriteShellStdinToolCall(oneof.value, purpose, opts)
      };
    case "reflectToolCall":
      return {
        case: "reflectToolCall",
        value: fromRedactedReflectToolCall(oneof.value, purpose, opts)
      };
    case "setupVmEnvironmentToolCall":
      return {
        case: "setupVmEnvironmentToolCall",
        value: fromRedactedSetupVmEnvironmentToolCall(oneof.value, purpose, opts)
      };
    case "truncatedToolCall":
      return {
        case: "truncatedToolCall",
        value: fromRedactedTruncatedToolCall(oneof.value, purpose, opts)
      };
    case "startGrindExecutionToolCall":
      return {
        case: "startGrindExecutionToolCall",
        value: fromRedactedStartGrindExecutionToolCall(oneof.value, purpose, opts)
      };
    case "startGrindPlanningToolCall":
      return {
        case: "startGrindPlanningToolCall",
        value: fromRedactedStartGrindPlanningToolCall(oneof.value, purpose, opts)
      };
    case "webFetchToolCall":
      return {
        case: "webFetchToolCall",
        value: fromRedactedWebFetchToolCall(oneof.value, purpose, opts)
      };
    case "reportBugfixResultsToolCall":
      return {
        case: "reportBugfixResultsToolCall",
        value: fromRedactedReportBugfixResultsToolCall(oneof.value, purpose, opts)
      };
    case "aiAttributionToolCall":
      return {
        case: "aiAttributionToolCall",
        value: fromRedactedAiAttributionToolCall(oneof.value, purpose, opts)
      };
    case "prManagementToolCall":
      return {
        case: "prManagementToolCall",
        value: fromRedactedPrManagementToolCall(oneof.value, purpose, opts)
      };
    case "mcpAuthToolCall":
      return {
        case: "mcpAuthToolCall",
        value: fromRedactedMcpAuthToolCall(oneof.value, purpose, opts)
      };
    case "awaitToolCall":
      return {
        case: "awaitToolCall",
        value: fromRedactedAwaitToolCall(oneof.value, purpose, opts)
      };
    case "blameByFilePathToolCall":
      return {
        case: "blameByFilePathToolCall",
        value: fromRedactedBlameByFilePathToolCall(oneof.value, purpose, opts)
      };
    case "getMcpToolsToolCall":
      return {
        case: "getMcpToolsToolCall",
        value: fromRedactedGetMcpToolsToolCall(oneof.value, purpose, opts)
      };
    case "reportBugToolCall":
      return {
        case: "reportBugToolCall",
        value: fromRedactedReportBugToolCall(oneof.value, purpose, opts)
      };
    case "setActiveBranchToolCall":
      return {
        case: "setActiveBranchToolCall",
        value: fromRedactedSetActiveBranchToolCall(oneof.value, purpose, opts)
      };
    case "communicateUpdateToolCall":
      return {
        case: "communicateUpdateToolCall",
        value: fromRedactedCommunicateUpdateToolCall(oneof.value, purpose, opts)
      };
    case "sendFinalSummaryToolCall":
      return {
        case: "sendFinalSummaryToolCall",
        value: fromRedactedSendFinalSummaryToolCall(oneof.value, purpose, opts)
      };
    case "replaceEnvToolCall":
      return {
        case: "replaceEnvToolCall",
        value: fromRedactedReplaceEnvToolCall(oneof.value, purpose, opts)
      };
    case "editPrLabelsToolCall":
      return {
        case: "editPrLabelsToolCall",
        value: fromRedactedEditPrLabelsToolCall(oneof.value, purpose, opts)
      };
    case "recordCiInvestigationFindingsToolCall":
      return {
        case: "recordCiInvestigationFindingsToolCall",
        value: fromRedactedRecordCiInvestigationFindingsToolCall(oneof.value, purpose, opts)
      };
    case "sendMessageToolCall":
      return {
        case: "sendMessageToolCall",
        value: fromRedactedSendMessageToolCall(oneof.value, purpose, opts)
      };
    case "fetchCloudAgentDataToolCall":
      return {
        case: "fetchCloudAgentDataToolCall",
        value: fromRedactedFetchCloudAgentDataToolCall(oneof.value, purpose, opts)
      };
    case "sendToUserToolCall":
      return {
        case: "sendToUserToolCall",
        value: fromRedactedSendToUserToolCall(oneof.value, purpose, opts)
      };
    case "piReadToolCall":
      return {
        case: "piReadToolCall",
        value: fromRedactedPiReadToolCall(oneof.value, purpose, opts)
      };
    case "piBashToolCall":
      return {
        case: "piBashToolCall",
        value: fromRedactedPiBashToolCall(oneof.value, purpose, opts)
      };
    case "piEditToolCall":
      return {
        case: "piEditToolCall",
        value: fromRedactedPiEditToolCall(oneof.value, purpose, opts)
      };
    case "piWriteToolCall":
      return {
        case: "piWriteToolCall",
        value: fromRedactedPiWriteToolCall(oneof.value, purpose, opts)
      };
    case "piGrepToolCall":
      return {
        case: "piGrepToolCall",
        value: fromRedactedPiGrepToolCall(oneof.value, purpose, opts)
      };
    case "piFindToolCall":
      return {
        case: "piFindToolCall",
        value: fromRedactedPiFindToolCall(oneof.value, purpose, opts)
      };
    case "piLsToolCall":
      return {
        case: "piLsToolCall",
        value: fromRedactedPiLsToolCall(oneof.value, purpose, opts)
      };
    case "connectScmToolCall":
      return {
        case: "connectScmToolCall",
        value: fromRedactedConnectScmToolCall(oneof.value, purpose, opts)
      };
    case "searchConversationsToolCall":
      return {
        case: "searchConversationsToolCall",
        value: fromRedactedSearchConversationsToolCall(oneof.value, purpose, opts)
      };
    case "createGoalToolCall":
      return {
        case: "createGoalToolCall",
        value: fromRedactedCreateGoalToolCall(oneof.value, purpose, opts)
      };
    case "updateGoalToolCall":
      return {
        case: "updateGoalToolCall",
        value: fromRedactedUpdateGoalToolCall(oneof.value, purpose, opts)
      };
    case "getAgentStatusToolCall":
      return {
        case: "getAgentStatusToolCall",
        value: fromRedactedGetAgentStatusToolCall(oneof.value, purpose, opts)
      };
    case "sendToAgentToolCall":
      return {
        case: "sendToAgentToolCall",
        value: fromRedactedSendToAgentToolCall(oneof.value, purpose, opts)
      };
    case "readAgentTranscriptToolCall":
      return {
        case: "readAgentTranscriptToolCall",
        value: fromRedactedReadAgentTranscriptToolCall(oneof.value, purpose, opts)
      };
    case "createAgentToolCall":
      return {
        case: "createAgentToolCall",
        value: fromRedactedCreateAgentToolCall(oneof.value, purpose, opts)
      };
    case "stopAgentToolCall":
      return {
        case: "stopAgentToolCall",
        value: fromRedactedStopAgentToolCall(oneof.value, purpose, opts)
      };
    case "writeCanvasToolCall":
      return {
        case: "writeCanvasToolCall",
        value: fromRedactedWriteCanvasToolCall(oneof.value, purpose, opts)
      };
    case "readCanvasToolCall":
      return {
        case: "readCanvasToolCall",
        value: fromRedactedReadCanvasToolCall(oneof.value, purpose, opts)
      };
    case "generateVideoToolCall":
      return {
        case: "generateVideoToolCall",
        value: fromRedactedGenerateVideoToolCall(oneof.value, purpose, opts)
      };
    case "xSearchToolCall":
      return {
        case: "xSearchToolCall",
        value: fromRedactedXSearchToolCall(oneof.value, purpose, opts)
      };
    case "getOriginPrCodeTourToolCall":
      return {
        case: "getOriginPrCodeTourToolCall",
        value: fromRedactedGetPrCodeTourToolCall(oneof.value, purpose, opts)
      };
    case "updateOriginPrCodeTourToolCall":
      return {
        case: "updateOriginPrCodeTourToolCall",
        value: fromRedactedUpdatePrCodeTourToolCall(oneof.value, purpose, opts)
      };
    case "listTrackedTasksToolCall":
      return {
        case: "listTrackedTasksToolCall",
        value: fromRedactedListTrackedTasksToolCall(oneof.value, purpose, opts)
      };
    case "createTrackedTasksToolCall":
      return {
        case: "createTrackedTasksToolCall",
        value: fromRedactedCreateTrackedTasksToolCall(oneof.value, purpose, opts)
      };
    case "updateTrackedTasksToolCall":
      return {
        case: "updateTrackedTasksToolCall",
        value: fromRedactedUpdateTrackedTasksToolCall(oneof.value, purpose, opts)
      };
    case "deleteTrackedTasksToolCall":
      return {
        case: "deleteTrackedTasksToolCall",
        value: fromRedactedDeleteTrackedTasksToolCall(oneof.value, purpose, opts)
      };
    case "updateTrackedTaskStatusesToolCall":
      return {
        case: "updateTrackedTaskStatusesToolCall",
        value: fromRedactedUpdateTrackedTaskStatusesToolCall(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function createRedactedToolCall(privacyMode, partial2) {
  return {
    hookAdditionalContexts: [],
    toolCallId: void 0,
    startedAtMs: void 0,
    completedAtMs: void 0,
    tool: {
      case: void 0,
      value: void 0
    },
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedTruncatedToolCallArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedTruncatedToolCallArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TruncatedToolCallArgs({});
}
function toRedactedTruncatedToolCallSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedTruncatedToolCallSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TruncatedToolCallSuccess({});
}
function toRedactedTruncatedToolCallError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedTruncatedToolCallError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TruncatedToolCallError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedTruncatedToolCallResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedTruncatedToolCallResult_result(msg.result, privacyMode)
  };
}
function toRedactedTruncatedToolCallResult_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "success":
      return {
        case: "success",
        value: toRedactedTruncatedToolCallSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedTruncatedToolCallError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedTruncatedToolCallResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TruncatedToolCallResult({
    result: fromRedactedTruncatedToolCallResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedTruncatedToolCallResult_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "success":
      return {
        case: "success",
        value: fromRedactedTruncatedToolCallSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedTruncatedToolCallError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedTruncatedToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    originalStepBlobId: msg.originalStepBlobId,
    args: msg.args !== void 0 ? toRedactedTruncatedToolCallArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedTruncatedToolCallResult(msg.result, privacyMode) : void 0,
    originalStepSizeBytes: msg.originalStepSizeBytes,
    preview: msg.preview !== void 0 ? toRedactedToolCall(msg.preview, privacyMode) : void 0
  };
}
function fromRedactedTruncatedToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TruncatedToolCall({
    originalStepBlobId: msg.originalStepBlobId,
    args: msg.args !== void 0 ? fromRedactedTruncatedToolCallArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedTruncatedToolCallResult(msg.result, purpose, opts) : void 0,
    originalStepSizeBytes: msg.originalStepSizeBytes,
    preview: msg.preview !== void 0 ? fromRedactedToolCall(msg.preview, purpose, opts) : void 0
  });
}
function toRedactedToolCallDelta(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    delta: toRedactedToolCallDelta_delta(msg.delta, privacyMode)
  };
}
function toRedactedToolCallDelta_delta(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "shellToolCallDelta":
      return {
        case: "shellToolCallDelta",
        value: toRedactedShellToolCallDelta(oneof.value, privacyMode)
      };
    case "taskToolCallDelta":
      return {
        case: "taskToolCallDelta",
        value: toRedactedTaskToolCallDelta(oneof.value, privacyMode)
      };
    case "editToolCallDelta":
      return {
        case: "editToolCallDelta",
        value: toRedactedEditToolCallDelta(oneof.value, privacyMode)
      };
    case "replaceEnvToolCallDelta":
      return {
        case: "replaceEnvToolCallDelta",
        value: toRedactedReplaceEnvToolCallDelta(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedToolCallDelta(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ToolCallDelta({
    delta: fromRedactedToolCallDelta_delta(msg.delta, purpose, opts)
  });
}
function fromRedactedToolCallDelta_delta(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "shellToolCallDelta":
      return {
        case: "shellToolCallDelta",
        value: fromRedactedShellToolCallDelta(oneof.value, purpose, opts)
      };
    case "taskToolCallDelta":
      return {
        case: "taskToolCallDelta",
        value: fromRedactedTaskToolCallDelta(oneof.value, purpose, opts)
      };
    case "editToolCallDelta":
      return {
        case: "editToolCallDelta",
        value: fromRedactedEditToolCallDelta(oneof.value, purpose, opts)
      };
    case "replaceEnvToolCallDelta":
      return {
        case: "replaceEnvToolCallDelta",
        value: fromRedactedReplaceEnvToolCallDelta(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedConversationStep(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: toRedactedConversationStep_message(msg.message, privacyMode)
  };
}
function toRedactedConversationStep_message(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "assistantMessage":
      return {
        case: "assistantMessage",
        value: toRedactedAssistantMessage2(oneof.value, privacyMode)
      };
    case "toolCall":
      return {
        case: "toolCall",
        value: toRedactedToolCall(oneof.value, privacyMode)
      };
    case "thinkingMessage":
      return {
        case: "thinkingMessage",
        value: toRedactedThinkingMessage(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedConversationStep(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationStep({
    message: fromRedactedConversationStep_message(msg.message, purpose, opts)
  });
}
function fromRedactedConversationStep_message(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "assistantMessage":
      return {
        case: "assistantMessage",
        value: fromRedactedAssistantMessage2(oneof.value, purpose, opts)
      };
    case "toolCall":
      return {
        case: "toolCall",
        value: fromRedactedToolCall(oneof.value, purpose, opts)
      };
    case "thinkingMessage":
      return {
        case: "thinkingMessage",
        value: fromRedactedThinkingMessage(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedConversationAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    triggeringAuthId: msg.triggeringAuthId,
    triggeringUserInfo: msg.triggeringUserInfo !== void 0 ? toRedactedTriggeringUserInfo(msg.triggeringUserInfo, privacyMode) : void 0,
    requestContextParts: msg.requestContextParts !== void 0 ? toRedactedRequestContextPartReferences(msg.requestContextParts, privacyMode) : void 0,
    action: toRedactedConversationAction_action(msg.action, privacyMode)
  };
}
function toRedactedConversationAction_action(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "userMessageAction":
      return {
        case: "userMessageAction",
        value: toRedactedUserMessageAction(oneof.value, privacyMode)
      };
    case "resumeAction":
      return {
        case: "resumeAction",
        value: toRedactedResumeAction(oneof.value, privacyMode)
      };
    case "cancelAction":
      return {
        case: "cancelAction",
        value: toRedactedCancelAction(oneof.value, privacyMode)
      };
    case "summarizeAction":
      return {
        case: "summarizeAction",
        value: toRedactedSummarizeAction(oneof.value, privacyMode)
      };
    case "shellCommandAction":
      return {
        case: "shellCommandAction",
        value: toRedactedShellCommandAction(oneof.value, privacyMode)
      };
    case "startPlanAction":
      return {
        case: "startPlanAction",
        value: toRedactedStartPlanAction(oneof.value, privacyMode)
      };
    case "executePlanAction":
      return {
        case: "executePlanAction",
        value: toRedactedExecutePlanAction(oneof.value, privacyMode)
      };
    case "asyncAskQuestionCompletionAction":
      return {
        case: "asyncAskQuestionCompletionAction",
        value: toRedactedAsyncAskQuestionCompletionAction(oneof.value, privacyMode)
      };
    case "cancelSubagentAction":
      return {
        case: "cancelSubagentAction",
        value: toRedactedCancelSubagentAction(oneof.value, privacyMode)
      };
    case "backgroundTaskCompletionAction":
      return {
        case: "backgroundTaskCompletionAction",
        value: toRedactedBackgroundTaskCompletionAction(oneof.value, privacyMode)
      };
    case "backgroundShellAction":
      return {
        case: "backgroundShellAction",
        value: toRedactedBackgroundShellAction(oneof.value, privacyMode)
      };
    case "backgroundSubagentAction":
      return {
        case: "backgroundSubagentAction",
        value: toRedactedBackgroundSubagentAction(oneof.value, privacyMode)
      };
    case "subscriptionNotificationAction":
      return {
        case: "subscriptionNotificationAction",
        value: toRedactedSubscriptionNotificationAction(oneof.value, privacyMode)
      };
    case "goalContinuationAction":
      return {
        case: "goalContinuationAction",
        value: toRedactedGoalContinuationAction(oneof.value, privacyMode)
      };
    case "injectContextAction":
      return {
        case: "injectContextAction",
        value: toRedactedInjectContextAction(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedTriggeringUserInfo(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    authId: msg.authId,
    userId: msg.userId
  };
}
function fromRedactedTriggeringUserInfo(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TriggeringUserInfo({
    authId: msg.authId,
    userId: msg.userId
  });
}
function toRedactedBackgroundTaskCompletionAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    completions: msg.completions.map(v2 => toRedactedBackgroundTaskCompletion(v2, privacyMode)),
    systemReminder: msg.systemReminder !== void 0 ? createRedactedString(msg.systemReminder, DataClassification.CODE, "system_reminder", privacyMode) : void 0,
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0
  };
}
function fromRedactedBackgroundTaskCompletionAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BackgroundTaskCompletionAction({
    completions: msg.completions.map(v2 => fromRedactedBackgroundTaskCompletion(v2, purpose, opts)),
    systemReminder: msg.systemReminder?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    requestContext: msg.requestContext !== void 0 ? fromRedactedRequestContext(msg.requestContext, purpose, opts) : void 0
  });
}
function toRedactedBackgroundTaskCompletion(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    taskId: msg.taskId,
    kind: msg.kind,
    status: msg.status,
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode),
    detail: msg.detail !== void 0 ? createRedactedString(msg.detail, DataClassification.CODE, "detail", privacyMode) : void 0,
    outputPath: msg.outputPath !== void 0 ? createRedactedString(msg.outputPath, DataClassification.PATH, "output_path", privacyMode) : void 0,
    threadId: msg.threadId,
    reason: msg.reason,
    subagentId: msg.subagentId,
    toolCallId: msg.toolCallId,
    notificationContext: msg.notificationContext,
    completedAtMs: msg.completedAtMs,
    recordOnly: msg.recordOnly
  };
}
function fromRedactedBackgroundTaskCompletion(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BackgroundTaskCompletion({
    taskId: msg.taskId,
    kind: msg.kind,
    status: msg.status,
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    detail: msg.detail?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputPath: msg.outputPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    threadId: msg.threadId,
    reason: msg.reason,
    subagentId: msg.subagentId,
    toolCallId: msg.toolCallId,
    notificationContext: msg.notificationContext,
    completedAtMs: msg.completedAtMs,
    recordOnly: msg.recordOnly
  });
}
function toRedactedSubagentRunState(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    parentToolCallId: msg.parentToolCallId,
    subagentId: msg.subagentId,
    environment: msg.environment,
    status: msg.status,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    detail: msg.detail !== void 0 ? createRedactedString(msg.detail, DataClassification.CODE, "detail", privacyMode) : void 0,
    transcriptPath: msg.transcriptPath !== void 0 ? createRedactedString(msg.transcriptPath, DataClassification.PATH, "transcript_path", privacyMode) : void 0,
    outputPath: msg.outputPath !== void 0 ? createRedactedString(msg.outputPath, DataClassification.PATH, "output_path", privacyMode) : void 0,
    completedTimestampMs: msg.completedTimestampMs,
    completionReason: msg.completionReason
  };
}
function fromRedactedSubagentRunState(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentRunState({
    parentToolCallId: msg.parentToolCallId,
    subagentId: msg.subagentId,
    environment: msg.environment,
    status: msg.status,
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    detail: msg.detail?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    transcriptPath: msg.transcriptPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputPath: msg.outputPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    completedTimestampMs: msg.completedTimestampMs,
    completionReason: msg.completionReason
  });
}
function toRedactedCancelSubagentAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    subagentId: msg.subagentId
  };
}
function toRedactedBackgroundShellAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId
  };
}
function toRedactedBackgroundSubagentAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId
  };
}
function toRedactedInterruptedPendingToolCallResolution(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    resolution: toRedactedInterruptedPendingToolCallResolution_resolution(msg.resolution, privacyMode)
  };
}
function toRedactedInterruptedPendingToolCallResolution_resolution(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "shellResult":
      return {
        case: "shellResult",
        value: toRedactedShellResult(oneof.value, privacyMode)
      };
    case "taskResult":
      return {
        case: "taskResult",
        value: toRedactedTaskResult(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedInterruptedPendingToolCallResolution(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new InterruptedPendingToolCallResolution({
    toolCallId: msg.toolCallId,
    resolution: fromRedactedInterruptedPendingToolCallResolution_resolution(msg.resolution, purpose, opts)
  });
}
function fromRedactedInterruptedPendingToolCallResolution_resolution(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "shellResult":
      return {
        case: "shellResult",
        value: fromRedactedShellResult(oneof.value, purpose, opts)
      };
    case "taskResult":
      return {
        case: "taskResult",
        value: fromRedactedTaskResult(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedInterruptedPendingToolCallResolutions(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    resolutions: msg.resolutions.map(v2 => toRedactedInterruptedPendingToolCallResolution(v2, privacyMode))
  };
}
function toRedactedConversationHistory(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    messages: msg.messages.map(v2 => toRedactedConversationHistoryMessage(v2, privacyMode)),
    replaceUserInfo: msg.replaceUserInfo
  };
}
function fromRedactedConversationHistory(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistory({
    messages: msg.messages.map(v2 => fromRedactedConversationHistoryMessage(v2, purpose, opts)),
    replaceUserInfo: msg.replaceUserInfo
  });
}
function toRedactedConversationHistoryMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: toRedactedConversationHistoryMessage_message(msg.message, privacyMode)
  };
}
function toRedactedConversationHistoryMessage_message(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "user":
      return {
        case: "user",
        value: toRedactedConversationHistoryUserMessage(oneof.value, privacyMode)
      };
    case "assistant":
      return {
        case: "assistant",
        value: toRedactedConversationHistoryAssistantMessage(oneof.value, privacyMode)
      };
    case "tool":
      return {
        case: "tool",
        value: toRedactedConversationHistoryToolMessage(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedConversationHistoryMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryMessage({
    message: fromRedactedConversationHistoryMessage_message(msg.message, purpose, opts)
  });
}
function fromRedactedConversationHistoryMessage_message(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "user":
      return {
        case: "user",
        value: fromRedactedConversationHistoryUserMessage(oneof.value, purpose, opts)
      };
    case "assistant":
      return {
        case: "assistant",
        value: fromRedactedConversationHistoryAssistantMessage(oneof.value, purpose, opts)
      };
    case "tool":
      return {
        case: "tool",
        value: fromRedactedConversationHistoryToolMessage(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedConversationHistoryUserMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: msg.content.map(v2 => toRedactedConversationHistoryUserContent(v2, privacyMode))
  };
}
function fromRedactedConversationHistoryUserMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryUserMessage({
    content: msg.content.map(v2 => fromRedactedConversationHistoryUserContent(v2, purpose, opts))
  });
}