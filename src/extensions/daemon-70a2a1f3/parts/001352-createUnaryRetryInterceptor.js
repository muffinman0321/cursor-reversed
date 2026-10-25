function createUnaryRetryInterceptor(host, defaults2) {
  const defaultConfig = {
    maxRetries: defaults2?.maxRetries ?? 3,
    baseDelayMs: defaults2?.baseDelayMs ?? 1e3,
    maxDelayMs: defaults2?.maxDelayMs ?? 3e4
  };
  return next => async req => {
    try {
      const isDisabled = await host.checkFeatureGate("retry_interceptor_disabled");
      if (isDisabled) {
        return next(req);
      }
    } catch (error3) {
      host.debugLog.warn("[UnaryRetryInterceptor] Failed to check feature gate, skipping retry logic", error3);
      return next(req);
    }
    if (req.method.kind !== MethodKind.Unary) {
      return next(req);
    }
    const config2 = getRetryConfig(req, defaultConfig);
    if (config2 === null) {
      return next(req);
    }
    return executeWithRetry(host, req, config2, "UnaryRetryInterceptor", () => next(req));
  };
}
function _logRetrySuccess(host, interceptorName, methodName, attemptNumber, requestId) {
  const totalRequestsMade = attemptNumber + 1;
  host.debugLog.info(`[${interceptorName}] Successfully completed after ${attemptNumber} retries (${totalRequestsMade} total requests made) for ${methodName}`);
  StructuredLogProviderImpl.info("transport", "Retry succeeded", {
    service: "retry_interceptor",
    subkey: "retry_success",
    interceptor: interceptorName,
    method: methodName,
    requestId,
    retryAttemptNumber: attemptNumber,
    totalRequestsMade
  });
}
function _logRetryAttempt(host, interceptorName, methodName, attemptNumber, maxRetries, delayMs, errorCode3, errorMessage4, requestId) {
  const totalRequestsMade = attemptNumber;
  host.debugLog.info(`[${interceptorName}] About to retry ${methodName} (retry attempt ${attemptNumber}/${maxRetries}, ${totalRequestsMade} requests made so far) after ${delayMs}ms delay. Error: ${errorCode3} - ${errorMessage4}`);
  StructuredLogProviderImpl.info("transport", "Retry attempt", {
    service: "retry_interceptor",
    subkey: "retry_attempt",
    interceptor: interceptorName,
    method: methodName,
    requestId,
    retryAttemptNumber: attemptNumber,
    totalRequestsMade,
    maxRetries,
    delayMs,
    errorCode: Code[errorCode3],
    errorMessage: errorMessage4
  });
}
function _logMaxRetriesExhausted(host, interceptorName, methodName, maxRetries, attemptNumber, errorCode3, errorMessage4, requestId) {
  const totalRequestsMade = attemptNumber + 1;
  host.debugLog.warn(`[${interceptorName}] Max retries (${maxRetries}) exhausted for ${methodName} after ${totalRequestsMade} total requests made, giving up. Error: ${errorCode3} - ${errorMessage4}`);
  StructuredLogProviderImpl.warn("transport", "Retry exhausted", {
    service: "retry_interceptor",
    subkey: "max_retries_exhausted",
    interceptor: interceptorName,
    method: methodName,
    requestId,
    retryAttemptNumber: attemptNumber,
    totalRequestsMade,
    errorCode: Code[errorCode3],
    errorMessage: errorMessage4
  });
}
var RewindableAsyncIterable;
var init_retryInterceptor = __esm({
  "../cursor-network/dist/transport/retryInterceptor.js"() {
    "use strict";

    init_dist2();
    init_esm2();
    init_esm3();
    init_structuredLogProvider();
    RewindableAsyncIterable = class {
      constructor(source) {
        this.buffer = [];
        this.sourceIterator = source[Symbol.asyncIterator]();
        this.retryFinished = false;
        this.generation = 0;
      }
      onRetryFinished() {
        this.retryFinished = true;
      }
      async *[Symbol.asyncIterator]() {
        if (this.retryFinished) {
          throw new Error("No new iterators can be created after retry finished; this is a bug");
        }
        let replayIndex = 0;
        const currentGeneration = this.generation;
        this.generation++;
        while (true) {
          if (currentGeneration !== this.generation - 1) {
            break;
          }
          if (replayIndex < this.buffer.length) {
            yield this.buffer[replayIndex++];
            continue;
          }
          const result = await this.sourceIterator.next();
          if (!result.done) {
            if (!this.retryFinished || currentGeneration !== this.generation - 1) {
              this.buffer.push(result.value);
            } else {
              while (replayIndex < this.buffer.length) {
                yield this.buffer[replayIndex];
                replayIndex++;
              }
              yield result.value;
            }
          } else if (replayIndex >= this.buffer.length) {
            break;
          }
        }
      }
    };
  }
});
function isConnectionOwnedHeader(name17) {
  const normalized = name17.toLowerCase();
  return CONNECTION_OWNED_HEADERS.has(normalized) || CONNECTION_OWNED_HEADER_PREFIXES.some(prefix => normalized.startsWith(prefix));
}
function runStartHeaders(headers) {
  const result = new Headers();
  headers.forEach((value, name17) => {
    if (!isConnectionOwnedHeader(name17)) {
      result.append(name17, value);
    }
  });
  return result;
}
var import_node_crypto49, dns, http3, tls2, import_tough_cookie, TEAM_ID_HEADER2, NETSKOPE_ISSUER_SUFFIX, CONNECTION_OWNED_HEADERS, CONNECTION_OWNED_HEADER_PREFIXES, TransportFactory;
var init_transportFactory = __esm({
  "../cursor-network/dist/transport/transportFactory.js"() {
    "use strict";

    import_node_crypto49 = require("node:crypto");
    dns = __toESM(require("node:dns"), 1);
    http3 = __toESM(require("node:http"), 1);
    tls2 = __toESM(require("node:tls"), 1);
    init_agent_service_connect();
    init_health_connect();
    init_esm4();
    import_tough_cookie = __toESM(require_cookie2(), 1);
    init_privateInferenceEnablement();
    init_privateInferencePerimeter();
    init_structuredLogProvider();
    init_agentRunWebSocketConnectionContext();
    init_failureSimulatorInterceptor();
    init_http2AlpnFailure();
    init_http2Override();
    init_http2SessionReplacer();
    init_httpKeepalive();
    init_jwt();
    init_largeProtoLoggingInterceptor();
    init_retryInterceptor();
    init_transportTelemetry();
    TEAM_ID_HEADER2 = "x-cursor-team-id";
    NETSKOPE_ISSUER_SUFFIX = "goskope.com";
    CONNECTION_OWNED_HEADERS = new Set(["authorization", "cf-connecting-ip", "cf-ipcountry", "connection", "content-length", "cookie", "forwarded", "host", "keep-alive", "proxy-authorization", "sec-websocket-accept", "sec-websocket-extensions", "sec-websocket-key", "sec-websocket-protocol", "sec-websocket-version", "te", "trailer", "transfer-encoding", "true-client-ip", "upgrade", "via", "x-client-ip", "x-cursor-cf-origin-secret", "x-forwarded-for", "x-forwarded-host", "x-forwarded-port", "x-forwarded-proto", "x-real-ip"]);
    CONNECTION_OWNED_HEADER_PREFIXES = ["cf-", "proxy-", "sec-websocket-", "x-forwarded-"];
    TransportFactory = class {
      constructor(host, cookieJar, getAccessToken, clientKey, createAbortAndErrorInterceptor) {
        this.host = host;
        this.cookieJar = cookieJar;
        this.getAccessToken = getAccessToken;
        this.clientKey = clientKey;
        this.createAbortAndErrorInterceptor = createAbortAndErrorInterceptor;
        this.dnsOrderCache = new Map();
        this.activeAgents = new Set();
        this.activeSessionManagers = new Set();
        this.retiredSessionManagers = new Map();
        this.http2SessionEstablishTimeoutMs = HTTP2_SESSION_ESTABLISH_TIMEOUT_DEFAULT_MS;
        this.loggedBlockedRpcs = new Set();
        this.debugLog = host.debugLog;
        this.storedRandomness = (0, import_node_crypto49.randomUUID)();
        this.privateInferenceEnablement = host.getPrivateInferenceEnablement?.() ?? PRIVATE_INFERENCE_DISABLED;
        this.systemCertificatesReady = this.loadCertificates();
      }
      getPrivateInferenceEnablement() {
        return this.privateInferenceEnablement;
      }
      onPrivateInferenceBlockedRpc(serviceTypeName, methodName) {
        const rpc = `${serviceTypeName}/${methodName}`;
        if (!this.loggedBlockedRpcs.has(rpc)) {
          this.loggedBlockedRpcs.add(rpc);
          this.host.log.info(`[TransportFactory] private inference perimeter refused ${rpc} (state=${this.privateInferenceEnablement.state}; further refusals of this RPC are logged at debug level)`);
        }
        this.debugLog.debug(`[TransportFactory] private inference perimeter refused ${rpc}`);
        try {
          this.host.metricsIncrement({
            stat: "transport.private_inference_perimeter_blocked",
            tags: {
              service: serviceTypeName,
              method: methodName
            }
          });
        } catch {}
      }
      createPrivateInferencePerimeterInterceptor() {
        return createPrivateInferencePerimeterInterceptor(this.privateInferenceEnablement, (serviceTypeName, methodName) => this.onPrivateInferenceBlockedRpc(serviceTypeName, methodName));
      }
      async loadCertificates() {
        try {
          const proxyCerts = await this.host.loadSystemCertificates();
          const nodeCerts = tls2.rootCertificates;
          this.systemCertificates = [...(proxyCerts || []), ...(nodeCerts || [])];
        } catch (err) {
          this.debugLog.error("[TransportFactory] Failed to load system certificates:", err);
          this.systemCertificates = [...tls2.rootCertificates];
        }
      }
      getTransportHost(baseUrl) {
        try {
          return new URL(baseUrl).host;
        } catch {
          return baseUrl;
        }
      }
      isLocalBaseUrl(baseUrl) {
        return baseUrl.match(/(?:[^/]+\.)?lclhst\.build(?::\d+)?(?:\/|$)/) !== null || baseUrl.match(/(?:[^/]+\.)?localhost(?::\d+)?(?:\/|$)/) !== null;
      }
      applyStandardRequestHeaders(req) {
        const backupRequestId = (0, import_node_crypto49.randomUUID)();
        this.host.applyRequestHeaders(req, backupRequestId, this.clientKey.toString("hex"));
        req.header.set("x-cursor-streaming", "true");
        return backupRequestId;
      }
      async applyAuthorization(req, options2) {
        if (options2.overrideAuthToken) {
          const overriddenAccessToken = await options2.overrideAuthToken();
          if (overriddenAccessToken) {
            req.header.set("Authorization", `Bearer ${overriddenAccessToken}`);
            this.addTeamIdHeader(req);
            return;
          }
          try {
            this.debugLog.debug("[TransportFactory] overrideAuthToken provided but returned empty; falling back to stored token", req.service?.typeName, req.method?.name);
            StructuredLogProviderImpl.debug("auth", "overrideAuthToken empty; falling back", {
              subkey: "override_token_empty",
              service: req.service?.typeName ?? "unknown",
              method: req.method?.name ?? "unknown"
            });
          } catch {}
        }
        const accessToken = this.getAccessToken();
        if (accessToken === void 0) {
          try {
            this.debugLog.warn("[TransportFactory] Authorization header omitted: no access token available", req.service?.typeName, req.method?.name);
            StructuredLogProviderImpl.warn("auth", "Authorization omitted: no access token", {
              subkey: "missing_access_token",
              service: req.service?.typeName ?? "unknown",
              method: req.method?.name ?? "unknown"
            });
          } catch {}
          return;
        }
        if (willAccessTokenExpireSoon(accessToken)) {
          this.host.triggerTokenRefresh();
        }
        req.header.set("Authorization", `Bearer ${options2.maybeUseCppSpoofToken ? this.host.maybeGetSpoofedCppAccessToken(accessToken, options2.baseUrl) : accessToken}`);
        this.addTeamIdHeader(req);
      }
      async applyCookie(req) {
        const accessToken = this.getAccessToken();
        try {
          const cookies = await this.cookieJar.getCookieString(req.baseUrl);
          if (cookies.length > 0) {
            req.header.set("Cookie", cookies);
          } else {
            await this.createCookie(req.baseUrl, req.url, accessToken?.slice(0, 15) ?? this.storedRandomness);
            const createdCookies = await this.cookieJar.getCookieString(req.baseUrl);
            req.header.set("Cookie", createdCookies);
          }
        } catch {
          this.debugLog.debug("Failed to set cookie");
        }
      }
      async prepareAgentRunRequest(options2) {
        options2.signal?.throwIfAborted();
        const header = new Headers();
        options2.callerHeaders.forEach((value, name17) => {
          if (!isConnectionOwnedHeader(name17)) {
            header.append(name17, value);
          }
        });
        const req = {
          baseUrl: options2.baseUrl,
          url: new URL(`/${AgentService.typeName}/${AgentService.methods.run.name}`, options2.baseUrl).toString(),
          header,
          service: AgentService,
          method: AgentService.methods.run
        };
        const backupRequestId = this.applyStandardRequestHeaders(req);
        options2.signal?.throwIfAborted();
        await this.applyAuthorization(req, options2);
        options2.signal?.throwIfAborted();
        await this.applyCookie(req);
        options2.signal?.throwIfAborted();
        await this.systemCertificatesReady;
        options2.signal?.throwIfAborted();
        const isLocal = this.isLocalBaseUrl(options2.baseUrl);
        return {
          headers: header,
          credentialFingerprint: fingerprintAgentRunPoolIdentity(header),
          runHeaders: runStartHeaders(header),
          requestId: header.get("x-request-id") ?? backupRequestId,
          nodeOptions: {
            ...(this.systemCertificates !== void 0 ? {
              ca: this.systemCertificates
            } : {}),
            ...(this.host.isDevelopment() && isLocal ? {
              rejectUnauthorized: false
            } : {})
          }
        };
      }
      addTeamIdHeader(req) {
        const teamId = this.host.getTeamId();
        const hasTeamId = req.header.has(TEAM_ID_HEADER2) || teamId !== void 0;
        const status = hasTeamId ? "present" : "absent";
        if (!req.header.has(TEAM_ID_HEADER2) && teamId !== void 0) {
          req.header.set(TEAM_ID_HEADER2, teamId.toString());
        }
        try {
          this.host.metricsIncrement({
            stat: "transport.team_id_header",
            tags: {
              status
            }
          });
        } catch {}
      }
      createTransport(params) {
        const {
          baseUrl: baseUrlIntent,
          useHttp2,
          maybeUseCppSpoofToken,
          overrideAuthToken,
          pingConfig,
          getHttp1KeepaliveDisabled,
          http1KeepaliveInitialDelayMs,
          sendCompression = compressionGzip
        } = params;
        let agent;
        if (!useHttp2 && isBaseUrlHttp2(baseUrlIntent)) {
          agent = new http3.Agent({
            keepAlive: true
          });
        } else {
          agent = new http3.Agent({
            keepAlive: false
          });
        }
        this.activeAgents.add(agent);
        const http1Options = {
          agent
        };
        let baseUrl = baseUrlIntent;
        if (!useHttp2 && isBaseUrlHttp2(baseUrlIntent)) {
          baseUrl = replaceBaseUrlWithApi2(baseUrlIntent);
        }
        const host = this.getTransportHost(baseUrl);
        const isLocal = this.isLocalBaseUrl(baseUrl);
        const interceptors = this.createInterceptors({
          baseUrl,
          maybeUseCppSpoofToken,
          overrideAuthToken
        });
        const nodeClientAffinityOptions = baseUrl.includes("gcpp") || baseUrl.includes("api4.cursor.sh") ? {
          lookup: (hostname2, options2, callback) => {
            dns.lookup(hostname2, {
              ...options2,
              all: true
            }, (err, address, family) => {
              if (err || address === void 0) {
                return callback(err, address, family);
              }
              if (typeof address === "string") {
                return callback(err, address, family);
              }
              if (!this.dnsOrderCache.has(hostname2)) {
                this.dnsOrderCache.set(hostname2, address);
              }
              const cachedOrder = this.dnsOrderCache.get(hostname2);
              const sameIps = address.length === cachedOrder.length && address.every(a => cachedOrder.some(c => c.address === a.address));
              callback(err, sameIps ? cachedOrder : address, family);
            });
          }
        } : void 0;
        const nodeInDevOptions = this.host.isDevelopment() && isLocal ? {
          rejectUnauthorized: false,
          ALPNProtocols: [useHttp2 ? "h2" : "http/1.1"]
        } : {};
        const commonOptions = {
          baseUrl,
          useBinaryFormat: true,
          interceptors,
          sendCompression,
          acceptCompression: [compressionGzip]
        };
        const http1KeepaliveOptions = http1KeepaliveInitialDelayMs !== null && http1KeepaliveInitialDelayMs !== void 0 ? {
          keepAlive: true,
          keepAliveInitialDelay: http1KeepaliveInitialDelayMs
        } : {};
        const transport = useHttp2 ? this.createHttp2Transport({
          commonOptions,
          nodeClientAffinityOptions,
          nodeInDevOptions,
          pingConfig,
          usePooledConnections: params.usePooledConnections,
          connectionPoolSize: params.connectionPoolSize,
          onGoaway: params.onGoaway
        }) : this.createHttp1Transport({
          commonOptions,
          http1Options,
          nodeClientAffinityOptions,
          nodeInDevOptions,
          http1KeepaliveOptions,
          getHttp1KeepaliveDisabled
        });
        return {
          transport,
          isHttp2: useHttp2,
          usage: 0,
          host
        };
      }
      createHttp2Transport(params) {
        const {
          commonOptions,
          nodeClientAffinityOptions,
          nodeInDevOptions,
          pingConfig,
          usePooledConnections,
          connectionPoolSize,
          onGoaway
        } = params;
        const nodeOptions = {
          ...nodeClientAffinityOptions,
          ...nodeInDevOptions,
          ca: this.systemCertificates ?? void 0,
          minVersion: "TLSv1.2"
        };
        const http2Options = {};
        const networkSettings = {
          service: "transport_factory",
          subkey: "http2_transport_created",
          httpVersion: "2",
          baseUrl: commonOptions.baseUrl,
          compression: {
            sendCompression: commonOptions.sendCompression?.name ?? "unknown",
            acceptCompression: commonOptions.acceptCompression?.map(c => c.name) ?? []
          },
          tls: {
            minVersion: nodeOptions.minVersion,
            rejectUnauthorized: nodeOptions.rejectUnauthorized ?? "default",
            alpnProtocols: nodeOptions.ALPNProtocols ?? ["h2"],
            hasCustomCA: nodeOptions.ca !== void 0 && Array.isArray(nodeOptions.ca) && nodeOptions.ca.length > 0,
            systemCertCount: this.systemCertificates?.length ?? 0
          },
          http2: {
            pingIdleConnection: pingConfig?.pingIdleConnection ?? null,
            pingIntervalMs: pingConfig?.pingIntervalMs ?? null,
            pingTimeoutMs: pingConfig?.pingTimeoutMs ?? null,
            idleConnectionTimeoutMs: pingConfig?.idleConnectionTimeoutMs ?? null,
            settings: {
              initialWindowSize: http2Options.settings?.initialWindowSize ?? "default",
              maxFrameSize: http2Options.settings?.maxFrameSize ?? "default",
              maxConcurrentStreams: http2Options.settings?.maxConcurrentStreams ?? "default",
              maxHeaderListSize: http2Options.settings?.maxHeaderListSize ?? "default",
              enablePush: http2Options.settings?.enablePush ?? true,
              headerTableSize: http2Options.settings?.headerTableSize ?? "default"
            }
          },
          dnsAffinity: {
            enabled: nodeClientAffinityOptions?.lookup !== void 0
          },
          dev: {
            isDevelopment: this.host.isDevelopment(),
            rejectUnauthorized: nodeInDevOptions.rejectUnauthorized ?? "default"
          }
        };
        StructuredLogProviderImpl.info("transport", "HTTP2 transport created with network settings", networkSettings);
        const pingOpts = {
          pingIntervalMs: pingConfig?.pingIntervalMs,
          pingIdleConnection: pingConfig?.pingIdleConnection,
          pingTimeoutMs: pingConfig?.pingTimeoutMs,
          idleConnectionTimeoutMs: pingConfig?.idleConnectionTimeoutMs
        };
        const mergedH2Opts = {
          ...nodeOptions,
          ...http2Options
        };
        const createSessionManager = () => new Http2SessionReplacer({
          create: () => {
            const sm = new Http2SessionManager(commonOptions.baseUrl, pingOpts, mergedH2Opts);
            this.activeSessionManagers.add(sm);
            return sm;
          },
          onReplaced: (previous, waitedMs, reason) => this.retireSessionManager(previous, waitedMs, reason, commonOptions.baseUrl),
          establishTimeoutMs: () => this.http2SessionEstablishTimeoutMs,
          onGoaway
        });
        if (usePooledConnections) {
          const poolSize = connectionPoolSize != null && connectionPoolSize > 0 ? connectionPoolSize : 4;
          const pool = [];
          for (let i = 0; i < poolSize; i++) {
            pool.push(createSessionManager());
          }
          let nextIndex = 0;
          const streamSessionManagers = new WeakMap();
          return createConnectTransport({
            ...commonOptions,
            httpVersion: "2",
            sessionManager: {
              get authority() {
                return new URL(commonOptions.baseUrl).origin;
              },
              async request(method, path57, headers, options2) {
                const poolIndex = nextIndex % poolSize;
                const sm = pool[poolIndex];
                nextIndex++;
                const stream3 = await sm.request(method, path57, headers, options2);
                streamSessionManagers.set(stream3, sm);
                return stream3;
              },
              notifyResponseByteRead(stream3) {
                const sm = streamSessionManagers.get(stream3);
                if (sm !== void 0) {
                  sm.notifyResponseByteRead(stream3);
                  return;
                }
                for (const manager of pool) {
                  manager.notifyResponseByteRead(stream3);
                }
              }
            },
            nodeOptions,
            http2Options,
            pingIdleConnection: pingConfig?.pingIdleConnection ?? void 0,
            pingIntervalMs: pingConfig?.pingIntervalMs ?? void 0,
            pingTimeoutMs: pingConfig?.pingTimeoutMs ?? void 0,
            idleConnectionTimeoutMs: pingConfig?.idleConnectionTimeoutMs ?? void 0
          });
        }
        const sessionManager = createSessionManager();
        return createConnectTransport({
          ...commonOptions,
          httpVersion: "2",
          sessionManager,
          nodeOptions,
          http2Options,
          pingIdleConnection: pingConfig?.pingIdleConnection ?? void 0,
          pingIntervalMs: pingConfig?.pingIntervalMs ?? void 0,
          pingTimeoutMs: pingConfig?.pingTimeoutMs ?? void 0,
          idleConnectionTimeoutMs: pingConfig?.idleConnectionTimeoutMs ?? void 0
        });
      }
      createHttp1Transport(params) {
        const {
          commonOptions,
          http1Options,
          nodeClientAffinityOptions,
          nodeInDevOptions,
          http1KeepaliveOptions,
          getHttp1KeepaliveDisabled
        } = params;
        if (typeof getHttp1KeepaliveDisabled === "function") {
          this.debugLog.info("[TransportFactory] Creating dynamic HTTP/1 transports with keepalive killswitch");
          const transportWithKeepalive = createConnectTransport({
            ...commonOptions,
            httpVersion: "1.1",
            ...http1Options,
            nodeOptions: {
              ...nodeClientAffinityOptions,
              ...nodeInDevOptions,
              ...http1KeepaliveOptions
            }
          });
          const transportWithoutKeepalive = createConnectTransport({
            ...commonOptions,
            httpVersion: "1.1",
            ...http1Options,
            nodeOptions: {
              ...nodeClientAffinityOptions,
              ...nodeInDevOptions
            }
          });
          return {
            unary(service, method, signal, timeoutMs, header, input, contextValues) {
              const transport = getHttp1KeepaliveDisabled() ? transportWithoutKeepalive : transportWithKeepalive;
              return transport.unary(service, method, signal, timeoutMs, header, input, contextValues);
            },
            stream(service, method, signal, timeoutMs, header, input, contextValues) {
              const transport = getHttp1KeepaliveDisabled() ? transportWithoutKeepalive : transportWithKeepalive;
              return transport.stream(service, method, signal, timeoutMs, header, input, contextValues);
            }
          };
        }
        const nodeOptions = {
          ...nodeClientAffinityOptions,
          ...nodeInDevOptions,
          ...http1KeepaliveOptions
        };
        const networkSettings = {
          service: "transport_factory",
          subkey: "http1_transport_created",
          httpVersion: "1.1",
          baseUrl: commonOptions.baseUrl,
          compression: {
            sendCompression: commonOptions.sendCompression?.name ?? "unknown",
            acceptCompression: commonOptions.acceptCompression?.map(c => c.name) ?? []
          },
          tls: {
            rejectUnauthorized: nodeOptions.rejectUnauthorized ?? "default",
            alpnProtocols: nodeOptions.ALPNProtocols ?? ["http/1.1"]
          },
          http1: {
            keepAlive: http1Options.agent?.keepAlive ?? false,
            keepAliveInitialDelay: http1KeepaliveOptions.keepAliveInitialDelay ?? null
          },
          dnsAffinity: {
            enabled: nodeClientAffinityOptions?.lookup !== void 0
          },
          dev: {
            isDevelopment: this.host.isDevelopment(),
            rejectUnauthorized: nodeInDevOptions.rejectUnauthorized ?? "default"
          }
        };
        StructuredLogProviderImpl.info("transport", "HTTP/1.1 transport created with network settings", networkSettings);
        return createConnectTransport({
          ...commonOptions,
          httpVersion: "1.1",
          ...http1Options,
          nodeOptions
        });
      }
      createInterceptors({
        baseUrl,
        maybeUseCppSpoofToken,
        overrideAuthToken
      }) {
        const interceptors = [];
        interceptors.push(this.createPrivateInferencePerimeterInterceptor());
        const addHeaders = next => async req => {
          return this.host.runWithNetworkContext(async () => {
            this.applyStandardRequestHeaders(req);
            return await next(req);
          });
        };
        interceptors.push(addHeaders);
        interceptors.push(createLargeProtoLoggingInterceptor(this.host));
        interceptors.push(createStreamRetryInterceptor(this.host, {
          maxRetries: 3,
          baseDelayMs: 1e3,
          maxDelayMs: 3e4
        }));
        interceptors.push(createUnaryRetryInterceptor(this.host, {
          maxRetries: 3,
          baseDelayMs: 1e3,
          maxDelayMs: 3e4
        }));
        if (this.host.isDevelopment() && false) {
          interceptors.push(createFailureSimulatorInterceptor({
            failureCount: 2,
            errorCode: Code.Unavailable,
            errorMessage: "simulated connection refused"
          }));
        }
        interceptors.push(this.createAbortAndErrorInterceptor());
        const http2UnavailableInterceptor = next => async req => {
          try {
            return await next(req);
          } catch (e) {
            const err = e;
            if (err.message?.includes(HTTP2_ALPN_FAILURE_MESSAGE)) {
              if (req.service.typeName !== HealthService.typeName) {
                const flip2 = {
                  service: req.service.typeName,
                  method: req.method.name,
                  requestId: req.header.get("x-request-id") ?? void 0
                };
                this.recordHttp2KillSwitchFlip({
                  ...flip2,
                  action: "disable_http2",
                  reason: "alpn_negotiation_failed",
                  previousMode: this.resolveModeFromSettings()
                });
                this.host.setHttp2Disabled().catch(() => {});
                if (err.metadata && typeof err.metadata.get === "function" && err.metadata.get("issuer")?.endsWith(NETSKOPE_ISSUER_SUFFIX)) {
                  this.recordHttp2KillSwitchFlip({
                    ...flip2,
                    action: "disable_http1_sse",
                    reason: "netskope_issuer",
                    previousMode: resolveHttpTransportMode({
                      http2Disabled: true,
                      http1SseDisabled: this.host.isHttp1SseDisabled()
                    })
                  });
                  this.host.setHttp1SseDisabled().catch(() => {});
                }
              }
            }
            throw e;
          }
        };
        interceptors.push(http2UnavailableInterceptor);
        const bearerTokenInterceptor = next => async req => {
          await this.applyAuthorization(req, {
            baseUrl,
            maybeUseCppSpoofToken,
            ...(overrideAuthToken !== void 0 ? {
              overrideAuthToken
            } : {})
          });
          return await next(req);
        };
        interceptors.push(bearerTokenInterceptor);
        const cookieInterceptor = next => async req => {
          await this.applyCookie({
            baseUrl,
            url: req.url,
            header: req.header
          });
          const response = await next(req);
          try {
            if (response.header.has("Set-Cookie")) {
              const setCookieHeaders = response.header.getSetCookie();
              for (const setCookieHeader of setCookieHeaders) {
                await this.cookieJar.setCookie(setCookieHeader, baseUrl).catch(_e2 => {});
              }
            }
          } catch (error3) {
            this.debugLog.debug("Failed to set cookie");
          }
          return response;
        };
        interceptors.push(cookieInterceptor);
        interceptors.push(this.createPrivateInferencePerimeterInterceptor());
        return interceptors;
      }
      resolveModeFromSettings() {
        return resolveHttpTransportMode({
          http2Disabled: this.host.isHttp2Disabled(),
          http1SseDisabled: this.host.isHttp1SseDisabled()
        });
      }
      recordHttp2KillSwitchFlip(flip2) {
        this.debugLog.info(`[TransportFactory] HTTP protocol kill switch flipped: ${flip2.action} (${flip2.reason}) after ${flip2.service}/${flip2.method} on ${flip2.previousMode}`);
        incrementTransportMetric(this.host, "transport.http2_kill_switch", {
          action: flip2.action,
          reason: flip2.reason,
          previous_mode: flip2.previousMode,
          service: flip2.service,
          method: flip2.method
        });
        emitTransportStructuredLog(this.host, {
          level: "warn",
          message: "HTTP protocol kill switch flipped",
          metadata: {
            service: "transport_factory",
            subkey: "http2_kill_switch",
            action: flip2.action,
            reason: flip2.reason,
            previousMode: flip2.previousMode,
            rpcService: flip2.service,
            rpcMethod: flip2.method,
            requestId: flip2.requestId
          }
        });
      }
      async createCookie(baseUrl, path57, authId) {
        const myCookie = new import_tough_cookie.Cookie({
          key: "CursorCookie",
          value: `Cookie-${authId}`,
          domain: new URL(baseUrl).hostname,
          path: path57.replace(baseUrl, ""),
          expires: new Date(Date.now() + 1e3 * 60 * 60 * 24),
          httpOnly: true,
          secure: true,
          sameSite: "Strict"
        });
        await this.cookieJar.setCookie(myCookie, baseUrl).catch(_e2 => {});
      }
      setHttp2SessionEstablishTimeoutMs(timeoutMs) {
        this.http2SessionEstablishTimeoutMs = timeoutMs;
      }
      retireSessionManager(previous, waitedMs, reason, baseUrl) {
        const now2 = Date.now();
        this.pruneRetiredSessionManagers(now2);
        this.activeSessionManagers.delete(previous);
        this.retiredSessionManagers.set(previous, now2);
        const host = this.getTransportHost(baseUrl);
        const seconds = Math.round(waitedMs / 1e3);
        this.debugLog.info(reason === "establish_timeout" ? `[TransportFactory] HTTP/2 session abandoned after a request waited ${seconds}s for it to connect to ${host}` : `[TransportFactory] HTTP/2 session replaced after ${seconds}s without response data for ${host}`);
        incrementTransportMetric(this.host, "transport.http2_session_replaced", {
          reason
        });
        emitTransportStructuredLog(this.host, {
          level: "warn",
          message: reason === "establish_timeout" ? "HTTP/2 session abandoned while connecting" : "HTTP/2 session replaced after a stream read nothing",
          metadata: {
            service: "transport_factory",
            subkey: "http2_session_replaced",
            reason,
            ...(reason === "establish_timeout" ? {
              waitedMs: Math.round(waitedMs)
            } : {
              silentForMs: Math.round(waitedMs)
            }),
            host
          }
        });
      }
      destroyAllAgents() {
        for (const agent of this.activeAgents) {
          agent.destroy();
        }
        this.activeAgents.clear();
        const now2 = Date.now();
        this.pruneRetiredSessionManagers(now2);
        for (const sm of this.activeSessionManagers) {
          this.retiredSessionManagers.set(sm, now2);
        }
        this.activeSessionManagers.clear();
        this.dnsOrderCache.clear();
      }
      pruneRetiredSessionManagers(now2) {
        const RETIRED_MANAGER_MAX_AGE_MS = 10 * 60 * 1e3;
        for (const [sm, retiredAt] of this.retiredSessionManagers) {
          if (now2 - retiredAt > RETIRED_MANAGER_MAX_AGE_MS) {
            const state = sm.state();
            const retiredSeconds = Math.round((now2 - retiredAt) / 1e3);
            if (state === "open") {
              this.debugLog.info(`[TransportFactory] Deferring abort of retired HTTP/2 session manager with open streams (retired ${retiredSeconds}s ago)`);
              StructuredLogProviderImpl.info("transport", "Retired HTTP/2 session manager abort deferred (open streams)", {
                service: "transport_factory",
                subkey: "retired_session_manager_abort_deferred",
                retiredSeconds
              });
              continue;
            }
            this.debugLog.info(`[TransportFactory] Aborting retired HTTP/2 session manager (state=${state}, retired ${retiredSeconds}s ago)`);
            sm.abort();
            this.retiredSessionManagers.delete(sm);
          }
        }
      }
      abortAllSessionManagers() {
        for (const sm of this.activeSessionManagers) {
          sm.abort();
        }
        this.activeSessionManagers.clear();
        for (const [sm] of this.retiredSessionManagers) {
          sm.abort();
        }
        this.retiredSessionManagers.clear();
      }
    };
  }
});
function clampInt(value, min, max, fallback3) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fallback3;
  }
  return Math.min(max, Math.max(min, Math.round(value)));
}
async function resolveDurabilityConfig(host) {
  let raw;
  try {
    raw = typeof host.getDynamicConfigValue === "function" ? await host.getDynamicConfigValue(DURABILITY_CONFIG_NAME) : void 0;
  } catch {
    raw = void 0;
  }
  if (raw === void 0 || raw === null) {
    try {
      raw = typeof host.getDynamicConfigFallbackValues === "function" ? host.getDynamicConfigFallbackValues(DURABILITY_CONFIG_NAME) : void 0;
    } catch {
      raw = void 0;
    }
  }
  const cfg = typeof raw === "object" && raw !== null ? raw : {};
  return {
    holdMs: clampInt(cfg.idleHoldMs, DURABILITY_HOLD_MIN_MS, DURABILITY_HOLD_MAX_MS, DURABILITY_CONFIG_DEFAULTS.holdMs),
    echoTimeoutMs: clampInt(cfg.echoTimeoutMs, DURABILITY_ECHO_TIMEOUT_MIN_MS, DURABILITY_ECHO_TIMEOUT_MAX_MS, DURABILITY_CONFIG_DEFAULTS.echoTimeoutMs),
    concurrency: clampInt(cfg.concurrency, DURABILITY_CONCURRENCY_MIN, DURABILITY_CONCURRENCY_MAX, DURABILITY_CONFIG_DEFAULTS.concurrency)
  };
}