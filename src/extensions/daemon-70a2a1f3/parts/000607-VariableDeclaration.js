var init_config_loader = __esm({
  "../hooks-exec/dist/config-loader.js"() {
    "use strict";

    init_dist6();
  }
});
var init_config_tracker = __esm({
  "../hooks-exec/dist/config-tracker.js"() {
    "use strict";

    init_config_loader();
  }
});
async function materializeMcpTextOutput({
  contentItems,
  thresholdBytes,
  write: write2
}) {
  const inlineTextItems = contentItems.filter(item => item.content.case === "text" && item.content.value.outputLocation === void 0);
  const aggregateText = inlineTextItems.map(item => item.content.case === "text" ? item.content.value.text : "").join("\n\n");
  if (thresholdBytes <= 0 || Buffer.byteLength(aggregateText, "utf8") <= thresholdBytes) {
    return contentItems;
  }
  const outputLocation = await write2(aggregateText);
  if (outputLocation === void 0) {
    return void 0;
  }
  const materializedItems = [];
  let emittedOutputLocation = false;
  for (const item of contentItems) {
    const isInlineText = item.content.case === "text" && item.content.value.outputLocation === void 0;
    if (!isInlineText) {
      materializedItems.push(item);
      continue;
    }
    if (!emittedOutputLocation) {
      materializedItems.push(new McpToolResultContentItem({
        content: {
          case: "text",
          value: new McpTextContent({
            text: "",
            outputLocation
          })
        }
      }));
      emittedOutputLocation = true;
    }
  }
  return materializedItems;
}
function truncateUtf8(text4, maxBytes) {
  const buffer = Buffer.from(text4, "utf8");
  if (buffer.byteLength <= maxBytes) {
    return text4;
  }
  const decoded = buffer.subarray(0, maxBytes).toString("utf8");
  return decoded.endsWith("\uFFFD") ? decoded.slice(0, -1) : decoded;
}
async function writeToAgentToolsFile(ctx, writeExecutor, {
  content,
  projectDir,
  osPlatform,
  toolCallId,
  maxSize
}) {
  const maxBytes = Math.min(maxSize ?? MAX_OUTPUT_FILE_SIZE, MAX_OUTPUT_FILE_SIZE);
  const contentToWrite = truncateUtf8(content, maxBytes);
  const joinFn = osPlatform === "win32" ? import_node_path13.default.win32.join : import_node_path13.default.posix.join;
  const filePath = joinFn(projectDir, AGENT_TOOLS_DIR, `${(0, import_node_crypto5.randomUUID)()}.txt`);
  const lineCount = contentToWrite.split("\n").length;
  const sizeBytes = Buffer.byteLength(contentToWrite, "utf8");
  const result = await writeExecutor.execute(ctx, new WriteArgs({
    path: filePath,
    fileText: contentToWrite,
    toolCallId
  }));
  switch (result.result.case) {
    case "success":
      return new OutputLocation({
        filePath: result.result.value.path,
        sizeBytes: BigInt(sizeBytes),
        lineCount: BigInt(lineCount)
      });
    case "permissionDenied":
    case "noSpace":
    case "error":
    case "rejected":
    case void 0:
      return void 0;
    default:
      {
        const _exhaustive = result.result;
        throw new Error(`Unhandled write result case: ${_exhaustive}`);
      }
  }
}
function formatOutputLocationSize(sizeBytes) {
  const total = Number(sizeBytes);
  return total >= 1024 ? `${(total / 1024).toFixed(1)} KB` : `${total} bytes`;
}
function describeOutputLocation(loc, opts) {
  const lead = opts?.leadText ?? "Content";
  return `${lead} written to file: ${loc.filePath}
Size: ${formatOutputLocationSize(loc.sizeBytes)}, ${loc.lineCount} lines`;
}
var import_node_crypto5, import_node_path13, AGENT_TOOLS_DIR, BIDI_APPEND_LIMIT_BYTES, BIDI_APPEND_HEADROOM_BYTES, MAX_OUTPUT_FILE_SIZE, MCP_TEXT_FILE_THRESHOLD_BYTES, AGENT_TOOLS_FILE_WRITE_THRESHOLD_BYTES;
var init_agent_tools_file = __esm({
  "../agent-exec/dist/agent-tools-file.js"() {
    "use strict";

    import_node_crypto5 = require("node:crypto");
    import_node_path13 = __toESM(require("node:path"), 1);
    init_mcp_exec_pb();
    init_utils_pb();
    init_write_exec_pb();
    AGENT_TOOLS_DIR = "agent-tools";
    BIDI_APPEND_LIMIT_BYTES = 50 * 1024 * 1024;
    BIDI_APPEND_HEADROOM_BYTES = 1024 * 1024;
    MAX_OUTPUT_FILE_SIZE = BIDI_APPEND_LIMIT_BYTES - BIDI_APPEND_HEADROOM_BYTES;
    MCP_TEXT_FILE_THRESHOLD_BYTES = 4e4;
    AGENT_TOOLS_FILE_WRITE_THRESHOLD_BYTES = 2e4;
  }
});
function runWithHookAbortSignal(signal, fn) {
  return hookAbortSignals.run(signal, fn);
}
function currentHookAbortSignal() {
  return hookAbortSignals.getStore();
}
var import_node_async_hooks, hookAbortSignals;
var init_hook_abort_signal = __esm({
  "../agent-exec/dist/hook-abort-signal.js"() {
    "use strict";

    import_node_async_hooks = require("node:async_hooks");
    hookAbortSignals = new import_node_async_hooks.AsyncLocalStorage();
  }
});
var init_node2 = __esm({
  "../agent-exec/dist/node.js"() {
    "use strict";

    init_agent_tools_file();
    init_hook_abort_signal();
  }
});
function appendHookAdditionalContexts(collector, contexts) {
  if (collector !== void 0 && contexts.length > 0) {
    collector.push(...contexts);
  }
}
var init_collect = __esm({
  "../hooks-carriers/dist/collect.js"() {
    "use strict";
  }
});
var HOOK_ADDITIONAL_CONTEXT_MAX_CHARS;
var init_limits = __esm({
  "../hooks-carriers/dist/limits.js"() {
    "use strict";

    HOOK_ADDITIONAL_CONTEXT_MAX_CHARS = 1e4;
  }
});
var HookAdditionalContextTooLargeError;
var init_errors3 = __esm({
  "../hooks-carriers/dist/errors.js"() {
    "use strict";

    init_limits();
    HookAdditionalContextTooLargeError = class extends Error {
      constructor(params) {
        super(`Hook additional_context for ${params.hookEventName} is ${params.actualLength} chars (max ${params.maxLength}).`);
        this.name = "HookAdditionalContextTooLargeError";
        this.hookEventName = params.hookEventName;
        this.actualLength = params.actualLength;
        this.maxLength = params.maxLength;
      }
    };
  }
});
function isHookStepAdditionalContextEventName(step) {
  return step === HookStep.sessionStart || step === HookStep.beforeSubmitPrompt || step === HookStep.preToolUse || step === HookStep.postToolUse || step === HookStep.postToolUseFailure;
}
var HOOK_STEP_CARRIER_SPECS;
var init_spec = __esm({
  "../hooks-carriers/dist/spec.js"() {
    "use strict";

    init_dist6();
    HOOK_STEP_CARRIER_SPECS = Object.fromEntries(Array.from(HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT).map(step => {
      if (!isHookStepAdditionalContextEventName(step)) {
        throw new Error(`HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT lists ${step} but HookStepAdditionalContextEventName does not include it. Extend the Extract<> union in spec.ts.`);
      }
      return [step, {
        hookEventName: step
      }];
    }));
  }
});
function normalizeHookAdditionalContext(content) {
  const normalized = content?.trim();
  return normalized !== void 0 && normalized.length > 0 ? normalized : void 0;
}
function createHookAdditionalContexts({
  hookEventName,
  additionalContext
}) {
  const normalized = normalizeHookAdditionalContext(additionalContext);
  if (normalized === void 0) {
    return [];
  }
  if (normalized.length > HOOK_ADDITIONAL_CONTEXT_MAX_CHARS) {
    throw new HookAdditionalContextTooLargeError({
      hookEventName,
      actualLength: normalized.length,
      maxLength: HOOK_ADDITIONAL_CONTEXT_MAX_CHARS
    });
  }
  return [new HookAdditionalContext({
    hookEventName,
    content: normalized
  })];
}
var init_factories = __esm({
  "../hooks-carriers/dist/factories.js"() {
    "use strict";

    init_hook_additional_context_pb();
    init_errors3();
    init_limits();
    init_spec();
  }
});
function renderHookAdditionalContextSystemReminder(content, onOversize) {
  const normalized = content?.trim();
  if (!normalized) {
    return void 0;
  }
  if (normalized.length > HOOK_ADDITIONAL_CONTEXT_MAX_CHARS) {
    onOversize?.(normalized.length, HOOK_ADDITIONAL_CONTEXT_MAX_CHARS);
    return void 0;
  }
  const sanitized = sanitizeSystemReminderContent(normalized);
  return `<system_reminder>
${sanitized}
</system_reminder>`;
}
var init_hook_additional_context_render = __esm({
  "../hooks-carriers/dist/hook-additional-context-render.js"() {
    "use strict";

    init_dist6();
    init_limits();
  }
});
var init_hook_additional_context_spill = __esm({
  "../hooks-carriers/dist/hook-additional-context-spill.js"() {
    "use strict";

    init_hook_additional_context_render();
    init_limits();
  }
});
function renderHookAdditionalContextContents(hookAdditionalContexts) {
  return hookAdditionalContexts.map(context2 => context2.content.trim()).filter(content => content.length > 0);
}
function renderSystemReminderBlock(content) {
  const normalized = content.trim();
  if (normalized.length === 0) {
    return void 0;
  }
  return `<system_reminder>
${sanitizeSystemReminderContent(normalized)}
</system_reminder>`;
}
function renderHookAdditionalContextSystemReminders(hookAdditionalContexts) {
  return renderHookAdditionalContextContents(hookAdditionalContexts).flatMap(content => {
    const block = renderSystemReminderBlock(content);
    return block === void 0 ? [] : [block];
  });
}
function appendHookContextRemindersToCoreToolResult(textParts, toolResultContent, contexts) {
  const reminders = renderHookAdditionalContextSystemReminders(contexts);
  for (const text4 of reminders) {
    textParts.push(text4);
    toolResultContent.push({
      type: "text",
      text: text4
    });
  }
}
var init_render = __esm({
  "../hooks-carriers/dist/render.js"() {
    "use strict";

    init_dist6();
  }
});
var init_dist20 = __esm({
  "../hooks-carriers/dist/index.js"() {
    "use strict";

    init_collect();
    init_errors3();
    init_factories();
    init_hook_additional_context_render();
    init_hook_additional_context_spill();
    init_limits();
    init_render();
    init_spec();
  }
});
function safeCreateHookAdditionalContextsForPostHook(ctx, toolName, hookEventName, additionalContext) {
  try {
    return createHookAdditionalContexts({
      hookEventName,
      additionalContext
    });
  } catch (error3) {
    if (error3 instanceof HookAdditionalContextTooLargeError) {
      logger26.warn(ctx, `${hookEventName} additional_context exceeded max size; dropping carrier`, {
        toolName,
        hookEventName,
        actualLength: error3.actualLength,
        maxLength: error3.maxLength
      });
      return [];
    }
    throw error3;
  }
}
function createHookHelpers(ctx, hookExecutor, toolName, hookContext) {
  let {
    toolInput,
    extraHookFields,
    hookContextCollector
  } = hookContext;
  const {
    baseHookRequest,
    toolUseId
  } = hookContext;
  const fireFailureAsync = async (durationMs2, errorMessage4, failureType, isInterrupt = false) => {
    try {
      const response = await runWithHookAbortSignal(ctx.signal, () => hookExecutor.executeHookForStep(HookStep.postToolUseFailure, {
        ...baseHookRequest,
        tool_name: toolName,
        tool_input: toolInput,
        error_message: errorMessage4,
        failure_type: failureType,
        duration: durationMs2,
        tool_use_id: toolUseId,
        is_interrupt: isInterrupt,
        ...extraHookFields
      }));
      appendHookAdditionalContexts(hookContextCollector, safeCreateHookAdditionalContextsForPostHook(ctx, toolName, HookStep.postToolUseFailure, response?.additional_context));
    } catch (error3) {
      logger26.warn(ctx, "postToolUseFailure hook error", {
        toolName,
        error: error3 instanceof Error ? error3.message : String(error3)
      });
    }
  };
  const fireSuccessAsync = async (durationMs2, toolOutput) => {
    try {
      const response = await runWithHookAbortSignal(ctx.signal, () => hookExecutor.executeHookForStep(HookStep.postToolUse, {
        ...baseHookRequest,
        tool_name: toolName,
        tool_input: toolInput,
        tool_output: toolOutput,
        duration: durationMs2,
        tool_use_id: toolUseId,
        ...extraHookFields
      }));
      appendHookAdditionalContexts(hookContextCollector, safeCreateHookAdditionalContextsForPostHook(ctx, toolName, HookStep.postToolUse, response?.additional_context));
    } catch (error3) {
      logger26.warn(ctx, "postToolUse hook error", {
        toolName,
        error: error3 instanceof Error ? error3.message : String(error3)
      });
    }
  };
  return {
    fireFailureAsync,
    fireSuccessAsync,
    getToolInput: () => toolInput,
    setToolInput: newInput => {
      toolInput = newInput;
    },
    setExtraHookFields: newFields => {
      extraHookFields = newFields;
      hookContext.extraHookFields = newFields;
    }
  };
}
function initializeHooks(ctx, args, hookExecutor, baseHookRequestExtractor, config2, options2) {
  const baseHookRequest = baseHookRequestExtractor(ctx);
  const toolUseId = config2.getToolCallId?.(args) ?? (0, import_node_crypto6.randomUUID)();
  const extraHookFields = config2.getExtraHookFields?.(args) ?? {};
  const hookContext = {
    baseHookRequest,
    toolUseId,
    toolInput: config2.createToolInput(args),
    extraHookFields,
    hookContextCollector: options2?.hookContextCollector ?? config2.getHookContextCollector?.(args) ?? []
  };
  const helpers = createHookHelpers(ctx, hookExecutor, config2.toolName, hookContext);
  return {
    hookContext,
    helpers
  };
}
async function runPreHooks(ctx, args, hookExecutor, hookContext, helpers, config2, createRejected, runPreExecutionHooks) {
  const {
    baseHookRequest,
    toolUseId,
    extraHookFields
  } = hookContext;
  try {
    const preToolUseResponse = await runWithHookAbortSignal(ctx.signal, () => hookExecutor.executeHookForStep(HookStep.preToolUse, {
      ...baseHookRequest,
      tool_name: config2.toolName,
      tool_input: helpers.getToolInput(),
      tool_use_id: toolUseId,
      ...extraHookFields
    }));
    if (preToolUseResponse?.permission === "deny") {
      const baseReason = preToolUseResponse.user_message || `${config2.toolName} blocked by preToolUse hook`;
      const denialMessage = appendAgentDenialNote(baseReason);
      try {
        appendHookAdditionalContexts(hookContext.hookContextCollector, createHookAdditionalContexts({
          hookEventName: HookStep.preToolUse,
          additionalContext: preToolUseResponse.additional_context
        }));
      } catch (carrierError) {
        if (carrierError instanceof HookAdditionalContextTooLargeError) {
          logger26.warn(ctx, "preToolUse deny additional_context exceeded max size; dropping carrier", {
            toolName: config2.toolName,
            actualLength: carrierError.actualLength,
            maxLength: carrierError.maxLength
          });
        } else {
          throw carrierError;
        }
      }
      await helpers.fireFailureAsync(0, baseReason, "permission_denied");
      return {
        type: "rejected",
        result: createRejected(args, denialMessage),
        reason: denialMessage
      };
    }
    if (preToolUseResponse?.updated_input && config2.applyUpdatedInput) {
      config2.applyUpdatedInput(args, preToolUseResponse.updated_input);
      helpers.setToolInput(config2.createToolInput(args));
      if (config2.getExtraHookFields) {
        helpers.setExtraHookFields(config2.getExtraHookFields(args));
      }
    }
    appendHookAdditionalContexts(hookContext.hookContextCollector, createHookAdditionalContexts({
      hookEventName: HookStep.preToolUse,
      additionalContext: preToolUseResponse?.additional_context
    }));
  } catch (error3) {
    const hasFailClosed = hookExecutor.hasFailClosedHooksForStep?.(HookStep.preToolUse, config2.toolName) ?? false;
    const isOversize = error3 instanceof HookAdditionalContextTooLargeError;
    const detailPrefix = isOversize ? "preToolUse additional_context exceeded max size" : "preToolUse hook failed";
    if (hasFailClosed) {
      const detail = error3 instanceof Error ? error3.message : "preToolUse hook error";
      const reason = formatFailClosedBlockReason(`${detailPrefix}: ${detail}`);
      await helpers.fireFailureAsync(0, reason, "error");
      return {
        type: "rejected",
        result: createRejected(args, reason),
        reason
      };
    }
    logger26.warn(ctx, isOversize ? "preToolUse additional_context exceeded max size; dropping carrier" : "preToolUse hook error", {
      toolName: config2.toolName,
      error: error3 instanceof Error ? error3.message : String(error3),
      ...(isOversize ? {
        actualLength: error3.actualLength,
        maxLength: error3.maxLength
      } : {})
    });
  }
  if (runPreExecutionHooks) {
    try {
      const rejectedResult = await runPreExecutionHooks({
        ctx,
        args,
        baseHookRequest,
        hookExecutor,
        toolInput: helpers.getToolInput(),
        toolUseId,
        extraHookFields: hookContext.extraHookFields
      });
      if (rejectedResult !== void 0) {
        const reason = "Pre-execution hook returned rejection";
        await helpers.fireFailureAsync(0, reason, "permission_denied");
        return {
          type: "rejected",
          result: rejectedResult,
          reason
        };
      }
    } catch (error3) {
      if (isBlockingHookError(error3)) {
        await helpers.fireFailureAsync(0, error3.reason, error3.failureType);
        return {
          type: "rejected",
          result: createRejected(args, error3.reason),
          reason: error3.reason
        };
      }
      throw error3;
    }
  }
  return {
    type: "continue"
  };
}
function getToolCallIdFromArgs(args) {
  return args.toolCallId;
}
function createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, config2) {
  return {
    async execute(ctx, args, options2) {
      const {
        hookContext,
        helpers
      } = initializeHooks(ctx, args, hookExecutor, baseHookRequestExtractor, config2, options2);
      let preHooksResult;
      try {
        preHooksResult = await runPreHooks(ctx, args, hookExecutor, hookContext, helpers, config2, config2.createRejectedResult, config2.runPreExecutionHooks);
      } catch (error3) {
        config2.runCleanup?.(hookContext.toolUseId);
        throw error3;
      }
      if (preHooksResult.type === "rejected") {
        config2.runCleanup?.(hookContext.toolUseId);
        return preHooksResult.result;
      }
      const executionStartTimeMs = import_node_perf_hooks.performance.now();
      try {
        const result = await innerExecutor.execute(ctx, args, options2);
        const executionDurationMs = roundDurationMs(import_node_perf_hooks.performance.now() - executionStartTimeMs);
        if (config2.runPostExecutionHooks) {
          try {
            const transformedResult = await config2.runPostExecutionHooks({
              ctx,
              args,
              result,
              baseHookRequest: hookContext.baseHookRequest,
              hookExecutor,
              toolInput: helpers.getToolInput(),
              toolUseId: hookContext.toolUseId,
              executionDurationMs,
              extraHookFields: hookContext.extraHookFields
            });
            if (transformedResult !== void 0) {
              await helpers.fireSuccessAsync(executionDurationMs, JSON.stringify(config2.createSuccessOutput(args, transformedResult)));
              config2.runCleanup?.(hookContext.toolUseId);
              return transformedResult;
            }
          } catch (error3) {
            if (isBlockingHookError(error3)) {
              await helpers.fireFailureAsync(executionDurationMs, error3.reason, error3.failureType);
              config2.runCleanup?.(hookContext.toolUseId);
              return config2.createRejectedResult(args, error3.reason);
            }
            logger26.warn(ctx, "postExecutionHooks error", {
              toolName: config2.toolName,
              error: error3 instanceof Error ? error3.message : String(error3)
            });
          }
        }
        if (config2.isSuccess(result)) {
          await helpers.fireSuccessAsync(executionDurationMs, JSON.stringify(config2.createSuccessOutput(args, result)));
        } else {
          await helpers.fireFailureAsync(executionDurationMs, config2.getErrorMessage(result), config2.getFailureType?.(result) ?? "error", config2.isInterrupt?.(result) ?? false);
        }
        config2.runCleanup?.(hookContext.toolUseId);
        return result;
      } catch (error3) {
        const executionDurationMs = roundDurationMs(import_node_perf_hooks.performance.now() - executionStartTimeMs);
        await helpers.fireFailureAsync(executionDurationMs, error3 instanceof Error ? error3.message : String(error3), "error");
        config2.runCleanup?.(hookContext.toolUseId);
        throw error3;
      }
    }
  };
}
function createStreamingExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, config2) {
  return {
    async *execute(ctx, args, options2) {
      const {
        hookContext,
        helpers
      } = initializeHooks(ctx, args, hookExecutor, baseHookRequestExtractor, config2, options2);
      const streamingPreHookRunner = config2.runPreExecutionHooks ? async params => {
        await config2.runPreExecutionHooks(params);
        return void 0;
      } : void 0;
      const preHooksResult = await runPreHooks(ctx, args, hookExecutor, hookContext, helpers, config2, (a, reason) => config2.createRejectedEvent(a, reason), streamingPreHookRunner);
      if (preHooksResult.type === "rejected") {
        yield preHooksResult.result;
        for (const hookEvent of buildHookContextEvents(config2, hookContext)) {
          yield hookEvent;
        }
        return;
      }
      const executionStartTimeMs = import_node_perf_hooks.performance.now();
      const collector = config2.createResultCollector();
      let hasError = false;
      try {
        for await (const event of innerExecutor.execute(ctx, args, options2)) {
          collector.onEvent(event);
          yield event;
        }
      } catch (error3) {
        hasError = true;
        const executionDurationMs2 = roundDurationMs(import_node_perf_hooks.performance.now() - executionStartTimeMs);
        const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
        await helpers.fireFailureAsync(executionDurationMs2, errorMessage4, "error");
        for (const hookEvent of buildHookContextEvents(config2, hookContext)) {
          yield hookEvent;
        }
        throw error3;
      }
      const executionDurationMs = roundDurationMs(import_node_perf_hooks.performance.now() - executionStartTimeMs);
      if (config2.runPostExecutionHooks) {
        try {
          await config2.runPostExecutionHooks({
            ctx,
            args,
            baseHookRequest: hookContext.baseHookRequest,
            hookExecutor,
            toolInput: helpers.getToolInput(),
            toolUseId: hookContext.toolUseId,
            extraHookFields: hookContext.extraHookFields,
            collector,
            executionDurationMs
          });
        } catch (error3) {
          logger26.warn(ctx, "postExecutionHooks error", {
            toolName: config2.toolName,
            error: error3 instanceof Error ? error3.message : String(error3)
          });
        }
      }
      if (!hasError) {
        if (collector.isAborted()) {
          await helpers.fireFailureAsync(executionDurationMs, "Command was aborted", "error", true);
        } else if (config2.isStreamSuccess?.(collector) ?? true) {
          await helpers.fireSuccessAsync(executionDurationMs, JSON.stringify(config2.createSuccessOutput(args, collector)));
        } else {
          const errorMessage4 = config2.getStreamErrorMessage?.(args, collector) ?? `Command failed with exit code ${collector.getExitCode()}`;
          await helpers.fireFailureAsync(executionDurationMs, errorMessage4, "error");
        }
      }
      for (const hookEvent of buildHookContextEvents(config2, hookContext)) {
        yield hookEvent;
      }
    }
  };
}
function* buildHookContextEvents(config2, hookContext) {
  const contexts = hookContext.hookContextCollector;
  if (!config2.createHookContextEvent || contexts === void 0 || contexts.length === 0) {
    return;
  }
  yield config2.createHookContextEvent(contexts);
}
var import_node_crypto6, import_node_perf_hooks, logger26, roundDurationMs;
var init_generic_hooks = __esm({
  "../hooks-exec/dist/generic-hooks.js"() {
    "use strict";

    import_node_crypto6 = require("node:crypto");
    import_node_perf_hooks = require("node:perf_hooks");
    init_node2();
    init_dist();
    init_dist6();
    init_dist20();
    init_hook_error_handling();
    logger26 = createLogger("generic-hooks");
    roundDurationMs = value => Math.round(value * 1e3) / 1e3;
  }
});
var init_hook_additional_context_spill_node = __esm({
  "../hooks-exec/dist/hook-additional-context-spill-node.js"() {
    "use strict";
  }
});
function prefixesBelowTrustedRoot(absolutePath, trustedRoot) {
  const resolved = import_node_path14.default.resolve(absolutePath);
  const resolvedRoot = import_node_path14.default.resolve(trustedRoot);
  const relative16 = import_node_path14.default.relative(resolvedRoot, resolved);
  if (relative16.length === 0 || relative16 === ".." || relative16.startsWith(`..${import_node_path14.default.sep}`) || import_node_path14.default.isAbsolute(relative16)) {
    return "unsafe";
  }
  const parts = relative16.split(import_node_path14.default.sep).filter(part => part.length > 0);
  const prefixes = [];
  let current = resolvedRoot;
  for (const part of parts) {
    current = import_node_path14.default.join(current, part);
    prefixes.push(current);
  }
  return prefixes;
}
function isMissingPathError(err) {
  const code = err.code;
  return code === "ENOENT" || code === "ENOTDIR";
}
function pathContainsSymlinkSync(absolutePath, trustedRoot) {
  const prefixes = prefixesBelowTrustedRoot(absolutePath, trustedRoot);
  if (prefixes === "unsafe") {
    return true;
  }
  for (const current of prefixes) {
    try {
      const st2 = (0, import_node_fs13.lstatSync)(current);
      if (st2.isSymbolicLink()) {
        return true;
      }
    } catch (err) {
      if (isMissingPathError(err)) {
        return true;
      }
      throw err;
    }
  }
  return false;
}
var import_node_fs13, import_node_path14;
var init_safe_config_path = __esm({
  "../hooks-exec/dist/safe-config-path.js"() {
    "use strict";

    import_node_fs13 = require("node:fs");
    import_node_path14 = __toESM(require("node:path"), 1);
  }
});
var init_node_file_reader = __esm({
  "../hooks-exec/dist/node-file-reader.js"() {
    "use strict";

    init_safe_config_path();
  }
});
var RequestContextExecutorWithHooksContext;
var init_request_context2 = __esm({
  "../hooks-exec/dist/request-context.js"() {
    "use strict";

    init_request_context_exec_pb();
    RequestContextExecutorWithHooksContext = class {
      constructor(innerExecutor, hooksAdditionalContextPromise, teamHooksReadyPromise, hooksConfigLease) {
        this.innerExecutor = innerExecutor;
        this.hooksAdditionalContextPromise = hooksAdditionalContextPromise;
        this.teamHooksReadyPromise = teamHooksReadyPromise;
        this.hooksConfigLease = hooksConfigLease;
      }
      async execute(ctx, args, options2) {
        if (this.teamHooksReadyPromise) {
          await this.teamHooksReadyPromise;
        }
        const result = await this.innerExecutor.execute(ctx, args, options2);
        const hooksAdditionalContext = await this.hooksAdditionalContextPromise;
        const hooksConfig = this.hooksConfigLease ? new HooksConfigInfo({
          configuredSteps: Array.from(this.hooksConfigLease.getConfiguredSteps())
        }) : void 0;
        if (result.result.case === "success" && (hooksAdditionalContext || hooksConfig)) {
          const requestContext = result.result.value.requestContext;
          const updatedRequestContext = new RequestContext({
            ...requestContext,
            ...(hooksAdditionalContext && {
              hooksAdditionalContext
            }),
            ...(hooksConfig && {
              hooksConfig
            })
          });
          return new RequestContextResult({
            result: {
              case: "success",
              value: new RequestContextSuccess({
                requestContext: updatedRequestContext,
                servedFromDiskCache: result.result.value.servedFromDiskCache
              })
            }
          });
        }
        return result;
      }
    };
  }
});
function isSandboxed(policy) {
  if (!policy) {
    return false;
  }
  return policy.type !== SandboxPolicy_Type.INSECURE_NONE && policy.type !== SandboxPolicy_Type.UNSPECIFIED;
}
var init_sandbox = __esm({
  "../hooks-exec/dist/sandbox.js"() {
    "use strict";

    init_sandbox_pb();
  }
});
var HooksToolName;
var init_tool_names = __esm({
  "../hooks-exec/dist/tool-names.js"() {
    "use strict";

    HooksToolName = {
      Read: "Read",
      Write: "Write",
      Delete: "Delete",
      LS: "List",
      Grep: "Grep",
      Shell: "Shell",
      WriteShellStdin: "WriteShellStdin",
      Fetch: "Fetch",
      ReadLints: "ReadLints",
      ListMcpResources: "ListMcpResources",
      FetchMcpResource: "FetchMcpResource",
      ComputerUse: "ComputerUse",
      RecordScreen: "RecordScreen"
    };
  }
});
async function runBeforeShellExecutionPermissionHook({
  hookExecutor,
  baseHookRequest,
  toolUseId,
  command,
  cwd,
  sandbox
}) {
  const beforeHookResponse = await hookExecutor.executeHookForStep(HookStep.beforeShellExecution, {
    ...baseHookRequest,
    command,
    cwd,
    sandbox,
    tool_use_id: toolUseId
  });
  if (beforeHookResponse?.permission === "deny") {
    const reason = createHookDenialMessage("Command execution", beforeHookResponse.user_message);
    throw new HookDeniedError(reason);
  }
  if (beforeHookResponse?.permission === "ask") {
    return createForcePromptHookApprovalRequirement(beforeHookResponse.user_message);
  }
  return void 0;
}
var init_shell_permission = __esm({
  "../hooks-exec/dist/tool-hook-executors/shell-permission.js"() {
    "use strict";

    init_dist8();
    init_dist6();
    init_hook_error_handling();
  }
});
var backgroundShellHooksConfig, BackgroundShellExecutorWithHooks, writeShellStdinHooksConfig, WriteBackgroundShellStdinExecutorWithHooks;
var init_background_shell2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/background-shell.js"() {
    "use strict";

    init_dist8();
    init_background_shell_exec_pb();
    init_shell_exec_pb();
    init_generic_hooks();
    init_sandbox();
    init_tool_names();
    init_shell_permission();
    backgroundShellHooksConfig = {
      toolName: HooksToolName.Shell,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => {
        const cwd = args.workingDirectory || "";
        return {
          command: args.command,
          cwd
        };
      },
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.command === "string") {
          args.command = updatedInput.command;
        }
        if (typeof updatedInput.cwd === "string") {
          args.workingDirectory = updatedInput.cwd;
        }
      },
      createRejectedResult: (args, reason) => new BackgroundShellSpawnResult({
        result: {
          case: "rejected",
          value: new ShellRejected({
            command: args.command,
            workingDirectory: args.workingDirectory,
            reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        switch (result.result.case) {
          case "error":
            return result.result.value.error || "BackgroundShell error";
          case "rejected":
            return result.result.value.reason || "BackgroundShell rejected";
          case "permissionDenied":
            return "Permission denied";
          case "sandboxUnsupported":
            return `Sandbox policy unsupported on this host: ${result.result.value.reason}`;
          default:
            return "Unknown error";
        }
      },
      createSuccessOutput: (_args, result) => {
        if (result.result.case === "success") {
          return {
            shell_id: result.result.value.shellId,
            pid: result.result.value.pid
          };
        }
        return {
          success: true
        };
      },
      getExtraHookFields: args => {
        const cwd = args.workingDirectory || "";
        return {
          cwd
        };
      },
      runPreExecutionHooks: async params => {
        const {
          args,
          baseHookRequest,
          hookExecutor,
          toolUseId
        } = params;
        const cwd = args.workingDirectory || "";
        const sandbox = isSandboxed(args.sandboxPolicy);
        setShellHookApprovalRequirement(args, await runBeforeShellExecutionPermissionHook({
          hookExecutor,
          baseHookRequest,
          toolUseId,
          command: args.command,
          cwd,
          sandbox
        }));
        return void 0;
      }
    };
    BackgroundShellExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, backgroundShellHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
    writeShellStdinHooksConfig = {
      toolName: HooksToolName.WriteShellStdin,
      createToolInput: args => ({
        shell_id: args.shellId,
        chars_length: args.chars.length
      }),
      createRejectedResult: (_args, reason) => new WriteShellStdinResult({
        result: {
          case: "error",
          value: new WriteShellStdinError({
            error: reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        if (result.result.case === "error") {
          return result.result.value.error || "WriteShellStdin error";
        }
        return "Unknown error";
      },
      createSuccessOutput: args => ({
        shell_id: args.shellId,
        success: true
      })
    };
    WriteBackgroundShellStdinExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, writeShellStdinHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var computerUseHooksConfig, ComputerUseExecutorWithHooks;
var init_computer_use2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/computer-use.js"() {
    "use strict";

    init_computer_use_tool_pb();
    init_generic_hooks();
    init_tool_names();
    computerUseHooksConfig = {
      toolName: HooksToolName.ComputerUse,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => ({
        actions_count: args.actions.length
      }),
      createRejectedResult: (_args, reason) => new ComputerUseResult({
        result: {
          case: "error",
          value: new ComputerUseError({
            error: reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        if (result.result.case === "error") {
          return result.result.value.error || "ComputerUse error";
        }
        return "Unknown error";
      },
      createSuccessOutput: (_args, result) => {
        if (result.result.case === "success") {
          return {
            action_count: result.result.value.actionCount,
            duration_ms: result.result.value.durationMs
          };
        }
        return {
          success: true
        };
      }
    };
    ComputerUseExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, computerUseHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var deleteHooksConfig, DeleteExecutorWithHooks;