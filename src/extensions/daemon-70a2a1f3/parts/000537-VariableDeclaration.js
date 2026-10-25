var init_tracing_middleware = __esm({
  "../chat-inference/dist/middleware/tracing-middleware.js"() {
    "use strict";

    init_dist4();
    init_base2();
    middlewareChainDuration = createHistogram("agent.ttft.middlewareChainMs", {
      description: "Total synchronous time inside the middleware chain from tracing middleware entry to inner stream() returning (may exclude async preprocessing done by middleware wrappers)"
    });
    ttftHistogram = createHistogram("chat_inference.ttft_ms", {
      description: "Time to first token in milliseconds",
      labelNames: ["outcome"]
    });
    ttfToolCallHistogram = createHistogram("chat_inference.ttf_toolcall_ms", {
      description: "Time to first tool call in milliseconds",
      labelNames: ["outcome"]
    });
    e2eLatencyHistogram = createHistogram("chat_inference.e2e_latency_ms", {
      description: "End-to-end latency in milliseconds",
      labelNames: ["outcome"]
    });
    inputMessagesHistogram = createHistogram("chat_inference.input_messages", {
      description: "Distribution of input message counts per request",
      labelNames: ["message_type"]
    });
    inputCharactersHistogram = createHistogram("chat_inference.input_characters", {
      description: "Distribution of input character counts per request",
      labelNames: ["message_type"]
    });
    requestOutcomeCounter = createCounter("chat_inference.request_outcome", {
      description: "Count of request outcomes",
      labelNames: ["outcome"]
    });
    TracingMiddleware = class extends BaseMiddleware {
      stream(ctx, invocationId, tools, options2) {
        const startTime = performance.now();
        let firstTokenTime = null;
        let seenFirstToken = false;
        let firstToolCallTime = null;
        let seenFirstToolCall = false;
        const inputMessages = this.innerExecutor.getMessages();
        const messageStats = analyzeMessages(inputMessages);
        inputMessagesHistogram.histogram(ctx, messageStats.userCount, {
          message_type: "user"
        });
        inputMessagesHistogram.histogram(ctx, messageStats.assistantCount, {
          message_type: "assistant"
        });
        inputMessagesHistogram.histogram(ctx, messageStats.toolCount, {
          message_type: "tool"
        });
        inputCharactersHistogram.histogram(ctx, messageStats.userChars, {
          message_type: "user"
        });
        inputCharactersHistogram.histogram(ctx, messageStats.assistantChars, {
          message_type: "assistant"
        });
        inputCharactersHistogram.histogram(ctx, messageStats.toolChars, {
          message_type: "tool"
        });
        const streamResult = this.innerExecutor.stream(ctx, invocationId, tools, options2);
        middlewareChainDuration.histogram(ctx, performance.now() - startTime);
        const tracedFullStream = async function* () {
          try {
            for await (const part of streamResult.fullStream) {
              if (!seenFirstToken) {
                firstTokenTime = performance.now();
                seenFirstToken = true;
                const ttft = firstTokenTime - startTime;
                ttftHistogram.histogram(ctx, ttft, {
                  outcome: "success"
                });
              }
              if (!seenFirstToolCall && (part.type === "tool-call" || part.type === "tool-call-delta")) {
                firstToolCallTime = performance.now();
                seenFirstToolCall = true;
                const ttfToolCall = firstToolCallTime - startTime;
                ttfToolCallHistogram.histogram(ctx, ttfToolCall, {
                  outcome: "success"
                });
              }
              yield part;
            }
          } catch (error3) {
            if (!seenFirstToken) {
              ttftHistogram.histogram(ctx, performance.now() - startTime, {
                outcome: "failure"
              });
            }
            throw error3;
          }
        };
        const tracedResponse = streamResult.response.then(response => {
          const endTime = performance.now();
          const e2eLatency = endTime - startTime;
          e2eLatencyHistogram.histogram(ctx, e2eLatency, {
            outcome: "success"
          });
          if (response.error) {
            requestOutcomeCounter.increment(ctx, 1, {
              outcome: "failure"
            });
          } else {
            requestOutcomeCounter.increment(ctx, 1, {
              outcome: "success"
            });
          }
          return response;
        }).catch(error3 => {
          const endTime = performance.now();
          const e2eLatency = endTime - startTime;
          e2eLatencyHistogram.histogram(ctx, e2eLatency, {
            outcome: "failure"
          });
          requestOutcomeCounter.increment(ctx, 1, {
            outcome: "failure"
          });
          throw error3;
        });
        void tracedResponse.catch(() => {});
        return {
          fullStream: tracedFullStream(),
          response: tracedResponse,
          usage: streamResult.usage,
          providerMetadata: streamResult.providerMetadata,
          extendedUsage: streamResult.extendedUsage,
          invocationId: streamResult.invocationId
        };
      }
    };
    createTracingMiddleware = () => {
      return executor => new TracingMiddleware(executor);
    };
    tracingMiddleware = createTracingMiddleware();
  }
});
function isEmptyAssistantMessage2(message) {
  if (message.role !== "assistant") {
    return false;
  }
  if (typeof message.content === "string") {
    return message.content.length === 0;
  }
  return message.content.length === 0;
}
function removeTrailingEmptyAssistantMessages(messages) {
  const cleanedMessages = [...messages];
  let removedMessageCount = 0;
  while (cleanedMessages.length > 0 && isEmptyAssistantMessage2(cleanedMessages[cleanedMessages.length - 1])) {
    cleanedMessages.pop();
    removedMessageCount++;
  }
  return {
    cleanedMessages,
    removedMessageCount
  };
}
var logger19, TrailingEmptyAssistantRemovalMiddleware, createTrailingEmptyAssistantRemovalMiddleware, trailingEmptyAssistantRemovalMiddleware;
var init_trailing_empty_assistant_removal_middleware = __esm({
  "../chat-inference/dist/middleware/trailing-empty-assistant-removal-middleware.js"() {
    "use strict";

    init_dist();
    init_base2();
    logger19 = createLogger("@anysphere/chat-inference/trailing-empty-assistant-removal-middleware");
    TrailingEmptyAssistantRemovalMiddleware = class extends BaseMiddleware {
      stream(ctx, invocationId, tools, options2) {
        const messages = this.innerExecutor.getMessages();
        const {
          cleanedMessages,
          removedMessageCount
        } = removeTrailingEmptyAssistantMessages(messages);
        if (removedMessageCount > 0) {
          logger19.info(ctx, "[trailing-empty-assistant-removal] removing empty assistant message(s) before stream", {
            messageCount: messages.length,
            removedMessageCount
          });
          this.innerExecutor.clearMessages();
          if (cleanedMessages.length > 0) {
            this.innerExecutor.appendMessages(cleanedMessages);
          }
        }
        return this.innerExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
    createTrailingEmptyAssistantRemovalMiddleware = () => {
      return executor => new TrailingEmptyAssistantRemovalMiddleware(executor);
    };
    trailingEmptyAssistantRemovalMiddleware = createTrailingEmptyAssistantRemovalMiddleware();
  }
});
var init_mock_prompt_executor = __esm({
  "../chat-inference/dist/mock-prompt-executor.js"() {
    "use strict";

    init_base2();
  }
});
var OpenAIPromptBuilder, OpenAIPromptExecutor, OpenAIPromptSession, OpenAISessionProvider;
var init_openai = __esm({
  "../chat-inference/dist/openai.js"() {
    "use strict";

    init_dist16();
    init_base2();
    init_prompt_executor();
    OpenAIPromptBuilder = class extends BasePromptBuilder {};
    OpenAIPromptExecutor = class extends BasePromptExecutor {
      constructor(builder, model, thinkingDetails, providerOptions, callOptions = {}) {
        super(builder);
        this.model = model;
        this.thinkingDetails = thinkingDetails;
        this.providerOptions = providerOptions;
        this.callOptions = callOptions;
      }
      stream(ctx, invocationId, tools, options2) {
        const result = streamText({
          model: this.model,
          messages: this.requestMessages(),
          tools: createToolRecord(tools),
          toolChoice: options2.toolChoice,
          temperature: 1,
          providerOptions: this.providerOptions,
          abortSignal: ctx.signal,
          maxRetries: this.callOptions.maxRetries
        });
        return {
          fullStream: result.fullStream,
          response: result.response,
          providerMetadata: result.providerMetadata,
          usage: result.usage,
          extendedUsage: (async () => {
            const usage = await result.usage;
            return {
              inputTokens: usage.promptTokens,
              outputTokens: usage.completionTokens,
              cacheReadTokens: 0,
              cacheWriteTokens: 0,
              maxTokens: 0
            };
          })(),
          invocationId: Promise.resolve(invocationId ?? crypto.randomUUID())
        };
      }
    };
    OpenAIPromptSession = class {
      constructor(model, middleware, thinkingDetails, providerOptions, callOptions = {}) {
        this.model = model;
        this.middleware = middleware;
        this.thinkingDetails = thinkingDetails;
        this.providerOptions = providerOptions;
        this.callOptions = callOptions;
      }
      getExecutor(state) {
        const builder = new OpenAIPromptBuilder(state);
        const executor = new OpenAIPromptExecutor(builder, this.model, this.thinkingDetails, this.providerOptions, this.callOptions);
        return this.middleware ? this.middleware(executor) : executor;
      }
      getModelId() {
        return this.model.modelId;
      }
    };
    OpenAISessionProvider = class {
      constructor(model, thinkingDetails, providerOptions, callOptions = {}) {
        this.model = model;
        this.thinkingDetails = thinkingDetails;
        this.providerOptions = providerOptions;
        this.callOptions = callOptions;
      }
      getSession(middleware) {
        return new OpenAIPromptSession(this.model, middleware, this.thinkingDetails, this.providerOptions, this.callOptions);
      }
      getProviderName() {
        return "openai";
      }
      getModelId() {
        return this.model.modelId;
      }
      getThinkingDetails() {
        return this.thinkingDetails;
      }
    };
  }
});
function normalizeResponsesInputId(id) {
  if (id === void 0) {
    return void 0;
  }
  if (id.length <= MAX_OPENAI_RESPONSES_ITEM_ID_LENGTH) {
    return id;
  }
  return id.slice(0, MAX_OPENAI_RESPONSES_ITEM_ID_LENGTH);
}
function normalizeResponsesToolCallId(callId) {
  return normalizeResponsesInputId(callId) ?? "";
}
var MAX_OPENAI_RESPONSES_ITEM_ID_LENGTH;
var init_openai_responses_item_ids = __esm({
  "../chat-inference/dist/openai-responses-item-ids.js"() {
    "use strict";

    MAX_OPENAI_RESPONSES_ITEM_ID_LENGTH = 64;
  }
});
var init_playback_executor = __esm({
  "../chat-inference/dist/playback-executor.js"() {
    "use strict";

    init_base2();
  }
});
var init_recording_executor = __esm({
  "../chat-inference/dist/recording-executor.js"() {
    "use strict";

    init_base2();
  }
});
function isProviderDecodeError(error3) {
  const seen = new Set();
  let current = error3;
  while (typeof current === "object" && current !== null && !seen.has(current)) {
    seen.add(current);
    const carrier = current;
    if (typeof carrier.metadata?.get === "function" && carrier.metadata.get(INFERENCE_REQUEST_ERROR_TYPE_HEADER2) === PROVIDER_DECODE_ERROR_TYPE) {
      return true;
    }
    current = carrier.cause;
  }
  return false;
}
var INFERENCE_REQUEST_ERROR_TYPE_HEADER2, PROVIDER_DECODE_ERROR_TYPE;
var init_provider_decode_error = __esm({
  "../chat-inference/dist/provider-decode-error.js"() {
    "use strict";

    INFERENCE_REQUEST_ERROR_TYPE_HEADER2 = "x-cursor-inference-request-error-type";
    PROVIDER_DECODE_ERROR_TYPE = "PROVIDER_DECODE_ERROR";
  }
});
function includesAll(haystack, needles) {
  return needles.every(needle => haystack.includes(needle));
}
function isConfiguredInputTokensLimitMessage(lowerMessage) {
  return includesAll(lowerMessage, ["input tokens exceed the configured limit", "your messages resulted in", "tokens"]);
}
function isInputTokenCountExceededMessage(lowerMessage) {
  return lowerMessage.includes("input token count") && lowerMessage.includes("exceeds the maximum number of tokens allowed");
}
function isInputTokenCountExceedsMaximumContextLengthMessage(lowerMessage) {
  return includesAll(lowerMessage, ["input token count", "exceeds", "maximum context length"]);
}
function isMaximumPromptLengthMessage(lowerMessage) {
  return includesAll(lowerMessage, ["maximum prompt length", "request contains", "tokens"]);
}
function isPromptTooLongMessage(lowerMessage) {
  return lowerMessage.includes("prompt is too long");
}
function isInputLongerThanContextMessage(lowerMessage) {
  return includesAll(lowerMessage, ["input", "token", "longer than", "context length"]);
}
function isInputPlusOutputExceedsContextLengthMessage(lowerMessage) {
  return includesAll(lowerMessage, ["input token count", "plus", "requested output count", "exceeds", "maximum context length"]);
}
function isContextWindowOverflowMessage(lowerMessage) {
  return includesAll(lowerMessage, ["input exceeds", "context window"]);
}
function isInputTooLongForRequestedModelMessage(lowerMessage) {
  return lowerMessage.includes("input is too long for requested model");
}
function isInputLengthExceededMessage(lowerMessage) {
  return includesAll(lowerMessage, ["input length", "exceeds the maximum allowed input length"]);
}
function isRequestSizeLimitMessage(lowerMessage) {
  return includesAll(lowerMessage, ["request size cannot exceed", "bytes", "please shorten the request"]);
}
function isInputAndMaxTokensExceedContextLimitMessage(lowerMessage) {
  return includesAll(lowerMessage, ["input length", "max_tokens", "exceed context limit"]);
}
function isGenericInputTooLongMessage(lowerMessage) {
  return lowerMessage.includes("input is too long");
}
function isRequestSizeExceedsContextWindowMessage(lowerMessage) {
  return lowerMessage.includes("request size exceeds model context window");
}
function isMessageSizeExceedsMbLimitMessage(lowerMessage) {
  return includesAll(lowerMessage, ["message size", "bytes", "exceeds", "mb limit"]);
}
function isContextLengthExceededCodeMessage(lowerMessage) {
  return lowerMessage.includes("context_length_exceeded");
}
function isPayloadTooLargeMessage(lowerMessage) {
  return lowerMessage.includes("payload too large");
}
function isMaxTokensExceededMessage(lowerMessage) {
  return /max tokens of \d+ exceeded/.test(lowerMessage);
}
function isObservedInputTokenLimitMessage(lowerMessage) {
  return isConfiguredInputTokensLimitMessage(lowerMessage) || isInputTokenCountExceededMessage(lowerMessage) || isInputTokenCountExceedsMaximumContextLengthMessage(lowerMessage) || isMaximumPromptLengthMessage(lowerMessage) || isPromptTooLongMessage(lowerMessage) || isInputLongerThanContextMessage(lowerMessage) || isInputPlusOutputExceedsContextLengthMessage(lowerMessage) || isContextWindowOverflowMessage(lowerMessage) || isInputTooLongForRequestedModelMessage(lowerMessage) || isInputLengthExceededMessage(lowerMessage) || isRequestSizeLimitMessage(lowerMessage) || isInputAndMaxTokensExceedContextLimitMessage(lowerMessage) || isGenericInputTooLongMessage(lowerMessage) || isRequestSizeExceedsContextWindowMessage(lowerMessage) || isMessageSizeExceedsMbLimitMessage(lowerMessage) || isContextLengthExceededCodeMessage(lowerMessage) || isPayloadTooLargeMessage(lowerMessage) || isMaxTokensExceededMessage(lowerMessage);
}
function isInputTokenLimitErrorMessage(errorMessage4) {
  const lowerMessage = errorMessage4.toLowerCase();
  return isObservedInputTokenLimitMessage(lowerMessage);
}
function isOutputTokenLimitErrorMessage(errorMessage4) {
  return errorMessage4.toLowerCase().includes(OUTPUT_TOKEN_LIMIT_ERROR_SUBSTRING);
}
function classifyTokenLimitErrorFromMessage(errorMessage4) {
  if (isOutputTokenLimitErrorMessage(errorMessage4)) {
    return new OutputTokensLimitExceededError(errorMessage4);
  }
  if (isInputTokenLimitErrorMessage(errorMessage4) || errorMessage4.toLowerCase().includes(CANONICAL_INPUT_TOKEN_LIMIT_MESSAGE)) {
    return new InputTokenLimitError(errorMessage4);
  }
  return void 0;
}
var OUTPUT_TOKEN_LIMIT_ERROR_SUBSTRING, CANONICAL_INPUT_TOKEN_LIMIT_MESSAGE;
var init_token_limit_error_classification = __esm({
  "../chat-inference/dist/token-limit-error-classification.js"() {
    "use strict";

    init_prompt_executor();
    OUTPUT_TOKEN_LIMIT_ERROR_SUBSTRING = "exceeded max output tokens";
    CANONICAL_INPUT_TOKEN_LIMIT_MESSAGE = "input token limit exceeded";
  }
});
var init_dist17 = __esm({
  "../chat-inference/dist/index.js"() {
    "use strict";

    init_anthropic();
    init_base2();
    init_user_turn_reminders();
    init_step_scoped_system_messages();
    init_gemini();
    init_generic();
    init_grok();
    init_continuation_injector_middleware();
    init_effort_level_middleware();
    init_image_resizing_middleware();
    init_noop_middleware();
    init_tracing_middleware();
    init_trailing_empty_assistant_removal_middleware();
    init_mock_prompt_executor();
    init_openai();
    init_openai_responses_item_ids();
    init_playback_executor();
    init_prompt_executor();
    init_recording_executor();
    init_provider_decode_error();
    init_token_limit_error_classification();
  }
});
function stripContextTags(text4) {
  return stripTags(text4, CONTEXT_TAGS_TO_STRIP);
}
function stripTags(text4, tags) {
  let result = text4;
  for (const tag of tags) {
    const pattern = new RegExp(`<${tag}(?:\\s[^>]*)?>[\\s\\S]*?</${tag}>`, "gi");
    result = result.replace(pattern, "");
  }
  return result.replace(/\n{3,}/g, "\n\n").trim();
}
var CONTEXT_TAGS_TO_STRIP, graphemeSegmenter;
var init_context_stripping = __esm({
  "../agent-transcript/dist/context-stripping.js"() {
    "use strict";

    CONTEXT_TAGS_TO_STRIP = ["user_info", "project_layout", "rules", "always_applied_workspace_rules", "agent_requestable_workspace_rules", "user_rules", "agent_skills", "available_skills", "cloud_instructions", "cloud_task_instructions", "open_and_recently_viewed_files", "system_reminder", "system-reminder", "instructions_update", "mcp_instructions", "mcp_file_system", "mcp_file_system_servers", "git_status", "agent_transcripts", "cursor_rules_context", "attached_files", "system_notification", "task_notification", "agent_notification"];
    graphemeSegmenter = (() => {
      const segmenterCtor = globalThis.Intl?.Segmenter;
      return segmenterCtor ? new segmenterCtor(void 0, {
        granularity: "grapheme"
      }) : void 0;
    })();
  }
});
function getTranscriptRelativePath(args) {
  const safeId = getSafeConversationId(args.conversationId);
  if (args.kind === "subagent" && args.parentConversationId) {
    const safeParentId = getSafeConversationId(args.parentConversationId);
    return `${TRANSCRIPTS_SUBDIR}/${safeParentId}/subagents/${safeId}.${args.ext}`;
  }
  return `${TRANSCRIPTS_SUBDIR}/${safeId}/${safeId}.${args.ext}`;
}
function getLegacyTranscriptRelativePath(args) {
  const safeId = getSafeConversationId(args.conversationId);
  return `${TRANSCRIPTS_SUBDIR}/${safeId}.${args.ext}`;
}
function getTranscriptProbeRelativePaths(args) {
  const exts = args.exts ?? ["jsonl", "txt"];
  const includeLegacy = args.includeLegacy ?? true;
  const out = [];
  const pushUnique = p2 => {
    if (!out.includes(p2)) out.push(p2);
  };
  for (const ext2 of exts) {
    pushUnique(getTranscriptRelativePath({
      conversationId: args.conversationId,
      ext: ext2,
      kind: args.kind,
      parentConversationId: args.parentConversationId
    }));
    if (args.kind === "subagent" && args.parentConversationId) {
      pushUnique(getTranscriptRelativePath({
        conversationId: args.conversationId,
        ext: ext2,
        kind: "primary"
      }));
    }
    if (includeLegacy) {
      pushUnique(getLegacyTranscriptRelativePath({
        conversationId: args.conversationId,
        ext: ext2
      }));
    }
  }
  return out;
}
var init_paths = __esm({
  "../agent-transcript/dist/paths.js"() {
    "use strict";

    init_dist3();
  }
});
async function extractPreviousRequestId(ctx, blobStore, turnBlobIds) {
  for (let i = turnBlobIds.length - 1; i >= 0; i--) {
    try {
      const turnBlob = await blobStore.getBlob(ctx, turnBlobIds[i]);
      if (!turnBlob) {
        return void 0;
      }
      const turnStruct = ConversationTurnStructure.fromBinary(turnBlob, {
        readUnknownFields: true
      });
      if (turnStruct.turn.case !== "agentConversationTurn") {
        continue;
      }
      const requestId = turnStruct.turn.value.requestId;
      return requestId !== void 0 && requestId !== "" ? requestId : void 0;
    } catch {
      return void 0;
    }
  }
  return void 0;
}
var init_previous_request_id = __esm({
  "../agent-transcript/dist/previous-request-id.js"() {
    "use strict";

    init_agent_pb();
  }
});
var HistoryVisibilityMode;
var init_trace_format = __esm({
  "../agent-transcript/dist/trace-format.js"() {
    "use strict";

    (function (HistoryVisibilityMode2) {
      HistoryVisibilityMode2["INTERNAL"] = "INTERNAL";
      HistoryVisibilityMode2["EXTERNAL"] = "EXTERNAL";
      HistoryVisibilityMode2["NO_PREAMBLE"] = "NO_PREAMBLE";
    })(HistoryVisibilityMode || (HistoryVisibilityMode = {}));
  }
});
var init_transcript_loader = __esm({
  "../agent-transcript/dist/transcript-loader.js"() {
    "use strict";

    init_dist18();
  }
});
function agentModeToString(mode) {
  switch (mode) {
    case AgentMode.AGENT:
      return "agent";
    case AgentMode.ASK:
      return "ask";
    case AgentMode.PLAN:
      return "plan";
    case AgentMode.DEBUG:
      return "debug";
    case AgentMode.TRIAGE:
      return "triage";
    case AgentMode.MULTITASK:
      return "multitask";
    case AgentMode.CUSTOM:
      return "custom";
    case AgentMode.UNSPECIFIED:
    case void 0:
      return "agent";
    default:
      {
        const _exhaustive = mode;
        return "agent";
      }
  }
}
function toHex3(bytes) {
  return Array.from(bytes).map(b2 => b2.toString(16).padStart(2, "0")).join("");
}
function jsonReplacer(_key, value) {
  if (value instanceof Uint8Array) {
    return {
      __type: "Uint8Array",
      hex: toHex3(value)
    };
  }
  if (typeof value === "bigint") {
    return value.toString();
  }
  return value;
}
function createTranscriptBinaryPlaceholder(byteLength2) {
  return `[Binary data omitted from transcript: ${byteLength2} bytes]`;
}
function jsonReviver(_key, value) {
  if (value && typeof value === "object" && value.__type === "Uint8Array" && typeof value.hex === "string") {
    const v2 = value;
    return createTranscriptBinaryPlaceholder(v2.hex.length / 2);
  }
  return value;
}
function formatBlobSizeMegabytes(bytes) {
  return `${(bytes / 1e6).toFixed(1)} MB`;
}
function createOversizeBlobOmittedMessage(blobSizeBytes) {
  return {
    role: "assistant",
    content: `[Oversize transcript blob omitted: ${formatBlobSizeMegabytes(blobSizeBytes)}]`
  };
}
function createEmptyBlobHydrationStats() {
  return {
    hydratedBlobCount: 0,
    hydratedBlobBytes: 0,
    largestHydratedBlobBytes: 0,
    totalDeserializeDurationMs: 0,
    omittedOversizeBlobCount: 0,
    omittedOversizeBlobBytes: 0,
    largestOmittedOversizeBlobBytes: 0
  };
}
function createEmptyHydratedBlobIdsResult() {
  return {
    messages: [],
    ...createEmptyBlobHydrationStats()
  };
}
function isSummaryMessage2(message) {
  const providerOptions = message.providerOptions;
  return providerOptions?.cursor?.isSummary === true;
}
function isTranscriptTailMessage(message) {
  return message.role !== "system" && !isSummaryMessage2(message);
}
function isLeadingUserInfoPair(first, second) {
  return first.role === "user" && second.role === "user";
}
async function readSummarizedMessageIds(ctx, blobStore, summaryArchiveRef) {
  const archiveBlob = await blobStore.getBlob(ctx, summaryArchiveRef);
  return archiveBlob ? ConversationSummaryArchive.fromBinary(archiveBlob).summarizedMessages : [];
}
async function hydrateBlob(ctx, blobStore, blobId, stats) {
  const blob = await blobStore.getBlob(ctx, blobId);
  if (!blob) {
    return void 0;
  }
  if (blob.length > OVERSIZE_TRANSCRIPT_BLOB_THRESHOLD_BYTES) {
    stats.omittedOversizeBlobCount++;
    stats.omittedOversizeBlobBytes += blob.length;
    stats.largestOmittedOversizeBlobBytes = Math.max(stats.largestOmittedOversizeBlobBytes, blob.length);
    return createOversizeBlobOmittedMessage(blob.length);
  }
  try {
    const deserializeStart = performance.now();
    const message = coreMessageSerde.deserialize(blob);
    stats.totalDeserializeDurationMs += performance.now() - deserializeStart;
    stats.hydratedBlobCount++;
    stats.hydratedBlobBytes += blob.length;
    stats.largestHydratedBlobBytes = Math.max(stats.largestHydratedBlobBytes, blob.length);
    return message;
  } catch {
    return void 0;
  }
}
async function hydrateBlobIds(ctx, blobStore, blobIds) {
  const result = createEmptyHydratedBlobIdsResult();
  for (const blobId of blobIds) {
    const message = await hydrateBlob(ctx, blobStore, blobId, result);
    if (message) {
      result.messages.push(message);
    }
  }
  return result;
}
async function forEachHydratedMessage(ctx, blobStore, state, visit2) {
  const stats = createEmptyBlobHydrationStats();
  for (const summaryArchiveRef of state.summaryArchives) {
    let summarizedMessages;
    try {
      summarizedMessages = await readSummarizedMessageIds(ctx, blobStore, summaryArchiveRef);
    } catch {
      continue;
    }
    await forEachHydratedBlobInOrder(ctx, blobStore, summarizedMessages, stats, {
      skipFailedReads: true,
      visit: visit2
    });
  }
  await forEachHydratedBlobInOrder(ctx, blobStore, state.rootPromptMessagesJson, stats, {
    skipFailedReads: false,
    visit: async message => {
      if (isTranscriptTailMessage(message)) {
        await visit2(message);
      }
    }
  });
  return stats;
}
async function forEachHydratedBlobInOrder(ctx, blobStore, blobIds, stats, options2) {
  const reads = [];
  let nextIndex = 0;
  const startNextRead = () => {
    const read = hydrateBlob(ctx, blobStore, blobIds[nextIndex++], stats);
    read.catch(() => {});
    reads.push(read);
  };
  while (nextIndex < blobIds.length && reads.length < STREAMED_HYDRATION_READ_AHEAD) {
    startNextRead();
  }
  for (let read = reads.shift(); read; read = reads.shift()) {
    let message;
    try {
      message = await read;
    } catch (error3) {
      if (!options2.skipFailedReads) {
        throw error3;
      }
    }
    if (nextIndex < blobIds.length) {
      startNextRead();
    }
    if (message) {
      await options2.visit(message);
    }
  }
}
async function hydrateMessages(ctx, blobStore, state) {
  const env_1 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const span = __addDisposableResource9(env_1, createSpan(ctx.withName("hydrateSummaryArchives")), false);
    let getBlobCount = 0;
    const quietCtx = withSuppressedChildSpans(span.ctx);
    const allMessages = [];
    let hydratedArchivedBlobCount = 0;
    let hydratedArchivedBlobBytes = 0;
    let largestHydratedArchivedBlobBytes = 0;
    let totalArchivedDeserializeDurationMs = 0;
    let omittedArchivedBlobCount = 0;
    let omittedArchivedBlobBytes = 0;
    let largestOmittedArchivedBlobBytes = 0;
    const summaryArchives = await Promise.all(state.summaryArchives.map(async summaryArchiveRef => {
      getBlobCount++;
      try {
        const summarizedMessages = await readSummarizedMessageIds(quietCtx, blobStore, summaryArchiveRef);
        getBlobCount += summarizedMessages.length;
        return await hydrateBlobIds(quietCtx, blobStore, summarizedMessages);
      } catch {
        return createEmptyHydratedBlobIdsResult();
      }
    }));
    for (const archivedMessages of summaryArchives) {
      allMessages.push(...archivedMessages.messages);
      hydratedArchivedBlobCount += archivedMessages.hydratedBlobCount;
      hydratedArchivedBlobBytes += archivedMessages.hydratedBlobBytes;
      largestHydratedArchivedBlobBytes = Math.max(largestHydratedArchivedBlobBytes, archivedMessages.largestHydratedBlobBytes);
      totalArchivedDeserializeDurationMs += archivedMessages.totalDeserializeDurationMs;
      omittedArchivedBlobCount += archivedMessages.omittedOversizeBlobCount;
      omittedArchivedBlobBytes += archivedMessages.omittedOversizeBlobBytes;
      largestOmittedArchivedBlobBytes = Math.max(largestOmittedArchivedBlobBytes, archivedMessages.largestOmittedOversizeBlobBytes);
    }
    span.span.setAttribute("getBlobCount", getBlobCount);
    span.span.setAttribute("hydratedBlobCount", hydratedArchivedBlobCount);
    span.span.setAttribute("hydratedBlobBytes", hydratedArchivedBlobBytes);
    span.span.setAttribute("largestHydratedBlobBytes", largestHydratedArchivedBlobBytes);
    span.span.setAttribute("totalDeserializeDurationMs", totalArchivedDeserializeDurationMs);
    span.span.setAttribute("omittedOversizeBlobCount", omittedArchivedBlobCount);
    span.span.setAttribute("omittedOversizeBlobBytes", omittedArchivedBlobBytes);
    span.span.setAttribute("largestOmittedOversizeBlobBytes", largestOmittedArchivedBlobBytes);
    const span2 = __addDisposableResource9(env_1, createSpan(ctx.withName("hydratePromptMessages")), false);
    const promptMessages = await hydrateBlobIds(quietCtx, blobStore, state.rootPromptMessagesJson);
    span2.span.setAttribute("getBlobCount", state.rootPromptMessagesJson.length);
    span2.span.setAttribute("hydratedBlobCount", promptMessages.hydratedBlobCount);
    span2.span.setAttribute("hydratedBlobBytes", promptMessages.hydratedBlobBytes);
    span2.span.setAttribute("largestHydratedBlobBytes", promptMessages.largestHydratedBlobBytes);
    span2.span.setAttribute("totalDeserializeDurationMs", promptMessages.totalDeserializeDurationMs);
    span2.span.setAttribute("omittedOversizeBlobCount", promptMessages.omittedOversizeBlobCount);
    span2.span.setAttribute("omittedOversizeBlobBytes", promptMessages.omittedOversizeBlobBytes);
    span2.span.setAttribute("largestOmittedOversizeBlobBytes", promptMessages.largestOmittedOversizeBlobBytes);
    const tailMessages = promptMessages.messages.filter(isTranscriptTailMessage);
    allMessages.push(...tailMessages);
    return allMessages;
  } catch (e_1) {
    env_1.error = e_1;
    env_1.hasError = true;
  } finally {
    __disposeResources9(env_1);
  }
}
function formatToolArgs(args) {
  if (args === null || args === void 0) {
    return "";
  }
  if (typeof args !== "object") {
    return String(args);
  }
  const obj = args;
  const entries = Object.entries(obj);
  if (entries.length === 0) {
    return "";
  }
  const lines2 = entries.map(([key, value]) => {
    let valueStr;
    if (typeof value === "string") {
      valueStr = value;
    } else if (typeof value === "object" && value !== null) {
      valueStr = JSON.stringify(value);
    } else {
      valueStr = String(value);
    }
    return `  ${key}: ${valueStr}`;
  });
  return `
${lines2.join("\n")}`;
}
function formatContentPart(part, stripTags2) {
  switch (part.type) {
    case "text":
      return stripTags2 ? stripXmlTags(part.text) : part.text;
    case "image":
      return "[Image]";
    case "file":
      return part.filename ? `[File: ${part.filename}]` : "[File]";
    case "reasoning":
      return `[Thinking] ${part.text}`;
    case "redacted-reasoning":
      return "[Thinking]";
    case "tool-call":
      return `[Tool call] ${part.toolName}${formatToolArgs(part.args)}`;
    case "tool-result":
      return `[Tool result] ${part.toolName}`;
    default:
      return "";
  }
}
function stripXmlTags(text4) {
  return stripContextTags(text4);
}
function stripHiddenThinkingTags(text4) {
  return text4.replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<thinking>[\s\S]*?<\/thinking>/gi, "").replace(/\n{3,}/g, "\n\n").trim();
}
function formatContent(content, stripTags2, stripThinkTags) {
  if (content === void 0) {
    return "";
  }
  if (typeof content === "string") {
    const maybeStripped = stripTags2 ? stripXmlTags(content) : content;
    return stripThinkTags ? stripHiddenThinkingTags(maybeStripped) : maybeStripped;
  }
  return content.map(part => {
    if (stripThinkTags && part.type === "text") {
      const updatedText = stripHiddenThinkingTags(stripTags2 ? stripXmlTags(part.text) : part.text);
      return formatContentPart({
        ...part,
        text: updatedText
      }, false);
    }
    return formatContentPart(part, stripTags2);
  }).filter(Boolean).join("\n");
}
function formatTranscript(messages) {
  let filteredMessages = messages.filter(msg => msg.role !== "system");
  if (filteredMessages.length >= 2 && filteredMessages[0].role === "user" && filteredMessages[1].role === "user") {
    filteredMessages = filteredMessages.slice(1);
  }
  const lines2 = [];
  for (const message of filteredMessages) {
    const stripTags2 = message.role === "user";
    const stripThinkTags = message.role === "assistant";
    const content = formatContent(message.content, stripTags2, stripThinkTags);
    if (content.trim()) {
      if (message.role === "tool") {
        lines2.push(content);
      } else {
        lines2.push(`${message.role}:
${content}`);
      }
    }
  }
  return lines2.join("\n\n");
}
function formatMessageToJson(message, stripTags2) {
  const json2 = {
    role: message.role
  };
  const content = message.content;
  if (typeof content === "string") {
    const processedText = stripTags2 ? stripXmlTags(content) : content;
    const maybeStrippedThinking = message.role === "assistant" ? stripHiddenThinkingTags(processedText) : processedText;
    if (maybeStrippedThinking.trim()) {
      json2.text = maybeStrippedThinking;
    }
  } else if (Array.isArray(content)) {
    const textParts = [];
    const thinkingParts = [];
    const toolCalls = [];
    let toolResult;
    for (const part of content) {
      switch (part.type) {
        case "text":
          {
            const processedText = stripTags2 ? stripXmlTags(part.text) : part.text;
            const maybeStrippedThinking = message.role === "assistant" ? stripHiddenThinkingTags(processedText) : processedText;
            if (maybeStrippedThinking.trim()) {
              textParts.push(maybeStrippedThinking);
            }
            break;
          }
        case "reasoning":
          if (part.text.trim()) {
            thinkingParts.push(part.text);
          }
          break;
        case "redacted-reasoning":
          thinkingParts.push("[REDACTED]");
          break;
        case "image":
          textParts.push("[Image]");
          break;
        case "file":
          textParts.push(part.filename ? `[File: ${part.filename}]` : "[File]");
          break;
        case "tool-call":
          toolCalls.push({
            toolName: part.toolName,
            args: part.args
          });
          break;
        case "tool-result":
          toolResult = {
            toolName: part.toolName
          };
          break;
      }
    }
    if (textParts.length > 0) {
      json2.text = textParts.join("\n");
    }
    if (thinkingParts.length > 0) {
      json2.thinking = thinkingParts.join("\n");
    }
    if (toolCalls.length > 0) {
      json2.toolCalls = toolCalls;
    }
    if (toolResult) {
      json2.toolResult = toolResult;
    }
  }
  return json2;
}
function formatTranscriptJson(messages) {
  let filteredMessages = messages.filter(msg => msg.role !== "system");
  if (filteredMessages.length >= 2 && filteredMessages[0].role === "user" && filteredMessages[1].role === "user") {
    filteredMessages = filteredMessages.slice(1);
  }
  const jsonMessages = [];
  for (const message of filteredMessages) {
    const stripTags2 = message.role === "user";
    const jsonMessage = formatMessageToJson(message, stripTags2);
    if (jsonMessage.text || jsonMessage.thinking || jsonMessage.toolCalls || jsonMessage.toolResult) {
      jsonMessages.push(jsonMessage);
    }
  }
  if (jsonMessages.length === 0) {
    return "";
  }
  return JSON.stringify(jsonMessages, null, 2);
}