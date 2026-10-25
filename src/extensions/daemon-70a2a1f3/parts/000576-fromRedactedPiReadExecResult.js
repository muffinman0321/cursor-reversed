function fromRedactedPiReadExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadExecResult({
    result: fromRedactedPiReadExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiReadExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiReadExecSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiReadExecError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiReadExecSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0
  };
}
function fromRedactedPiReadExecSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadExecSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0
  });
}
function toRedactedPiReadExecError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiReadExecError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadExecError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_read_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_read_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_read_exec_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiWriteExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode)
  };
}
function fromRedactedPiWriteExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteExecArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiWriteExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiWriteExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiWriteExecResult_result(oneof, privacyMode) {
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
        value: toRedactedPiWriteExecSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiWriteExecError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedPiWriteExecRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiWriteExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteExecResult({
    result: fromRedactedPiWriteExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiWriteExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiWriteExecSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiWriteExecError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedPiWriteExecRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiWriteExecSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode)
  };
}
function fromRedactedPiWriteExecSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteExecSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiWriteExecError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiWriteExecError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteExecError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiWriteExecRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedPiWriteExecRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteExecRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_write_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_write_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_write_exec_pb();
  }
});
function toRedactedReadArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    toolCallId: msg.toolCallId,
    offset: msg.offset,
    limit: msg.limit,
    encodingHint: msg.encodingHint,
    digestOnly: msg.digestOnly
  };
}
function fromRedactedReadArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId,
    offset: msg.offset,
    limit: msg.limit,
    encodingHint: msg.encodingHint,
    digestOnly: msg.digestOnly
  });
}
function toRedactedReadResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReadResult_result(msg.result, privacyMode)
  };
}
function toRedactedReadResult_result(oneof, privacyMode) {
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
        value: toRedactedReadSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedReadError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedReadRejected(oneof.value, privacyMode)
      };
    case "fileNotFound":
      return {
        case: "fileNotFound",
        value: toRedactedReadFileNotFound(oneof.value, privacyMode)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: toRedactedReadPermissionDenied(oneof.value, privacyMode)
      };
    case "invalidFile":
      return {
        case: "invalidFile",
        value: toRedactedReadInvalidFile(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadResult({
    result: fromRedactedReadResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReadResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReadSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedReadError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedReadRejected(oneof.value, purpose, opts)
      };
    case "fileNotFound":
      return {
        case: "fileNotFound",
        value: fromRedactedReadFileNotFound(oneof.value, purpose, opts)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: fromRedactedReadPermissionDenied(oneof.value, purpose, opts)
      };
    case "invalidFile":
      return {
        case: "invalidFile",
        value: fromRedactedReadInvalidFile(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReadSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    totalLines: msg.totalLines,
    fileSize: msg.fileSize,
    truncated: msg.truncated,
    outputBlobId: msg.outputBlobId,
    rangeApplied: msg.rangeApplied,
    sha256: msg.sha256,
    sizeBytes: msg.sizeBytes,
    output: toRedactedReadSuccess_output(msg.output, privacyMode)
  };
}
function toRedactedReadSuccess_output(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "content":
      return {
        case: "content",
        value: createRedactedString(oneof.value, DataClassification.CODE, "content", privacyMode)
      };
    case "data":
      return {
        case: "data",
        value: createRedactedBytes(oneof.value, DataClassification.CODE, "data", privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadSuccess({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    totalLines: msg.totalLines,
    fileSize: msg.fileSize,
    truncated: msg.truncated,
    outputBlobId: msg.outputBlobId !== void 0 ? msg.outputBlobId : void 0,
    rangeApplied: msg.rangeApplied,
    sha256: msg.sha256,
    sizeBytes: msg.sizeBytes,
    output: fromRedactedReadSuccess_output(msg.output, purpose, opts)
  });
}
function fromRedactedReadSuccess_output(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "content":
      return {
        case: "content",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "data":
      return {
        case: "data",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReadError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedReadError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadError({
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
function toRedactedReadRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedReadRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadRejected({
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
function toRedactedReadFileNotFound(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedReadFileNotFound(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadFileNotFound({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadPermissionDenied(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedReadPermissionDenied(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadPermissionDenied({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadInvalidFile(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedReadInvalidFile(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadInvalidFile({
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
var init_read_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/read_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_read_exec_pb();
  }
});
function toRedactedShellAllowlistPrecheckArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    workingDirectory: createRedactedString(msg.workingDirectory, DataClassification.PATH, "working_directory", privacyMode),
    parsingResult: msg.parsingResult !== void 0 ? toRedactedShellCommandParsingResult(msg.parsingResult, privacyMode) : void 0,
    classifierResult: msg.classifierResult !== void 0 ? toRedactedCommandClassifierResult(msg.classifierResult, privacyMode) : void 0,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedShellAllowlistPrecheckArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellAllowlistPrecheckArgs({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    workingDirectory: msg.workingDirectory.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    parsingResult: msg.parsingResult !== void 0 ? fromRedactedShellCommandParsingResult(msg.parsingResult, purpose, opts) : void 0,
    classifierResult: msg.classifierResult !== void 0 ? fromRedactedCommandClassifierResult(msg.classifierResult, purpose, opts) : void 0,
    toolCallId: msg.toolCallId
  });
}
function toRedactedShellAllowlistPrecheckResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    allowlisted: msg.allowlisted
  };
}
function fromRedactedShellAllowlistPrecheckResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellAllowlistPrecheckResult({
    allowlisted: msg.allowlisted
  });
}
var init_shell_allowlist_precheck_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/shell_allowlist_precheck_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_shell_allowlist_precheck_exec_pb();
    init_shell_exec_redacted();
  }
});
function toRedactedSmartModeClassifierConversationMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    role: msg.role,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    position: msg.position
  };
}
function fromRedactedSmartModeClassifierConversationMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SmartModeClassifierConversationMessage({
    role: msg.role,
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    position: msg.position
  });
}
function toRedactedSmartModeClassifierArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    parentConversationId: msg.parentConversationId,
    target: msg.target !== void 0 ? toRedactedSmartModeRiskTarget(msg.target, privacyMode) : void 0,
    conversationContext: msg.conversationContext.map(v2 => toRedactedSmartModeClassifierConversationMessage(v2, privacyMode))
  };
}
function fromRedactedSmartModeClassifierArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SmartModeClassifierArgs({
    toolCallId: msg.toolCallId,
    parentConversationId: msg.parentConversationId,
    target: msg.target !== void 0 ? fromRedactedSmartModeRiskTarget(msg.target, purpose, opts) : void 0,
    conversationContext: msg.conversationContext.map(v2 => fromRedactedSmartModeClassifierConversationMessage(v2, purpose, opts))
  });
}
function toRedactedSmartModeRiskTarget(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    action: msg.action,
    arguments: msg.arguments?.toJson()
  };
}
function fromRedactedSmartModeRiskTarget(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SmartModeRiskTarget({
    action: msg.action,
    arguments: msg.arguments !== void 0 ? Struct.fromJson(msg.arguments) : void 0
  });
}
function toRedactedSmartModeClassifierResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSmartModeClassifierResult_result(msg.result, privacyMode)
  };
}
function toRedactedSmartModeClassifierResult_result(oneof, privacyMode) {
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
        value: toRedactedSmartModeClassifierSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSmartModeClassifierError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSmartModeClassifierResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SmartModeClassifierResult({
    result: fromRedactedSmartModeClassifierResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSmartModeClassifierResult_result(oneof, purpose, opts) {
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
        value: fromRedactedSmartModeClassifierSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSmartModeClassifierError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSmartModeClassifierSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    decision: msg.decision,
    blockReason: msg.blockReason !== void 0 ? createRedactedString(msg.blockReason, DataClassification.CODE, "block_reason", privacyMode) : void 0,
    proposedAllowRule: msg.proposedAllowRule !== void 0 ? createRedactedString(msg.proposedAllowRule, DataClassification.CODE, "proposed_allow_rule", privacyMode) : void 0,
    appliedRules: msg.appliedRules.map(v2 => toRedactedSmartModeClassifierAppliedRule(v2, privacyMode)),
    proposedAllowRuleReplaces: msg.proposedAllowRuleReplaces !== void 0 ? createRedactedString(msg.proposedAllowRuleReplaces, DataClassification.CODE, "proposed_allow_rule_replaces", privacyMode) : void 0
  };
}
function fromRedactedSmartModeClassifierSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SmartModeClassifierSuccess({
    decision: msg.decision,
    blockReason: msg.blockReason?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    proposedAllowRule: msg.proposedAllowRule?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    appliedRules: msg.appliedRules.map(v2 => fromRedactedSmartModeClassifierAppliedRule(v2, purpose, opts)),
    proposedAllowRuleReplaces: msg.proposedAllowRuleReplaces?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSmartModeClassifierAppliedRule(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    effect: msg.effect,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    source: msg.source
  };
}
function fromRedactedSmartModeClassifierAppliedRule(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SmartModeClassifierAppliedRule({
    effect: msg.effect,
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    source: msg.source
  });
}
function toRedactedSmartModeClassifierError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedSmartModeClassifierError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SmartModeClassifierError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_smart_mode_classifier_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/smart_mode_classifier_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_esm2();
    init_smart_mode_classifier_exec_pb();
  }
});
function toRedactedSubagentArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    subagentType: msg.subagentType,
    modelId: msg.modelId,
    prompt: createRedactedString(msg.prompt, DataClassification.CODE, "prompt", privacyMode),
    readonly: msg.readonly,
    resumeAgentId: msg.resumeAgentId,
    runInBackground: msg.runInBackground,
    continuationConfig: msg.continuationConfig !== void 0 ? toRedactedClientContinuationConfig(msg.continuationConfig, privacyMode) : void 0,
    parentConversationId: msg.parentConversationId,
    interrupt: msg.interrupt,
    mode: msg.mode,
    forkAgentId: msg.forkAgentId,
    rootParentConversationId: msg.rootParentConversationId,
    selectedContext: msg.selectedContext !== void 0 ? toRedactedSelectedContext(msg.selectedContext, privacyMode) : void 0,
    directMetaParentChildSubagent: msg.directMetaParentChildSubagent,
    environment: msg.environment,
    cloudBaseBranch: msg.cloudBaseBranch,
    modelParameters: msg.modelParameters.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode)),
    credentials: toRedactedSubagentArgs_credentials(msg.credentials, privacyMode)
  };
}
function toRedactedSubagentArgs_credentials(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "apiKeyCredentials":
      return {
        case: "apiKeyCredentials",
        value: toRedactedApiKeyCredentials(oneof.value, privacyMode)
      };
    case "azureCredentials":
      return {
        case: "azureCredentials",
        value: toRedactedAzureCredentials(oneof.value, privacyMode)
      };
    case "bedrockCredentials":
      return {
        case: "bedrockCredentials",
        value: toRedactedBedrockCredentials(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSubagentArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentArgs({
    toolCallId: msg.toolCallId,
    subagentType: msg.subagentType,
    modelId: msg.modelId,
    prompt: msg.prompt.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    readonly: msg.readonly,
    resumeAgentId: msg.resumeAgentId,
    runInBackground: msg.runInBackground,
    continuationConfig: msg.continuationConfig !== void 0 ? fromRedactedClientContinuationConfig(msg.continuationConfig, purpose, opts) : void 0,
    parentConversationId: msg.parentConversationId,
    interrupt: msg.interrupt,
    mode: msg.mode,
    forkAgentId: msg.forkAgentId,
    rootParentConversationId: msg.rootParentConversationId,
    selectedContext: msg.selectedContext !== void 0 ? fromRedactedSelectedContext(msg.selectedContext, purpose, opts) : void 0,
    directMetaParentChildSubagent: msg.directMetaParentChildSubagent,
    environment: msg.environment,
    cloudBaseBranch: msg.cloudBaseBranch,
    modelParameters: msg.modelParameters.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts)),
    credentials: fromRedactedSubagentArgs_credentials(msg.credentials, purpose, opts)
  });
}
function fromRedactedSubagentArgs_credentials(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "apiKeyCredentials":
      return {
        case: "apiKeyCredentials",
        value: fromRedactedApiKeyCredentials(oneof.value, purpose, opts)
      };
    case "azureCredentials":
      return {
        case: "azureCredentials",
        value: fromRedactedAzureCredentials(oneof.value, purpose, opts)
      };
    case "bedrockCredentials":
      return {
        case: "bedrockCredentials",
        value: fromRedactedBedrockCredentials(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedClientContinuationConfig(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    idleThreshold: msg.idleThreshold,
    maxLoops: msg.maxLoops,
    nudgeMessage: msg.nudgeMessage,
    escapeMessageTemplate: msg.escapeMessageTemplate,
    collectBackgroundChildren: msg.collectBackgroundChildren,
    childrenCompletedMessageTemplate: msg.childrenCompletedMessageTemplate,
    continuationRoundDelayMs: msg.continuationRoundDelayMs
  };
}
function fromRedactedClientContinuationConfig(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ClientContinuationConfig({
    idleThreshold: msg.idleThreshold,
    maxLoops: msg.maxLoops,
    nudgeMessage: msg.nudgeMessage,
    escapeMessageTemplate: msg.escapeMessageTemplate,
    collectBackgroundChildren: msg.collectBackgroundChildren,
    childrenCompletedMessageTemplate: msg.childrenCompletedMessageTemplate,
    continuationRoundDelayMs: msg.continuationRoundDelayMs
  });
}
function toRedactedSubagentResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSubagentResult_result(msg.result, privacyMode)
  };
}
function toRedactedSubagentResult_result(oneof, privacyMode) {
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
        value: toRedactedSubagentSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSubagentError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSubagentResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentResult({
    result: fromRedactedSubagentResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSubagentResult_result(oneof, purpose, opts) {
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
        value: fromRedactedSubagentSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSubagentError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSubagentAwaitArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId,
    timeoutMs: msg.timeoutMs
  };
}
function fromRedactedSubagentAwaitArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentAwaitArgs({
    agentId: msg.agentId,
    timeoutMs: msg.timeoutMs
  });
}
function toRedactedSubagentAwaitResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSubagentAwaitResult_result(msg.result, privacyMode)
  };
}
function toRedactedSubagentAwaitResult_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "complete":
      return {
        case: "complete",
        value: toRedactedSubagentAwaitComplete(oneof.value, privacyMode)
      };
    case "stillRunning":
      return {
        case: "stillRunning",
        value: toRedactedSubagentAwaitStillRunning(oneof.value, privacyMode)
      };
    case "notFound":
      return {
        case: "notFound",
        value: toRedactedSubagentAwaitNotFound(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSubagentAwaitError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSubagentAwaitResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentAwaitResult({
    result: fromRedactedSubagentAwaitResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSubagentAwaitResult_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "complete":
      return {
        case: "complete",
        value: fromRedactedSubagentAwaitComplete(oneof.value, purpose, opts)
      };
    case "stillRunning":
      return {
        case: "stillRunning",
        value: fromRedactedSubagentAwaitStillRunning(oneof.value, purpose, opts)
      };
    case "notFound":
      return {
        case: "notFound",
        value: fromRedactedSubagentAwaitNotFound(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSubagentAwaitError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSubagentAwaitComplete(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId,
    transcriptPath: msg.transcriptPath !== void 0 ? createRedactedString(msg.transcriptPath, DataClassification.PATH, "transcript_path", privacyMode) : void 0,
    toolCallCount: msg.toolCallCount,
    finalMessage: msg.finalMessage !== void 0 ? createRedactedString(msg.finalMessage, DataClassification.CODE, "final_message", privacyMode) : void 0
  };
}