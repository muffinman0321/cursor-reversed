function readForeignConnectError(error3, ConnectErrorClass) {
  if (error3 instanceof ConnectErrorClass || !(error3 instanceof Error) || error3.name !== "ConnectError") {
    return void 0;
  }
  const code = "code" in error3 ? error3.code : void 0;
  if (typeof code !== "number") {
    return void 0;
  }
  const rawMessage = "rawMessage" in error3 ? error3.rawMessage : void 0;
  const metadata = "metadata" in error3 ? error3.metadata : void 0;
  const details = "details" in error3 ? error3.details : void 0;
  return {
    message: error3.message,
    rawMessage: typeof rawMessage === "string" ? rawMessage : void 0,
    code,
    metadata: metadata instanceof Headers ? metadata : void 0,
    details: Array.isArray(details) ? details.filter(isRawErrorDetail) : [],
    cause: error3.cause
  };
}
var RUN_INFERENCE, BACKEND_RESPONSE_REDECODED_METRIC;
var init_backend_transport = __esm({
  "../agent-host/dist/harness-generation/backend-transport.js"() {
    "use strict";

    init_inference_pb();
    init_error_message();
    RUN_INFERENCE = {
      service: "aiserver.v1.InferenceService",
      method: "RunInference"
    };
    BACKEND_RESPONSE_REDECODED_METRIC = "agent_host.module.backend_response_redecoded";
  }
});
var EXEC_HEARTBEAT_TIMEOUT_MS, logger155, SimpleExecManager;
var init_simple_exec_manager = __esm({
  "../agent-exec/dist/simple-exec-manager.js"() {
    "use strict";

    init_dist();
    init_exec_pb();
    init_privacy_mode_pb();
    init_agent_v1();
    init_dist12();
    init_dist3();
    EXEC_HEARTBEAT_TIMEOUT_MS = 1e4;
    logger155 = createLogger("SimpleExecManager");
    SimpleExecManager = class {
      constructor(ctx, client, server, nextId = 0, streamMap = new Map()) {
        this.ctx = ctx;
        this.client = client;
        this.server = server;
        this.nextId = nextId;
        this.streamMap = streamMap;
        this.heartbeatTimers = new Map();
        void this.run();
        this.ctx.signal.addEventListener("abort", () => {
          const idsToAbort = Array.from(this.streamMap.keys());
          for (const id of idsToAbort) {
            this.clearHeartbeatTimer(id);
            void this.writeAbort(id);
          }
        }, {
          once: true
        });
      }
      async writeAbort(id) {
        try {
          await this.client.write(toRedactedExecServerControlMessage(new ExecServerControlMessage({
            message: {
              case: "abort",
              value: new ExecServerAbort({
                id
              })
            }
          }), PrivacyMode.UNSPECIFIED));
        } catch (error3) {
          logger155.debug(this.ctx, "exec abort not delivered; client stream closed", {
            id,
            error: error3
          });
        }
      }
      startHeartbeatTimer(id) {
        this.clearHeartbeatTimer(id);
        this.heartbeatTimers.set(id, setTimeout(() => {
          this.heartbeatTimers.delete(id);
          const streamResolver = this.streamMap.get(id);
        }, EXEC_HEARTBEAT_TIMEOUT_MS));
      }
      clearHeartbeatTimer(id) {
        const timer2 = this.heartbeatTimers.get(id);
        if (timer2) {
          clearTimeout(timer2);
          this.heartbeatTimers.delete(id);
        }
      }
      async run() {
        for await (const message of this.server) {
          if (isRedactedExecClientMessage(message)) {
            this.startHeartbeatTimer(message.id);
            const streamResolver = this.streamMap.get(message.id);
            if (streamResolver) {
              try {
                await streamResolver.write(message);
              } catch (error3) {
                if (!(error3 instanceof WriteIterableClosedError)) {
                  throw error3;
                }
              }
            } else {
              logger155.error(this.ctx, "no resolver found for message", {
                message: fromRedactedExecClientMessage(message, PrivacyCapability.STORAGE_FOR_LOGGING, {
                  enforcing: true,
                  redactUnallowedFieldsInsteadOfThrowing: true
                })
              });
            }
          } else {
            if (message.message.case === "heartbeat") {
              this.startHeartbeatTimer(message.message.value.id);
            } else if (message.message.case === "streamClose") {
              this.clearHeartbeatTimer(message.message.value.id);
              const id = message.message.value.id;
              const streamResolver = this.streamMap.get(id);
              if (streamResolver) {
                streamResolver.close();
                this.streamMap.delete(id);
              }
            } else if (message.message.case === "throw") {
              this.clearHeartbeatTimer(message.message.value.id);
              const throwId = message.message.value.id;
              const streamResolver = this.streamMap.get(throwId);
              if (streamResolver) {
                const err = new Error(message.message.value.error.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
                if (message.message.value.stackTrace) {
                  err.stack = message.message.value.stackTrace.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
                }
                if (message.message.value.errorCode === "EXEC_BACKEND_UNAVAILABLE") {
                  err.name = "ExecBackendUnavailableError";
                } else if (message.message.value.errorCode === "AGENT_EXEC_STREAM_START_TIMEOUT") {
                  err.name = "AgentExecStreamStartTimeoutError";
                }
                streamResolver.throw(err);
                this.streamMap.delete(throwId);
              }
            }
          }
        }
      }
      async *createExecInstance(ctx, argsSerializer) {
        const id = this.nextId++;
        const redactedReq = argsSerializer(id);
        const streamResolver = createWritableIterable();
        this.streamMap.set(id, streamResolver);
        if (ctx.signal) {
          if (ctx.signal.aborted) {
            streamResolver.close();
            this.streamMap.delete(id);
          } else {
            ctx.signal.addEventListener("abort", () => {
              this.clearHeartbeatTimer(id);
              void this.writeAbort(id);
            }, {
              once: true
            });
          }
        }
        await this.client.write(redactedReq);
        this.startHeartbeatTimer(id);
        try {
          for await (const redactedMessage of streamResolver) {
            yield redactedMessage;
          }
        } finally {
          this.clearHeartbeatTimer(id);
          this.streamMap.delete(id);
        }
      }
    };
  }
});
var RedactedToPlainExecManagerAdapter;
var init_server4 = __esm({
  "../agent-exec/dist/server.js"() {
    "use strict";

    init_privacy_mode_pb();
    init_agent_v1();
    init_dist12();
    init_simple_exec_manager();
    RedactedToPlainExecManagerAdapter = class {
      constructor(redacted, privacyMode = PrivacyMode.UNSPECIFIED) {
        this.redacted = redacted;
        this.privacyMode = privacyMode;
      }
      async *createExecInstance(ctx, argsSerializer) {
        const redactedSerializer = id => toRedactedExecServerMessage(argsSerializer(id), this.privacyMode);
        for await (const msg of this.redacted.createExecInstance(ctx, redactedSerializer)) {
          yield fromRedactedExecClientMessage(msg, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        }
      }
    };
  }
});
var PROJECTED_MAX_BATCH_ITEMS, NoDelayGetBlobShadowCoalescer;
var init_shadow_get_blob_coalescer = __esm({
  "../agent-kv/dist/shadow-get-blob-coalescer.js"() {
    "use strict";

    PROJECTED_MAX_BATCH_ITEMS = 32;
    NoDelayGetBlobShadowCoalescer = class {
      constructor() {
        this.sealedEligibleRemoteGetCount = 0;
        this.sealedBatchWidthMax = 0;
        this.sealedProjectedPostCount = 0;
        this.openBatchWidth = 0;
        this.sealScheduled = false;
      }
      observe() {
        this.openBatchWidth++;
        if (this.sealScheduled) {
          return;
        }
        this.sealScheduled = true;
        queueMicrotask(() => {
          this.sealOpenBatch();
        });
      }
      getSnapshot() {
        const eligibleRemoteGetCount = this.sealedEligibleRemoteGetCount + this.openBatchWidth;
        const projectedPostCount = this.sealedProjectedPostCount + (this.openBatchWidth > 0 ? Math.ceil(this.openBatchWidth / PROJECTED_MAX_BATCH_ITEMS) : 0);
        return {
          eligibleRemoteGetCount,
          batchWidthMax: Math.max(this.sealedBatchWidthMax, this.openBatchWidth),
          projectedPostCount
        };
      }
      sealOpenBatch() {
        const width = this.openBatchWidth;
        this.openBatchWidth = 0;
        this.sealScheduled = false;
        if (width === 0) {
          return;
        }
        this.sealedEligibleRemoteGetCount += width;
        this.sealedBatchWidthMax = Math.max(this.sealedBatchWidthMax, width);
        this.sealedProjectedPostCount += Math.ceil(width / PROJECTED_MAX_BATCH_ITEMS);
      }
    };
  }
});
var __addDisposableResource114, __disposeResources114, logger156, getBlobLatency, setBlobLatency, RemoteKvManager;
var init_remote3 = __esm({
  "../agent-kv/dist/remote.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_exec_pb();
    init_kv_pb();
    init_privacy_mode_pb();
    init_agent_v1();
    init_dist12();
    init_blob_store();
    init_shadow_get_blob_coalescer();
    __addDisposableResource114 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources114 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    logger156 = createLogger("RemoteKvManager");
    getBlobLatency = createHistogram("agent_kv.remote.get_blob.duration_ms", {
      description: "Duration of getBlob operations in milliseconds"
    });
    setBlobLatency = createHistogram("agent_kv.remote.set_blob.duration_ms", {
      description: "Duration of setBlob operations in milliseconds"
    });
    RemoteKvManager = class {
      constructor(listeningCtx, serverStream, clientStream, options2 = {}) {
        this.serverStream = serverStream;
        this.clientStream = clientStream;
        this.pendingRequests = new Map();
        this.nextId = 0;
        this.getBlobShadowCoalescer = options2.observeGetBlobShadowBatches === true ? new NoDelayGetBlobShadowCoalescer() : void 0;
        this.startListening(listeningCtx);
      }
      getBlobShadowSnapshot() {
        return this.getBlobShadowCoalescer?.getSnapshot();
      }
      rejectPendingRequests(error3) {
        for (const [_id, {
          reject: reject2
        }] of this.pendingRequests) {
          reject2(error3);
        }
        this.pendingRequests.clear();
      }
      async startListening(ctx) {
        try {
          for await (const message of this.clientStream) {
            this.handleClientMessage(ctx, message);
          }
          this.rejectPendingRequests(new Error("KV stream closed"));
        } catch (error3) {
          logger156.error(ctx, "Error in KV manager listener:", error3);
          this.rejectPendingRequests(new Error("KV stream closed"));
        }
      }
      handleClientMessage(ctx, message) {
        const id = message.id;
        const pending = this.pendingRequests.get(id);
        if (!pending) {
          logger156.warn(ctx, "Received KV response for unknown request ID", {
            id
          });
          return;
        }
        this.pendingRequests.delete(id);
        pending.resolve(message);
      }
      async getBlob(ctx, blobId) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource114(env_1, createSpan(ctx.withName("RemoteKvManager.getBlob")), false);
          const startTime = performance.now();
          try {
            const id = this.nextId++;
            let resolve31;
            let reject2;
            const promise = new Promise((res, rej) => {
              resolve31 = res;
              reject2 = rej;
            });
            this.pendingRequests.set(id, {
              resolve: resolve31,
              reject: reject2
            });
            this.getBlobShadowCoalescer?.observe();
            const spanContextData = getSpanContextData(span.ctx);
            await this.serverStream.write(toRedactedKvServerMessage(new KvServerMessage({
              id,
              message: {
                case: "getBlobArgs",
                value: {
                  blobId: toUint8Array(blobId)
                }
              },
              spanContext: spanContextData ? new SpanContext(spanContextData) : void 0
            }), PrivacyMode.UNSPECIFIED));
            const response = await promise;
            if (response.message.case !== "getBlobResult") {
              throw new Error(`Unexpected response type: ${response.message.case}`);
            }
            if (response.message.value.error) {
              throw new Error(response.message.value.error.message.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
            }
            span.span.setAttribute("blobLength", response.message.value.blobData?.length ?? 0);
            return response.message.value.blobData?.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
          } finally {
            const duration3 = performance.now() - startTime;
            getBlobLatency.histogram(ctx, duration3);
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources114(env_1);
        }
      }
      async setBlob(ctx, blobId, blobData) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource114(env_2, createSpan(ctx.withName("RemoteKvManager.setBlob")), false);
          span.span.setAttribute("blobLength", blobData.length);
          const startTime = performance.now();
          try {
            const id = this.nextId++;
            let resolve31;
            let reject2;
            const promise = new Promise((res, rej) => {
              resolve31 = res;
              reject2 = rej;
            });
            this.pendingRequests.set(id, {
              resolve: resolve31,
              reject: reject2
            });
            const spanContextData = getSpanContextData(span.ctx);
            await this.serverStream.write(toRedactedKvServerMessage(new KvServerMessage({
              id,
              message: {
                case: "setBlobArgs",
                value: {
                  blobId: toUint8Array(blobId),
                  blobData: toUint8Array(blobData)
                }
              },
              spanContext: spanContextData ? new SpanContext(spanContextData) : void 0
            }), PrivacyMode.UNSPECIFIED));
            const response = await promise;
            if (response.message.case !== "setBlobResult") {
              throw new Error(`Unexpected response type: ${response.message.case}`);
            }
            if (response.message.value.error) {
              throw new Error(response.message.value.error.message.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
            }
          } finally {
            const duration3 = performance.now() - startTime;
            setBlobLatency.histogram(ctx, duration3);
          }
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources114(env_2);
        }
      }
      async setBlobLocallyOnly(_ctx, _blobId, _blobData) {
        return Promise.resolve();
      }
      flush(_ctx) {
        return Promise.resolve();
      }
    };
  }
});
var init_server5 = __esm({
  "../agent-kv/dist/server.js"() {
    "use strict";

    init_remote3();
  }
});
var __classPrivateFieldGet11, __classPrivateFieldSet8, _DrainingWritable_out, _DrainingWritable_unread, _DrainingWritable_closed, DrainingWritable;
var init_draining_writable = __esm({
  "../agent-host/dist/harness-generation/draining-writable.js"() {
    "use strict";

    init_dist3();
    __classPrivateFieldGet11 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    __classPrivateFieldSet8 = function (receiver, state, value, kind, f2) {
      if (kind === "m") throw new TypeError("Private method is not writable");
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a setter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return kind === "a" ? f2.call(receiver, value) : f2 ? f2.value = value : state.set(receiver, value), value;
    };
    DrainingWritable = class {
      constructor() {
        _DrainingWritable_out.set(this, createWritableIterable());
        _DrainingWritable_unread.set(this, new Set());
        _DrainingWritable_closed.set(this, false);
      }
      write(value) {
        if (__classPrivateFieldGet11(this, _DrainingWritable_closed, "f")) {
          return Promise.resolve();
        }
        const written = __classPrivateFieldGet11(this, _DrainingWritable_out, "f").write(value).catch(error3 => {
          if (!__classPrivateFieldGet11(this, _DrainingWritable_closed, "f")) {
            throw error3;
          }
        });
        __classPrivateFieldGet11(this, _DrainingWritable_unread, "f").add(written);
        const read = () => {
          __classPrivateFieldGet11(this, _DrainingWritable_unread, "f").delete(written);
        };
        written.then(read, read);
        return written;
      }
      closeWhenRead() {
        __classPrivateFieldSet8(this, _DrainingWritable_closed, true, "f");
        void Promise.allSettled(__classPrivateFieldGet11(this, _DrainingWritable_unread, "f")).then(() => __classPrivateFieldGet11(this, _DrainingWritable_out, "f").close());
      }
      close() {
        __classPrivateFieldSet8(this, _DrainingWritable_closed, true, "f");
        __classPrivateFieldGet11(this, _DrainingWritable_out, "f").close();
      }
      [(_DrainingWritable_out = new WeakMap(), _DrainingWritable_unread = new WeakMap(), _DrainingWritable_closed = new WeakMap(), Symbol.asyncIterator)]() {
        return __classPrivateFieldGet11(this, _DrainingWritable_out, "f")[Symbol.asyncIterator]();
      }
    };
  }
});
function closedBeforeAnswer() {
  return new InteractionListenerStreamClosedError("agent harness: client stream closed before the query was answered");
}
var StreamInteractionListener;
var init_stream_interaction_listener = __esm({
  "../agent-host/dist/harness-generation/stream-interaction-listener.js"() {
    "use strict";

    init_dist7();
    init_error_message();
    StreamInteractionListener = class {
      constructor(out, log5) {
        this.out = out;
        this.log = log5;
        this.pending = new Map();
        this.postTurnEndedWork = [];
        this.closed = false;
      }
      handleResponse(response) {
        const waiter = this.pending.get(response.id);
        if (waiter === void 0) {
          this.log(`interaction response for unknown query id ${response.id} dropped`);
          return;
        }
        this.pending.delete(response.id);
        waiter.resolve(response);
      }
      close() {
        if (this.closed) {
          return;
        }
        this.closed = true;
        for (const [id, waiter] of this.pending) {
          if (!waiter.held) {
            continue;
          }
          this.pending.delete(id);
          waiter.reject(closedBeforeAnswer());
        }
      }
      async sendUpdate(_ctx, update) {
        try {
          await this.out.write(update);
        } catch (error3) {
          throw new InteractionListenerStreamClosedError(error3 instanceof Error ? error3.message : "response stream write failed", {
            cause: error3
          });
        }
      }
      async query(_ctx, query) {
        if (this.closed) {
          throw new InteractionListenerStreamClosedError("agent harness: client stream already closed");
        }
        const {
          promise,
          resolve: resolve31,
          reject: reject2
        } = Promise.withResolvers();
        const waiter = {
          resolve: resolve31,
          reject: reject2,
          held: false
        };
        this.pending.set(query.id, waiter);
        try {
          await this.out.write(query);
        } catch (error3) {
          this.pending.delete(query.id);
          throw new InteractionListenerStreamClosedError(error3 instanceof Error ? error3.message : "response stream write failed", {
            cause: error3
          });
        }
        if (this.closed && this.pending.delete(query.id)) {
          throw closedBeforeAnswer();
        }
        waiter.held = true;
        return promise;
      }
      enqueuePostTurnEndedWork(work) {
        this.postTurnEndedWork.push(work);
      }
      async flushPostTurnEndedWork(_ctx) {
        const work = this.postTurnEndedWork;
        this.postTurnEndedWork = [];
        await Promise.all(work.map(async fn => {
          try {
            await fn();
          } catch (error3) {
            this.log(`post-turn-ended work failed: ${errorMessage(error3)}`);
          }
        }));
      }
    };
  }
});
function heartbeatFrame() {
  return new AgentServerMessage({
    message: {
      case: "interactionUpdate",
      value: {
        message: {
          case: "heartbeat",
          value: new HeartbeatUpdate()
        }
      }
    }
  });
}
function wireTtftBreakdown(breakdown) {
  return new TtftBreakdown({
    serverFirstTokenMs: breakdown.serverFirstTokenMs,
    preStreamSetupMs: breakdown.preStreamSetupMs,
    waitForFirstEventMs: breakdown.waitForFirstEventMs,
    ...(breakdown.providerTtftMs === void 0 ? {} : {
      providerTtftMs: breakdown.providerTtftMs
    }),
    slowPoolWaitMs: breakdown.slowPoolWaitMs,
    ...(breakdown.clientPrepMs === void 0 ? {} : {
      clientPrepMs: breakdown.clientPrepMs
    }),
    clientClock: breakdown.clock === "client"
  });
}
function asListable(accessor) {
  return {
    get: resource => accessor.get(resource),
    entries: () => []
  };
}
function headerValue(headers, name17) {
  const value = headers.get(name17);
  return value === null || value === "" ? void 0 : value;
}
function withHostTurnFailureHold(ctx, services, requestHeader2) {
  const {
    holdTurnFailure
  } = services;
  const originalRequestId = headerValue(requestHeader2, "x-original-request-id");
  const attemptRequestId = headerValue(requestHeader2, "x-request-id");
  if (holdTurnFailure === void 0 || originalRequestId === void 0 || attemptRequestId === void 0) {
    return ctx;
  }
  const attempt = {
    originalRequestId,
    attemptRequestId
  };
  return ctx.with(localLoopRunFailureSinkKey, {
    book: record3 => {
      try {
        holdTurnFailure(attempt, record3);
      } catch (error3) {
        services.log(`turn teardown not held, recording it now: ${errorMessage(error3)}`);
        record3();
      }
    }
  });
}
function runOptionsFromRequest(request3, requestHeader2, seam) {
  const conversationId = request3.conversationId ?? headerValue(requestHeader2, "x-conversation-id") ?? "";
  const options2 = {
    conversationId,
    ...(request3.conversationGroupId === void 0 ? {} : {
      conversationGroupId: request3.conversationGroupId
    }),
    ...(request3.agentSessionId === void 0 ? {} : {
      agentSessionId: request3.agentSessionId
    }),
    ...(request3.nextInteractionQueryId === void 0 ? {} : {
      nextInteractionQueryId: request3.nextInteractionQueryId
    }),
    generationUUID: request3.runId ?? headerValue(requestHeader2, "x-original-request-id") ?? headerValue(requestHeader2, "x-request-id"),
    ...(headerValue(requestHeader2, "x-request-id") === void 0 ? {} : {
      firstAttemptRequestId: headerValue(requestHeader2, "x-request-id")
    }),
    ...(headerValue(requestHeader2, "x-parent-request-id") === void 0 ? {} : {
      parentRequestId: headerValue(requestHeader2, "x-parent-request-id")
    }),
    ...(headerValue(requestHeader2, "x-root-parent-request-id") === void 0 ? {} : {
      rootParentRequestId: headerValue(requestHeader2, "x-root-parent-request-id")
    }),
    ...(headerValue(requestHeader2, "x-parent-agent-tool-call-id") === void 0 ? {} : {
      parentAgentToolCallId: headerValue(requestHeader2, "x-parent-agent-tool-call-id")
    }),
    ...(headerValue(requestHeader2, "x-direct-meta-parent-child-subagent") === "true" ? {
      directMetaParentChildSubagent: true
    } : {}),
    ...(request3.suppressSubagentProgressUpdateTool === void 0 ? {} : {
      suppressSubagentProgressUpdateTool: request3.suppressSubagentProgressUpdateTool
    }),
    ...(request3.mcpFileSystemOptions === void 0 ? {} : {
      mcpFileSystemOptions: request3.mcpFileSystemOptions
    }),
    ...(request3.customSystemPrompt === void 0 ? {} : {
      customSystemPrompt: request3.customSystemPrompt
    }),
    ...(request3.harness === void 0 ? {} : {
      harness: request3.harness
    }),
    ...(request3.computerUseCoordinateMode === "pixels" || request3.computerUseCoordinateMode === "percent" ? {
      computerUseCoordinateMode: request3.computerUseCoordinateMode
    } : {}),
    ...(request3.excludeWorkspaceContext === void 0 ? {} : {
      excludeWorkspaceContext: request3.excludeWorkspaceContext
    }),
    ...(request3.requestedModel === void 0 ? {} : {
      requestedModel: request3.requestedModel
    }),
    ...(request3.devRawModelSlug === void 0 ? {} : {
      devRawModelSlug: request3.devRawModelSlug
    }),
    ...(request3.selectedSubagentModels.length === 0 ? {} : {
      selectedSubagentModels: request3.selectedSubagentModels
    }),
    ...(request3.subagentModelOverrides.length === 0 ? {} : {
      subagentModelOverrides: request3.subagentModelOverrides
    }),
    ...(request3.selectedSubagentModelDetails.length === 0 ? {} : {
      selectedSubagentModelsLegacy: request3.selectedSubagentModelDetails
    }),
    ...(request3.subagentTypeName === void 0 ? {} : {
      subagentTypeName: request3.subagentTypeName
    }),
    ...(request3.clientSupportsInlineImages === void 0 ? {} : {
      clientSupportsInlineImages: request3.clientSupportsInlineImages
    }),
    ...(request3.clientSupportsPreviewCard === void 0 ? {} : {
      clientSupportsPreviewCard: request3.clientSupportsPreviewCard
    }),
    ...(request3.startedAsNewProject === void 0 ? {} : {
      startedAsNewProject: request3.startedAsNewProject
    }),
    ...(request3.firstProjectOnboarding === void 0 ? {} : {
      firstProjectOnboarding: request3.firstProjectOnboarding
    }),
    ...(request3.clientSupportsSendToUser === void 0 ? {} : {
      clientSupportsSendToUser: request3.clientSupportsSendToUser
    }),
    ...(request3.clientSupportsRoutedModelUpdate === void 0 ? {} : {
      clientSupportsRoutedModelUpdate: request3.clientSupportsRoutedModelUpdate
    }),
    ...(request3.canCreateCloudSubagents === void 0 ? {} : {
      canCreateCloudSubagents: request3.canCreateCloudSubagents
    }),
    ...seam,
    enableAgentRetries: false
  };
  return options2;
}
function parseAnnotationsJson2(json2) {
  return json2 === void 0 || json2 === "" ? void 0 : parseJsonObject3(json2);
}
function mcpToolsFromRequest(request3) {
  return (request3.mcpTools?.mcpTools ?? []).map(tool => {
    const outputSchema = parseMcpOutputSchemaJson(tool.outputSchemaJson);
    const annotations = parseAnnotationsJson2(tool.annotationsJson);
    return {
      clientKey: tool.providerIdentifier,
      name: tool.name,
      providerIdentifier: tool.providerIdentifier,
      toolName: tool.toolName,
      description: tool.description,
      inputSchema: mcpInputSchemaToJson(tool) ?? {},
      ...(outputSchema === void 0 ? {} : {
        outputSchema
      }),
      ...(annotations === void 0 ? {} : {
        annotations
      })
    };
  });
}
function toConnectError3(error3) {
  if (error3 instanceof ConnectError) {
    return error3;
  }
  const message = errorMessage(error3);
  if (error3 instanceof CancelledError) {
    const details = error3.displayInfo?.errorDetails;
    const code = error3.displayInfo?.connectCode ?? Code.Canceled;
    return new ConnectError(withoutCodePrefix(message, code), code, void 0, details === void 0 ? void 0 : [withRelayedAttemptFailure(details, localLoopRelayedFailure(error3))]);
  }
  if (error3 instanceof AgentError) {
    const agentError = error3;
    const display = agentError.displayInfo;
    const isRetryable = isHostRetryable(agentError);
    const code = display?.connectCode ?? (isRetryable ? Code.Unavailable : Code.FailedPrecondition);
    const hasCopy = Boolean(display?.title) || Boolean(display?.detail);
    const details = display?.errorDetails ?? (hasCopy ? new ErrorDetails({
      error: display?.errorCode ?? ErrorDetails_Error.CUSTOM_MESSAGE,
      details: new CustomErrorDetails({
        title: display?.title,
        detail: display?.detail,
        isRetryable
      })
    }) : new ErrorDetails({
      error: isRetryable ? ErrorDetails_Error.UNSPECIFIED : ErrorDetails_Error.CUSTOM_MESSAGE
    }));
    return new ConnectError(withoutCodePrefix(message, code), code, void 0, [withRelayedAttemptFailure(details, localLoopRelayedFailure(agentError))], agentError);
  }
  if (error3 instanceof Error && error3.name === "AbortError") {
    return new ConnectError(message, Code.Canceled, void 0, void 0, error3);
  }
  return new ConnectError(message, Code.Internal, void 0, void 0, error3);
}
function isHostRetryable(error3) {
  return error3.displayInfo?.isRetryable ?? error3.kind === "RetriableError";
}
function isLoopFailure(error3) {
  const chain = [];
  for (let current = error3; current instanceof Error; current = current.cause) {
    if (chain.includes(current)) {
      break;
    }
    chain.push(current);
  }
  const ruledOut = chain.some(link => link instanceof CancelledError || link instanceof ConnectError || link.name === "AbortError" || link instanceof AgentError && (link.kind !== "RetriableError" || link.displayInfo !== void 0 || isTransportError(link)));
  const thrown = chain.find(link => !(link instanceof AgentError));
  return !ruledOut && thrown !== void 0 && classifyTurnError(thrown) === "loop";
}
function toRelayedError(error3) {
  const relayed = toConnectError3(error3);
  if (!(error3 instanceof ConnectError) && isLoopFailure(error3)) {
    relayed.metadata.set(HARNESS_FAILURE_METADATA, HARNESS_LOOP_FAILURE);
  }
  return relayed;
}