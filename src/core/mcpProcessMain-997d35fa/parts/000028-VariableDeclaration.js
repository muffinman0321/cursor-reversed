var th = "MCP server requires authentication",
  sL = "Could not verify sign-in state; retrying.",
  iL = "Sign-in for this server now runs on Cursor's servers. Sign in again from Cursor Settings to keep using it.",
  oL = "This server now signs in on Cursor's servers.",
  aL = 6e4,
  cL = 10 * 6e4,
  lL = 1440 * 6e4,
  uL = class extends xe {
    constructor(e, t, r, n, s, i, o) {
      super(), this.registry = e, this.logService = t, this.mcpOAuthStore = r, this.loggerService = s, this.structuredLogService = i, this.mcpHostEnvironment = o, this.lifecycles = new Map(), this.adapters = new Map(), this.adapterWaiters = new Map(), this.probePromises = new Map(), this.startConnectionPromises = new Map(), this.pendingLoopbackArmIdentifiers = new Set(), this.pendingCloudLoopbackCallbacks = new Map(), this.connectionGenerations = new Map(), this.serverLoggers = new Map(), this.toolCallTargets = new Map(), this.didRegisterLifecycleOAuthProviderFactory = !1, this.lastUsedAtMs = new Map(), this.inFlightOps = new Map(), this.lastOfferingsFetchedAtMs = new Map(), this.lifecycleCallbacks = {
        onStatusChanged: (c, l) => {
          const u = this.lifecycles.get(c);
          if (!u) return;
          const d = GO(l, u.getConnectionState(), u.getAdapter() !== void 0 || this.adapters.has(c));
          this.registry.updateStatus(c, d), this.emitStructuredStatusLog(c, l, d, u.getServerInfo());
        },
        onAdapterCreated: (c, l) => {
          this.adapters.set(c, l), this.resolveAdapterWaiters(c);
        },
        onAdapterRemoved: c => {
          this.adapters.delete(c);
        },
        onOfferingsChanged: c => {
          this._onToolsChanged?.(c);
        }
      }, this._onToolsChanged = n, this._register(this.registry.onDidRequestStart(c => void this.startConnection(c))), this._register(this.registry.onDidRequestStop(({
        identifier: c
      }) => this.stopConnection(c)));
      const a = setInterval(() => this.sweepIdleConnections(), aL);
      this._register(nr(() => clearInterval(a)));
    }
    getServerLogger(e) {
      if (!this.loggerService) return;
      let t = this.serverLoggers.get(e);
      return t || (t = this._register(this.loggerService.createLogger(Qd(e), {
        name: "Shared MCP process",
        group: J4(e)
      })), this.serverLoggers.set(e, t)), t;
    }
    traceServer(e, t) {
      this.logService.trace(t), this.getServerLogger(e)?.trace(t);
    }
    infoServer(e, t) {
      this.logService.info(t), this.getServerLogger(e)?.info(t);
    }
    warnServer(e, t) {
      this.logService.warn(t), this.getServerLogger(e)?.warn(t);
    }
    emitStructuredServerLog({
      level: e,
      identifier: t,
      event: r,
      message: n,
      metadata: s = {},
      error: i
    }) {
      if (!this.structuredLogService) return;
      const o = XO(t, n),
        a = this.registry.getServer(t)?.definition,
        c = a?.resolvedConfigHash ? {
          resolvedConfigHash: a.resolvedConfigHash
        } : {};
      this.structuredLogService.log({
        level: e,
        key: Q4,
        message: o,
        metadata: e2(t, {
          event: r,
          workspaceId: this.registry.getFirstSubscriberWorkspaceId(t),
          subscriberCount: this.registry.getSubscriberCount(t),
          ...c,
          ...s
        }),
        error: JO(i)
      }).catch(l => {
        const u = _e(t);
        this.logService.debug(`failed to forward structured log for ${u}: ${l instanceof Error ? l.message : String(l)}`);
      });
    }
    emitStructuredStatusLog(e, t, r, n) {
      const s = this.registry.getServer(e)?.definition.name,
        i = n.type,
        o = _e(e);
      switch (r.type) {
        case "connected":
          this.emitStructuredServerLog({
            level: "info",
            identifier: e,
            event: "mcp_process_connect_success",
            message: `connected: ${o}`,
            metadata: {
              serverName: s,
              transportType: i
            }
          });
          break;
        case "needsAuth":
          this.emitStructuredServerLog({
            level: "info",
            identifier: e,
            event: "mcp_process_auth_required",
            message: `${o} requires OAuth authorization`,
            metadata: {
              serverName: s,
              transportType: i,
              reason: "lifecycle_needs_auth"
            }
          });
          break;
        case "error":
          this.emitStructuredServerLog({
            level: t.type === "error" && t.isRetryable === !1 ? "error" : "warn",
            identifier: e,
            event: "mcp_process_connect_failure",
            message: `failed to connect ${o}: ${r.error}`,
            metadata: {
              serverName: s,
              transportType: i,
              errorMessage: r.error,
              isRetryable: r.isRetryable
            }
          });
          break;
        default:
          break;
      }
    }
    loadLifecycleModule() {
      return this.lifecycleModulePromise ??= Promise.resolve().then(() => (o0(), i0)), this.lifecycleModulePromise;
    }
    async refreshReconnectConfig(e) {
      if (this.mcpHostEnvironment) try {
        const t = await this.mcpHostEnvironment.getDynamicConfigValue("mcp_reconnect_config");
        e.setMcpReconnectConfigFromStatsig(t);
      } catch (t) {
        this.logService.warn(`[McpConnectionManager] failed to read mcp_reconnect_config: ${t instanceof Error ? t.message : String(t)}`);
      }
    }
    registerLifecycleOAuthProviderFactory(e) {
      this.didRegisterLifecycleOAuthProviderFactory || (this.didRegisterLifecycleOAuthProviderFactory = !0, CO(this.logService), this._register(xO(t => this.handleLoopbackOAuthCallback(t))), e.setMcpLifecycleOAuthClientProviderFactory(async ({
        identifier: t,
        serverInfo: r,
        host: n,
        authEventSink: s,
        canonicalServerUrl: i,
        transportServerUrl: o
      }) => {
        const a = this.mcpOAuthStore;
        if (!a) throw new Error("MCP OAuth store is not available in the MCP process");
        const c = this.registry.getServer(t)?.definition,
          l = "auth" in r ? r.auth : void 0,
          u = await this.mcpHostEnvironment?.getDynamicConfigValue("mcp_oauth_sweep_config"),
          d = typeof u?.refreshLockTtlMs == "number" && u.refreshLockTtlMs > 0 ? u.refreshLockTtlMs : void 0,
          f = typeof u?.refreshLockMaxHoldMs == "number" && u.refreshLockMaxHoldMs > 0 ? u.refreshLockMaxHoldMs : void 0,
          p = await this.mcpHostEnvironment?.getDynamicConfigValue(t2),
          g = i2({
            host: this.mcpHostEnvironment,
            identifier: t,
            serverUrl: i
          }),
          _ = {
            config: p,
            serverUrl: i,
            restMcpProviderMetadata: await Gs(i, g)
          },
          m = Jl(_),
          v = this.consumeNextConnectArmsLoopback(t),
          A = m ? P => MO({
            returnToCursorUrl: this.getLoopbackReturnToCursorUrl(),
            onDispose: P
          }) : void 0,
          y = Gm({
            ..._,
            hostedCallbackGate: (await this.mcpHostEnvironment?.checkFeatureGate(nu)) ?? !1
          }),
          b = D4({
            identifier: c?.oauthScopeKey ?? t,
            serverUrl: i,
            store: a,
            createRedirectHandle: A,
            armLoopbackOnRedirect: v,
            loopbackIpv4Hosts: p?.ipv4Hosts,
            hostedCallback: y,
            profileId: c?.profileId,
            isDefaultProfile: c?.isDefaultProfile,
            authConfig: l,
            callbackOwnerWorkspaceId: this.registry.getFirstSubscriberWorkspaceId(t) ?? "empty-window",
            processRegistryKey: t,
            activeIdentifier: t,
            resolvedConfigHash: c?.resolvedConfigHash,
            refreshLockTtlMs: d,
            refreshLockMaxHoldMs: f,
            getDynamicConfigValue: async P => await this.mcpHostEnvironment?.getDynamicConfigValue(P),
            oauthHttpFetchBase: g,
            oauthHttpClientSurface: "mcp_process",
            onNeedsAuth: P => {
              s.emit({
                target: "auth",
                kind: "auth_required",
                authorizationUrl: P
              });
            },
            onTokensSaved: () => {
              s.emit({
                target: "auth",
                kind: "tokens_saved"
              });
            }
          }),
          S = v4(l?.CLIENT_ID),
          I = S ? {
            client_id: S,
            ...(l?.CLIENT_SECRET ? {
              client_secret: l.CLIENT_SECRET
            } : {})
          } : void 0;
        return {
          authProvider: b,
          staticClientInfo: I
        };
      }));
    }
    markNextConnectArmsLoopback(e) {
      this.pendingLoopbackArmIdentifiers.add(e);
    }
    consumeNextConnectArmsLoopback(e) {
      return this.pendingLoopbackArmIdentifiers.delete(e);
    }
    async startConnection(e) {
      const t = this.startConnectionPromises.get(e.identifier);
      if (t) {
        await t;
        return;
      }
      const r = this.bumpConnectionGeneration(e.identifier),
        n = this.doStartConnection(e, r);
      this.startConnectionPromises.set(e.identifier, n);
      try {
        await n;
      } finally {
        this.startConnectionPromises.get(e.identifier) === n && this.startConnectionPromises.delete(e.identifier);
      }
    }
    async readGrantHold(e) {
      const t = this.mcpOAuthStore;
      if (!t) return {
        kind: "clear"
      };
      const r = Cd({
        key: ke({
          baseKey: ee.GRANT_HOLD,
          identifier: e.oauthScopeKey ?? e.identifier
        }),
        profileId: e.profileId,
        isDefaultProfile: e.isDefaultProfile
      });
      try {
        const n = await t.getGlobalState(r);
        return n === void 0 ? {
          kind: "clear"
        } : {
          kind: "held",
          reason: typeof n.reason == "string" ? n.reason : "persist_failed"
        };
      } catch (n) {
        return this.warnServer(e.identifier, `could not read the grant hold; not connecting until it can be read: ${n instanceof Error ? n.message : String(n)}`), {
          kind: "unknown"
        };
      }
    }
    bumpConnectionGeneration(e) {
      const t = (this.connectionGenerations.get(e) ?? 0) + 1;
      return this.connectionGenerations.set(e, t), t;
    }
    isCurrentConnectionGeneration(e, t) {
      return this.connectionGenerations.get(e) === t;
    }
    leftoverHttpMcpOAuthClientId(e) {
      const t = e.transport;
      if (!(t.type !== "sse" && t.type !== "streamableHttp")) return t.auth?.CLIENT_ID;
    }
    async doStartConnection(e, t) {
      if (pP(this.leftoverHttpMcpOAuthClientId(e))) {
        if (!this.isCurrentConnectionGeneration(e.identifier, t)) return;
        this.registry.updateStatus(e.identifier, {
          type: "error",
          error: fP,
          isRetryable: !1
        }), this.infoServer(e.identifier, `oauth client is a leftover placeholder; parked instead of DCR: ${_e(e.identifier)}`);
        return;
      }
      const r = await this.readGrantHold(e);
      if (r.kind !== "clear") {
        if (!this.isCurrentConnectionGeneration(e.identifier, t)) return;
        if (r.kind === "held") {
          this.registry.parkOAuthScope(e.oauthScopeKey ?? e.identifier);
          const c = r.reason === "migrated";
          this.registry.updateStatus(e.identifier, {
            type: "error",
            error: c ? oL : iL,
            isRetryable: !1
          }), this.infoServer(e.identifier, `grant ${c ? "migrated to the server" : "held after a failed migration"}; parked instead of connecting: ${_e(e.identifier)}`);
          return;
        }
        this.registry.updateStatus(e.identifier, {
          type: "error",
          error: sL,
          isRetryable: !0
        });
        return;
      }
      const n = this.mcpHostEnvironment;
      if (!n) throw new Error("McpProcessHostEnvironment is required to start MCP lifecycles");
      const s = await this.loadLifecycleModule();
      this.registerLifecycleOAuthProviderFactory(s);
      const i = this.lifecycles.get(e.identifier);
      if (i) {
        const c = i.getConnectPromise(),
          l = i.getConnectionState(),
          u = i.getAuthState();
        !c && s.shouldReconnectExistingLifecycle(l, u) ? (this.infoServer(e.identifier, `restarting retryable lifecycle for ${_e(e.identifier)}`), this.markServerUsed(e.identifier), i.connect(), await i.getConnectPromise()) : c && (await c);
        return;
      }
      if (await this.refreshReconnectConfig(s), !this.isCurrentConnectionGeneration(e.identifier, t)) return;
      const o = s2(e);
      this.infoServer(e.identifier, `connecting ${e.transport.type} for "${e.name}" (${_e(e.identifier)})`), this.emitStructuredServerLog({
        level: "info",
        identifier: e.identifier,
        event: "mcp_process_connect_start",
        message: `connecting ${e.transport.type} for "${e.name}" (${_e(e.identifier)})`,
        metadata: {
          serverName: e.name,
          transportType: e.transport.type
        }
      });
      const a = new s.ServerLifecycle(e.identifier, o, eL(s, e.identifier, o), n, this.lifecycleCallbacks, e.name);
      this.lifecycles.set(e.identifier, a), this.markServerUsed(e.identifier), a.connect(), await a.getConnectPromise();
    }
    stopConnection(e) {
      const t = _e(e),
        r = this.lifecycles.get(e);
      r && (r.dispose(), this.lifecycles.delete(e)), this.adapters.delete(e), this.rejectAdapterWaiters(e, new Error(`Connection stopped for server "${e}"`)), this.probePromises.delete(e), this.startConnectionPromises.delete(e), this.lastUsedAtMs.delete(e), this.inFlightOps.delete(e), this.lastOfferingsFetchedAtMs.delete(e), this.bumpConnectionGeneration(e), this.lifecycleModulePromise?.then(n => n.clearRetryAfterCooldown(e)), this.infoServer(e, `stopped connection: ${t}`);
    }
    getClient(e) {
      return this.adapters.get(e)?.client;
    }
    markServerUsed(e) {
      this.lastUsedAtMs.set(e, Date.now());
    }
    async withInFlightOp(e, t) {
      this.inFlightOps.set(e, (this.inFlightOps.get(e) ?? 0) + 1), this.markServerUsed(e);
      try {
        return await t();
      } finally {
        const r = (this.inFlightOps.get(e) ?? 1) - 1;
        r <= 0 ? this.inFlightOps.delete(e) : this.inFlightOps.set(e, r), this.markServerUsed(e);
      }
    }
    isRemoteHttpServer(e) {
      const t = this.lifecycles.get(e)?.getServerInfo().type;
      return t === "streamableHttp" || t === "sse";
    }
    sweepIdleConnections() {
      if (this._store.isDisposed || this.lifecycles.size === 0) return;
      const e = Date.now();
      for (const t of [...this.lifecycles.keys()]) {
        if ((this.inFlightOps.get(t) ?? 0) > 0 || !this.isRemoteHttpServer(t) || !this.registry.getServer(t) || this.startConnectionPromises.has(t)) continue;
        const r = this.lifecycles.get(t);
        if (r?.getConnectionState().type !== "connected") continue;
        const n = this.lastUsedAtMs.get(t) ?? e;
        e - n < cL || (this.infoServer(t, `idle-suspending transport after ${Math.round((e - n) / 1e3)}s idle: ${_e(t)}`), r.suspendTransport());
      }
    }
    getConnectionState(e) {
      return this.lifecycles.get(e)?.getConnectionState();
    }
    getAuthState(e) {
      return this.lifecycles.get(e)?.getAuthState();
    }
    getServerInfo(e, t) {
      return this.lifecycles.get(e)?.getServerInfo() ?? s2(t);
    }
    async probeConnection(e, t) {
      const r = this.probePromises.get(e);
      if (r) return r;
      const n = this.runProbeConnection(e, t);
      this.probePromises.set(e, n);
      try {
        await n;
      } finally {
        this.probePromises.get(e) === n && this.probePromises.delete(e);
      }
    }
    async runProbeConnection(e, t) {
      const r = _e(e),
        n = this.lifecycles.get(e);
      if (!n) return;
      const s = n.getConnectionState();
      if (!m_(s)) {
        this.traceServer(e, `health probe skipped for ${r} in ${s.type}; lifecycle retry will reconnect when eligible`);
        return;
      }
      this.traceServer(e, `health probe: ${r} reason=${t}`), n.enqueue([{
        target: "connection",
        kind: "health_probe_due"
      }]);
    }
    fastTrackPeriodicReconnect(e, t, r) {
      const n = _e(e),
        s = this.lifecycles.get(e);
      if (!s) return !1;
      const i = s.getConnectionState(),
        o = s.getAuthState();
      return Al(i, o, t) ? (this.traceServer(e, `fast-track periodic reconnect: ${n} reason=${r}`), s.enqueue([{
        target: "connection",
        kind: "connect_start"
      }]), !0) : !1;
    }
    resolveAdapterWaiters(e) {
      const t = this.adapterWaiters.get(e);
      if (t) {
        this.adapterWaiters.delete(e);
        for (const r of t) r.resolve();
      }
    }
    rejectAdapterWaiters(e, t) {
      const r = this.adapterWaiters.get(e);
      if (r) {
        this.adapterWaiters.delete(e);
        for (const n of r) n.reject(t);
      }
    }
    createAdapterWaiter(e) {
      if (this.adapters.has(e)) return {
        promise: Promise.resolve(),
        dispose: () => {}
      };
      let t;
      return {
        promise: new Promise((n, s) => {
          t = {
            resolve: n,
            reject: s
          };
          let i = this.adapterWaiters.get(e);
          i || (i = new Set(), this.adapterWaiters.set(e, i)), i.add(t);
        }),
        dispose: () => {
          if (!t) return;
          const n = this.adapterWaiters.get(e);
          n?.delete(t), n?.size === 0 && this.adapterWaiters.delete(e);
        }
      };
    }
    async waitForConnection(e, t = 1e4) {
      if (this.adapters.has(e)) return;
      const r = this.createAdapterWaiter(e);
      try {
        await tL(r.promise, t, `Timed out waiting for connection to "${e}"`);
      } finally {
        r.dispose();
      }
    }
    async getReadyAdapter(e) {
      if (this.markServerUsed(e), !this.adapters.has(e)) {
        const r = this.lifecycles.get(e);
        r?.getConnectionState().type === "dormant" && (this.infoServer(e, `resuming dormant transport on demand: ${_e(e)}`), r.connect());
      }
      await this.waitForConnection(e);
      const t = this.adapters.get(e);
      if (!t) throw new Error(`No active connection for server "${e}"`);
      return t;
    }
    createLeaseElicitationProvider(e, t, r) {
      return {
        elicit: async n => {
          try {
            return (await this.mcpHostEnvironment?.executeCommand("mcp.leaseElicitationRequest", {
              identifier: e,
              toolCallId: t,
              correlationId: r,
              request: {
                message: n.message,
                requestedSchema: n.requestedSchema
              }
            })) ?? {
              action: "decline"
            };
          } catch (s) {
            return this.warnServer(e, `lease elicitation unavailable for ${_e(e)}: ${s instanceof Error ? s.message : String(s)}`), {
              action: "decline"
            };
          }
        }
      };
    }
    classifyToolCallResult(e, t, r, n) {
      if (!t) return;
      const s = r?.result,
        i = t.getAuthState(),
        o = s != null && typeof s.error == "string" && s.content === void 0 ? s.error : void 0,
        a = um(o !== void 0 ? {
          result: void 0,
          error: new Error(o),
          authState: i
        } : {
          result: s != null ? {
            content: Array.isArray(s.content) ? s.content : void 0,
            isError: s.isError === !0
          } : void 0,
          error: n,
          authState: i
        });
      a.length > 0 && t.enqueue(a);
      const c = o ?? (n instanceof Error ? n.message : typeof n == "string" ? n : void 0),
        l = this.adapters.get(e);
      l && c !== void 0 && nL(c) && (l.invalidateToolsCache(), this._onToolsChanged?.(e));
    }
    maybeRefreshStaleCatalog(e) {
      const t = this.lastOfferingsFetchedAtMs.get(e);
      t === void 0 || Date.now() - t < lL || (this.adapters.get(e)?.invalidateToolsCache(), this._onToolsChanged?.(e));
    }
    isAwaitingInteractiveAuth(e) {
      return this.lifecycles.get(e)?.getAuthState().type === "needsUserAuth";
    }
    async callTool(e, t, r, n = {}) {
      return this.isAwaitingInteractiveAuth(e) ? (this.infoServer(e, `skipping tool call '${t}' while server awaits interactive OAuth: ${_e(e)}`), {
        result: {
          error: th
        }
      }) : this.withInFlightOp(e, async () => {
        const s = await this.getReadyAdapter(e),
          i = this.lifecycles.get(e),
          o = n.toolCallId && n.useLeaseElicitation ? this.createLeaseElicitationProvider(e, n.toolCallId, n.correlationId) : void 0,
          a = n.toolCallId;
        a && n.callerWindowId && n.callerWorkspaceId && this.toolCallTargets.set(a, {
          windowId: n.callerWindowId,
          workspaceId: n.callerWorkspaceId
        });
        try {
          const c = await s.callToolForUI(t, r, n.toolCallId, o);
          return this.classifyToolCallResult(e, i, c, void 0), this.maybeRefreshStaleCatalog(e), c;
        } catch (c) {
          throw this.classifyToolCallResult(e, i, void 0, c), c;
        } finally {
          a && this.toolCallTargets.delete(a);
        }
      });
    }
    getToolCallTarget(e) {
      return this.toolCallTargets.get(e);
    }
    async listOfferings(e) {
      return this.isAwaitingInteractiveAuth(e) ? (this.infoServer(e, `skipping listOfferings while server awaits interactive OAuth: ${_e(e)}`), {
        tools: [],
        resources: [],
        prompts: [],
        refreshState: "transient_degraded"
      }) : this.withInFlightOp(e, async () => {
        const t = await this.getReadyAdapter(e),
          r = this.lifecycles.get(e),
          [n, s] = await Promise.all([t.listOfferingsForUI(), t.getInstructionsForUI()]),
          i = Nm(n, r?.getServerInfo().type);
        if (r) {
          i.degradedReason && r.enqueue([{
            target: "connection",
            kind: "request_degraded",
            reason: i.degradedReason
          }]);
          const o = r.getAuthState(),
            a = rL(n);
          if (a !== void 0 || i.hasSuccessfulSubCall && o.type !== "expired" && o.type !== "needsUserAuth") {
            const c = dm({
              hasResults: i.hasResults,
              authError: a,
              authState: o
            });
            c.length > 0 && r.enqueue(c);
          }
        }
        return this.lastOfferingsFetchedAtMs.set(e, Date.now()), {
          tools: n.offerings.tools.map(o => ({
            ...o
          })),
          resources: n.offerings.resources.map(o => ({
            ...o
          })),
          prompts: n.offerings.prompts.map(o => ({
            ...o
          })),
          instructions: s.instructions,
          refreshState: i.wasAborted && !i.hasSuccessfulSubCall ? "aborted" : i.isAuthoritative ? "authoritative" : "transient_degraded"
        };
      });
    }
    async listToolsRaw(e) {
      return (await this.listOfferings(e)).tools;
    }
    async getInstructions(e) {
      if (this.isAwaitingInteractiveAuth(e)) {
        this.infoServer(e, `skipping getInstructions while server awaits interactive OAuth: ${_e(e)}`);
        return;
      }
      const t = this.adapters.get(e);
      if (t) return (await t.getInstructionsForUI()).instructions;
    }
    async getPrompt(e, t, r) {
      return this.isAwaitingInteractiveAuth(e) ? (this.infoServer(e, `skipping prompt '${t}' while server awaits interactive OAuth: ${_e(e)}`), {
        error: th
      }) : this.withInFlightOp(e, async () => (await (await this.getReadyAdapter(e)).getPromptForUI(t, r)).result);
    }
    async readResource(e, t) {
      return this.isAwaitingInteractiveAuth(e) ? (this.infoServer(e, `skipping resource read while server awaits interactive OAuth: ${_e(e)}`), {
        error: th
      }) : this.withInFlightOp(e, async () => (await (await this.getReadyAdapter(e)).readResourceForUI(t)).result);
    }
    resolveElicitation(e, t) {
      for (const r of this.lifecycles.values()) if (r.resolveElicitation(e, t)) return !0;
      return !1;
    }
    getOAuthStorage() {
      if (this.mcpOAuthStore) return {
        getGlobalState: e => this.mcpOAuthStore.getGlobalState(e),
        updateGlobalState: (e, t) => this.mcpOAuthStore.updateGlobalState(e, t),
        getSecret: e => this.mcpOAuthStore.getSecret(e),
        setSecret: (e, t) => this.mcpOAuthStore.setSecret(e, t),
        deleteSecret: e => this.mcpOAuthStore.deleteSecret(e),
        readAttempt: e => this.mcpOAuthStore.readAttempt(e),
        writeAttempt: (e, t) => this.mcpOAuthStore.writeAttempt(e, t),
        deleteAttempt: e => this.mcpOAuthStore.deleteAttempt(e)
      };
    }
    getLoopbackReturnToCursorUrl() {
      return `${ta.urlProtocol ?? "cursor"}://${xa}${Ma}`;
    }
    async handleLoopbackOAuthCallback(e) {
      const t = new URLSearchParams(e).get("state"),
        n = (t ? I4(t) : void 0)?.owner.workspaceId ?? "empty-window";
      return (await this.handleOAuthCallback({
        query: e,
        currentOwner: {
          workspaceId: n
        },
        redirectUrl: st,
        authorizationCodeEncoding: "decode-percent-encoded"
      })).kind === "handled";
    }
    async armCloudMcpOAuthLoopback(e) {
      await this.cancelCloudMcpOAuthLoopback(e);
      try {
        const t = this.getLoopbackReturnToCursorUrl(),
          r = await V4({
            claims: n => n === e.state,
            state: e.state,
            redirectUrl: st,
            timeoutMs: KO,
            registry: X4(),
            pages: {
              success: () => Gd(t),
              error: () => Kd(t)
            }
          });
        return this.pendingCloudLoopbackCallbacks.set(e.state, r), r.delivered.catch(() => {}), {
          kind: "armed"
        };
      } catch (t) {
        return this.logService.warn(`[McpConnectionManager] Failed to arm cloud MCP OAuth loopback: ${t instanceof Error ? t.message : String(t)}`), {
          kind: "unavailable",
          reason: "bind_failed",
          error: t instanceof Error ? t.message : String(t)
        };
      }
    }
    async awaitCloudMcpOAuthCallback(e) {
      const t = this.pendingCloudLoopbackCallbacks.get(e.state);
      if (!t) return {
        kind: "failed",
        reason: "not_armed"
      };
      try {
        return {
          kind: "delivered",
          authorizationCode: (await t.delivered).code
        };
      } catch (r) {
        const n = r instanceof Error ? r.message : String(r);
        return {
          kind: "failed",
          reason: n === On ? "superseded" : "timeout",
          error: n
        };
      } finally {
        this.pendingCloudLoopbackCallbacks.delete(e.state);
      }
    }
    async cancelCloudMcpOAuthLoopback(e) {
      const t = this.pendingCloudLoopbackCallbacks.get(e.state);
      t && (this.pendingCloudLoopbackCallbacks.delete(e.state), await t.cancel("cloud MCP login cancelled"));
    }
    async handleOAuthCallback(e) {
      const t = this.getOAuthStorage(),
        r = this.mcpOAuthStore;
      if (!t || !r) return {
        kind: "notHandled",
        reason: "attempt_not_found"
      };
      const n = new URLSearchParams(e.query).get("state");
      if (!n) return {
        kind: "notHandled",
        reason: "invalid_state"
      };
      const s = I4(n);
      if (!s) return {
        kind: "notHandled",
        reason: "invalid_state"
      };
      const i = await ZP(t, s, e.currentOwner);
      if (i.kind === "ignored") return {
        kind: "notHandled",
        reason: i.reason === "stale_missing_attempt" ? "attempt_not_found" : i.reason,
        identifier: i.identifier,
        attemptId: i.attemptId
      };
      if (i.kind === "error") return {
        kind: "error",
        reason: i.reason,
        identifier: i.identifier,
        attemptId: i.attemptId
      };
      const o = rO(e.query, e.authorizationCodeEncoding ?? "preserve-url-encoded");
      if (!o) return {
        kind: "error",
        reason: "missing_code",
        identifier: i.identifier,
        attemptId: i.attemptState.attemptId
      };
      const a = (i.attemptState.activeIdentifier !== void 0 ? this.registry.getServer(i.attemptState.activeIdentifier) : void 0) ?? this.registry.getServerByOAuthScopeKey(i.identifier);
      if (!a) return {
        kind: "notHandled",
        reason: "attempt_not_found",
        identifier: i.identifier,
        attemptId: i.attemptState.attemptId
      };
      const c = a.definition,
        l = await this.mcpHostEnvironment?.getDynamicConfigValue("mcp_oauth_sweep_config"),
        u = typeof l?.refreshLockTtlMs == "number" && l.refreshLockTtlMs > 0 ? l.refreshLockTtlMs : void 0,
        d = typeof l?.refreshLockMaxHoldMs == "number" && l.refreshLockMaxHoldMs > 0 ? l.refreshLockMaxHoldMs : void 0,
        f = i2({
          host: this.mcpHostEnvironment,
          identifier: a.identifier,
          serverUrl: i.serverUrl
        }),
        p = await this.mcpHostEnvironment?.getDynamicConfigValue(t2),
        g = D4({
          identifier: i.identifier,
          serverUrl: i.serverUrl,
          store: r,
          profileId: c.profileId,
          isDefaultProfile: c.isDefaultProfile,
          refreshLockTtlMs: u,
          refreshLockMaxHoldMs: d,
          getDynamicConfigValue: async _ => await this.mcpHostEnvironment?.getDynamicConfigValue(_),
          oauthHttpFetchBase: f,
          oauthHttpClientSurface: "mcp_process",
          authConfig: c.transport.type === "sse" || c.transport.type === "streamableHttp" ? c.transport.auth : void 0,
          callbackOwnerWorkspaceId: i.attemptState.owner.workspaceId,
          processRegistryKey: a.identifier,
          resolvedConfigHash: c.resolvedConfigHash,
          oauthAttemptId: i.attemptState.attemptId,
          attemptClientInformation: i.attemptState.clientInformation,
          redirectUrl: AS(n) === st ? di : e.redirectUrl === void 0 ? void 0 : await ra({
            serverUrl: i.serverUrl,
            redirectUrl: e.redirectUrl,
            fetchImpl: f,
            ipv4Hosts: p?.ipv4Hosts
          }),
          onNeedsAuth: _ => {
            this.registry.updateStatus(a.identifier, {
              type: "needsAuth",
              authorizationUrl: _
            });
          },
          onTokensSaved: () => {}
        });
      try {
        await tO({
          provider: g,
          transportServerUrl: i.transportServerUrl,
          authorizationCode: o,
          persistedAuthorizationServerUrl: i.attemptState.authorizationServerUrl
        }), await g.clearOAuthAttemptState(i.attemptState.attemptId);
        try {
          const _ = await g.tokens();
          ye({
            identifier: i.identifier,
            event: "mcp_oauth_callback_completion",
            fields: {
              ...Lf(_),
              ...Cf(i.serverUrl)
            }
          });
        } catch (_) {
          this.warnServer(a.identifier, `OAuth callback token snapshot failed after successful exchange: ${_ instanceof Error ? _.message : String(_)}`);
        }
        return this.registry.reload(a.identifier, c), {
          kind: "handled",
          identifier: a.identifier
        };
      } catch (_) {
        const m = _ instanceof Error ? _.message : String(_);
        return this.warnServer(a.identifier, `OAuth callback exchange failed for ${_e(i.identifier)}: ${m}`), this.registry.updateStatus(a.identifier, {
          type: "error",
          error: `OAuth token exchange failed: ${m}`
        }), await g.clearOAuthAttemptState(i.attemptState.attemptId).catch(v => {
          this.warnServer(a.identifier, `OAuth callback cleanup failed for ${_e(i.identifier)}: ${v instanceof Error ? v.message : String(v)}`);
        }), {
          kind: "error",
          reason: "exchange_failed",
          identifier: i.identifier,
          attemptId: i.attemptState.attemptId,
          error: m
        };
      }
    }
    dispose() {
      DO(), this.pendingCloudLoopbackCallbacks.clear();
      for (const e of [...this.lifecycles.keys()]) this.stopConnection(e);
      for (const e of [...this.adapterWaiters.keys()]) this.rejectAdapterWaiters(e, new Error(`Connection manager disposed while waiting for server "${e}"`));
      this.lifecycles.clear(), this.adapters.clear(), this.probePromises.clear(), this.startConnectionPromises.clear(), this.connectionGenerations.clear(), super.dispose();
    }
  };
