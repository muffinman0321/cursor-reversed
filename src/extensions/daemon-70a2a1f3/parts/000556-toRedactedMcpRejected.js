function toRedactedMcpRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode),
    isReadonly: msg.isReadonly
  };
}
function fromRedactedMcpRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isReadonly: msg.isReadonly
  });
}
function toRedactedMcpPermissionDenied(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    isReadonly: msg.isReadonly
  };
}
function fromRedactedMcpPermissionDenied(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpPermissionDenied({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isReadonly: msg.isReadonly
  });
}
function toRedactedMcpStateExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    serverIdentifiers: msg.serverIdentifiers,
    kickOnly: msg.kickOnly,
    refreshPolicy: msg.refreshPolicy
  };
}
function fromRedactedMcpStateExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpStateExecArgs({
    serverIdentifiers: msg.serverIdentifiers,
    kickOnly: msg.kickOnly,
    refreshPolicy: msg.refreshPolicy
  });
}
function toRedactedMcpStateExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedMcpStateExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedMcpStateExecResult_result(oneof, privacyMode) {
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
        value: toRedactedMcpStateSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedMcpStateError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedMcpStateRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedMcpStateExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpStateExecResult({
    result: fromRedactedMcpStateExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedMcpStateExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedMcpStateSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedMcpStateError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedMcpStateRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedMcpStateServer(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    serverName: msg.serverName,
    serverIdentifier: msg.serverIdentifier,
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    tools: msg.tools.map(v2 => toRedactedMcpToolDefinition(v2, privacyMode)),
    instructions: msg.instructions.map(v2 => toRedactedMcpInstructions(v2, privacyMode)),
    status: msg.status,
    errorMessage: msg.errorMessage !== void 0 ? createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode) : void 0,
    pendingSignIn: msg.pendingSignIn
  };
}
function fromRedactedMcpStateServer(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpStateServer({
    serverName: msg.serverName,
    serverIdentifier: msg.serverIdentifier,
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    tools: msg.tools.map(v2 => fromRedactedMcpToolDefinition(v2, purpose, opts)),
    instructions: msg.instructions.map(v2 => fromRedactedMcpInstructions(v2, purpose, opts)),
    status: msg.status,
    errorMessage: msg.errorMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    pendingSignIn: msg.pendingSignIn
  });
}
function toRedactedMcpStateSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    servers: msg.servers.map(v2 => toRedactedMcpStateServer(v2, privacyMode))
  };
}
function fromRedactedMcpStateSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpStateSuccess({
    servers: msg.servers.map(v2 => fromRedactedMcpStateServer(v2, purpose, opts))
  });
}
function toRedactedMcpStateError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedMcpStateError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpStateError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedMcpStateRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedMcpStateRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpStateRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedListMcpResourcesExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    server: msg.server
  };
}
function fromRedactedListMcpResourcesExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListMcpResourcesExecArgs({
    server: msg.server
  });
}
function toRedactedListMcpResourcesExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedListMcpResourcesExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedListMcpResourcesExecResult_result(oneof, privacyMode) {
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
        value: toRedactedListMcpResourcesSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedListMcpResourcesError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedListMcpResourcesRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedListMcpResourcesExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListMcpResourcesExecResult({
    result: fromRedactedListMcpResourcesExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedListMcpResourcesExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedListMcpResourcesSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedListMcpResourcesError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedListMcpResourcesRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedListMcpResourcesExecResult_McpResource(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uri: createRedactedString(msg.uri, DataClassification.PATH, "uri", privacyMode),
    name: msg.name,
    description: msg.description !== void 0 ? createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode) : void 0,
    mimeType: msg.mimeType,
    server: msg.server,
    annotations: new Map(Object.entries(msg.annotations).map(([k2, v2]) => [k2, createRedactedString(v2, DataClassification.CODE, "annotations", privacyMode)]))
  };
}
function fromRedactedListMcpResourcesExecResult_McpResource(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListMcpResourcesExecResult_McpResource({
    uri: msg.uri.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    name: msg.name,
    description: msg.description?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    mimeType: msg.mimeType,
    server: msg.server,
    annotations: Object.fromEntries(Array.from(msg.annotations.entries()).map(([k2, v2]) => [k2, v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })]))
  });
}
function toRedactedListMcpResourcesSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    resources: msg.resources.map(v2 => toRedactedListMcpResourcesExecResult_McpResource(v2, privacyMode))
  };
}
function fromRedactedListMcpResourcesSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListMcpResourcesSuccess({
    resources: msg.resources.map(v2 => fromRedactedListMcpResourcesExecResult_McpResource(v2, purpose, opts))
  });
}
function toRedactedListMcpResourcesError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedListMcpResourcesError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListMcpResourcesError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedListMcpResourcesRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedListMcpResourcesRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListMcpResourcesRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadMcpResourceExecArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    server: msg.server,
    uri: createRedactedString(msg.uri, DataClassification.PATH, "uri", privacyMode),
    downloadPath: msg.downloadPath !== void 0 ? createRedactedString(msg.downloadPath, DataClassification.PATH, "download_path", privacyMode) : void 0,
    toolCallId: msg.toolCallId,
    smartModeApproval: msg.smartModeApproval !== void 0 ? toRedactedSmartModeApproval(msg.smartModeApproval, privacyMode) : void 0
  };
}
function fromRedactedReadMcpResourceExecArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadMcpResourceExecArgs({
    server: msg.server,
    uri: msg.uri.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    downloadPath: msg.downloadPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId,
    smartModeApproval: msg.smartModeApproval !== void 0 ? fromRedactedSmartModeApproval(msg.smartModeApproval, purpose, opts) : void 0
  });
}
function toRedactedReadMcpResourceExecResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReadMcpResourceExecResult_result(msg.result, privacyMode)
  };
}
function toRedactedReadMcpResourceExecResult_result(oneof, privacyMode) {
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
        value: toRedactedReadMcpResourceSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedReadMcpResourceError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedReadMcpResourceRejected(oneof.value, privacyMode)
      };
    case "notFound":
      return {
        case: "notFound",
        value: toRedactedReadMcpResourceNotFound(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadMcpResourceExecResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadMcpResourceExecResult({
    result: fromRedactedReadMcpResourceExecResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReadMcpResourceExecResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReadMcpResourceSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedReadMcpResourceError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedReadMcpResourceRejected(oneof.value, purpose, opts)
      };
    case "notFound":
      return {
        case: "notFound",
        value: fromRedactedReadMcpResourceNotFound(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReadMcpResourceSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uri: createRedactedString(msg.uri, DataClassification.PATH, "uri", privacyMode),
    name: msg.name,
    description: msg.description !== void 0 ? createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode) : void 0,
    mimeType: msg.mimeType,
    annotations: new Map(Object.entries(msg.annotations).map(([k2, v2]) => [k2, createRedactedString(v2, DataClassification.CODE, "annotations", privacyMode)])),
    downloadPath: msg.downloadPath !== void 0 ? createRedactedString(msg.downloadPath, DataClassification.PATH, "download_path", privacyMode) : void 0,
    outputLocation: msg.outputLocation !== void 0 ? toRedactedOutputLocation(msg.outputLocation, privacyMode) : void 0,
    metaJson: msg.metaJson !== void 0 ? createRedactedString(msg.metaJson, DataClassification.CODE, "meta_json", privacyMode) : void 0,
    content: toRedactedReadMcpResourceSuccess_content(msg.content, privacyMode)
  };
}
function toRedactedReadMcpResourceSuccess_content(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "text":
      return {
        case: "text",
        value: createRedactedString(oneof.value, DataClassification.CODE, "text", privacyMode)
      };
    case "blob":
      return {
        case: "blob",
        value: createRedactedBytes(oneof.value, DataClassification.CODE, "blob", privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadMcpResourceSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadMcpResourceSuccess({
    uri: msg.uri.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    name: msg.name,
    description: msg.description?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    mimeType: msg.mimeType,
    annotations: Object.fromEntries(Array.from(msg.annotations.entries()).map(([k2, v2]) => [k2, v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })])),
    downloadPath: msg.downloadPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputLocation: msg.outputLocation !== void 0 ? fromRedactedOutputLocation(msg.outputLocation, purpose, opts) : void 0,
    metaJson: msg.metaJson?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    content: fromRedactedReadMcpResourceSuccess_content(msg.content, purpose, opts)
  });
}
function fromRedactedReadMcpResourceSuccess_content(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "text":
      return {
        case: "text",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "blob":
      return {
        case: "blob",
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
function toRedactedReadMcpResourceError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uri: createRedactedString(msg.uri, DataClassification.PATH, "uri", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedReadMcpResourceError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadMcpResourceError({
    uri: msg.uri.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadMcpResourceRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uri: createRedactedString(msg.uri, DataClassification.PATH, "uri", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedReadMcpResourceRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadMcpResourceRejected({
    uri: msg.uri.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadMcpResourceNotFound(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uri: createRedactedString(msg.uri, DataClassification.PATH, "uri", privacyMode)
  };
}
function fromRedactedReadMcpResourceNotFound(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadMcpResourceNotFound({
    uri: msg.uri.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_mcp_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/mcp_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_esm2();
    init_mcp_exec_pb();
    init_utils_redacted();
    init_mcp_redacted();
  }
});
function toRedactedListMcpResourcesToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedListMcpResourcesExecArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedListMcpResourcesExecResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedListMcpResourcesToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListMcpResourcesToolCall({
    args: msg.args !== void 0 ? fromRedactedListMcpResourcesExecArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedListMcpResourcesExecResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedReadMcpResourceToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReadMcpResourceExecArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReadMcpResourceExecResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedReadMcpResourceToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadMcpResourceToolCall({
    args: msg.args !== void 0 ? fromRedactedReadMcpResourceExecArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReadMcpResourceExecResult(msg.result, purpose, opts) : void 0
  });
}
var init_mcp_resource_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/mcp_resource_tool_redacted.js"() {
    "use strict";

    init_mcp_resource_tool_pb();
    init_mcp_exec_redacted();
  }
});
function toRedactedMcpToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    readToolDefReminder: createRedactedString(msg.readToolDefReminder, DataClassification.CODE, "read_tool_def_reminder", privacyMode),
    systemReminders: msg.systemReminders.map(v2 => toRedactedSystemReminder(v2, privacyMode))
  };
}
function fromRedactedMcpToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpToolError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    readToolDefReminder: msg.readToolDefReminder.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    systemReminders: msg.systemReminders.map(v2 => fromRedactedSystemReminder(v2, purpose, opts))
  });
}
function toRedactedMcpToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedMcpToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedMcpToolResult_result(oneof, privacyMode) {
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
        value: toRedactedMcpSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedMcpToolError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedMcpRejected(oneof.value, privacyMode)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: toRedactedMcpPermissionDenied(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedMcpToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpToolResult({
    result: fromRedactedMcpToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedMcpToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedMcpSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedMcpToolError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedMcpRejected(oneof.value, purpose, opts)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: fromRedactedMcpPermissionDenied(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedMcpToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedMcpArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedMcpToolResult(msg.result, privacyMode) : void 0,
    description: msg.description
  };
}
function fromRedactedMcpToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpToolCall({
    args: msg.args !== void 0 ? fromRedactedMcpArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedMcpToolResult(msg.result, purpose, opts) : void 0,
    description: msg.description
  });
}
var init_mcp_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/mcp_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_mcp_tool_pb();
    init_mcp_exec_redacted();
  }
});
function toRedactedPiTruncation(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    truncated: msg.truncated,
    truncatedBy: msg.truncatedBy,
    totalLines: msg.totalLines,
    outputLines: msg.outputLines,
    outputBytes: msg.outputBytes,
    maxLines: msg.maxLines,
    maxBytes: msg.maxBytes,
    firstLineExceedsLimit: msg.firstLineExceedsLimit,
    lastLinePartial: msg.lastLinePartial
  };
}
function fromRedactedPiTruncation(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiTruncation({
    truncated: msg.truncated,
    truncatedBy: msg.truncatedBy,
    totalLines: msg.totalLines,
    outputLines: msg.outputLines,
    outputBytes: msg.outputBytes,
    maxLines: msg.maxLines,
    maxBytes: msg.maxBytes,
    firstLineExceedsLimit: msg.firstLineExceedsLimit,
    lastLinePartial: msg.lastLinePartial
  });
}
var init_pi_common_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_common_redacted.js"() {
    "use strict";

    init_pi_common_pb();
  }
});
function toRedactedPiBashToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPiBashToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedPiBashToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedPiBashToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashToolCall({
    args: msg.args !== void 0 ? fromRedactedPiBashToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedPiBashToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPiBashToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    timeout: msg.timeout
  };
}
function fromRedactedPiBashToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashToolArgs({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    timeout: msg.timeout
  });
}
function toRedactedPiBashToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiBashToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiBashToolResult_result(oneof, privacyMode) {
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
        value: toRedactedPiBashToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiBashToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiBashToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashToolResult({
    result: fromRedactedPiBashToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiBashToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiBashToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiBashToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiBashToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    fullOutputPath: msg.fullOutputPath !== void 0 ? createRedactedString(msg.fullOutputPath, DataClassification.PATH, "full_output_path", privacyMode) : void 0
  };
}
function fromRedactedPiBashToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashToolSuccess({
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
function toRedactedPiBashToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    fullOutputPath: msg.fullOutputPath !== void 0 ? createRedactedString(msg.fullOutputPath, DataClassification.PATH, "full_output_path", privacyMode) : void 0
  };
}
function fromRedactedPiBashToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiBashToolError({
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
var init_pi_bash_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_bash_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_bash_tool_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiEditReplacement(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    oldText: createRedactedString(msg.oldText, DataClassification.CODE, "old_text", privacyMode),
    newText: createRedactedString(msg.newText, DataClassification.CODE, "new_text", privacyMode)
  };
}
function fromRedactedPiEditReplacement(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditReplacement({
    oldText: msg.oldText.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    newText: msg.newText.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiEditToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPiEditToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedPiEditToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedPiEditToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditToolCall({
    args: msg.args !== void 0 ? fromRedactedPiEditToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedPiEditToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPiEditToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    edits: msg.edits.map(v2 => toRedactedPiEditReplacement(v2, privacyMode))
  };
}
function fromRedactedPiEditToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditToolArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    edits: msg.edits.map(v2 => fromRedactedPiEditReplacement(v2, purpose, opts))
  });
}