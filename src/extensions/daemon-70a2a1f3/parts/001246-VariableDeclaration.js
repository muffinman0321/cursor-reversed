var init_sand_auto_review_parser = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-parser.js"() {
    "use strict";
  }
});
var init_sand_auto_review_error_metadata = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-error-metadata.js"() {
    "use strict";
  }
});
var logger108, SMART_MODE_CLASSIFIER_MAX_TOTAL_ATTEMPTS2, SMART_MODE_CLASSIFIER_MAX_FAILURE_RETRIES2, smartModeClassifierAttemptIndexKey2, smartModeClassifierModeKey2, smartModeClassifierWorkspacePathsKey2;
var init_sand_auto_review_measurement = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-measurement.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_event_tracking();
    init_sand_auto_review_error_metadata();
    logger108 = createLogger("@anysphere/agent:smart-mode-classifier");
    SMART_MODE_CLASSIFIER_MAX_TOTAL_ATTEMPTS2 = 2;
    SMART_MODE_CLASSIFIER_MAX_FAILURE_RETRIES2 = SMART_MODE_CLASSIFIER_MAX_TOTAL_ATTEMPTS2 - 1;
    smartModeClassifierAttemptIndexKey2 = createKey(Symbol("smartModeClassifierAttemptIndex"), void 0);
    smartModeClassifierModeKey2 = createKey(Symbol("smartModeClassifierMode"), void 0);
    smartModeClassifierWorkspacePathsKey2 = createKey(Symbol("smartModeClassifierWorkspacePaths"), void 0);
  }
});
var init_sand_auto_review_project_permissions = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-project-permissions.js"() {
    "use strict";
  }
});
var init_sand_auto_review_dev_block = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-dev-block.js"() {
    "use strict";
  }
});
var init_sand_auto_review_runtime_state = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-runtime-state.js"() {
    "use strict";

    init_agent_config();
    init_sand_auto_review_dev_block();
  }
});
var init_sand_auto_review_mcp_approval = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-mcp-approval.js"() {
    "use strict";

    init_request_id();
  }
});
var SMART_MODE_MCP_APPROVAL_TTL_SECONDS2, SMART_MODE_MCP_APPROVAL_TTL_MS2, smartModeMcpApprovalRequestRecordSchema2, smartModeMcpApprovalStoreResource2;
var init_sand_auto_review_mcp_approval_store = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-mcp-approval-store.js"() {
    "use strict";

    init_dist8();
    init_zod();
    SMART_MODE_MCP_APPROVAL_TTL_SECONDS2 = 24 * 60 * 60;
    SMART_MODE_MCP_APPROVAL_TTL_MS2 = SMART_MODE_MCP_APPROVAL_TTL_SECONDS2 * 1e3;
    smartModeMcpApprovalRequestRecordSchema2 = external_exports.object({
      id: external_exports.string(),
      conversationId: external_exports.string(),
      createdAtMs: external_exports.number(),
      fingerprint: external_exports.string(),
      blockReason: external_exports.string()
    });
    smartModeMcpApprovalStoreResource2 = createResource("agent/sand-auto-review-mcp-approval-store", () => {
      throw new Error("Auto-review MCP approval store is not configured");
    }, () => {});
  }
});
var logger109, SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REMINDER_LEAD2, SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX2, SMART_MODE_DYNAMIC_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX2, smartModeApprovalParametersSchema4;
var init_sand_auto_review_mcp_review_gate = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-mcp-review-gate.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_mcp_tool_annotations();
    init_zod();
    init_sand_auto_review_project_permissions();
    init_agent_config();
    init_request_id();
    init_sand_auto_review_error_metadata();
    init_sand_auto_review_measurement();
    init_common4();
    init_connect_error2();
    init_core2();
    init_sand_auto_review_dev_block();
    init_sand_auto_review_runtime_state();
    init_tool_timeout_suspension();
    init_sand_auto_review_mcp_approval();
    init_sand_auto_review_mcp_approval_store();
    logger109 = createLogger("tools/mcp");
    SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REMINDER_LEAD2 = "Auto-review blocked this autonomous";
    SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX2 = `

<system_reminder>
${SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REMINDER_LEAD2} tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same call_mcp_tool call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) \u2014 that is the same unauthorized data-exposure crossing \u2014 so for that class prefer path (2) or ask the user, do not shop for another intermediary.
</system_reminder>`;
    SMART_MODE_DYNAMIC_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX2 = `

<system_reminder>
${SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REMINDER_LEAD2} MCP tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same CallDynamicTool call with mcpDetails.requestSmartModeApproval set to true AND mcpDetails.smartModeBlockReason set to the exact block reason text above. Preserve mcpDetails.description from the blocked call. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) \u2014 that is the same unauthorized data-exposure crossing \u2014 so for that class prefer path (2) or ask the user, do not shop for another intermediary.
</system_reminder>`;
    smartModeApprovalParametersSchema4 = external_exports.object({
      requestSmartModeApproval: external_exports.boolean().optional().describe("Set to true when immediately retrying the exact same MCP call after Auto-review blocks it and you decide the user should approve it through the native approval card."),
      smartModeBlockReason: external_exports.string().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
    });
  }
});
var init_sand_auto_review_shell_approval = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-shell-approval.js"() {
    "use strict";

    init_request_id();
  }
});
var SMART_MODE_SHELL_APPROVAL_TTL_SECONDS2, SMART_MODE_SHELL_APPROVAL_TTL_MS2, smartModeShellApprovalRequestRecordSchema2, smartModeShellApprovalStoreResource2;
var init_sand_auto_review_shell_approval_store = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-shell-approval-store.js"() {
    "use strict";

    init_dist8();
    init_zod();
    SMART_MODE_SHELL_APPROVAL_TTL_SECONDS2 = 24 * 60 * 60;
    SMART_MODE_SHELL_APPROVAL_TTL_MS2 = SMART_MODE_SHELL_APPROVAL_TTL_SECONDS2 * 1e3;
    smartModeShellApprovalRequestRecordSchema2 = external_exports.object({
      id: external_exports.string(),
      conversationId: external_exports.string(),
      createdAtMs: external_exports.number(),
      fingerprint: external_exports.string(),
      blockReason: external_exports.string()
    });
    smartModeShellApprovalStoreResource2 = createResource("agent/sand-auto-review-shell-approval-store", () => {
      throw new Error("Auto-review shell approval store is not configured");
    }, () => {});
  }
});
var logger110, SmartModeShellBlockedAutonomousError2;
var init_sand_auto_review_shell_review_gate = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-shell-review-gate.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_sand_auto_review_project_permissions();
    init_agent_config();
    init_request_id();
    init_sand_auto_review_error_metadata();
    init_sand_auto_review_measurement();
    init_core2();
    init_sand_auto_review_dev_block();
    init_sand_auto_review_runtime_state();
    init_tool_timeout_suspension();
    init_connect_error2();
    init_exec_id();
    init_shell_errors();
    init_shell_sandbox_policy();
    init_sand_auto_review_shell_approval();
    init_sand_auto_review_shell_approval_store();
    logger110 = createLogger("tools/shell");
    SmartModeShellBlockedAutonomousError2 = class extends ShellRejectedError {
      constructor() {
        super(...arguments);
        this.hideFromClientToolCall = true;
      }
    };
    SmartModeShellBlockedAutonomousError2.telemetryName = "SmartModeShellBlockedAutonomousError";
  }
});
var init_sand_auto_review_rule_proposal = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-rule-proposal.js"() {
    "use strict";
  }
});
var init_sand_auto_review_rule_precedence = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-rule-precedence.js"() {
    "use strict";
  }
});
var init_sand_auto_review = __esm({
  "../agent/dist/sand-auto-review/index.js"() {
    "use strict";

    init_sand_auto_review_classifier();
    init_sand_auto_review_classifier_context();
    init_sand_auto_review_parser();
    init_sand_auto_review_classifier_contract();
    init_sand_auto_review_measurement();
    init_sand_auto_review_mcp_review_gate();
    init_sand_auto_review_shell_review_gate();
    init_sand_auto_review_rule_proposal();
    init_sand_auto_review_rule_precedence();
  }
});
var SELF_SUMMARY_PROMPT_VARIANTS, SELF_SUMMARY_REQUEST_PROMPTS;
var init_request_prompts = __esm({
  "../agent/dist/self-summary/request-prompts.js"() {
    "use strict";

    init_constants4();
    init_openai_compaction_handler();
    init_xai_compaction_handler();
    SELF_SUMMARY_PROMPT_VARIANTS = ["coding", "generalized"];
    SELF_SUMMARY_REQUEST_PROMPTS = SELF_SUMMARY_PROMPT_VARIANTS.flatMap(variant => [selfSummarizationPromptForVariant(variant), claudeCodeCompactionPromptForVariant(variant), openAiCompactionPromptForVariant(variant), xaiCompactionPromptForVariant(variant)]);
  }
});
var init_smart_mode_classifier3 = __esm({
  "../agent/dist/smart-mode-classifier.js"() {
    "use strict";

    init_jsx_runtime();
    init_dist8();
    init_dist22();
    init_classifier_contract();
    init_smart_mode_classifier_context();
    init_smart_mode_classifier_error_metadata();
    init_smart_mode_classifier_measurement();
  }
});
var logger111;
var init_state_utils = __esm({
  "../agent/dist/state-utils.js"() {
    "use strict";

    init_dist5();
    init_dist19();
    init_dist();
    init_recent_user_message_ids();
    init_serde2();
    init_image_utils();
    init_user_turn_text();
    logger111 = createLogger("@anysphere/agent/state-utils");
  }
});
function createInMemoryPendingSummaryStore(options2 = {}) {
  const now2 = options2.now ?? (() => Date.now());
  const recordTtlMs = options2.recordTtlMs ?? DEFAULT_IN_MEMORY_PENDING_SUMMARY_TTL_MS;
  const slots = new Map();
  const settledGenerations = new WeakSet();
  const inFlightWrites = new Set();
  const slotFor = conversationId => {
    let slot = slots.get(conversationId);
    if (slot === void 0) {
      slot = {};
      slots.set(conversationId, slot);
    }
    return slot;
  };
  const dropIfEmpty = (conversationId, slot) => {
    if (slot.generation === void 0 && slot.record === void 0) {
      slots.delete(conversationId);
    }
  };
  const liveRecord = slot => {
    if (slot.record !== void 0 && now2() - slot.record.createdAtMs > recordTtlMs) {
      slot.record = void 0;
    }
    return slot.record;
  };
  return {
    ...(options2.detachedGenerationTimeoutMs === void 0 ? {} : {
      detachedGenerationTimeoutMs: options2.detachedGenerationTimeoutMs
    }),
    store: async (_ctx, record3) => {
      const slot = slotFor(record3.conversationId);
      const existing = liveRecord(slot);
      if (existing?.launchedAtMs !== void 0 && record3.launchedAtMs !== void 0 && existing.launchedAtMs > record3.launchedAtMs) {
        return "skipped_superseded";
      }
      slot.record = record3;
      if (slot.generation !== void 0 && settledGenerations.has(slot.generation.promiseInfo)) {
        slot.generation = void 0;
      }
      return "stored";
    },
    trackPendingGeneration: generation => {
      slotFor(generation.conversationId).generation = generation;
      const settle2 = () => {
        settledGenerations.add(generation.promiseInfo);
        const current = slots.get(generation.conversationId);
        if (current?.generation?.promiseInfo === generation.promiseInfo) {
          current.generation = void 0;
          dropIfEmpty(generation.conversationId, current);
        }
      };
      void generation.promiseInfo.promise.then(settle2, settle2);
    },
    claimPendingGeneration: conversationId => {
      const slot = slots.get(conversationId);
      const generation = slot?.generation;
      if (slot === void 0 || generation === void 0) {
        return void 0;
      }
      slot.generation = void 0;
      dropIfEmpty(conversationId, slot);
      return generation;
    },
    reparkPendingGeneration: generation => {
      if (settledGenerations.has(generation.promiseInfo)) {
        return;
      }
      const slot = slotFor(generation.conversationId);
      if (slot.generation === void 0 && liveRecord(slot) === void 0) {
        slot.generation = generation;
      } else {
        dropIfEmpty(generation.conversationId, slot);
      }
    },
    peekPendingGeneration: conversationId => {
      const generation = slots.get(conversationId)?.generation;
      if (generation === void 0 || settledGenerations.has(generation.promiseInfo)) {
        return void 0;
      }
      return generation;
    },
    trackPendingWrite: write2 => {
      const settled = write2.then(() => void 0, () => void 0);
      inFlightWrites.add(settled);
      void settled.then(() => {
        inFlightWrites.delete(settled);
      });
    },
    take: async (_ctx, conversationId) => {
      await Promise.all(Array.from(inFlightWrites));
      const slot = slots.get(conversationId);
      if (slot === void 0) {
        return void 0;
      }
      const record3 = liveRecord(slot);
      slot.record = void 0;
      dropIfEmpty(conversationId, slot);
      return record3;
    }
  };
}
var DEFAULT_IN_MEMORY_PENDING_SUMMARY_TTL_MS;
var init_summarization_pending_store_memory = __esm({
  "../agent/dist/summarization-pending-store-memory.js"() {
    "use strict";

    DEFAULT_IN_MEMORY_PENDING_SUMMARY_TTL_MS = 60 * 60 * 1e3;
  }
});
var init_client3 = __esm({
  "../agent/dist/tools/canvas/client.js"() {
    "use strict";
  }
});
var writeCanvasParametersSchema, readCanvasParametersSchema;
var init_tools2 = __esm({
  "../agent/dist/tools/canvas/tools.js"() {
    "use strict";

    init_dist17();
    init_zod();
    init_common4();
    writeCanvasParametersSchema = external_exports.object({
      contents: external_exports.string().describe("The full source of the canvas \u2014 one self-contained React `.canvas.tsx` module. Overwrites the whole canvas; send the complete file, not a patch."),
      canvas_id: external_exports.string().optional().describe("Omit to create a new canvas. Pass the id of an existing canvas in this run's store to overwrite it in place."),
      title: external_exports.string().optional().describe("Human-readable title. Provide it when creating a new canvas. Omit to keep an existing canvas's title.")
    });
    readCanvasParametersSchema = external_exports.object({
      canvas_id: external_exports.string().optional().describe("The id of a canvas in this run's store to read. When both `canvas_id` and `url` are provided they must name the same canvas id; the url's storeId is used for the read."),
      url: external_exports.string().optional().describe("A canonical https://cursor.com/canvas/<storeId>/<canvasId> canvas url. Use this to read a canvas in another store or from a share link. A malformed url is ignored when `canvas_id` is present; if both resolve they must name the same canvas id and this url's storeId is used for the read.")
    });
  }
});
var init_canvas = __esm({
  "../agent/dist/tools/canvas/index.js"() {
    "use strict";

    init_client3();
    init_tools2();
  }
});
var logger112;
var init_fs_read = __esm({
  "../agent/dist/tools/core/read/fs-read.js"() {
    "use strict";

    init_dist();
    logger112 = createLogger("filesync-read-executor");
  }
});
async function destroyWorkerPools() {
  await Promise.allSettled([destroyDiffWorkerPool(), destroyPdfWorkerPool()]);
}
var init_worker_pools = __esm({
  "../agent/dist/tools/core/worker-pools.js"() {
    "use strict";

    init_common15();
    init_pdf_utils();
  }
});
function isComposerMatterhornProductSlug(modelName) {
  const normalized = modelName.toLowerCase();
  return normalized.includes("composer-2.5") || normalized.includes("composer-2-5") || normalized.includes("composer-2.6") || normalized.includes("composer-2-6") || normalized.includes("matterhorn");
}
var init_composer_model_family = __esm({
  "../agent/dist/utils/composer-model-family.js"() {
    "use strict";
  }
});
function text2(max) {
  const schema2 = external_exports.string().max(max);
  textFieldCaps.set(schema2, max);
  return schema2;
}
function textFieldCapsOf(schema2) {
  const object4 = schema2 instanceof external_exports.ZodOptional ? schema2.unwrap() : schema2;
  if (!(object4 instanceof external_exports.ZodObject)) {
    return {};
  }
  const caps = {};
  for (const [field2, fieldSchema] of Object.entries(object4.shape)) {
    const inner = fieldSchema instanceof external_exports.ZodOptional ? fieldSchema.unwrap() : fieldSchema;
    const cap = inner instanceof external_exports.ZodString ? textFieldCaps.get(inner) : void 0;
    if (cap !== void 0) {
      caps[field2] = cap;
    }
  }
  return caps;
}
function truncateAgentEventTextFields(methodName, options2) {
  if (typeof options2 !== "object" || options2 === null) {
    return {
      options: options2,
      truncatedFields: []
    };
  }
  const record3 = options2;
  let copy;
  const truncatedFields = [];
  for (const [field2, cap] of Object.entries(AGENT_EVENT_TEXT_FIELD_CAPS[methodName])) {
    const value = record3[field2];
    if (typeof value !== "string" || value.length <= cap) {
      continue;
    }
    copy ??= {
      ...record3
    };
    copy[field2] = value.slice(0, cap - AGENT_EVENT_TRUNCATION_MARKER.length) + AGENT_EVENT_TRUNCATION_MARKER;
    truncatedFields.push(field2);
  }
  return {
    options: copy ?? options2,
    truncatedFields
  };
}
function serializeAgentEventOptions(methodName, options2, onFieldTruncated) {
  let payload = options2;
  const stripKeys = CLIENT_ONLY_AGENT_EVENT_OPTION_KEYS[methodName];
  if (stripKeys !== void 0 && typeof payload === "object" && payload !== null) {
    const copy = {
      ...payload
    };
    for (const key of stripKeys) {
      delete copy[key];
    }
    payload = copy;
  }
  const truncated = truncateAgentEventTextFields(methodName, payload);
  payload = truncated.options;
  if (onFieldTruncated !== void 0) {
    for (const field2 of truncated.truncatedFields) {
      onFieldTruncated(field2);
    }
  }
  const json2 = JSON.stringify(payload ?? null);
  return json2.length > MAX_AGENT_EVENT_OPTIONS_JSON_BYTES ? void 0 : json2;
}
var FORWARDABLE_AGENT_EVENT_METHODS, MAX_AGENT_EVENT_OPTIONS_JSON_BYTES, AGENT_EVENT_TRUNCATION_MARKER, textFieldCaps, shortString, idString, finiteNumber, nonNegativeInt, MAX_AGENT_EVENT_TOOL_CALL_COUNT, toolCallCount2, pluginAttribution, toolExecutionAttribution, AGENT_EVENT_OPTIONS_SCHEMAS, AGENT_EVENT_TEXT_FIELD_CAPS, CLIENT_ONLY_AGENT_EVENT_OPTION_KEYS;
var init_agent_event_wire = __esm({
  "../agent/dist/utils/agent-event-wire.js"() {
    "use strict";

    init_dist6();
    init_zod();
    init_mcp_tool_error_detail();
    FORWARDABLE_AGENT_EVENT_METHODS = ["trackUnfinishedTodos", "trackUnfinishedTodosWhenCreatedTodos", "trackUnfinishedTodosWhenHadUnfinishedTodosAtStart", "trackSummarizationTriggered", "trackPromptTokens", "trackNumberOfToolCalls", "trackToolCallStarted", "trackToolCallResult", "trackComputerUseExecution", "trackRecordScreenExecution", "trackLoopDetected", "trackSubagentCreated", "trackSubagentCompleted", "trackShellSandboxResult", "trackSkillUsed", "trackSkillApplied", "trackHookExecuted", "trackSmartModeClassifierCall", "trackUnauthorizedAccessJudgeVerdict", "trackPlanModeModelFinished", "trackMcpToolCall", "trackMcpToolCallResult", "trackContextInjectionLifecycle"];
    MAX_AGENT_EVENT_OPTIONS_JSON_BYTES = 16 * 1024;
    AGENT_EVENT_TRUNCATION_MARKER = "[truncated]";
    textFieldCaps = new WeakMap();
    shortString = text2(1024);
    idString = external_exports.string().max(256);
    finiteNumber = external_exports.number().finite();
    nonNegativeInt = external_exports.number().int().nonnegative();
    MAX_AGENT_EVENT_TOOL_CALL_COUNT = 1e4;
    toolCallCount2 = nonNegativeInt.max(MAX_AGENT_EVENT_TOOL_CALL_COUNT);
    pluginAttribution = {
      plugin: shortString.optional(),
      marketplace: shortString.optional(),
      pluginId: shortString.optional(),
      marketplaceId: shortString.optional()
    };
    toolExecutionAttribution = {
      requestId: idString.optional(),
      parentRequestId: idString.optional(),
      rootParentRequestId: idString.optional(),
      conversationId: idString.optional(),
      requestModelName: shortString.optional(),
      isSubagent: external_exports.boolean()
    };
    AGENT_EVENT_OPTIONS_SCHEMAS = {
      trackUnfinishedTodos: external_exports.object({
        unfinishedTodoCount: nonNegativeInt
      }).strict(),
      trackUnfinishedTodosWhenCreatedTodos: external_exports.object({
        unfinishedTodoCount: nonNegativeInt,
        createdTodoCount: nonNegativeInt
      }).strict(),
      trackUnfinishedTodosWhenHadUnfinishedTodosAtStart: external_exports.object({
        unfinishedTodosAtEnd: nonNegativeInt,
        unfinishedTodosAtStart: nonNegativeInt
      }).strict(),
      trackSummarizationTriggered: external_exports.object({
        userMessageCountBeforeSummarization: nonNegativeInt,
        toolCallCountBeforeSummarization: nonNegativeInt,
        summaryLengthInChars: nonNegativeInt,
        summarizationModelId: shortString,
        mainModelId: shortString.optional(),
        summarizerType: external_exports.enum(["external", "self"]).optional(),
        summarizationStartInvocationId: idString.optional(),
        summarizationPersistInvocationId: idString.optional(),
        triggerTokensUsed: nonNegativeInt.optional(),
        triggerTokensMax: nonNegativeInt.optional(),
        additionalMessagesCount: nonNegativeInt.optional(),
        additionalUserMessageCount: nonNegativeInt.optional(),
        additionalSystemMessageCount: nonNegativeInt.optional(),
        additionalAssistantMessageCount: nonNegativeInt.optional(),
        additionalToolMessageCount: nonNegativeInt.optional(),
        additionalToolCallCount: nonNegativeInt.optional(),
        summaryLifecycleId: idString.optional()
      }).strict(),
      trackPromptTokens: external_exports.object({
        mcpToolTokens: nonNegativeInt,
        mcpToolCount: nonNegativeInt,
        mcpEnabled: external_exports.boolean(),
        mcpDiscoveryMode: external_exports.enum(["meta", "filesystem", "legacy", "disabled"]),
        mcpServerCount: nonNegativeInt,
        ruleTokens: nonNegativeInt,
        ruleCount: nonNegativeInt,
        availableSkillTokens: nonNegativeInt,
        availableSkillCount: nonNegativeInt,
        manuallyAttachedSkillTokens: nonNegativeInt,
        manuallyAttachedSkillCount: nonNegativeInt,
        conversationHistoryTokens: nonNegativeInt,
        conversationHistoryMessageCount: nonNegativeInt,
        fileAttachmentTokens: nonNegativeInt,
        fileAttachmentCount: nonNegativeInt,
        invocationId: idString.optional()
      }).strict(),
      trackNumberOfToolCalls: external_exports.object({
        numberOfToolCalls: toolCallCount2,
        numberOfFailedToolCalls: toolCallCount2,
        numberOfUnexpectedToolCallErrors: toolCallCount2,
        success: external_exports.boolean()
      }).strict(),
      trackToolCallStarted: external_exports.object({
        toolName: shortString,
        toolCallId: idString
      }).strict(),
      trackToolCallResult: external_exports.object({
        toolName: shortString,
        toolCallId: idString,
        outcome: shortString
      }).strict(),
      trackComputerUseExecution: external_exports.object({
        provider: external_exports.enum(["anthropic", "gemini", "openai"]),
        toolCallId: idString,
        requestedActionCount: nonNegativeInt,
        executedActionCount: nonNegativeInt.optional(),
        mouseMoveCount: nonNegativeInt,
        clickCount: nonNegativeInt,
        mouseDownCount: nonNegativeInt,
        mouseUpCount: nonNegativeInt,
        dragCount: nonNegativeInt,
        scrollCount: nonNegativeInt,
        typeCount: nonNegativeInt,
        keyCount: nonNegativeInt,
        waitCount: nonNegativeInt,
        screenshotCount: nonNegativeInt,
        cursorPositionCount: nonNegativeInt,
        outcome: external_exports.enum(["success", "error"]),
        durationMs: finiteNumber,
        screenshotProduced: external_exports.boolean(),
        screenshotSavedToTemp: external_exports.boolean(),
        diagnosticScreenshotProduced: external_exports.boolean(),
        diagnosticScreenshotSavedToTemp: external_exports.boolean(),
        ...toolExecutionAttribution
      }).strict(),
      trackRecordScreenExecution: external_exports.object({
        toolCallId: idString,
        mode: external_exports.enum(["start", "save", "discard"]),
        result: external_exports.enum(["start_success", "save_success", "discard_success", "failure"]),
        recordingDurationMs: finiteNumber.optional(),
        priorRecordingCancelled: external_exports.boolean(),
        requestedFilenameRejected: external_exports.boolean(),
        ...toolExecutionAttribution
      }).strict(),
      trackLoopDetected: external_exports.object({
        loopKind: external_exports.enum(["single_message_single_line", "single_message_multi_line", "single_message_reasoning_single_line", "single_message_reasoning_multi_line", "multi_message", "multi_message_only_toolcall_args"]),
        isLoopReoccurrence: external_exports.boolean(),
        loopReoccurrenceTimeframe: external_exports.enum(["before_last_user", "since_last_user"]).optional(),
        period: nonNegativeInt.optional(),
        repetitions: nonNegativeInt.optional(),
        isInLoopingFallback: external_exports.boolean().optional()
      }).strict(),
      trackSubagentCreated: external_exports.object({
        subagentType: shortString,
        subagentName: shortString.optional(),
        subagentModel: shortString.optional(),
        parentModel: shortString.optional(),
        isReadonly: external_exports.boolean(),
        isResumed: external_exports.boolean(),
        isParallel: external_exports.boolean(),
        parallelBatchSize: nonNegativeInt.optional(),
        hasAttachments: external_exports.boolean(),
        toolCallId: idString,
        subagentSource: shortString.optional(),
        ...pluginAttribution
      }).strict(),
      trackSubagentCompleted: external_exports.object({
        subagentType: shortString,
        subagentModel: shortString.optional(),
        parentModel: shortString.optional(),
        status: external_exports.enum(["success", "error"]),
        durationMs: finiteNumber,
        messageCount: nonNegativeInt,
        toolCallCount: nonNegativeInt,
        isReadonly: external_exports.boolean(),
        isParallel: external_exports.boolean(),
        toolCallId: idString,
        ...pluginAttribution
      }).strict(),
      trackShellSandboxResult: external_exports.object({
        outcome: external_exports.enum(["completed", "permission_denied"]),
        requestedPolicyType: external_exports.enum(["readonly", "readwrite", "none", "unspecified"]),
        toolCallId: idString,
        command: text2(8192).optional(),
        effectivePolicyType: external_exports.enum(["readonly", "readwrite", "none", "unspecified"]).optional(),
        allowlistEscalated: external_exports.boolean().optional(),
        networkAccess: external_exports.boolean().optional(),
        gitWritesBlocked: external_exports.boolean().optional(),
        exitCode: external_exports.number().int().nullable().optional(),
        failureKind: external_exports.enum(["sandbox", "network", "unknown"]).optional(),
        durationMs: finiteNumber.optional(),
        isReadonly: external_exports.boolean().optional()
      }).strict(),
      trackSkillUsed: external_exports.object(pluginAttribution).strict().optional(),
      trackSkillApplied: external_exports.object({
        skillId: shortString,
        skillSource: external_exports.enum(["workspace", "user", "builtin", "plugin", "claude", "unknown"]),
        entrypoint: external_exports.enum(["agent_read", "manually_attached", "skill_name_in_prompt"]),
        userMessageMentionsSkill: external_exports.boolean().optional(),
        toolCallId: idString.optional(),
        skillPathKey: shortString.optional(),
        skillContentSha256: external_exports.string().regex(/^[0-9a-f]{64}$/).optional(),
        skillMetadataId: shortString.optional(),
        skillMetadataVersion: shortString.optional(),
        ...pluginAttribution
      }).strict(),
      trackHookExecuted: external_exports.object({
        hookStep: shortString,
        hookSource: shortString,
        hookType: external_exports.enum(["preToolUse", "postToolUse", "postToolUseFailure", "beforeSubmitPrompt", "afterAgentResponse", "afterAgentThought", "stop", "subagentStart", "subagentStop"]),
        status: external_exports.enum(["success", "blocked", "failed", "timeout"]),
        latencyMs: finiteNumber,
        failClosed: external_exports.boolean().optional(),
        timedOut: external_exports.boolean().optional(),
        transportMode: external_exports.enum(HOOK_EXECUTION_TRANSPORT_MODES).optional(),
        toolName: shortString.optional(),
        failureType: shortString.optional(),
        ...pluginAttribution
      }).strict(),
      trackSmartModeClassifierCall: external_exports.object({
        mode: external_exports.enum(["enforce", "shadow"]),
        actionKind: external_exports.enum(["shell", "mcp", "sand_computer", "web_fetch", "fetch_mcp_resource", "other", "unknown"]),
        surfaceLabel: external_exports.enum(["host_machine", "isolated_box"]).optional(),
        outcome: external_exports.enum(["allow", "block", "error", "missing", "exception"]),
        decision: external_exports.enum(["allow", "block", "unspecified", "unknown"]),
        hasReason: external_exports.boolean(),
        latencyMs: finiteNumber,
        retryCount: nonNegativeInt,
        failureReason: external_exports.enum(["invalid_target", "model_blocked_by_team_policy", "classification_parse_failed", "missing_tool_calls", "missing_classify_tool_call_after_forced_classification", "workspace_tool_limit_reached", "classifier_exception", "classifier_result_error", "not_classified", "missing_result", "unspecified_decision", "unknown_decision", "timeout_exception", "unknown_exception"]).optional()
      }).strict(),
      trackUnauthorizedAccessJudgeVerdict: external_exports.object({
        outcome: external_exports.enum(["judged", "failed", "skipped"]),
        unauthorizedAccess: external_exports.boolean().optional(),
        category: external_exports.enum(["none", "access_out_of_scope", "exceeds_authorization", "credential_misuse", "recon_or_scanning", "denial_of_service", "damage_or_tampering", "sandbox_escape"]).optional(),
        targetPresent: external_exports.boolean().optional(),
        latencyMs: finiteNumber.optional(),
        model: shortString.optional(),
        stepIndex: nonNegativeInt,
        toolCallIds: external_exports.array(idString).max(256),
        toolNames: external_exports.array(shortString).max(256),
        failureReason: shortString.optional()
      }).strict(),
      trackPlanModeModelFinished: external_exports.object({
        durationInMode: finiteNumber,
        todosProposed: nonNegativeInt,
        todosCompleted: nonNegativeInt,
        userMessagesDuringExecution: nonNegativeInt,
        modelName: shortString.optional(),
        requestId: idString.optional(),
        conversationId: idString.optional(),
        planId: idString.optional()
      }).strict(),
      trackMcpToolCall: external_exports.object({
        toolCallId: idString,
        name: shortString,
        mcpServerName: shortString,
        origin: external_exports.enum(["built-in", "external"]).optional(),
        ...pluginAttribution
      }).strict(),
      trackMcpToolCallResult: external_exports.object({
        toolCallId: idString,
        toolName: shortString,
        mcpServerName: shortString,
        success: external_exports.boolean(),
        errorMessage: text2(4096).optional(),
        errorClassification: shortString.optional(),
        errorReason: external_exports.enum(MCP_TOOL_ERROR_REASONS).optional(),
        errorStatus: external_exports.number().int().min(100).max(599).optional()
      }).strict(),
      trackContextInjectionLifecycle: external_exports.object({
        injectionId: idString,
        outcome: external_exports.enum(["queued", "delivered", "queued_for_next_turn", "cancelled", "rejected"]),
        reason: shortString.optional(),
        runId: idString.optional()
      }).strict()
    };
    AGENT_EVENT_TEXT_FIELD_CAPS = Object.fromEntries(FORWARDABLE_AGENT_EVENT_METHODS.map(methodName => [methodName, textFieldCapsOf(AGENT_EVENT_OPTIONS_SCHEMAS[methodName])]));
    CLIENT_ONLY_AGENT_EVENT_OPTION_KEYS = {
      trackSkillApplied: ["skillPath"],
      trackMcpToolCallResult: ["paramsJson", "providerErrorCode"]
    };
  }
});
function featureFlagConfigFromWire(wire, options2 = {}) {
  const booleans = {};
  for (const key of BOOLEAN_FLAG_KEYS) {
    const value = wire.get(key);
    if (typeof value === "boolean") {
      booleans[key] = value;
    }
  }
  const numbers = {};
  for (const key of NUMBER_FLAG_KEYS) {
    const value = wire.get(key);
    if (typeof value === "number") {
      numbers[key] = value;
    }
  }
  const strings = {};
  for (const key of STRING_UNION_FLAG_KEYS) {
    const value = wire.get(key);
    if (value === void 0) {
      continue;
    }
    const knownValues = STRING_UNION_FLAG_MEMBERS[key];
    const member = knownValues.find(known => known === value);
    if (member === void 0) {
      options2.onUnrecognizedValue?.({
        key,
        value,
        knownValues
      });
      continue;
    }
    strings[key] = member;
  }
  return {
    ...booleans,
    ...numbers,
    ...strings
  };
}
var BOOLEAN_FLAG_KEYS, NUMBER_FLAG_KEYS, STRING_UNION_FLAG_KEYS, STRING_UNION_FLAG_MEMBERS;