function streamModelAndCollectToolCalls(ctx, executor, interactionHandler, modelVisibleTools, descriptionProps, firstToolCallHook, options2) {
  const emitToolCallEvents = options2?.emitToolCallEvents ?? true;
  let toolMap = options2?.executionToolMap;
  if (toolMap === void 0) {
    const modelVisibleToolMap = {};
    for (const tool of modelVisibleTools) {
      modelVisibleToolMap[tool.name] = tool;
    }
    toolMap = modelVisibleToolMap;
  }
  const toolDefinitions = toAgentTools(modelVisibleTools, descriptionProps ?? buildDescriptionGeneratorProps(modelVisibleTools));
  const acceptedUnadvertisedToolNames = options2?.acceptedUnadvertisedToolNames ?? [];
  const [modelRequestCtx, cancelModelRequest] = ctx.withCancel();
  const result = executor.stream(modelRequestCtx, interactionHandler.invocationId, toolDefinitions, {
    acceptedUnadvertisedToolNames
  });
  const settledResultResponse = result.response.then(response => ({
    didReject: false,
    response
  }), error3 => ({
    didReject: true,
    error: error3
  }));
  let toolCallsCapped = false;
  const cappedStream = capToolCallsPerResponse(result.fullStream, MAX_TOOL_CALLS_PER_RESPONSE, firstDroppedToolName => {
    toolCallsCapped = true;
    cancelModelRequest(new Error("Model response passed the tool call limit"));
    const droppedTool = toolMap[firstDroppedToolName];
    logShimFiring(ctx.with(toolCallNameKey, droppedTool === void 0 ? HARNESS_TOOL_NAME_UNKNOWN_TOOL : toolCallTelemetryName(droppedTool, firstDroppedToolName)), toolCallsPerResponseCap.applied(void 0, {
      log: {
        limit: MAX_TOOL_CALLS_PER_RESPONSE
      }
    }));
  });
  const chunkObserver = ctx.get(modelStreamChunkObserverKey);
  const sourceStream = chunkObserver === void 0 ? cappedStream : observeStreamChunks(cappedStream, chunkObserver);
  const [innerStream, fullStream] = duplicateStream(sourceStream);
  const toolCallsIterable = createWritableIterable();
  const toolCallEventsIterable = createWritableIterable();
  const responsePromise = (async () => {
    let currentStream;
    let currentToolCallId;
    let hasStartedToolCall = false;
    const handledToolCalls = new Set();
    const contentBuffer = [];
    const newMessages = [];
    let response;
    let toolIterablesClosed = false;
    let shouldCloseToolIterables = false;
    const pendingDescriptorWrites = new Set();
    const pendingEventWrites = new Set();
    const maybeCloseToolIterables = () => {
      if (toolIterablesClosed || !shouldCloseToolIterables) {
        return;
      }
      const pendingWrites = emitToolCallEvents ? pendingEventWrites : pendingDescriptorWrites;
      if (pendingWrites.size > 0) {
        return;
      }
      toolIterablesClosed = true;
      toolCallsIterable.close();
      toolCallEventsIterable.close();
    };
    const closeCurrentStream = () => {
      if (currentStream !== void 0) {
        const stream3 = currentStream;
        stream3.close().catch(e => {
          if (e instanceof Error && e.message.includes("WritableIterable is closed")) {
            return;
          }
          logger64.error(ctx, "Error closing tool call stream", e);
        });
        handledToolCalls.add(stream3.toolCallId);
        const tool = toolMap[stream3.toolName];
        const isCustomFormatTool = hasCustomToolFormat(tool);
        let argsParseError;
        const args = (() => {
          if (stream3.written.length === 0) return {};
          if (isCustomFormatTool) return stream3.written;
          try {
            return JSON.parse(stream3.written);
          } catch (error3) {
            argsParseError = error3;
            return stream3.written;
          }
        })();
        const call = {
          type: "tool-call",
          toolCallId: stream3.toolCallId,
          toolName: stream3.toolName,
          args
        };
        contentBuffer.push(call);
        stream3.resolveArgs(args);
        stream3.resolveArgsText(stream3.written);
        const descriptor = {
          toolCallId: stream3.toolCallId,
          toolName: stream3.toolName,
          args
        };
        const telemetry = tool === void 0 ? void 0 : resolveToolCallTelemetry(tool, args, false, stream3.toolName);
        const loggedToolName = telemetry === void 0 || telemetry.toolIdentifier === "unknown" ? "other" : telemetry.toolIdentifier;
        if (argsParseError !== void 0) {
          logger64.warn(ctx, "nal.tool_call.args_parse_failure", {
            toolCallId: stream3.toolCallId,
            toolName: loggedToolName,
            harnessToolName: telemetry?.harnessToolName ?? HARNESS_TOOL_NAME_UNKNOWN_TOOL,
            toolNameFromModel: stream3.toolName,
            errorClassification: "invalid_args",
            errorMessage: argsParseError instanceof Error ? argsParseError.message : String(argsParseError),
            writtenByteLength: Buffer.byteLength(stream3.written, "utf8"),
            containsArgMarkup: containsGlmToolCallMarkup(stream3.written),
            team: telemetry?.team ?? getToolOwnerTeam("unknown")
          });
        }
        const approximateInputTokens = approximateTokenCountFromRawArgs(stream3.written);
        if (approximateInputTokens > 0) {
          rawToolCallInputTokens.histogram(ctx, approximateInputTokens, {
            tool_name: loggedToolName
          });
        }
        const pendingWrite = toolCallsIterable.write(descriptor).catch(() => {});
        pendingDescriptorWrites.add(pendingWrite);
        void pendingWrite.finally(() => {
          pendingDescriptorWrites.delete(pendingWrite);
          maybeCloseToolIterables();
        });
      }
    };
    const closeToolIterables = () => {
      shouldCloseToolIterables = true;
      maybeCloseToolIterables();
    };
    try {
      for await (const chunk of innerStream) {
        if (chunk.type === "text-delta") {
          if (chunk.textDelta.length === 0) {
            continue;
          }
          const lastContent = contentBuffer.at(-1);
          if (lastContent !== void 0 && lastContent.type === "text") {
            lastContent.text += chunk.textDelta;
          } else {
            contentBuffer.push({
              type: "text",
              text: chunk.textDelta
            });
          }
        } else if (chunk.type === "reasoning") {
          const incomingProviderOptions = chunk.providerOptions;
          const last = contentBuffer.at(-1);
          if (last !== void 0 && last.type === "reasoning" && last.signature === void 0) {
            last.text += chunk.textDelta;
            const incomingCursor = incomingProviderOptions?.cursor;
            if (incomingCursor?.isAlreadySummarizedThinking === true || incomingCursor?.modelName !== void 0) {
              last.providerOptions = {
                ...(last.providerOptions ?? {}),
                cursor: {
                  ...(last.providerOptions?.cursor ?? {}),
                  ...(incomingCursor.isAlreadySummarizedThinking === true ? {
                    isAlreadySummarizedThinking: true
                  } : {}),
                  ...(incomingCursor.modelName !== void 0 ? {
                    modelName: incomingCursor.modelName
                  } : {})
                }
              };
            }
          } else {
            contentBuffer.push({
              type: "reasoning",
              text: chunk.textDelta,
              ...(incomingProviderOptions !== void 0 ? {
                providerOptions: incomingProviderOptions
              } : {})
            });
          }
        } else if (chunk.type === "redacted-reasoning") {
          const incomingProviderOptions = chunk.providerOptions;
          const last = contentBuffer.at(-1);
          if (last !== void 0 && last.type === "redacted-reasoning") {
            last.data += chunk.data;
            if (incomingProviderOptions?.cursor?.modelName !== void 0) {
              last.providerOptions = {
                ...(last.providerOptions ?? {}),
                cursor: {
                  ...(last.providerOptions?.cursor ?? {}),
                  modelName: incomingProviderOptions.cursor.modelName
                }
              };
            }
          } else {
            contentBuffer.push({
              type: "redacted-reasoning",
              data: chunk.data,
              ...(incomingProviderOptions !== void 0 ? {
                providerOptions: incomingProviderOptions
              } : {})
            });
          }
        } else if (chunk.type === "reasoning-signature") {
          const last = contentBuffer.at(-1);
          if (last !== void 0 && last.type === "reasoning") {
            if (last.signature === void 0) {
              last.signature = chunk.signature;
            } else {
              contentBuffer.push({
                type: "reasoning",
                text: "",
                signature: chunk.signature
              });
            }
          }
        } else if (chunk.type === "tool-call-streaming-start") {
          const hasCurrentStreamForChunk = chunk.toolCallId === currentToolCallId;
          if (!hasStartedToolCall) {
            hasStartedToolCall = true;
          }
          if (handledToolCalls.has(chunk.toolCallId)) {
            logger64.warn(ctx, "nal.tool_call.duplicate_inbound_id", {
              toolCallId: chunk.toolCallId,
              toolName: chunk.toolName,
              chunkType: chunk.type,
              disposition: "dropped"
            });
            duplicateInboundToolCallId.increment(ctx, 1, {
              chunkType: chunk.type,
              disposition: "dropped"
            });
            continue;
          }
          if (!hasCurrentStreamForChunk) {
            closeCurrentStream();
            currentStream = new ToolCallStream(chunk.toolCallId, chunk.toolName, emitToolCallEvents ? createWritableIterable() : void 0);
            currentToolCallId = chunk.toolCallId;
            startToolArgsPreview(ctx, interactionHandler, toolMap[chunk.toolName], currentStream);
            if (currentStream.inner !== void 0) {
              const pendingWrite = toolCallEventsIterable.write({
                toolCallId: chunk.toolCallId,
                toolName: chunk.toolName,
                argsStream: currentStream.inner,
                completedArgs: currentStream.completedArgs,
                completedArgsText: currentStream.completedArgsText
              }).catch(() => {});
              pendingEventWrites.add(pendingWrite);
              void pendingWrite.finally(() => {
                pendingEventWrites.delete(pendingWrite);
                maybeCloseToolIterables();
              });
            }
          } else if (currentStream !== void 0) {
            if (currentStream.toolName === "") {
              currentStream.toolName = chunk.toolName;
            } else {
              logger64.warn(ctx, "nal.tool_call.duplicate_inbound_id", {
                toolCallId: chunk.toolCallId,
                toolName: chunk.toolName,
                chunkType: chunk.type,
                disposition: "merged"
              });
              duplicateInboundToolCallId.increment(ctx, 1, {
                chunkType: chunk.type,
                disposition: "merged"
              });
            }
          }
        } else if (chunk.type === "tool-call-delta" || chunk.type === "tool-call") {
          if (!hasStartedToolCall) {
            hasStartedToolCall = true;
          }
          if (handledToolCalls.has(chunk.toolCallId)) {
            logger64.warn(ctx, "nal.tool_call.duplicate_inbound_id", {
              toolCallId: chunk.toolCallId,
              toolName: chunk.toolName,
              chunkType: chunk.type,
              disposition: "dropped"
            });
            duplicateInboundToolCallId.increment(ctx, 1, {
              chunkType: chunk.type,
              disposition: "dropped"
            });
            continue;
          }
          if (chunk.toolCallId !== currentToolCallId) {
            closeCurrentStream();
            currentStream = new ToolCallStream(chunk.toolCallId, chunk.toolName, emitToolCallEvents ? createWritableIterable() : void 0);
            currentToolCallId = chunk.toolCallId;
            startToolArgsPreview(ctx, interactionHandler, toolMap[chunk.toolName], currentStream);
            if (currentStream.inner !== void 0) {
              const pendingWrite = toolCallEventsIterable.write({
                toolCallId: chunk.toolCallId,
                toolName: chunk.toolName,
                argsStream: currentStream.inner,
                completedArgs: currentStream.completedArgs,
                completedArgsText: currentStream.completedArgsText
              }).catch(() => {});
              pendingEventWrites.add(pendingWrite);
              void pendingWrite.finally(() => {
                pendingEventWrites.delete(pendingWrite);
                maybeCloseToolIterables();
              });
            }
            if (chunk.type === "tool-call-delta") {
              await currentStream.write(ctx, chunk.argsTextDelta);
            } else {
              const argsString = typeof chunk.args === "string" ? chunk.args : JSON.stringify(chunk.args);
              await currentStream.complete(ctx, argsString);
              closeCurrentStream();
              currentStream = void 0;
              currentToolCallId = void 0;
            }
          } else {
            if (currentStream === void 0) {
              throw new Error("No current stream found");
            }
            if (chunk.type === "tool-call-delta") {
              await currentStream.write(ctx, chunk.argsTextDelta);
            } else {
              const argsString = typeof chunk.args === "string" ? chunk.args : JSON.stringify(chunk.args);
              await currentStream.complete(ctx, argsString);
              closeCurrentStream();
              currentStream = void 0;
              currentToolCallId = void 0;
            }
          }
        }
      }
      closeCurrentStream();
      closeToolIterables();
      const settledResponse = await settledResultResponse;
      if (settledResponse.didReject && !toolCallsCapped) {
        throw settledResponse.error;
      }
      response = settledResponse.didReject ? {
        id: interactionHandler.invocationId,
        modelId: "",
        timestamp: new Date(),
        headers: {},
        messages: []
      } : settledResponse.response;
      if (toolCallsCapped) {
        newMessages.push({
          role: "assistant",
          content: sanitizeContentBufferForReplay(contentBuffer),
          id: response.id
        });
      } else if (hasMeaningfulResponseMessageContent(response.messages) && !responseOmitsStreamedToolCall(response.messages, contentBuffer)) {
        newMessages.push(...response.messages);
      } else if (contentBuffer.some(shouldSynthesizeResponseFromStreamContent)) {
        newMessages.push({
          role: "assistant",
          content: sanitizeContentBufferForReplay(contentBuffer),
          id: response.id
        });
      } else {
        newMessages.push(...response.messages);
      }
    } catch (e) {
      const streamError = e instanceof Error ? e : new Error("Unknown error");
      const inFlight = currentStream;
      const inFlightCannotRun = inFlight === void 0 || inFlight.written.length > 0 && !hasCustomToolFormat(toolMap[inFlight.toolName]) && !isJsonText(inFlight.written);
      if (!emitToolCallEvents || handledToolCalls.size === 0 && inFlightCannotRun) {
        streamErrorsBeforeToolExecution.add(streamError);
      }
      closeCurrentStream();
      closeToolIterables();
      await settledResultResponse;
      const messages = [];
      messages.push({
        role: "assistant",
        content: sanitizeContentBufferForReplay(contentBuffer),
        id: "1"
      });
      response = {
        error: streamError,
        messages,
        id: "1",
        timestamp: new Date(),
        modelId: "1",
        headers: {}
      };
      newMessages.push(...messages);
    }
    if (firstToolCallHook) {
      await firstToolCallHook(newMessages.map(m2 => JSON.stringify(m2)));
    }
    return {
      ...response,
      messages: newMessages
    };
  })();
  const invocationId = result.invocationId.catch(error3 => {
    if (toolCallsCapped) {
      return interactionHandler.invocationId;
    }
    throw error3;
  });
  invocationId.catch(() => void 0);
  return {
    fullStream,
    toolCalls: toolCallsIterable,
    toolCallEvents: toolCallEventsIterable,
    response: responsePromise,
    usage: result.usage.catch(() => ({
      totalTokens: 0,
      promptTokens: 0,
      completionTokens: 0
    })),
    extendedUsage: result.extendedUsage.catch(() => ({
      inputTokens: 0,
      outputTokens: 0,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      maxTokens: 0
    })),
    providerMetadata: result.providerMetadata.catch(() => void 0),
    invocationId,
    toolCallsCapped: () => toolCallsCapped
  };
}
function normalizeToolExecutionInput(tools) {
  if (Array.isArray(tools)) {
    return {
      modelVisibleTools: tools,
      additionalExecutableTools: []
    };
  }
  return tools;
}
function executeToolStream(ctx, executor, interactionHandler, tools, extraT, recordToolCallResult, descriptionProps, firstToolCallHook) {
  const toolExecutionSet = normalizeToolExecutionInput(tools);
  const {
    modelVisibleTools
  } = toolExecutionSet;
  const executableTools = getExecutableTools(toolExecutionSet);
  const directDynamicToolNames = getDirectDynamicToolNames(toolExecutionSet);
  const executionAliases = executableTools.flatMap(tool => tool.executionAliases ?? []);
  const toolMap = createToolMap(executableTools);
  const dynamicInvocationToolNames = getDynamicInvocationToolNames(modelVisibleTools);
  const renderProps = {
    allTools: extractToolMetadataMap(executableTools)
  };
  const streamResult = streamModelAndCollectToolCalls(ctx, executor, interactionHandler, modelVisibleTools, descriptionProps, firstToolCallHook, {
    executionToolMap: toolMap,
    acceptedUnadvertisedToolNames: [...directDynamicToolNames, ...executionAliases]
  });
  const responsePromise = (async () => {
    const toolPromises = [];
    const toolStep = new ToolStep();
    const toolCtx = ctx.with(toolStepKey, toolStep);
    const trackToolPromise = (event, promise, effectiveToolName = event.toolName) => {
      promise.catch(() => void 0);
      toolStep.track(event.toolCallId, effectiveToolName, promise, isErrorToolResultMessage);
      toolPromises.push(promise);
    };
    let execBackendDown = false;
    const circuitBreakerRecordToolCallResult = async (resultCtx, result, loggedToolName, errorClassification) => {
      if (errorClassification === ToolErrorClassification.EXEC_BACKEND_UNAVAILABLE) {
        execBackendDown = true;
      }
      await recordToolCallResult(resultCtx, result, loggedToolName, errorClassification);
    };
    const consumeToolCalls = (async () => {
      let listedCount = 0;
      for await (const event of streamResult.toolCallEvents) {
        if (execBackendDown) {
          void (async () => {
            try {
              for await (const _2 of event.argsStream) {}
            } catch {}
          })();
          const skippedToolResult = {
            content: [{
              type: "text",
              text: "Execution backend unavailable. Tool execution skipped."
            }],
            isError: true
          };
          const loggedName = toolNameForLogging(event.toolName, toolMap);
          await circuitBreakerRecordToolCallResult(ctx, skippedToolResult, loggedName, ToolErrorClassification.EXEC_BACKEND_UNAVAILABLE);
          const skippedResult = {
            role: "tool",
            id: event.toolCallId,
            content: [{
              type: "tool-result",
              toolName: event.toolName,
              toolCallId: event.toolCallId,
              result: "Execution backend unavailable. Tool execution skipped."
            }]
          };
          toolPromises.push(Promise.resolve(skippedResult));
          logger64.warn(ctx, "nal.tool_call.skipped_exec_backend_down", {
            toolCallId: event.toolCallId,
            toolName: event.toolName
          });
          continue;
        }
        if (dynamicInvocationToolNames.has(event.toolName)) {
          listedCount += 1;
          const drainOuterArgs = drainArgsStream(event.argsStream).catch(() => {});
          const [outerArgs, outerArgsText] = await Promise.all([event.completedArgs, event.completedArgsText]);
          await drainOuterArgs;
          const outerDescriptor = {
            toolCallId: event.toolCallId,
            toolName: event.toolName,
            args: outerArgs
          };
          const descriptor2 = resolveEffectiveToolCallDescriptor(outerDescriptor, toolExecutionSet);
          const {
            effectiveNativeToolCall
          } = descriptor2;
          const argsIterable = effectiveNativeToolCall === void 0 ? createOneShotStringIterable(outerArgsText) : void 0;
          trackToolPromise(event, executeDeferredToolCall(toolCtx, descriptor2, toolMap, interactionHandler, extraT, circuitBreakerRecordToolCallResult, renderProps, argsIterable, void 0, directDynamicToolNames), effectiveNativeToolCall?.toolName ?? event.toolName);
          continue;
        }
        if (toolMap[event.toolName] !== void 0) {
          listedCount += 1;
        }
        const descriptor = {
          toolCallId: event.toolCallId,
          toolName: event.toolName,
          args: {}
        };
        trackToolPromise(event, executeDeferredToolCall(toolCtx, descriptor, toolMap, interactionHandler, extraT, circuitBreakerRecordToolCallResult, renderProps, withholdLoopingOutboundToolArgs(ctx, interactionHandler.singleMessageLoopPolicy, event.toolName, event.argsStream), event.completedArgs, directDynamicToolNames));
      }
      if (listedCount > 0) {
        await interactionHandler.sendToolRequestsListed(ctx, listedCount);
      }
    })();
    const [response] = await Promise.all([streamResult.response, consumeToolCalls]);
    const isValidToolResult = toolId => {
      return response.messages.some(p2 => p2.role === "assistant" && Array.isArray(p2.content) && p2.content.some(c => c.type === "tool-call" && c.toolCallId === toolId));
    };
    let toolResults;
    try {
      toolResults = await Promise.all(toolPromises);
    } catch (error3) {
      if (error3 instanceof DeferredInteractionResponseError) {
        const settled = await Promise.allSettled(toolPromises);
        completedToolResultsByDeferredError.set(error3, settled.flatMap(outcome => outcome.status === "fulfilled" && isValidToolResult(outcome.value.id) ? [outcome.value] : []));
        throw error3;
      }
      if (!isAgentStreamStartTimeoutRecoveryTurnError(error3)) {
        throw error3;
      }
      return {
        ...response,
        error: error3 instanceof Error ? error3 : new Error("Unknown tool error")
      };
    }
    const settledReminders = toolStep.takeSettledReminders();
    const toolResultMessages = toolResults.filter(r => isValidToolResult(r.id)).map(r => {
      const reminder = settledReminders.get(r.id);
      return reminder === void 0 ? r : appendSystemReminderToToolResultMessage(r, reminder);
    });
    const lastToolResult = toolResultMessages.at(-1);
    if (streamResult.toolCallsCapped() && lastToolResult !== void 0) {
      toolResultMessages[toolResultMessages.length - 1] = appendSystemReminderToToolResultMessage(lastToolResult, TOOL_CALLS_PER_RESPONSE_CAP_NOTICE);
    }
    const newMessages = [...response.messages, ...toolResultMessages];
    return {
      ...response,
      messages: newMessages
    };
  })();
  return {
    fullStream: streamResult.fullStream,
    response: responsePromise,
    providerMetadata: streamResult.providerMetadata,
    usage: streamResult.usage,
    extendedUsage: streamResult.extendedUsage,
    invocationId: streamResult.invocationId
  };
}
function executeModelStreamOnly(ctx, executor, interactionHandler, tools, descriptionProps, firstToolCallHook) {
  const toolExecutionSet = normalizeToolExecutionInput(tools);
  const {
    modelVisibleTools
  } = toolExecutionSet;
  const executableTools = getExecutableTools(toolExecutionSet);
  const directDynamicToolNames = getDirectDynamicToolNames(toolExecutionSet);
  const executionAliases = executableTools.flatMap(tool => tool.executionAliases ?? []);
  const streamResult = streamModelAndCollectToolCalls(ctx, executor, interactionHandler, modelVisibleTools, descriptionProps, firstToolCallHook, {
    emitToolCallEvents: false,
    acceptedUnadvertisedToolNames: [...directDynamicToolNames, ...executionAliases]
  });
  const toolCallDescriptors = (async () => {
    const descriptors = [];
    for await (const descriptor of streamResult.toolCalls) {
      descriptors.push(resolveEffectiveToolCallDescriptor(descriptor, toolExecutionSet));
    }
    return descriptors;
  })();
  return {
    fullStream: streamResult.fullStream,
    response: streamResult.response,
    providerMetadata: streamResult.providerMetadata,
    usage: streamResult.usage,
    extendedUsage: streamResult.extendedUsage,
    invocationId: streamResult.invocationId,
    toolCallDescriptors
  };
}
var completedToolResultsByDeferredError, streamErrorsBeforeToolExecution, RAW_ERROR_MESSAGE_CHARACTER_BUDGET, logger64, TOOL_CALL_ID_CONTEXT_KEY, SEMANTIC_SEARCH_TOOL_NAME, AGENT_STORE_CONFLICT_HOOK_EVENT_NAME4, toolCallDuration, toolCallResult, rawToolCallInputTokens, duplicateInboundToolCallId, MAX_TOOL_CALLS_PER_RESPONSE, TOOL_CALLS_PER_RESPONSE_CAP_NOTICE, toolCallsPerResponseCap, ToolCallStream, toolNotFoundResults, SimplePromptToolExecutor, RedactedPromptToolExecutor;
var init_tool_stream_executor = __esm({
  "../agent/dist/tool-stream-executor.js"() {
    "use strict";

    init_dist7();
    init_dist8();
    init_dist17();
    init_dist();
    init_dist20();
    init_dist29();
    init_dist4();
    init_dist12();
    init_dist3();
    init_outbound_message_loop();
    init_shim();
    init_tool_step();
    init_steer_idle_sample_preemption();
    init_tool_call_events();
    init_all_tools();
    init_common4();
    init_connect_error2();
    init_core2();
    init_dynamic_tool_argument_repair();
    init_tool_call_name();
    init_symbolic_tool_args();
    init_tool_result_system_reminders();
    init_tool_call_argument_shape();
    init_mcp_tool_error_detail();
    init_event_tracking();
    init_request_id();
    completedToolResultsByDeferredError = new WeakMap();
    streamErrorsBeforeToolExecution = new WeakSet();
    RAW_ERROR_MESSAGE_CHARACTER_BUDGET = 2e4;
    logger64 = createLogger("chat-inference/tool-call");
    TOOL_CALL_ID_CONTEXT_KEY = createKey(Symbol("agent.toolCallId"), void 0);
    SEMANTIC_SEARCH_TOOL_NAME = "semantic_search";
    AGENT_STORE_CONFLICT_HOOK_EVENT_NAME4 = "agentStoreConflict";
    toolCallDuration = createHistogram("tool_call.duration_ms", {
      description: "Duration of tool call execution in milliseconds",
      labelNames: ["toolName", "outcome", "team", "mcp_version", "clientversion", "clienttype", "remoteType", "isdynamic", "user.is_dev"]
    });
    toolCallResult = createCounter("tool_call.result", {
      description: "Result status of tool call execution",
      labelNames: ["toolName", "outcome", "team", "mcp_version", "clientversion", "clienttype", "remoteType", "os", "issubagent", "isuserapikey", "isdynamic", "user.is_dev"]
    });
    rawToolCallInputTokens = createHistogram("agent.tool_call.input_tokens", {
      description: "Approximate number of tokens in raw model-produced tool call arguments (argsText.length / 4)",
      labelNames: ["tool_name"]
    });
    duplicateInboundToolCallId = createCounter("agent.duplicate_inbound_tool_call_id", {
      description: "Tool-call stream chunks whose id collided with an already-handled or in-flight tool call in the same model response",
      labelNames: ["chunkType", "disposition"]
    });
    MAX_TOOL_CALLS_PER_RESPONSE = 500;
    TOOL_CALLS_PER_RESPONSE_CAP_NOTICE = `Your response was cut off after ${MAX_TOOL_CALLS_PER_RESPONSE} tool calls, and the calls after that were not run.`;
    toolCallsPerResponseCap = defineShim({
      name: "tool_calls_per_response_cap"
    });
    ToolCallStream = class {
      constructor(toolCallId, toolName, inner) {
        this.lastInnerWrite = Promise.resolve();
        this.toolCallId = toolCallId;
        this.toolName = toolName;
        this.inner = inner;
        this.written = "";
        this.resolveCompletedArgs = () => {};
        this.resolveCompletedArgsText = () => {};
        this.completedArgs = new Promise(resolve31 => {
          this.resolveCompletedArgs = resolve31;
        });
        this.completedArgsText = new Promise(resolve31 => {
          this.resolveCompletedArgsText = resolve31;
        });
      }
      async write(ctx, chunk) {
        this.written += chunk;
        this.writePreview(chunk);
        this.forwardToInner(ctx, chunk);
      }
      async complete(ctx, fullValue) {
        const rest = fullValue.slice(this.written.length);
        if (rest.length > 0) {
          this.written += rest;
          this.writePreview(rest);
          this.forwardToInner(ctx, rest);
        }
      }
      resolveArgs(args) {
        this.resolveCompletedArgs(args);
      }
      resolveArgsText(argsText) {
        this.resolveCompletedArgsText(argsText);
      }
      async close() {
        const inner = this.inner;
        if (inner === void 0) {
          return;
        }
        void this.lastInnerWrite.then(() => inner.close());
      }
      forwardToInner(ctx, chunk) {
        if (this.inner === void 0) {
          return;
        }
        this.lastInnerWrite = this.inner.write(chunk).catch(e => {
          if (e instanceof WriteIterableClosedError) {
            return;
          }
          logger64.error(ctx, "Error writing to tool call stream", e);
        });
      }
      writePreview(chunk) {
        try {
          this.previewArgsDelta?.(chunk);
        } catch {
          this.previewArgsDelta = void 0;
        }
      }
    };
    toolNotFoundResults = new WeakSet();
    SimplePromptToolExecutor = class {
      constructor(innerExecutor) {
        this.innerExecutor = innerExecutor;
      }
      appendMessages(messages) {
        this.innerExecutor.appendMessages(messages);
        return this;
      }
      getState() {
        return this.innerExecutor.getState();
      }
      getMessages() {
        return this.innerExecutor.getMessages();
      }
      clearMessages() {
        this.innerExecutor.clearMessages();
      }
      executeToolStream(ctx, _state, interactionHandler, tools, extraT, recordToolCallResult, descriptionProps, firstToolCallHook) {
        return executeToolStream(ctx, this.innerExecutor, interactionHandler, tools, extraT, recordToolCallResult, descriptionProps, firstToolCallHook);
      }
      executeModelStreamOnly(ctx, _state, interactionHandler, tools, descriptionProps, firstToolCallHook) {
        return executeModelStreamOnly(ctx, this.innerExecutor, interactionHandler, tools, descriptionProps, firstToolCallHook);
      }
      stream(ctx, invocationId, tools, options2) {
        return this.innerExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
    RedactedPromptToolExecutor = class {
      constructor(innerToolExecutor, privacyMode) {
        this.innerToolExecutor = innerToolExecutor;
        this.privacyMode = privacyMode;
        this.redactedWrapperMemo = new WeakMap();
      }
      wrapStablePlainMessages(plainMessages) {
        return plainMessages.map(plainMessage => {
          const memoized = this.redactedWrapperMemo.get(plainMessage);
          if (memoized !== void 0) {
            return memoized;
          }
          const [wrapped] = toRedactedCoreMessages([plainMessage], this.privacyMode);
          this.redactedWrapperMemo.set(plainMessage, wrapped);
          return wrapped;
        });
      }
      appendMessages(messages) {
        const arr = Array.isArray(messages) ? messages : [messages];
        const plain = fromRedactedCoreMessages(arr, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        for (let i = 0; i < plain.length; i++) {
          const wrapper = arr[i];
          const plainMessage = plain[i];
          if (wrapper !== void 0 && plainMessage !== void 0) {
            this.redactedWrapperMemo.set(plainMessage, wrapper);
          }
        }
        this.innerToolExecutor.appendMessages(plain);
        return this;
      }
      getState() {
        return this.wrapStablePlainMessages(this.innerToolExecutor.getState());
      }
      getMessages() {
        return this.wrapStablePlainMessages(this.innerToolExecutor.getMessages());
      }
      clearMessages() {
        this.innerToolExecutor.clearMessages();
        this.redactedWrapperMemo = new WeakMap();
      }
      runWithToolCallEventRecorder(ctx, fn) {
        return this.innerToolExecutor.runWithToolCallEventRecorder === void 0 ? fn(ctx) : this.innerToolExecutor.runWithToolCallEventRecorder(ctx, fn);
      }
      executeToolStream(ctx, state, interactionHandler, tools, extraT, recordToolCallResult, descriptionProps, firstToolCallHook) {
        return this.innerToolExecutor.executeToolStream(ctx, state, interactionHandler, tools, extraT, recordToolCallResult, descriptionProps, firstToolCallHook);
      }
      executeModelStreamOnly(ctx, state, interactionHandler, tools, descriptionProps, firstToolCallHook) {
        return this.innerToolExecutor.executeModelStreamOnly(ctx, state, interactionHandler, tools, descriptionProps, firstToolCallHook);
      }
      stream(ctx, invocationId, tools, options2) {
        return this.innerToolExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
  }
});
function isToolCallContentPart(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const part = value;
  return part.type === "tool-call" && typeof part.toolCallId === "string" && typeof part.toolName === "string";
}
function isToolIdentifierOrUnknown(value) {
  return typeof value === "string" && value.length > 0;
}
function parseContract(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return void 0;
  }
  const raw = value;
  if (typeof raw.toolCallId !== "string" || typeof raw.outerToolName !== "string" || !isToolIdentifierOrUnknown(raw.toolIdentifier) || typeof raw.isDynamic !== "boolean" || !Array.isArray(raw.allowedToolNames) || !raw.allowedToolNames.every(name17 => typeof name17 === "string")) {
    return void 0;
  }
  const contract = {
    toolCallId: raw.toolCallId,
    outerToolName: raw.outerToolName,
    toolIdentifier: raw.toolIdentifier,
    isDynamic: raw.isDynamic,
    allowedToolNames: raw.allowedToolNames
  };
  if (typeof raw.effectiveToolName === "string") {
    contract.effectiveToolName = raw.effectiveToolName;
  }
  if (isToolIdentifierOrUnknown(raw.effectiveToolIdentifier)) {
    contract.effectiveToolIdentifier = raw.effectiveToolIdentifier;
  }
  return contract;
}
function readPendingToolExecutionContracts(message) {
  const raw = message.providerOptions?.cursor?.pendingToolExecutionContracts;
  const contracts = new Map();
  if (raw === void 0 || raw === null || typeof raw !== "object") {
    return contracts;
  }
  for (const [toolCallId, value] of Object.entries(raw)) {
    const contract = parseContract(value);
    if (contract === void 0 || contract.toolCallId !== toolCallId) {
      continue;
    }
    contracts.set(toolCallId, contract);
  }
  return contracts;
}