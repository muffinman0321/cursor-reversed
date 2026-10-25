var init_recent_user_message_ids = __esm({
  "../agent/dist/recent-user-message-ids.js"() {
    "use strict";

    RECENT_USER_MESSAGE_ID_INDEX_LIMIT = 64;
  }
});
function yieldToEventLoop() {
  return new Promise(resolve31 => {
    if (typeof setImmediate === "function") {
      setImmediate(resolve31);
    } else {
      setTimeout(resolve31, 0);
    }
  });
}
function countJsonValues(root, cap) {
  let count2 = 0;
  const pending = [root];
  while (pending.length > 0) {
    const value = pending.pop();
    count2++;
    if (count2 >= cap) return cap;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (count2 + pending.length >= cap) return cap;
        pending.push(item);
      }
    } else if (value !== null && typeof value === "object") {
      for (const key of Object.keys(value)) {
        if (count2 + pending.length >= cap) return cap;
        pending.push(value[key]);
      }
    }
  }
  return count2;
}
function encodeWithSplicedBinary(message, bytes, encode3) {
  let spliced = false;
  Object.defineProperty(message, "toBinary", {
    configurable: true,
    value: () => {
      spliced = true;
      return bytes;
    }
  });
  try {
    const encoded = encode3();
    return spliced ? encoded : void 0;
  } finally {
    Reflect.deleteProperty(message, "toBinary");
  }
}
function concatBytes(parts) {
  let length = 0;
  for (const part of parts) length += part.byteLength;
  const out = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.byteLength;
  }
  return out;
}
function isContainer(value) {
  return value !== null && typeof value === "object";
}
async function encodeNested(value, depth, options2, encodeAround) {
  if (Array.isArray(value)) {
    const bytes2 = await encodeList(value, depth + 1, options2);
    if (bytes2 === void 0) return void 0;
    const placeholder2 = new ListValue();
    const wrapped2 = new Value({
      kind: {
        case: "listValue",
        value: placeholder2
      }
    });
    return encodeWithSplicedBinary(placeholder2, bytes2, () => encodeAround(wrapped2));
  }
  const bytes = await encodeStruct(value, depth + 1, options2);
  if (bytes === void 0) return void 0;
  const placeholder = new Struct();
  const wrapped = new Value({
    kind: {
      case: "structValue",
      value: placeholder
    }
  });
  return encodeWithSplicedBinary(placeholder, bytes, () => encodeAround(wrapped));
}
async function encodeStruct(json2, depth, options2) {
  const parts = [];
  let batch = {};
  let batchValues = 0;
  const flush = async () => {
    if (batchValues === 0) return;
    parts.push(Struct.fromJson(batch).toBinary());
    batch = {};
    batchValues = 0;
    await options2.yieldToEventLoop();
  };
  for (const key of Object.keys(json2)) {
    const value = json2[key];
    const values = countJsonValues(value, options2.batchValues);
    if (values >= options2.batchValues && isContainer(value) && depth < MAX_STRUCT_BINARY_SPLIT_DEPTH && key !== "__proto__") {
      await flush();
      const entry = await encodeNested(value, depth, options2, wrapped => new Struct({
        fields: {
          [key]: wrapped
        }
      }).toBinary());
      if (entry === void 0) return void 0;
      parts.push(entry);
      await options2.yieldToEventLoop();
      continue;
    }
    if (batchValues + values > options2.batchValues) await flush();
    batch[key] = value;
    batchValues += values;
  }
  await flush();
  return concatBytes(parts);
}
async function encodeList(json2, depth, options2) {
  const parts = [];
  let batch = [];
  let batchValues = 0;
  const flush = async () => {
    if (batch.length === 0) return;
    parts.push(ListValue.fromJson(batch).toBinary());
    batch = [];
    batchValues = 0;
    await options2.yieldToEventLoop();
  };
  for (const value of json2) {
    const values = countJsonValues(value, options2.batchValues);
    if (values >= options2.batchValues && isContainer(value) && depth < MAX_STRUCT_BINARY_SPLIT_DEPTH) {
      await flush();
      const item = await encodeNested(value, depth, options2, wrapped => new ListValue({
        values: [wrapped]
      }).toBinary());
      if (item === void 0) return void 0;
      parts.push(item);
      await options2.yieldToEventLoop();
      continue;
    }
    if (batchValues + values > options2.batchValues) await flush();
    batch.push(value);
    batchValues += values;
  }
  await flush();
  return concatBytes(parts);
}
function encodeStructBinaryInChunks(json2, options2) {
  return encodeStruct(json2, 0, options2);
}
var STRUCT_BINARY_BATCH_VALUES, CHUNKED_STRUCT_BINARY_MIN_VALUES, MAX_STRUCT_BINARY_SPLIT_DEPTH;
var init_struct_binary_chunks = __esm({
  "../agent/dist/struct-binary-chunks.js"() {
    "use strict";

    init_esm2();
    STRUCT_BINARY_BATCH_VALUES = 5e3;
    CHUNKED_STRUCT_BINARY_MIN_VALUES = 1e4;
    MAX_STRUCT_BINARY_SPLIT_DEPTH = 8;
  }
});
function jsonReplacer2(_key, value) {
  if (value instanceof Uint8Array) {
    return {
      __type: "Uint8Array",
      hex: toHex(value)
    };
  }
  if (typeof value === "bigint") {
    return value.toString();
  }
  return value;
}
function jsonReviver2(_key, value) {
  if (value && typeof value === "object" && value.__type === "Uint8Array" && typeof value.hex === "string") {
    const v2 = value;
    return fromHex(v2.hex);
  }
  return value;
}
function decodeHex(hex) {
  const clean = hex.trim().toLowerCase();
  if (clean.length % 2 !== 0) throw new Error("Invalid hex string length");
  if (STRICT_HEX_RE.test(clean)) {
    try {
      const out = new Uint8Array(clean.length / 2);
      Buffer.from(out.buffer, out.byteOffset, out.byteLength).write(clean, "hex");
      return out;
    } catch {}
  }
  return fromHex(clean);
}
function isEncodedUint8Array(value) {
  return value !== null && typeof value === "object" && value.__type === "Uint8Array" && typeof value.hex === "string";
}
function reviveUint8ArraysInPlace(node) {
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) {
      node[i] = reviveUint8ArraysInPlace(node[i]);
    }
    return node;
  }
  if (node !== null && typeof node === "object") {
    const record3 = node;
    for (const key of Object.keys(record3)) {
      record3[key] = reviveUint8ArraysInPlace(record3[key]);
    }
    if (isEncodedUint8Array(node)) {
      return decodeHex(node.hex);
    }
    return node;
  }
  return node;
}
function parseWithUint8Arrays(json2) {
  const parsed = JSON.parse(json2);
  if (json2.includes(UINT8ARRAY_MARKER)) {
    return reviveUint8ArraysInPlace(parsed);
  }
  return parsed;
}
function parseCoreMessageJson(json2) {
  if (fastCoreMessageParseEnabled) {
    return parseWithUint8Arrays(json2);
  }
  return JSON.parse(json2, jsonReviver2);
}
function coreMessageJson(value) {
  return JSON.stringify(value, jsonReplacer2);
}
function createRedactedCoreMessageSerde(privacyMode) {
  return new RedactedCoreMessageSerde(privacyMode);
}
function createRedactedProtoSerde(protoType, toRedacted, fromRedacted, privacyMode) {
  return new RedactedProtoSerde(protoType, toRedacted, fromRedacted, privacyMode);
}
function splitLargeStructuredContent(step, minValues) {
  const message = step.message;
  if (message.case !== "toolCall") return void 0;
  const toolCall = message.value;
  if (toolCall.tool.case !== "mcpToolCall") return void 0;
  const mcpToolCall = toolCall.tool.value;
  const toolResult = mcpToolCall.result;
  if (toolResult === void 0 || toolResult.result.case !== "success") return void 0;
  const success = toolResult.result.value;
  const structuredContent = success.structuredContent;
  if (structuredContent === void 0 || countJsonValues(structuredContent, minValues) < minValues) {
    return void 0;
  }
  const rest = {
    ...step,
    message: {
      case: "toolCall",
      value: {
        ...toolCall,
        tool: {
          case: "mcpToolCall",
          value: {
            ...mcpToolCall,
            result: {
              ...toolResult,
              result: {
                case: "success",
                value: {
                  ...success,
                  structuredContent: void 0
                }
              }
            }
          }
        }
      }
    }
  };
  return {
    structuredContent,
    rest
  };
}
function mcpSuccessOf2(step) {
  const message = step.message;
  if (message.case !== "toolCall" || message.value.tool.case !== "mcpToolCall") return void 0;
  const result = message.value.tool.value.result?.result;
  return result?.case === "success" ? result.value : void 0;
}
function createRedactedConversationStepSerde(privacyMode, chunkedWrites) {
  if (chunkedWrites === void 0) {
    return new RedactedProtoSerde(ConversationStep, toRedactedConversationStep, fromRedactedConversationStep, privacyMode);
  }
  return new ChunkedConversationStepSerde(privacyMode, chunkedWrites.minValues);
}
var fastCoreMessageParseEnabled, UINT8ARRAY_MARKER, STRICT_HEX_RE, CoreMessageSerde2, coreMessageSerde2, RedactedCoreMessageSerde, RedactedProtoSerde, ChunkedConversationStepSerde, conversationTurnSerde, todoItemSerde2, agentConversationTurnStructureSerde, userMessageSerde2, conversationStepSerde2, conversationStateStructureSerde2, conversationTurnStructureSerde2, conversationSummarySerde2, conversationSummaryArchiveSerde, conversationPlanSerde, shellCommandSerde2, shellOutputSerde2, fileStateSerde;
var init_serde2 = __esm({
  "../agent/dist/serde.js"() {
    "use strict";

    init_dist5();
    init_agent_pb();
    init_todo_tool_pb();
    init_agent_v1();
    init_dist12();
    init_esm2();
    init_struct_binary_chunks();
    fastCoreMessageParseEnabled = false;
    UINT8ARRAY_MARKER = '"__type":"Uint8Array"';
    STRICT_HEX_RE = /^[0-9a-f]*$/;
    CoreMessageSerde2 = class {
      serialize(value) {
        return utf8Serde.serialize(coreMessageJson(value));
      }
      deserialize(blob) {
        const json2 = utf8Serde.deserialize(blob);
        return parseCoreMessageJson(json2);
      }
      getBlobType() {
        return {
          kind: "json"
        };
      }
    };
    coreMessageSerde2 = new CoreMessageSerde2();
    RedactedCoreMessageSerde = class {
      constructor(privacyMode) {
        this.privacyMode = privacyMode;
      }
      serialize(value) {
        const plainMessage = fromRedactedCoreMessage(value, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        return utf8Serde.serialize(coreMessageJson(plainMessage));
      }
      deserialize(blob) {
        const json2 = utf8Serde.deserialize(blob);
        const plainMessage = parseCoreMessageJson(json2);
        return toRedactedCoreMessage(plainMessage, this.privacyMode);
      }
      getBlobType() {
        return {
          kind: "json"
        };
      }
    };
    RedactedProtoSerde = class {
      constructor(protoType, toRedacted, fromRedacted, privacyMode) {
        this.protoType = protoType;
        this.toRedacted = toRedacted;
        this.fromRedacted = fromRedacted;
        this.privacyMode = privacyMode;
      }
      serialize(value) {
        const plainProto = this.fromRedacted(value, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        return plainProto.toBinary();
      }
      deserialize(blob) {
        const plainProto = this.protoType.fromBinary(blob);
        return this.toRedacted(plainProto, this.privacyMode);
      }
      getBlobType() {
        return {
          kind: "proto",
          typeName: this.protoType.typeName
        };
      }
    };
    ChunkedConversationStepSerde = class {
      constructor(privacyMode, minValues) {
        this.minValues = minValues;
        this.protoSerde = new RedactedProtoSerde(ConversationStep, toRedactedConversationStep, fromRedactedConversationStep, privacyMode);
      }
      serialize(value) {
        return this.protoSerde.serialize(value);
      }
      async serializeAsync(value) {
        const split = splitLargeStructuredContent(value, this.minValues);
        if (split === void 0) return this.serialize(value);
        const plainProto = fromRedactedConversationStep(split.rest, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        const success = mcpSuccessOf2(plainProto);
        if (success === void 0) return this.serialize(value);
        const placeholder = new Struct();
        success.structuredContent = placeholder;
        const structBytes = await encodeStructBinaryInChunks(split.structuredContent, {
          batchValues: STRUCT_BINARY_BATCH_VALUES,
          yieldToEventLoop
        });
        const spliced = structBytes === void 0 ? void 0 : encodeWithSplicedBinary(placeholder, structBytes, () => plainProto.toBinary());
        return spliced ?? this.serialize(value);
      }
      deserialize(blob) {
        return this.protoSerde.deserialize(blob);
      }
      getBlobType() {
        return this.protoSerde.getBlobType();
      }
    };
    conversationTurnSerde = new ProtoSerde(ConversationTurn);
    todoItemSerde2 = new ProtoSerde(TodoItem);
    agentConversationTurnStructureSerde = new ProtoSerde(AgentConversationTurnStructure);
    userMessageSerde2 = new ProtoSerde(UserMessage);
    conversationStepSerde2 = new ProtoSerde(ConversationStep);
    conversationStateStructureSerde2 = new ProtoSerde(ConversationStateStructure);
    conversationTurnStructureSerde2 = new ProtoSerde(ConversationTurnStructure);
    conversationSummarySerde2 = new ProtoSerde(ConversationSummary);
    conversationSummaryArchiveSerde = new ProtoSerde(ConversationSummaryArchive);
    conversationPlanSerde = new ProtoSerde(ConversationPlan);
    shellCommandSerde2 = new ProtoSerde(ShellCommand);
    shellOutputSerde2 = new ProtoSerde(ShellOutput);
    fileStateSerde = new ProtoSerde(FileState);
  }
});
function subagentDispatchStepFromToolCall(toolCall, stepIndex) {
  const toolCallId = toolCall.toolCallId;
  if (toolCallId === void 0 || toolCallId.length === 0) {
    return void 0;
  }
  const tool = toolCall.tool;
  switch (tool.case) {
    case "taskToolCall":
      {
        const result = tool.value.result?.result;
        return new SubagentDispatchStep({
          stepIndex,
          toolCallId,
          tool: SubagentDispatchTool.TASK,
          backgrounded: result?.case === "success" && result.value.isBackground === true
        });
      }
    case "createAgentToolCall":
      return new SubagentDispatchStep({
        stepIndex,
        toolCallId,
        tool: SubagentDispatchTool.CREATE_AGENT,
        backgrounded: tool.value.result?.result.case === "success"
      });
    case "sendToAgentToolCall":
      return new SubagentDispatchStep({
        stepIndex,
        toolCallId,
        tool: SubagentDispatchTool.SEND_TO_AGENT,
        backgrounded: tool.value.result?.result.case === "success"
      });
    default:
      return void 0;
  }
}
var init_subagent_dispatch_step = __esm({
  "../agent/dist/subagent-dispatch-step.js"() {
    "use strict";

    init_agent_pb();
  }
});
function normalizeNonEmptyString(value) {
  const normalized = value?.trim();
  return normalized !== void 0 && normalized.length > 0 ? normalized : void 0;
}
function subagentRunStatusFromCompletionStatus(status) {
  switch (status) {
    case BackgroundTaskStatus.SUCCESS:
      return SubagentRunStatus.SUCCESS;
    case BackgroundTaskStatus.ERROR:
      return SubagentRunStatus.ERROR;
    case BackgroundTaskStatus.ABORTED:
      return SubagentRunStatus.ABORTED;
    case BackgroundTaskStatus.UNSPECIFIED:
      return SubagentRunStatus.UNSPECIFIED;
    default:
      {
        const _exhaustive = status;
        return _exhaustive;
      }
  }
}
function isTerminalSubagentRunStatus(status) {
  switch (status) {
    case SubagentRunStatus.SUCCESS:
    case SubagentRunStatus.ERROR:
    case SubagentRunStatus.ABORTED:
      return true;
    case SubagentRunStatus.UNSPECIFIED:
    case SubagentRunStatus.RUNNING:
    case SubagentRunStatus.BACKGROUNDED:
      return false;
    default:
      {
        const _exhaustive = status;
        return _exhaustive;
      }
  }
}
function subagentRunParentToolCallId(completion) {
  if (completion.kind !== BackgroundTaskKind.SUBAGENT || completion.reason === BackgroundTaskCompletionReason.TASK_PROGRESS || completion.reason === BackgroundTaskCompletionReason.WORKER_MESSAGE) {
    return void 0;
  }
  return normalizeNonEmptyString(completion.toolCallId);
}
function subagentRunStateFromCompletion(args) {
  const {
    completion,
    existingRun,
    persistedSubagentState,
    omitDetail = false
  } = args;
  const parentToolCallId = subagentRunParentToolCallId(completion);
  if (parentToolCallId === void 0) {
    return void 0;
  }
  if (existingRun !== void 0 && isTerminalSubagentRunStatus(existingRun.status) && completion.completedAtMs !== void 0 && existingRun.completedTimestampMs !== void 0 && completion.completedAtMs < existingRun.completedTimestampMs) {
    return void 0;
  }
  const subagentId = normalizeNonEmptyString(completion.subagentId) ?? normalizeNonEmptyString(completion.taskId);
  const persistedEnvironment = persistedSubagentState?.environment !== void 0 && persistedSubagentState.environment !== SubagentExecutionEnvironment.UNSPECIFIED ? persistedSubagentState.environment : void 0;
  const existingEnvironment = existingRun?.environment !== void 0 && existingRun.environment !== SubagentExecutionEnvironment.UNSPECIFIED ? existingRun.environment : void 0;
  const completionReason = completion.reason !== BackgroundTaskCompletionReason.UNSPECIFIED ? completion.reason : existingRun?.completionReason;
  const status = completion.status !== BackgroundTaskStatus.UNSPECIFIED ? subagentRunStatusFromCompletionStatus(completion.status) : existingRun?.status ?? SubagentRunStatus.UNSPECIFIED;
  return new SubagentRunState({
    parentToolCallId,
    subagentId,
    environment: persistedEnvironment ?? existingEnvironment ?? SubagentExecutionEnvironment.UNSPECIFIED,
    status,
    title: normalizeNonEmptyString(completion.title) ?? existingRun?.title,
    detail: omitDetail ? void 0 : normalizeNonEmptyString(completion.detail) ?? existingRun?.detail,
    transcriptPath: normalizeNonEmptyString(persistedSubagentState?.cloudSubagent?.transcriptPath) ?? existingRun?.transcriptPath,
    outputPath: normalizeNonEmptyString(completion.outputPath) ?? existingRun?.outputPath,
    completedTimestampMs: completion.completedAtMs ?? existingRun?.completedTimestampMs ?? BigInt(Date.now()),
    completionReason
  });
}
var init_subagent_run_completion = __esm({
  "../agent/dist/subagent-run-completion.js"() {
    "use strict";

    init_agent_pb();
    init_subagents_pb();
  }
});
function createPromptReferenceIdFromMessageId(messageId) {
  const digest = (0, import_node_crypto28.createHash)("sha256").update(messageId).digest();
  let id = "";
  for (let i = 0; i < PROMPT_REFERENCE_ID_LENGTH; i++) {
    id += PROMPT_REFERENCE_ID_ALPHABET[digest[i] % PROMPT_REFERENCE_ID_ALPHABET_LENGTH];
  }
  return id;
}
function createPromptReferenceId(messageId) {
  const normalizedMessageId = messageId?.trim();
  if (normalizedMessageId !== void 0 && normalizedMessageId.length > 0) {
    return createPromptReferenceIdFromMessageId(normalizedMessageId);
  }
  let id = "";
  for (let i = 0; i < PROMPT_REFERENCE_ID_LENGTH; i++) {
    id += PROMPT_REFERENCE_ID_ALPHABET[(0, import_node_crypto28.randomInt)(0, PROMPT_REFERENCE_ID_ALPHABET_LENGTH)];
  }
  return id;
}
function isValidPromptReferenceId(id) {
  return PROMPT_REFERENCE_ID_PATTERN.test(id);
}
function renderUserMessageIdTag(id) {
  return `${USER_MESSAGE_ID_TAG_TEXT_PREFIX}${id}${USER_MESSAGE_ID_TAG_TEXT_SUFFIX}`;
}
function createToolCallReferenceId(toolCallId) {
  const normalizedToolCallId = toolCallId.trim();
  if (normalizedToolCallId.length === 0) {
    return "";
  }
  const separatorIndex = normalizedToolCallId.lastIndexOf("_");
  if (separatorIndex < 0) {
    return normalizedToolCallId;
  }
  const suffix = normalizedToolCallId.slice(separatorIndex + 1);
  if (suffix.length >= PROMPT_REFERENCE_ID_LENGTH) {
    const candidate = suffix.slice(0, PROMPT_REFERENCE_ID_LENGTH);
    if (isValidPromptReferenceId(candidate)) {
      return candidate;
    }
  }
  return normalizedToolCallId;
}
function renderToolCallIdTag(id) {
  return `${TOOL_CALL_ID_TAG_TEXT_PREFIX}${id}${TOOL_CALL_ID_TAG_TEXT_SUFFIX}`;
}
function parseLeadingUserMessageIdTag(text4) {
  const match2 = LEADING_USER_MESSAGE_ID_TAG_PATTERN.exec(text4) ?? LEADING_USER_MESSAGE_ID_TAG_LEGACY_PATTERN.exec(text4);
  if (match2 === null) {
    return void 0;
  }
  return {
    id: match2[1],
    strippedText: text4.slice(match2[0].length)
  };
}
var import_node_crypto28, PROMPT_REFERENCE_ID_LENGTH, PROMPT_REFERENCE_ID_ALPHABET, PROMPT_REFERENCE_ID_ALPHABET_LENGTH, PROMPT_REFERENCE_ID_REGEX_SOURCE, USER_MESSAGE_ID_TAG_TEXT_PREFIX, USER_MESSAGE_ID_TAG_TEXT_SUFFIX, TOOL_CALL_ID_TAG_TEXT_PREFIX, TOOL_CALL_ID_TAG_TEXT_SUFFIX, PROMPT_REFERENCE_ID_PATTERN, LEADING_USER_MESSAGE_ID_TAG_PATTERN, LEADING_USER_MESSAGE_ID_TAG_LEGACY_PATTERN;
var init_prompt_reference_contract = __esm({
  "../agent/dist/tools/prompt-reference-contract.js"() {
    "use strict";

    import_node_crypto28 = require("node:crypto");
    PROMPT_REFERENCE_ID_LENGTH = 7;
    PROMPT_REFERENCE_ID_ALPHABET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    PROMPT_REFERENCE_ID_ALPHABET_LENGTH = PROMPT_REFERENCE_ID_ALPHABET.length;
    PROMPT_REFERENCE_ID_REGEX_SOURCE = `[A-Za-z0-9]{${PROMPT_REFERENCE_ID_LENGTH}}`;
    USER_MESSAGE_ID_TAG_TEXT_PREFIX = "<user_message_id>";
    USER_MESSAGE_ID_TAG_TEXT_SUFFIX = "</user_message_id>";
    TOOL_CALL_ID_TAG_TEXT_PREFIX = "<tool_call_id>";
    TOOL_CALL_ID_TAG_TEXT_SUFFIX = "</tool_call_id>";
    PROMPT_REFERENCE_ID_PATTERN = new RegExp(`^${PROMPT_REFERENCE_ID_REGEX_SOURCE}$`);
    LEADING_USER_MESSAGE_ID_TAG_PATTERN = new RegExp(`^${USER_MESSAGE_ID_TAG_TEXT_PREFIX}\\s*(${PROMPT_REFERENCE_ID_REGEX_SOURCE})\\s*${USER_MESSAGE_ID_TAG_TEXT_SUFFIX}\\n?`);
    LEADING_USER_MESSAGE_ID_TAG_LEGACY_PATTERN = new RegExp(`^${USER_MESSAGE_ID_TAG_TEXT_PREFIX}\\s*message_id=(${PROMPT_REFERENCE_ID_REGEX_SOURCE})\\s*${USER_MESSAGE_ID_TAG_TEXT_SUFFIX}\\n?`);
  }
});
function rendersAsAgentMessage(sender, frameMessageSender) {
  return sender !== void 0 && frameMessageSender?.(sender) === true;
}
function renderUserTurnText(args) {
  const forkedContext = args.forkedContext ? `${args.forkedContext}
` : "";
  const eagerEditingNote = args.eagerEditingNote ?? "";
  if (rendersAsAgentMessage(args.sender, args.frameMessageSender)) {
    return `${forkedContext}${eagerEditingNote}${renderAgentMessage(args.sender, args.text)}`;
  }
  if (isNotificationOnlyUserMessage({
    role: "user",
    content: args.text
  })) {
    return args.text;
  }
  return `${forkedContext}<user_query>
${eagerEditingNote}${args.text}
</user_query>`;
}
function agentMessageBlockOf(turnText) {
  const start = turnText.lastIndexOf(AGENT_MESSAGE_OPEN_TAG);
  return start === -1 ? void 0 : turnText.slice(start).trim();
}
function renderAgentMessage(sender, text4) {
  return [AGENT_MESSAGE_OPEN_TAG, "<message>", `from: ${escapePromptXmlText(sender.displayName)}`, `agent_id: ${escapePromptXmlText(sender.id)}`, `text: ${escapePromptXmlText(text4)}`, "</message>", `</${SYSTEM_NOTIFICATION_TAG}>`].join("\n");
}
var AGENT_MESSAGE_OPEN_TAG;
var init_user_turn_text = __esm({
  "../agent/dist/user-turn-text.js"() {
    "use strict";

    init_dist2();
    init_synthetic_user_message();
    init_prompt_xml_escape();
    AGENT_MESSAGE_OPEN_TAG = `<${SYSTEM_NOTIFICATION_TAG} source="${AGENT_MESSAGE_NOTIFICATION_SOURCE}">`;
  }
});
function stripUnsupportedPromptContextUsageTrees(structure) {
  const tokenDetails = structure.tokenDetails;
  if (tokenDetails?.promptContextUsageTree !== void 0 && supportedPromptContextUsageNodes(tokenDetails.promptContextUsageTree) === void 0) {
    tokenDetails.promptContextUsageTree = void 0;
  }
  for (const childState of Object.values(structure.subagentStates)) {
    if (childState.conversationState !== void 0) {
      stripUnsupportedPromptContextUsageTrees(childState.conversationState);
    }
  }
}
var init_prompt_context_usage_tree_retention = __esm({
  "../agent/dist/utils/prompt-context-usage-tree-retention.js"() {
    "use strict";

    init_dist7();
  }
});
function persistsWithoutThreshold(info2) {
  return info2.triggerReason === "idle_timer";
}
function renderIncomingMessageIdTag(messageId) {
  return renderMessageIdTag("incoming_message_id", messageId);
}
function simulatedMessageFieldsOf(userMessage) {
  return {
    isSimulatedMsg: userMessage.isSimulatedMsg,
    simulatedMsgReason: userMessage.simulatedMsgReason
  };
}
function renderReplyToMessageIdTag(replyTo) {
  return renderMessageIdTag("reply_to_message_id", replyTo);
}
function renderMessageIdTag(tag, messageId) {
  const normalizedMessageId = messageId?.trim();
  if (normalizedMessageId === void 0 || normalizedMessageId.length === 0 || hasInvalidXmlTextCharacter(normalizedMessageId)) {
    return void 0;
  }
  return `<${tag}>${escapePromptXmlText(normalizedMessageId)}</${tag}>`;
}
function hasInvalidXmlTextCharacter(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code < 32 && code !== 9 && code !== 10 && code !== 13) {
      return true;
    }
  }
  return false;
}
function shouldExposeIncomingMessageId(userMessage) {
  if (userMessage.isSimulatedMsg !== true) {
    return true;
  }
  if (userMessage.simulatedMsgReason === SimulatedMsgReason.USER_QUICK_ACTION) {
    return true;
  }
  if (userMessage.simulatedMsgReason !== SimulatedMsgReason.SUBSCRIPTION) {
    return false;
  }
  return isNotificationOnlyUserMessage({
    role: "user",
    content: userMessage.text
  });
}
function shouldInjectDynamicToolsOffloadReminder(previousDynamicToolCount, currentDynamicToolCount) {
  return previousDynamicToolCount !== void 0 && currentDynamicToolCount - previousDynamicToolCount >= DYNAMIC_TOOL_OFFLOAD_REMINDER_MIN_GROWTH;
}
function buildDynamicToolsOffloadedReminder(toolNames2, newlyOffloadedToolNames) {
  const {
    discoveryToolName,
    invocationToolName
  } = toolNames2;
  const movedTools = newlyOffloadedToolNames.length > 0 ? `${newlyOffloadedToolNames.map(name17 => `\`${name17}\``).join(", ")} are no longer direct tools; they` : "Some tools that appeared as direct tool calls in earlier turns are no longer direct tools; they";
  return `<system_reminder>
