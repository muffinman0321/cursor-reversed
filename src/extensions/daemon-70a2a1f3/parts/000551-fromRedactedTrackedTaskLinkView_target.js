function fromRedactedTrackedTaskLinkView_target(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "agentId":
      return {
        case: "agentId",
        value: oneof.value
      };
    case "pr":
      return {
        case: "pr",
        value: fromRedactedTrackedTaskPrLinkView(oneof.value, purpose, opts)
      };
    case "document":
      return {
        case: "document",
        value: fromRedactedTrackedTaskDocumentInput(oneof.value, purpose, opts)
      };
    case "url":
      return {
        case: "url",
        value: fromRedactedTrackedTaskUrlInput(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedTrackedTaskView(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    key: msg.key,
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode),
    statusId: createRedactedString(msg.statusId, DataClassification.CODE, "status_id", privacyMode),
    statusLabel: createRedactedString(msg.statusLabel, DataClassification.CODE, "status_label", privacyMode),
    owner: createRedactedString(msg.owner, DataClassification.CODE, "owner", privacyMode),
    parentKey: msg.parentKey,
    links: msg.links.map(v2 => toRedactedTrackedTaskLinkView(v2, privacyMode)),
    updatedAtMs: msg.updatedAtMs,
    ownerSessionId: msg.ownerSessionId,
    version: msg.version
  };
}
function fromRedactedTrackedTaskView(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskView({
    key: msg.key,
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    statusId: msg.statusId.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    statusLabel: msg.statusLabel.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    owner: msg.owner.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    parentKey: msg.parentKey,
    links: msg.links.map(v2 => fromRedactedTrackedTaskLinkView(v2, purpose, opts)),
    updatedAtMs: msg.updatedAtMs,
    ownerSessionId: msg.ownerSessionId,
    version: msg.version
  });
}
function toRedactedTrackedTaskStatusView(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: createRedactedString(msg.id, DataClassification.CODE, "id", privacyMode),
    label: createRedactedString(msg.label, DataClassification.CODE, "label", privacyMode),
    category: msg.category,
    taskCount: msg.taskCount
  };
}
function fromRedactedTrackedTaskStatusView(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskStatusView({
    id: msg.id.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    label: msg.label.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    category: msg.category,
    taskCount: msg.taskCount
  });
}
function toRedactedTrackedTaskMemberView(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: createRedactedString(msg.name, DataClassification.CODE, "name", privacyMode),
    sessionId: msg.sessionId,
    isYou: msg.isYou
  };
}
function fromRedactedTrackedTaskMemberView(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskMemberView({
    name: msg.name.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    sessionId: msg.sessionId,
    isYou: msg.isYou
  });
}
function toRedactedListTrackedTasksArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    keys: msg.keys,
    statusCategories: msg.statusCategories,
    owner: msg.owner,
    linkedAgentId: msg.linkedAgentId
  };
}
function fromRedactedListTrackedTasksArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListTrackedTasksArgs({
    toolCallId: msg.toolCallId,
    keys: msg.keys,
    statusCategories: msg.statusCategories,
    owner: msg.owner,
    linkedAgentId: msg.linkedAgentId
  });
}
function toRedactedListTrackedTasksSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    tasks: msg.tasks.map(v2 => toRedactedTrackedTaskView(v2, privacyMode)),
    statuses: msg.statuses.map(v2 => toRedactedTrackedTaskStatusView(v2, privacyMode)),
    members: msg.members.map(v2 => toRedactedTrackedTaskMemberView(v2, privacyMode)),
    olderClosedCount: msg.olderClosedCount,
    truncated: msg.truncated,
    matchingCount: msg.matchingCount,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedListTrackedTasksSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListTrackedTasksSuccess({
    tasks: msg.tasks.map(v2 => fromRedactedTrackedTaskView(v2, purpose, opts)),
    statuses: msg.statuses.map(v2 => fromRedactedTrackedTaskStatusView(v2, purpose, opts)),
    members: msg.members.map(v2 => fromRedactedTrackedTaskMemberView(v2, purpose, opts)),
    olderClosedCount: msg.olderClosedCount,
    truncated: msg.truncated,
    matchingCount: msg.matchingCount,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedListTrackedTasksError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedListTrackedTasksError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListTrackedTasksError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedListTrackedTasksResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedListTrackedTasksResult_result(msg.result, privacyMode)
  };
}
function toRedactedListTrackedTasksResult_result(oneof, privacyMode) {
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
        value: toRedactedListTrackedTasksSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedListTrackedTasksError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedListTrackedTasksResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListTrackedTasksResult({
    result: fromRedactedListTrackedTasksResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedListTrackedTasksResult_result(oneof, purpose, opts) {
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
        value: fromRedactedListTrackedTasksSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedListTrackedTasksError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedListTrackedTasksToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedListTrackedTasksArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedListTrackedTasksResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedListTrackedTasksToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ListTrackedTasksToolCall({
    args: msg.args !== void 0 ? fromRedactedListTrackedTasksArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedListTrackedTasksResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedNewTrackedTask(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    clientRef: msg.clientRef !== void 0 ? createRedactedString(msg.clientRef, DataClassification.CODE, "client_ref", privacyMode) : void 0,
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode),
    status: msg.status !== void 0 ? createRedactedString(msg.status, DataClassification.CODE, "status", privacyMode) : void 0,
    owner: msg.owner,
    parent: msg.parent !== void 0 ? createRedactedString(msg.parent, DataClassification.CODE, "parent", privacyMode) : void 0,
    links: msg.links.map(v2 => toRedactedTrackedTaskLinkInput(v2, privacyMode))
  };
}
function fromRedactedNewTrackedTask(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new NewTrackedTask({
    clientRef: msg.clientRef?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    status: msg.status?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    owner: msg.owner,
    parent: msg.parent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    links: msg.links.map(v2 => fromRedactedTrackedTaskLinkInput(v2, purpose, opts))
  });
}
function toRedactedCreateTrackedTasksArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    tasks: msg.tasks.map(v2 => toRedactedNewTrackedTask(v2, privacyMode))
  };
}
function fromRedactedCreateTrackedTasksArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateTrackedTasksArgs({
    toolCallId: msg.toolCallId,
    tasks: msg.tasks.map(v2 => fromRedactedNewTrackedTask(v2, purpose, opts))
  });
}
function toRedactedTrackedTaskCreated(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    clientRef: createRedactedString(msg.clientRef, DataClassification.CODE, "client_ref", privacyMode),
    key: msg.key,
    version: msg.version
  };
}
function fromRedactedTrackedTaskCreated(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskCreated({
    clientRef: msg.clientRef.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    key: msg.key,
    version: msg.version
  });
}
function toRedactedCreateTrackedTasksSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    created: msg.created.map(v2 => toRedactedTrackedTaskCreated(v2, privacyMode)),
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedCreateTrackedTasksSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateTrackedTasksSuccess({
    created: msg.created.map(v2 => fromRedactedTrackedTaskCreated(v2, purpose, opts)),
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedCreateTrackedTasksError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedCreateTrackedTasksError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateTrackedTasksError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedCreateTrackedTasksResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedCreateTrackedTasksResult_result(msg.result, privacyMode)
  };
}
function toRedactedCreateTrackedTasksResult_result(oneof, privacyMode) {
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
        value: toRedactedCreateTrackedTasksSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedCreateTrackedTasksError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedCreateTrackedTasksResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateTrackedTasksResult({
    result: fromRedactedCreateTrackedTasksResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedCreateTrackedTasksResult_result(oneof, purpose, opts) {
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
        value: fromRedactedCreateTrackedTasksSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedCreateTrackedTasksError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedCreateTrackedTasksToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedCreateTrackedTasksArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedCreateTrackedTasksResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedCreateTrackedTasksToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreateTrackedTasksToolCall({
    args: msg.args !== void 0 ? fromRedactedCreateTrackedTasksArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedCreateTrackedTasksResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedTrackedTaskPosition(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    anchor: toRedactedTrackedTaskPosition_anchor(msg.anchor, privacyMode)
  };
}
function toRedactedTrackedTaskPosition_anchor(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "beforeKey":
      return {
        case: "beforeKey",
        value: oneof.value
      };
    case "afterKey":
      return {
        case: "afterKey",
        value: oneof.value
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedTrackedTaskPosition(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskPosition({
    anchor: fromRedactedTrackedTaskPosition_anchor(msg.anchor, purpose, opts)
  });
}
function fromRedactedTrackedTaskPosition_anchor(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "beforeKey":
      return {
        case: "beforeKey",
        value: oneof.value
      };
    case "afterKey":
      return {
        case: "afterKey",
        value: oneof.value
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedTrackedTaskUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    key: msg.key,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    status: msg.status !== void 0 ? createRedactedString(msg.status, DataClassification.CODE, "status", privacyMode) : void 0,
    owner: msg.owner,
    parent: msg.parent,
    position: msg.position !== void 0 ? toRedactedTrackedTaskPosition(msg.position, privacyMode) : void 0,
    addLinks: msg.addLinks.map(v2 => toRedactedTrackedTaskLinkInput(v2, privacyMode)),
    removeLinks: msg.removeLinks.map(v2 => toRedactedTrackedTaskLinkInput(v2, privacyMode)),
    version: msg.version
  };
}
function fromRedactedTrackedTaskUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskUpdate({
    key: msg.key,
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    status: msg.status?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    owner: msg.owner,
    parent: msg.parent,
    position: msg.position !== void 0 ? fromRedactedTrackedTaskPosition(msg.position, purpose, opts) : void 0,
    addLinks: msg.addLinks.map(v2 => fromRedactedTrackedTaskLinkInput(v2, purpose, opts)),
    removeLinks: msg.removeLinks.map(v2 => fromRedactedTrackedTaskLinkInput(v2, purpose, opts)),
    version: msg.version
  });
}
function toRedactedUpdateTrackedTasksArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    updates: msg.updates.map(v2 => toRedactedTrackedTaskUpdate(v2, privacyMode))
  };
}
function fromRedactedUpdateTrackedTasksArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTasksArgs({
    toolCallId: msg.toolCallId,
    updates: msg.updates.map(v2 => fromRedactedTrackedTaskUpdate(v2, purpose, opts))
  });
}
function toRedactedTrackedTaskConflict(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    key: msg.key,
    field: msg.field,
    currentValue: createRedactedString(msg.currentValue, DataClassification.CODE, "current_value", privacyMode),
    changedBy: createRedactedString(msg.changedBy, DataClassification.CODE, "changed_by", privacyMode),
    changedAtMs: msg.changedAtMs,
    currentVersion: msg.currentVersion
  };
}
function fromRedactedTrackedTaskConflict(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskConflict({
    key: msg.key,
    field: msg.field,
    currentValue: msg.currentValue.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    changedBy: msg.changedBy.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    changedAtMs: msg.changedAtMs,
    currentVersion: msg.currentVersion
  });
}
function toRedactedTrackedTaskUpdated(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    key: msg.key,
    version: msg.version
  };
}
function fromRedactedTrackedTaskUpdated(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskUpdated({
    key: msg.key,
    version: msg.version
  });
}
function toRedactedUpdateTrackedTasksSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    updated: msg.updated.map(v2 => toRedactedTrackedTaskUpdated(v2, privacyMode)),
    conflicts: msg.conflicts.map(v2 => toRedactedTrackedTaskConflict(v2, privacyMode)),
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedUpdateTrackedTasksSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTasksSuccess({
    updated: msg.updated.map(v2 => fromRedactedTrackedTaskUpdated(v2, purpose, opts)),
    conflicts: msg.conflicts.map(v2 => fromRedactedTrackedTaskConflict(v2, purpose, opts)),
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedUpdateTrackedTasksError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedUpdateTrackedTasksError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTasksError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedUpdateTrackedTasksResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedUpdateTrackedTasksResult_result(msg.result, privacyMode)
  };
}
function toRedactedUpdateTrackedTasksResult_result(oneof, privacyMode) {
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
        value: toRedactedUpdateTrackedTasksSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedUpdateTrackedTasksError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedUpdateTrackedTasksResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTasksResult({
    result: fromRedactedUpdateTrackedTasksResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedUpdateTrackedTasksResult_result(oneof, purpose, opts) {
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
        value: fromRedactedUpdateTrackedTasksSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedUpdateTrackedTasksError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedUpdateTrackedTasksToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedUpdateTrackedTasksArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedUpdateTrackedTasksResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedUpdateTrackedTasksToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTasksToolCall({
    args: msg.args !== void 0 ? fromRedactedUpdateTrackedTasksArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedUpdateTrackedTasksResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedDeleteTrackedTasksArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    keys: msg.keys
  };
}
function fromRedactedDeleteTrackedTasksArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteTrackedTasksArgs({
    toolCallId: msg.toolCallId,
    keys: msg.keys
  });
}
function toRedactedDeleteTrackedTasksSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    deletedKeys: msg.deletedKeys,
    unparentedKeys: msg.unparentedKeys,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedDeleteTrackedTasksSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteTrackedTasksSuccess({
    deletedKeys: msg.deletedKeys,
    unparentedKeys: msg.unparentedKeys,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedDeleteTrackedTasksError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedDeleteTrackedTasksError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteTrackedTasksError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedDeleteTrackedTasksResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedDeleteTrackedTasksResult_result(msg.result, privacyMode)
  };
}
function toRedactedDeleteTrackedTasksResult_result(oneof, privacyMode) {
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
        value: toRedactedDeleteTrackedTasksSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedDeleteTrackedTasksError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedDeleteTrackedTasksResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteTrackedTasksResult({
    result: fromRedactedDeleteTrackedTasksResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedDeleteTrackedTasksResult_result(oneof, purpose, opts) {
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
        value: fromRedactedDeleteTrackedTasksSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedDeleteTrackedTasksError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedDeleteTrackedTasksToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedDeleteTrackedTasksArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedDeleteTrackedTasksResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedDeleteTrackedTasksToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteTrackedTasksToolCall({
    args: msg.args !== void 0 ? fromRedactedDeleteTrackedTasksArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedDeleteTrackedTasksResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedTrackedTaskStatusInput(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id !== void 0 ? createRedactedString(msg.id, DataClassification.CODE, "id", privacyMode) : void 0,
    label: createRedactedString(msg.label, DataClassification.CODE, "label", privacyMode),
    icon: msg.icon,
    category: msg.category
  };
}
function fromRedactedTrackedTaskStatusInput(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedTaskStatusInput({
    id: msg.id?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    label: msg.label.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    icon: msg.icon,
    category: msg.category
  });
}
function toRedactedUpdateTrackedTaskStatusesArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    statuses: msg.statuses.map(v2 => toRedactedTrackedTaskStatusInput(v2, privacyMode))
  };
}
function fromRedactedUpdateTrackedTaskStatusesArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTaskStatusesArgs({
    toolCallId: msg.toolCallId,
    statuses: msg.statuses.map(v2 => fromRedactedTrackedTaskStatusInput(v2, purpose, opts))
  });
}
function toRedactedUpdateTrackedTaskStatusesSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    statuses: msg.statuses.map(v2 => toRedactedTrackedTaskStatusView(v2, privacyMode)),
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedUpdateTrackedTaskStatusesSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTaskStatusesSuccess({
    statuses: msg.statuses.map(v2 => fromRedactedTrackedTaskStatusView(v2, purpose, opts)),
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedUpdateTrackedTaskStatusesError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedUpdateTrackedTaskStatusesError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTaskStatusesError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedUpdateTrackedTaskStatusesResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedUpdateTrackedTaskStatusesResult_result(msg.result, privacyMode)
  };
}
function toRedactedUpdateTrackedTaskStatusesResult_result(oneof, privacyMode) {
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
        value: toRedactedUpdateTrackedTaskStatusesSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedUpdateTrackedTaskStatusesError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedUpdateTrackedTaskStatusesResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTaskStatusesResult({
    result: fromRedactedUpdateTrackedTaskStatusesResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedUpdateTrackedTaskStatusesResult_result(oneof, purpose, opts) {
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
        value: fromRedactedUpdateTrackedTaskStatusesSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedUpdateTrackedTaskStatusesError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedUpdateTrackedTaskStatusesToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedUpdateTrackedTaskStatusesArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedUpdateTrackedTaskStatusesResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedUpdateTrackedTaskStatusesToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTrackedTaskStatusesToolCall({
    args: msg.args !== void 0 ? fromRedactedUpdateTrackedTaskStatusesArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedUpdateTrackedTaskStatusesResult(msg.result, purpose, opts) : void 0
  });
}
var init_coordinator_tools_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/coordinator_tools_redacted.js"() {
    "use strict";

    init_dist12();
    init_coordinator_tools_pb();
  }
});
function toRedactedTodoItem(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    status: msg.status,
    createdAt: msg.createdAt,
    updatedAt: msg.updatedAt,
    dependencies: msg.dependencies
  };
}
function fromRedactedTodoItem(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TodoItem({
    id: msg.id,
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    status: msg.status,
    createdAt: msg.createdAt,
    updatedAt: msg.updatedAt,
    dependencies: msg.dependencies
  });
}
function toRedactedUpdateTodosToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedUpdateTodosArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedUpdateTodosResult(msg.result, privacyMode) : void 0
  };
}