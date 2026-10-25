var init_resource_accessor = __esm({
  "../hooks-exec/dist/resource-accessor.js"() {
    "use strict";

    init_dist8();
    init_request_context2();
    init_tool_hook_executors();
    ListableHooksResourceAccessor = class {
      constructor(innerAccessor, hookExecutor, baseHookRequestExtractor, mcpLease, hooksAdditionalContextPromise, teamHooksReadyPromise, hooksConfigLease) {
        this.innerAccessor = innerAccessor;
        this.hookExecutor = hookExecutor;
        this.baseHookRequestExtractor = baseHookRequestExtractor;
        this.mcpLease = mcpLease;
        this.hooksAdditionalContextPromise = hooksAdditionalContextPromise;
        this.teamHooksReadyPromise = teamHooksReadyPromise;
        this.hooksConfigLease = hooksConfigLease;
      }
      get(resource) {
        if (resource.symbol === hookExecutorResource.symbol) {
          return new LocalHookExecutorImpl(this.hookExecutor);
        }
        const innerImpl = this.innerAccessor.get(resource);
        if (resource.symbol === shellExecutorResource.symbol) {
          return new ShellExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === shellStreamExecutorResource.symbol) {
          return new ShellStreamExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === writeExecutorResource.symbol) {
          return new WriteExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === mcpExecutorResource.symbol) {
          return new McpToolExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor, this.mcpLease, this.hooksConfigLease);
        }
        if (resource.symbol === readExecutorResource.symbol || resource.symbol === redactedReadExecutorResource.symbol) {
          return new ReadExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === lsExecutorResource.symbol) {
          return new LsExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === grepExecutorResource.symbol) {
          return new GrepExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === fetchExecutorResource.symbol) {
          return new FetchExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === deleteExecutorResource.symbol) {
          return new DeleteExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === diagnosticsExecutorResource.symbol) {
          return new DiagnosticsExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === listMcpResourcesExecutorResource.symbol) {
          return new ListMcpResourcesExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === readMcpResourceExecutorResource.symbol) {
          return new ReadMcpResourceExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === backgroundShellExecutorResource.symbol) {
          return new BackgroundShellExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === writeBackgroundShellInputExecutorResource.symbol) {
          return new WriteBackgroundShellStdinExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === computerUseExecutorResource.symbol) {
          return new ComputerUseExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === recordScreenExecutorResource.symbol) {
          return new RecordScreenExecutorWithHooks(innerImpl, this.hookExecutor, this.baseHookRequestExtractor);
        }
        if (resource.symbol === requestContextExecutorResource.symbol && (this.hooksAdditionalContextPromise || this.hooksConfigLease)) {
          return new RequestContextExecutorWithHooksContext(innerImpl, this.hooksAdditionalContextPromise ?? Promise.resolve(void 0), this.teamHooksReadyPromise, this.hooksConfigLease);
        }
        return innerImpl;
      }
      *entries() {
        for (const [resource, implementation] of this.innerAccessor.entries()) {
          if (resource.symbol === shellExecutorResource.symbol) {
            yield [resource, new ShellExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === shellStreamExecutorResource.symbol) {
            yield [resource, new ShellStreamExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === writeExecutorResource.symbol) {
            yield [resource, new WriteExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === mcpExecutorResource.symbol) {
            yield [resource, new McpToolExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor, this.mcpLease, this.hooksConfigLease)];
          } else if (resource.symbol === readExecutorResource.symbol || resource.symbol === redactedReadExecutorResource.symbol) {
            yield [resource, new ReadExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === lsExecutorResource.symbol) {
            yield [resource, new LsExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === grepExecutorResource.symbol) {
            yield [resource, new GrepExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === fetchExecutorResource.symbol) {
            yield [resource, new FetchExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === deleteExecutorResource.symbol) {
            yield [resource, new DeleteExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === diagnosticsExecutorResource.symbol) {
            yield [resource, new DiagnosticsExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === listMcpResourcesExecutorResource.symbol) {
            yield [resource, new ListMcpResourcesExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === readMcpResourceExecutorResource.symbol) {
            yield [resource, new ReadMcpResourceExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === backgroundShellExecutorResource.symbol) {
            yield [resource, new BackgroundShellExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === writeBackgroundShellInputExecutorResource.symbol) {
            yield [resource, new WriteBackgroundShellStdinExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === computerUseExecutorResource.symbol) {
            yield [resource, new ComputerUseExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === recordScreenExecutorResource.symbol) {
            yield [resource, new RecordScreenExecutorWithHooks(implementation, this.hookExecutor, this.baseHookRequestExtractor)];
          } else if (resource.symbol === requestContextExecutorResource.symbol && (this.hooksAdditionalContextPromise || this.hooksConfigLease)) {
            yield [resource, new RequestContextExecutorWithHooksContext(implementation, this.hooksAdditionalContextPromise ?? Promise.resolve(void 0), this.teamHooksReadyPromise, this.hooksConfigLease)];
          } else {
            yield [resource, implementation];
          }
        }
        yield [hookExecutorResource, new LocalHookExecutorImpl(this.hookExecutor)];
      }
    };
  }
});
var init_dist21 = __esm({
  "../hooks-exec/dist/index.js"() {
    "use strict";

    init_agent_store_conflict_accessor();
    init_agent_store_conflict_notice_host();
    init_cli_hooks_executor();
    init_config_loader();
    init_config_tracker();
    init_generic_hooks();
    init_hook_additional_context_spill_node();
    init_hook_error_handling();
    init_node_file_reader();
    init_request_context2();
    init_resource_accessor();
    init_safe_config_path();
    init_tool_hook_executors();
    init_tool_names();
  }
});
function maybeNormalizeExecBoundaryError(error3) {
  if (error3 instanceof Error && error3.message.includes("signal is aborted without reason")) {
    const normalized2 = new ToolCallAbortedError();
    setErrorCause(normalized2, error3);
    return normalized2;
  }
  if (isExecBackendUnavailableError(error3)) {
    const normalized2 = new CustomToolCallError(ToolErrorClassification.EXEC_BACKEND_UNAVAILABLE, {
      clientVisibleErrorMessage: "The execution backend is unavailable. The extension host may have disconnected or stopped responding.",
      modelVisibleErrorMessage: "Execution backend unavailable. Do not retry tool calls \u2014 the execution environment is down. Inform the user and stop.",
      error: "Execution backend unavailable"
    });
    setErrorCause(normalized2, error3);
    return normalized2;
  }
  if (isPodMigratingExecBoundaryError(error3)) {
    return new RetryableToolEnvironmentOrchestrationError("The execution environment is moving to another machine (reason=pod_migrating); it will be back in a few minutes.", {
      cause: error3,
      code: "ENVIRONMENT_MIGRATING"
    });
  }
  if (isPodNotFoundExecBoundaryError(error3) || isExecDaemonUnreachableExecBoundaryError(error3) || isBridgeTransportClosedExecBoundaryError(error3) || isEnvironmentUnreachableMessageError(error3)) {
    const normalized2 = new RetryableToolEnvironmentOrchestrationError("The execution environment has become unreachable.", {
      cause: error3
    });
    return normalized2;
  }
  const connectErrorCode = getConnectErrorCode(error3);
  if (connectErrorCode === void 0) {
    return error3;
  }
  let message;
  let classification;
  switch (connectErrorCode) {
    case Code.DeadlineExceeded:
      message = "Tool failed; this may be temporary. Try again.";
      classification = ToolErrorClassification.OTHER_ERROR;
      break;
    case Code.ResourceExhausted:
      if (shouldUseRateLimitMessage(error3)) {
        message = "Service is currently rate limited. This may be temporary; try again.";
        classification = ToolErrorClassification.PROVIDER_ERROR;
      } else {
        message = "Tool failed; this may be temporary. Try again.";
        classification = ToolErrorClassification.OTHER_ERROR;
      }
      break;
    case Code.Unavailable:
      message = "Service temporarily unavailable. This may be temporary; try again.";
      classification = ToolErrorClassification.OTHER_ERROR;
      break;
    case Code.NotFound:
      message = isArchivedAgentNotFound(error3) ? "That agent is archived, so it cannot take a message." : "Requested resource was not found. Check model selection and access.";
      classification = ToolErrorClassification.OTHER_ERROR;
      break;
    case Code.Canceled:
    case Code.Aborted:
      message = "Aborted";
      classification = ToolErrorClassification.ABORTED;
      break;
    default:
      message = "Tool failed; this may be temporary. Try again.";
      classification = ToolErrorClassification.OTHER_ERROR;
      break;
  }
  const normalized = new CustomToolCallError(classification, {
    clientVisibleErrorMessage: message,
    modelVisibleErrorMessage: message,
    error: message
  });
  setErrorCause(normalized, error3);
  return normalized;
}
function maybeCreateAgentStreamStartTimeoutTurnError(error3) {
  if (!isAgentStreamStartTimeoutError(error3)) {
    return void 0;
  }
  const cause = error3 instanceof Error ? error3 : void 0;
  return new ConnectError(AGENT_STREAM_START_TIMEOUT_TITLE, Code.DeadlineExceeded, void 0, [new ErrorDetails({
    error: ErrorDetails_Error.EXTENSION_HOST_TIMEOUT,
    details: {
      title: AGENT_STREAM_START_TIMEOUT_TITLE,
      detail: AGENT_STREAM_START_TIMEOUT_DETAIL,
      isRetryable: false,
      shouldShowImmediateError: true
    }
  })], cause);
}
function isArchivedAgentNotFound(error3) {
  return collectErrorText(error3).some(text4 => text4.toLowerCase().includes(ARCHIVED_AGENT_NOT_FOUND_TEXT));
}
function isPodNotFoundExecBoundaryError(error3) {
  return collectErrorText(error3).some(text4 => text4.toLowerCase().includes("object not found: pod"));
}
function isPodMigratingExecBoundaryError(error3) {
  return collectErrorText(error3).some(text4 => {
    const lower = text4.toLowerCase();
    return lower.includes("reason=pod_migrating") || lower.includes("pod_migrating:");
  });
}
function isExecDaemonUnreachableExecBoundaryError(error3) {
  return collectErrorText(error3).some(text4 => text4.toLowerCase().includes("exec-daemon is unreachable"));
}
function isBridgeTransportClosedExecBoundaryError(error3) {
  return collectErrorText(error3).some(text4 => text4.toLowerCase().includes("bridge transport is closed"));
}
function isEnvironmentUnreachableMessageError(error3) {
  return collectErrorText(error3).some(text4 => text4.toLowerCase().includes("execution environment has become unreachable"));
}
function isExecBackendUnavailableError(error3) {
  if (error3 instanceof Error && (error3.name === "ExecBackendUnavailableError" || error3.name === "ControlledExecDisposedError" || error3.name === AGENT_STREAM_START_TIMEOUT_ERROR_NAME)) {
    return true;
  }
  if (isAgentStreamStartTimeoutError(error3)) {
    return true;
  }
  if (isExtensionHostTimeoutConnectError(error3)) {
    return true;
  }
  if (isLegacyAgentStreamStartTimeoutError(error3)) {
    return true;
  }
  const texts = collectErrorText(error3).map(t => t.toLowerCase());
  return texts.some(text4 => text4.includes("mainthreadcursor disposed") || text4.includes("agent execution timed out") || text4.includes("extension host is not running or is unresponsive") || text4.includes("controlledexecdisposederror"));
}
function isAgentStreamStartTimeoutError(error3) {
  if (error3 instanceof Error && error3.name === AGENT_STREAM_START_TIMEOUT_ERROR_NAME) {
    return true;
  }
  return false;
}
function isAgentStreamStartTimeoutRecoveryTurnError(error3) {
  if (isAgentStreamStartTimeoutError(error3)) {
    return true;
  }
  if (!(error3 instanceof ConnectError) || error3.code !== Code.DeadlineExceeded) {
    return false;
  }
  return error3.findDetails(ErrorDetails).some(detail => {
    return detail.error === ErrorDetails_Error.EXTENSION_HOST_TIMEOUT && detail.details?.title === AGENT_STREAM_START_TIMEOUT_TITLE;
  });
}
function isExtensionHostTimeoutConnectError(error3) {
  if (!(error3 instanceof ConnectError)) {
    return false;
  }
  for (const detail of error3.findDetails(ErrorDetails)) {
    if (detail.error === ErrorDetails_Error.EXTENSION_HOST_TIMEOUT) {
      return true;
    }
  }
  return false;
}
function isLegacyAgentStreamStartTimeoutError(error3) {
  return collectErrorText(error3).some(text4 => text4.toLowerCase().includes("agent stream start timeout"));
}
function setErrorCause(target, cause) {
  target.cause = cause;
}
function shouldUseRateLimitMessage(error3) {
  if (error3 instanceof ConnectError && error3.findDetails(ErrorDetails).some(detail => detail.error === ErrorDetails_Error.RESOURCE_EXHAUSTED)) {
    return true;
  }
  const texts = collectErrorText(error3).map(s3 => s3.toLowerCase());
  if (texts.length === 0) {
    return false;
  }
  return texts.some(text4 => text4.includes("resource exhausted") || text4.includes("high load") || text4.includes("rate limit") || text4.includes("rate-limited") || text4.includes("too many requests") || text4.includes("overloaded") || text4.includes("overload") || text4.includes("econnreset"));
}
function collectErrorText(error3) {
  const texts = [];
  const queue = [error3];
  const seen = new Set();
  while (queue.length > 0) {
    const current = queue.shift();
    if (current === void 0 || seen.has(current)) {
      continue;
    }
    seen.add(current);
    if (current instanceof Error) {
      texts.push(current.message);
      const cause = current.cause;
      if (cause !== void 0) {
        queue.push(cause);
      }
    }
    if (current instanceof ConnectError) {
      const rawMessage = current.rawMessage;
      if (typeof rawMessage === "string") {
        texts.push(rawMessage);
      }
      for (const detail of current.findDetails(ErrorDetails)) {
        if (typeof detail.details?.title === "string") {
          texts.push(detail.details.title);
        }
        if (typeof detail.details?.detail === "string") {
          texts.push(detail.details.detail);
        }
      }
    }
  }
  return texts.filter(text4 => text4.length > 0);
}
function getConnectErrorCode(error3) {
  if (error3 instanceof Error) {
    const messageMatch = /^\[([a-z_]+)\](?:\s|$)/.exec(error3.message);
    if (messageMatch) {
      return CONNECT_CODE_BY_NAME.get(messageMatch[1]);
    }
    const stackMatch = typeof error3.stack === "string" ? /(?:^|\n)\s*ConnectError:\s*\[([a-z_]+)\](?:\s|$)/.exec(error3.stack) : null;
    if (stackMatch) {
      return CONNECT_CODE_BY_NAME.get(stackMatch[1]);
    }
    const loweredTexts = collectErrorText(error3).map(text4 => text4.toLowerCase());
    if (loweredTexts.some(text4 => text4.includes("user aborted request"))) {
      return Code.Aborted;
    }
    if (loweredTexts.some(text4 => text4 === "canceled" || text4.includes("request canceled") || text4.includes("request cancelled"))) {
      return Code.Canceled;
    }
  }
  return void 0;
}
var AGENT_STREAM_START_TIMEOUT_TITLE, AGENT_STREAM_START_TIMEOUT_DETAIL, AGENT_STREAM_START_TIMEOUT_ERROR_NAME, ARCHIVED_AGENT_NOT_FOUND_TEXT, CONNECT_CODE_BY_NAME;
var init_connect_error2 = __esm({
  "../agent/dist/tools/core/connect-error.js"() {
    "use strict";

    init_utils_pb2();
    init_esm3();
    init_common4();
    init_core2();
    AGENT_STREAM_START_TIMEOUT_TITLE = "Workspace Disconnected";
    AGENT_STREAM_START_TIMEOUT_DETAIL = "Cursor lost connection to the workspace while starting tool execution. Reload the window and try again.";
    AGENT_STREAM_START_TIMEOUT_ERROR_NAME = "AgentExecStreamStartTimeoutError";
    ARCHIVED_AGENT_NOT_FOUND_TEXT = "background composer is archived";
    CONNECT_CODE_BY_NAME = new Map(Array.from(Object.values(Code).filter(value => typeof value === "number")).map(code => {
      const name17 = Code[code];
      const snake = typeof name17 === "string" ? name17[0].toLowerCase() + name17.substring(1).replace(/[A-Z]/g, c => `_${c.toLowerCase()}`) : String(code);
      return [snake, code];
    }));
  }
});
function getFilenameWithoutExtension(filePath) {
  const lastSeparator = Math.max(filePath.lastIndexOf("/"), filePath.lastIndexOf("\\"));
  const filename = lastSeparator >= 0 ? filePath.substring(lastSeparator + 1) : filePath;
  if (filename.toLowerCase().endsWith(".mdc")) {
    return filename.substring(0, filename.length - 4);
  }
  return filename;
}
function getFirstNonEmptyLine(content) {
  const lines2 = content.split("\n");
  return lines2.find(line => line.trim().length > 0) ?? "";
}
function getContextUsageInfo(tokenDetails) {
  const contextWindowSize = tokenDetails.maxTokens;
  const contextTokens = tokenDetails.usedTokens;
  const contextUsagePercent = contextWindowSize > 0 ? contextTokens / contextWindowSize * 100 : 0;
  return {
    contextWindowSize,
    contextTokens,
    contextUsagePercent
  };
}
function getSkillSourceFromPath(fullPath) {
  const normalizedPath = fullPath.replace(/\\/g, "/");
  if (normalizedPath.includes("/.cursor/skills-cursor/")) {
    return "builtin";
  }
  if (normalizedPath.includes("/.cursor/plugins/") || normalizedPath.includes("/.claude/plugins/")) {
    return "plugin";
  }
  if (normalizedPath.includes("/.claude/skills/")) {
    return "claude";
  }
  if (normalizedPath.includes("/.cursor/skills/") || normalizedPath.includes("/.agents/skills/")) {
    return "workspace";
  }
  return "unknown";
}
function isHookStepConfigured(configuredSteps, step) {
  if (configuredSteps === void 0) {
    return false;
  }
  return configuredSteps.includes(step);
}
var init_common3 = __esm({
  "../agent/dist/utils/common.js"() {
    "use strict";
  }
});
function safeBuildRemoteHookContexts(ctx, toolName, toolCallId, hookEventName, additionalContext) {
  try {
    return createHookAdditionalContexts({
      hookEventName,
      additionalContext
    });
  } catch (error3) {
    if (error3 instanceof HookAdditionalContextTooLargeError) {
      logger28.warn(ctx, `${hookEventName} additional_context exceeded max size; dropping carrier`, {
        toolName,
        toolCallId,
        hookEventName,
        actualLength: error3.actualLength,
        maxLength: error3.maxLength
      });
      return [];
    }
    throw error3;
  }
}
function recordRemoteHookMetrics(ctx, durationMs2, hookType, outcome) {
  remoteHookDuration.histogram(ctx, durationMs2, {
    hook_type: hookType,
    outcome
  });
  remoteHookCount.increment(ctx, 1, {
    hook_type: hookType,
    outcome
  });
}
function isHookExecutionTimeout(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  const msg = error3.message.toLowerCase();
  return msg.includes("timed out") || msg.includes("timeout");
}
function toRemoteHookModelFields(requestContext, options2) {
  const modelId = requestContext.modelId ?? options2.modelId;
  const modelParams = requestContext.modelParams ?? options2.modelParams;
  return {
    ...(modelId !== void 0 && {
      modelId
    }),
    ...(modelParams !== void 0 && modelParams.length > 0 ? {
      modelParams: modelParams.map(param => new RequestedModel_ModelParameterValue(param))
    } : {})
  };
}
function isTimeoutError(error3) {
  return error3 instanceof ToolTimeoutError || error3 instanceof Error && error3.name === "TimeoutError";
}
function sanitizeToolInputForStruct(obj) {
  return JSON.parse(JSON.stringify(obj));
}
function getRemoteHookExecutor(options2, hookStep) {
  const {
    resourceAccessor,
    enableExecuteHookExec,
    configuredSteps
  } = options2;
  if (!enableExecuteHookExec) {
    return void 0;
  }
  if (!isHookStepConfigured(configuredSteps, hookStep)) {
    return void 0;
  }
  return resourceAccessor.get(hookExecutorResource);
}
function buildRequestIds(ctx, requestContext) {
  const conversationId = requestContext.conversationId ?? getConversationId(ctx) ?? requestContext.toolCallId;
  const generationId = requestContext.generationId ?? getRequestId(ctx) ?? requestContext.toolCallId;
  return {
    conversationId,
    generationId
  };
}
function checkRemotePreToolUsePermission(toolName, result) {
  if (result.permission === "deny") {
    const reason = result.userMessage ? `${toolName} blocked by preToolUse hook: ${result.userMessage}` : `${toolName} blocked by preToolUse hook`;
    throw new RemoteHookBlockedError(reason, reason);
  }
  if (result.permission === "ask") {
    const reason = "The 'ask' permission for preToolUse hooks is not yet implemented. Use 'allow' or 'deny' instead.";
    throw new RemoteHookBlockedError(reason, reason);
  }
  return result;
}
async function executeRemoteAfterAgentThoughtHook(args) {
  const {
    ctx,
    text: text4,
    durationMs: thoughtDurationMs,
    requestContext,
    options: options2
  } = args;
  const remoteHookExecutor = getRemoteHookExecutor(options2, "afterAgentThought");
  if (!remoteHookExecutor) {
    return;
  }
  const {
    conversationId,
    generationId
  } = buildRequestIds(ctx, requestContext);
  const startTime = performance.now();
  try {
    const hookArgs = new ExecuteHookArgs({
      request: new ExecuteHookRequest({
        request: {
          case: "afterAgentThought",
          value: new AfterAgentThoughtRequestQuery({
            text: text4,
            durationMs: thoughtDurationMs !== void 0 ? BigInt(thoughtDurationMs) : void 0,
            conversationId,
            generationId,
            model: requestContext.model ?? options2.model,
            ...toRemoteHookModelFields(requestContext, options2)
          })
        }
      })
    });
    await remoteHookExecutor.execute(ctx, hookArgs);
    const durationMs2 = Math.round(performance.now() - startTime);
    recordRemoteHookMetrics(ctx, durationMs2, "afterAgentThought", "success");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "afterAgentThought",
      hookSource: "remote",
      hookType: "afterAgentThought",
      status: "success",
      latencyMs: durationMs2,
      failClosed: false
    });
  } catch (error3) {
    const durationMs2 = Math.round(performance.now() - startTime);
    const timedOut = isHookExecutionTimeout(error3);
    recordRemoteHookMetrics(ctx, durationMs2, "afterAgentThought", "failure");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "afterAgentThought",
      hookSource: "remote",
      hookType: "afterAgentThought",
      status: timedOut ? "timeout" : "failed",
      latencyMs: durationMs2,
      failClosed: false,
      timedOut
    });
    logger28.warn(ctx, "afterAgentThought hook execution failed", {
      toolCallId: requestContext.toolCallId,
      error: error3 instanceof Error ? error3.message : String(error3),
      durationMs: durationMs2
    });
  }
}
async function executeRemoteSubagentStartHook(args) {
  const {
    ctx,
    subagentId,
    subagentType,
    task,
    parentConversationId: providedParentConversationId,
    subagentModel,
    isParallelWorker,
    gitBranch,
    requestContext,
    options: options2
  } = args;
  const remoteHookExecutor = getRemoteHookExecutor(options2, "subagentStart");
  if (!remoteHookExecutor) {
    return {};
  }
  const {
    conversationId,
    generationId
  } = buildRequestIds(ctx, requestContext);
  const parentConversationId = providedParentConversationId ?? conversationId;
  logger28.info(ctx, "subagentStart hook firing", {
    subagentId,
    subagentType,
    toolCallId: requestContext.toolCallId
  });
  const startTime = performance.now();
  try {
    const hookArgs = new ExecuteHookArgs({
      request: new ExecuteHookRequest({
        request: {
          case: "subagentStart",
          value: new SubagentStartRequestQuery({
            subagentId,
            subagentType,
            task,
            parentConversationId,
            toolCallId: requestContext.toolCallId,
            subagentModel,
            isParallelWorker,
            gitBranch,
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
    if (result.response?.response.case !== "subagentStart") {
      logger28.warn(ctx, "subagentStart hook returned unexpected response", {
        subagentId,
        subagentType,
        toolCallId: requestContext.toolCallId,
        responseCase: result.response?.response.case,
        durationMs: durationMs2
      });
      recordRemoteHookMetrics(ctx, durationMs2, "subagentStart", "failure");
      getAgentEventTracker(ctx).trackHookExecuted(ctx, {
        hookStep: "subagentStart",
        hookSource: "remote",
        hookType: "subagentStart",
        status: "failed",
        latencyMs: durationMs2,
        failClosed: false
      });
      return {};
    }
    const response = result.response.response.value;
    const blocked = response.permission === "deny" || response.permission === "ask";
    recordRemoteHookMetrics(ctx, durationMs2, "subagentStart", "success");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "subagentStart",
      hookSource: "remote",
      hookType: "subagentStart",
      status: blocked ? "blocked" : "success",
      latencyMs: durationMs2,
      failClosed: false
    });
    logger28.info(ctx, "subagentStart hook completed", {
      subagentId,
      subagentType,
      toolCallId: requestContext.toolCallId,
      permission: response.permission ?? "none",
      durationMs: durationMs2
    });
    return {
      permission: response.permission,
      userMessage: response.userMessage
    };
  } catch (error3) {
    const durationMs2 = Math.round(performance.now() - startTime);
    recordRemoteHookMetrics(ctx, durationMs2, "subagentStart", "failure");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "subagentStart",
      hookSource: "remote",
      hookType: "subagentStart",
      status: isHookExecutionTimeout(error3) ? "timeout" : "failed",
      latencyMs: durationMs2,
      failClosed: false,
      timedOut: isHookExecutionTimeout(error3)
    });
    throw error3;
  }
}
async function executeRemoteSubagentStopHook(args) {
  const {
    ctx,
    subagentId,
    subagentType,
    status,
    durationMs: subagentDurationMs,
    summary,
    parentConversationId: providedParentConversationId,
    messageCount,
    toolCallCount: toolCallCount3,
    errorMessage: errorMessage4,
    modifiedFiles,
    gitBranch,
    loopCount,
    task,
    description: description3,
    requestContext,
    options: options2
  } = args;
  const remoteHookExecutor = getRemoteHookExecutor(options2, "subagentStop");
  if (!remoteHookExecutor) {
    return {};
  }
  const {
    conversationId,
    generationId
  } = buildRequestIds(ctx, requestContext);
  const parentConversationId = providedParentConversationId ?? conversationId;
  logger28.info(ctx, "subagentStop hook firing", {
    subagentId,
    subagentType,
    toolCallId: requestContext.toolCallId,
    status
  });
  const startTime = performance.now();
  try {
    const hookArgs = new ExecuteHookArgs({
      request: new ExecuteHookRequest({
        request: {
          case: "subagentStop",
          value: new SubagentStopRequestQuery({
            subagentId,
            subagentType,
            status,
            durationMs: BigInt(Math.round(subagentDurationMs)),
            summary,
            parentConversationId,
            messageCount,
            toolCallCount: toolCallCount3,
            errorMessage: errorMessage4,
            modifiedFiles,
            gitBranch,
            conversationId,
            generationId,
            model: requestContext.model ?? options2.model,
            ...toRemoteHookModelFields(requestContext, options2),
            loopCount,
            task,
            description: description3
          })
        }
      })
    });
    const result = await remoteHookExecutor.execute(ctx, hookArgs);
    const durationMs2 = Math.round(performance.now() - startTime);
    if (result.response?.response.case !== "subagentStop") {
      logger28.warn(ctx, "subagentStop hook returned unexpected response", {
        subagentId,
        subagentType,
        toolCallId: requestContext.toolCallId,
        responseCase: result.response?.response.case,
        durationMs: durationMs2
      });
      recordRemoteHookMetrics(ctx, durationMs2, "subagentStop", "failure");
      getAgentEventTracker(ctx).trackHookExecuted(ctx, {
        hookStep: "subagentStop",
        hookSource: "remote",
        hookType: "subagentStop",
        status: "failed",
        latencyMs: durationMs2,
        failClosed: false
      });
      return {};
    }
    const response = result.response.response.value;
    recordRemoteHookMetrics(ctx, durationMs2, "subagentStop", "success");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "subagentStop",
      hookSource: "remote",
      hookType: "subagentStop",
      status: "success",
      latencyMs: durationMs2,
      failClosed: false
    });
    logger28.info(ctx, "subagentStop hook completed", {
      subagentId,
      subagentType,
      toolCallId: requestContext.toolCallId,
      status,
      durationMs: durationMs2,
      hasFollowupMessage: !!response.followupMessage
    });
    return {
      followupMessage: response.followupMessage?.trim()
    };
  } catch (error3) {
    const durationMs2 = Math.round(performance.now() - startTime);
    recordRemoteHookMetrics(ctx, durationMs2, "subagentStop", "failure");
    getAgentEventTracker(ctx).trackHookExecuted(ctx, {
      hookStep: "subagentStop",
      hookSource: "remote",
      hookType: "subagentStop",
      status: isHookExecutionTimeout(error3) ? "timeout" : "failed",
      latencyMs: durationMs2,
      failClosed: false,
      timedOut: isHookExecutionTimeout(error3)
    });
    throw error3;
  }
}
async function executeRemotePreToolUseHookWithPermissionCheck(args) {
  const result = await executeRemotePreToolUseHook(args);
  return checkRemotePreToolUsePermission(args.toolName, result);
}