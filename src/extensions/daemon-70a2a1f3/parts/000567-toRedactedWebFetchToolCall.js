function toRedactedWebFetchToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedWebFetchArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedWebFetchResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedWebFetchToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchToolCall({
    args: msg.args !== void 0 ? fromRedactedWebFetchArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedWebFetchResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedWebFetchRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedWebFetchArgs(msg.args, privacyMode) : void 0,
    skipApproval: msg.skipApproval,
    smartModeApproval: msg.smartModeApproval !== void 0 ? toRedactedSmartModeApproval(msg.smartModeApproval, privacyMode) : void 0
  };
}
function fromRedactedWebFetchRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchRequestQuery({
    args: msg.args !== void 0 ? fromRedactedWebFetchArgs(msg.args, purpose, opts) : void 0,
    skipApproval: msg.skipApproval,
    smartModeApproval: msg.smartModeApproval !== void 0 ? fromRedactedSmartModeApproval(msg.smartModeApproval, purpose, opts) : void 0
  });
}
function toRedactedWebFetchRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedWebFetchRequestResponse_result(msg.result, privacyMode)
  };
}
function toRedactedWebFetchRequestResponse_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "approved":
      return {
        case: "approved",
        value: toRedactedWebFetchRequestResponse_Approved(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedWebFetchRequestResponse_Rejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedWebFetchRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchRequestResponse({
    result: fromRedactedWebFetchRequestResponse_result(msg.result, purpose, opts)
  });
}
function fromRedactedWebFetchRequestResponse_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "approved":
      return {
        case: "approved",
        value: fromRedactedWebFetchRequestResponse_Approved(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedWebFetchRequestResponse_Rejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedWebFetchRequestResponse_Approved(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedWebFetchRequestResponse_Approved(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchRequestResponse_Approved({});
}
function toRedactedWebFetchRequestResponse_Rejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedWebFetchRequestResponse_Rejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchRequestResponse_Rejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_web_fetch_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/web_fetch_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_web_fetch_tool_pb();
    init_utils_redacted();
  }
});
function toRedactedWebSearchArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    searchTerm: createRedactedString(msg.searchTerm, DataClassification.CODE, "search_term", privacyMode),
    toolCallId: msg.toolCallId
  };
}
function fromRedactedWebSearchArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchArgs({
    searchTerm: msg.searchTerm.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedWebSearchResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedWebSearchResult_result(msg.result, privacyMode)
  };
}
function toRedactedWebSearchResult_result(oneof, privacyMode) {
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
        value: toRedactedWebSearchSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedWebSearchError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedWebSearchRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedWebSearchResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchResult({
    result: fromRedactedWebSearchResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedWebSearchResult_result(oneof, purpose, opts) {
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
        value: fromRedactedWebSearchSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedWebSearchError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedWebSearchRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedWebSearchSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    references: msg.references.map(v2 => toRedactedWebSearchReference(v2, privacyMode))
  };
}
function fromRedactedWebSearchSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchSuccess({
    references: msg.references.map(v2 => fromRedactedWebSearchReference(v2, purpose, opts))
  });
}
function toRedactedWebSearchError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedWebSearchError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWebSearchRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedWebSearchRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWebSearchReference(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode),
    url: msg.url,
    chunk: createRedactedString(msg.chunk, DataClassification.CODE, "chunk", privacyMode)
  };
}
function fromRedactedWebSearchReference(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchReference({
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    url: msg.url,
    chunk: msg.chunk.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWebSearchToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedWebSearchArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedWebSearchResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedWebSearchToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchToolCall({
    args: msg.args !== void 0 ? fromRedactedWebSearchArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedWebSearchResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedWebSearchRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedWebSearchArgs(msg.args, privacyMode) : void 0
  };
}
function fromRedactedWebSearchRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchRequestQuery({
    args: msg.args !== void 0 ? fromRedactedWebSearchArgs(msg.args, purpose, opts) : void 0
  });
}
function toRedactedWebSearchRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedWebSearchRequestResponse_result(msg.result, privacyMode)
  };
}
function toRedactedWebSearchRequestResponse_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "approved":
      return {
        case: "approved",
        value: toRedactedWebSearchRequestResponse_Approved(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedWebSearchRequestResponse_Rejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedWebSearchRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchRequestResponse({
    result: fromRedactedWebSearchRequestResponse_result(msg.result, purpose, opts)
  });
}
function fromRedactedWebSearchRequestResponse_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "approved":
      return {
        case: "approved",
        value: fromRedactedWebSearchRequestResponse_Approved(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedWebSearchRequestResponse_Rejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedWebSearchRequestResponse_Approved(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedWebSearchRequestResponse_Approved(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchRequestResponse_Approved({});
}
function toRedactedWebSearchRequestResponse_Rejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedWebSearchRequestResponse_Rejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebSearchRequestResponse_Rejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_web_search_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/web_search_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_web_search_tool_pb();
  }
});
function toRedactedBackgroundShellSpawnArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    workingDirectory: createRedactedString(msg.workingDirectory, DataClassification.PATH, "working_directory", privacyMode),
    toolCallId: msg.toolCallId,
    parsingResult: msg.parsingResult !== void 0 ? toRedactedShellCommandParsingResult(msg.parsingResult, privacyMode) : void 0,
    sandboxPolicy: msg.sandboxPolicy !== void 0 ? toRedactedSandboxPolicy(msg.sandboxPolicy, privacyMode) : void 0,
    enableWriteShellStdinTool: msg.enableWriteShellStdinTool,
    description: msg.description !== void 0 ? createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode) : void 0,
    classifierResult: msg.classifierResult !== void 0 ? toRedactedCommandClassifierResult(msg.classifierResult, privacyMode) : void 0,
    outputNotification: msg.outputNotification !== void 0 ? toRedactedShellOutputNotificationConfig(msg.outputNotification, privacyMode) : void 0,
    smartModeApproval: msg.smartModeApproval !== void 0 ? toRedactedSmartModeApproval(msg.smartModeApproval, privacyMode) : void 0,
    hookApprovalRequirement: msg.hookApprovalRequirement !== void 0 ? toRedactedShellHookApprovalRequirement(msg.hookApprovalRequirement, privacyMode) : void 0,
    skipApproval: msg.skipApproval,
    conversationId: msg.conversationId,
    adminCommandDenylist: msg.adminCommandDenylist.map(v2 => createRedactedString(v2, DataClassification.CODE, "admin_command_denylist", privacyMode)),
    requestId: msg.requestId,
    suppressStdinLogging: msg.suppressStdinLogging,
    secretScopeId: msg.secretScopeId
  };
}
function fromRedactedBackgroundShellSpawnArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BackgroundShellSpawnArgs({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    workingDirectory: msg.workingDirectory.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId,
    parsingResult: msg.parsingResult !== void 0 ? fromRedactedShellCommandParsingResult(msg.parsingResult, purpose, opts) : void 0,
    sandboxPolicy: msg.sandboxPolicy !== void 0 ? fromRedactedSandboxPolicy(msg.sandboxPolicy, purpose, opts) : void 0,
    enableWriteShellStdinTool: msg.enableWriteShellStdinTool,
    description: msg.description?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    classifierResult: msg.classifierResult !== void 0 ? fromRedactedCommandClassifierResult(msg.classifierResult, purpose, opts) : void 0,
    outputNotification: msg.outputNotification !== void 0 ? fromRedactedShellOutputNotificationConfig(msg.outputNotification, purpose, opts) : void 0,
    smartModeApproval: msg.smartModeApproval !== void 0 ? fromRedactedSmartModeApproval(msg.smartModeApproval, purpose, opts) : void 0,
    hookApprovalRequirement: msg.hookApprovalRequirement !== void 0 ? fromRedactedShellHookApprovalRequirement(msg.hookApprovalRequirement, purpose, opts) : void 0,
    skipApproval: msg.skipApproval,
    conversationId: msg.conversationId,
    adminCommandDenylist: msg.adminCommandDenylist.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    requestId: msg.requestId,
    suppressStdinLogging: msg.suppressStdinLogging,
    secretScopeId: msg.secretScopeId
  });
}
function toRedactedBackgroundShellSpawnResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedBackgroundShellSpawnResult_result(msg.result, privacyMode)
  };
}
function toRedactedBackgroundShellSpawnResult_result(oneof, privacyMode) {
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
        value: toRedactedBackgroundShellSpawnSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedBackgroundShellSpawnError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedShellRejected(oneof.value, privacyMode)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: toRedactedShellPermissionDenied(oneof.value, privacyMode)
      };
    case "sandboxUnsupported":
      return {
        case: "sandboxUnsupported",
        value: toRedactedShellSandboxUnsupported(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedBackgroundShellSpawnResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BackgroundShellSpawnResult({
    result: fromRedactedBackgroundShellSpawnResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedBackgroundShellSpawnResult_result(oneof, purpose, opts) {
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
        value: fromRedactedBackgroundShellSpawnSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedBackgroundShellSpawnError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedShellRejected(oneof.value, purpose, opts)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: fromRedactedShellPermissionDenied(oneof.value, purpose, opts)
      };
    case "sandboxUnsupported":
      return {
        case: "sandboxUnsupported",
        value: fromRedactedShellSandboxUnsupported(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedBackgroundShellSpawnSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    shellId: msg.shellId,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    workingDirectory: createRedactedString(msg.workingDirectory, DataClassification.PATH, "working_directory", privacyMode),
    pid: msg.pid
  };
}
function fromRedactedBackgroundShellSpawnSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BackgroundShellSpawnSuccess({
    shellId: msg.shellId,
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    workingDirectory: msg.workingDirectory.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    pid: msg.pid
  });
}
function toRedactedBackgroundShellSpawnError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    workingDirectory: createRedactedString(msg.workingDirectory, DataClassification.PATH, "working_directory", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedBackgroundShellSpawnError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BackgroundShellSpawnError({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    workingDirectory: msg.workingDirectory.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWriteShellStdinArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    shellId: msg.shellId,
    chars: createRedactedString(msg.chars, DataClassification.CODE, "chars", privacyMode)
  };
}
function fromRedactedWriteShellStdinArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteShellStdinArgs({
    shellId: msg.shellId,
    chars: msg.chars.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWriteShellStdinResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedWriteShellStdinResult_result(msg.result, privacyMode)
  };
}
function toRedactedWriteShellStdinResult_result(oneof, privacyMode) {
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
        value: toRedactedWriteShellStdinSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedWriteShellStdinError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedWriteShellStdinResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteShellStdinResult({
    result: fromRedactedWriteShellStdinResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedWriteShellStdinResult_result(oneof, purpose, opts) {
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
        value: fromRedactedWriteShellStdinSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedWriteShellStdinError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedWriteShellStdinSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    shellId: msg.shellId,
    terminalFileLengthBeforeInputWritten: msg.terminalFileLengthBeforeInputWritten
  };
}
function fromRedactedWriteShellStdinSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteShellStdinSuccess({
    shellId: msg.shellId,
    terminalFileLengthBeforeInputWritten: msg.terminalFileLengthBeforeInputWritten
  });
}
function toRedactedWriteShellStdinError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedWriteShellStdinError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteShellStdinError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_background_shell_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/background_shell_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_background_shell_exec_pb();
    init_shell_exec_redacted();
    init_sandbox_redacted();
    init_utils_redacted();
  }
});
function toRedactedWriteShellStdinToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedWriteShellStdinArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedWriteShellStdinResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedWriteShellStdinToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteShellStdinToolCall({
    args: msg.args !== void 0 ? fromRedactedWriteShellStdinArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedWriteShellStdinResult(msg.result, purpose, opts) : void 0
  });
}
var init_write_shell_stdin_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/write_shell_stdin_tool_redacted.js"() {
    "use strict";

    init_write_shell_stdin_tool_pb();
    init_background_shell_exec_redacted();
  }
});
function toRedactedXSearchArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    query: createRedactedString(msg.query, DataClassification.CODE, "query", privacyMode),
    fromDate: msg.fromDate,
    toDate: msg.toDate,
    allowedXHandles: msg.allowedXHandles.map(v2 => createRedactedString(v2, DataClassification.CODE, "allowed_x_handles", privacyMode)),
    excludedXHandles: msg.excludedXHandles.map(v2 => createRedactedString(v2, DataClassification.CODE, "excluded_x_handles", privacyMode))
  };
}
function fromRedactedXSearchArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new XSearchArgs({
    query: msg.query.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    fromDate: msg.fromDate,
    toDate: msg.toDate,
    allowedXHandles: msg.allowedXHandles.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    excludedXHandles: msg.excludedXHandles.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }))
  });
}
function toRedactedXSearchResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedXSearchResult_result(msg.result, privacyMode)
  };
}
function toRedactedXSearchResult_result(oneof, privacyMode) {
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
        value: toRedactedXSearchSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedXSearchError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedXSearchRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedXSearchResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new XSearchResult({
    result: fromRedactedXSearchResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedXSearchResult_result(oneof, purpose, opts) {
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
        value: fromRedactedXSearchSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedXSearchError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedXSearchRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedXSearchSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    answer: createRedactedString(msg.answer, DataClassification.CODE, "answer", privacyMode),
    citations: msg.citations.map(v2 => toRedactedXSearchCitation(v2, privacyMode))
  };
}
function fromRedactedXSearchSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new XSearchSuccess({
    answer: msg.answer.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    citations: msg.citations.map(v2 => fromRedactedXSearchCitation(v2, purpose, opts))
  });
}
function toRedactedXSearchCitation(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: msg.url,
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode)
  };
}
function fromRedactedXSearchCitation(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new XSearchCitation({
    url: msg.url,
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedXSearchError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedXSearchError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new XSearchError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedXSearchRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedXSearchRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new XSearchRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedXSearchToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedXSearchArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedXSearchResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedXSearchToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new XSearchToolCall({
    args: msg.args !== void 0 ? fromRedactedXSearchArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedXSearchResult(msg.result, purpose, opts) : void 0
  });
}
var init_x_search_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/x_search_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_x_search_tool_pb();
  }
});
function toRedactedTaskArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    description: createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode),
    prompt: createRedactedString(msg.prompt, DataClassification.CODE, "prompt", privacyMode),
    subagentType: msg.subagentType !== void 0 ? toRedactedSubagentType(msg.subagentType, privacyMode) : void 0,
    model: msg.model,
    resume: msg.resume,
    agentId: msg.agentId,
    attachments: msg.attachments.map(v2 => createRedactedString(v2, DataClassification.PATH, "attachments", privacyMode)),
    mode: msg.mode,
    respondingToMessageIds: msg.respondingToMessageIds,
    environment: msg.environment,
    machine: msg.machine !== void 0 ? toRedactedTargetMachine(msg.machine, privacyMode) : void 0
  };
}
function fromRedactedTaskArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TaskArgs({
    description: msg.description.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    prompt: msg.prompt.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    subagentType: msg.subagentType !== void 0 ? fromRedactedSubagentType(msg.subagentType, purpose, opts) : void 0,
    model: msg.model,
    resume: msg.resume,
    agentId: msg.agentId,
    attachments: msg.attachments.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    mode: msg.mode,
    respondingToMessageIds: msg.respondingToMessageIds,
    environment: msg.environment,
    machine: msg.machine !== void 0 ? fromRedactedTargetMachine(msg.machine, purpose, opts) : void 0
  });
}
function toRedactedTargetMachine(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    machine: toRedactedTargetMachine_machine(msg.machine, privacyMode)
  };
}
function toRedactedTargetMachine_machine(oneof, privacyMode) {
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
        value: toRedactedSameMachineTarget(oneof.value, privacyMode)
      };
    case "newCloudVm":
      return {
        case: "newCloudVm",
        value: toRedactedNewCloudVmTarget(oneof.value, privacyMode)
      };
    case "selfHostedWorker":
      return {
        case: "selfHostedWorker",
        value: toRedactedSelfHostedWorkerTarget(oneof.value, privacyMode)
      };
    case "selfHostedPool":
      return {
        case: "selfHostedPool",
        value: toRedactedSelfHostedPoolTarget(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}