The set of dynamic tools in this conversation has expanded. ${movedTools} now live in the \`${CURSOR_DYNAMIC_TOOLS_NAMESPACE}\` namespace. Read their schemas with ${discoveryToolName} and invoke them with ${invocationToolName} (namespace "${CURSOR_DYNAMIC_TOOLS_NAMESPACE}"). Do not call them by their bare names.
</system_reminder>`;
}
async function getPreviousAgentConversationTurn(ctx, turns) {
  for (let i = turns.length - 1; i >= 0; i--) {
    const turnHandle = await turns[i].get(ctx);
    if (turnHandle instanceof AgentConversationTurnHandle) {
      return turnHandle;
    }
  }
  return void 0;
}
async function getPreviousRecordedDynamicToolSnapshot(ctx, turns, scanLimit = PREVIOUS_RECORDED_DYNAMIC_TOOL_COUNT_SCAN_LIMIT) {
  let scanned = 0;
  for (let i = turns.length - 1; i >= 0; i--) {
    if (scanned >= scanLimit) {
      previousRecordedDynamicToolCountScanTurns.histogram(ctx, scanned, {
        outcome: "capped"
      });
      return void 0;
    }
    scanned++;
    const turnHandle = await turns[i].get(ctx);
    if (!(turnHandle instanceof AgentConversationTurnHandle)) {
      continue;
    }
    const inner = turnHandle.getInnerStructure();
    if (inner.dynamicToolCount !== void 0) {
      previousRecordedDynamicToolCountScanTurns.histogram(ctx, scanned, {
        outcome: "found"
      });
      return {
        count: inner.dynamicToolCount,
        names: inner.dynamicToolNames
      };
    }
  }
  previousRecordedDynamicToolCountScanTurns.histogram(ctx, scanned, {
    outcome: "none"
  });
  return void 0;
}
function diffNewlyOffloadedToolNames({
  current,
  previous
}) {
  const previousSet = new Set(previous);
  return [...new Set(current)].filter(name17 => !previousSet.has(name17)).sort();
}
function decryptTurnModelMcid(turnHandle, decryptMcidAndParams) {
  if (decryptMcidAndParams === void 0) {
    return void 0;
  }
  const encrypted = turnHandle.getInnerStructure().encryptedModel;
  if (encrypted === void 0 || encrypted.length === 0) {
    return void 0;
  }
  try {
    return decryptMcidAndParams(encrypted);
  } catch {
    return void 0;
  }
}
function isTextPart(part) {
  return part.type === "text";
}
function hasUserMessageIdTag(contentParts) {
  if (contentParts.length === 0) {
    return false;
  }
  const firstPart = contentParts[0];
  return isTextPart(firstPart) ? parseLeadingUserMessageIdTag(firstPart.text) !== void 0 : false;
}
function normalizeNonEmptyString2(value) {
  const normalized = value?.trim();
  return normalized !== void 0 && normalized.length > 0 ? normalized : void 0;
}
function unwrapPossiblyRedactedCodeString(value) {
  if (value === void 0 || value === null) {
    return void 0;
  }
  return typeof value === "string" ? value : value.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
}
function retainRenderedProjectDetails(projectDetails, rendered) {
  if (rendered.name === void 0) {
    delete projectDetails.name;
  } else {
    projectDetails.name = rendered.name;
  }
  if (rendered.initDescription === void 0) {
    delete projectDetails.initDescription;
  } else {
    projectDetails.initDescription = rendered.initDescription;
  }
}
function toCommunicateUpdateTurnState(state) {
  return {
    history: (state.history ?? []).map(entry => new CommunicateUpdateHistoryEntry({
      step: unwrapPossiblyRedactedCodeString(entry.step) ?? "",
      messageIndex: entry.messageIndex
    })),
    finalSummary: normalizeNonEmptyString2(unwrapPossiblyRedactedCodeString(state.finalSummary)),
    completedSubtitle: normalizeNonEmptyString2(unwrapPossiblyRedactedCodeString(state.completedSubtitle))
  };
}
function getExplicitUserMessageThreadId(userMessage) {
  return normalizeNonEmptyString2(userMessage.threadId);
}
function resolveUserMessageThreadId(userMessage) {
  return getExplicitUserMessageThreadId(userMessage) ?? normalizeNonEmptyString2(userMessage.promptReferenceId) ?? normalizeNonEmptyString2(userMessage.messageId);
}
function withUserMessageThreadId(userMessage, threadId) {
  return {
    ...userMessage,
    threadId
  };
}
function resolvePromptReferenceId(isMetaParentAgent, promptReferenceIdFromUserMessage, userMessageId, userContent) {
  const alreadyHasPromptReferenceIdTag = hasUserMessageIdTag(userContent);
  const existingPromptReferenceIdTag = alreadyHasPromptReferenceIdTag && userContent.length > 0 && isTextPart(userContent[0]) ? parseLeadingUserMessageIdTag(userContent[0].text) : void 0;
  const hasStructuredPromptReferenceId = promptReferenceIdFromUserMessage !== void 0 && promptReferenceIdFromUserMessage.length > 0;
  let promptReferenceId = hasStructuredPromptReferenceId ? promptReferenceIdFromUserMessage : existingPromptReferenceIdTag?.id;
  const shouldIncludePromptReferenceIdTag = isMetaParentAgent && !hasStructuredPromptReferenceId && !alreadyHasPromptReferenceIdTag;
  if (shouldIncludePromptReferenceIdTag && promptReferenceId === void 0) {
    promptReferenceId = createPromptReferenceId(userMessageId);
  }
  return {
    hasStructuredPromptReferenceId,
    promptReferenceId,
    shouldIncludePromptReferenceIdTag
  };
}
function estimatePayloadBytes(payload) {
  if (typeof payload === "string") {
    return Buffer.byteLength(payload, "utf8");
  }
  if (payload instanceof Uint8Array) {
    return payload.byteLength;
  }
  if (payload instanceof ArrayBuffer) {
    return payload.byteLength;
  }
  if (payload instanceof URL) {
    return Buffer.byteLength(payload.toString(), "utf8");
  }
  return 0;
}
function getCoreMessageImagePayloadStats(message) {
  const stats = {
    imageBytes: 0,
    imagePartCount: 0
  };
  if (!Array.isArray(message.content)) {
    return stats;
  }
  for (const part of message.content) {
    if (part && typeof part === "object" && part.type === "image") {
      const imagePart = part;
      stats.imagePartCount++;
      stats.imageBytes += estimatePayloadBytes(imagePart.image ?? imagePart.data);
    }
  }
  return stats;
}
function buildCurrentTimestamp(timeZone, mockNow) {
  const now2 = mockNow ?? new Date();
  try {
    const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timeZone || void 0,
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
    const formatted = dateTimeFormatter.format(now2);
    const offsetFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timeZone || void 0,
      timeZoneName: "shortOffset"
    });
    const parts = offsetFormatter.formatToParts(now2);
    const tzPart = parts.find(p2 => p2.type === "timeZoneName");
    const utcOffset = (tzPart?.value ?? "UTC").replace("GMT", "UTC");
    return `${formatted} (${utcOffset})`;
  } catch {
    return now2.toISOString();
  }
}
function buildTimestampPrefix(timeZone, mockNow) {
  return `<timestamp>${buildCurrentTimestamp(timeZone, mockNow)}</timestamp>
`;
}
function isValidTimeZone(timeZone) {
  try {
    new Intl.DateTimeFormat("en-US", {
      timeZone
    });
    return true;
  } catch {
    return false;
  }
}
function resolveConversationStartTimeZone(timeZone) {
  if (timeZone && isValidTimeZone(timeZone)) {
    return timeZone;
  }
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}
function buildDateStringForTimestampMs(timestampMs, timeZone) {
  const timestamp2 = new Date(Number(timestampMs));
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: isValidTimeZone(timeZone) ? timeZone : "UTC",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  const parts = formatter.formatToParts(timestamp2);
  const partLookup = {};
  for (const part of parts) {
    if (part.type === "literal") {
      continue;
    }
    partLookup[part.type] = part.value;
  }
  const year = partLookup.year;
  const month = partLookup.month;
  const day = partLookup.day;
  if (!year || !month || !day) {
    throw new Error(`Failed to build local date for timestamp ${timestampMs.toString()} in timezone ${timeZone}`);
  }
  return `${year}-${month}-${day}`;
}
function createRedactedSerdes(privacyMode, chunkedStepWrites) {
  return {
    shellCommand: createRedactedProtoSerde(ShellCommand, toRedactedShellCommand, fromRedactedShellCommand, privacyMode),
    shellOutput: createRedactedProtoSerde(ShellOutput, toRedactedShellOutput, fromRedactedShellOutput, privacyMode),
    userMessage: createRedactedProtoSerde(UserMessage, toRedactedUserMessage2, fromRedactedUserMessage2, privacyMode),
    conversationStep: createRedactedConversationStepSerde(privacyMode, chunkedStepWrites),
    conversationSummary: createRedactedProtoSerde(ConversationSummary, toRedactedConversationSummary, fromRedactedConversationSummary, privacyMode),
    conversationSummaryArchive: createRedactedProtoSerde(ConversationSummaryArchive, toRedactedConversationSummaryArchive, fromRedactedConversationSummaryArchive, privacyMode),
    conversationPlan: createRedactedProtoSerde(ConversationPlan, toRedactedConversationPlan, fromRedactedConversationPlan, privacyMode),
    todoItem: createRedactedProtoSerde(TodoItem, toRedactedTodoItem, fromRedactedTodoItem, privacyMode),
    subagentPersistedState: createRedactedProtoSerde(SubagentPersistedState, toRedactedSubagentPersistedState, fromRedactedSubagentPersistedState, privacyMode),
    coreMessage: createRedactedCoreMessageSerde(privacyMode)
  };
}
function toFileStateContentReference(blobStore, content) {
  return content !== void 0 ? new EagerReference(utf8Serde, blobStore, content) : void 0;
}
function recordFileStateInMap(fileStates, blobStore, path57, content, prevContent, skipReprioritization) {
  const existing = fileStates.get(path57);
  const next = existing === void 0 ? {
    content: toFileStateContentReference(blobStore, content),
    initialContent: toFileStateContentReference(blobStore, prevContent)
  } : {
    content: toFileStateContentReference(blobStore, content),
    initialContent: existing.initialContent
  };
  if (skipReprioritization) {
    fileStates.set(path57, next);
    return;
  }
  const otherEntries = Array.from(fileStates).filter(([key]) => key !== path57);
  fileStates.clear();
  fileStates.set(path57, next);
  for (const [key, value] of otherEntries) {
    fileStates.set(key, value);
  }
}