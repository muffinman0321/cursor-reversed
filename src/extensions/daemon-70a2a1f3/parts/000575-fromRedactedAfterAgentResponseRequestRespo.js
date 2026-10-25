function fromRedactedAfterAgentResponseRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AfterAgentResponseRequestResponse({});
}
function toRedactedAfterAgentThoughtRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    durationMs: msg.durationMs,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode))
  };
}
function fromRedactedAfterAgentThoughtRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AfterAgentThoughtRequestQuery({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    durationMs: msg.durationMs,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts))
  });
}
function toRedactedAfterAgentThoughtRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedAfterAgentThoughtRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AfterAgentThoughtRequestResponse({});
}
function toRedactedStopRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    status: msg.status,
    loopCount: msg.loopCount,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode)),
    inputTokens: msg.inputTokens,
    outputTokens: msg.outputTokens,
    cacheReadTokens: msg.cacheReadTokens,
    cacheWriteTokens: msg.cacheWriteTokens
  };
}
function fromRedactedStopRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StopRequestQuery({
    status: msg.status,
    loopCount: msg.loopCount,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts)),
    inputTokens: msg.inputTokens,
    outputTokens: msg.outputTokens,
    cacheReadTokens: msg.cacheReadTokens,
    cacheWriteTokens: msg.cacheWriteTokens
  });
}
function toRedactedStopRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    followupMessage: msg.followupMessage !== void 0 ? createRedactedString(msg.followupMessage, DataClassification.CODE, "followup_message", privacyMode) : void 0
  };
}
function fromRedactedStopRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StopRequestResponse({
    followupMessage: msg.followupMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPreToolUseRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolName: msg.toolName,
    toolInput: msg.toolInput?.toJson(),
    toolUseId: msg.toolUseId,
    cwd: msg.cwd !== void 0 ? createRedactedString(msg.cwd, DataClassification.PATH, "cwd", privacyMode) : void 0,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode)),
    parentToolCallId: msg.parentToolCallId
  };
}
function fromRedactedPreToolUseRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PreToolUseRequestQuery({
    toolName: msg.toolName,
    toolInput: msg.toolInput !== void 0 ? Struct.fromJson(msg.toolInput) : void 0,
    toolUseId: msg.toolUseId,
    cwd: msg.cwd?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts)),
    parentToolCallId: msg.parentToolCallId
  });
}
function toRedactedPreToolUseRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    permission: msg.permission,
    userMessage: msg.userMessage !== void 0 ? createRedactedString(msg.userMessage, DataClassification.CODE, "user_message", privacyMode) : void 0,
    agentMessage: msg.agentMessage !== void 0 ? createRedactedString(msg.agentMessage, DataClassification.CODE, "agent_message", privacyMode) : void 0,
    updatedInput: msg.updatedInput !== void 0 ? createRedactedString(msg.updatedInput, DataClassification.CODE, "updated_input", privacyMode) : void 0,
    additionalContext: msg.additionalContext !== void 0 ? createRedactedString(msg.additionalContext, DataClassification.CODE, "additional_context", privacyMode) : void 0
  };
}
function fromRedactedPreToolUseRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PreToolUseRequestResponse({
    permission: msg.permission,
    userMessage: msg.userMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    agentMessage: msg.agentMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    updatedInput: msg.updatedInput?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    additionalContext: msg.additionalContext?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPostToolUseRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolName: msg.toolName,
    toolInput: msg.toolInput?.toJson(),
    toolOutput: createRedactedString(msg.toolOutput, DataClassification.CODE, "tool_output", privacyMode),
    durationMs: msg.durationMs,
    toolUseId: msg.toolUseId,
    cwd: msg.cwd !== void 0 ? createRedactedString(msg.cwd, DataClassification.PATH, "cwd", privacyMode) : void 0,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode)),
    parentToolCallId: msg.parentToolCallId
  };
}
function fromRedactedPostToolUseRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PostToolUseRequestQuery({
    toolName: msg.toolName,
    toolInput: msg.toolInput !== void 0 ? Struct.fromJson(msg.toolInput) : void 0,
    toolOutput: msg.toolOutput.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    durationMs: msg.durationMs,
    toolUseId: msg.toolUseId,
    cwd: msg.cwd?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts)),
    parentToolCallId: msg.parentToolCallId
  });
}
function toRedactedPostToolUseRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    additionalContext: msg.additionalContext !== void 0 ? createRedactedString(msg.additionalContext, DataClassification.CODE, "additional_context", privacyMode) : void 0
  };
}
function fromRedactedPostToolUseRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PostToolUseRequestResponse({
    additionalContext: msg.additionalContext?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPostToolUseFailureRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolName: msg.toolName,
    toolInput: msg.toolInput?.toJson(),
    errorMessage: createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode),
    failureType: msg.failureType,
    durationMs: msg.durationMs,
    toolUseId: msg.toolUseId,
    isInterrupt: msg.isInterrupt,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode)),
    parentToolCallId: msg.parentToolCallId
  };
}
function fromRedactedPostToolUseFailureRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PostToolUseFailureRequestQuery({
    toolName: msg.toolName,
    toolInput: msg.toolInput !== void 0 ? Struct.fromJson(msg.toolInput) : void 0,
    errorMessage: msg.errorMessage.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    failureType: msg.failureType,
    durationMs: msg.durationMs,
    toolUseId: msg.toolUseId,
    isInterrupt: msg.isInterrupt,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts)),
    parentToolCallId: msg.parentToolCallId
  });
}
function toRedactedPostToolUseFailureRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    additionalContext: msg.additionalContext !== void 0 ? createRedactedString(msg.additionalContext, DataClassification.CODE, "additional_context", privacyMode) : void 0
  };
}
function fromRedactedPostToolUseFailureRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PostToolUseFailureRequestResponse({
    additionalContext: msg.additionalContext?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_hooks_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/hooks_redacted.js"() {
    "use strict";

    init_dist12();
    init_esm2();
    init_hooks_pb();
    init_requested_model_redacted();
  }
});
function toRedactedMcpAllowlistPrecheckArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    providerIdentifier: msg.providerIdentifier,
    toolName: msg.toolName,
    toolCallId: msg.toolCallId,
    annotationsJson: msg.annotationsJson
  };
}
function fromRedactedMcpAllowlistPrecheckArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAllowlistPrecheckArgs({
    providerIdentifier: msg.providerIdentifier,
    toolName: msg.toolName,
    toolCallId: msg.toolCallId,
    annotationsJson: msg.annotationsJson
  });
}
function toRedactedMcpAllowlistPrecheckResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    allowlisted: msg.allowlisted
  };
}
function fromRedactedMcpAllowlistPrecheckResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAllowlistPrecheckResult({
    allowlisted: msg.allowlisted
  });
}
var init_mcp_allowlist_precheck_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/mcp_allowlist_precheck_exec_redacted.js"() {
    "use strict";

    init_mcp_allowlist_precheck_exec_pb();
  }
});
function toRedactedPiBashExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    timeout: msg.timeout
  };
}
function fromRedactedPiBashExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashExecArgs({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    timeout: msg.timeout
  });
}
function toRedactedPiBashExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiBashExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiBashExecResult_result(oneof, privacyMode) {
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
        value: toRedactedPiBashExecSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiBashExecError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiBashExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashExecResult({
    result: fromRedactedPiBashExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiBashExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiBashExecSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiBashExecError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiBashExecSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    fullOutputPath: msg.fullOutputPath !== void 0 ? createRedactedString(msg.fullOutputPath, DataClassification.PATH, "full_output_path", privacyMode) : void 0
  };
}
function fromRedactedPiBashExecSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashExecSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0,
    fullOutputPath: msg.fullOutputPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiBashExecError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    fullOutputPath: msg.fullOutputPath !== void 0 ? createRedactedString(msg.fullOutputPath, DataClassification.PATH, "full_output_path", privacyMode) : void 0
  };
}
function fromRedactedPiBashExecError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashExecError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0,
    fullOutputPath: msg.fullOutputPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_bash_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_bash_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_bash_exec_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiEditExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    edits: msg.edits.map(v2 => toRedactedPiEditReplacement(v2, privacyMode))
  };
}
function fromRedactedPiEditExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditExecArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    edits: msg.edits.map(v2 => fromRedactedPiEditReplacement(v2, purpose, opts))
  });
}
function toRedactedPiEditExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiEditExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiEditExecResult_result(oneof, privacyMode) {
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
        value: toRedactedPiEditExecSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiEditExecError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedPiEditExecRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiEditExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditExecResult({
    result: fromRedactedPiEditExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiEditExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiEditExecSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiEditExecError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedPiEditExecRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiEditExecSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode),
    diff: createRedactedString(msg.diff, DataClassification.CODE, "diff", privacyMode),
    patch: createRedactedString(msg.patch, DataClassification.CODE, "patch", privacyMode),
    firstChangedLine: msg.firstChangedLine
  };
}
function fromRedactedPiEditExecSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditExecSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    diff: msg.diff.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    patch: msg.patch.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    firstChangedLine: msg.firstChangedLine
  });
}
function toRedactedPiEditExecError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiEditExecError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditExecError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiEditExecRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedPiEditExecRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditExecRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_edit_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_edit_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_edit_exec_pb();
    init_pi_edit_tool_redacted();
  }
});
function toRedactedPiFindExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    pattern: createRedactedString(msg.pattern, DataClassification.PATH, "pattern", privacyMode),
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0,
    limit: msg.limit
  };
}
function fromRedactedPiFindExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindExecArgs({
    pattern: msg.pattern.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    path: msg.path?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    limit: msg.limit
  });
}
function toRedactedPiFindExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiFindExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiFindExecResult_result(oneof, privacyMode) {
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
        value: toRedactedPiFindExecSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiFindExecError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiFindExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindExecResult({
    result: fromRedactedPiFindExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiFindExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiFindExecSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiFindExecError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiFindExecSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.PATH, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    resultLimitReached: msg.resultLimitReached
  };
}
function fromRedactedPiFindExecSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindExecSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0,
    resultLimitReached: msg.resultLimitReached
  });
}
function toRedactedPiFindExecError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiFindExecError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindExecError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_find_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_find_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_find_exec_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiGrepExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    pattern: createRedactedString(msg.pattern, DataClassification.CODE, "pattern", privacyMode),
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0,
    glob: msg.glob !== void 0 ? createRedactedString(msg.glob, DataClassification.PATH, "glob", privacyMode) : void 0,
    ignoreCase: msg.ignoreCase,
    literal: msg.literal,
    context: msg.context,
    limit: msg.limit
  };
}
function fromRedactedPiGrepExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepExecArgs({
    pattern: msg.pattern.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    path: msg.path?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    glob: msg.glob?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    ignoreCase: msg.ignoreCase,
    literal: msg.literal,
    context: msg.context,
    limit: msg.limit
  });
}
function toRedactedPiGrepExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiGrepExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiGrepExecResult_result(oneof, privacyMode) {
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
        value: toRedactedPiGrepExecSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiGrepExecError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiGrepExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepExecResult({
    result: fromRedactedPiGrepExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiGrepExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiGrepExecSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiGrepExecError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiGrepExecSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    matchLimitReached: msg.matchLimitReached,
    linesTruncated: msg.linesTruncated
  };
}
function fromRedactedPiGrepExecSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepExecSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0,
    matchLimitReached: msg.matchLimitReached,
    linesTruncated: msg.linesTruncated
  });
}
function toRedactedPiGrepExecError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiGrepExecError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepExecError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_grep_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_grep_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_grep_exec_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiLsExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0,
    limit: msg.limit
  };
}
function fromRedactedPiLsExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsExecArgs({
    path: msg.path?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    limit: msg.limit
  });
}
function toRedactedPiLsExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiLsExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiLsExecResult_result(oneof, privacyMode) {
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
        value: toRedactedPiLsExecSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiLsExecError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiLsExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsExecResult({
    result: fromRedactedPiLsExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiLsExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiLsExecSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiLsExecError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiLsExecSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.PATH, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    entryLimitReached: msg.entryLimitReached
  };
}
function fromRedactedPiLsExecSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsExecSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0,
    entryLimitReached: msg.entryLimitReached
  });
}
function toRedactedPiLsExecError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiLsExecError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsExecError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_ls_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_ls_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_ls_exec_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiReadExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    offset: msg.offset,
    limit: msg.limit
  };
}
function fromRedactedPiReadExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadExecArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    offset: msg.offset,
    limit: msg.limit
  });
}
function toRedactedPiReadExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiReadExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiReadExecResult_result(oneof, privacyMode) {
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
        value: toRedactedPiReadExecSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiReadExecError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}