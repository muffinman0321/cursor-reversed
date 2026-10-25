function toRedactedExecClientMessage_message(oneof, privacyMode) {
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
    case "writeResult":
      return {
        case: "writeResult",
        value: toRedactedWriteResult(oneof.value, privacyMode)
      };
    case "deleteResult":
      return {
        case: "deleteResult",
        value: toRedactedDeleteResult(oneof.value, privacyMode)
      };
    case "grepResult":
      return {
        case: "grepResult",
        value: toRedactedGrepResult(oneof.value, privacyMode)
      };
    case "readResult":
      return {
        case: "readResult",
        value: toRedactedReadResult(oneof.value, privacyMode)
      };
    case "redactedReadResult":
      return {
        case: "redactedReadResult",
        value: toRedactedReadResult(oneof.value, privacyMode)
      };
    case "lsResult":
      return {
        case: "lsResult",
        value: toRedactedLsResult(oneof.value, privacyMode)
      };
    case "diagnosticsResult":
      return {
        case: "diagnosticsResult",
        value: toRedactedDiagnosticsResult(oneof.value, privacyMode)
      };
    case "requestContextResult":
      return {
        case: "requestContextResult",
        value: toRedactedRequestContextResult(oneof.value, privacyMode)
      };
    case "mcpResult":
      return {
        case: "mcpResult",
        value: toRedactedMcpResult(oneof.value, privacyMode)
      };
    case "shellStream":
      return {
        case: "shellStream",
        value: toRedactedShellStream(oneof.value, privacyMode)
      };
    case "backgroundShellSpawnResult":
      return {
        case: "backgroundShellSpawnResult",
        value: toRedactedBackgroundShellSpawnResult(oneof.value, privacyMode)
      };
    case "listMcpResourcesExecResult":
      return {
        case: "listMcpResourcesExecResult",
        value: toRedactedListMcpResourcesExecResult(oneof.value, privacyMode)
      };
    case "readMcpResourceExecResult":
      return {
        case: "readMcpResourceExecResult",
        value: toRedactedReadMcpResourceExecResult(oneof.value, privacyMode)
      };
    case "mcpStateExecResult":
      return {
        case: "mcpStateExecResult",
        value: toRedactedMcpStateExecResult(oneof.value, privacyMode)
      };
    case "fetchResult":
      return {
        case: "fetchResult",
        value: toRedactedFetchResult(oneof.value, privacyMode)
      };
    case "recordScreenResult":
      return {
        case: "recordScreenResult",
        value: toRedactedRecordScreenResult(oneof.value, privacyMode)
      };
    case "computerUseResult":
      return {
        case: "computerUseResult",
        value: toRedactedComputerUseResult(oneof.value, privacyMode)
      };
    case "writeShellStdinResult":
      return {
        case: "writeShellStdinResult",
        value: toRedactedWriteShellStdinResult(oneof.value, privacyMode)
      };
    case "executeHookResult":
      return {
        case: "executeHookResult",
        value: toRedactedExecuteHookResult(oneof.value, privacyMode)
      };
    case "subagentResult":
      return {
        case: "subagentResult",
        value: toRedactedSubagentResult(oneof.value, privacyMode)
      };
    case "forceBackgroundShellResult":
      return {
        case: "forceBackgroundShellResult",
        value: toRedactedForceBackgroundShellResult(oneof.value, privacyMode)
      };
    case "forceBackgroundSubagentResult":
      return {
        case: "forceBackgroundSubagentResult",
        value: toRedactedForceBackgroundSubagentResult(oneof.value, privacyMode)
      };
    case "subagentAwaitResult":
      return {
        case: "subagentAwaitResult",
        value: toRedactedSubagentAwaitResult(oneof.value, privacyMode)
      };
    case "smartModeClassifierResult":
      return {
        case: "smartModeClassifierResult",
        value: toRedactedSmartModeClassifierResult(oneof.value, privacyMode)
      };
    case "canvasDiagnosticsResult":
      return {
        case: "canvasDiagnosticsResult",
        value: toRedactedCanvasDiagnosticsResult(oneof.value, privacyMode)
      };
    case "shellAllowlistPrecheckResult":
      return {
        case: "shellAllowlistPrecheckResult",
        value: toRedactedShellAllowlistPrecheckResult(oneof.value, privacyMode)
      };
    case "mcpAllowlistPrecheckResult":
      return {
        case: "mcpAllowlistPrecheckResult",
        value: toRedactedMcpAllowlistPrecheckResult(oneof.value, privacyMode)
      };
    case "webFetchAllowlistPrecheckResult":
      return {
        case: "webFetchAllowlistPrecheckResult",
        value: toRedactedWebFetchAllowlistPrecheckResult(oneof.value, privacyMode)
      };
    case "gitDiffResponse":
      return {
        case: "gitDiffResponse",
        value: toRedactedGetDiffResponse(oneof.value, privacyMode)
      };
    case "piReadResult":
      return {
        case: "piReadResult",
        value: toRedactedPiReadExecResult(oneof.value, privacyMode)
      };
    case "piBashResult":
      return {
        case: "piBashResult",
        value: toRedactedPiBashExecResult(oneof.value, privacyMode)
      };
    case "piEditResult":
      return {
        case: "piEditResult",
        value: toRedactedPiEditExecResult(oneof.value, privacyMode)
      };
    case "piWriteResult":
      return {
        case: "piWriteResult",
        value: toRedactedPiWriteExecResult(oneof.value, privacyMode)
      };
    case "piGrepResult":
      return {
        case: "piGrepResult",
        value: toRedactedPiGrepExecResult(oneof.value, privacyMode)
      };
    case "piFindResult":
      return {
        case: "piFindResult",
        value: toRedactedPiFindExecResult(oneof.value, privacyMode)
      };
    case "piLsResult":
      return {
        case: "piLsResult",
        value: toRedactedPiLsExecResult(oneof.value, privacyMode)
      };
    case "conversationSearchResult":
      return {
        case: "conversationSearchResult",
        value: toRedactedConversationSearchResult(oneof.value, privacyMode)
      };
    case "agentStoreConflictResult":
      return {
        case: "agentStoreConflictResult",
        value: toRedactedAgentStoreConflictResult(oneof.value, privacyMode)
      };
    case "miniSweAgentBashResult":
      return {
        case: "miniSweAgentBashResult",
        value: toRedactedShellResult(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedExecClientMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecClientMessage({
    id: msg.id,
    execId: msg.execId,
    localExecutionTimeMs: msg.localExecutionTimeMs,
    hookAdditionalContexts: msg.hookAdditionalContexts.map(v2 => fromRedactedHookAdditionalContext(v2, purpose, opts)),
    message: fromRedactedExecClientMessage_message(msg.message, purpose, opts)
  });
}
function fromRedactedExecClientMessage_message(oneof, purpose, opts) {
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
    case "writeResult":
      return {
        case: "writeResult",
        value: fromRedactedWriteResult(oneof.value, purpose, opts)
      };
    case "deleteResult":
      return {
        case: "deleteResult",
        value: fromRedactedDeleteResult(oneof.value, purpose, opts)
      };
    case "grepResult":
      return {
        case: "grepResult",
        value: fromRedactedGrepResult(oneof.value, purpose, opts)
      };
    case "readResult":
      return {
        case: "readResult",
        value: fromRedactedReadResult(oneof.value, purpose, opts)
      };
    case "redactedReadResult":
      return {
        case: "redactedReadResult",
        value: fromRedactedReadResult(oneof.value, purpose, opts)
      };
    case "lsResult":
      return {
        case: "lsResult",
        value: fromRedactedLsResult(oneof.value, purpose, opts)
      };
    case "diagnosticsResult":
      return {
        case: "diagnosticsResult",
        value: fromRedactedDiagnosticsResult(oneof.value, purpose, opts)
      };
    case "requestContextResult":
      return {
        case: "requestContextResult",
        value: fromRedactedRequestContextResult(oneof.value, purpose, opts)
      };
    case "mcpResult":
      return {
        case: "mcpResult",
        value: fromRedactedMcpResult(oneof.value, purpose, opts)
      };
    case "shellStream":
      return {
        case: "shellStream",
        value: fromRedactedShellStream(oneof.value, purpose, opts)
      };
    case "backgroundShellSpawnResult":
      return {
        case: "backgroundShellSpawnResult",
        value: fromRedactedBackgroundShellSpawnResult(oneof.value, purpose, opts)
      };
    case "listMcpResourcesExecResult":
      return {
        case: "listMcpResourcesExecResult",
        value: fromRedactedListMcpResourcesExecResult(oneof.value, purpose, opts)
      };
    case "readMcpResourceExecResult":
      return {
        case: "readMcpResourceExecResult",
        value: fromRedactedReadMcpResourceExecResult(oneof.value, purpose, opts)
      };
    case "mcpStateExecResult":
      return {
        case: "mcpStateExecResult",
        value: fromRedactedMcpStateExecResult(oneof.value, purpose, opts)
      };
    case "fetchResult":
      return {
        case: "fetchResult",
        value: fromRedactedFetchResult(oneof.value, purpose, opts)
      };
    case "recordScreenResult":
      return {
        case: "recordScreenResult",
        value: fromRedactedRecordScreenResult(oneof.value, purpose, opts)
      };
    case "computerUseResult":
      return {
        case: "computerUseResult",
        value: fromRedactedComputerUseResult(oneof.value, purpose, opts)
      };
    case "writeShellStdinResult":
      return {
        case: "writeShellStdinResult",
        value: fromRedactedWriteShellStdinResult(oneof.value, purpose, opts)
      };
    case "executeHookResult":
      return {
        case: "executeHookResult",
        value: fromRedactedExecuteHookResult(oneof.value, purpose, opts)
      };
    case "subagentResult":
      return {
        case: "subagentResult",
        value: fromRedactedSubagentResult(oneof.value, purpose, opts)
      };
    case "forceBackgroundShellResult":
      return {
        case: "forceBackgroundShellResult",
        value: fromRedactedForceBackgroundShellResult(oneof.value, purpose, opts)
      };
    case "forceBackgroundSubagentResult":
      return {
        case: "forceBackgroundSubagentResult",
        value: fromRedactedForceBackgroundSubagentResult(oneof.value, purpose, opts)
      };
    case "subagentAwaitResult":
      return {
        case: "subagentAwaitResult",
        value: fromRedactedSubagentAwaitResult(oneof.value, purpose, opts)
      };
    case "smartModeClassifierResult":
      return {
        case: "smartModeClassifierResult",
        value: fromRedactedSmartModeClassifierResult(oneof.value, purpose, opts)
      };
    case "canvasDiagnosticsResult":
      return {
        case: "canvasDiagnosticsResult",
        value: fromRedactedCanvasDiagnosticsResult(oneof.value, purpose, opts)
      };
    case "shellAllowlistPrecheckResult":
      return {
        case: "shellAllowlistPrecheckResult",
        value: fromRedactedShellAllowlistPrecheckResult(oneof.value, purpose, opts)
      };
    case "mcpAllowlistPrecheckResult":
      return {
        case: "mcpAllowlistPrecheckResult",
        value: fromRedactedMcpAllowlistPrecheckResult(oneof.value, purpose, opts)
      };
    case "webFetchAllowlistPrecheckResult":
      return {
        case: "webFetchAllowlistPrecheckResult",
        value: fromRedactedWebFetchAllowlistPrecheckResult(oneof.value, purpose, opts)
      };
    case "gitDiffResponse":
      return {
        case: "gitDiffResponse",
        value: fromRedactedGetDiffResponse(oneof.value, purpose, opts)
      };
    case "piReadResult":
      return {
        case: "piReadResult",
        value: fromRedactedPiReadExecResult(oneof.value, purpose, opts)
      };
    case "piBashResult":
      return {
        case: "piBashResult",
        value: fromRedactedPiBashExecResult(oneof.value, purpose, opts)
      };
    case "piEditResult":
      return {
        case: "piEditResult",
        value: fromRedactedPiEditExecResult(oneof.value, purpose, opts)
      };
    case "piWriteResult":
      return {
        case: "piWriteResult",
        value: fromRedactedPiWriteExecResult(oneof.value, purpose, opts)
      };
    case "piGrepResult":
      return {
        case: "piGrepResult",
        value: fromRedactedPiGrepExecResult(oneof.value, purpose, opts)
      };
    case "piFindResult":
      return {
        case: "piFindResult",
        value: fromRedactedPiFindExecResult(oneof.value, purpose, opts)
      };
    case "piLsResult":
      return {
        case: "piLsResult",
        value: fromRedactedPiLsExecResult(oneof.value, purpose, opts)
      };
    case "conversationSearchResult":
      return {
        case: "conversationSearchResult",
        value: fromRedactedConversationSearchResult(oneof.value, purpose, opts)
      };
    case "agentStoreConflictResult":
      return {
        case: "agentStoreConflictResult",
        value: fromRedactedAgentStoreConflictResult(oneof.value, purpose, opts)
      };
    case "miniSweAgentBashResult":
      return {
        case: "miniSweAgentBashResult",
        value: fromRedactedShellResult(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedExecuteHookArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    request: msg.request !== void 0 ? toRedactedExecuteHookRequest(msg.request, privacyMode) : void 0
  };
}
function fromRedactedExecuteHookArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecuteHookArgs({
    request: msg.request !== void 0 ? fromRedactedExecuteHookRequest(msg.request, purpose, opts) : void 0
  });
}
function toRedactedExecuteHookResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    response: msg.response !== void 0 ? toRedactedExecuteHookResponse(msg.response, privacyMode) : void 0
  };
}
function fromRedactedExecuteHookResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecuteHookResult({
    response: msg.response !== void 0 ? fromRedactedExecuteHookResponse(msg.response, purpose, opts) : void 0
  });
}
function toRedactedExecuteHookRequest(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    request: toRedactedExecuteHookRequest_request(msg.request, privacyMode)
  };
}
function toRedactedExecuteHookRequest_request(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "preCompact":
      return {
        case: "preCompact",
        value: toRedactedPreCompactRequestQuery(oneof.value, privacyMode)
      };
    case "subagentStart":
      return {
        case: "subagentStart",
        value: toRedactedSubagentStartRequestQuery(oneof.value, privacyMode)
      };
    case "subagentStop":
      return {
        case: "subagentStop",
        value: toRedactedSubagentStopRequestQuery(oneof.value, privacyMode)
      };
    case "preToolUse":
      return {
        case: "preToolUse",
        value: toRedactedPreToolUseRequestQuery(oneof.value, privacyMode)
      };
    case "postToolUse":
      return {
        case: "postToolUse",
        value: toRedactedPostToolUseRequestQuery(oneof.value, privacyMode)
      };
    case "postToolUseFailure":
      return {
        case: "postToolUseFailure",
        value: toRedactedPostToolUseFailureRequestQuery(oneof.value, privacyMode)
      };
    case "beforeSubmitPrompt":
      return {
        case: "beforeSubmitPrompt",
        value: toRedactedBeforeSubmitPromptRequestQuery(oneof.value, privacyMode)
      };
    case "afterAgentResponse":
      return {
        case: "afterAgentResponse",
        value: toRedactedAfterAgentResponseRequestQuery(oneof.value, privacyMode)
      };
    case "afterAgentThought":
      return {
        case: "afterAgentThought",
        value: toRedactedAfterAgentThoughtRequestQuery(oneof.value, privacyMode)
      };
    case "stop":
      return {
        case: "stop",
        value: toRedactedStopRequestQuery(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedExecuteHookRequest(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecuteHookRequest({
    request: fromRedactedExecuteHookRequest_request(msg.request, purpose, opts)
  });
}
function fromRedactedExecuteHookRequest_request(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "preCompact":
      return {
        case: "preCompact",
        value: fromRedactedPreCompactRequestQuery(oneof.value, purpose, opts)
      };
    case "subagentStart":
      return {
        case: "subagentStart",
        value: fromRedactedSubagentStartRequestQuery(oneof.value, purpose, opts)
      };
    case "subagentStop":
      return {
        case: "subagentStop",
        value: fromRedactedSubagentStopRequestQuery(oneof.value, purpose, opts)
      };
    case "preToolUse":
      return {
        case: "preToolUse",
        value: fromRedactedPreToolUseRequestQuery(oneof.value, purpose, opts)
      };
    case "postToolUse":
      return {
        case: "postToolUse",
        value: fromRedactedPostToolUseRequestQuery(oneof.value, purpose, opts)
      };
    case "postToolUseFailure":
      return {
        case: "postToolUseFailure",
        value: fromRedactedPostToolUseFailureRequestQuery(oneof.value, purpose, opts)
      };
    case "beforeSubmitPrompt":
      return {
        case: "beforeSubmitPrompt",
        value: fromRedactedBeforeSubmitPromptRequestQuery(oneof.value, purpose, opts)
      };
    case "afterAgentResponse":
      return {
        case: "afterAgentResponse",
        value: fromRedactedAfterAgentResponseRequestQuery(oneof.value, purpose, opts)
      };
    case "afterAgentThought":
      return {
        case: "afterAgentThought",
        value: fromRedactedAfterAgentThoughtRequestQuery(oneof.value, purpose, opts)
      };
    case "stop":
      return {
        case: "stop",
        value: fromRedactedStopRequestQuery(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedExecuteHookResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    response: toRedactedExecuteHookResponse_response(msg.response, privacyMode)
  };
}
function toRedactedExecuteHookResponse_response(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "preCompact":
      return {
        case: "preCompact",
        value: toRedactedPreCompactRequestResponse(oneof.value, privacyMode)
      };
    case "subagentStart":
      return {
        case: "subagentStart",
        value: toRedactedSubagentStartRequestResponse(oneof.value, privacyMode)
      };
    case "subagentStop":
      return {
        case: "subagentStop",
        value: toRedactedSubagentStopRequestResponse(oneof.value, privacyMode)
      };
    case "preToolUse":
      return {
        case: "preToolUse",
        value: toRedactedPreToolUseRequestResponse(oneof.value, privacyMode)
      };
    case "postToolUse":
      return {
        case: "postToolUse",
        value: toRedactedPostToolUseRequestResponse(oneof.value, privacyMode)
      };
    case "postToolUseFailure":
      return {
        case: "postToolUseFailure",
        value: toRedactedPostToolUseFailureRequestResponse(oneof.value, privacyMode)
      };
    case "beforeSubmitPrompt":
      return {
        case: "beforeSubmitPrompt",
        value: toRedactedBeforeSubmitPromptRequestResponse(oneof.value, privacyMode)
      };
    case "afterAgentResponse":
      return {
        case: "afterAgentResponse",
        value: toRedactedAfterAgentResponseRequestResponse(oneof.value, privacyMode)
      };
    case "afterAgentThought":
      return {
        case: "afterAgentThought",
        value: toRedactedAfterAgentThoughtRequestResponse(oneof.value, privacyMode)
      };
    case "stop":
      return {
        case: "stop",
        value: toRedactedStopRequestResponse(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedExecuteHookResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecuteHookResponse({
    response: fromRedactedExecuteHookResponse_response(msg.response, purpose, opts)
  });
}
function fromRedactedExecuteHookResponse_response(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "preCompact":
      return {
        case: "preCompact",
        value: fromRedactedPreCompactRequestResponse(oneof.value, purpose, opts)
      };
    case "subagentStart":
      return {
        case: "subagentStart",
        value: fromRedactedSubagentStartRequestResponse(oneof.value, purpose, opts)
      };
    case "subagentStop":
      return {
        case: "subagentStop",
        value: fromRedactedSubagentStopRequestResponse(oneof.value, purpose, opts)
      };
    case "preToolUse":
      return {
        case: "preToolUse",
        value: fromRedactedPreToolUseRequestResponse(oneof.value, purpose, opts)
      };
    case "postToolUse":
      return {
        case: "postToolUse",
        value: fromRedactedPostToolUseRequestResponse(oneof.value, purpose, opts)
      };
    case "postToolUseFailure":
      return {
        case: "postToolUseFailure",
        value: fromRedactedPostToolUseFailureRequestResponse(oneof.value, purpose, opts)
      };
    case "beforeSubmitPrompt":
      return {
        case: "beforeSubmitPrompt",
        value: fromRedactedBeforeSubmitPromptRequestResponse(oneof.value, purpose, opts)
      };
    case "afterAgentResponse":
      return {
        case: "afterAgentResponse",
        value: fromRedactedAfterAgentResponseRequestResponse(oneof.value, purpose, opts)
      };
    case "afterAgentThought":
      return {
        case: "afterAgentThought",
        value: fromRedactedAfterAgentThoughtRequestResponse(oneof.value, purpose, opts)
      };
    case "stop":
      return {
        case: "stop",
        value: fromRedactedStopRequestResponse(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
var init_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_exec_pb();
    init_shell_exec_redacted();
    init_write_exec_redacted();
    init_delete_exec_redacted();
    init_grep_exec_redacted();
    init_read_exec_redacted();
    init_ls_exec_redacted();
    init_diagnostics_exec_redacted();
    init_request_context_exec_redacted();
    init_mcp_exec_redacted();
    init_background_shell_exec_redacted();
    init_fetch_exec_redacted();
    init_record_screen_exec_redacted();
    init_computer_use_tool_redacted();
    init_subagent_exec_redacted();
    init_smart_mode_classifier_exec_redacted();
    init_canvas_diagnostics_exec_redacted();
    init_shell_allowlist_precheck_exec_redacted();
    init_mcp_allowlist_precheck_exec_redacted();
    init_web_fetch_allowlist_precheck_exec_redacted();
    init_utils_redacted2();
    init_pi_read_exec_redacted();
    init_pi_bash_exec_redacted();
    init_pi_edit_exec_redacted();
    init_pi_write_exec_redacted();
    init_pi_grep_exec_redacted();
    init_pi_find_exec_redacted();
    init_pi_ls_exec_redacted();
    init_conversation_search_exec_redacted();
    init_agent_store_conflict_exec_redacted();
    init_hook_additional_context_redacted();
    init_hooks_redacted();
  }
});
var __protoPackage127, __protoMessage3123, AgentExecApprovalMode, AgentReadBoundary, AgentHostDurableSubagentInvocationKind, OpenAgentHostSurfaceChannelRequest, AgentHostSurfaceChannelEvent, AgentHostSurfaceChannelHeartbeat, AgentHostSurfaceAuthRefreshRequest, AgentHostSurfaceCallbackInvocation, RespondAgentHostSurfaceCallbackRequest, RespondAgentHostSurfaceCallbackResponse, PushAgentHostSessionPermissionsRequest, PushAgentHostSessionPermissionsResponse, AgentHostSurfaceCallbackError, AgentHostSurfacePermissionsPullRequest, AgentHostSurfacePermissionsSnapshot, AgentExecPermissions, AgentHostSurfaceConversationSearchRequest, AgentHostSurfaceConversationSearchResult, AgentHostSurfaceFileChangeNotify, AgentHostSurfaceHookRequest, AgentHostSurfaceHookResult, AgentHostSurfaceGitRequest, AgentHostSurfaceGitResult, AgentHostSurfaceCanvasRequest, AgentHostSurfaceCanvasResult, AgentHostSurfacePluginsRequest, AgentHostSurfacePluginsResult, AgentHostSurfaceAgentStoreRequest, AgentHostSurfaceAgentStoreResult, AgentHostSurfaceMcpWriterRequest, AgentHostSurfaceMcpWriterResult, AgentHostSurfaceCloudSubagentCreateOrResume, AgentHostSurfaceCloudSubagentRun, AgentHostSurfaceCloudSubagentRequest, AgentHostSurfaceCloudSubagentCreateOrResumeResult, AgentHostSurfaceCloudSubagentCompleted, AgentHostSurfaceCloudSubagentBackground, AgentHostSurfaceCloudSubagentAborted, AgentHostSurfaceCloudSubagentFailed, AgentHostSurfaceCloudSubagentRunResult, AgentHostSurfaceCloudSubagentResult, AgentHostSurfaceSavedModelParametersRequest, AgentHostSurfaceSavedModelParametersResult, AgentHostSurfaceRequiredGlobalCommandsRequest, AgentHostSurfaceRequiredGlobalCommandsResult, AgentHostSurfaceFindSubagentRequest, AgentHostSurfaceFindSubagentResult, AgentHostDurableSubagentInvocationRecord, AgentHostSurfaceGlobalCommand, AgentHostSurfaceRequestContextRequest, AgentHostSurfaceRequestContextResult;