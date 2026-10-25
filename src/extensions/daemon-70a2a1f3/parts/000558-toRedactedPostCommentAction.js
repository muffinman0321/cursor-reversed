function toRedactedPostCommentAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    branchName: msg.branchName !== void 0 ? createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode) : void 0,
    body: createRedactedString(msg.body, DataClassification.CODE, "body", privacyMode),
    repoUrl: msg.repoUrl !== void 0 ? createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode) : void 0,
    inReplyTo: msg.inReplyTo,
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0,
    line: msg.line,
    startLine: msg.startLine,
    side: msg.side,
    replyToReference: msg.replyToReference
  };
}
function fromRedactedPostCommentAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PostCommentAction({
    prUrl: msg.prUrl,
    branchName: msg.branchName?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    body: msg.body.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    repoUrl: msg.repoUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    inReplyTo: msg.inReplyTo,
    path: msg.path?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    line: msg.line,
    startLine: msg.startLine,
    side: msg.side,
    replyToReference: msg.replyToReference
  });
}
function toRedactedResolveCommentAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    branchName: msg.branchName !== void 0 ? createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode) : void 0,
    commentId: msg.commentId,
    repoUrl: msg.repoUrl !== void 0 ? createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode) : void 0,
    commentReference: msg.commentReference
  };
}
function fromRedactedResolveCommentAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ResolveCommentAction({
    prUrl: msg.prUrl,
    branchName: msg.branchName?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    commentId: msg.commentId,
    repoUrl: msg.repoUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    commentReference: msg.commentReference
  });
}
function toRedactedGetCiStatusAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    branchName: msg.branchName !== void 0 ? createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode) : void 0,
    repoUrl: msg.repoUrl !== void 0 ? createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode) : void 0
  };
}
function fromRedactedGetCiStatusAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetCiStatusAction({
    prUrl: msg.prUrl,
    branchName: msg.branchName?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    repoUrl: msg.repoUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSetPrStatusAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    branchName: msg.branchName !== void 0 ? createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode) : void 0,
    repoUrl: msg.repoUrl !== void 0 ? createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode) : void 0,
    status: msg.status
  };
}
function fromRedactedSetPrStatusAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetPrStatusAction({
    prUrl: msg.prUrl,
    branchName: msg.branchName?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    repoUrl: msg.repoUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    status: msg.status
  });
}
function toRedactedMergePrAction(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    branchName: msg.branchName !== void 0 ? createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode) : void 0,
    repoUrl: msg.repoUrl !== void 0 ? createRedactedString(msg.repoUrl, DataClassification.PATH, "repo_url", privacyMode) : void 0,
    mode: msg.mode,
    method: msg.method,
    expectedHeadSha: msg.expectedHeadSha,
    expectedMemberHeadShas: new Map(Object.entries(msg.expectedMemberHeadShas)),
    downstack: msg.downstack
  };
}
function fromRedactedMergePrAction(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new MergePrAction({
    prUrl: msg.prUrl,
    branchName: msg.branchName?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    repoUrl: msg.repoUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    mode: msg.mode,
    method: msg.method,
    expectedHeadSha: msg.expectedHeadSha,
    expectedMemberHeadShas: Object.fromEntries(msg.expectedMemberHeadShas.entries()),
    downstack: msg.downstack
  });
}
function toRedactedPrManagementResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedPrManagementResult_result(msg.result, privacyMode)
  };
}
function toRedactedPrManagementResult_result(oneof, privacyMode) {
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
        value: toRedactedPrManagementSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedPrManagementError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedPrManagementRejected(oneof.value, privacyMode)
      };
    case "registered":
      return {
        case: "registered",
        value: toRedactedPrManagementRegistered(oneof.value, privacyMode)
      };
    case "needsConfirmation":
      return {
        case: "needsConfirmation",
        value: toRedactedPrManagementNeedsConfirmation(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedPrManagementResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementResult({
    result: fromRedactedPrManagementResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedPrManagementResult_result(oneof, purpose, opts) {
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
        value: fromRedactedPrManagementSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedPrManagementError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedPrManagementRejected(oneof.value, purpose, opts)
      };
    case "registered":
      return {
        case: "registered",
        value: fromRedactedPrManagementRegistered(oneof.value, purpose, opts)
      };
    case "needsConfirmation":
      return {
        case: "needsConfirmation",
        value: fromRedactedPrManagementNeedsConfirmation(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedPrManagementSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    prNumber: msg.prNumber,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedPrManagementSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementSuccess({
    prUrl: msg.prUrl,
    prNumber: msg.prNumber,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPrManagementError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedPrManagementError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPrManagementRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedPrManagementRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPrManagementRegistered(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode),
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode),
    body: createRedactedString(msg.body, DataClassification.CODE, "body", privacyMode),
    baseBranch: msg.baseBranch !== void 0 ? createRedactedString(msg.baseBranch, DataClassification.PATH, "base_branch", privacyMode) : void 0,
    draft: msg.draft,
    branchName: createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode)
  };
}
function fromRedactedPrManagementRegistered(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementRegistered({
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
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
    })
  });
}
function toRedactedPrManagementNeedsConfirmation(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode),
    discoveredPrUrl: msg.discoveredPrUrl,
    discoveredPrNumber: msg.discoveredPrNumber,
    discoveredPrTitle: createRedactedString(msg.discoveredPrTitle, DataClassification.CODE, "discovered_pr_title", privacyMode),
    branchName: createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode)
  };
}
function fromRedactedPrManagementNeedsConfirmation(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementNeedsConfirmation({
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    discoveredPrUrl: msg.discoveredPrUrl,
    discoveredPrNumber: msg.discoveredPrNumber,
    discoveredPrTitle: msg.discoveredPrTitle.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    branchName: msg.branchName.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPrManagementToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPrManagementArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedPrManagementResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedPrManagementToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementToolCall({
    args: msg.args !== void 0 ? fromRedactedPrManagementArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedPrManagementResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedPrManagementRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedPrManagementArgs(msg.args, privacyMode) : void 0
  };
}
function fromRedactedPrManagementRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PrManagementRequestQuery({
    args: msg.args !== void 0 ? fromRedactedPrManagementArgs(msg.args, purpose, opts) : void 0
  });
}
var init_pr_management_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pr_management_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_pr_management_tool_pb();
  }
});
function toRedactedDiagnosticsArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    toolCallId: msg.toolCallId
  };
}
function fromRedactedDiagnosticsArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticsArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedDiagnosticsResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedDiagnosticsResult_result(msg.result, privacyMode)
  };
}
function toRedactedDiagnosticsResult_result(oneof, privacyMode) {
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
        value: toRedactedDiagnosticsSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedDiagnosticsError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedDiagnosticsRejected(oneof.value, privacyMode)
      };
    case "fileNotFound":
      return {
        case: "fileNotFound",
        value: toRedactedDiagnosticsFileNotFound(oneof.value, privacyMode)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: toRedactedDiagnosticsPermissionDenied(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedDiagnosticsResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticsResult({
    result: fromRedactedDiagnosticsResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedDiagnosticsResult_result(oneof, purpose, opts) {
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
        value: fromRedactedDiagnosticsSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedDiagnosticsError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedDiagnosticsRejected(oneof.value, purpose, opts)
      };
    case "fileNotFound":
      return {
        case: "fileNotFound",
        value: fromRedactedDiagnosticsFileNotFound(oneof.value, purpose, opts)
      };
    case "permissionDenied":
      return {
        case: "permissionDenied",
        value: fromRedactedDiagnosticsPermissionDenied(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedDiagnosticsSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    diagnostics: msg.diagnostics.map(v2 => toRedactedDiagnostic(v2, privacyMode)),
    totalDiagnostics: msg.totalDiagnostics
  };
}
function fromRedactedDiagnosticsSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticsSuccess({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    diagnostics: msg.diagnostics.map(v2 => fromRedactedDiagnostic(v2, purpose, opts)),
    totalDiagnostics: msg.totalDiagnostics
  });
}
function toRedactedDiagnostic(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    severity: msg.severity,
    range: msg.range !== void 0 ? toRedactedRange(msg.range, privacyMode) : void 0,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode),
    source: msg.source,
    code: msg.code,
    isStale: msg.isStale
  };
}
function fromRedactedDiagnostic(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new Diagnostic({
    severity: msg.severity,
    range: msg.range !== void 0 ? fromRedactedRange(msg.range, purpose, opts) : void 0,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    source: msg.source,
    code: msg.code,
    isStale: msg.isStale
  });
}
function toRedactedDiagnosticsError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedDiagnosticsError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticsError({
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
function toRedactedDiagnosticsRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedDiagnosticsRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticsRejected({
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
function toRedactedDiagnosticsFileNotFound(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedDiagnosticsFileNotFound(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticsFileNotFound({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedDiagnosticsPermissionDenied(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedDiagnosticsPermissionDenied(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticsPermissionDenied({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_diagnostics_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/diagnostics_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_diagnostics_exec_pb();
    init_utils_redacted();
  }
});
function toRedactedReadLintsToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReadLintsToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReadLintsToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedReadLintsToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadLintsToolCall({
    args: msg.args !== void 0 ? fromRedactedReadLintsToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReadLintsToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedReadLintsToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    paths: msg.paths.map(v2 => createRedactedString(v2, DataClassification.PATH, "paths", privacyMode))
  };
}
function fromRedactedReadLintsToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadLintsToolArgs({
    paths: msg.paths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }))
  });
}
function toRedactedReadLintsToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReadLintsToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedReadLintsToolResult_result(oneof, privacyMode) {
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
        value: toRedactedReadLintsToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedReadLintsToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReadLintsToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadLintsToolResult({
    result: fromRedactedReadLintsToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReadLintsToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReadLintsToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedReadLintsToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReadLintsToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    fileDiagnostics: msg.fileDiagnostics.map(v2 => toRedactedFileDiagnostics(v2, privacyMode)),
    totalFiles: msg.totalFiles,
    totalDiagnostics: msg.totalDiagnostics
  };
}
function fromRedactedReadLintsToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadLintsToolSuccess({
    fileDiagnostics: msg.fileDiagnostics.map(v2 => fromRedactedFileDiagnostics(v2, purpose, opts)),
    totalFiles: msg.totalFiles,
    totalDiagnostics: msg.totalDiagnostics
  });
}
function toRedactedFileDiagnostics(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    diagnostics: msg.diagnostics.map(v2 => toRedactedDiagnosticItem(v2, privacyMode)),
    diagnosticsCount: msg.diagnosticsCount
  };
}
function fromRedactedFileDiagnostics(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FileDiagnostics({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    diagnostics: msg.diagnostics.map(v2 => fromRedactedDiagnosticItem(v2, purpose, opts)),
    diagnosticsCount: msg.diagnosticsCount
  });
}
function toRedactedDiagnosticItem(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    severity: msg.severity,
    range: msg.range !== void 0 ? toRedactedDiagnosticRange(msg.range, privacyMode) : void 0,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode),
    source: msg.source,
    code: msg.code,
    isStale: msg.isStale
  };
}
function fromRedactedDiagnosticItem(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticItem({
    severity: msg.severity,
    range: msg.range !== void 0 ? fromRedactedDiagnosticRange(msg.range, purpose, opts) : void 0,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    source: msg.source,
    code: msg.code,
    isStale: msg.isStale
  });
}
function toRedactedDiagnosticRange(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    start: msg.start !== void 0 ? toRedactedPosition(msg.start, privacyMode) : void 0,
    end: msg.end !== void 0 ? toRedactedPosition(msg.end, privacyMode) : void 0
  };
}
function fromRedactedDiagnosticRange(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DiagnosticRange({
    start: msg.start !== void 0 ? fromRedactedPosition(msg.start, purpose, opts) : void 0,
    end: msg.end !== void 0 ? fromRedactedPosition(msg.end, purpose, opts) : void 0
  });
}
function toRedactedReadLintsToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    errorMessage: createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode)
  };
}
function fromRedactedReadLintsToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReadLintsToolError({
    errorMessage: msg.errorMessage.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_read_lints_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/read_lints_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_read_lints_tool_pb();
    init_utils_redacted();
  }
});
function toRedactedCursorRuleTypeGlobal(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedCursorRuleTypeGlobal(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CursorRuleTypeGlobal({});
}
function toRedactedCursorRuleTypeFileGlobs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    globs: msg.globs.map(v2 => createRedactedString(v2, DataClassification.PATH, "globs", privacyMode))
  };
}
function fromRedactedCursorRuleTypeFileGlobs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CursorRuleTypeFileGlobs({
    globs: msg.globs.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }))
  });
}
function toRedactedCursorRuleTypeAgentFetched(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    description: createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode)
  };
}
function fromRedactedCursorRuleTypeAgentFetched(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CursorRuleTypeAgentFetched({
    description: msg.description.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedCursorRuleTypeManuallyAttached(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedCursorRuleTypeManuallyAttached(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CursorRuleTypeManuallyAttached({});
}
function toRedactedCursorRuleType(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    type: toRedactedCursorRuleType_type(msg.type, privacyMode)
  };
}
function toRedactedCursorRuleType_type(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "global":
      return {
        case: "global",
        value: toRedactedCursorRuleTypeGlobal(oneof.value, privacyMode)
      };
    case "fileGlobbed":
      return {
        case: "fileGlobbed",
        value: toRedactedCursorRuleTypeFileGlobs(oneof.value, privacyMode)
      };
    case "agentFetched":
      return {
        case: "agentFetched",
        value: toRedactedCursorRuleTypeAgentFetched(oneof.value, privacyMode)
      };
    case "manuallyAttached":
      return {
        case: "manuallyAttached",
        value: toRedactedCursorRuleTypeManuallyAttached(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedCursorRuleType(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CursorRuleType({
    type: fromRedactedCursorRuleType_type(msg.type, purpose, opts)
  });
}
function fromRedactedCursorRuleType_type(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "global":
      return {
        case: "global",
        value: fromRedactedCursorRuleTypeGlobal(oneof.value, purpose, opts)
      };
    case "fileGlobbed":
      return {
        case: "fileGlobbed",
        value: fromRedactedCursorRuleTypeFileGlobs(oneof.value, purpose, opts)
      };
    case "agentFetched":
      return {
        case: "agentFetched",
        value: fromRedactedCursorRuleTypeAgentFetched(oneof.value, purpose, opts)
      };
    case "manuallyAttached":
      return {
        case: "manuallyAttached",
        value: fromRedactedCursorRuleTypeManuallyAttached(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedCursorRule(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    fullPath: createRedactedString(msg.fullPath, DataClassification.PATH, "full_path", privacyMode),
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    type: msg.type !== void 0 ? toRedactedCursorRuleType(msg.type, privacyMode) : void 0,
    source: msg.source,
    gitRemoteOrigin: msg.gitRemoteOrigin !== void 0 ? createRedactedString(msg.gitRemoteOrigin, DataClassification.PATH, "git_remote_origin", privacyMode) : void 0,
    parseError: msg.parseError !== void 0 ? createRedactedString(msg.parseError, DataClassification.CODE, "parse_error", privacyMode) : void 0,
    environments: msg.environments,
    disabledEnvironments: msg.disabledEnvironments,
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    pluginId: msg.pluginId,
    marketplaceId: msg.marketplaceId,
    scopedTo: msg.scopedTo,
    frontmatter: createRedactedString(msg.frontmatter, DataClassification.CODE, "frontmatter", privacyMode),
    isRequired: msg.isRequired,
    warnings: msg.warnings.map(v2 => createRedactedString(v2, DataClassification.CODE, "warnings", privacyMode))
  };
}
function fromRedactedCursorRule(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CursorRule({
    fullPath: msg.fullPath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    type: msg.type !== void 0 ? fromRedactedCursorRuleType(msg.type, purpose, opts) : void 0,
    source: msg.source,
    gitRemoteOrigin: msg.gitRemoteOrigin?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    parseError: msg.parseError?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    environments: msg.environments,
    disabledEnvironments: msg.disabledEnvironments,
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    pluginId: msg.pluginId,
    marketplaceId: msg.marketplaceId,
    scopedTo: msg.scopedTo,
    frontmatter: msg.frontmatter.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isRequired: msg.isRequired,
    warnings: msg.warnings.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }))
  });
}
var init_cursor_rules_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/cursor_rules_redacted.js"() {
    "use strict";

    init_dist12();
    init_cursor_rules_pb();
  }
});
function toRedactedReadToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReadToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReadToolResult(msg.result, privacyMode) : void 0
  };
}