function fromRedactedTargetMachine(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TargetMachine({
    machine: fromRedactedTargetMachine_machine(msg.machine, purpose, opts)
  });
}
function fromRedactedTargetMachine_machine(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "sameMachine":
      return {
        case: "sameMachine",
        value: fromRedactedSameMachineTarget(oneof.value, purpose, opts)
      };
    case "newCloudVm":
      return {
        case: "newCloudVm",
        value: fromRedactedNewCloudVmTarget(oneof.value, purpose, opts)
      };
    case "selfHostedWorker":
      return {
        case: "selfHostedWorker",
        value: fromRedactedSelfHostedWorkerTarget(oneof.value, purpose, opts)
      };
    case "selfHostedPool":
      return {
        case: "selfHostedPool",
        value: fromRedactedSelfHostedPoolTarget(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSameMachineTarget(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSameMachineTarget(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SameMachineTarget({});
}
function toRedactedNewCloudVmTarget(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    environmentBuildId: msg.environmentBuildId,
    baseBranch: msg.baseBranch
  };
}
function fromRedactedNewCloudVmTarget(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new NewCloudVmTarget({
    environmentBuildId: msg.environmentBuildId,
    baseBranch: msg.baseBranch
  });
}
function toRedactedSelfHostedWorkerTarget(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    workerId: msg.workerId
  };
}
function fromRedactedSelfHostedWorkerTarget(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelfHostedWorkerTarget({
    workerId: msg.workerId
  });
}
function toRedactedSelfHostedPoolTarget(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    pool: msg.pool,
    labels: msg.labels.map(v2 => toRedactedSelfHostedWorkerLabel(v2, privacyMode))
  };
}
function fromRedactedSelfHostedPoolTarget(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelfHostedPoolTarget({
    pool: msg.pool,
    labels: msg.labels.map(v2 => fromRedactedSelfHostedWorkerLabel(v2, purpose, opts))
  });
}
function toRedactedSelfHostedWorkerLabel(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    key: msg.key,
    value: msg.value
  };
}
function fromRedactedSelfHostedWorkerLabel(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelfHostedWorkerLabel({
    key: msg.key,
    value: msg.value
  });
}
function toRedactedTaskSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    conversationSteps: msg.conversationSteps.map(v2 => toRedactedConversationStep(v2, privacyMode)),
    agentId: msg.agentId,
    isBackground: msg.isBackground,
    durationMs: msg.durationMs,
    resultSuffix: msg.resultSuffix !== void 0 ? createRedactedString(msg.resultSuffix, DataClassification.CODE, "result_suffix", privacyMode) : void 0,
    backgroundReason: msg.backgroundReason,
    transcriptPath: msg.transcriptPath !== void 0 ? createRedactedString(msg.transcriptPath, DataClassification.PATH, "transcript_path", privacyMode) : void 0
  };
}
function fromRedactedTaskSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TaskSuccess({
    conversationSteps: msg.conversationSteps.map(v2 => fromRedactedConversationStep(v2, purpose, opts)),
    agentId: msg.agentId,
    isBackground: msg.isBackground,
    durationMs: msg.durationMs,
    resultSuffix: msg.resultSuffix?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    backgroundReason: msg.backgroundReason,
    transcriptPath: msg.transcriptPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedTaskError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedTaskError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TaskError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedTaskResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedTaskResult_result(msg.result, privacyMode)
  };
}
function toRedactedTaskResult_result(oneof, privacyMode) {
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
        value: toRedactedTaskSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedTaskError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedTaskResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TaskResult({
    result: fromRedactedTaskResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedTaskResult_result(oneof, purpose, opts) {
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
        value: fromRedactedTaskSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedTaskError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedTaskToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedTaskArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedTaskResult(msg.result, privacyMode) : void 0,
    cloudAgentBcId: msg.cloudAgentBcId
  };
}
function fromRedactedTaskToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TaskToolCall({
    args: msg.args !== void 0 ? fromRedactedTaskArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedTaskResult(msg.result, purpose, opts) : void 0,
    cloudAgentBcId: msg.cloudAgentBcId
  });
}
function toRedactedTaskToolCallDelta(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    interactionUpdate: msg.interactionUpdate !== void 0 ? toRedactedInteractionUpdate(msg.interactionUpdate, privacyMode) : void 0
  };
}
function fromRedactedTaskToolCallDelta(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TaskToolCallDelta({
    interactionUpdate: msg.interactionUpdate !== void 0 ? fromRedactedInteractionUpdate(msg.interactionUpdate, purpose, opts) : void 0
  });
}
function toRedactedSetActiveBranchArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    branchName: msg.branchName
  };
}
function fromRedactedSetActiveBranchArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetActiveBranchArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    branchName: msg.branchName
  });
}
function toRedactedSetActiveBranchSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSetActiveBranchSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetActiveBranchSuccess({});
}
function toRedactedSetActiveBranchError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedSetActiveBranchError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetActiveBranchError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSetActiveBranchResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSetActiveBranchResult_result(msg.result, privacyMode)
  };
}
function toRedactedSetActiveBranchResult_result(oneof, privacyMode) {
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
        value: toRedactedSetActiveBranchSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSetActiveBranchError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSetActiveBranchResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetActiveBranchResult({
    result: fromRedactedSetActiveBranchResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSetActiveBranchResult_result(oneof, purpose, opts) {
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
        value: fromRedactedSetActiveBranchSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSetActiveBranchError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSetActiveBranchToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedSetActiveBranchArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedSetActiveBranchResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedSetActiveBranchToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetActiveBranchToolCall({
    args: msg.args !== void 0 ? fromRedactedSetActiveBranchArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedSetActiveBranchResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    hookAdditionalContexts: msg.hookAdditionalContexts.map(v2 => toRedactedHookAdditionalContext(v2, privacyMode)),
    toolCallId: msg.toolCallId,
    startedAtMs: msg.startedAtMs,
    completedAtMs: msg.completedAtMs,
    tool: toRedactedToolCall_tool(msg.tool, privacyMode)
  };
}
function toRedactedToolCall_tool(oneof, privacyMode) {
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
        value: toRedactedShellToolCall(oneof.value, privacyMode)
      };
    case "deleteToolCall":
      return {
        case: "deleteToolCall",
        value: toRedactedDeleteToolCall(oneof.value, privacyMode)
      };
    case "globToolCall":
      return {
        case: "globToolCall",
        value: toRedactedGlobToolCall(oneof.value, privacyMode)
      };
    case "grepToolCall":
      return {
        case: "grepToolCall",
        value: toRedactedGrepToolCall(oneof.value, privacyMode)
      };
    case "readToolCall":
      return {
        case: "readToolCall",
        value: toRedactedReadToolCall(oneof.value, privacyMode)
      };
    case "updateTodosToolCall":
      return {
        case: "updateTodosToolCall",
        value: toRedactedUpdateTodosToolCall(oneof.value, privacyMode)
      };
    case "readTodosToolCall":
      return {
        case: "readTodosToolCall",
        value: toRedactedReadTodosToolCall(oneof.value, privacyMode)
      };
    case "editToolCall":
      return {
        case: "editToolCall",
        value: toRedactedEditToolCall(oneof.value, privacyMode)
      };
    case "lsToolCall":
      return {
        case: "lsToolCall",
        value: toRedactedLsToolCall(oneof.value, privacyMode)
      };
    case "readLintsToolCall":
      return {
        case: "readLintsToolCall",
        value: toRedactedReadLintsToolCall(oneof.value, privacyMode)
      };
    case "mcpToolCall":
      return {
        case: "mcpToolCall",
        value: toRedactedMcpToolCall(oneof.value, privacyMode)
      };
    case "semSearchToolCall":
      return {
        case: "semSearchToolCall",
        value: toRedactedSemSearchToolCall(oneof.value, privacyMode)
      };
    case "createPlanToolCall":
      return {
        case: "createPlanToolCall",
        value: toRedactedCreatePlanToolCall(oneof.value, privacyMode)
      };
    case "webSearchToolCall":
      return {
        case: "webSearchToolCall",
        value: toRedactedWebSearchToolCall(oneof.value, privacyMode)
      };
    case "taskToolCall":
      return {
        case: "taskToolCall",
        value: toRedactedTaskToolCall(oneof.value, privacyMode)
      };
    case "listMcpResourcesToolCall":
      return {
        case: "listMcpResourcesToolCall",
        value: toRedactedListMcpResourcesToolCall(oneof.value, privacyMode)
      };
    case "readMcpResourceToolCall":
      return {
        case: "readMcpResourceToolCall",
        value: toRedactedReadMcpResourceToolCall(oneof.value, privacyMode)
      };
    case "applyAgentDiffToolCall":
      return {
        case: "applyAgentDiffToolCall",
        value: toRedactedApplyAgentDiffToolCall(oneof.value, privacyMode)
      };
    case "askQuestionToolCall":
      return {
        case: "askQuestionToolCall",
        value: toRedactedAskQuestionToolCall(oneof.value, privacyMode)
      };
    case "fetchToolCall":
      return {
        case: "fetchToolCall",
        value: toRedactedFetchToolCall(oneof.value, privacyMode)
      };
    case "switchModeToolCall":
      return {
        case: "switchModeToolCall",
        value: toRedactedSwitchModeToolCall(oneof.value, privacyMode)
      };
    case "generateImageToolCall":
      return {
        case: "generateImageToolCall",
        value: toRedactedGenerateImageToolCall(oneof.value, privacyMode)
      };
    case "recordScreenToolCall":
      return {
        case: "recordScreenToolCall",
        value: toRedactedRecordScreenToolCall(oneof.value, privacyMode)
      };
    case "computerUseToolCall":
      return {
        case: "computerUseToolCall",
        value: toRedactedComputerUseToolCall(oneof.value, privacyMode)
      };
    case "writeShellStdinToolCall":
      return {
        case: "writeShellStdinToolCall",
        value: toRedactedWriteShellStdinToolCall(oneof.value, privacyMode)
      };
    case "reflectToolCall":
      return {
        case: "reflectToolCall",
        value: toRedactedReflectToolCall(oneof.value, privacyMode)
      };
    case "setupVmEnvironmentToolCall":
      return {
        case: "setupVmEnvironmentToolCall",
        value: toRedactedSetupVmEnvironmentToolCall(oneof.value, privacyMode)
      };
    case "truncatedToolCall":
      return {
        case: "truncatedToolCall",
        value: toRedactedTruncatedToolCall(oneof.value, privacyMode)
      };
    case "startGrindExecutionToolCall":
      return {
        case: "startGrindExecutionToolCall",
        value: toRedactedStartGrindExecutionToolCall(oneof.value, privacyMode)
      };
    case "startGrindPlanningToolCall":
      return {
        case: "startGrindPlanningToolCall",
        value: toRedactedStartGrindPlanningToolCall(oneof.value, privacyMode)
      };
    case "webFetchToolCall":
      return {
        case: "webFetchToolCall",
        value: toRedactedWebFetchToolCall(oneof.value, privacyMode)
      };
    case "reportBugfixResultsToolCall":
      return {
        case: "reportBugfixResultsToolCall",
        value: toRedactedReportBugfixResultsToolCall(oneof.value, privacyMode)
      };
    case "aiAttributionToolCall":
      return {
        case: "aiAttributionToolCall",
        value: toRedactedAiAttributionToolCall(oneof.value, privacyMode)
      };
    case "prManagementToolCall":
      return {
        case: "prManagementToolCall",
        value: toRedactedPrManagementToolCall(oneof.value, privacyMode)
      };
    case "mcpAuthToolCall":
      return {
        case: "mcpAuthToolCall",
        value: toRedactedMcpAuthToolCall(oneof.value, privacyMode)
      };
    case "awaitToolCall":
      return {
        case: "awaitToolCall",
        value: toRedactedAwaitToolCall(oneof.value, privacyMode)
      };
    case "blameByFilePathToolCall":
      return {
        case: "blameByFilePathToolCall",
        value: toRedactedBlameByFilePathToolCall(oneof.value, privacyMode)
      };
    case "getMcpToolsToolCall":
      return {
        case: "getMcpToolsToolCall",
        value: toRedactedGetMcpToolsToolCall(oneof.value, privacyMode)
      };
    case "reportBugToolCall":
      return {
        case: "reportBugToolCall",
        value: toRedactedReportBugToolCall(oneof.value, privacyMode)
      };
    case "setActiveBranchToolCall":
      return {
        case: "setActiveBranchToolCall",
        value: toRedactedSetActiveBranchToolCall(oneof.value, privacyMode)
      };
    case "communicateUpdateToolCall":
      return {
        case: "communicateUpdateToolCall",
        value: toRedactedCommunicateUpdateToolCall(oneof.value, privacyMode)
      };
    case "sendFinalSummaryToolCall":
      return {
        case: "sendFinalSummaryToolCall",
        value: toRedactedSendFinalSummaryToolCall(oneof.value, privacyMode)
      };
    case "replaceEnvToolCall":
      return {
        case: "replaceEnvToolCall",
        value: toRedactedReplaceEnvToolCall(oneof.value, privacyMode)
      };
    case "editPrLabelsToolCall":
      return {
        case: "editPrLabelsToolCall",
        value: toRedactedEditPrLabelsToolCall(oneof.value, privacyMode)
      };
    case "recordCiInvestigationFindingsToolCall":
      return {
        case: "recordCiInvestigationFindingsToolCall",
        value: toRedactedRecordCiInvestigationFindingsToolCall(oneof.value, privacyMode)
      };
    case "sendMessageToolCall":
      return {
        case: "sendMessageToolCall",
        value: toRedactedSendMessageToolCall(oneof.value, privacyMode)
      };
    case "fetchCloudAgentDataToolCall":
      return {
        case: "fetchCloudAgentDataToolCall",
        value: toRedactedFetchCloudAgentDataToolCall(oneof.value, privacyMode)
      };
    case "sendToUserToolCall":
      return {
        case: "sendToUserToolCall",
        value: toRedactedSendToUserToolCall(oneof.value, privacyMode)
      };
    case "piReadToolCall":
      return {
        case: "piReadToolCall",
        value: toRedactedPiReadToolCall(oneof.value, privacyMode)
      };
    case "piBashToolCall":
      return {
        case: "piBashToolCall",
        value: toRedactedPiBashToolCall(oneof.value, privacyMode)
      };
    case "piEditToolCall":
      return {
        case: "piEditToolCall",
        value: toRedactedPiEditToolCall(oneof.value, privacyMode)
      };
    case "piWriteToolCall":
      return {
        case: "piWriteToolCall",
        value: toRedactedPiWriteToolCall(oneof.value, privacyMode)
      };
    case "piGrepToolCall":
      return {
        case: "piGrepToolCall",
        value: toRedactedPiGrepToolCall(oneof.value, privacyMode)
      };
    case "piFindToolCall":
      return {
        case: "piFindToolCall",
        value: toRedactedPiFindToolCall(oneof.value, privacyMode)
      };
    case "piLsToolCall":
      return {
        case: "piLsToolCall",
        value: toRedactedPiLsToolCall(oneof.value, privacyMode)
      };
    case "connectScmToolCall":
      return {
        case: "connectScmToolCall",
        value: toRedactedConnectScmToolCall(oneof.value, privacyMode)
      };
    case "searchConversationsToolCall":
      return {
        case: "searchConversationsToolCall",
        value: toRedactedSearchConversationsToolCall(oneof.value, privacyMode)
      };
    case "createGoalToolCall":
      return {
        case: "createGoalToolCall",
        value: toRedactedCreateGoalToolCall(oneof.value, privacyMode)
      };
    case "updateGoalToolCall":
      return {
        case: "updateGoalToolCall",
        value: toRedactedUpdateGoalToolCall(oneof.value, privacyMode)
      };
    case "getAgentStatusToolCall":
      return {
        case: "getAgentStatusToolCall",
        value: toRedactedGetAgentStatusToolCall(oneof.value, privacyMode)
      };
    case "sendToAgentToolCall":
      return {
        case: "sendToAgentToolCall",
        value: toRedactedSendToAgentToolCall(oneof.value, privacyMode)
      };
    case "readAgentTranscriptToolCall":
      return {
        case: "readAgentTranscriptToolCall",
        value: toRedactedReadAgentTranscriptToolCall(oneof.value, privacyMode)
      };
    case "createAgentToolCall":
      return {
        case: "createAgentToolCall",
        value: toRedactedCreateAgentToolCall(oneof.value, privacyMode)
      };
    case "stopAgentToolCall":
      return {
        case: "stopAgentToolCall",
        value: toRedactedStopAgentToolCall(oneof.value, privacyMode)
      };
    case "writeCanvasToolCall":
      return {
        case: "writeCanvasToolCall",
        value: toRedactedWriteCanvasToolCall(oneof.value, privacyMode)
      };
    case "readCanvasToolCall":
      return {
        case: "readCanvasToolCall",
        value: toRedactedReadCanvasToolCall(oneof.value, privacyMode)
      };
    case "generateVideoToolCall":
      return {
        case: "generateVideoToolCall",
        value: toRedactedGenerateVideoToolCall(oneof.value, privacyMode)
      };
    case "xSearchToolCall":
      return {
        case: "xSearchToolCall",
        value: toRedactedXSearchToolCall(oneof.value, privacyMode)
      };
    case "getOriginPrCodeTourToolCall":
      return {
        case: "getOriginPrCodeTourToolCall",
        value: toRedactedGetPrCodeTourToolCall(oneof.value, privacyMode)
      };
    case "updateOriginPrCodeTourToolCall":
      return {
        case: "updateOriginPrCodeTourToolCall",
        value: toRedactedUpdatePrCodeTourToolCall(oneof.value, privacyMode)
      };
    case "listTrackedTasksToolCall":
      return {
        case: "listTrackedTasksToolCall",
        value: toRedactedListTrackedTasksToolCall(oneof.value, privacyMode)
      };
    case "createTrackedTasksToolCall":
      return {
        case: "createTrackedTasksToolCall",
        value: toRedactedCreateTrackedTasksToolCall(oneof.value, privacyMode)
      };
    case "updateTrackedTasksToolCall":
      return {
        case: "updateTrackedTasksToolCall",
        value: toRedactedUpdateTrackedTasksToolCall(oneof.value, privacyMode)
      };
    case "deleteTrackedTasksToolCall":
      return {
        case: "deleteTrackedTasksToolCall",
        value: toRedactedDeleteTrackedTasksToolCall(oneof.value, privacyMode)
      };
    case "updateTrackedTaskStatusesToolCall":
      return {
        case: "updateTrackedTaskStatusesToolCall",
        value: toRedactedUpdateTrackedTaskStatusesToolCall(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ToolCall({
    hookAdditionalContexts: msg.hookAdditionalContexts.map(v2 => fromRedactedHookAdditionalContext(v2, purpose, opts)),
    toolCallId: msg.toolCallId,
    startedAtMs: msg.startedAtMs,
    completedAtMs: msg.completedAtMs,
    tool: fromRedactedToolCall_tool(msg.tool, purpose, opts)
  });
}