h(), h();
import { createFetchPatch as dL, createProxyResolver as hL, LogLevel as Ln } from "@vscode/proxy-agent";
function fL(e) {
  switch (e.getLevel()) {
    case 0:
      return Ln.Trace;
    case 1:
      return Ln.Debug;
    case 2:
      return Ln.Info;
    case 3:
      return Ln.Warning;
    case 4:
      return Ln.Error;
    default:
      return Ln.Off;
  }
}
function pL(e) {
  if (!(e === void 0 || e.length === 0)) return /^Negotiate /i.test(e) ? e : `Negotiate ${e}`;
}
function gL(e) {
  const t = {},
    r = {};
  return async (n, s, i) => {
    const o = t[n];
    s !== void 0 && (t[n] = s);
    const a = s ?? o,
      c = Array.isArray(a) ? a : typeof a == "string" ? [a] : [];
    if (c.some(u => /^(Negotiate|Kerberos)( |$)/i.test(u)) && !i.kerberosRequested) {
      i.kerberosRequested = !0;
      try {
        return pL(await e.proxyService.lookupKerberosAuthorization(n));
      } catch (u) {
        e.logService.debug(`[McpProxyFetch] Kerberos proxy authorization failed: ${u instanceof Error ? u.message : String(u)}`);
      }
    }
    const l = c.find(u => /^Basic( |$)/i.test(u));
    if (l !== void 0) {
      const u = r[n];
      if (u !== void 0 && !i.basicAuthCacheUsed) return i.basicAuthCacheUsed = !0, u;
      i.basicAuthCacheUsed && delete r[n], i.basicAuthAttempt = (i.basicAuthAttempt ?? 0) + 1;
      const d = / realm="([^"]+)"/i.exec(l)?.[1] ?? "",
        f = new URL(n),
        p = {
          scheme: "basic",
          host: f.hostname,
          port: Number(f.port),
          realm: d,
          isProxy: !0,
          attempt: i.basicAuthAttempt
        },
        g = await e.proxyService.lookupAuthorization(p);
      if (g !== void 0) {
        const _ = `Basic ${Buffer.from(`${g.username}:${g.password}`).toString("base64")}`;
        return r[n] = _, _;
      }
    }
  };
}
var o2 = new WeakMap();
function _L(e, t) {
  let r = o2.get(e);
  return r === void 0 && (r = gL({
    proxyService: e,
    logService: t
  }), o2.set(e, r)), r;
}
function mL(e) {
  return {
    resolveProxy: t => e.proxyService.resolveProxy({
      windowId: e.ownerWindowId,
      url: t
    }),
    lookupProxyAuthorization: _L(e.proxyService, e.logService),
    getProxyURL: () => e.getConfig()?.proxyUrl,
    getProxySupport: () => e.getConfig()?.proxySupport ?? "override",
    getNoProxyConfig: () => {
      const t = e.getConfig()?.noProxy;
      return t !== void 0 ? [...t] : [];
    },
    isAdditionalFetchSupportEnabled: () => e.getConfig()?.fetchAdditionalSupport ?? !0,
    isWebSocketPatchEnabled: () => !1,
    addCertificatesV1: () => e.getConfig()?.systemCertificates ?? !0,
    addCertificatesV2: () => e.getConfig()?.experimentalSystemCertificatesV2 ?? !1,
    loadSystemCertificatesFromNode: () => !1,
    log: e.logService,
    getLogLevel: () => fL(e.logService),
    proxyResolveTelemetry: () => {},
    isUseHostProxyEnabled: () => e.getConfig()?.useHostProxy ?? !0,
    loadAdditionalCertificates: () => e.proxyService.loadCertificates(),
    env: process.env
  };
}
function vL(e, t, r, n, s) {
  s.info(`[McpProxyFetch] Built VS Code proxy-aware MCP fetch for ${e.identifier} (origin: ${If(e.serverUrl, {
    includePath: !1
  }).origin ?? "<unknown>"}, ownerWindowId: ${t ?? "<none>"})`);
  let i;
  const o = mL({
      ownerWindowId: t,
      getConfig: () => i,
      proxyService: n,
      logService: s
    }),
    {
      resolveProxyURL: a
    } = hL(o),
    l = dL(o, (u, d) => globalThis.fetch(u, d), a);
  return async (u, d) => (i = await n.getProxyConfig(), i.fetchAdditionalSupport ? l(u, d) : r(u, d));
}
h();
var a2 = {
  action: "decline"
};
function rh(e) {
  for (const t of e) {
    if (typeof t != "object" || t === null) continue;
    const r = t;
    if (typeof r.request?.id == "string") return r.request.id;
  }
}