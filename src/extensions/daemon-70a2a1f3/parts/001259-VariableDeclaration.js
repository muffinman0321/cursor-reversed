var init_structuredLogProvider = __esm({
  "../cursor-network/dist/structuredLogProvider.js"() {
    "use strict";

    import_node_async_hooks2 = require("node:async_hooks");
    import_node_crypto46 = require("node:crypto");
    init_analytics_connect();
    init_analytics_pb();
    init_privacy_mode_pb();
    init_esm3();
    init_esm4();
    init_privateInferenceEnablement();
    MAX_BUFFER_SIZE2 = 200;
    PrivateInferenceRefusalError = class extends Error {
      constructor() {
        super("StructuredLogProvider: submitLogs refused under private inference lockdown");
        this.name = "PrivateInferenceRefusalError";
      }
    };
    FLUSH_HIGH_WATERMARK = 150;
    THROTTLED_FLUSH_INTERVAL_MS = 6e4;
    LEGACY_BATCH_SIZE = 10;
    LEGACY_FLUSH_INTERVAL_MS = 3e3;
    FLUSH_THROTTLE_GATE = "submitlogs_flush_throttle";
    GHOST_PRIVACY_MODES = new Set([PrivacyMode.UNSPECIFIED, PrivacyMode.NO_STORAGE, PrivacyMode.NO_TRAINING]);
    GHOST_MODE_LOCAL_ONLY_KEYS = new Set(["local_request_trace"]);
    StructuredLogProviderImpl = class _StructuredLogProviderImpl {
      static _isLocalhostUrl(url2) {
        try {
          const parsed = new URL(url2);
          return parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1" || parsed.hostname === "::1" || parsed.hostname === "lclhst.build" || parsed.hostname.endsWith(".lclhst.build");
        } catch {
          return false;
        }
      }
      static _resolveAnalyticsUrl(host) {
        try {
          const backendUrl = host.getCursorCreds()?.backendUrl;
          if (backendUrl && _StructuredLogProviderImpl._isLocalhostUrl(backendUrl)) {
            return backendUrl;
          }
        } catch {}
        return "https://api2.cursor.sh";
      }
      static _getActiveInstance() {
        return _StructuredLogProviderImpl._asyncLocalInstance.getStore() ?? _StructuredLogProviderImpl._instance;
      }
      static get instance() {
        return _StructuredLogProviderImpl._getActiveInstance();
      }
      static runWithInstance(instance, fn) {
        return _StructuredLogProviderImpl._asyncLocalInstance.run(instance, fn);
      }
      static debug(key, message, metadata) {
        _StructuredLogProviderImpl._getActiveInstance()?._addLog("debug", key, message, metadata);
      }
      static info(key, message, metadata) {
        _StructuredLogProviderImpl._getActiveInstance()?._addLog("info", key, message, metadata);
      }
      static warn(key, message, metadata) {
        _StructuredLogProviderImpl._getActiveInstance()?._addLog("warn", key, message, metadata);
      }
      static error(key, message, error3, metadata) {
        _StructuredLogProviderImpl._getActiveInstance()?._addLog("error", key, message, metadata, error3);
      }
      constructor(host, {
        isDevelopment,
        registerStaticInstance = true,
        privateInferenceLockdown = host.getPrivateInferenceEnablement?.() ?? PRIVATE_INFERENCE_DISABLED
      }) {
        this.buffer = [];
        this.disposables = [];
        this.analyticsClient = void 0;
        this.analyticsClientHttpVersion = void 0;
        this.forceHttp1ForSession = false;
        this.hasLoggedUploadFailureDiagnostic = false;
        this.analyticsUrl = "https://api2.cursor.sh";
        this.isDisposed = false;
        this.flushThrottleEnabled = false;
        this.flushIntervalStartedAt = Date.now();
        this.flushThrottleGateGeneration = 0;
        this.flushRequested = false;
        this._host = host;
        this._isDevelopment = isDevelopment;
        this._privateInferenceLockdown = privateInferenceLockdown;
        this.disposables.push(privateInferenceLockdown.onDidChange(state => {
          host.log.info(`[StructuredLogProvider] private inference lockdown ${state}`);
          if (isPrivateInferenceLockedDown(state)) {
            for (const entry of this.buffer) {
              this._writePrivacyLog(entry);
            }
            this.buffer = [];
          }
        }));
        this.analyticsUrl = _StructuredLogProviderImpl._resolveAnalyticsUrl(host);
        this.disposables.push(host.onDidChangeCursorCreds(() => {
          const newUrl = _StructuredLogProviderImpl._resolveAnalyticsUrl(host);
          if (newUrl !== this.analyticsUrl) {
            this.analyticsUrl = newUrl;
            this.analyticsClient = void 0;
            this.analyticsClientHttpVersion = void 0;
          }
        }));
        this.disposables.push(host.onDidChangeGates(e => {
          if (e.changedGates === void 0 || e.changedGates.includes(FLUSH_THROTTLE_GATE)) {
            this._refreshFlushThrottleGate();
          }
        }));
        this._refreshFlushThrottleGate();
        this.flushIntervalStartedAt = Date.now();
        this._scheduleFlush();
        if (registerStaticInstance) {
          _StructuredLogProviderImpl._instance = this;
        }
      }
      debug(key, message, metadata) {
        this._addLog("debug", key, message, metadata);
      }
      info(key, message, metadata) {
        this._addLog("info", key, message, metadata);
      }
      warn(key, message, metadata) {
        this._addLog("warn", key, message, metadata);
      }
      error(key, message, error3, metadata) {
        this._addLog("error", key, message, metadata, error3);
      }
      _isGhostMode() {
        return GHOST_PRIVACY_MODES.has(this._host.getPrivacyModeEnum());
      }
      _writePrivacyLog(entry) {
        try {
          const payload = JSON.stringify({
            level: entry.level,
            key: entry.key,
            message: entry.message,
            metadata: this._flattenMetadata(entry.metadata),
            error: entry.error ? {
              name: entry.error.name,
              message: entry.error.message,
              stack: entry.error.stack
            } : void 0
          });
          this._host.writePrivacyLog(entry.level, payload);
        } catch {}
      }
      _addLog(level, key, message, metadata, error3) {
        if (this.isDisposed) {
          return;
        }
        const entry = {
          level,
          message,
          metadata: metadata ?? {},
          timestamp: Date.now(),
          error: error3,
          key
        };
        if (this._isPrivateInferenceLocked()) {
          this._writePrivacyLog(entry);
          return;
        }
        const isGhost = this._isGhostMode();
        if (isGhost) {
          this._writePrivacyLog(entry);
        }
        if (isGhost && GHOST_MODE_LOCAL_ONLY_KEYS.has(key)) {
          return;
        }
        this.buffer.push(entry);
        if (this.buffer.length > MAX_BUFFER_SIZE2) {
          this.buffer.shift();
        }
        if (this.buffer.length >= this._getImmediateFlushThreshold()) {
          void this._flush();
        }
      }
      _getImmediateFlushThreshold() {
        return this.flushThrottleEnabled ? FLUSH_HIGH_WATERMARK : LEGACY_BATCH_SIZE;
      }
      _getFlushIntervalMs() {
        return this.flushThrottleEnabled ? THROTTLED_FLUSH_INTERVAL_MS : LEGACY_FLUSH_INTERVAL_MS;
      }
      _refreshFlushThrottleGate() {
        const generation = ++this.flushThrottleGateGeneration;
        void this._host.checkFeatureGate(FLUSH_THROTTLE_GATE).then(enabled => {
          if (generation !== this.flushThrottleGateGeneration) {
            return;
          }
          if (this.isDisposed || enabled === this.flushThrottleEnabled) {
            return;
          }
          this.flushThrottleEnabled = enabled;
          this._scheduleFlush();
        }).catch(() => {});
      }
      _scheduleFlush() {
        if (this.isDisposed) {
          return;
        }
        if (this.flushTimeoutId) {
          clearTimeout(this.flushTimeoutId);
        }
        const elapsed = Date.now() - this.flushIntervalStartedAt;
        const remaining = Math.max(0, this._getFlushIntervalMs() - elapsed);
        this.flushTimeoutId = setTimeout(() => {
          this.flushTimeoutId = void 0;
          if (this.isDisposed) {
            return;
          }
          this.flushIntervalStartedAt = Date.now();
          void this._flush();
          if (this.flushTimeoutId === void 0) {
            this._scheduleFlush();
          }
        }, remaining);
      }
      _restartPeriodicFlushInterval() {
        if (this.isDisposed) {
          return;
        }
        this.flushIntervalStartedAt = Date.now();
        this._scheduleFlush();
      }
      _flush() {
        this.flushRequested = true;
        if (this.flushPromise !== void 0) {
          return this.flushPromise;
        }
        const flushPromise = this._drainFlushes();
        this.flushPromise = flushPromise;
        void flushPromise.then(() => this._onFlushSettled(flushPromise), () => this._onFlushSettled(flushPromise));
        return flushPromise;
      }
      _onFlushSettled(settledPromise) {
        if (this.flushPromise !== settledPromise) {
          return;
        }
        this.flushPromise = void 0;
        if (this.flushRequested) {
          void this._flush();
        }
      }
      async _drainFlushes() {
        while (this.flushRequested) {
          this.flushRequested = false;
          if (this.buffer.length === 0) {
            continue;
          }
          await this._flushOnce();
          if (this.buffer.length > 0 && (this.isDisposed || this.buffer.length >= this._getImmediateFlushThreshold())) {
            this.flushRequested = true;
          }
        }
      }
      async _flushOnce() {
        if (this.buffer.length === 0) {
          this.buffer = [];
          return;
        }
        this._restartPeriodicFlushInterval();
        const toSend = this.buffer;
        this.buffer = [];
        if (this._isPrivateInferenceLocked()) {
          for (const entry of toSend) {
            this._writePrivacyLog(entry);
          }
          return;
        }
        const protoLogs = toSend.map(log5 => this._convertToProto(log5));
        try {
          await this._submitLogs(protoLogs);
        } catch (error3) {
          if (isPrivateInferenceRefusal(error3)) {
            for (const entry of toSend) {
              this._writePrivacyLog(entry);
            }
            return;
          }
          if (!this._shouldFallbackToHttp1(error3)) {
            this._logUploadFailureDiagnosticOnce(error3, {
              httpVersion: this.analyticsClientHttpVersion,
              fallbackAttempted: false
            });
            return;
          }
          await this._disableHttp2AfterAlpnFailure();
          this._requeueLogsForNextFlush(toSend);
        }
      }
      _requeueLogsForNextFlush(logs) {
        this.buffer = logs.concat(this.buffer);
        if (this.buffer.length > MAX_BUFFER_SIZE2) {
          this.buffer.splice(0, this.buffer.length - MAX_BUFFER_SIZE2);
        }
      }
      _isPrivateInferenceLocked() {
        return isPrivateInferenceLockedDown(this._privateInferenceLockdown.state);
      }
      async _submitLogs(protoLogs) {
        if (this._isPrivateInferenceLocked()) {
          throw new PrivateInferenceRefusalError();
        }
        const client = this._getOrCreateAnalyticsClient();
        await client.submitLogs(new SubmitLogsRequest({
          logs: protoLogs
        }));
      }
      _getDesiredHttpVersion() {
        return this.forceHttp1ForSession || this._host.isHttp2Disabled() ? "1.1" : "2";
      }
      _isHttp2AlpnFailure(error3) {
        return error3 instanceof Error && error3.message.includes("expected h2 session, but ALPN protocol failed to negotiate");
      }
      _shouldFallbackToHttp1(error3) {
        return this.analyticsClientHttpVersion === "2" && this._isHttp2AlpnFailure(error3);
      }
      async _disableHttp2AfterAlpnFailure() {
        this.forceHttp1ForSession = true;
        this.analyticsClient = void 0;
        this.analyticsClientHttpVersion = void 0;
        try {
          await this._host.setHttp2Disabled();
        } catch {}
      }
      _logUploadFailureDiagnosticOnce(error3, details) {
        if (this.hasLoggedUploadFailureDiagnostic) {
          return;
        }
        this.hasLoggedUploadFailureDiagnostic = true;
        const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
        this._host.log.warn("[StructuredLogProvider] submitLogs failed; structured logs may be unavailable for this session", {
          httpVersion: details.httpVersion ?? "unknown",
          fallbackAttempted: details.fallbackAttempted,
          errorMessage: errorMessage4
        });
      }
      _getOrCreateAnalyticsClient() {
        const httpVersion = this._getDesiredHttpVersion();
        if (this.analyticsClient !== void 0 && this.analyticsClientHttpVersion === httpVersion) {
          return this.analyticsClient;
        }
        const bearerTokenInterceptor = next => async req => {
          const accessToken = this._host.getCursorAuthToken();
          if (accessToken !== void 0) {
            req.header.set("Authorization", `Bearer ${accessToken}`);
          }
          return await next(req);
        };
        const addHeaders = next => async req => {
          this._host.applyRequestHeaders(req, (0, import_node_crypto46.randomUUID)());
          return await next(req);
        };
        const isLocalDev = this._isDevelopment && _StructuredLogProviderImpl._isLocalhostUrl(this.analyticsUrl);
        const transport = createConnectTransport({
          httpVersion,
          baseUrl: this.analyticsUrl,
          interceptors: [bearerTokenInterceptor, addHeaders],
          useBinaryFormat: true,
          jsonOptions: {
            ignoreUnknownFields: true
          },
          sendCompression: compressionGzip,
          acceptCompression: [compressionGzip],
          ...(isLocalDev ? {
            nodeOptions: {
              rejectUnauthorized: false
            }
          } : {})
        });
        this.analyticsClient = createPromiseClient(AnalyticsService, transport);
        this.analyticsClientHttpVersion = httpVersion;
        return this.analyticsClient;
      }
      _convertToProto(log5) {
        const metadata = this._flattenMetadata(log5.metadata);
        if (this._host.isLocalMode()) {
          metadata["client.platform"] = "local_on_prem";
        }
        return new ClientLogEntry({
          level: this._convertLogLevel(log5.level),
          message: log5.message,
          metadata,
          timestamp: BigInt(log5.timestamp),
          errorMessage: log5.error?.message,
          errorStack: log5.error?.stack,
          key: log5.key
        });
      }
      _flattenMetadata(obj, prefix = "", seen = new WeakSet()) {
        const result = {};
        for (const [key, value] of Object.entries(obj)) {
          if (value === void 0 || value === null) {
            continue;
          }
          const fullKey = prefix ? `${prefix}.${key}` : key;
          if (value instanceof Date) {
            result[fullKey] = value.toISOString();
          } else if (typeof value === "object" && !Array.isArray(value) && !(value instanceof Error)) {
            if (seen.has(value)) {
              result[fullKey] = "[Circular]";
              continue;
            }
            seen.add(value);
            Object.assign(result, this._flattenMetadata(value, fullKey, seen));
          } else if (Array.isArray(value)) {
            result[fullKey] = JSON.stringify(value);
          } else {
            result[fullKey] = String(value);
          }
        }
        return result;
      }
      _convertLogLevel(level) {
        switch (level) {
          case "debug":
            return ClientLogLevel.DEBUG;
          case "info":
            return ClientLogLevel.INFO;
          case "warn":
            return ClientLogLevel.WARN;
          case "error":
            return ClientLogLevel.ERROR;
        }
      }
      dispose() {
        if (_StructuredLogProviderImpl._instance === this) {
          _StructuredLogProviderImpl._instance = void 0;
        }
        this.isDisposed = true;
        if (this.flushTimeoutId) {
          clearTimeout(this.flushTimeoutId);
          this.flushTimeoutId = void 0;
        }
        void this._flush();
        for (const disposable of this.disposables) {
          disposable.dispose();
        }
      }
    };
    StructuredLogProviderImpl._asyncLocalInstance = new import_node_async_hooks2.AsyncLocalStorage();
  }
});
async function pollForAuthValues(getters, logger157, debugLog) {
  const startTime = Date.now();
  let pollCount = 0;
  let credsReadyAtPoll;
  let tokenReadyAtPoll;
  let creds;
  let token;
  while (creds === void 0 || token === void 0) {
    try {
      creds = getters.getCreds();
      token = getters.getToken();
    } catch (e) {
      debugLog?.error("Failed to get auth values", e);
    }
    pollCount++;
    if (credsReadyAtPoll === void 0 && creds !== void 0) {
      credsReadyAtPoll = pollCount;
    }
    if (tokenReadyAtPoll === void 0 && token !== void 0) {
      tokenReadyAtPoll = pollCount;
    }
    const elapsed = Date.now() - startTime;
    if (elapsed > AUTH_INIT_TIMEOUT_MS) {
      logger157.onTimeout({
        hasCreds: creds !== void 0,
        hasToken: token !== void 0,
        pollCount,
        elapsedMs: elapsed
      });
      break;
    }
    if (creds === void 0 || token === void 0) {
      await new Promise(resolve31 => setTimeout(resolve31, AUTH_INIT_POLL_MS));
    }
  }
  const elapsedMs2 = Date.now() - startTime;
  if (credsReadyAtPoll !== void 0 && tokenReadyAtPoll !== void 0 && credsReadyAtPoll < tokenReadyAtPoll) {
    logger157.onRaceConditionPrevented({
      credsReadyAtPoll,
      tokenReadyAtPoll,
      pollCount,
      elapsedMs: elapsedMs2
    });
  }
  return {
    creds,
    token
  };
}
var AUTH_INIT_TIMEOUT_MS, AUTH_INIT_POLL_MS;
var init_authInit = __esm({
  "../cursor-network/dist/transport/authInit.js"() {
    "use strict";

    AUTH_INIT_TIMEOUT_MS = 2e3;
    AUTH_INIT_POLL_MS = 200;
  }
});
function decodeBase64(encoded) {
  let building = 0;
  let remainder = 0;
  let bufi = 0;
  const buffer = new Uint8Array(Math.floor(encoded.length / 4 * 3));
  const append = value => {
    switch (remainder) {
      case 3:
        buffer[bufi++] = building | value;
        remainder = 0;
        break;
      case 2:
        buffer[bufi++] = building | value >>> 2;
        building = value << 6;
        remainder = 3;
        break;
      case 1:
        buffer[bufi++] = building | value >>> 4;
        building = value << 4;
        remainder = 2;
        break;
      default:
        building = value << 2;
        remainder = 1;
    }
  };
  for (let i = 0; i < encoded.length; i++) {
    const code = encoded.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      append(code - 65);
    } else if (code >= 97 && code <= 122) {
      append(code - 97 + 26);
    } else if (code >= 48 && code <= 57) {
      append(code - 48 + 52);
    } else if (code === 43 || code === 45) {
      append(62);
    } else if (code === 47 || code === 95) {
      append(63);
    } else if (code === 61) {
      break;
    } else {
      throw new SyntaxError(`Unexpected base64 character ${encoded[i]}`);
    }
  }
  const unpadded = bufi;
  while (remainder > 0) {
    append(0);
  }
  return buffer.subarray(0, unpadded);
}
function decodeJwt(accessToken) {
  const base64Payload = accessToken.split(".")[1];
  const payloadBuffer = decodeBase64(base64Payload);
  return JSON.parse(utf8Decoder.decode(payloadBuffer));
}
var utf8Decoder;
var init_buffer = __esm({
  "../cursor-network/dist/transport/buffer.js"() {
    "use strict";

    utf8Decoder = new TextDecoder();
  }
});
var __protoPackage158, __protoMessage3149, BidiRequestId, BidiAppendRequest, BidiAppendResponse, BidiPollRequest, BidiPollResponse;
var init_bidi_pb = __esm({
  "../proto/dist/generated/aiserver/v1/bidi_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage158 = "aiserver.v1.";
    __protoMessage3149 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage158;
      }
    };
    BidiRequestId = class _BidiRequestId extends __protoMessage3149 {
      constructor(data) {
        super();
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiRequestId().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiRequestId().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiRequestId().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiRequestId, a, b2);
      }
      static $() {
        return ["BidiRequestId|1 request_id 9"];
      }
    };
    BidiAppendRequest = class _BidiAppendRequest extends __protoMessage3149 {
      constructor(data) {
        super();
        this.data = "";
        this.appendSeqno = protoInt64.zero;
        this.dataBinary = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiAppendRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiAppendRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiAppendRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiAppendRequest, a, b2);
      }
      static $() {
        return ["BidiAppendRequest|1 data 9|2 request_id #0|3 append_seqno 3|4 data_binary 12", BidiRequestId];
      }
    };
    BidiAppendResponse = class _BidiAppendResponse extends __protoMessage3149 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiAppendResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiAppendResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiAppendResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiAppendResponse, a, b2);
      }
      static $() {
        return ["BidiAppendResponse"];
      }
    };
    BidiPollRequest = class _BidiPollRequest extends __protoMessage3149 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiPollRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiPollRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiPollRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiPollRequest, a, b2);
      }
      static $() {
        return ["BidiPollRequest|1 request_id #0|2 start_request 8?", BidiRequestId];
      }
    };
    BidiPollResponse = class _BidiPollResponse extends __protoMessage3149 {
      constructor(data) {
        super();
        this.seqno = protoInt64.zero;
        this.data = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiPollResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiPollResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiPollResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiPollResponse, a, b2);
      }
      static $() {
        return ["BidiPollResponse|1 seqno 3|2 data 9|3 eof 8?"];
      }
    };
  }
});
var AgentService;
var init_agent_service_connect = __esm({
  "../proto/dist/generated/agent/v1/agent_service_connect.js"() {
    "use strict";

    init_agent_service_pb();
    init_esm2();
    init_bidi_pb();
    AgentService = {
      typeName: "agent.v1.AgentService",
      methods: {
        run: {
          name: "Run",
          I: AgentClientMessage,
          O: AgentServerMessage,
          kind: MethodKind.BiDiStreaming
        },
        runSSE: {
          name: "RunSSE",
          I: BidiRequestId,
          O: AgentServerMessage,
          kind: MethodKind.ServerStreaming
        },
        runPoll: {
          name: "RunPoll",
          I: BidiPollRequest,
          O: BidiPollResponse,
          kind: MethodKind.ServerStreaming
        },
        nameAgent: {
          name: "NameAgent",
          I: NameAgentRequest,
          O: NameAgentResponse,
          kind: MethodKind.Unary
        },
        updateConversationMetadata: {
          name: "UpdateConversationMetadata",
          I: UpdateConversationMetadataRequest,
          O: UpdateConversationMetadataResponse,
          kind: MethodKind.Unary
        },
        createTranscriptOverview: {
          name: "CreateTranscriptOverview",
          I: CreateTranscriptOverviewRequest,
          O: CreateTranscriptOverviewResponse,
          kind: MethodKind.Unary
        },
        getUsableModels: {
          name: "GetUsableModels",
          I: GetUsableModelsRequest,
          O: GetUsableModelsResponse,
          kind: MethodKind.Unary
        },
        getDefaultModelForCli: {
          name: "GetDefaultModelForCli",
          I: GetDefaultModelForCliRequest,
          O: GetDefaultModelForCliResponse,
          kind: MethodKind.Unary
        },
        getAllowedModelIntents: {
          name: "GetAllowedModelIntents",
          I: GetAllowedModelIntentsRequest,
          O: GetAllowedModelIntentsResponse,
          kind: MethodKind.Unary
        },
        uploadConversationBlobs: {
          name: "UploadConversationBlobs",
          I: UploadConversationBlobsRequest,
          O: UploadConversationBlobsResponse,
          kind: MethodKind.Unary
        },
        uploadLocalAgentRunToPromptQuality: {
          name: "UploadLocalAgentRunToPromptQuality",
          I: UploadLocalAgentRunToPromptQualityRequest,
          O: UploadLocalAgentRunToPromptQualityResponse,
          kind: MethodKind.Unary
        },
        getSignedUrlForAttachedMedia: {
          name: "GetSignedUrlForAttachedMedia",
          I: GetSignedUrlForAttachedMediaRequest,
          O: GetSignedUrlForAttachedMediaResponse,
          kind: MethodKind.Unary
        },
        notifyConversationClone: {
          name: "NotifyConversationClone",
          I: NotifyConversationCloneRequest,
          O: NotifyConversationCloneResponse,
          kind: MethodKind.Unary
        },
        getNewChatNudgeLegacyModelPicker: {
          name: "GetNewChatNudgeLegacyModelPicker",
          I: GetNewChatNudgeLegacyModelPickerRequest,
          O: GetNewChatNudgeLegacyModelPickerResponse,
          kind: MethodKind.Unary
        },
        getNewChatNudgeParameterizedModelPicker: {
          name: "GetNewChatNudgeParameterizedModelPicker",
          I: GetNewChatNudgeParameterizedModelPickerRequest,
          O: GetNewChatNudgeParameterizedModelPickerResponse,
          kind: MethodKind.Unary
        },
        getPromptContextUsage: {
          name: "GetPromptContextUsage",
          I: GetPromptContextUsageRequest,
          O: GetPromptContextUsageResponse,
          kind: MethodKind.Unary
        },
        listLocalSubscriptionTools: {
          name: "ListLocalSubscriptionTools",
          I: ListLocalSubscriptionToolsRequest,
          O: ListLocalSubscriptionToolsResponse,
          kind: MethodKind.Unary
        },
        callLocalSubscriptionTool: {
          name: "CallLocalSubscriptionTool",
          I: CallLocalSubscriptionToolRequest,
          O: CallLocalSubscriptionToolResponse,
          kind: MethodKind.Unary
        },
        streamLocalAgentMailbox: {
          name: "StreamLocalAgentMailbox",
          I: StreamLocalAgentMailboxRequest,
          O: StreamLocalAgentMailboxResponse,
          kind: MethodKind.ServerStreaming
        }
      }
    };
  }
});
var __protoPackage159, __protoMessage3150, StreamInlineLongCompletionRequest, StreamInlineLongCompletionRequest_ContextBlock, StreamInlineLongCompletionRequest_ContextBlock_ContextType;
var init_inline_gpt4_pb = __esm({
  "../proto/dist/generated/aiserver/v1/inline_gpt4_pb.js"() {
    "use strict";

    init_esm2();
    init_utils_pb2();
    init_repository_pb();
    init_compact();
    __protoPackage159 = "aiserver.v1.";
    __protoMessage3150 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage159;
      }
    };
    StreamInlineLongCompletionRequest = class _StreamInlineLongCompletionRequest extends __protoMessage3150 {
      constructor(data) {
        super();
        this.repositories = [];
        this.contextBlocks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamInlineLongCompletionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamInlineLongCompletionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamInlineLongCompletionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamInlineLongCompletionRequest, a, b2);
      }
      static $() {
        return ["StreamInlineLongCompletionRequest|1 current_file #0|6 repositories #1*|7 context_blocks #2*|13 explicit_context #3|14 model_details #4|15 linter_errors #5", CurrentFileInfo, RepositoryInfo, StreamInlineLongCompletionRequest_ContextBlock, ExplicitContext, ModelDetails, LinterErrors];
      }
    };
    StreamInlineLongCompletionRequest_ContextBlock = class _StreamInlineLongCompletionRequest_ContextBlock extends __protoMessage3150 {
      constructor(data) {
        super();
        this.contextType = StreamInlineLongCompletionRequest_ContextBlock_ContextType.UNSPECIFIED;
        this.blocks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamInlineLongCompletionRequest_ContextBlock().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamInlineLongCompletionRequest_ContextBlock().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamInlineLongCompletionRequest_ContextBlock().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamInlineLongCompletionRequest_ContextBlock, a, b2);
      }
      static $() {
        return ["StreamInlineLongCompletionRequest.ContextBlock|1 context_type #0|2 blocks #1*", StreamInlineLongCompletionRequest_ContextBlock_ContextType, CodeBlock];
      }
    };
    StreamInlineLongCompletionRequest_ContextBlock_ContextType = enumType2(proto3, __protoPackage159, "StreamInlineLongCompletionRequest.ContextBlock.ContextType", [[0, "UNSPECIFIED"], [1, "RECENT_LOCATIONS"]], 1);
  }
});
var __protoPackage160, __protoMessage3151, StreamAiPreviewsIntent, StreamAiPreviewsRequest, StreamAiPreviewsResponse;
var init_fastpreviews_pb = __esm({
  "../proto/dist/generated/aiserver/v1/fastpreviews_pb.js"() {
    "use strict";

    init_esm2();
    init_utils_pb2();
    init_compact();
    __protoPackage160 = "aiserver.v1.";
    __protoMessage3151 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage160;
      }
    };
    StreamAiPreviewsIntent = class _StreamAiPreviewsIntent extends __protoMessage3151 {
      constructor(data) {
        super();
        this.mainSymbolsToAnalyzeFromGoToDef = [];
        this.relatedSymbols = [];
        this.mainSymbolsToAnalyzeFromImplementations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiPreviewsIntent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiPreviewsIntent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiPreviewsIntent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiPreviewsIntent, a, b2);
      }
      static $() {
        return ["StreamAiPreviewsIntent|1 main_symbols_to_analyze_from_go_to_def #0*|4 main_symbol_hover_details #1|3 related_symbols #0*|6 main_symbols_to_analyze_from_implementations #0*", DocumentSymbolWithText, HoverDetails];
      }
    };
    StreamAiPreviewsRequest = class _StreamAiPreviewsRequest extends __protoMessage3151 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiPreviewsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiPreviewsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiPreviewsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiPreviewsRequest, a, b2);
      }
      static $() {
        return ["StreamAiPreviewsRequest|1 current_file #0|2 intent #1|14 model_details #2|15 is_detailed 8?", CurrentFileInfo, StreamAiPreviewsIntent, ModelDetails];
      }
    };
    StreamAiPreviewsResponse = class _StreamAiPreviewsResponse extends __protoMessage3151 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiPreviewsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiPreviewsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiPreviewsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiPreviewsResponse, a, b2);
      }
      static $() {
        return ["StreamAiPreviewsResponse|1 text 9"];
      }
    };
  }
});
var AiService;