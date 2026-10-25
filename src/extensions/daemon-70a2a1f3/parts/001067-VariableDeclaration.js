var init_loader3 = __esm({
  "../cursor-config/dist/mcp/loader.js"() {
    "use strict";

    init_dist29();
    MergedMcpLoader = class {
      constructor(loaders) {
        this.loaders = loaders;
      }
      async load(ctx, cache2 = true) {
        const managerResults = await Promise.allSettled(this.loaders.map(({
          loader: loader2
        }) => loader2.load(ctx, cache2)));
        const rejectedResult = managerResults.find(result => result.status === "rejected");
        if (rejectedResult) {
          await Promise.allSettled(managerResults.flatMap(result => result.status === "fulfilled" ? [result.value.closeAllClients()] : []));
          throw rejectedResult.reason;
        }
        const managers = managerResults.filter(result => result.status === "fulfilled").map(result => result.value);
        const combinedClients = {};
        for (let i = 0; i < managers.length; i++) {
          const manager = managers[i];
          const prefix = this.loaders[i].prefix;
          const clients = manager.getClients();
          for (const [name17, client] of Object.entries(clients)) {
            const prefixedName = prefix + name17;
            if (!(prefixedName in combinedClients)) {
              combinedClients[prefixedName] = client;
            }
          }
        }
        return new McpManager(combinedClients);
      }
      async loadClient(ctx, identifier2, ignoreTokens = false) {
        for (const {
          loader: loader2,
          prefix
        } of this.loaders) {
          if (!identifier2.startsWith(prefix)) {
            continue;
          }
          identifier2 = identifier2.slice(prefix.length);
          try {
            const client = await loader2.loadClient(ctx, identifier2, ignoreTokens);
            return client;
          } catch (error3) {
            if (error3 instanceof Error && error3.message.includes("not found in config")) {
              continue;
            }
            throw error3;
          }
        }
        throw new Error(`MCP client "${identifier2}" not found in config`);
      }
      clearClient(identifier2) {
        for (const {
          loader: loader2,
          prefix
        } of this.loaders) {
          if (!identifier2.startsWith(prefix)) {
            continue;
          }
          const unprefixedId = identifier2.slice(prefix.length);
          loader2.clearClient?.(unprefixedId);
        }
      }
      clearAllMcpCaches() {
        for (const {
          loader: loader2
        } of this.loaders) {
          loader2.clearAllMcpCaches?.();
        }
      }
    };
  }
});
function filterStrings(value) {
  if (!Array.isArray(value)) {
    return void 0;
  }
  return value.filter(entry => typeof entry === "string");
}
function parsePermissionsAutoRunConfig(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return void 0;
  }
  const autoRun = value;
  return {
    allowInstructions: filterStrings(autoRun.allow_instructions),
    blockInstructions: filterStrings(autoRun.block_instructions)
  };
}
function parseProjectPermissionsFileConfig(raw) {
  const errors = [];
  const parsed = parse6(raw, errors, {
    allowTrailingComma: true
  });
  if (errors.length > 0) {
    return void 0;
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    return void 0;
  }
  const config2 = parsed;
  const autoRunConfig = config2.autoReview ?? config2.autoRun;
  return {
    autoRun: parsePermissionsAutoRunConfig(autoRunConfig)
  };
}
var init_project_permissions_file_provider = __esm({
  "../cursor-config/dist/project-permissions-file-provider.js"() {
    "use strict";

    init_dist30();
    init_main();
  }
});
function filterStrings2(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.filter(t => typeof t === "string");
}
function getFieldCaseInsensitive(obj, key) {
  const lower = key.toLowerCase();
  for (const k2 of Object.keys(obj)) {
    if (k2.toLowerCase() === lower) return obj[k2];
  }
  return void 0;
}
var import_node_fs35, import_promises49, import_node_path80, PermissionsFileProvider;
var init_permissions_file_provider = __esm({
  "../cursor-config/dist/permissions-file-provider.js"() {
    "use strict";

    import_node_fs35 = require("node:fs");
    import_promises49 = require("node:fs/promises");
    import_node_path80 = require("node:path");
    init_main();
    init_paths3();
    init_project_permissions_file_provider();
    PermissionsFileProvider = class _PermissionsFileProvider {
      constructor(permissions, autoRunInstructions) {
        this.permissions = permissions;
        this.autoRunInstructions = autoRunInstructions;
      }
      static getPermissionsFilePath() {
        return (0, import_node_path80.join)(getConfigDir(), "permissions.json");
      }
      static async load(filePath) {
        const path57 = filePath ?? _PermissionsFileProvider.getPermissionsFilePath();
        if (!(0, import_node_fs35.existsSync)(path57)) {
          return void 0;
        }
        try {
          const raw = await (0, import_promises49.readFile)(path57, "utf8");
          const parsed = parse6(raw);
          if (!parsed || typeof parsed !== "object") {
            return void 0;
          }
          const mcpEntries = filterStrings2(getFieldCaseInsensitive(parsed, "mcpAllowlist"));
          const terminalEntries = filterStrings2(getFieldCaseInsensitive(parsed, "terminalAllowlist"));
          const autoRunConfig = getFieldCaseInsensitive(parsed, "autoReview") ?? getFieldCaseInsensitive(parsed, "autoRun");
          const autoRun = parsePermissionsAutoRunConfig(autoRunConfig);
          const autoRunInstructions = {
            allowInstructions: autoRun?.allowInstructions ?? [],
            blockInstructions: autoRun?.blockInstructions ?? []
          };
          if (mcpEntries.length === 0 && terminalEntries.length === 0 && autoRunInstructions.allowInstructions.length === 0 && autoRunInstructions.blockInstructions.length === 0) {
            return void 0;
          }
          const allow = [...terminalEntries.map(cmd => `Shell(${cmd})`), ...mcpEntries.map(entry => `Mcp(${entry})`)];
          return new _PermissionsFileProvider({
            allow,
            deny: []
          }, autoRunInstructions);
        } catch {
          return void 0;
        }
      }
      async getPermissions() {
        return {
          allow: this.permissions.allow,
          deny: this.permissions.deny,
          approvalMode: "unrestricted",
          userConfiguredPolicy: {
            type: "insecure_none"
          }
        };
      }
      getAutoRunInstructions() {
        return {
          allowInstructions: [...this.autoRunInstructions.allowInstructions],
          blockInstructions: [...this.autoRunInstructions.blockInstructions]
        };
      }
      async updatePermissions(transformer) {
        void transformer;
      }
    };
  }
});
var init_dist31 = __esm({
  "../cursor-config/dist/index.js"() {
    "use strict";

    init_auth3();
    init_dashboard();
    init_loader3();
    init_paths3();
    init_permissions_file_provider();
    init_project_permissions_file_provider();
  }
});
function projectPermissionsAutoRunFromProto(instructions) {
  if (instructions === void 0) {
    return void 0;
  }
  const allowInstructions = instructions.allowInstructions.filter(instruction => instruction.length > 0);
  const blockInstructions = instructions.blockInstructions.filter(instruction => instruction.length > 0);
  if (allowInstructions.length === 0 && blockInstructions.length === 0) {
    return void 0;
  }
  return {
    allowInstructions,
    blockInstructions
  };
}
function smartModeAutoRunInstructionsFromProtos({
  userPermissionsAutoRun,
  projectPermissionsAutoRun,
  adminPermissionsAutoRun
}) {
  const adminAutoRunInstructions = projectPermissionsAutoRunFromProto(adminPermissionsAutoRun);
  if (adminAutoRunInstructions !== void 0) {
    return {
      projectAutoRunInstructions: adminAutoRunInstructions,
      hasAdminOverride: true
    };
  }
  return {
    userAutoRunInstructions: projectPermissionsAutoRunFromProto(userPermissionsAutoRun),
    projectAutoRunInstructions: projectPermissionsAutoRunFromProto(projectPermissionsAutoRun),
    hasAdminOverride: false
  };
}
var init_smart_mode_permissions_instructions = __esm({
  "../agent/dist/utils/smart-mode-permissions-instructions.js"() {
    "use strict";
  }
});
function resolveWriteBarrierTimeoutMs(config2) {
  return config2.resolveWriteBarrierTimeoutMs?.() ?? config2.featureFlags?.writeBarrierTimeoutMs;
}
function hasAutoRunInstructions(instructions) {
  return instructions !== void 0 && (instructions.allowInstructions.length > 0 || instructions.blockInstructions.length > 0);
}
async function loadUserPermissionsFileAutoRunInstructions(ctx) {
  try {
    const provider = await PermissionsFileProvider.load();
    const instructions = provider?.getAutoRunInstructions();
    const result = hasAutoRunInstructions(instructions) ? instructions : void 0;
    return result;
  } catch (error3) {
    logger71.warn(ctx, "Failed to load user permissions auto-run instructions", {
      error: error3 instanceof Error ? error3.message : String(error3)
    });
    return void 0;
  }
}
function getUserPermissionsFileAutoRunInstructions(ctx, config2, requestContext) {
  if (!config2.smartModeClassifierMode && !config2.smartModeClassifierShadowMode) {
    return Promise.resolve(void 0);
  }
  const {
    userAutoRunInstructions,
    hasAdminOverride
  } = smartModeAutoRunInstructionsFromProtos(requestContext);
  if (hasAdminOverride) {
    return Promise.resolve(void 0);
  }
  if (userAutoRunInstructions !== void 0) {
    return Promise.resolve(userAutoRunInstructions);
  }
  return loadUserPermissionsFileAutoRunInstructions(ctx);
}
function getProjectPermissionsFileAutoRunInstructions(requestContext) {
  const {
    projectAutoRunInstructions
  } = smartModeAutoRunInstructionsFromProtos(requestContext);
  return projectAutoRunInstructions;
}
async function buildSummarizationToolContext(args) {
  const {
    ctx,
    config: config2,
    stateHandler,
    requestContext
  } = args;
  const toolsBuildStartMs = performance.now();
  const toolSetHandle = args.toolsGenerator({
    resourceAccessor: args.resourceAccessor,
    stateHandler,
    agentSessionId: config2.agentSessionId,
    mcpTools: args.mcpTools,
    repositoryInfos: args.repositoryInfos,
    blobStore: stateHandler.getBlobStore(),
    mode: args.mode,
    loggingContext: ctx,
    requestContext,
    fileOperationLockManager: args.fileOperationLockManager,
    smartModeClassifierMode: config2.smartModeClassifierMode,
    smartModeClassifierShadowMode: config2.smartModeClassifierShadowMode,
    autoRejectFirstAskQuestion: config2.autoRejectFirstAskQuestion
  });
  ctx.get(cloudAgentTurnPrepGlueMsRecorderKey)?.("toolsBuildMs", performance.now() - toolsBuildStartMs);
  const tools = toolSetHandle.getStaticTools();
  const userAutoRunInstructions = await getUserPermissionsFileAutoRunInstructions(ctx, config2, requestContext);
  const projectAutoRunInstructions = getProjectPermissionsFileAutoRunInstructions(requestContext);
  const extraT = {
    repositoryInfos: args.repositoryInfos,
    shouldQueryProd: requestContext.repositoryInfoShouldQueryProd,
    stateHandler,
    modelVendor: config2.modelInfo?.vendor,
    enableToolArgPreservation: config2.enableToolArgPreservation === true,
    enableHookAdditionalContext: config2.featureFlags?.enableHookAdditionalContext === true,
    enableAgentStoreConflictNoticeCollector: config2.featureFlags?.enableAgentStoreConflictNotices === true,
    enableAgentStoreConflictNotices: config2.featureFlags?.enableAgentStoreConflictNotices === true,
    writeBarrierTimeoutMs: resolveWriteBarrierTimeoutMs(config2),
    onWriteBarrier: config2.recordAgentStoreWriteBarrier,
    workspacePaths: requestContext.env?.workspacePaths,
    userAutoRunInstructions,
    projectAutoRunInstructions,
    cursorRules: getAllRules(requestContext, config2.nonFileRules, config2.featureFlags),
    agentSkills: requestContext.agentSkills ?? [],
    contextInjectionSignal: args.contextInjectionSignal
  };
  return {
    tools,
    extraT,
    descriptionProps: toolSetHandle.getDescriptionProps(),
    toolSetHandle
  };
}
var logger71;
var init_summarization_tool_context = __esm({
  "../agent/dist/actions/summarization-tool-context.js"() {
    "use strict";

    init_dist();
    init_dist31();
    init_request_id();
    init_smart_mode_permissions_instructions();
    init_common12();
    logger71 = createLogger("@anysphere/agent:summarization-tool-context");
  }
});
function uxStatsSizeBucket(length) {
  if (length < KB) {
    return "lt_1kb";
  }
  if (length < 10 * KB) {
    return "1kb_10kb";
  }
  if (length < 100 * KB) {
    return "10kb_100kb";
  }
  return "gte_100kb";
}
function uxStatsPatternImpl(pattern, replaceRe2js) {
  if (!replaceRe2js) {
    return "re2js";
  }
  return FLAG_ON_IMPL[pattern];
}
function timeUxStatsPattern(samples, pattern, replaceRe2js, run) {
  const start = performance.now();
  try {
    return run();
  } finally {
    samples.push({
      pattern,
      impl: uxStatsPatternImpl(pattern, replaceRe2js),
      durationMs: performance.now() - start
    });
  }
}
function recordFinalAssistantMessageUxStatsDurations(ctx, timings) {
  const sizeBucket = timings.sizeBucket;
  for (const sample of timings.patterns) {
    patternDuration.histogram(ctx, sample.durationMs, {
      pattern: sample.pattern,
      impl: sample.impl,
      size_bucket: sizeBucket
    });
  }
  totalDuration.histogram(ctx, timings.totalDurationMs, {
    size_bucket: sizeBucket,
    replace_re2js: timings.replaceRe2js ? "true" : "false"
  });
}
var UX_STATS_PATTERN_DURATION_METRIC, UX_STATS_DURATION_METRIC, UX_STATS_TIMED_PATTERNS, KB, FLAG_ON_IMPL, patternDuration, totalDuration;
var init_final_assistant_message_ux_stats_timing = __esm({
  "../agent/dist/actions/user-message-action/final-assistant-message-ux-stats-timing.js"() {
    "use strict";

    init_dist4();
    UX_STATS_PATTERN_DURATION_METRIC = "agent.turn.final_assistant_message_ux_stats.pattern_duration_ms";
    UX_STATS_DURATION_METRIC = "agent.turn.final_assistant_message_ux_stats.duration_ms";
    UX_STATS_TIMED_PATTERNS = ["word", "inlineCode", "sentenceTerminator", "heading", "listItem", "markdownLink"];
    KB = 1024;
    FLAG_ON_IMPL = {
      word: "native",
      inlineCode: "native",
      sentenceTerminator: "native",
      heading: "scan",
      listItem: "scan",
      markdownLink: "scan"
    };
    patternDuration = createHistogram(UX_STATS_PATTERN_DURATION_METRIC, {
      description: "Duration of one final-assistant-message UX stats pattern counter",
      labelNames: ["pattern", "impl", "size_bucket"]
    });
    totalDuration = createHistogram(UX_STATS_DURATION_METRIC, {
      description: "Duration of the final-assistant-message UX stats call",
      labelNames: ["size_bucket", "replace_re2js"]
    });
  }
});
function countNativeExec(pattern, text4) {
  pattern.lastIndex = 0;
  let count2 = 0;
  while (pattern.exec(text4) !== null) {
    count2 += 1;
  }
  return count2;
}
function countWordMatches(text4) {
  return countNativeExec(WORD_PATTERN, text4);
}
function countInlineCodeMatches(text4) {
  return countNativeExec(INLINE_CODE_PATTERN, text4);
}
function countSentenceTerminatorMatches(text4) {
  const pattern = SENTENCE_TERMINATOR_PATTERN;
  pattern.lastIndex = 0;
  let count2 = 0;
  let match2;
  while ((match2 = pattern.exec(text4)) !== null) {
    count2 += 1;
    if (match2[0].length === 0) {
      pattern.lastIndex += 1;
    }
  }
  return count2;
}
function isRe2Whitespace(code) {
  return code === 32 || code === 10 || code === 9 || code === 13 || code === 12;
}
function codePointEnd(text4, index, length) {
  const code = text4.charCodeAt(index);
  if (code >= 55296 && code <= 56319 && index + 1 < length) {
    const next = text4.charCodeAt(index + 1);
    if (next >= 56320 && next <= 57343) {
      return index + 2;
    }
  }
  return index + 1;
}
function nextLineStart(text4, index) {
  const newline = text4.indexOf("\n", index);
  return newline < 0 ? -1 : newline + 1;
}
function matchHeadingAt(text4, start, length) {
  let index = start;
  let leading = 0;
  while (leading < 3 && index < length && isRe2Whitespace(text4.charCodeAt(index))) {
    index += 1;
    leading += 1;
  }
  if (index >= length || text4.charCodeAt(index) !== HASH) {
    return -1;
  }
  let hashes = 0;
  while (hashes < 6 && index < length && text4.charCodeAt(index) === HASH) {
    index += 1;
    hashes += 1;
  }
  if (index < length && text4.charCodeAt(index) === HASH) {
    return -1;
  }
  if (index >= length || !isRe2Whitespace(text4.charCodeAt(index))) {
    return -1;
  }
  do {
    index += 1;
  } while (index < length && isRe2Whitespace(text4.charCodeAt(index)));
  if (index >= length) {
    return -1;
  }
  return codePointEnd(text4, index, length);
}
function countHeadingMatches(text4) {
  const length = text4.length;
  let count2 = 0;
  let index = 0;
  while (index < length) {
    const end = matchHeadingAt(text4, index, length);
    const next = nextLineStart(text4, end >= 0 ? end : index);
    if (end >= 0) {
      count2 += 1;
    }
    if (next < 0) {
      break;
    }
    index = next;
  }
  return count2;
}
function skipRe2Whitespace(text4, index, end) {
  while (index < end && isRe2Whitespace(text4.charCodeAt(index))) {
    index += 1;
  }
  return index;
}
function listMarkerEnd(text4, index, end) {
  if (index >= end) {
    return -1;
  }
  const code = text4.charCodeAt(index);
  if (code === 45 || code === 42 || code === 43) {
    const cursor2 = index + 1;
    if (cursor2 >= end || !isRe2Whitespace(text4.charCodeAt(cursor2))) {
      return -1;
    }
    return skipRe2Whitespace(text4, cursor2 + 1, end);
  }
  if (code < DIGIT_0 || code > DIGIT_9) {
    return -1;
  }
  let cursor = index + 1;
  while (cursor < end) {
    const digit = text4.charCodeAt(cursor);
    if (digit < DIGIT_0 || digit > DIGIT_9) {
      break;
    }
    cursor += 1;
  }
  if (cursor >= end) {
    return -1;
  }
  const separator = text4.charCodeAt(cursor);
  if (separator !== 46 && separator !== 41) {
    return -1;
  }
  cursor += 1;
  if (cursor >= end || !isRe2Whitespace(text4.charCodeAt(cursor))) {
    return -1;
  }
  return skipRe2Whitespace(text4, cursor + 1, end);
}
function lineStartAtOrAfter(text4, index, end) {
  if (index >= end) {
    return end;
  }
  if (index === 0 || text4.charCodeAt(index - 1) === 10) {
    return index;
  }
  const newline = text4.indexOf("\n", index);
  return newline < 0 ? end : newline + 1;
}
function countListItemMatches(text4) {
  const end = text4.length;
  let count2 = 0;
  let index = 0;
  while (index < end) {
    const markerAt = skipRe2Whitespace(text4, index, end);
    const matchEnd = listMarkerEnd(text4, markerAt, end);
    if (matchEnd >= 0) {
      count2 += 1;
      index = lineStartAtOrAfter(text4, matchEnd, end);
    } else {
      const newline = text4.indexOf("\n", markerAt);
      index = newline < 0 ? end : newline + 1;
    }
  }
  return count2;
}
function countMarkdownLinkMatches(text4) {
  const length = text4.length;
  if (length < 6) {
    return 0;
  }
  let count2 = 0;
  let index = 0;
  let parenAbsentFrom = length + 1;
  let closeCacheFrom = -1;
  let closeCacheAt = -2;
  let newlineCacheFrom = -1;
  let newlineCacheAt = -2;
  const nextClose = from2 => {
    if (closeCacheFrom >= 0 && from2 >= closeCacheFrom && (closeCacheAt < 0 || from2 <= closeCacheAt)) {
      return closeCacheAt;
    }
    const found = text4.indexOf("]", from2);
    closeCacheFrom = from2;
    closeCacheAt = found;
    return found;
  };
  const nextNewline = from2 => {
    if (newlineCacheFrom >= 0 && from2 >= newlineCacheFrom && (newlineCacheAt < 0 || from2 <= newlineCacheAt)) {
      return newlineCacheAt;
    }
    const found = text4.indexOf("\n", from2);
    newlineCacheFrom = from2;
    newlineCacheAt = found;
    return found;
  };
  while (index < length) {
    const open8 = text4.indexOf("[", index);
    if (open8 < 0) {
      break;
    }
    const close = nextClose(open8 + 1);
    const newline = nextNewline(open8 + 1);
    const bracketFirst = close >= 0 && (newline < 0 || close < newline);
    if (!bracketFirst) {
      index = newline < 0 ? length : newline + 1;
      continue;
    }
    if (close === open8 + 1) {
      index = close;
      continue;
    }
    if (close + 1 >= length || text4.charCodeAt(close + 1) !== LINK_LPAREN) {
      index = close + 1;
      continue;
    }
    const urlStart = close + 2;
    if (urlStart >= length || urlStart >= parenAbsentFrom) {
      index = urlStart > length ? length : urlStart;
      continue;
    }
    const endParen = text4.indexOf(")", urlStart);
    if (endParen < 0) {
      parenAbsentFrom = urlStart;
      index = urlStart;
      continue;
    }
    if (endParen === urlStart) {
      index = close + 1;
      continue;
    }
    count2 += 1;
    index = endParen + 1;
  }
  return count2;
}
var WORD_PATTERN, INLINE_CODE_PATTERN, SENTENCE_TERMINATOR_PATTERN, HASH, DIGIT_0, DIGIT_9, LINK_LPAREN;
var init_final_assistant_message_builtin_patterns = __esm({
  "../agent/dist/actions/user-message-action/final-assistant-message-builtin-patterns.js"() {
    "use strict";

    WORD_PATTERN = /[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*/gu;
    INLINE_CODE_PATTERN = /`[^`\n]+`/g;
    SENTENCE_TERMINATOR_PATTERN = /[.!?](?:[ \t\n\f\r]|$)/g;
    HASH = 35;
    DIGIT_0 = 48;
    DIGIT_9 = 57;
    LINK_LPAREN = 40;
  }
});
function extractCursorProviderOptions2(message) {
  const providerOptions = message.providerOptions;
  return providerOptions?.cursor;
}
function warnIfLongTrailingUserMessageRun(ctx, messages, invocationId) {
  const lastMessage = messages[messages.length - 1];
  if (lastMessage?.role !== "user") {
    return;
  }
  let trailingConsecutiveUserMessages = 0;
  for (let idx = messages.length - 1; idx >= 0; idx -= 1) {
    const message = messages[idx];
    if (message.role !== "user") {
      break;
    }
    if (isSyntheticUserMessage(message)) {
      continue;
    }
    trailingConsecutiveUserMessages += 1;
  }
  if (trailingConsecutiveUserMessages <= CONSECUTIVE_USER_MESSAGE_WARNING_THRESHOLD) {
    return;
  }
  let distanceToLastAssistant = -1;
  for (let idx = messages.length - 1; idx >= 0; idx -= 1) {
    if (messages[idx].role === "assistant") {
      distanceToLastAssistant = messages.length - 1 - idx;
      break;
    }
  }
  const tailMessages = messages.slice(-TAIL_INSPECTION_WINDOW);
  const tailRoles = tailMessages.map(message => message.role);
  const tailCursorMessageIds = [];
  const tailCursorRequestIds = [];
  for (const message of tailMessages) {
    const cursor = extractCursorProviderOptions2(message);
    if (cursor?.messageId !== void 0) {
      tailCursorMessageIds.push(cursor.messageId);
    }
    if (cursor?.requestId !== void 0) {
      tailCursorRequestIds.push(cursor.requestId);
    }
  }
  const tailDistinctCursorMessageIdCount = new Set(tailCursorMessageIds).size;
  const tailDistinctCursorRequestIdCount = new Set(tailCursorRequestIds).size;
  logger72.warn(ctx, "Turn contains unusually long trailing run of consecutive user messages", {
    trailingConsecutiveUserMessages,
    threshold: CONSECUTIVE_USER_MESSAGE_WARNING_THRESHOLD,
    totalMessages: messages.length,
    invocationId,
    distanceToLastAssistant,
    tailInspectionWindow: TAIL_INSPECTION_WINDOW,
    tailRoles,
    tailCursorMessageIdCount: tailCursorMessageIds.length,
    tailDistinctCursorMessageIdCount,
    hasDuplicateTailCursorMessageIds: tailDistinctCursorMessageIdCount < tailCursorMessageIds.length,
    tailCursorRequestIdCount: tailCursorRequestIds.length,
    tailDistinctCursorRequestIdCount,
    hasDuplicateTailCursorRequestIds: tailDistinctCursorRequestIdCount < tailCursorRequestIds.length
  });
}
var logger72, CONSECUTIVE_USER_MESSAGE_WARNING_THRESHOLD, TAIL_INSPECTION_WINDOW;
var init_user_message_run_warning = __esm({
  "../agent/dist/actions/user-message-action/user-message-run-warning.js"() {
    "use strict";

    init_dist();
    init_synthetic_user_message();
    logger72 = createLogger("@anysphere/agent");
    CONSECUTIVE_USER_MESSAGE_WARNING_THRESHOLD = 3;
    TAIL_INSPECTION_WINDOW = 12;
  }
});
function getSignificantOverageThreshold(maxTokens) {
  return Math.min(.25 * maxTokens, 5e4);
}
function isSignificantlyOverTokenLimit({
  usedTokens,
  maxTokens
}) {
  return maxTokens > 0 && usedTokens > maxTokens + getSignificantOverageThreshold(maxTokens);
}
function logBackgroundSummarizationFailure(promise, modelId, loggerBackend) {
  promise.catch(err => {
    logger73.error(createContext().with(loggerKey, loggerBackend), "Background summarization failed", {
      error: err,
      summarizationMode: "unspecified",
      triggerReason: "unspecified",
      model: modelId
    });
  });
}
function alternateModelIdForAnalytics(selection) {
  return selection.alternate === "parent" ? "same_as_parent" : selection.alternate.modelId;
}
function countAssistantMessages(responseMessages) {
  return responseMessages.filter(message => message.role === "assistant").length;
}
function extractAssistantText(message) {
  if (message.role !== "assistant") {
    return void 0;
  }
  if (typeof message.content === "string") {
    return message.content;
  }
  if (!Array.isArray(message.content)) {
    return "";
  }
  return message.content.map(part => {
    if (typeof part === "object" && part !== null && "type" in part && part.type === "text" && "text" in part && typeof part.text === "string") {
      return part.text;
    }
    return "";
  }).join("");
}
function containsToolCall(responseMessages) {
  return responseMessages.some(message => message.role === "tool" || message.role === "assistant" && Array.isArray(message.content) && message.content.some(part => part.type === "tool-call"));
}
function countRegexMatches(text4, pattern) {
  const matcher = pattern.matcher(text4);
  let count2 = 0;
  while (matcher.find()) {
    count2 += 1;
  }
  return count2;
}
function compileFinalAssistantMessageUxStatsPatterns(replaceRe2js) {
  return {
    word: replaceRe2js ? void 0 : RE2JS.compile("[\\p{L}\\p{N}]+(?:['-][\\p{L}\\p{N}]+)*"),
    sentenceTerminator: replaceRe2js ? void 0 : RE2JS.compile("[.!?](?:\\s|$)"),
    heading: replaceRe2js ? void 0 : RE2JS.compile("^\\s{0,3}#{1,6}\\s+\\S", RE2JS.MULTILINE),
    listItem: replaceRe2js ? void 0 : RE2JS.compile("^\\s*(?:[-*+]\\s+|\\d+[.)]\\s+)", RE2JS.MULTILINE),
    inlineCode: replaceRe2js ? void 0 : RE2JS.compile("`[^`\\n]+`"),
    markdownLink: replaceRe2js ? void 0 : RE2JS.compile("\\[[^\\]\\n]+\\]\\([^)]+\\)"),
    replaceRe2js
  };
}
function countWords(text4, patterns) {
  if (patterns.replaceRe2js) {
    return countWordMatches(text4);
  }
  const word = patterns.word;
  if (word === void 0) {
    throw new Error("word pattern was not compiled");
  }
  return countRegexMatches(text4, word);
}
function countInlineCode(text4, patterns) {
  if (patterns.replaceRe2js) {
    return countInlineCodeMatches(text4);
  }
  const inlineCode = patterns.inlineCode;
  if (inlineCode === void 0) {
    throw new Error("inline code pattern was not compiled");
  }
  return countRegexMatches(text4, inlineCode);
}
function countLines2(text4) {
  if (text4.length === 0) {
    return 0;
  }
  let lineCount = 1;
  for (let index = 0; index < text4.length; index += 1) {
    const char = text4[index];
    if (char === "\n") {
      lineCount += 1;
    } else if (char === "\r") {
      lineCount += 1;
      if (text4[index + 1] === "\n") {
        index += 1;
      }
    }
  }
  return lineCount;
}
function countParagraphs(text4) {
  const trimmedText = text4.trim();
  if (trimmedText.length === 0) {
    return 0;
  }
  let paragraphCount = 1;
  let newlineCountInWhitespaceRun = 0;
  let countedCurrentWhitespaceRun = false;
  for (let index = 0; index < trimmedText.length; index += 1) {
    const char = trimmedText[index];
    const isNewline = char === "\n" || char === "\r";
    if (isNewline) {
      newlineCountInWhitespaceRun += 1;
      if (newlineCountInWhitespaceRun >= 2 && !countedCurrentWhitespaceRun) {
        paragraphCount += 1;
        countedCurrentWhitespaceRun = true;
      }
      if (char === "\r" && trimmedText[index + 1] === "\n") {
        index += 1;
      }
      continue;
    }
    if (!isWhitespace(char)) {
      newlineCountInWhitespaceRun = 0;
      countedCurrentWhitespaceRun = false;
    }
  }
  return paragraphCount;
}
function countSentences(text4, patterns, samples) {
  const trimmedText = text4.trim();
  if (trimmedText.length === 0) {
    timeUxStatsPattern(samples, "sentenceTerminator", patterns.replaceRe2js, () => 0);
    return 0;
  }
  const terminalPunctuationCount = timeUxStatsPattern(samples, "sentenceTerminator", patterns.replaceRe2js, () => countSentenceTerminators(trimmedText, patterns));
  return terminalPunctuationCount === 0 ? 1 : terminalPunctuationCount;
}
function countSentenceTerminators(text4, patterns) {
  if (patterns.replaceRe2js) {
    return countSentenceTerminatorMatches(text4);
  }
  const sentenceTerminator = patterns.sentenceTerminator;
  if (sentenceTerminator === void 0) {
    throw new Error("sentence terminator pattern was not compiled");
  }
  return countRegexMatches(text4, sentenceTerminator);
}
function countHeadings(text4, patterns) {
  if (patterns.replaceRe2js) {
    return countHeadingMatches(text4);
  }
  const heading = patterns.heading;
  if (heading === void 0) {
    throw new Error("heading pattern was not compiled");
  }
  return countRegexMatches(text4, heading);
}
function countListItems(text4, patterns) {
  if (patterns.replaceRe2js) {
    return countListItemMatches(text4);
  }
  const listItem = patterns.listItem;
  if (listItem === void 0) {
    throw new Error("list item pattern was not compiled");
  }
  return countRegexMatches(text4, listItem);
}
function countMarkdownLinks(text4, patterns) {
  if (patterns.replaceRe2js) {
    return countMarkdownLinkMatches(text4);
  }
  const markdownLink = patterns.markdownLink;
  if (markdownLink === void 0) {
    throw new Error("markdown link pattern was not compiled");
  }
  return countRegexMatches(text4, markdownLink);
}
function isWhitespace(char) {
  return char.trim().length === 0;
}
function getFenceMarker(line) {
  const trimmedStart = line.trimStart();
  if (trimmedStart.startsWith("```")) {
    return "```";
  }
  if (trimmedStart.startsWith("~~~")) {
    return "~~~";
  }
  return void 0;
}
function getNextLineWithEnding(text4, startIndex) {
  let lineEndIndex = startIndex;
  while (lineEndIndex < text4.length && text4[lineEndIndex] !== "\n" && text4[lineEndIndex] !== "\r") {
    lineEndIndex += 1;
  }
  let nextIndex = lineEndIndex;
  if (nextIndex < text4.length) {
    if (text4[nextIndex] === "\r" && text4[nextIndex + 1] === "\n") {
      nextIndex += 2;
    } else {
      nextIndex += 1;
    }
  }
  return {
    line: text4.slice(startIndex, lineEndIndex),
    lineWithEnding: text4.slice(startIndex, nextIndex),
    nextIndex
  };
}
function extractFencedCodeBlockStats(text4) {
  let count2 = 0;
  let textWithoutFencedCodeBlocks = "";
  let pendingFenceMarker;
  let pendingFenceText = "";
  for (let index = 0; index < text4.length;) {
    const {
      line,
      lineWithEnding,
      nextIndex
    } = getNextLineWithEnding(text4, index);
    index = nextIndex;
    const marker17 = getFenceMarker(line);
    if (pendingFenceMarker === void 0) {
      if (marker17 === void 0) {
        textWithoutFencedCodeBlocks += lineWithEnding;
      } else {
        pendingFenceMarker = marker17;
        pendingFenceText = lineWithEnding;
      }
      continue;
    }
    pendingFenceText += lineWithEnding;
    if (marker17 === pendingFenceMarker) {
      count2 += 1;
      textWithoutFencedCodeBlocks += "\n";
      pendingFenceMarker = void 0;
      pendingFenceText = "";
    }
  }
  if (pendingFenceMarker !== void 0) {
    textWithoutFencedCodeBlocks += pendingFenceText;
  }
  return {
    count: count2,
    textWithoutFencedCodeBlocks
  };
}
function analyzeAssistantMessageUxStats(text4, replaceRe2js) {
  const totalStart = performance.now();
  const samples = [];
  const patterns = compileFinalAssistantMessageUxStatsPatterns(replaceRe2js);
  const {
    count: codeBlockCount,
    textWithoutFencedCodeBlocks
  } = extractFencedCodeBlockStats(text4);
  const stats = {
    character_count: text4.length,
    word_count: timeUxStatsPattern(samples, "word", replaceRe2js, () => countWords(text4, patterns)),
    line_count: countLines2(text4),
    paragraph_count: countParagraphs(text4),
    sentence_count: countSentences(text4, patterns, samples),
    heading_count: timeUxStatsPattern(samples, "heading", replaceRe2js, () => countHeadings(textWithoutFencedCodeBlocks, patterns)),
    list_item_count: timeUxStatsPattern(samples, "listItem", replaceRe2js, () => countListItems(textWithoutFencedCodeBlocks, patterns)),
    code_block_count: codeBlockCount,
    inline_code_count: timeUxStatsPattern(samples, "inlineCode", replaceRe2js, () => countInlineCode(textWithoutFencedCodeBlocks, patterns)),
    link_count: timeUxStatsPattern(samples, "markdownLink", replaceRe2js, () => countMarkdownLinks(textWithoutFencedCodeBlocks, patterns))
  };
  return {
    stats,
    timings: {
      sizeBucket: uxStatsSizeBucket(text4.length),
      replaceRe2js,
      totalDurationMs: performance.now() - totalStart,
      patterns: samples
    }
  };
}
function getFinalAssistantMessageUxStatsObservation(responseMessages, options2) {
  const finalMessage = responseMessages.at(-1);
  if (finalMessage === void 0) {
    return void 0;
  }
  const assistantText = extractAssistantText(finalMessage);
  if (assistantText === void 0) {
    return void 0;
  }
  return analyzeAssistantMessageUxStats(assistantText, options2?.replaceRe2js === true);
}
function getFinalAssistantMessageCharacterCount(responseMessages) {
  const finalMessage = responseMessages.at(-1);
  if (finalMessage === void 0) {
    return void 0;
  }
  return extractAssistantText(finalMessage)?.length;
}
function hasReflectGeneralToolCall(responseMessages, toolCallIdentityResolver) {
  for (const message of responseMessages) {
    if (!Array.isArray(message.content)) {
      continue;
    }
    for (const part of message.content) {
      if ((part.type === "tool-call" || part.type === "tool-result") && part.toolName === "Reflect") {
        return true;
      }
      if (part.type === "tool-call" && toolCallIdentityResolver.resolveToolCallIdentity({
        toolName: part.toolName,
        args: part.args
      })?.toolIdentifier === "REFLECT_GENERAL") {
        return true;
      }
    }
  }
  return false;
}
function trailingToolBatchHasFailure(messages) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message?.role !== "tool") {
      break;
    }
    const highLevelResult = message.providerOptions?.cursor?.highLevelToolCallResult;
    if (highLevelResult?.isError !== false) {
      return true;
    }
  }
  return false;
}
function isTrailingTaskToolCallMessage(messages, taskToolName, toolCallIdentityResolver) {
  if (taskToolName === void 0) {
    return false;
  }
  const lastMessage = messages.at(-1);
  if (lastMessage?.role !== "assistant" || !Array.isArray(lastMessage.content)) {
    return false;
  }
  for (const part of lastMessage.content) {
    if (part?.type !== "tool-call") {
      continue;
    }
    if (part.toolName === taskToolName) {
      return true;
    }
    if (toolCallIdentityResolver?.resolveToolCallIdentity({
      toolName: part.toolName,
      args: part.args
    })?.toolIdentifier === "TASK") {
      return true;
    }
  }
  return false;
}