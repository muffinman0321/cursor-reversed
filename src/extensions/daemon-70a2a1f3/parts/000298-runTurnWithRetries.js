async function runTurnWithRetries(input) {
  const {
    ctx,
    checkpointHandler,
    runOptions,
    requestId,
    hooks,
    cancellation
  } = input;
  const originalRequestId = input.originalRequestId ?? requestId;
  let previousEndlessRetryDelayMs = BASE_DELAY_MS;
  const runBackoff = async (attempt2, signal, endlessRetries, decision) => {
    if (!endlessRetries) {
      previousEndlessRetryDelayMs = BASE_DELAY_MS;
    }
    if (input.backoff !== void 0) {
      await input.backoff(attempt2, signal, decision.retryAfterMs);
      return;
    }
    const computedDelayMs = endlessRetries ? getEndlessRetryDelay(previousEndlessRetryDelayMs, runOptions.fixedRetryDelayMs) : getFiniteRetryDelay(attempt2, runOptions.isRunningInTest, runOptions.fixedRetryDelayMs);
    const delayMs = applyRetryAfterFloor(computedDelayMs, decision.retryAfterMs);
    if (delayMs !== computedDelayMs && input.logging) {
      logger13.info(ctx, `[${input.logging.tag}] Waiting for Retry-After`, {
        attempt: attempt2,
        retryAfterMs: decision.retryAfterMs,
        computedDelayMs,
        selectedDelayMs: delayMs,
        endlessRetries
      });
    }
    if (endlessRetries) {
      previousEndlessRetryDelayMs = computedDelayMs;
      if (input.logging) {
        logger13.info(ctx, `[${input.logging.tag}] Endless retry delay selected`, {
          selectedDelayMs: delayMs,
          attempt: attempt2,
          retryCategory: decision.countAsServerError ? "server" : "transport",
          endlessRetries
        });
      }
    }
    await waitForRetryDelay(delayMs, signal);
  };
  let state = input.state;
  let action = input.action;
  let attempt = 0;
  let currentRequestId = requestId;
  let serverErrorRetries = 0;
  let transportErrorRetries = 0;
  let checkpointForRetry;
  let checkpointResumeEligibility;
  let reconnectingNotified = false;
  let noProgressResumeFailures = 0;
  let stallRetryStartedAtMs;
  let attemptSawApplicationProgress = false;
  const notifyConnectedIfReconnecting = () => {
    if (reconnectingNotified) {
      runOptions.onConnectionStateChange?.({
        state: "connected"
      });
      reconnectingNotified = false;
    }
  };
  const notifyApplicationProgress = () => {
    attemptSawApplicationProgress = true;
    notifyConnectedIfReconnecting();
  };
  const createAttemptCheckpointHandler = handlerAttempt => ({
    handleCheckpoint: async (checkpointCtx, checkpoint, metadata) => {
      if (handlerAttempt === attempt) {
        attemptSawApplicationProgress = true;
      }
      await checkpointHandler.handleCheckpoint(checkpointCtx, checkpoint, metadata);
      if (handlerAttempt !== attempt) {
        return;
      }
      checkpointForRetry = checkpoint;
      checkpointResumeEligibility = metadata?.resumeEligibility ?? "eligible";
      notifyConnectedIfReconnecting();
    },
    getLatestCheckpoint: () => checkpointHandler.getLatestCheckpoint()
  });
  for (;;) {
    if (ctx.canceled) {
      throw cancellation.toCancelledError(void 0, currentRequestId);
    }
    checkpointForRetry = void 0;
    checkpointResumeEligibility = void 0;
    attemptSawApplicationProgress = false;
    hooks.beginAttempt?.({
      attempt,
      originalRequestId
    });
    if (attempt > 0) {
      currentRequestId = freshUuid();
      await runOptions.onRetryStarting?.(attempt, {
        actionCase: action.action.case,
        conversationState: state,
        isResume: action.action.case === "resumeAction",
        attemptRequestId: currentRequestId
      });
      if (input.logging) {
        logger13.info(ctx, `[${input.logging.tag}] Retrying attempt ${attempt}`, {
          attempt,
          actionCase: action.action.case,
          requestId: currentRequestId,
          originalRequestId
        });
      }
      if (action.action.case === "resumeAction") {
        await runOptions.onRetryResuming?.({
          checkpointState: state,
          nextAttempt: attempt,
          reason: "resume_action"
        });
        if (input.logging) {
          logger13.info(ctx, `[${input.logging.tag}] Resuming from checkpoint`, {
            nextAttempt: attempt,
            reason: "resume_action"
          });
        }
      }
    } else {
      if (input.logging) {
        logger13.info(ctx, `[${input.logging.tag}] Initial request`, {
          attempt,
          actionCase: action.action.case,
          requestId: currentRequestId
        });
      }
      if (input.notifyInitialResume === true && action.action.case === "resumeAction") {
        await runOptions.onRetryResuming?.({
          checkpointState: state,
          nextAttempt: attempt,
          reason: "resume_action"
        });
        if (input.logging) {
          logger13.info(ctx, `[${input.logging.tag}] Resuming from checkpoint`, {
            nextAttempt: attempt,
            reason: "resume_action"
          });
        }
      }
    }
    if (ctx.canceled) {
      throw cancellation.toCancelledError(void 0, currentRequestId);
    }
    try {
      await hooks.runAttempt({
        state,
        action,
        checkpointHandler: createAttemptCheckpointHandler(attempt),
        attempt,
        attemptRequestId: currentRequestId,
        notifyConnected: notifyConnectedIfReconnecting,
        notifyApplicationProgress
      });
      notifyConnectedIfReconnecting();
      if (input.logging) {
        logger13.info(ctx, `[${input.logging.tag}] Request successful`, {
          attempt,
          actionCase: action.action.case,
          requestId: currentRequestId,
          originalRequestId
        });
      }
      return;
    } catch (error3) {
      if (cancellation.shortCircuit?.(error3) === true) {
        throw cancellation.toCancelledError(error3, currentRequestId);
      }
      const endlessRetries = runOptions.endlessRetries?.() === true;
      const nowMs = input.nowMs?.() ?? Date.now();
      const stallRetryElapsedMs = stallRetryStartedAtMs === void 0 ? void 0 : nowMs - stallRetryStartedAtMs;
      let decision = hooks.classify(error3, {
        attempt,
        attemptRequestId: currentRequestId,
        originalRequestId,
        serverErrorRetries,
        transportErrorRetries,
        stallRetryElapsedMs,
        endlessRetries
      });
      if (decision.action === "retry") {
        if (checkpointForRetry !== void 0) {
          noProgressResumeFailures = 0;
        } else if (action.action.case === "resumeAction" && attemptSawApplicationProgress) {
          noProgressResumeFailures++;
          if (noProgressResumeFailures >= MAX_NO_PROGRESS_RESUME_FAILURES) {
            if (input.logging) {
              logger13.warn(ctx, `[${input.logging.tag}] Resume attempts are streaming but not producing checkpoints; stopping automatic resume`, {
                noProgressResumeFailures,
                attempt,
                requestId: currentRequestId,
                originalRequestId,
                errorName: error3 instanceof Error ? error3.name : typeof error3
              });
            }
            decision = {
              action: "throw",
              error: new RetriableError("Agent turn stopped after repeated resume attempts made no progress", {
                cause: error3 instanceof Error ? error3 : void 0,
                requestId: currentRequestId,
                displayInfo: {
                  title: "Agent stopped retrying",
                  detail: "The connection was interrupted repeatedly without saving progress, so the agent stopped to avoid repeating the same work. Retry to continue from the last saved state.",
                  isRetryable: true
                }
              }),
              transportFailureKind: decision.transportFailureKind
            };
          }
        }
      }
      const failureTags = {
        ...(decision.transportFailureKind === void 0 ? {} : {
          transportFailureKind: decision.transportFailureKind
        }),
        ...(input.loop === void 0 ? {} : {
          loop: input.loop
        })
      };
      const failureReading = input.logging?.diagnostics?.(error3);
      if (input.logging) {
        const decisionStr = decision.action === "retry" ? `RETRY (countAsServerError=${decision.countAsServerError}, countAsTransportError=${decision.countAsTransportError})` : `THROW ${decision.error.kind}`;
        logger13.warn(ctx, `[AGENT_ERROR_DIAGNOSTICS] requestId=${currentRequestId} originalRequestId=${originalRequestId} decision=${decisionStr}`, {
          decision: decisionStr,
          willRetry: decision.action === "retry",
          enableAgentRetries: runOptions.enableAgentRetries ?? false,
          endlessRetries,
          isRunningInTest: runOptions.isRunningInTest ?? false,
          serverErrorRetries,
          transportErrorRetries,
          attempt,
          requestId: currentRequestId,
          originalRequestId,
          ...failureTags,
          ...failureReading
        });
      }
      if (decision.action === "throw") {
        if (attempt === 0) {
          const base = {
            attempt: 0,
            actionCase: action.action.case,
            error: decision.error,
            requestId: currentRequestId,
            originalRequestId,
            enableAgentRetries: runOptions.enableAgentRetries === true,
            endlessRetries,
            stallAborted: false,
            abortSources: []
          };
          try {
            await runOptions.onErrorNotRetried?.(hooks.buildNonRetriedErrorInfo?.(base) ?? base);
          } catch (callbackError) {
            if (input.logging) {
              logger13.warn(ctx, `[${input.logging.tag}] onErrorNotRetried callback failed`, {
                error: String(callbackError),
                requestId: currentRequestId,
                originalRequestId
              });
            }
          }
        }
        if (input.logging) {
          logger13.warn(ctx, `[${input.logging.tag}] Error not retryable`, {
            ...failureTags,
            ...failureReading,
            attempt,
            actionCase: action.action.case,
            requestId: currentRequestId,
            originalRequestId,
            errorName: decision.error.name,
            ...(input.logging.includeErrorObjects === true ? {
              error: decision.error
            } : {}),
            serverErrorRetries,
            transportErrorRetries
          });
        }
        throw decision.error;
      }
      const nextAttempt = attempt + 1;
      if (checkpointResumeEligibility === "ineligible_terminal_turn") {
        if (input.logging) {
          logger13.warn(ctx, `[${input.logging.tag}] Terminal checkpoint received before retryable error; completing without automatic resume`, {
            errorName: error3 instanceof Error ? error3.name : typeof error3,
            errorMessage: error3 instanceof Error ? error3.message : String(error3)
          });
        }
        return;
      }
      runOptions.onConnectionStateChange?.({
        state: "reconnecting",
        attempt: nextAttempt,
        trigger: {
          ...failureTags,
          ...(hooks.reconnectTrigger?.(error3, decision, {
            originalRequestId,
            failedAttemptRequestId: currentRequestId,
            nextAttempt
          }) ?? {
            originatingRequestId: originalRequestId,
            attemptRequestId: currentRequestId
          })
        }
      });
      reconnectingNotified = true;
      if (decision.countAsServerError) {
        serverErrorRetries++;
      }
      if (decision.countAsTransportError) {
        transportErrorRetries++;
      }
      if (decision.stall === true) {
        stallRetryStartedAtMs ??= nowMs;
      } else {
        stallRetryStartedAtMs = void 0;
      }
      attempt = nextAttempt;
      if (checkpointForRetry !== void 0) {
        state = checkpointForRetry;
        action = new ConversationAction({
          action: {
            case: "resumeAction",
            value: new ResumeAction()
          }
        });
      }
      hooks.onRetryCommitted?.();
      await runBackoff(attempt, ctx.signal, endlessRetries, decision);
    }
  }
}
var logger13, BASE_DELAY_MS, BASE_DELAY_MS_IN_TEST, MAX_FINITE_RETRY_DELAY_MS, MAX_ENDLESS_RETRY_DELAY_MS, MAX_NO_PROGRESS_RESUME_FAILURES, MODEL_OUTPUT_UPDATE_CASES;
var init_turn_runner = __esm({
  "../agent-client/dist/turn-runner.js"() {
    "use strict";

    init_dist();
    init_dist3();
    init_agent_pb();
    init_errors2();
    logger13 = createLogger("@anysphere/agent-client:turn-runner");
    BASE_DELAY_MS = 1e3;
    BASE_DELAY_MS_IN_TEST = 100;
    MAX_FINITE_RETRY_DELAY_MS = 6e4;
    MAX_ENDLESS_RETRY_DELAY_MS = 5 * 60 * 1e3;
    MAX_NO_PROGRESS_RESUME_FAILURES = 2;
    MODEL_OUTPUT_UPDATE_CASES = new Set(["textDelta", "thinkingDelta", "thinkingCompleted", "partialToolCall", "toolCallDelta", "toolCallStarted", "toolCallCompleted", "tokenDelta"]);
  }
});
async function prepareRequestContextForSend({
  ctx,
  action,
  resources,
  blobStore,
  options: options2,
  source,
  transportMode,
  notifyBytes
}) {
  try {
    const prepared = await prepareRequestContextBlob({
      ctx,
      action,
      resources,
      blobStore,
      mode: transportMode ?? options2.requestContextBlobTransportMode ?? "legacy",
      maxBlobBytes: options2.requestContextBlobMaxBytes ?? REQUEST_CONTEXT_BLOB_HARD_MAX_BYTES,
      maxInlineDynamicBytes: options2.requestContextDynamicInlineMaxBytes ?? REQUEST_CONTEXT_DYNAMIC_INLINE_MAX_BYTES,
      notesSessionId: options2.conversationId
    });
    if (notifyBytes === true) {
      const snapshot = requestContextByteSnapshotFromPrepared({
        prepared,
        parts: action.requestContextParts
      });
      if (snapshot !== void 0) {
        options2.onRequestContextBytes?.(snapshot);
      }
    }
  } catch (error3) {
    action.requestContextParts = void 0;
    requestContextBlobLogger.warn(ctx, "Failed to prepare request context blob; using legacy fallback", {
      actionCase: action.action.case,
      errorName: error3 instanceof Error ? error3.name : typeof error3,
      source
    });
  }
}
function splitStream(ctx, stream3, detector, onFirstMessage, signal, parentSignal, onFirstNonHeartbeatMessage, onTtftBreakdown) {
  const interactionStream = createWritableIterable2();
  const execStream = createWritableIterable2();
  const checkpointStream = createWritableIterable2();
  const kvStream = createWritableIterable2();
  let firstMessageFired = false;
  let firstNonHeartbeatFired = false;
  async function run() {
    let sawTurnEnded = false;
    let sawCheckpointAfterTurnEnded = false;
    let streamError;
    let finalError;
    try {
      for await (const message of stream3) {
        if (message.ttftBreakdown !== void 0) {
          const breakdown = message.ttftBreakdown;
          try {
            onTtftBreakdown?.({
              serverFirstTokenMs: breakdown.serverFirstTokenMs,
              preStreamSetupMs: breakdown.preStreamSetupMs,
              waitForFirstEventMs: breakdown.waitForFirstEventMs,
              providerTtftMs: breakdown.providerTtftMs,
              slowPoolWaitMs: breakdown.slowPoolWaitMs,
              ...(breakdown.clientPrepMs === void 0 ? {} : {
                clientPrepMs: breakdown.clientPrepMs
              }),
              clock: breakdown.clientClock ? "client" : "server"
            });
          } catch (e) {
            retryLogger.warn(ctx, `onTtftBreakdown callback failed`, {
              error: String(e)
            });
          }
        }
        const isHeartbeat = message.message.case === "interactionUpdate" && message.message.value.message.case === "heartbeat";
        if (!firstMessageFired) {
          firstMessageFired = true;
          onFirstMessage(isHeartbeat);
        }
        if (isHeartbeat) {
          detector.onServerSentHeartbeat();
          detector.reset("inbound_message", "heartbeat");
        } else {
          if (!firstNonHeartbeatFired) {
            firstNonHeartbeatFired = true;
            try {
              onFirstNonHeartbeatMessage?.();
            } catch (e) {
              retryLogger.warn(ctx, `onFirstNonHeartbeatMessage callback failed`, {
                error: String(e)
              });
            }
          }
          detector.reset("inbound_message", getMessageTypeLabelForStallDetector(message));
        }
        if (message.message.case === "interactionUpdate" && message.message.value.message.case === "turnEnded") {
          sawTurnEnded = true;
        }
        if (message.message.case === "interactionUpdate" || message.message.case === "interactionQuery") {
          await interactionStream.write(message.message).catch(() => {});
        }
        if (message.message.case === "execServerMessage" || message.message.case === "execServerControlMessage") {
          await execStream.write(message.message.value);
        }
        if (message.message.case === "conversationCheckpointUpdate") {
          const resumeEligibility = sawTurnEnded ? "ineligible_terminal_turn" : "eligible";
          if (resumeEligibility === "ineligible_terminal_turn") {
            sawCheckpointAfterTurnEnded = true;
          }
          await checkpointStream.write({
            checkpoint: message.message.value,
            metadata: {
              resumeEligibility
            }
          });
        }
        if (message.message.case === "kvServerMessage") {
          await kvStream.write(message.message.value);
        }
      }
      detector.onStreamEnded();
    } catch (error3) {
      streamError = error3;
    } finally {
      finalError = streamError;
      const postTerminalTransportClose = sawTurnEnded && sawCheckpointAfterTurnEnded && streamError !== void 0 && !signal?.aborted && !parentSignal?.aborted && isRetriableTransportError(streamError);
      if (postTerminalTransportClose) {
        retryLogger.debug(ctx, "Ignoring transport close after terminal agent stream", {
          caughtError: streamError instanceof Error ? `${streamError.name}: ${streamError.message}` : String(streamError)
        });
        detector.onStreamEnded();
        finalError = void 0;
      }
      const droppedStreamWithoutAbort = !sawTurnEnded && !signal?.aborted && !parentSignal?.aborted;
      if (droppedStreamWithoutAbort) {
        const droppedStreamMsg = "Stream ended without turnEnded \u2014 connection likely dropped mid-stream";
        if (streamError === void 0) {
          retryLogger.warn(ctx, droppedStreamMsg);
          finalError = new RetriableError(droppedStreamMsg, {
            isTransport: true
          });
        } else {
          if (streamError instanceof Error && streamError.message === "[aborted] aborted") {
            retryLogger.warn(ctx, `${droppedStreamMsg}; retrying caught [aborted] aborted error`);
            finalError = new RetriableError(droppedStreamMsg, {
              cause: streamError,
              isTransport: true
            });
          } else {
            retryLogger.warn(ctx, `${droppedStreamMsg}; caught non-retriable stream error, rethrowing as-is`, {
              caughtError: streamError instanceof Error ? `${streamError.name}: ${streamError.message}` : String(streamError)
            });
          }
        }
      } else if (!sawTurnEnded && !signal?.aborted) {
        const msg = `Stream ended without turnEnded, abort signals: signal.aborted=${signal?.aborted}, parentSignal.aborted=${parentSignal?.aborted}; firstMessageFired=${firstMessageFired}`;
        retryLogger.warn(ctx, msg);
      }
      interactionStream.close();
      execStream.close();
      checkpointStream.close();
      kvStream.close();
    }
    if (finalError !== void 0) {
      throw finalError;
    }
  }
  return {
    interactionStream,
    execStream,
    checkpointStream,
    kvStream,
    done: run()
  };
}
async function handleShellStream(ctx, shellStream, interactionListener) {
  for await (const message of shellStream) {
    switch (message.event.case) {
      case "stdout":
        await interactionListener.sendUpdate(ctx, Updates.shellOutputDelta({
          case: "stdout",
          value: new ShellStreamStdout({
            data: message.event.value.data
          })
        }));
        break;
      case "stderr":
        await interactionListener.sendUpdate(ctx, Updates.shellOutputDelta({
          case: "stderr",
          value: new ShellStreamStderr({
            data: message.event.value.data
          })
        }));
        break;
      case "exit":
        await interactionListener.sendUpdate(ctx, Updates.shellOutputDelta({
          case: "exit",
          value: new ShellStreamExit({
            code: message.event.value.code,
            aborted: message.event.value.aborted
          })
        }));
        break;
    }
  }
}
function createGuardedListener(listener, attemptGen, getCurrentGeneration) {
  return {
    sendUpdate: async (ctx, update) => {
      if (attemptGen !== getCurrentGeneration()) {
        if (update.message?.case === "toolCallCompleted") {
          retryLogger.warn(ctx, "nal.await_stall.stale_completion_dropped", {
            attemptGen,
            currentGen: getCurrentGeneration()
          });
        }
        return;
      }
      return listener.sendUpdate(ctx, update);
    },
    query: async (ctx, query) => {
      if (attemptGen !== getCurrentGeneration()) {
        throw new CancelledError("Stale query from previous attempt");
      }
      return listener.query(ctx, query);
    },
    enqueuePostTurnEndedWork: listener.enqueuePostTurnEndedWork ? work => listener.enqueuePostTurnEndedWork(work) : void 0,
    flushPostTurnEndedWork: listener.flushPostTurnEndedWork ? ctx => listener.flushPostTurnEndedWork(ctx) : void 0
  };
}
function getErrorCause(error3) {
  if (error3 === null || typeof error3 !== "object" || !("cause" in error3)) {
    return void 0;
  }
  return error3.cause;
}
function getErrorCode(error3) {
  if (error3 === null || typeof error3 !== "object" || !("code" in error3)) {
    return void 0;
  }
  const code = error3.code;
  return typeof code === "string" || typeof code === "number" ? code : void 0;
}
function getErrorName(error3) {
  return error3 instanceof Error ? error3.name : void 0;
}
function getConnectErrorDiagnostics(error3) {
  const base = {
    errorName: getErrorName(error3)
  };
  const connectError = underlyingConnectError(error3);
  if (connectError === void 0) {
    return base;
  }
  const cause = getErrorCause(connectError);
  const causeCode = getErrorCode(cause);
  const causeName = getErrorName(cause);
  return {
    ...base,
    underlyingConnectError: {
      code: connectError.code,
      codeName: Code[connectError.code],
      cause: causeCode !== void 0 || causeName !== void 0 ? {
        code: causeCode,
        name: causeName
      } : void 0
    }
  };
}
var __addDisposableResource7, __disposeResources7, agentStreamMetadata, abortLogger, retryLogger, requestContextBlobLogger, parseAbortReasonInfo, getMessageTypeLabelForStallDetector, AgentConnectClient;