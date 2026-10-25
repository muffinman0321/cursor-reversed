function buildPendingToolExecutionContract(options2) {
  const descriptor = resolveEffectiveToolCallDescriptor({
    toolCallId: options2.toolCallId,
    toolName: options2.toolName,
    args: parseNativeToolArguments(options2.args) ?? {}
  }, options2.toolExecutionSet);
  const outerIdentity = options2.resolveIdentity({
    toolName: options2.toolName,
    args: options2.args
  }) ?? {
    toolIdentifier: "unknown",
    isDynamic: false
  };
  const effectiveToolName = descriptor.effectiveNativeToolCall?.toolName;
  const effectiveArgs = descriptor.effectiveNativeToolCall?.args;
  const effectiveIdentity = effectiveToolName === void 0 ? void 0 : options2.resolveIdentity({
    toolName: effectiveToolName,
    args: effectiveArgs
  }) ?? {
    toolIdentifier: "unknown",
    isDynamic: true
  };
  return {
    toolCallId: options2.toolCallId,
    outerToolName: options2.toolName,
    toolIdentifier: outerIdentity.toolIdentifier,
    isDynamic: outerIdentity.isDynamic || effectiveIdentity?.isDynamic === true,
    ...(effectiveToolName !== void 0 ? {
      effectiveToolName,
      effectiveToolIdentifier: effectiveIdentity?.toolIdentifier ?? "unknown"
    } : {}),
    allowedToolNames: [...options2.allowedToolNames]
  };
}
function enrichPendingToolCallJson(pendingMessage, options2) {
  try {
    const parsed = JSON.parse(pendingMessage);
    const contracts = {
      ...(parsed.providerOptions?.cursor?.pendingToolExecutionContracts ?? {})
    };
    if (Array.isArray(parsed.content)) {
      for (const part of parsed.content) {
        if (!isToolCallContentPart(part)) {
          continue;
        }
        contracts[part.toolCallId] = buildPendingToolExecutionContract({
          toolCallId: part.toolCallId,
          toolName: part.toolName,
          args: part.args,
          resolveIdentity: options2.resolveIdentity,
          toolExecutionSet: options2.toolExecutionSet,
          allowedToolNames: options2.allowedToolNames
        });
      }
    }
    const existingStartedAtMs = parsed.providerOptions?.cursor?.pendingToolCallStartedAtMs;
    parsed.providerOptions = {
      ...parsed.providerOptions,
      cursor: {
        ...parsed.providerOptions?.cursor,
        ...(options2.pendingToolCallStartedAtMs !== void 0 ? {
          pendingToolCallStartedAtMs: existingStartedAtMs ?? options2.pendingToolCallStartedAtMs
        } : {}),
        pendingToolExecutionContracts: contracts
      }
    };
    return JSON.stringify(parsed);
  } catch {
    return pendingMessage;
  }
}
function getAdmittedEffectiveToolName(descriptor, allowedToolNames) {
  return descriptor.effectiveNativeToolCall !== void 0 && allowedToolNames?.has(descriptor.toolName) === true ? descriptor.effectiveNativeToolCall.toolName : void 0;
}
function collectPendingToolAdmission(options2) {
  const admittedEffectiveToolNames = new Set();
  let allowedToolNames;
  for (const contract of options2.contracts) {
    allowedToolNames ??= new Set(contract.allowedToolNames);
    for (const name17 of contract.allowedToolNames) {
      allowedToolNames.add(name17);
    }
    admittedEffectiveToolNames.add(contract.outerToolName);
    if (contract.effectiveToolName !== void 0 && allowedToolNames.has(contract.outerToolName)) {
      admittedEffectiveToolNames.add(contract.effectiveToolName);
    }
  }
  return {
    allowedToolNames,
    admittedEffectiveToolNames
  };
}
function resolveDescriptorForPendingToolCall(options2) {
  const outerDescriptor = {
    toolCallId: options2.toolCallId,
    toolName: options2.toolName,
    args: parseNativeToolArguments(options2.args) ?? {}
  };
  if (options2.contract?.effectiveToolName !== void 0 && outerDescriptor.args !== null && typeof outerDescriptor.args === "object" && !Array.isArray(outerDescriptor.args)) {
    const outerArgs = outerDescriptor.args;
    const nestedArgs = outerArgs.namespace === CURSOR_DYNAMIC_TOOLS_NAMESPACE && outerArgs.toolName === options2.contract.effectiveToolName ? parseNestedNativeToolArguments(outerArgs.arguments) : void 0;
    if (nestedArgs !== void 0) {
      return {
        ...outerDescriptor,
        effectiveNativeToolCall: {
          toolName: options2.contract.effectiveToolName,
          args: nestedArgs
        }
      };
    }
  }
  return resolveEffectiveToolCallDescriptor(outerDescriptor, options2.toolExecutionSet);
}
function expectedPendingToolIdentifier(contract) {
  return contract.effectiveToolIdentifier ?? contract.toolIdentifier;
}
function validatePendingToolContractIdentity(options2) {
  if (options2.contract.effectiveToolName !== void 0 && options2.descriptor.effectiveNativeToolCall === void 0) {
    return {
      ok: false,
      reason: `Pending tool contract mismatch for ${options2.descriptor.toolName}: expected effective tool ${options2.contract.effectiveToolName}, but none resolved`
    };
  }
  const effectiveToolName = getEffectiveToolCallName(options2.descriptor);
  const effectiveArgs = getEffectiveToolCallArgs(options2.descriptor);
  const actual = resolveToolCallIdentity({
    tool: options2.tool,
    args: effectiveArgs,
    isDirectDynamicTool: options2.descriptor.effectiveNativeToolCall !== void 0 || options2.directDynamicToolNames.has(effectiveToolName),
    ...(effectiveToolName === options2.tool.name ? {} : {
      executionAlias: effectiveToolName
    })
  });
  const expected = expectedPendingToolIdentifier(options2.contract);
  if (actual.toolIdentifier !== expected) {
    return {
      ok: false,
      reason: `Pending tool contract mismatch for ${effectiveToolName}: expected ${expected}, got ${actual.toolIdentifier}`
    };
  }
  return {
    ok: true
  };
}
function createPendingToolContractMismatchResult(descriptor, reason) {
  return {
    role: "tool",
    id: descriptor.toolCallId,
    content: [{
      type: "tool-result",
      toolName: descriptor.toolName,
      toolCallId: descriptor.toolCallId,
      result: reason
    }]
  };
}
var init_pending_tool_call_contract = __esm({
  "../agent/dist/pending-tool-call-contract.js"() {
    "use strict";

    init_dist8();
    init_tool_stream_executor();
    init_core2();
  }
});
function buildReminderContext(messages, todos, responseMessages = []) {
  let toolCallCount3 = 0;
  const toolTypeCounters = new Map();
  const consecutiveFailures = new Map();
  let currentToolName;
  let currentToolError;
  let currentToolSuccess;
  for (const message of messages) {
    if (message.role === "tool" && Array.isArray(message.content)) {
      for (const toolResult of message.content) {
        const toolName = toolResult.toolName ?? "unknown";
        const success = !toolResult.isError;
        toolCallCount3++;
        const count2 = toolTypeCounters.get(toolName) ?? 0;
        toolTypeCounters.set(toolName, count2 + 1);
        if (success) {
          consecutiveFailures.set(toolName, 0);
        } else {
          const failures = consecutiveFailures.get(toolName) ?? 0;
          consecutiveFailures.set(toolName, failures + 1);
        }
        currentToolName = toolName;
        currentToolSuccess = success;
        currentToolError = toolResult.isError ? new Error(String(toolResult.result)) : void 0;
      }
    }
  }
  return {
    toolCallCount: toolCallCount3,
    toolTypeCounters,
    consecutiveFailures,
    currentToolName,
    currentToolError,
    currentToolSuccess,
    todos,
    conversationMessages: messages,
    responseMessages
  };
}
var init_context_builder = __esm({
  "../agent/dist/reminders/context-builder.js"() {
    "use strict";
  }
});
async function applyRemindersToToolResults(responseMessages, reminders, currentTodos, conversationMessages) {
  if (reminders.length === 0) {
    return;
  }
  const context2 = buildReminderContext(conversationMessages, currentTodos, responseMessages);
  const triggeredReminders = [];
  for (const reminder of reminders) {
    if (reminder.shouldTrigger(context2)) {
      const text4 = reminder.generate(context2);
      if (text4 && text4.length > 0) {
        triggeredReminders.push(text4);
      }
    }
  }
  if (triggeredReminders.length > 0) {
    const combinedReminderText = triggeredReminders.join("\n\n");
    const toolMessages = responseMessages.filter(m2 => m2.role === "tool" && Array.isArray(m2.content));
    if (toolMessages.length > 0) {
      const lastToolMessage = toolMessages[toolMessages.length - 1];
      if (lastToolMessage && Array.isArray(lastToolMessage.content)) {
        const lastToolResult = lastToolMessage.content[lastToolMessage.content.length - 1];
        if (lastToolResult && lastToolResult.type === "tool-result") {
          if (Array.isArray(lastToolResult.experimental_content)) {
            lastToolResult.experimental_content.push({
              type: "text",
              text: combinedReminderText
            });
          }
        }
      }
    }
  }
}
var init_apply_reminders = __esm({
  "../agent/dist/reminders/apply-reminders.js"() {
    "use strict";

    init_context_builder();
  }
});
function eventBase(lifecycle2) {
  return {
    summaryLifecycleId: lifecycle2.summaryLifecycleId,
    summarizationModelId: lifecycle2.summarizationModelId,
    mainModelId: lifecycle2.mainModelId,
    summarizerType: lifecycle2.summarizerType
  };
}
function liveLifecycle(source) {
  return "status" in source ? source : source.lifecycle;
}
function createLiveSummaryLifecycle(options2) {
  return {
    summaryLifecycleId: crypto.randomUUID(),
    summarizationModelId: options2.summarizationModelId,
    mainModelId: options2.mainModelId,
    summarizerType: options2.summarizerType,
    emittedDeferrals: new Set(),
    status: "created"
  };
}
function resumeSummaryLifecycle(options2) {
  return {
    ...options2,
    emittedDeferrals: new Set(),
    status: "completed"
  };
}
function emitSummaryLifecycleStarted(ctx, source) {
  const lifecycle2 = liveLifecycle(source);
  if (lifecycle2 === void 0 || lifecycle2.status !== "created") {
    return;
  }
  lifecycle2.status = "started";
  getAgentEventTracker(ctx).trackSummaryLifecycle(ctx, {
    ...eventBase(lifecycle2),
    phase: "started"
  });
}
function emitSummaryLifecycleCompleted(ctx, source, outcome) {
  const lifecycle2 = liveLifecycle(source);
  if (lifecycle2 === void 0 || lifecycle2.status !== "started") {
    return;
  }
  lifecycle2.status = "completed";
  getAgentEventTracker(ctx).trackSummaryLifecycle(ctx, {
    ...eventBase(lifecycle2),
    phase: "completed",
    outcome
  });
}
function emitSummaryLifecycleDeferred(ctx, source, reason) {
  const lifecycle2 = liveLifecycle(source);
  if (lifecycle2 === void 0 || lifecycle2.status === "terminal" || lifecycle2.emittedDeferrals.has(reason)) {
    return;
  }
  lifecycle2.emittedDeferrals.add(reason);
  getAgentEventTracker(ctx).trackSummaryLifecycle(ctx, {
    ...eventBase(lifecycle2),
    phase: "deferred",
    reason
  });
}
function emitSummaryLifecycleTerminal(ctx, source, event) {
  const lifecycle2 = liveLifecycle(source);
  if (lifecycle2 === void 0 || lifecycle2.status === "terminal") {
    return;
  }
  lifecycle2.status = "terminal";
  getAgentEventTracker(ctx).trackSummaryLifecycle(ctx, {
    ...eventBase(lifecycle2),
    ...event
  });
}
function emitSummaryLifecycleAbandoned(ctx, source, reason) {
  emitSummaryLifecycleTerminal(ctx, source, {
    phase: "abandoned",
    reason
  });
}
function emitSummaryLifecyclePersisted(ctx, source) {
  emitSummaryLifecycleTerminal(ctx, source, {
    phase: "persisted"
  });
}
var init_summarization_lifecycle = __esm({
  "../agent/dist/summarization-lifecycle.js"() {
    "use strict";

    init_event_tracking();
  }
});
function renderNamedAgentSelfDocumentBlock(contents) {
  const trimmed = contents?.trim();
  const rawBody = trimmed !== void 0 && trimmed !== "" ? trimmed : `You have not written ${NAMED_AGENT_STORE_SELF_PATH} yet.`;
  const body = rawBody.replaceAll(SELF_DOCUMENT_OPEN, `<\\${NAMED_AGENT_SELF_DOCUMENT_TAG}>`).replaceAll(SELF_DOCUMENT_CLOSE, `<\\/${NAMED_AGENT_SELF_DOCUMENT_TAG}>`);
  return [SELF_DOCUMENT_OPEN, `The current contents of your self document (${NAMED_AGENT_STORE_SELF_PATH}). This copy is refreshed for you automatically \u2014 never read the file to learn who you are.`, "", body, SELF_DOCUMENT_CLOSE].join("\n");
}
function extractNamedAgentSelfDocumentBlock(text4) {
  if (text4 === void 0) {
    return void 0;
  }
  return SELF_DOCUMENT_BLOCK_REGEX.exec(text4)?.[0];
}
function refreshNamedAgentSelfDocumentInText(text4, contents) {
  const block = renderNamedAgentSelfDocumentBlock(contents);
  if (SELF_DOCUMENT_BLOCK_REGEX.test(text4)) {
    return text4.replace(SELF_DOCUMENT_BLOCK_REGEX, () => block);
  }
  const userInfoCloseIndex = text4.indexOf(USER_INFO_CLOSE);
  if (userInfoCloseIndex === -1) {
    return void 0;
  }
  const insertAt = userInfoCloseIndex + USER_INFO_CLOSE.length;
  return `${text4.slice(0, insertAt)}

${block}${text4.slice(insertAt)}`;
}
async function refreshNamedAgentSelfDocumentInMessages(ctx, messages, getNamedAgentSelfDocument, privacyMode) {
  let contents;
  try {
    contents = await getNamedAgentSelfDocument();
  } catch (error3) {
    logger65.warn(ctx, "[self-document] refresh load failed; keeping stale copy", {
      error: error3
    });
    return messages;
  }
  let foundTarget = false;
  let didRefresh = false;
  const refreshed = messages.map(message => {
    if (foundTarget || message.role !== "user") {
      return message;
    }
    const unredacted = fromRedactedCoreMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
    if (unredacted.role !== "user") {
      return message;
    }
    const content = unredacted.content;
    if (typeof content === "string") {
      const updated = refreshNamedAgentSelfDocumentInText(content, contents);
      if (updated === void 0) {
        return message;
      }
      foundTarget = true;
      if (updated === content) {
        return message;
      }
      didRefresh = true;
      return toRedactedCoreMessage({
        ...unredacted,
        content: updated
      }, privacyMode);
    }
    let didUpdatePart = false;
    const updatedParts = content.map(part => {
      if (foundTarget || part.type !== "text") {
        return part;
      }
      const updated = refreshNamedAgentSelfDocumentInText(part.text, contents);
      if (updated === void 0) {
        return part;
      }
      foundTarget = true;
      if (updated === part.text) {
        return part;
      }
      didUpdatePart = true;
      return {
        ...part,
        text: updated
      };
    });
    if (!didUpdatePart) {
      return message;
    }
    didRefresh = true;
    return toRedactedCoreMessage({
      ...unredacted,
      content: updatedParts
    }, privacyMode);
  });
  return didRefresh ? refreshed : messages;
}
var logger65, NAMED_AGENT_SELF_DOCUMENT_TAG, SELF_DOCUMENT_OPEN, SELF_DOCUMENT_CLOSE, SELF_DOCUMENT_BLOCK_REGEX, USER_INFO_CLOSE;
var init_self_document = __esm({
  "../agent/dist/prompts/cloud-meta-agent/self-document.js"() {
    "use strict";

    init_dist();
    init_dist12();
    init_constants5();
    logger65 = createLogger("@anysphere/agent");
    NAMED_AGENT_SELF_DOCUMENT_TAG = "agent_self_document";
    SELF_DOCUMENT_OPEN = `<${NAMED_AGENT_SELF_DOCUMENT_TAG}>`;
    SELF_DOCUMENT_CLOSE = `</${NAMED_AGENT_SELF_DOCUMENT_TAG}>`;
    SELF_DOCUMENT_BLOCK_REGEX = new RegExp(`${SELF_DOCUMENT_OPEN}[\\s\\S]*?${SELF_DOCUMENT_CLOSE}`);
    USER_INFO_CLOSE = "</user_info>";
  }
});
function encodeUtf8(text4) {
  return new Uint8Array(utf82.encode(text4));
}
function compactionSegmentsDir({
  agentTranscriptsFolder,
  conversationId,
  subagentId
}) {
  const conversationDir = import_node_path77.default.join(agentTranscriptsFolder, getSafeConversationId(conversationId));
  return subagentId === void 0 ? import_node_path77.default.join(conversationDir, COMPACTION_SEGMENTS_DIR) : import_node_path77.default.join(conversationDir, "subagents", getSafeConversationId(subagentId), COMPACTION_SEGMENTS_DIR);
}
async function listSegments(ctx, resourceAccessor, compactionDir) {
  const result = await resourceAccessor.get(lsExecutorResource).execute(ctx, new LsArgs({
    path: compactionDir
  }));
  const root = result.result.case === "success" || result.result.case === "timeout" ? result.result.value.directoryTreeRoot : void 0;
  const indices = (root?.childrenFiles ?? []).flatMap(file => {
    const index = parseCompactionSegmentIndex(file.name);
    return index === void 0 ? [] : [index];
  });
  return {
    indices,
    complete: result.result.case === "success" && root?.childrenWereProcessed === true
  };
}
function indexedSegmentIndices(indexMarkdown) {
  return [...indexMarkdown.matchAll(/^\| \d+ \| (segment_\d+\.md) \|/gm)].flatMap(match2 => {
    const index = parseCompactionSegmentIndex(match2[1]);
    return index === void 0 ? [] : [index];
  });
}
async function readIndex(ctx, resourceAccessor, indexPath) {
  const result = await resourceAccessor.get(readExecutorResource).execute(ctx, new ReadArgs({
    path: indexPath
  }));
  switch (result.result.case) {
    case "fileNotFound":
      return "";
    case "success":
      {
        const success = result.result.value;
        return success.output.case === "content" && !success.truncated ? success.output.value : void 0;
      }
    default:
      return void 0;
  }
}
function segmentTimestamp(date4) {
  return date4.toISOString().replace(/\.\d{3}Z$/, "Z");
}
async function writeCompactionSegment(ctx, resourceAccessor, segment) {
  const indexPath = import_node_path77.default.join(segment.compactionDir, COMPACTION_INDEX_FILE);
  const [existingIndex, listing] = await Promise.all([readIndex(ctx, resourceAccessor, indexPath), listSegments(ctx, resourceAccessor, segment.compactionDir)]);
  if (existingIndex === void 0 && !listing.complete) {
    logger66.warn(ctx, "[xai-compaction] existing compaction segments unknown; skipping write", {
      summarization: {
        listedSegments: listing.indices.length
      }
    });
    return false;
  }
  const knownIndices = [...listing.indices, ...indexedSegmentIndices(existingIndex ?? "")];
  const index = knownIndices.length === 0 ? 0 : Math.max(...knownIndices) + 1;
  const turns = toCompactionSegmentTurns(segment.messages);
  const summary = formatCompactSummary(segment.rawSummary);
  const markdown = renderCompactionSegment({
    turns,
    summary,
    index,
    detail: DEFAULT_COMPACTION_SEGMENT_DETAIL,
    timestamp: segment.timestamp
  });
  const writeExecutor = resourceAccessor.get(writeExecutorResource);
  const segmentResult = await writeExecutor.execute(ctx, new WriteArgs({
    path: import_node_path77.default.join(segment.compactionDir, compactionSegmentFilename(index)),
    fileBytes: encodeUtf8(markdown),
    returnFileContentAfterWrite: false
  }));
  if (segmentResult.result.case !== "success") {
    logger66.warn(ctx, "[xai-compaction] compaction segment write failed", {
      summarization: {
        segmentIndex: index,
        outcome: segmentResult.result.case ?? "unknown"
      }
    });
    return false;
  }
  if (existingIndex === void 0) {
    logger66.warn(ctx, "[xai-compaction] compaction INDEX unreadable; leaving it unchanged", {
      summarization: {
        segmentIndex: index
      }
    });
    return true;
  }
  const row = renderCompactionIndexRow({
    index,
    turnCount: turns.length,
    approxBytes: compactionSegmentByteLength(markdown),
    keywords: extractCompactionKeywords(summary)
  });
  const indexResult = await writeExecutor.execute(ctx, new WriteArgs({
    path: indexPath,
    fileBytes: encodeUtf8(`${existingIndex === "" ? COMPACTION_INDEX_HEADER : existingIndex}${row}`),
    returnFileContentAfterWrite: false
  }));
  if (indexResult.result.case !== "success") {
    logger66.warn(ctx, "[xai-compaction] compaction INDEX write failed", {
      summarization: {
        segmentIndex: index,
        outcome: indexResult.result.case ?? "unknown"
      }
    });
  }
  return true;
}
async function persistCompactionSegmentAfter(previous, ctx, resourceAccessor, segment) {
  const timestamp2 = segmentTimestamp(new Date());
  await previous;
  await delay(0);
  const [writeCtx, release] = ctx.withTimeoutAndCancel(COMPACTION_SEGMENT_WRITE_TIMEOUT_MS);
  try {
    const written = await writeCompactionSegment(writeCtx, resourceAccessor, {
      ...segment,
      timestamp: timestamp2
    });
    compactionSegmentWrites.increment(ctx, 1, {
      outcome: written ? "written" : "write_failed"
    });
  } catch (error3) {
    compactionSegmentWrites.increment(ctx, 1, {
      outcome: "error"
    });
    logger66.warn(ctx, "[xai-compaction] compaction segment persistence failed", {
      summarization: {
        error: error3
      }
    });
  } finally {
    release();
  }
}
var import_node_path77, logger66, COMPACTION_SEGMENT_WRITE_TIMEOUT_MS, compactionSegmentWrites, utf82;
var init_compaction_segment_writer = __esm({
  "../agent/dist/self-summary/compaction-segment-writer.js"() {
    "use strict";

    import_node_path77 = __toESM(require("node:path"), 1);
    init_dist8();
    init_dist19();
    init_dist();
    init_dist4();
    init_ls_exec_pb();
    init_read_exec_pb();
    init_write_exec_pb();
    init_dist3();
    logger66 = createLogger("@anysphere/agent");
    COMPACTION_SEGMENT_WRITE_TIMEOUT_MS = 15e3;
    compactionSegmentWrites = createCounter("self_summary.xai_compaction_segment.writes", {
      description: "Compaction segment-store writes when an xai-compact summary is applied, by outcome",
      labelNames: ["outcome"]
    });
    utf82 = new TextEncoder();
  }
});
function toBase642(bytes) {
  return Buffer.from(bytes).toString("base64");
}
function fromBase642(b64) {
  return new Uint8Array(Buffer.from(b64, "base64"));
}
async function hashMessagesPrefix(privacyMode, messages) {
  const serde = createRedactedCoreMessageSerde(privacyMode);
  const chunks = [];
  for (const message of messages) {
    const serialized = serde.serialize(message);
    const lengthPrefix = new Uint8Array(4);
    new DataView(lengthPrefix.buffer).setUint32(0, serialized.length);
    chunks.push(lengthPrefix, serialized);
  }
  const totalLength = chunks.reduce((sum, c) => sum + c.length, 0);
  const combined = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.length;
  }
  const digest = await crypto.subtle.digest("SHA-256", combined);
  return toBase642(new Uint8Array(digest));
}
async function buildPendingSummaryRecord(args) {
  const serde = createRedactedCoreMessageSerde(args.privacyMode);
  const {
    fullReplacementMessages,
    newSummaryMessage
  } = args.result;
  const summaryMessageIndex = fullReplacementMessages.indexOf(newSummaryMessage);
  if (summaryMessageIndex === -1) {
    throw new Error("Pending summary stash: summary carrier is not present in the replacement layout by reference");
  }
  const preservedTailIndices = args.result.preservedOriginalTailMessages.map(message => {
    const index = fullReplacementMessages.indexOf(message);
    if (index === -1) {
      throw new Error("Pending summary stash: preserved tail message is not present in the replacement layout by reference");
    }
    return index;
  });
  const snapshotIndexByMessage = new Map();
  args.messagesSummarized.forEach((message, index) => {
    snapshotIndexByMessage.set(message, index);
  });
  const replacementLayout = fullReplacementMessages.map(message => {
    const prefixIndex = snapshotIndexByMessage.get(message);
    if (prefixIndex !== void 0) {
      return {
        prefixIndex
      };
    }
    return {
      messageB64: toBase642(serde.serialize(message))
    };
  });
  return {
    version: 2,
    conversationId: args.conversationId,
    prefixHashB64: await hashMessagesPrefix(args.privacyMode, args.messagesSummarized),
    messagesSummarizedCount: args.messagesSummarized.length,
    messagesActuallySummarizedCount: args.result.messagesActuallySummarized.length,
    replacementLayout,
    summaryMessageIndex,
    preservedTailIndices,
    summaryText: args.result.summary.summary.unwrap(PrivacyCapability.STORAGE_FOR_USAGE, {
      enforcing: true
    }),
    rawSummary: {
      text: args.result.rawSummary.text,
      inputTokens: args.result.rawSummary.inputTokens,
      outputTokens: args.result.rawSummary.outputTokens
    },
    compactionSegmentsDir: args.result.compactionSegmentsDir,
    modelId: args.modelId,
    summarizerType: args.summarizerType,
    startInvocationId: args.startInvocationId,
    startUsedTokens: args.startUsedTokens,
    startMaxTokens: args.startMaxTokens,
    usedTokensThresholdToStartBackgroundSummarization: args.usedTokensThresholdToStartBackgroundSummarization,
    usedTokensThresholdToPersistBackgroundSummarization: args.usedTokensThresholdToPersistBackgroundSummarization,
    triggerReason: args.triggerReason,
    summaryLifecycleId: args.summaryLifecycleId,
    launchedAtMs: args.launchedAtMs,
    createdAtMs: Date.now()
  };
}
function rehydrateSummarizationResult(args) {
  const serde = createRedactedCoreMessageSerde(args.privacyMode);
  const {
    record: record3
  } = args;
  const fullReplacementMessages = record3.replacementLayout.map(entry => {
    if ("prefixIndex" in entry) {
      const message = args.validatedPrefixMessages[entry.prefixIndex];
      if (message === void 0) {
        throw new Error("Pending summary record has an out-of-range prefix reference");
      }
      return message;
    }
    return serde.deserialize(fromBase642(entry.messageB64));
  });
  const newSummaryMessage = fullReplacementMessages[record3.summaryMessageIndex];
  if (newSummaryMessage === void 0) {
    throw new Error("Pending summary record has an invalid carrier index");
  }
  const preservedOriginalTailMessages = record3.preservedTailIndices.map(index => {
    const message = fullReplacementMessages[index];
    if (message === void 0) {
      throw new Error("Pending summary record has an invalid tail index");
    }
    return message;
  });
  const summaryString = createRedactedString(record3.summaryText, DataClassification.CODE, "pendingSummaryText", args.privacyMode);
  return {
    messagesActuallySummarized: args.validatedPrefixMessages.slice(0, record3.messagesActuallySummarizedCount),
    newSummaryMessage,
    preservedOriginalTailMessages,
    rawSummary: {
      text: record3.rawSummary.text,
      inputTokens: record3.rawSummary.inputTokens,
      outputTokens: record3.rawSummary.outputTokens
    },
    summary: {
      summary: summaryString
    },
    fullReplacementMessages,
    compactionSegmentsDir: record3.compactionSegmentsDir,
    onPersisted: args.onPersisted
  };
}
function stashSummarizationResultWhenOrphaned(args) {
  const {
    ctx
  } = args;
  const launchedAtMs = Date.now();
  let completedResult;
  let stashStarted = false;
  const stashResult = async result => {
    stashStarted = true;
    if (result.hadError === true) {
      backgroundSummarizationStashed.increment(ctx, 1, {
        model: args.modelId,
        outcome: "skipped_error_result"
      });
      return;
    }
    try {
      const record3 = await buildPendingSummaryRecord({
        privacyMode: args.privacyMode,
        conversationId: args.conversationId,
        messagesSummarized: args.messagesSummarized,
        result,
        modelId: args.modelId,
        summarizerType: args.summarizerType,
        startInvocationId: args.startInvocationId,
        startUsedTokens: args.startUsedTokens,
        startMaxTokens: args.startMaxTokens,
        usedTokensThresholdToStartBackgroundSummarization: args.usedTokensThresholdToStartBackgroundSummarization,
        usedTokensThresholdToPersistBackgroundSummarization: args.usedTokensThresholdToPersistBackgroundSummarization,
        triggerReason: args.triggerReason,
        summaryLifecycleId: args.summaryLifecycleId,
        launchedAtMs
      });
      const storeOutcome = await args.store.store(ctx, record3);
      backgroundSummarizationStashed.increment(ctx, 1, {
        model: args.modelId,
        outcome: storeOutcome
      });
      if (storeOutcome === "stored") {
        logger67.info(ctx, "[summarization-stash] Stashed pending summary", {
          summarization: {
            ...args.logFields,
            messagesSummarizedCount: args.messagesSummarized.length
          }
        });
      } else {
        logger67.info(ctx, "[summarization-stash] Pending summary not stored", {
          summarization: {
            ...args.logFields,
            storeOutcome
          }
        });
      }
    } catch (error3) {
      backgroundSummarizationStashed.increment(ctx, 1, {
        model: args.modelId,
        outcome: "store_error"
      });
      logger67.warn(ctx, "[summarization-stash] Failed to stash pending summary", {
        summarization: {
          ...args.logFields,
          error: error3
        }
      });
    }
  };
  const stashAndTrack = result => {
    if (result === void 0 || !args.cancellationToken.cancelled || stashStarted) {
      return void 0;
    }
    const write2 = stashResult(result);
    args.store.trackPendingWrite?.(write2);
    return write2;
  };
  args.cancellationToken.onCancelled = () => {
    void stashAndTrack(completedResult);
  };
  args.summarizationPromise.then(async result => {
    if (!args.cancellationToken.cancelled) {
      completedResult = result;
      return;
    }
    await stashAndTrack(result);
  }).catch(() => {});
}
async function takePendingSummaryForAdoption(args) {
  const {
    ctx
  } = args;
  const record3 = await args.store.take(ctx, args.conversationId);
  if (record3 === void 0) {
    pendingSummaryAdoption.increment(ctx, 1, {
      model: "none",
      outcome: "empty"
    });
    return void 0;
  }
  pendingSummaryAgeAtTake.histogram(ctx, Date.now() - record3.createdAtMs, {
    model: record3.modelId ?? "unknown"
  });
  const abandonPrefixInvalid = () => {
    if (record3.summaryLifecycleId !== void 0) {
      emitSummaryLifecycleAbandoned(ctx, resumeSummaryLifecycle({
        ...record3,
        summaryLifecycleId: record3.summaryLifecycleId,
        summarizationModelId: record3.modelId
      }), "prefix_invalid");
    }
    return void 0;
  };
  if (record3.version !== 2) {
    pendingSummaryAdoption.increment(ctx, 1, {
      model: record3.modelId ?? "unknown",
      outcome: "rejected_version"
    });
    return void 0;
  }
  if (record3.messagesSummarizedCount > args.currentMessages.length) {
    pendingSummaryAdoption.increment(ctx, 1, {
      model: record3.modelId,
      outcome: "rejected_too_few_messages"
    });
    return abandonPrefixInvalid();
  }
  if (!args.stillWarrantsCompaction(record3)) {
    pendingSummaryAdoption.increment(ctx, 1, {
      model: record3.modelId,
      outcome: "rejected_threshold"
    });
    return void 0;
  }
  const prefixMessages = args.currentMessages.slice(0, record3.messagesSummarizedCount);
  const prefixHash = await hashMessagesPrefix(args.privacyMode, prefixMessages);
  if (prefixHash !== record3.prefixHashB64) {
    pendingSummaryAdoption.increment(ctx, 1, {
      model: record3.modelId,
      outcome: "rejected_prefix_mismatch"
    });
    logger67.info(ctx, "[summarization-adopt] Pending summary prefix mismatch; falling back to normal behavior", {
      messagesSummarizedCount: record3.messagesSummarizedCount,
      currentMessagesCount: args.currentMessages.length,
      stashAgeMs: Date.now() - record3.createdAtMs
    });
    return abandonPrefixInvalid();
  }
  const result = rehydrateSummarizationResult({
    privacyMode: args.privacyMode,
    record: record3,
    validatedPrefixMessages: prefixMessages
  });
  return {
    record: record3,
    result,
    prefixMessages
  };
}
var logger67, pendingSummaryAdoption, pendingSummaryAgeAtTake, backgroundSummarizationStashed;
var init_summarization_pending_store = __esm({
  "../agent/dist/summarization-pending-store.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_dist12();
    init_serde2();
    init_summarization_lifecycle();
    logger67 = createLogger("summarization-pending-store");
    pendingSummaryAdoption = createCounter("agent.background_summarization.pending_adoption", {
      description: "Outcomes of pending-summary adoption attempts at request start (adopted | persist_declined | rejected_prefix_mismatch | rejected_too_few_messages | rejected_threshold | rejected_version | error | empty)",
      labelNames: ["model", "outcome"]
    });
    pendingSummaryAgeAtTake = createHistogram("agent.background_summarization.pending_age_ms", {
      description: "Age of a stashed pending summary when the next request takes it; ages near the store's TTL mean stashes are expiring before the conversation returns",
      labelNames: ["model"]
    });
    backgroundSummarizationStashed = createCounter("agent.background_summarization.stashed", {
      description: "Post-turn stash outcomes for background summarizations that outlived their turn (stored | skipped_too_large | skipped_superseded | skipped_error_result | store_error)",
      labelNames: ["model", "outcome"]
    });
  }
});
function readAsyncOriginalToolCallId(args) {
  let parsedArgs;
  try {
    parsedArgs = JSON.parse(args.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
  } catch {
    return void 0;
  }
  if (typeof parsedArgs !== "object" || parsedArgs === null || Array.isArray(parsedArgs) || !("async_original_tool_call_id" in parsedArgs)) {
    return void 0;
  }
  const originalToolCallId = parsedArgs.async_original_tool_call_id;
  return typeof originalToolCallId === "string" && originalToolCallId.length > 0 ? originalToolCallId : void 0;
}
function isAskQuestionToolName(toolName) {
  const normalized = toolName.toLowerCase().replace(/_/g, "");
  return normalized === "askquestion" || normalized === "multiplechoice";
}
function collectLiveAskQuestionOriginalIds(messages) {
  const liveOriginalIds = new Set();
  for (const message of messages) {
    if (message.role !== "assistant" || !Array.isArray(message.content)) {
      continue;
    }
    for (const part of message.content) {
      if (part.type !== "tool-call" || !isAskQuestionToolName(part.toolName)) {
        continue;
      }
      const originalToolCallId = readAsyncOriginalToolCallId(part.args) ?? part.toolCallId;
      if (originalToolCallId.length > 0) {
        liveOriginalIds.add(originalToolCallId);
      }
    }
  }
  return liveOriginalIds;
}
var init_replay_horizon = __esm({
  "../agent/dist/tools/core/ask-question/replay-horizon.js"() {
    "use strict";

    init_dist12();
  }
});
var charset, escapedSequences;