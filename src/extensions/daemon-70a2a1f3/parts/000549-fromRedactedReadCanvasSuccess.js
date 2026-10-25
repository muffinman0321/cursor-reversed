function fromRedactedReadCanvasSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadCanvasSuccess({
    canvasId: msg.canvasId,
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    url: msg.url.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    source: msg.source.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadCanvasFailure(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: msg.reason,
    detail: msg.detail !== void 0 ? createRedactedString(msg.detail, DataClassification.CODE, "detail", privacyMode) : void 0
  };
}
function fromRedactedReadCanvasFailure(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadCanvasFailure({
    reason: msg.reason,
    detail: msg.detail?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadCanvasResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReadCanvasResult_result(msg.result, privacyMode)
  };
}
function toRedactedReadCanvasResult_result(oneof, privacyMode) {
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
        value: toRedactedReadCanvasSuccess(oneof.value, privacyMode)
      };
    case "failure":
      return {
        case: "failure",
        value: toRedactedReadCanvasFailure(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadCanvasResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadCanvasResult({
    result: fromRedactedReadCanvasResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReadCanvasResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReadCanvasSuccess(oneof.value, purpose, opts)
      };
    case "failure":
      return {
        case: "failure",
        value: fromRedactedReadCanvasFailure(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReadCanvasToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReadCanvasArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReadCanvasResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedReadCanvasToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadCanvasToolCall({
    args: msg.args !== void 0 ? fromRedactedReadCanvasArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReadCanvasResult(msg.result, purpose, opts) : void 0
  });
}
var init_cloud_canvas_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/cloud_canvas_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_cloud_canvas_tool_pb();
  }
});
function toRedactedCommunicateUpdateArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    currentStep: msg.currentStep !== void 0 ? createRedactedString(msg.currentStep, DataClassification.CODE, "current_step", privacyMode) : void 0,
    finalSummary: msg.finalSummary !== void 0 ? createRedactedString(msg.finalSummary, DataClassification.CODE, "final_summary", privacyMode) : void 0,
    completedSubtitle: msg.completedSubtitle !== void 0 ? createRedactedString(msg.completedSubtitle, DataClassification.CODE, "completed_subtitle", privacyMode) : void 0
  };
}
function fromRedactedCommunicateUpdateArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CommunicateUpdateArgs({
    currentStep: msg.currentStep?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    finalSummary: msg.finalSummary?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    completedSubtitle: msg.completedSubtitle?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedCommunicateUpdateSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    currentStep: createRedactedString(msg.currentStep, DataClassification.CODE, "current_step", privacyMode),
    messageIndex: msg.messageIndex
  };
}
function fromRedactedCommunicateUpdateSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CommunicateUpdateSuccess({
    currentStep: msg.currentStep.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    messageIndex: msg.messageIndex
  });
}
function toRedactedCommunicateUpdateError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedCommunicateUpdateError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CommunicateUpdateError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedCommunicateUpdateResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedCommunicateUpdateResult_result(msg.result, privacyMode)
  };
}
function toRedactedCommunicateUpdateResult_result(oneof, privacyMode) {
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
        value: toRedactedCommunicateUpdateSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedCommunicateUpdateError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedCommunicateUpdateResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CommunicateUpdateResult({
    result: fromRedactedCommunicateUpdateResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedCommunicateUpdateResult_result(oneof, purpose, opts) {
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
        value: fromRedactedCommunicateUpdateSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedCommunicateUpdateError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedCommunicateUpdateToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedCommunicateUpdateArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedCommunicateUpdateResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedCommunicateUpdateToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CommunicateUpdateToolCall({
    args: msg.args !== void 0 ? fromRedactedCommunicateUpdateArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedCommunicateUpdateResult(msg.result, purpose, opts) : void 0
  });
}
var init_communicate_update_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/communicate_update_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_communicate_update_tool_pb();
  }
});
function toRedactedCoordinate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    x: msg.x,
    y: msg.y
  };
}
function fromRedactedCoordinate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new Coordinate({
    x: msg.x,
    y: msg.y
  });
}
function toRedactedComputerUseArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    actions: msg.actions.map(v2 => toRedactedComputerUseAction(v2, privacyMode)),
    description: msg.description !== void 0 ? createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode) : void 0,
    bindUnmappedCharacters: msg.bindUnmappedCharacters,
    desktopLeaseActorId: msg.desktopLeaseActorId,
    screenshotSettleMs: msg.screenshotSettleMs,
    nativeX11Driver: msg.nativeX11Driver !== void 0 ? toRedactedNativeX11Driver(msg.nativeX11Driver, privacyMode) : void 0
  };
}
function fromRedactedComputerUseArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ComputerUseArgs({
    toolCallId: msg.toolCallId,
    actions: msg.actions.map(v2 => fromRedactedComputerUseAction(v2, purpose, opts)),
    description: msg.description?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    bindUnmappedCharacters: msg.bindUnmappedCharacters,
    desktopLeaseActorId: msg.desktopLeaseActorId,
    screenshotSettleMs: msg.screenshotSettleMs,
    nativeX11Driver: msg.nativeX11Driver !== void 0 ? fromRedactedNativeX11Driver(msg.nativeX11Driver, purpose, opts) : void 0
  });
}
function toRedactedNativeX11Driver(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    typingDelayMs: msg.typingDelayMs,
    allowFallback: msg.allowFallback
  };
}
function fromRedactedNativeX11Driver(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new NativeX11Driver({
    typingDelayMs: msg.typingDelayMs,
    allowFallback: msg.allowFallback
  });
}
function toRedactedComputerUseAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    action: toRedactedComputerUseAction_action(msg.action, privacyMode)
  };
}
function toRedactedComputerUseAction_action(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "mouseMove":
      return {
        case: "mouseMove",
        value: toRedactedMouseMoveAction(oneof.value, privacyMode)
      };
    case "click":
      return {
        case: "click",
        value: toRedactedClickAction(oneof.value, privacyMode)
      };
    case "mouseDown":
      return {
        case: "mouseDown",
        value: toRedactedMouseDownAction(oneof.value, privacyMode)
      };
    case "mouseUp":
      return {
        case: "mouseUp",
        value: toRedactedMouseUpAction(oneof.value, privacyMode)
      };
    case "drag":
      return {
        case: "drag",
        value: toRedactedDragAction(oneof.value, privacyMode)
      };
    case "scroll":
      return {
        case: "scroll",
        value: toRedactedScrollAction(oneof.value, privacyMode)
      };
    case "type":
      return {
        case: "type",
        value: toRedactedTypeAction(oneof.value, privacyMode)
      };
    case "key":
      return {
        case: "key",
        value: toRedactedKeyAction(oneof.value, privacyMode)
      };
    case "wait":
      return {
        case: "wait",
        value: toRedactedWaitAction(oneof.value, privacyMode)
      };
    case "screenshot":
      return {
        case: "screenshot",
        value: toRedactedScreenshotAction(oneof.value, privacyMode)
      };
    case "cursorPosition":
      return {
        case: "cursorPosition",
        value: toRedactedCursorPositionAction(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedComputerUseAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ComputerUseAction({
    action: fromRedactedComputerUseAction_action(msg.action, purpose, opts)
  });
}
function fromRedactedComputerUseAction_action(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "mouseMove":
      return {
        case: "mouseMove",
        value: fromRedactedMouseMoveAction(oneof.value, purpose, opts)
      };
    case "click":
      return {
        case: "click",
        value: fromRedactedClickAction(oneof.value, purpose, opts)
      };
    case "mouseDown":
      return {
        case: "mouseDown",
        value: fromRedactedMouseDownAction(oneof.value, purpose, opts)
      };
    case "mouseUp":
      return {
        case: "mouseUp",
        value: fromRedactedMouseUpAction(oneof.value, purpose, opts)
      };
    case "drag":
      return {
        case: "drag",
        value: fromRedactedDragAction(oneof.value, purpose, opts)
      };
    case "scroll":
      return {
        case: "scroll",
        value: fromRedactedScrollAction(oneof.value, purpose, opts)
      };
    case "type":
      return {
        case: "type",
        value: fromRedactedTypeAction(oneof.value, purpose, opts)
      };
    case "key":
      return {
        case: "key",
        value: fromRedactedKeyAction(oneof.value, purpose, opts)
      };
    case "wait":
      return {
        case: "wait",
        value: fromRedactedWaitAction(oneof.value, purpose, opts)
      };
    case "screenshot":
      return {
        case: "screenshot",
        value: fromRedactedScreenshotAction(oneof.value, purpose, opts)
      };
    case "cursorPosition":
      return {
        case: "cursorPosition",
        value: fromRedactedCursorPositionAction(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedMouseMoveAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    coordinate: msg.coordinate !== void 0 ? toRedactedCoordinate(msg.coordinate, privacyMode) : void 0
  };
}
function fromRedactedMouseMoveAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new MouseMoveAction({
    coordinate: msg.coordinate !== void 0 ? fromRedactedCoordinate(msg.coordinate, purpose, opts) : void 0
  });
}
function toRedactedClickAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    coordinate: msg.coordinate !== void 0 ? toRedactedCoordinate(msg.coordinate, privacyMode) : void 0,
    button: msg.button,
    count: msg.count,
    modifierKeys: msg.modifierKeys
  };
}
function fromRedactedClickAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ClickAction({
    coordinate: msg.coordinate !== void 0 ? fromRedactedCoordinate(msg.coordinate, purpose, opts) : void 0,
    button: msg.button,
    count: msg.count,
    modifierKeys: msg.modifierKeys
  });
}
function toRedactedMouseDownAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    button: msg.button
  };
}
function fromRedactedMouseDownAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new MouseDownAction({
    button: msg.button
  });
}
function toRedactedMouseUpAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    button: msg.button
  };
}
function fromRedactedMouseUpAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new MouseUpAction({
    button: msg.button
  });
}
function toRedactedDragAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: msg.path.map(v2 => toRedactedCoordinate(v2, privacyMode)),
    button: msg.button,
    modifierKeys: msg.modifierKeys
  };
}
function fromRedactedDragAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DragAction({
    path: msg.path.map(v2 => fromRedactedCoordinate(v2, purpose, opts)),
    button: msg.button,
    modifierKeys: msg.modifierKeys
  });
}
function toRedactedScrollAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    coordinate: msg.coordinate !== void 0 ? toRedactedCoordinate(msg.coordinate, privacyMode) : void 0,
    direction: msg.direction,
    amount: msg.amount,
    modifierKeys: msg.modifierKeys
  };
}
function fromRedactedScrollAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ScrollAction({
    coordinate: msg.coordinate !== void 0 ? fromRedactedCoordinate(msg.coordinate, purpose, opts) : void 0,
    direction: msg.direction,
    amount: msg.amount,
    modifierKeys: msg.modifierKeys
  });
}
function toRedactedTypeAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode)
  };
}
function fromRedactedTypeAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TypeAction({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedKeyAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    key: msg.key,
    holdDurationMs: msg.holdDurationMs,
    stroke: msg.stroke
  };
}
function fromRedactedKeyAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new KeyAction({
    key: msg.key,
    holdDurationMs: msg.holdDurationMs,
    stroke: msg.stroke
  });
}
function toRedactedWaitAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    durationMs: msg.durationMs
  };
}
function fromRedactedWaitAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new WaitAction({
    durationMs: msg.durationMs
  });
}
function toRedactedScreenshotAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedScreenshotAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ScreenshotAction({});
}
function toRedactedCursorPositionAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedCursorPositionAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CursorPositionAction({});
}
function toRedactedComputerUseResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedComputerUseResult_result(msg.result, privacyMode)
  };
}
function toRedactedComputerUseResult_result(oneof, privacyMode) {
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
        value: toRedactedComputerUseSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedComputerUseError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedComputerUseResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ComputerUseResult({
    result: fromRedactedComputerUseResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedComputerUseResult_result(oneof, purpose, opts) {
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
        value: fromRedactedComputerUseSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedComputerUseError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedComputerUseSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    actionCount: msg.actionCount,
    durationMs: msg.durationMs,
    screenshot: msg.screenshot !== void 0 ? createRedactedString(msg.screenshot, DataClassification.CODE, "screenshot", privacyMode) : void 0,
    log: msg.log !== void 0 ? createRedactedString(msg.log, DataClassification.CODE, "log", privacyMode) : void 0,
    screenshotPath: msg.screenshotPath !== void 0 ? createRedactedString(msg.screenshotPath, DataClassification.PATH, "screenshot_path", privacyMode) : void 0,
    cursorPosition: msg.cursorPosition !== void 0 ? toRedactedCoordinate(msg.cursorPosition, privacyMode) : void 0,
    settleMs: msg.settleMs,
    driver: msg.driver
  };
}
function fromRedactedComputerUseSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ComputerUseSuccess({
    actionCount: msg.actionCount,
    durationMs: msg.durationMs,
    screenshot: msg.screenshot?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    log: msg.log?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    screenshotPath: msg.screenshotPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    cursorPosition: msg.cursorPosition !== void 0 ? fromRedactedCoordinate(msg.cursorPosition, purpose, opts) : void 0,
    settleMs: msg.settleMs,
    driver: msg.driver
  });
}
function toRedactedComputerUseError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    actionCount: msg.actionCount,
    durationMs: msg.durationMs,
    log: msg.log !== void 0 ? createRedactedString(msg.log, DataClassification.CODE, "log", privacyMode) : void 0,
    screenshot: msg.screenshot !== void 0 ? createRedactedString(msg.screenshot, DataClassification.CODE, "screenshot", privacyMode) : void 0,
    screenshotPath: msg.screenshotPath !== void 0 ? createRedactedString(msg.screenshotPath, DataClassification.PATH, "screenshot_path", privacyMode) : void 0,
    driver: msg.driver
  };
}
function fromRedactedComputerUseError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ComputerUseError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    actionCount: msg.actionCount,
    durationMs: msg.durationMs,
    log: msg.log?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    screenshot: msg.screenshot?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    screenshotPath: msg.screenshotPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    driver: msg.driver
  });
}
function toRedactedComputerUseToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedComputerUseArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedComputerUseResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedComputerUseToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ComputerUseToolCall({
    args: msg.args !== void 0 ? fromRedactedComputerUseArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedComputerUseResult(msg.result, purpose, opts) : void 0
  });
}
var init_computer_use_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/computer_use_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_computer_use_tool_pb();
  }
});
function toRedactedConnectScmArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    reconnect: msg.reconnect,
    repoUrl: msg.repoUrl !== void 0 ? createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode) : void 0,
    instanceHost: msg.instanceHost,
    target: toRedactedConnectScmArgs_target(msg.target, privacyMode)
  };
}
function toRedactedConnectScmArgs_target(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "github":
      return {
        case: "github",
        value: toRedactedConnectScmGithub(oneof.value, privacyMode)
      };
    case "gitlab":
      return {
        case: "gitlab",
        value: toRedactedConnectScmGitlab(oneof.value, privacyMode)
      };
    case "bitbucket":
      return {
        case: "bitbucket",
        value: toRedactedConnectScmBitbucket(oneof.value, privacyMode)
      };
    case "azureDevops":
      return {
        case: "azureDevops",
        value: toRedactedConnectScmAzureDevops(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedConnectScmArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmArgs({
    toolCallId: msg.toolCallId,
    reconnect: msg.reconnect,
    repoUrl: msg.repoUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    instanceHost: msg.instanceHost,
    target: fromRedactedConnectScmArgs_target(msg.target, purpose, opts)
  });
}
function fromRedactedConnectScmArgs_target(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "github":
      return {
        case: "github",
        value: fromRedactedConnectScmGithub(oneof.value, purpose, opts)
      };
    case "gitlab":
      return {
        case: "gitlab",
        value: fromRedactedConnectScmGitlab(oneof.value, purpose, opts)
      };
    case "bitbucket":
      return {
        case: "bitbucket",
        value: fromRedactedConnectScmBitbucket(oneof.value, purpose, opts)
      };
    case "azureDevops":
      return {
        case: "azureDevops",
        value: fromRedactedConnectScmAzureDevops(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedConnectScmGitlab(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    instanceId: msg.instanceId
  };
}
function fromRedactedConnectScmGitlab(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmGitlab({
    instanceId: msg.instanceId
  });
}
function toRedactedConnectScmBitbucket(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    instanceId: msg.instanceId
  };
}
function fromRedactedConnectScmBitbucket(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmBitbucket({
    instanceId: msg.instanceId
  });
}
function toRedactedConnectScmAzureDevops(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedConnectScmAzureDevops(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmAzureDevops({});
}
function toRedactedConnectScmGithub(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    repository: msg.repository !== void 0 ? toRedactedConnectScmGithubRepository(msg.repository, privacyMode) : void 0,
    gheApplication: msg.gheApplication
  };
}
function fromRedactedConnectScmGithub(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmGithub({
    repository: msg.repository !== void 0 ? fromRedactedConnectScmGithubRepository(msg.repository, purpose, opts) : void 0,
    gheApplication: msg.gheApplication
  });
}
function toRedactedConnectScmGithubRepository(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    owner: msg.owner,
    repo: msg.repo
  };
}
function fromRedactedConnectScmGithubRepository(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmGithubRepository({
    owner: msg.owner,
    repo: msg.repo
  });
}
function toRedactedConnectScmResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    scmTarget: msg.scmTarget,
    result: toRedactedConnectScmResult_result(msg.result, privacyMode)
  };
}
function toRedactedConnectScmResult_result(oneof, privacyMode) {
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
        value: toRedactedConnectScmSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedConnectScmError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedConnectScmRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedConnectScmResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmResult({
    scmTarget: msg.scmTarget,
    result: fromRedactedConnectScmResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedConnectScmResult_result(oneof, purpose, opts) {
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
        value: fromRedactedConnectScmSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedConnectScmError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedConnectScmRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedConnectScmSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedConnectScmSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmSuccess({});
}
function toRedactedConnectScmError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedConnectScmError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedConnectScmRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedConnectScmRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedConnectScmToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedConnectScmArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedConnectScmResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedConnectScmToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmToolCall({
    args: msg.args !== void 0 ? fromRedactedConnectScmArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedConnectScmResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedConnectScmRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedConnectScmArgs(msg.args, privacyMode) : void 0
  };
}
function fromRedactedConnectScmRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConnectScmRequestQuery({
    args: msg.args !== void 0 ? fromRedactedConnectScmArgs(msg.args, purpose, opts) : void 0
  });
}