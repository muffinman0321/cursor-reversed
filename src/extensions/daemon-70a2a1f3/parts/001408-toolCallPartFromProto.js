function toolCallPartFromProto(tc, keepRawToolCallArgs) {
  return {
    type: "tool-call",
    toolCallId: tc.toolCallId,
    toolName: tc.toolName,
    args: toolCallArgsFromProto(tc),
    ...(keepRawToolCallArgs && tc.rawToolCallArgs !== void 0 ? {
      providerOptions: {
        cursor: {
          rawToolCallArgs: tc.rawToolCallArgs
        }
      }
    } : {})
  };
}
function assistantContentFromProto(msg, text4, {
  keepRawToolCallArgs,
  onSchemaSkew
}) {
  const reasoningParts = msg.reasoningParts.map(reasoningPartFromProto);
  const toolCallParts = msg.toolCalls.map(tc => toolCallPartFromProto(tc, keepRawToolCallArgs));
  const textParts = textPartsForAssistantPartOrder(msg, text4, onSchemaSkew);
  if (textParts === void 0) {
    return [...reasoningParts, ...(text4 !== void 0 && text4.length > 0 ? [{
      type: "text",
      text: text4
    }] : []), ...toolCallParts];
  }
  let reasoningIndex = 0;
  let textIndex = 0;
  let toolCallIndex = 0;
  return msg.assistantPartOrder.map(kind => {
    switch (kind) {
      case InferenceAssistantPartKind.REASONING:
        return reasoningParts[reasoningIndex++];
      case InferenceAssistantPartKind.TEXT:
        return {
          type: "text",
          text: textParts[textIndex++]
        };
      default:
        return toolCallParts[toolCallIndex++];
    }
  });
}
function roleToProto(role) {
  switch (role) {
    case "user":
      return InferenceMessageRole.USER;
    case "assistant":
      return InferenceMessageRole.ASSISTANT;
    case "tool":
      return InferenceMessageRole.TOOL;
    case "system":
      return InferenceMessageRole.SYSTEM;
    default:
      return InferenceMessageRole.UNSPECIFIED;
  }
}
function cursorOptionsToProto(cursor) {
  if (!cursor || typeof cursor !== "object") {
    return void 0;
  }
  const protoCursor = new InferenceCursorOptions();
  let hasOptions = false;
  if (typeof cursor.imageDescription === "string" && cursor.imageDescription.length > 0) {
    protoCursor.imageDescription = wellFormed(cursor.imageDescription);
    hasOptions = true;
  }
  if (cursor.imageDescriptions !== null && typeof cursor.imageDescriptions === "object") {
    for (const [key, value] of Object.entries(cursor.imageDescriptions)) {
      const index = Number(key);
      if (Number.isInteger(index) && index >= 0 && typeof value === "string" && value.length > 0) {
        protoCursor.imageDescriptions[index] = wellFormed(value);
        hasOptions = true;
      }
    }
  }
  if (typeof cursor.imageContentSha256 === "string" && cursor.imageContentSha256.length > 0) {
    protoCursor.imageContentSha256 = wellFormed(cursor.imageContentSha256);
    hasOptions = true;
  }
  return hasOptions ? protoCursor : void 0;
}
function providerOptionsToProto(options2) {
  if (!options2 || typeof options2 !== "object") {
    return void 0;
  }
  const opts = options2;
  const protoOptions = new InferenceProviderOptions();
  let hasOptions = false;
  if (opts.anthropic?.cacheControl) {
    const anthropicOptions = new InferenceAnthropicOptions();
    const cacheControl = new InferenceCacheControl();
    cacheControl.type = wellFormed(opts.anthropic.cacheControl.type);
    anthropicOptions.cacheControl = cacheControl;
    protoOptions.anthropic = anthropicOptions;
    hasOptions = true;
  }
  const cursorOptions = cursorOptionsToProto(opts.cursor);
  if (cursorOptions !== void 0) {
    protoOptions.cursor = cursorOptions;
    hasOptions = true;
  }
  return hasOptions ? protoOptions : void 0;
}
function imageBytesToDataUrl(bytes, mimeType) {
  const mime2 = typeof mimeType === "string" && mimeType.trim() !== "" ? wellFormed(mimeType) : DEFAULT_IMAGE_MIME_TYPE2;
  return `data:${mime2};base64,${Buffer.from(bytes).toString("base64")}`;
}
function userContentPartToProto(part) {
  const protoPart = new InferenceContentPart();
  if (part.type === "text") {
    const textPart = new InferenceTextPart();
    textPart.text = wellFormed(part.text);
    textPart.providerOptions = providerOptionsToProto(part.providerOptions);
    protoPart.part = {
      case: "text",
      value: textPart
    };
  } else if (part.type === "image") {
    const imagePart = new InferenceImagePart();
    const image2 = part.image;
    if (typeof image2 === "string") {
      imagePart.data = wellFormed(image2);
    } else if (image2 instanceof URL) {
      imagePart.data = image2.toString();
    } else if (image2 instanceof Uint8Array) {
      imagePart.data = imageBytesToDataUrl(image2, part.mimeType);
    } else if (image2 instanceof ArrayBuffer) {
      imagePart.data = imageBytesToDataUrl(new Uint8Array(image2), part.mimeType);
    }
    imagePart.mimeType = wellFormed(part.mimeType);
    imagePart.providerOptions = providerOptionsToProto(part.providerOptions);
    protoPart.part = {
      case: "image",
      value: imagePart
    };
  } else if (part.type === "file") {
    const textPart = new InferenceTextPart();
    textPart.text = wellFormed(`[File: ${part.name ?? "unnamed"}]`);
    protoPart.part = {
      case: "text",
      value: textPart
    };
  } else {
    const textPart = new InferenceTextPart();
    textPart.text = "";
    protoPart.part = {
      case: "text",
      value: textPart
    };
  }
  return protoPart;
}
function toolResultExperimentalContentToProto(content) {
  return content.map(item => {
    const protoPart = new InferenceContentPart();
    if (item.type === "image") {
      protoPart.part = {
        case: "image",
        value: new InferenceImagePart({
          data: wellFormed(item.data),
          mimeType: wellFormed(item.mimeType)
        })
      };
    } else {
      protoPart.part = {
        case: "text",
        value: new InferenceTextPart({
          text: wellFormed(item.text)
        })
      };
    }
    return protoPart;
  });
}
function agentToolToProto(tool) {
  const protoTool = new InferenceAgentTool();
  protoTool.name = tool.name;
  protoTool.description = tool.description;
  protoTool.parameters = Struct.fromJsonString(JSON.stringify(tool.parameters));
  if (tool.customToolFormat) {
    const customFormat = new InferenceCustomToolFormat();
    customFormat.type = tool.customToolFormat.type;
    customFormat.definition = tool.customToolFormat.definition;
    customFormat.syntax = tool.customToolFormat.syntax;
    protoTool.customToolFormat = customFormat;
  }
  return protoTool;
}
function namedProviderDefinedToolToProto(tool) {
  const protoTool = new InferenceNamedProviderDefinedTool();
  protoTool.name = tool.name;
  protoTool.id = tool.id;
  protoTool.type = tool.type;
  if (tool.options) {
    protoTool.options = Struct.fromJson(tool.options);
  }
  return protoTool;
}
function protoStreamErrorToError(protoError) {
  if (protoError.errorType === InferenceStreamErrorType.INPUT_TOKEN_LIMIT || protoError.isInputTokenLimitError) {
    return new InputTokenLimitError(protoError.message);
  }
  if (protoError.errorType === InferenceStreamErrorType.OUTPUT_TOKEN_LIMIT || protoError.isOutputTokenLimitError) {
    return new OutputTokensLimitExceededError(protoError.message);
  }
  return classifyTokenLimitErrorFromMessage(protoError.message) ?? new Error(protoError.message);
}
function buildStreamRequest(options2) {
  const {
    messages,
    requestedModel,
    tools,
    providerDefinedTools,
    modelConfig,
    invocationId,
    conversationId,
    conversationGroupId,
    automationId,
    originatingFlow,
    routingReason,
    parentRequestId,
    rootParentRequestId,
    parentAgentToolCallId,
    subagentType,
    turnUnitId,
    turnUnitType,
    compactionEpoch,
    summarizedMessageCount,
    isSimulatedMsg,
    simulatedMsgReason,
    inferenceReason,
    acceptedUnadvertisedToolNames
  } = options2;
  const request3 = new InferenceStreamRequest();
  request3.messages = messages.map(coreMessageToProto);
  request3.tools = (tools ?? []).map(agentToolToProto);
  request3.providerDefinedTools = (providerDefinedTools ?? []).map(namedProviderDefinedToolToProto);
  request3.acceptedUnadvertisedToolNames = [...(acceptedUnadvertisedToolNames ?? [])];
  request3.requestedModel = new InferenceRequestedModel({
    modelId: requestedModel.modelId,
    maxMode: requestedModel.maxMode,
    parameters: requestedModel.parameters.map(parameter => new InferenceModelParameterValue({
      id: parameter.id,
      value: parameter.value
    })),
    builtInModel: requestedModel.builtInModel
  });
  if (invocationId) {
    request3.invocationId = invocationId;
  }
  if (conversationId) {
    request3.conversationId = conversationId;
  }
  if (conversationGroupId) {
    request3.conversationGroupId = conversationGroupId;
  }
  if (automationId) {
    request3.automationId = automationId;
  }
  if (originatingFlow) {
    request3.originatingFlow = originatingFlow;
  }
  if (routingReason) {
    request3.routingReason = routingReason;
  }
  if (parentRequestId) {
    request3.parentRequestId = parentRequestId;
  }
  if (rootParentRequestId) {
    request3.rootParentRequestId = rootParentRequestId;
  }
  if (parentAgentToolCallId) {
    request3.parentAgentToolCallId = parentAgentToolCallId;
  }
  if (subagentType) {
    request3.subagentType = subagentType;
  }
  if (turnUnitId) {
    request3.turnUnitId = turnUnitId;
  }
  if (turnUnitType) {
    request3.turnUnitType = turnUnitType;
  }
  if (compactionEpoch !== void 0) {
    request3.compactionEpoch = compactionEpoch;
  }
  if (summarizedMessageCount !== void 0) {
    request3.summarizedMessageCount = summarizedMessageCount;
  }
  if (isSimulatedMsg !== void 0) {
    request3.isSimulatedMsg = isSimulatedMsg;
  }
  if (simulatedMsgReason !== void 0) {
    request3.simulatedMsgReason = simulatedMsgReason;
  }
  if (inferenceReason) {
    request3.inferenceReason = inferenceReason;
  }
  if (modelConfig) {
    const config2 = new InferenceModelConfig();
    config2.maxTokens = modelConfig.maxTokens;
    config2.temperature = modelConfig.temperature;
    config2.topP = modelConfig.topP;
    config2.stopSequences = modelConfig.stopSequences ?? [];
    config2.topK = modelConfig.topK;
    if (modelConfig.chatTemplateKwargs !== void 0) {
      config2.chatTemplateKwargs = Struct.fromJson(modelConfig.chatTemplateKwargs);
    }
    config2.continueFinalMessage = modelConfig.continueFinalMessage;
    request3.modelConfig = config2;
  }
  return request3;
}
var UNPAIRED_SURROGATE_ESCAPE, ASSISTANT_PART_KIND_RANK, DEFAULT_IMAGE_MIME_TYPE2;
var init_converters = __esm({
  "../chat-inference-proto/dist/converters.js"() {
    "use strict";

    init_dist17();
    init_inference_pb();
    init_esm2();
    init_cursorModelProviderOptions();
    UNPAIRED_SURROGATE_ESCAPE = /\\ud[89a-f]/;
    ASSISTANT_PART_KIND_RANK = new Map([[InferenceAssistantPartKind.REASONING, 0], [InferenceAssistantPartKind.TEXT, 1], [InferenceAssistantPartKind.TOOL_CALL, 2]]);
    DEFAULT_IMAGE_MIME_TYPE2 = "image/png";
  }
});
function preventUnhandledRejection(promise) {
  void promise.catch(() => {});
}
function stampImageDescriptionsOnMessage(message, entries) {
  if (!Array.isArray(message.content)) {
    return void 0;
  }
  if (message.role === "user") {
    const updatedContent = [...message.content];
    let updatedAny = false;
    for (const entry of entries) {
      if (entry.expContentIndex !== void 0) {
        continue;
      }
      const part = updatedContent[entry.partIndex];
      if (part === void 0 || part.type !== "image") {
        continue;
      }
      updatedContent[entry.partIndex] = {
        ...part,
        providerOptions: {
          ...part.providerOptions,
          cursor: {
            ...part.providerOptions?.cursor,
            imageDescription: entry.description
          }
        }
      };
      updatedAny = true;
    }
    return updatedAny ? {
      ...message,
      content: updatedContent
    } : void 0;
  }
  if (message.role === "tool") {
    const updatedContent = [...message.content];
    let updatedAny = false;
    for (const entry of entries) {
      if (entry.expContentIndex === void 0) {
        continue;
      }
      const part = updatedContent[entry.partIndex];
      if (part === void 0 || part.type !== "tool-result" || !Array.isArray(part.experimental_content) || part.experimental_content[entry.expContentIndex]?.type !== "image") {
        continue;
      }
      const existingDescriptions = part.providerOptions?.cursor?.imageDescriptions ?? {};
      updatedContent[entry.partIndex] = {
        ...part,
        providerOptions: {
          ...part.providerOptions,
          cursor: {
            ...part.providerOptions?.cursor,
            imageDescriptions: {
              ...existingDescriptions,
              [entry.expContentIndex]: entry.description
            }
          }
        }
      };
      updatedAny = true;
    }
    return updatedAny ? {
      ...message,
      content: updatedContent
    } : void 0;
  }
  return void 0;
}
function withLineageTag(providerOptions, lineageTag) {
  if (lineageTag === void 0 || lineageTag.length === 0) {
    return providerOptions;
  }
  return {
    ...providerOptions,
    cursor: {
      ...providerOptions?.cursor,
      lineageTag
    }
  };
}
function withReasoningLineageTags(content, reasoningTags) {
  if (typeof content === "string") {
    return content;
  }
  let reasoningIndex = 0;
  return content.map(part => {
    if (part.type !== "reasoning" && part.type !== "redacted-reasoning") {
      return part;
    }
    const lineageTag = reasoningTags[reasoningIndex];
    reasoningIndex += 1;
    if (lineageTag === void 0 || lineageTag.length === 0) {
      return part;
    }
    return {
      ...part,
      providerOptions: {
        ...part.providerOptions,
        cursor: {
          ...part.providerOptions?.cursor,
          lineageTag
        }
      }
    };
  });
}
function createProtoSessionProvider(client, requestedModel, modelConfig, inferenceReason) {
  return new ProtoSessionProvider(client, requestedModel, modelConfig, inferenceReason);
}
var logger145, ProtoPromptBuilder, ProtoPromptExecutor, PreventUnhandledRejectionsMiddleware, ProtoPromptSession, ProtoSessionProvider;
var init_client5 = __esm({
  "../chat-inference-proto/dist/client.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_inference_pb();
    init_context_keys();
    init_routing_reason();
    init_turn_unit_keys();
    init_converters();
    logger145 = createLogger("@anysphere/chat-inference-proto:client");
    ProtoPromptBuilder = class extends BasePromptBuilder {
      replaceMessage(previous, next) {
        const index = this.messages.indexOf(previous);
        if (index === -1) {
          return false;
        }
        this.messages[index] = next;
        return true;
      }
    };
    ProtoPromptExecutor = class extends BasePromptExecutor {
      constructor(builder, client, requestedModel, modelConfig, inferenceReason) {
        super(builder);
        this.client = client;
        this.requestedModel = requestedModel;
        this.modelConfig = modelConfig;
        this.inferenceReason = inferenceReason;
        this.protoBuilder = builder;
      }
      applyImageDescriptions(requestMessages, info2) {
        const entriesByMessageIndex = new Map();
        for (const entry of info2.descriptions) {
          if (entry.description.length === 0) {
            continue;
          }
          const entries = entriesByMessageIndex.get(entry.messageIndex) ?? [];
          entries.push(entry);
          entriesByMessageIndex.set(entry.messageIndex, entries);
        }
        for (const [messageIndex, entries] of entriesByMessageIndex) {
          const original = requestMessages[messageIndex];
          if (original === void 0) {
            continue;
          }
          const updated = stampImageDescriptionsOnMessage(original, entries);
          if (updated === void 0) {
            continue;
          }
          this.replaceRequestMessage(requestMessages, messageIndex, updated);
        }
      }
      applyLineageTags(requestMessages, info2) {
        for (const {
          messageIndex,
          tag,
          reasoningTags
        } of info2.tags) {
          const original = requestMessages[messageIndex];
          if (original === void 0 || original.role === "system" || tag.length === 0) {
            continue;
          }
          const providerOptions = withLineageTag(original.providerOptions, tag);
          this.replaceRequestMessage(requestMessages, messageIndex, {
            ...original,
            ...(original.role === "assistant" && reasoningTags.length > 0 ? {
              content: withReasoningLineageTags(original.content, reasoningTags)
            } : {}),
            providerOptions
          });
        }
      }
      replaceRequestMessage(requestMessages, messageIndex, updated) {
        const original = requestMessages[messageIndex];
        if (original !== void 0 && this.protoBuilder.replaceMessage(original, updated)) {
          requestMessages[messageIndex] = updated;
        }
      }
      stream(ctx, invocationId, tools, options2) {
        const agentTools = [];
        const providerDefinedTools = [];
        for (const tool of tools ?? []) {
          if ("type" in tool && tool.type === "provider-defined") {
            providerDefinedTools.push(tool);
          } else {
            agentTools.push(tool);
          }
        }
        const effectiveModelConfig = options2?.maxTokens !== void 0 ? {
          ...this.modelConfig,
          maxTokens: options2.maxTokens
        } : this.modelConfig;
        const requestedModel = ctx.get(requestedModelKey) ?? this.requestedModel;
        const requestMessages = this.builder.getMessages();
        const simulatedFields = ctx.get(currentUserMessageSimulatedFieldsKey)?.();
        const request3 = buildStreamRequest({
          messages: requestMessages,
          requestedModel,
          tools: agentTools,
          providerDefinedTools,
          modelConfig: effectiveModelConfig,
          invocationId,
          conversationId: ctx.get(conversationIdKey2),
          conversationGroupId: ctx.get(conversationGroupIdKey2),
          automationId: ctx.get(automationIdKey),
          originatingFlow: ctx.get(originatingFlowKey),
          routingReason: ctx.get(callerRoutingReasonKey),
          parentRequestId: ctx.get(parentRequestIdKey2),
          rootParentRequestId: ctx.get(rootParentRequestIdKey2),
          parentAgentToolCallId: ctx.get(parentAgentToolCallIdKey2),
          subagentType: ctx.get(subagentTypeKey2),
          turnUnitId: ctx.get(turnUnitIdKey),
          turnUnitType: ctx.get(turnUnitTypeKey),
          compactionEpoch: ctx.get(compactionEpochKey)?.(),
          summarizedMessageCount: ctx.get(summarizedMessageCountKey)?.(),
          isSimulatedMsg: simulatedFields?.isSimulatedMsg,
          simulatedMsgReason: simulatedFields?.simulatedMsgReason,
          inferenceReason: this.inferenceReason,
          acceptedUnadvertisedToolNames: options2.acceptedUnadvertisedToolNames
        });
        const requestId = ctx.get(requestIdKey2);
        const headers = {};
        if (requestId) {
          headers["x-request-id"] = requestId;
        }
        try {
          const spanContext = getSpanContextData(ctx);
          if (spanContext !== void 0) {
            const traceparent = `00-${spanContext.traceId}-${spanContext.spanId}-${spanContext.traceFlags.toString(16).padStart(2, "0")}`;
            headers["traceparent"] = traceparent;
            headers["backend-traceparent"] = traceparent;
          }
        } catch {}
        const streamPromise = this.client.stream(request3, {
          signal: ctx.signal,
          headers
        });
        let resolveUsage;
        let rejectUsage;
        const usagePromise = new Promise((resolve31, reject2) => {
          resolveUsage = resolve31;
          rejectUsage = reject2;
        });
        preventUnhandledRejection(usagePromise);
        let resolveExtendedUsage;
        let rejectExtendedUsage;
        const extendedUsagePromise = new Promise((resolve31, reject2) => {
          resolveExtendedUsage = resolve31;
          rejectExtendedUsage = reject2;
        });
        preventUnhandledRejection(extendedUsagePromise);
        let resolveProviderMetadata;
        let rejectProviderMetadata;
        const providerMetadataPromise = new Promise((resolve31, reject2) => {
          resolveProviderMetadata = resolve31;
          rejectProviderMetadata = reject2;
        });
        preventUnhandledRejection(providerMetadataPromise);
        let resolveInvocationId;
        let rejectInvocationId;
        const invocationIdPromise = new Promise((resolve31, reject2) => {
          resolveInvocationId = resolve31;
          rejectInvocationId = reject2;
        });
        preventUnhandledRejection(invocationIdPromise);
        let resolveResponse;
        let rejectResponse;
        const responsePromise = new Promise((resolve31, reject2) => {
          resolveResponse = resolve31;
          rejectResponse = reject2;
        });
        preventUnhandledRejection(responsePromise);
        const fullStream = this.createFullStream(streamPromise, {
          resolveUsage,
          rejectUsage,
          resolveExtendedUsage,
          rejectExtendedUsage,
          resolveProviderMetadata,
          rejectProviderMetadata,
          resolveInvocationId,
          rejectInvocationId,
          resolveResponse,
          rejectResponse
        }, ctx, requestMessages);
        return {
          fullStream,
          usage: usagePromise,
          extendedUsage: extendedUsagePromise,
          providerMetadata: providerMetadataPromise,
          invocationId: invocationIdPromise,
          response: responsePromise
        };
      }
      async *createFullStream(streamPromise, resolvers, ctx, requestMessages) {
        let usageResolved = false;
        let extendedUsageResolved = false;
        let providerMetadataResolved = false;
        let invocationIdResolved = false;
        let responseResolved = false;
        let streamError;
        let finished2 = false;
        try {
          try {
            for await (const response of streamPromise) {
              const parts = this.protoResponseToStreamParts(response);
              if (response.response.case === "usage") {
                const usage = response.response.value;
                resolvers.resolveUsage({
                  promptTokens: usage.promptTokens,
                  completionTokens: usage.completionTokens,
                  totalTokens: usage.totalTokens ?? 0
                });
                usageResolved = true;
              } else if (response.response.case === "extendedUsage") {
                const extUsage = response.response.value;
                resolvers.resolveExtendedUsage({
                  inputTokens: extUsage.inputTokens,
                  outputTokens: extUsage.outputTokens,
                  cacheReadTokens: extUsage.cacheReadTokens,
                  cacheWriteTokens: extUsage.cacheWriteTokens,
                  reasoningTokens: extUsage.reasoningTokens,
                  maxTokens: extUsage.maxTokens
                });
                extendedUsageResolved = true;
              } else if (response.response.case === "providerMetadata") {
                const metadata = response.response.value.metadata?.toJson();
                resolvers.resolveProviderMetadata(metadata);
                providerMetadataResolved = true;
              } else if (response.response.case === "invocationId") {
                resolvers.resolveInvocationId(response.response.value.invocationId);
                invocationIdResolved = true;
              } else if (response.response.case === "responseInfo") {
                const info2 = response.response.value;
                resolvers.resolveResponse({
                  id: info2.id,
                  modelId: info2.model,
                  timestamp: new Date(Number(info2.createdAt)),
                  messages: this.protoMessagesToResponseMessages(ctx, info2),
                  error: info2.errorMessage ? classifyTokenLimitErrorFromMessage(info2.errorMessage) ?? new Error(info2.errorMessage) : void 0,
                  inferenceExtraData: info2.inferenceExtraData ? this.protoExtraDataToInferenceExtraData(info2.inferenceExtraData) : void 0,
                  supportsSelfSummary: info2.supportsSelfSummary,
                  earlyCompactionContextTokenThreshold: info2.earlyCompactionContextTokenThreshold,
                  selfSummaryFlavor: info2.selfSummaryFlavor
                });
                responseResolved = true;
              } else if (response.response.case === "error") {
                streamError = protoStreamErrorToError(response.response.value);
              } else if (response.response.case === "imageDescriptions") {
                this.applyImageDescriptions(requestMessages, response.response.value);
              } else if (response.response.case === "lineageTags") {
                this.applyLineageTags(requestMessages, response.response.value);
              }
              for (const part of parts) {
                yield part;
              }
            }
          } catch (error3) {
            streamError = error3 instanceof Error ? error3 : new Error(String(error3));
          }
          finished2 = true;
        } finally {
          if (finished2 || streamError !== void 0) {
            if (!usageResolved) {
              if (streamError) {
                resolvers.rejectUsage(streamError);
              } else {
                resolvers.resolveUsage({
                  promptTokens: 0,
                  completionTokens: 0,
                  totalTokens: 0
                });
              }
            }
            if (!extendedUsageResolved) {
              if (streamError) {
                resolvers.rejectExtendedUsage(streamError);
              } else {
                resolvers.resolveExtendedUsage({
                  inputTokens: 0,
                  outputTokens: 0,
                  cacheReadTokens: 0,
                  cacheWriteTokens: 0,
                  maxTokens: 0
                });
              }
            }
            if (!providerMetadataResolved) {
              if (streamError) {
                resolvers.rejectProviderMetadata(streamError);
              } else {
                resolvers.resolveProviderMetadata(void 0);
              }
            }
            if (!invocationIdResolved) {
              if (streamError) {
                resolvers.rejectInvocationId(streamError);
              } else {
                resolvers.resolveInvocationId(crypto.randomUUID());
              }
            }
            if (!responseResolved) {
              if (streamError) {
                resolvers.rejectResponse(streamError);
              } else {
                resolvers.resolveResponse({
                  id: "",
                  modelId: "",
                  timestamp: new Date(),
                  messages: []
                });
              }
            }
          }
        }
        if (streamError) {
          throw streamError;
        }
      }
      protoResponseToStreamParts(response) {
        const parts = [];
        switch (response.response.case) {
          case "textPart":
            {
              const textPart = response.response.value;
              if (textPart.isFinal) {
                parts.push({
                  type: "finish",
                  finishReason: "stop",
                  usage: {
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  }
                });
              } else {
                parts.push({
                  type: "text-delta",
                  textDelta: textPart.text
                });
              }
              break;
            }
          case "thinkingPart":
            {
              const thinkingPart = response.response.value;
              const cursor = {
                ...(thinkingPart.isAlreadySummarized === true ? {
                  isAlreadySummarizedThinking: true
                } : {}),
                ...(thinkingPart.modelName !== void 0 && thinkingPart.modelName.length > 0 ? {
                  modelName: thinkingPart.modelName
                } : {})
              };
              const providerOptions = Object.keys(cursor).length > 0 ? {
                providerOptions: {
                  cursor
                }
              } : {};
              if (thinkingPart.redactedData !== void 0) {
                parts.push({
                  type: "redacted-reasoning",
                  data: thinkingPart.redactedData,
                  ...providerOptions
                });
              } else if (thinkingPart.text.length > 0 || thinkingPart.signature === void 0) {
                parts.push({
                  type: "reasoning",
                  textDelta: thinkingPart.text,
                  ...providerOptions
                });
              }
              if (thinkingPart.signature !== void 0) {
                parts.push({
                  type: "reasoning-signature",
                  signature: thinkingPart.signature
                });
              }
              break;
            }
          case "toolCallPart":
            {
              const toolCallPart = response.response.value;
              if (toolCallPart.isComplete) {
                let args;
                try {
                  args = JSON.parse(toolCallPart.args);
                } catch {
                  args = {};
                }
                parts.push({
                  type: "tool-call",
                  toolCallId: toolCallPart.toolCallId,
                  toolName: toolCallPart.toolName,
                  args
                });
              } else if (toolCallPart.toolName) {
                parts.push({
                  type: "tool-call-streaming-start",
                  toolCallId: toolCallPart.toolCallId,
                  toolName: toolCallPart.toolName
                });
              } else {
                parts.push({
                  type: "tool-call-delta",
                  toolCallId: toolCallPart.toolCallId,
                  toolName: "",
                  argsTextDelta: toolCallPart.args
                });
              }
              break;
            }
          case "error":
            {
              parts.push({
                type: "error",
                error: protoStreamErrorToError(response.response.value)
              });
              break;
            }
          default:
            break;
        }
        return parts;
      }
      protoMessagesToResponseMessages(ctx, info2) {
        return info2.messages.map(msg => {
          const role = msg.role === InferenceMessageRole.ASSISTANT ? "assistant" : msg.role === InferenceMessageRole.TOOL ? "tool" : "assistant";
          if (role === "assistant") {
            const content = assistantContentFromProto(msg, msg.content, {
              keepRawToolCallArgs: false,
              onSchemaSkew: ({
                missingFields
              }) => logger145.warn(ctx, "Assistant response message decoded without fields of this schema", {
                missingFields: missingFields.join(","),
                responseId: info2.id,
                messageId: msg.id
              })
            });
            const providerOptions = withLineageTag(assistantProviderOptionsFromProto(msg), msg.lineageTag);
            return {
              id: msg.id,
              role: "assistant",
              content,
              ...(providerOptions !== void 0 ? {
                providerOptions
              } : {})
            };
          } else {
            const providerOptions = withLineageTag(void 0, msg.lineageTag);
            return {
              id: msg.id,
              role: "tool",
              ...(providerOptions !== void 0 ? {
                providerOptions
              } : {}),
              content: msg.toolResult ? msg.toolResult.parts.map(part => ({
                type: "tool-result",
                toolCallId: part.toolCallId,
                toolName: part.toolName,
                result: part.result?.toJson(),
                isError: part.isError || void 0
              })) : []
            };
          }
        });
      }
      protoExtraDataToInferenceExtraData(data) {
        return {
          tokenLogprobs: data.tokenLogprobs.length ? data.tokenLogprobs.map(lp => lp.values) : void 0,
          tokenIds: data.tokenIds.length ? data.tokenIds.map(ids => ids.values.map(Number)) : void 0,
          promptTokenIds: data.promptTokenIds.length ? data.promptTokenIds.map(ids => ids.values.map(Number)) : void 0,
          extraTokens: data.extraTokens.length ? data.extraTokens.map(ids => ids.values.map(Number)) : void 0,
          extraLogprobs: data.extraLogprobs.length ? data.extraLogprobs.map(lp => lp.values) : void 0,
          routingMatrix: data.routingMatrix.length ? data.routingMatrix.map(row => row.values.map(v2 => v2 === "" ? null : v2)) : void 0
        };
      }
    };
    PreventUnhandledRejectionsMiddleware = class extends BaseMiddleware {
      stream(...args) {
        const result = super.stream(...args);
        for (const promise of [result.response, result.usage, result.extendedUsage, result.providerMetadata, result.invocationId]) {
          preventUnhandledRejection(promise);
        }
        return result;
      }
    };
    ProtoPromptSession = class {
      constructor(client, requestedModel, middleware, modelConfig, inferenceReason) {
        this.client = client;
        this.requestedModel = requestedModel;
        this.middleware = middleware;
        this.modelConfig = modelConfig;
        this.inferenceReason = inferenceReason;
      }
      getExecutor(state) {
        const builder = new ProtoPromptBuilder(state);
        const executor = new ProtoPromptExecutor(builder, this.client, this.requestedModel, this.modelConfig, this.inferenceReason);
        return new PreventUnhandledRejectionsMiddleware(this.middleware ? this.middleware(executor) : executor);
      }
      getModelId() {
        return this.requestedModel.modelId;
      }
    };
    ProtoSessionProvider = class {
      constructor(client, requestedModel, modelConfig, inferenceReason) {
        this.client = client;
        this.requestedModel = requestedModel;
        this.modelConfig = modelConfig;
        this.inferenceReason = inferenceReason;
      }
      getSession(middleware) {
        return new ProtoPromptSession(this.client, this.requestedModel, middleware, this.modelConfig, this.inferenceReason);
      }
      getProviderName() {
        return "proto";
      }
      getModelId() {
        return this.requestedModel.modelId;
      }
      getThinkingDetails() {
        return void 0;
      }
    };
  }
});
var init_originating_flow = __esm({
  "../chat-inference-proto/dist/originating-flow.js"() {
    "use strict";
  }
});
var init_server2 = __esm({
  "../chat-inference-proto/dist/server.js"() {
    "use strict";

    init_converters();
  }
});
var init_dist36 = __esm({
  "../chat-inference-proto/dist/index.js"() {
    "use strict";

    init_client5();
    init_converters();
    init_cursorModelProviderOptions();
    init_originating_flow();
    init_routing_reason();
    init_server2();
  }
});
function withManagedInferenceContext(ctx, conversationId, requestId, requestedModel) {
  return ctx.with(requestIdKey2, requestId).with(conversationIdKey2, conversationId).with(requestedModelKey, requestedModel).with(invocationIdGeneratorKey, () => getInvocationIdFromRequestId(requestId));
}
var init_managed_inference_context = __esm({
  "../agent-host/dist/agentAdapter/local/managed-inference-context.js"() {
    "use strict";

    init_dist33();
    init_dist36();
  }
});
function composeManagedLocalPrepareAttemptContext(attachAttemptContext, metricTags2) {
  return (ctx, input) => {
    const attempt = toLocalLoopAttemptTelemetryInput(input);
    const next = withLocalLoopAttemptSpanAttributes(withManagedInferenceContext(ctx, input.runOptions.conversationId, input.attemptRequestId, input.requestedModel), attempt);
    const attached = attachAttemptContext === void 0 ? next : attachAttemptContext(next, attempt);
    return withLocalLoopAttemptLabels(attached, metricTags2);
  };
}