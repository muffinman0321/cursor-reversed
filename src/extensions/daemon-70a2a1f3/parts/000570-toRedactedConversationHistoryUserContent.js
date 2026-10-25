function toRedactedConversationHistoryUserContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: toRedactedConversationHistoryUserContent_content(msg.content, privacyMode)
  };
}
function toRedactedConversationHistoryUserContent_content(oneof, privacyMode) {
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
        value: toRedactedConversationHistoryTextContent(oneof.value, privacyMode)
      };
    case "image":
      return {
        case: "image",
        value: toRedactedConversationHistoryImageContent(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedConversationHistoryUserContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryUserContent({
    content: fromRedactedConversationHistoryUserContent_content(msg.content, purpose, opts)
  });
}
function fromRedactedConversationHistoryUserContent_content(oneof, purpose, opts) {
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
        value: fromRedactedConversationHistoryTextContent(oneof.value, purpose, opts)
      };
    case "image":
      return {
        case: "image",
        value: fromRedactedConversationHistoryImageContent(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedConversationHistoryTextContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode)
  };
}
function fromRedactedConversationHistoryTextContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryTextContent({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedConversationHistoryImageContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    data: createRedactedString(msg.data, DataClassification.CODE, "data", privacyMode),
    mimeType: msg.mimeType
  };
}
function fromRedactedConversationHistoryImageContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryImageContent({
    data: msg.data.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    mimeType: msg.mimeType
  });
}
function toRedactedConversationHistoryAssistantMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: msg.content.map(v2 => toRedactedConversationHistoryAssistantContent(v2, privacyMode))
  };
}
function fromRedactedConversationHistoryAssistantMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryAssistantMessage({
    content: msg.content.map(v2 => fromRedactedConversationHistoryAssistantContent(v2, purpose, opts))
  });
}
function toRedactedConversationHistoryAssistantContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: toRedactedConversationHistoryAssistantContent_content(msg.content, privacyMode)
  };
}
function toRedactedConversationHistoryAssistantContent_content(oneof, privacyMode) {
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
        value: toRedactedConversationHistoryTextContent(oneof.value, privacyMode)
      };
    case "reasoning":
      return {
        case: "reasoning",
        value: toRedactedConversationHistoryReasoningContent(oneof.value, privacyMode)
      };
    case "redactedReasoning":
      return {
        case: "redactedReasoning",
        value: toRedactedConversationHistoryRedactedReasoningContent(oneof.value, privacyMode)
      };
    case "toolCall":
      return {
        case: "toolCall",
        value: toRedactedConversationHistoryToolCall(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedConversationHistoryAssistantContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryAssistantContent({
    content: fromRedactedConversationHistoryAssistantContent_content(msg.content, purpose, opts)
  });
}
function fromRedactedConversationHistoryAssistantContent_content(oneof, purpose, opts) {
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
        value: fromRedactedConversationHistoryTextContent(oneof.value, purpose, opts)
      };
    case "reasoning":
      return {
        case: "reasoning",
        value: fromRedactedConversationHistoryReasoningContent(oneof.value, purpose, opts)
      };
    case "redactedReasoning":
      return {
        case: "redactedReasoning",
        value: fromRedactedConversationHistoryRedactedReasoningContent(oneof.value, purpose, opts)
      };
    case "toolCall":
      return {
        case: "toolCall",
        value: fromRedactedConversationHistoryToolCall(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedConversationHistoryReasoningContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    signature: msg.signature !== void 0 ? createRedactedString(msg.signature, DataClassification.CODE, "signature", privacyMode) : void 0
  };
}
function fromRedactedConversationHistoryReasoningContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryReasoningContent({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    signature: msg.signature?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedConversationHistoryRedactedReasoningContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    data: createRedactedString(msg.data, DataClassification.CODE, "data", privacyMode)
  };
}
function fromRedactedConversationHistoryRedactedReasoningContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryRedactedReasoningContent({
    data: msg.data.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedConversationHistoryToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    toolName: msg.toolName,
    argsJson: createRedactedString(msg.argsJson, DataClassification.CODE, "args_json", privacyMode)
  };
}
function fromRedactedConversationHistoryToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryToolCall({
    toolCallId: msg.toolCallId,
    toolName: msg.toolName,
    argsJson: msg.argsJson.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedConversationHistoryToolMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    toolName: msg.toolName,
    content: msg.content.map(v2 => toRedactedConversationHistoryToolResultContent(v2, privacyMode)),
    isError: msg.isError,
    hookAdditionalContexts: msg.hookAdditionalContexts.map(v2 => toRedactedHookAdditionalContext(v2, privacyMode))
  };
}
function fromRedactedConversationHistoryToolMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryToolMessage({
    toolCallId: msg.toolCallId,
    toolName: msg.toolName,
    content: msg.content.map(v2 => fromRedactedConversationHistoryToolResultContent(v2, purpose, opts)),
    isError: msg.isError,
    hookAdditionalContexts: msg.hookAdditionalContexts.map(v2 => fromRedactedHookAdditionalContext(v2, purpose, opts))
  });
}
function toRedactedConversationHistoryToolResultContent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: toRedactedConversationHistoryToolResultContent_content(msg.content, privacyMode)
  };
}
function toRedactedConversationHistoryToolResultContent_content(oneof, privacyMode) {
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
        value: toRedactedConversationHistoryTextContent(oneof.value, privacyMode)
      };
    case "image":
      return {
        case: "image",
        value: toRedactedConversationHistoryImageContent(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedConversationHistoryToolResultContent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationHistoryToolResultContent({
    content: fromRedactedConversationHistoryToolResultContent_content(msg.content, purpose, opts)
  });
}
function fromRedactedConversationHistoryToolResultContent_content(oneof, purpose, opts) {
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
        value: fromRedactedConversationHistoryTextContent(oneof.value, purpose, opts)
      };
    case "image":
      return {
        case: "image",
        value: fromRedactedConversationHistoryImageContent(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedUserMessageAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    userMessage: msg.userMessage !== void 0 ? toRedactedUserMessage2(msg.userMessage, privacyMode) : void 0,
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0,
    sendToInteractionListener: msg.sendToInteractionListener,
    prependUserMessages: msg.prependUserMessages.map(v2 => toRedactedUserMessage2(v2, privacyMode)),
    interruptedPendingToolCallResolutions: msg.interruptedPendingToolCallResolutions !== void 0 ? toRedactedInterruptedPendingToolCallResolutions(msg.interruptedPendingToolCallResolutions, privacyMode) : void 0,
    conversationHistory: msg.conversationHistory !== void 0 ? toRedactedConversationHistory(msg.conversationHistory, privacyMode) : void 0,
    trailingConversationHistory: msg.trailingConversationHistory !== void 0 ? toRedactedConversationHistory(msg.trailingConversationHistory, privacyMode) : void 0
  };
}
function createRedactedUserMessageAction(privacyMode, partial2) {
  return {
    userMessage: void 0,
    requestContext: void 0,
    sendToInteractionListener: void 0,
    prependUserMessages: [],
    interruptedPendingToolCallResolutions: void 0,
    conversationHistory: void 0,
    trailingConversationHistory: void 0,
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedSubscriptionNotificationAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    notifications: msg.notifications.map(v2 => toRedactedUserMessage2(v2, privacyMode)),
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0,
    sendToInteractionListener: msg.sendToInteractionListener
  };
}
function toRedactedGoalContinuationAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function toRedactedInjectContextAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    injectionId: msg.injectionId,
    expectedRunId: msg.expectedRunId,
    payload: toRedactedInjectContextAction_payload(msg.payload, privacyMode)
  };
}
function toRedactedInjectContextAction_payload(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "userContext":
      return {
        case: "userContext",
        value: toRedactedUserContextInjection(oneof.value, privacyMode)
      };
    case "systemContext":
      return {
        case: "systemContext",
        value: toRedactedSystemContextInjection(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedUserContextInjection(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    userMessage: msg.userMessage !== void 0 ? toRedactedUserMessage2(msg.userMessage, privacyMode) : void 0,
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0
  };
}
function toRedactedSystemContextInjection(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    producer: msg.producer,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode)
  };
}
function toRedactedContextInjectionState(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    state: toRedactedContextInjectionState_state(msg.state, privacyMode)
  };
}
function toRedactedContextInjectionState_state(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "queued":
      return {
        case: "queued",
        value: toRedactedContextInjectionQueued(oneof.value, privacyMode)
      };
    case "delivered":
      return {
        case: "delivered",
        value: toRedactedContextInjectionDelivered(oneof.value, privacyMode)
      };
    case "queuedForNextTurn":
      return {
        case: "queuedForNextTurn",
        value: toRedactedContextInjectionQueuedForNextTurn(oneof.value, privacyMode)
      };
    case "cancelled":
      return {
        case: "cancelled",
        value: toRedactedContextInjectionCancelled(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedContextInjectionRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedContextInjectionState(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ContextInjectionState({
    state: fromRedactedContextInjectionState_state(msg.state, purpose, opts)
  });
}
function fromRedactedContextInjectionState_state(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "queued":
      return {
        case: "queued",
        value: fromRedactedContextInjectionQueued(oneof.value, purpose, opts)
      };
    case "delivered":
      return {
        case: "delivered",
        value: fromRedactedContextInjectionDelivered(oneof.value, purpose, opts)
      };
    case "queuedForNextTurn":
      return {
        case: "queuedForNextTurn",
        value: fromRedactedContextInjectionQueuedForNextTurn(oneof.value, purpose, opts)
      };
    case "cancelled":
      return {
        case: "cancelled",
        value: fromRedactedContextInjectionCancelled(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedContextInjectionRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedContextInjectionQueued(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedContextInjectionQueued(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ContextInjectionQueued({});
}
function toRedactedContextInjectionDelivered(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    step: msg.step,
    deliveryBatchId: msg.deliveryBatchId,
    deliveredAtMs: msg.deliveredAtMs
  };
}
function fromRedactedContextInjectionDelivered(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ContextInjectionDelivered({
    step: msg.step,
    deliveryBatchId: msg.deliveryBatchId,
    deliveredAtMs: msg.deliveredAtMs
  });
}
function toRedactedContextInjectionQueuedForNextTurn(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedContextInjectionQueuedForNextTurn(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ContextInjectionQueuedForNextTurn({});
}
function toRedactedContextInjectionCancelled(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedContextInjectionCancelled(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ContextInjectionCancelled({});
}
function toRedactedContextInjectionRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: msg.reason
  };
}
function fromRedactedContextInjectionRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ContextInjectionRejected({
    reason: msg.reason
  });
}
function toRedactedSubmittedCustomMode(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: createRedactedString(msg.id, DataClassification.PATH, "id", privacyMode),
    label: msg.label,
    source: msg.source,
    sourcePath: msg.sourcePath !== void 0 ? createRedactedString(msg.sourcePath, DataClassification.PATH, "source_path", privacyMode) : void 0,
    sourceHash: msg.sourceHash,
    managedSkillId: msg.managedSkillId,
    pluginId: msg.pluginId,
    pluginSnapshotToken: msg.pluginSnapshotToken !== void 0 ? createRedactedString(msg.pluginSnapshotToken, DataClassification.CREDENTIALS, "plugin_snapshot_token", privacyMode) : void 0
  };
}
function fromRedactedSubmittedCustomMode(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubmittedCustomMode({
    id: msg.id.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    label: msg.label,
    source: msg.source,
    sourcePath: msg.sourcePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    sourceHash: msg.sourceHash,
    managedSkillId: msg.managedSkillId,
    pluginId: msg.pluginId,
    pluginSnapshotToken: msg.pluginSnapshotToken?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSubmittedExitedCustomMode(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: createRedactedString(msg.id, DataClassification.PATH, "id", privacyMode),
    label: msg.label
  };
}
function fromRedactedSubmittedExitedCustomMode(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubmittedExitedCustomMode({
    id: msg.id.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    label: msg.label
  });
}
function toRedactedCustomModeExitIntent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    nextMode: msg.nextMode,
    exitedMode: msg.exitedMode !== void 0 ? toRedactedSubmittedExitedCustomMode(msg.exitedMode, privacyMode) : void 0
  };
}
function fromRedactedCustomModeExitIntent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CustomModeExitIntent({
    nextMode: msg.nextMode,
    exitedMode: msg.exitedMode !== void 0 ? fromRedactedSubmittedExitedCustomMode(msg.exitedMode, purpose, opts) : void 0
  });
}
function toRedactedCustomModeIntent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    intent: toRedactedCustomModeIntent_intent(msg.intent, privacyMode)
  };
}
function toRedactedCustomModeIntent_intent(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "enter":
      return {
        case: "enter",
        value: toRedactedSubmittedCustomMode(oneof.value, privacyMode)
      };
    case "exit":
      return {
        case: "exit",
        value: toRedactedCustomModeExitIntent(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedCustomModeIntent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CustomModeIntent({
    intent: fromRedactedCustomModeIntent_intent(msg.intent, purpose, opts)
  });
}
function fromRedactedCustomModeIntent_intent(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "enter":
      return {
        case: "enter",
        value: fromRedactedSubmittedCustomMode(oneof.value, purpose, opts)
      };
    case "exit":
      return {
        case: "exit",
        value: fromRedactedCustomModeExitIntent(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedCancelAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode),
    interruptedPendingToolCallResolutions: msg.interruptedPendingToolCallResolutions !== void 0 ? toRedactedInterruptedPendingToolCallResolutions(msg.interruptedPendingToolCallResolutions, privacyMode) : void 0
  };
}
function toRedactedResumeAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0
  };
}
function toRedactedAsyncAskQuestionCompletionAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    originalToolCallId: msg.originalToolCallId,
    originalArgs: msg.originalArgs !== void 0 ? toRedactedAskQuestionArgs(msg.originalArgs, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedAskQuestionResult(msg.result, privacyMode) : void 0,
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0
  };
}
function toRedactedSummarizeAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function toRedactedShellCommandAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    shellCommand: msg.shellCommand !== void 0 ? toRedactedShellCommand(msg.shellCommand, privacyMode) : void 0,
    execId: msg.execId
  };
}
function toRedactedStartPlanAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    userMessage: msg.userMessage !== void 0 ? toRedactedUserMessage2(msg.userMessage, privacyMode) : void 0,
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0,
    isSpec: msg.isSpec
  };
}
function toRedactedExecutePlanAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0,
    plan: msg.plan !== void 0 ? toRedactedConversationPlan(msg.plan, privacyMode) : void 0,
    planFileUri: msg.planFileUri !== void 0 ? createRedactedString(msg.planFileUri, DataClassification.PATH, "plan_file_uri", privacyMode) : void 0,
    planFileContent: msg.planFileContent !== void 0 ? createRedactedString(msg.planFileContent, DataClassification.CODE, "plan_file_content", privacyMode) : void 0,
    executionMode: msg.executionMode,
    kickoffMessageId: msg.kickoffMessageId,
    planId: msg.planId,
    planFilePath: msg.planFilePath !== void 0 ? createRedactedString(msg.planFilePath, DataClassification.PATH, "plan_file_path", privacyMode) : void 0
  };
}
function toRedactedInteractionResponseMetadata(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    interactionId: msg.interactionId,
    response: msg.response !== void 0 ? toRedactedInteractionResponse(msg.response, privacyMode) : void 0,
    skippedQuestionIds: msg.skippedQuestionIds
  };
}
function fromRedactedInteractionResponseMetadata(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new InteractionResponseMetadata({
    interactionId: msg.interactionId,
    response: msg.response !== void 0 ? fromRedactedInteractionResponse(msg.response, purpose, opts) : void 0,
    skippedQuestionIds: msg.skippedQuestionIds
  });
}
function toRedactedSubscriptionEventDisplay(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    displayLabel: msg.displayLabel !== void 0 ? createRedactedString(msg.displayLabel, DataClassification.CODE, "display_label", privacyMode) : void 0,
    resourceUrl: msg.resourceUrl !== void 0 ? createRedactedString(msg.resourceUrl, DataClassification.CODE, "resource_url", privacyMode) : void 0,
    subscriptionId: msg.subscriptionId
  };
}
function fromRedactedSubscriptionEventDisplay(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubscriptionEventDisplay({
    displayLabel: msg.displayLabel?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    resourceUrl: msg.resourceUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    subscriptionId: msg.subscriptionId
  });
}
function toRedactedExecutePlanInfo(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    planId: msg.planId,
    planTitle: msg.planTitle
  };
}
function fromRedactedExecutePlanInfo(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExecutePlanInfo({
    planId: msg.planId,
    planTitle: msg.planTitle
  });
}
function toRedactedProjectDetails(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: msg.name !== void 0 ? createRedactedString(msg.name, DataClassification.CODE, "name", privacyMode) : void 0,
    subagent: msg.subagent !== void 0 ? toRedactedProjectSubagentDetails(msg.subagent, privacyMode) : void 0,
    sideChat: msg.sideChat !== void 0 ? toRedactedProjectSideChatDetails(msg.sideChat, privacyMode) : void 0,
    initDescription: msg.initDescription !== void 0 ? createRedactedString(msg.initDescription, DataClassification.CODE, "init_description", privacyMode) : void 0
  };
}
function fromRedactedProjectDetails(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ProjectDetails({
    name: msg.name?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    subagent: msg.subagent !== void 0 ? fromRedactedProjectSubagentDetails(msg.subagent, purpose, opts) : void 0,
    sideChat: msg.sideChat !== void 0 ? fromRedactedProjectSideChatDetails(msg.sideChat, purpose, opts) : void 0,
    initDescription: msg.initDescription?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedProjectSubagentDetails(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    storeDir: msg.storeDir !== void 0 ? createRedactedString(msg.storeDir, DataClassification.CODE, "store_dir", privacyMode) : void 0
  };
}
function fromRedactedProjectSubagentDetails(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ProjectSubagentDetails({
    storeDir: msg.storeDir?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedProjectSideChatDetails(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    storeDir: createRedactedString(msg.storeDir, DataClassification.CODE, "store_dir", privacyMode)
  };
}
function fromRedactedProjectSideChatDetails(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ProjectSideChatDetails({
    storeDir: msg.storeDir.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedUserMessage2(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    messageId: msg.messageId,
    selectedContext: msg.selectedContext !== void 0 ? toRedactedSelectedContext(msg.selectedContext, privacyMode) : void 0,
    mode: msg.mode,
    isSimulatedMsg: msg.isSimulatedMsg,
    bestOfNGroupId: msg.bestOfNGroupId,
    tryUseBestOfNPromotion: msg.tryUseBestOfNPromotion,
    richText: msg.richText !== void 0 ? createRedactedString(msg.richText, DataClassification.CODE, "rich_text", privacyMode) : void 0,
    simulatedMsgReason: msg.simulatedMsgReason,
    conversationStateBlobId: msg.conversationStateBlobId,
    subagentSystemReminder: msg.subagentSystemReminder !== void 0 ? createRedactedString(msg.subagentSystemReminder, DataClassification.CODE, "subagent_system_reminder", privacyMode) : void 0,
    triggeringUserInfo: msg.triggeringUserInfo !== void 0 ? toRedactedTriggeringUserInfo(msg.triggeringUserInfo, privacyMode) : void 0,
    executePlanInfo: msg.executePlanInfo !== void 0 ? toRedactedExecutePlanInfo(msg.executePlanInfo, privacyMode) : void 0,
    simulatedMessageMetadata: msg.simulatedMessageMetadata !== void 0 ? toRedactedUserMessage_SimulatedMessageMetadata(msg.simulatedMessageMetadata, privacyMode) : void 0,
    promptReferenceId: msg.promptReferenceId,
    threadId: msg.threadId,
    textBlobId: msg.textBlobId,
    richTextBlobId: msg.richTextBlobId,
    hookAdditionalContexts: msg.hookAdditionalContexts.map(v2 => toRedactedHookAdditionalContext(v2, privacyMode)),
    customModeIntent: msg.customModeIntent !== void 0 ? toRedactedCustomModeIntent(msg.customModeIntent, privacyMode) : void 0,
    projectDetails: msg.projectDetails !== void 0 ? toRedactedProjectDetails(msg.projectDetails, privacyMode) : void 0,
    turnSteer: msg.turnSteer,
    startedAtMs: msg.startedAtMs,
    completedAtMs: msg.completedAtMs,
    sentByAgentId: msg.sentByAgentId,
    sentByVoiceCall: msg.sentByVoiceCall,
    sender: msg.sender !== void 0 ? toRedactedMessageSender(msg.sender, privacyMode) : void 0,
    forkedContext: msg.forkedContext !== void 0 ? createRedactedString(msg.forkedContext, DataClassification.CODE, "forked_context", privacyMode) : void 0,
    replyTo: msg.replyTo
  };
}
function fromRedactedUserMessage2(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UserMessage({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    messageId: msg.messageId,
    selectedContext: msg.selectedContext !== void 0 ? fromRedactedSelectedContext(msg.selectedContext, purpose, opts) : void 0,
    mode: msg.mode,
    isSimulatedMsg: msg.isSimulatedMsg,
    bestOfNGroupId: msg.bestOfNGroupId,
    tryUseBestOfNPromotion: msg.tryUseBestOfNPromotion,
    richText: msg.richText?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    simulatedMsgReason: msg.simulatedMsgReason,
    conversationStateBlobId: msg.conversationStateBlobId,
    subagentSystemReminder: msg.subagentSystemReminder?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    triggeringUserInfo: msg.triggeringUserInfo !== void 0 ? fromRedactedTriggeringUserInfo(msg.triggeringUserInfo, purpose, opts) : void 0,
    executePlanInfo: msg.executePlanInfo !== void 0 ? fromRedactedExecutePlanInfo(msg.executePlanInfo, purpose, opts) : void 0,
    simulatedMessageMetadata: msg.simulatedMessageMetadata !== void 0 ? fromRedactedUserMessage_SimulatedMessageMetadata(msg.simulatedMessageMetadata, purpose, opts) : void 0,
    promptReferenceId: msg.promptReferenceId,
    threadId: msg.threadId,
    textBlobId: msg.textBlobId !== void 0 ? msg.textBlobId : void 0,
    richTextBlobId: msg.richTextBlobId !== void 0 ? msg.richTextBlobId : void 0,
    hookAdditionalContexts: msg.hookAdditionalContexts.map(v2 => fromRedactedHookAdditionalContext(v2, purpose, opts)),
    customModeIntent: msg.customModeIntent !== void 0 ? fromRedactedCustomModeIntent(msg.customModeIntent, purpose, opts) : void 0,
    projectDetails: msg.projectDetails !== void 0 ? fromRedactedProjectDetails(msg.projectDetails, purpose, opts) : void 0,
    turnSteer: msg.turnSteer,
    startedAtMs: msg.startedAtMs,
    completedAtMs: msg.completedAtMs,
    sentByAgentId: msg.sentByAgentId,
    sentByVoiceCall: msg.sentByVoiceCall,
    sender: msg.sender !== void 0 ? fromRedactedMessageSender(msg.sender, purpose, opts) : void 0,
    forkedContext: msg.forkedContext?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    replyTo: msg.replyTo
  });
}