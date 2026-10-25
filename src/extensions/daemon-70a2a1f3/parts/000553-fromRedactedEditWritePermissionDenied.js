function fromRedactedEditWritePermissionDenied(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditWritePermissionDenied({
    path: msg.path.unwrap(purpose, {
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
function toRedactedEditRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedEditRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditRejected({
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
function toRedactedEditError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode),
    modelVisibleError: msg.modelVisibleError !== void 0 ? createRedactedString(msg.modelVisibleError, DataClassification.CODE, "model_visible_error", privacyMode) : void 0
  };
}
function fromRedactedEditError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditError({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    modelVisibleError: msg.modelVisibleError?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedEditToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedEditArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedEditResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedEditToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditToolCall({
    args: msg.args !== void 0 ? fromRedactedEditArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedEditResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedEditToolCallDelta(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    streamContentDelta: createRedactedString(msg.streamContentDelta, DataClassification.CODE, "stream_content_delta", privacyMode)
  };
}
function fromRedactedEditToolCallDelta(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new EditToolCallDelta({
    streamContentDelta: msg.streamContentDelta.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_edit_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/edit_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_edit_tool_pb();
  }
});
function toRedactedFetchCloudAgentDataArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    bcIds: msg.bcIds,
    sources: msg.sources,
    statuses: msg.statuses,
    includeTeamWide: msg.includeTeamWide,
    includeArchived: msg.includeArchived,
    limit: msg.limit,
    includeTranscript: msg.includeTranscript,
    activeSince: msg.activeSince
  };
}
function fromRedactedFetchCloudAgentDataArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchCloudAgentDataArgs({
    bcIds: msg.bcIds,
    sources: msg.sources,
    statuses: msg.statuses,
    includeTeamWide: msg.includeTeamWide,
    includeArchived: msg.includeArchived,
    limit: msg.limit,
    includeTranscript: msg.includeTranscript,
    activeSince: msg.activeSince
  });
}
function toRedactedFetchCloudAgentDataResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedFetchCloudAgentDataResult_result(msg.result, privacyMode)
  };
}
function toRedactedFetchCloudAgentDataResult_result(oneof, privacyMode) {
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
        value: toRedactedFetchCloudAgentDataSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedFetchCloudAgentDataError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedFetchCloudAgentDataResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchCloudAgentDataResult({
    result: fromRedactedFetchCloudAgentDataResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedFetchCloudAgentDataResult_result(oneof, purpose, opts) {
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
        value: fromRedactedFetchCloudAgentDataSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedFetchCloudAgentDataError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedFetchCloudAgentDataSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    summary: createRedactedString(msg.summary, DataClassification.CODE, "summary", privacyMode),
    agentCount: msg.agentCount,
    writtenPaths: msg.writtenPaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "written_paths", privacyMode)),
    unavailableBcIds: msg.unavailableBcIds
  };
}
function fromRedactedFetchCloudAgentDataSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchCloudAgentDataSuccess({
    summary: msg.summary.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    agentCount: msg.agentCount,
    writtenPaths: msg.writtenPaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    unavailableBcIds: msg.unavailableBcIds
  });
}
function toRedactedFetchCloudAgentDataError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedFetchCloudAgentDataError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchCloudAgentDataError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedFetchCloudAgentDataToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedFetchCloudAgentDataArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedFetchCloudAgentDataResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedFetchCloudAgentDataToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchCloudAgentDataToolCall({
    args: msg.args !== void 0 ? fromRedactedFetchCloudAgentDataArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedFetchCloudAgentDataResult(msg.result, purpose, opts) : void 0
  });
}
var init_fetch_cloud_agent_data_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/fetch_cloud_agent_data_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_fetch_cloud_agent_data_tool_pb();
  }
});
function toRedactedFetchArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: msg.url,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedFetchArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchArgs({
    url: msg.url,
    toolCallId: msg.toolCallId
  });
}
function toRedactedFetchResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedFetchResult_result(msg.result, privacyMode)
  };
}
function toRedactedFetchResult_result(oneof, privacyMode) {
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
        value: toRedactedFetchSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedFetchError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedFetchResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchResult({
    result: fromRedactedFetchResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedFetchResult_result(oneof, purpose, opts) {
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
        value: fromRedactedFetchSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedFetchError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedFetchSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: msg.url,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    statusCode: msg.statusCode,
    contentType: msg.contentType
  };
}
function fromRedactedFetchSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchSuccess({
    url: msg.url,
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    statusCode: msg.statusCode,
    contentType: msg.contentType
  });
}
function toRedactedFetchError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: msg.url,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedFetchError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchError({
    url: msg.url,
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_fetch_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/fetch_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_fetch_exec_pb();
  }
});
function toRedactedFetchToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedFetchArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedFetchResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedFetchToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FetchToolCall({
    args: msg.args !== void 0 ? fromRedactedFetchArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedFetchResult(msg.result, purpose, opts) : void 0
  });
}
var init_fetch_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/fetch_tool_redacted.js"() {
    "use strict";

    init_fetch_tool_pb();
    init_fetch_exec_redacted();
  }
});
function toRedactedGenerateImageArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    description: createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode),
    filePath: msg.filePath !== void 0 ? createRedactedString(msg.filePath, DataClassification.PATH, "file_path", privacyMode) : void 0,
    referenceImagePaths: msg.referenceImagePaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "reference_image_paths", privacyMode)),
    aspectRatio: msg.aspectRatio
  };
}
function fromRedactedGenerateImageArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageArgs({
    description: msg.description.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    filePath: msg.filePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    referenceImagePaths: msg.referenceImagePaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    aspectRatio: msg.aspectRatio
  });
}
function toRedactedGenerateImageResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedGenerateImageResult_result(msg.result, privacyMode)
  };
}
function toRedactedGenerateImageResult_result(oneof, privacyMode) {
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
        value: toRedactedGenerateImageSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedGenerateImageError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedGenerateImageResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageResult({
    result: fromRedactedGenerateImageResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedGenerateImageResult_result(oneof, purpose, opts) {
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
        value: fromRedactedGenerateImageSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedGenerateImageError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedGenerateImageSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    filePath: createRedactedString(msg.filePath, DataClassification.PATH, "file_path", privacyMode),
    imageData: createRedactedString(msg.imageData, DataClassification.CODE, "image_data", privacyMode)
  };
}
function fromRedactedGenerateImageSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageSuccess({
    filePath: msg.filePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    imageData: msg.imageData.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGenerateImageError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedGenerateImageError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGenerateImageToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedGenerateImageArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedGenerateImageResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedGenerateImageToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageToolCall({
    args: msg.args !== void 0 ? fromRedactedGenerateImageArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedGenerateImageResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedGenerateImageRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedGenerateImageArgs(msg.args, privacyMode) : void 0,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedGenerateImageRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageRequestQuery({
    args: msg.args !== void 0 ? fromRedactedGenerateImageArgs(msg.args, purpose, opts) : void 0,
    toolCallId: msg.toolCallId
  });
}
function toRedactedGenerateImageRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedGenerateImageRequestResponse_result(msg.result, privacyMode)
  };
}
function toRedactedGenerateImageRequestResponse_result(oneof, privacyMode) {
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
        value: toRedactedGenerateImageRequestResponse_Approved(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedGenerateImageRequestResponse_Rejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedGenerateImageRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageRequestResponse({
    result: fromRedactedGenerateImageRequestResponse_result(msg.result, purpose, opts)
  });
}
function fromRedactedGenerateImageRequestResponse_result(oneof, purpose, opts) {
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
        value: fromRedactedGenerateImageRequestResponse_Approved(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedGenerateImageRequestResponse_Rejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedGenerateImageRequestResponse_Approved(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    description: createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode)
  };
}
function fromRedactedGenerateImageRequestResponse_Approved(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageRequestResponse_Approved({
    description: msg.description.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGenerateImageRequestResponse_Rejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedGenerateImageRequestResponse_Rejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateImageRequestResponse_Rejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_generate_image_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/generate_image_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_generate_image_tool_pb();
  }
});
function toRedactedGenerateVideoArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prompt: createRedactedString(msg.prompt, DataClassification.CODE, "prompt", privacyMode),
    filePath: msg.filePath !== void 0 ? createRedactedString(msg.filePath, DataClassification.PATH, "file_path", privacyMode) : void 0,
    imagePath: msg.imagePath !== void 0 ? createRedactedString(msg.imagePath, DataClassification.PATH, "image_path", privacyMode) : void 0,
    referenceImagePaths: msg.referenceImagePaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "reference_image_paths", privacyMode)),
    durationSeconds: msg.durationSeconds,
    aspectRatio: msg.aspectRatio,
    resolution: msg.resolution,
    lastFramePath: msg.lastFramePath !== void 0 ? createRedactedString(msg.lastFramePath, DataClassification.PATH, "last_frame_path", privacyMode) : void 0
  };
}
function fromRedactedGenerateVideoArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateVideoArgs({
    prompt: msg.prompt.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    filePath: msg.filePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    imagePath: msg.imagePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    referenceImagePaths: msg.referenceImagePaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    durationSeconds: msg.durationSeconds,
    aspectRatio: msg.aspectRatio,
    resolution: msg.resolution,
    lastFramePath: msg.lastFramePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGenerateVideoResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedGenerateVideoResult_result(msg.result, privacyMode)
  };
}
function toRedactedGenerateVideoResult_result(oneof, privacyMode) {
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
        value: toRedactedGenerateVideoSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedGenerateVideoError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedGenerateVideoResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateVideoResult({
    result: fromRedactedGenerateVideoResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedGenerateVideoResult_result(oneof, purpose, opts) {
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
        value: fromRedactedGenerateVideoSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedGenerateVideoError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedGenerateVideoSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    filePath: createRedactedString(msg.filePath, DataClassification.PATH, "file_path", privacyMode),
    durationSeconds: msg.durationSeconds
  };
}
function fromRedactedGenerateVideoSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateVideoSuccess({
    filePath: msg.filePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    durationSeconds: msg.durationSeconds
  });
}
function toRedactedGenerateVideoError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedGenerateVideoError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateVideoError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGenerateVideoToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedGenerateVideoArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedGenerateVideoResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedGenerateVideoToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GenerateVideoToolCall({
    args: msg.args !== void 0 ? fromRedactedGenerateVideoArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedGenerateVideoResult(msg.result, purpose, opts) : void 0
  });
}
var init_generate_video_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/generate_video_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_generate_video_tool_pb();
  }
});
function toRedactedGetMcpToolsArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    server: msg.server,
    toolName: msg.toolName,
    pattern: msg.pattern,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedGetMcpToolsArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetMcpToolsArgs({
    server: msg.server,
    toolName: msg.toolName,
    pattern: msg.pattern,
    toolCallId: msg.toolCallId
  });
}
function toRedactedGetMcpToolsAgentResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedGetMcpToolsAgentResult_result(msg.result, privacyMode)
  };
}
function toRedactedGetMcpToolsAgentResult_result(oneof, privacyMode) {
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
        value: toRedactedGetMcpToolsSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedGetMcpToolsError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedGetMcpToolsAgentResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetMcpToolsAgentResult({
    result: fromRedactedGetMcpToolsAgentResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedGetMcpToolsAgentResult_result(oneof, purpose, opts) {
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
        value: fromRedactedGetMcpToolsSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedGetMcpToolsError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedGetMcpToolsSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    outputFilePath: msg.outputFilePath !== void 0 ? createRedactedString(msg.outputFilePath, DataClassification.PATH, "output_file_path", privacyMode) : void 0
  };
}
function fromRedactedGetMcpToolsSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetMcpToolsSuccess({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputFilePath: msg.outputFilePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGetMcpToolsError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedGetMcpToolsError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetMcpToolsError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGetMcpToolsToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedGetMcpToolsArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedGetMcpToolsAgentResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedGetMcpToolsToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetMcpToolsToolCall({
    args: msg.args !== void 0 ? fromRedactedGetMcpToolsArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedGetMcpToolsAgentResult(msg.result, purpose, opts) : void 0
  });
}
var init_get_mcp_tools_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/get_mcp_tools_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_get_mcp_tools_tool_pb();
  }
});
function toRedactedGetPrCodeTourArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    toolCallId: msg.toolCallId,
    revisionId: msg.revisionId,
    sectionId: msg.sectionId !== void 0 ? createRedactedString(msg.sectionId, DataClassification.CODE, "section_id", privacyMode) : void 0,
    headSha: msg.headSha,
    prUrl: msg.prUrl !== void 0 ? createRedactedString(msg.prUrl, DataClassification.PATH, "pr_url", privacyMode) : void 0
  };
}
function fromRedactedGetPrCodeTourArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetPrCodeTourArgs({
    toolCallId: msg.toolCallId,
    revisionId: msg.revisionId,
    sectionId: msg.sectionId?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    headSha: msg.headSha,
    prUrl: msg.prUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPrCodeTourRevisionSnapshot(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    revisionId: msg.revisionId,
    status: msg.status,
    headSha: msg.headSha,
    feedback: createRedactedString(msg.feedback, DataClassification.CODE, "feedback", privacyMode),
    updatedAtMs: msg.updatedAtMs,
    isCurrent: msg.isCurrent,
    markdown: createRedactedString(msg.markdown, DataClassification.CODE, "markdown", privacyMode),
    source: msg.source,
    prUrl: createRedactedString(msg.prUrl, DataClassification.PATH, "pr_url", privacyMode),
    editedByBcId: msg.editedByBcId
  };
}
function fromRedactedPrCodeTourRevisionSnapshot(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrCodeTourRevisionSnapshot({
    revisionId: msg.revisionId,
    status: msg.status,
    headSha: msg.headSha,
    feedback: msg.feedback.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    updatedAtMs: msg.updatedAtMs,
    isCurrent: msg.isCurrent,
    markdown: msg.markdown.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    source: msg.source,
    prUrl: msg.prUrl.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    editedByBcId: msg.editedByBcId
  });
}
function toRedactedGetPrCodeTourSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    revisions: msg.revisions.map(v2 => toRedactedPrCodeTourRevisionSnapshot(v2, privacyMode)),
    sectionId: msg.sectionId !== void 0 ? createRedactedString(msg.sectionId, DataClassification.CODE, "section_id", privacyMode) : void 0
  };
}
function fromRedactedGetPrCodeTourSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetPrCodeTourSuccess({
    revisions: msg.revisions.map(v2 => fromRedactedPrCodeTourRevisionSnapshot(v2, purpose, opts)),
    sectionId: msg.sectionId?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGetPrCodeTourError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}