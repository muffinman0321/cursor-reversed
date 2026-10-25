function fromRedactedGetPrCodeTourError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetPrCodeTourError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGetPrCodeTourResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedGetPrCodeTourResult_result(msg.result, privacyMode)
  };
}
function toRedactedGetPrCodeTourResult_result(oneof, privacyMode) {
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
        value: toRedactedGetPrCodeTourSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedGetPrCodeTourError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedGetPrCodeTourResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetPrCodeTourResult({
    result: fromRedactedGetPrCodeTourResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedGetPrCodeTourResult_result(oneof, purpose, opts) {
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
        value: fromRedactedGetPrCodeTourSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedGetPrCodeTourError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedGetPrCodeTourToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedGetPrCodeTourArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedGetPrCodeTourResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedGetPrCodeTourToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetPrCodeTourToolCall({
    args: msg.args !== void 0 ? fromRedactedGetPrCodeTourArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedGetPrCodeTourResult(msg.result, purpose, opts) : void 0
  });
}
var init_get_pr_code_tour_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/get_pr_code_tour_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_get_pr_code_tour_tool_pb();
  }
});
function toRedactedGlobToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    targetDirectory: msg.targetDirectory !== void 0 ? createRedactedString(msg.targetDirectory, DataClassification.PATH, "target_directory", privacyMode) : void 0,
    globPattern: createRedactedString(msg.globPattern, DataClassification.PATH, "glob_pattern", privacyMode)
  };
}
function fromRedactedGlobToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GlobToolArgs({
    targetDirectory: msg.targetDirectory?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    globPattern: msg.globPattern.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGlobToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedGlobToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedGlobToolResult_result(oneof, privacyMode) {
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
        value: toRedactedGlobToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedGlobToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedGlobToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GlobToolResult({
    result: fromRedactedGlobToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedGlobToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedGlobToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedGlobToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedGlobToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedGlobToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GlobToolError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGlobToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    pattern: createRedactedString(msg.pattern, DataClassification.PATH, "pattern", privacyMode),
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    files: msg.files.map(v2 => createRedactedString(v2, DataClassification.PATH, "files", privacyMode)),
    totalFiles: msg.totalFiles,
    clientTruncated: msg.clientTruncated,
    ripgrepTruncated: msg.ripgrepTruncated
  };
}
function fromRedactedGlobToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GlobToolSuccess({
    pattern: msg.pattern.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    files: msg.files.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    totalFiles: msg.totalFiles,
    clientTruncated: msg.clientTruncated,
    ripgrepTruncated: msg.ripgrepTruncated
  });
}
function toRedactedGlobToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedGlobToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedGlobToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedGlobToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GlobToolCall({
    args: msg.args !== void 0 ? fromRedactedGlobToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedGlobToolResult(msg.result, purpose, opts) : void 0
  });
}
var init_glob_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/glob_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_glob_tool_pb();
  }
});
function toRedactedCreateGoalArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    objective: createRedactedString(msg.objective, DataClassification.CODE, "objective", privacyMode)
  };
}
function fromRedactedCreateGoalArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateGoalArgs({
    objective: msg.objective.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedCreateGoalSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedCreateGoalSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateGoalSuccess({});
}
function toRedactedGoalError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedGoalError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GoalError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedCreateGoalResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedCreateGoalResult_result(msg.result, privacyMode)
  };
}
function toRedactedCreateGoalResult_result(oneof, privacyMode) {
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
        value: toRedactedCreateGoalSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedGoalError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedCreateGoalResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateGoalResult({
    result: fromRedactedCreateGoalResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedCreateGoalResult_result(oneof, purpose, opts) {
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
        value: fromRedactedCreateGoalSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedGoalError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedCreateGoalToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedCreateGoalArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedCreateGoalResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedCreateGoalToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateGoalToolCall({
    args: msg.args !== void 0 ? fromRedactedCreateGoalArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedCreateGoalResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedUpdateGoalArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    status: msg.status
  };
}
function fromRedactedUpdateGoalArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateGoalArgs({
    status: msg.status
  });
}
function toRedactedUpdateGoalSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    status: msg.status
  };
}
function fromRedactedUpdateGoalSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateGoalSuccess({
    status: msg.status
  });
}
function toRedactedUpdateGoalResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedUpdateGoalResult_result(msg.result, privacyMode)
  };
}
function toRedactedUpdateGoalResult_result(oneof, privacyMode) {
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
        value: toRedactedUpdateGoalSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedGoalError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedUpdateGoalResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateGoalResult({
    result: fromRedactedUpdateGoalResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedUpdateGoalResult_result(oneof, purpose, opts) {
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
        value: fromRedactedUpdateGoalSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedGoalError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedUpdateGoalToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedUpdateGoalArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedUpdateGoalResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedUpdateGoalToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateGoalToolCall({
    args: msg.args !== void 0 ? fromRedactedUpdateGoalArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedUpdateGoalResult(msg.result, purpose, opts) : void 0
  });
}
var init_goal_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/goal_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_goal_tool_pb();
  }
});
function toRedactedNetworkPolicyLoggingConfig(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    decisionLogPath: msg.decisionLogPath !== void 0 ? createRedactedString(msg.decisionLogPath, DataClassification.PATH, "decision_log_path", privacyMode) : void 0,
    logFormat: msg.logFormat
  };
}
function fromRedactedNetworkPolicyLoggingConfig(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new NetworkPolicyLoggingConfig({
    decisionLogPath: msg.decisionLogPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    logFormat: msg.logFormat
  });
}
function toRedactedNetworkPolicy(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    version: msg.version,
    defaultAction: msg.defaultAction,
    deny: msg.deny,
    allow: msg.allow,
    logging: msg.logging !== void 0 ? toRedactedNetworkPolicyLoggingConfig(msg.logging, privacyMode) : void 0
  };
}
function fromRedactedNetworkPolicy(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new NetworkPolicy({
    version: msg.version,
    defaultAction: msg.defaultAction,
    deny: msg.deny,
    allow: msg.allow,
    logging: msg.logging !== void 0 ? fromRedactedNetworkPolicyLoggingConfig(msg.logging, purpose, opts) : void 0
  });
}
function toRedactedSandboxPolicy(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    type: msg.type,
    networkAccess: msg.networkAccess,
    additionalReadwritePaths: msg.additionalReadwritePaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "additional_readwrite_paths", privacyMode)),
    additionalReadonlyPaths: msg.additionalReadonlyPaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "additional_readonly_paths", privacyMode)),
    debugOutputDir: msg.debugOutputDir !== void 0 ? createRedactedString(msg.debugOutputDir, DataClassification.PATH, "debug_output_dir", privacyMode) : void 0,
    disableTmpWrite: msg.disableTmpWrite,
    allowlistEscalated: msg.allowlistEscalated,
    enableSharedBuildCache: msg.enableSharedBuildCache,
    networkPolicy: msg.networkPolicy !== void 0 ? toRedactedNetworkPolicy(msg.networkPolicy, privacyMode) : void 0,
    networkPolicyStrict: msg.networkPolicyStrict,
    captureDenies: msg.captureDenies,
    skipStatsigDefaults: msg.skipStatsigDefaults,
    readBoundary: msg.readBoundary,
    additionalReadPaths: msg.additionalReadPaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "additional_read_paths", privacyMode))
  };
}
function fromRedactedSandboxPolicy(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SandboxPolicy({
    type: msg.type,
    networkAccess: msg.networkAccess,
    additionalReadwritePaths: msg.additionalReadwritePaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    additionalReadonlyPaths: msg.additionalReadonlyPaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    debugOutputDir: msg.debugOutputDir?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    disableTmpWrite: msg.disableTmpWrite,
    allowlistEscalated: msg.allowlistEscalated,
    enableSharedBuildCache: msg.enableSharedBuildCache,
    networkPolicy: msg.networkPolicy !== void 0 ? fromRedactedNetworkPolicy(msg.networkPolicy, purpose, opts) : void 0,
    networkPolicyStrict: msg.networkPolicyStrict,
    captureDenies: msg.captureDenies,
    skipStatsigDefaults: msg.skipStatsigDefaults,
    readBoundary: msg.readBoundary,
    additionalReadPaths: msg.additionalReadPaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }))
  });
}
var init_sandbox_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/sandbox_redacted.js"() {
    "use strict";

    init_dist12();
    init_sandbox_pb();
  }
});
function toRedactedGrepArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    pattern: createRedactedString(msg.pattern, DataClassification.CODE, "pattern", privacyMode),
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0,
    glob: msg.glob !== void 0 ? createRedactedString(msg.glob, DataClassification.PATH, "glob", privacyMode) : void 0,
    outputMode: msg.outputMode,
    contextBefore: msg.contextBefore,
    contextAfter: msg.contextAfter,
    context: msg.context,
    caseInsensitive: msg.caseInsensitive,
    type: msg.type,
    headLimit: msg.headLimit,
    multiline: msg.multiline,
    sort: msg.sort,
    sortAscending: msg.sortAscending,
    toolCallId: msg.toolCallId,
    sandboxPolicy: msg.sandboxPolicy !== void 0 ? toRedactedSandboxPolicy(msg.sandboxPolicy, privacyMode) : void 0,
    offset: msg.offset
  };
}
function fromRedactedGrepArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepArgs({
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
    outputMode: msg.outputMode,
    contextBefore: msg.contextBefore,
    contextAfter: msg.contextAfter,
    context: msg.context,
    caseInsensitive: msg.caseInsensitive,
    type: msg.type,
    headLimit: msg.headLimit,
    multiline: msg.multiline,
    sort: msg.sort,
    sortAscending: msg.sortAscending,
    toolCallId: msg.toolCallId,
    sandboxPolicy: msg.sandboxPolicy !== void 0 ? fromRedactedSandboxPolicy(msg.sandboxPolicy, purpose, opts) : void 0,
    offset: msg.offset
  });
}
function toRedactedGrepResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedGrepResult_result(msg.result, privacyMode)
  };
}
function toRedactedGrepResult_result(oneof, privacyMode) {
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
        value: toRedactedGrepSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedGrepError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedGrepResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepResult({
    result: fromRedactedGrepResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedGrepResult_result(oneof, purpose, opts) {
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
        value: fromRedactedGrepSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedGrepError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedGrepError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedGrepError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGrepSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    pattern: createRedactedString(msg.pattern, DataClassification.CODE, "pattern", privacyMode),
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    outputMode: msg.outputMode,
    workspaceResults: new Map(Object.entries(msg.workspaceResults).map(([k2, v2]) => [createRedactedString(k2, DataClassification.PATH, "workspace_results", privacyMode), toRedactedGrepUnionResult(v2, privacyMode)])),
    activeEditorResult: msg.activeEditorResult !== void 0 ? toRedactedGrepUnionResult(msg.activeEditorResult, privacyMode) : void 0
  };
}
function fromRedactedGrepSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepSuccess({
    pattern: msg.pattern.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputMode: msg.outputMode,
    workspaceResults: Object.fromEntries(Array.from(msg.workspaceResults.entries()).map(([k2, v2]) => [k2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }), fromRedactedGrepUnionResult(v2, purpose, opts)])),
    activeEditorResult: msg.activeEditorResult !== void 0 ? fromRedactedGrepUnionResult(msg.activeEditorResult, purpose, opts) : void 0
  });
}
function toRedactedGrepUnionResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedGrepUnionResult_result(msg.result, privacyMode)
  };
}
function toRedactedGrepUnionResult_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "count":
      return {
        case: "count",
        value: toRedactedGrepCountResult(oneof.value, privacyMode)
      };
    case "files":
      return {
        case: "files",
        value: toRedactedGrepFilesResult(oneof.value, privacyMode)
      };
    case "content":
      return {
        case: "content",
        value: toRedactedGrepContentResult(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedGrepUnionResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepUnionResult({
    result: fromRedactedGrepUnionResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedGrepUnionResult_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "count":
      return {
        case: "count",
        value: fromRedactedGrepCountResult(oneof.value, purpose, opts)
      };
    case "files":
      return {
        case: "files",
        value: fromRedactedGrepFilesResult(oneof.value, purpose, opts)
      };
    case "content":
      return {
        case: "content",
        value: fromRedactedGrepContentResult(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedGrepCountResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    counts: msg.counts.map(v2 => toRedactedGrepFileCount(v2, privacyMode)),
    totalFiles: msg.totalFiles,
    totalMatches: msg.totalMatches,
    clientTruncated: msg.clientTruncated,
    ripgrepTruncated: msg.ripgrepTruncated,
    headLimitApplied: msg.headLimitApplied,
    offsetApplied: msg.offsetApplied
  };
}
function fromRedactedGrepCountResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepCountResult({
    counts: msg.counts.map(v2 => fromRedactedGrepFileCount(v2, purpose, opts)),
    totalFiles: msg.totalFiles,
    totalMatches: msg.totalMatches,
    clientTruncated: msg.clientTruncated,
    ripgrepTruncated: msg.ripgrepTruncated,
    headLimitApplied: msg.headLimitApplied,
    offsetApplied: msg.offsetApplied
  });
}
function toRedactedGrepFileCount(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    file: createRedactedString(msg.file, DataClassification.PATH, "file", privacyMode),
    count: msg.count
  };
}
function fromRedactedGrepFileCount(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepFileCount({
    file: msg.file.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    count: msg.count
  });
}
function toRedactedGrepFilesResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    files: msg.files.map(v2 => createRedactedString(v2, DataClassification.PATH, "files", privacyMode)),
    totalFiles: msg.totalFiles,
    clientTruncated: msg.clientTruncated,
    ripgrepTruncated: msg.ripgrepTruncated,
    headLimitApplied: msg.headLimitApplied,
    offsetApplied: msg.offsetApplied
  };
}
function fromRedactedGrepFilesResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepFilesResult({
    files: msg.files.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    totalFiles: msg.totalFiles,
    clientTruncated: msg.clientTruncated,
    ripgrepTruncated: msg.ripgrepTruncated,
    headLimitApplied: msg.headLimitApplied,
    offsetApplied: msg.offsetApplied
  });
}
function toRedactedGrepContentResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    matches: msg.matches.map(v2 => toRedactedGrepFileMatch(v2, privacyMode)),
    totalLines: msg.totalLines,
    totalMatchedLines: msg.totalMatchedLines,
    clientTruncated: msg.clientTruncated,
    ripgrepTruncated: msg.ripgrepTruncated,
    headLimitApplied: msg.headLimitApplied,
    offsetApplied: msg.offsetApplied
  };
}
function fromRedactedGrepContentResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepContentResult({
    matches: msg.matches.map(v2 => fromRedactedGrepFileMatch(v2, purpose, opts)),
    totalLines: msg.totalLines,
    totalMatchedLines: msg.totalMatchedLines,
    clientTruncated: msg.clientTruncated,
    ripgrepTruncated: msg.ripgrepTruncated,
    headLimitApplied: msg.headLimitApplied,
    offsetApplied: msg.offsetApplied
  });
}
function toRedactedGrepFileMatch(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    file: createRedactedString(msg.file, DataClassification.PATH, "file", privacyMode),
    matches: msg.matches.map(v2 => toRedactedGrepContentMatch(v2, privacyMode))
  };
}
function fromRedactedGrepFileMatch(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepFileMatch({
    file: msg.file.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    matches: msg.matches.map(v2 => fromRedactedGrepContentMatch(v2, purpose, opts))
  });
}
function toRedactedGrepContentMatch(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    lineNumber: msg.lineNumber,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    contentTruncated: msg.contentTruncated,
    isContextLine: msg.isContextLine
  };
}
function fromRedactedGrepContentMatch(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepContentMatch({
    lineNumber: msg.lineNumber,
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    contentTruncated: msg.contentTruncated,
    isContextLine: msg.isContextLine
  });
}
var init_grep_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/grep_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_grep_exec_pb();
    init_sandbox_redacted();
  }
});
function toRedactedGrepToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedGrepArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedGrepResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedGrepToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrepToolCall({
    args: msg.args !== void 0 ? fromRedactedGrepArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedGrepResult(msg.result, purpose, opts) : void 0
  });
}
var init_grep_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/grep_tool_redacted.js"() {
    "use strict";

    init_grep_tool_pb();
    init_grep_exec_redacted();
  }
});
function toRedactedHookAdditionalContext(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    hookEventName: msg.hookEventName,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode)
  };
}
function fromRedactedHookAdditionalContext(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new HookAdditionalContext({
    hookEventName: msg.hookEventName,
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_hook_additional_context_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/hook_additional_context_redacted.js"() {
    "use strict";

    init_dist12();
    init_hook_additional_context_pb();
  }
});
function toRedactedLsArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    ignore: msg.ignore.map(v2 => createRedactedString(v2, DataClassification.PATH, "ignore", privacyMode)),
    toolCallId: msg.toolCallId,
    sandboxPolicy: msg.sandboxPolicy !== void 0 ? toRedactedSandboxPolicy(msg.sandboxPolicy, privacyMode) : void 0,
    timeoutMs: msg.timeoutMs
  };
}
function fromRedactedLsArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new LsArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    ignore: msg.ignore.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    toolCallId: msg.toolCallId,
    sandboxPolicy: msg.sandboxPolicy !== void 0 ? fromRedactedSandboxPolicy(msg.sandboxPolicy, purpose, opts) : void 0,
    timeoutMs: msg.timeoutMs
  });
}
function toRedactedLsResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedLsResult_result(msg.result, privacyMode)
  };
}
function toRedactedLsResult_result(oneof, privacyMode) {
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
        value: toRedactedLsSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedLsError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedLsRejected(oneof.value, privacyMode)
      };
    case "timeout":
      return {
        case: "timeout",
        value: toRedactedLsTimeout(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}