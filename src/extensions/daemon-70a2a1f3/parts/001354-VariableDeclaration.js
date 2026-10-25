var init_handler = __esm({
  "../cursor-network/dist/transport/handler.js"() {
    "use strict";

    crypto8 = __toESM(require("node:crypto"), 1);
    init_agent_service_connect();
    init_aiserver_connect();
    init_background_composer_connect();
    init_chat_connect();
    init_cmdk_connect();
    init_dashboard_connect();
    init_filesyncserver_connect();
    init_health_connect();
    init_inference_connect();
    init_private_inference_connect();
    init_remote_agent_host_presence_connect();
    init_repository_connect();
    init_server_config_pb();
    init_uploadserver_connect();
    init_esm3();
    import_tough_cookie2 = __toESM(require_cookie2(), 1);
    init_structuredLogProvider();
    init_agentRunWebSocketConnectionContext();
    init_adaptiveGzip();
    init_agentRunWebSocketSelection();
    init_authInit();
    init_bidiTransportFactory();
    init_httpKeepalive();
    init_ipChangeMonitor();
    init_networkChangeMonitor();
    init_scmApiFirstTransport();
    init_transportConfig();
    init_transportFactory();
    init_transportTelemetry();
    init_ws_reachability_probe();
    BIDI_ENDPOINT_TO_SSE_METHOD_MAP = {
      [ChatService.methods.streamUnifiedChatWithTools.name]: ChatService.methods.streamUnifiedChatWithToolsSSE,
      [ChatService.methods.streamUnifiedChatWithToolsIdempotent.name]: ChatService.methods.streamUnifiedChatWithToolsIdempotentSSE,
      [HealthService.methods.streamBidi.name]: HealthService.methods.streamBidiSSE,
      [AiService.methods.streamStt.name]: AiService.methods.streamSttSSE,
      [AiService.methods.streamBugBotAgentic.name]: AiService.methods.streamBugBotAgenticSSE,
      [AiService.methods.streamUiBestOfNJudge.name]: AiService.methods.streamUiBestOfNJudgeSSE,
      [AgentService.methods.run.name]: AgentService.methods.runSSE,
      [InferenceService.methods.runInference.name]: InferenceService.methods.runInferenceSSE
    };
    BIDI_ENDPOINT_TO_POLL_METHOD_MAP = {
      [ChatService.methods.streamUnifiedChatWithTools.name]: {
        ...ChatService.methods.streamUnifiedChatWithToolsPoll,
        O: ChatService.methods.streamUnifiedChatWithTools.O
      },
      [ChatService.methods.streamUnifiedChatWithToolsIdempotent.name]: {
        ...ChatService.methods.streamUnifiedChatWithToolsIdempotentPoll,
        O: ChatService.methods.streamUnifiedChatWithToolsIdempotent.O
      },
      [HealthService.methods.streamBidi.name]: {
        ...HealthService.methods.streamBidiPoll,
        O: HealthService.methods.streamBidi.O
      },
      [AiService.methods.streamStt.name]: {
        ...AiService.methods.streamSttPoll,
        O: AiService.methods.streamSttSSE.O
      },
      [AiService.methods.streamBugBotAgentic.name]: {
        ...AiService.methods.streamBugBotAgenticPoll,
        O: AiService.methods.streamBugBotAgenticSSE.O
      },
      [AiService.methods.streamUiBestOfNJudge.name]: {
        ...AiService.methods.streamUiBestOfNJudgePoll,
        O: AiService.methods.streamUiBestOfNJudgeSSE.O
      },
      [AgentService.methods.run.name]: {
        ...AgentService.methods.runPoll,
        O: AgentService.methods.run.O
      },
      [InferenceService.methods.runInference.name]: {
        ...InferenceService.methods.runInferencePoll,
        O: InferenceService.methods.runInference.O
      }
    };
    AiConnectTransportHandler = class {
      _updateTransportMap(t) {
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[RepositoryService.typeName] = t.repoTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[GitIndexService.typeName] = t.repoTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[UploadService.typeName] = t.repoTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[CmdKService.typeName] = t.cmdkTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[FileSyncService.typeName] = t.geoCppTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[HealthService.typeName] = t.agentBidiTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[BackgroundComposerService.typeName] = t.backgroundComposerProxyTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[AgentService.typeName] = t.agentBidiTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[ORIGIN_SERVICE_TYPE_NAME] = t.originTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[RemoteAgentHostPresenceService.typeName] = t.remoteAgentHostPresenceTransport;
        this._overrideMethodNameToTransportMap[AgentService.methods.run.name] = t.agentBidiTransport;
        const localLoopInferenceUsable = t.localLoopInferenceTransport !== void 0 && t.localLoopInferenceUrl !== void 0 && t.localLoopInferenceUrl !== this.localLoopInferenceFellBackUrl;
        this._overrideMethodNameToTransportMap[InferenceService.methods.runInference.name] = localLoopInferenceUsable && t.localLoopInferenceTransport !== void 0 ? t.localLoopInferenceTransport : t.agenticComposerTransport;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[PrivateInferenceService.typeName] = t.agenticComposerTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.streamNextCursorPrediction.name] = t.geoCppTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.getCppEditClassification.name] = t.geoCppTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.streamCpp.name] = t.geoCppTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.cppConfig.name] = t.cppConfigTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.cppEditHistoryAppend.name] = t.telemTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.cppAppend.name] = t.telemTransport;
        this._overrideMethodNameToTransportMap[ChatService.methods.streamUnifiedChatWithTools.name] = t.agenticComposerTransport;
        this._overrideMethodNameToTransportMap[ChatService.methods.streamUnifiedChatWithToolsIdempotent.name] = t.agenticComposerTransport;
        this._overrideMethodNameToTransportMap[ChatService.methods.warmStreamUnifiedChatWithTools.name] = t.agenticComposerTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.streamStt.name] = t.agenticComposerTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.streamBugBotAgentic.name] = t.agenticComposerTransport;
        this._overrideMethodNameToTransportMap[AiService.methods.streamUiBestOfNJudge.name] = t.agenticComposerTransport;
        this._overrideMethodNameToTransportMap[DashboardService.methods.listBackgroundComposerSecrets.name] = t.backgroundComposerProxyTransport;
        this._overrideMethodNameToTransportMap[DashboardService.methods.createBackgroundComposerSecret.name] = t.backgroundComposerProxyTransport;
        this._overrideMethodNameToTransportMap[DashboardService.methods.revokeBackgroundComposerSecret.name] = t.backgroundComposerProxyTransport;
      }
      constructor(host) {
        this.host = host;
        this.INACTIVITY_THRESHOLD = 1e3 * 60 * 30;
        this.loggedTokenFallback = false;
        this.disposables = [];
        this.numMsForRequestToResetConnection = 1e3 * 10;
        this.http1KeepaliveDisabled = false;
        this.agentConnectionPoolSize = 4;
        this.disposed = false;
        this._ready = false;
        this.transportRebuildQueue = Promise.resolve();
        this._overrideMethodNameToTransportMap = {
          [AiService.methods.streamNextCursorPrediction.name]: void 0,
          [AiService.methods.getCppEditClassification.name]: void 0,
          [AiService.methods.cppConfig.name]: void 0,
          [AiService.methods.streamCpp.name]: void 0,
          [AiService.methods.cppEditHistoryAppend.name]: void 0,
          [AiService.methods.cppAppend.name]: void 0,
          [ChatService.methods.streamUnifiedChatWithTools.name]: void 0,
          [ChatService.methods.streamUnifiedChatWithToolsIdempotent.name]: void 0,
          [ChatService.methods.warmStreamUnifiedChatWithTools.name]: void 0,
          [AiService.methods.streamStt.name]: void 0,
          [AiService.methods.streamBugBotAgentic.name]: void 0,
          [AiService.methods.streamUiBestOfNJudge.name]: void 0,
          [DashboardService.methods.listBackgroundComposerSecrets.name]: void 0,
          [DashboardService.methods.createBackgroundComposerSecret.name]: void 0,
          [DashboardService.methods.revokeBackgroundComposerSecret.name]: void 0,
          [AgentService.methods.run.name]: void 0,
          [InferenceService.methods.runInference.name]: void 0
        };
        this._bidiEndpointToSSEMethodMap = BIDI_ENDPOINT_TO_SSE_METHOD_MAP;
        this._bidiEndpointToPollMethodMap = BIDI_ENDPOINT_TO_POLL_METHOD_MAP;
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides = {
          [RepositoryService.typeName]: void 0,
          [GitIndexService.typeName]: void 0,
          [UploadService.typeName]: void 0,
          [CmdKService.typeName]: void 0,
          [FileSyncService.typeName]: void 0,
          [BackgroundComposerService.typeName]: void 0,
          [HealthService.typeName]: void 0,
          [AgentService.typeName]: void 0,
          [ORIGIN_SERVICE_TYPE_NAME]: void 0,
          [RemoteAgentHostPresenceService.typeName]: void 0,
          [PrivateInferenceService.typeName]: void 0
        };
        this.debugLog = host.debugLog;
        this.isSetup = new Promise(resolve31 => {
          this.isSetupResolve = resolve31;
        });
        this.authReady = new Promise(resolve31 => {
          this.authReadyResolve = resolve31;
        });
        this.cookieJar = new import_tough_cookie2.CookieJar();
        this.clientKey = crypto8.randomBytes(32);
        this.transportFactory = new TransportFactory(host, this.cookieJar, () => {
          if (this.accessToken !== void 0) {
            return this.accessToken;
          }
          const live = host.getCursorAuthToken();
          if (!this.loggedTokenFallback) {
            this.loggedTokenFallback = true;
            StructuredLogProviderImpl.info("auth", "ext-host token cache empty; fell back to live host read", {
              subkey: "exthost_token_fallback",
              hasLiveToken: String(live !== void 0)
            });
          }
          return live;
        }, this.clientKey, () => this.createAbortAndErrorInterceptor());
        this.bidiTransportFactory = new BidiTransportFactory(host, this.transportFactory, this._bidiEndpointToSSEMethodMap, this._bidiEndpointToPollMethodMap);
        this.setupEventListeners();
        void this.getInitialValues().catch(err => {
          this.debugLog.error("[AiConnectTransportHandler] getInitialValues failed during init", err);
        });
        this.networkChangeMonitor = new NetworkChangeMonitor(host, 1e3 * 5, () => this.setup("network_change"));
        this.disposables.push(this.networkChangeMonitor);
        this.disposables.push(this.transportFactory.getPrivateInferenceEnablement().onDidChange(state => {
          if (state === "enabled") {
            this.ownedAgentRunWebSocketSelection?.drain();
          }
        }));
        this.setupHttp1KeepaliveDisabledRefresh();
        this.scmApiFirstRouter = createScmApiFirstRouter(host, () => this.transportFactory.getPrivateInferenceEnablement().state);
        this.disposables.push(this.scmApiFirstRouter);
      }
      get isDisposed() {
        return this.disposed;
      }
      dispose() {
        this.disposed = true;
        this.resolveAuthReady(false);
        this.resolveIsSetup();
        this.disposables.forEach(sub => {
          sub.dispose();
        });
        this.ownedAgentRunWebSocketSelection?.dispose();
        this.ownedAgentRunWebSocketSelection = void 0;
        this.transportFactory.abortAllSessionManagers();
        this.transportFactory.destroyAllAgents();
      }
      resolveAuthReady(hasToken) {
        const resolve31 = this.authReadyResolve;
        if (resolve31 !== void 0) {
          this.authReadyResolve = void 0;
          resolve31(hasToken);
        }
      }
      resolveIsSetup() {
        const resolve31 = this.isSetupResolve;
        if (resolve31 !== void 0) {
          this.isSetupResolve = void 0;
          resolve31();
        }
      }
      setupEventListeners() {
        this.disposables.push(this.host.onDidChangeCursorAuthToken(token => {
          this.accessToken = token;
          if (this.cursorCreds === void 0) {
            return;
          }
          this.setup("auth_token");
        }));
        this.disposables.push(this.host.onDidChangeCursorCreds(creds => {
          this.cursorCreds = creds;
          this.setup("creds");
        }));
        this.disposables.push(this.host.onDidChangeHttpProtocolSettings(() => {
          this.setup("protocol_settings");
        }));
        const serverConfigSetIntervalId = setInterval(async () => {
          await this.setServerConfig();
          if (this.lastServerHttp2DisabledValue !== (await this.getConfig())?.http2Config) {
            this.lastServerHttp2DisabledValue = (await this.getConfig())?.http2Config;
            await this.setup("server_config");
          }
        }, 10 * 60 * 1e3);
        this.disposables.push({
          dispose: () => clearInterval(serverConfigSetIntervalId)
        });
      }
      resolveHttp1Reason() {
        if (this.lastServerHttp2DisabledValue === Http2Config.FORCE_ALL_DISABLED) {
          return "server_force_all";
        }
        if (this.lastServerHttp2DisabledValue === Http2Config.FORCE_BIDI_DISABLED) {
          return "server_force_bidi";
        }
        if (this.lastServerHttp2DisabledValue !== Http2Config.FORCE_ALL_ENABLED && this.lastServerHttp2DisabledValue !== Http2Config.FORCE_BIDI_ENABLED && this.host.isHttp2Disabled()) {
          return "client_disabled";
        }
        return void 0;
      }
      getWsReachabilityProbeContext() {
        if (this.cursorCreds === void 0) {
          return void 0;
        }
        const http1Reason = this.resolveHttp1Reason();
        if (http1Reason === void 0) {
          return void 0;
        }
        return {
          backendUrl: this.cursorCreds.backendUrl,
          http1Reason,
          mode: this.host.isHttp1SseDisabled() ? "poll" : "sse",
          hasEffectiveProxy: this.host.hasEffectiveProxy?.() ?? false
        };
      }
      recordTransportRebuilt(trigger, mode) {
        const previousMode = this.lastBidiTransportMode ?? "none";
        const http1Reason = this.resolveHttp1Reason() ?? "none";
        this.lastBidiTransportMode = mode;
        this.debugLog.info(`[AiConnectTransportHandler] transports rebuilt (${trigger}): ${previousMode} -> ${mode}, http1 reason ${http1Reason}`);
        incrementTransportMetric(this.host, "transport.rebuilt", {
          trigger,
          mode,
          previous_mode: previousMode,
          http1_reason: http1Reason
        });
        emitTransportStructuredLog(this.host, {
          level: "info",
          message: "Transports rebuilt",
          metadata: {
            service: "transport_factory",
            subkey: "transport_rebuilt",
            trigger,
            mode,
            previousMode,
            modeChanged: previousMode !== mode,
            http1Reason
          }
        });
      }
      maybeScheduleWsReachabilityProbe() {
        const disposable = scheduleWsReachabilityProbe({
          host: this.host,
          getContext: () => this.getWsReachabilityProbeContext()
        });
        if (disposable !== void 0) {
          this.disposables.push(disposable);
        }
        this.maybeScheduleWsDurabilityProbe();
      }
      maybeScheduleWsDurabilityProbe() {
        const disposable = scheduleWsDurabilityProbe({
          host: this.host,
          getContext: () => this.getWsReachabilityProbeContext()
        });
        if (disposable !== void 0) {
          this.disposables.push(disposable);
        }
      }
      setupHttp1KeepaliveDisabledRefresh() {
        const updateHttp1KeepaliveDisabledFlag = async () => {
          try {
            const disableHttp1Keepalive = await this.host.checkFeatureGate("http1_keepalive_disabled");
            if (this.http1KeepaliveDisabled !== disableHttp1Keepalive) {
              this.debugLog.info(`[AiConnectTransportHandler] HTTP/1 keepalive disabled flag updated: ${this.http1KeepaliveDisabled}`);
              StructuredLogProviderImpl.info("transport", "HTTP/1 keepalive disabled flag updated", {
                service: "transport_factory",
                subkey: "http1_keepalive_disabled_flag_updated",
                http1KeepaliveDisabled: disableHttp1Keepalive
              });
            }
            this.http1KeepaliveDisabled = disableHttp1Keepalive;
          } catch (error3) {
            this.debugLog.error("[AiConnectTransportHandler] Error checking HTTP/1 keepalive disabled flag, keeping previous value", error3);
          }
        };
        updateHttp1KeepaliveDisabledFlag();
        this.disposables.push(this.host.onDidChangeGates(e => {
          if (e.changedGates?.includes("http1_keepalive_disabled")) {
            updateHttp1KeepaliveDisabledFlag();
          }
          if (e.changedGates?.includes("ws_reachability_probe")) {
            this.maybeScheduleWsReachabilityProbe();
          }
          if (e.changedGates?.includes("ws_dark_durability_probe")) {
            cancelWsDurabilityProbe();
            this.maybeScheduleWsDurabilityProbe();
          }
        }));
      }
      async getInitialValues() {
        let hasToken = false;
        try {
          this.lastServerHttp2DisabledValue = (await this.getConfig())?.http2Config;
          const {
            creds,
            token
          } = await pollForAuthValues({
            getCreds: () => this.host.getCursorCreds(),
            getToken: () => this.host.getCursorAuthToken()
          }, {
            onTimeout: info2 => {
              this.debugLog.warn("[AiConnectTransportHandler] getInitialValues: timeout waiting for auth", info2);
              StructuredLogProviderImpl.info("auth", "Auth init timeout - proceeding without token (likely logged out)", {
                subkey: "auth_init_timeout",
                source: "handler",
                ...info2
              });
            },
            onRaceConditionPrevented: info2 => {
              this.debugLog.warn("[AiConnectTransportHandler] getInitialValues: race condition prevented", info2);
              StructuredLogProviderImpl.warn("auth", "Auth token race condition prevented at startup", {
                subkey: "auth_race_condition_prevented",
                source: "handler",
                ...info2
              });
            }
          }, this.debugLog);
          this.cursorCreds = creds;
          this.accessToken = token;
          hasToken = this.accessToken !== void 0;
          this.debugLog.info("[AiConnectTransportHandler] getInitialValues: auth ready", {
            hasAccessToken: hasToken
          });
          this.resolveAuthReady(hasToken);
          await this.setup("init");
        } finally {
          this.resolveAuthReady(hasToken);
        }
      }
      getAiServerClient() {
        if (this._aiServerClient === void 0) {
          throw new Error("INVARIANT VIOLATION: AiServerClient is undefined");
        }
        const now2 = performance.now();
        if (this.lastClientCreationTime !== void 0 && now2 - this.lastClientCreationTime > this.INACTIVITY_THRESHOLD) {
          this.refresh();
        }
        this.lastClientCreationTime = now2;
        return this._aiServerClient;
      }
      async getBackgroundComposerClient() {
        await this.isSetup;
        if (this._backgroundComposerClient === void 0) {
          throw new Error("INVARIANT VIOLATION: BackgroundComposerClient is undefined");
        }
        return this._backgroundComposerClient;
      }
      getAgentClient() {
        if (this._agentClient === void 0) {
          throw new Error("INVARIANT VIOLATION: AgentClient is undefined");
        }
        return this._agentClient;
      }
      getFilesyncClient() {
        if (this._filesyncClient === void 0) {
          throw new Error("INVARIANT VIOLATION: FilesyncClient is undefined");
        }
        return this._filesyncClient;
      }
      getTransport() {
        if (this._transport === void 0) {
          throw new Error("INVARIANT VIOLATION: Connect transport is undefined");
        }
        return this._transport;
      }
      getTransportIfReady() {
        return this._transport;
      }
      getPrivateInferenceEnablement() {
        return this.transportFactory.getPrivateInferenceEnablement();
      }
      isHttp2TransportFor(rpc) {
        return this._getTransportForService(rpc.serviceName, rpc.methodName, false)?.isHttp2 === true;
      }
      isDebug() {
        return (this.cursorCreds?.backendUrl?.includes("lclhst.build") || this.cursorCreds?.backendUrl?.includes("localhost")) ?? false;
      }
      async refresh() {
        await this.setup("refresh");
      }
      _getTransportForService(serviceName, methodName, incrementUsage = true) {
        let transportWithUsage;
        if (serviceName === HealthService.typeName) {
          const disableHttp2 = this.host.isHttp2Disabled();
          if (disableHttp2 && methodName !== HealthService.methods.streamBidi.name) {
            return this._backendTransport;
          } else {
            return this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[HealthService.typeName];
          }
        } else if (methodName in this._overrideMethodNameToTransportMap) {
          transportWithUsage = this._overrideMethodNameToTransportMap[methodName];
        } else if (serviceName in this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides) {
          transportWithUsage = this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[serviceName];
        } else {
          transportWithUsage = this._backendTransport;
        }
        if (transportWithUsage === void 0) {
          return void 0;
        }
        if (incrementUsage) {
          transportWithUsage.usage++;
          if (transportWithUsage.isHttp2 === true && transportWithUsage.usage > 500) {
            this.createTransports("usage_rotation");
          }
        }
        return transportWithUsage;
      }
      async setup(trigger) {
        await this.createTransports(trigger);
        const transport = this.createMultiProxyTransport();
        this._transport = transport;
        this._aiServerClient = createPromiseClient(AiService, transport);
        this._filesyncClient = createPromiseClient(FileSyncService, transport);
        this._backgroundComposerClient = createPromiseClient(BackgroundComposerService, transport);
        this._agentClient = createPromiseClient(AgentService, transport);
        this.resolveIsSetup();
      }
      createMultiProxyTransport() {
        if (!this._ready) {
          throw new Error("INVARIANT VIOLATION: This should not be called without having this._ready.");
        }
        const t = this;
        const transport = {
          unary(service, method, signal, timeoutMs, header, input, contextValues) {
            const transport2 = t._getTransportForService(service.typeName, method.name);
            if (transport2 === void 0) {
              throw new Error("INVARIANT VIOLATION: Transport is undefined for service: " + service.typeName);
            }
            return t.scmApiFirstRouter.route(service.typeName, transport2.transport).unary(service, method, signal, timeoutMs, header, input, contextValues);
          },
          stream(service, method, signal, timeoutMs, header, input, contextValues) {
            const transport2 = t._getTransportForService(service.typeName, method.name);
            if (transport2 === void 0) {
              throw new Error("INVARIANT VIOLATION: Transport is undefined for service: " + service.typeName);
            }
            return t.scmApiFirstRouter.route(service.typeName, transport2.transport).stream(service, method, signal, timeoutMs, header, input, contextValues);
          },
          getTransportHost(serviceName, methodName) {
            return t._getTransportForService(serviceName, methodName, false)?.host;
          }
        };
        return transport;
      }
      async setServerConfig() {
        try {
          this.config = GetServerConfigResponse.fromJson(await this.host.getCachedServerConfigJson());
        } catch (e) {
          this.debugLog.error("Error getting server config", e);
        }
      }
      async getConfig() {
        if (this.config === void 0) {
          await this.setServerConfig();
        }
        return this.config;
      }
      createTransports(trigger) {
        const rebuild = this.transportRebuildQueue.then(async () => {
          if (this.disposed) {
            return;
          }
          try {
            await this.createTransportsForLatestContext(trigger);
          } finally {
            if (this.disposed) {
              this.ownedAgentRunWebSocketSelection?.dispose();
              this.ownedAgentRunWebSocketSelection = void 0;
              this.transportFactory.abortAllSessionManagers();
              this.transportFactory.destroyAllAgents();
            }
          }
        });
        this.transportRebuildQueue = rebuild.catch(() => {});
        return rebuild;
      }
      async createTransportsForLatestContext(trigger) {
        if (!this.cursorCreds) {
          throw new Error("CursorCreds is undefined");
        }
        const previousAgentRunWebSocketSelection = this.ownedAgentRunWebSocketSelection;
        this.transportFactory.destroyAllAgents();
        const getHttp1KeepaliveDisabled = () => {
          return this.http1KeepaliveDisabled;
        };
        const http1KeepaliveConfig = await getHttp1KeepaliveConfig(this.host);
        const http1KeepaliveInitialDelayMs = http1KeepaliveConfig.keepAliveInitialDelayMs;
        try {
          const poolConfig = await this.host.getDynamicConfigValue("http2_agent_connection_pool_config");
          if (poolConfig && typeof poolConfig === "object" && "poolSize" in poolConfig && typeof poolConfig.poolSize === "number" && poolConfig.poolSize > 0) {
            this.agentConnectionPoolSize = poolConfig.poolSize;
          }
        } catch (error3) {
          this.debugLog.error("[AiConnectTransportHandler] Error fetching connection pool config, using default", error3);
        }
        const isHttp2Disabled = (() => {
          if (this.lastServerHttp2DisabledValue === Http2Config.FORCE_ALL_DISABLED || this.lastServerHttp2DisabledValue === Http2Config.FORCE_BIDI_DISABLED) {
            return true;
          }
          if (this.lastServerHttp2DisabledValue === Http2Config.FORCE_ALL_ENABLED || this.lastServerHttp2DisabledValue === Http2Config.FORCE_BIDI_ENABLED) {
            return false;
          }
          return this.host.isHttp2Disabled();
        })();
        const {
          backendUrl,
          repoBackendUrl,
          geoCppBackendUrl,
          cppConfigBackendUrl,
          cmdkBackendUrl,
          telemBackendUrl,
          originBackendUrl,
          bcProxyUrl,
          agentBackendUrlNonPrivacy,
          localLoopInferenceUrl
        } = this.cursorCreds;
        const selectedAgentUrl = agentBackendUrlNonPrivacy["default"] || backendUrl;
        const httpAgentUrl = selectedAgentUrl && !isHttp2Disabled ? selectedAgentUrl : backendUrl;
        this.maybeScheduleWsReachabilityProbe();
        this.transportFactory.setHttp2SessionEstablishTimeoutMs(await getHttp2SessionEstablishTimeoutMs(this.host));
        this._backendTransport = this.transportFactory.createTransport({
          baseUrl: backendUrl,
          useHttp2: false,
          maybeUseCppSpoofToken: false,
          pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.BACKEND),
          getHttp1KeepaliveDisabled,
          http1KeepaliveInitialDelayMs
        });
        this._bidiTransport = this.transportFactory.createTransport({
          baseUrl: backendUrl,
          useHttp2: false,
          maybeUseCppSpoofToken: false,
          pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.BIDI),
          getHttp1KeepaliveDisabled,
          http1KeepaliveInitialDelayMs
        });
        const agentBidiTransport = this.bidiTransportFactory.createTransport({
          baseUrl: httpAgentUrl,
          useHttp2: !isHttp2Disabled,
          maybeUseCppSpoofToken: true,
          bidiTransport: this._bidiTransport,
          pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.AGENT),
          getHttp1KeepaliveDisabled,
          http1KeepaliveInitialDelayMs,
          usePooledConnections: true,
          connectionPoolSize: this.agentConnectionPoolSize
        });
        let localLoopInferenceTransport;
        let localLoopInferenceRouteUrl;
        if (localLoopInferenceUrl && !isHttp2Disabled && localLoopInferenceUrl !== this.localLoopInferenceFellBackUrl) {
          const routeUrl = localLoopInferenceUrl;
          localLoopInferenceRouteUrl = routeUrl;
          localLoopInferenceTransport = this.bidiTransportFactory.createTransport({
            baseUrl: routeUrl,
            useHttp2: true,
            maybeUseCppSpoofToken: true,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.LOCAL_LOOP_INFERENCE),
            usePooledConnections: true,
            connectionPoolSize: this.agentConnectionPoolSize
          });
          localLoopInferenceTransport.transport = withLocalLoopInferenceFallback(localLoopInferenceTransport.transport, error3 => this.fallBackLocalLoopInference(routeUrl, error3));
        }
        const transportConfig = {
          repoTransport: this.transportFactory.createTransport({
            baseUrl: repoBackendUrl,
            useHttp2: false,
            maybeUseCppSpoofToken: false,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.REPO),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs,
            overrideAuthToken: async () => {
              if (repoBackendUrl.includes("repo42.cursor.sh") && backendUrl.includes("localhost")) {
                const config2 = await this.getConfig();
                if (config2?.indexingConfig?.repo42AuthToken) {
                  return config2.indexingConfig.repo42AuthToken;
                }
              }
              return void 0;
            }
          }),
          http2RepoTransport: this.transportFactory.createTransport({
            baseUrl: repoBackendUrl,
            useHttp2: !isHttp2Disabled,
            maybeUseCppSpoofToken: false,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.HTTP2_REPO),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs,
            overrideAuthToken: async () => {
              if (repoBackendUrl.includes("repo42.cursor.sh") && backendUrl.includes("localhost")) {
                const config2 = await this.getConfig();
                if (config2?.indexingConfig?.repo42AuthToken) {
                  return config2.indexingConfig.repo42AuthToken;
                }
              }
              return void 0;
            }
          }),
          geoCppTransport: this.transportFactory.createTransport({
            baseUrl: geoCppBackendUrl,
            useHttp2: !isHttp2Disabled && geoCppBackendUrl.includes(".cursor.sh") && !geoCppBackendUrl.includes("api2.cursor.sh"),
            maybeUseCppSpoofToken: true,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.GEO_CPP),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs
          }),
          cppConfigTransport: this.transportFactory.createTransport({
            baseUrl: cppConfigBackendUrl,
            useHttp2: !isHttp2Disabled && cppConfigBackendUrl.includes(".cursor.sh") && !cppConfigBackendUrl.includes("api2.cursor.sh"),
            maybeUseCppSpoofToken: true,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.CPP_CONFIG),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs
          }),
          cmdkTransport: this.transportFactory.createTransport({
            baseUrl: cmdkBackendUrl,
            useHttp2: !isHttp2Disabled && cmdkBackendUrl.includes("api3.cursor"),
            maybeUseCppSpoofToken: false,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.CMDK),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs
          }),
          telemTransport: this.transportFactory.createTransport({
            baseUrl: telemBackendUrl,
            useHttp2: !isHttp2Disabled && telemBackendUrl.includes("api3.cursor"),
            maybeUseCppSpoofToken: true,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.TELEM),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs
          }),
          originTransport: this.transportFactory.createTransport({
            baseUrl: originBackendUrl,
            useHttp2: false,
            maybeUseCppSpoofToken: false,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.ORIGIN),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs
          }),
          remoteAgentHostPresenceTransport: this.transportFactory.createTransport({
            baseUrl: backendUrl,
            useHttp2: true,
            maybeUseCppSpoofToken: false,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.REMOTE_AGENT_HOST_PRESENCE, {
              fallbackDefaults: HTTP2_PING_PRODUCTION_DEFAULTS
            }),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs,
            sendCompression: adaptiveGzip,
            onGoaway: () => this.host.notifyRemoteAgentHostTunnelGoaway?.()
          }),
          agenticComposerTransport: this.bidiTransportFactory.createTransport({
            baseUrl: backendUrl,
            useHttp2: !isHttp2Disabled,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.AGENTIC_COMPOSER),
            maybeUseCppSpoofToken: true,
            bidiTransport: this._bidiTransport
          }),
          agentBidiTransport,
          localLoopInferenceTransport,
          localLoopInferenceUrl: localLoopInferenceRouteUrl,
          backgroundComposerProxyTransport: this.transportFactory.createTransport({
            baseUrl: bcProxyUrl,
            useHttp2: !isHttp2Disabled,
            maybeUseCppSpoofToken: false,
            pingConfig: await getHttp2PingConfig(this.host, Http2TransportCallSite.BACKGROUND_COMPOSER_PROXY, {
              fallbackDefaults: HTTP2_PING_PRODUCTION_DEFAULTS
            }),
            getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs,
            overrideAuthToken: async () => {
              if (bcProxyUrl.includes("api2.cursor.sh") && backendUrl.includes("localhost")) {
                const config2 = await this.getConfig();
                if (config2?.indexingConfig?.repo42AuthToken) {
                  return config2.indexingConfig.repo42AuthToken;
                }
              }
              return void 0;
            }
          })
        };
        const nextAgentRunWebSocketSelection = this.createAgentRunWebSocketSelectionForTransportContext({
          httpTransport: agentBidiTransport.transport,
          httpAgentUrl,
          agentUsesHttp2: !isHttp2Disabled
        });
        agentBidiTransport.transport = nextAgentRunWebSocketSelection.transport;
        if (this.disposed) {
          nextAgentRunWebSocketSelection.dispose();
          return;
        }
        this.transportConfig = transportConfig;
        this._updateTransportMap(transportConfig);
        this.ownedAgentRunWebSocketSelection = nextAgentRunWebSocketSelection;
        this._ready = true;
        this.recordTransportRebuilt(trigger, resolveHttpTransportMode({
          http2Disabled: isHttp2Disabled,
          http1SseDisabled: this.host.isHttp1SseDisabled()
        }));
        if (this.transportFactory.getPrivateInferenceEnablement().state === "enabled") {
          nextAgentRunWebSocketSelection.drain();
        }
        try {
          previousAgentRunWebSocketSelection?.drain();
        } catch (error3) {
          this.debugLog.error("[AiConnectTransportHandler] Error draining replaced Agent WebSocket selection", error3);
        }
      }
      fallBackLocalLoopInference(url2, error3) {
        this.localLoopInferenceFellBackUrl = url2;
        const config2 = this.transportConfig;
        if (config2 === void 0 || config2.localLoopInferenceUrl !== url2) {
          this.debugLog.info("[AiConnectTransportHandler] a replaced local-loop URL failed late; current route unchanged", error3);
          return;
        }
        this._overrideMethodNameToTransportMap[InferenceService.methods.runInference.name] = config2.agenticComposerTransport;
        incrementTransportMetric(this.host, "transport.local_loop_inference_fallback", {
          connect_code: Code[error3.code]
        });
        this.debugLog.warn("[AiConnectTransportHandler] RunInference fell back from the local-loop URL to the backend URL", error3);
      }
      createAgentRunWebSocketSelectionForTransportContext(options2) {
        const webSocketUrl = resolveAgentWebSocketUrl(options2.httpAgentUrl) ?? options2.httpAgentUrl;
        return createAgentRunWebSocketSelection({
          httpTransport: options2.httpTransport,
          baseUrl: options2.httpAgentUrl,
          agentUsesHttp2: options2.agentUsesHttp2,
          debugLog: this.debugLog,
          checkFeatureGate: gateName => this.host.checkFeatureGate(gateName),
          getDynamicConfigValue: configName => this.host.getDynamicConfigValue(configName),
          onDidChangeFeatureGate: (gateName, listener) => this.host.onDidChangeGates(event => {
            const hasNamedChanges = event.changedGates !== void 0 || event.changedConfigs !== void 0 || event.changedExperiments !== void 0;
            const gateMayHaveChanged = event.changedGates?.includes(gateName) === true || !hasNamedChanges;
            if (gateMayHaveChanged) {
              listener();
            }
          }),
          onDidChangeDynamicConfig: (configName, listener) => this.host.onDidChangeGates(event => {
            const hasNamedChanges = event.changedGates !== void 0 || event.changedConfigs !== void 0 || event.changedExperiments !== void 0;
            const configMayHaveChanged = event.changedConfigs?.includes(configName) === true || !hasNamedChanges;
            if (configMayHaveChanged) {
              listener();
            }
          }),
          connectionContext: createHostAgentRunWebSocketConnectionContextSource(this.host, {
            endpoint: webSocketUrl
          }),
          runWithNetworkContext: fn => this.host.runWithNetworkContext(fn),
          observePreconnect: event => {
            try {
              this.host.metricsIncrement({
                stat: "transport.agent_websocket_preconnect",
                tags: {
                  outcome: event.outcome,
                  failure_category: event.failureCategory ?? "none"
                }
              });
            } catch {}
          },
          metricsIncrement: metric => this.host.metricsIncrement(metric),
          prepareUpgrade: prepareOptions => this.transportFactory.prepareAgentRunRequest({
            baseUrl: options2.httpAgentUrl,
            maybeUseCppSpoofToken: true,
            callerHeaders: prepareOptions.callerHeaders,
            ...(prepareOptions.signal !== void 0 ? {
              signal: prepareOptions.signal
            } : {})
          })
        });
      }
      async resetConnectionIfIpChangedOrNetworkReset(startingNetworkId) {
        const {
          isDisconnected: ipChanged
        } = await this.resetConnectionIfIpChanged();
        const networkObjectChanged = startingNetworkId !== void 0 && this.networkChangeMonitor.networkId !== startingNetworkId;
        return ipChanged || networkObjectChanged;
      }
      async resetConnectionIfIpChanged() {
        const baseUrl = this.cursorCreds?.backendUrl;
        const accessToken = this.accessToken;
        if (baseUrl === void 0 || accessToken === void 0) {
          return {
            isDisconnected: false
          };
        }
        return this.networkChangeMonitor.triggerCallbackIfDisconnected(baseUrl, accessToken);
      }
      createAbortAndErrorInterceptor() {
        return createAbortErrorAndTimeoutInterceptor(() => this.networkChangeMonitor.networkId, startingNetworkId => this.resetConnectionIfIpChangedOrNetworkReset(startingNetworkId), this.numMsForRequestToResetConnection);
      }
    };
  }
});