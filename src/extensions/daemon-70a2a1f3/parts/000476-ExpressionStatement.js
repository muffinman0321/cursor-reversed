init_dist15();
    init_dist13();
    init_dist13();
    init_dist14();
    init_dist13();
    init_esm();
    init_esm();
    init_dist14();
    init_dist14();
    init_dist14();
    init_dist13();
    init_dist13();
    init_dist14();
    init_dist13();
    init_zod();
    init_dist13();
    init_dist13();
    init_dist14();
    init_zod();
    init_dist13();
    init_zod();
    init_zod();
    init_zod();
    init_zod();
    init_zod();
    init_dist14();
    init_dist14();
    init_dist13();
    init_dist13();
    init_dist15();
    init_dist14();
    init_dist15();
    init_dist13();
    init_dist13();
    init_dist13();
    init_dist14();
    init_dist15();
    init_dist13();
    init_dist13();
    init_dist13();
    init_dist14();
    init_dist15();
    init_dist15();
    init_zod();
    init_zod();
    init_dist15();
    init_dist14();
    init_dist15();
    __defProp2 = Object.defineProperty;
    __export2 = (target, all) => {
      for (var name17 in all) __defProp2(target, name17, {
        get: all[name17],
        enumerable: true
      });
    };
    name14 = "AI_InvalidArgumentError";
    marker15 = `vercel.ai.error.${name14}`;
    symbol15 = Symbol.for(marker15);
    InvalidArgumentError2 = class extends AISDKError {
      constructor({
        parameter,
        value,
        message
      }) {
        super({
          name: name14,
          message: `Invalid argument for parameter ${parameter}: ${message}`
        });
        this[_a15] = true;
        this.parameter = parameter;
        this.value = value;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker15);
      }
    };
    _a15 = symbol15;
    name22 = "AI_RetryError";
    marker22 = `vercel.ai.error.${name22}`;
    symbol22 = Symbol.for(marker22);
    RetryError = class extends AISDKError {
      constructor({
        message,
        reason,
        errors
      }) {
        super({
          name: name22,
          message
        });
        this[_a23] = true;
        this.reason = reason;
        this.errors = errors;
        this.lastError = errors[errors.length - 1];
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker22);
      }
    };
    _a23 = symbol22;
    retryWithExponentialBackoff = ({
      maxRetries = 2,
      initialDelayInMs = 2e3,
      backoffFactor = 2
    } = {}) => async f2 => _retryWithExponentialBackoff(f2, {
      maxRetries,
      delayInMs: initialDelayInMs,
      backoffFactor
    });
    noopTracer = {
      startSpan() {
        return noopSpan;
      },
      startActiveSpan(name17, arg1, arg2, arg3) {
        if (typeof arg1 === "function") {
          return arg1(noopSpan);
        }
        if (typeof arg2 === "function") {
          return arg2(noopSpan);
        }
        if (typeof arg3 === "function") {
          return arg3(noopSpan);
        }
      }
    };
    noopSpan = {
      spanContext() {
        return noopSpanContext;
      },
      setAttribute() {
        return this;
      },
      setAttributes() {
        return this;
      },
      addEvent() {
        return this;
      },
      addLink() {
        return this;
      },
      addLinks() {
        return this;
      },
      setStatus() {
        return this;
      },
      updateName() {
        return this;
      },
      end() {
        return this;
      },
      isRecording() {
        return false;
      },
      recordException() {
        return this;
      }
    };
    noopSpanContext = {
      traceId: "",
      spanId: "",
      traceFlags: 0
    };
    name32 = "AI_NoImageGeneratedError";
    marker32 = `vercel.ai.error.${name32}`;
    symbol32 = Symbol.for(marker32);
    _a33 = symbol32;
    DefaultGeneratedFile = class {
      constructor({
        data,
        mimeType
      }) {
        const isUint8Array = data instanceof Uint8Array;
        this.base64Data = isUint8Array ? void 0 : data;
        this.uint8ArrayData = isUint8Array ? data : void 0;
        this.mimeType = mimeType;
      }
      get base64() {
        if (this.base64Data == null) {
          this.base64Data = convertUint8ArrayToBase64(this.uint8ArrayData);
        }
        return this.base64Data;
      }
      get uint8Array() {
        if (this.uint8ArrayData == null) {
          this.uint8ArrayData = convertBase64ToUint8Array(this.base64Data);
        }
        return this.uint8ArrayData;
      }
    };
    DefaultGeneratedFileWithType = class extends DefaultGeneratedFile {
      constructor(options2) {
        super(options2);
        this.type = "file";
      }
    };
    imageMimeTypeSignatures = [{
      mimeType: "image/gif",
      bytesPrefix: [71, 73, 70],
      base64Prefix: "R0lG"
    }, {
      mimeType: "image/png",
      bytesPrefix: [137, 80, 78, 71],
      base64Prefix: "iVBORw"
    }, {
      mimeType: "image/jpeg",
      bytesPrefix: [255, 216],
      base64Prefix: "/9j/"
    }, {
      mimeType: "image/webp",
      bytesPrefix: [82, 73, 70, 70],
      base64Prefix: "UklGRg"
    }, {
      mimeType: "image/bmp",
      bytesPrefix: [66, 77],
      base64Prefix: "Qk"
    }, {
      mimeType: "image/tiff",
      bytesPrefix: [73, 73, 42, 0],
      base64Prefix: "SUkqAA"
    }, {
      mimeType: "image/tiff",
      bytesPrefix: [77, 77, 0, 42],
      base64Prefix: "TU0AKg"
    }, {
      mimeType: "image/avif",
      bytesPrefix: [0, 0, 0, 32, 102, 116, 121, 112, 97, 118, 105, 102],
      base64Prefix: "AAAAIGZ0eXBhdmlm"
    }, {
      mimeType: "image/heic",
      bytesPrefix: [0, 0, 0, 32, 102, 116, 121, 112, 104, 101, 105, 99],
      base64Prefix: "AAAAIGZ0eXBoZWlj"
    }];
    stripID3 = data => {
      const bytes = typeof data === "string" ? convertBase64ToUint8Array(data) : data;
      const id3Size = (bytes[6] & 127) << 21 | (bytes[7] & 127) << 14 | (bytes[8] & 127) << 7 | bytes[9] & 127;
      return bytes.slice(id3Size + 10);
    };
    name42 = "AI_NoObjectGeneratedError";
    marker42 = `vercel.ai.error.${name42}`;
    symbol42 = Symbol.for(marker42);
    NoObjectGeneratedError = class extends AISDKError {
      constructor({
        message = "No object generated.",
        cause,
        text: text22,
        response,
        usage,
        finishReason
      }) {
        super({
          name: name42,
          message,
          cause
        });
        this[_a42] = true;
        this.text = text22;
        this.response = response;
        this.usage = usage;
        this.finishReason = finishReason;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker42);
      }
    };
    _a42 = symbol42;
    name52 = "AI_DownloadError";
    marker52 = `vercel.ai.error.${name52}`;
    symbol52 = Symbol.for(marker52);
    DownloadError = class extends AISDKError {
      constructor({
        url: url2,
        statusCode,
        statusText,
        cause,
        message = cause == null ? `Failed to download ${url2}: ${statusCode} ${statusText}` : `Failed to download ${url2}: ${cause}`
      }) {
        super({
          name: name52,
          message,
          cause
        });
        this[_a52] = true;
        this.url = url2;
        this.statusCode = statusCode;
        this.statusText = statusText;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker52);
      }
    };
    _a52 = symbol52;
    name62 = "AI_InvalidDataContentError";
    marker62 = `vercel.ai.error.${name62}`;
    symbol62 = Symbol.for(marker62);
    InvalidDataContentError = class extends AISDKError {
      constructor({
        content,
        cause,
        message = `Invalid data content. Expected a base64 string, Uint8Array, ArrayBuffer, or Buffer, but got ${typeof content}.`
      }) {
        super({
          name: name62,
          message,
          cause
        });
        this[_a62] = true;
        this.content = content;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker62);
      }
    };
    _a62 = symbol62;
    dataContentSchema = external_exports.union([external_exports.string(), external_exports.instanceof(Uint8Array), external_exports.instanceof(ArrayBuffer), external_exports.custom(value => {
      var _a172, _b2;
      return (_b2 = (_a172 = globalThis.Buffer) == null ? void 0 : _a172.isBuffer(value)) != null ? _b2 : false;
    }, {
      message: "Must be a Buffer"
    })]);
    name72 = "AI_InvalidMessageRoleError";
    marker72 = `vercel.ai.error.${name72}`;
    symbol72 = Symbol.for(marker72);
    InvalidMessageRoleError = class extends AISDKError {
      constructor({
        role,
        message = `Invalid message role: '${role}'. Must be one of: "system", "user", "assistant", "tool".`
      }) {
        super({
          name: name72,
          message
        });
        this[_a72] = true;
        this.role = role;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker72);
      }
    };
    _a72 = symbol72;
    name82 = "AI_MessageConversionError";
    marker82 = `vercel.ai.error.${name82}`;
    symbol82 = Symbol.for(marker82);
    MessageConversionError = class extends AISDKError {
      constructor({
        originalMessage,
        message
      }) {
        super({
          name: name82,
          message
        });
        this[_a82] = true;
        this.originalMessage = originalMessage;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker82);
      }
    };
    _a82 = symbol82;
    jsonValueSchema = external_exports.lazy(() => external_exports.union([external_exports.null(), external_exports.string(), external_exports.number(), external_exports.boolean(), external_exports.record(external_exports.string(), jsonValueSchema), external_exports.array(jsonValueSchema)]));
    providerMetadataSchema = external_exports.record(external_exports.string(), external_exports.record(external_exports.string(), jsonValueSchema));
    toolResultContentSchema = external_exports.array(external_exports.union([external_exports.object({
      type: external_exports.literal("text"),
      text: external_exports.string()
    }), external_exports.object({
      type: external_exports.literal("image"),
      data: external_exports.string(),
      mimeType: external_exports.string().optional()
    })]));
    textPartSchema = external_exports.object({
      type: external_exports.literal("text"),
      text: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    imagePartSchema = external_exports.object({
      type: external_exports.literal("image"),
      image: external_exports.union([dataContentSchema, external_exports.instanceof(URL)]),
      mimeType: external_exports.string().optional(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    filePartSchema = external_exports.object({
      type: external_exports.literal("file"),
      data: external_exports.union([dataContentSchema, external_exports.instanceof(URL)]),
      filename: external_exports.string().optional(),
      mimeType: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    reasoningPartSchema = external_exports.object({
      type: external_exports.literal("reasoning"),
      text: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    redactedReasoningPartSchema = external_exports.object({
      type: external_exports.literal("redacted-reasoning"),
      data: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    toolCallPartSchema = external_exports.object({
      type: external_exports.literal("tool-call"),
      toolCallId: external_exports.string(),
      toolName: external_exports.string(),
      args: external_exports.unknown(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    toolResultPartSchema = external_exports.object({
      type: external_exports.literal("tool-result"),
      toolCallId: external_exports.string(),
      toolName: external_exports.string(),
      result: external_exports.unknown(),
      content: toolResultContentSchema.optional(),
      isError: external_exports.boolean().optional(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreSystemMessageSchema = external_exports.object({
      role: external_exports.literal("system"),
      content: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreUserMessageSchema = external_exports.object({
      role: external_exports.literal("user"),
      content: external_exports.union([external_exports.string(), external_exports.array(external_exports.union([textPartSchema, imagePartSchema, filePartSchema]))]),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreAssistantMessageSchema = external_exports.object({
      role: external_exports.literal("assistant"),
      content: external_exports.union([external_exports.string(), external_exports.array(external_exports.union([textPartSchema, filePartSchema, reasoningPartSchema, redactedReasoningPartSchema, toolCallPartSchema]))]),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreToolMessageSchema = external_exports.object({
      role: external_exports.literal("tool"),
      content: external_exports.array(toolResultPartSchema),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreMessageSchema = external_exports.union([coreSystemMessageSchema, coreUserMessageSchema, coreAssistantMessageSchema, coreToolMessageSchema]);
    DEFAULT_SCHEMA_PREFIX = "JSON schema:";
    DEFAULT_SCHEMA_SUFFIX = "You MUST answer with a JSON object that matches the JSON schema above.";
    DEFAULT_GENERIC_SUFFIX = "You MUST answer with JSON.";
    originalGenerateId = createIdGenerator({
      prefix: "aiobj",
      size: 24
    });
    DelayedPromise = class {
      constructor() {
        this.status = {
          type: "pending"
        };
        this._resolve = void 0;
        this._reject = void 0;
      }
      get value() {
        if (this.promise) {
          return this.promise;
        }
        this.promise = new Promise((resolve31, reject2) => {
          if (this.status.type === "resolved") {
            resolve31(this.status.value);
          } else if (this.status.type === "rejected") {
            reject2(this.status.error);
          }
          this._resolve = resolve31;
          this._reject = reject2;
        });
        return this.promise;
      }
      resolve(value) {
        var _a172;
        this.status = {
          type: "resolved",
          value
        };
        if (this.promise) {
          (_a172 = this._resolve) == null ? void 0 : _a172.call(this, value);
        }
      }
      reject(error3) {
        var _a172;
        this.status = {
          type: "rejected",
          error: error3
        };
        if (this.promise) {
          (_a172 = this._reject) == null ? void 0 : _a172.call(this, error3);
        }
      }
    };
    originalGenerateId2 = createIdGenerator({
      prefix: "aiobj",
      size: 24
    });
    name92 = "AI_NoOutputSpecifiedError";
    marker92 = `vercel.ai.error.${name92}`;
    symbol92 = Symbol.for(marker92);
    NoOutputSpecifiedError = class extends AISDKError {
      constructor({
        message = "No output specified."
      } = {}) {
        super({
          name: name92,
          message
        });
        this[_a92] = true;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker92);
      }
    };
    _a92 = symbol92;
    name102 = "AI_ToolExecutionError";
    marker102 = `vercel.ai.error.${name102}`;
    symbol102 = Symbol.for(marker102);
    ToolExecutionError = class extends AISDKError {
      constructor({
        toolArgs: toolArgs2,
        toolName,
        toolCallId,
        cause,
        message = `Error executing tool ${toolName}: ${getErrorMessage(cause)}`
      }) {
        super({
          name: name102,
          message,
          cause
        });
        this[_a102] = true;
        this.toolArgs = toolArgs2;
        this.toolName = toolName;
        this.toolCallId = toolCallId;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker102);
      }
    };
    _a102 = symbol102;
    lastWhitespaceRegexp = /^([\s\S]*?)(\s+)(\S*)$/;
    name112 = "AI_InvalidToolArgumentsError";
    marker112 = `vercel.ai.error.${name112}`;
    symbol112 = Symbol.for(marker112);
    InvalidToolArgumentsError = class extends AISDKError {
      constructor({
        toolArgs: toolArgs2,
        toolName,
        cause,
        message = `Invalid arguments for tool ${toolName}: ${getErrorMessage(cause)}`
      }) {
        super({
          name: name112,
          message,
          cause
        });
        this[_a112] = true;
        this.toolArgs = toolArgs2;
        this.toolName = toolName;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker112);
      }
    };
    _a112 = symbol112;
    name122 = "AI_NoSuchToolError";
    marker122 = `vercel.ai.error.${name122}`;
    symbol122 = Symbol.for(marker122);
    NoSuchToolError = class extends AISDKError {
      constructor({
        toolName,
        availableTools = void 0,
        message = `Model tried to call unavailable tool '${toolName}'. ${availableTools === void 0 ? "No tools are available." : `Available tools: ${availableTools.join(", ")}.`}`
      }) {
        super({
          name: name122,
          message
        });
        this[_a122] = true;
        this.toolName = toolName;
        this.availableTools = availableTools;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker122);
      }
    };
    _a122 = symbol122;
    name132 = "AI_ToolCallRepairError";
    marker132 = `vercel.ai.error.${name132}`;
    symbol132 = Symbol.for(marker132);
    ToolCallRepairError = class extends AISDKError {
      constructor({
        cause,
        originalError,
        message = `Error repairing tool call: ${getErrorMessage(cause)}`
      }) {
        super({
          name: name132,
          message,
          cause
        });
        this[_a132] = true;
        this.originalError = originalError;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker132);
      }
    };
    _a132 = symbol132;
    originalGenerateId3 = createIdGenerator({
      prefix: "aitxt",
      size: 24
    });
    originalGenerateMessageId = createIdGenerator({
      prefix: "msg",
      size: 24
    });
    output_exports = {};
    __export2(output_exports, {
      object: () => object,
      text: () => text
    });
    name142 = "AI_InvalidStreamPartError";
    marker142 = `vercel.ai.error.${name142}`;
    symbol142 = Symbol.for(marker142);
    InvalidStreamPartError = class extends AISDKError {
      constructor({
        chunk,
        message
      }) {
        super({
          name: name142,
          message
        });
        this[_a142] = true;
        this.chunk = chunk;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker142);
      }
    };
    _a142 = symbol142;
    name15 = "AI_MCPClientError";
    marker152 = `vercel.ai.error.${name15}`;
    symbol152 = Symbol.for(marker152);
    _a152 = symbol152;
    text = () => ({
      type: "text",
      responseFormat: () => ({
        type: "text"
      }),
      injectIntoSystemPrompt({
        system
      }) {
        return system;
      },
      parsePartial({
        text: text22
      }) {
        return {
          partial: text22
        };
      },
      parseOutput({
        text: text22
      }) {
        return text22;
      }
    });
    object = ({
      schema: inputSchema
    }) => {
      const schema2 = asSchema(inputSchema);
      return {
        type: "object",
        responseFormat: ({
          model
        }) => ({
          type: "json",
          schema: model.supportsStructuredOutputs ? schema2.jsonSchema : void 0
        }),
        injectIntoSystemPrompt({
          system,
          model
        }) {
          return model.supportsStructuredOutputs ? system : injectJsonInstruction({
            prompt: system,
            schema: schema2.jsonSchema
          });
        },
        parsePartial({
          text: text22
        }) {
          const result = parsePartialJson(text22);
          switch (result.state) {
            case "failed-parse":
            case "undefined-input":
              return void 0;
            case "repaired-parse":
            case "successful-parse":
              return {
                partial: result.value
              };
            default:
              {
                const _exhaustiveCheck = result.state;
                throw new Error(`Unsupported parse state: ${_exhaustiveCheck}`);
              }
          }
        },
        parseOutput({
          text: text22
        }, context2) {
          const parseResult = safeParseJSON({
            text: text22
          });
          if (!parseResult.success) {
            throw new NoObjectGeneratedError({
              message: "No object generated: could not parse the response.",
              cause: parseResult.error,
              text: text22,
              response: context2.response,
              usage: context2.usage,
              finishReason: context2.finishReason
            });
          }
          const validationResult = safeValidateTypes({
            value: parseResult.value,
            schema: schema2
          });
          if (!validationResult.success) {
            throw new NoObjectGeneratedError({
              message: "No object generated: response did not match schema.",
              cause: validationResult.error,
              text: text22,
              response: context2.response,
              usage: context2.usage,
              finishReason: context2.finishReason
            });
          }
          return validationResult.value;
        }
      };
    };
    originalGenerateId4 = createIdGenerator({
      prefix: "aitxt",
      size: 24
    });
    originalGenerateMessageId2 = createIdGenerator({
      prefix: "msg",
      size: 24
    });