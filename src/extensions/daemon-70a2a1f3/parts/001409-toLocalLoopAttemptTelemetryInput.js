function toLocalLoopAttemptTelemetryInput(input) {
  const conversationId = input.runOptions.conversationId;
  return {
    conversationId,
    composerId: input.runOptions.conversationGroupId ?? conversationId,
    attemptRequestId: input.attemptRequestId,
    originalRequestId: input.originalRequestId,
    modelId: input.requestedModel.modelId,
    requestedModel: input.requestedModel
  };
}
var init_managed_local_prepare_attempt_context = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-prepare-attempt-context.js"() {
    "use strict";

    init_local_loop_turn_telemetry();
    init_managed_inference_context();
  }
});
function parseAgentHostPrivacyMode(value) {
  switch (value) {
    case PrivacyMode.NO_STORAGE:
      return PrivacyMode.NO_STORAGE;
    case PrivacyMode.NO_TRAINING:
      return PrivacyMode.NO_TRAINING;
    case PrivacyMode.USAGE_DATA_TRAINING_ALLOWED:
      return PrivacyMode.USAGE_DATA_TRAINING_ALLOWED;
    case PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED:
      return PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED;
    default:
      return void 0;
  }
}
var init_privacy_mode2 = __esm({
  "../agent-host/dist/agentAdapter/local/privacy-mode.js"() {
    "use strict";

    init_privacy_mode_pb();
  }
});
function labelingAgentMode(conversationState) {
  const mode = conversationState?.mode;
  return mode === void 0 || mode === AgentMode.UNSPECIFIED ? "unspecified" : agentModeToString(mode);
}
var init_labeling_agent_mode = __esm({
  "../agent-host/dist/agentAdapter/local/labeling-agent-mode.js"() {
    "use strict";

    init_dist18();
    init_agent_pb();
  }
});
function buildRoutingConversation(action) {
  if (action.action.case !== "userMessageAction") {
    return [];
  }
  if (!isUserInitiatedAgentRequest(action)) {
    return [];
  }
  const text4 = action.action.value.userMessage?.text;
  if (text4 === void 0 || text4.trim().length === 0) {
    return [];
  }
  return [new RunInferenceRoutingMessage({
    role: RunInferenceRoutingRole.USER,
    text: text4
  })];
}
var init_local_routing_conversation = __esm({
  "../agent-host/dist/agentAdapter/local/local-routing-conversation.js"() {
    "use strict";

    init_dist33();
    init_inference_pb();
  }
});
function toolCallEventToWire(event) {
  return new RunInferenceToolCallEvent({
    toolCallId: event.toolCallId,
    toolIdentifier: event.toolIdentifier,
    startedAtMs: BigInt(Math.round(event.startedAtMs)),
    endedAtMs: BigInt(Math.round(event.endedAtMs)),
    success: event.success,
    errorClass: event.errorClass,
    errorClassification: event.errorClassification,
    resultChars: event.resultChars,
    resultImages: event.resultImages
  });
}
function toolCallEventsToWireBatches(events) {
  const batches = new Map();
  for (const event of events) {
    const batch = batches.get(event.invocationId);
    if (batch === void 0) {
      batches.set(event.invocationId, new RunInferenceToolCallBatch({
        invocationId: event.invocationId,
        toolCalls: [toolCallEventToWire(event)]
      }));
    } else {
      batch.toolCalls.push(toolCallEventToWire(event));
    }
  }
  return [...batches.values()];
}
function countToolCalls(batches) {
  return batches.reduce((count2, batch) => count2 + batch.toolCalls.length, 0);
}
function summarizationConfigFromWire(config2) {
  const model = config2?.model;
  if (config2 === void 0 || model === void 0) {
    return void 0;
  }
  return {
    model: wireToRequestedModel(model),
    isFallbackToMainModel: config2.isFallbackToMainModel,
    maxPromptChars: config2.maxPromptChars > 0 ? config2.maxPromptChars : void 0,
    backgroundProps: backgroundPropsFromWire(config2.background)
  };
}
function backgroundPropsFromWire(background) {
  if (background === void 0) {
    return void 0;
  }
  return {
    unusedTokensThresholdToStartBackgroundSummarization: background.unusedTokensThresholdToStart,
    unusedPercentTokensThresholdToStartBackgroundSummarization: background.unusedPercentTokensThresholdToStart,
    unusedTokensThresholdToPersistBackgroundSummarization: background.unusedTokensThresholdToPersist,
    unusedPercentTokensThresholdToPersistBackgroundSummarization: background.unusedPercentTokensThresholdToPersist,
    requireTriggerThresholdForMidLoopPersist: background.requireTriggerThresholdForMidLoopPersist,
    discardOnError: background.discardOnError
  };
}
function toRunInferenceRunRequest(options2) {
  return new RunInferenceRunRequest({
    conversationId: options2.conversationId,
    conversationGroupId: options2.conversationGroupId,
    requestedModel: requestedModelToWire(options2.requestedModel),
    routingConversation: Array.from(options2.routingConversation),
    agentMode: options2.agentMode,
    turnAgentMode: options2.turnAgentMode,
    subagentTypeName: options2.subagentTypeName || void 0,
    selectedSubagentModels: options2.selectedSubagentModels.map(requestedModelToWire),
    subagentModelOverrides: options2.subagentModelOverrides.map(subagentModelOverrideToWire),
    supportsLongReasoningReminder: true,
    supportsAgentLoopError: true,
    ...(options2.isSummarizeAction === true ? {
      isSummarizeAction: true
    } : {}),
    agentModule: options2.agentModule,
    previousRequestId: options2.previousRequestId,
    executePlan: executePlanToWire(options2.executePlan)
  });
}
function executePlanToWire(executePlan) {
  if (executePlan === void 0 || executePlan.planFileContent === void 0) {
    return void 0;
  }
  return new RunInferenceExecutePlan({
    planFileContent: executePlan.planFileContent,
    planFileUri: executePlan.planFileUri
  });
}
function subagentModelOverrideToWire(override) {
  const selection = override.selection;
  switch (selection.case) {
    case "model":
      return new RunInferenceSubagentModelOverride({
        subagentType: override.subagentType,
        selection: {
          case: "model",
          value: requestedModelToWire(selection.value)
        }
      });
    case "inherit":
    case "disabled":
      return new RunInferenceSubagentModelOverride({
        subagentType: override.subagentType,
        selection: {
          case: selection.case,
          value: selection.value
        }
      });
    default:
      return new RunInferenceSubagentModelOverride({
        subagentType: override.subagentType
      });
  }
}
function requestedModelToWire(model) {
  return new InferenceRequestedModel({
    modelId: model.modelId,
    maxMode: model.maxMode,
    parameters: model.parameters.map(parameter => ({
      id: parameter.id,
      value: parameter.value
    })),
    builtInModel: model.builtInModel
  });
}
function wireToRequestedModel(model) {
  return new RequestedModel({
    modelId: model.modelId,
    maxMode: model.maxMode,
    parameters: model.parameters.map(parameter => new RequestedModel_ModelParameterValue({
      id: parameter.id,
      value: parameter.value
    })),
    builtInModel: model.builtInModel
  });
}
function toConnectError(error3) {
  const connectError = new ConnectError(error3.message, error3.code);
  for (const detail of error3.details) {
    connectError.details.push({
      type: detail.type,
      value: detail.value
    });
  }
  return agentLoopErrorFromConnectError(connectError) ?? connectError;
}
function cancelInvocationMessage(invocationId) {
  return new RunInferenceClientMessage({
    message: {
      case: "cancelInvocation",
      value: new RunInferenceCancelInvocation({
        invocationId
      })
    }
  });
}
function sanitizeInvokeRequest(request3) {
  const sanitized = Object.assign(new InferenceStreamRequest(), request3);
  sanitized.requestedModel = void 0;
  sanitized.modelId = void 0;
  sanitized.conversationId = void 0;
  sanitized.conversationGroupId = void 0;
  sanitized.invocationId = void 0;
  sanitized.automationId = void 0;
  sanitized.inferenceReason = void 0;
  return sanitized;
}
async function openRunInferenceAttempt(client, options2) {
  if (options2.signal.aborted) {
    throw new ConnectError("Attempt already cancelled", Code.Canceled);
  }
  const abort = new AbortController();
  let outstandingAgentEventWrites = 0;
  let flushBeforeAbort;
  const abortAfterAgentEventFlush = reason => {
    if (outstandingAgentEventWrites === 0) {
      abort.abort(reason);
      return;
    }
    const flush = new AbortController();
    flushBeforeAbort = flush;
    void abortableDelay(AGENT_EVENT_FLUSH_ON_ABORT_MS, flush.signal).then(() => {
      if (flushBeforeAbort === flush) {
        flushBeforeAbort = void 0;
      }
      abort.abort(reason);
    });
  };
  const onAgentEventWriteSettled = () => {
    outstandingAgentEventWrites -= 1;
    if (outstandingAgentEventWrites === 0) {
      flushBeforeAbort?.abort();
    }
  };
  const heartbeatStop = new AbortController();
  const outbound = createWritableIterable2();
  const invocations = new Map();
  const pendingSubagentModelResolutions = new Map();
  const pendingToolCallBatches = [];
  const takePendingToolCallBatches = () => pendingToolCallBatches.splice(0);
  let toolCallEventMetricLogged = false;
  const incrementToolCallEventMetric = (count2, increment) => {
    if (count2 === 0) {
      return;
    }
    try {
      increment();
    } catch (error3) {
      if (toolCallEventMetricLogged) {
        return;
      }
      toolCallEventMetricLogged = true;
      logger146.debug(options2.ctx, "RunInference tool-call event metric failed; continuing", {
        attemptRequestId: options2.attemptRequestId,
        error: error3 instanceof Error ? error3.message : String(error3)
      });
    }
  };
  const dropToolCallEvents = (reason, count2) => incrementToolCallEventMetric(count2, () => toolCallEventsDropped.increment(options2.ctx, count2, {
    reason,
    loop: HEARTBEAT_METRIC_LOOP
  }));
  const recordToolCallEventsWritten = batches => {
    const count2 = countToolCalls(batches);
    incrementToolCallEventMetric(count2, () => toolCallEventsWritten.increment(options2.ctx, count2, {
      loop: HEARTBEAT_METRIC_LOOP
    }));
  };
  let attemptError;
  let readyResolve;
  let readyReject;
  const ready2 = new Promise((resolve31, reject2) => {
    readyResolve = resolve31;
    readyReject = reject2;
  });
  const {
    failThresholdMs,
    advisoryThresholdMs
  } = resolveStallDetectorTimeouts(options2.stallDetectorConfig, {
    isRunningInTest: options2.isRunningInTest
  });
  const watchdogCtx = options2.ctx.with(agentStreamMetadata, {
    requestId: options2.attemptRequestId,
    modelDetails: void 0
  });
  const stallDetector = new StallDetector(watchdogCtx, {
    thresholdMs: failThresholdMs,
    advisoryThresholdMs,
    heartbeatOnlyThresholdMs: 0,
    loop: "local_loop",
    onStall: () => {
      failEverything(new LocalLoopAttemptStalledError(`RunInference attempt stalled: no frames for ${failThresholdMs}ms`, failThresholdMs));
      abort.abort();
    }
  });
  let watchdogStopped = false;
  const stopWatchdog = () => {
    if (!watchdogStopped) {
      watchdogStopped = true;
      stallDetector[Symbol.dispose]();
    }
  };
  const failEverything = error3 => {
    if (attemptError !== void 0) {
      return;
    }
    attemptError = error3;
    stopWatchdog();
    heartbeatStop.abort();
    dropToolCallEvents("attempt_failed", countToolCalls(takePendingToolCallBatches()));
    readyReject?.(error3);
    readyReject = void 0;
    readyResolve = void 0;
    endOpenInvocations(error3);
  };
  const endOpenInvocations = error3 => {
    for (const queue of invocations.values()) {
      queue.end(error3);
    }
    invocations.clear();
    for (const pending of pendingSubagentModelResolutions.values()) {
      pending.reject(error3);
    }
    pendingSubagentModelResolutions.clear();
  };
  const cancelledInvocations = new Set();
  const cancelInvocation = invocationId => {
    if (cancelledInvocations.has(invocationId)) {
      return;
    }
    cancelledInvocations.add(invocationId);
    void outbound.write(cancelInvocationMessage(invocationId)).catch(() => {});
  };
  let callerReleasesAttempt = false;
  let acceptsAbortedFinish = false;
  const onAttemptAbort = () => {
    if (!callerReleasesAttempt || !acceptsAbortedFinish) {
      abortAfterAgentEventFlush(options2.signal.reason);
      return;
    }
    for (const invocationId of invocations.keys()) {
      cancelInvocation(invocationId);
    }
    endOpenInvocations(new ConnectError("RunInference attempt cancelled", Code.Canceled, void 0, void 0, options2.signal.reason));
  };
  options2.signal.addEventListener("abort", onAttemptAbort, {
    once: true
  });
  const releaseAttempt = () => {
    options2.signal.removeEventListener("abort", onAttemptAbort);
    stopWatchdog();
    heartbeatStop.abort();
    flushBeforeAbort?.abort();
    flushBeforeAbort = void 0;
    abort.abort();
  };
  let transportMode = "unknown";
  const responses = client.runInference(outbound, {
    signal: abort.signal,
    headers: {
      ...options2.requestHeaders,
      "x-request-id": options2.attemptRequestId,
      "x-original-request-id": options2.originalRequestId,
      ...buildLineageRequestHeaders(options2.lineage ?? {}),
      ...traceparentHeaders(options2.ctx)
    },
    onHeader: headers => {
      const servedOn = headers.get(AGENT_TRANSPORT_MODE_RESPONSE_HEADER) ?? void 0;
      if (servedOn !== void 0) {
        transportMode = servedOn;
        logger146.info(options2.ctx, "RunInference attempt opened", {
          attemptRequestId: options2.attemptRequestId,
          transportMode
        });
      }
      try {
        options2.onHeader?.(headers);
      } catch (error3) {
        logger146.warn(options2.ctx, "RunInference onHeader callback threw", {
          attemptRequestId: options2.attemptRequestId,
          error: error3 instanceof Error ? error3.stack ?? error3.message : String(error3)
        });
      }
    }
  });
  const readerDone = (async () => {
    try {
      for await (const message of responses) {
        const isHeartbeat = message.message.case === "heartbeat";
        if (isHeartbeat) {
          stallDetector.onServerSentHeartbeat();
        }
        stallDetector.reset("inbound_message", message.message.case ?? "unknown", !isHeartbeat);
        switch (message.message.case) {
          case "heartbeat":
            {
              break;
            }
          case "runReady":
            {
              readyResolve?.(message);
              readyResolve = void 0;
              readyReject = void 0;
              break;
            }
          case "invocationResponse":
            {
              const value = message.message.value;
              if (value.response !== void 0) {
                const part = value.response.response;
                if (part.case === "toolCallPart" && part.value.isComplete && part.value.callSignature !== void 0 && part.value.callSignature.length > 0) {
                  options2.onSignedToolCall?.({
                    toolCallId: part.value.toolCallId,
                    callSignature: part.value.callSignature
                  });
                }
                invocations.get(value.invocationId)?.push(value.response);
              }
              break;
            }
          case "invocationEnd":
            {
              const value = message.message.value;
              const queue = invocations.get(value.invocationId);
              invocations.delete(value.invocationId);
              queue?.end(value.error === void 0 ? void 0 : toConnectError(value.error));
              break;
            }
          case "subagentModelsResolved":
            {
              const value = message.message.value;
              const pending = pendingSubagentModelResolutions.get(value.resolutionId);
              pendingSubagentModelResolutions.delete(value.resolutionId);
              pending?.resolve(value);
              break;
            }
          case void 0:
            {
              break;
            }
        }
      }
      stallDetector.onStreamEnded();
      failEverything(new ConnectError("RunInference attempt ended", Code.Unavailable));
    } catch (error3) {
      failEverything(options2.signal.aborted ? new ConnectError("RunInference attempt cancelled", Code.Canceled, void 0, void 0, error3) : ConnectError.from(error3));
    }
  })();
  const writeOrFail = async message => {
    stallDetector.reset("outbound_write", message.message.case ?? "unknown");
    let writeWon;
    try {
      writeWon = await Promise.race([outbound.write(message).then(() => true), readerDone.then(() => false)]);
    } catch (error3) {
      throw attemptError ?? ConnectError.from(error3);
    }
    if (!writeWon) {
      throw attemptError ?? new ConnectError("RunInference attempt ended", Code.Unavailable);
    }
  };
  stallDetector.reset("outbound_write", "runRequest");
  void outbound.write(new RunInferenceClientMessage({
    message: {
      case: "runRequest",
      value: toRunInferenceRunRequest(options2)
    }
  })).catch(error3 => {
    failEverything(ConnectError.from(error3));
  });
  let readyMessage;
  try {
    readyMessage = await ready2;
  } catch (error3) {
    releaseAttempt();
    throw error3;
  }
  const runReady = readyMessage.message.case === "runReady" ? readyMessage.message.value : void 0;
  const resolvedModelWire = runReady?.resolvedModel;
  if (runReady === void 0 || resolvedModelWire === void 0) {
    releaseAttempt();
    throw new ConnectError("RunInference attempt did not produce a resolved model", Code.Internal);
  }
  let heartbeatMetricsFailureLogged = false;
  const recordHeartbeat = (outcome, gapMs) => {
    try {
      const tags = {
        transport_mode: transportMode,
        loop: HEARTBEAT_METRIC_LOOP
      };
      if (gapMs !== void 0) {
        clientHeartbeatGapMs.histogram(options2.ctx, gapMs, tags);
      }
      clientHeartbeatOutcomes.increment(options2.ctx, 1, {
        outcome,
        ...tags
      });
    } catch (error3) {
      if (heartbeatMetricsFailureLogged) {
        return;
      }
      heartbeatMetricsFailureLogged = true;
      logger146.debug(options2.ctx, "RunInference client heartbeat metrics failed; continuing", {
        attemptRequestId: options2.attemptRequestId,
        error: errorMessage(error3)
      });
    }
  };
  if (runReady.acceptsClientHeartbeat) {
    const heartbeatIntervalMs = options2.clientHeartbeatIntervalMs ?? CLIENT_HEARTBEAT_INTERVAL_MS;
    void (async () => {
      let lastHeartbeatSentAt = Date.now();
      while (!heartbeatStop.signal.aborted) {
        await abortableDelay(heartbeatIntervalMs, heartbeatStop.signal);
        if (heartbeatStop.signal.aborted) {
          return;
        }
        try {
          await outbound.write(new RunInferenceClientMessage({
            message: {
              case: "clientHeartbeat",
              value: new RunInferenceClientHeartbeat()
            }
          }));
        } catch (error3) {
          recordHeartbeat("write_failed");
          logger146.debug(options2.ctx, "RunInference client heartbeat write failed; stopping", {
            attemptRequestId: options2.attemptRequestId,
            error: errorMessage(error3)
          });
          return;
        }
        stallDetector.onClientSentHeartbeat();
        const sentAt = Date.now();
        recordHeartbeat("sent", sentAt - lastHeartbeatSentAt);
        lastHeartbeatSentAt = sentAt;
      }
    })();
  } else {
    recordHeartbeat("not_accepted");
    logger146.warn(options2.ctx, "RunInference server does not accept client heartbeats", {
      attemptRequestId: options2.attemptRequestId,
      transportMode
    });
  }
  let finished2 = false;
  let finishRunBatchesTaken = false;
  const finish = async outcome => {
    if (finished2) {
      return;
    }
    finished2 = true;
    const graceful = (async () => {
      for (const invocationId of Array.from(invocations.keys())) {
        await writeOrFail(cancelInvocationMessage(invocationId));
      }
      const toolCallBatches = takePendingToolCallBatches();
      finishRunBatchesTaken = true;
      try {
        await writeOrFail(new RunInferenceClientMessage({
          message: {
            case: "finishRun",
            value: new RunInferenceFinishRun({
              aborted: options2.signal.aborted && acceptsAbortedFinish,
              turnCompleted: outcome?.turnCompleted === true,
              toolCallBatches
            })
          }
        }));
      } catch (error3) {
        dropToolCallEvents("attempt_failed", countToolCalls(toolCallBatches));
        throw error3;
      }
      recordToolCallEventsWritten(toolCallBatches);
      outbound.close();
      await readerDone;
    })();
    try {
      await withTimeout(graceful, 5e3);
    } catch {} finally {
      releaseAttempt();
      finishRunBatchesTaken = true;
      dropToolCallEvents("attempt_failed", countToolCalls(takePendingToolCallBatches()));
    }
  };
  let firstConversationInvocationWritten = false;
  let pendingRunRequestLog;
  let runRequestLogSent = false;
  const writeRunRequestLog = build2 => {
    if (runRequestLogSent || finished2 || attemptError !== void 0) {
      return;
    }
    runRequestLogSent = true;
    let frame;
    try {
      frame = new RunInferenceClientMessage({
        message: {
          case: "runRequestLog",
          value: new RunInferenceRunRequestLog({
            agentRunRequest: toUint8Array(build2().toBinary())
          })
        }
      });
    } catch (error3) {
      logger146.warn(options2.ctx, "RunInference request log could not be built; skipping", {
        attemptRequestId: options2.attemptRequestId,
        error: errorMessage(error3)
      });
      return;
    }
    stallDetector.reset("outbound_write", "runRequestLog");
    void outbound.write(frame).catch(error3 => {
      logger146.debug(options2.ctx, "RunInference request log write failed; dropped", {
        attemptRequestId: options2.attemptRequestId,
        error: errorMessage(error3)
      });
    });
  };
  const reportAgentRunRequest = build2 => {
    if (!runReady.agentRunRequestLogRequested || runRequestLogSent) {
      return;
    }
    if (firstConversationInvocationWritten) {
      writeRunRequestLog(build2);
    } else {
      pendingRunRequestLog = build2;
    }
  };
  const onConversationInvocationWritten = () => {
    if (firstConversationInvocationWritten) {
      return;
    }
    firstConversationInvocationWritten = true;
    const pending = pendingRunRequestLog;
    pendingRunRequestLog = void 0;
    if (pending !== void 0) {
      writeRunRequestLog(pending);
    }
  };
  const createInvocationClient = purpose => ({
    stream: (request3, callOptions) => {
      const normalized = request3 instanceof InferenceStreamRequest ? request3 : new InferenceStreamRequest(request3);
      const invocationId = normalized.invocationId ?? crypto.randomUUID();
      const sanitized = sanitizeInvokeRequest(normalized);
      const queue = new InvocationFrameQueue();
      const signal = callOptions?.signal;
      const run = async function* () {
        if (attemptError !== void 0) {
          throw attemptError;
        }
        if (finished2) {
          throw new ConnectError("RunInference attempt already finished", Code.FailedPrecondition);
        }
        if (signal?.aborted) {
          throw new ConnectError("Invocation cancelled", Code.Canceled);
        }
        invocations.set(invocationId, queue);
        const cancelThisInvocation = () => cancelInvocation(invocationId);
        signal?.addEventListener("abort", cancelThisInvocation, {
          once: true
        });
        let sawTerminal = false;
        try {
          const toolCallBatches = takePendingToolCallBatches();
          options2.ctx.get(localLoopInvokeHeapRecorderKey)?.(options2.ctx, purpose);
          try {
            await writeOrFail(new RunInferenceClientMessage({
              message: {
                case: "invokeModel",
                value: new RunInferenceInvokeModel({
                  invocationId,
                  request: sanitized,
                  purpose,
                  toolCallBatches
                })
              }
            }));
          } catch (error3) {
            dropToolCallEvents("attempt_failed", countToolCalls(toolCallBatches));
            throw error3;
          }
          recordToolCallEventsWritten(toolCallBatches);
          if (purpose === RunInferenceInvocationPurpose.UNSPECIFIED) {
            onConversationInvocationWritten();
          }
          for await (const frame of queue) {
            yield frame;
          }
          sawTerminal = true;
        } finally {
          signal?.removeEventListener("abort", cancelThisInvocation);
          if (!sawTerminal && invocations.get(invocationId) === queue) {
            invocations.delete(invocationId);
            cancelInvocation(invocationId);
          }
        }
      };
      return run();
    }
  });
  const summarizationConfig = summarizationConfigFromWire(runReady.summarization);
  const resolveCustomSubagentModels = async requestedModels => {
    if (attemptError !== void 0) {
      throw attemptError;
    }
    if (finished2) {
      throw new ConnectError("RunInference attempt already finished", Code.FailedPrecondition);
    }
    const resolutionId = crypto.randomUUID();
    const reply = new Promise((resolve31, reject2) => {
      pendingSubagentModelResolutions.set(resolutionId, {
        resolve: resolve31,
        reject: reject2
      });
    });
    const frame = new RunInferenceClientMessage({
      message: {
        case: "resolveSubagentModels",
        value: new RunInferenceResolveSubagentModels({
          resolutionId,
          requestedModels: [...requestedModels]
        })
      }
    });
    try {
      const [, resolved] = await Promise.all([writeOrFail(frame), reply]);
      return new Map(resolved.models.map(entry => [entry.requested, entry.resolvedSlug === void 0 || entry.resolvedSlug === "" ? void 0 : entry.resolvedSlug]));
    } catch (error3) {
      pendingSubagentModelResolutions.delete(resolutionId);
      throw error3;
    }
  };
  const acceptsAgentEvents = runReady.acceptsAgentEvents;
  let agentEventsNotAcceptedLogged = false;
  let agentEventMetricsFailureLogged = false;
  const recordAgentEventFrame = outcome => {
    try {
      agentEventFrameOutcomes.increment(options2.ctx, 1, {
        outcome,
        transport_mode: transportMode,
        loop: HEARTBEAT_METRIC_LOOP
      });
    } catch (error3) {
      if (agentEventMetricsFailureLogged) {
        return;
      }
      agentEventMetricsFailureLogged = true;
      logger146.debug(options2.ctx, "RunInference agent event metrics failed; continuing", {
        attemptRequestId: options2.attemptRequestId,
        error: errorMessage(error3)
      });
    }
  };
  const agentEvents = {
    emit: (methodName, optionsJson, clientReportedAtMs) => {
      if (!acceptsAgentEvents) {
        recordAgentEventFrame("not_accepted");
        if (!agentEventsNotAcceptedLogged) {
          agentEventsNotAcceptedLogged = true;
          logger146.warn(options2.ctx, "RunInference server does not accept agent events", {
            attemptRequestId: options2.attemptRequestId,
            transportMode
          });
        }
        return false;
      }
      if (finished2 || attemptError !== void 0) {
        recordAgentEventFrame("write_failed");
        return false;
      }
      outstandingAgentEventWrites += 1;
      void outbound.write(new RunInferenceClientMessage({
        message: {
          case: "agentEvent",
          value: new RunInferenceAgentEvent({
            methodName,
            optionsJson,
            clientReportedAtMs: BigInt(clientReportedAtMs)
          })
        }
      })).then(() => recordAgentEventFrame("written"), () => recordAgentEventFrame("write_failed")).finally(onAgentEventWriteSettled);
      return true;
    }
  };
  callerReleasesAttempt = true;
  acceptsAbortedFinish = runReady.acceptsAbortedFinish;
  return {
    resolvedModel: wireToRequestedModel(resolvedModelWire),
    supportsSelfSummary: runReady.supportsSelfSummary,
    routedModelDisplayName: runReady.routedModelDisplayName,
    promptModelMetadata: runReady.promptModelMetadata,
    summarization: summarizationConfig === void 0 ? void 0 : {
      ...summarizationConfig,
      inferenceClient: createInvocationClient(RunInferenceInvocationPurpose.CONTEXT_SUMMARIZATION)
    },
    nonFileRules: runReady.nonFileRules,
    metricLabels: runReady.metricLabels,
    inferenceClient: createInvocationClient(RunInferenceInvocationPurpose.UNSPECIFIED),
    recordToolCallEvents: events => {
      if (events.length === 0) {
        return;
      }
      if (!runReady.acceptsToolCallEvents) {
        dropToolCallEvents("not_accepted", events.length);
        return;
      }
      if (finishRunBatchesTaken) {
        dropToolCallEvents("after_finish", events.length);
        return;
      }
      if (attemptError !== void 0) {
        dropToolCallEvents("attempt_failed", events.length);
        return;
      }
      pendingToolCallBatches.push(...toolCallEventsToWireBatches(events));
    },
    agentRunRequestLogRequested: runReady.agentRunRequestLogRequested,
    kvBlobTelemetryEnabled: runReady.kvBlobTelemetryEnabled,
    reportAgentRunRequest,
    agentEvents,
    acceptsAgentEvents,
    resolveCustomSubagentModels: runReady.acceptsSubagentModelResolution ? resolveCustomSubagentModels : void 0,
    finish
  };
}
var logger146, CLIENT_HEARTBEAT_INTERVAL_MS, clientHeartbeatOutcomes, agentEventFrameOutcomes, clientHeartbeatGapMs, HEARTBEAT_METRIC_LOOP, toolCallEventsDropped, toolCallEventsWritten, AGENT_EVENT_FLUSH_ON_ABORT_MS, InvocationFrameQueue;
var init_run_inference_session = __esm({
  "../agent-host/dist/agentAdapter/local/run-inference-session.js"() {
    "use strict";

    init_dist33();
    init_dist9();
    init_dist5();
    init_dist2();
    init_dist();
    init_dist4();
    init_requested_model_pb();
    init_inference_pb();
    init_dist3();
    init_esm3();
    init_protocol();
    init_error_message();
    init_local_loop_attempt_stall_error();
    init_local_loop_memory_telemetry();
    init_local_loop_turn_telemetry();
    logger146 = createLogger("@anysphere/agent-host:run-inference-session");
    CLIENT_HEARTBEAT_INTERVAL_MS = 5e3;
    clientHeartbeatOutcomes = createCounter("agent_client.run_inference.client_heartbeat", {
      description: "Client heartbeat frames on the RunInference request stream, by outcome",
      labelNames: ["outcome", "transport_mode", "loop"]
    });
    agentEventFrameOutcomes = createCounter("agent_client.run_inference.agent_event", {
      description: "RunInference agent_event frames by outcome: written to the attempt stream, dropped because the server does not accept them, or dropped on a closed stream",
      labelNames: ["outcome", "transport_mode", "loop"]
    });
    clientHeartbeatGapMs = createHistogram("agent_client.run_inference.client_heartbeat.gap_ms", {
      description: "Observed gap between consecutive client heartbeat sends on one attempt",
      labelNames: ["transport_mode", "loop"]
    });
    HEARTBEAT_METRIC_LOOP = "local_loop";
    toolCallEventsDropped = createCounter("agent_client.run_inference.tool_call_events_dropped", {
      description: "Tool-call events a RunInference attempt could not attach to a client frame",
      labelNames: ["reason", "loop"]
    });
    toolCallEventsWritten = createCounter("agent_client.run_inference.tool_call_events_written", {
      description: "Tool-call events written to the RunInference request stream on an invoke_model or finish_run frame",
      labelNames: ["loop"]
    });
    AGENT_EVENT_FLUSH_ON_ABORT_MS = 250;
    InvocationFrameQueue = class {
      constructor() {
        this.frames = [];
      }
      push(frame) {
        if (this.terminal !== void 0) {
          return;
        }
        this.frames.push(frame);
        this.wake?.();
      }
      end(error3) {
        if (this.terminal !== void 0) {
          return;
        }
        this.terminal = {
          error: error3
        };
        this.wake?.();
      }
      async *[Symbol.asyncIterator]() {
        for (;;) {
          while (this.frames.length > 0) {
            const backlog = this.frames;
            this.frames = [];
            yield* backlog;
          }
          if (this.terminal !== void 0) {
            if (this.terminal.error !== void 0) {
              throw this.terminal.error;
            }
            return;
          }
          await new Promise(resolve31 => {
            this.wake = resolve31;
          });
          this.wake = void 0;
        }
      }
    };
  }
});