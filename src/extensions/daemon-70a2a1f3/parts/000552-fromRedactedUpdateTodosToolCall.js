function fromRedactedUpdateTodosToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTodosToolCall({
    args: msg.args !== void 0 ? fromRedactedUpdateTodosArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedUpdateTodosResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedUpdateTodosArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    todos: msg.todos.map(v2 => toRedactedTodoItem(v2, privacyMode)),
    merge: msg.merge
  };
}
function fromRedactedUpdateTodosArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTodosArgs({
    todos: msg.todos.map(v2 => fromRedactedTodoItem(v2, purpose, opts)),
    merge: msg.merge
  });
}
function toRedactedUpdateTodosResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedUpdateTodosResult_result(msg.result, privacyMode)
  };
}
function toRedactedUpdateTodosResult_result(oneof, privacyMode) {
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
        value: toRedactedUpdateTodosSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedUpdateTodosError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedUpdateTodosResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTodosResult({
    result: fromRedactedUpdateTodosResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedUpdateTodosResult_result(oneof, purpose, opts) {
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
        value: fromRedactedUpdateTodosSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedUpdateTodosError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedUpdateTodosSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    todos: msg.todos.map(v2 => toRedactedTodoItem(v2, privacyMode)),
    totalCount: msg.totalCount,
    wasMerge: msg.wasMerge
  };
}
function fromRedactedUpdateTodosSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTodosSuccess({
    todos: msg.todos.map(v2 => fromRedactedTodoItem(v2, purpose, opts)),
    totalCount: msg.totalCount,
    wasMerge: msg.wasMerge
  });
}
function toRedactedUpdateTodosError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedUpdateTodosError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UpdateTodosError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReadTodosToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReadTodosArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReadTodosResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedReadTodosToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadTodosToolCall({
    args: msg.args !== void 0 ? fromRedactedReadTodosArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReadTodosResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedReadTodosArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    statusFilter: msg.statusFilter,
    idFilter: msg.idFilter
  };
}
function fromRedactedReadTodosArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadTodosArgs({
    statusFilter: msg.statusFilter,
    idFilter: msg.idFilter
  });
}
function toRedactedReadTodosResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReadTodosResult_result(msg.result, privacyMode)
  };
}
function toRedactedReadTodosResult_result(oneof, privacyMode) {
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
        value: toRedactedReadTodosSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedReadTodosError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadTodosResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadTodosResult({
    result: fromRedactedReadTodosResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReadTodosResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReadTodosSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedReadTodosError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReadTodosSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    todos: msg.todos.map(v2 => toRedactedTodoItem(v2, privacyMode)),
    totalCount: msg.totalCount
  };
}
function fromRedactedReadTodosSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadTodosSuccess({
    todos: msg.todos.map(v2 => fromRedactedTodoItem(v2, purpose, opts)),
    totalCount: msg.totalCount
  });
}
function toRedactedReadTodosError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedReadTodosError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadTodosError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_todo_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/todo_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_todo_tool_pb();
  }
});
function toRedactedCreatePlanToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedCreatePlanArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedCreatePlanResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedCreatePlanToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreatePlanToolCall({
    args: msg.args !== void 0 ? fromRedactedCreatePlanArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedCreatePlanResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPhase(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: createRedactedString(msg.name, DataClassification.CODE, "name", privacyMode),
    todos: msg.todos.map(v2 => toRedactedTodoItem(v2, privacyMode))
  };
}
function fromRedactedPhase(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new Phase({
    name: msg.name.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    todos: msg.todos.map(v2 => fromRedactedTodoItem(v2, purpose, opts))
  });
}
function toRedactedCreatePlanArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    plan: createRedactedString(msg.plan, DataClassification.CODE, "plan", privacyMode),
    todos: msg.todos.map(v2 => toRedactedTodoItem(v2, privacyMode)),
    overview: createRedactedString(msg.overview, DataClassification.CODE, "overview", privacyMode),
    name: createRedactedString(msg.name, DataClassification.CODE, "name", privacyMode),
    isProject: msg.isProject,
    phases: msg.phases.map(v2 => toRedactedPhase(v2, privacyMode))
  };
}
function fromRedactedCreatePlanArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreatePlanArgs({
    plan: msg.plan.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    todos: msg.todos.map(v2 => fromRedactedTodoItem(v2, purpose, opts)),
    overview: msg.overview.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    name: msg.name.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isProject: msg.isProject,
    phases: msg.phases.map(v2 => fromRedactedPhase(v2, purpose, opts))
  });
}
function toRedactedCreatePlanResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    planUri: createRedactedString(msg.planUri, DataClassification.PATH, "plan_uri", privacyMode),
    result: toRedactedCreatePlanResult_result(msg.result, privacyMode)
  };
}
function toRedactedCreatePlanResult_result(oneof, privacyMode) {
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
        value: toRedactedCreatePlanSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedCreatePlanError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedCreatePlanResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreatePlanResult({
    planUri: msg.planUri.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    result: fromRedactedCreatePlanResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedCreatePlanResult_result(oneof, purpose, opts) {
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
        value: fromRedactedCreatePlanSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedCreatePlanError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedCreatePlanSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedCreatePlanSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreatePlanSuccess({});
}
function toRedactedCreatePlanError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedCreatePlanError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreatePlanError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedCreatePlanRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedCreatePlanArgs(msg.args, privacyMode) : void 0,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedCreatePlanRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreatePlanRequestQuery({
    args: msg.args !== void 0 ? fromRedactedCreatePlanArgs(msg.args, purpose, opts) : void 0,
    toolCallId: msg.toolCallId
  });
}
function toRedactedCreatePlanRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: msg.result !== void 0 ? toRedactedCreatePlanResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedCreatePlanRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CreatePlanRequestResponse({
    result: msg.result !== void 0 ? fromRedactedCreatePlanResult(msg.result, purpose, opts) : void 0
  });
}
var init_create_plan_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/create_plan_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_create_plan_tool_pb();
    init_todo_tool_redacted();
  }
});
function toRedactedDeleteArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    toolCallId: msg.toolCallId
  };
}
function fromRedactedDeleteArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedDeleteResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedDeleteResult_result(msg.result, privacyMode)
  };
}
function toRedactedDeleteResult_result(oneof, privacyMode) {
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
        value: toRedactedDeleteSuccess(oneof.value, privacyMode)
      };
    case "fileNotFound":
      return {
        case: "fileNotFound",
        value: toRedactedDeleteFileNotFound(oneof.value, privacyMode)
      };
    case "notFile":
      return {
        case: "notFile",
        value: toRedactedDeleteNotFile(oneof.value, privacyMode)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: toRedactedDeletePermissionDenied(oneof.value, privacyMode)
      };
    case "fileBusy":
      return {
        case: "fileBusy",
        value: toRedactedDeleteFileBusy(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedDeleteRejected(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedDeleteError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedDeleteResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteResult({
    result: fromRedactedDeleteResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedDeleteResult_result(oneof, purpose, opts) {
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
        value: fromRedactedDeleteSuccess(oneof.value, purpose, opts)
      };
    case "fileNotFound":
      return {
        case: "fileNotFound",
        value: fromRedactedDeleteFileNotFound(oneof.value, purpose, opts)
      };
    case "notFile":
      return {
        case: "notFile",
        value: fromRedactedDeleteNotFile(oneof.value, purpose, opts)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: fromRedactedDeletePermissionDenied(oneof.value, purpose, opts)
      };
    case "fileBusy":
      return {
        case: "fileBusy",
        value: fromRedactedDeleteFileBusy(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedDeleteRejected(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedDeleteError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedDeleteSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    deletedFile: createRedactedString(msg.deletedFile, DataClassification.PATH, "deleted_file", privacyMode),
    fileSize: msg.fileSize,
    prevContent: createRedactedString(msg.prevContent, DataClassification.CODE, "prev_content", privacyMode)
  };
}
function fromRedactedDeleteSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteSuccess({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    deletedFile: msg.deletedFile.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    fileSize: msg.fileSize,
    prevContent: msg.prevContent.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedDeleteFileNotFound(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedDeleteFileNotFound(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteFileNotFound({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedDeleteNotFile(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    actualType: msg.actualType
  };
}
function fromRedactedDeleteNotFile(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteNotFile({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    actualType: msg.actualType
  });
}
function toRedactedDeletePermissionDenied(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    clientVisibleError: createRedactedString(msg.clientVisibleError, DataClassification.CODE, "client_visible_error", privacyMode),
    isReadonly: msg.isReadonly
  };
}
function fromRedactedDeletePermissionDenied(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeletePermissionDenied({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    clientVisibleError: msg.clientVisibleError.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isReadonly: msg.isReadonly
  });
}
function toRedactedDeleteFileBusy(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedDeleteFileBusy(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteFileBusy({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedDeleteRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedDeleteRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteRejected({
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
function toRedactedDeleteError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedDeleteError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteError({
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
var init_delete_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/delete_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_delete_exec_pb();
  }
});
function toRedactedDeleteToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedDeleteArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedDeleteResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedDeleteToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DeleteToolCall({
    args: msg.args !== void 0 ? fromRedactedDeleteArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedDeleteResult(msg.result, purpose, opts) : void 0
  });
}
var init_delete_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/delete_tool_redacted.js"() {
    "use strict";

    init_delete_tool_pb();
    init_delete_exec_redacted();
  }
});
function toRedactedEditPrLabelsArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    prUrl: msg.prUrl,
    addLabels: msg.addLabels.map(v2 => createRedactedString(v2, DataClassification.PATH, "add_labels", privacyMode)),
    removeLabels: msg.removeLabels.map(v2 => createRedactedString(v2, DataClassification.PATH, "remove_labels", privacyMode))
  };
}
function fromRedactedEditPrLabelsArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditPrLabelsArgs({
    toolCallId: msg.toolCallId,
    prUrl: msg.prUrl,
    addLabels: msg.addLabels.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    removeLabels: msg.removeLabels.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }))
  });
}
function toRedactedEditPrLabelsResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedEditPrLabelsResult_result(msg.result, privacyMode)
  };
}
function toRedactedEditPrLabelsResult_result(oneof, privacyMode) {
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
        value: toRedactedEditPrLabelsSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedEditPrLabelsError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedEditPrLabelsResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditPrLabelsResult({
    result: fromRedactedEditPrLabelsResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedEditPrLabelsResult_result(oneof, purpose, opts) {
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
        value: fromRedactedEditPrLabelsSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedEditPrLabelsError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedEditPrLabelsSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    prNumber: msg.prNumber,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedEditPrLabelsSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditPrLabelsSuccess({
    prUrl: msg.prUrl,
    prNumber: msg.prNumber,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedEditPrLabelsError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedEditPrLabelsError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditPrLabelsError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedEditPrLabelsToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedEditPrLabelsArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedEditPrLabelsResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedEditPrLabelsToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditPrLabelsToolCall({
    args: msg.args !== void 0 ? fromRedactedEditPrLabelsArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedEditPrLabelsResult(msg.result, purpose, opts) : void 0
  });
}
var init_edit_pr_labels_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/edit_pr_labels_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_edit_pr_labels_tool_pb();
  }
});
function toRedactedEditArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    streamContent: msg.streamContent !== void 0 ? createRedactedString(msg.streamContent, DataClassification.CODE, "stream_content", privacyMode) : void 0
  };
}
function fromRedactedEditArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    streamContent: msg.streamContent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedEditResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedEditResult_result(msg.result, privacyMode)
  };
}
function toRedactedEditResult_result(oneof, privacyMode) {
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
        value: toRedactedEditSuccess(oneof.value, privacyMode)
      };
    case "fileNotFound":
      return {
        case: "fileNotFound",
        value: toRedactedEditFileNotFound(oneof.value, privacyMode)
      };
    case "readPermissionDenied":
      return {
        case: "readPermissionDenied",
        value: toRedactedEditReadPermissionDenied(oneof.value, privacyMode)
      };
    case "writePermissionDenied":
      return {
        case: "writePermissionDenied",
        value: toRedactedEditWritePermissionDenied(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedEditRejected(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedEditError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedEditResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditResult({
    result: fromRedactedEditResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedEditResult_result(oneof, purpose, opts) {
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
        value: fromRedactedEditSuccess(oneof.value, purpose, opts)
      };
    case "fileNotFound":
      return {
        case: "fileNotFound",
        value: fromRedactedEditFileNotFound(oneof.value, purpose, opts)
      };
    case "readPermissionDenied":
      return {
        case: "readPermissionDenied",
        value: fromRedactedEditReadPermissionDenied(oneof.value, purpose, opts)
      };
    case "writePermissionDenied":
      return {
        case: "writePermissionDenied",
        value: fromRedactedEditWritePermissionDenied(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedEditRejected(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedEditError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedEditSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    linesAdded: msg.linesAdded,
    linesRemoved: msg.linesRemoved,
    diffString: msg.diffString !== void 0 ? createRedactedString(msg.diffString, DataClassification.CODE, "diff_string", privacyMode) : void 0,
    beforeFullFileContent: msg.beforeFullFileContent !== void 0 ? createRedactedString(msg.beforeFullFileContent, DataClassification.CODE, "before_full_file_content", privacyMode) : void 0,
    afterFullFileContent: createRedactedString(msg.afterFullFileContent, DataClassification.CODE, "after_full_file_content", privacyMode),
    message: msg.message !== void 0 ? createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode) : void 0
  };
}
function fromRedactedEditSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditSuccess({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    linesAdded: msg.linesAdded,
    linesRemoved: msg.linesRemoved,
    diffString: msg.diffString?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    beforeFullFileContent: msg.beforeFullFileContent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    afterFullFileContent: msg.afterFullFileContent.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    message: msg.message?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedEditFileNotFound(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedEditFileNotFound(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditFileNotFound({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedEditReadPermissionDenied(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedEditReadPermissionDenied(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditReadPermissionDenied({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedEditWritePermissionDenied(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    isReadonly: msg.isReadonly
  };
}