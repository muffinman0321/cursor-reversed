var init_agentWebSocketRunFrames = __esm({
  "../cursor-network/dist/transport/agentWebSocketRunFrames.js"() {
    "use strict";

    init_agent_websocket();
    init_agent_websocket_pb();
    init_esm3();
    AgentWebSocketDeliveryAmbiguousError = class extends Error {
      constructor(message, options2) {
        super(message);
        Object.defineProperty(this, "message", {
          configurable: true,
          enumerable: true,
          writable: true,
          value: message
        });
        if (options2 !== void 0 && "cause" in options2) {
          Object.defineProperty(this, "cause", {
            configurable: true,
            writable: true,
            value: options2.cause
          });
        }
        this.agentWebSocketDiagnostics = options2?.diagnostics;
        this.name = "AgentWebSocketDeliveryAmbiguousError";
      }
    };
    SequenceValidator = class {
      constructor() {
        this.next = BigInt(0);
      }
      accept(sequence) {
        if (sequence !== this.next) {
          throw new Error(`Agent WebSocket sequence ${sequence} arrived out of order`);
        }
        this.next += BigInt(1);
      }
    };
    BoundedFrameQueue = class {
      constructor(maxBufferedBytes, onReturn) {
        this.maxBufferedBytes = maxBufferedBytes;
        this.onReturn = onReturn;
        this.values = [];
        this.readers = [];
        this.bufferedBytes = 0;
      }
      push(value, bytes) {
        if (this.terminal !== void 0) {
          return true;
        }
        const reader = this.readers.shift();
        if (reader !== void 0) {
          reader.resolve({
            done: false,
            value
          });
          return true;
        }
        if (this.bufferedBytes + bytes > this.maxBufferedBytes) {
          return false;
        }
        this.bufferedBytes += bytes;
        this.values.push({
          value,
          bytes
        });
        return true;
      }
      end() {
        this.settle(void 0);
      }
      error(error3) {
        this.settle(error3);
      }
      settle(error3) {
        if (this.terminal !== void 0) {
          return;
        }
        this.terminal = {
          error: error3
        };
        if (error3 !== void 0) {
          this.values.length = 0;
          this.bufferedBytes = 0;
        }
        for (const reader of this.readers.splice(0)) {
          if (error3 === void 0) {
            reader.resolve({
              done: true,
              value: void 0
            });
          } else {
            reader.reject(error3);
          }
        }
      }
      [Symbol.asyncIterator]() {
        return {
          next: () => {
            const buffered = this.values.shift();
            if (buffered !== void 0) {
              this.bufferedBytes -= buffered.bytes;
              return Promise.resolve({
                done: false,
                value: buffered.value
              });
            }
            const terminal = this.terminal;
            if (terminal !== void 0) {
              return terminal.error === void 0 ? Promise.resolve({
                done: true,
                value: void 0
              }) : Promise.reject(terminal.error);
            }
            return new Promise((resolve31, reject2) => {
              this.readers.push({
                resolve: resolve31,
                reject: reject2
              });
            });
          },
          return: async () => {
            await this.onReturn();
            return {
              done: true,
              value: void 0
            };
          }
        };
      }
    };
  }
});
function closeReasonForDiagnostics(reason) {
  if (reason === void 0 || reason.byteLength === 0) {
    return "none";
  }
  const boundedReason = reason.subarray(0, 128).toString("utf8");
  if (SAFE_AGENT_WEBSOCKET_CLOSE_REASONS.has(boundedReason)) {
    return boundedReason;
  }
  return `redacted:${reason.byteLength}`;
}
function closeCodeCategory2(code) {
  if (code === void 0) {
    return "unknown";
  }
  const standardCategories = {
    1e3: "normal",
    1001: "going-away",
    1002: "protocol-error",
    1003: "unsupported-data",
    1005: "no-status",
    1006: "abnormal",
    1007: "invalid-payload",
    1008: "policy-violation",
    1009: "message-too-big",
    1010: "extension-required",
    1011: "internal-error",
    1012: "service-restart",
    1013: "try-again-later",
    1014: "bad-gateway",
    1015: "tls-handshake"
  };
  const standard = standardCategories[code];
  if (standard !== void 0) {
    return standard;
  }
  if (code >= 3e3 && code <= 3999) {
    return "registered";
  }
  if (code >= 4e3 && code <= 4999) {
    return "application";
  }
  return "other";
}
function runDiagnosticsMetadata(options2) {
  const {
    code,
    reason,
    outbound,
    elapsedMs: elapsedMs2
  } = options2;
  return {
    agentWsPhase: "accepted",
    agentWsCloseCode: code === void 0 ? "none" : String(code),
    agentWsCloseCategory: closeCodeCategory2(code),
    agentWsCloseReason: closeReasonForDiagnostics(reason),
    agentWsOutboundStage: outbound.stage,
    agentWsElapsedMs: String(Math.max(0, elapsedMs2)),
    agentWsClientMessagesQueued: String(outbound.messagesQueued),
    agentWsClientPayloadBytesQueued: String(outbound.bytesQueued)
  };
}
function canceledError(signal) {
  if (signal?.reason instanceof ConnectError) {
    return signal.reason;
  }
  return new ConnectError("Request canceled", Code.Canceled);
}
function assertAgentClientMessageWireSize(message) {
  if (message.byteLength > AGENT_CLIENT_MESSAGE_MAX_WIRE_BYTES) {
    throw new ConnectError("Agent WebSocket client message exceeds the 50 MB limit", Code.ResourceExhausted);
  }
}
function replayFirstInput(firstInput, inputIterator) {
  let claimed = false;
  return {
    [Symbol.asyncIterator]() {
      if (claimed) {
        throw new Error("Agent WebSocket fallback input is one-shot");
      }
      claimed = true;
      let firstPending = true;
      return {
        next: async () => {
          if (firstPending) {
            firstPending = false;
            return firstInput;
          }
          return inputIterator.next();
        },
        return: async () => {
          firstPending = false;
          return (await inputIterator.return?.()) ?? {
            done: true,
            value: void 0
          };
        },
        throw: async error3 => {
          firstPending = false;
          if (inputIterator.throw !== void 0) {
            return inputIterator.throw(error3);
          }
          await inputIterator.return?.();
          throw error3;
        }
      };
    }
  };
}
var DEFAULT_ACCEPT_TIMEOUT_MS, DEFAULT_CANCEL_FINALIZATION_TIMEOUT_MS, DEFAULT_ERROR_CLOSE_GRACE_MS, DEFAULT_MAX_BUFFERED_BYTES, AGENT_CLIENT_MESSAGE_MAX_WIRE_BYTES, WEBSOCKET_OPEN2, SAFE_AGENT_WEBSOCKET_CLOSE_REASONS, defaultTimers2, AgentWebSocketRunAdapter;
var init_agentWebSocketRunAdapter = __esm({
  "../cursor-network/dist/transport/agentWebSocketRunAdapter.js"() {
    "use strict";

    init_agent_websocket();
    init_dist2();
    init_agent_websocket_pb();
    init_esm3();
    init_agentWebSocketLeaseManager();
    init_agentWebSocketRunFrames();
    DEFAULT_ACCEPT_TIMEOUT_MS = 3e4;
    DEFAULT_CANCEL_FINALIZATION_TIMEOUT_MS = 5e3;
    DEFAULT_ERROR_CLOSE_GRACE_MS = 100;
    DEFAULT_MAX_BUFFERED_BYTES = 64 * 1024 * 1024;
    AGENT_CLIENT_MESSAGE_MAX_WIRE_BYTES = 5e7;
    WEBSOCKET_OPEN2 = 1;
    SAFE_AGENT_WEBSOCKET_CLOSE_REASONS = new Set(["acquisition aborted", "binary-frames-only", "cancelled", "client-closed", "context invalidated", "expired", "failed_precondition", "idle", "lease released while retiring", "lease retired", "manager closed", "manager closed during dial", "opening or handshake failed", "permission_denied", "released socket is not open", "resource_exhausted", "retiring idle socket", "run-complete", "socket error", "socket is not reusable", "write-unacknowledged"]);
    defaultTimers2 = {
      setTimeout(callback, delayMs) {
        return setTimeout(callback, delayMs);
      },
      clearTimeout(handle) {
        clearTimeout(handle);
      }
    };
    AgentWebSocketRunAdapter = class {
      constructor(options2) {
        this.leaseManager = options2.leaseManager;
        this.connectionUsePolicy = options2.connectionUsePolicy ?? "sequential-runs";
        this.acceptTimeoutMs = options2.acceptTimeoutMs ?? DEFAULT_ACCEPT_TIMEOUT_MS;
        this.cancelFinalizationTimeoutMs = options2.cancelFinalizationTimeoutMs ?? DEFAULT_CANCEL_FINALIZATION_TIMEOUT_MS;
        this.maxBufferedBytes = options2.maxBufferedBytes ?? DEFAULT_MAX_BUFFERED_BYTES;
        this.timers = options2.timers ?? defaultTimers2;
        this.observeFirstMessagePipeline = options2.observeFirstMessagePipeline;
      }
      observePipeline(event) {
        try {
          this.observeFirstMessagePipeline?.(event);
        } catch {}
      }
      async run(context2, request3) {
        if (request3.signal?.aborted === true) {
          throw canceledError(request3.signal);
        }
        let lease;
        try {
          lease = await this.leaseManager.acquire(context2, {
            signal: request3.signal,
            contextInvalidationSignal: request3.contextInvalidationSignal,
            ...(request3.reuseOnly === void 0 ? {} : {
              reuseOnly: request3.reuseOnly
            })
          });
        } catch (error3) {
          if (error3 instanceof AgentWebSocketLifecycleError && error3.code === "aborted") {
            throw canceledError(request3.signal);
          }
          if (error3 instanceof AgentWebSocketLifecycleError && error3.code === "pool_exhausted") {
            return {
              kind: "fallback",
              reason: "busy"
            };
          }
          if (error3 instanceof AgentWebSocketLifecycleError && error3.code === "no_idle_socket") {
            return {
              kind: "fallback",
              reason: "cold-pool"
            };
          }
          return {
            kind: "fallback",
            reason: "lease-unavailable"
          };
        }
        try {
          const attempt = await this.startRun(lease, request3);
          if (attempt.kind === "fallback") {
            lease.retire();
          }
          return attempt;
        } catch (error3) {
          lease.retire();
          throw error3;
        }
      }
      startRun(lease, request3) {
        const {
          identity
        } = request3;
        const socket = lease.socket;
        return new Promise((resolve31, reject2) => {
          let settled = false;
          let timeout2;
          let pipelineAttemptedAt;
          let pipelineResolutionRecorded = false;
          let firstMessageQueuedBeforeAcceptance = false;
          let inputIterator;
          let firstInput;
          let inputStopped = false;
          let resolvePreacceptWriteFailure;
          const preacceptWriteFailure = new Promise(resolve32 => {
            resolvePreacceptWriteFailure = resolve32;
          });
          const cleanup = () => {
            this.timers.clearTimeout(timeout2);
            socket.off("message", onMessage);
            socket.off("error", onError);
            socket.off("close", onClose);
            request3.signal?.removeEventListener("abort", onAbort);
          };
          const finish = attempt => {
            if (settled) {
              return;
            }
            settled = true;
            cleanup();
            resolve31(attempt);
          };
          const stopPreacceptInput = error3 => {
            if (inputStopped || inputIterator === void 0) {
              return;
            }
            inputStopped = true;
            try {
              const stopped = inputIterator.throw !== void 0 ? inputIterator.throw(error3) : inputIterator.return?.();
              void stopped?.catch(() => void 0);
            } catch {}
          };
          const fail2 = error3 => {
            if (settled) {
              return;
            }
            settled = true;
            stopPreacceptInput(error3);
            cleanup();
            reject2(error3);
          };
          const failAmbiguous = (message, cause) => {
            if (pipelineAttemptedAt !== void 0 && !pipelineResolutionRecorded) {
              pipelineResolutionRecorded = true;
              this.observePipeline({
                outcome: "ambiguous"
              });
            }
            fail2(new AgentWebSocketDeliveryAmbiguousError(message, {
              cause
            }));
          };
          const onPreacceptWriteFailure = error3 => {
            resolvePreacceptWriteFailure(error3);
            failAmbiguous("Agent WebSocket write failed before RunAccepted", error3);
          };
          const onMessage = data => {
            let frame;
            try {
              frame = AgentWebSocketServerFrame.fromBinary(rawDataBytes2(data));
              validateAgentWebSocketServerFrame(frame);
            } catch (error3) {
              failAmbiguous("Agent WebSocket sent an unreadable frame before RunAccepted", error3);
              return;
            }
            if (frame.frame.case === "runRejected") {
              if (!identityMatches(identity, frame.frame.value.identity)) {
                failAmbiguous("Agent WebSocket rejected a different run");
                return;
              }
              if (pipelineAttemptedAt !== void 0 && !pipelineResolutionRecorded) {
                pipelineResolutionRecorded = true;
                this.observePipeline({
                  outcome: "rejected"
                });
              }
              finish({
                kind: "fallback",
                reason: "run-rejected",
                ...(firstInput === void 0 || inputIterator === void 0 ? {} : {
                  replayInput: replayFirstInput(firstInput, inputIterator)
                })
              });
              return;
            }
            if (frame.frame.case !== "runAccepted" || !identityMatches(identity, frame.frame.value.identity)) {
              failAmbiguous("Agent WebSocket run was not accepted");
              return;
            }
            if (pipelineAttemptedAt !== void 0 && !pipelineResolutionRecorded) {
              pipelineResolutionRecorded = true;
              this.observePipeline({
                outcome: "accepted",
                timeSavedMs: Math.max(0, Date.now() - pipelineAttemptedAt)
              });
            }
            if (firstInput === void 0 || inputIterator === void 0) {
              failAmbiguous("Agent WebSocket accepted before input was initialized");
              return;
            }
            finish({
              kind: "response",
              response: this.acceptRun({
                lease,
                request: request3,
                header: agentWebSocketHeadersToHeaders(frame.frame.value.headers),
                inputIterator,
                firstInput,
                firstMessageQueuedBeforeAcceptance,
                preacceptWriteFailure
              })
            });
          };
          const onError = error3 => {
            failAmbiguous("Agent WebSocket failed before RunAccepted", error3);
          };
          const onClose = () => {
            failAmbiguous("Agent WebSocket closed before RunAccepted");
          };
          const onAbort = () => {
            this.trySend(socket, cancelRunFrame(identity.runId));
            fail2(canceledError(request3.signal));
          };
          socket.on("message", onMessage);
          socket.on("error", onError);
          socket.on("close", onClose);
          request3.signal?.addEventListener("abort", onAbort, {
            once: true
          });
          timeout2 = this.timers.setTimeout(() => failAmbiguous("Agent WebSocket run was not accepted in time"), this.acceptTimeoutMs);
          try {
            const start = runStartFrame(identity, request3.headers, lease.preconnectReservationId);
            validateAgentWebSocketClientFrame(start);
            if (socket.readyState !== WEBSOCKET_OPEN2) {
              throw new Error("Agent WebSocket is not open");
            }
            if (request3.canSendRunStart?.() === false) {
              finish({
                kind: "fallback",
                reason: "gate-disabled"
              });
              return;
            }
            this.send(socket, start, onPreacceptWriteFailure);
          } catch {
            finish({
              kind: "fallback",
              reason: "run-not-started"
            });
            return;
          }
          if (settled) {
            return;
          }
          try {
            inputIterator = request3.input[Symbol.asyncIterator]();
            firstInput = Promise.resolve().then(() => inputIterator.next());
          } catch (error3) {
            failAmbiguous("Agent WebSocket input could not start after RunStart", error3);
            return;
          }
          void firstInput.then(first => {
            if (settled || first.done === true) {
              return;
            }
            try {
              assertAgentClientMessageWireSize(first.value);
            } catch (error3) {
              this.trySend(socket, cancelRunFrame(identity.runId));
              fail2(error3);
              return;
            }
            pipelineAttemptedAt = Date.now();
            this.observePipeline({
              outcome: "attempted"
            });
            try {
              this.send(socket, clientMessageFrame(identity.runId, BigInt(0), first.value), onPreacceptWriteFailure);
              firstMessageQueuedBeforeAcceptance = true;
            } catch (error3) {
              failAmbiguous("Agent WebSocket first client message could not be queued", error3);
            }
          }, error3 => {
            if (!settled) {
              failAmbiguous("Agent WebSocket first input failed before RunAccepted", error3);
            }
          });
          if (request3.signal?.aborted === true) {
            onAbort();
          }
        });
      }
      acceptRun(options2) {
        const {
          lease,
          request: request3
        } = options2;
        const {
          identity
        } = request3;
        const socket = lease.socket;
        const trailer = new Headers();
        const sequence = new SequenceValidator();
        const inputIterator = options2.inputIterator;
        const acceptedAt = Date.now();
        const outboundDiagnostics = {
          stage: options2.firstMessageQueuedBeforeAcceptance ? "client-message-queued" : "awaiting-first-input",
          messagesQueued: options2.firstMessageQueuedBeforeAcceptance ? 1 : 0,
          bytesQueued: 0
        };
        let finalized = false;
        let canceled = false;
        let halfCloseSent = false;
        let connectionError;
        let connectionErrorFinalizationTimeout;
        let cancelTimeout;
        let outboundStop;
        let resolveFinalized;
        const finalization = new Promise(resolve31 => {
          resolveFinalized = resolve31;
        });
        const stopOutbound = error3 => {
          if (outboundStop !== void 0) {
            return outboundStop;
          }
          const settle2 = () => {};
          try {
            outboundStop = error3 !== void 0 && inputIterator.throw !== void 0 ? inputIterator.throw(error3).then(settle2, settle2) : inputIterator.return?.().then(settle2, settle2) ?? Promise.resolve();
          } catch {
            outboundStop = Promise.resolve();
          }
          return outboundStop;
        };
        const markFinalized = () => {
          if (finalized) {
            return false;
          }
          finalized = true;
          this.timers.clearTimeout(cancelTimeout);
          this.timers.clearTimeout(connectionErrorFinalizationTimeout);
          socket.off("message", onMessage);
          socket.off("error", onError);
          socket.off("close", onClose);
          request3.signal?.removeEventListener("abort", onAbort);
          return true;
        };
        const finishLease = reusable => {
          if (reusable) {
            lease.release();
          } else {
            lease.retire();
          }
          resolveFinalized();
        };
        const finalizeRetired = error3 => {
          if (!markFinalized()) {
            return;
          }
          void stopOutbound(error3);
          finishLease(false);
        };
        const finalizeReusable = () => {
          if (!markFinalized()) {
            return;
          }
          void stopOutbound();
          if (!halfCloseSent) {
            try {
              this.send(socket, halfCloseFrame(identity.runId));
              halfCloseSent = true;
            } catch {
              finishLease(false);
              return;
            }
          }
          finishLease(true);
        };
        const failRun = (message, cause, close) => {
          if (finalized) {
            return;
          }
          const diagnostics = runDiagnosticsMetadata({
            code: close?.code,
            reason: close?.reason,
            outbound: outboundDiagnostics,
            elapsedMs: Date.now() - acceptedAt
          });
          const error3 = new AgentWebSocketDeliveryAmbiguousError(message, {
            cause,
            diagnostics
          });
          queue.error(error3);
          finalizeRetired(error3);
        };
        const beginCancellation = (error3, reportToConsumer) => {
          if (finalized || canceled) {
            return;
          }
          canceled = true;
          if (reportToConsumer) {
            queue.error(error3);
          }
          void stopOutbound(error3);
          this.trySend(socket, cancelRunFrame(identity.runId));
          cancelTimeout = this.timers.setTimeout(() => finalizeRetired(), this.cancelFinalizationTimeoutMs);
        };
        const queue = new BoundedFrameQueue(this.maxBufferedBytes, async () => {
          beginCancellation(new ConnectError("Response iterator returned", Code.Canceled), false);
          await finalization;
        });
        const onMessage = data => {
          if (finalized || connectionError !== void 0) {
            return;
          }
          let frame;
          try {
            frame = AgentWebSocketServerFrame.fromBinary(rawDataBytes2(data));
            validateAgentWebSocketServerFrame(frame);
          } catch (error3) {
            failRun("Accepted Agent WebSocket run sent an unreadable frame", error3);
            return;
          }
          if (frame.frame.case === "serverMessage") {
            const serverMessage = frame.frame.value;
            if (serverMessage.runId !== identity.runId) {
              failRun("Agent WebSocket sent a message for a different run");
              return;
            }
            try {
              sequence.accept(serverMessage.sequence);
            } catch (error3) {
              failRun("Agent WebSocket sent messages out of order", error3);
              return;
            }
            if (!queue.push(serverMessage.message, serverMessage.message.byteLength)) {
              failRun("Agent WebSocket receive buffer exceeded");
            }
            return;
          }
          if (frame.frame.case !== "runEnd" || !identityMatches(identity, frame.frame.value.identity)) {
            failRun("Agent WebSocket sent an invalid frame during an accepted run");
            return;
          }
          agentWebSocketHeadersToHeaders(frame.frame.value.trailers).forEach((value, name17) => {
            trailer.append(name17, value);
          });
          if (canceled) {
            finalizeRetired();
            return;
          }
          const runError = frame.frame.value.error;
          if (runError !== void 0) {
            const error3 = connectErrorFromAgentWebSocket(runError);
            queue.error(error3);
            finalizeRetired(error3);
            return;
          }
          queue.end();
          if (this.connectionUsePolicy === "sequential-runs" && allowsAgentWebSocketSequentialReuse(frame.frame.value.trailers)) {
            finalizeReusable();
          } else {
            finalizeRetired();
          }
        };
        const onError = error3 => {
          if (canceled) {
            finalizeRetired();
            return;
          }
          connectionError ??= error3;
          void stopOutbound(connectionError);
          if (connectionErrorFinalizationTimeout === void 0) {
            connectionErrorFinalizationTimeout = this.timers.setTimeout(() => {
              connectionErrorFinalizationTimeout = void 0;
              const storedError = connectionError;
              if (storedError !== void 0) {
                failRun("Accepted Agent WebSocket connection failed", storedError);
              }
            }, DEFAULT_ERROR_CLOSE_GRACE_MS);
          }
        };
        const onClose = (code, reason) => {
          if (canceled) {
            finalizeRetired();
            return;
          }
          failRun(connectionError === void 0 ? "Accepted Agent WebSocket connection closed" : "Accepted Agent WebSocket connection failed", connectionError, {
            code,
            reason
          });
        };
        const onAbort = () => {
          beginCancellation(canceledError(request3.signal), true);
        };
        socket.on("message", onMessage);
        socket.on("error", onError);
        socket.on("close", onClose);
        request3.signal?.addEventListener("abort", onAbort, {
          once: true
        });
        void options2.preacceptWriteFailure.then(error3 => {
          if (!finalized) {
            failRun("Accepted Agent WebSocket write failed", error3);
          }
        });
        void this.pumpOutbound({
          socket,
          identity,
          inputIterator,
          firstInput: options2.firstInput,
          firstMessageQueuedBeforeAcceptance: options2.firstMessageQueuedBeforeAcceptance,
          outboundDiagnostics,
          isDone: () => canceled || finalized || connectionError !== void 0,
          onHalfCloseSent: () => {
            halfCloseSent = true;
          },
          onAmbiguous: failRun
        });
        if (request3.signal?.aborted === true) {
          onAbort();
        }
        options2.header.set(AGENT_WEBSOCKET_SOCKET_REUSE_RESPONSE_HEADER, lease.socketReuse);
        return {
          header: options2.header,
          trailer,
          message: queue
        };
      }
      async pumpOutbound(options2) {
        const {
          socket,
          identity,
          inputIterator,
          outboundDiagnostics,
          isDone
        } = options2;
        try {
          {
            const firstInput = options2.firstInput;
            options2.firstInput = void 0;
            if (firstInput === void 0) {
              throw new Error("Agent WebSocket first input was already released");
            }
            const hasMoreInput = await this.pumpFirstOutbound({
              socket,
              identity,
              firstInput,
              firstMessageQueuedBeforeAcceptance: options2.firstMessageQueuedBeforeAcceptance,
              outboundDiagnostics,
              isDone,
              onHalfCloseSent: options2.onHalfCloseSent
            });
            if (!hasMoreInput) {
              return;
            }
          }
          let clientSequence = BigInt(1);
          for (;;) {
            outboundDiagnostics.stage = "awaiting-next-input";
            const next = await inputIterator.next();
            if (isDone()) {
              return;
            }
            if (next.done === true) {
              this.send(socket, halfCloseFrame(identity.runId));
              outboundDiagnostics.stage = "half-close-queued";
              options2.onHalfCloseSent();
              return;
            }
            assertAgentClientMessageWireSize(next.value);
            outboundDiagnostics.stage = "input-ready";
            this.send(socket, clientMessageFrame(identity.runId, clientSequence, next.value));
            outboundDiagnostics.messagesQueued += 1;
            outboundDiagnostics.bytesQueued += next.value.byteLength;
            outboundDiagnostics.stage = "client-message-queued";
            clientSequence += BigInt(1);
          }
        } catch (error3) {
          if (!isDone()) {
            options2.onAmbiguous("Accepted Agent WebSocket outbound delivery became ambiguous", error3);
          }
        }
      }
      async pumpFirstOutbound(options2) {
        const first = await options2.firstInput;
        if (options2.isDone()) {
          return false;
        }
        if (first.done === true) {
          this.send(options2.socket, halfCloseFrame(options2.identity.runId));
          options2.outboundDiagnostics.stage = "half-close-queued";
          options2.onHalfCloseSent();
          return false;
        }
        assertAgentClientMessageWireSize(first.value);
        if (options2.firstMessageQueuedBeforeAcceptance) {
          options2.outboundDiagnostics.bytesQueued = first.value.byteLength;
        } else {
          options2.outboundDiagnostics.stage = "input-ready";
          this.send(options2.socket, clientMessageFrame(options2.identity.runId, BigInt(0), first.value));
          options2.outboundDiagnostics.messagesQueued = 1;
          options2.outboundDiagnostics.bytesQueued = first.value.byteLength;
          options2.outboundDiagnostics.stage = "client-message-queued";
        }
        options2.outboundDiagnostics.stage = "awaiting-next-input";
        return true;
      }
      send(socket, frame, onWriteError) {
        validateAgentWebSocketClientFrame(frame);
        if (socket.readyState !== WEBSOCKET_OPEN2) {
          throw new Error("Agent WebSocket is not open");
        }
        const bytes = frame.toBinary();
        if (onWriteError === void 0) {
          socket.send(bytes);
          return;
        }
        socket.send(bytes, error3 => {
          if (error3 != null) {
            onWriteError(error3);
          }
        });
      }
      trySend(socket, frame) {
        try {
          this.send(socket, frame);
        } catch {}
      }
    };
  }
});
var agentWebSocketRunSession_exports = {};
__export(agentWebSocketRunSession_exports, {
  createAgentWebSocketRunSession: () => createAgentWebSocketRunSession
});
function upgradeHeaders(headers) {
  const record3 = {};
  headers.forEach((value, name17) => {
    record3[name17] = value;
  });
  return record3;
}
function dialSocket(upgrade, subprotocol2) {
  return new import_websocket.default(upgrade.url, [subprotocol2], {
    followRedirects: false,
    perMessageDeflate: false,
    headers: upgradeHeaders(upgrade.headers),
    ...(upgrade.nodeOptions.ca !== void 0 ? {
      ca: [...upgrade.nodeOptions.ca]
    } : {}),
    ...(upgrade.nodeOptions.rejectUnauthorized !== void 0 ? {
      rejectUnauthorized: upgrade.nodeOptions.rejectUnauthorized
    } : {})
  });
}
function classifyUpgradeContextMismatch(left, right) {
  if (left.connectionContext.endpoint !== right.connectionContext.endpoint) {
    return "endpoint_changed";
  }
  if (left.connectionContext.teamId !== right.connectionContext.teamId) {
    return "team_changed";
  }
  if (left.connectionContext.hasEffectiveProxy !== right.connectionContext.hasEffectiveProxy) {
    return "proxy_changed";
  }
  const authorizationChanged = fingerprintAgentRunCredential(left.headers.get("authorization") ?? void 0) !== fingerprintAgentRunCredential(right.headers.get("authorization") ?? void 0);
  if (authorizationChanged) {
    return "authorization_changed";
  }
  return "connection_context_changed";
}
var createAgentWebSocketRunSession;
var init_agentWebSocketRunSession = __esm({
  "../cursor-network/dist/transport/agentWebSocketRunSession.js"() {
    "use strict";

    init_wrapper();
    init_agentRunWebSocketConnectionContext();
    init_agentWebSocketLeaseManager();
    init_agentWebSocketRunAdapter();
    createAgentWebSocketRunSession = options2 => {
      const createSocket = options2.createSocket ?? dialSocket;
      const leaseManager = new AgentWebSocketLeaseManager({
        createSocket: (upgrade, subprotocol2) => options2.runWithNetworkContext(() => createSocket(upgrade, subprotocol2)),
        contextsEqual: (left, right) => agentRunWebSocketConnectionContextsEqual(left.connectionContext, right.connectionContext),
        classifyContextMismatch: classifyUpgradeContextMismatch,
        ...(options2.maxConnections !== void 0 ? {
          maxConnections: options2.maxConnections
        } : {}),
        ...(options2.keepalivePingIntervalMs !== void 0 ? {
          keepalivePingIntervalMs: options2.keepalivePingIntervalMs
        } : {}),
        ...(options2.keepalivePingTimeoutMs !== void 0 ? {
          keepalivePingTimeoutMs: options2.keepalivePingTimeoutMs
        } : {}),
        ...(options2.timers !== void 0 ? {
          timers: options2.timers
        } : {}),
        ...(options2.observePreconnect === void 0 ? {} : {
          observePreconnect: options2.observePreconnect
        }),
        ...(options2.onPoolWentCold === void 0 ? {} : {
          onPoolWentCold: options2.onPoolWentCold
        }),
        ...(options2.onIdleSocketsExhausted === void 0 ? {} : {
          onIdleSocketsExhausted: options2.onIdleSocketsExhausted
        }),
        ...(options2.observeLifecycle === void 0 ? {} : {
          observeLifecycle: options2.observeLifecycle
        })
      });
      const adapter = new AgentWebSocketRunAdapter({
        leaseManager,
        connectionUsePolicy: "sequential-runs",
        ...(options2.timers !== void 0 ? {
          timers: options2.timers
        } : {}),
        ...(options2.observeFirstMessagePipeline !== void 0 ? {
          observeFirstMessagePipeline: options2.observeFirstMessagePipeline
        } : {})
      });
      return {
        run: (upgrade, request3) => adapter.run(upgrade, request3),
        preconnect: (upgrade, preconnectOptions = {}) => leaseManager.preconnect(upgrade, {
          ...preconnectOptions,
          reservationId: upgrade.requestId
        }),
        retireWhenIdle: cause => leaseManager.retireWhenIdle(cause),
        close: cause => leaseManager.close(cause)
      };
    };
  }
});
function resolveAgentWebSocketUrl(baseUrl) {
  let url2;
  try {
    url2 = new URL(baseUrl);
  } catch {
    return void 0;
  }
  const isExactOrigin = url2.protocol === "https:" && AGENT_WEBSOCKET_ORIGINS.has(url2.origin) && url2.port === "" && url2.username === "" && url2.password === "" && (url2.pathname === "" || url2.pathname === "/") && url2.search === "" && url2.hash === "" && (baseUrl === url2.origin || baseUrl === `${url2.origin}/`);
  if (!isExactOrigin) {
    return void 0;
  }
  const websocketUrl = new URL(AGENT_WEBSOCKET_RUN_PATH, url2);
  websocketUrl.protocol = "wss:";
  return websocketUrl.toString();
}
function resolveAgentWebSocketMaxConnections(raw) {
  if (typeof raw !== "object" || raw === null) {
    return DEFAULT_MAX_CONNECTIONS2;
  }
  const requested = raw.maxConnections;
  if (typeof requested !== "number" || !Number.isInteger(requested) || requested < DEFAULT_MAX_CONNECTIONS2 || requested > MAX_CONFIGURED_MAX_CONNECTIONS) {
    return DEFAULT_MAX_CONNECTIONS2;
  }
  return requested;
}
function resolveAgentWebSocketFallbackOnColdPool(raw) {
  if (typeof raw !== "object" || raw === null) {
    return false;
  }
  return raw.fallbackOnColdPool === true;
}
function resolveAgentWebSocketWarmSpareOnLease(raw) {
  if (typeof raw !== "object" || raw === null) {
    return false;
  }
  return raw.warmSpareOnLease === true;
}
function resolveAgentWebSocketKeepalive(raw) {
  if (typeof raw !== "object" || raw === null) {
    return {};
  }
  const record3 = raw;
  const pingIntervalMs = configuredKeepaliveDuration(record3.keepalivePingIntervalMs, 0);
  const pingTimeoutMs = configuredKeepaliveDuration(record3.keepalivePingTimeoutMs, MIN_CONFIGURED_KEEPALIVE_TIMEOUT_MS);
  return {
    ...(pingIntervalMs === void 0 ? {} : {
      pingIntervalMs
    }),
    ...(pingTimeoutMs === void 0 ? {} : {
      pingTimeoutMs
    })
  };
}
function configuredKeepaliveDuration(requested, minimum) {
  return typeof requested === "number" && Number.isInteger(requested) && requested >= minimum && requested <= MAX_CONFIGURED_KEEPALIVE_MS ? requested : void 0;
}