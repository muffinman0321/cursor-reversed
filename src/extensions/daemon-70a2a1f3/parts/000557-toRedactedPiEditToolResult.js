function toRedactedPiEditToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiEditToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiEditToolResult_result(oneof, privacyMode) {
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
        value: toRedactedPiEditToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiEditToolError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedPiEditToolRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiEditToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditToolResult({
    result: fromRedactedPiEditToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiEditToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiEditToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiEditToolError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedPiEditToolRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiEditToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode),
    diff: createRedactedString(msg.diff, DataClassification.CODE, "diff", privacyMode),
    patch: createRedactedString(msg.patch, DataClassification.CODE, "patch", privacyMode),
    firstChangedLine: msg.firstChangedLine
  };
}
function fromRedactedPiEditToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditToolSuccess({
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
function toRedactedPiEditToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiEditToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditToolError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiEditToolRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedPiEditToolRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiEditToolRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_edit_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_edit_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_edit_tool_pb();
  }
});
function toRedactedPiFindToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPiFindToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedPiFindToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedPiFindToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindToolCall({
    args: msg.args !== void 0 ? fromRedactedPiFindToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedPiFindToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPiFindToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    pattern: createRedactedString(msg.pattern, DataClassification.PATH, "pattern", privacyMode),
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0,
    limit: msg.limit
  };
}
function fromRedactedPiFindToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindToolArgs({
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
function toRedactedPiFindToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiFindToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiFindToolResult_result(oneof, privacyMode) {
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
        value: toRedactedPiFindToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiFindToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiFindToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindToolResult({
    result: fromRedactedPiFindToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiFindToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiFindToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiFindToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiFindToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.PATH, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    resultLimitReached: msg.resultLimitReached
  };
}
function fromRedactedPiFindToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindToolSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0,
    resultLimitReached: msg.resultLimitReached
  });
}
function toRedactedPiFindToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiFindToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiFindToolError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_find_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_find_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_find_tool_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiGrepToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPiGrepToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedPiGrepToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedPiGrepToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepToolCall({
    args: msg.args !== void 0 ? fromRedactedPiGrepToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedPiGrepToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPiGrepToolArgs(msg, privacyMode) {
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
function fromRedactedPiGrepToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepToolArgs({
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
function toRedactedPiGrepToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiGrepToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiGrepToolResult_result(oneof, privacyMode) {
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
        value: toRedactedPiGrepToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiGrepToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiGrepToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepToolResult({
    result: fromRedactedPiGrepToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiGrepToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiGrepToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiGrepToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiGrepToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    matchLimitReached: msg.matchLimitReached,
    linesTruncated: msg.linesTruncated
  };
}
function fromRedactedPiGrepToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepToolSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0,
    matchLimitReached: msg.matchLimitReached,
    linesTruncated: msg.linesTruncated
  });
}
function toRedactedPiGrepToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiGrepToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiGrepToolError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_grep_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_grep_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_grep_tool_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiLsToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPiLsToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedPiLsToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedPiLsToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsToolCall({
    args: msg.args !== void 0 ? fromRedactedPiLsToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedPiLsToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPiLsToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0,
    limit: msg.limit
  };
}
function fromRedactedPiLsToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsToolArgs({
    path: msg.path?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    limit: msg.limit
  });
}
function toRedactedPiLsToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiLsToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiLsToolResult_result(oneof, privacyMode) {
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
        value: toRedactedPiLsToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiLsToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiLsToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsToolResult({
    result: fromRedactedPiLsToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiLsToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiLsToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiLsToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiLsToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.PATH, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0,
    entryLimitReached: msg.entryLimitReached
  };
}
function fromRedactedPiLsToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsToolSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0,
    entryLimitReached: msg.entryLimitReached
  });
}
function toRedactedPiLsToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiLsToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiLsToolError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_ls_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_ls_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_ls_tool_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiReadToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPiReadToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedPiReadToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedPiReadToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadToolCall({
    args: msg.args !== void 0 ? fromRedactedPiReadToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedPiReadToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPiReadToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    offset: msg.offset,
    limit: msg.limit
  };
}
function fromRedactedPiReadToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadToolArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    offset: msg.offset,
    limit: msg.limit
  });
}
function toRedactedPiReadToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiReadToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiReadToolResult_result(oneof, privacyMode) {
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
        value: toRedactedPiReadToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiReadToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiReadToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadToolResult({
    result: fromRedactedPiReadToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiReadToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiReadToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiReadToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiReadToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode),
    truncation: msg.truncation !== void 0 ? toRedactedPiTruncation(msg.truncation, privacyMode) : void 0
  };
}
function fromRedactedPiReadToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadToolSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    truncation: msg.truncation !== void 0 ? fromRedactedPiTruncation(msg.truncation, purpose, opts) : void 0
  });
}
function toRedactedPiReadToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiReadToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiReadToolError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_read_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_read_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_read_tool_pb();
    init_pi_common_redacted();
  }
});
function toRedactedPiWriteToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPiWriteToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedPiWriteToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedPiWriteToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteToolCall({
    args: msg.args !== void 0 ? fromRedactedPiWriteToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedPiWriteToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPiWriteToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode)
  };
}
function fromRedactedPiWriteToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteToolArgs({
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
function toRedactedPiWriteToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPiWriteToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedPiWriteToolResult_result(oneof, privacyMode) {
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
        value: toRedactedPiWriteToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPiWriteToolError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedPiWriteToolRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPiWriteToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteToolResult({
    result: fromRedactedPiWriteToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPiWriteToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPiWriteToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPiWriteToolError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedPiWriteToolRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPiWriteToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode)
  };
}
function fromRedactedPiWriteToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteToolSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiWriteToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPiWriteToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteToolError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPiWriteToolRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedPiWriteToolRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PiWriteToolRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_pi_write_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pi_write_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_pi_write_tool_pb();
  }
});
function toRedactedPrManagementArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    action: toRedactedPrManagementArgs_action(msg.action, privacyMode)
  };
}
function toRedactedPrManagementArgs_action(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "createPr":
      return {
        case: "createPr",
        value: toRedactedCreatePrAction(oneof.value, privacyMode)
      };
    case "updatePr":
      return {
        case: "updatePr",
        value: toRedactedUpdatePrAction(oneof.value, privacyMode)
      };
    case "postComment":
      return {
        case: "postComment",
        value: toRedactedPostCommentAction(oneof.value, privacyMode)
      };
    case "resolveComment":
      return {
        case: "resolveComment",
        value: toRedactedResolveCommentAction(oneof.value, privacyMode)
      };
    case "getCiStatus":
      return {
        case: "getCiStatus",
        value: toRedactedGetCiStatusAction(oneof.value, privacyMode)
      };
    case "setPrStatus":
      return {
        case: "setPrStatus",
        value: toRedactedSetPrStatusAction(oneof.value, privacyMode)
      };
    case "mergePr":
      return {
        case: "mergePr",
        value: toRedactedMergePrAction(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPrManagementArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementArgs({
    toolCallId: msg.toolCallId,
    action: fromRedactedPrManagementArgs_action(msg.action, purpose, opts)
  });
}
function fromRedactedPrManagementArgs_action(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "createPr":
      return {
        case: "createPr",
        value: fromRedactedCreatePrAction(oneof.value, purpose, opts)
      };
    case "updatePr":
      return {
        case: "updatePr",
        value: fromRedactedUpdatePrAction(oneof.value, purpose, opts)
      };
    case "postComment":
      return {
        case: "postComment",
        value: fromRedactedPostCommentAction(oneof.value, purpose, opts)
      };
    case "resolveComment":
      return {
        case: "resolveComment",
        value: fromRedactedResolveCommentAction(oneof.value, purpose, opts)
      };
    case "getCiStatus":
      return {
        case: "getCiStatus",
        value: fromRedactedGetCiStatusAction(oneof.value, purpose, opts)
      };
    case "setPrStatus":
      return {
        case: "setPrStatus",
        value: fromRedactedSetPrStatusAction(oneof.value, purpose, opts)
      };
    case "mergePr":
      return {
        case: "mergePr",
        value: fromRedactedMergePrAction(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedCreatePrAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode),
    body: createRedactedString(msg.body, DataClassification.CODE, "body", privacyMode),
    baseBranch: msg.baseBranch !== void 0 ? createRedactedString(msg.baseBranch, DataClassification.PATH, "base_branch", privacyMode) : void 0,
    draft: msg.draft,
    branchName: createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode),
    addLabels: msg.addLabels.map(v2 => createRedactedString(v2, DataClassification.PATH, "add_labels", privacyMode)),
    repoUrl: msg.repoUrl !== void 0 ? createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode) : void 0,
    skipBranchPrefixCheck: msg.skipBranchPrefixCheck,
    stackOnPrNumber: msg.stackOnPrNumber
  };
}
function fromRedactedCreatePrAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreatePrAction({
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    body: msg.body.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    baseBranch: msg.baseBranch?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    draft: msg.draft,
    branchName: msg.branchName.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    addLabels: msg.addLabels.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    repoUrl: msg.repoUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    skipBranchPrefixCheck: msg.skipBranchPrefixCheck,
    stackOnPrNumber: msg.stackOnPrNumber
  });
}
function toRedactedUpdatePrAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    body: msg.body !== void 0 ? createRedactedString(msg.body, DataClassification.CODE, "body", privacyMode) : void 0,
    baseBranch: msg.baseBranch !== void 0 ? createRedactedString(msg.baseBranch, DataClassification.PATH, "base_branch", privacyMode) : void 0,
    branchName: msg.branchName !== void 0 ? createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode) : void 0,
    addLabels: msg.addLabels.map(v2 => createRedactedString(v2, DataClassification.PATH, "add_labels", privacyMode)),
    removeLabels: msg.removeLabels.map(v2 => createRedactedString(v2, DataClassification.PATH, "remove_labels", privacyMode)),
    repoUrl: msg.repoUrl !== void 0 ? createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode) : void 0,
    stackOnPrNumber: msg.stackOnPrNumber,
    clearStack: msg.clearStack,
    draft: msg.draft
  };
}
function fromRedactedUpdatePrAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdatePrAction({
    prUrl: msg.prUrl,
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    body: msg.body?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    baseBranch: msg.baseBranch?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    branchName: msg.branchName?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    addLabels: msg.addLabels.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    removeLabels: msg.removeLabels.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    repoUrl: msg.repoUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    stackOnPrNumber: msg.stackOnPrNumber,
    clearStack: msg.clearStack,
    draft: msg.draft
  });
}