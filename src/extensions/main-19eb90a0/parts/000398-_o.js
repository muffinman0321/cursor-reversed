class _o {
        _updateTransportMap(e) {
          this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Ut.B.typeName] = e.repoTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Ut.U.typeName] = e.repoTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Tn] = e.repoTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Be] = e.cmdkTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Oe.typeName] = e.geoCppTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[$e.typeName] = e.agentBidiTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Te._.typeName] = e.backgroundComposerProxyTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Ee.N.typeName] = e.agentBidiTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Ps] = e.originTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[Nt] = e.remoteAgentHostPresenceTransport, this._overrideMethodNameToTransportMap[Ee.N.methods.run.name] = e.agentBidiTransport;
          const t = void 0 !== e.localLoopInferenceTransport && void 0 !== e.localLoopInferenceUrl && e.localLoopInferenceUrl !== this.localLoopInferenceFellBackUrl;
          this._overrideMethodNameToTransportMap[Le.h.methods.runInference.name] = t && void 0 !== e.localLoopInferenceTransport ? e.localLoopInferenceTransport : e.agenticComposerTransport, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[je.q.typeName] = e.agenticComposerTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.streamNextCursorPrediction.name] = e.geoCppTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.getCppEditClassification.name] = e.geoCppTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.streamCpp.name] = e.geoCppTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.cppConfig.name] = e.cppConfigTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.cppEditHistoryAppend.name] = e.telemTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.cppAppend.name] = e.telemTransport, this._overrideMethodNameToTransportMap[Je.methods.streamUnifiedChatWithTools.name] = e.agenticComposerTransport, this._overrideMethodNameToTransportMap[Je.methods.streamUnifiedChatWithToolsIdempotent.name] = e.agenticComposerTransport, this._overrideMethodNameToTransportMap[Je.methods.warmStreamUnifiedChatWithTools.name] = e.agenticComposerTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.streamStt.name] = e.agenticComposerTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.streamBugBotAgentic.name] = e.agenticComposerTransport, this._overrideMethodNameToTransportMap[Ce.E.methods.streamUiBestOfNJudge.name] = e.agenticComposerTransport, this._overrideMethodNameToTransportMap[Me.I.methods.listBackgroundComposerSecrets.name] = e.backgroundComposerProxyTransport, this._overrideMethodNameToTransportMap[Me.I.methods.createBackgroundComposerSecret.name] = e.backgroundComposerProxyTransport, this._overrideMethodNameToTransportMap[Me.I.methods.revokeBackgroundComposerSecret.name] = e.backgroundComposerProxyTransport;
        }
        constructor(e) {
          this.host = e, this.INACTIVITY_THRESHOLD = 18e5, this.loggedTokenFallback = !1, this.disposables = [], this.numMsForRequestToResetConnection = 1e4, this.http1KeepaliveDisabled = !1, this.agentConnectionPoolSize = 4, this.disposed = !1, this._ready = !1, this.transportRebuildQueue = Promise.resolve(), this._overrideMethodNameToTransportMap = {
            [Ce.E.methods.streamNextCursorPrediction.name]: void 0,
            [Ce.E.methods.getCppEditClassification.name]: void 0,
            [Ce.E.methods.cppConfig.name]: void 0,
            [Ce.E.methods.streamCpp.name]: void 0,
            [Ce.E.methods.cppEditHistoryAppend.name]: void 0,
            [Ce.E.methods.cppAppend.name]: void 0,
            [Je.methods.streamUnifiedChatWithTools.name]: void 0,
            [Je.methods.streamUnifiedChatWithToolsIdempotent.name]: void 0,
            [Je.methods.warmStreamUnifiedChatWithTools.name]: void 0,
            [Ce.E.methods.streamStt.name]: void 0,
            [Ce.E.methods.streamBugBotAgentic.name]: void 0,
            [Ce.E.methods.streamUiBestOfNJudge.name]: void 0,
            [Me.I.methods.listBackgroundComposerSecrets.name]: void 0,
            [Me.I.methods.createBackgroundComposerSecret.name]: void 0,
            [Me.I.methods.revokeBackgroundComposerSecret.name]: void 0,
            [Ee.N.methods.run.name]: void 0,
            [Le.h.methods.runInference.name]: void 0
          }, this._bidiEndpointToSSEMethodMap = wo, this._bidiEndpointToPollMethodMap = vo, this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides = {
            [Ut.B.typeName]: void 0,
            [Ut.U.typeName]: void 0,
            [Tn]: void 0,
            [Be]: void 0,
            [Oe.typeName]: void 0,
            [Te._.typeName]: void 0,
            [$e.typeName]: void 0,
            [Ee.N.typeName]: void 0,
            [Ps]: void 0,
            [Nt]: void 0,
            [je.q.typeName]: void 0
          }, this.debugLog = e.debugLog, this.isSetup = new Promise(e => {
            this.isSetupResolve = e;
          }), this.authReady = new Promise(e => {
            this.authReadyResolve = e;
          }), this.cookieJar = new Pn.cP(), this.clientKey = $.randomBytes(32), this.transportFactory = new Ys(e, this.cookieJar, () => {
            if (void 0 !== this.accessToken) return this.accessToken;
            const t = e.getCursorAuthToken();
            return this.loggedTokenFallback || (this.loggedTokenFallback = !0, ke.info("auth", "ext-host token cache empty; fell back to live host read", {
              subkey: "exthost_token_fallback",
              hasLiveToken: String(void 0 !== t)
            })), t;
          }, this.clientKey, () => this.createAbortAndErrorInterceptor()), this.bidiTransportFactory = new ps(e, this.transportFactory, this._bidiEndpointToSSEMethodMap, this._bidiEndpointToPollMethodMap), this.setupEventListeners(), this.getInitialValues().catch(e => {
            this.debugLog.error("[AiConnectTransportHandler] getInitialValues failed during init", e);
          }), this.networkChangeMonitor = new ys(e, 5e3, () => this.setup("network_change")), this.disposables.push(this.networkChangeMonitor), this.disposables.push(this.transportFactory.getPrivateInferenceEnablement().onDidChange(e => {
            "enabled" === e && this.ownedAgentRunWebSocketSelection?.drain();
          })), this.setupHttp1KeepaliveDisabledRefresh(), this.scmApiFirstRouter = Ts(e, () => this.transportFactory.getPrivateInferenceEnablement().state), this.disposables.push(this.scmApiFirstRouter);
        }
        get isDisposed() {
          return this.disposed;
        }
        dispose() {
          this.disposed = !0, this.resolveAuthReady(!1), this.resolveIsSetup(), this.disposables.forEach(e => {
            e.dispose();
          }), this.ownedAgentRunWebSocketSelection?.dispose(), this.ownedAgentRunWebSocketSelection = void 0, this.transportFactory.abortAllSessionManagers(), this.transportFactory.destroyAllAgents();
        }
        resolveAuthReady(e) {
          const t = this.authReadyResolve;
          void 0 !== t && (this.authReadyResolve = void 0, t(e));
        }
        resolveIsSetup() {
          const e = this.isSetupResolve;
          void 0 !== e && (this.isSetupResolve = void 0, e());
        }
        setupEventListeners() {
          this.disposables.push(this.host.onDidChangeCursorAuthToken(e => {
            this.accessToken = e, void 0 !== this.cursorCreds && this.setup("auth_token");
          })), this.disposables.push(this.host.onDidChangeCursorCreds(e => {
            this.cursorCreds = e, this.setup("creds");
          })), this.disposables.push(this.host.onDidChangeHttpProtocolSettings(() => {
            this.setup("protocol_settings");
          }));
          const e = setInterval(async () => {
            await this.setServerConfig(), this.lastServerHttp2DisabledValue !== (await this.getConfig())?.http2Config && (this.lastServerHttp2DisabledValue = (await this.getConfig())?.http2Config, await this.setup("server_config"));
          }, 6e5);
          this.disposables.push({
            dispose: () => clearInterval(e)
          });
        }
        resolveHttp1Reason() {
          return this.lastServerHttp2DisabledValue === lr.FORCE_ALL_DISABLED ? "server_force_all" : this.lastServerHttp2DisabledValue === lr.FORCE_BIDI_DISABLED ? "server_force_bidi" : this.lastServerHttp2DisabledValue !== lr.FORCE_ALL_ENABLED && this.lastServerHttp2DisabledValue !== lr.FORCE_BIDI_ENABLED && this.host.isHttp2Disabled() ? "client_disabled" : void 0;
        }
        getWsReachabilityProbeContext() {
          if (void 0 === this.cursorCreds) return;
          const e = this.resolveHttp1Reason();
          return void 0 !== e ? {
            backendUrl: this.cursorCreds.backendUrl,
            http1Reason: e,
            mode: this.host.isHttp1SseDisabled() ? "poll" : "sse",
            hasEffectiveProxy: this.host.hasEffectiveProxy?.() ?? !1
          } : void 0;
        }
        recordTransportRebuilt(e, t) {
          const r = this.lastBidiTransportMode ?? "none",
            n = this.resolveHttp1Reason() ?? "none";
          this.lastBidiTransportMode = t, this.debugLog.info(`[AiConnectTransportHandler] transports rebuilt (${e}): ${r} -> ${t}, http1 reason ${n}`), Xn(this.host, "transport.rebuilt", {
            trigger: e,
            mode: t,
            previous_mode: r,
            http1_reason: n
          }), es(this.host, {
            level: "info",
            message: "Transports rebuilt",
            metadata: {
              service: "transport_factory",
              subkey: "transport_rebuilt",
              trigger: e,
              mode: t,
              previousMode: r,
              modeChanged: r !== t,
              http1Reason: n
            }
          });
        }
        maybeScheduleWsReachabilityProbe() {
          const e = (t = {
            host: this.host,
            getContext: () => this.getWsReachabilityProbeContext()
          }, yo({
            ...t,
            kind: "reachability"
          }));
          var t;
          void 0 !== e && this.disposables.push(e), this.maybeScheduleWsDurabilityProbe();
        }
        maybeScheduleWsDurabilityProbe() {
          const e = (t = {
            host: this.host,
            getContext: () => this.getWsReachabilityProbeContext()
          }, yo({
            ...t,
            kind: "durability"
          }));
          var t;
          void 0 !== e && this.disposables.push(e);
        }
        setupHttp1KeepaliveDisabledRefresh() {
          const e = async () => {
            try {
              const e = await this.host.checkFeatureGate("http1_keepalive_disabled");
              this.http1KeepaliveDisabled !== e && (this.debugLog.info(`[AiConnectTransportHandler] HTTP/1 keepalive disabled flag updated: ${this.http1KeepaliveDisabled}`), ke.info("transport", "HTTP/1 keepalive disabled flag updated", {
                service: "transport_factory",
                subkey: "http1_keepalive_disabled_flag_updated",
                http1KeepaliveDisabled: e
              })), this.http1KeepaliveDisabled = e;
            } catch (e) {
              this.debugLog.error("[AiConnectTransportHandler] Error checking HTTP/1 keepalive disabled flag, keeping previous value", e);
            }
          };
          e(), this.disposables.push(this.host.onDidChangeGates(t => {
            t.changedGates?.includes("http1_keepalive_disabled") && e(), t.changedGates?.includes("ws_reachability_probe") && this.maybeScheduleWsReachabilityProbe(), t.changedGates?.includes("ws_dark_durability_probe") && (!function () {
              const e = ao.durability;
              void 0 !== e.timer && clearTimeout(e.timer), e.controller?.abort(), e.controller = void 0, e.timer = void 0, "scheduled" === e.state && (e.state = "idle", e.owner = void 0);
            }(), this.maybeScheduleWsDurabilityProbe());
          }));
        }
        async getInitialValues() {
          let e = !1;
          try {
            this.lastServerHttp2DisabledValue = (await this.getConfig())?.http2Config;
            const {
              creds: t,
              token: r
            } = await async function (e, t, r) {
              const n = Date.now();
              let s,
                o,
                i,
                a,
                c = 0;
              for (; void 0 === i || void 0 === a;) {
                try {
                  i = e.getCreds(), a = e.getToken();
                } catch (e) {
                  r?.error("Failed to get auth values", e);
                }
                c++, void 0 === s && void 0 !== i && (s = c), void 0 === o && void 0 !== a && (o = c);
                const l = Date.now() - n;
                if (l > 2e3) {
                  t.onTimeout({
                    hasCreds: void 0 !== i,
                    hasToken: void 0 !== a,
                    pollCount: c,
                    elapsedMs: l
                  });
                  break;
                }
                void 0 !== i && void 0 !== a || (await new Promise(e => setTimeout(e, 200)));
              }
              const l = Date.now() - n;
              return void 0 !== s && void 0 !== o && s < o && t.onRaceConditionPrevented({
                credsReadyAtPoll: s,
                tokenReadyAtPoll: o,
                pollCount: c,
                elapsedMs: l
              }), {
                creds: i,
                token: a
              };
            }({
              getCreds: () => this.host.getCursorCreds(),
              getToken: () => this.host.getCursorAuthToken()
            }, {
              onTimeout: e => {
                this.debugLog.warn("[AiConnectTransportHandler] getInitialValues: timeout waiting for auth", e), ke.info("auth", "Auth init timeout - proceeding without token (likely logged out)", {
                  subkey: "auth_init_timeout",
                  source: "handler",
                  ...e
                });
              },
              onRaceConditionPrevented: e => {
                this.debugLog.warn("[AiConnectTransportHandler] getInitialValues: race condition prevented", e), ke.warn("auth", "Auth token race condition prevented at startup", {
                  subkey: "auth_race_condition_prevented",
                  source: "handler",
                  ...e
                });
              }
            }, this.debugLog);
            this.cursorCreds = t, this.accessToken = r, e = void 0 !== this.accessToken, this.debugLog.info("[AiConnectTransportHandler] getInitialValues: auth ready", {
              hasAccessToken: e
            }), this.resolveAuthReady(e), await this.setup("init");
          } finally {
            this.resolveAuthReady(e);
          }
        }
        getAiServerClient() {
          if (void 0 === this._aiServerClient) throw new Error("INVARIANT VIOLATION: AiServerClient is undefined");
          const e = performance.now();
          return void 0 !== this.lastClientCreationTime && e - this.lastClientCreationTime > this.INACTIVITY_THRESHOLD && this.refresh(), this.lastClientCreationTime = e, this._aiServerClient;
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
        isHttp2TransportFor(e) {
          return !0 === this._getTransportForService(e.serviceName, e.methodName, !1)?.isHttp2;
        }
        isDebug() {
          return (this.cursorCreds?.backendUrl?.includes("lclhst.build") || this.cursorCreds?.backendUrl?.includes("localhost")) ?? !1;
        }
        async refresh() {
          await this.setup("refresh");
        }
        _getTransportForService(e, t, r = !0) {
          let n;
          if (e === $e.typeName) {
            return this.host.isHttp2Disabled() && t !== $e.methods.streamBidi.name ? this._backendTransport : this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[$e.typeName];
          }
          if (n = t in this._overrideMethodNameToTransportMap ? this._overrideMethodNameToTransportMap[t] : e in this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides ? this._overrideServiceNameToTransportMapLowerPriorityThanMethodOverrides[e] : this._backendTransport, void 0 !== n) return r && (n.usage++, !0 === n.isHttp2 && n.usage > 500 && this.createTransports("usage_rotation")), n;
        }
        async setup(e) {
          await this.createTransports(e);
          const t = this.createMultiProxyTransport();
          this._transport = t, this._aiServerClient = (0, we.t0)(Ce.E, t), this._filesyncClient = (0, we.t0)(Oe, t), this._backgroundComposerClient = (0, we.t0)(Te._, t), this._agentClient = (0, we.t0)(Ee.N, t), this.resolveIsSetup();
        }
        createMultiProxyTransport() {
          if (!this._ready) throw new Error("INVARIANT VIOLATION: This should not be called without having this._ready.");
          const e = this;
          return {
            unary(t, r, n, s, o, i, a) {
              const c = e._getTransportForService(t.typeName, r.name);
              if (void 0 === c) throw new Error("INVARIANT VIOLATION: Transport is undefined for service: " + t.typeName);
              return e.scmApiFirstRouter.route(t.typeName, c.transport).unary(t, r, n, s, o, i, a);
            },
            stream(t, r, n, s, o, i, a) {
              const c = e._getTransportForService(t.typeName, r.name);
              if (void 0 === c) throw new Error("INVARIANT VIOLATION: Transport is undefined for service: " + t.typeName);
              return e.scmApiFirstRouter.route(t.typeName, c.transport).stream(t, r, n, s, o, i, a);
            },
            getTransportHost: (t, r) => e._getTransportForService(t, r, !1)?.host
          };
        }
        async setServerConfig() {
          try {
            this.config = tn.fromJson(await this.host.getCachedServerConfigJson());
          } catch (e) {
            this.debugLog.error("Error getting server config", e);
          }
        }
        async getConfig() {
          return void 0 === this.config && (await this.setServerConfig()), this.config;
        }
        createTransports(e) {
          const t = this.transportRebuildQueue.then(async () => {
            if (!this.disposed) try {
              await this.createTransportsForLatestContext(e);
            } finally {
              this.disposed && (this.ownedAgentRunWebSocketSelection?.dispose(), this.ownedAgentRunWebSocketSelection = void 0, this.transportFactory.abortAllSessionManagers(), this.transportFactory.destroyAllAgents());
            }
          });
          return this.transportRebuildQueue = t.catch(() => {}), t;
        }
        async createTransportsForLatestContext(e) {
          if (!this.cursorCreds) throw new Error("CursorCreds is undefined");
          const t = this.ownedAgentRunWebSocketSelection;
          this.transportFactory.destroyAllAgents();
          const r = () => this.http1KeepaliveDisabled,
            n = (await async function (e) {
              try {
                const t = await e.getDynamicConfigValue("http1_keepalive_config");
                return t ? null === t.keepAliveInitialDelayMs ? {
                  keepAliveInitialDelayMs: null
                } : "number" == typeof t.keepAliveInitialDelayMs && t.keepAliveInitialDelayMs > 0 ? {
                  keepAliveInitialDelayMs: t.keepAliveInitialDelayMs
                } : {
                  keepAliveInitialDelayMs: null
                } : {
                  keepAliveInitialDelayMs: null
                };
              } catch (t) {
                return e.log.error("Failed to get HTTP/1 keepalive config from Statsig, defaulting to disabled", t), {
                  keepAliveInitialDelayMs: null
                };
              }
            }(this.host)).keepAliveInitialDelayMs;
          try {
            const e = await this.host.getDynamicConfigValue("http2_agent_connection_pool_config");
            e && "object" == typeof e && "poolSize" in e && "number" == typeof e.poolSize && e.poolSize > 0 && (this.agentConnectionPoolSize = e.poolSize);
          } catch (e) {
            this.debugLog.error("[AiConnectTransportHandler] Error fetching connection pool config, using default", e);
          }
          const s = (() => this.lastServerHttp2DisabledValue === lr.FORCE_ALL_DISABLED || this.lastServerHttp2DisabledValue === lr.FORCE_BIDI_DISABLED || this.lastServerHttp2DisabledValue !== lr.FORCE_ALL_ENABLED && this.lastServerHttp2DisabledValue !== lr.FORCE_BIDI_ENABLED && this.host.isHttp2Disabled())(),
            {
              backendUrl: o,
              repoBackendUrl: i,
              geoCppBackendUrl: a,
              cppConfigBackendUrl: c,
              cmdkBackendUrl: l,
              telemBackendUrl: u,
              originBackendUrl: d,
              bcProxyUrl: h,
              agentBackendUrlNonPrivacy: f,
              localLoopInferenceUrl: g
            } = this.cursorCreds,
            y = f.default || o,
            w = y && !s ? y : o;
          this.maybeScheduleWsReachabilityProbe(), this.transportFactory.setHttp2SessionEstablishTimeoutMs(await async function (e) {
            try {
              const t = await e.getDynamicConfigValue("http2_session_establish_timeout"),
                r = t?.timeoutMs;
              return "number" == typeof r && Number.isFinite(r) ? r <= 0 ? 0 : Math.max(r, 5e3) : 2e4;
            } catch (t) {
              return e.log.error("Failed to get the HTTP/2 session establishment timeout from Statsig", t), 2e4;
            }
          }(this.host)), this._backendTransport = this.transportFactory.createTransport({
            baseUrl: o,
            useHttp2: !1,
            maybeUseCppSpoofToken: !1,
            pingConfig: await fs(this.host, ms.BACKEND),
            getHttp1KeepaliveDisabled: r,
            http1KeepaliveInitialDelayMs: n
          }), this._bidiTransport = this.transportFactory.createTransport({
            baseUrl: o,
            useHttp2: !1,
            maybeUseCppSpoofToken: !1,
            pingConfig: await fs(this.host, ms.BIDI),
            getHttp1KeepaliveDisabled: r,
            http1KeepaliveInitialDelayMs: n
          });
          const v = this.bidiTransportFactory.createTransport({
            baseUrl: w,
            useHttp2: !s,
            maybeUseCppSpoofToken: !0,
            bidiTransport: this._bidiTransport,
            pingConfig: await fs(this.host, ms.AGENT),
            getHttp1KeepaliveDisabled: r,
            http1KeepaliveInitialDelayMs: n,
            usePooledConnections: !0,
            connectionPoolSize: this.agentConnectionPoolSize
          });
          let _, b;
          if (g && !s && g !== this.localLoopInferenceFellBackUrl) {
            const e = g;
            b = e, _ = this.bidiTransportFactory.createTransport({
              baseUrl: e,
              useHttp2: !0,
              maybeUseCppSpoofToken: !0,
              pingConfig: await fs(this.host, ms.LOCAL_LOOP_INFERENCE),
              usePooledConnections: !0,
              connectionPoolSize: this.agentConnectionPoolSize
            }), _.transport = (S = _.transport, k = t => this.fallBackLocalLoopInference(e, t), {
              unary: (e, t, r, n, s, o, i) => S.unary(e, t, r, n, s, o, i),
              async stream(e, t, r, n, s, o, i) {
                try {
                  return await S.stream(e, t, r, n, s, o, i);
                } catch (e) {
                  const t = p.T.from(e);
                  if (!0 === r?.aborted || t.code !== m.C.Unimplemented && t.code !== m.C.Unavailable) throw e;
                  throw k(t), new p.T("connection aborted (local-loop inference fell back to the backend URL)", m.C.Unavailable, void 0, void 0, e);
                }
              }
            });
          }
          var S, k;
          const I = {
              repoTransport: this.transportFactory.createTransport({
                baseUrl: i,
                useHttp2: !1,
                maybeUseCppSpoofToken: !1,
                pingConfig: await fs(this.host, ms.REPO),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n,
                overrideAuthToken: async () => {
                  if (i.includes("repo42.cursor.sh") && o.includes("localhost")) {
                    const e = await this.getConfig();
                    if (e?.indexingConfig?.repo42AuthToken) return e.indexingConfig.repo42AuthToken;
                  }
                }
              }),
              http2RepoTransport: this.transportFactory.createTransport({
                baseUrl: i,
                useHttp2: !s,
                maybeUseCppSpoofToken: !1,
                pingConfig: await fs(this.host, ms.HTTP2_REPO),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n,
                overrideAuthToken: async () => {
                  if (i.includes("repo42.cursor.sh") && o.includes("localhost")) {
                    const e = await this.getConfig();
                    if (e?.indexingConfig?.repo42AuthToken) return e.indexingConfig.repo42AuthToken;
                  }
                }
              }),
              geoCppTransport: this.transportFactory.createTransport({
                baseUrl: a,
                useHttp2: !s && a.includes(".cursor.sh") && !a.includes("api2.cursor.sh"),
                maybeUseCppSpoofToken: !0,
                pingConfig: await fs(this.host, ms.GEO_CPP),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n
              }),
              cppConfigTransport: this.transportFactory.createTransport({
                baseUrl: c,
                useHttp2: !s && c.includes(".cursor.sh") && !c.includes("api2.cursor.sh"),
                maybeUseCppSpoofToken: !0,
                pingConfig: await fs(this.host, ms.CPP_CONFIG),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n
              }),
              cmdkTransport: this.transportFactory.createTransport({
                baseUrl: l,
                useHttp2: !s && l.includes("api3.cursor"),
                maybeUseCppSpoofToken: !1,
                pingConfig: await fs(this.host, ms.CMDK),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n
              }),
              telemTransport: this.transportFactory.createTransport({
                baseUrl: u,
                useHttp2: !s && u.includes("api3.cursor"),
                maybeUseCppSpoofToken: !0,
                pingConfig: await fs(this.host, ms.TELEM),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n
              }),
              originTransport: this.transportFactory.createTransport({
                baseUrl: d,
                useHttp2: !1,
                maybeUseCppSpoofToken: !1,
                pingConfig: await fs(this.host, ms.ORIGIN),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n
              }),
              remoteAgentHostPresenceTransport: this.transportFactory.createTransport({
                baseUrl: o,
                useHttp2: !0,
                maybeUseCppSpoofToken: !1,
                pingConfig: await fs(this.host, ms.REMOTE_AGENT_HOST_PRESENCE, {
                  fallbackDefaults: hs
                }),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n,
                sendCompression: Mn,
                onGoaway: () => this.host.notifyRemoteAgentHostTunnelGoaway?.()
              }),
              agenticComposerTransport: this.bidiTransportFactory.createTransport({
                baseUrl: o,
                useHttp2: !s,
                pingConfig: await fs(this.host, ms.AGENTIC_COMPOSER),
                maybeUseCppSpoofToken: !0,
                bidiTransport: this._bidiTransport
              }),
              agentBidiTransport: v,
              localLoopInferenceTransport: _,
              localLoopInferenceUrl: b,
              backgroundComposerProxyTransport: this.transportFactory.createTransport({
                baseUrl: h,
                useHttp2: !s,
                maybeUseCppSpoofToken: !1,
                pingConfig: await fs(this.host, ms.BACKGROUND_COMPOSER_PROXY, {
                  fallbackDefaults: hs
                }),
                getHttp1KeepaliveDisabled: r,
                http1KeepaliveInitialDelayMs: n,
                overrideAuthToken: async () => {
                  if (h.includes("api2.cursor.sh") && o.includes("localhost")) {
                    const e = await this.getConfig();
                    if (e?.indexingConfig?.repo42AuthToken) return e.indexingConfig.repo42AuthToken;
                  }
                }
              })
            },
            x = this.createAgentRunWebSocketSelectionForTransportContext({
              httpTransport: v.transport,
              httpAgentUrl: w,
              agentUsesHttp2: !s
            });
          if (v.transport = x.transport, this.disposed) x.dispose();else {
            this.transportConfig = I, this._updateTransportMap(I), this.ownedAgentRunWebSocketSelection = x, this._ready = !0, this.recordTransportRebuilt(e, Qn({
              http2Disabled: s,
              http1SseDisabled: this.host.isHttp1SseDisabled()
            })), "enabled" === this.transportFactory.getPrivateInferenceEnablement().state && x.drain();
            try {
              t?.drain();
            } catch (e) {
              this.debugLog.error("[AiConnectTransportHandler] Error draining replaced Agent WebSocket selection", e);
            }
          }
        }
        fallBackLocalLoopInference(e, t) {
          this.localLoopInferenceFellBackUrl = e;
          const r = this.transportConfig;
          void 0 !== r && r.localLoopInferenceUrl === e ? (this._overrideMethodNameToTransportMap[Le.h.methods.runInference.name] = r.agenticComposerTransport, Xn(this.host, "transport.local_loop_inference_fallback", {
            connect_code: m.C[t.code]
          }), this.debugLog.warn("[AiConnectTransportHandler] RunInference fell back from the local-loop URL to the backend URL", t)) : this.debugLog.info("[AiConnectTransportHandler] a replaced local-loop URL failed late; current route unchanged", t);
        }
        createAgentRunWebSocketSelectionForTransportContext(e) {
          const t = Un(e.httpAgentUrl) ?? e.httpAgentUrl;
          return function (e) {
            const t = new Wn(e);
            return {
              transport: t,
              drain: () => t.drain(),
              dispose: () => t.dispose()
            };
          }({
            httpTransport: e.httpTransport,
            baseUrl: e.httpAgentUrl,
            agentUsesHttp2: e.agentUsesHttp2,
            debugLog: this.debugLog,
            checkFeatureGate: e => this.host.checkFeatureGate(e),
            getDynamicConfigValue: e => this.host.getDynamicConfigValue(e),
            onDidChangeFeatureGate: (e, t) => this.host.onDidChangeGates(r => {
              const n = void 0 !== r.changedGates || void 0 !== r.changedConfigs || void 0 !== r.changedExperiments;
              (!0 === r.changedGates?.includes(e) || !n) && t();
            }),
            onDidChangeDynamicConfig: (e, t) => this.host.onDidChangeGates(r => {
              const n = void 0 !== r.changedGates || void 0 !== r.changedConfigs || void 0 !== r.changedExperiments;
              (!0 === r.changedConfigs?.includes(e) || !n) && t();
            }),
            connectionContext: (0, An.sw)(this.host, {
              endpoint: t
            }),
            runWithNetworkContext: e => this.host.runWithNetworkContext(e),
            observePreconnect: e => {
              try {
                this.host.metricsIncrement({
                  stat: "transport.agent_websocket_preconnect",
                  tags: {
                    outcome: e.outcome,
                    failure_category: e.failureCategory ?? "none"
                  }
                });
              } catch {}
            },
            metricsIncrement: e => this.host.metricsIncrement(e),
            prepareUpgrade: t => this.transportFactory.prepareAgentRunRequest({
              baseUrl: e.httpAgentUrl,
              maybeUseCppSpoofToken: !0,
              callerHeaders: t.callerHeaders,
              ...(void 0 !== t.signal ? {
                signal: t.signal
              } : {})
            })
          });
        }
        async resetConnectionIfIpChangedOrNetworkReset(e) {
          const {
              isDisconnected: t
            } = await this.resetConnectionIfIpChanged(),
            r = void 0 !== e && this.networkChangeMonitor.networkId !== e;
          return t || r;
        }
        async resetConnectionIfIpChanged() {
          const e = this.cursorCreds?.backendUrl,
            t = this.accessToken;
          return void 0 === e || void 0 === t ? {
            isDisconnected: !1
          } : this.networkChangeMonitor.triggerCallbackIfDisconnected(e, t);
        }
        createAbortAndErrorInterceptor() {
          return e = () => this.networkChangeMonitor.networkId, t = e => this.resetConnectionIfIpChangedOrNetworkReset(e), r = this.numMsForRequestToResetConnection, n => async s => {
            let o,
              i = !1;
            const a = new Promise((n, a) => {
              const c = e();
              o = setTimeout(() => {
                i || gs(() => t(c).then(e => {
                  e && a(new Error("Network disconnected"));
                }));
              }, r), s.signal && s.signal.addEventListener("abort", () => {
                clearTimeout(o), i || gs(t);
              });
            });
            try {
              const e = await Promise.race([n(s), a]);
              if (void 0 === e) throw new Error("Network timeout");
              return i = !0, clearTimeout(o), e;
            } catch (e) {
              throw clearTimeout(o), gs(t), e;
            }
          };
          var e, t, r;
        }
      }