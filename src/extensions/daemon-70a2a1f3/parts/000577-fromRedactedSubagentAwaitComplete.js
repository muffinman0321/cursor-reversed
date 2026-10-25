function fromRedactedSubagentAwaitComplete(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentAwaitComplete({
    agentId: msg.agentId,
    transcriptPath: msg.transcriptPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallCount: msg.toolCallCount,
    finalMessage: msg.finalMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSubagentAwaitStillRunning(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId,
    transcriptPath: msg.transcriptPath !== void 0 ? createRedactedString(msg.transcriptPath, DataClassification.PATH, "transcript_path", privacyMode) : void 0
  };
}
function fromRedactedSubagentAwaitStillRunning(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentAwaitStillRunning({
    agentId: msg.agentId,
    transcriptPath: msg.transcriptPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSubagentAwaitNotFound(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId
  };
}
function fromRedactedSubagentAwaitNotFound(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentAwaitNotFound({
    agentId: msg.agentId
  });
}
function toRedactedSubagentAwaitError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedSubagentAwaitError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentAwaitError({
    agentId: msg.agentId,
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSubagentSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId,
    finalMessage: msg.finalMessage !== void 0 ? createRedactedString(msg.finalMessage, DataClassification.CODE, "final_message", privacyMode) : void 0,
    toolCallCount: msg.toolCallCount,
    backgroundReason: msg.backgroundReason,
    transcriptPath: msg.transcriptPath !== void 0 ? createRedactedString(msg.transcriptPath, DataClassification.PATH, "transcript_path", privacyMode) : void 0
  };
}
function fromRedactedSubagentSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentSuccess({
    agentId: msg.agentId,
    finalMessage: msg.finalMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallCount: msg.toolCallCount,
    backgroundReason: msg.backgroundReason,
    transcriptPath: msg.transcriptPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSubagentError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedSubagentError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentError({
    agentId: msg.agentId,
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedForceBackgroundSubagentArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedForceBackgroundSubagentArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ForceBackgroundSubagentArgs({
    toolCallId: msg.toolCallId
  });
}
function toRedactedForceBackgroundSubagentResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    status: msg.status
  };
}
function fromRedactedForceBackgroundSubagentResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ForceBackgroundSubagentResult({
    status: msg.status
  });
}
var init_subagent_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/subagent_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_subagent_exec_pb();
    init_requested_model_redacted();
    init_selected_context_redacted();
  }
});
function toRedactedWebFetchAllowlistPrecheckArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: createRedactedString(msg.url, DataClassification.PATH, "url", privacyMode),
    toolCallId: msg.toolCallId
  };
}
function fromRedactedWebFetchAllowlistPrecheckArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchAllowlistPrecheckArgs({
    url: msg.url.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedWebFetchAllowlistPrecheckResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    allowlisted: msg.allowlisted
  };
}
function fromRedactedWebFetchAllowlistPrecheckResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchAllowlistPrecheckResult({
    allowlisted: msg.allowlisted
  });
}
var init_web_fetch_allowlist_precheck_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/web_fetch_allowlist_precheck_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_web_fetch_allowlist_precheck_exec_pb();
  }
});
function toRedactedWriteArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    fileText: createRedactedString(msg.fileText, DataClassification.CODE, "file_text", privacyMode),
    toolCallId: msg.toolCallId,
    returnFileContentAfterWrite: msg.returnFileContentAfterWrite,
    fileBytes: createRedactedBytes(msg.fileBytes, DataClassification.CODE, "file_bytes", privacyMode),
    encodingHint: msg.encodingHint
  };
}
function fromRedactedWriteArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    fileText: msg.fileText.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId,
    returnFileContentAfterWrite: msg.returnFileContentAfterWrite,
    fileBytes: msg.fileBytes.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    encodingHint: msg.encodingHint
  });
}
function toRedactedWriteResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedWriteResult_result(msg.result, privacyMode)
  };
}
function toRedactedWriteResult_result(oneof, privacyMode) {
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
        value: toRedactedWriteSuccess(oneof.value, privacyMode)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: toRedactedWritePermissionDenied(oneof.value, privacyMode)
      };
    case "noSpace":
      return {
        case: "noSpace",
        value: toRedactedWriteNoSpace(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedWriteError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedWriteRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedWriteResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteResult({
    result: fromRedactedWriteResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedWriteResult_result(oneof, purpose, opts) {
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
        value: fromRedactedWriteSuccess(oneof.value, purpose, opts)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: fromRedactedWritePermissionDenied(oneof.value, purpose, opts)
      };
    case "noSpace":
      return {
        case: "noSpace",
        value: fromRedactedWriteNoSpace(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedWriteError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedWriteRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedWriteSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    linesCreated: msg.linesCreated,
    fileSize: msg.fileSize,
    fileContentAfterWrite: msg.fileContentAfterWrite !== void 0 ? createRedactedString(msg.fileContentAfterWrite, DataClassification.CODE, "file_content_after_write", privacyMode) : void 0
  };
}
function fromRedactedWriteSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteSuccess({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    linesCreated: msg.linesCreated,
    fileSize: msg.fileSize,
    fileContentAfterWrite: msg.fileContentAfterWrite?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWritePermissionDenied(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    directory: createRedactedString(msg.directory, DataClassification.PATH, "directory", privacyMode),
    operation: msg.operation,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    isReadonly: msg.isReadonly
  };
}
function fromRedactedWritePermissionDenied(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WritePermissionDenied({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    directory: msg.directory.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    operation: msg.operation,
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isReadonly: msg.isReadonly
  });
}
function toRedactedWriteNoSpace(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedWriteNoSpace(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteNoSpace({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWriteError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedWriteError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteError({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWriteRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedWriteRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteRejected({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_write_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/write_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_write_exec_pb();
  }
});
function toRedactedExecClientStreamClose(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id
  };
}
function toRedactedExecClientThrow(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    stackTrace: msg.stackTrace !== void 0 ? createRedactedString(msg.stackTrace, DataClassification.CODE, "stack_trace", privacyMode) : void 0,
    errorCode: msg.errorCode
  };
}
function toRedactedExecClientHeartbeat(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id
  };
}
function toRedactedExecClientControlMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: toRedactedExecClientControlMessage_message(msg.message, privacyMode)
  };
}
function toRedactedExecClientControlMessage_message(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "streamClose":
      return {
        case: "streamClose",
        value: toRedactedExecClientStreamClose(oneof.value, privacyMode)
      };
    case "throw":
      return {
        case: "throw",
        value: toRedactedExecClientThrow(oneof.value, privacyMode)
      };
    case "heartbeat":
      return {
        case: "heartbeat",
        value: toRedactedExecClientHeartbeat(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedExecServerAbort(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id
  };
}
function fromRedactedExecServerAbort(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecServerAbort({
    id: msg.id
  });
}
function toRedactedExecServerControlMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: toRedactedExecServerControlMessage_message(msg.message, privacyMode)
  };
}
function toRedactedExecServerControlMessage_message(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "abort":
      return {
        case: "abort",
        value: toRedactedExecServerAbort(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedExecServerControlMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecServerControlMessage({
    message: fromRedactedExecServerControlMessage_message(msg.message, purpose, opts)
  });
}
function fromRedactedExecServerControlMessage_message(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "abort":
      return {
        case: "abort",
        value: fromRedactedExecServerAbort(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSpanContext(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    traceId: msg.traceId,
    spanId: msg.spanId,
    traceFlags: msg.traceFlags,
    traceState: msg.traceState
  };
}
function fromRedactedSpanContext(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SpanContext({
    traceId: msg.traceId,
    spanId: msg.spanId,
    traceFlags: msg.traceFlags,
    traceState: msg.traceState
  });
}
function toRedactedExecServerMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    execId: msg.execId,
    machineId: msg.machineId,
    spanContext: msg.spanContext !== void 0 ? toRedactedSpanContext(msg.spanContext, privacyMode) : void 0,
    acceptHookAdditionalContexts: msg.acceptHookAdditionalContexts,
    message: toRedactedExecServerMessage_message(msg.message, privacyMode)
  };
}
function toRedactedExecServerMessage_message(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "shellArgs":
      return {
        case: "shellArgs",
        value: toRedactedShellArgs(oneof.value, privacyMode)
      };
    case "writeArgs":
      return {
        case: "writeArgs",
        value: toRedactedWriteArgs(oneof.value, privacyMode)
      };
    case "deleteArgs":
      return {
        case: "deleteArgs",
        value: toRedactedDeleteArgs(oneof.value, privacyMode)
      };
    case "grepArgs":
      return {
        case: "grepArgs",
        value: toRedactedGrepArgs(oneof.value, privacyMode)
      };
    case "readArgs":
      return {
        case: "readArgs",
        value: toRedactedReadArgs(oneof.value, privacyMode)
      };
    case "redactedReadArgs":
      return {
        case: "redactedReadArgs",
        value: toRedactedReadArgs(oneof.value, privacyMode)
      };
    case "lsArgs":
      return {
        case: "lsArgs",
        value: toRedactedLsArgs(oneof.value, privacyMode)
      };
    case "diagnosticsArgs":
      return {
        case: "diagnosticsArgs",
        value: toRedactedDiagnosticsArgs(oneof.value, privacyMode)
      };
    case "requestContextArgs":
      return {
        case: "requestContextArgs",
        value: toRedactedRequestContextArgs(oneof.value, privacyMode)
      };
    case "mcpArgs":
      return {
        case: "mcpArgs",
        value: toRedactedMcpArgs(oneof.value, privacyMode)
      };
    case "shellStreamArgs":
      return {
        case: "shellStreamArgs",
        value: toRedactedShellArgs(oneof.value, privacyMode)
      };
    case "backgroundShellSpawnArgs":
      return {
        case: "backgroundShellSpawnArgs",
        value: toRedactedBackgroundShellSpawnArgs(oneof.value, privacyMode)
      };
    case "listMcpResourcesExecArgs":
      return {
        case: "listMcpResourcesExecArgs",
        value: toRedactedListMcpResourcesExecArgs(oneof.value, privacyMode)
      };
    case "readMcpResourceExecArgs":
      return {
        case: "readMcpResourceExecArgs",
        value: toRedactedReadMcpResourceExecArgs(oneof.value, privacyMode)
      };
    case "mcpStateExecArgs":
      return {
        case: "mcpStateExecArgs",
        value: toRedactedMcpStateExecArgs(oneof.value, privacyMode)
      };
    case "fetchArgs":
      return {
        case: "fetchArgs",
        value: toRedactedFetchArgs(oneof.value, privacyMode)
      };
    case "recordScreenArgs":
      return {
        case: "recordScreenArgs",
        value: toRedactedRecordScreenArgs(oneof.value, privacyMode)
      };
    case "computerUseArgs":
      return {
        case: "computerUseArgs",
        value: toRedactedComputerUseArgs(oneof.value, privacyMode)
      };
    case "writeShellStdinArgs":
      return {
        case: "writeShellStdinArgs",
        value: toRedactedWriteShellStdinArgs(oneof.value, privacyMode)
      };
    case "executeHookArgs":
      return {
        case: "executeHookArgs",
        value: toRedactedExecuteHookArgs(oneof.value, privacyMode)
      };
    case "subagentArgs":
      return {
        case: "subagentArgs",
        value: toRedactedSubagentArgs(oneof.value, privacyMode)
      };
    case "forceBackgroundShellArgs":
      return {
        case: "forceBackgroundShellArgs",
        value: toRedactedForceBackgroundShellArgs(oneof.value, privacyMode)
      };
    case "forceBackgroundSubagentArgs":
      return {
        case: "forceBackgroundSubagentArgs",
        value: toRedactedForceBackgroundSubagentArgs(oneof.value, privacyMode)
      };
    case "subagentAwaitArgs":
      return {
        case: "subagentAwaitArgs",
        value: toRedactedSubagentAwaitArgs(oneof.value, privacyMode)
      };
    case "smartModeClassifierArgs":
      return {
        case: "smartModeClassifierArgs",
        value: toRedactedSmartModeClassifierArgs(oneof.value, privacyMode)
      };
    case "canvasDiagnosticsArgs":
      return {
        case: "canvasDiagnosticsArgs",
        value: toRedactedCanvasDiagnosticsArgs(oneof.value, privacyMode)
      };
    case "shellAllowlistPrecheckArgs":
      return {
        case: "shellAllowlistPrecheckArgs",
        value: toRedactedShellAllowlistPrecheckArgs(oneof.value, privacyMode)
      };
    case "mcpAllowlistPrecheckArgs":
      return {
        case: "mcpAllowlistPrecheckArgs",
        value: toRedactedMcpAllowlistPrecheckArgs(oneof.value, privacyMode)
      };
    case "webFetchAllowlistPrecheckArgs":
      return {
        case: "webFetchAllowlistPrecheckArgs",
        value: toRedactedWebFetchAllowlistPrecheckArgs(oneof.value, privacyMode)
      };
    case "gitDiffRequest":
      return {
        case: "gitDiffRequest",
        value: toRedactedGetDiffRequest(oneof.value, privacyMode)
      };
    case "piReadArgs":
      return {
        case: "piReadArgs",
        value: toRedactedPiReadExecArgs(oneof.value, privacyMode)
      };
    case "piBashArgs":
      return {
        case: "piBashArgs",
        value: toRedactedPiBashExecArgs(oneof.value, privacyMode)
      };
    case "piEditArgs":
      return {
        case: "piEditArgs",
        value: toRedactedPiEditExecArgs(oneof.value, privacyMode)
      };
    case "piWriteArgs":
      return {
        case: "piWriteArgs",
        value: toRedactedPiWriteExecArgs(oneof.value, privacyMode)
      };
    case "piGrepArgs":
      return {
        case: "piGrepArgs",
        value: toRedactedPiGrepExecArgs(oneof.value, privacyMode)
      };
    case "piFindArgs":
      return {
        case: "piFindArgs",
        value: toRedactedPiFindExecArgs(oneof.value, privacyMode)
      };
    case "piLsArgs":
      return {
        case: "piLsArgs",
        value: toRedactedPiLsExecArgs(oneof.value, privacyMode)
      };
    case "miniSweAgentBashArgs":
      return {
        case: "miniSweAgentBashArgs",
        value: toRedactedShellArgs(oneof.value, privacyMode)
      };
    case "conversationSearchArgs":
      return {
        case: "conversationSearchArgs",
        value: toRedactedConversationSearchArgs(oneof.value, privacyMode)
      };
    case "agentStoreConflictArgs":
      return {
        case: "agentStoreConflictArgs",
        value: toRedactedAgentStoreConflictArgs(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedExecServerMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecServerMessage({
    id: msg.id,
    execId: msg.execId,
    machineId: msg.machineId,
    spanContext: msg.spanContext !== void 0 ? fromRedactedSpanContext(msg.spanContext, purpose, opts) : void 0,
    acceptHookAdditionalContexts: msg.acceptHookAdditionalContexts,
    message: fromRedactedExecServerMessage_message(msg.message, purpose, opts)
  });
}
function fromRedactedExecServerMessage_message(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "shellArgs":
      return {
        case: "shellArgs",
        value: fromRedactedShellArgs(oneof.value, purpose, opts)
      };
    case "writeArgs":
      return {
        case: "writeArgs",
        value: fromRedactedWriteArgs(oneof.value, purpose, opts)
      };
    case "deleteArgs":
      return {
        case: "deleteArgs",
        value: fromRedactedDeleteArgs(oneof.value, purpose, opts)
      };
    case "grepArgs":
      return {
        case: "grepArgs",
        value: fromRedactedGrepArgs(oneof.value, purpose, opts)
      };
    case "readArgs":
      return {
        case: "readArgs",
        value: fromRedactedReadArgs(oneof.value, purpose, opts)
      };
    case "redactedReadArgs":
      return {
        case: "redactedReadArgs",
        value: fromRedactedReadArgs(oneof.value, purpose, opts)
      };
    case "lsArgs":
      return {
        case: "lsArgs",
        value: fromRedactedLsArgs(oneof.value, purpose, opts)
      };
    case "diagnosticsArgs":
      return {
        case: "diagnosticsArgs",
        value: fromRedactedDiagnosticsArgs(oneof.value, purpose, opts)
      };
    case "requestContextArgs":
      return {
        case: "requestContextArgs",
        value: fromRedactedRequestContextArgs(oneof.value, purpose, opts)
      };
    case "mcpArgs":
      return {
        case: "mcpArgs",
        value: fromRedactedMcpArgs(oneof.value, purpose, opts)
      };
    case "shellStreamArgs":
      return {
        case: "shellStreamArgs",
        value: fromRedactedShellArgs(oneof.value, purpose, opts)
      };
    case "backgroundShellSpawnArgs":
      return {
        case: "backgroundShellSpawnArgs",
        value: fromRedactedBackgroundShellSpawnArgs(oneof.value, purpose, opts)
      };
    case "listMcpResourcesExecArgs":
      return {
        case: "listMcpResourcesExecArgs",
        value: fromRedactedListMcpResourcesExecArgs(oneof.value, purpose, opts)
      };
    case "readMcpResourceExecArgs":
      return {
        case: "readMcpResourceExecArgs",
        value: fromRedactedReadMcpResourceExecArgs(oneof.value, purpose, opts)
      };
    case "mcpStateExecArgs":
      return {
        case: "mcpStateExecArgs",
        value: fromRedactedMcpStateExecArgs(oneof.value, purpose, opts)
      };
    case "fetchArgs":
      return {
        case: "fetchArgs",
        value: fromRedactedFetchArgs(oneof.value, purpose, opts)
      };
    case "recordScreenArgs":
      return {
        case: "recordScreenArgs",
        value: fromRedactedRecordScreenArgs(oneof.value, purpose, opts)
      };
    case "computerUseArgs":
      return {
        case: "computerUseArgs",
        value: fromRedactedComputerUseArgs(oneof.value, purpose, opts)
      };
    case "writeShellStdinArgs":
      return {
        case: "writeShellStdinArgs",
        value: fromRedactedWriteShellStdinArgs(oneof.value, purpose, opts)
      };
    case "executeHookArgs":
      return {
        case: "executeHookArgs",
        value: fromRedactedExecuteHookArgs(oneof.value, purpose, opts)
      };
    case "subagentArgs":
      return {
        case: "subagentArgs",
        value: fromRedactedSubagentArgs(oneof.value, purpose, opts)
      };
    case "forceBackgroundShellArgs":
      return {
        case: "forceBackgroundShellArgs",
        value: fromRedactedForceBackgroundShellArgs(oneof.value, purpose, opts)
      };
    case "forceBackgroundSubagentArgs":
      return {
        case: "forceBackgroundSubagentArgs",
        value: fromRedactedForceBackgroundSubagentArgs(oneof.value, purpose, opts)
      };
    case "subagentAwaitArgs":
      return {
        case: "subagentAwaitArgs",
        value: fromRedactedSubagentAwaitArgs(oneof.value, purpose, opts)
      };
    case "smartModeClassifierArgs":
      return {
        case: "smartModeClassifierArgs",
        value: fromRedactedSmartModeClassifierArgs(oneof.value, purpose, opts)
      };
    case "canvasDiagnosticsArgs":
      return {
        case: "canvasDiagnosticsArgs",
        value: fromRedactedCanvasDiagnosticsArgs(oneof.value, purpose, opts)
      };
    case "shellAllowlistPrecheckArgs":
      return {
        case: "shellAllowlistPrecheckArgs",
        value: fromRedactedShellAllowlistPrecheckArgs(oneof.value, purpose, opts)
      };
    case "mcpAllowlistPrecheckArgs":
      return {
        case: "mcpAllowlistPrecheckArgs",
        value: fromRedactedMcpAllowlistPrecheckArgs(oneof.value, purpose, opts)
      };
    case "webFetchAllowlistPrecheckArgs":
      return {
        case: "webFetchAllowlistPrecheckArgs",
        value: fromRedactedWebFetchAllowlistPrecheckArgs(oneof.value, purpose, opts)
      };
    case "gitDiffRequest":
      return {
        case: "gitDiffRequest",
        value: fromRedactedGetDiffRequest(oneof.value, purpose, opts)
      };
    case "piReadArgs":
      return {
        case: "piReadArgs",
        value: fromRedactedPiReadExecArgs(oneof.value, purpose, opts)
      };
    case "piBashArgs":
      return {
        case: "piBashArgs",
        value: fromRedactedPiBashExecArgs(oneof.value, purpose, opts)
      };
    case "piEditArgs":
      return {
        case: "piEditArgs",
        value: fromRedactedPiEditExecArgs(oneof.value, purpose, opts)
      };
    case "piWriteArgs":
      return {
        case: "piWriteArgs",
        value: fromRedactedPiWriteExecArgs(oneof.value, purpose, opts)
      };
    case "piGrepArgs":
      return {
        case: "piGrepArgs",
        value: fromRedactedPiGrepExecArgs(oneof.value, purpose, opts)
      };
    case "piFindArgs":
      return {
        case: "piFindArgs",
        value: fromRedactedPiFindExecArgs(oneof.value, purpose, opts)
      };
    case "piLsArgs":
      return {
        case: "piLsArgs",
        value: fromRedactedPiLsExecArgs(oneof.value, purpose, opts)
      };
    case "miniSweAgentBashArgs":
      return {
        case: "miniSweAgentBashArgs",
        value: fromRedactedShellArgs(oneof.value, purpose, opts)
      };
    case "conversationSearchArgs":
      return {
        case: "conversationSearchArgs",
        value: fromRedactedConversationSearchArgs(oneof.value, purpose, opts)
      };
    case "agentStoreConflictArgs":
      return {
        case: "agentStoreConflictArgs",
        value: fromRedactedAgentStoreConflictArgs(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedExecClientMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    execId: msg.execId,
    localExecutionTimeMs: msg.localExecutionTimeMs,
    hookAdditionalContexts: msg.hookAdditionalContexts.map(v2 => toRedactedHookAdditionalContext(v2, privacyMode)),
    message: toRedactedExecClientMessage_message(msg.message, privacyMode)
  };
}