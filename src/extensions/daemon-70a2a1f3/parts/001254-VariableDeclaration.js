var init_headless_network_platform = __esm({
  "../agent-host/dist/network/headless-network-platform.js"() {
    "use strict";

    init_dist31();
    init_privacy_mode_pb();
    init_error_message();
    init_noop_logger();
    DEFAULT_AGENT_HOST_API_ENDPOINT = "https://api2.cursor.sh";
    SimpleDisposable = class {
      constructor(disposeFn) {
        this.disposeFn = disposeFn;
      }
      dispose() {
        this.disposeFn();
      }
    };
    HeadlessAgentHostNetworkPlatform = class {
      constructor(options2) {
        this.options = options2;
        this.authReadyWarned = false;
        this.refreshEpoch = 0;
        this.applyingCredentialRefresh = false;
        this.tokenListeners = new Set();
        this.log = options2.log ?? NOOP_LOGGER;
        this.debugLog = options2.log ?? NOOP_LOGGER;
        const backendUrl = resolveBackendUrl(options2.backendUrl);
        const agentUrl = options2.agentBackendUrl ?? backendUrl;
        this.creds = buildHeadlessCreds(backendUrl, agentUrl);
        const platform = this;
        this.options.credentialManager.onDidChangeAccessToken?.(function onCredentialAccessTokenChanged(credentialToken) {
          platform.handleCredentialAccessTokenChanged(arguments.length === 0 ? [] : [credentialToken]);
        });
      }
      handleCredentialAccessTokenChanged(args) {
        if (this.applyingCredentialRefresh) {
          return;
        }
        this.refreshEpoch += 1;
        if (args.length === 0) {
          void this.refreshAfterUnspecifiedCredentialChange(this.refreshEpoch);
          return;
        }
        if (args[0] === void 0) {
          this.clearTransportAuthToken();
        }
        void this.refreshToken();
      }
      async refreshAfterUnspecifiedCredentialChange(refreshEpoch) {
        let nextCredentialToken;
        try {
          nextCredentialToken = (await this.options.credentialManager.getAccessToken()) ?? void 0;
        } catch (err) {
          if (refreshEpoch !== this.refreshEpoch) {
            return;
          }
          this.log.warn(`[agent-host] Unspecified credential peek failed; refreshing without clearing: ${errorMessage(err)}`);
          void this.refreshToken();
          return;
        }
        if (refreshEpoch !== this.refreshEpoch) {
          return;
        }
        if (nextCredentialToken === void 0) {
          this.clearTransportAuthToken();
        }
        void this.refreshToken();
      }
      async initialize() {
        const refreshEpoch = this.refreshEpoch;
        const nextToken = await this.resolveAccessToken(refreshEpoch);
        if (refreshEpoch === this.refreshEpoch) {
          this.cachedToken = nextToken;
        }
        if (this.cachedToken === void 0 && !this.authReadyWarned) {
          this.authReadyWarned = true;
          this.log.warn("[agent-host] Starting without an access token; requests may fail until auth is configured.");
        }
      }
      getCreds() {
        return this.creds;
      }
      getAuthToken() {
        return this.cachedToken;
      }
      getPrivacyModeEnum() {
        return this.options.credentialManager.privacyMode ?? PrivacyMode.UNSPECIFIED;
      }
      onDidChangeAuthToken(listener) {
        this.tokenListeners.add(listener);
        return new SimpleDisposable(() => {
          this.tokenListeners.delete(listener);
        });
      }
      triggerTokenRefresh() {
        void this.refreshToken();
      }
      checkFeatureGate(gateName) {
        return this.options.enabledFeatureGates?.has(gateName) === true;
      }
      getDebugTimeoutPreventionMode() {
        return "never";
      }
      isDevelopment() {
        return process.env.NODE_ENV !== "production";
      }
      metricsIncrement(stat25) {
        this.options.metricsIncrement?.(stat25);
      }
      async resolveAccessToken(refreshEpoch) {
        const endpoint = this.creds.backendUrl;
        const currentToken = (await this.options.credentialManager.getAccessToken()) ?? null;
        return (await resolveAccessTokenWithRefreshPolicy({
          currentToken,
          ephemeralToken: null,
          isTokenExpiringSoon: isTokenExpiringSoon2,
          refreshToken: async () => {
            const apiKey = await this.options.credentialManager.getApiKey();
            if (!apiKey) {
              return null;
            }
            const loginManager = new LoginManager();
            let authResult;
            try {
              authResult = await loginManager.loginWithApiKey(apiKey, {
                endpoint
              });
            } catch (err) {
              if (err instanceof AuthNetworkError) {
                this.log.warn(`[agent-host] Token refresh failed transiently; keeping current token: ${err.message}`);
                return null;
              }
              throw err;
            }
            if (!authResult?.accessToken || !authResult.refreshToken) {
              return null;
            }
            if (refreshEpoch !== this.refreshEpoch) {
              return null;
            }
            this.applyingCredentialRefresh = true;
            try {
              await this.options.credentialManager.setAuthentication(authResult.accessToken, authResult.refreshToken, apiKey);
            } finally {
              this.applyingCredentialRefresh = false;
            }
            return authResult.accessToken;
          }
        })) ?? void 0;
      }
      clearTransportAuthToken() {
        if (this.cachedToken === void 0) {
          return;
        }
        this.cachedToken = void 0;
        for (const listener of this.tokenListeners) {
          listener(void 0);
        }
      }
      async refreshToken() {
        const refreshEpoch = this.refreshEpoch;
        const previousToken = this.cachedToken;
        let nextToken;
        try {
          nextToken = await this.resolveAccessToken(refreshEpoch);
        } catch (err) {
          if (refreshEpoch !== this.refreshEpoch) {
            return;
          }
          if (this.cachedToken === void 0) {
            try {
              const recovered = (await this.options.credentialManager.getAccessToken()) ?? void 0;
              if (refreshEpoch === this.refreshEpoch && recovered !== void 0) {
                this.cachedToken = recovered;
                for (const listener of this.tokenListeners) {
                  listener(recovered);
                }
              }
            } catch (recoveryErr) {
              this.log.warn(`[agent-host] Token refresh recovery failed: ${errorMessage(recoveryErr)}`);
            }
          }
          this.log.warn(`[agent-host] Token refresh failed; keeping ${this.cachedToken === void 0 ? "empty" : "current"} transport token: ${errorMessage(err)}`);
          return;
        }
        if (refreshEpoch !== this.refreshEpoch) {
          return;
        }
        if (nextToken === previousToken) {
          return;
        }
        this.cachedToken = nextToken;
        for (const listener of this.tokenListeners) {
          listener(nextToken);
        }
      }
    };
  }
});
function agentHostMetricsBackend(metrics, tags) {
  const sample = (metric, value, labels) => ({
    stat: metric.name,
    value,
    tags: {
      ...tags,
      ...labels
    }
  });
  return {
    increment: (_ctx, metric, value, labels) => {
      metrics.increment?.(sample(metric, value ?? 1, labels));
    },
    histogram: (_ctx, metric, value, labels) => {
      metrics.distribution(sample(metric, value, labels));
    },
    gauge: (_ctx, metric, value, labels) => {
      metrics.gauge?.(sample(metric, value, labels));
    },
    record: (_ctx, metric, value, labels) => {
      metrics.gauge?.(sample(metric, value, labels));
    }
  };
}
function createHeadlessLocalLoopAttemptContextHook(options2) {
  const backend = agentHostMetricsBackend(options2.metrics, {
    [AGENT_HOST_SURFACE_TAG]: options2.surface
  });
  return ctx => ctx.with(metricsKey, backend).with(INHERITABLE_SPAN_ATTRIBUTES_KEY, {
    ...ctx.get(INHERITABLE_SPAN_ATTRIBUTES_KEY),
    [AGENT_HOST_SURFACE_SPAN_ATTRIBUTE]: options2.surface
  });
}
var AGENT_HOST_SURFACE_TAG, AGENT_HOST_SURFACE_SPAN_ATTRIBUTE;
var init_headless_local_loop_telemetry = __esm({
  "../agent-host/dist/agentAdapter/local/headless-local-loop-telemetry.js"() {
    "use strict";

    init_dist();
    init_dist4();
    AGENT_HOST_SURFACE_TAG = "agent_host_surface";
    AGENT_HOST_SURFACE_SPAN_ATTRIBUTE = "agent_host.surface";
  }
});
function matchesWorkspaceAndOwnerFilter(identity, request3) {
  if (request3 === void 0) {
    return true;
  }
  const filter3 = normalizeRoots(request3.workspacePathsFilter);
  const roots = normalizeRoots(identity.workspacePaths);
  const ownerId = request3.ownerClientInstanceId?.trim();
  const includeUnrooted = request3.includeOwnerUnrootedSessions === true;
  const workspaceMatch = filter3.length > 0 && roots.length > 0 && (request3.matchAnyWorkspaceRoot === true ? roots.some(root => filter3.includes(root)) : setsEqual(filter3, roots));
  const unrootedMatch = includeUnrooted && ownerId !== void 0 && ownerId.length > 0 && roots.length === 0 && identity.owningClientInstanceId === ownerId;
  if (filter3.length === 0 && !includeUnrooted) {
    return true;
  }
  if (filter3.length === 0) {
    return unrootedMatch;
  }
  return workspaceMatch || unrootedMatch;
}
function matchesParentListFilter(parent, request3) {
  const parentSessionId = request3?.parentSessionId;
  if (parentSessionId !== void 0 && parentSessionId.length > 0) {
    return parent?.parentSessionId === parentSessionId;
  }
  if (request3?.includeChildren === true) {
    return true;
  }
  return parent === void 0;
}
function normalizeRoots(paths) {
  const normalized = [];
  for (const path57 of paths ?? []) {
    if (path57.length === 0) {
      continue;
    }
    const resolved = (0, import_node_path93.isAbsolute)(path57) ? (0, import_node_path93.resolve)(path57) : path57;
    if (!normalized.includes(resolved)) {
      normalized.push(resolved);
    }
  }
  return normalized;
}
function setsEqual(left, right) {
  if (left.length !== right.length) {
    return false;
  }
  return left.every(path57 => right.includes(path57));
}
var import_node_path93;
var init_session_list_filter = __esm({
  "../agent-host/dist/kernel/session-list-filter.js"() {
    "use strict";

    import_node_path93 = require("node:path");
  }
});
function normalizeWorkspacePath(rawPath) {
  const trimmed = rawPath.trim();
  return trimmed.length === 0 || !(0, import_node_path94.isAbsolute)(trimmed) ? void 0 : (0, import_node_path94.resolve)(trimmed);
}
function normalizeWorkspace(workspace, options2) {
  const rawPaths = workspace.workspacePaths ?? [];
  if (rawPaths.length === 0 && options2.allowEmpty !== true) {
    throw new AgentHostInvalidWorkspaceError(`${options2.field}.workspace_paths must have at least one absolute path`);
  }
  const workspacePaths = rawPaths.map(rawPath => {
    const workspacePath = normalizeWorkspacePath(rawPath);
    if (workspacePath === void 0) {
      throw new AgentHostInvalidWorkspaceError(`${options2.field}.workspace_paths entries must be absolute: ${rawPath}`);
    }
    return workspacePath;
  });
  const rawMainPath = workspace.worktreeMainPath ?? "";
  if (rawMainPath.trim().length === 0) {
    return {
      workspacePaths
    };
  }
  const worktreeMainPath = normalizeWorkspacePath(rawMainPath);
  if (worktreeMainPath === void 0) {
    throw new AgentHostInvalidWorkspaceError(`${options2.field}.worktree_main_path must be absolute: ${rawMainPath}`);
  }
  return {
    workspacePaths,
    worktreeMainPath
  };
}
var import_node_path94, AgentHostInvalidWorkspaceError;
var init_workspace_paths2 = __esm({
  "../agent-host/dist/kernel/workspace-paths.js"() {
    "use strict";

    import_node_path94 = require("node:path");
    AgentHostInvalidWorkspaceError = class extends Error {
      constructor(message) {
        super(message);
        this.code = "INVALID_WORKSPACE";
        this.name = "AgentHostInvalidWorkspaceError";
      }
    };
  }
});
function isAsyncIterable2(value) {
  return value !== null && typeof value === "object" && Symbol.asyncIterator in value;
}
function isPromiseLike2(value) {
  return value !== null && typeof value === "object" && "then" in value && typeof value.then === "function";
}
function wrapAsyncIterableWithSpan(iterable, span, cleanupSignalListener) {
  return {
    [Symbol.asyncIterator]() {
      const iterator = iterable[Symbol.asyncIterator]();
      let finished2 = false;
      const finish = error3 => {
        if (finished2) return;
        finished2 = true;
        if (error3) {
          span?.recordException(error3 instanceof Error ? error3 : new Error(String(error3)));
          span?.setStatus({
            code: SpanStatusCode.ERROR,
            message: error3 instanceof Error ? error3.message : "Stream failed"
          });
        } else {
          span?.setStatus({
            code: SpanStatusCode.OK
          });
        }
        span?.end();
        cleanupSignalListener?.();
      };
      return {
        async next() {
          try {
            const result = await iterator.next();
            if (result.done) {
              finish();
            }
            return result;
          } catch (error3) {
            finish(error3);
            throw error3;
          }
        },
        async return(value) {
          finish();
          if (iterator.return) {
            return iterator.return(value);
          }
          return {
            done: true,
            value: void 0
          };
        },
        async throw(error3) {
          finish(error3);
          if (iterator.throw) {
            return iterator.throw(error3);
          }
          throw error3;
        }
      };
    }
  };
}
function parseTraceparentHeader(traceparent) {
  const parts = traceparent.split("-");
  if (parts.length !== 4) return null;
  const [version4, traceId, spanId, flags] = parts;
  if (version4 !== "00") return null;
  if (traceId.length !== 32 || spanId.length !== 16 || flags.length !== 2) return null;
  const traceFlags = parseInt(flags, 16);
  if (Number.isNaN(traceFlags)) return null;
  return {
    traceId,
    spanId,
    traceFlags
  };
}
function remoteSpanContextFromHeaders(headers) {
  try {
    const traceparent = headers.get("traceparent") || headers.get("backend-traceparent");
    if (!traceparent) return void 0;
    const parsed = parseTraceparentHeader(traceparent);
    if (!parsed) return void 0;
    return {
      traceId: parsed.traceId,
      spanId: parsed.spanId,
      traceFlags: parsed.traceFlags,
      isRemote: true
    };
  } catch {
    return void 0;
  }
}
function withInProcessCallerSpan(ctx, headers) {
  const caller = remoteSpanContextFromHeaders(headers);
  if (caller === void 0 || !isSpanContextValid(caller)) {
    return ctx;
  }
  return ctx.with(SPAN_KEY2, trace.wrapSpanContext({
    ...caller,
    isRemote: false
  }));
}
function extractTraceHeaders(ctx) {
  const headers = new Headers();
  try {
    const span = getSpan2(ctx);
    const spanContext = span?.spanContext?.();
    if (spanContext?.traceId && spanContext.spanId) {
      const traceFlags = spanContext.traceFlags ?? 0;
      const headerValue2 = `00-${spanContext.traceId}-${spanContext.spanId}-${traceFlags.toString(16).padStart(2, "0")}`;
      headers.set("traceparent", headerValue2);
      headers.set("backend-traceparent", headerValue2);
      if (spanContext.traceState) {
        const traceState = typeof spanContext.traceState.serialize === "function" ? spanContext.traceState.serialize() : String(spanContext.traceState);
        headers.set("tracestate", traceState);
      }
    }
  } catch {}
  return headers;
}
function mergeHeaders2(...sources) {
  const merged = new Headers();
  for (const src of sources) {
    if (!src) continue;
    if (src instanceof Headers) {
      src.forEach((v2, k2) => {
        merged.set(k2, v2);
      });
    } else {
      Object.entries(src).forEach(([k2, v2]) => {
        merged.set(k2, v2);
      });
    }
  }
  return merged;
}
function addContextPropagation(client, options2) {
  const {
    injectTraceHeaders = true,
    extractHeaders
  } = options2;
  return new Proxy(client, {
    get(target, prop) {
      const original = target[prop];
      if (typeof original !== "function") return original;
      return (ctx, input, callOptions = {}) => {
        const spanCtx = withSpan(ctx.withName(`rpc.${String(prop)}`), {
          kind: SpanKind.CLIENT,
          attributes: {
            "rpc.method": String(prop),
            "rpc.system": "connect"
          }
        });
        const span = getSpan2(spanCtx);
        let cleanupSignalListener;
        try {
          let contextHeaders;
          if (injectTraceHeaders) {
            contextHeaders = extractTraceHeaders(spanCtx);
          }
          if (extractHeaders) {
            const extra = extractHeaders(spanCtx);
            if (extra) contextHeaders = mergeHeaders2(contextHeaders, extra);
          }
          const finalHeaders = mergeHeaders2(callOptions.headers, contextHeaders);
          const {
            signal,
            cleanup
          } = options2.enableAbortSignal === true ? mergeContextSignal(spanCtx.signal, callOptions.signal) : {
            signal: callOptions.signal,
            cleanup: void 0
          };
          cleanupSignalListener = cleanup;
          const contextValues = (callOptions.contextValues ?? createContextValues()).set(callerContextKey, spanCtx);
          const enhancedOptions = {
            ...callOptions,
            headers: finalHeaders,
            signal,
            contextValues
          };
          const result = original.call(target, input, enhancedOptions);
          if (isAsyncIterable2(result)) {
            return wrapAsyncIterableWithSpan(result, span, cleanupSignalListener);
          }
          if (isPromiseLike2(result)) {
            return result.then(res => {
              if (isAsyncIterable2(res)) {
                return wrapAsyncIterableWithSpan(res, span, cleanupSignalListener);
              }
              span?.setStatus({
                code: SpanStatusCode.OK
              });
              span?.end();
              cleanupSignalListener?.();
              return res;
            }).catch(error3 => {
              span?.recordException(error3 instanceof Error ? error3 : new Error(String(error3)));
              span?.setStatus({
                code: SpanStatusCode.ERROR,
                message: error3 instanceof Error ? error3.message : "RPC call failed"
              });
              span?.end();
              cleanupSignalListener?.();
              throw error3;
            });
          } else {
            span?.setStatus({
              code: SpanStatusCode.OK
            });
            span?.end();
            cleanupSignalListener?.();
            return result;
          }
        } catch (error3) {
          span?.recordException(error3 instanceof Error ? error3 : new Error(String(error3)));
          span?.setStatus({
            code: SpanStatusCode.ERROR,
            message: error3 instanceof Error ? error3.message : "RPC call failed"
          });
          span?.end();
          cleanupSignalListener?.();
          throw error3;
        }
      };
    }
  });
}
function mergeContextSignal(ctxSignal, providedSignal) {
  if (providedSignal === void 0 || providedSignal === ctxSignal) {
    return {
      signal: ctxSignal
    };
  }
  const controller = new AbortController();
  const abortFromContext = () => {
    controller.abort(ctxSignal.reason);
  };
  const abortFromProvided = () => {
    controller.abort(providedSignal.reason);
  };
  ctxSignal.addEventListener("abort", abortFromContext, {
    once: true
  });
  providedSignal.addEventListener("abort", abortFromProvided, {
    once: true
  });
  if (ctxSignal.aborted) {
    abortFromContext();
  } else if (providedSignal.aborted) {
    abortFromProvided();
  }
  const cleanup = () => {
    ctxSignal.removeEventListener("abort", abortFromContext);
    providedSignal.removeEventListener("abort", abortFromProvided);
  };
  return {
    signal: controller.signal,
    cleanup
  };
}
function createContextPropagatingClient(service, transport, options2 = {}) {
  const base = createClient(service, transport);
  return addContextPropagation(base, options2);
}
var callerContextKey;
var init_dist34 = __esm({
  "../context-rpc/dist/index.js"() {
    "use strict";

    init_dist();
    init_esm3();
    init_esm();
    callerContextKey = createContextKey2(void 0, {
      description: "anysphere.callerContext"
    });
  }
});
var __protoPackage156, __protoMessage3147, PerformanceEventType, ProfileKind, InteractionType, SpanKind2, ReportInlineActionRequest, ReportInlineActionResponse, ReportMetricsRequest, ReportMetricsRequest_Metric, ReportMetricsRequest_NamedMetric, ReportMetricsResponse, ScriptTiming, PerformanceEvent, SystemMetadata, SubmitPerformanceEventsRequest, SubmitPerformanceEventsResponse, CapturedProfile, Interaction, CapturedWebProfile, SubmitProfileRequest, SubmitProfileResponse, SubmitInteractionWindowRequest, SubmitInteractionWindowResponse, PerformanceMetric, TraceSpan, Status2, Status_StatusCode, TraceLink, SubmitSpansRequest, SubmitSpansResponse, SubmitToolCallEventsRequest, SubmitToolCallEventsResponse, ToolCallTelemetryEvent, SubmitChatRequestEventsRequest, SubmitChatRequestEventsResponse, ChatRequestTelemetryEvent;