function toRedactedGetDiffRequest(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    cwd: createRedactedString(msg.cwd, DataClassification.PATH, "cwd", privacyMode),
    ref: msg.ref,
    baseRef: msg.baseRef,
    mergeBase: msg.mergeBase,
    targetPaths: msg.targetPaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "target_paths", privacyMode)),
    unifiedContextLines: msg.unifiedContextLines,
    maxUntrackedFiles: msg.maxUntrackedFiles,
    submoduleRecurseDepth: msg.submoduleRecurseDepth,
    includeSpaceChanges: msg.includeSpaceChanges,
    committedOnly: msg.committedOnly,
    computePatchId: msg.computePatchId,
    returnHeadSha: msg.returnHeadSha,
    maxResponseBytes: msg.maxResponseBytes,
    maxFilesWithContents: msg.maxFilesWithContents,
    maxContentBytes: msg.maxContentBytes,
    outputFormat: msg.outputFormat
  };
}
function fromRedactedGetDiffRequest(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetDiffRequest({
    cwd: msg.cwd.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    ref: msg.ref,
    baseRef: msg.baseRef,
    mergeBase: msg.mergeBase,
    targetPaths: msg.targetPaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    unifiedContextLines: msg.unifiedContextLines,
    maxUntrackedFiles: msg.maxUntrackedFiles,
    submoduleRecurseDepth: msg.submoduleRecurseDepth,
    includeSpaceChanges: msg.includeSpaceChanges,
    committedOnly: msg.committedOnly,
    computePatchId: msg.computePatchId,
    returnHeadSha: msg.returnHeadSha,
    maxResponseBytes: msg.maxResponseBytes,
    maxFilesWithContents: msg.maxFilesWithContents,
    maxContentBytes: msg.maxContentBytes,
    outputFormat: msg.outputFormat
  });
}
function toRedactedGetDiffResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    diff: msg.diff !== void 0 ? toRedactedGitDiff(msg.diff, privacyMode) : void 0,
    submoduleDiffs: msg.submoduleDiffs.map(v2 => toRedactedGetDiffResponse_SubmoduleDiff(v2, privacyMode)),
    patchId: msg.patchId,
    headSha: msg.headSha,
    hasUncommittedChanges: msg.hasUncommittedChanges
  };
}
function fromRedactedGetDiffResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetDiffResponse({
    diff: msg.diff !== void 0 ? fromRedactedGitDiff(msg.diff, purpose, opts) : void 0,
    submoduleDiffs: msg.submoduleDiffs.map(v2 => fromRedactedGetDiffResponse_SubmoduleDiff(v2, purpose, opts)),
    patchId: msg.patchId,
    headSha: msg.headSha,
    hasUncommittedChanges: msg.hasUncommittedChanges
  });
}
function toRedactedGetDiffResponse_SubmoduleDiff(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    relativePath: createRedactedString(msg.relativePath, DataClassification.PATH, "relative_path", privacyMode),
    diff: msg.diff !== void 0 ? toRedactedGitDiff(msg.diff, privacyMode) : void 0,
    errored: msg.errored
  };
}
function fromRedactedGetDiffResponse_SubmoduleDiff(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetDiffResponse_SubmoduleDiff({
    relativePath: msg.relativePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    diff: msg.diff !== void 0 ? fromRedactedGitDiff(msg.diff, purpose, opts) : void 0,
    errored: msg.errored
  });
}
function toRedactedGitDiff(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    diffs: msg.diffs.map(v2 => toRedactedFileDiff(v2, privacyMode)),
    diffType: msg.diffType,
    fileContentsOmitted: msg.fileContentsOmitted
  };
}
function fromRedactedGitDiff(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GitDiff({
    diffs: msg.diffs.map(v2 => fromRedactedFileDiff(v2, purpose, opts)),
    diffType: msg.diffType,
    fileContentsOmitted: msg.fileContentsOmitted
  });
}
function toRedactedFileDiff(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    added: msg.added,
    removed: msg.removed,
    from: msg.from,
    to: msg.to,
    chunks: msg.chunks.map(v2 => toRedactedFileDiff_Chunk(v2, privacyMode)),
    beforeFileContents: msg.beforeFileContents !== void 0 ? createRedactedString(msg.beforeFileContents, DataClassification.CODE, "before_file_contents", privacyMode) : void 0,
    afterFileContents: msg.afterFileContents !== void 0 ? createRedactedString(msg.afterFileContents, DataClassification.CODE, "after_file_contents", privacyMode) : void 0,
    isGenerated: msg.isGenerated,
    oldMode: msg.oldMode,
    newMode: msg.newMode
  };
}
function fromRedactedFileDiff(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FileDiff({
    added: msg.added,
    removed: msg.removed,
    from: msg.from,
    to: msg.to,
    chunks: msg.chunks.map(v2 => fromRedactedFileDiff_Chunk(v2, purpose, opts)),
    beforeFileContents: msg.beforeFileContents?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    afterFileContents: msg.afterFileContents?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isGenerated: msg.isGenerated,
    oldMode: msg.oldMode,
    newMode: msg.newMode
  });
}
function toRedactedFileDiff_Chunk(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    lines: msg.lines.map(v2 => createRedactedString(v2, DataClassification.CODE, "lines", privacyMode)),
    oldStart: msg.oldStart,
    oldLines: msg.oldLines,
    newStart: msg.newStart,
    newLines: msg.newLines
  };
}
function fromRedactedFileDiff_Chunk(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FileDiff_Chunk({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    lines: msg.lines.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    oldStart: msg.oldStart,
    oldLines: msg.oldLines,
    newStart: msg.newStart,
    newLines: msg.newLines
  });
}
function toRedactedCursorRange(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    startPosition: msg.startPosition !== void 0 ? toRedactedCursorPosition(msg.startPosition, privacyMode) : void 0,
    endPosition: msg.endPosition !== void 0 ? toRedactedCursorPosition(msg.endPosition, privacyMode) : void 0
  };
}
function fromRedactedCursorRange(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CursorRange({
    startPosition: msg.startPosition !== void 0 ? fromRedactedCursorPosition(msg.startPosition, purpose, opts) : void 0,
    endPosition: msg.endPosition !== void 0 ? fromRedactedCursorPosition(msg.endPosition, purpose, opts) : void 0
  });
}
function toRedactedDetailedLine(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    lineNumber: msg.lineNumber,
    isSignature: msg.isSignature
  };
}
function fromRedactedDetailedLine(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new DetailedLine({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    lineNumber: msg.lineNumber,
    isSignature: msg.isSignature
  });
}
function toRedactedCodeBlock(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    relativeWorkspacePath: createRedactedString(msg.relativeWorkspacePath, DataClassification.PATH, "relative_workspace_path", privacyMode),
    fileContents: msg.fileContents !== void 0 ? createRedactedString(msg.fileContents, DataClassification.CODE, "file_contents", privacyMode) : void 0,
    fileContentsLength: msg.fileContentsLength,
    range: msg.range !== void 0 ? toRedactedCursorRange(msg.range, privacyMode) : void 0,
    contents: createRedactedString(msg.contents, DataClassification.CODE, "contents", privacyMode),
    signatures: msg.signatures !== void 0 ? toRedactedCodeBlock_Signatures(msg.signatures, privacyMode) : void 0,
    overrideContents: msg.overrideContents !== void 0 ? createRedactedString(msg.overrideContents, DataClassification.CODE, "override_contents", privacyMode) : void 0,
    originalContents: msg.originalContents !== void 0 ? createRedactedString(msg.originalContents, DataClassification.CODE, "original_contents", privacyMode) : void 0,
    detailedLines: msg.detailedLines.map(v2 => toRedactedDetailedLine(v2, privacyMode)),
    fileGitContext: msg.fileGitContext !== void 0 ? toRedactedFileGit(msg.fileGitContext, privacyMode) : void 0
  };
}
function fromRedactedCodeBlock(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CodeBlock({
    relativeWorkspacePath: msg.relativeWorkspacePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    fileContents: msg.fileContents?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    fileContentsLength: msg.fileContentsLength,
    range: msg.range !== void 0 ? fromRedactedCursorRange(msg.range, purpose, opts) : void 0,
    contents: msg.contents.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    signatures: msg.signatures !== void 0 ? fromRedactedCodeBlock_Signatures(msg.signatures, purpose, opts) : void 0,
    overrideContents: msg.overrideContents?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    originalContents: msg.originalContents?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    detailedLines: msg.detailedLines.map(v2 => fromRedactedDetailedLine(v2, purpose, opts)),
    fileGitContext: msg.fileGitContext !== void 0 ? fromRedactedFileGit(msg.fileGitContext, purpose, opts) : void 0
  });
}
function toRedactedCodeBlock_Signatures(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    ranges: msg.ranges.map(v2 => toRedactedCursorRange(v2, privacyMode))
  };
}
function fromRedactedCodeBlock_Signatures(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CodeBlock_Signatures({
    ranges: msg.ranges.map(v2 => fromRedactedCursorRange(v2, purpose, opts))
  });
}
function toRedactedGitCommit(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    commit: msg.commit,
    author: msg.author,
    date: msg.date,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedGitCommit(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GitCommit({
    commit: msg.commit,
    author: msg.author,
    date: msg.date,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedFileGit(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    commits: msg.commits.map(v2 => toRedactedGitCommit(v2, privacyMode))
  };
}
function fromRedactedFileGit(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FileGit({
    commits: msg.commits.map(v2 => fromRedactedGitCommit(v2, purpose, opts))
  });
}
var init_utils_redacted2 = __esm({
  "../redacted-protos/dist/generated/aiserver/v1/utils_redacted.js"() {
    "use strict";

    init_dist12();
    init_utils_pb2();
  }
});
var init_symbolic_context_redacted = __esm({
  "../redacted-protos/dist/generated/aiserver/v1/symbolic_context_redacted.js"() {
    "use strict";

    init_dist12();
    init_utils_redacted2();
  }
});
function toRedactedCodeResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    codeBlock: msg.codeBlock !== void 0 ? toRedactedCodeBlock(msg.codeBlock, privacyMode) : void 0,
    score: msg.score
  };
}
function fromRedactedCodeResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CodeResult({
    codeBlock: msg.codeBlock !== void 0 ? fromRedactedCodeBlock(msg.codeBlock, purpose, opts) : void 0,
    score: msg.score
  });
}
var init_repository_redacted = __esm({
  "../redacted-protos/dist/generated/aiserver/v1/repository_redacted.js"() {
    "use strict";

    init_dist12();
    init_repository_pb();
    init_utils_redacted2();
    init_symbolic_context_redacted();
  }
});
function toRedactedSemSearchToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedSemSearchToolArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedSemSearchToolResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedSemSearchToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SemSearchToolCall({
    args: msg.args !== void 0 ? fromRedactedSemSearchToolArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedSemSearchToolResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedSemSearchToolArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    query: createRedactedString(msg.query, DataClassification.CODE, "query", privacyMode),
    targetDirectories: msg.targetDirectories.map(v2 => createRedactedString(v2, DataClassification.PATH, "target_directories", privacyMode)),
    explanation: createRedactedString(msg.explanation, DataClassification.CODE, "explanation", privacyMode)
  };
}
function fromRedactedSemSearchToolArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SemSearchToolArgs({
    query: msg.query.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    targetDirectories: msg.targetDirectories.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    explanation: msg.explanation.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSemSearchToolResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSemSearchToolResult_result(msg.result, privacyMode)
  };
}
function toRedactedSemSearchToolResult_result(oneof, privacyMode) {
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
        value: toRedactedSemSearchToolSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSemSearchToolError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSemSearchToolResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SemSearchToolResult({
    result: fromRedactedSemSearchToolResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSemSearchToolResult_result(oneof, purpose, opts) {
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
        value: fromRedactedSemSearchToolSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSemSearchToolError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSemSearchToolSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    results: createRedactedString(msg.results, DataClassification.CODE, "results", privacyMode),
    codeResults: msg.codeResults.map(v2 => toRedactedCodeResult(v2, privacyMode))
  };
}
function fromRedactedSemSearchToolSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SemSearchToolSuccess({
    results: msg.results.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    codeResults: msg.codeResults.map(v2 => fromRedactedCodeResult(v2, purpose, opts))
  });
}
function toRedactedSemSearchToolError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    errorMessage: createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode)
  };
}
function fromRedactedSemSearchToolError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SemSearchToolError({
    errorMessage: msg.errorMessage.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_semsearch_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/semsearch_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_semsearch_tool_pb();
    init_repository_redacted();
  }
});
function toRedactedSendFinalSummaryArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    finalSummary: msg.finalSummary !== void 0 ? createRedactedString(msg.finalSummary, DataClassification.CODE, "final_summary", privacyMode) : void 0
  };
}
function fromRedactedSendFinalSummaryArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendFinalSummaryArgs({
    finalSummary: msg.finalSummary?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSendFinalSummarySuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    finalSummary: createRedactedString(msg.finalSummary, DataClassification.CODE, "final_summary", privacyMode)
  };
}
function fromRedactedSendFinalSummarySuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendFinalSummarySuccess({
    finalSummary: msg.finalSummary.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSendFinalSummaryError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedSendFinalSummaryError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendFinalSummaryError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSendFinalSummaryResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSendFinalSummaryResult_result(msg.result, privacyMode)
  };
}
function toRedactedSendFinalSummaryResult_result(oneof, privacyMode) {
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
        value: toRedactedSendFinalSummarySuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSendFinalSummaryError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSendFinalSummaryResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendFinalSummaryResult({
    result: fromRedactedSendFinalSummaryResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSendFinalSummaryResult_result(oneof, purpose, opts) {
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
        value: fromRedactedSendFinalSummarySuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSendFinalSummaryError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSendFinalSummaryToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedSendFinalSummaryArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedSendFinalSummaryResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedSendFinalSummaryToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendFinalSummaryToolCall({
    args: msg.args !== void 0 ? fromRedactedSendFinalSummaryArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedSendFinalSummaryResult(msg.result, purpose, opts) : void 0
  });
}
var init_send_final_summary_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/send_final_summary_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_send_final_summary_tool_pb();
  }
});
function toRedactedSendMessageText(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode)
  };
}
function fromRedactedSendMessageText(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendMessageText({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSendMessageAttachment(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: createRedactedString(msg.url, DataClassification.PATH, "url", privacyMode),
    alt: msg.alt !== void 0 ? createRedactedString(msg.alt, DataClassification.CODE, "alt", privacyMode) : void 0
  };
}
function fromRedactedSendMessageAttachment(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendMessageAttachment({
    url: msg.url.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    alt: msg.alt?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSendMessageArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    replyTo: msg.replyTo,
    message: toRedactedSendMessageArgs_message(msg.message, privacyMode)
  };
}
function toRedactedSendMessageArgs_message(oneof, privacyMode) {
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
        value: toRedactedSendMessageText(oneof.value, privacyMode)
      };
    case "attachment":
      return {
        case: "attachment",
        value: toRedactedSendMessageAttachment(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSendMessageArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendMessageArgs({
    replyTo: msg.replyTo,
    message: fromRedactedSendMessageArgs_message(msg.message, purpose, opts)
  });
}
function fromRedactedSendMessageArgs_message(oneof, purpose, opts) {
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
        value: fromRedactedSendMessageText(oneof.value, purpose, opts)
      };
    case "attachment":
      return {
        case: "attachment",
        value: fromRedactedSendMessageAttachment(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSendMessageSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    timestamp: msg.timestamp,
    messageId: msg.messageId
  };
}
function fromRedactedSendMessageSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendMessageSuccess({
    timestamp: msg.timestamp,
    messageId: msg.messageId
  });
}
function toRedactedSendMessageError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedSendMessageError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendMessageError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSendMessageResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSendMessageResult_result(msg.result, privacyMode)
  };
}
function toRedactedSendMessageResult_result(oneof, privacyMode) {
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
        value: toRedactedSendMessageSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSendMessageError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSendMessageResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendMessageResult({
    result: fromRedactedSendMessageResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSendMessageResult_result(oneof, purpose, opts) {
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
        value: fromRedactedSendMessageSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSendMessageError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSendMessageToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedSendMessageArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedSendMessageResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedSendMessageToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendMessageToolCall({
    args: msg.args !== void 0 ? fromRedactedSendMessageArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedSendMessageResult(msg.result, purpose, opts) : void 0
  });
}
var init_send_message_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/send_message_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_send_message_tool_pb();
  }
});
function toRedactedSendToUserArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function fromRedactedSendToUserArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendToUserArgs({
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSendToUserSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSendToUserSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendToUserSuccess({});
}
function toRedactedSendToUserError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedSendToUserError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendToUserError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSendToUserResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSendToUserResult_result(msg.result, privacyMode)
  };
}
function toRedactedSendToUserResult_result(oneof, privacyMode) {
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
        value: toRedactedSendToUserSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedSendToUserError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSendToUserResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendToUserResult({
    result: fromRedactedSendToUserResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedSendToUserResult_result(oneof, purpose, opts) {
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
        value: fromRedactedSendToUserSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedSendToUserError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSendToUserToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedSendToUserArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedSendToUserResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedSendToUserToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SendToUserToolCall({
    args: msg.args !== void 0 ? fromRedactedSendToUserArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedSendToUserResult(msg.result, purpose, opts) : void 0
  });
}
var init_send_to_user_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/send_to_user_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_send_to_user_tool_pb();
  }
});
function toRedactedSetupVmEnvironmentArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    installCommand: createRedactedString(msg.installCommand, DataClassification.CODE, "install_command", privacyMode),
    startCommand: createRedactedString(msg.startCommand, DataClassification.CODE, "start_command", privacyMode),
    dockerfileContents: createRedactedString(msg.dockerfileContents, DataClassification.CODE, "dockerfile_contents", privacyMode)
  };
}
function fromRedactedSetupVmEnvironmentArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetupVmEnvironmentArgs({
    installCommand: msg.installCommand.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    startCommand: msg.startCommand.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    dockerfileContents: msg.dockerfileContents.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSetupVmEnvironmentResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedSetupVmEnvironmentResult_result(msg.result, privacyMode)
  };
}
function toRedactedSetupVmEnvironmentResult_result(oneof, privacyMode) {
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
        value: toRedactedSetupVmEnvironmentSuccess(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSetupVmEnvironmentResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetupVmEnvironmentResult({
    result: fromRedactedSetupVmEnvironmentResult_result(msg.result, purpose, opts)
  });
}