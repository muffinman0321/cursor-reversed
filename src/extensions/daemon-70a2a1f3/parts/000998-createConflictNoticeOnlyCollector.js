function createConflictNoticeOnlyCollector() {
  const collector = [];
  const push = collector.push.bind(collector);
  collector.push = (...items) => push(...items.filter(item => item.hookEventName === AGENT_STORE_CONFLICT_HOOK_EVENT_NAME4));
  return collector;
}
function getMcpVersionLabel(toolName) {
  if (toolName !== "mcp") {
    return "";
  }
  return "snapshots";
}
function toolCallResultOutcome(errorClassification, isIntentionalAbort) {
  if (isIntentionalAbort) return ToolErrorClassification.ABORTED;
  return errorClassification === void 0 ? "success" : errorClassification.toString();
}
function toolNameForLogging(toolName, toolMap) {
  if (!(toolName in toolMap)) {
    return "other";
  }
  return toolMap[toolName].toolIdentifier;
}
function toolCallLogFields(telemetry) {
  return {
    ...telemetry.harnessToolAttributes,
    harnessToolName: telemetry.harnessToolName,
    ...(telemetry.isDynamic ? {
      isDynamicToolCall: true
    } : {})
  };
}
function resolveToolCallTelemetry(tool, args, isDirectDynamicTool = false, calledName = tool.name) {
  const identity = resolveToolCallIdentity({
    tool,
    args,
    isDirectDynamicTool,
    ...(calledName === tool.name ? {} : {
      executionAlias: calledName
    })
  });
  return {
    ...identity,
    loggedToolName: identity.toolIdentifier === "unknown" ? "other" : identity.toolIdentifier.toLowerCase(),
    team: "ownerTeam" in tool && tool.ownerTeam !== void 0 && identity.toolIdentifier === tool.toolIdentifier ? tool.ownerTeam : getToolOwnerTeam(identity.toolIdentifier)
  };
}
function approximateTokenCountFromRawArgs(rawArgs) {
  if (rawArgs.length === 0) {
    return 0;
  }
  return Math.floor(rawArgs.length / 4);
}
async function* capToolCallsPerResponse(stream3, limit, onCap) {
  const toolCallIds = new Set();
  let capped = false;
  try {
    for await (const chunk of stream3) {
      if (capped) {
        continue;
      }
      if ((chunk.type === "tool-call-streaming-start" || chunk.type === "tool-call-delta" || chunk.type === "tool-call") && !toolCallIds.has(chunk.toolCallId)) {
        if (toolCallIds.size >= limit) {
          capped = true;
          onCap(chunk.toolName);
          continue;
        }
        toolCallIds.add(chunk.toolCallId);
      }
      yield chunk;
    }
  } catch (error3) {
    if (!capped) {
      throw error3;
    }
  }
}
async function* observeStreamChunks(stream3, observer) {
  for await (const chunk of stream3) {
    observer(chunk.type);
    yield chunk;
  }
}
function duplicateStream(stream3) {
  const stream1 = createWritableIterable();
  const stream22 = createWritableIterable();
  async function run() {
    try {
      for await (const chunk of stream3) {
        await stream1.write(chunk);
        await stream22.write(chunk);
      }
    } catch (e) {
      stream1.throw(e);
      stream22.throw(e);
    } finally {
      stream1.close();
      stream22.close();
    }
  }
  void run().catch(e => {
    throw e;
  });
  return [stream1, stream22];
}
function startToolArgsPreview(ctx, interactionHandler, tool, stream3) {
  if (tool === void 0 || !("previewStreamingArgs" in tool)) {
    return;
  }
  stream3.previewArgsDelta = tool.previewStreamingArgs?.(ctx, interactionHandler, stream3.toolCallId);
}
function createOneShotArgsIterable(args) {
  return createOneShotStringIterable(typeof args === "string" ? args : JSON.stringify(args));
}
function createOneShotStringIterable(value) {
  return (async function* () {
    yield value;
  })();
}
function parseNativeToolArguments(value) {
  if (value === void 0) {
    return {};
  }
  if (value !== null && typeof value === "object" && !Array.isArray(value)) {
    return value;
  }
  if (typeof value !== "string") {
    return void 0;
  }
  try {
    const parsed = JSON.parse(value);
    if (parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed;
    }
  } catch {}
  return value;
}
function parseNestedNativeToolArguments(value) {
  return recoverStringifiedNativeToolArguments(value)?.args ?? parseNativeToolArguments(value);
}
function recoverStringifiedNativeToolArguments(value) {
  if (typeof value !== "string" || !value.trimStart().startsWith("{")) {
    return void 0;
  }
  const recovered = parseArgumentsLeniently(value);
  return recovered?.envelopeFields === void 0 ? recovered : void 0;
}
function createToolMap(tools) {
  const toolMap = {};
  for (const tool of tools) {
    toolMap[tool.name] = tool;
    for (const alias of tool.executionAliases ?? []) {
      toolMap[alias] ??= tool;
    }
  }
  return toolMap;
}
function getDynamicInvocationToolNames(modelVisibleTools) {
  return new Set(modelVisibleTools.filter(tool => tool.dynamicToolMetaRole === "invocation").map(tool => tool.name));
}
function resolveEffectiveToolCallDescriptor(descriptor, toolExecutionSet) {
  const dynamicInvocationToolNames = getDynamicInvocationToolNames(toolExecutionSet.modelVisibleTools);
  if (!dynamicInvocationToolNames.has(descriptor.toolName)) {
    return descriptor;
  }
  const executableToolNames = new Set(getExecutableTools(toolExecutionSet).map(tool => tool.name));
  if (descriptor.args === null || typeof descriptor.args !== "object" || Array.isArray(descriptor.args)) {
    return descriptor;
  }
  const namespace = descriptor.args.namespace;
  const toolName = descriptor.args.toolName;
  if (namespace !== CURSOR_DYNAMIC_TOOLS_NAMESPACE || typeof toolName !== "string" || !executableToolNames.has(toolName)) {
    return descriptor;
  }
  const args = parseNestedNativeToolArguments(descriptor.args.arguments);
  if (args === void 0) {
    return descriptor;
  }
  return {
    ...descriptor,
    effectiveNativeToolCall: {
      toolName,
      args
    }
  };
}
function asArgsRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function isErrorToolResultMessage(message) {
  if (toolNotFoundResults.has(message)) {
    return true;
  }
  const cursor = message.providerOptions?.cursor;
  return cursor?.highLevelToolCallResult?.isError === true;
}
function referencesOutputLocation(value) {
  if (Array.isArray(value)) {
    return value.some(referencesOutputLocation);
  }
  if (value === null || typeof value !== "object") {
    return false;
  }
  return Object.entries(value).some(([key, child]) => key === "outputLocation" ? asArgsRecord(child)?.filePath !== void 0 : child !== void 0 && referencesOutputLocation(child));
}
function applyDynamicInvocationEnvelope(descriptor, invocationTool) {
  const envelope = invocationTool?.dynamicInvocationEnvelope;
  const outerArgs = asArgsRecord(descriptor.args);
  if (envelope === void 0 || outerArgs === void 0) {
    return {
      descriptor,
      writeToFileEnvelope: void 0,
      symbolicPathArguments: []
    };
  }
  const native = descriptor.effectiveNativeToolCall;
  const {
    writeToFile,
    arguments: liftedArgs
  } = envelope.readWriteToFile({
    ...outerArgs,
    arguments: asArgsRecord(native?.args ?? parseNestedNativeToolArguments(outerArgs.arguments))
  });
  return {
    descriptor: native !== void 0 && liftedArgs !== void 0 ? {
      ...descriptor,
      effectiveNativeToolCall: {
        ...native,
        args: liftedArgs
      }
    } : descriptor,
    writeToFileEnvelope: writeToFile ? envelope : void 0,
    symbolicPathArguments: native === void 0 ? [] : collectSymbolicPathArguments(liftedArgs ?? native.args)
  };
}
function getEffectiveToolCallName(descriptor) {
  return descriptor.effectiveNativeToolCall?.toolName ?? descriptor.toolName;
}
function getEffectiveToolCallArgs(descriptor) {
  return descriptor.effectiveNativeToolCall?.args ?? descriptor.args;
}
function countStartingToolRequests(descriptors, tools) {
  const toolMap = createToolMap(getExecutableTools(normalizeToolExecutionInput(tools)));
  let listedCount = 0;
  for (const descriptor of descriptors) {
    if (toolMap[getEffectiveToolCallName(descriptor)] !== void 0) {
      listedCount += 1;
    }
  }
  return listedCount;
}
async function drainArgsStream(argsStream) {
  for await (const _2 of argsStream) {}
}
async function executeDeferredToolCall(stepCtx, resolvedDescriptor, toolMap, interactionHandler, extraT, recordToolCallResult, renderProps, streamingArgsIterable, completedArgs, directDynamicToolNames = new Set()) {
  const ctx = stepCtx.get(constrainedDecodingRetryKey) ? stepCtx.with(constrainedDecodingRetryKey, false) : stepCtx;
  const {
    descriptor,
    writeToFileEnvelope,
    symbolicPathArguments
  } = applyDynamicInvocationEnvelope(resolvedDescriptor, toolMap[resolvedDescriptor.toolName]);
  const effectiveToolName = getEffectiveToolCallName(descriptor);
  const effectiveArgs = getEffectiveToolCallArgs(descriptor);
  const tool = toolMap[effectiveToolName];
  const toolCallEventRecorder = ctx.get(toolCallEventRecorderKey);
  if (tool === void 0) {
    logger64.warn(ctx, "nal.tool_call.failure", {
      toolCallId: descriptor.toolCallId,
      toolName: "other",
      harnessToolName: HARNESS_TOOL_NAME_UNKNOWN_TOOL,
      toolNameFromModel: effectiveToolName,
      errorClassification: "tool_not_found",
      team: getToolOwnerTeam("unknown")
    });
    toolCallResult.increment(ctx, 1, {
      toolName: "other",
      outcome: "tool_not_found",
      team: getToolOwnerTeam("unknown"),
      mcp_version: "",
      ...getClientVersionMetricTagsFromContext(ctx),
      ...getClientRemoteTypeMetricTagFromContext(ctx),
      ...getClientOsMetricTagFromContext(ctx),
      issubagent: getIsSubagentFromContext(ctx) ? "true" : "false",
      isuserapikey: getIsUserApiKeyFromContext(ctx) ? "true" : "false",
      isdynamic: "false",
      "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
    });
    getAgentEventTracker(ctx).trackToolCallResult(ctx, {
      toolName: "other",
      toolCallId: descriptor.toolCallId,
      outcome: "tool_not_found"
    });
    if (toolCallEventRecorder !== void 0) {
      const notFoundAtMs = Date.now();
      recordToolCallSettled(toolCallEventRecorder, ctx, {
        toolCallId: descriptor.toolCallId,
        toolIdentifier: "unknown",
        startedAtMs: notFoundAtMs,
        endedAtMs: notFoundAtMs,
        success: false,
        errorClass: TOOL_CALL_EVENT_TOOL_NOT_FOUND_ERROR_CLASS
      });
    }
    const notFound = {
      role: "tool",
      id: descriptor.toolCallId,
      content: [{
        type: "tool-result",
        toolName: descriptor.toolName,
        toolCallId: descriptor.toolCallId,
        result: `Tool not found: ${effectiveToolName}. Available tools: ${[...new Set(Object.values(toolMap).map(entry => entry.name))].join(", ")}`
      }]
    };
    toolNotFoundResults.add(notFound);
    return notFound;
  }
  const startTimeMs = Date.now();
  const argsIterable = streamingArgsIterable ? streamingArgsIterable : createOneShotArgsIterable(effectiveArgs);
  const usedDynamicInvocationSurface = descriptor.effectiveNativeToolCall !== void 0 || directDynamicToolNames.has(effectiveToolName);
  let telemetry = resolveToolCallTelemetry(tool, effectiveArgs, usedDynamicInvocationSurface, effectiveToolName);
  let telemetryLogFields = toolCallLogFields(telemetry);
  let didLogStart = false;
  const logToolCallStart = () => {
    didLogStart = true;
    logger64.info(ctx, "nal.tool_call.start", {
      ...telemetryLogFields,
      toolCallId: descriptor.toolCallId,
      toolName: telemetry.loggedToolName,
      team: telemetry.team
    });
    getAgentEventTracker(ctx).trackToolCallStarted(ctx, {
      toolName: telemetry.loggedToolName,
      toolCallId: descriptor.toolCallId
    });
  };
  const extraTForFlag = extraT;
  const generalHookCarriersEnabled = extraTForFlag.enableHookAdditionalContext === true;
  const conflictNoticeCollectorEnabled = extraTForFlag.enableAgentStoreConflictNoticeCollector === true || extraTForFlag.enableAgentStoreConflictNotices === true;
  const hookContextCollector = generalHookCarriersEnabled ? [] : conflictNoticeCollectorEnabled ? createConflictNoticeOnlyCollector() : void 0;
  const toolCallCtx = ctx.with(TOOL_CALL_ID_CONTEXT_KEY, descriptor.toolCallId).with(toolCallNameKey, toolCallTelemetryName(tool, effectiveToolName));
  const stringifiedArguments = descriptor.effectiveNativeToolCall === void 0 ? void 0 : recoverStringifiedNativeToolArguments(asArgsRecord(descriptor.args)?.arguments);
  if (stringifiedArguments !== void 0) {
    logShimFiring(toolCallCtx, stringifiedDynamicToolArguments.applied(void 0, {
      log: {
        repaired: stringifiedArguments.repaired
      }
    }));
  }
  const toolToExecute = symbolicPathArguments.length === 0 ? tool : {
    ...tool,
    execute: () => Promise.reject(symbolicPathArgumentsUnsupportedError(effectiveToolName, symbolicPathArguments))
  };
  try {
    const executeTool = () => executeToolResultOrError(toolToExecute, toolCallCtx, interactionHandler, argsIterable, {
      ...extraT,
      toolCallId: descriptor.toolCallId,
      ...(effectiveToolName === tool.name ? {} : {
        executionAlias: effectiveToolName
      }),
      hookContextCollector
    });
    const toolOutputPromise = executeTool().then(result => ({
      ok: true,
      result
    }), error3 => ({
      ok: false,
      error: error3
    }));
    if (tool.resolveToolCallTelemetry !== void 0 && completedArgs !== void 0) {
      try {
        const telemetryRaceResult = await Promise.race([completedArgs.then(args => ({
          source: "completedArgs",
          args
        })), toolOutputPromise.then(result => ({
          source: "toolOutput",
          result
        }))]);
        if (telemetryRaceResult.source === "completedArgs") {
          telemetry = resolveToolCallTelemetry(tool, telemetryRaceResult.args, usedDynamicInvocationSurface, effectiveToolName);
          telemetryLogFields = toolCallLogFields(telemetry);
        }
      } catch {}
    }
    logToolCallStart();
    const settledToolOutput = await toolOutputPromise;
    if (!settledToolOutput.ok) {
      throw settledToolOutput.error;
    }
    const toolOutputRaw = settledToolOutput.result;
    const extraTWithState = extraT;
    const blobStore = extraTWithState.stateHandler?.getBlobStore?.();
    const renderPropsWithBlobStore = {
      ...renderProps,
      blobStore
    };
    const renderedOutput = await renderToolResultOrError(ctx, tool, toolOutputRaw, renderPropsWithBlobStore);
    const rawOutput = toolOutputRaw.result.toJson();
    const toolOutput = foldSystemRemindersIntoContent(writeToFileEnvelope !== void 0 && !referencesOutputLocation(rawOutput) ? await writeToFileEnvelope.writeResultToFile(ctx, renderedOutput, descriptor.toolCallId) : renderedOutput);
    const highLevelToolCallResult = {
      output: rawOutput,
      isError: toolOutput.isError
    };
    const settledAtMs = Date.now();
    const durationMs2 = settledAtMs - startTimeMs;
    let primaryContent;
    const textParts = [];
    for (const part of toolOutput.content) {
      if (part.type === "text") {
        textParts.push(part.text);
      }
    }
    if (textParts.length > 0) {
      primaryContent = textParts.join("\n");
    }
    const completedByRunAbort = "error" in toolOutputRaw && toolOutputRaw.error instanceof ToolCallAbortedError && ctx.canceled && isAbortCompletingToolCall(ctx.reason, descriptor.toolCallId);
    const failed = toolOutput.isError === true && !completedByRunAbort;
    let errorClassification;
    if (failed && "error" in toolOutputRaw) {
      errorClassification = toolOutputRaw.errorClassification;
    }
    const toolAbortReason = ctx.reason;
    const errorAbortReason = "error" in toolOutputRaw && toolOutputRaw.error instanceof ToolCallAbortedError ? toolOutputRaw.error.abortReason : void 0;
    const isToolIntentionalAbort = failed && (ctx.canceled && isIntentionalAbortReason(ctx.reason) || errorAbortReason?.intentional === true);
    const transientKind = failed && "error" in toolOutputRaw ? toolCallTransientKindOf(toolOutputRaw.error) : void 0;
    if (failed && "error" in toolOutputRaw) {
      const rawErrorMessages = collectRawErrorMessages(toolOutputRaw.error);
      if (rawErrorMessages.length > 0) {
        highLevelToolCallResult.rawErrorMessages = rawErrorMessages;
      }
      const argumentShapeFields = await invalidArgsLogFields({
        classification: errorClassification,
        args: effectiveArgs,
        completedArgs
      });
      const logData = {
        ...telemetryLogFields,
        toolCallId: descriptor.toolCallId,
        toolName: telemetry.loggedToolName,
        durationMs: durationMs2,
        errorClassification,
        toolError: true,
        intentionalAbort: isToolIntentionalAbort,
        abortReason: toolAbortReason?.reason ?? errorAbortReason?.reason,
        team: telemetry.team,
        errorMessage: typeof primaryContent === "string" ? primaryContent : void 0,
        mcp_version: getMcpVersionLabel(telemetry.loggedToolName),
        transientKind,
        ...toolCallFailureDetailLogFields(toolOutputRaw.error),
        ...argumentShapeFields,
        ...mcpFailureLogFields({
          loggedToolName: telemetry.loggedToolName,
          error: toolOutputRaw.error,
          errorChainMessages: rawErrorMessages,
          renderedMessage: primaryContent
        })
      };
      if (isToolIntentionalAbort) {
        logger64.info(ctx, "nal.tool_call.aborted", logData);
      } else if (errorClassification === ToolErrorClassification.ABORTED) {
        logger64.warn(ctx, "nal.tool_call.aborted", {
          ...logData,
          error: toolOutputRaw.error
        });
      } else {
        logger64.error(ctx, "nal.tool_call.failure", toolOutputRaw.error, logData);
      }
    } else {
      logger64.info(ctx, "nal.tool_call.success", {
        ...telemetryLogFields,
        toolCallId: descriptor.toolCallId,
        toolName: telemetry.loggedToolName,
        durationMs: durationMs2,
        team: telemetry.team,
        mcp_version: getMcpVersionLabel(telemetry.loggedToolName),
        ...(completedByRunAbort ? {
          completedByRunAbort,
          abortReason: toolAbortReason?.reason
        } : {})
      });
    }
    if (recordToolCallResult) {
      await recordToolCallResult(ctx, toolOutput, telemetry.loggedToolName, errorClassification);
    }
    const outcome = toolCallResultOutcome(errorClassification, isToolIntentionalAbort);
    getAgentEventTracker(ctx).trackToolCallResult(ctx, {
      toolName: telemetry.loggedToolName,
      toolCallId: descriptor.toolCallId,
      outcome
    });
    const team = telemetry.team;
    const mcpVersion = getMcpVersionLabel(telemetry.loggedToolName);
    toolCallResult.increment(ctx, 1, {
      toolName: telemetry.loggedToolName,
      outcome,
      team,
      mcp_version: mcpVersion,
      ...getClientVersionMetricTagsFromContext(ctx),
      ...getClientRemoteTypeMetricTagFromContext(ctx),
      ...getClientOsMetricTagFromContext(ctx),
      issubagent: getIsSubagentFromContext(ctx) ? "true" : "false",
      isuserapikey: getIsUserApiKeyFromContext(ctx) ? "true" : "false",
      isdynamic: telemetry.isDynamic ? "true" : "false",
      "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
    });
    if (telemetry.loggedToolName === SEMANTIC_SEARCH_TOOL_NAME) {
      logger64.info(ctx, "semantic search usage detected");
    }
    toolCallDuration.histogram(ctx, durationMs2, {
      toolName: telemetry.loggedToolName,
      outcome,
      team,
      mcp_version: mcpVersion,
      ...getClientVersionMetricTagsFromContext(ctx),
      ...getClientRemoteTypeMetricTagFromContext(ctx),
      isdynamic: telemetry.isDynamic ? "true" : "false",
      "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
    });
    const toolResultContent = [...toolOutput.content];
    const carriersToRender = generalHookCarriersEnabled || hookContextCollector === void 0 ? hookContextCollector ?? [] : hookContextCollector.filter(carrier => carrier.hookEventName === AGENT_STORE_CONFLICT_HOOK_EVENT_NAME4);
    appendHookContextRemindersToCoreToolResult(textParts, toolResultContent, carriersToRender);
    primaryContent = textParts.length > 0 ? textParts.join("\n") : primaryContent;
    if (toolCallEventRecorder !== void 0) {
      recordToolCallSettled(toolCallEventRecorder, ctx, {
        toolCallId: descriptor.toolCallId,
        toolIdentifier: telemetry.toolIdentifier,
        startedAtMs: startTimeMs,
        endedAtMs: settledAtMs,
        success: !failed,
        ...(failed ? {
          errorClass: "error" in toolOutputRaw ? toolCallErrorClassOf(toolOutputRaw.error) : TOOL_CALL_EVENT_RESULT_ERROR_CLASS,
          ...("error" in toolOutputRaw ? auditOutcomeField(toolOutputRaw.error) : {}),
          ...(isToolIntentionalAbort ? {
            errorClassification: ToolErrorClassification.ABORTED
          } : errorClassification !== void 0 ? {
            errorClassification: errorClassification.toString()
          } : {})
        } : {}),
        ...measureRenderedToolResult(toolOutput)
      });
    }
    return {
      role: "tool",
      id: descriptor.toolCallId,
      content: [{
        type: "tool-result",
        toolName: descriptor.toolName,
        toolCallId: descriptor.toolCallId,
        result: primaryContent,
        experimental_content: toolResultContent
      }],
      providerOptions: {
        cursor: {
          highLevelToolCallResult: highLevelToolCallResult ?? {},
          ...(transientKind === void 0 ? {} : {
            transientKind
          })
        }
      }
    };
  } catch (err) {
    if (!didLogStart) {
      logToolCallStart();
    }
    const settledAtMs = Date.now();
    const durationMs2 = settledAtMs - startTimeMs;
    const errorName = err instanceof Error ? err.name : typeof err;
    const errorMessage4 = err instanceof Error ? err.message : void 0;
    const errorClassification = isMcpToolNotFoundError(err) ? "tool_not_found" : err instanceof RetryableToolOrchestrationError ? err.classification : void 0;
    let outcome = errorClassification !== void 0 ? errorClassification : "error";
    const abortReason2 = ctx.reason;
    const isIntentionalAbort = ctx.canceled && isIntentionalAbortReason(ctx.reason);
    if (err instanceof DeferredInteractionResponseError && !isIntentionalAbort) {
      logger64.info(ctx, "nal.tool_call.deferred", {
        ...telemetryLogFields,
        toolCallId: descriptor.toolCallId,
        toolName: telemetry.loggedToolName,
        durationMs: durationMs2,
        errorName,
        team: telemetry.team,
        mcp_version: getMcpVersionLabel(telemetry.loggedToolName)
      });
      throw err;
    }
    if (err instanceof InteractionListenerStreamClosedError || isIntentionalAbort) {
      const logLevel = isIntentionalAbort ? "info" : "warn";
      logger64[logLevel](ctx, "nal.tool_call.aborted", {
        ...telemetryLogFields,
        error: err,
        toolCallId: descriptor.toolCallId,
        toolName: telemetry.loggedToolName,
        durationMs: durationMs2,
        errorName,
        errorMessage: errorMessage4,
        errorClassification,
        intentionalAbort: isIntentionalAbort,
        abortReason: abortReason2?.reason,
        team: telemetry.team,
        mcp_version: getMcpVersionLabel(telemetry.loggedToolName)
      });
      outcome = "aborted";
    } else {
      logger64.error(ctx, "nal.tool_call.unexpected_error_not_user_visible", err, {
        ...telemetryLogFields,
        toolCallId: descriptor.toolCallId,
        toolName: telemetry.loggedToolName,
        durationMs: durationMs2,
        errorName,
        errorMessage: errorMessage4,
        errorClassification,
        team: telemetry.team,
        mcp_version: getMcpVersionLabel(telemetry.loggedToolName)
      });
    }
    if (toolCallEventRecorder !== void 0) {
      recordToolCallSettled(toolCallEventRecorder, ctx, {
        toolCallId: descriptor.toolCallId,
        toolIdentifier: telemetry.toolIdentifier,
        startedAtMs: startTimeMs,
        endedAtMs: settledAtMs,
        success: false,
        errorClass: toolCallErrorClassOf(err),
        ...(outcome === "error" ? {} : {
          errorClassification: outcome
        }),
        ...auditOutcomeField(err)
      });
    }
    const catchTeam = telemetry.team;
    const catchMcpVersion = getMcpVersionLabel(telemetry.loggedToolName);
    toolCallDuration.histogram(ctx, durationMs2, {
      toolName: telemetry.loggedToolName,
      outcome,
      team: catchTeam,
      mcp_version: catchMcpVersion,
      ...getClientVersionMetricTagsFromContext(ctx),
      ...getClientRemoteTypeMetricTagFromContext(ctx),
      isdynamic: telemetry.isDynamic ? "true" : "false",
      "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
    });
    toolCallResult.increment(ctx, 1, {
      toolName: telemetry.loggedToolName,
      outcome,
      team: catchTeam,
      mcp_version: catchMcpVersion,
      ...getClientVersionMetricTagsFromContext(ctx),
      ...getClientRemoteTypeMetricTagFromContext(ctx),
      ...getClientOsMetricTagFromContext(ctx),
      issubagent: getIsSubagentFromContext(ctx) ? "true" : "false",
      isuserapikey: getIsUserApiKeyFromContext(ctx) ? "true" : "false",
      isdynamic: telemetry.isDynamic ? "true" : "false",
      "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
    });
    if (telemetry.loggedToolName === SEMANTIC_SEARCH_TOOL_NAME) {
      logger64.info(ctx, "semantic search usage detected");
    }
    getAgentEventTracker(ctx).trackToolCallResult(ctx, {
      toolName: telemetry.loggedToolName,
      toolCallId: descriptor.toolCallId,
      outcome
    });
    throw err;
  }
}
function hasMeaningfulContentPart(part) {
  if (part.type === "text") {
    return part.text.trim().length > 0;
  }
  if (part.type === "reasoning") {
    return part.text.trim().length > 0;
  }
  return part.type === "tool-call" || part.type === "file";
}
function shouldSynthesizeResponseFromStreamContent(part) {
  if (part.type === "text") {
    return part.text.trim().length > 0;
  }
  return part.type === "tool-call" || part.type === "file";
}
function sanitizeContentBufferForReplay(buffer) {
  return buffer.flatMap(part => {
    if (part.type !== "reasoning") {
      return [part];
    }
    const isSummary = part.providerOptions?.cursor?.isAlreadySummarizedThinking === true;
    if (!isSummary) {
      return [part];
    }
    if (part.signature !== void 0 && part.signature.length > 0) {
      const modelName = part.providerOptions?.cursor?.modelName;
      if (modelName === void 0) {
        return [];
      }
      const replacement = {
        type: "redacted-reasoning",
        data: part.signature,
        providerOptions: {
          cursor: {
            modelName
          }
        }
      };
      return [replacement];
    }
    return [];
  });
}
function hasMeaningfulResponseMessageContent(messages) {
  return messages.some(message => {
    if (message.role !== "assistant") {
      return false;
    }
    if (typeof message.content === "string") {
      return message.content.trim().length > 0;
    }
    return message.content.some(hasMeaningfulContentPart);
  });
}
function responseOmitsStreamedToolCall(messages, contentBuffer) {
  const responseToolCallIds = new Set(messages.flatMap(message => message.role === "assistant" && Array.isArray(message.content) ? message.content.flatMap(part => part.type === "tool-call" ? [part.toolCallId] : []) : []));
  return contentBuffer.some(part => part.type === "tool-call" && !responseToolCallIds.has(part.toolCallId));
}