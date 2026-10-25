function fromRedactedApplyAgentDiffArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ApplyAgentDiffArgs({
    agentId: msg.agentId
  });
}
function toRedactedApplyAgentDiffResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedApplyAgentDiffResult_result(msg.result, privacyMode)
  };
}
function toRedactedApplyAgentDiffResult_result(oneof, privacyMode) {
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
        value: toRedactedApplyAgentDiffSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedApplyAgentDiffError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedApplyAgentDiffResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ApplyAgentDiffResult({
    result: fromRedactedApplyAgentDiffResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedApplyAgentDiffResult_result(oneof, purpose, opts) {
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
        value: fromRedactedApplyAgentDiffSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedApplyAgentDiffError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedApplyAgentDiffSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    appliedChanges: msg.appliedChanges.map(v2 => toRedactedAppliedAgentChange(v2, privacyMode))
  };
}
function fromRedactedApplyAgentDiffSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ApplyAgentDiffSuccess({
    appliedChanges: msg.appliedChanges.map(v2 => fromRedactedAppliedAgentChange(v2, purpose, opts))
  });
}
function toRedactedAppliedAgentChange(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    changeType: msg.changeType,
    beforeContent: msg.beforeContent !== void 0 ? createRedactedString(msg.beforeContent, DataClassification.CODE, "before_content", privacyMode) : void 0,
    afterContent: msg.afterContent !== void 0 ? createRedactedString(msg.afterContent, DataClassification.CODE, "after_content", privacyMode) : void 0,
    error: msg.error !== void 0 ? createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode) : void 0,
    messageForModel: msg.messageForModel !== void 0 ? createRedactedString(msg.messageForModel, DataClassification.CODE, "message_for_model", privacyMode) : void 0
  };
}
function fromRedactedAppliedAgentChange(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AppliedAgentChange({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    changeType: msg.changeType,
    beforeContent: msg.beforeContent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    afterContent: msg.afterContent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    error: msg.error?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    messageForModel: msg.messageForModel?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedApplyAgentDiffError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    appliedChanges: msg.appliedChanges.map(v2 => toRedactedAppliedAgentChange(v2, privacyMode))
  };
}
function fromRedactedApplyAgentDiffError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ApplyAgentDiffError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    appliedChanges: msg.appliedChanges.map(v2 => fromRedactedAppliedAgentChange(v2, purpose, opts))
  });
}
var init_apply_agent_diff_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/apply_agent_diff_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_apply_agent_diff_tool_pb();
  }
});
function toRedactedAskQuestionToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedAskQuestionArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedAskQuestionResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedAskQuestionToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionToolCall({
    args: msg.args !== void 0 ? fromRedactedAskQuestionArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedAskQuestionResult(msg.result, purpose, opts) : void 0
  });
}
function createRedactedAskQuestionToolCall(privacyMode, partial2) {
  return {
    args: void 0,
    result: void 0,
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedAskQuestionArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode),
    questions: msg.questions.map(v2 => toRedactedAskQuestionArgs_Question(v2, privacyMode)),
    runAsync: msg.runAsync,
    asyncOriginalToolCallId: msg.asyncOriginalToolCallId
  };
}
function fromRedactedAskQuestionArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionArgs({
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    questions: msg.questions.map(v2 => fromRedactedAskQuestionArgs_Question(v2, purpose, opts)),
    runAsync: msg.runAsync,
    asyncOriginalToolCallId: msg.asyncOriginalToolCallId
  });
}
function createRedactedAskQuestionArgs(privacyMode, partial2) {
  return {
    title: createRedactedString("", DataClassification.CODE, "title", privacyMode),
    questions: [],
    runAsync: false,
    asyncOriginalToolCallId: "",
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedAskQuestionArgs_Question(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    prompt: createRedactedString(msg.prompt, DataClassification.CODE, "prompt", privacyMode),
    options: msg.options.map(v2 => toRedactedAskQuestionArgs_Option(v2, privacyMode)),
    allowMultiple: msg.allowMultiple
  };
}
function fromRedactedAskQuestionArgs_Question(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionArgs_Question({
    id: msg.id,
    prompt: msg.prompt.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    options: msg.options.map(v2 => fromRedactedAskQuestionArgs_Option(v2, purpose, opts)),
    allowMultiple: msg.allowMultiple
  });
}
function toRedactedAskQuestionArgs_Option(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    label: createRedactedString(msg.label, DataClassification.CODE, "label", privacyMode)
  };
}
function fromRedactedAskQuestionArgs_Option(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionArgs_Option({
    id: msg.id,
    label: msg.label.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedAskQuestionAsync(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    interactionId: msg.interactionId
  };
}
function fromRedactedAskQuestionAsync(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionAsync({
    interactionId: msg.interactionId
  });
}
function toRedactedAskQuestionResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedAskQuestionResult_result(msg.result, privacyMode)
  };
}
function toRedactedAskQuestionResult_result(oneof, privacyMode) {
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
        value: toRedactedAskQuestionSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedAskQuestionError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedAskQuestionRejected(oneof.value, privacyMode)
      };
    case "async":
      return {
        case: "async",
        value: toRedactedAskQuestionAsync(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedAskQuestionResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionResult({
    result: fromRedactedAskQuestionResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedAskQuestionResult_result(oneof, purpose, opts) {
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
        value: fromRedactedAskQuestionSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedAskQuestionError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedAskQuestionRejected(oneof.value, purpose, opts)
      };
    case "async":
      return {
        case: "async",
        value: fromRedactedAskQuestionAsync(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function createRedactedAskQuestionResult(privacyMode, partial2) {
  return {
    result: {
      case: void 0,
      value: void 0
    },
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedAskQuestionSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    answers: msg.answers.map(v2 => toRedactedAskQuestionSuccess_Answer(v2, privacyMode))
  };
}
function fromRedactedAskQuestionSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionSuccess({
    answers: msg.answers.map(v2 => fromRedactedAskQuestionSuccess_Answer(v2, purpose, opts))
  });
}
function createRedactedAskQuestionSuccess(privacyMode, partial2) {
  return {
    answers: [],
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedAskQuestionSuccess_Answer(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    questionId: msg.questionId,
    selectedOptionIds: msg.selectedOptionIds,
    freeformText: createRedactedString(msg.freeformText, DataClassification.CODE, "freeform_text", privacyMode)
  };
}
function fromRedactedAskQuestionSuccess_Answer(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionSuccess_Answer({
    questionId: msg.questionId,
    selectedOptionIds: msg.selectedOptionIds,
    freeformText: msg.freeformText.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function createRedactedAskQuestionSuccess_Answer(privacyMode, partial2) {
  return {
    questionId: "",
    selectedOptionIds: [],
    freeformText: createRedactedString("", DataClassification.CODE, "freeform_text", privacyMode),
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedAskQuestionError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    errorMessage: createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode)
  };
}
function fromRedactedAskQuestionError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionError({
    errorMessage: msg.errorMessage.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedAskQuestionRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedAskQuestionRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_ask_question_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/ask_question_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_ask_question_tool_pb();
  }
});
function toRedactedAwaitArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    taskId: msg.taskId,
    blockUntilMs: msg.blockUntilMs,
    regex: msg.regex !== void 0 ? createRedactedString(msg.regex, DataClassification.CODE, "regex", privacyMode) : void 0
  };
}
function fromRedactedAwaitArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AwaitArgs({
    taskId: msg.taskId,
    blockUntilMs: msg.blockUntilMs,
    regex: msg.regex?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedAwaitTaskComplete(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    taskId: msg.taskId,
    runtimeMs: msg.runtimeMs,
    outputFilePath: createRedactedString(msg.outputFilePath, DataClassification.PATH, "output_file_path", privacyMode),
    outputLength: msg.outputLength,
    regexRequested: msg.regexRequested,
    regexMatch: msg.regexMatch !== void 0 ? createRedactedString(msg.regexMatch, DataClassification.CODE, "regex_match", privacyMode) : void 0,
    exitCode: msg.exitCode,
    wakeReason: msg.wakeReason
  };
}
function fromRedactedAwaitTaskComplete(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AwaitTaskComplete({
    taskId: msg.taskId,
    runtimeMs: msg.runtimeMs,
    outputFilePath: msg.outputFilePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputLength: msg.outputLength,
    regexRequested: msg.regexRequested,
    regexMatch: msg.regexMatch?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    exitCode: msg.exitCode,
    wakeReason: msg.wakeReason
  });
}
function toRedactedAwaitTaskStillRunning(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    taskId: msg.taskId,
    runtimeMs: msg.runtimeMs,
    outputFilePath: createRedactedString(msg.outputFilePath, DataClassification.PATH, "output_file_path", privacyMode),
    outputLength: msg.outputLength,
    regexRequested: msg.regexRequested,
    regexMatch: msg.regexMatch !== void 0 ? createRedactedString(msg.regexMatch, DataClassification.CODE, "regex_match", privacyMode) : void 0,
    wakeReason: msg.wakeReason
  };
}
function fromRedactedAwaitTaskStillRunning(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AwaitTaskStillRunning({
    taskId: msg.taskId,
    runtimeMs: msg.runtimeMs,
    outputFilePath: msg.outputFilePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputLength: msg.outputLength,
    regexRequested: msg.regexRequested,
    regexMatch: msg.regexMatch?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    wakeReason: msg.wakeReason
  });
}
function toRedactedAwaitError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedAwaitError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AwaitError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedAwaitSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    awaitResult: toRedactedAwaitSuccess_await_result(msg.awaitResult, privacyMode)
  };
}
function toRedactedAwaitSuccess_await_result(oneof, privacyMode) {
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
        value: toRedactedAwaitTaskComplete(oneof.value, privacyMode)
      };
    case "stillRunning":
      return {
        case: "stillRunning",
        value: toRedactedAwaitTaskStillRunning(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedAwaitSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AwaitSuccess({
    awaitResult: fromRedactedAwaitSuccess_await_result(msg.awaitResult, purpose, opts)
  });
}
function fromRedactedAwaitSuccess_await_result(oneof, purpose, opts) {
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
        value: fromRedactedAwaitTaskComplete(oneof.value, purpose, opts)
      };
    case "stillRunning":
      return {
        case: "stillRunning",
        value: fromRedactedAwaitTaskStillRunning(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedAwaitResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedAwaitResult_result(msg.result, privacyMode)
  };
}
function toRedactedAwaitResult_result(oneof, privacyMode) {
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
        value: toRedactedAwaitTaskComplete(oneof.value, privacyMode)
      };
    case "stillRunning":
      return {
        case: "stillRunning",
        value: toRedactedAwaitTaskStillRunning(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedAwaitError(oneof.value, privacyMode)
      };
    case "success":
      return {
        case: "success",
        value: toRedactedAwaitSuccess(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedAwaitResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AwaitResult({
    result: fromRedactedAwaitResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedAwaitResult_result(oneof, purpose, opts) {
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
        value: fromRedactedAwaitTaskComplete(oneof.value, purpose, opts)
      };
    case "stillRunning":
      return {
        case: "stillRunning",
        value: fromRedactedAwaitTaskStillRunning(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedAwaitError(oneof.value, purpose, opts)
      };
    case "success":
      return {
        case: "success",
        value: fromRedactedAwaitSuccess(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedAwaitToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedAwaitArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedAwaitResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedAwaitToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AwaitToolCall({
    args: msg.args !== void 0 ? fromRedactedAwaitArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedAwaitResult(msg.result, purpose, opts) : void 0
  });
}
var init_await_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/await_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_await_tool_pb();
  }
});
function toRedactedBlameByFilePathArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    filePath: createRedactedString(msg.filePath, DataClassification.PATH, "file_path", privacyMode),
    startLine: msg.startLine,
    endLine: msg.endLine
  };
}
function fromRedactedBlameByFilePathArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BlameByFilePathArgs({
    filePath: msg.filePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    startLine: msg.startLine,
    endLine: msg.endLine
  });
}
function toRedactedBlameByFilePathSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode)
  };
}
function fromRedactedBlameByFilePathSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BlameByFilePathSuccess({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedBlameByFilePathError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    errorMessage: createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode)
  };
}
function fromRedactedBlameByFilePathError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BlameByFilePathError({
    errorMessage: msg.errorMessage.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedBlameByFilePathResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedBlameByFilePathResult_result(msg.result, privacyMode)
  };
}
function toRedactedBlameByFilePathResult_result(oneof, privacyMode) {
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
        value: toRedactedBlameByFilePathSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedBlameByFilePathError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedBlameByFilePathResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BlameByFilePathResult({
    result: fromRedactedBlameByFilePathResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedBlameByFilePathResult_result(oneof, purpose, opts) {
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
        value: fromRedactedBlameByFilePathSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedBlameByFilePathError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedBlameByFilePathToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedBlameByFilePathArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedBlameByFilePathResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedBlameByFilePathToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BlameByFilePathToolCall({
    args: msg.args !== void 0 ? fromRedactedBlameByFilePathArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedBlameByFilePathResult(msg.result, purpose, opts) : void 0
  });
}
var init_blame_by_file_path_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/blame_by_file_path_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_blame_by_file_path_tool_pb();
  }
});
function toRedactedCloudCanvasToolDiagnosticPosition(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    line: msg.line,
    character: msg.character
  };
}
function fromRedactedCloudCanvasToolDiagnosticPosition(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CloudCanvasToolDiagnosticPosition({
    line: msg.line,
    character: msg.character
  });
}
function toRedactedCloudCanvasToolDiagnosticRange(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    start: msg.start !== void 0 ? toRedactedCloudCanvasToolDiagnosticPosition(msg.start, privacyMode) : void 0,
    end: msg.end !== void 0 ? toRedactedCloudCanvasToolDiagnosticPosition(msg.end, privacyMode) : void 0
  };
}
function fromRedactedCloudCanvasToolDiagnosticRange(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CloudCanvasToolDiagnosticRange({
    start: msg.start !== void 0 ? fromRedactedCloudCanvasToolDiagnosticPosition(msg.start, purpose, opts) : void 0,
    end: msg.end !== void 0 ? fromRedactedCloudCanvasToolDiagnosticPosition(msg.end, purpose, opts) : void 0
  });
}
function toRedactedCloudCanvasToolDiagnostic(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode),
    code: msg.code,
    severity: msg.severity,
    range: msg.range !== void 0 ? toRedactedCloudCanvasToolDiagnosticRange(msg.range, privacyMode) : void 0
  };
}
function fromRedactedCloudCanvasToolDiagnostic(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CloudCanvasToolDiagnostic({
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    code: msg.code,
    severity: msg.severity,
    range: msg.range !== void 0 ? fromRedactedCloudCanvasToolDiagnosticRange(msg.range, purpose, opts) : void 0
  });
}
function toRedactedWriteCanvasArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    contents: createRedactedString(msg.contents, DataClassification.CODE, "contents", privacyMode),
    canvasId: msg.canvasId,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0
  };
}
function fromRedactedWriteCanvasArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteCanvasArgs({
    contents: msg.contents.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    canvasId: msg.canvasId,
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWriteCanvasSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    canvasId: msg.canvasId,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    url: createRedactedString(msg.url, DataClassification.PATH, "url", privacyMode)
  };
}
function fromRedactedWriteCanvasSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteCanvasSuccess({
    canvasId: msg.canvasId,
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    url: msg.url.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWriteCanvasFailure(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: msg.reason,
    diagnostics: msg.diagnostics.map(v2 => toRedactedCloudCanvasToolDiagnostic(v2, privacyMode)),
    detail: msg.detail !== void 0 ? createRedactedString(msg.detail, DataClassification.CODE, "detail", privacyMode) : void 0
  };
}
function fromRedactedWriteCanvasFailure(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteCanvasFailure({
    reason: msg.reason,
    diagnostics: msg.diagnostics.map(v2 => fromRedactedCloudCanvasToolDiagnostic(v2, purpose, opts)),
    detail: msg.detail?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedWriteCanvasResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedWriteCanvasResult_result(msg.result, privacyMode)
  };
}
function toRedactedWriteCanvasResult_result(oneof, privacyMode) {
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
        value: toRedactedWriteCanvasSuccess(oneof.value, privacyMode)
      };
    case "failure":
      return {
        case: "failure",
        value: toRedactedWriteCanvasFailure(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedWriteCanvasResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteCanvasResult({
    result: fromRedactedWriteCanvasResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedWriteCanvasResult_result(oneof, purpose, opts) {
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
        value: fromRedactedWriteCanvasSuccess(oneof.value, purpose, opts)
      };
    case "failure":
      return {
        case: "failure",
        value: fromRedactedWriteCanvasFailure(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedWriteCanvasToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedWriteCanvasArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedWriteCanvasResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedWriteCanvasToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WriteCanvasToolCall({
    args: msg.args !== void 0 ? fromRedactedWriteCanvasArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedWriteCanvasResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedReadCanvasArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    canvasId: msg.canvasId,
    url: msg.url !== void 0 ? createRedactedString(msg.url, DataClassification.PATH, "url", privacyMode) : void 0
  };
}
function fromRedactedReadCanvasArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadCanvasArgs({
    canvasId: msg.canvasId,
    url: msg.url?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadCanvasSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    canvasId: msg.canvasId,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    url: createRedactedString(msg.url, DataClassification.PATH, "url", privacyMode),
    source: createRedactedString(msg.source, DataClassification.CODE, "source", privacyMode)
  };
}