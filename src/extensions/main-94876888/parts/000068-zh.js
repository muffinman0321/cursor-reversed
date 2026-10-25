class zh {
      constructor(e, t, r, n, s, o) {
        this.config = r, this.host = n, this.callbacks = s, this.connectionState = {
          type: "idle"
        }, this.authState = {
          type: "unknown"
        }, this.lastStatus = {
          type: "disconnected"
        }, this.eventLog = new we.Xo(), this.subscribedResources = new Set(), this.pendingElicitationRequests = new Map(), this.currentElicitationProvider = new Map(), this.currentToolCallContext = new Map(), this.toolNameMap = new Map(), this.queue = [], this.draining = !1, this.disposed = !1, this.probeInFlightCount = 0, this.clientGeneration = 0, this.omitReconnectSessionCaptureForNextAttempt = !1, this.consecutiveStreamableHttpSession404Count = 0, this.identifier = e, this.serverInfo = t, this.serverName = o, this.activities = new we.CX(e => (0, we.k8)(e, {
          getStabilityThresholdMs: () => (0, kh.dg)(this.getReconnectConfigContext()),
          getDegradedProbeDelayMs: () => {
            const e = Ke(this.identifier);
            return void 0 !== e ? Math.max(e, (0, kh.sv)(this.getReconnectConfigContext())) : (0, kh.sv)(this.getReconnectConfigContext());
          },
          getKeepaliveProbeDelayMs: () => (0, kh.wW)(this.getReconnectConfigContext()),
          getKeepaliveJitterMs: () => (0, kh.Tr)(this.getReconnectConfigContext()),
          getKeepaliveProbesEnabled: () => !this.shouldSuppressConnectedKeepaliveProbe(),
          getRetryNonRetryableAutomatically: () => !0 === (0, ve.v)("retryNonRetryableAutomatically", this.getReconnectConfigContext())
        })), this.serviceStarter = this.createServiceStarter();
      }
      connect() {
        this.enqueue([{
          target: "connection",
          kind: "connect_start"
        }]);
      }
      closeCurrentServerInstance(e) {
        if (this.activeRuntimeAuthEventSink = void 0, this.serverInstance) {
          this.nullifyCallbacks(), e.captureSession && this.captureReconnectSessionInfo(this.serverInstance);
          try {
            this.serverInstance.client.close();
          } catch (t) {
            Dh(this.identifier).debug(`Error closing client during ${e.reason}: ${t instanceof Error ? t.message : String(t)}`);
          }
          this.serverInstance = void 0;
        }
      }
      cancelPendingElicitations() {
        for (const [e, t] of this.pendingElicitationRequests.entries()) this.pendingElicitationRequests.delete(e), t({
          action: "cancel"
        });
      }
      suspendTransport() {
        this.disposed || "connected" !== this.connectionState.type || (this.reconnectSessionInfo = void 0, this.closeCurrentServerInstance({
          captureSession: !1,
          reason: "idle suspend"
        }), this.cancelPendingElicitations(), this.adapter = void 0, this.callbacks.onAdapterRemoved(this.identifier), this.enqueue([{
          target: "connection",
          kind: "idle_suspend"
        }]));
      }
      dispose() {
        this.disposed || (this.disposed = !0, this.consecutiveStreamableHttpSession404Count = 0, this.activities.dispose(), this.activeConnectionAttempt?.requestClose("dispose"), this.closeCurrentServerInstance({
          captureSession: !0,
          reason: "dispose"
        }), this.subscribedResources.clear(), this.cancelPendingElicitations(), this.adapter = void 0, this.callbacks.onAdapterRemoved(this.identifier), this.queue.length = 0);
      }
      getConnectPromise() {
        return this.activities.getServicePromise("connection_attempt");
      }
      enqueue(e) {
        this.disposed || (this.queue.push(...e), this.draining || this.drain());
      }
      drain() {
        let e;
        this.draining = !0;
        const t = this.connectionState,
          r = this.authState;
        let n;
        for (; this.queue.length > 0;) {
          const t = this.queue.shift();
          if (this.disposed) break;
          const r = this.connectionState,
            s = this.authState,
            o = (0, we.K9)(this.connectionState, this.authState, t, this.config);
          this.connectionState = o.connectionState, this.authState = o.authState, e = o.projectedStatus;
          const i = `${t.target}:${t.kind}`,
            a = `${Bh(r)},auth=${s.type}`,
            c = `${Bh(o.connectionState)},auth=${o.authState.type}`;
          this.eventLog.push({
            timestamp: Date.now(),
            event: i,
            stateBefore: a,
            stateAfter: c
          });
          if (a !== c) {
            const e = "failed" === o.connectionState.type && !0 === o.connectionState.exhausted,
              r = e || "connect_failure" === t.kind || "transport_error" === t.kind || "transport_closed" === t.kind || "session_invalidated" === t.kind,
              n = "connect_start" === t.kind || "connect_success" === t.kind || "request_degraded" === t.kind || "server_removed" === t.kind,
              s = {
                event: i,
                stateBefore: a,
                stateAfter: c,
                transportType: this.actualTransportType ?? this.serverInfo.type,
                serverName: this.serverName
              };
            if (r) {
              const r = t;
              (0, we.J3)(r, e) ? Dh(this.identifier).warn(`[V2 FSM] ${i}: ${a} -> ${c}`, s) : Dh(this.identifier).debug(`[V2 FSM] ${i}: ${a} -> ${c}`, s);
            } else n ? Dh(this.identifier).info(`[V2 FSM] ${i}: ${a} -> ${c}`, s) : Dh(this.identifier).debug(`[V2 FSM] ${i}: ${a} -> ${c}`, s);
          }
          n = t.kind, "connection" === t.target && "connection_stabilized" === t.kind && (this.consecutiveStreamableHttpSession404Count = 0);
          r !== o.connectionState && (this.activities.reconcile(r, o.connectionState, e => this.enqueue(e)), this.activities.reconcileServices(r, o.connectionState, e => this.enqueue(e), this.serviceStarter));
        }
        if (void 0 !== e && this.hasStatusChanged(e)) {
          this.lastStatus = e, this.callbacks.onStatusChanged(this.identifier, e);
          (t.type !== this.connectionState.type || r.type !== this.authState.type) && (0, Ee.FM)("mcp.ext.fsm_transitions", 1, "increment", [`conn_before:${t.type}`, `conn_after:${this.connectionState.type}`, `auth_before:${r.type}`, `auth_after:${this.authState.type}`, `event:${n ?? "unknown"}`, `transport:${this.actualTransportType ?? this.serverInfo.type}`]);
        }
        this.draining = !1;
      }
      createServiceStarter() {
        return (e, t) => {
          switch (e) {
            case "connection_attempt":
              return this.startConnectionService(t);
            case "health_probe":
              return this.startHealthProbeService(t);
            default:
              return e;
          }
        };
      }
      startConnectionService(e) {
        let t = !1;
        const r = new qh(this.identifier);
        return {
          handle: {
            cancel: () => {
              t = !0, r.requestClose("cancel");
            }
          },
          promise: this.runConnectionAttempt(() => t, e, r).finally(() => {
            this.activeConnectionAttempt === r && (this.activeConnectionAttempt = void 0);
          })
        };
      }
      async runConnectionAttempt(e, t, r) {
        const n = Date.now(),
          s = this.reconnectSessionInfo,
          o = this.adapter;
        if (this.activeRuntimeAuthEventSink = void 0, e()) return;
        if (this.omitReconnectSessionCaptureForNextAttempt && !this.serverInstance && (this.omitReconnectSessionCaptureForNextAttempt = !1, this.reconnectSessionInfo = void 0), this.serverInstance) {
          this.nullifyCallbacks();
          const e = this.omitReconnectSessionCaptureForNextAttempt;
          e && (this.omitReconnectSessionCaptureForNextAttempt = !1), e || this.captureReconnectSessionInfo(this.serverInstance);
          try {
            this.serverInstance.client.close();
          } catch (e) {
            Dh(this.identifier).debug(`Error closing client during reconnect: ${e instanceof Error ? e.message : String(e)}`);
          }
          this.serverInstance = void 0, e && (this.reconnectSessionInfo = void 0);
        }
        for (const [e, t] of this.pendingElicitationRequests.entries()) this.pendingElicitationRequests.delete(e), t({
          action: "cancel"
        });
        const i = ++this.clientGeneration;
        let a = this.createConnectionAttemptAuthEventSink(),
          c = this.createSdkClient();
        r.setClient(c), this.activeConnectionAttempt = r;
        const u = "streamableHttp" !== this.actualTransportType;
        let l;
        try {
          l = await kt(this.identifier, this.serverInfo, c, this.host, a, this.reconnectSessionInfo, {
            allowDeprecatedSseFallback: u
          });
        } catch (e) {
          const t = e instanceof Error ? e : new Error(String(e));
          l = {
            connectResult: {
              ok: !1,
              error: t.message,
              isRetryable: (0, we.FI)(t, this.serverInfo.type).retryable
            }
          };
        }
        if (!l.connectResult.ok && (0, we.I5)(l.connectResult)) {
          this.reconnectSessionInfo = void 0, Dh(this.identifier).info("Streamable HTTP reconnect: retrying connection with fresh initialize (no cached session id)");
          try {
            await r.closeCurrent("session-reuse-retry");
          } catch {}
          if (e()) return;
          c = this.createSdkClient(), r.setClient(c), a = this.createConnectionAttemptAuthEventSink();
          try {
            l = await kt(this.identifier, this.serverInfo, c, this.host, a, void 0, {
              allowDeprecatedSseFallback: u
            });
          } catch (e) {
            const t = e instanceof Error ? e : new Error(String(e));
            l = {
              connectResult: {
                ok: !1,
                error: t.message,
                isRetryable: (0, we.FI)(t, this.serverInfo.type).retryable
              }
            };
          }
        }
        if (e()) return void (await r.requestClose("cancelled-after-connect"));
        const d = l.connectResult,
          p = [];
        for (const e of a.getConnectPhaseEvents()) "auth" === e.target && "auth_required" === e.kind || p.push(e);
        if (d.ok) Dh(this.identifier).info(`Successfully connected to ${d.actualType} server`), this.actualTransportType = d.actualType, this.serverInstance = {
          transport: d.transport,
          client: d.client,
          type: d.actualType,
          serverInfo: this.serverInfo
        }, r.commit(c), this.reconnectSessionInfo = void 0, this.wireTransportCallbacks(c, i), this.activateRuntimeAuthEventSinkIfEligible(a), s && o ? (o.client = c, o.invalidateToolsCacheKeepingStale(), o.invalidateInstructionsCacheKeepingStale(), o.invalidateResourcesCacheKeepingStale(), this.adapter = o, this.callbacks.onAdapterCreated(this.identifier, o)) : this.createAndRegisterAdapter(c), this.subscribeToResourcesIfSupported(c), Nh({
          durationMs: Date.now() - n,
          status: "success",
          transport: d.actualType,
          commandsVersion: "v2"
        }), p.push({
          target: "connection",
          kind: "connect_success"
        });else if (d.needsAuth) {
          const e = {
            authUrl: (0, Le.QD)(d.authorizationUrl, {
              includePath: !1
            })
          };
          Dh(this.identifier).info("MCP OAuth needsAuth (v2)", (0, Ee.UZ)({
            event: "mcp_oauth_needs_auth_transition",
            commandsVersion: "v2",
            transportType: this.serverInfo.type,
            needsAuthReason: d.needsAuthReason,
            refreshTokenPresent: d.refreshTokenPresent,
            hadAuthRequiredEvent: d.hadAuthRequiredEvent,
            authorizationUrlPresent: Boolean(d.authorizationUrl),
            siblingRefreshRace: Boolean(d.oauthRefreshDiagnostics?.siblingRefreshRace),
            ...(d.oauthRefreshDiagnostics ?? {}),
            ...e
          })), Nh({
            durationMs: Date.now() - n,
            status: "needs_auth",
            transport: this.serverInfo.type,
            commandsVersion: "v2",
            failureReason: "auth",
            retryable: !0
          }), d.transport && (this.serverInstance = {
            transport: d.transport,
            client: c,
            type: "stdio" === this.serverInfo.type ? "stdio" : "sse" === this.serverInfo.type ? "sse" : "streamableHttp",
            serverInfo: this.serverInfo
          }, r.commit(c), this.wireTransportCallbacks(c, i), this.activateRuntimeAuthEventSinkIfEligible(a)), p.push({
            target: "connection",
            kind: "connect_failure",
            error: "Authorization required",
            isRetryable: !0
          }, {
            target: "auth",
            kind: "auth_required",
            authorizationUrl: d.authorizationUrl
          });
        } else {
          await r.closeCurrent("connect-failure");
          const e = new Error(d.error),
            t = (0, we.FI)(e, this.serverInfo.type);
          (0, we.KS)(e, this.serverInfo.type) && (this.reconnectSessionInfo = void 0);
          let s = d.isRetryable ?? t.retryable;
          if ("streamableHttp" === this.serverInfo.type) {
            const t = (0, jh.Vi)(this.getReconnectConfigContext()),
              r = (0, jh.Dk)({
                currentCount: this.consecutiveStreamableHttpSession404Count,
                sawSession404: (0, we.KS)(e, "streamableHttp"),
                threshold: t
              });
            this.consecutiveStreamableHttpSession404Count = r.nextCount, r.shouldTombstone && (s = !1, Dh(this.identifier).warn(`Tombstoning streamable HTTP connection after ${t} consecutive session HTTP 404 responses; automatic retry disabled`, {
              transportType: "streamableHttp"
            }));
          }
          const o = {
              ...t,
              retryable: s
            },
            i = Date.now() - n,
            a = {
              transportType: this.serverInfo.type,
              reason: o.reason,
              httpStatus: o.httpStatus,
              retryable: o.retryable,
              durationMs: i
            };
          o.retryable ? Dh(this.identifier).debug(`Connection failed: ${d.error}`, a) : Dh(this.identifier).warn(`Connection failed: ${d.error}`, a), (0, Ee.ef)({
            identifier: this.identifier,
            phase: "connection",
            error: e,
            serverType: this.serverInfo.type,
            classification: o,
            captureException: !o.retryable && "auth" !== o.reason,
            extraData: {
              transport: this.serverInfo.type
            }
          }), Nh({
            durationMs: Date.now() - n,
            status: "error",
            transport: this.serverInfo.type,
            commandsVersion: "v2",
            failureReason: o.reason,
            retryable: o.retryable,
            httpStatusCode: o.httpStatus
          }), p.push({
            target: "connection",
            kind: "connect_failure",
            error: d.error,
            isRetryable: s
          });
        }
        t(p);
      }
      createConnectionAttemptAuthEventSink() {
        return new Fh((e, t) => this.handleRuntimeAuthEvent(e, t));
      }
      isLazyAuthServer() {
        return "stdio" !== this.serverInfo.type && ke(this.serverInfo.serverUrl);
      }
      activateRuntimeAuthEventSinkIfEligible(e) {
        this.isLazyAuthServer() && (this.activeRuntimeAuthEventSink = e);
      }
      handleRuntimeAuthEvent(e, t) {
        this.disposed || (this.activeRuntimeAuthEventSink === e ? (Dh(this.identifier).info(`Dispatching runtime auth event '${t.kind}' to FSM`, (0, Ee.UZ)({
          event: "mcp_runtime_auth_event",
          commandsVersion: "v2",
          transportType: this.actualTransportType ?? this.serverInfo.type,
          kind: t.kind,
          ...("auth_required" === t.kind ? {
            authUrl: (0, Le.QD)(t.authorizationUrl, {
              includePath: !1
            })
          } : {})
        })), this.enqueue([t])) : Dh(this.identifier).debug(`Ignoring runtime auth event '${t.kind}' from a superseded or ineligible connection attempt`));
      }
      wireTransportCallbacks(e, t) {
        e.onerror = e => {
          if (this.clientGeneration !== t) return void Dh(this.identifier).debug(`Ignoring stale onerror callback (gen=${t}, current=${this.clientGeneration})`);
          if (this.probeInFlightCount > 0) {
            const t = (0, Ce.RI)(e);
            if (429 === t || 503 === t) return;
          }
          const r = this.actualTransportType ?? this.serverInfo.type,
            n = (0, we.Vz)(e, {
              authState: this.authState,
              transportType: r
            });
          if (n.length > 0) {
            const t = (0, we.FI)(e, r),
              s = "streamableHttp" === this.serverInfo.type && n.some(e => "connection" === e.target && "session_invalidated" === e.kind) && (0, we.KS)(e, "streamableHttp");
            if ("streamableHttp" === this.serverInfo.type) {
              const n = (0, jh.Vi)(this.getReconnectConfigContext()),
                o = (0, jh.Dk)({
                  currentCount: this.consecutiveStreamableHttpSession404Count,
                  sawSession404: s,
                  threshold: n
                });
              if (this.consecutiveStreamableHttpSession404Count = o.nextCount, o.shouldTombstone) {
                this.omitReconnectSessionCaptureForNextAttempt = !0;
                const s = {
                  ...t,
                  retryable: !1
                };
                return Dh(this.identifier).warn(`Tombstoning streamable HTTP transport after ${n} consecutive session HTTP 404 responses; automatic retry disabled`, {
                  transportType: r,
                  reason: t.reason,
                  httpStatus: t.httpStatus,
                  authState: this.authState.type
                }), Dh(this.identifier).error(`Client error: ${e.message}`, e, {
                  transportType: r,
                  reason: s.reason,
                  httpStatus: s.httpStatus,
                  retryable: !1,
                  authState: this.authState.type
                }), (0, Ee.ef)({
                  identifier: this.identifier,
                  phase: "transport",
                  error: e,
                  serverType: r,
                  classification: s,
                  captureException: !s.retryable && "auth" !== s.reason
                }), void this.enqueue([{
                  target: "connection",
                  kind: "transport_error",
                  error: e.message,
                  isRetryable: !1
                }]);
              }
            }
            const o = {
                transportType: r,
                reason: t.reason,
                httpStatus: t.httpStatus,
                retryable: t.retryable,
                authState: this.authState.type
              },
              i = (0, we.ZR)(e, r, t);
            "warn" === i ? Dh(this.identifier).error(`Client error: ${e.message}`, e, o) : "debug" === i && Dh(this.identifier).debug(`Client error: ${e.message}`, o), (0, Ee.ef)({
              identifier: this.identifier,
              phase: "transport",
              error: e,
              serverType: r,
              classification: t,
              captureException: !t.retryable && "auth" !== t.reason
            }), n.some(e => "connection" === e.target && "session_invalidated" === e.kind) && (this.omitReconnectSessionCaptureForNextAttempt = !0), this.enqueue(n);
          }
        }, e.onclose = () => {
          if (this.clientGeneration !== t) return void Dh(this.identifier).debug(`Ignoring stale onclose callback (gen=${t}, current=${this.clientGeneration})`);
          const e = this.actualTransportType ?? this.serverInfo.type,
            r = (0, we.fX)({
              authState: this.authState,
              transportType: e
            });
          r.length > 0 && (Dh(this.identifier).debug("Client closed", {
            transportType: e,
            authState: this.authState.type
          }), this.enqueue(r));
        };
      }
      createSdkClient() {
        const e = new dn({
          name: "cursor-vscode",
          version: "1.0.0"
        }, {
          capabilities: {
            elicitation: {
              form: {}
            },
            roots: {
              listChanged: !1
            },
            extensions: {
              "io.modelcontextprotocol/ui": {
                mimeTypes: ["text/html;profile=mcp-app"]
              }
            }
          }
        });
        return e.setRequestHandler(oe.WQ, e => (Dh(this.identifier).debug("ListRootsRequest received"), {
          roots: this.host.getWorkspaceFolders().map(e => ({
            uri: e.uri.toString(),
            name: e.name
          }))
        })), e.setNotificationHandler(oe.fH, e => {
          Dh(this.identifier).debug("ToolListChangedNotification received"), this.adapter?.invalidateToolsCache(), this.callbacks.onOfferingsChanged?.(this.identifier);
        }), e.setNotificationHandler(oe.hh, e => {
          Dh(this.identifier).debug("ResourceListChangedNotification received"), this.adapter?.invalidateResourcesCache(), this.callbacks.onOfferingsChanged?.(this.identifier);
        }), e.setNotificationHandler(oe.cL, e => {
          Dh(this.identifier).debug(`ResourceUpdatedNotification received for URI: ${e.params?.uri}`), this.adapter?.invalidateResourcesCache(), this.callbacks.onOfferingsChanged?.(this.identifier);
        }), e.setNotificationHandler(oe.br, () => {
          Dh(this.identifier).debug("PromptListChangedNotification received"), this.callbacks.onOfferingsChanged?.(this.identifier);
        }), e.setRequestHandler(oe.$9, async e => {
          Dh(this.identifier).debug(`ElicitRequest received: ${e.params.message}`);
          const t = e.params,
            r = "requestedSchema" in t,
            n = this.currentElicitationProvider.get(this.identifier);
          if (n && r) try {
            const e = await n.elicit({
              message: t.message,
              requestedSchema: t.requestedSchema
            });
            return {
              action: e.action,
              content: e.content
            };
          } catch (e) {
            return Dh(this.identifier).error(`Error in elicitation provider: ${e instanceof Error ? e.message : String(e)}`, e instanceof Error ? e : void 0), {
              action: "decline"
            };
          }
          return new Promise(e => {
            const n = `${this.identifier}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              s = this.currentToolCallContext.get(this.identifier),
              o = {
                id: n,
                message: t.message,
                ...(r ? {
                  requestedSchema: t.requestedSchema
                } : {
                  url: t.url,
                  elicitationId: t.elicitationId
                }),
                serverIdentifier: this.identifier,
                toolCallId: s
              };
            this.pendingElicitationRequests.set(n, e), this.host.executeCommand("mcp.elicitationRequest", {
              request: o
            });
          });
        }), e;
      }
      createAndRegisterAdapter(e) {
        const t = this.serverName ?? this.stripIdentifierPrefix(this.identifier);
        let r;
        "streamableHttp" === this.serverInfo.type || "sse" === this.serverInfo.type ? r = {
          url: this.serverInfo.serverUrl,
          headers: this.serverInfo.headers
        } : "stdio" === this.serverInfo.type && (r = {
          command: this.serverInfo.command,
          args: this.serverInfo.args,
          env: this.serverInfo.env
        });
        const n = {
          executeCommand: (e, ...t) => this.host.executeCommand(e, ...t),
          getStatus: () => this.lastStatus,
          getAuthState: () => this.authState,
          getServerInfo: () => this.serverInfo,
          dispatchEvents: (e, t, r) => this.enqueue(t),
          reinitializeStreamableHttpConnection: (e, t, r) => this.handleSessionReinit(r),
          toolNameMap: this.toolNameMap,
          currentElicitationProvider: this.currentElicitationProvider,
          currentToolCallContext: this.currentToolCallContext,
          getInlineReconnectCooldownMs: () => (0, Jh.C)(this.getReconnectConfigContext())
        };
        this.adapter = new $h(e, t, this.identifier, n, r), this.callbacks.onAdapterCreated(this.identifier, this.adapter);
      }
      async handleSessionReinit(e) {
        await this.withReconnectLock(async () => {
          let t = this.reconnectSessionInfo;
          if (this.serverInstance) {
            this.captureReconnectSessionInfo(this.serverInstance), t = this.reconnectSessionInfo, this.nullifyCallbacks();
            try {
              this.serverInstance.client.close();
            } catch (e) {
              Dh(this.identifier).debug(`Error closing client during session reinit: ${e instanceof Error ? e.message : String(e)}`);
            }
            this.serverInstance = void 0;
          }
          for (const [e, t] of this.pendingElicitationRequests.entries()) this.pendingElicitationRequests.delete(e), t({
            action: "cancel"
          });
          let r = "connecting" === this.connectionState.type && void 0 === this.serverInstance ? this.getConnectPromise() : void 0;
          if (r || (this.reconnectSessionInfo = void 0, this.omitReconnectSessionCaptureForNextAttempt = !0, this.enqueue([{
            target: "connection",
            kind: "session_invalidated"
          }]), r = this.getConnectPromise()), !r) throw new Error("Failed to start MCP session reinitialization");
          await r;
          const n = this.serverInstance;
          if (!n) throw this.reconnectSessionInfo = t, new Error(this.getSessionReinitFailureMessage());
          null != e && (e.client = n.client, e.invalidateToolsCacheKeepingStale(), e.invalidateInstructionsCacheKeepingStale(), e.invalidateResourcesCacheKeepingStale(), this.adapter = e, this.callbacks.onAdapterCreated(this.identifier, e));
        });
      }
      getAdapter() {
        return this.adapter;
      }
      getServerInstance() {
        return this.serverInstance;
      }
      getConnectionState() {
        return this.connectionState;
      }
      getAuthState() {
        return this.authState;
      }
      getLastStatus() {
        return this.lastStatus;
      }
      getServerInfo() {
        return this.serverInfo;
      }
      getReconnectConfigContext() {
        return {
          identifier: this.identifier,
          serverInfo: this.serverInfo
        };
      }
      shouldSuppressConnectedKeepaliveProbe() {
        return "stdio" !== this.serverInfo.type && ("unknown" !== this.authState.type || void 0 !== this.serverInfo.auth);
      }
      getEventLog() {
        return this.eventLog.getEntries();
      }
      isDisposed() {
        return this.disposed;
      }
      startHealthProbeService(e) {
        let t = !1;
        return {
          handle: {
            cancel: () => {
              t = !0;
            }
          },
          promise: this.runHealthProbe(() => t, e)
        };
      }
      async runHealthProbe(e, t) {
        const r = this.adapter;
        if (!r) return void (e() || (this.emitFalseConnectedHealthProbeMetric("no adapter"), t([{
          target: "connection",
          kind: "health_probe_failed",
          error: "no adapter"
        }])));
        const n = r.client;
        try {
          this.probeInFlightCount += 1;
          try {
            const r = (0, kh.qA)(this.getReconnectConfigContext());
            return await Uh(n.ping(), r), void (e() || t([{
              target: "connection",
              kind: "health_probe_succeeded"
            }]));
          } catch (r) {
            if (e()) return;
            if (function (e) {
              if (!(e instanceof Error)) return !1;
              const t = (0, Ce.RI)(e);
              return 429 === t || 503 === t;
            }(r)) return this.emitFalseConnectedHealthProbeMetric(r), void t([{
              target: "connection",
              kind: "health_probe_failed",
              error: r instanceof Error ? r.message : String(r)
            }]);
          }
          try {
            const r = (0, kh.qA)(this.getReconnectConfigContext()),
              s = n.getServerCapabilities() ?? {};
            if (s.tools) await Uh(n.listTools(), r);else if (s.resources) await Uh(n.listResources(), r);else {
              if (!s.prompts) return void (e() || (this.emitFalseConnectedHealthProbeMetric("ping timeout, no fallback capability"), t([{
                target: "connection",
                kind: "health_probe_failed",
                error: "ping timeout, no fallback capability"
              }])));
              await Uh(n.listPrompts(), r);
            }
            e() || t([{
              target: "connection",
              kind: "health_probe_succeeded"
            }]);
          } catch (r) {
            if (e()) return;
            this.emitFalseConnectedHealthProbeMetric(r), t([{
              target: "connection",
              kind: "health_probe_failed",
              error: r instanceof Error ? r.message : String(r)
            }]);
          }
        } catch (r) {
          Dh(this.identifier).warn(`Health probe unexpected error: ${r instanceof Error ? r.message : String(r)}`), e() || (this.emitFalseConnectedHealthProbeMetric(r), t([{
            target: "connection",
            kind: "health_probe_failed",
            error: String(r)
          }]));
        } finally {
          this.probeInFlightCount = Math.max(0, this.probeInFlightCount - 1);
        }
      }
      emitFalseConnectedHealthProbeMetric(e) {
        if ("connected" !== this.connectionState.type) return;
        const t = this.actualTransportType ?? this.serverInfo.type,
          r = ["outcome:error", `source_state:${this.connectionState.type}`, `transport:${t}`, "commands_version:v2"],
          n = (0, we.FI)(e, t);
        r.push(`failure_reason:${n.reason}`), r.push(`retryable:${String(n.retryable)}`), void 0 !== n.httpStatus && r.push(`status_code:${String(n.httpStatus)}`), (0, Ee.FM)("mcp.ext.health_probe", 1, "increment", r);
      }
      resolveElicitation(e, t) {
        const r = this.pendingElicitationRequests.get(e);
        return !!r && (this.pendingElicitationRequests.delete(e), r(t), !0);
      }
      nullifyCallbacks() {
        this.serverInstance && (this.serverInstance.client.onclose = void 0, this.serverInstance.client.onerror = void 0);
      }
      captureReconnectSessionInfo(e) {
        if ("streamableHttp" !== e.type) return void (this.reconnectSessionInfo = void 0);
        const t = e.transport,
          r = t.sessionId;
        this.reconnectSessionInfo = r ? {
          sessionId: r,
          protocolVersion: t.protocolVersion
        } : void 0;
      }
      hasStatusChanged(e) {
        const t = this.lastStatus;
        return e.type !== t.type || ("error" === e.type && "error" === t.type ? e.error !== t.error || e.isRetryable !== t.isRetryable : "needsAuth" === e.type && "needsAuth" === t.type ? e.authorizationUrl !== t.authorizationUrl : "degraded" === e.type && "degraded" === t.type && e.reason !== t.reason);
      }
      async withReconnectLock(e) {
        const t = this.reconnectLock;
        if (t) return void (await t);
        const r = e().finally(() => {
          this.reconnectLock === r && (this.reconnectLock = void 0);
        });
        this.reconnectLock = r, await r;
      }
      getSessionReinitFailureMessage() {
        switch (this.lastStatus.type) {
          case "error":
            return this.lastStatus.error;
          case "needsAuth":
            return "Authorization required";
          case "disconnected":
          case "initializing":
          case "connected":
          case "degraded":
            return "Failed to reinitialize MCP session";
          default:
            return this.lastStatus;
        }
      }
      async subscribeToResourcesIfSupported(e) {
        try {
          const t = e.getServerCapabilities() ?? {
            resources: !1
          };
          if (!t.resources || "object" != typeof t.resources || !0 !== t.resources.subscribe) return;
          const r = await e.listResources();
          if (!r?.resources?.length) return;
          for (const t of r.resources) try {
            await e.subscribeResource({
              uri: t.uri
            }), this.subscribedResources.add(t.uri);
          } catch (e) {
            Dh(this.identifier).debug(`Failed to subscribe to resource ${t.uri}: ${e instanceof Error ? e.message : String(e)}`);
          }
          this.subscribedResources.size > 0 && Dh(this.identifier).info(`Subscribed to ${this.subscribedResources.size} resources`);
        } catch (e) {
          Dh(this.identifier).debug(`Error subscribing to resources: ${e instanceof Error ? e.message : String(e)}`);
        }
      }
      stripIdentifierPrefix(e) {
        if (e.startsWith("user-")) return e.slice(5);
        if (e.startsWith("project-")) {
          const t = e.indexOf("-"),
            r = e.indexOf("-", t + 1);
          return r > 0 ? e.slice(r + 1) : e.slice(8);
        }
        return e;
      }
    }
    var Lh = function (e, t, r) {
        if (null != t) {
          if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
          var n, s;
          if (r) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            n = t[Symbol.asyncDispose];
          }
          if (void 0 === n) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            n = t[Symbol.dispose], r && (s = n);
          }
          if ("function" != typeof n) throw new TypeError("Object not disposable.");
          s && (n = function () {
            try {
              s.call(this);
            } catch (e) {
              return Promise.reject(e);
            }
          }), e.stack.push({
            value: t,
            dispose: n,
            async: r
          });
        } else r && e.stack.push({
          async: !0
        });
        return t;
      },
      Vh = function (e) {
        return function (t) {
          function r(r) {
            t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
          }
          var n,
            s = 0;
          return function e() {
            for (; n = t.stack.pop();) try {
              if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
              if (n.dispose) {
                var o = n.dispose.call(n.value);
                if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                  return r(t), e();
                }));
              } else s |= 1;
            } catch (e) {
              r(e);
            }
            if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
            if (t.hasError) throw t.error;
          }();
        };
      }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
        var n = new Error(r);
        return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
      });
    const Kh = ["mcp_version:snapshots"];
    function Wh(e, t, r = "distribution") {
      (0, Ee.FM)(e, t, r, Kh);
    }
    function Hh(e) {
      if (!e) return {
        status: "initializing"
      };
      switch (e.type) {
        case "connected":
          return {
            status: "connected"
          };
        case "degraded":
          return {
            status: "degraded",
            statusDetail: e.reason
          };
        case "disconnected":
          return {
            status: "disconnected"
          };
        case "error":
          return {
            status: "error",
            statusDetail: e.error,
            statusRetryable: e.isRetryable
          };
        case "initializing":
          return {
            status: "initializing"
          };
        case "needsAuth":
          return {
            status: "needsAuth",
            statusDetail: e.authorizationUrl
          };
        default:
          {
            const t = e;
            return {
              status: "error",
              statusDetail: `Unknown status: ${JSON.stringify(t)}`
            };
          }
      }
    }