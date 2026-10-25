function toRedactedHeartbeatUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedHeartbeatUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new HeartbeatUpdate({});
}
function toRedactedSummaryCompletedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    hookMessage: msg.hookMessage !== void 0 ? createRedactedString(msg.hookMessage, DataClassification.CODE, "hook_message", privacyMode) : void 0,
    failed: msg.failed
  };
}
function fromRedactedSummaryCompletedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SummaryCompletedUpdate({
    hookMessage: msg.hookMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    failed: msg.failed
  });
}
function toRedactedShellOutputDeltaUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    event: toRedactedShellOutputDeltaUpdate_event(msg.event, privacyMode)
  };
}
function toRedactedShellOutputDeltaUpdate_event(oneof, privacyMode) {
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
        value: toRedactedShellStreamStdout(oneof.value, privacyMode)
      };
    case "stderr":
      return {
        case: "stderr",
        value: toRedactedShellStreamStderr(oneof.value, privacyMode)
      };
    case "exit":
      return {
        case: "exit",
        value: toRedactedShellStreamExit(oneof.value, privacyMode)
      };
    case "start":
      return {
        case: "start",
        value: toRedactedShellStreamStart(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedShellOutputDeltaUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellOutputDeltaUpdate({
    event: fromRedactedShellOutputDeltaUpdate_event(msg.event, purpose, opts)
  });
}
function fromRedactedShellOutputDeltaUpdate_event(oneof, purpose, opts) {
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
        value: fromRedactedShellStreamStdout(oneof.value, purpose, opts)
      };
    case "stderr":
      return {
        case: "stderr",
        value: fromRedactedShellStreamStderr(oneof.value, purpose, opts)
      };
    case "exit":
      return {
        case: "exit",
        value: fromRedactedShellStreamExit(oneof.value, purpose, opts)
      };
    case "start":
      return {
        case: "start",
        value: fromRedactedShellStreamStart(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedTurnEndedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    inputTokens: msg.inputTokens,
    outputTokens: msg.outputTokens,
    cacheReadTokens: msg.cacheReadTokens,
    cacheWriteTokens: msg.cacheWriteTokens,
    reasoningTokens: msg.reasoningTokens,
    endedAtMs: msg.endedAtMs
  };
}
function fromRedactedTurnEndedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TurnEndedUpdate({
    inputTokens: msg.inputTokens,
    outputTokens: msg.outputTokens,
    cacheReadTokens: msg.cacheReadTokens,
    cacheWriteTokens: msg.cacheWriteTokens,
    reasoningTokens: msg.reasoningTokens,
    endedAtMs: msg.endedAtMs
  });
}
function toRedactedUserMessageAppendedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    userMessage: msg.userMessage !== void 0 ? toRedactedUserMessage2(msg.userMessage, privacyMode) : void 0
  };
}
function fromRedactedUserMessageAppendedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UserMessageAppendedUpdate({
    userMessage: msg.userMessage !== void 0 ? fromRedactedUserMessage2(msg.userMessage, purpose, opts) : void 0
  });
}
function toRedactedStepStartedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    stepId: msg.stepId
  };
}
function fromRedactedStepStartedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StepStartedUpdate({
    stepId: msg.stepId
  });
}
function toRedactedToolRequestsListedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    callCount: msg.callCount
  };
}
function fromRedactedToolRequestsListedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ToolRequestsListedUpdate({
    callCount: msg.callCount
  });
}
function toRedactedStepCompletedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    stepId: msg.stepId,
    stepDurationMs: msg.stepDurationMs
  };
}
function fromRedactedStepCompletedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StepCompletedUpdate({
    stepId: msg.stepId,
    stepDurationMs: msg.stepDurationMs
  });
}
function toRedactedActiveBranchChange(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    branchName: msg.branchName
  };
}
function fromRedactedActiveBranchChange(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ActiveBranchChange({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    branchName: msg.branchName
  });
}
function toRedactedFeedbackRequestCategory(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    label: msg.label
  };
}
function fromRedactedFeedbackRequestCategory(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FeedbackRequestCategory({
    id: msg.id,
    label: msg.label
  });
}
function toRedactedFeedbackRequestCategoryGroup(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    prompt: msg.prompt,
    categories: msg.categories.map(v2 => toRedactedFeedbackRequestCategory(v2, privacyMode))
  };
}
function fromRedactedFeedbackRequestCategoryGroup(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FeedbackRequestCategoryGroup({
    id: msg.id,
    prompt: msg.prompt,
    categories: msg.categories.map(v2 => fromRedactedFeedbackRequestCategory(v2, purpose, opts))
  });
}
function toRedactedFeedbackRequestUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    requestId: msg.requestId,
    canonicalModelName: msg.canonicalModelName,
    categories: msg.categories.map(v2 => toRedactedFeedbackRequestCategory(v2, privacyMode)),
    categoryGroups: msg.categoryGroups.map(v2 => toRedactedFeedbackRequestCategoryGroup(v2, privacyMode)),
    showFormImmediately: msg.showFormImmediately,
    title: msg.title,
    negativeTitle: msg.negativeTitle,
    commentPlaceholder: msg.commentPlaceholder
  };
}
function fromRedactedFeedbackRequestUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FeedbackRequestUpdate({
    requestId: msg.requestId,
    canonicalModelName: msg.canonicalModelName,
    categories: msg.categories.map(v2 => fromRedactedFeedbackRequestCategory(v2, purpose, opts)),
    categoryGroups: msg.categoryGroups.map(v2 => fromRedactedFeedbackRequestCategoryGroup(v2, purpose, opts)),
    showFormImmediately: msg.showFormImmediately,
    title: msg.title,
    negativeTitle: msg.negativeTitle,
    commentPlaceholder: msg.commentPlaceholder
  });
}
function toRedactedResponseComparisonStarted(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    displayOrder: msg.displayOrder,
    parentInvocationId: msg.parentInvocationId,
    alternateInvocationId: msg.alternateInvocationId,
    parentResponse: createRedactedString(msg.parentResponse, DataClassification.CODE, "parent_response", privacyMode),
    comparisonConfigId: msg.comparisonConfigId,
    alternateModelId: msg.alternateModelId
  };
}
function fromRedactedResponseComparisonStarted(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ResponseComparisonStarted({
    displayOrder: msg.displayOrder,
    parentInvocationId: msg.parentInvocationId,
    alternateInvocationId: msg.alternateInvocationId,
    parentResponse: msg.parentResponse.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    comparisonConfigId: msg.comparisonConfigId,
    alternateModelId: msg.alternateModelId
  });
}
function toRedactedResponseComparisonTextDelta(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode)
  };
}
function fromRedactedResponseComparisonTextDelta(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ResponseComparisonTextDelta({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedResponseComparisonCompleted(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedResponseComparisonCompleted(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ResponseComparisonCompleted({});
}
function toRedactedResponseComparisonSkipped(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: msg.reason
  };
}
function fromRedactedResponseComparisonSkipped(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ResponseComparisonSkipped({
    reason: msg.reason
  });
}
function toRedactedResponseComparisonUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    comparisonId: msg.comparisonId,
    event: toRedactedResponseComparisonUpdate_event(msg.event, privacyMode)
  };
}
function toRedactedResponseComparisonUpdate_event(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "started":
      return {
        case: "started",
        value: toRedactedResponseComparisonStarted(oneof.value, privacyMode)
      };
    case "textDelta":
      return {
        case: "textDelta",
        value: toRedactedResponseComparisonTextDelta(oneof.value, privacyMode)
      };
    case "completed":
      return {
        case: "completed",
        value: toRedactedResponseComparisonCompleted(oneof.value, privacyMode)
      };
    case "skipped":
      return {
        case: "skipped",
        value: toRedactedResponseComparisonSkipped(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedResponseComparisonUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ResponseComparisonUpdate({
    comparisonId: msg.comparisonId,
    event: fromRedactedResponseComparisonUpdate_event(msg.event, purpose, opts)
  });
}
function fromRedactedResponseComparisonUpdate_event(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "started":
      return {
        case: "started",
        value: fromRedactedResponseComparisonStarted(oneof.value, purpose, opts)
      };
    case "textDelta":
      return {
        case: "textDelta",
        value: fromRedactedResponseComparisonTextDelta(oneof.value, purpose, opts)
      };
    case "completed":
      return {
        case: "completed",
        value: fromRedactedResponseComparisonCompleted(oneof.value, purpose, opts)
      };
    case "skipped":
      return {
        case: "skipped",
        value: fromRedactedResponseComparisonSkipped(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedInteractionUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    messageStartedAtMs: msg.messageStartedAtMs,
    message: toRedactedInteractionUpdate_message(msg.message, privacyMode)
  };
}
function toRedactedInteractionUpdate_message(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "textDelta":
      return {
        case: "textDelta",
        value: toRedactedTextDeltaUpdate(oneof.value, privacyMode)
      };
    case "partialToolCall":
      return {
        case: "partialToolCall",
        value: toRedactedPartialToolCallUpdate(oneof.value, privacyMode)
      };
    case "toolCallDelta":
      return {
        case: "toolCallDelta",
        value: toRedactedToolCallDeltaUpdate(oneof.value, privacyMode)
      };
    case "toolCallStarted":
      return {
        case: "toolCallStarted",
        value: toRedactedToolCallStartedUpdate(oneof.value, privacyMode)
      };
    case "toolCallCompleted":
      return {
        case: "toolCallCompleted",
        value: toRedactedToolCallCompletedUpdate(oneof.value, privacyMode)
      };
    case "thinkingDelta":
      return {
        case: "thinkingDelta",
        value: toRedactedThinkingDeltaUpdate(oneof.value, privacyMode)
      };
    case "thinkingCompleted":
      return {
        case: "thinkingCompleted",
        value: toRedactedThinkingCompletedUpdate(oneof.value, privacyMode)
      };
    case "userMessageAppended":
      return {
        case: "userMessageAppended",
        value: toRedactedUserMessageAppendedUpdate(oneof.value, privacyMode)
      };
    case "tokenDelta":
      return {
        case: "tokenDelta",
        value: toRedactedTokenDeltaUpdate(oneof.value, privacyMode)
      };
    case "summary":
      return {
        case: "summary",
        value: toRedactedSummaryUpdate(oneof.value, privacyMode)
      };
    case "summaryStarted":
      return {
        case: "summaryStarted",
        value: toRedactedSummaryStartedUpdate(oneof.value, privacyMode)
      };
    case "summaryCompleted":
      return {
        case: "summaryCompleted",
        value: toRedactedSummaryCompletedUpdate(oneof.value, privacyMode)
      };
    case "shellOutputDelta":
      return {
        case: "shellOutputDelta",
        value: toRedactedShellOutputDeltaUpdate(oneof.value, privacyMode)
      };
    case "heartbeat":
      return {
        case: "heartbeat",
        value: toRedactedHeartbeatUpdate(oneof.value, privacyMode)
      };
    case "turnEnded":
      return {
        case: "turnEnded",
        value: toRedactedTurnEndedUpdate(oneof.value, privacyMode)
      };
    case "stepStarted":
      return {
        case: "stepStarted",
        value: toRedactedStepStartedUpdate(oneof.value, privacyMode)
      };
    case "stepCompleted":
      return {
        case: "stepCompleted",
        value: toRedactedStepCompletedUpdate(oneof.value, privacyMode)
      };
    case "toolRequestsListed":
      return {
        case: "toolRequestsListed",
        value: toRedactedToolRequestsListedUpdate(oneof.value, privacyMode)
      };
    case "postRequestPrompt":
      return {
        case: "postRequestPrompt",
        value: toRedactedPostRequestPromptUpdate(oneof.value, privacyMode)
      };
    case "activeBranchChange":
      return {
        case: "activeBranchChange",
        value: toRedactedActiveBranchChange(oneof.value, privacyMode)
      };
    case "feedbackRequest":
      return {
        case: "feedbackRequest",
        value: toRedactedFeedbackRequestUpdate(oneof.value, privacyMode)
      };
    case "responseComparison":
      return {
        case: "responseComparison",
        value: toRedactedResponseComparisonUpdate(oneof.value, privacyMode)
      };
    case "contextInjectionState":
      return {
        case: "contextInjectionState",
        value: toRedactedContextInjectionStateUpdate(oneof.value, privacyMode)
      };
    case "routedModel":
      return {
        case: "routedModel",
        value: toRedactedRoutedModelUpdate(oneof.value, privacyMode)
      };
    case "grokBotNudge":
      return {
        case: "grokBotNudge",
        value: toRedactedGrokBotNudgeUpdate(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedInteractionUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new InteractionUpdate({
    messageStartedAtMs: msg.messageStartedAtMs,
    message: fromRedactedInteractionUpdate_message(msg.message, purpose, opts)
  });
}
function fromRedactedInteractionUpdate_message(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "textDelta":
      return {
        case: "textDelta",
        value: fromRedactedTextDeltaUpdate(oneof.value, purpose, opts)
      };
    case "partialToolCall":
      return {
        case: "partialToolCall",
        value: fromRedactedPartialToolCallUpdate(oneof.value, purpose, opts)
      };
    case "toolCallDelta":
      return {
        case: "toolCallDelta",
        value: fromRedactedToolCallDeltaUpdate(oneof.value, purpose, opts)
      };
    case "toolCallStarted":
      return {
        case: "toolCallStarted",
        value: fromRedactedToolCallStartedUpdate(oneof.value, purpose, opts)
      };
    case "toolCallCompleted":
      return {
        case: "toolCallCompleted",
        value: fromRedactedToolCallCompletedUpdate(oneof.value, purpose, opts)
      };
    case "thinkingDelta":
      return {
        case: "thinkingDelta",
        value: fromRedactedThinkingDeltaUpdate(oneof.value, purpose, opts)
      };
    case "thinkingCompleted":
      return {
        case: "thinkingCompleted",
        value: fromRedactedThinkingCompletedUpdate(oneof.value, purpose, opts)
      };
    case "userMessageAppended":
      return {
        case: "userMessageAppended",
        value: fromRedactedUserMessageAppendedUpdate(oneof.value, purpose, opts)
      };
    case "tokenDelta":
      return {
        case: "tokenDelta",
        value: fromRedactedTokenDeltaUpdate(oneof.value, purpose, opts)
      };
    case "summary":
      return {
        case: "summary",
        value: fromRedactedSummaryUpdate(oneof.value, purpose, opts)
      };
    case "summaryStarted":
      return {
        case: "summaryStarted",
        value: fromRedactedSummaryStartedUpdate(oneof.value, purpose, opts)
      };
    case "summaryCompleted":
      return {
        case: "summaryCompleted",
        value: fromRedactedSummaryCompletedUpdate(oneof.value, purpose, opts)
      };
    case "shellOutputDelta":
      return {
        case: "shellOutputDelta",
        value: fromRedactedShellOutputDeltaUpdate(oneof.value, purpose, opts)
      };
    case "heartbeat":
      return {
        case: "heartbeat",
        value: fromRedactedHeartbeatUpdate(oneof.value, purpose, opts)
      };
    case "turnEnded":
      return {
        case: "turnEnded",
        value: fromRedactedTurnEndedUpdate(oneof.value, purpose, opts)
      };
    case "stepStarted":
      return {
        case: "stepStarted",
        value: fromRedactedStepStartedUpdate(oneof.value, purpose, opts)
      };
    case "stepCompleted":
      return {
        case: "stepCompleted",
        value: fromRedactedStepCompletedUpdate(oneof.value, purpose, opts)
      };
    case "toolRequestsListed":
      return {
        case: "toolRequestsListed",
        value: fromRedactedToolRequestsListedUpdate(oneof.value, purpose, opts)
      };
    case "postRequestPrompt":
      return {
        case: "postRequestPrompt",
        value: fromRedactedPostRequestPromptUpdate(oneof.value, purpose, opts)
      };
    case "activeBranchChange":
      return {
        case: "activeBranchChange",
        value: fromRedactedActiveBranchChange(oneof.value, purpose, opts)
      };
    case "feedbackRequest":
      return {
        case: "feedbackRequest",
        value: fromRedactedFeedbackRequestUpdate(oneof.value, purpose, opts)
      };
    case "responseComparison":
      return {
        case: "responseComparison",
        value: fromRedactedResponseComparisonUpdate(oneof.value, purpose, opts)
      };
    case "contextInjectionState":
      return {
        case: "contextInjectionState",
        value: fromRedactedContextInjectionStateUpdate(oneof.value, purpose, opts)
      };
    case "routedModel":
      return {
        case: "routedModel",
        value: fromRedactedRoutedModelUpdate(oneof.value, purpose, opts)
      };
    case "grokBotNudge":
      return {
        case: "grokBotNudge",
        value: fromRedactedGrokBotNudgeUpdate(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedContextInjectionStateUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    injectionId: msg.injectionId,
    state: msg.state !== void 0 ? toRedactedContextInjectionState(msg.state, privacyMode) : void 0
  };
}
function fromRedactedContextInjectionStateUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ContextInjectionStateUpdate({
    injectionId: msg.injectionId,
    state: msg.state !== void 0 ? fromRedactedContextInjectionState(msg.state, purpose, opts) : void 0
  });
}
function toRedactedPostRequestPromptUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    title: msg.title,
    message: msg.message,
    buttonLabel: msg.buttonLabel,
    buttonUrl: msg.buttonUrl
  };
}
function fromRedactedPostRequestPromptUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PostRequestPromptUpdate({
    title: msg.title,
    message: msg.message,
    buttonLabel: msg.buttonLabel,
    buttonUrl: msg.buttonUrl
  });
}
function toRedactedGrokBotNudgeUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    job: msg.job,
    description: msg.description,
    showNumber: msg.showNumber
  };
}
function fromRedactedGrokBotNudgeUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GrokBotNudgeUpdate({
    job: msg.job,
    description: msg.description,
    showNumber: msg.showNumber
  });
}
function toRedactedInteractionQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    query: toRedactedInteractionQuery_query(msg.query, privacyMode)
  };
}
function toRedactedInteractionQuery_query(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "webSearchRequestQuery":
      return {
        case: "webSearchRequestQuery",
        value: toRedactedWebSearchRequestQuery(oneof.value, privacyMode)
      };
    case "askQuestionInteractionQuery":
      return {
        case: "askQuestionInteractionQuery",
        value: toRedactedAskQuestionInteractionQuery(oneof.value, privacyMode)
      };
    case "switchModeRequestQuery":
      return {
        case: "switchModeRequestQuery",
        value: toRedactedSwitchModeRequestQuery(oneof.value, privacyMode)
      };
    case "createPlanRequestQuery":
      return {
        case: "createPlanRequestQuery",
        value: toRedactedCreatePlanRequestQuery(oneof.value, privacyMode)
      };
    case "setupVmEnvironmentArgs":
      return {
        case: "setupVmEnvironmentArgs",
        value: toRedactedSetupVmEnvironmentArgs(oneof.value, privacyMode)
      };
    case "webFetchRequestQuery":
      return {
        case: "webFetchRequestQuery",
        value: toRedactedWebFetchRequestQuery(oneof.value, privacyMode)
      };
    case "prManagementRequestQuery":
      return {
        case: "prManagementRequestQuery",
        value: toRedactedPrManagementRequestQuery(oneof.value, privacyMode)
      };
    case "mcpAuthRequestQuery":
      return {
        case: "mcpAuthRequestQuery",
        value: toRedactedMcpAuthRequestQuery(oneof.value, privacyMode)
      };
    case "generateImageRequestQuery":
      return {
        case: "generateImageRequestQuery",
        value: toRedactedGenerateImageRequestQuery(oneof.value, privacyMode)
      };
    case "replaceEnvArgs":
      return {
        case: "replaceEnvArgs",
        value: toRedactedReplaceEnvArgs(oneof.value, privacyMode)
      };
    case "connectScmRequestQuery":
      return {
        case: "connectScmRequestQuery",
        value: toRedactedConnectScmRequestQuery(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedInteractionQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new InteractionQuery({
    id: msg.id,
    query: fromRedactedInteractionQuery_query(msg.query, purpose, opts)
  });
}
function fromRedactedInteractionQuery_query(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "webSearchRequestQuery":
      return {
        case: "webSearchRequestQuery",
        value: fromRedactedWebSearchRequestQuery(oneof.value, purpose, opts)
      };
    case "askQuestionInteractionQuery":
      return {
        case: "askQuestionInteractionQuery",
        value: fromRedactedAskQuestionInteractionQuery(oneof.value, purpose, opts)
      };
    case "switchModeRequestQuery":
      return {
        case: "switchModeRequestQuery",
        value: fromRedactedSwitchModeRequestQuery(oneof.value, purpose, opts)
      };
    case "createPlanRequestQuery":
      return {
        case: "createPlanRequestQuery",
        value: fromRedactedCreatePlanRequestQuery(oneof.value, purpose, opts)
      };
    case "setupVmEnvironmentArgs":
      return {
        case: "setupVmEnvironmentArgs",
        value: fromRedactedSetupVmEnvironmentArgs(oneof.value, purpose, opts)
      };
    case "webFetchRequestQuery":
      return {
        case: "webFetchRequestQuery",
        value: fromRedactedWebFetchRequestQuery(oneof.value, purpose, opts)
      };
    case "prManagementRequestQuery":
      return {
        case: "prManagementRequestQuery",
        value: fromRedactedPrManagementRequestQuery(oneof.value, purpose, opts)
      };
    case "mcpAuthRequestQuery":
      return {
        case: "mcpAuthRequestQuery",
        value: fromRedactedMcpAuthRequestQuery(oneof.value, purpose, opts)
      };
    case "generateImageRequestQuery":
      return {
        case: "generateImageRequestQuery",
        value: fromRedactedGenerateImageRequestQuery(oneof.value, purpose, opts)
      };
    case "replaceEnvArgs":
      return {
        case: "replaceEnvArgs",
        value: fromRedactedReplaceEnvArgs(oneof.value, purpose, opts)
      };
    case "connectScmRequestQuery":
      return {
        case: "connectScmRequestQuery",
        value: fromRedactedConnectScmRequestQuery(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedInteractionResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    result: toRedactedInteractionResponse_result(msg.result, privacyMode)
  };
}
function toRedactedInteractionResponse_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "webSearchRequestResponse":
      return {
        case: "webSearchRequestResponse",
        value: toRedactedWebSearchRequestResponse(oneof.value, privacyMode)
      };
    case "askQuestionInteractionResponse":
      return {
        case: "askQuestionInteractionResponse",
        value: toRedactedAskQuestionInteractionResponse(oneof.value, privacyMode)
      };
    case "switchModeRequestResponse":
      return {
        case: "switchModeRequestResponse",
        value: toRedactedSwitchModeRequestResponse(oneof.value, privacyMode)
      };
    case "createPlanRequestResponse":
      return {
        case: "createPlanRequestResponse",
        value: toRedactedCreatePlanRequestResponse(oneof.value, privacyMode)
      };
    case "setupVmEnvironmentResult":
      return {
        case: "setupVmEnvironmentResult",
        value: toRedactedSetupVmEnvironmentResult(oneof.value, privacyMode)
      };
    case "webFetchRequestResponse":
      return {
        case: "webFetchRequestResponse",
        value: toRedactedWebFetchRequestResponse(oneof.value, privacyMode)
      };
    case "prManagementResult":
      return {
        case: "prManagementResult",
        value: toRedactedPrManagementResult(oneof.value, privacyMode)
      };
    case "mcpAuthRequestResponse":
      return {
        case: "mcpAuthRequestResponse",
        value: toRedactedMcpAuthRequestResponse(oneof.value, privacyMode)
      };
    case "generateImageRequestResponse":
      return {
        case: "generateImageRequestResponse",
        value: toRedactedGenerateImageRequestResponse(oneof.value, privacyMode)
      };
    case "replaceEnvResult":
      return {
        case: "replaceEnvResult",
        value: toRedactedReplaceEnvResult(oneof.value, privacyMode)
      };
    case "connectScmRequestResponse":
      return {
        case: "connectScmRequestResponse",
        value: toRedactedConnectScmRequestResponse(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedInteractionResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new InteractionResponse({
    id: msg.id,
    result: fromRedactedInteractionResponse_result(msg.result, purpose, opts)
  });
}
function fromRedactedInteractionResponse_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "webSearchRequestResponse":
      return {
        case: "webSearchRequestResponse",
        value: fromRedactedWebSearchRequestResponse(oneof.value, purpose, opts)
      };
    case "askQuestionInteractionResponse":
      return {
        case: "askQuestionInteractionResponse",
        value: fromRedactedAskQuestionInteractionResponse(oneof.value, purpose, opts)
      };
    case "switchModeRequestResponse":
      return {
        case: "switchModeRequestResponse",
        value: fromRedactedSwitchModeRequestResponse(oneof.value, purpose, opts)
      };
    case "createPlanRequestResponse":
      return {
        case: "createPlanRequestResponse",
        value: fromRedactedCreatePlanRequestResponse(oneof.value, purpose, opts)
      };
    case "setupVmEnvironmentResult":
      return {
        case: "setupVmEnvironmentResult",
        value: fromRedactedSetupVmEnvironmentResult(oneof.value, purpose, opts)
      };
    case "webFetchRequestResponse":
      return {
        case: "webFetchRequestResponse",
        value: fromRedactedWebFetchRequestResponse(oneof.value, purpose, opts)
      };
    case "prManagementResult":
      return {
        case: "prManagementResult",
        value: fromRedactedPrManagementResult(oneof.value, purpose, opts)
      };
    case "mcpAuthRequestResponse":
      return {
        case: "mcpAuthRequestResponse",
        value: fromRedactedMcpAuthRequestResponse(oneof.value, purpose, opts)
      };
    case "generateImageRequestResponse":
      return {
        case: "generateImageRequestResponse",
        value: fromRedactedGenerateImageRequestResponse(oneof.value, purpose, opts)
      };
    case "replaceEnvResult":
      return {
        case: "replaceEnvResult",
        value: fromRedactedReplaceEnvResult(oneof.value, purpose, opts)
      };
    case "connectScmRequestResponse":
      return {
        case: "connectScmRequestResponse",
        value: fromRedactedConnectScmRequestResponse(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedAskQuestionInteractionQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedAskQuestionArgs(msg.args, privacyMode) : void 0,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedAskQuestionInteractionQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionInteractionQuery({
    args: msg.args !== void 0 ? fromRedactedAskQuestionArgs(msg.args, purpose, opts) : void 0,
    toolCallId: msg.toolCallId
  });
}
function toRedactedAskQuestionInteractionResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: msg.result !== void 0 ? toRedactedAskQuestionResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedAskQuestionInteractionResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AskQuestionInteractionResponse({
    result: msg.result !== void 0 ? fromRedactedAskQuestionResult(msg.result, purpose, opts) : void 0
  });
}