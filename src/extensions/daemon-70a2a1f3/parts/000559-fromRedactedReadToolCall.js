function fromRedactedReadToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadToolCall({
    args: msg.args !== void 0 ? fromRedactedReadToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReadToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedReadToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    offset: msg.offset,
    limit: msg.limit,
    includeLineNumbers: msg.includeLineNumbers
  };
}
function fromRedactedReadToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadToolArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    offset: msg.offset,
    limit: msg.limit,
    includeLineNumbers: msg.includeLineNumbers
  });
}
function toRedactedReadToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReadToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedReadToolResult_result(oneof, privacyMode) {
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
        value: toRedactedReadToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedReadToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadToolResult({
    result: fromRedactedReadToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReadToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReadToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedReadToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReadRange(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    startLine: msg.startLine,
    endLine: msg.endLine
  };
}
function fromRedactedReadRange(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadRange({
    startLine: msg.startLine,
    endLine: msg.endLine
  });
}
function toRedactedReadToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    isEmpty: msg.isEmpty,
    exceededLimit: msg.exceededLimit,
    totalLines: msg.totalLines,
    fileSize: msg.fileSize,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    readRange: msg.readRange !== void 0 ? toRedactedReadRange(msg.readRange, privacyMode) : void 0,
    includeLineNumbers: msg.includeLineNumbers,
    relatedCursorRulePaths: msg.relatedCursorRulePaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "related_cursor_rule_paths", privacyMode)),
    relatedCursorRules: msg.relatedCursorRules.map(v2 => toRedactedCursorRule(v2, privacyMode)),
    output: toRedactedReadToolSuccess_output(msg.output, privacyMode)
  };
}
function toRedactedReadToolSuccess_output(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "content":
      return {
        case: "content",
        value: createRedactedString(oneof.value, DataClassification.CODE, "content", privacyMode)
      };
    case "data":
      return {
        case: "data",
        value: createRedactedBytes(oneof.value, DataClassification.CODE, "data", privacyMode)
      };
    case "dataBlobId":
      return {
        case: "dataBlobId",
        value: oneof.value
      };
    case "contentBlobId":
      return {
        case: "contentBlobId",
        value: oneof.value
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadToolSuccess({
    isEmpty: msg.isEmpty,
    exceededLimit: msg.exceededLimit,
    totalLines: msg.totalLines,
    fileSize: msg.fileSize,
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    readRange: msg.readRange !== void 0 ? fromRedactedReadRange(msg.readRange, purpose, opts) : void 0,
    includeLineNumbers: msg.includeLineNumbers,
    relatedCursorRulePaths: msg.relatedCursorRulePaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    relatedCursorRules: msg.relatedCursorRules.map(v2 => fromRedactedCursorRule(v2, purpose, opts)),
    output: fromRedactedReadToolSuccess_output(msg.output, purpose, opts)
  });
}
function fromRedactedReadToolSuccess_output(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "content":
      return {
        case: "content",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "data":
      return {
        case: "data",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "dataBlobId":
      return {
        case: "dataBlobId",
        value: oneof.value
      };
    case "contentBlobId":
      return {
        case: "contentBlobId",
        value: oneof.value
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReadToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    errorMessage: createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode)
  };
}
function fromRedactedReadToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadToolError({
    errorMessage: msg.errorMessage.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_read_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/read_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_read_tool_pb();
    init_cursor_rules_redacted();
  }
});
function toRedactedRecordCiInvestigationFinding(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    checkName: msg.checkName,
    detailsUrl: msg.detailsUrl !== void 0 ? createRedactedString(msg.detailsUrl, DataClassification.PATH, "details_url", privacyMode) : void 0,
    tldr: createRedactedString(msg.tldr, DataClassification.CODE, "tldr", privacyMode),
    rootCause: msg.rootCause !== void 0 ? createRedactedString(msg.rootCause, DataClassification.CODE, "root_cause", privacyMode) : void 0,
    failingSignal: msg.failingSignal !== void 0 ? createRedactedString(msg.failingSignal, DataClassification.CODE, "failing_signal", privacyMode) : void 0,
    suggestedNextStep: msg.suggestedNextStep !== void 0 ? createRedactedString(msg.suggestedNextStep, DataClassification.CODE, "suggested_next_step", privacyMode) : void 0,
    diffRelation: msg.diffRelation,
    diffRelationEvidence: msg.diffRelationEvidence !== void 0 ? createRedactedString(msg.diffRelationEvidence, DataClassification.CODE, "diff_relation_evidence", privacyMode) : void 0,
    flakeAssessment: msg.flakeAssessment,
    flakeEvidence: msg.flakeEvidence !== void 0 ? createRedactedString(msg.flakeEvidence, DataClassification.CODE, "flake_evidence", privacyMode) : void 0,
    rerunAvailable: msg.rerunAvailable,
    rerunEvidence: msg.rerunEvidence !== void 0 ? createRedactedString(msg.rerunEvidence, DataClassification.CODE, "rerun_evidence", privacyMode) : void 0,
    recommendedAction: msg.recommendedAction,
    recommendedActionEvidence: msg.recommendedActionEvidence !== void 0 ? createRedactedString(msg.recommendedActionEvidence, DataClassification.CODE, "recommended_action_evidence", privacyMode) : void 0,
    confidence: msg.confidence
  };
}
function fromRedactedRecordCiInvestigationFinding(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordCiInvestigationFinding({
    checkName: msg.checkName,
    detailsUrl: msg.detailsUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    tldr: msg.tldr.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    rootCause: msg.rootCause?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    failingSignal: msg.failingSignal?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    suggestedNextStep: msg.suggestedNextStep?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    diffRelation: msg.diffRelation,
    diffRelationEvidence: msg.diffRelationEvidence?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    flakeAssessment: msg.flakeAssessment,
    flakeEvidence: msg.flakeEvidence?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    rerunAvailable: msg.rerunAvailable,
    rerunEvidence: msg.rerunEvidence?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    recommendedAction: msg.recommendedAction,
    recommendedActionEvidence: msg.recommendedActionEvidence?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    confidence: msg.confidence
  });
}
function toRedactedRecordCiInvestigationOverall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    summary: createRedactedString(msg.summary, DataClassification.CODE, "summary", privacyMode),
    themes: msg.themes.map(v2 => createRedactedString(v2, DataClassification.CODE, "themes", privacyMode)),
    recommendedAction: msg.recommendedAction,
    recommendedActionEvidence: msg.recommendedActionEvidence !== void 0 ? createRedactedString(msg.recommendedActionEvidence, DataClassification.CODE, "recommended_action_evidence", privacyMode) : void 0,
    checkKeys: msg.checkKeys
  };
}
function fromRedactedRecordCiInvestigationOverall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordCiInvestigationOverall({
    summary: msg.summary.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    themes: msg.themes.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    recommendedAction: msg.recommendedAction,
    recommendedActionEvidence: msg.recommendedActionEvidence?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    checkKeys: msg.checkKeys
  });
}
function toRedactedRecordCiInvestigationFindingsArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    findings: msg.findings.map(v2 => toRedactedRecordCiInvestigationFinding(v2, privacyMode)),
    overall: msg.overall !== void 0 ? toRedactedRecordCiInvestigationOverall(msg.overall, privacyMode) : void 0,
    toolCallId: msg.toolCallId
  };
}
function fromRedactedRecordCiInvestigationFindingsArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordCiInvestigationFindingsArgs({
    findings: msg.findings.map(v2 => fromRedactedRecordCiInvestigationFinding(v2, purpose, opts)),
    overall: msg.overall !== void 0 ? fromRedactedRecordCiInvestigationOverall(msg.overall, purpose, opts) : void 0,
    toolCallId: msg.toolCallId
  });
}
function toRedactedRecordCiInvestigationFindingsSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedRecordCiInvestigationFindingsSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordCiInvestigationFindingsSuccess({
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedRecordCiInvestigationFindingsError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedRecordCiInvestigationFindingsError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordCiInvestigationFindingsError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedRecordCiInvestigationFindingsResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedRecordCiInvestigationFindingsResult_result(msg.result, privacyMode)
  };
}
function toRedactedRecordCiInvestigationFindingsResult_result(oneof, privacyMode) {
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
        value: toRedactedRecordCiInvestigationFindingsSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedRecordCiInvestigationFindingsError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedRecordCiInvestigationFindingsResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordCiInvestigationFindingsResult({
    result: fromRedactedRecordCiInvestigationFindingsResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedRecordCiInvestigationFindingsResult_result(oneof, purpose, opts) {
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
        value: fromRedactedRecordCiInvestigationFindingsSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedRecordCiInvestigationFindingsError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedRecordCiInvestigationFindingsToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedRecordCiInvestigationFindingsArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedRecordCiInvestigationFindingsResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedRecordCiInvestigationFindingsToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordCiInvestigationFindingsToolCall({
    args: msg.args !== void 0 ? fromRedactedRecordCiInvestigationFindingsArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedRecordCiInvestigationFindingsResult(msg.result, purpose, opts) : void 0
  });
}
var init_record_ci_investigation_findings_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/record_ci_investigation_findings_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_record_ci_investigation_findings_tool_pb();
  }
});
function toRedactedRecordScreenArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    mode: msg.mode,
    toolCallId: msg.toolCallId,
    saveAsFilename: msg.saveAsFilename !== void 0 ? createRedactedString(msg.saveAsFilename, DataClassification.PATH, "save_as_filename", privacyMode) : void 0
  };
}
function fromRedactedRecordScreenArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordScreenArgs({
    mode: msg.mode,
    toolCallId: msg.toolCallId,
    saveAsFilename: msg.saveAsFilename?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedRecordScreenResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedRecordScreenResult_result(msg.result, privacyMode)
  };
}
function toRedactedRecordScreenResult_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "startSuccess":
      return {
        case: "startSuccess",
        value: toRedactedRecordScreenStartSuccess(oneof.value, privacyMode)
      };
    case "saveSuccess":
      return {
        case: "saveSuccess",
        value: toRedactedRecordScreenSaveSuccess(oneof.value, privacyMode)
      };
    case "discardSuccess":
      return {
        case: "discardSuccess",
        value: toRedactedRecordScreenDiscardSuccess(oneof.value, privacyMode)
      };
    case "failure":
      return {
        case: "failure",
        value: toRedactedRecordScreenFailure(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedRecordScreenResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordScreenResult({
    result: fromRedactedRecordScreenResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedRecordScreenResult_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "startSuccess":
      return {
        case: "startSuccess",
        value: fromRedactedRecordScreenStartSuccess(oneof.value, purpose, opts)
      };
    case "saveSuccess":
      return {
        case: "saveSuccess",
        value: fromRedactedRecordScreenSaveSuccess(oneof.value, purpose, opts)
      };
    case "discardSuccess":
      return {
        case: "discardSuccess",
        value: fromRedactedRecordScreenDiscardSuccess(oneof.value, purpose, opts)
      };
    case "failure":
      return {
        case: "failure",
        value: fromRedactedRecordScreenFailure(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedRecordScreenStartSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    wasPriorRecordingCancelled: msg.wasPriorRecordingCancelled,
    wasSaveAsFilenameIgnored: msg.wasSaveAsFilenameIgnored
  };
}
function fromRedactedRecordScreenStartSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordScreenStartSuccess({
    wasPriorRecordingCancelled: msg.wasPriorRecordingCancelled,
    wasSaveAsFilenameIgnored: msg.wasSaveAsFilenameIgnored
  });
}
function toRedactedRecordScreenSaveSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    recordingDurationMs: msg.recordingDurationMs,
    requestedFilePathRejectedReason: msg.requestedFilePathRejectedReason
  };
}
function fromRedactedRecordScreenSaveSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordScreenSaveSuccess({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    recordingDurationMs: msg.recordingDurationMs,
    requestedFilePathRejectedReason: msg.requestedFilePathRejectedReason
  });
}
function toRedactedRecordScreenDiscardSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedRecordScreenDiscardSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordScreenDiscardSuccess({});
}
function toRedactedRecordScreenFailure(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedRecordScreenFailure(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordScreenFailure({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_record_screen_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/record_screen_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_record_screen_exec_pb();
  }
});
function toRedactedRecordScreenToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedRecordScreenArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedRecordScreenResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedRecordScreenToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecordScreenToolCall({
    args: msg.args !== void 0 ? fromRedactedRecordScreenArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedRecordScreenResult(msg.result, purpose, opts) : void 0
  });
}
var init_record_screen_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/record_screen_tool_redacted.js"() {
    "use strict";

    init_record_screen_tool_pb();
    init_record_screen_exec_redacted();
  }
});
function toRedactedReflectArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    unexpectedActionOutcomes: createRedactedString(msg.unexpectedActionOutcomes, DataClassification.CODE, "unexpected_action_outcomes", privacyMode),
    relevantInstructions: createRedactedString(msg.relevantInstructions, DataClassification.CODE, "relevant_instructions", privacyMode),
    scenarioAnalysis: createRedactedString(msg.scenarioAnalysis, DataClassification.CODE, "scenario_analysis", privacyMode),
    criticalSynthesis: createRedactedString(msg.criticalSynthesis, DataClassification.CODE, "critical_synthesis", privacyMode),
    nextSteps: createRedactedString(msg.nextSteps, DataClassification.CODE, "next_steps", privacyMode),
    toolCallId: msg.toolCallId
  };
}
function fromRedactedReflectArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReflectArgs({
    unexpectedActionOutcomes: msg.unexpectedActionOutcomes.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    relevantInstructions: msg.relevantInstructions.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    scenarioAnalysis: msg.scenarioAnalysis.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    criticalSynthesis: msg.criticalSynthesis.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    nextSteps: msg.nextSteps.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedReflectResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReflectResult_result(msg.result, privacyMode)
  };
}
function toRedactedReflectResult_result(oneof, privacyMode) {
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
        value: toRedactedReflectSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedReflectError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReflectResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReflectResult({
    result: fromRedactedReflectResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReflectResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReflectSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedReflectError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReflectSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedReflectSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReflectSuccess({});
}
function toRedactedReflectError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedReflectError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReflectError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReflectToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReflectArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReflectResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedReflectToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReflectToolCall({
    args: msg.args !== void 0 ? fromRedactedReflectArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReflectResult(msg.result, purpose, opts) : void 0
  });
}
var init_reflect_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/reflect_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_reflect_tool_pb();
  }
});
function toRedactedRepoCheckoutRefOverride(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    repoUrl: createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode),
    ref: createRedactedString(msg.ref, DataClassification.PATH, "ref", privacyMode)
  };
}
function fromRedactedRepoCheckoutRefOverride(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RepoCheckoutRefOverride({
    repoUrl: msg.repoUrl.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    ref: msg.ref.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReplaceEnvConfig(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    installScript: createRedactedString(msg.installScript, DataClassification.CODE, "install_script", privacyMode),
    dockerfileContents: createRedactedString(msg.dockerfileContents, DataClassification.CODE, "dockerfile_contents", privacyMode)
  };
}
function fromRedactedReplaceEnvConfig(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReplaceEnvConfig({
    installScript: msg.installScript.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    dockerfileContents: msg.dockerfileContents.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReplaceEnvArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    config: msg.config !== void 0 ? toRedactedReplaceEnvConfig(msg.config, privacyMode) : void 0,
    mode: msg.mode,
    checkoutRefOverrides: msg.checkoutRefOverrides.map(v2 => toRedactedRepoCheckoutRefOverride(v2, privacyMode))
  };
}
function fromRedactedReplaceEnvArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReplaceEnvArgs({
    config: msg.config !== void 0 ? fromRedactedReplaceEnvConfig(msg.config, purpose, opts) : void 0,
    mode: msg.mode,
    checkoutRefOverrides: msg.checkoutRefOverrides.map(v2 => fromRedactedRepoCheckoutRefOverride(v2, purpose, opts))
  });
}
function toRedactedReplaceEnvSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    setupLogs: createRedactedString(msg.setupLogs, DataClassification.CODE, "setup_logs", privacyMode)
  };
}
function fromRedactedReplaceEnvSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReplaceEnvSuccess({
    setupLogs: msg.setupLogs.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReplaceEnvFailure(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    errorMessage: createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode),
    setupLogs: createRedactedString(msg.setupLogs, DataClassification.CODE, "setup_logs", privacyMode)
  };
}
function fromRedactedReplaceEnvFailure(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReplaceEnvFailure({
    errorMessage: msg.errorMessage.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    setupLogs: msg.setupLogs.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReplaceEnvResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReplaceEnvResult_result(msg.result, privacyMode)
  };
}
function toRedactedReplaceEnvResult_result(oneof, privacyMode) {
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
        value: toRedactedReplaceEnvSuccess(oneof.value, privacyMode)
      };
    case "failure":
      return {
        case: "failure",
        value: toRedactedReplaceEnvFailure(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReplaceEnvResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReplaceEnvResult({
    result: fromRedactedReplaceEnvResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReplaceEnvResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReplaceEnvSuccess(oneof.value, purpose, opts)
      };
    case "failure":
      return {
        case: "failure",
        value: fromRedactedReplaceEnvFailure(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReplaceEnvToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReplaceEnvArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReplaceEnvResult(msg.result, privacyMode) : void 0,
    associatedPodKey: msg.associatedPodKey
  };
}
function fromRedactedReplaceEnvToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReplaceEnvToolCall({
    args: msg.args !== void 0 ? fromRedactedReplaceEnvArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReplaceEnvResult(msg.result, purpose, opts) : void 0,
    associatedPodKey: msg.associatedPodKey
  });
}
function toRedactedReplaceEnvToolCallDelta(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    associatedPodKey: msg.associatedPodKey
  };
}
function fromRedactedReplaceEnvToolCallDelta(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReplaceEnvToolCallDelta({
    associatedPodKey: msg.associatedPodKey
  });
}
var init_replace_env_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/replace_env_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_replace_env_tool_pb();
  }
});