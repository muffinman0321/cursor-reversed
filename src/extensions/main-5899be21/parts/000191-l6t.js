class l6t {
      _updateTransportMap(t) {
        this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[C2t] = t.repoTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[U2t] = t.repoTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[J4t] = t.repoTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[n1t] = t.cmdkTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[T1t.typeName] = t.geoCppTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[U1t.typeName] = t.agentBidiTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[r1t.typeName] = t.backgroundComposerProxyTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[RT.typeName] = t.agentBidiTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[J8t] = t.originTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[R2t] = t.remoteAgentHostPresenceTransport, this._overrideMethodNameToTransportMap[RT.methods.run.name] = t.agentBidiTransport;
        const r = void 0 !== t.localLoopInferenceTransport && void 0 !== t.localLoopInferenceUrl && t.localLoopInferenceUrl !== this.localLoopInferenceFellBackUrl;
        this._overrideMethodNameToTransportMap[g9t.methods.runInference.name] = r && void 0 !== t.localLoopInferenceTransport ? t.localLoopInferenceTransport : t.agenticComposerTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[M9t] = t.agenticComposerTransport, this._overrideMethodNameToTransportMap[l1.methods.streamNextCursorPrediction.name] = t.geoCppTransport, this._overrideMethodNameToTransportMap[l1.methods.getCppEditClassification.name] = t.geoCppTransport, this._overrideMethodNameToTransportMap[l1.methods.streamCpp.name] = t.geoCppTransport, this._overrideMethodNameToTransportMap[l1.methods.cppConfig.name] = t.cppConfigTransport, this._overrideMethodNameToTransportMap[l1.methods.cppEditHistoryAppend.name] = t.telemTransport, this._overrideMethodNameToTransportMap[l1.methods.cppAppend.name] = t.telemTransport, this._overrideMethodNameToTransportMap[e1t.methods.streamUnifiedChatWithTools.name] = t.agenticComposerTransport, this._overrideMethodNameToTransportMap[e1t.methods.streamUnifiedChatWithToolsIdempotent.name] = t.agenticComposerTransport, this._overrideMethodNameToTransportMap[e1t.methods.warmStreamUnifiedChatWithTools.name] = t.agenticComposerTransport, this._overrideMethodNameToTransportMap[l1.methods.streamStt.name] = t.agenticComposerTransport, this._overrideMethodNameToTransportMap[l1.methods.streamBugBotAgentic.name] = t.agenticComposerTransport, this._overrideMethodNameToTransportMap[l1.methods.streamUiBestOfNJudge.name] = t.agenticComposerTransport, this._overrideMethodNameToTransportMap[I1t.listBackgroundComposerSecrets.name] = t.backgroundComposerProxyTransport, this._overrideMethodNameToTransportMap[I1t.createBackgroundComposerSecret.name] = t.backgroundComposerProxyTransport, this._overrideMethodNameToTransportMap[I1t.revokeBackgroundComposerSecret.name] = t.backgroundComposerProxyTransport;
      }
      constructor(t) {
        this.host = t, this.INACTIVITY_THRESHOLD = 18e5, this.loggedTokenFallback = !1, this.disposables = [], this.numMsForRequestToResetConnection = 1e4, this.http1KeepaliveDisabled = !1, this.agentConnectionPoolSize = 4, this.disposed = !1, this._ready = !1, this.transportRebuildQueue = Promise.resolve(), this._overrideMethodNameToTransportMap = {
          [l1.methods.streamNextCursorPrediction.name]: void 0,
          [l1.methods.getCppEditClassification.name]: void 0,
          [l1.methods.cppConfig.name]: void 0,
          [l1.methods.streamCpp.name]: void 0,
          [l1.methods.cppEditHistoryAppend.name]: void 0,
          [l1.methods.cppAppend.name]: void 0,
          [e1t.methods.streamUnifiedChatWithTools.name]: void 0,
          [e1t.methods.streamUnifiedChatWithToolsIdempotent.name]: void 0,
          [e1t.methods.warmStreamUnifiedChatWithTools.name]: void 0,
          [l1.methods.streamStt.name]: void 0,
          [l1.methods.streamBugBotAgentic.name]: void 0,
          [l1.methods.streamUiBestOfNJudge.name]: void 0,
          [I1t.listBackgroundComposerSecrets.name]: void 0,
          [I1t.createBackgroundComposerSecret.name]: void 0,
          [I1t.revokeBackgroundComposerSecret.name]: void 0,
          [RT.methods.run.name]: void 0,
          [g9t.methods.runInference.name]: void 0
        }, this._bidiEndpointToSSEMethodMap = u6t, this._bidiEndpointToPollMethodMap = c6t, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides = {
          [C2t]: void 0,
          [U2t]: void 0,
          [J4t]: void 0,
          [n1t]: void 0,
          [T1t.typeName]: void 0,
          [r1t.typeName]: void 0,
          [U1t.typeName]: void 0,
          [RT.typeName]: void 0,
          [J8t]: void 0,
          [R2t]: void 0,
          [M9t]: void 0
        }, this.debugLog = t.debugLog, this.isSetup = new Promise(t => {
          this.isSetupResolve = t;
        }), this.authReady = new Promise(t => {
          this.authReadyResolve = t;
        }), this.cookieJar = new S4t.cP(), this.clientKey = qe.randomBytes(32), this.transportFactory = new F8t(t, this.cookieJar, () => {
          if (void 0 !== this.accessToken) return this.accessToken;
          const r = t.getCursorAuthToken();
          return this.loggedTokenFallback || (this.loggedTokenFallback = !0, en.info("auth", "ext-host token cache empty; fell back to live host read", {
            subkey: "exthost_token_fallback",
            hasLiveToken: String(void 0 !== r)
          })), r;
        }, this.clientKey, () => this.createAbortAndErrorInterceptor()), this.bidiTransportFactory = new s8t(t, this.transportFactory, this._bidiEndpointToSSEMethodMap, this._bidiEndpointToPollMethodMap), this.setupEventListeners(), this.getInitialValues().catch(t => {
          this.debugLog.error("[AiConnectTransportHandler] getInitialValues failed during init", t);
        }), this.networkChangeMonitor = new c8t(t, 5e3, () => this.setup("network_change")), this.disposables.push(this.networkChangeMonitor), this.disposables.push(this.transportFactory.getPrivateInferenceEnablement().onDidChange(t => {
          "enabled" === t && this.ownedAgentRunWebSocketSelection?.drain();
        })), this.setupHttp1KeepaliveDisabledRefresh(), this.scmApiFirstRouter = w8t(t, () => this.transportFactory.getPrivateInferenceEnablement().state), this.disposables.push(this.scmApiFirstRouter);
      }
      get isDisposed() {
        return this.disposed;
      }
      dispose() {
        this.disposed = !0, this.resolveAuthReady(!1), this.resolveIsSetup(), this.disposables.forEach(t => {
          t.dispose();
        }), this.ownedAgentRunWebSocketSelection?.dispose(), this.ownedAgentRunWebSocketSelection = void 0, this.transportFactory.abortAllSessionManagers(), this.transportFactory.destroyAllAgents();
      }
      resolveAuthReady(t) {
        const r = this.authReadyResolve;
        void 0 !== r && (this.authReadyResolve = void 0, r(t));
      }
      resolveIsSetup() {
        const t = this.isSetupResolve;
        void 0 !== t && (this.isSetupResolve = void 0, t());
      }
      setupEventListeners() {
        this.disposables.push(this.host.onDidChangeCursorAuthToken(t => {
          this.accessToken = t, void 0 !== this.cursorCreds && this.setup("auth_token");
        })), this.disposables.push(this.host.onDidChangeCursorCreds(t => {
          this.cursorCreds = t, this.setup("creds");
        })), this.disposables.push(this.host.onDidChangeHttpProtocolSettings(() => {
          this.setup("protocol_settings");
        }));
        const t = setInterval(async () => {
          await this.setServerConfig(), this.lastServerHttp2DisabledValue !== (await this.getConfig())?.http2Config && (this.lastServerHttp2DisabledValue = (await this.getConfig())?.http2Config, await this.setup("server_config"));
        }, 6e5);
        this.disposables.push({
          dispose: () => clearInterval(t)
        });
      }
      resolveHttp1Reason() {
        return this.lastServerHttp2DisabledValue === n5t.FORCE_ALL_DISABLED ? "server_force_all" : this.lastServerHttp2DisabledValue === n5t.FORCE_BIDI_DISABLED ? "server_force_bidi" : this.lastServerHttp2DisabledValue !== n5t.FORCE_ALL_ENABLED && this.lastServerHttp2DisabledValue !== n5t.FORCE_BIDI_ENABLED && this.host.isHttp2Disabled() ? "client_disabled" : void 0;
      }
      getWsReachabilityProbeContext() {
        if (void 0 === this.cursorCreds) return;
        const t = this.resolveHttp1Reason();
        return void 0 !== t ? {
          backendUrl: this.cursorCreds.backendUrl,
          http1Reason: t,
          mode: this.host.isHttp1SseDisabled() ? "poll" : "sse",
          hasEffectiveProxy: this.host.hasEffectiveProxy?.() ?? !1
        } : void 0;
      }
      recordTransportRebuilt(t, r) {
        const e = this.lastBidiTransportMode ?? "none",
          n = this.resolveHttp1Reason() ?? "none";
        this.lastBidiTransportMode = r, this.debugLog.info(`[AiConnectTransportHandler] transports rebuilt (${t}): ${e} -> ${r}, http1 reason ${n}`), z4t(this.host, "transport.rebuilt", {
          trigger: t,
          mode: r,
          previous_mode: e,
          http1_reason: n
        }), K4t(this.host, {
          level: "info",
          message: "Transports rebuilt",
          metadata: {
            service: "transport_factory",
            subkey: "transport_rebuilt",
            trigger: t,
            mode: r,
            previousMode: e,
            modeChanged: e !== r,
            http1Reason: n
          }
        });
      }
      maybeScheduleWsReachabilityProbe() {
        const t = (r = {
          host: this.host,
          getContext: () => this.getWsReachabilityProbeContext()
        }, a6t({
          ...r,
          kind: "reachability"
        }));
        var r;
        void 0 !== t && this.disposables.push(t), this.maybeScheduleWsDurabilityProbe();
      }
      maybeScheduleWsDurabilityProbe() {
        const t = (r = {
          host: this.host,
          getContext: () => this.getWsReachabilityProbeContext()
        }, a6t({
          ...r,
          kind: "durability"
        }));
        var r;
        void 0 !== t && this.disposables.push(t);
      }
      setupHttp1KeepaliveDisabledRefresh() {
        const t = async () => {
          try {
            const t = await this.host.checkFeatureGate("http1_keepalive_disabled");
            this.http1KeepaliveDisabled !== t && (this.debugLog.info(`[AiConnectTransportHandler] HTTP/1 keepalive disabled flag updated: ${this.http1KeepaliveDisabled}`), en.info("transport", "HTTP/1 keepalive disabled flag updated", {
              service: "transport_factory",
              subkey: "http1_keepalive_disabled_flag_updated",
              http1KeepaliveDisabled: t
            })), this.http1KeepaliveDisabled = t;
          } catch (t) {
            this.debugLog.error("[AiConnectTransportHandler] Error checking HTTP/1 keepalive disabled flag, keeping previous value", t);
          }
        };
        t(), this.disposables.push(this.host.onDidChangeGates(r => {
          r.changedGates?.includes("http1_keepalive_disabled") && t(), r.changedGates?.includes("ws_reachability_probe") && this.maybeScheduleWsReachabilityProbe(), r.changedGates?.includes("ws_dark_durability_probe") && (!function () {
            const t = X8t.durability;
            void 0 !== t.timer && clearTimeout(t.timer), t.controller?.abort(), t.controller = void 0, t.timer = void 0, "scheduled" === t.state && (t.state = "idle", t.owner = void 0);
          }(), this.maybeScheduleWsDurabilityProbe());
        }));
      }
      async getInitialValues() {
        let t = !1;
        try {
          this.lastServerHttp2DisabledValue = (await this.getConfig())?.http2Config;
          const {
            creds: r,
            token: e
          } = await async function (t, r, e) {
            const n = Date.now();
            let s,
              i,
              o,
              a,
              u = 0;
            for (; void 0 === o || void 0 === a;) {
              try {
                o = t.getCreds(), a = t.getToken();
              } catch (t) {
                e?.error("Failed to get auth values", t);
              }
              u++, void 0 === s && void 0 !== o && (s = u), void 0 === i && void 0 !== a && (i = u);
              const c = Date.now() - n;
              if (c > 2e3) {
                r.onTimeout({
                  hasCreds: void 0 !== o,
                  hasToken: void 0 !== a,
                  pollCount: u,
                  elapsedMs: c
                });
                break;
              }
              void 0 !== o && void 0 !== a || (await new Promise(t => setTimeout(t, 200)));
            }
            const c = Date.now() - n;
            return void 0 !== s && void 0 !== i && s < i && r.onRaceConditionPrevented({
              credsReadyAtPoll: s,
              tokenReadyAtPoll: i,
              pollCount: u,
              elapsedMs: c
            }), {
              creds: o,
              token: a
            };
          }({
            getCreds: () => this.host.getCursorCreds(),
            getToken: () => this.host.getCursorAuthToken()
          }, {
            onTimeout: t => {
              this.debugLog.warn("[AiConnectTransportHandler] getInitialValues: timeout waiting for auth", t), en.info("auth", "Auth init timeout - proceeding without token (likely logged out)", {
                subkey: "auth_init_timeout",
                source: "handler",
                ...t
              });
            },
            onRaceConditionPrevented: t => {
              this.debugLog.warn("[AiConnectTransportHandler] getInitialValues: race condition prevented", t), en.warn("auth", "Auth token race condition prevented at startup", {
                subkey: "auth_race_condition_prevented",
                source: "handler",
                ...t
              });
            }
          }, this.debugLog);
          this.cursorCreds = r, this.accessToken = e, t = void 0 !== this.accessToken, this.debugLog.info("[AiConnectTransportHandler] getInitialValues: auth ready", {
            hasAccessToken: t
          }), this.resolveAuthReady(t), await this.setup("init");
        } finally {
          this.resolveAuthReady(t);
        }
      }
      getAiServerClient() {
        if (void 0 === this._aiServerClient) throw new Error("INVARIANT VIOLATION: AiServerClient is undefined");
        const t = performance.now();
        return void 0 !== this.lastClientCreationTime && t - this.lastClientCreationTime > this.INACTIVITY_THRESHOLD && this.refresh(), this.lastClientCreationTime = t, this._aiServerClient;
      }
      async getBackgroundComposerClient() {
        if (await this.isSetup, void 0 === this._backgroundComposerClient) throw new Error("INVARIANT VIOLATION: BackgroundComposerClient is undefined");
        return this._backgroundComposerClient;
      }
      getAgentClient() {
        if (void 0 === this._agentClient) throw new Error("INVARIANT VIOLATION: AgentClient is undefined");
        return this._agentClient;
      }
      getFilesyncClient() {
        if (void 0 === this._filesyncClient) throw new Error("INVARIANT VIOLATION: FilesyncClient is undefined");
        return this._filesyncClient;
      }
      getTransport() {
        if (void 0 === this._transport) throw new Error("INVARIANT VIOLATION: Connect transport is undefined");
        return this._transport;
      }
      getTransportIfReady() {
        return this._transport;
      }
      getPrivateInferenceEnablement() {
        return this.transportFactory.getPrivateInferenceEnablement();
      }
      isHttp2TransportFor(t) {
        return !0 === this._getTransportForService(t.serviceName, t.methodName, !1)?.isHttp2;
      }
      isDebug() {
        return (this.cursorCreds?.backendUrl?.includes("lclhst.build") || this.cursorCreds?.backendUrl?.includes("localhost")) ?? !1;
      }
      async refresh() {
        await this.setup("refresh");
      }
      _getTransportForService(t, r, e = !0) {
        let n;
        if (t === U1t.typeName) {
          return this.host.isHttp2Disabled() && r !== U1t.methods.streamBidi.name ? this._backendTransport : this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[U1t.typeName];
        }
        if (n = r in this._overrideMethodNameToTransportMap ? this._overrideMethodNameToTransportMap[r] : t in this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides ? this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[t] : this._backendTransport, void 0 !== n) return e && (n.usage++, !0 === n.isHttp2 && n.usage > 500 && this.createTransports("usage_rotation")), n;
      }
      async setup(t) {
        await this.createTransports(t);
        const r = this.createMultiProxyTransport();
        this._transport = r, this._aiServerClient = Jt(l1, r), this._filesyncClient = Jt(T1t, r), this._backgroundComposerClient = Jt(r1t, r), this._agentClient = Jt(RT, r), this.resolveIsSetup();
      }
      createMultiProxyTransport() {
        if (!this._ready) throw new Error("INVARIANT VIOLATION: This should not be called without having this._ready.");
        const t = this;
        return {
          unary(r, e, n, s, i, o, a) {
            const u = t._getTransportForService(r.typeName, e.name);
            if (void 0 === u) throw new Error("INVARIANT VIOLATION: Transport is undefined for service: " + r.typeName);
            return t.scmApiFirstRouter.route(r.typeName, u.transport).unary(r, e, n, s, i, o, a);
          },
          stream(r, e, n, s, i, o, a) {
            const u = t._getTransportForService(r.typeName, e.name);
            if (void 0 === u) throw new Error("INVARIANT VIOLATION: Transport is undefined for service: " + r.typeName);
            return t.scmApiFirstRouter.route(r.typeName, u.transport).stream(r, e, n, s, i, o, a);
          },
          getTransportHost: (r, e) => t._getTransportForService(r, e, !1)?.host
        };
      }
      async setServerConfig() {
        try {
          this.config = W5t.fromJson(await this.host.getCachedServerConfigJson());
        } catch (t) {
          this.debugLog.error("Error getting server config", t);
        }
      }
      async getConfig() {
        return void 0 === this.config && (await this.setServerConfig()), this.config;
      }
      createTransports(t) {
        const r = this.transportRebuildQueue.then(async () => {
          if (!this.disposed) try {
            await this.createTransportsForLatestContext(t);
          } finally {
            this.disposed && (this.ownedAgentRunWebSocketSelection?.dispose(), this.ownedAgentRunWebSocketSelection = void 0, this.transportFactory.abortAllSessionManagers(), this.transportFactory.destroyAllAgents());
          }
        });
        return this.transportRebuildQueue = r.catch(() => {}), r;
      }
      async createTransportsForLatestContext(t) {
        if (!this.cursorCreds) throw new Error("CursorCreds is undefined");
        const r = this.ownedAgentRunWebSocketSelection;
        this.transportFactory.destroyAllAgents();
        const e = () => this.http1KeepaliveDisabled,
          n = await async function (t) {
            try {
              const r = await t.getDynamicConfigValue("http1_keepalive_config");
              return r ? null === r.keepAliveInitialDelayMs ? {
                keepAliveInitialDelayMs: null
              } : "number" == typeof r.keepAliveInitialDelayMs && r.keepAliveInitialDelayMs > 0 ? {
                keepAliveInitialDelayMs: r.keepAliveInitialDelayMs
              } : {
                keepAliveInitialDelayMs: null
              } : {
                keepAliveInitialDelayMs: null
              };
            } catch (r) {
              return t.log.error("Failed to get HTTP/1 keepalive config from Statsig, defaulting to disabled", r), {
                keepAliveInitialDelayMs: null
              };
            }
          }(this.host),
          s = n.keepAliveInitialDelayMs;
        try {
          const t = await this.host.getDynamicConfigValue("http2_agent_connection_pool_config");
          t && "object" == typeof t && "poolSize" in t && "number" == typeof t.poolSize && t.poolSize > 0 && (this.agentConnectionPoolSize = t.poolSize);
        } catch (t) {
          this.debugLog.error("[AiConnectTransportHandler] Error fetching connection pool config, using default", t);
        }
        const i = (() => this.lastServerHttp2DisabledValue === n5t.FORCE_ALL_DISABLED || this.lastServerHttp2DisabledValue === n5t.FORCE_BIDI_DISABLED || this.lastServerHttp2DisabledValue !== n5t.FORCE_ALL_ENABLED && this.lastServerHttp2DisabledValue !== n5t.FORCE_BIDI_ENABLED && this.host.isHttp2Disabled())(),
          {
            backendUrl: o,
            repoBackendUrl: a,
            geoCppBackendUrl: u,
            cppConfigBackendUrl: c,
            cmdkBackendUrl: l,
            telemBackendUrl: m,
            originBackendUrl: d,
            bcProxyUrl: f,
            agentBackendUrlNonPrivacy: p,
            localLoopInferenceUrl: h
          } = this.cursorCreds,
          g = p.default || o,
          _ = g && !i ? g : o;
        this.maybeScheduleWsReachabilityProbe(), this.transportFactory.setHttp2SessionEstablishTimeoutMs(await async function (t) {
          try {
            const r = await t.getDynamicConfigValue("http2_session_establish_timeout"),
              e = r?.timeoutMs;
            return "number" == typeof e && Number.isFinite(e) ? e <= 0 ? 0 : Math.max(e, 5e3) : 2e4;
          } catch (r) {
            return t.log.error("Failed to get the HTTP/2 session establishment timeout from Statsig", r), 2e4;
          }
        }(this.host)), this._backendTransport = this.transportFactory.createTransport({
          baseUrl: o,
          useHttp2: !1,
          maybeUseCppSpoofToken: !1,
          pingConfig: await a8t(this.host, i8t.BACKEND),
          getHttp1KeepaliveDisabled: e,
          http1KeepaliveInitialDelayMs: s
        }), this._bidiTransport = this.transportFactory.createTransport({
          baseUrl: o,
          useHttp2: !1,
          maybeUseCppSpoofToken: !1,
          pingConfig: await a8t(this.host, i8t.BIDI),
          getHttp1KeepaliveDisabled: e,
          http1KeepaliveInitialDelayMs: s
        });
        const y = this.bidiTransportFactory.createTransport({
          baseUrl: _,
          useHttp2: !i,
          maybeUseCppSpoofToken: !0,
          bidiTransport: this._bidiTransport,
          pingConfig: await a8t(this.host, i8t.AGENT),
          getHttp1KeepaliveDisabled: e,
          http1KeepaliveInitialDelayMs: s,
          usePooledConnections: !0,
          connectionPoolSize: this.agentConnectionPoolSize
        });
        let w, J;
        if (h && !i && h !== this.localLoopInferenceFellBackUrl) {
          const t = h;
          J = t, w = this.bidiTransportFactory.createTransport({
            baseUrl: t,
            useHttp2: !0,
            maybeUseCppSpoofToken: !0,
            pingConfig: await a8t(this.host, i8t.LOCAL_LOOP_INFERENCE),
            usePooledConnections: !0,
            connectionPoolSize: this.agentConnectionPoolSize
          }), w.transport = (S = w.transport, B = r => this.fallBackLocalLoopInference(t, r), {
            unary: (t, r, e, n, s, i, o) => S.unary(t, r, e, n, s, i, o),
            async stream(t, r, e, n, s, i, o) {
              try {
                return await S.stream(t, r, e, n, s, i, o);
              } catch (t) {
                const r = V.T.from(t);
                if (!0 === e?.aborted || r.code !== H.C.Unimplemented && r.code !== H.C.Unavailable) throw t;
                throw B(r), new V.T("connection aborted (local-loop inference fell back to the backend URL)", H.C.Unavailable, void 0, void 0, t);
              }
            }
          });
        }
        var S, B;
        const q = {
            repoTransport: this.transportFactory.createTransport({
              baseUrl: a,
              useHttp2: !1,
              maybeUseCppSpoofToken: !1,
              pingConfig: await a8t(this.host, i8t.REPO),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s,
              overrideAuthToken: async () => {
                if (a.includes("repo42.cursor.sh") && o.includes("localhost")) {
                  const t = await this.getConfig();
                  if (t?.indexingConfig?.repo42AuthToken) return t.indexingConfig.repo42AuthToken;
                }
              }
            }),
            http2RepoTransport: this.transportFactory.createTransport({
              baseUrl: a,
              useHttp2: !i,
              maybeUseCppSpoofToken: !1,
              pingConfig: await a8t(this.host, i8t.HTTP2_REPO),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s,
              overrideAuthToken: async () => {
                if (a.includes("repo42.cursor.sh") && o.includes("localhost")) {
                  const t = await this.getConfig();
                  if (t?.indexingConfig?.repo42AuthToken) return t.indexingConfig.repo42AuthToken;
                }
              }
            }),
            geoCppTransport: this.transportFactory.createTransport({
              baseUrl: u,
              useHttp2: !i && u.includes(".cursor.sh") && !u.includes("api2.cursor.sh"),
              maybeUseCppSpoofToken: !0,
              pingConfig: await a8t(this.host, i8t.GEO_CPP),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s
            }),
            cppConfigTransport: this.transportFactory.createTransport({
              baseUrl: c,
              useHttp2: !i && c.includes(".cursor.sh") && !c.includes("api2.cursor.sh"),
              maybeUseCppSpoofToken: !0,
              pingConfig: await a8t(this.host, i8t.CPP_CONFIG),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s
            }),
            cmdkTransport: this.transportFactory.createTransport({
              baseUrl: l,
              useHttp2: !i && l.includes("api3.cursor"),
              maybeUseCppSpoofToken: !1,
              pingConfig: await a8t(this.host, i8t.CMDK),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s
            }),
            telemTransport: this.transportFactory.createTransport({
              baseUrl: m,
              useHttp2: !i && m.includes("api3.cursor"),
              maybeUseCppSpoofToken: !0,
              pingConfig: await a8t(this.host, i8t.TELEM),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s
            }),
            originTransport: this.transportFactory.createTransport({
              baseUrl: d,
              useHttp2: !1,
              maybeUseCppSpoofToken: !1,
              pingConfig: await a8t(this.host, i8t.ORIGIN),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s
            }),
            remoteAgentHostPresenceTransport: this.transportFactory.createTransport({
              baseUrl: o,
              useHttp2: !0,
              maybeUseCppSpoofToken: !1,
              pingConfig: await a8t(this.host, i8t.REMOTE_AGENT_HOST_PRESENCE, {
                fallbackDefaults: o8t
              }),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s,
              sendCompression: k4t,
              onGoaway: () => this.host.notifyRemoteAgentHostTunnelGoaway?.()
            }),
            agenticComposerTransport: this.bidiTransportFactory.createTransport({
              baseUrl: o,
              useHttp2: !i,
              pingConfig: await a8t(this.host, i8t.AGENTIC_COMPOSER),
              maybeUseCppSpoofToken: !0,
              bidiTransport: this._bidiTransport
            }),
            agentBidiTransport: y,
            localLoopInferenceTransport: w,
            localLoopInferenceUrl: J,
            backgroundComposerProxyTransport: this.transportFactory.createTransport({
              baseUrl: f,
              useHttp2: !i,
              maybeUseCppSpoofToken: !1,
              pingConfig: await a8t(this.host, i8t.BACKGROUND_COMPOSER_PROXY, {
                fallbackDefaults: o8t
              }),
              getHttp1KeepaliveDisabled: e,
              http1KeepaliveInitialDelayMs: s,
              overrideAuthToken: async () => {
                if (f.includes("api2.cursor.sh") && o.includes("localhost")) {
                  const t = await this.getConfig();
                  if (t?.indexingConfig?.repo42AuthToken) return t.indexingConfig.repo42AuthToken;
                }
              }
            })
          },
          b = this.createAgentRunWebSocketSelectionForTransportContext({
            httpTransport: y.transport,
            httpAgentUrl: _,
            agentUsesHttp2: !i
          });
        if (y.transport = b.transport, this.disposed) b.dispose();else {
          this.transportConfig = q, this._updateTransportMap(q), this.ownedAgentRunWebSocketSelection = b, this._ready = !0, this.recordTransportRebuilt(t, G4t({
            http2Disabled: i,
            http1SseDisabled: this.host.isHttp1SseDisabled()
          })), "enabled" === this.transportFactory.getPrivateInferenceEnablement().state && b.drain();
          try {
            r?.drain();
          } catch (t) {
            this.debugLog.error("[AiConnectTransportHandler] Error draining replaced Agent WebSocket selection", t);
          }
        }
      }
      fallBackLocalLoopInference(t, r) {
        this.localLoopInferenceFellBackUrl = t;
        const e = this.transportConfig;
        void 0 !== e && e.localLoopInferenceUrl === t ? (this._overrideMethodNameToTransportMap[g9t.methods.runInference.name] = e.agenticComposerTransport, z4t(this.host, "transport.local_loop_inference_fallback", {
          connect_code: H.C[r.code]
        }), this.debugLog.warn("[AiConnectTransportHandler] RunInference fell back from the local-loop URL to the backend URL", r)) : this.debugLog.info("[AiConnectTransportHandler] a replaced local-loop URL failed late; current route unchanged", r);
      }
      createAgentRunWebSocketSelectionForTransportContext(t) {
        const r = E4t(t.httpAgentUrl) ?? t.httpAgentUrl;
        return function (t) {
          const r = new $4t(t);
          return {
            transport: r,
            drain: () => r.drain(),
            dispose: () => r.dispose()
          };
        }({
          httpTransport: t.httpTransport,
          baseUrl: t.httpAgentUrl,
          agentUsesHttp2: t.agentUsesHttp2,
          debugLog: this.debugLog,
          checkFeatureGate: t => this.host.checkFeatureGate(t),
          getDynamicConfigValue: t => this.host.getDynamicConfigValue(t),
          onDidChangeFeatureGate: (t, r) => this.host.onDidChangeGates(e => {
            const n = void 0 !== e.changedGates || void 0 !== e.changedConfigs || void 0 !== e.changedExperiments;
            (!0 === e.changedGates?.includes(t) || !n) && r();
          }),
          onDidChangeDynamicConfig: (t, r) => this.host.onDidChangeGates(e => {
            const n = void 0 !== e.changedGates || void 0 !== e.changedConfigs || void 0 !== e.changedExperiments;
            (!0 === e.changedConfigs?.includes(t) || !n) && r();
          }),
          connectionContext: (0, B4t.sw)(this.host, {
            endpoint: r
          }),
          runWithNetworkContext: t => this.host.runWithNetworkContext(t),
          observePreconnect: t => {
            try {
              this.host.metricsIncrement({
                stat: "transport.agent_websocket_preconnect",
                tags: {
                  outcome: t.outcome,
                  failure_category: t.failureCategory ?? "none"
                }
              });
            } catch {}
          },
          metricsIncrement: t => this.host.metricsIncrement(t),
          prepareUpgrade: r => this.transportFactory.prepareAgentRunRequest({
            baseUrl: t.httpAgentUrl,
            maybeUseCppSpoofToken: !0,
            callerHeaders: r.callerHeaders,
            ...(void 0 !== r.signal ? {
              signal: r.signal
            } : {})
          })
        });
      }
      async resetConnectionIfIpChangedOrNetworkReset(t) {
        const {
            isDisconnected: r
          } = await this.resetConnectionIfIpChanged(),
          e = void 0 !== t && this.networkChangeMonitor.networkId !== t;
        return r || e;
      }
      async resetConnectionIfIpChanged() {
        const t = this.cursorCreds?.backendUrl,
          r = this.accessToken;
        return void 0 === t || void 0 === r ? {
          isDisconnected: !1
        } : this.networkChangeMonitor.triggerCallbackIfDisconnected(t, r);
      }
      createAbortAndErrorInterceptor() {
        return t = () => this.networkChangeMonitor.networkId, r = t => this.resetConnectionIfIpChangedOrNetworkReset(t), e = this.numMsForRequestToResetConnection, n => async s => {
          let i,
            o = !1;
          const a = new Promise((n, a) => {
            const u = t();
            i = setTimeout(() => {
              o || u8t(() => r(u).then(t => {
                t && a(new Error("Network disconnected"));
              }));
            }, e), s.signal && s.signal.addEventListener("abort", () => {
              clearTimeout(i), o || u8t(r);
            });
          });
          try {
            const t = await Promise.race([n(s), a]);
            if (void 0 === t) throw new Error("Network timeout");
            return o = !0, clearTimeout(i), t;
          } catch (t) {
            throw clearTimeout(i), u8t(r), t;
          }
        };
        var t, r, e;
      }
    }
    class m6t {
      static init() {
        m6t.output = o.window.createOutputChannel("Cursor Always Local", {
          log: !0
        });
      }
      static setUser(t) {}
      static setRepo(t) {}
      static error(t, ...r) {
        m6t.output.error(t, ...r);
      }
      static warn(t, ...r) {
        m6t.output.warn(t, ...r);
      }
      static info(t, ...r) {
        m6t.output.info(t, ...r);
      }
      static debug(t, ...r) {
        m6t.output.debug(t, ...r);
      }
      static trace(t, ...r) {
        m6t.output.trace(t, ...r);
      }
    }
    class d6t {
      static init() {
        d6t.output = o.window.createOutputChannel("Filesync", {
          log: !0
        });
      }
      static error(t, ...r) {
        d6t.output.error(t, ...r);
      }
      static warn(t, ...r) {
        d6t.output.warn(t, ...r);
      }
      static info(t, ...r) {
        d6t.output.info(t, ...r);
      }
      static debug(t, ...r) {
        d6t.output.debug(t, ...r);
      }
      static trace(t, ...r) {
        d6t.output.trace(t, ...r);
      }
    }
    var f6t = e(8055);
    class p6t {
      constructor() {
        const t = {
          wordDiff: async (t, r) => ({
            changes: new f6t.diff_match_patch().diff_main(t, r).map(t => ({
              value: t[1],
              added: 1 === t[0] || void 0,
              removed: -1 === t[0] || void 0
            }))
          })
        };
        o.cursor.registerDiffingProvider(t);
      }
      dispose() {}
    }
    const h6t = {};
    function g6t(t, r) {
      if (t in h6t) throw new Error(`Action ${t} already registered`);
      h6t[t] = r;
    }
    function _6t(t, r) {
      if (!t) throw new Error(r);
    }
    function y6t(t) {
      if ("number" != typeof t) throw new Error("invalid int 32: " + typeof t);
      if (!Number.isInteger(t) || t > 2147483647 || t < -2147483648) throw new Error("invalid int 32: " + t);
    }
    function w6t(t) {
      if ("number" != typeof t) throw new Error("invalid uint 32: " + typeof t);
      if (!Number.isInteger(t) || t > 4294967295 || t < 0) throw new Error("invalid uint 32: " + t);
    }
    function J6t(t) {
      if ("number" != typeof t) throw new Error("invalid float 32: " + typeof t);
      if (Number.isFinite(t) && (t > 34028234663852886e22 || t < -34028234663852886e22)) throw new Error("invalid float 32: " + t);
    }
    const S6t = Symbol("@bufbuild/protobuf/enum-type");
    function B6t(t) {
      const r = t[S6t];
      return _6t(r, "missing enum type on enum object"), r;
    }
    function q6t(t, r, e, n) {
      t[S6t] = b6t(r, e.map(r => ({
        no: r.no,
        name: r.name,
        localName: t[r.no]
      })), n);
    }