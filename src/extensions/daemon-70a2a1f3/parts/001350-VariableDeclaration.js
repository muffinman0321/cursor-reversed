var init_asyncIterPushable = __esm({
  "../cursor-network/dist/transport/asyncIterPushable.js"() {
    "use strict";

    AsyncIterPushable = class {
      constructor(timeoutMs) {
        this.timeoutMs = timeoutMs;
        this.queue = [];
        this.queueHead = 0;
        this.resolve = void 0;
        this.reject = void 0;
        this._end = false;
        this.e = void 0;
        this.basicPromise = new Promise((resolve31, reject2) => {
          this.resolve = resolve31;
          this.reject = reject2;
        });
      }
      hasQueuedValue() {
        return this.queueHead < this.queue.length;
      }
      shiftQueuedValue() {
        const value = this.queue[this.queueHead];
        this.queue[this.queueHead] = void 0;
        this.queueHead++;
        if (this.queueHead > 64 && this.queueHead * 2 >= this.queue.length) {
          this.queue = this.queue.slice(this.queueHead);
          this.queueHead = 0;
        }
        return value;
      }
      push(value) {
        this.queue.push(value);
        if (this.resolve) {
          this.resolve();
        }
      }
      end() {
        if (this.resolve) {
          this.resolve();
        }
        this._end = true;
      }
      error(e) {
        if (this.reject) {
          this.reject(e);
        }
        this.e = e;
      }
      resetPromise() {
        this.basicPromise = new Promise((resolve31, reject2) => {
          this.resolve = resolve31;
          this.reject = reject2;
        }).catch(e => {
          this.e = e;
        });
      }
      [Symbol.asyncIterator]() {
        const timeoutMs = this.timeoutMs;
        return {
          next: async () => {
            try {
              if (this.e !== void 0) {
                throw this.e;
              }
              if (this.hasQueuedValue()) {
                return {
                  done: false,
                  value: this.shiftQueuedValue()
                };
              }
              if (this._end) {
                return {
                  done: true,
                  value: void 0
                };
              }
              const isTimeout = await raceAgainstTimeout(this.basicPromise, timeoutMs);
              if (this.e !== void 0) {
                throw this.e;
              }
              if (this.hasQueuedValue()) {
                return {
                  done: false,
                  value: this.shiftQueuedValue()
                };
              }
              if (isTimeout || this._end) {
                return {
                  done: true,
                  value: void 0
                };
              }
              throw new Error("AsyncIterPushable: should not be here");
            } finally {
              this.resetPromise();
            }
          },
          throw: async e => {
            this.error(e);
            this._end = true;
            this.resetPromise();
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
function resolveHttpTransportMode(settings) {
  if (!settings.http2Disabled) {
    return "http2";
  }
  return settings.http1SseDisabled ? "http1_poll" : "http1_sse";
}
function classifyBidiStreamLoop(serviceTypeName, methodName) {
  if (serviceTypeName === InferenceService.typeName && methodName === InferenceService.methods.runInference.name) {
    return "local_loop";
  }
  if (serviceTypeName === AgentService.typeName && methodName === AgentService.methods.run.name) {
    return "nal";
  }
  if (serviceTypeName === ChatService.typeName) {
    return "oal";
  }
  return "other";
}
function incrementTransportMetric(host, stat25, tags) {
  try {
    host.metricsIncrement({
      stat: stat25,
      value: 1,
      tags
    });
  } catch {}
}
function emitTransportStructuredLog(host, entry) {
  try {
    if (host.logStructured !== void 0) {
      host.logStructured({
        key: "transport",
        ...entry
      });
      return;
    }
    switch (entry.level) {
      case "debug":
        StructuredLogProviderImpl.debug("transport", entry.message, entry.metadata);
        break;
      case "info":
        StructuredLogProviderImpl.info("transport", entry.message, entry.metadata);
        break;
      case "warn":
        StructuredLogProviderImpl.warn("transport", entry.message, entry.metadata);
        break;
      case "error":
        StructuredLogProviderImpl.error("transport", entry.message, entry.error, entry.metadata);
        break;
    }
  } catch {}
}
var init_transportTelemetry = __esm({
  "../cursor-network/dist/transport/transportTelemetry.js"() {
    "use strict";

    init_agent_service_connect();
    init_chat_connect();
    init_inference_connect();
    init_structuredLogProvider();
  }
});
function toError2(error3) {
  return error3 instanceof Error ? error3 : new Error(String(error3));
}
function connectCodeTag(error3) {
  return error3 instanceof ConnectError ? Code[error3.code] : "non_connect";
}
function connectCodeLineField(error3) {
  return error3 instanceof ConnectError ? {
    connectCode: Code[error3.code]
  } : {};
}
function markFatalAppendError(error3) {
  try {
    Object.defineProperty(error3, BIDI_APPEND_FATAL_MARKER2, {
      value: true,
      enumerable: false,
      configurable: true
    });
  } catch {}
  return error3;
}
function isRetryableAppendError(error3) {
  if (!(error3 instanceof ConnectError)) {
    return true;
  }
  return error3.code === Code.Unavailable || error3.code === Code.Internal || error3.code === Code.DeadlineExceeded || error3.code === Code.Aborted;
}
function waitForDelay(delayMs, signals) {
  const activeSignals = signals.filter(signal => signal !== void 0);
  if (delayMs <= 0) {
    return Promise.resolve(!activeSignals.some(signal => signal.aborted));
  }
  return new Promise(resolve31 => {
    let timeout2;
    function cleanup() {
      if (timeout2 !== void 0) {
        clearTimeout(timeout2);
      }
      for (const signal of activeSignals) {
        signal.removeEventListener("abort", onAbort);
      }
    }
    function onAbort() {
      cleanup();
      resolve31(false);
    }
    timeout2 = setTimeout(() => {
      cleanup();
      resolve31(true);
    }, delayMs);
    for (const signal of activeSignals) {
      signal.addEventListener("abort", onAbort, {
        once: true
      });
    }
    if (activeSignals.some(signal => signal.aborted)) {
      cleanup();
      resolve31(false);
    }
  });
}
function getRequestId2(header) {
  const requestId = header instanceof Headers ? header.get("x-request-id") : Array.isArray(header) ? header.find(([key]) => key === "x-request-id")?.[1] : header?.["x-request-id"];
  if (typeof requestId === "string") {
    return requestId;
  }
  const id = (0, import_node_crypto48.randomUUID)();
  if (header instanceof Headers) {
    header.set("x-request-id", id);
  } else if (Array.isArray(header)) {
    header.push(["x-request-id", id]);
  } else if (typeof header === "object" && header !== null) {
    header["x-request-id"] = id;
  }
  return id;
}
var import_node_crypto48, AgentTransportModeAttributingTransport, DEFAULT_BIDI_APPEND_CONCURRENCY, BIDI_APPEND_FIX_FEATURE_GATE, APPEND_BACKOFF_BASE_MS, APPEND_BACKOFF_MAX_MS, BIDI_APPEND_MAX_CONSECUTIVE_FAILURES, BIDI_APPEND_FATAL_MARKER2, Semaphore, BidiBaseTransport, BidiSSETransport, BidiPollTransport, BidiTransportFactory;
var init_bidiTransportFactory = __esm({
  "../cursor-network/dist/transport/bidiTransportFactory.js"() {
    "use strict";

    import_node_crypto48 = require("node:crypto");
    init_dist2();
    init_bidi_connect();
    init_bidi_pb();
    init_utils_pb2();
    init_esm3();
    init_protocol();
    init_asyncIterPushable();
    init_transportTelemetry();
    AgentTransportModeAttributingTransport = class {
      constructor(transport, mode) {
        this.transport = transport;
        this.mode = mode;
      }
      unary(service, method, signal, timeoutMs, header, input, contextValues) {
        return this.transport.unary(service, method, signal, timeoutMs, header, input, contextValues);
      }
      async stream(service, method, signal, timeoutMs, header, input, contextValues) {
        const response = await this.transport.stream(service, method, signal, timeoutMs, header, input, contextValues);
        response.header.set(AGENT_TRANSPORT_MODE_RESPONSE_HEADER, this.mode);
        return response;
      }
    };
    DEFAULT_BIDI_APPEND_CONCURRENCY = 32;
    BIDI_APPEND_FIX_FEATURE_GATE = "bidi_append_fix";
    APPEND_BACKOFF_BASE_MS = 1e3;
    APPEND_BACKOFF_MAX_MS = 3e4;
    BIDI_APPEND_MAX_CONSECUTIVE_FAILURES = 5;
    BIDI_APPEND_FATAL_MARKER2 = "cursorBidiAppendFatal";
    Semaphore = class {
      constructor(permits) {
        this.waiting = [];
        this.permits = permits;
      }
      async acquire() {
        if (this.permits > 0) {
          this.permits--;
          return;
        }
        return new Promise(resolve31 => {
          this.waiting.push(resolve31);
        });
      }
      release() {
        if (this.waiting.length > 0) {
          const next = this.waiting.shift();
          next();
        } else {
          this.permits++;
        }
      }
    };
    BidiBaseTransport = class {
      constructor(host, bidiEndpointMap, bidiClient, transport, mode, binaryEncoding) {
        this.host = host;
        this.bidiEndpointMap = bidiEndpointMap;
        this.bidiClient = bidiClient;
        this.transport = transport;
        this.mode = mode;
        this.binaryEncoding = binaryEncoding;
        this.debugLog = host.debugLog;
      }
      telemetryTags(telemetry) {
        return {
          transport_mode: telemetry.transportMode,
          loop: telemetry.loop,
          target_method: telemetry.targetMethod
        };
      }
      recordAppend(telemetry, outcome, error3) {
        incrementTransportMetric(this.host, "agent_client.bidi_append", {
          ...this.telemetryTags(telemetry),
          outcome,
          ...(error3 === void 0 ? {} : {
            connect_code: connectCodeTag(error3)
          })
        });
      }
      recordPoll(telemetry, outcome, error3) {
        incrementTransportMetric(this.host, "agent_client.bidi_poll", {
          ...this.telemetryTags(telemetry),
          outcome,
          ...(error3 === void 0 ? {} : {
            connect_code: connectCodeTag(error3)
          })
        });
      }
      emitStreamLog(telemetry, level, subkey, message, fields) {
        emitTransportStructuredLog(this.host, {
          level,
          message,
          metadata: {
            service: "bidi_transport",
            subkey,
            requestId: telemetry.requestId,
            transportMode: telemetry.transportMode,
            loop: telemetry.loop,
            targetMethod: telemetry.targetMethod,
            ...fields
          }
        });
      }
      async unary(service, method, signal, timeoutMs, header, input, contextValues) {
        return this.transport.unary(service, method, signal, timeoutMs, header, input, contextValues);
      }
      async stream(service, method, signal, timeoutMs, header, input, contextValues) {
        const requestId = getRequestId2(header);
        const loop = classifyBidiStreamLoop(service.typeName, method.name);
        const companion = this.bidiEndpointMap[method.name];
        if (companion) {
          method = {
            ...companion,
            O: method.O
          };
        }
        const telemetry = {
          requestId,
          transportMode: this.mode,
          loop,
          targetMethod: method.name
        };
        let signalAppendError;
        const appendErrorPromise = new Promise((_2, reject2) => {
          signalAppendError = reject2;
        });
        appendErrorPromise.catch(() => {});
        const startOfStream = this.connectForStartOfStream(telemetry, service, method, signal, timeoutMs, header, contextValues);
        this.startYieldingInputsToTheServer(telemetry, input, timeoutMs, signal, header, signalAppendError);
        const response = await startOfStream;
        const originalMessage = response.message;
        const wrappedMessage = {
          [Symbol.asyncIterator]() {
            const iterator = originalMessage[Symbol.asyncIterator]();
            return {
              next() {
                return Promise.race([iterator.next(), appendErrorPromise]);
              },
              return(value) {
                return iterator.return?.(value) ?? Promise.resolve({
                  done: true,
                  value: void 0
                });
              },
              throw(e) {
                return iterator.throw?.(e) ?? Promise.resolve({
                  done: true,
                  value: void 0
                });
              }
            };
          }
        };
        return {
          ...response,
          message: wrappedMessage
        };
      }
      startYieldingInputsToTheServer(telemetry, input, timeoutMs = 10 * 60 * 1e3, signal, headers, onFatalAppendError) {
        const {
          requestId
        } = telemetry;
        this.debugLog.info(`[BidiTransport:${requestId}] starting to yield inputs to the server, with timeout ${timeoutMs}ms`);
        if (signal?.aborted) {
          this.debugLog.info(`[BidiTransport:${requestId}] already aborted, not starting`);
          return;
        }
        Promise.resolve().then(async () => {
          let useBidiAppendFix = false;
          try {
            useBidiAppendFix = await this.host.checkFeatureGate(BIDI_APPEND_FIX_FEATURE_GATE);
          } catch (error3) {
            this.debugLog.warn(`[BidiTransport:${requestId}] failed to check ${BIDI_APPEND_FIX_FEATURE_GATE} feature gate, keeping existing behavior`, error3);
          }
          let appendSeqno = 0;
          let appendFailedFatally = false;
          const appendFatalController = new AbortController();
          const iterator = input[Symbol.asyncIterator]();
          const semaphore = new Semaphore(DEFAULT_BIDI_APPEND_CONCURRENCY);
          const inFlightPromises = [];
          const signalFatalAppendError = (error3, message, fatal) => {
            if (appendFailedFatally) {
              return;
            }
            appendFailedFatally = true;
            appendFatalController.abort();
            this.debugLog.error(`[BidiTransport:${requestId}] ${message}`);
            this.recordAppend(telemetry, fatal.outcome, error3);
            this.emitStreamLog(telemetry, "warn", "bidi_append_fatal", "BidiAppend failed fatally", {
              outcome: fatal.outcome,
              seqno: fatal.seqno,
              failures: fatal.failures,
              ...connectCodeLineField(error3)
            });
            onFatalAppendError(markFatalAppendError(toError2(error3)));
          };
          const abortPromise = signal ? new Promise((_2, reject2) => {
            signal.addEventListener("abort", () => reject2(new Error("Aborted")), {
              once: true
            });
          }) : void 0;
          abortPromise?.catch(() => {});
          while (true) {
            if (appendFailedFatally) {
              break;
            }
            try {
              let timeoutTimer;
              const timeoutPromise = new Promise((_2, reject2) => {
                timeoutTimer = setTimeout(() => reject2(new Error("Timeout waiting for next input")), timeoutMs);
              });
              const promises2 = [iterator.next(), timeoutPromise];
              if (abortPromise) {
                promises2.push(abortPromise);
              }
              let result;
              try {
                result = await Promise.race(promises2);
              } finally {
                if (timeoutTimer !== void 0) {
                  clearTimeout(timeoutTimer);
                }
              }
              if (result.done) {
                this.debugLog.info(`[BidiTransport:${requestId}] iterator done, breaking loop`);
                break;
              }
              await semaphore.acquire();
              if (appendFailedFatally) {
                semaphore.release();
                break;
              }
              const currentSeqno = appendSeqno++;
              const requestIdObj = new BidiRequestId({
                requestId
              });
              const payloadBytes = result.value.toBinary();
              const appendRequest = this.binaryEncoding ? {
                requestId: requestIdObj,
                appendSeqno: BigInt(currentSeqno),
                dataBinary: payloadBytes
              } : {
                requestId: requestIdObj,
                appendSeqno: BigInt(currentSeqno),
                data: Buffer.from(payloadBytes).toString("hex")
              };
              const appendOnce = async () => {
                await this.bidiClient.bidiAppend(appendRequest, {
                  headers
                });
              };
              const appendWithRetry = async () => {
                let appendFailures = 0;
                while (!signal?.aborted && !appendFailedFatally) {
                  try {
                    await appendOnce();
                    this.recordAppend(telemetry, "ok");
                    return;
                  } catch (e) {
                    if (signal?.aborted || appendFailedFatally) {
                      return;
                    }
                    this.debugLog.error(`[BidiTransport:${requestId}] bidiAppend failed for seqno ${currentSeqno}:`, e);
                    if (!isRetryableAppendError(e)) {
                      signalFatalAppendError(e, `bidiAppend failed with non-retryable error for seqno ${currentSeqno}, surfacing fatal append error`, {
                        outcome: "fatal_non_retryable",
                        seqno: currentSeqno,
                        failures: appendFailures + 1
                      });
                      return;
                    }
                    appendFailures++;
                    if (appendFailures >= BIDI_APPEND_MAX_CONSECUTIVE_FAILURES) {
                      signalFatalAppendError(e, `bidiAppend failed ${appendFailures} times for seqno ${currentSeqno}, surfacing fatal append error`, {
                        outcome: "fatal_budget",
                        seqno: currentSeqno,
                        failures: appendFailures
                      });
                      return;
                    }
                    this.recordAppend(telemetry, "retried", e);
                    const backoffMs = calculateBackoffDelay(appendFailures - 1, APPEND_BACKOFF_BASE_MS, APPEND_BACKOFF_MAX_MS);
                    this.debugLog.info(`[BidiTransport:${requestId}] bidiAppend failure #${appendFailures}, backing off ${backoffMs}ms before retrying seqno ${currentSeqno}`);
                    const delayElapsed = await waitForDelay(backoffMs, [signal, appendFatalController.signal]);
                    if (!delayElapsed) {
                      return;
                    }
                  }
                }
              };
              const appendPromise = (useBidiAppendFix ? appendWithRetry() : appendOnce().then(() => {
                this.recordAppend(telemetry, "ok");
              }, e => {
                this.debugLog.error(`[BidiTransport:${requestId}] bidiAppend failed for seqno ${currentSeqno}:`, e);
                this.recordAppend(telemetry, "fatal_unretried", e);
                this.emitStreamLog(telemetry, "warn", "bidi_append_fatal", "BidiAppend failed fatally", {
                  outcome: "fatal_unretried",
                  seqno: currentSeqno,
                  failures: 1,
                  ...connectCodeLineField(e)
                });
                onFatalAppendError(markFatalAppendError(toError2(e)));
              })).finally(() => {
                semaphore.release();
              });
              inFlightPromises.push(appendPromise);
            } catch (e) {
              if (e.message === "Timeout waiting for next input") {
                this.debugLog.info(`[BidiTransport:${requestId}] timeout waiting for next input, breaking loop`);
                this.recordAppend(telemetry, "input_idle_timeout");
                this.emitStreamLog(telemetry, "info", "bidi_append_input_idle", "BidiAppend pump closed on input idle", {
                  timeoutMs,
                  appendsSent: appendSeqno
                });
                break;
              }
              if (e.message === "Aborted") {
                this.debugLog.info(`[BidiTransport:${requestId}] aborted, breaking loop`);
                break;
              }
              this.debugLog.error(`[BidiTransport:${requestId}] error processing input:`, e);
              throw e;
            }
          }
          await Promise.allSettled(inFlightPromises);
          this.debugLog.info(`[BidiTransport:${requestId}] finished yielding inputs to the server`);
        }).catch(e => {
          this.debugLog.error(`[BidiTransport:${requestId}] error in yield promise:`, e);
        });
      }
    };
    BidiSSETransport = class extends BidiBaseTransport {
      async connectForStartOfStream(telemetry, service, method, signal, timeoutMs, header, contextValues) {
        const requestIdObj = new BidiRequestId({
          requestId: telemetry.requestId
        });
        const input = createAsyncIterable([requestIdObj]);
        return this.transport.stream(service, method, signal, timeoutMs, header, input, contextValues);
      }
    };
    BidiPollTransport = class extends BidiBaseTransport {
      async connectForStartOfStream(telemetry, service, method, signal, timeoutMs, header, contextValues) {
        const {
          requestId
        } = telemetry;
        const requestIdObj = new BidiRequestId({
          requestId
        });
        const startObj = new BidiPollRequest({
          requestId: requestIdObj,
          startRequest: true
        });
        const input = createAsyncIterable([startObj]);
        const pollMethod = {
          ...method,
          O: BidiPollResponse
        };
        let response = await this.transport.stream(service, pollMethod, signal, timeoutMs, header, input, contextValues);
        const pushable = new AsyncIterPushable(timeoutMs ?? 10 * 60 * 1e3);
        (async function () {
          let useBidiAppendFix = false;
          try {
            useBidiAppendFix = await this.host.checkFeatureGate(BIDI_APPEND_FIX_FEATURE_GATE);
          } catch (error3) {
            this.debugLog.warn(`[BidiTransport:${requestId}] failed to check ${BIDI_APPEND_FIX_FEATURE_GATE} feature gate, keeping existing behavior`, error3);
          }
          let eof = false;
          let consecutiveEmptyPolls = 0;
          let seqnoOutcome;
          const pollObj = new BidiPollRequest({
            requestId: requestIdObj
          });
          try {
            let expected_seqno = BigInt(0);
            while (!signal?.aborted) {
              let receivedMessages = false;
              for await (const message of response.message) {
                receivedMessages = true;
                if (message.eof || signal?.aborted === true) {
                  eof = true;
                  break;
                }
                if (message.seqno !== expected_seqno) {
                  seqnoOutcome = message.seqno > expected_seqno ? "seqno_gap" : "seqno_duplicate";
                  this.emitStreamLog(telemetry, "warn", "bidi_poll_seqno", "BidiPoll refused an out-of-order seqno", {
                    outcome: seqnoOutcome,
                    expectedSeqno: expected_seqno.toString(),
                    receivedSeqno: message.seqno.toString()
                  });
                  const errorMessage4 = `Unexpected seqno: ${message.seqno} != ${expected_seqno}. Please try again, or contact support if the issue persists.`;
                  const errorDetails = new ErrorDetails({
                    error: ErrorDetails_Error.NETWORK_ERROR,
                    details: {
                      title: "Network Error",
                      detail: errorMessage4,
                      isRetryable: true
                    },
                    isExpected: false
                  });
                  throw new ConnectError(errorMessage4, Code.Unavailable, void 0, [errorDetails]);
                }
                expected_seqno += BigInt(1);
                const msgObj = method.O.fromBinary(Buffer.from(message.data, "hex"));
                pushable.push(msgObj);
              }
              if (eof) {
                this.recordPoll(telemetry, "eof");
                break;
              }
              this.recordPoll(telemetry, receivedMessages ? "slice" : "empty");
              if (useBidiAppendFix && receivedMessages) {
                consecutiveEmptyPolls = 0;
              } else if (useBidiAppendFix) {
                consecutiveEmptyPolls++;
                const backoffMs = calculateBackoffDelay(consecutiveEmptyPolls - 1, 1e3, 3e4);
                this.debugLog.info(`[BidiTransport:${requestId}] empty poll response #${consecutiveEmptyPolls}, backing off ${backoffMs}ms`);
                const delayElapsed = await waitForDelay(backoffMs, [signal]);
                if (!delayElapsed) {
                  break;
                }
              }
              if (signal?.aborted) {
                break;
              }
              const input2 = createAsyncIterable([pollObj]);
              response = await this.transport.stream(service, pollMethod, signal, timeoutMs, header, input2, contextValues);
            }
          } catch (e) {
            this.recordPoll(telemetry, seqnoOutcome ?? (signal?.aborted ? "cancelled" : "error"), e);
            pushable.error(e);
          } finally {
            pushable.end();
          }
        }).bind(this)();
        return {
          ...response,
          method,
          message: pushable
        };
      }
    };
    BidiTransportFactory = class {
      constructor(host, transportFactory, bidiSSEEndpointMap, bidiPollEndpointMap) {
        this.host = host;
        this.transportFactory = transportFactory;
        this.bidiSSEEndpointMap = bidiSSEEndpointMap;
        this.bidiPollEndpointMap = bidiPollEndpointMap;
      }
      createTransport(params) {
        if (params.useHttp2) {
          const transport2 = this.transportFactory.createTransport({
            ...params,
            pingConfig: params.pingConfig,
            usePooledConnections: params.usePooledConnections,
            connectionPoolSize: params.connectionPoolSize
          });
          transport2.transport = new AgentTransportModeAttributingTransport(transport2.transport, "http2");
          return transport2;
        }
        const transport = this.transportFactory.createTransport({
          ...params,
          useHttp2: false,
          getHttp1KeepaliveDisabled: params.getHttp1KeepaliveDisabled,
          http1KeepaliveInitialDelayMs: params.http1KeepaliveInitialDelayMs
        });
        let bidiTransport = params.bidiTransport?.transport;
        if (!bidiTransport) {
          bidiTransport = transport.transport;
        }
        const bidiClient = createClient(BidiService, bidiTransport);
        const binaryEncoding = params.binaryEncoding === true;
        const sseEnabled = !this.host.isHttp1SseDisabled();
        if (sseEnabled) {
          transport.transport = new BidiSSETransport(this.host, this.bidiSSEEndpointMap, bidiClient, transport.transport, "http1_sse", binaryEncoding);
          transport.transport = new AgentTransportModeAttributingTransport(transport.transport, "http1_sse");
        } else {
          transport.transport = new BidiPollTransport(this.host, this.bidiPollEndpointMap, bidiClient, transport.transport, "http1_poll", binaryEncoding);
          transport.transport = new AgentTransportModeAttributingTransport(transport.transport, "http1_poll");
        }
        return transport;
      }
    };
  }
});
function isLocalBackend(host) {
  const backendUrl = host.getCursorCreds()?.backendUrl;
  if (!backendUrl) {
    return false;
  }
  return backendUrl.includes("localhost") || backendUrl.includes("lclhst.build");
}
async function getHttp2PingConfig(host, callSite, options2) {
  const fallbackDefaults = options2?.fallbackDefaults;
  try {
    const timeoutPrevention = host.getDebugTimeoutPreventionMode();
    if (timeoutPrevention === "always") {
      host.log.info(`[HTTP/2 Ping] Timeout prevention enabled by setting (${callSite})`);
      return void 0;
    }
    if (timeoutPrevention === "local_only" && isLocalBackend(host)) {
      host.log.info(`[HTTP/2 Ping] Timeout prevention enabled for local backend (${callSite})`);
      return void 0;
    }
    const config2 = await host.getDynamicConfigValue("http2_ping_config");
    if (!config2) {
      return fallbackDefaults;
    }
    const enabledList = Array.isArray(config2.enabled) ? config2.enabled : [];
    if (!enabledList.includes(callSite)) {
      return void 0;
    }
    const resolved = {
      pingIdleConnection: config2.pingIdleConnection ?? fallbackDefaults?.pingIdleConnection,
      pingIntervalMs: config2.pingIntervalMs ?? fallbackDefaults?.pingIntervalMs,
      pingTimeoutMs: config2.pingTimeoutMs ?? fallbackDefaults?.pingTimeoutMs,
      idleConnectionTimeoutMs: config2.idleConnectionTimeoutMs ?? fallbackDefaults?.idleConnectionTimeoutMs
    };
    if (fallbackDefaults) {
      host.log.info(`[HTTP/2 Ping] ${callSite} interval=${resolved.pingIntervalMs} timeout=${resolved.pingTimeoutMs}`);
    }
    return resolved;
  } catch (e) {
    host.log.error(`Failed to get HTTP/2 ping config from Statsig for ${callSite}`, e);
    return fallbackDefaults;
  }
}
async function getHttp2SessionEstablishTimeoutMs(host) {
  try {
    const config2 = await host.getDynamicConfigValue(HTTP2_SESSION_ESTABLISH_TIMEOUT_CONFIG);
    const timeoutMs = config2?.timeoutMs;
    if (typeof timeoutMs !== "number" || !Number.isFinite(timeoutMs)) {
      return HTTP2_SESSION_ESTABLISH_TIMEOUT_DEFAULT_MS;
    }
    if (timeoutMs <= 0) {
      return 0;
    }
    return Math.max(timeoutMs, HTTP2_SESSION_ESTABLISH_TIMEOUT_MIN_MS);
  } catch (e) {
    host.log.error("Failed to get the HTTP/2 session establishment timeout from Statsig", e);
    return HTTP2_SESSION_ESTABLISH_TIMEOUT_DEFAULT_MS;
  }
}
async function getHttp1KeepaliveConfig(host) {
  try {
    const config2 = await host.getDynamicConfigValue("http1_keepalive_config");
    if (!config2) {
      return {
        keepAliveInitialDelayMs: null
      };
    }
    if (config2.keepAliveInitialDelayMs === null) {
      return {
        keepAliveInitialDelayMs: null
      };
    }
    if (typeof config2.keepAliveInitialDelayMs === "number" && config2.keepAliveInitialDelayMs > 0) {
      return {
        keepAliveInitialDelayMs: config2.keepAliveInitialDelayMs
      };
    }
    return {
      keepAliveInitialDelayMs: null
    };
  } catch (e) {
    host.log.error("Failed to get HTTP/1 keepalive config from Statsig, defaulting to disabled", e);
    return {
      keepAliveInitialDelayMs: null
    };
  }
}
var Http2TransportCallSite, HTTP2_PING_PRODUCTION_DEFAULTS, HTTP2_SESSION_ESTABLISH_TIMEOUT_DEFAULT_MS, HTTP2_SESSION_ESTABLISH_TIMEOUT_MIN_MS, HTTP2_SESSION_ESTABLISH_TIMEOUT_CONFIG;
var init_httpKeepalive = __esm({
  "../cursor-network/dist/transport/httpKeepalive.js"() {
    "use strict";

    (function (Http2TransportCallSite2) {
      Http2TransportCallSite2["BACKEND"] = "backend";
      Http2TransportCallSite2["BIDI"] = "bidi";
      Http2TransportCallSite2["REPO"] = "repo";
      Http2TransportCallSite2["HTTP2_REPO"] = "http2_repo";
      Http2TransportCallSite2["GEO_CPP"] = "geo_cpp";
      Http2TransportCallSite2["CPP_CONFIG"] = "cpp_config";
      Http2TransportCallSite2["CMDK"] = "cmdk";
      Http2TransportCallSite2["TELEM"] = "telem";
      Http2TransportCallSite2["AGENTIC_COMPOSER"] = "agentic_composer";
      Http2TransportCallSite2["AGENT"] = "agent";
      Http2TransportCallSite2["LOCAL_LOOP_INFERENCE"] = "local_loop_inference";
      Http2TransportCallSite2["ORIGIN"] = "origin";
      Http2TransportCallSite2["REMOTE_AGENT_HOST_PRESENCE"] = "remote_agent_host_presence";
      Http2TransportCallSite2["METRICS"] = "metrics";
      Http2TransportCallSite2["STRUCTURED_LOGS"] = "structured_logs";
      Http2TransportCallSite2["NETWORK_MONITOR"] = "network_monitor";
      Http2TransportCallSite2["BACKGROUND_COMPOSER_PROXY"] = "background_composer_proxy";
    })(Http2TransportCallSite || (Http2TransportCallSite = {}));
    HTTP2_PING_PRODUCTION_DEFAULTS = {
      pingIdleConnection: true,
      pingIntervalMs: 1e4,
      pingTimeoutMs: 2e4,
      idleConnectionTimeoutMs: 3e5
    };
    HTTP2_SESSION_ESTABLISH_TIMEOUT_DEFAULT_MS = 2e4;
    HTTP2_SESSION_ESTABLISH_TIMEOUT_MIN_MS = 5e3;
    HTTP2_SESSION_ESTABLISH_TIMEOUT_CONFIG = "http2_session_establish_timeout";
  }
});
function createAbortErrorAndTimeoutInterceptor(getNetworkId, callbackFn, timeoutMs) {
  return next => async req => {
    let timeoutId;
    let finished2 = false;
    const networkErroredFuture = new Promise((_resolve, reject2) => {
      const startingNetworkId = getNetworkId();
      timeoutId = setTimeout(() => {
        if (!finished2) {
          wrapCallbackInTryCatch(() => callbackFn(startingNetworkId).then(didNetworkChange => {
            if (didNetworkChange) {
              reject2(new Error("Network disconnected"));
            }
          }));
        }
      }, timeoutMs);
      if (req.signal) {
        req.signal.addEventListener("abort", () => {
          clearTimeout(timeoutId);
          if (!finished2) {
            wrapCallbackInTryCatch(callbackFn);
          }
        });
      }
    });
    try {
      const result = await Promise.race([next(req), networkErroredFuture]);
      if (result === void 0) {
        throw new Error("Network timeout");
      }
      finished2 = true;
      clearTimeout(timeoutId);
      return result;
    } catch (error3) {
      clearTimeout(timeoutId);
      wrapCallbackInTryCatch(callbackFn);
      throw error3;
    }
  };
}
function wrapCallbackInTryCatch(callbackFn) {
  try {
    const result = callbackFn();
    return result;
  } catch (error3) {
    return false;
  }
}
var init_ipChangeMonitor = __esm({
  "../cursor-network/dist/transport/ipChangeMonitor.js"() {
    "use strict";
  }
});
var NetworkChangeMonitor;
var init_networkChangeMonitor = __esm({
  "../cursor-network/dist/transport/networkChangeMonitor.js"() {
    "use strict";

    NetworkChangeMonitor = class {
      constructor(_host, _throttleIntervalInMillis, _callbackFn) {
        this._networkId = 0;
      }
      get networkId() {
        return this._networkId;
      }
      async triggerCallbackIfDisconnected(_backendUrl, _accessToken) {
        return {
          isDisconnected: false
        };
      }
      dispose() {}
    };
  }
});
var SCMService;