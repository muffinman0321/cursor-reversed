function fromRedactedLsResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsResult({
    result: fromRedactedLsResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedLsResult_result(oneof, purpose, opts) {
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
        value: fromRedactedLsSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedLsError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedLsRejected(oneof.value, purpose, opts)
      };
    case "timeout":
      return {
        case: "timeout",
        value: fromRedactedLsTimeout(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedLsSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    directoryTreeRoot: msg.directoryTreeRoot !== void 0 ? toRedactedLsDirectoryTreeNode(msg.directoryTreeRoot, privacyMode) : void 0
  };
}
function fromRedactedLsSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsSuccess({
    directoryTreeRoot: msg.directoryTreeRoot !== void 0 ? fromRedactedLsDirectoryTreeNode(msg.directoryTreeRoot, purpose, opts) : void 0
  });
}
function toRedactedLsDirectoryTreeNode(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    absPath: createRedactedString(msg.absPath, DataClassification.PATH, "abs_path", privacyMode),
    childrenDirs: msg.childrenDirs.map(v2 => toRedactedLsDirectoryTreeNode(v2, privacyMode)),
    childrenFiles: msg.childrenFiles.map(v2 => toRedactedLsDirectoryTreeNode_File(v2, privacyMode)),
    childrenWereProcessed: msg.childrenWereProcessed,
    fullSubtreeExtensionCounts: new Map(Object.entries(msg.fullSubtreeExtensionCounts)),
    numFiles: msg.numFiles
  };
}
function fromRedactedLsDirectoryTreeNode(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsDirectoryTreeNode({
    absPath: msg.absPath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    childrenDirs: msg.childrenDirs.map(v2 => fromRedactedLsDirectoryTreeNode(v2, purpose, opts)),
    childrenFiles: msg.childrenFiles.map(v2 => fromRedactedLsDirectoryTreeNode_File(v2, purpose, opts)),
    childrenWereProcessed: msg.childrenWereProcessed,
    fullSubtreeExtensionCounts: Object.fromEntries(msg.fullSubtreeExtensionCounts.entries()),
    numFiles: msg.numFiles
  });
}
function toRedactedLsDirectoryTreeNode_File(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: createRedactedString(msg.name, DataClassification.PATH, "name", privacyMode),
    terminalMetadata: msg.terminalMetadata !== void 0 ? toRedactedTerminalMetadata(msg.terminalMetadata, privacyMode) : void 0
  };
}
function fromRedactedLsDirectoryTreeNode_File(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsDirectoryTreeNode_File({
    name: msg.name.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    terminalMetadata: msg.terminalMetadata !== void 0 ? fromRedactedTerminalMetadata(msg.terminalMetadata, purpose, opts) : void 0
  });
}
function toRedactedLsError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedLsError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsError({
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
function toRedactedLsRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedLsRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsRejected({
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
function toRedactedLsTimeout(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    directoryTreeRoot: msg.directoryTreeRoot !== void 0 ? toRedactedLsDirectoryTreeNode(msg.directoryTreeRoot, privacyMode) : void 0
  };
}
function fromRedactedLsTimeout(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsTimeout({
    directoryTreeRoot: msg.directoryTreeRoot !== void 0 ? fromRedactedLsDirectoryTreeNode(msg.directoryTreeRoot, purpose, opts) : void 0
  });
}
function toRedactedTerminalMetadata(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    cwd: msg.cwd !== void 0 ? createRedactedString(msg.cwd, DataClassification.PATH, "cwd", privacyMode) : void 0,
    lastCommands: msg.lastCommands.map(v2 => toRedactedTerminalMetadata_Command(v2, privacyMode)),
    lastModifiedMs: msg.lastModifiedMs,
    currentCommand: msg.currentCommand !== void 0 ? toRedactedTerminalMetadata_Command(msg.currentCommand, privacyMode) : void 0
  };
}
function fromRedactedTerminalMetadata(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TerminalMetadata({
    cwd: msg.cwd?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    lastCommands: msg.lastCommands.map(v2 => fromRedactedTerminalMetadata_Command(v2, purpose, opts)),
    lastModifiedMs: msg.lastModifiedMs,
    currentCommand: msg.currentCommand !== void 0 ? fromRedactedTerminalMetadata_Command(msg.currentCommand, purpose, opts) : void 0
  });
}
function toRedactedTerminalMetadata_Command(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    exitCode: msg.exitCode,
    timestampMs: msg.timestampMs,
    durationMs: msg.durationMs
  };
}
function fromRedactedTerminalMetadata_Command(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TerminalMetadata_Command({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    exitCode: msg.exitCode,
    timestampMs: msg.timestampMs,
    durationMs: msg.durationMs
  });
}
var init_ls_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/ls_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_ls_exec_pb();
    init_sandbox_redacted();
  }
});
function toRedactedLsToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedLsArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedLsResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedLsToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsToolCall({
    args: msg.args !== void 0 ? fromRedactedLsArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedLsResult(msg.result, purpose, opts) : void 0
  });
}
var init_ls_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/ls_tool_redacted.js"() {
    "use strict";

    init_ls_tool_pb();
    init_ls_exec_redacted();
  }
});
function toRedactedMcpToolDefinition(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: msg.name,
    providerIdentifier: msg.providerIdentifier,
    toolName: msg.toolName,
    description: createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode),
    inputSchema: msg.inputSchema?.toJson(),
    inputSchemaJson: msg.inputSchemaJson,
    outputSchemaJson: msg.outputSchemaJson,
    annotationsJson: msg.annotationsJson,
    metaJson: msg.metaJson !== void 0 ? createRedactedString(msg.metaJson, DataClassification.CODE, "meta_json", privacyMode) : void 0
  };
}
function fromRedactedMcpToolDefinition(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpToolDefinition({
    name: msg.name,
    providerIdentifier: msg.providerIdentifier,
    toolName: msg.toolName,
    description: msg.description.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    inputSchema: msg.inputSchema !== void 0 ? Value.fromJson(msg.inputSchema) : void 0,
    inputSchemaJson: msg.inputSchemaJson,
    outputSchemaJson: msg.outputSchemaJson,
    annotationsJson: msg.annotationsJson,
    metaJson: msg.metaJson?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedMcpInstructions(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    serverName: msg.serverName,
    instructions: createRedactedString(msg.instructions, DataClassification.CODE, "instructions", privacyMode),
    serverIdentifier: msg.serverIdentifier
  };
}
function fromRedactedMcpInstructions(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpInstructions({
    serverName: msg.serverName,
    instructions: msg.instructions.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    serverIdentifier: msg.serverIdentifier
  });
}
function toRedactedMcpDescriptor(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    serverName: msg.serverName,
    serverIdentifier: msg.serverIdentifier,
    folderPath: msg.folderPath !== void 0 ? createRedactedString(msg.folderPath, DataClassification.PATH, "folder_path", privacyMode) : void 0,
    serverUseInstructions: msg.serverUseInstructions !== void 0 ? createRedactedString(msg.serverUseInstructions, DataClassification.CODE, "server_use_instructions", privacyMode) : void 0,
    tools: msg.tools.map(v2 => toRedactedMcpToolDescriptor(v2, privacyMode)),
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    pluginDbId: msg.pluginDbId,
    marketplaceId: msg.marketplaceId
  };
}
function fromRedactedMcpDescriptor(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpDescriptor({
    serverName: msg.serverName,
    serverIdentifier: msg.serverIdentifier,
    folderPath: msg.folderPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    serverUseInstructions: msg.serverUseInstructions?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    tools: msg.tools.map(v2 => fromRedactedMcpToolDescriptor(v2, purpose, opts)),
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    pluginDbId: msg.pluginDbId,
    marketplaceId: msg.marketplaceId
  });
}
function toRedactedMcpToolDescriptor(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolName: msg.toolName,
    definitionPath: msg.definitionPath !== void 0 ? createRedactedString(msg.definitionPath, DataClassification.PATH, "definition_path", privacyMode) : void 0,
    description: msg.description,
    inputSchema: msg.inputSchema?.toJson(),
    inputSchemaJson: msg.inputSchemaJson,
    annotationsJson: msg.annotationsJson
  };
}
function fromRedactedMcpToolDescriptor(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpToolDescriptor({
    toolName: msg.toolName,
    definitionPath: msg.definitionPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    description: msg.description,
    inputSchema: msg.inputSchema !== void 0 ? Value.fromJson(msg.inputSchema) : void 0,
    inputSchemaJson: msg.inputSchemaJson,
    annotationsJson: msg.annotationsJson
  });
}
function toRedactedMcpFileSystemOptions(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    enabled: msg.enabled,
    workspaceProjectDir: createRedactedString(msg.workspaceProjectDir, DataClassification.PATH, "workspace_project_dir", privacyMode),
    mcpDescriptors: msg.mcpDescriptors.map(v2 => toRedactedMcpDescriptor(v2, privacyMode))
  };
}
function fromRedactedMcpFileSystemOptions(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpFileSystemOptions({
    enabled: msg.enabled,
    workspaceProjectDir: msg.workspaceProjectDir.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    mcpDescriptors: msg.mcpDescriptors.map(v2 => fromRedactedMcpDescriptor(v2, purpose, opts))
  });
}
function toRedactedMcpMetaToolOptions(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    enabled: msg.enabled,
    mcpDescriptors: msg.mcpDescriptors.map(v2 => toRedactedMcpDescriptor(v2, privacyMode))
  };
}
function fromRedactedMcpMetaToolOptions(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpMetaToolOptions({
    enabled: msg.enabled,
    mcpDescriptors: msg.mcpDescriptors.map(v2 => fromRedactedMcpDescriptor(v2, purpose, opts))
  });
}
var init_mcp_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/mcp_redacted.js"() {
    "use strict";

    init_dist12();
    init_esm2();
    init_mcp_pb();
  }
});
function toRedactedMcpAuthArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    serverIdentifier: msg.serverIdentifier,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedMcpAuthArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthArgs({
    serverIdentifier: msg.serverIdentifier,
    toolCallId: msg.toolCallId
  });
}
function toRedactedMcpAuthResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedMcpAuthResult_result(msg.result, privacyMode)
  };
}
function toRedactedMcpAuthResult_result(oneof, privacyMode) {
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
        value: toRedactedMcpAuthSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedMcpAuthError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedMcpAuthRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedMcpAuthResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthResult({
    result: fromRedactedMcpAuthResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedMcpAuthResult_result(oneof, purpose, opts) {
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
        value: fromRedactedMcpAuthSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedMcpAuthError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedMcpAuthRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedMcpAuthSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    serverIdentifier: msg.serverIdentifier
  };
}
function fromRedactedMcpAuthSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthSuccess({
    serverIdentifier: msg.serverIdentifier
  });
}
function toRedactedMcpAuthError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedMcpAuthError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedMcpAuthRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedMcpAuthRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedMcpAuthToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedMcpAuthArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedMcpAuthResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedMcpAuthToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthToolCall({
    args: msg.args !== void 0 ? fromRedactedMcpAuthArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedMcpAuthResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedMcpAuthRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedMcpAuthArgs(msg.args, privacyMode) : void 0
  };
}
function fromRedactedMcpAuthRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthRequestQuery({
    args: msg.args !== void 0 ? fromRedactedMcpAuthArgs(msg.args, purpose, opts) : void 0
  });
}
function toRedactedMcpAuthRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedMcpAuthRequestResponse_result(msg.result, privacyMode)
  };
}
function toRedactedMcpAuthRequestResponse_result(oneof, privacyMode) {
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
        value: toRedactedMcpAuthRequestResponse_Approved(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedMcpAuthRequestResponse_Rejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedMcpAuthRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthRequestResponse({
    result: fromRedactedMcpAuthRequestResponse_result(msg.result, purpose, opts)
  });
}
function fromRedactedMcpAuthRequestResponse_result(oneof, purpose, opts) {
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
        value: fromRedactedMcpAuthRequestResponse_Approved(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedMcpAuthRequestResponse_Rejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedMcpAuthRequestResponse_Approved(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedMcpAuthRequestResponse_Approved(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthRequestResponse_Approved({});
}
function toRedactedMcpAuthRequestResponse_Rejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedMcpAuthRequestResponse_Rejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpAuthRequestResponse_Rejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_mcp_auth_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/mcp_auth_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_mcp_auth_tool_pb();
  }
});
function toRedactedMcpArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: msg.name,
    args: new Map(Object.entries(msg.args).map(([k2, v2]) => [k2, v2.toJson()])),
    toolCallId: msg.toolCallId,
    providerIdentifier: msg.providerIdentifier,
    toolName: msg.toolName,
    smartModeApproval: msg.smartModeApproval !== void 0 ? toRedactedSmartModeApproval(msg.smartModeApproval, privacyMode) : void 0,
    smartModeApprovalOnly: msg.smartModeApprovalOnly,
    skipApproval: msg.skipApproval,
    serverIdentifier: msg.serverIdentifier,
    symbolicPathArguments: msg.symbolicPathArguments.map(v2 => toRedactedMcpSymbolicPathArgument(v2, privacyMode)),
    argumentsRepaired: msg.argumentsRepaired
  };
}
function fromRedactedMcpArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpArgs({
    name: msg.name,
    args: Object.fromEntries(Array.from(msg.args.entries()).map(([k2, v2]) => [k2, Value.fromJson(v2)])),
    toolCallId: msg.toolCallId,
    providerIdentifier: msg.providerIdentifier,
    toolName: msg.toolName,
    smartModeApproval: msg.smartModeApproval !== void 0 ? fromRedactedSmartModeApproval(msg.smartModeApproval, purpose, opts) : void 0,
    smartModeApprovalOnly: msg.smartModeApprovalOnly,
    skipApproval: msg.skipApproval,
    serverIdentifier: msg.serverIdentifier,
    symbolicPathArguments: msg.symbolicPathArguments.map(v2 => fromRedactedMcpSymbolicPathArgument(v2, purpose, opts)),
    argumentsRepaired: msg.argumentsRepaired
  });
}
function toRedactedMcpSymbolicPathArgument(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    sha256: msg.sha256,
    sizeBytes: msg.sizeBytes
  };
}
function fromRedactedMcpSymbolicPathArgument(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpSymbolicPathArgument({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    sha256: msg.sha256,
    sizeBytes: msg.sizeBytes
  });
}
function toRedactedMcpResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedMcpResult_result(msg.result, privacyMode)
  };
}
function toRedactedMcpResult_result(oneof, privacyMode) {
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
        value: toRedactedMcpError(oneof.value, privacyMode)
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
    case "toolNotFound":
      return {
        case: "toolNotFound",
        value: toRedactedMcpToolNotFound(oneof.value, privacyMode)
      };
    case "serverNotFound":
      return {
        case: "serverNotFound",
        value: toRedactedMcpServerNotFound(oneof.value, privacyMode)
      };
    case "approved":
      return {
        case: "approved",
        value: toRedactedMcpApproved(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedMcpResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpResult({
    result: fromRedactedMcpResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedMcpResult_result(oneof, purpose, opts) {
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
        value: fromRedactedMcpError(oneof.value, purpose, opts)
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
    case "toolNotFound":
      return {
        case: "toolNotFound",
        value: fromRedactedMcpToolNotFound(oneof.value, purpose, opts)
      };
    case "serverNotFound":
      return {
        case: "serverNotFound",
        value: fromRedactedMcpServerNotFound(oneof.value, purpose, opts)
      };
    case "approved":
      return {
        case: "approved",
        value: fromRedactedMcpApproved(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedMcpApproved(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedMcpApproved(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpApproved({});
}
function toRedactedMcpToolNotFound(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: msg.name,
    availableTools: msg.availableTools,
    recovery: msg.recovery !== void 0 ? toRedactedMcpRecovery(msg.recovery, privacyMode) : void 0
  };
}
function fromRedactedMcpToolNotFound(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpToolNotFound({
    name: msg.name,
    availableTools: msg.availableTools,
    recovery: msg.recovery !== void 0 ? fromRedactedMcpRecovery(msg.recovery, purpose, opts) : void 0
  });
}
function toRedactedMcpServerNotFound(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: msg.name,
    availableServers: msg.availableServers
  };
}
function fromRedactedMcpServerNotFound(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpServerNotFound({
    name: msg.name,
    availableServers: msg.availableServers
  });
}
function toRedactedMcpTextContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    outputLocation: msg.outputLocation !== void 0 ? toRedactedOutputLocation(msg.outputLocation, privacyMode) : void 0
  };
}
function fromRedactedMcpTextContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpTextContent({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputLocation: msg.outputLocation !== void 0 ? fromRedactedOutputLocation(msg.outputLocation, purpose, opts) : void 0
  });
}
function toRedactedMcpImageContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    data: createRedactedBytes(msg.data, DataClassification.CODE, "data", privacyMode),
    mimeType: msg.mimeType
  };
}
function fromRedactedMcpImageContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpImageContent({
    data: msg.data.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    mimeType: msg.mimeType
  });
}
function toRedactedMcpToolResultContentItem(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: toRedactedMcpToolResultContentItem_content(msg.content, privacyMode)
  };
}
function toRedactedMcpToolResultContentItem_content(oneof, privacyMode) {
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
        value: toRedactedMcpTextContent(oneof.value, privacyMode)
      };
    case "image":
      return {
        case: "image",
        value: toRedactedMcpImageContent(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedMcpToolResultContentItem(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpToolResultContentItem({
    content: fromRedactedMcpToolResultContentItem_content(msg.content, purpose, opts)
  });
}
function fromRedactedMcpToolResultContentItem_content(oneof, purpose, opts) {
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
        value: fromRedactedMcpTextContent(oneof.value, purpose, opts)
      };
    case "image":
      return {
        case: "image",
        value: fromRedactedMcpImageContent(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSystemReminder(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    body: createRedactedString(msg.body, DataClassification.CODE, "body", privacyMode)
  };
}
function fromRedactedSystemReminder(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SystemReminder({
    body: msg.body.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedMcpSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: msg.content.map(v2 => toRedactedMcpToolResultContentItem(v2, privacyMode)),
    isError: msg.isError,
    structuredContent: msg.structuredContent?.toJson(),
    systemReminders: msg.systemReminders.map(v2 => toRedactedSystemReminder(v2, privacyMode))
  };
}
function fromRedactedMcpSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpSuccess({
    content: msg.content.map(v2 => fromRedactedMcpToolResultContentItem(v2, purpose, opts)),
    isError: msg.isError,
    structuredContent: msg.structuredContent !== void 0 ? Struct.fromJson(msg.structuredContent) : void 0,
    systemReminders: msg.systemReminders.map(v2 => fromRedactedSystemReminder(v2, purpose, opts))
  });
}
function toRedactedMcpError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    needsAuth: msg.needsAuth,
    recovery: msg.recovery !== void 0 ? toRedactedMcpRecovery(msg.recovery, privacyMode) : void 0,
    httpStatus: msg.httpStatus,
    retryAfterMs: msg.retryAfterMs,
    notDialed: msg.notDialed
  };
}
function fromRedactedMcpError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    needsAuth: msg.needsAuth,
    recovery: msg.recovery !== void 0 ? fromRedactedMcpRecovery(msg.recovery, purpose, opts) : void 0,
    httpStatus: msg.httpStatus,
    retryAfterMs: msg.retryAfterMs,
    notDialed: msg.notDialed
  });
}
function toRedactedMcpRecovery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    outcome: msg.outcome,
    freshInputSchemaJson: msg.freshInputSchemaJson !== void 0 ? createRedactedString(msg.freshInputSchemaJson, DataClassification.CODE, "fresh_input_schema_json", privacyMode) : void 0,
    availableTools: msg.availableTools
  };
}
function fromRedactedMcpRecovery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new McpRecovery({
    outcome: msg.outcome,
    freshInputSchemaJson: msg.freshInputSchemaJson?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    availableTools: msg.availableTools
  });
}