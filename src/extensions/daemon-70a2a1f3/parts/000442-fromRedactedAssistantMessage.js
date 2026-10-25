function fromRedactedAssistantMessage(message, purpose, opts) {
  if (isRedactedString(message.content)) {
    return {
      role: "assistant",
      content: message.content.unwrap(purpose, opts),
      ...(message.id !== void 0 && {
        id: message.id
      }),
      ...(message.providerOptions !== void 0 && {
        providerOptions: message.providerOptions
      })
    };
  }
  const content = message.content.map(part => fromRedactedAssistantContentPart(part, purpose, opts));
  return {
    role: "assistant",
    content,
    ...(message.id !== void 0 && {
      id: message.id
    }),
    ...(message.providerOptions !== void 0 && {
      providerOptions: message.providerOptions
    })
  };
}
function fromRedactedToolMessage(message, purpose, opts) {
  const content = message.content.map(part => {
    const resultStr = part.result.unwrap(purpose, opts);
    let result = resultStr;
    if (part.resultIsJson) {
      try {
        result = JSON.parse(resultStr);
      } catch {}
    }
    const unwrappedExperimentalContent = part.experimental_content?.map(item => {
      if (item.type === "text" && isRedactedString(item.text)) {
        return {
          type: "text",
          text: item.text.unwrap(purpose, opts)
        };
      }
      return item;
    });
    return {
      type: "tool-result",
      toolCallId: part.toolCallId,
      toolName: part.toolName,
      result,
      ...(part.isError !== void 0 && {
        isError: part.isError
      }),
      ...(part.providerOptions !== void 0 && {
        providerOptions: part.providerOptions
      }),
      ...(unwrappedExperimentalContent !== void 0 && {
        experimental_content: unwrappedExperimentalContent
      })
    };
  });
  return {
    role: "tool",
    content,
    ...(message.id !== void 0 && {
      id: message.id
    }),
    ...(message.providerOptions !== void 0 && {
      providerOptions: message.providerOptions
    })
  };
}
function fromRedactedSystemMessage(message, purpose, opts) {
  return {
    role: "system",
    content: message.content.unwrap(purpose, opts),
    providerOptions: message.providerOptions
  };
}
var RedactedTextPart, RedactedImagePart, RedactedFilePart, RedactedToolCallPart, RedactedUnknownPart, RedactedToolResultPart, DEFAULT_MEMO_CONFIG, memoConfig, coreMessageCachesByContext;
var init_core_message = __esm({
  "../redaction/dist/core-message.js"() {
    "use strict";

    init_privacy_mode();
    init_classification();
    init_factory();
    init_privacy_context();
    init_shouldRedact();
    init_types4();
    RedactedTextPart = class {
      text;
      providerOptions;
      type = "text";
      constructor(text4, providerOptions) {
        this.text = text4;
        this.providerOptions = providerOptions;
      }
      toString() {
        return String(this.text);
      }
    };
    RedactedImagePart = class {
      image;
      mimeType;
      providerOptions;
      type = "image";
      __privacyContext;
      constructor(image2, mimeType, providerOptions, modeOrContext) {
        this.image = image2;
        this.mimeType = mimeType;
        this.providerOptions = providerOptions;
        this.__privacyContext = modeOrContext ? toPrivacyContext(modeOrContext) : {
          privacyMode: PrivacyMode2.UNSPECIFIED
        };
      }
      toString() {
        const unredactedValue = typeof this.image === "string" ? this.image : this.image.toString();
        return getRedactionAwareDisplayValue({
          privacyMode: this.__privacyContext.privacyMode,
          classification: DataClassification.CODE,
          fieldName: "image",
          unredactedValue,
          enforceRedaction: this.__privacyContext.enforceRedaction
        });
      }
      toJSON() {
        return this.toString();
      }
    };
    RedactedFilePart = class {
      data;
      mimeType;
      providerOptions;
      type = "file";
      __privacyContext;
      constructor(data, mimeType, providerOptions, modeOrContext) {
        this.data = data;
        this.mimeType = mimeType;
        this.providerOptions = providerOptions;
        this.__privacyContext = modeOrContext ? toPrivacyContext(modeOrContext) : {
          privacyMode: PrivacyMode2.UNSPECIFIED
        };
      }
      toString() {
        const unredactedValue = typeof this.data === "string" ? this.data : this.data.toString();
        return getRedactionAwareDisplayValue({
          privacyMode: this.__privacyContext.privacyMode,
          classification: DataClassification.CODE,
          fieldName: "file",
          unredactedValue,
          enforceRedaction: this.__privacyContext.enforceRedaction
        });
      }
      toJSON() {
        return this.toString();
      }
    };
    RedactedToolCallPart = class {
      type = "tool-call";
      toolCallId;
      toolName;
      args;
      providerOptions;
      constructor(params) {
        this.toolCallId = params.toolCallId;
        this.toolName = params.toolName;
        this.args = params.args;
        this.providerOptions = params.providerOptions;
      }
      toString() {
        return String(this.args);
      }
    };
    RedactedUnknownPart = class {
      originalType;
      data;
      type = "unknown";
      constructor(originalType, data) {
        this.originalType = originalType;
        this.data = data;
      }
      toString() {
        return String(this.data);
      }
    };
    RedactedToolResultPart = class {
      type = "tool-result";
      toolCallId;
      toolName;
      result;
      resultIsJson;
      isError;
      providerOptions;
      experimental_content;
      constructor(params) {
        this.toolCallId = params.toolCallId;
        this.toolName = params.toolName;
        this.result = params.result;
        this.resultIsJson = params.resultIsJson;
        this.isError = params.isError;
        this.providerOptions = params.providerOptions;
        this.experimental_content = params.experimental_content;
      }
      toString() {
        return String(this.result);
      }
    };
    DEFAULT_MEMO_CONFIG = {
      messageIdentity: true,
      contentIdentity: true
    };
    memoConfig = {
      ...DEFAULT_MEMO_CONFIG
    };
    coreMessageCachesByContext = new Map();
  }
});
var init_redacted_errors = __esm({
  "../redaction/dist/redacted-errors.js"() {
    "use strict";

    init_classification();
    init_factory();
    init_privacy_mode();
  }
});
var init_globals = __esm({
  "../redaction/dist/globals.js"() {
    "use strict";

    init_core_message();
    init_privacy_context();
    init_redacted_errors();
    init_types4();
  }
});
var init_nal_blob_type_info = __esm({
  "../redaction/dist/nal-blob-type-info.js"() {
    "use strict";

    init_classification();
    init_factory();
    init_types4();
  }
});
var REDACTION_SCHEMA;