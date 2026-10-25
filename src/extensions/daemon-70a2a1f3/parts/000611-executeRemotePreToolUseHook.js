async function executeRemotePreToolUseHook(args) {
  const {
    ctx,
    toolName,
    toolInput,
    requestContext,
    options: options2
  } = args;
  const remoteHookExecutor = getRemoteHookExecutor(options2, "preToolUse");
  if (!remoteHookExecutor) {
    return {};
  }
  const {
    conversationId,
    generationId
  } = buildRequestIds(ctx, requestContext);
  logger28.info(ctx, "preToolUse hook firing", {
    toolName,
    toolCallId: requestContext.toolCallId
  });
  const startTime = performance.now();
  try {
    const hookArgs = new ExecuteHookArgs({
      request: new ExecuteHookRequest({
        request: {
          case: "preToolUse",
          value: new PreToolUseRequestQuery({
            toolName,
            toolInput: Struct.fromJson(sanitizeToolInputForStruct(toolInput)),
            toolUseId: requestContext.toolCallId,
            conversationId,
            generationId,
            model: requestContext.model ?? options2.model,
            ...toRemoteHookModelFields(requestContext, options2)
          })
        }
      })
    });
    const result = await remoteHookExecutor.execute(ctx, hookArgs);
    const durationMs2 = Math.round(performance.now() - startTime);
    if (result.response?.response.case === "preToolUse") {
      const response = result.response.response.value;
      let updatedInput;
      if (response.updatedInput) {
        try {
          updatedInput = JSON.parse(response.updatedInput);
        } catch {
          logger28.warn(ctx, "Failed to parse preToolUse updatedInput", {
            toolName,
            toolCallId: requestContext.toolCallId
          });
        }
      }
      const hookAdditionalContexts = safeBuildRemoteHookContexts(ctx, toolName, requestContext.toolCallId, HookStep.preToolUse, response.additionalContext);
      appendHookAdditionalContexts(options2.hookContextCollector, hookAdditionalContexts);
      recordRemoteHookMetrics(ctx, durationMs2, "preToolUse", "success");
      getAgentEventTracker(ctx).trackHookExecuted(ctx, {
        hookStep: "preToolUse",
        hookSource: "remote",
        hookType: "preToolUse",
        status: response.permission === "deny" || response.permission === "ask" ? "blocked" : "success",
        latencyMs: durationMs2,
        failClosed: false,
        toolName
      });
      logger28.info(ctx, "preToolUse hook completed", {
        toolName,
        toolCallId: requestContext.toolCallId,
        permission: response.permission ?? "none",
        durationMs: durationMs2,
        hasUpdatedInput: !!updatedInput
      });
      return {
        permission: response.permission,
        userMessage: response.userMessage,
        agentMessage: response.agentMessage,
        updatedInput,
        hookAdditionalContexts
      };
    }
    recordRemoteHookMetrics(ctx, durationMs2, "preToolUse", "success");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "preToolUse",
      hookSource: "remote",
      hookType: "preToolUse",
      status: "success",
      latencyMs: durationMs2,
      failClosed: false,
      toolName
    });
    logger28.info(ctx, "preToolUse hook completed with no response", {
      toolName,
      toolCallId: requestContext.toolCallId,
      durationMs: durationMs2
    });
  } catch (error3) {
    const durationMs2 = Math.round(performance.now() - startTime);
    const timedOut = isHookExecutionTimeout(error3);
    recordRemoteHookMetrics(ctx, durationMs2, "preToolUse", "failure");
    const hasFailClosed = remoteHookExecutor.hasFailClosedHooksForStep?.("preToolUse", toolName) ?? false;
    if (hasFailClosed) {
      const detail = error3 instanceof Error ? error3.message : "preToolUse hook error";
      const userMessage = `Tool blocked because this hook is configured to fail closed (block when it fails). preToolUse hook failed: ${detail}`;
      logger28.warn(ctx, "preToolUse hook failed (fail-closed)", {
        toolName,
        toolCallId: requestContext.toolCallId,
        error: error3 instanceof Error ? error3.message : String(error3),
        durationMs: durationMs2
      });
      getAgentEventTracker(ctx).trackHookExecuted(ctx, {
        hookStep: "preToolUse",
        hookSource: "remote",
        hookType: "preToolUse",
        status: timedOut ? "timeout" : "blocked",
        latencyMs: durationMs2,
        failClosed: true,
        timedOut,
        toolName
      });
      return {
        permission: "deny",
        userMessage
      };
    }
    logger28.warn(ctx, "preToolUse hook execution failed (fail-open)", {
      toolName,
      toolCallId: requestContext.toolCallId,
      error: error3 instanceof Error ? error3.message : String(error3),
      durationMs: durationMs2
    });
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "preToolUse",
      hookSource: "remote",
      hookType: "preToolUse",
      status: timedOut ? "timeout" : "failed",
      latencyMs: durationMs2,
      failClosed: false,
      timedOut,
      toolName
    });
  }
  return {};
}
async function executeRemotePostToolUseHook(args) {
  const {
    ctx,
    toolName,
    toolInput,
    toolOutput,
    durationMs: toolDurationMs,
    requestContext,
    options: options2
  } = args;
  const remoteHookExecutor = getRemoteHookExecutor(options2, "postToolUse");
  if (!remoteHookExecutor) {
    return [];
  }
  const {
    conversationId,
    generationId
  } = buildRequestIds(ctx, requestContext);
  logger28.info(ctx, "postToolUse hook firing", {
    toolName,
    toolCallId: requestContext.toolCallId
  });
  const startTime = performance.now();
  const hookArgs = new ExecuteHookArgs({
    request: new ExecuteHookRequest({
      request: {
        case: "postToolUse",
        value: new PostToolUseRequestQuery({
          toolName,
          toolInput: Struct.fromJson(sanitizeToolInputForStruct(toolInput)),
          toolOutput,
          durationMs: BigInt(Math.round(toolDurationMs)),
          toolUseId: requestContext.toolCallId,
          conversationId,
          generationId,
          model: requestContext.model ?? options2.model,
          ...toRemoteHookModelFields(requestContext, options2)
        })
      }
    })
  });
  try {
    const result = await remoteHookExecutor.execute(ctx, hookArgs);
    const durationMs2 = Math.round(performance.now() - startTime);
    const hookAdditionalContexts = result.response?.response.case === "postToolUse" ? safeBuildRemoteHookContexts(ctx, toolName, requestContext.toolCallId, HookStep.postToolUse, result.response.response.value.additionalContext) : [];
    appendHookAdditionalContexts(options2.hookContextCollector, hookAdditionalContexts);
    recordRemoteHookMetrics(ctx, durationMs2, "postToolUse", "success");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "postToolUse",
      hookSource: "remote",
      hookType: "postToolUse",
      status: "success",
      latencyMs: durationMs2,
      failClosed: false,
      toolName
    });
    logger28.info(ctx, "postToolUse hook completed", {
      toolName,
      toolCallId: requestContext.toolCallId,
      durationMs: durationMs2
    });
    return hookAdditionalContexts;
  } catch (error3) {
    const durationMs2 = Math.round(performance.now() - startTime);
    const timedOut = isHookExecutionTimeout(error3);
    const hasFailClosed = remoteHookExecutor.hasFailClosedHooksForStep?.("postToolUse", toolName) ?? false;
    recordRemoteHookMetrics(ctx, durationMs2, "postToolUse", "failure");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "postToolUse",
      hookSource: "remote",
      hookType: "postToolUse",
      status: timedOut ? "timeout" : hasFailClosed ? "blocked" : "failed",
      latencyMs: durationMs2,
      failClosed: hasFailClosed,
      timedOut,
      toolName
    });
    logger28.warn(ctx, "postToolUse hook execution failed", {
      toolName,
      toolCallId: requestContext.toolCallId,
      error: error3 instanceof Error ? error3.message : String(error3),
      durationMs: durationMs2
    });
  }
  return [];
}
async function executeRemotePostToolUseFailureHook(args) {
  const {
    ctx,
    toolName,
    toolInput,
    errorMessage: errorMessage4,
    failureType,
    durationMs: toolDurationMs,
    isInterrupt = false,
    requestContext,
    options: options2
  } = args;
  const remoteHookExecutor = getRemoteHookExecutor(options2, "postToolUseFailure");
  if (!remoteHookExecutor) {
    return [];
  }
  const {
    conversationId,
    generationId
  } = buildRequestIds(ctx, requestContext);
  logger28.info(ctx, "postToolUseFailure hook firing", {
    toolName,
    toolCallId: requestContext.toolCallId,
    failureType
  });
  const startTime = performance.now();
  const hookArgs = new ExecuteHookArgs({
    request: new ExecuteHookRequest({
      request: {
        case: "postToolUseFailure",
        value: new PostToolUseFailureRequestQuery({
          toolName,
          toolInput: Struct.fromJson(sanitizeToolInputForStruct(toolInput)),
          errorMessage: errorMessage4,
          failureType,
          durationMs: BigInt(Math.round(toolDurationMs)),
          toolUseId: requestContext.toolCallId,
          isInterrupt,
          conversationId,
          generationId,
          model: requestContext.model ?? options2.model,
          ...toRemoteHookModelFields(requestContext, options2)
        })
      }
    })
  });
  try {
    const result = await remoteHookExecutor.execute(ctx, hookArgs);
    const durationMs2 = Math.round(performance.now() - startTime);
    const hookAdditionalContexts = result.response?.response.case === "postToolUseFailure" ? safeBuildRemoteHookContexts(ctx, toolName, requestContext.toolCallId, HookStep.postToolUseFailure, result.response.response.value.additionalContext) : [];
    appendHookAdditionalContexts(options2.hookContextCollector, hookAdditionalContexts);
    recordRemoteHookMetrics(ctx, durationMs2, "postToolUseFailure", "success");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "postToolUseFailure",
      hookSource: "remote",
      hookType: "postToolUseFailure",
      status: "success",
      latencyMs: durationMs2,
      failClosed: false,
      toolName,
      failureType
    });
    logger28.info(ctx, "postToolUseFailure hook completed", {
      toolName,
      toolCallId: requestContext.toolCallId,
      durationMs: durationMs2
    });
    return hookAdditionalContexts;
  } catch (error3) {
    const durationMs2 = Math.round(performance.now() - startTime);
    const timedOut = isHookExecutionTimeout(error3);
    const hasFailClosed = remoteHookExecutor.hasFailClosedHooksForStep?.("postToolUseFailure", toolName) ?? false;
    recordRemoteHookMetrics(ctx, durationMs2, "postToolUseFailure", "failure");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "postToolUseFailure",
      hookSource: "remote",
      hookType: "postToolUseFailure",
      status: timedOut ? "timeout" : hasFailClosed ? "blocked" : "failed",
      latencyMs: durationMs2,
      failClosed: hasFailClosed,
      timedOut,
      toolName,
      failureType
    });
    logger28.warn(ctx, "postToolUseFailure hook execution failed", {
      toolName,
      toolCallId: requestContext.toolCallId,
      error: error3 instanceof Error ? error3.message : String(error3),
      durationMs: durationMs2
    });
  }
  return [];
}
function withRemoteHooks(args) {
  const {
    executeFn,
    config: config2,
    requestContext,
    options: options2
  } = args;
  return async (ctx, toolArgs2) => {
    const startTime = performance.now();
    const toolInput = config2.createToolInput(toolArgs2);
    const hookResult = await executeRemotePreToolUseHook({
      ctx,
      toolName: config2.toolName,
      toolInput,
      requestContext,
      options: options2
    });
    if (hookResult.permission === "deny") {
      const reason = hookResult.userMessage ?? `${config2.toolName} denied by hook`;
      return config2.createRejectedResult(toolArgs2, reason);
    }
    if (hookResult.permission === "ask") {
      const reason = "The 'ask' permission for preToolUse hooks is not yet implemented";
      return config2.createRejectedResult(toolArgs2, reason);
    }
    let actualToolInput = toolInput;
    if (hookResult.updatedInput && config2.applyUpdatedInput) {
      const applied = config2.applyUpdatedInput(toolArgs2, hookResult.updatedInput);
      if (applied === false) {
        return config2.createRejectedResult(toolArgs2, `${config2.toolName} hook argument rewrite is not allowed`);
      }
      actualToolInput = config2.createToolInput(toolArgs2);
    }
    let result;
    try {
      result = await executeFn(ctx, toolArgs2);
    } catch (error3) {
      const durationMs3 = performance.now() - startTime;
      const errorObj = error3 instanceof Error ? error3 : new Error(String(error3));
      try {
        await executeRemotePostToolUseFailureHook({
          ctx,
          toolName: config2.toolName,
          toolInput: actualToolInput,
          errorMessage: errorObj.message,
          failureType: isTimeoutError(error3) ? "timeout" : "error",
          durationMs: durationMs3,
          isInterrupt: false,
          requestContext,
          options: options2
        });
      } catch (hookError) {
        logger28.warn(ctx, "postToolUseFailure hook execution failed", {
          toolName: config2.toolName,
          toolCallId: requestContext.toolCallId,
          error: hookError instanceof Error ? hookError.message : String(hookError)
        });
      }
      throw error3;
    }
    const durationMs2 = performance.now() - startTime;
    const failureInfo = config2.getFailureInfo?.(result);
    if (failureInfo) {
      await executeRemotePostToolUseFailureHook({
        ctx,
        toolName: config2.toolName,
        toolInput: actualToolInput,
        errorMessage: failureInfo.errorMessage,
        failureType: failureInfo.failureType,
        durationMs: durationMs2,
        isInterrupt: false,
        requestContext,
        options: options2
      });
    } else {
      const toolOutput = JSON.stringify(config2.createSuccessOutput(toolArgs2, result));
      await executeRemotePostToolUseHook({
        ctx,
        toolName: config2.toolName,
        toolInput: actualToolInput,
        toolOutput,
        durationMs: durationMs2,
        requestContext,
        options: options2
      });
    }
    return result;
  };
}
var logger28, remoteHookDuration, remoteHookCount, RemoteHookBlockedError;
var init_remote_hooks = __esm({
  "../agent/dist/tools/core/remote-hooks.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_dist6();
    init_dist20();
    init_dist4();
    init_exec_pb();
    init_hooks_pb();
    init_requested_model_pb();
    init_esm2();
    init_common3();
    init_event_tracking();
    init_request_id();
    init_common4();
    logger28 = createLogger("remote-hooks");
    remoteHookDuration = createHistogram("remote_hook.duration_ms", {
      description: "Duration of remote hook execution in milliseconds",
      labelNames: ["hook_type", "outcome"]
    });
    remoteHookCount = createCounter("remote_hook.count", {
      description: "Count of remote hook executions",
      labelNames: ["hook_type", "outcome"]
    });
    RemoteHookBlockedError = class extends Error {
      constructor(message, reason) {
        super(message);
        this.reason = reason;
        this.toolCallAuditOutcome = "denied";
        this.name = "RemoteHookBlockedError";
      }
    };
    RemoteHookBlockedError.telemetryName = "RemoteHookBlockedError";
  }
});
function isFusedStepGuardTimeoutReason(reason) {
  return reason instanceof FusedStepGuardTimeoutError || reason instanceof Error && reason.name === "FusedStepGuardTimeoutError" && typeof reason.fuseGuardMs === "number";
}
function isToolCallDeadlineReason(reason) {
  return reason instanceof ToolCallDeadlineError || reason instanceof Error && reason.name === "ToolCallDeadlineError" && typeof reason.deadlineMs === "number";
}
function executionDeadlineMs(reason) {
  if (isFusedStepGuardTimeoutReason(reason)) {
    return reason.fuseGuardMs;
  }
  if (isToolCallDeadlineReason(reason)) {
    return reason.deadlineMs;
  }
  return void 0;
}
function buildToolCallExecutionTimedOutMessage({
  toolName,
  executionTimeoutMs
}) {
  const shellHint = toolName.toLowerCase() === "shell" ? " For long-running commands, re-run with block_until_ms set to a small value (or 0) so the command runs in the background, then poll its output instead of blocking on it." : "";
  return executionTimeoutMs === 0 ? `The ${toolName} tool call could not start because activity setup exceeded the per-call time limit. The execution environment may be slow or overloaded.${shellHint}` : `The ${toolName} tool call timed out after ${Math.round(executionTimeoutMs / 1e3)} seconds and was terminated. The execution environment may be unresponsive, or the operation needs longer than the per-call time limit.${shellHint}`;
}
var EXTRA_SHORT_TOOL_TIMEOUT_MS, SHORT_TOOL_TIMEOUT_MS, MEDIUM_TOOL_TIMEOUT_MS, LONG_TOOL_TIMEOUT_MS, EXTRA_LONG_TOOL_TIMEOUT_MS, BACKGROUND_SHELL_DEFAULT_BLOCK_UNTIL_MS, FusedStepGuardTimeoutError, ToolCallDeadlineError, TIMEOUT_BUFFER_MS, TOOL_CALL_GUARD_HEADROOM_MS, TOOL_CALL_GUARD_BLOCK_GRACE_MS, MAX_AWAIT_BLOCK_UNTIL_MS;
var init_tool_execution_timeout = __esm({
  "../agent/dist/tools/tool-execution-timeout.js"() {
    "use strict";

    EXTRA_SHORT_TOOL_TIMEOUT_MS = 5 * 60 * 1e3;
    SHORT_TOOL_TIMEOUT_MS = 15 * 60 * 1e3;
    MEDIUM_TOOL_TIMEOUT_MS = 30 * 60 * 1e3;
    LONG_TOOL_TIMEOUT_MS = 60 * 60 * 1e3;
    EXTRA_LONG_TOOL_TIMEOUT_MS = 2 * 60 * 60 * 1e3;
    BACKGROUND_SHELL_DEFAULT_BLOCK_UNTIL_MS = 10 * 60 * 1e3;
    FusedStepGuardTimeoutError = class extends Error {
      constructor(fuseGuardMs) {
        super(`Fused model/tool step exceeded guard timeout after ${Math.round(fuseGuardMs / 1e3)} seconds`);
        this.name = "FusedStepGuardTimeoutError";
        this.fuseGuardMs = fuseGuardMs;
      }
    };
    ToolCallDeadlineError = class extends Error {
      constructor(deadlineMs) {
        super(`Tool call exceeded its ${Math.round(deadlineMs / 1e3)}s deadline`);
        this.name = "ToolCallDeadlineError";
        this.deadlineMs = deadlineMs;
      }
    };
    TIMEOUT_BUFFER_MS = 60 * 1e3;
    TOOL_CALL_GUARD_HEADROOM_MS = 60 * 1e3;
    TOOL_CALL_GUARD_BLOCK_GRACE_MS = 30 * 1e3;
    MAX_AWAIT_BLOCK_UNTIL_MS = EXTRA_LONG_TOOL_TIMEOUT_MS - TIMEOUT_BUFFER_MS;
  }
});
function defaultHarnessToolName(tool) {
  return tool.mcpToolSource === void 0 ? tool.name : HARNESS_TOOL_NAME_MCP;
}
function toolCallTelemetryName(tool, calledName) {
  return tool.mcpToolSource === void 0 ? calledName : HARNESS_TOOL_NAME_MCP;
}
function getRequiredToolName(allTools, toolId) {
  const tool = allTools[toolId];
  if (!tool) {
    throw new Error(`Required tool ${toolId} not found in allTools`);
  }
  return tool.name;
}
function isPromptVisibleDescription(options2) {
  return options2?.promptVisible !== false;
}
function isForcedStaticContext(contextType) {
  return contextType?.type === "static";
}
function getConciseStaticContext(contextType) {
  if (contextType?.type !== "dynamic") {
    return void 0;
  }
  const text4 = contextType.conciseStaticContext?.trim();
  if (!text4) {
    return void 0;
  }
  return text4;
}
function resolveToolCallIdentity({
  tool,
  args,
  isDirectDynamicTool = false,
  executionAlias
}) {
  const identity = (executionAlias === void 0 ? void 0 : tool.resolveExecutionAliasTelemetry?.(executionAlias)) ?? tool.resolveToolCallTelemetry?.(args) ?? {
    toolIdentifier: tool.toolIdentifier,
    isDynamic: false
  };
  return {
    ...identity,
    isDynamic: identity.isDynamic || isDirectDynamicTool,
    harnessToolName: identity.harnessToolName ?? defaultHarnessToolName(tool)
  };
}
function getExecutableTools(toolSet) {
  if (toolSet.additionalExecutableTools.length === 0) {
    return toolSet.modelVisibleTools;
  }
  return [...toolSet.modelVisibleTools, ...toolSet.additionalExecutableTools];
}
function getDirectDynamicToolNames(toolSet) {
  return new Set(toolSet.additionalExecutableTools.map(tool => tool.name));
}
function stabilizeMcpToolOrder(tools) {
  const nonMcp = [];
  const mcp = [];
  for (const tool of tools) {
    if (tool.toolIdentifier === "MCP") {
      mcp.push(tool);
    } else {
      nonMcp.push(tool);
    }
  }
  if (mcp.length === 0) {
    return tools;
  }
  mcp.sort((a, b2) => a.name.localeCompare(b2.name));
  return [...nonMcp, ...mcp];
}
async function executeToolResultOrError(tool, parentCtx, interactionHandler, argsStream, meta) {
  const env_1 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const spanCtxt = __addDisposableResource10(env_1, createSpan(parentCtx.withName("executeToolResultOrError")), false);
    const ctx = withLogAttributes(spanCtxt.ctx, {
      toolName: tool.toolIdentifier,
      toolId: meta.toolCallId
    });
    spanCtxt.span.setAttribute("toolName", tool.toolIdentifier);
    spanCtxt.span.setAttribute("toolId", meta.toolCallId);
    if (meta.enableToolArgPreservation === true) {
      interactionHandler.markToolCallForArgPreservation(meta.toolCallId);
    }
    try {
      return {
        result: await tool.execute(ctx, interactionHandler, argsStream, meta)
      };
    } catch (error3) {
      if (error3 instanceof DeferredInteractionResponseError) {
        throw error3;
      }
      const shouldBubbleRetryableTaskErrors = getShouldBubbleRetryableTaskErrorsFromContext(ctx);
      if (error3 instanceof RetryableToolOrchestrationError && shouldBubbleRetryableTaskErrors) {
        throw error3;
      }
      const streamStartTimeoutTurnError = maybeCreateAgentStreamStartTimeoutTurnError(error3);
      if (streamStartTimeoutTurnError !== void 0) {
        throw streamStartTimeoutTurnError;
      }
      const interactionAbortSignal = interactionHandler.getAbortSignal?.(ctx);
      const normalized = maybeRewriteExecutionDeadlineAbort(maybeNormalizeExecBoundaryError(error3), interactionAbortSignal !== void 0 ? [interactionAbortSignal, ctx.signal] : [ctx.signal], tool.name);
      if (normalized instanceof DeferredInteractionResponseError) {
        throw normalized;
      }
      if (normalized instanceof RetryableToolOrchestrationError && shouldBubbleRetryableTaskErrors) {
        throw normalized;
      }
      const errorClassification = classifyError2(normalized);
      const output = tool.serializeError(normalized);
      if (!shouldHideToolCallErrorFromClient(normalized)) {
        await interactionHandler.emitToolCallError(ctx, meta.toolCallId, output);
      }
      return {
        result: output.tool.value?.result,
        error: normalized,
        errorClassification
      };
    }
  } catch (e_1) {
    env_1.error = e_1;
    env_1.hasError = true;
  } finally {
    __disposeResources10(env_1);
  }
}
function shouldHideToolCallErrorFromClient(error3) {
  return error3 instanceof CustomToolCallError && "hideFromClientToolCall" in error3 && error3.hideFromClientToolCall === true;
}
function isAbortLikeError(error3) {
  return error3 instanceof ToolCallAbortedError || error3 instanceof Error && error3.name === "AbortError";
}
function maybeRewriteExecutionDeadlineAbort(error3, abortSignals, toolName) {
  if (!isAbortLikeError(error3)) {
    return error3;
  }
  const executionTimeoutMs = findExecutionDeadlineMs(abortSignals, error3);
  if (executionTimeoutMs === void 0) {
    return error3;
  }
  const timeoutError = createToolCallExecutionTimeoutError({
    toolName,
    executionTimeoutMs
  });
  timeoutError.cause = error3;
  return timeoutError;
}
function findExecutionDeadlineMs(abortSignals, error3) {
  for (const signal of abortSignals) {
    const deadlineMs = signal.aborted ? executionDeadlineMs(signal.reason) : void 0;
    if (deadlineMs !== void 0) {
      return deadlineMs;
    }
  }
  return executionDeadlineMs(error3) ?? (error3 instanceof Error ? executionDeadlineMs(error3.cause) : void 0);
}
function classifyError2(error3) {
  if (error3 instanceof RetryableToolOrchestrationError) {
    return error3.classification ?? ToolErrorClassification.OTHER_ERROR;
  }
  if (error3 instanceof CustomToolCallError) {
    return error3.classification;
  }
  if (error3 instanceof ToolCallArgParseError) {
    return error3.classification ?? ToolErrorClassification.INVALID_ARGS;
  }
  if (isAbortLikeError(error3)) {
    return ToolErrorClassification.ABORTED;
  }
  if (error3 instanceof ToolCallRejectedError) {
    if (error3.message.includes(HOOK_DENIAL_AGENT_NOTE)) {
      return ToolErrorClassification.HOOK_DENIED;
    }
    return error3.classification ?? ToolErrorClassification.USER_REJECTED;
  }
  if (error3 instanceof ToolCallUnexpectedEnvironmentError) {
    return ToolErrorClassification.UNEXPECTED_ENVIRONMENT;
  }
  if (error3 instanceof ToolTimeoutError || error3 instanceof Error && error3.name === "TimeoutError" || isAxiosTimeoutError(error3)) {
    return ToolErrorClassification.TIMEOUT;
  }
  if (isBadUserDeviceStateError(error3)) {
    return ToolErrorClassification.BAD_USER_DEVICE_STATE;
  }
  if (isUnexpectedEnvironmentErrno(error3)) {
    return ToolErrorClassification.UNEXPECTED_ENVIRONMENT;
  }
  if (error3 instanceof RemoteHookBlockedError) {
    return ToolErrorClassification.HOOK_DENIED;
  }
  if (error3 instanceof Error && error3.message.includes(HOOK_DENIAL_AGENT_NOTE)) {
    return ToolErrorClassification.HOOK_DENIED;
  }
  return ToolErrorClassification.OTHER_ERROR;
}
function isAxiosTimeoutError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  const code = error3.code;
  if (code === "ETIMEDOUT") {
    return true;
  }
  if (code === "ECONNABORTED" && error3.message.toLowerCase().includes("timeout")) {
    return true;
  }
  return false;
}
function isBadUserDeviceStateError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  const errnoCode2 = error3.code;
  if (errnoCode2 === "ENOSPC" || errnoCode2 === "ENOMEM" || errnoCode2 === "EMFILE" || errnoCode2 === "ENFILE" || errnoCode2 === "EAGAIN" || errnoCode2 === "EBADF") {
    return true;
  }
  const message = error3.message.toLowerCase();
  return message.includes("no space left on device") || message.includes("out of memory") || message.includes("cannot allocate memory") || message.includes("too many open files") || message.includes("bad file descriptor");
}
function isUnexpectedEnvironmentErrno(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  const errnoCode2 = error3.code;
  if (errnoCode2 === "ENOENT" || errnoCode2 === "ENOTDIR") {
    return true;
  }
  const message = error3.message.toLowerCase();
  return message.includes("no such file or directory") || message.includes("not a directory");
}
async function renderToolResultOrError(ctx, tool, output, props) {
  const renderedOutput = await tool.render(ctx, output.result, props);
  if ("error" in output) {
    return {
      ...renderedOutput,
      isError: true
    };
  }
  return renderedOutput;
}
function extractToolMetadataMap(tools) {
  const record3 = {};
  for (const tool of tools) {
    record3[tool.toolIdentifier] = {
      name: tool.name,
      toolIdentifier: tool.toolIdentifier,
      parameters: tool.parameters
    };
  }
  return record3;
}
function buildDescriptionGeneratorProps(tools) {
  const allToolMetadata = {};
  for (const tool of tools) {
    allToolMetadata[tool.toolIdentifier] = {
      name: tool.name,
      toolIdentifier: tool.toolIdentifier,
      parameters: tool.parameters
    };
  }
  return {
    allTools: allToolMetadata
  };
}
function toAgentTools(tools, props) {
  const descProps = props ?? buildDescriptionGeneratorProps(tools);
  return tools.map(tool => {
    if ("descriptionGenerator" in tool) {
      return {
        name: tool.name,
        description: tool.descriptionGenerator(descProps),
        parameters: tool.parameters,
        customToolFormat: tool.customToolFormat,
        render: tool.render
      };
    }
    return {
      name: tool.name,
      description: tool.description,
      parameters: tool.parameters,
      render: tool.render
    };
  });
}
var __addDisposableResource10, __disposeResources10, HARNESS_TOOL_NAME_MCP, HARNESS_TOOL_NAME_UNKNOWN_TOOL, HARNESS_TOOL_NAME_UNKNOWN_DYNAMIC_TOOL, ToolSetHandle, ToolErrorClassification;