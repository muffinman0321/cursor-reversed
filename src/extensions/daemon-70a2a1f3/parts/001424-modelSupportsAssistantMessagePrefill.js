function modelSupportsAssistantMessagePrefill(modelId) {
  const model = modelId.toLowerCase();
  const isOpus46OrNewer = model.includes("opus") && ["4.6", "4-6", "4.7", "4-7", "4.8", "4-8"].some(version4 => model.includes(version4));
  const isSonnet46 = model.includes("sonnet") && (model.includes("4.6") || model.includes("4-6"));
  const isSonnet5 = model.includes("sonnet-5") || model.includes("sonnet 5");
  const isOpus5 = model.includes("opus-5") || model.includes("opus 5");
  const isFable5 = model.includes("fable-5");
  return !(isOpus46OrNewer || isOpus5 || isSonnet46 || isSonnet5 || isFable5);
}
function withAssistantPrefillRepair(promptSession, modelId) {
  if (modelSupportsAssistantMessagePrefill(modelId)) {
    return promptSession;
  }
  return {
    getExecutor(state) {
      return createTrailingEmptyAssistantRemovalMiddleware()(createContinuationInjectorMiddleware()(promptSession.getExecutor(state)));
    },
    getModelId() {
      return promptSession.getModelId();
    }
  };
}
var init_assistant_prefill = __esm({
  "../agent-host/dist/agentAdapter/provider-responses/assistant-prefill.js"() {
    "use strict";

    init_dist17();
  }
});
function delegateLanguageModelV1(model, overrides) {
  return {
    specificationVersion: model.specificationVersion,
    provider: model.provider,
    modelId: model.modelId,
    defaultObjectGenerationMode: model.defaultObjectGenerationMode,
    ...(model.supportsImageUrls === void 0 ? {} : {
      supportsImageUrls: model.supportsImageUrls
    }),
    ...(model.supportsStructuredOutputs === void 0 ? {} : {
      supportsStructuredOutputs: model.supportsStructuredOutputs
    }),
    ...(model.supportsUrl === void 0 ? {} : {
      supportsUrl: model.supportsUrl.bind(model)
    }),
    doGenerate: options2 => model.doGenerate(options2),
    doStream: overrides.doStream
  };
}
var init_delegate_model = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/delegate-model.js"() {
    "use strict";
  }
});
function rewriteRequestBody(init, modelParameters, configuredEffortValues, includeEncryptedReasoningContent = false, maxOutputTokens) {
  if (typeof init?.body !== "string") {
    return init;
  }
  try {
    const body = JSON.parse(init.body);
    if (!isRecord2(body)) {
      return init;
    }
    const nextBody = {
      ...body
    };
    delete nextBody.temperature;
    delete nextBody.reasoningEffort;
    applyConfiguredEffort(nextBody, modelParameters, configuredEffortValues);
    if (maxOutputTokens !== void 0 && nextBody.max_output_tokens === void 0) {
      nextBody.max_output_tokens = maxOutputTokens;
    }
    if (includeEncryptedReasoningContent) {
      requestEncryptedReasoning(nextBody);
    }
    clampResponsesToolCallIds(nextBody);
    return {
      ...init,
      body: JSON.stringify(nextBody)
    };
  } catch {
    return init;
  }
}
function requestEncryptedReasoning(body) {
  const existing = Array.isArray(body.include) ? body.include : [];
  body.include = existing.includes("reasoning.encrypted_content") ? existing : [...existing, "reasoning.encrypted_content"];
}
function applyConfiguredEffort(body, modelParameters, configuredEffortValues) {
  const effort = getReasoningEffort(modelParameters);
  if (effort === void 0) {
    return;
  }
  if (configuredEffortValues === void 0 || !configuredEffortValues.includes(effort)) {
    delete body.reasoning;
    delete body.reasoning_effort;
    return;
  }
  body.reasoning = {
    ...(isRecord2(body.reasoning) ? body.reasoning : {}),
    effort
  };
  delete body.reasoning_effort;
}
function clampResponsesToolCallIds(body) {
  const input = body.input;
  if (!Array.isArray(input)) {
    return;
  }
  for (const item of input) {
    if (isRecord2(item) && typeof item.call_id === "string") {
      item.call_id = normalizeResponsesToolCallId(item.call_id);
    }
  }
}
function flattenFunctionCallOutputs(body, {
  imageNote
}) {
  const parsed = parseResponsesInput(body);
  if (parsed === void 0) {
    return body;
  }
  let changed = false;
  for (const item of parsed.input) {
    if (!isRecord2(item) || item.type !== "function_call_output") {
      continue;
    }
    const output = item.output;
    if (Array.isArray(output)) {
      item.output = output.map(part => flattenOutputPart(part, imageNote)).join("\n");
      changed = true;
    }
  }
  return changed ? JSON.stringify(parsed.body) : body;
}
function hasArrayFunctionCallOutput(body) {
  if (!ARRAY_OUTPUT_KEY.test(body)) {
    return false;
  }
  return parseResponsesInput(body)?.input.some(isArrayFunctionCallOutput) ?? false;
}
function isArrayFunctionCallOutput(item) {
  return isRecord2(item) && item.type === "function_call_output" && Array.isArray(item.output);
}
function flattenOutputPart(part, imageNote) {
  if (isRecord2(part) && (part.type === "input_text" || part.type === "output_text") && typeof part.text === "string") {
    return part.text;
  }
  return imageNote;
}
function parseResponsesInput(body) {
  try {
    const parsed = JSON.parse(body);
    if (!isRecord2(parsed)) {
      return void 0;
    }
    const input = parsed.input;
    return Array.isArray(input) ? {
      body: parsed,
      input
    } : void 0;
  } catch {
    return void 0;
  }
}
function getReasoningEffort(parameters2) {
  const effort = parameters2?.find(parameter => ["reasoning", "effort", "thought_level"].includes(parameter.id))?.value;
  return effort === void 0 || effort === "" || effort === "none" ? void 0 : effort;
}
var ARRAY_OUTPUT_KEY;
var init_request_body = __esm({
  "../agent-host/dist/agentAdapter/provider-responses/request-body.js"() {
    "use strict";

    init_dist17();
    init_unknown_value();
    ARRAY_OUTPUT_KEY = /"output"\s*:\s*\[/;
  }
});
function parseReasoningItem(item) {
  if (field(item, "type") !== "reasoning") {
    return void 0;
  }
  const id = field(item, "id");
  const encryptedContent = field(item, "encrypted_content");
  if (typeof id !== "string" || typeof encryptedContent !== "string") {
    return void 0;
  }
  return {
    type: "reasoning",
    id: normalizeResponsesInputId(id) ?? id,
    encrypted_content: encryptedContent,
    summary: []
  };
}
function parseSseData(text4) {
  try {
    return JSON.parse(text4);
  } catch {
    return void 0;
  }
}
var __classPrivateFieldGet9, __classPrivateFieldSet6, _EncryptedReasoningReplay_instances, _EncryptedReasoningReplay_byFollowingCallId, _EncryptedReasoningReplay_pendingReasoning, _EncryptedReasoningReplay_observeEvent, _EncryptedReasoningReplay_scanStream, EncryptedReasoningReplay;
var init_encrypted_reasoning_replay = __esm({
  "../agent-host/dist/agentAdapter/provider-responses/encrypted-reasoning-replay.js"() {
    "use strict";

    init_dist17();
    init_request_body();
    init_unknown_value();
    __classPrivateFieldGet9 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    __classPrivateFieldSet6 = function (receiver, state, value, kind, f2) {
      if (kind === "m") throw new TypeError("Private method is not writable");
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a setter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return kind === "a" ? f2.call(receiver, value) : f2 ? f2.value = value : state.set(receiver, value), value;
    };
    EncryptedReasoningReplay = class {
      constructor() {
        _EncryptedReasoningReplay_instances.add(this);
        _EncryptedReasoningReplay_byFollowingCallId.set(this, new Map());
        _EncryptedReasoningReplay_pendingReasoning.set(this, void 0);
      }
      rewriteRequestBody(body) {
        if (__classPrivateFieldGet9(this, _EncryptedReasoningReplay_byFollowingCallId, "f").size === 0) {
          return body;
        }
        const parsed = parseResponsesInput(body);
        if (parsed === void 0) {
          return body;
        }
        const {
          input
        } = parsed;
        const presentReasoningIds = new Set();
        for (const item of input) {
          const reasoning = parseReasoningItem(item);
          if (reasoning !== void 0) {
            presentReasoningIds.add(reasoning.id);
          }
        }
        const rewritten = [];
        let changed = false;
        for (const item of input) {
          if (field(item, "type") === "function_call") {
            const callId = field(item, "call_id");
            const reasoning = typeof callId === "string" ? __classPrivateFieldGet9(this, _EncryptedReasoningReplay_byFollowingCallId, "f").get(normalizeResponsesToolCallId(callId)) : void 0;
            if (reasoning !== void 0 && !presentReasoningIds.has(reasoning.id)) {
              rewritten.push(reasoning);
              presentReasoningIds.add(reasoning.id);
              changed = true;
            }
          }
          rewritten.push(item);
        }
        if (!changed) {
          return body;
        }
        return JSON.stringify({
          ...parsed.body,
          input: rewritten
        });
      }
      observeResponse(response) {
        const contentType = response.headers.get("content-type") ?? "";
        if (response.body === null || !contentType.includes("text/event-stream")) {
          return response;
        }
        const cloned = response.clone();
        if (cloned.body !== null) {
          void __classPrivateFieldGet9(this, _EncryptedReasoningReplay_instances, "m", _EncryptedReasoningReplay_scanStream).call(this, cloned.body).catch(() => {
            __classPrivateFieldGet9(this, _EncryptedReasoningReplay_byFollowingCallId, "f").clear();
            __classPrivateFieldSet6(this, _EncryptedReasoningReplay_pendingReasoning, void 0, "f");
          });
        }
        return response;
      }
    };
    _EncryptedReasoningReplay_byFollowingCallId = new WeakMap(), _EncryptedReasoningReplay_pendingReasoning = new WeakMap(), _EncryptedReasoningReplay_instances = new WeakSet(), _EncryptedReasoningReplay_observeEvent = function _EncryptedReasoningReplay_observeEvent2(payload) {
      if (field(payload, "type") !== "response.output_item.done") {
        return;
      }
      const item = field(payload, "item");
      const reasoning = parseReasoningItem(item);
      if (reasoning !== void 0) {
        __classPrivateFieldSet6(this, _EncryptedReasoningReplay_pendingReasoning, reasoning, "f");
        return;
      }
      if (field(item, "type") === "function_call") {
        const callId = field(item, "call_id");
        if (typeof callId === "string" && __classPrivateFieldGet9(this, _EncryptedReasoningReplay_pendingReasoning, "f") !== void 0) {
          __classPrivateFieldGet9(this, _EncryptedReasoningReplay_byFollowingCallId, "f").set(normalizeResponsesToolCallId(callId), __classPrivateFieldGet9(this, _EncryptedReasoningReplay_pendingReasoning, "f"));
          __classPrivateFieldSet6(this, _EncryptedReasoningReplay_pendingReasoning, void 0, "f");
        }
      }
    }, _EncryptedReasoningReplay_scanStream = async function _EncryptedReasoningReplay_scanStream2(stream3) {
      const reader = stream3.getReader();
      const decoder2 = new TextDecoder();
      let buffer = "";
      for (;;) {
        const {
          done,
          value
        } = await reader.read();
        if (done) {
          break;
        }
        buffer += decoder2.decode(value, {
          stream: true
        });
        for (;;) {
          const newline = buffer.indexOf("\n");
          if (newline === -1) {
            break;
          }
          const line = buffer.slice(0, newline).trim();
          buffer = buffer.slice(newline + 1);
          if (!line.startsWith("data: ")) {
            continue;
          }
          const payload = parseSseData(line.slice("data: ".length));
          if (payload !== void 0) {
            __classPrivateFieldGet9(this, _EncryptedReasoningReplay_instances, "m", _EncryptedReasoningReplay_observeEvent).call(this, payload);
          }
        }
      }
    };
  }
});
function withCompletenessGuard(model) {
  const guardedDoStream = async options2 => {
    const result = await model.doStream(options2);
    let sawErrorPart = false;
    let finishReason;
    let hasOpenReasoning = false;
    const guarded = result.stream.pipeThrough(new TransformStream({
      transform(part, controller) {
        if (part.type === "finish") {
          finishReason = part.finishReason;
        } else if (part.type === "error") {
          sawErrorPart = true;
        } else if (part.type === "reasoning") {
          hasOpenReasoning = true;
        } else if (part.type === "reasoning-signature") {
          if (!hasOpenReasoning) {
            controller.enqueue({
              type: "reasoning",
              textDelta: ""
            });
          }
          hasOpenReasoning = false;
        } else if (part.type === "redacted-reasoning") {
          hasOpenReasoning = false;
        }
        controller.enqueue(part);
      },
      flush() {
        if (sawErrorPart) {
          return;
        }
        if (finishReason === void 0 || INCOMPLETE_FINISH_REASONS.has(finishReason)) {
          throw new LocalIncompleteStreamError(finishReason);
        }
      }
    }));
    return {
      ...result,
      stream: guarded
    };
  };
  return delegateLanguageModelV1(model, {
    doStream: guardedDoStream
  });
}
var LocalIncompleteStreamError, INCOMPLETE_FINISH_REASONS;
var init_incomplete_stream = __esm({
  "../agent-host/dist/agentAdapter/provider-responses/incomplete-stream.js"() {
    "use strict";

    init_delegate_model();
    LocalIncompleteStreamError = class extends Error {
      constructor(finishReason) {
        super(`Provider stream ended without a terminal finish reason (finishReason=${finishReason ?? "none"}) \u2014 connection likely dropped mid-stream`);
        this.name = "LocalIncompleteStreamError";
        this.finishReason = finishReason;
      }
    };
    INCOMPLETE_FINISH_REASONS = new Set(["unknown"]);
  }
});
function withOutputLimitRecovery(model, options2) {
  let consecutiveCutOffs = 0;
  const guardedDoStream = async callOptions => {
    const result = await model.doStream(callOptions);
    let hasUsableOutput = false;
    let sawErrorPart = false;
    let finishReason;
    let outputTokens;
    const stream3 = result.stream.pipeThrough(new TransformStream({
      transform(part, controller) {
        switch (part.type) {
          case "text-delta":
            if (part.textDelta.trim().length > 0) {
              hasUsableOutput = true;
            }
            break;
          case "tool-call":
            hasUsableOutput = true;
            break;
          case "finish":
            finishReason = part.finishReason;
            outputTokens = Number.isFinite(part.usage.completionTokens) ? part.usage.completionTokens : void 0;
            break;
          case "error":
            sawErrorPart = true;
            break;
          default:
            break;
        }
        controller.enqueue(part);
      },
      flush() {
        if (sawErrorPart) {
          return;
        }
        if (finishReason !== "length" || hasUsableOutput) {
          consecutiveCutOffs = 0;
          return;
        }
        consecutiveCutOffs += 1;
        if (consecutiveCutOffs === 1) {
          throw new OutputTokensLimitExceededError(`Provider exceeded max output tokens: the gateway stopped the response at ${outputTokens ?? "its"} output tokens before any text or tool call`);
        }
        consecutiveCutOffs = 0;
        throw createOutputLimitTurnError({
          model: options2.model,
          maxOutputTokens: options2.maxOutputTokens,
          cutOffAt: outputTokens,
          requestId: options2.requestId
        });
      }
    }));
    return {
      ...result,
      stream: stream3
    };
  };
  return delegateLanguageModelV1(model, {
    doStream: guardedDoStream
  });
}
function formatTokens(count2) {
  return count2.toLocaleString("en-US");
}
function createOutputLimitTurnError(args) {
  const {
    model,
    maxOutputTokens,
    cutOffAt
  } = args;
  const configKey = `[model."${model.id}"]`;
  const stoppedAt = cutOffAt === void 0 ? "at its output limit" : `at ${formatTokens(cutOffAt)} output tokens`;
  let detail;
  if (maxOutputTokens === void 0) {
    detail = `Your gateway stopped ${model.displayName} ${stoppedAt}, before it wrote a reply or a tool call, and stopped the retry that asked for smaller steps too. No output limit is set for this model, so the gateway's default applied. Set max_completion_tokens for ${configKey} in your private inference config, or raise the gateway's default, then try again.`;
  } else if (cutOffAt !== void 0 && cutOffAt < maxOutputTokens) {
    detail = `Your gateway stopped ${model.displayName} ${stoppedAt}, before it wrote a reply or a tool call, although Cursor asked for up to ${formatTokens(maxOutputTokens)}. It stopped the retry that asked for smaller steps too. Raise this model's output token limit on the gateway, then try again.`;
  } else {
    detail = `${model.displayName} used all ${formatTokens(maxOutputTokens)} output tokens set for it before it wrote a reply or a tool call, and the retry that asked for smaller steps ran out too. Raise max_completion_tokens for ${configKey} in your private inference config, and the gateway's limit if it is lower, then try again.`;
  }
  return new NonRetriableError(`Private inference response cut off at the output limit twice (model ${model.id}, cut off at ${cutOffAt ?? "unknown"} output tokens, requested ${maxOutputTokens ?? "none"})`, {
    ...(args.requestId === void 0 ? {} : {
      requestId: args.requestId
    }),
    displayInfo: {
      title: "Response cut off at the output limit",
      detail,
      isRetryable: true
    }
  });
}
var init_output_limit = __esm({
  "../agent-host/dist/agentAdapter/provider-responses/output-limit.js"() {
    "use strict";

    init_dist9();
    init_dist17();
    init_delegate_model();
  }
});
function tokenCount(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 2147483647 ? value : void 0;
}
function headerCount(value) {
  return value !== null && /^\d{1,10}$/.test(value) ? tokenCount(Number(value)) : void 0;
}
function createResponsesUsageObserver(modelId, onUsage, signal) {
  const invocationId = crypto.randomUUID();
  const usage = new OpenAIResponsesUsage();
  let observedModelId = modelId;
  let headerUsage;
  let hasUsage = false;
  let providerStatus;
  let sawErrorPart = false;
  let finishReason;
  let finalized = false;
  let finalization;
  function onResponseEvent(event) {
    if (finalized) {
      return;
    }
    const response = field(event, "response");
    const responseModel = field(response, "model");
    if (typeof responseModel === "string" && responseModel.length > 0 && responseModel.length <= 512 && !/[\s\p{Cc}]/u.test(responseModel)) {
      observedModelId = responseModel;
    }
    const rawUsage = field(response, "usage");
    const inputTokens = tokenCount(field(rawUsage, "input_tokens"));
    const outputTokens = tokenCount(field(rawUsage, "output_tokens"));
    const inputDetails = field(rawUsage, "input_tokens_details");
    const cachedTokens = tokenCount(field(inputDetails, "cached_tokens"));
    const cacheWriteTokens = tokenCount(field(inputDetails, "cache_write_tokens"));
    const reasoningTokens = tokenCount(field(field(rawUsage, "output_tokens_details"), "reasoning_tokens"));
    if (inputTokens !== void 0) {
      usage.inputTokens = inputTokens;
      hasUsage = true;
    }
    if (outputTokens !== void 0) {
      usage.outputTokens = outputTokens;
      hasUsage = true;
    }
    if (cachedTokens !== void 0 || cacheWriteTokens !== void 0) {
      usage.inputTokensDetails ??= new OpenAIInputTokensDetails();
      if (cachedTokens !== void 0) {
        usage.inputTokensDetails.cachedTokens = cachedTokens;
      }
      if (cacheWriteTokens !== void 0) {
        usage.inputTokensDetails.cacheWriteTokens = cacheWriteTokens;
      }
      hasUsage = true;
    }
    if (reasoningTokens !== void 0) {
      usage.outputTokensDetails = new OpenAIOutputTokensDetails({
        reasoningTokens
      });
      hasUsage = true;
    }
    if (providerStatus === void 0) {
      const type2 = field(event, "type");
      if (type2 === "response.completed") {
        providerStatus = PrivateInferenceInvocationStatus.SUCCESS;
      } else if (type2 === "response.failed" || type2 === "error") {
        providerStatus = PrivateInferenceInvocationStatus.ERRORED;
      } else if (type2 === "response.cancelled") {
        providerStatus = PrivateInferenceInvocationStatus.ABORTED;
      } else if (type2 === "response.incomplete") {
        const reason = field(field(response, "incomplete_details"), "reason");
        if (reason == null || reason === "max_output_tokens" || reason === "content_filter") {
          providerStatus = PrivateInferenceInvocationStatus.SUCCESS;
        }
      }
    }
  }
  function observeHeaders(headers) {
    if (finalized) {
      return;
    }
    const promptTokens = headerCount(headers.get("fireworks-prompt-tokens"));
    const cachedPromptTokens = headerCount(headers.get("fireworks-cached-prompt-tokens"));
    if (promptTokens !== void 0 || cachedPromptTokens !== void 0) {
      headerUsage = new PrivateInferenceHeaderUsage({
        ...(promptTokens === void 0 ? {} : {
          promptTokens
        }),
        ...(cachedPromptTokens === void 0 ? {} : {
          cachedPromptTokens
        })
      });
    }
  }
  function finish(fallback3) {
    if (finalization !== void 0) {
      return finalization;
    }
    finalized = true;
    if (!hasUsage && headerUsage === void 0) {
      finalization = Promise.resolve();
      return finalization;
    }
    const observedAt = Date.now();
    Object.freeze(usage.inputTokensDetails);
    Object.freeze(usage.outputTokensDetails);
    Object.freeze(usage);
    Object.freeze(headerUsage);
    const report = Object.freeze({
      invocationId,
      modelId: observedModelId,
      get observedAt() {
        return new Date(observedAt);
      },
      status: providerStatus ?? (sawErrorPart ? PrivateInferenceInvocationStatus.ERRORED : fallback3),
      usage,
      ...(headerUsage === void 0 ? {} : {
        headerUsage
      })
    });
    finalization = Promise.resolve().then(() => onUsage(report)).catch(cause => {
      throw new ResponsesUsageRecordingError(report, cause);
    });
    return finalization;
  }
  function finishOnError(error3) {
    return finish(signal?.aborted === true || error3 instanceof Error && error3.name === "AbortError" ? PrivateInferenceInvocationStatus.ABORTED : PrivateInferenceInvocationStatus.ERRORED);
  }
  function observeStream(stream3) {
    const reader = stream3.getReader();
    let cancelled = false;
    return new ReadableStream({
      async pull(controller) {
        try {
          const next = await reader.read();
          if (cancelled) {
            return;
          }
          if (next.done) {
            await finish(finishReason !== void 0 && finishReason !== "unknown" && finishReason !== "error" ? PrivateInferenceInvocationStatus.SUCCESS : PrivateInferenceInvocationStatus.ERRORED);
            reader.releaseLock();
            controller.close();
            return;
          }
          if (next.value.type === "error") {
            sawErrorPart = true;
            await reader.cancel(next.value.error);
            await finishOnError(next.value.error);
            reader.releaseLock();
            controller.enqueue(next.value);
            controller.close();
            return;
          } else if (next.value.type === "finish") {
            finishReason = next.value.finishReason;
          }
          controller.enqueue(next.value);
        } catch (error3) {
          if (cancelled) {
            return;
          }
          let surfaced2 = error3;
          try {
            await finishOnError(error3);
          } catch (recordingError) {
            surfaced2 = recordingError;
          }
          reader.releaseLock();
          controller.error(surfaced2);
        }
      },
      async cancel(reason) {
        cancelled = true;
        try {
          await reader.cancel(reason);
        } finally {
          try {
            await finish(PrivateInferenceInvocationStatus.ABORTED);
          } finally {
            reader.releaseLock();
          }
        }
      }
    }, {
      highWaterMark: 0
    });
  }
  return {
    onResponseEvent,
    observeHeaders,
    observeStream,
    finishOnError
  };
}
var ResponsesUsageRecordingError;
var init_responses_usage_observer = __esm({
  "../agent-host/dist/agentAdapter/provider-responses/responses-usage-observer.js"() {
    "use strict";

    init_dist9();
    init_private_inference_pb();
    init_unknown_value();
    ResponsesUsageRecordingError = class extends NonRetriableError {
      constructor(usage, cause) {
        super("Failed to record private inference usage", {
          ...(cause instanceof Error ? {
            cause
          } : {})
        });
        this.usage = usage;
      }
    };
  }
});
function classifyCredentialError(error3) {
  if (error3 instanceof NonRetriableError) {
    return void 0;
  }
  for (const current of errorChain(error3)) {
    if (current instanceof LocalApiKeyHelperError) {
      return new NonRetriableError(current.message, {
        cause: error3,
        displayInfo: {
          title: "Private inference credential helper failed",
          detail: sentences(current.message, SIGN_IN_HINT),
          isRetryable: false
        }
      });
    }
    if (APICallError.isInstance(current) && current.statusCode !== void 0 && isCredentialRejectionStatus(current.statusCode)) {
      const host = hostOf(current.url);
      const excerpt = responseExcerpt(current.responseBody);
      return new NonRetriableError(`Private inference gateway rejected the credential (HTTP ${current.statusCode})`, {
        cause: error3,
        displayInfo: {
          title: "Inference gateway rejected the credential",
          detail: sentences(`The private inference gateway${host === void 0 ? "" : ` at ${host}`} returned HTTP ${current.statusCode}${excerpt === void 0 ? "" : `: ${excerpt}`}`, SIGN_IN_HINT),
          isRetryable: false
        }
      });
    }
  }
  return void 0;
}
function* errorChain(root) {
  const seen = new Set();
  const pending = [root];
  while (pending.length > 0) {
    const current = pending.shift();
    if (!(current instanceof Error) || seen.has(current)) {
      continue;
    }
    seen.add(current);
    yield current;
    pending.push(current.cause);
    if ("lastError" in current) {
      pending.push(current.lastError);
    }
    if ("errors" in current && Array.isArray(current.errors)) {
      pending.push(...current.errors);
    }
  }
}
function sentences(...parts) {
  return parts.map(part => part.trim()).filter(part => part.length > 0).map(part => /[.!?]$/u.test(part) ? part : `${part}.`).join(" ");
}
function hostOf(url2) {
  if (url2 === void 0) {
    return void 0;
  }
  try {
    return new URL(url2).host;
  } catch {
    return void 0;
  }
}
function responseExcerpt(body) {
  const trimmed = body?.trim();
  if (!trimmed) {
    return void 0;
  }
  return redactPotentialSecrets(trimmed).replace(/\s+/gu, " ").slice(0, RESPONSE_BODY_EXCERPT_CHARS);
}
var RESPONSE_BODY_EXCERPT_CHARS, SIGN_IN_HINT;
var init_credential_errors = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/credential-errors.js"() {
    "use strict";

    init_dist9();
    init_dist16();
    init_helper_subprocess_output();
    init_api_key_helper();
    init_helper_authorized_fetch();
    RESPONSE_BODY_EXCERPT_CHARS = 300;
    SIGN_IN_HINT = "Re-run your credential helper's sign-in step (for example your SSO login), then send the message again.";
  }
});
function finiteNumber3(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}
function withSanitizedUsage(promptSession, contextWindow) {
  return {
    getExecutor(state) {
      return createLocalPromptExecutor(promptSession.getExecutor(state), contextWindow);
    },
    getModelId() {
      return promptSession.getModelId();
    }
  };
}
function createLocalPromptExecutor(executor, contextWindow) {
  return new class SanitizedUsageMiddleware extends BaseMiddleware {
    stream(...args) {
      const [ctx, invocationId, tools, options2] = args;
      const result = super.stream(ctx, invocationId, tools, options2);
      const streamError = createStreamErrorState();
      const response = Promise.race([result.response.catch(error3 => {
        throw classifyLocalProviderError(toError3(error3));
      }), streamError.promise.then(error3 => {
        throw error3;
      })]);
      const resolvedInvocationId = Promise.race([result.invocationId, streamError.promise.then(() => invocationId ?? crypto.randomUUID())]);
      logUnreadRejection(ctx ?? createContext(), response, "response");
      logUnreadRejection(ctx ?? createContext(), resolvedInvocationId, "invocationId");
      return {
        ...result,
        fullStream: throwOnStreamErrors(result.fullStream, streamError.report),
        response,
        usage: Promise.race([result.usage, streamError.promise.then(() => ({
          promptTokens: 0,
          completionTokens: 0,
          totalTokens: 0
        }))]).then(usage => {
          const promptTokens = finiteNumber3(usage.promptTokens);
          const completionTokens = finiteNumber3(usage.completionTokens);
          return {
            ...usage,
            promptTokens,
            completionTokens,
            totalTokens: finiteNumber3(usage.totalTokens) || promptTokens + completionTokens
          };
        }).catch(() => {
          return {
            promptTokens: 0,
            completionTokens: 0,
            totalTokens: 0
          };
        }),
        extendedUsage: Promise.all([Promise.race([result.extendedUsage, streamError.promise.then(() => ({
          inputTokens: 0,
          outputTokens: 0,
          cacheReadTokens: 0,
          cacheWriteTokens: 0,
          maxTokens: 0
        }))]), Promise.race([result.providerMetadata.catch(error3 => {
          logger147.debug(ctx ?? createContext(), "Provider metadata unavailable", {
            error: String(error3)
          });
          return void 0;
        }), streamError.promise.then(() => void 0)])]).then(([usage, providerMetadata]) => {
          const cachedPromptTokens = providerMetadata?.openai?.cachedPromptTokens;
          return {
            inputTokens: finiteNumber3(usage.inputTokens),
            outputTokens: finiteNumber3(usage.outputTokens),
            cacheReadTokens: typeof cachedPromptTokens === "number" && Number.isFinite(cachedPromptTokens) ? cachedPromptTokens : finiteNumber3(usage.cacheReadTokens),
            cacheWriteTokens: finiteNumber3(usage.cacheWriteTokens),
            maxTokens: contextWindow ?? finiteNumber3(usage.maxTokens)
          };
        }).catch(() => {
          return {
            inputTokens: 0,
            outputTokens: 0,
            cacheReadTokens: 0,
            cacheWriteTokens: 0,
            maxTokens: contextWindow ?? 0
          };
        }),
        invocationId: resolvedInvocationId
      };
    }
  }(executor);
}
function logUnreadRejection(ctx, promise, result) {
  void promise.catch(error3 => {
    logger147.debug(ctx, "Model call result rejected", {
      result,
      error: String(error3)
    });
  });
}
async function* throwOnStreamErrors(fullStream, reportStreamError) {
  try {
    for await (const part of fullStream) {
      if (part !== null && typeof part === "object" && "type" in part && part.type === "error") {
        throw streamPartError(part);
      }
      yield part;
    }
  } catch (error3) {
    const classified = classifyLocalProviderError(toError3(error3));
    reportStreamError(classified);
    throw classified;
  }
}
function createStreamErrorState() {
  let report = () => {};
  const promise = new Promise(resolve31 => {
    report = resolve31;
  });
  return {
    promise,
    report
  };
}
function streamPartError(part) {
  if (!("error" in part)) {
    return new Error("Local agent stream error");
  }
  const error3 = part.error;
  if (error3 instanceof Error) {
    return error3;
  }
  if (error3 !== null && typeof error3 === "object" && "message" in error3 && typeof error3.message === "string") {
    return new Error(error3.message);
  }
  return new Error(typeof error3 === "string" ? error3 : "Local agent stream error");
}
function toError3(error3) {
  return error3 instanceof Error ? error3 : new Error(String(error3));
}
function classifyLocalProviderError(error3) {
  if (error3 instanceof InputTokenLimitError) {
    return error3;
  }
  const credentialError = classifyCredentialError(error3);
  if (credentialError !== void 0) {
    return credentialError;
  }
  if (!isContextWindowOverflowError(error3)) {
    return error3;
  }
  const classified = new InputTokenLimitError(error3.message);
  classified.cause = error3;
  return classified;
}
function isContextWindowOverflowError(error3) {
  let current = error3;
  while (current instanceof Error) {
    if (isInputTokenLimitErrorMessage(current.message)) {
      return true;
    }
    if (APICallError.isInstance(current)) {
      if (current.statusCode === 413) {
        return true;
      }
      if (typeof current.responseBody === "string" && isInputTokenLimitErrorMessage(current.responseBody)) {
        return true;
      }
    }
    current = current.cause;
  }
  return false;
}
var logger147;
var init_sanitized_usage = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/sanitized-usage.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_dist16();
    init_credential_errors();
    logger147 = createLogger("@anysphere/agent-host:provider-runtime");
  }
});
function createStrictToolOutputLatch() {
  const strict = new Set();
  const key = ({
    baseUrl,
    modelId
  }) => `${baseUrl} ${modelId}`;
  return {
    isStrict: route => strict.has(key(route)),
    markStrict: route => {
      strict.add(key(route));
    }
  };
}
function createToolOutputFallbackFetch(baseFetch, route, latch) {
  return async (input, init) => {
    const body = init?.body;
    if (typeof body !== "string" || !hasArrayFunctionCallOutput(body)) {
      return baseFetch(input, init);
    }
    let imageNote;
    if (!route.vision) {
      imageNote = NON_VISION_TOOL_IMAGE_NOTE;
    } else if (latch.isStrict(route)) {
      imageNote = OMITTED_TOOL_IMAGE_NOTE;
    }
    if (imageNote !== void 0) {
      return baseFetch(input, {
        ...init,
        body: flattenFunctionCallOutputs(body, {
          imageNote
        })
      });
    }
    const response = await baseFetch(input, init);
    if (!(await rejectsArrayOutput(response))) {
      return response;
    }
    void response.body?.cancel().catch(cause => {
      void cause;
    });
    const retried = await baseFetch(input, {
      ...init,
      body: flattenFunctionCallOutputs(body, {
        imageNote: OMITTED_TOOL_IMAGE_NOTE
      })
    });
    if (retried.ok) {
      latch.markStrict(route);
    }
    return retried;
  };
}
async function rejectsArrayOutput(response) {
  if (!REJECTION_STATUSES.has(response.status)) {
    return false;
  }
  const text4 = await response.clone().text().catch(() => "");
  return /function_call_output|\boutput\b/.test(text4);
}
var OMITTED_TOOL_IMAGE_NOTE, NON_VISION_TOOL_IMAGE_NOTE, REJECTION_STATUSES;
var init_tool_output_fallback = __esm({
  "../agent-host/dist/agentAdapter/provider-responses/tool-output-fallback.js"() {
    "use strict";

    init_request_body();
    OMITTED_TOOL_IMAGE_NOTE = "[image omitted: this gateway accepts text tool results only]";
    NON_VISION_TOOL_IMAGE_NOTE = "[image omitted: this model is not configured for image input; set vision = true on its private-inference.toml entry if it accepts images]";
    REJECTION_STATUSES = new Set([400, 422]);
  }
});