function fromRedactedConversationSearchHit(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationSearchHit({
    conversationId: msg.conversationId,
    title: msg.title.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    source: msg.source,
    updatedAtMs: msg.updatedAtMs,
    snippet: msg.snippet?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedConversationSearchError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedConversationSearchError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationSearchError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_conversation_search_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/conversation_search_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_conversation_search_exec_pb();
  }
});
function toRedactedSearchConversationsToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedConversationSearchArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedConversationSearchResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedSearchConversationsToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SearchConversationsToolCall({
    args: msg.args !== void 0 ? fromRedactedConversationSearchArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedConversationSearchResult(msg.result, purpose, opts) : void 0
  });
}
var init_search_conversations_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/search_conversations_tool_redacted.js"() {
    "use strict";

    init_search_conversations_tool_pb();
    init_conversation_search_exec_redacted();
  }
});
function toRedactedSelectedImage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uuid: msg.uuid,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    dimension: msg.dimension !== void 0 ? toRedactedSelectedImage_Dimension(msg.dimension, privacyMode) : void 0,
    mimeType: msg.mimeType,
    dataOrBlobId: toRedactedSelectedImage_data_or_blob_id(msg.dataOrBlobId, privacyMode)
  };
}
function toRedactedSelectedImage_data_or_blob_id(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "blobId":
      return {
        case: "blobId",
        value: oneof.value
      };
    case "data":
      return {
        case: "data",
        value: createRedactedBytes(oneof.value, DataClassification.CODE, "data", privacyMode)
      };
    case "blobIdWithData":
      return {
        case: "blobIdWithData",
        value: toRedactedSelectedImage_BlobIdWithData(oneof.value, privacyMode)
      };
    case "promptUploadRef":
      return {
        case: "promptUploadRef",
        value: toRedactedPromptUploadRef(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSelectedImage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedImage({
    uuid: msg.uuid,
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    dimension: msg.dimension !== void 0 ? fromRedactedSelectedImage_Dimension(msg.dimension, purpose, opts) : void 0,
    mimeType: msg.mimeType,
    dataOrBlobId: fromRedactedSelectedImage_data_or_blob_id(msg.dataOrBlobId, purpose, opts)
  });
}
function fromRedactedSelectedImage_data_or_blob_id(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "blobId":
      return {
        case: "blobId",
        value: oneof.value
      };
    case "data":
      return {
        case: "data",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "blobIdWithData":
      return {
        case: "blobIdWithData",
        value: fromRedactedSelectedImage_BlobIdWithData(oneof.value, purpose, opts)
      };
    case "promptUploadRef":
      return {
        case: "promptUploadRef",
        value: fromRedactedPromptUploadRef(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSelectedImage_BlobIdWithData(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    blobId: msg.blobId,
    data: createRedactedBytes(msg.data, DataClassification.CODE, "data", privacyMode)
  };
}
function fromRedactedSelectedImage_BlobIdWithData(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedImage_BlobIdWithData({
    blobId: msg.blobId,
    data: msg.data.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSelectedImage_Dimension(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    width: msg.width,
    height: msg.height
  };
}
function fromRedactedSelectedImage_Dimension(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedImage_Dimension({
    width: msg.width,
    height: msg.height
  });
}
function toRedactedPromptUploadRef(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uploadId: msg.uploadId
  };
}
function fromRedactedPromptUploadRef(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PromptUploadRef({
    uploadId: msg.uploadId
  });
}
function toRedactedSelectedDocument(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uuid: msg.uuid,
    filename: createRedactedString(msg.filename, DataClassification.PATH, "filename", privacyMode),
    mimeType: msg.mimeType,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    dataOrBlobId: toRedactedSelectedDocument_data_or_blob_id(msg.dataOrBlobId, privacyMode)
  };
}
function toRedactedSelectedDocument_data_or_blob_id(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "blobId":
      return {
        case: "blobId",
        value: oneof.value
      };
    case "data":
      return {
        case: "data",
        value: createRedactedBytes(oneof.value, DataClassification.CODE, "data", privacyMode)
      };
    case "blobIdWithData":
      return {
        case: "blobIdWithData",
        value: toRedactedSelectedDocument_BlobIdWithData(oneof.value, privacyMode)
      };
    case "promptUploadRef":
      return {
        case: "promptUploadRef",
        value: toRedactedPromptUploadRef(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSelectedDocument(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedDocument({
    uuid: msg.uuid,
    filename: msg.filename.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    mimeType: msg.mimeType,
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    dataOrBlobId: fromRedactedSelectedDocument_data_or_blob_id(msg.dataOrBlobId, purpose, opts)
  });
}
function fromRedactedSelectedDocument_data_or_blob_id(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "blobId":
      return {
        case: "blobId",
        value: oneof.value
      };
    case "data":
      return {
        case: "data",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "blobIdWithData":
      return {
        case: "blobIdWithData",
        value: fromRedactedSelectedDocument_BlobIdWithData(oneof.value, purpose, opts)
      };
    case "promptUploadRef":
      return {
        case: "promptUploadRef",
        value: fromRedactedPromptUploadRef(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSelectedDocument_BlobIdWithData(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    blobId: msg.blobId,
    data: createRedactedBytes(msg.data, DataClassification.CODE, "data", privacyMode)
  };
}
function fromRedactedSelectedDocument_BlobIdWithData(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedDocument_BlobIdWithData({
    blobId: msg.blobId,
    data: msg.data.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSelectedVideo(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    uuid: msg.uuid,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    fps: msg.fps,
    mimeType: msg.mimeType,
    filename: createRedactedString(msg.filename, DataClassification.PATH, "filename", privacyMode),
    materializeToFilesystem: msg.materializeToFilesystem,
    dataOrBlobId: toRedactedSelectedVideo_data_or_blob_id(msg.dataOrBlobId, privacyMode)
  };
}
function toRedactedSelectedVideo_data_or_blob_id(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "blobId":
      return {
        case: "blobId",
        value: oneof.value
      };
    case "data":
      return {
        case: "data",
        value: createRedactedBytes(oneof.value, DataClassification.CODE, "data", privacyMode)
      };
    case "blobIdWithData":
      return {
        case: "blobIdWithData",
        value: toRedactedSelectedVideo_BlobIdWithData(oneof.value, privacyMode)
      };
    case "signedUrl":
      return {
        case: "signedUrl",
        value: toRedactedSelectedVideo_SignedUrl(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedSelectedVideo(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedVideo({
    uuid: msg.uuid,
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    fps: msg.fps,
    mimeType: msg.mimeType,
    filename: msg.filename.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    materializeToFilesystem: msg.materializeToFilesystem,
    dataOrBlobId: fromRedactedSelectedVideo_data_or_blob_id(msg.dataOrBlobId, purpose, opts)
  });
}
function fromRedactedSelectedVideo_data_or_blob_id(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "blobId":
      return {
        case: "blobId",
        value: oneof.value
      };
    case "data":
      return {
        case: "data",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "blobIdWithData":
      return {
        case: "blobIdWithData",
        value: fromRedactedSelectedVideo_BlobIdWithData(oneof.value, purpose, opts)
      };
    case "signedUrl":
      return {
        case: "signedUrl",
        value: fromRedactedSelectedVideo_SignedUrl(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSelectedVideo_BlobIdWithData(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    blobId: msg.blobId,
    data: createRedactedBytes(msg.data, DataClassification.CODE, "data", privacyMode)
  };
}
function fromRedactedSelectedVideo_BlobIdWithData(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedVideo_BlobIdWithData({
    blobId: msg.blobId,
    data: msg.data.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSelectedVideo_SignedUrl(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: createRedactedString(msg.url, DataClassification.CREDENTIALS, "url", privacyMode),
    key: msg.key,
    expiresAtUnixMs: msg.expiresAtUnixMs,
    refreshAfterUnixMs: msg.refreshAfterUnixMs,
    conversationId: msg.conversationId
  };
}
function fromRedactedSelectedVideo_SignedUrl(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedVideo_SignedUrl({
    url: msg.url.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    key: msg.key,
    expiresAtUnixMs: msg.expiresAtUnixMs,
    refreshAfterUnixMs: msg.refreshAfterUnixMs,
    conversationId: msg.conversationId
  });
}
function toRedactedExtraContextEntry(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    dataOrBlobId: toRedactedExtraContextEntry_data_or_blob_id(msg.dataOrBlobId, privacyMode)
  };
}
function toRedactedExtraContextEntry_data_or_blob_id(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "data":
      return {
        case: "data",
        value: createRedactedString(oneof.value, DataClassification.CODE, "data", privacyMode)
      };
    case "blobId":
      return {
        case: "blobId",
        value: oneof.value
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedExtraContextEntry(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ExtraContextEntry({
    dataOrBlobId: fromRedactedExtraContextEntry_data_or_blob_id(msg.dataOrBlobId, purpose, opts)
  });
}
function fromRedactedExtraContextEntry_data_or_blob_id(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "data":
      return {
        case: "data",
        value: oneof.value.unwrap(purpose, {
          redactUnallowedFieldsInsteadOfThrowing,
          enforcing
        })
      };
    case "blobId":
      return {
        case: "blobId",
        value: oneof.value
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedSelectedFile(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    relativePath: msg.relativePath !== void 0 ? createRedactedString(msg.relativePath, DataClassification.PATH, "relative_path", privacyMode) : void 0
  };
}
function fromRedactedSelectedFile(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedFile({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    relativePath: msg.relativePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSelectedCodeSelection(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    relativePath: msg.relativePath !== void 0 ? createRedactedString(msg.relativePath, DataClassification.PATH, "relative_path", privacyMode) : void 0,
    range: msg.range !== void 0 ? toRedactedRange(msg.range, privacyMode) : void 0
  };
}
function fromRedactedSelectedCodeSelection(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedCodeSelection({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    relativePath: msg.relativePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    range: msg.range !== void 0 ? fromRedactedRange(msg.range, purpose, opts) : void 0
  });
}
function toRedactedSelectedTerminal(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0
  };
}
function fromRedactedSelectedTerminal(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedTerminal({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    path: msg.path?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSelectedTerminalSelection(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    path: msg.path !== void 0 ? createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode) : void 0,
    range: msg.range !== void 0 ? toRedactedRange(msg.range, privacyMode) : void 0
  };
}
function fromRedactedSelectedTerminalSelection(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedTerminalSelection({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    path: msg.path?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    range: msg.range !== void 0 ? fromRedactedRange(msg.range, purpose, opts) : void 0
  });
}
function toRedactedSelectedFolder(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    relativePath: msg.relativePath !== void 0 ? createRedactedString(msg.relativePath, DataClassification.PATH, "relative_path", privacyMode) : void 0,
    directoryTree: msg.directoryTree !== void 0 ? toRedactedLsDirectoryTreeNode(msg.directoryTree, privacyMode) : void 0
  };
}
function fromRedactedSelectedFolder(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedFolder({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    relativePath: msg.relativePath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    directoryTree: msg.directoryTree !== void 0 ? fromRedactedLsDirectoryTreeNode(msg.directoryTree, purpose, opts) : void 0
  });
}
function toRedactedSelectedExternalLink(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    url: msg.url,
    uuid: msg.uuid,
    pdfContent: msg.pdfContent !== void 0 ? createRedactedString(msg.pdfContent, DataClassification.CODE, "pdf_content", privacyMode) : void 0,
    isPdf: msg.isPdf,
    filename: msg.filename !== void 0 ? createRedactedString(msg.filename, DataClassification.PATH, "filename", privacyMode) : void 0,
    blobId: msg.blobId
  };
}
function fromRedactedSelectedExternalLink(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedExternalLink({
    url: msg.url,
    uuid: msg.uuid,
    pdfContent: msg.pdfContent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isPdf: msg.isPdf,
    filename: msg.filename?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    blobId: msg.blobId !== void 0 ? msg.blobId : void 0
  });
}
function toRedactedSelectedCursorRule(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    rule: msg.rule !== void 0 ? toRedactedCursorRule(msg.rule, privacyMode) : void 0
  };
}
function fromRedactedSelectedCursorRule(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedCursorRule({
    rule: msg.rule !== void 0 ? fromRedactedCursorRule(msg.rule, purpose, opts) : void 0
  });
}
function toRedactedSelectedGitDiff(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    fullContentLengthCharCount: msg.fullContentLengthCharCount
  };
}
function fromRedactedSelectedGitDiff(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedGitDiff({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    fullContentLengthCharCount: msg.fullContentLengthCharCount
  });
}
function toRedactedSelectedGitDiffFromBranchToMain(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    fullContentLengthCharCount: msg.fullContentLengthCharCount
  };
}
function fromRedactedSelectedGitDiffFromBranchToMain(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedGitDiffFromBranchToMain({
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    fullContentLengthCharCount: msg.fullContentLengthCharCount
  });
}
function toRedactedSelectedGitCommit(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    sha: msg.sha,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode),
    description: msg.description !== void 0 ? createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode) : void 0,
    diff: createRedactedString(msg.diff, DataClassification.CODE, "diff", privacyMode)
  };
}
function fromRedactedSelectedGitCommit(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedGitCommit({
    sha: msg.sha,
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    description: msg.description?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    diff: msg.diff.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSelectedPullRequest(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    number: msg.number,
    url: msg.url,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    folderPath: createRedactedString(msg.folderPath, DataClassification.PATH, "folder_path", privacyMode),
    summaryJson: msg.summaryJson !== void 0 ? createRedactedString(msg.summaryJson, DataClassification.CODE, "summary_json", privacyMode) : void 0,
    description: msg.description !== void 0 ? createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode) : void 0,
    blobId: msg.blobId
  };
}
function fromRedactedSelectedPullRequest(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedPullRequest({
    number: msg.number,
    url: msg.url,
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    folderPath: msg.folderPath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    summaryJson: msg.summaryJson?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    description: msg.description?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    blobId: msg.blobId !== void 0 ? msg.blobId : void 0
  });
}
function toRedactedSelectedGitPRDiffSelection(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prUrl: msg.prUrl,
    filePath: createRedactedString(msg.filePath, DataClassification.PATH, "file_path", privacyMode),
    startLine: msg.startLine,
    endLine: msg.endLine,
    diffContent: msg.diffContent !== void 0 ? createRedactedString(msg.diffContent, DataClassification.CODE, "diff_content", privacyMode) : void 0,
    blobId: msg.blobId
  };
}
function fromRedactedSelectedGitPRDiffSelection(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedGitPRDiffSelection({
    prUrl: msg.prUrl,
    filePath: msg.filePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    startLine: msg.startLine,
    endLine: msg.endLine,
    diffContent: msg.diffContent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    blobId: msg.blobId !== void 0 ? msg.blobId : void 0
  });
}
function toRedactedSelectedPluginCapabilityRef(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    pluginId: msg.pluginId,
    capabilityType: msg.capabilityType,
    sourcePath: createRedactedString(msg.sourcePath, DataClassification.PATH, "source_path", privacyMode),
    snapshotToken: createRedactedString(msg.snapshotToken, DataClassification.CREDENTIALS, "snapshot_token", privacyMode),
    resolvedCommitSha: msg.resolvedCommitSha
  };
}
function fromRedactedSelectedPluginCapabilityRef(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedPluginCapabilityRef({
    pluginId: msg.pluginId,
    capabilityType: msg.capabilityType,
    sourcePath: msg.sourcePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    snapshotToken: msg.snapshotToken.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    resolvedCommitSha: msg.resolvedCommitSha
  });
}
function toRedactedSelectedCursorCommand(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: msg.name,
    content: createRedactedString(msg.content, DataClassification.CODE, "content", privacyMode),
    pluginCapability: msg.pluginCapability !== void 0 ? toRedactedSelectedPluginCapabilityRef(msg.pluginCapability, privacyMode) : void 0,
    fullPath: msg.fullPath !== void 0 ? createRedactedString(msg.fullPath, DataClassification.PATH, "full_path", privacyMode) : void 0,
    displayName: msg.displayName
  };
}
function fromRedactedSelectedCursorCommand(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedCursorCommand({
    name: msg.name,
    content: msg.content.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    pluginCapability: msg.pluginCapability !== void 0 ? fromRedactedSelectedPluginCapabilityRef(msg.pluginCapability, purpose, opts) : void 0,
    fullPath: msg.fullPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    displayName: msg.displayName
  });
}
function toRedactedSelectedDocumentation(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    docId: msg.docId,
    name: msg.name
  };
}
function fromRedactedSelectedDocumentation(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedDocumentation({
    docId: msg.docId,
    name: msg.name
  });
}
function toRedactedSelectedPastChat(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId,
    name: msg.name
  };
}
function fromRedactedSelectedPastChat(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedPastChat({
    agentId: msg.agentId,
    name: msg.name
  });
}
function toRedactedRecentAgent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    name: msg.name,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    overview: msg.overview !== void 0 ? createRedactedString(msg.overview, DataClassification.CODE, "overview", privacyMode) : void 0
  };
}
function fromRedactedRecentAgent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecentAgent({
    name: msg.name,
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    overview: msg.overview?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedRecentAgentsContext(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    recentAgents: msg.recentAgents.map(v2 => toRedactedRecentAgent(v2, privacyMode))
  };
}
function fromRedactedRecentAgentsContext(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RecentAgentsContext({
    recentAgents: msg.recentAgents.map(v2 => fromRedactedRecentAgent(v2, purpose, opts))
  });
}
function toRedactedCallFrame(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    functionName: msg.functionName !== void 0 ? createRedactedString(msg.functionName, DataClassification.CODE, "function_name", privacyMode) : void 0,
    url: msg.url,
    lineNumber: msg.lineNumber,
    columnNumber: msg.columnNumber
  };
}
function fromRedactedCallFrame(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CallFrame({
    functionName: msg.functionName?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    url: msg.url,
    lineNumber: msg.lineNumber,
    columnNumber: msg.columnNumber
  });
}
function toRedactedStackTrace(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    callFrames: msg.callFrames.map(v2 => toRedactedCallFrame(v2, privacyMode)),
    rawStackTrace: msg.rawStackTrace !== void 0 ? createRedactedString(msg.rawStackTrace, DataClassification.CODE, "raw_stack_trace", privacyMode) : void 0
  };
}
function fromRedactedStackTrace(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StackTrace({
    callFrames: msg.callFrames.map(v2 => fromRedactedCallFrame(v2, purpose, opts)),
    rawStackTrace: msg.rawStackTrace?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSelectedConsoleLog(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode),
    timestamp: msg.timestamp,
    level: msg.level,
    clientName: msg.clientName,
    sessionId: msg.sessionId,
    stackTrace: msg.stackTrace !== void 0 ? toRedactedStackTrace(msg.stackTrace, privacyMode) : void 0,
    objectDataJson: msg.objectDataJson !== void 0 ? createRedactedString(msg.objectDataJson, DataClassification.CODE, "object_data_json", privacyMode) : void 0
  };
}
function fromRedactedSelectedConsoleLog(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SelectedConsoleLog({
    message: msg.message.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    timestamp: msg.timestamp,
    level: msg.level,
    clientName: msg.clientName,
    sessionId: msg.sessionId,
    stackTrace: msg.stackTrace !== void 0 ? fromRedactedStackTrace(msg.stackTrace, purpose, opts) : void 0,
    objectDataJson: msg.objectDataJson?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}