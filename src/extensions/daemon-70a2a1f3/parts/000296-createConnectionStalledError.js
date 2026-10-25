function createConnectionStalledError(options2) {
  const {
    cause,
    requestId,
    transportErrorRetries,
    connectCode
  } = options2;
  if (!hasTransportRetryCount(transportErrorRetries)) {
    return stampConnectionStalled(new RetriableError("Connection stalled", {
      cause,
      requestId,
      displayInfo: {
        title: "Connection stalled",
        detail: "The connection stalled. Please try again.",
        isRetryable: true,
        connectCode
      }
    }));
  }
  return stampConnectionStalled(new RetriableError("Connection stalled repeatedly", {
    cause,
    requestId,
    displayInfo: {
      title: "Connection stalled",
      detail: `The connection stalled ${failedAttempts(transportErrorRetries)} times. Please check your network connection and try again.`,
      isRetryable: true,
      connectCode
    }
  }));
}
function createConnectionFailedError(options2) {
  const {
    cause,
    requestId,
    transportErrorRetries,
    connectCode
  } = options2;
  if (!hasTransportRetryCount(transportErrorRetries)) {
    return new RetriableError("Connection failed", {
      cause,
      requestId,
      displayInfo: {
        title: "Connection failed",
        detail: "The connection was interrupted. Please check your network connection and try again.",
        isRetryable: true,
        connectCode
      }
    });
  }
  return new RetriableError("Connection failed repeatedly", {
    cause,
    requestId,
    displayInfo: {
      title: "Connection failed",
      detail: `The connection failed ${failedAttempts(transportErrorRetries)} times. Please check your network connection and try again.`,
      isRetryable: true,
      connectCode
    }
  });
}
function createServerFailedError(options2) {
  const {
    classified,
    requestId,
    serverErrorRetries
  } = options2;
  const displayInfo = classified.displayInfo;
  return new RetriableError(classified.message, {
    cause: classified.cause,
    requestId,
    displayInfo: {
      ...displayInfo,
      title: displayInfo?.title || "Server error",
      detail: displayInfo?.detail || `The server failed ${failedAttempts(serverErrorRetries)} times. Please try again, or contact support if the issue persists.`,
      isRetryable: true
    }
  });
}
function isNonUserTransportCancel(classified) {
  let current = classified.cause;
  for (let depth = 0; depth < 10 && current !== void 0; depth++) {
    if (current instanceof Error && current.name === "AbortError") {
      return true;
    }
    if (isConnectError(current) && (current.code === Code.Canceled || current.code === Code.Aborted)) {
      return true;
    }
    current = current !== null && typeof current === "object" && "cause" in current ? current.cause : void 0;
  }
  return false;
}
function isBackendTypedCancellation(classified) {
  const code = classified.displayInfo?.errorCode;
  return code !== void 0 && CANCELLED_CODES.has(code);
}
function shouldRetryInferenceRequestError(error3) {
  const inferenceErrorType = error3.displayInfo?.inferenceRequestErrorType;
  if (inferenceErrorType === void 0) {
    return false;
  }
  return !INFERENCE_ERROR_RETRY_DENYLIST.some(deniedType => deniedType === inferenceErrorType);
}
var AgentError, RetriableError, ActionRequiredError, NonRetriableError, MaxStepsReachedError, MaxStepsUnsupportedError, CancelledError, AUTH_CODES, UPGRADE_CODES, PAYMENT_CODES, CONFIG_CODES, CANCELLED_CODES, TERMINAL_MESSAGE_CODES, TERMINAL_CONNECT_CODE_TITLES, TRANSPORT_PATTERNS, NETWORK_ERRNO_CODES, NETWORK_ERRNO_RE, INFERENCE_ERROR_RETRY_DENYLIST, INFERENCE_REQUEST_ERROR_TYPE_HEADER, AGENT_WEBSOCKET_DELIVERY_AMBIGUOUS_ERROR_NAME, SUMMARY_PLACEHOLDER_REJECTED_ERROR_NAME, DISK_FULL_MESSAGE, SQLITE_FULL;
var init_errors2 = __esm({
  "../agent-client/dist/errors.js"() {
    "use strict";

    init_dist5();
    init_utils_pb2();
    init_esm3();
    init_relayed_attempt_failure();
    AgentError = class extends Error {
      constructor(message, options2 = {}) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
        this.cause = options2.cause;
        this.requestId = options2.requestId;
        this.displayInfo = options2.displayInfo;
        this.isTransport = options2.isTransport;
      }
      get name() {
        return this.kind;
      }
    };
    RetriableError = class extends AgentError {
      get kind() {
        return "RetriableError";
      }
    };
    ActionRequiredError = class extends AgentError {
      constructor(message, action, options2 = {}) {
        super(message, options2);
        this.action = action;
      }
      get kind() {
        return "ActionRequiredError";
      }
    };
    NonRetriableError = class extends AgentError {
      get kind() {
        return "NonRetriableError";
      }
    };
    MaxStepsReachedError = class extends NonRetriableError {
      constructor(maxSteps, options2 = {}) {
        const message = `Stopped at this turn's step limit (${maxSteps}).`;
        super(message, {
          ...options2,
          displayInfo: {
            ...options2.displayInfo,
            title: "Maximum steps reached",
            detail: message,
            isRetryable: false
          }
        });
        this.maxSteps = maxSteps;
      }
      get kind() {
        return "MaxStepsReachedError";
      }
    };
    MaxStepsUnsupportedError = class extends NonRetriableError {
      constructor(maxSteps) {
        const message = `This turn's step limit (${maxSteps}) needs an in-process agent loop; the network client cannot send it.`;
        super(message, {
          displayInfo: {
            title: "Step limit not supported",
            detail: message,
            isRetryable: false
          }
        });
        this.maxSteps = maxSteps;
      }
    };
    CancelledError = class extends AgentError {
      get kind() {
        return "CancelledError";
      }
    };
    AUTH_CODES = new Set([ErrorDetails_Error.NOT_LOGGED_IN, ErrorDetails_Error.AGENT_REQUIRES_LOGIN, ErrorDetails_Error.AUTH_TOKEN_NOT_FOUND, ErrorDetails_Error.AUTH_TOKEN_EXPIRED, ErrorDetails_Error.INVALID_AUTH_ID, ErrorDetails_Error.UNAUTHORIZED, ErrorDetails_Error.GITHUB_NO_USER_CREDENTIALS, ErrorDetails_Error.GITHUB_USER_NO_ACCESS]);
    UPGRADE_CODES = new Set([ErrorDetails_Error.FREE_USER_USAGE_LIMIT, ErrorDetails_Error.FREE_USER_RATE_LIMIT_EXCEEDED, ErrorDetails_Error.PRO_USER_ONLY, ErrorDetails_Error.PRO_USER_USAGE_LIMIT, ErrorDetails_Error.PRO_USER_RATE_LIMIT_EXCEEDED, ErrorDetails_Error.RATE_LIMITED, ErrorDetails_Error.RATE_LIMITED_CHANGEABLE, ErrorDetails_Error.GENERIC_RATE_LIMIT_EXCEEDED]);
    PAYMENT_CODES = new Set([ErrorDetails_Error.USAGE_PRICING_REQUIRED, ErrorDetails_Error.USAGE_PRICING_REQUIRED_CHANGEABLE]);
    CONFIG_CODES = new Set([ErrorDetails_Error.BAD_API_KEY, ErrorDetails_Error.BAD_USER_API_KEY, ErrorDetails_Error.OUTDATED_CLIENT]);
    CANCELLED_CODES = new Set([ErrorDetails_Error.USER_ABORTED_REQUEST, ErrorDetails_Error.DEBOUNCED]);
    TERMINAL_MESSAGE_CODES = new Set([ErrorDetails_Error.CUSTOM_MESSAGE]);
    TERMINAL_CONNECT_CODE_TITLES = new Map([[Code.PermissionDenied, "Permission Denied"]]);
    TRANSPORT_PATTERNS = ["NGHTTP2", "ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EPIPE", "socket hang up", "Premature close", "UND_ERR_SOCKET", "ERR_STREAM", "protocol error", "http/2 stream", "ERR_HTTP2_SESSION_ERROR", "Session closed with error code", "connection aborted"];
    NETWORK_ERRNO_CODES = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL", "ENODATA", "ESERVFAIL", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ECONNABORTED"]);
    NETWORK_ERRNO_RE = new RegExp(`\\b(${[...NETWORK_ERRNO_CODES].join("|")})\\b`);
    INFERENCE_ERROR_RETRY_DENYLIST = ["IMAGE_TOO_LARGE", "MAX_TOKENS", "CONVERSATION_TOO_LONG", "CONTENT_POLICY", "DEPRECATED", "MAX_MODE_REQUIRED", "MODEL_NO_LONGER_SUPPORTED", "UNSUPPORTED_REGION", "OUTDATED_CLIENT"];
    INFERENCE_REQUEST_ERROR_TYPE_HEADER = "x-cursor-inference-request-error-type";
    AGENT_WEBSOCKET_DELIVERY_AMBIGUOUS_ERROR_NAME = "AgentWebSocketDeliveryAmbiguousError";
    SUMMARY_PLACEHOLDER_REJECTED_ERROR_NAME = "SummaryPlaceholderRejectedError";
    DISK_FULL_MESSAGE = "Out of disk space. Free some space and try again.";
    SQLITE_FULL = 13;
  }
});
var __addDisposableResource5, __disposeResources5, LostConnection, ClientExecController;
var init_exec_controller = __esm({
  "../agent-client/dist/exec-controller.js"() {
    "use strict";

    init_dist();
    init_exec_pb();
    init_dist3();
    init_esm2();
    init_esm3();
    __addDisposableResource5 = function (env, value, async) {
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
    __disposeResources5 = (function (SuppressedError2) {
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
    LostConnection = class extends Error {
      constructor(message) {
        super(message);
        this.name = "LostConnection";
      }
    };
    ClientExecController = class {
      constructor(serverStream, clientStream, controlledExecManager) {
        this.serverStream = serverStream;
        this.clientStream = clientStream;
        this.controlledExecManager = controlledExecManager;
      }
      async run(ctx) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _runSpan = __addDisposableResource5(env_1, createSpan(ctx.withName("ClientExecController.run")), false);
          const pendingPromises = [];
          try {
            for await (const message of this.serverStream) {
              if (isMessage(message, ExecServerControlMessage)) {
                this.controlledExecManager.handleControlMessage(message);
                continue;
              }
              const promise = (async () => {
                const env_2 = {
                  stack: [],
                  error: void 0,
                  hasError: false
                };
                try {
                  let execCtx;
                  let span;
                  if (message.spanContext) {
                    const spanCtx = message.spanContext;
                    execCtx = createContextFromSpanContext({
                      traceId: spanCtx.traceId,
                      spanId: spanCtx.spanId,
                      traceFlags: spanCtx.traceFlags ?? 1
                    }, "exec.handle", ctx);
                    span = getSpan2(execCtx);
                  } else {
                    execCtx = ctx;
                  }
                  const _disposableSpan = __addDisposableResource5(env_2, span ? new DisposableSpan(execCtx, span) : void 0, false);
                  const stream3 = this.controlledExecManager.handle(execCtx, message);
                  for await (const result of stream3) {
                    await this.clientStream.write(result);
                  }
                } catch (e_2) {
                  env_2.error = e_2;
                  env_2.hasError = true;
                } finally {
                  __disposeResources5(env_2);
                }
              })();
              pendingPromises.push(promise);
            }
            await Promise.all(pendingPromises);
          } catch (error3) {
            if (error3 instanceof ConnectError && error3.rawMessage === "protocol error: missing EndStreamResponse") {
              throw new LostConnection(error3.message);
            } else if (error3 instanceof ConnectError && error3.code === Code.Aborted) {
              const cause = error3.cause;
              if (cause instanceof Error && "code" in cause && typeof cause.code === "string" && cause.code.includes("ERR_STREAM_WRITE_AFTER_END")) {
                throw new LostConnection(error3.message);
              }
            } else if (error3 instanceof WriteIterableClosedError) {
              throw new LostConnection(error3.message);
            } else if (error3 instanceof ConnectError && error3.code === Code.Internal) {
              const cause = error3.cause;
              if (cause instanceof Error && cause.message.includes("NGHTTP2_PROTOCOL_ERROR")) {
                throw new LostConnection(error3.message);
              }
            }
            throw error3;
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources5(env_1);
        }
      }
    };
  }
});
var __addDisposableResource6, __disposeResources6, logger11, HUMAN_BLOCKING_QUERY_CASES, INTERACTION_SURFACE_FAILED_REASON, ClientInteractionController;
var init_interaction_controller = __esm({
  "../agent-client/dist/interaction-controller.js"() {
    "use strict";

    init_dist7();
    init_dist();
    init_agent_pb();
    __addDisposableResource6 = function (env, value, async) {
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
    __disposeResources6 = (function (SuppressedError2) {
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
    logger11 = createLogger("ClientInteractionController");
    HUMAN_BLOCKING_QUERY_CASES = new Set(["askQuestionInteractionQuery", "switchModeRequestQuery", "mcpAuthRequestQuery", "connectScmRequestQuery"]);
    INTERACTION_SURFACE_FAILED_REASON = "The client could not show this request to the user";
    ClientInteractionController = class {
      constructor(interactionStream, interactionListener, queryResponseStream, stallSuspender) {
        this.interactionStream = interactionStream;
        this.interactionListener = interactionListener;
        this.queryResponseStream = queryResponseStream;
        this.stallSuspender = stallSuspender;
        this.pendingHumanQueries = 0;
      }
      async run(ctx) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const runSpan = __addDisposableResource6(env_1, createSpan(ctx.withName("ClientInteractionController.run")), false);
          ctx = runSpan.ctx;
          let promise = Promise.resolve();
          let firstError;
          for await (const message of this.interactionStream) {
            const apply = () => message.case === "interactionQuery" ? this.handleInteractionQuery(ctx, message.value) : this.handleInteractionUpdate(ctx, message.value);
            promise = promise.then(apply).catch(error3 => {
              logger11.error(ctx, "Error handling interaction message", error3, {
                messageCase: message.case
              });
              firstError ??= error3;
            });
          }
          await promise;
          if (firstError !== void 0) {
            throw firstError;
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources6(env_1);
        }
      }
      async handleInteractionUpdate(ctx, update) {
        await this.interactionListener.sendUpdate(ctx, update);
      }
      handleInteractionQuery(ctx, query) {
        const awaitsHuman = query.query.case !== void 0 && HUMAN_BLOCKING_QUERY_CASES.has(query.query.case);
        let unpaused = false;
        const unpause = () => {
          if (!awaitsHuman || unpaused) {
            return;
          }
          unpaused = true;
          this.pendingHumanQueries--;
          if (this.pendingHumanQueries === 0) {
            this.stallSuspender?.setPaused(false);
          }
        };
        if (awaitsHuman) {
          this.pendingHumanQueries++;
          if (this.pendingHumanQueries === 1) {
            this.stallSuspender?.setPaused(true);
          }
        }
        void (async () => this.interactionListener.query(ctx, query))().catch(error3 => {
          const fallback3 = createFailClosedInteractionResponse(query, INTERACTION_SURFACE_FAILED_REASON);
          if (!(fallback3 instanceof InteractionResponse)) {
            throw error3;
          }
          logger11.error(ctx, "Error handling interaction query; answering with a fail-closed response", {
            queryCase: query.query.case,
            error: error3
          });
          return fallback3;
        }).then(response => {
          unpause();
          return this.queryResponseStream.write(response);
        }).catch(error3 => {
          logger11.error(ctx, "Error handling interaction query", error3);
        }).finally(unpause);
      }
    };
  }
});
async function mintClientLlmGatewayCredential(mint, options2) {
  let minted;
  try {
    minted = await mint(options2.signal);
  } catch (error3) {
    if (options2.isCanceled()) {
      throw new CancelledError("User aborted request");
    }
    throw new NonRetriableError("Failed to mint LLM Gateway credential", {
      cause: error3 instanceof Error ? error3 : void 0,
      requestId: options2.requestId
    });
  }
  if (minted === void 0) {
    throw new NonRetriableError("LLM Gateway credential minter returned no credential", {
      requestId: options2.requestId
    });
  }
  if (minted.bearerToken.trim() === "") {
    throw new NonRetriableError("LLM Gateway credential minter returned an empty bearer token", {
      requestId: options2.requestId
    });
  }
  return new ClientLlmGatewayCredential({
    bearerToken: minted.bearerToken
  });
}
var init_llm_gateway_credential = __esm({
  "../agent-client/dist/llm-gateway-credential.js"() {
    "use strict";

    init_agent_pb();
    init_errors2();
  }
});
function requestContextPartBlobIds(parts) {
  if (parts === void 0) {
    return [];
  }
  return [parts.rulesBlobId, parts.skillsBlobId, parts.subagentsBlobId, parts.mcpsBlobId];
}
async function encodeRequestContext({
  requestContext,
  mode,
  maxBlobBytes,
  maxInlineDynamicBytes
}) {
  const partitioned = partitionRequestContext(requestContext);
  let dynamicByteLength;
  if (mode === "ref_only") {
    dynamicByteLength = partitioned.dynamicContext.toBinary().byteLength;
    if (dynamicByteLength > maxInlineDynamicBytes) {
      return void 0;
    }
  }
  const rulesBytes = partitioned.rules.toBinary();
  const skillsBytes = partitioned.skills.toBinary();
  const subagentsBytes = partitioned.subagents.toBinary();
  const mcpsBytes = partitioned.mcps.toBinary();
  const totalPartBytes = rulesBytes.byteLength + skillsBytes.byteLength + subagentsBytes.byteLength + mcpsBytes.byteLength;
  if (totalPartBytes > maxBlobBytes) {
    return void 0;
  }
  const [rulesBlobId, skillsBlobId, subagentsBlobId, mcpsBlobId] = await Promise.all([getBlobId(rulesBytes), getBlobId(skillsBytes), getBlobId(subagentsBytes), getBlobId(mcpsBytes)]);
  const stagedBlobs = [{
    blobId: rulesBlobId,
    blobData: rulesBytes
  }, {
    blobId: skillsBlobId,
    blobData: skillsBytes
  }, {
    blobId: subagentsBlobId,
    blobData: subagentsBytes
  }, {
    blobId: mcpsBlobId,
    blobData: mcpsBytes
  }];
  const parts = new RequestContextPartReferences({
    rulesBlobId,
    rulesByteLength: rulesBytes.byteLength,
    skillsBlobId,
    skillsByteLength: skillsBytes.byteLength,
    subagentsBlobId,
    subagentsByteLength: subagentsBytes.byteLength,
    mcpsBlobId,
    mcpsByteLength: mcpsBytes.byteLength,
    dynamicContext: mode === "ref_only" ? partitioned.dynamicContext : void 0
  });
  if (mode === "dual") {
    return {
      kind: "dual",
      inlineContext: requestContext,
      byteLength: totalPartBytes,
      parts
    };
  }
  return {
    kind: "ref_only",
    stagedBlobs,
    byteLength: totalPartBytes,
    parts,
    dynamicByteLength
  };
}
var init_request_context_encoder = __esm({
  "../agent-client/dist/request-context-encoder.js"() {
    "use strict";

    init_dist8();
    init_dist5();
    init_request_context_exec_pb();
  }
});
function getRequestContextAction(action) {
  switch (action.action.case) {
    case "userMessageAction":
    case "subscriptionNotificationAction":
    case "resumeAction":
    case "executePlanAction":
      return action.action.value;
    default:
      return void 0;
  }
}
async function hydrateRequestContext({
  ctx,
  resources,
  notesSessionId
}) {
  const executor = resources.get(requestContextExecutorResource);
  const result = await executor.execute(ctx, new RequestContextArgs({
    notesSessionId
  }));
  const requestContext = result.result.case === "success" ? result.result.value.requestContext : void 0;
  if (requestContext === void 0) {
    throw new Error(`Failed to compute request context: ${result.result.case}`);
  }
  return requestContext;
}
async function prepareRequestContextBlob({
  ctx,
  action,
  resources,
  blobStore,
  mode,
  maxBlobBytes,
  maxInlineDynamicBytes = REQUEST_CONTEXT_DYNAMIC_INLINE_MAX_BYTES,
  notesSessionId
}) {
  const preparationStart = performance.now();
  const requestContextAction = getRequestContextAction(action);
  if (requestContextAction === void 0) {
    return {
      kind: "not_applicable"
    };
  }
  if (mode === "legacy") {
    action.requestContextParts = void 0;
    return {
      kind: "legacy"
    };
  }
  if (action.requestContextParts !== void 0) {
    const existingBlobIds = requestContextPartBlobIds(action.requestContextParts);
    const hasInlineContext = requestContextAction.requestContext !== void 0;
    const partsReady = existingBlobIds.length > 0 && blobStore.hasAll(existingBlobIds);
    if (hasInlineContext || partsReady) {
      const parts = action.requestContextParts;
      if (mode === "ref_only" && hasInlineContext && partsReady && parts?.dynamicContext !== void 0) {
        requestContextAction.requestContext = void 0;
      }
      return {
        kind: "already_prepared"
      };
    }
  }
  action.requestContextParts = void 0;
  const hydrated = requestContextAction.requestContext === void 0;
  const requestContext = requestContextAction.requestContext ?? (await hydrateRequestContext({
    ctx,
    resources,
    notesSessionId
  }));
  const effectiveMaxBlobBytes = Math.min(Math.max(0, maxBlobBytes), REQUEST_CONTEXT_BLOB_HARD_MAX_BYTES);
  const encoded = await encodeRequestContext({
    requestContext,
    mode,
    maxBlobBytes: effectiveMaxBlobBytes,
    maxInlineDynamicBytes: Math.min(Math.max(0, maxInlineDynamicBytes), effectiveMaxBlobBytes)
  });
  if (encoded === void 0) {
    requestContextAction.requestContext = requestContext;
    action.requestContextParts = void 0;
    requestContextBlobPrepared.increment(ctx, 1, {
      mode,
      outcome: "oversized"
    });
    return {
      kind: "oversized"
    };
  }
  if (encoded.kind === "ref_only" && !blobStore.seedAll(encoded.stagedBlobs)) {
    requestContextAction.requestContext = requestContext;
    action.requestContextParts = void 0;
    requestContextBlobPrepared.increment(ctx, 1, {
      mode,
      outcome: "transient_budget_exceeded"
    });
    return {
      kind: "transient_budget_exceeded"
    };
  }
  requestContextAction.requestContext = encoded.kind === "dual" ? encoded.inlineContext : void 0;
  action.requestContextParts = encoded.parts;
  const totalBytes = encoded.byteLength;
  requestContextBlobPrepared.increment(ctx, 1, {
    mode,
    outcome: hydrated ? "hydrated" : "inline"
  });
  requestContextBlobBytes.histogram(ctx, totalBytes, {
    mode
  });
  requestContextBlobPreparationDuration.histogram(ctx, performance.now() - preparationStart, {
    mode
  });
  return {
    kind: "prepared",
    byteLength: totalBytes,
    hydrated,
    rulesByteLength: encoded.parts.rulesByteLength,
    skillsByteLength: encoded.parts.skillsByteLength,
    subagentsByteLength: encoded.parts.subagentsByteLength,
    mcpsByteLength: encoded.parts.mcpsByteLength,
    dynamicByteLength: encoded.kind === "ref_only" ? encoded.dynamicByteLength : void 0
  };
}
var REQUEST_CONTEXT_BLOB_HARD_MAX_BYTES, REQUEST_CONTEXT_DYNAMIC_INLINE_MAX_BYTES, DEFAULT_TRANSIENT_BLOB_BUDGET_BYTES, requestContextBlobPrepared, requestContextBlobBytes, requestContextBlobPreparationDuration, TransientRequestContextBlobStore;
var init_request_context_blob = __esm({
  "../agent-client/dist/request-context-blob.js"() {
    "use strict";

    init_dist8();
    init_dist5();
    init_dist4();
    init_request_context_exec_pb();
    init_dist3();
    init_request_context_encoder();
    REQUEST_CONTEXT_BLOB_HARD_MAX_BYTES = 15 * 1024 * 1024;
    REQUEST_CONTEXT_DYNAMIC_INLINE_MAX_BYTES = 1 * 1024 * 1024;
    DEFAULT_TRANSIENT_BLOB_BUDGET_BYTES = 4 * REQUEST_CONTEXT_BLOB_HARD_MAX_BYTES;
    requestContextBlobPrepared = createCounter("agent_client.request_context_blob.prepared", {
      description: "Prepared RequestContext blob references"
    });
    requestContextBlobBytes = createHistogram("agent_client.request_context_blob.bytes", {
      description: "Serialized RequestContext bytes staged by the client"
    });
    requestContextBlobPreparationDuration = createHistogram("agent_client.request_context_blob.preparation_ms", {
      description: "Time to hydrate, serialize, and hash RequestContext"
    });
    TransientRequestContextBlobStore = class {
      constructor(parent, maxTransientBytes = DEFAULT_TRANSIENT_BLOB_BUDGET_BYTES) {
        this.parent = parent;
        this.maxTransientBytes = maxTransientBytes;
        this.transientBlobs = new Map();
        this.persistedBlobIds = new Set();
        this.transientBytes = 0;
      }
      seed(blobId, blobData) {
        return this.seedAll([{
          blobId,
          blobData
        }]);
      }
      seedAll(blobs) {
        const nextSizes = new Map();
        for (const {
          blobId,
          blobData
        } of blobs) {
          nextSizes.set(toHex(blobId), blobData.byteLength);
        }
        let nextTransientBytes = this.transientBytes;
        for (const [key, nextSize] of nextSizes) {
          nextTransientBytes -= this.transientBlobs.get(key)?.byteLength ?? 0;
          nextTransientBytes += nextSize;
        }
        if (nextTransientBytes > this.maxTransientBytes) {
          return false;
        }
        for (const {
          blobId,
          blobData
        } of blobs) {
          this.transientBlobs.set(toHex(blobId), blobData);
        }
        this.transientBytes = nextTransientBytes;
        return true;
      }
      has(blobId) {
        return this.transientBlobs.has(toHex(blobId));
      }
      hasAll(blobIds) {
        return blobIds.every(blobId => this.has(blobId));
      }
      async getBlob(ctx, blobId) {
        const key = toHex(blobId);
        const transient = this.transientBlobs.get(key);
        if (transient === void 0) {
          return await this.parent.getBlob(ctx, blobId);
        }
        return transient;
      }
      async persistForRemoteRead(ctx, blobId) {
        const key = toHex(blobId);
        const transient = this.transientBlobs.get(key);
        if (transient === void 0 || this.persistedBlobIds.has(key)) {
          return;
        }
        await retryPromise(() => this.parent.setBlob(ctx, blobId, transient), 2);
        this.persistedBlobIds.add(key);
      }
      async setBlob(ctx, blobId, blobData) {
        await this.parent.setBlob(ctx, blobId, blobData);
      }
      async setBlobLocallyOnly(ctx, blobId, blobData) {
        await this.parent.setBlobLocallyOnly(ctx, blobId, blobData);
      }
      async flush(ctx) {
        await this.parent.flush(ctx);
      }
    };
  }
});
function isKnownInteger(value) {
  return value !== void 0 && Number.isFinite(value) && Number.isInteger(value);
}
function requestContextByteSnapshotFromParts(parts, extra) {
  const {
    rulesByteLength: rulesBytes,
    skillsByteLength: skillsBytes
  } = parts;
  const {
    subagentsByteLength: subagentsBytes,
    mcpsByteLength: mcpBytes
  } = parts;
  if (!isKnownInteger(rulesBytes) || !isKnownInteger(skillsBytes) || !isKnownInteger(subagentsBytes) || !isKnownInteger(mcpBytes)) {
    return void 0;
  }
  const dynamicBytes = extra?.dynamicByteLength;
  return {
    bytes: rulesBytes + skillsBytes + subagentsBytes + mcpBytes + (dynamicBytes ?? 0),
    bytesSource: "blob_parts",
    rulesBytes,
    skillsBytes,
    mcpBytes,
    subagentsBytes,
    ...(isKnownInteger(dynamicBytes) ? {
      dynamicBytes
    } : {})
  };
}
function requestContextByteSnapshotFromPrepared({
  prepared,
  parts
}) {
  if (prepared.kind === "prepared") {
    return requestContextByteSnapshotFromParts(prepared, {
      dynamicByteLength: prepared.dynamicByteLength
    });
  }
  if (prepared.kind === "already_prepared" && parts !== void 0) {
    return requestContextByteSnapshotFromParts(parts);
  }
  return void 0;
}
var init_request_context_outcome = __esm({
  "../agent-client/dist/request-context-outcome.js"() {
    "use strict";
  }
});
function isTransportFailureKind(value) {
  return typeof value === "string" && TRANSPORT_FAILURE_KINDS.includes(value);
}
function causeChain(error3) {
  const chain = [];
  const seen = new Set();
  let current = error3;
  while (typeof current === "object" && current !== null && !seen.has(current)) {
    seen.add(current);
    chain.push(current);
    current = "cause" in current ? current.cause : void 0;
  }
  return chain;
}
function messageOf(node) {
  const message = node.message;
  return typeof message === "string" ? message : "";
}
function isTornDown(node) {
  return node instanceof Error && (node.name === "AbortError" || node.name === AGENT_WEBSOCKET_DELIVERY_AMBIGUOUS_ERROR_NAME);
}
function isFlaggedTransport(error3) {
  return error3 instanceof Error && error3.isTransport === true;
}
function classifyTransportFailureKind(error3, context2 = {}) {
  const chain = causeChain(error3);
  if (chain.some(node => BIDI_APPEND_FATAL_MARKER in node)) {
    return "append_fatal";
  }
  const messages = chain.map(messageOf);
  const mentions = fragment => messages.some(message => message.includes(fragment));
  const code = underlyingConnectCode(error3);
  const beforeAnyHeader = context2.transportMode === void 0;
  if (beforeAnyHeader && code === Code.Unavailable && mentions(ALPN_FAILURE_FRAGMENT)) {
    return "alpn_failure";
  }
  if ((beforeAnyHeader || context2.transportMode === POLL_TRANSPORT_MODE) && code === Code.Unavailable && mentions(POLL_SEQNO_FRAGMENT)) {
    return "poll_seqno_gap";
  }
  const httpStatus = messages.map(message => HTTP_STATUS_MESSAGE.exec(message)?.[1]).find(status => status !== void 0);
  if (beforeAnyHeader && code === Code.Unknown && httpStatus === "464") {
    return "http_464";
  }
  if (beforeAnyHeader && code === Code.Unimplemented && httpStatus === "404") {
    return "http_404_unimplemented";
  }
  if (code === Code.DeadlineExceeded && underlyingErrorDetailsCode(error3) === ErrorDetails_Error.TIMEOUT) {
    return "idle_deadline";
  }
  if (beforeAnyHeader && code === Code.Unknown && mentions(HEADERLESS_RESPONSE_FRAGMENT)) {
    return "stream_closed_early";
  }
  if (hasTransportSignature(error3) || isFlaggedTransport(error3) || chain.some(isTornDown)) {
    return "socket_reset";
  }
  return "other";
}
var TRANSPORT_FAILURE_KINDS, BIDI_APPEND_FATAL_MARKER, ALPN_FAILURE_FRAGMENT, POLL_SEQNO_FRAGMENT, POLL_TRANSPORT_MODE, HTTP_STATUS_MESSAGE, HEADERLESS_RESPONSE_FRAGMENT;
var init_transport_failure_kind = __esm({
  "../agent-client/dist/transport-failure-kind.js"() {
    "use strict";

    init_utils_pb2();
    init_esm3();
    init_errors2();
    TRANSPORT_FAILURE_KINDS = ["alpn_failure", "poll_seqno_gap", "append_fatal", "http_464", "http_404_unimplemented", "socket_reset", "stream_closed_early", "idle_deadline", "stall", "other"];
    BIDI_APPEND_FATAL_MARKER = "cursorBidiAppendFatal";
    ALPN_FAILURE_FRAGMENT = "ALPN protocol failed to negotiate";
    POLL_SEQNO_FRAGMENT = "Unexpected seqno";
    POLL_TRANSPORT_MODE = "http1_poll";
    HTTP_STATUS_MESSAGE = /\bHTTP (\d{3})\b/;
    HEADERLESS_RESPONSE_FRAGMENT = "unsupported content type null";
  }
});
function kindSpendsTransportBudget(kind, classified) {
  const budget = RETRY_BUDGET_BY_KIND[kind];
  return budget === "by_signature" ? hasTransportSignature(classified) : budget === "transport";
}
function abortOriginFromSources(sources) {
  if (sources.some(source => source !== "stall_detector")) {
    return "owner";
  }
  if (sources.includes("stall_detector")) {
    return "stall_detector";
  }
  return "none";
}