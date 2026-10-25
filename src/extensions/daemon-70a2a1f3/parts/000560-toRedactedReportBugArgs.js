function toRedactedReportBugArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    title: createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode),
    file: createRedactedString(msg.file, DataClassification.PATH, "file", privacyMode),
    startLine: msg.startLine,
    endLine: msg.endLine,
    description: createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode),
    severity: msg.severity,
    category: msg.category,
    rationale: createRedactedString(msg.rationale, DataClassification.CODE, "rationale", privacyMode)
  };
}
function fromRedactedReportBugArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugArgs({
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    file: msg.file.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    startLine: msg.startLine,
    endLine: msg.endLine,
    description: msg.description.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    severity: msg.severity,
    category: msg.category,
    rationale: msg.rationale.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReportBugSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    output: createRedactedString(msg.output, DataClassification.CODE, "output", privacyMode)
  };
}
function fromRedactedReportBugSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugSuccess({
    output: msg.output.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReportBugError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    errorMessage: createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode)
  };
}
function fromRedactedReportBugError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugError({
    errorMessage: msg.errorMessage.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReportBugResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReportBugResult_result(msg.result, privacyMode)
  };
}
function toRedactedReportBugResult_result(oneof, privacyMode) {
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
        value: toRedactedReportBugSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedReportBugError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReportBugResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugResult({
    result: fromRedactedReportBugResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReportBugResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReportBugSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedReportBugError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReportBugToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReportBugArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReportBugResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedReportBugToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugToolCall({
    args: msg.args !== void 0 ? fromRedactedReportBugArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReportBugResult(msg.result, purpose, opts) : void 0
  });
}
var init_report_bug_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/report_bug_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_report_bug_tool_pb();
  }
});
function toRedactedBugfixResultItem(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    bugId: msg.bugId,
    bugTitle: createRedactedString(msg.bugTitle, DataClassification.CODE, "bug_title", privacyMode),
    verdict: msg.verdict,
    explanation: createRedactedString(msg.explanation, DataClassification.CODE, "explanation", privacyMode),
    severity: msg.severity
  };
}
function fromRedactedBugfixResultItem(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BugfixResultItem({
    bugId: msg.bugId,
    bugTitle: msg.bugTitle.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    verdict: msg.verdict,
    explanation: msg.explanation.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    severity: msg.severity
  });
}
function toRedactedReportBugfixResultsArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    summary: createRedactedString(msg.summary, DataClassification.CODE, "summary", privacyMode),
    results: msg.results.map(v2 => toRedactedBugfixResultItem(v2, privacyMode))
  };
}
function fromRedactedReportBugfixResultsArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugfixResultsArgs({
    summary: msg.summary.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    results: msg.results.map(v2 => fromRedactedBugfixResultItem(v2, purpose, opts))
  });
}
function toRedactedReportBugfixResultsSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    results: msg.results.map(v2 => toRedactedBugfixResultItem(v2, privacyMode))
  };
}
function fromRedactedReportBugfixResultsSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugfixResultsSuccess({
    results: msg.results.map(v2 => fromRedactedBugfixResultItem(v2, purpose, opts))
  });
}
function toRedactedReportBugfixResultsError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedReportBugfixResultsError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugfixResultsError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedReportBugfixResultsResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedReportBugfixResultsResult_result(msg.result, privacyMode)
  };
}
function toRedactedReportBugfixResultsResult_result(oneof, privacyMode) {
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
        value: toRedactedReportBugfixResultsSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedReportBugfixResultsError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedReportBugfixResultsResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugfixResultsResult({
    result: fromRedactedReportBugfixResultsResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedReportBugfixResultsResult_result(oneof, purpose, opts) {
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
        value: fromRedactedReportBugfixResultsSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedReportBugfixResultsError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedReportBugfixResultsToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedReportBugfixResultsArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedReportBugfixResultsResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedReportBugfixResultsToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ReportBugfixResultsToolCall({
    args: msg.args !== void 0 ? fromRedactedReportBugfixResultsArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedReportBugfixResultsResult(msg.result, purpose, opts) : void 0
  });
}
var init_report_bugfix_results_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/report_bugfix_results_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_report_bugfix_results_tool_pb();
  }
});
function toRedactedAgentSkill(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    fullPath: createRedactedString(msg.fullPath, DataClassification.PATH, "full_path", privacyMode),
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    description: createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode),
    parseError: msg.parseError !== void 0 ? createRedactedString(msg.parseError, DataClassification.CODE, "parse_error", privacyMode) : void 0,
    environments: msg.environments,
    disabledEnvironments: msg.disabledEnvironments,
    gitRemoteOrigin: msg.gitRemoteOrigin !== void 0 ? createRedactedString(msg.gitRemoteOrigin, DataClassification.PATH, "git_remote_origin", privacyMode) : void 0,
    disableModelInvocation: msg.disableModelInvocation,
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    pluginId: msg.pluginId,
    marketplaceId: msg.marketplaceId,
    globs: msg.globs.map(v2 => createRedactedString(v2, DataClassification.PATH, "globs", privacyMode)),
    scopedTo: msg.scopedTo,
    argumentHint: createRedactedString(msg.argumentHint, DataClassification.CODE, "argument_hint", privacyMode),
    disableUserInvocation: msg.disableUserInvocation
  };
}
function fromRedactedAgentSkill(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AgentSkill({
    fullPath: msg.fullPath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    description: msg.description.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    parseError: msg.parseError?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    environments: msg.environments,
    disabledEnvironments: msg.disabledEnvironments,
    gitRemoteOrigin: msg.gitRemoteOrigin?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    disableModelInvocation: msg.disableModelInvocation,
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    pluginId: msg.pluginId,
    marketplaceId: msg.marketplaceId,
    globs: msg.globs.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    scopedTo: msg.scopedTo,
    argumentHint: msg.argumentHint.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    disableUserInvocation: msg.disableUserInvocation
  });
}
var init_agent_skills_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/agent_skills_redacted.js"() {
    "use strict";

    init_dist12();
    init_agent_skills_pb();
  }
});
var init_cursor_packages_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/cursor_packages_redacted.js"() {
    "use strict";

    init_dist12();
  }
});
function toRedactedRepositoryIndexingInfo(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    relativeWorkspacePath: createRedactedString(msg.relativeWorkspacePath, DataClassification.PATH, "relative_workspace_path", privacyMode),
    remoteUrls: msg.remoteUrls.map(v2 => createRedactedString(v2, DataClassification.PATH, "remote_urls", privacyMode)),
    remoteNames: msg.remoteNames.map(v2 => createRedactedString(v2, DataClassification.PATH, "remote_names", privacyMode)),
    repoName: createRedactedString(msg.repoName, DataClassification.PATH, "repo_name", privacyMode),
    repoOwner: createRedactedString(msg.repoOwner, DataClassification.PATH, "repo_owner", privacyMode),
    isTracked: msg.isTracked,
    isLocal: msg.isLocal,
    orthogonalTransformSeed: msg.orthogonalTransformSeed,
    workspaceUri: createRedactedString(msg.workspaceUri, DataClassification.PATH, "workspace_uri", privacyMode),
    pathEncryptionKey: createRedactedString(msg.pathEncryptionKey, DataClassification.CREDENTIALS, "path_encryption_key", privacyMode)
  };
}
function fromRedactedRepositoryIndexingInfo(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RepositoryIndexingInfo({
    relativeWorkspacePath: msg.relativeWorkspacePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    remoteUrls: msg.remoteUrls.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    remoteNames: msg.remoteNames.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    repoName: msg.repoName.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    repoOwner: msg.repoOwner.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isTracked: msg.isTracked,
    isLocal: msg.isLocal,
    orthogonalTransformSeed: msg.orthogonalTransformSeed,
    workspaceUri: msg.workspaceUri.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    pathEncryptionKey: msg.pathEncryptionKey.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_repo_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/repo_redacted.js"() {
    "use strict";

    init_dist12();
    init_repo_pb();
  }
});
function toRedactedSubagentType(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    type: toRedactedSubagentType_type(msg.type, privacyMode)
  };
}
function toRedactedSubagentType_type(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "unspecified":
      return {
        case: "unspecified",
        value: toRedactedSubagentTypeUnspecified(oneof.value, privacyMode)
      };
    case "computerUse":
      return {
        case: "computerUse",
        value: toRedactedSubagentTypeComputerUse(oneof.value, privacyMode)
      };
    case "custom":
      return {
        case: "custom",
        value: toRedactedSubagentTypeCustom(oneof.value, privacyMode)
      };
    case "explore":
      return {
        case: "explore",
        value: toRedactedSubagentTypeExplore(oneof.value, privacyMode)
      };
    case "mediaReview":
      return {
        case: "mediaReview",
        value: toRedactedSubagentTypeMediaReview(oneof.value, privacyMode)
      };
    case "bash":
      return {
        case: "bash",
        value: toRedactedSubagentTypeBash(oneof.value, privacyMode)
      };
    case "browserUse":
      return {
        case: "browserUse",
        value: toRedactedSubagentTypeBrowserUse(oneof.value, privacyMode)
      };
    case "shell":
      return {
        case: "shell",
        value: toRedactedSubagentTypeShell(oneof.value, privacyMode)
      };
    case "vmSetupHelper":
      return {
        case: "vmSetupHelper",
        value: toRedactedSubagentTypeVmSetupHelper(oneof.value, privacyMode)
      };
    case "debug":
      return {
        case: "debug",
        value: toRedactedSubagentTypeDebug(oneof.value, privacyMode)
      };
    case "cursorGuide":
      return {
        case: "cursorGuide",
        value: toRedactedSubagentTypeCursorGuide(oneof.value, privacyMode)
      };
    case "watchVideo":
      return {
        case: "watchVideo",
        value: toRedactedSubagentTypeWatchVideo(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSubagentType(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentType({
    type: fromRedactedSubagentType_type(msg.type, purpose, opts)
  });
}
function fromRedactedSubagentType_type(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "unspecified":
      return {
        case: "unspecified",
        value: fromRedactedSubagentTypeUnspecified(oneof.value, purpose, opts)
      };
    case "computerUse":
      return {
        case: "computerUse",
        value: fromRedactedSubagentTypeComputerUse(oneof.value, purpose, opts)
      };
    case "custom":
      return {
        case: "custom",
        value: fromRedactedSubagentTypeCustom(oneof.value, purpose, opts)
      };
    case "explore":
      return {
        case: "explore",
        value: fromRedactedSubagentTypeExplore(oneof.value, purpose, opts)
      };
    case "mediaReview":
      return {
        case: "mediaReview",
        value: fromRedactedSubagentTypeMediaReview(oneof.value, purpose, opts)
      };
    case "bash":
      return {
        case: "bash",
        value: fromRedactedSubagentTypeBash(oneof.value, purpose, opts)
      };
    case "browserUse":
      return {
        case: "browserUse",
        value: fromRedactedSubagentTypeBrowserUse(oneof.value, purpose, opts)
      };
    case "shell":
      return {
        case: "shell",
        value: fromRedactedSubagentTypeShell(oneof.value, purpose, opts)
      };
    case "vmSetupHelper":
      return {
        case: "vmSetupHelper",
        value: fromRedactedSubagentTypeVmSetupHelper(oneof.value, purpose, opts)
      };
    case "debug":
      return {
        case: "debug",
        value: fromRedactedSubagentTypeDebug(oneof.value, purpose, opts)
      };
    case "cursorGuide":
      return {
        case: "cursorGuide",
        value: fromRedactedSubagentTypeCursorGuide(oneof.value, purpose, opts)
      };
    case "watchVideo":
      return {
        case: "watchVideo",
        value: fromRedactedSubagentTypeWatchVideo(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSubagentTypeUnspecified(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeUnspecified(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeUnspecified({});
}
function toRedactedSubagentTypeComputerUse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeComputerUse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeComputerUse({});
}
function toRedactedSubagentTypeExplore(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeExplore(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeExplore({});
}
function toRedactedSubagentTypeMediaReview(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeMediaReview(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeMediaReview({});
}
function toRedactedSubagentTypeBash(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeBash(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeBash({});
}
function toRedactedSubagentTypeShell(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeShell(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeShell({});
}
function toRedactedSubagentTypeBrowserUse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeBrowserUse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeBrowserUse({});
}
function toRedactedSubagentTypeVmSetupHelper(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeVmSetupHelper(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeVmSetupHelper({});
}
function toRedactedSubagentTypeDebug(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeDebug(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeDebug({});
}
function toRedactedSubagentTypeCursorGuide(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeCursorGuide(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeCursorGuide({});
}
function toRedactedSubagentTypeWatchVideo(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSubagentTypeWatchVideo(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeWatchVideo({});
}
function toRedactedSubagentTypeCustom(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: msg.name
  };
}
function fromRedactedSubagentTypeCustom(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentTypeCustom({
    name: msg.name
  });
}
function toRedactedCustomSubagent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    fullPath: createRedactedString(msg.fullPath, DataClassification.PATH, "full_path", privacyMode),
    name: msg.name,
    description: createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode),
    tools: msg.tools,
    model: msg.model,
    prompt: createRedactedString(msg.prompt, DataClassification.CODE, "prompt", privacyMode),
    permissionMode: msg.permissionMode,
    isBackground: msg.isBackground,
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    pluginId: msg.pluginId,
    marketplaceId: msg.marketplaceId,
    forceDefaultModel: msg.forceDefaultModel,
    source: msg.source
  };
}
function fromRedactedCustomSubagent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CustomSubagent({
    fullPath: msg.fullPath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    name: msg.name,
    description: msg.description.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    tools: msg.tools,
    model: msg.model,
    prompt: msg.prompt.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    permissionMode: msg.permissionMode,
    isBackground: msg.isBackground,
    plugin: msg.plugin,
    marketplace: msg.marketplace,
    pluginId: msg.pluginId,
    marketplaceId: msg.marketplaceId,
    forceDefaultModel: msg.forceDefaultModel,
    source: msg.source
  });
}
var init_subagents_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/subagents_redacted.js"() {
    "use strict";

    init_dist12();
    init_subagents_pb();
  }
});
function toRedactedSystemPromptSpec(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    spec: toRedactedSystemPromptSpec_spec(msg.spec, privacyMode)
  };
}
function toRedactedSystemPromptSpec_spec(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "replace":
      return {
        case: "replace",
        value: createRedactedString(oneof.value, DataClassification.CODE, "replace", privacyMode)
      };
    case "append":
      return {
        case: "append",
        value: createRedactedString(oneof.value, DataClassification.CODE, "append", privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSystemPromptSpec(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SystemPromptSpec({
    spec: fromRedactedSystemPromptSpec_spec(msg.spec, purpose, opts)
  });
}
function fromRedactedSystemPromptSpec_spec(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "replace":
      return {
        case: "replace",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "append":
      return {
        case: "append",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
var init_system_prompt_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/system_prompt_redacted.js"() {
    "use strict";

    init_dist12();
    init_system_prompt_pb();
  }
});
function toRedactedRequestContextArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    notesSessionId: msg.notesSessionId,
    workspaceId: msg.workspaceId,
    readOnlyPinnedTreeSha: msg.readOnlyPinnedTreeSha,
    readOnlyPluginCacheRoot: msg.readOnlyPluginCacheRoot !== void 0 ? createRedactedString(msg.readOnlyPluginCacheRoot, DataClassification.PATH, "read_only_plugin_cache_root", privacyMode) : void 0,
    useCached: msg.useCached,
    waitForWorkspaceCache: msg.waitForWorkspaceCache
  };
}
function fromRedactedRequestContextArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RequestContextArgs({
    notesSessionId: msg.notesSessionId,
    workspaceId: msg.workspaceId,
    readOnlyPinnedTreeSha: msg.readOnlyPinnedTreeSha,
    readOnlyPluginCacheRoot: msg.readOnlyPluginCacheRoot?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    useCached: msg.useCached,
    waitForWorkspaceCache: msg.waitForWorkspaceCache
  });
}
function toRedactedRequestContextResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedRequestContextResult_result(msg.result, privacyMode)
  };
}
function toRedactedRequestContextResult_result(oneof, privacyMode) {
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
        value: toRedactedRequestContextSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedRequestContextError(oneof.value, privacyMode)
      };
    case "rejected":
      return {
        case: "rejected",
        value: toRedactedRequestContextRejected(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedRequestContextResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RequestContextResult({
    result: fromRedactedRequestContextResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedRequestContextResult_result(oneof, purpose, opts) {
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
        value: fromRedactedRequestContextSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedRequestContextError(oneof.value, purpose, opts)
      };
    case "rejected":
      return {
        case: "rejected",
        value: fromRedactedRequestContextRejected(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedRequestContextSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    requestContext: msg.requestContext !== void 0 ? toRedactedRequestContext(msg.requestContext, privacyMode) : void 0,
    servedFromDiskCache: msg.servedFromDiskCache
  };
}
function fromRedactedRequestContextSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RequestContextSuccess({
    requestContext: msg.requestContext !== void 0 ? fromRedactedRequestContext(msg.requestContext, purpose, opts) : void 0,
    servedFromDiskCache: msg.servedFromDiskCache
  });
}
function toRedactedRequestContextError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedRequestContextError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RequestContextError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedRequestContextRejected(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedRequestContextRejected(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RequestContextRejected({
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGitRepoInfo(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    status: createRedactedString(msg.status, DataClassification.CODE, "status", privacyMode),
    branchName: createRedactedString(msg.branchName, DataClassification.PATH, "branch_name", privacyMode),
    remoteUrl: msg.remoteUrl !== void 0 ? createRedactedString(msg.remoteUrl, DataClassification.PATH, "remote_url", privacyMode) : void 0,
    previousBranchIsAncestor: msg.previousBranchIsAncestor,
    isOriginBacked: msg.isOriginBacked
  };
}
function fromRedactedGitRepoInfo(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GitRepoInfo({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    status: msg.status.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    branchName: msg.branchName.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    remoteUrl: msg.remoteUrl?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    previousBranchIsAncestor: msg.previousBranchIsAncestor,
    isOriginBacked: msg.isOriginBacked
  });
}