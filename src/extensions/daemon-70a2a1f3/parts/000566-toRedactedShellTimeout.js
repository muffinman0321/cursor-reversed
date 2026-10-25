function toRedactedShellTimeout(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    workingDirectory: createRedactedString(msg.workingDirectory, DataClassification.PATH, "working_directory", privacyMode),
    timeoutMs: msg.timeoutMs
  };
}
function fromRedactedShellTimeout(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellTimeout({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    workingDirectory: msg.workingDirectory.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    timeoutMs: msg.timeoutMs
  });
}
function toRedactedShellRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    workingDirectory: createRedactedString(msg.workingDirectory, DataClassification.PATH, "working_directory", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode),
    isReadonly: msg.isReadonly
  };
}
function fromRedactedShellRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellRejected({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    workingDirectory: msg.workingDirectory.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isReadonly: msg.isReadonly
  });
}
function toRedactedShellPermissionDenied(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    workingDirectory: createRedactedString(msg.workingDirectory, DataClassification.PATH, "working_directory", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    isReadonly: msg.isReadonly
  };
}
function fromRedactedShellPermissionDenied(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellPermissionDenied({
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
    }),
    isReadonly: msg.isReadonly
  });
}
function toRedactedShellSpawnError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode),
    workingDirectory: createRedactedString(msg.workingDirectory, DataClassification.PATH, "working_directory", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedShellSpawnError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellSpawnError({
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
var init_shell_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/shell_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_shell_exec_pb();
    init_sandbox_redacted();
    init_utils_redacted();
    init_hook_additional_context_redacted();
  }
});
function toRedactedShellToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedShellArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedShellResult(msg.result, privacyMode) : void 0,
    description: msg.description
  };
}
function fromRedactedShellToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellToolCall({
    args: msg.args !== void 0 ? fromRedactedShellArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedShellResult(msg.result, purpose, opts) : void 0,
    description: msg.description
  });
}
function toRedactedShellToolCallStdoutDelta(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode)
  };
}
function fromRedactedShellToolCallStdoutDelta(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellToolCallStdoutDelta({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedShellToolCallStderrDelta(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode)
  };
}
function fromRedactedShellToolCallStderrDelta(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellToolCallStderrDelta({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedShellToolCallDelta(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    delta: toRedactedShellToolCallDelta_delta(msg.delta, privacyMode)
  };
}
function toRedactedShellToolCallDelta_delta(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "stdout":
      return {
        case: "stdout",
        value: toRedactedShellToolCallStdoutDelta(oneof.value, privacyMode)
      };
    case "stderr":
      return {
        case: "stderr",
        value: toRedactedShellToolCallStderrDelta(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedShellToolCallDelta(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellToolCallDelta({
    delta: fromRedactedShellToolCallDelta_delta(msg.delta, purpose, opts)
  });
}
function fromRedactedShellToolCallDelta_delta(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "stdout":
      return {
        case: "stdout",
        value: fromRedactedShellToolCallStdoutDelta(oneof.value, purpose, opts)
      };
    case "stderr":
      return {
        case: "stderr",
        value: fromRedactedShellToolCallStderrDelta(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
var init_shell_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/shell_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_shell_tool_pb();
    init_shell_exec_redacted();
  }
});
function toRedactedStartGrindExecutionArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    explanation: msg.explanation !== void 0 ? createRedactedString(msg.explanation, DataClassification.CODE, "explanation", privacyMode) : void 0,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedStartGrindExecutionArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindExecutionArgs({
    explanation: msg.explanation?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedStartGrindExecutionResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedStartGrindExecutionResult_result(msg.result, privacyMode)
  };
}
function toRedactedStartGrindExecutionResult_result(oneof, privacyMode) {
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
        value: toRedactedStartGrindExecutionSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedStartGrindExecutionError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedStartGrindExecutionResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindExecutionResult({
    result: fromRedactedStartGrindExecutionResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedStartGrindExecutionResult_result(oneof, purpose, opts) {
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
        value: fromRedactedStartGrindExecutionSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedStartGrindExecutionError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedStartGrindExecutionSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedStartGrindExecutionSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindExecutionSuccess({});
}
function toRedactedStartGrindExecutionError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedStartGrindExecutionError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindExecutionError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedStartGrindExecutionToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedStartGrindExecutionArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedStartGrindExecutionResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedStartGrindExecutionToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindExecutionToolCall({
    args: msg.args !== void 0 ? fromRedactedStartGrindExecutionArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedStartGrindExecutionResult(msg.result, purpose, opts) : void 0
  });
}
var init_start_grind_execution_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/start_grind_execution_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_start_grind_execution_tool_pb();
  }
});
function toRedactedStartGrindPlanningArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    explanation: msg.explanation !== void 0 ? createRedactedString(msg.explanation, DataClassification.CODE, "explanation", privacyMode) : void 0,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedStartGrindPlanningArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindPlanningArgs({
    explanation: msg.explanation?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedStartGrindPlanningResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedStartGrindPlanningResult_result(msg.result, privacyMode)
  };
}
function toRedactedStartGrindPlanningResult_result(oneof, privacyMode) {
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
        value: toRedactedStartGrindPlanningSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedStartGrindPlanningError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedStartGrindPlanningResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindPlanningResult({
    result: fromRedactedStartGrindPlanningResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedStartGrindPlanningResult_result(oneof, purpose, opts) {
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
        value: fromRedactedStartGrindPlanningSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedStartGrindPlanningError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedStartGrindPlanningSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedStartGrindPlanningSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindPlanningSuccess({});
}
function toRedactedStartGrindPlanningError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedStartGrindPlanningError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindPlanningError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedStartGrindPlanningToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedStartGrindPlanningArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedStartGrindPlanningResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedStartGrindPlanningToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StartGrindPlanningToolCall({
    args: msg.args !== void 0 ? fromRedactedStartGrindPlanningArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedStartGrindPlanningResult(msg.result, purpose, opts) : void 0
  });
}
var init_start_grind_planning_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/start_grind_planning_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_start_grind_planning_tool_pb();
  }
});
function toRedactedSwitchModeArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    targetModeId: msg.targetModeId,
    explanation: msg.explanation !== void 0 ? createRedactedString(msg.explanation, DataClassification.CODE, "explanation", privacyMode) : void 0,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedSwitchModeArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeArgs({
    targetModeId: msg.targetModeId,
    explanation: msg.explanation?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedSwitchModeResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSwitchModeResult_result(msg.result, privacyMode)
  };
}
function toRedactedSwitchModeResult_result(oneof, privacyMode) {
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
        value: toRedactedSwitchModeSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSwitchModeError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedSwitchModeRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSwitchModeResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeResult({
    result: fromRedactedSwitchModeResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSwitchModeResult_result(oneof, purpose, opts) {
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
        value: fromRedactedSwitchModeSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSwitchModeError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedSwitchModeRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSwitchModeSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    fromModeId: msg.fromModeId,
    toModeId: msg.toModeId
  };
}
function fromRedactedSwitchModeSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeSuccess({
    fromModeId: msg.fromModeId,
    toModeId: msg.toModeId
  });
}
function toRedactedSwitchModeError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedSwitchModeError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSwitchModeRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedSwitchModeRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSwitchModeToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedSwitchModeArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedSwitchModeResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedSwitchModeToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeToolCall({
    args: msg.args !== void 0 ? fromRedactedSwitchModeArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedSwitchModeResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedSwitchModeRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedSwitchModeArgs(msg.args, privacyMode) : void 0
  };
}
function fromRedactedSwitchModeRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeRequestQuery({
    args: msg.args !== void 0 ? fromRedactedSwitchModeArgs(msg.args, purpose, opts) : void 0
  });
}
function toRedactedSwitchModeRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSwitchModeRequestResponse_result(msg.result, privacyMode)
  };
}
function toRedactedSwitchModeRequestResponse_result(oneof, privacyMode) {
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
        value: toRedactedSwitchModeRequestResponse_Approved(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedSwitchModeRequestResponse_Rejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSwitchModeRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeRequestResponse({
    result: fromRedactedSwitchModeRequestResponse_result(msg.result, purpose, opts)
  });
}
function fromRedactedSwitchModeRequestResponse_result(oneof, purpose, opts) {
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
        value: fromRedactedSwitchModeRequestResponse_Approved(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedSwitchModeRequestResponse_Rejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSwitchModeRequestResponse_Approved(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSwitchModeRequestResponse_Approved(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeRequestResponse_Approved({});
}
function toRedactedSwitchModeRequestResponse_Rejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedSwitchModeRequestResponse_Rejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SwitchModeRequestResponse_Rejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_switch_mode_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/switch_mode_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_switch_mode_tool_pb();
  }
});
function toRedactedUpdatePrCodeTourArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    feedback: createRedactedString(msg.feedback, DataClassification.CODE, "feedback", privacyMode),
    toolCallId: msg.toolCallId,
    baseSha: msg.baseSha,
    headSha: msg.headSha,
    sourceRevisionId: msg.sourceRevisionId,
    revisionId: msg.revisionId,
    markdown: msg.markdown !== void 0 ? createRedactedString(msg.markdown, DataClassification.CODE, "markdown", privacyMode) : void 0,
    heading: msg.heading,
    artifactPath: msg.artifactPath !== void 0 ? createRedactedString(msg.artifactPath, DataClassification.PATH, "artifact_path", privacyMode) : void 0,
    artifactAlt: msg.artifactAlt !== void 0 ? createRedactedString(msg.artifactAlt, DataClassification.CODE, "artifact_alt", privacyMode) : void 0,
    scopeCommitHashes: msg.scopeCommitHashes,
    explicitUserPrompt: msg.explicitUserPrompt !== void 0 ? createRedactedString(msg.explicitUserPrompt, DataClassification.CODE, "explicit_user_prompt", privacyMode) : void 0,
    prUrl: msg.prUrl !== void 0 ? createRedactedString(msg.prUrl, DataClassification.PATH, "pr_url", privacyMode) : void 0
  };
}
function fromRedactedUpdatePrCodeTourArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdatePrCodeTourArgs({
    feedback: msg.feedback.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId,
    baseSha: msg.baseSha,
    headSha: msg.headSha,
    sourceRevisionId: msg.sourceRevisionId,
    revisionId: msg.revisionId,
    markdown: msg.markdown?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    heading: msg.heading,
    artifactPath: msg.artifactPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    artifactAlt: msg.artifactAlt?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    scopeCommitHashes: msg.scopeCommitHashes,
    explicitUserPrompt: msg.explicitUserPrompt?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    prUrl: msg.prUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedUpdatePrCodeTourResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedUpdatePrCodeTourResult_result(msg.result, privacyMode)
  };
}
function toRedactedUpdatePrCodeTourResult_result(oneof, privacyMode) {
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
        value: toRedactedUpdatePrCodeTourSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedUpdatePrCodeTourError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedUpdatePrCodeTourResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdatePrCodeTourResult({
    result: fromRedactedUpdatePrCodeTourResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedUpdatePrCodeTourResult_result(oneof, purpose, opts) {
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
        value: fromRedactedUpdatePrCodeTourSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedUpdatePrCodeTourError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedUpdatePrCodeTourSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    revisionId: msg.revisionId,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode),
    executionMode: msg.executionMode
  };
}
function fromRedactedUpdatePrCodeTourSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdatePrCodeTourSuccess({
    revisionId: msg.revisionId,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    executionMode: msg.executionMode
  });
}
function toRedactedUpdatePrCodeTourError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedUpdatePrCodeTourError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdatePrCodeTourError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedUpdatePrCodeTourToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedUpdatePrCodeTourArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedUpdatePrCodeTourResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedUpdatePrCodeTourToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdatePrCodeTourToolCall({
    args: msg.args !== void 0 ? fromRedactedUpdatePrCodeTourArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedUpdatePrCodeTourResult(msg.result, purpose, opts) : void 0
  });
}
var init_update_pr_code_tour_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/update_pr_code_tour_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_update_pr_code_tour_tool_pb();
  }
});
function toRedactedWebFetchArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: msg.url,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedWebFetchArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchArgs({
    url: msg.url,
    toolCallId: msg.toolCallId
  });
}
function toRedactedWebFetchResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedWebFetchResult_result(msg.result, privacyMode)
  };
}
function toRedactedWebFetchResult_result(oneof, privacyMode) {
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
        value: toRedactedWebFetchSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedWebFetchError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedWebFetchRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedWebFetchResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchResult({
    result: fromRedactedWebFetchResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedWebFetchResult_result(oneof, purpose, opts) {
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
        value: fromRedactedWebFetchSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedWebFetchError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedWebFetchRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedWebFetchSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: msg.url,
    markdown: createRedactedString(msg.markdown, DataClassification.CODE, "markdown", privacyMode),
    outputLocation: msg.outputLocation !== void 0 ? toRedactedOutputLocation(msg.outputLocation, privacyMode) : void 0
  };
}
function fromRedactedWebFetchSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchSuccess({
    url: msg.url,
    markdown: msg.markdown.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputLocation: msg.outputLocation !== void 0 ? fromRedactedOutputLocation(msg.outputLocation, purpose, opts) : void 0
  });
}
function toRedactedWebFetchError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: msg.url,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedWebFetchError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchError({
    url: msg.url,
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWebFetchRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedWebFetchRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WebFetchRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}