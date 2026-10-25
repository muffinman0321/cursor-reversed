var Md = class extends xe {
  constructor(e, t, r, n) {
    super(), this.connectionManager = t, this.mcpOAuthStore = r, this.logService = n, this.ensureConnectedPromises = new Map(), this.reloadPromises = new Map(), this.pendingReloads = new Map(), this.lastNetworkResumeReconnectAtMsByIdentifier = new Map(), this.lastNonRetryableWakeReconnectAtMsByIdentifier = new Map(), this._onDidChangeStatus = this._register(new j()), this.onDidChangeStatus = this._onDidChangeStatus.event, this._onDidStopServer = this._register(new j()), this.onDidStopServer = this._onDidStopServer.event, this.registry = e, this._register(this.registry.onDidChangeStatus(s => {
      this.logService.trace(`[McpProcessServerService] status changed: ${s.identifier} \u2192 ${s.status.type}`), this._onDidChangeStatus.fire(s);
    })), this._register(this.registry.onDidStopServer(s => {
      this.logService.trace(`[McpProcessServerService] server stopped: ${s.identifier}`), this._onDidStopServer.fire(s);
    }));
  }
  async subscribe(e, t) {
    this.logService.trace(`[McpProcessServerService] subscribe: window=${e.windowId}, workspace=${e.workspaceId}, server=${e.identifier}`), this.registry.subscribe(e, t);
    const r = this.registry.getStatus(e.identifier);
    return this.toSubscribeResult(!0, r);
  }
  async unsubscribe(e) {
    this.logService.trace(`[McpProcessServerService] unsubscribe: window=${e.windowId}, workspace=${e.workspaceId}, server=${e.identifier}`), this.registry.unsubscribe(e);
  }
  async unsubscribeAllForWindow(e) {
    this.logService.trace(`[McpProcessServerService] unsubscribeAllForWindow: ${e}`), this.registry.unsubscribeAllForWindow(e);
  }
  async unsubscribeAllForWorkspace(e, t) {
    this.logService.trace(`[McpProcessServerService] unsubscribeAllForWorkspace: window=${e}, workspace=${t}`), this.registry.unsubscribeAllForWorkspace(e, t);
  }
  async ensureConnected(e, t, r) {
    this.logService.info(`[McpProcessServerService] ensureConnected: ${e.identifier} reason=${r}`), this.registry.subscribe(e, t);
    const n = this.registry.getStatus(e.identifier);
    if (n?.type === "connected" || n?.type === "degraded") return this.toSubscribeResult(!0, n);
    if (n?.type === "needsAuth" || n?.type === "error" && n.isRetryable === !1) return this.toSubscribeResult(!0, n);
    const s = this.ensureConnectedPromises.get(e.identifier);
    if (s) return s;
    const i = this.runEnsureConnected(e.identifier);
    this.ensureConnectedPromises.set(e.identifier, i);
    try {
      return await i;
    } finally {
      this.ensureConnectedPromises.get(e.identifier) === i && this.ensureConnectedPromises.delete(e.identifier);
    }
  }
  async reload(e, t, r = "unknown") {
    for (this.logService.info(`[McpProcessServerService] reload: ${e} reason=${r}`);;) {
      const s = this.reloadPromises.get(e);
      if (!s) break;
      if (!S4(r)) return this.pendingReloads.set(e, {
        definition: t,
        reason: r
      }), s;
      this.logService.info(`[McpProcessServerService] reload: ${e} waiting for an in-flight reload before starting its own`), await s.catch(() => {});
    }
    S4(r) && this.connectionManager.markNextConnectArmsLoopback(e);
    const n = this.runReload(e, t);
    this.reloadPromises.set(e, n);
    try {
      return await n;
    } finally {
      this.reloadPromises.get(e) === n && this.reloadPromises.delete(e);
      const s = this.pendingReloads.get(e);
      s && (this.pendingReloads.delete(e), this.reload(e, s.definition, s.reason).catch(i => {
        this.logService.warn(`[McpProcessServerService] pending reload failed for ${e}: ${i instanceof Error ? i.message : String(i)}`);
      }));
    }
  }
  async handleOAuthCallback(e) {
    return this.connectionManager.handleOAuthCallback(e);
  }
  async armCloudMcpOAuthLoopback(e) {
    return this.connectionManager.armCloudMcpOAuthLoopback(e);
  }
  async awaitCloudMcpOAuthCallback(e) {
    return this.connectionManager.awaitCloudMcpOAuthCallback(e);
  }
  async cancelCloudMcpOAuthLoopback(e) {
    return this.connectionManager.cancelCloudMcpOAuthLoopback(e);
  }
  async probeServers(e, t) {
    const r = e?.length ? e : this.registry.getActiveServers();
    this.logService.info(`[McpProcessServerService] probeServers: count=${r.length} reason=${t}`), await Promise.all(r.map(n => this.connectionManager.probeConnection(n, t).catch(s => {
      this.logService.warn(`[McpProcessServerService] probe failed for ${n}: ${s instanceof Error ? s.message : String(s)}`);
    })));
  }
  async reconnectServersInFailureState(e) {
    const t = Date.now();
    let r = 0;
    for (const n of this.registry.getActiveServers()) {
      const s = this.registry.getServer(n);
      if (!s) continue;
      const i = this.connectionManager.getConnectionState(n),
        o = this.connectionManager.getAuthState(n);
      if (i === void 0 || o === void 0) continue;
      const a = {
        identifier: n,
        serverInfo: this.connectionManager.getServerInfo(n, s.definition)
      };
      if (!Al(i, o, a)) continue;
      const c = v_(i, a),
        l = El(i),
        u = l ? this.lastNonRetryableWakeReconnectAtMsByIdentifier.get(n) : this.lastNetworkResumeReconnectAtMsByIdentifier.get(n);
      s_(t, u, c) || this.connectionManager.fastTrackPeriodicReconnect(n, a, e) && (l ? this.lastNonRetryableWakeReconnectAtMsByIdentifier.set(n, t) : this.lastNetworkResumeReconnectAtMsByIdentifier.set(n, t), r++);
    }
    return this.logService.info(`[McpProcessServerService] reconnectServersInFailureState: count=${r} reason=${e}`), r;
  }
  async runReload(e, t) {
    const r = this.registry.getStatus(e) !== void 0;
    if (this.registry.reload(e, t), this.registry.isOAuthScopeParked(t.oauthScopeKey ?? t.identifier)) return this.toSubscribeResult(r, this.registry.getStatus(e));
    await this.waitForConnectionSettled(e);
    const n = this.registry.getStatus(e);
    return this.toSubscribeResult(r, n);
  }
  async runEnsureConnected(e) {
    if (this.registry.isParked(e)) return this.toSubscribeResult(!0, this.registry.getStatus(e));
    const t = this.registry.getStatus(e);
    return t?.type === "initializing" ? (await this.waitForConnectionSettled(e), this.toSubscribeResult(!0, this.registry.getStatus(e))) : ((t?.type === "disconnected" || t?.type === "error" && t.isRetryable !== !1) && (this.registry.startConnection(e), await this.waitForConnectionSettled(e)), this.toSubscribeResult(!0, this.registry.getStatus(e)));
  }
  async waitForConnectionSettled(e) {
    const t = this.registry.getStatus(e);
    if (this.isConnectionSettledStatus(t)) return;
    let r;
    const n = new Promise(s => {
      r = this.registry.onDidChangeStatus(({
        identifier: i,
        status: o
      }) => {
        i === e && this.isConnectionSettledStatus(o) && s();
      });
    });
    try {
      await Promise.race([this.connectionManager.waitForConnection(e, 1e4), n]);
    } catch {} finally {
      r?.dispose();
    }
  }
  isConnectionSettledStatus(e) {
    return e?.type === "connected" || e?.type === "degraded" || e?.type === "needsAuth" || e?.type === "error" && e.isRetryable === !1;
  }
  toSubscribeResult(e, t) {
    return {
      success: e,
      connected: t?.type === "connected",
      statusType: t?.type,
      error: t?.type === "error" ? t.error : void 0
    };
  }
  async getStatus(e) {
    return this.registry.getStatus(e);
  }
  async getActiveServers() {
    return this.registry.getActiveServers();
  }
  async logoutServer(e) {
    const {
      identifier: t,
      processRegistryKey: r
    } = e;
    this.logService.info(`[McpProcessServerService] logoutServer: ${t} (processRegistryKey=${r ?? "none"})`), await this.clearIdentifierScopedOAuthState(e, "logout_clear_identifier");
    const n = r ?? this.registry.getServerByOAuthScopeKey(t)?.identifier ?? t;
    this.registry.stopConnection(n), this.registry.releaseOAuthScope(t);
  }
  async clearAllTokens(e) {
    const {
      identifier: t
    } = e;
    this.logService.info(`[McpProcessServerService] clearAllTokens: ${t}`), await this.clearIdentifierScopedOAuthState(e, "clear_all_tokens");
  }
  async stopAndParkServer(e) {
    const {
      identifier: t,
      processRegistryKey: r
    } = e;
    this.logService.info(`[McpProcessServerService] stopAndParkServer: ${t} (processRegistryKey=${r ?? "none"})`), this.registry.parkOAuthScope(t);
    const n = r !== void 0 ? this.registry.getServer(r) : void 0;
    n && (n.definition.oauthScopeKey ?? n.identifier) !== t && this.registry.stopConnection(n.identifier);
  }
  async releaseParkedServer(e) {
    this.logService.info(`[McpProcessServerService] releaseParkedServer: ${e.identifier}`), this.registry.releaseOAuthScope(e.identifier);
  }
  async clearAllTokensForProfile(e) {
    const t = o5(e),
      r = this.mcpOAuthStore;
    if (!r) return Gr({
      identifier: t,
      reason: "clear_all_tokens_for_profile",
      clearScope: "all",
      level: "info",
      fields: {
        isDefaultProfile: e.isDefaultProfile ?? !1,
        profileId: e.profileId,
        clearedKeysCount: 0,
        clearedTokenSecretsCount: 0,
        oauthStoreAvailable: !1
      }
    }), [];
    this.logService.info(`[McpProcessServerService] clearAllTokensForProfile: ${e.profileId ?? "default"} (isDefaultProfile=${e.isDefaultProfile ?? !1})`);
    const n = new Set();
    let s = 0;
    for (const i of await r.getGlobalStateKeys()) {
      const o = this.getOAuthKeyInProfileScope(i, e);
      !o || !this.isProfileClearableOAuthKey(o) || (await r.updateGlobalState(i, void 0), n.add(o));
    }
    for (const i of await r.getSecretKeys()) {
      const o = this.getOAuthKeyInProfileScope(i, e);
      !o || !this.isProfileClearableOAuthKey(o) || (await r.deleteSecret(i), n.add(o), o.includes(ee.TOKENS) && (s++, Gr({
        identifier: c5(o),
        reason: "clear_all_tokens_for_profile",
        clearScope: Mf(o),
        storageKey: o,
        fields: {
          profileId: e.profileId,
          isDefaultProfile: e.isDefaultProfile ?? !1
        }
      })));
    }
    Gr({
      identifier: t,
      reason: "clear_all_tokens_for_profile",
      clearScope: "all",
      level: "info",
      fields: {
        isDefaultProfile: e.isDefaultProfile ?? !1,
        profileId: e.profileId,
        clearedKeysCount: n.size,
        clearedTokenSecretsCount: s,
        oauthStoreAvailable: !0
      }
    }), await this.clearOAuthAttemptsForProfile(e);
    for (const i of this.registry.getActiveServers()) {
      const o = this.registry.getServer(i);
      o && this.isServerInProfileScope(o.definition, e) && this.registry.stopConnection(i);
    }
    return [...n];
  }
  async clearIdentifierScopedOAuthState({
    identifier: e,
    profileId: t,
    isDefaultProfile: r
  }, n) {
    const s = this.mcpOAuthStore;
    if (!s) return;
    const i = f => Cd({
        key: f,
        profileId: t,
        isDefaultProfile: r
      }),
      o = i(ke({
        baseKey: ee.SERVER_URL,
        identifier: e
      })),
      a = await s.getGlobalState(o),
      c = i(ke({
        baseKey: ee.TOKENS,
        identifier: e
      })),
      l = i(ke({
        baseKey: ee.CLIENT_INFORMATION,
        identifier: e
      })),
      u = i(ke({
        baseKey: ee.CODE_VERIFIER,
        identifier: e
      })),
      d = typeof a == "string" ? [i(mi({
        baseKey: ee.TOKENS,
        serverUrl: a
      })), i(mi({
        baseKey: ee.CLIENT_INFORMATION,
        serverUrl: a
      }))] : [];
    await Promise.all([s.deleteSecret(c), s.deleteSecret(l), s.deleteSecret(u), s.updateGlobalState(i(ke({
      baseKey: ee.CODE_VERIFIER,
      identifier: e
    })), void 0), s.updateGlobalState(o, void 0), s.updateGlobalState(i(ke({
      baseKey: ee.UPDATED_AT,
      identifier: e
    })), void 0), s.updateGlobalState(i(ke({
      baseKey: ee.OAUTH_RETENTION,
      identifier: e
    })), void 0), s.updateGlobalState(i(ke({
      baseKey: ee.GRANT_HOLD,
      identifier: e
    })), void 0), s.updateGlobalState(i(ke({
      baseKey: "mcp_tokens_canonical_migration_complete",
      identifier: e
    })), !0), s.updateGlobalState(i(ke({
      baseKey: "mcp_client_information_canonical_migration_complete",
      identifier: e
    })), !0), ...d.map(f => s.deleteSecret(f)), this.clearOAuthAttemptsForScope({
      identifier: e,
      profileId: t,
      isDefaultProfile: r
    })]), Gr({
      identifier: e,
      reason: n,
      clearScope: "all"
    });
  }
  getOAuthKeyInProfileScope(e, t) {
    if (!t.profileId || t.isDefaultProfile) return mP(e) ? void 0 : e;
    const r = vP({
      key: e,
      profileId: t.profileId,
      isDefaultProfile: t.isDefaultProfile
    });
    return r === e ? void 0 : r;
  }
  isProfileClearableOAuthKey(e) {
    const t = /^\[(?:[^\]]+|url:[^\]]+)\] (.+)$/.exec(e);
    return SP.has(t?.[1] ?? e);
  }
  isServerInProfileScope(e, t) {
    return !t.profileId || t.isDefaultProfile ? !e.profileId || e.isDefaultProfile === !0 : e.profileId === t.profileId && e.isDefaultProfile !== !0;
  }
  async clearOAuthAttemptsForScope({
    identifier: e,
    profileId: t,
    isDefaultProfile: r
  }) {
    const n = this.mcpOAuthStore;
    if (!n) return;
    const s = xd({
        profileId: t,
        isDefaultProfile: r
      }),
      i = await n.listAttempts();
    await Promise.all(i.map(async o => {
      if (!o || typeof o != "object") return;
      const a = o;
      a.identifier !== e || typeof a.attemptId != "string" || !this.isAttemptInScope(a.attemptId, s) || (await n.deleteAttempt(a.attemptId));
    }));
  }
  async clearOAuthAttemptsForProfile({
    profileId: e,
    isDefaultProfile: t
  }) {
    const r = this.mcpOAuthStore;
    if (!r) return;
    const n = xd({
        profileId: e,
        isDefaultProfile: t
      }),
      s = await r.listAttempts();
    for (const i of s) {
      if (!i || typeof i != "object") continue;
      const o = i;
      typeof o.attemptId != "string" || !this.isAttemptInScope(o.attemptId, n) || (await r.deleteAttempt(o.attemptId));
    }
  }
  isAttemptInScope(e, t) {
    return t ? e.startsWith(t) : !yP(e);
  }
};
Md = Y([si(3, Lr)], Md), h();
var Dd = class extends xe {
  constructor(e, t) {
    super(), this.registry = e, this.logService = t, this._onDidChangeConnectionState = this._register(new j()), this.onDidChangeConnectionState = this._onDidChangeConnectionState.event, this._register(this.registry.onDidChangeStatus(r => {
      this._onDidChangeConnectionState.fire({
        identifier: r.identifier,
        state: r.status.type
      });
    }));
  }
  async start(e) {
    this.logService.info(`[McpProcessLifecycle] manual start: ${e}`), this.registry.startConnection(e);
  }
  async stop(e) {
    this.logService.info(`[McpProcessLifecycle] manual stop: ${e}`), this.registry.stopConnection(e);
  }
  async restart(e) {
    this.logService.info(`[McpProcessLifecycle] manual restart: ${e}`);
    const t = this.registry.getServer(e);
    t && this.registry.reload(e, t.definition);
  }
};
Dd = Y([si(1, Lr)], Dd), h();
function bP(e) {
  return e.type;
}
function wP(e) {
  switch (e.type) {
    case "degraded":
      return e.reason;
    case "error":
      return e.error;
    case "needsAuth":
      return e.authorizationUrl;
    default:
      return;
  }
}
function EP(e) {
  return e.type === "error" ? e.isRetryable : void 0;
}
function b4(e) {
  if (e !== void 0) try {
    return JSON.parse(e);
  } catch {
    return;
  }
}
function AP(e) {
  return e.map(t => ({
    name: t.name,
    description: t.description,
    inputSchema: b4(t.parameters),
    outputSchema: b4(t.outputSchema),
    title: t.title,
    annotations: t.annotations,
    _meta: t._meta
  }));
}
function RP(e) {
  return (e ?? []).map(t => ({
    uri: t.uri,
    name: t.name,
    description: t.description,
    mimeType: t.mimeType
  }));
}
function TP(e) {
  return (e ?? []).map(t => ({
    name: t.name,
    description: t.description,
    arguments: t.arguments
  }));
}
var kP = 10,
  Nd = class extends xe {
    constructor(e, t, r) {
      super(), this.registry = e, this.connectionManager = t, this.logService = r, this.snapshotEpoch = Date.now(), this.revisionCounter = 0, this.snapshots = new Map(), this.refreshPromises = new Map(), this.pendingFollowUpRefreshes = new Set(), this.refreshLimiter = this._register(new b3(kP)), this._onDidReceiveSnapshots = this._register(new j()), this.onDidReceiveSnapshots = this._onDidReceiveSnapshots.event, this._register(this.registry.onDidChangeStatus(({
        identifier: n,
        status: s
      }) => {
        this.registry.hasSubscribers(n) && (this.publishStatusSnapshot(n, s), s.type === "connected" && this.shouldRefreshOnConnect(n) && this.refreshSnapshot(n));
      })), this._register(this.registry.onDidTouchServer(({
        identifier: n,
        status: s
      }) => {
        this.registry.hasSubscribers(n) && this.publishTouchedServerSnapshot(n, s);
      })), this._register(this.registry.onDidRemoveServer(({
        identifier: n
      }) => {
        this.snapshots.delete(n), this.refreshPromises.delete(n), this.pendingFollowUpRefreshes.delete(n);
      }));
      for (const n of this.registry.getActiveServers()) {
        const s = this.registry.getServer(n);
        s && this.registry.hasSubscribers(n) && this.publishTouchedServerSnapshot(n, s.status);
      }
    }
    async getSnapshots(e) {
      if (e === void 0) {
        const t = [];
        for (const [r, n] of this.snapshots) this.registry.hasSubscribers(r) && t.push(n);
        return t;
      }
      return e.flatMap(t => {
        const r = this.snapshots.get(t);
        return !r || !this.registry.hasSubscribers(t) ? [] : [r];
      });
    }
    async refreshSnapshot(e) {
      const t = this.refreshPromises.get(e);
      return t ? (this.pendingFollowUpRefreshes.add(e), t) : this.startRefreshSnapshot(e);
    }
    pushSnapshots(e) {
      for (const t of e) this.storeAndEmit(t);
    }
    notifyToolsChanged(e) {
      const t = this.registry.getStatus(e);
      t?.type !== "connected" && t?.type !== "degraded" || this.refreshSnapshot(e);
    }
    shouldRefreshOnConnect(e) {
      return !this.hasPopulatedCatalogSnapshot(e);
    }
    hasPopulatedCatalogSnapshot(e) {
      const t = this.snapshots.get(e);
      return t ? t.tools.length > 0 || t.resources.length > 0 || t.prompts.length > 0 || t.instructions !== void 0 : !1;
    }
    startRefreshSnapshot(e) {
      if (this._store.isDisposed) return Promise.resolve(void 0);
      const t = this.refreshLimiter.queue(() => this.doRefreshSnapshot(e)).finally(() => {
        this.refreshPromises.delete(e), !this._store.isDisposed && this.pendingFollowUpRefreshes.delete(e) && this.registry.getServer(e) && this.startRefreshSnapshot(e);
      });
      return this.refreshPromises.set(e, t), t;
    }
    async doRefreshSnapshot(e) {
      const t = this.registry.getServer(e);
      if (t) try {
        const r = await this.connectionManager.listOfferings(e),
          n = this.registry.getServer(e);
        if (!n || !this.registry.hasSubscribers(e)) return;
        const s = r.refreshState;
        if (s === "aborted") return this.snapshots.get(e);
        const i = this.snapshots.get(e),
          o = r.tools.length === 0 && (r.resources?.length ?? 0) === 0 && (r.prompts?.length ?? 0) === 0 && r.instructions === void 0;
        if (s === "transient_degraded" && o && i !== void 0) {
          const c = this.createSnapshot(e, n.status, void 0, i);
          return this.storeAndEmit(c), c;
        }
        const a = this.createSnapshot(e, n.status, r);
        return this.storeAndEmit(a), a;
      } catch (r) {
        return this.logService.warn(`[McpProcessSnapshotService] failed to refresh snapshot for ${e}:`, r), this.publishStatusSnapshot(e, t.status);
      }
    }
    publishStatusSnapshot(e, t) {
      if (!this.registry.getServer(e)) return;
      const n = this.snapshots.get(e),
        s = this.createSnapshot(e, t, void 0, n);
      return this.storeAndEmit(s), s;
    }
    publishTouchedServerSnapshot(e, t) {
      const r = this.snapshots.get(e);
      if (r) return this.storeAndEmit(r), r;
      const n = this.publishStatusSnapshot(e, t);
      return t.type === "connected" && this.refreshSnapshot(e), n;
    }
    createSnapshot(e, t, r, n) {
      const s = this.registry.getServer(e);
      return {
        serverIdentifier: e,
        serverName: s?.definition.name ?? n?.serverName ?? e,
        snapshotEpoch: this.snapshotEpoch,
        snapshotRevision: this.nextRevision(),
        status: bP(t),
        statusDetail: wP(t),
        statusRetryable: EP(t),
        tools: r ? AP(r.tools) : n?.tools ?? [],
        resources: r ? RP(r.resources) : n?.resources ?? [],
        prompts: r ? TP(r.prompts) : n?.prompts ?? [],
        instructions: r ? r.instructions : n?.instructions
      };
    }
    nextRevision() {
      return this.revisionCounter += 1, this.revisionCounter;
    }
    storeAndEmit(e) {
      this.registry.hasSubscribers(e.serverIdentifier) && (this.snapshots.set(e.serverIdentifier, e), this._onDidReceiveSnapshots.fire([e]));
    }
  };
Nd = Y([si(2, Lr)], Nd), h();
var Ud = class extends xe {
  constructor(e, t) {
    super(), this.connectionManager = e, this.logService = t, this._onDidChangeTools = this._register(new j()), this.onDidChangeTools = this._onDidChangeTools.event, this.listOfferingsPromises = new Map();
  }
  async callTool(e) {
    return this.logService.trace(`[McpProcessToolService] callTool: ${e.identifier}/${e.toolName}`), this.connectionManager.callTool(e.identifier, e.toolName, e.args, {
      toolCallId: e.toolCallId,
      useLeaseElicitation: e.useLeaseElicitation,
      correlationId: e.correlationId,
      callerWindowId: e.callerWindowId,
      callerWorkspaceId: e.callerWorkspaceId
    });
  }
  async listOfferings(e) {
    this.logService.trace(`[McpProcessToolService] listOfferings: ${e}`);
    const t = this.listOfferingsPromises.get(e);
    if (t) return t;
    const r = this.connectionManager.listOfferings(e);
    this.listOfferingsPromises.set(e, r);
    try {
      return await r;
    } finally {
      this.listOfferingsPromises.get(e) === r && this.listOfferingsPromises.delete(e);
    }
  }
  async listToolsRaw(e) {
    return this.logService.trace(`[McpProcessToolService] listToolsRaw: ${e}`), this.connectionManager.listToolsRaw(e);
  }
  async getInstructions(e) {
    return this.logService.trace(`[McpProcessToolService] getInstructions: ${e}`), this.connectionManager.getInstructions(e);
  }
  async getPrompt(e, t, r) {
    return this.logService.trace(`[McpProcessToolService] getPrompt: ${e}/${t}`), this.connectionManager.getPrompt(e, t, r);
  }
  async readResource(e, t) {
    return this.logService.trace(`[McpProcessToolService] readResource: ${e}/${t}`), this.connectionManager.readResource(e, t);
  }
  notifyToolsChanged(e) {
    this._onDidChangeTools.fire({
      identifier: e
    });
  }
};
Ud = Y([si(1, Lr)], Ud), h(), h();
var IP = 3e4;
function w4(e) {
  return `${e.windowId}::${e.workspaceId}::${e.identifier}`;
}
function na(e) {
  return e.oauthScopeKey ?? e.identifier;
}
var PP = class extends xe {
  constructor(e = IP) {
    super(), this.graceMs = e, this.servers = new Map(), this.parkedOAuthScopeKeys = new Set(), this._onDidChangeStatus = this._register(new j()), this.onDidChangeStatus = this._onDidChangeStatus.event, this._onDidRequestStart = this._register(new j()), this.onDidRequestStart = this._onDidRequestStart.event, this._onDidRequestStop = this._register(new j()), this.onDidRequestStop = this._onDidRequestStop.event, this._onDidTouchServer = this._register(new j()), this.onDidTouchServer = this._onDidTouchServer.event, this._onDidStopServer = this._register(new j()), this.onDidStopServer = this._onDidStopServer.event, this._onDidRemoveServer = this._register(new j()), this.onDidRemoveServer = this._onDidRemoveServer.event;
  }
  subscribe(e, t) {
    const r = w4(e);
    let n = this.servers.get(t.identifier);
    if (n) {
      n.graceTimer !== void 0 && (clearTimeout(n.graceTimer), n.graceTimer = void 0), n.subscriptions.set(r, e), n.definition = t, this._onDidTouchServer.fire({
        identifier: t.identifier,
        status: n.status
      });
      return;
    }
    const s = this.parkedOAuthScopeKeys.has(na(t));
    n = {
      identifier: t.identifier,
      definition: t,
      status: s ? {
        type: "disconnected"
      } : {
        type: "initializing"
      },
      subscriptions: new Map([[r, e]]),
      graceTimer: void 0
    }, this.servers.set(t.identifier, n), this._onDidChangeStatus.fire({
      identifier: t.identifier,
      status: n.status
    }), s || this._onDidRequestStart.fire(t);
  }
  unsubscribe(e) {
    const t = w4(e),
      r = this.servers.get(e.identifier);
    r && (r.subscriptions.delete(t), r.subscriptions.size === 0 && r.graceTimer === void 0 && (r.graceTimer = setTimeout(() => {
      this.stopAndRemove(e.identifier);
    }, this.graceMs)));
  }
  unsubscribeAllForWindow(e) {
    for (const t of this.servers.values()) {
      const r = [];
      for (const [n, s] of t.subscriptions) s.windowId === e && r.push(n);
      for (const n of r) t.subscriptions.delete(n);
      t.subscriptions.size === 0 && t.graceTimer === void 0 && (t.graceTimer = setTimeout(() => {
        this.stopAndRemove(t.identifier);
      }, this.graceMs));
    }
  }
  unsubscribeAllForWorkspace(e, t) {
    for (const r of this.servers.values()) {
      const n = [];
      for (const [s, i] of r.subscriptions) i.windowId === e && i.workspaceId === t && n.push(s);
      for (const s of n) r.subscriptions.delete(s);
      r.subscriptions.size === 0 && r.graceTimer === void 0 && (r.graceTimer = setTimeout(() => {
        this.stopAndRemove(r.identifier);
      }, this.graceMs));
    }
  }
  reload(e, t) {
    const r = this.servers.get(e);
    if (r) {
      if (r.graceTimer !== void 0 && (clearTimeout(r.graceTimer), r.graceTimer = void 0), r.definition = t, this.isParked(e)) {
        this.updateStatus(e, {
          type: "disconnected"
        }), this._onDidRequestStop.fire({
          identifier: e
        });
        return;
      }
      this.updateStatus(e, {
        type: "initializing"
      }), this._onDidRequestStop.fire({
        identifier: e
      }), this._onDidRequestStart.fire(t);
    }
  }
  startConnection(e) {
    const t = this.servers.get(e);
    t && (t.graceTimer !== void 0 && (clearTimeout(t.graceTimer), t.graceTimer = void 0), !this.isParked(e) && (this.updateStatus(e, {
      type: "initializing"
    }), this._onDidRequestStart.fire(t.definition)));
  }
  parkOAuthScope(e) {
    this.parkedOAuthScopeKeys.add(e);
    for (const t of [...this.servers.values()]) na(t.definition) === e && this.stopConnection(t.identifier);
  }
  releaseOAuthScope(e) {
    if (this.parkedOAuthScopeKeys.delete(e)) for (const t of [...this.servers.values()]) na(t.definition) === e && t.subscriptions.size > 0 && this.startConnection(t.identifier);
  }
  isOAuthScopeParked(e) {
    return this.parkedOAuthScopeKeys.has(e);
  }
  isParked(e) {
    const t = this.servers.get(e);
    return t !== void 0 && this.parkedOAuthScopeKeys.has(na(t.definition));
  }
  updateStatus(e, t) {
    const r = this.servers.get(e);
    r && (r.status = t, this._onDidChangeStatus.fire({
      identifier: e,
      status: t
    }));
  }
  getStatus(e) {
    return this.servers.get(e)?.status;
  }
  getServer(e) {
    return this.servers.get(e);
  }
  getServerByOAuthScopeKey(e) {
    const t = [];
    for (const s of this.servers.values()) (s.definition.oauthScopeKey ?? s.identifier) === e && t.push(s);
    if (t.length <= 1) return t[0];
    const r = t.find(s => s.status.type === "needsAuth");
    if (r) return r;
    const n = t.find(s => s.graceTimer === void 0);
    return n || t[0];
  }
  getActiveServers() {
    return [...this.servers.keys()];
  }
  hasSubscribers(e) {
    const t = this.servers.get(e);
    return t !== void 0 && t.subscriptions.size > 0;
  }
  getSubscriberCount(e) {
    return this.servers.get(e)?.subscriptions.size ?? 0;
  }
  getFirstSubscriberWorkspaceId(e) {
    const t = this.servers.get(e);
    if (t) return t.subscriptions.values().next().value?.workspaceId;
  }
  getFirstSubscriber(e) {
    const t = this.servers.get(e);
    if (t) return t.subscriptions.values().next().value;
  }
  stopConnection(e) {
    const t = this.servers.get(e);
    if (t) {
      if (t.subscriptions.size === 0) {
        this.stopAndRemove(e);
        return;
      }
      t.graceTimer !== void 0 && (clearTimeout(t.graceTimer), t.graceTimer = void 0), this.updateStatus(e, {
        type: "disconnected"
      }), this._onDidRequestStop.fire({
        identifier: e
      });
    }
  }
  stopAndRemove(e) {
    const t = this.servers.get(e);
    t && (t.graceTimer !== void 0 && (clearTimeout(t.graceTimer), t.graceTimer = void 0), this.updateStatus(e, {
      type: "disconnected"
    }), this._onDidRequestStop.fire({
      identifier: e
    }), this._onDidStopServer.fire({
      identifier: e
    }), this.servers.delete(e), this._onDidRemoveServer.fire({
      identifier: e
    }));
  }
  dispose() {
    for (const e of this.servers.values()) e.graceTimer !== void 0 && (clearTimeout(e.graceTimer), e.graceTimer = void 0);
    this.servers.clear(), this.parkedOAuthScopeKeys.clear(), super.dispose();
  }
};
h(), Be(), h(), h(), Be(), Bl(), Gt(), Nf(), Ya(), Qa(), h(), Be();
var $d = class extends Error {
  constructor(e) {
    super(`${e} must be authorized by the Cursor backend: its token endpoint requires client credentials held server-side. Connect this server from the cloud MCP surface (Cursor Settings, or the dashboard) instead of a local mcp.json entry.`), this.name = "McpBackendOnlyTokenExchangeError";
  }
};
function E4(e) {
  return Ta(e)?.backendOnlyTokenExchange === !0;
}
function OP(e) {
  if (E4(e)) throw new $d(e);
}
async function LP(e, t) {
  OP(e);
  const r = await Gs(e, t);
  if (r?.backendOnlyTokenExchange === !0) throw new $d(e);
  if (r === void 0 && Ra(e) !== void 0) throw new Error(`Could not read ${e}'s provider metadata to determine how its tokens must be exchanged; not spending the authorization code. Retry the connection.`);
}
function CP(e) {
  if (E4(e)) return () => {
    throw new $d(e);
  };
}
h();
function xP(e) {
  return new RegExp(`(?:^|&)${e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}=([^&]*)`);
}
function A4(e) {
  return e.query.match(xP(e.key))?.[1];
}
function R4(e) {
  if (e !== void 0) try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Ks(e) {
  return R4(A4(e));
}
function MP(e) {
  return e.startsWith("?") ? e.slice(1) : e;
}
h(), Be(), za();
function T4(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function k4(e) {
  if (!(!T4(e) || typeof e.workspaceId != "string")) return {
    workspaceId: e.workspaceId
  };
}
function DP(e) {
  if (!T4(e) || typeof e.id != "string") return;
  const t = k4(e.owner);
  if (!t || e.attemptId !== void 0 && typeof e.attemptId != "string") return;
  const r = e.surface === "mcp_process" || e.surface === "exthost" ? e.surface : void 0;
  return {
    id: e.id,
    owner: t,
    ...(e.attemptId !== void 0 ? {
      attemptId: e.attemptId
    } : {}),
    ...(r !== void 0 ? {
      surface: r
    } : {})
  };
}
function NP(e, t, r, n) {
  const s = {
    id: e,
    owner: t,
    ...(r !== void 0 ? {
      attemptId: r
    } : {}),
    ...(n?.surface !== void 0 ? {
      surface: n.surface
    } : {})
  };
  return Of(JSON.stringify(s));
}
function I4(e) {
  try {
    return DP(JSON.parse(n5(RS(e))));
  } catch {
    return;
  }
}
Qe(), Ga(), Wl(), hs(), h();
var sa = new Map();
function UP(e, t) {
  const n = (sa.get(e) ?? Promise.resolve()).catch(() => {}).then(t);
  return sa.set(e, n), n.finally(() => {
    sa.get(e) === n && sa.delete(e);
  });
}
Wl();
var $P = 1e4,
  FP = 12e4;
function HP(e, t, r) {
  return e === "identifier" ? t : wt(r);
}
function BP(e, t, r) {
  return `mcp_oauth_refresh_lock::${HP(e, t, r)}`;
}
function Fd(e) {
  if (e !== void 0) try {
    return JSON.parse(e);
  } catch {
    return;
  }
}
function Hd(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Bd(e) {
  return Array.isArray(e) && e.every(t => typeof t == "string");
}
function P4(e) {
  return typeof e == "number" && Number.isFinite(e);
}
function ia(e) {
  return typeof e == "string" ? e : void 0;
}
function zP(e) {
  return typeof e == "boolean" ? e : void 0;
}
function O4() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  const e = new Uint8Array(16);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(e);else for (let r = 0; r < e.length; r++) e[r] = Math.floor(Math.random() * 256);
  e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
  const t = Array.from(e, r => r.toString(16).padStart(2, "0")).join("");
  return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
function L4() {
  return `${O4()}:${Date.now()}`;
}
function WP(e) {
  const t = e.lastIndexOf(":");
  return t <= 0 ? L4() : `${e.slice(0, t)}:${Date.now()}`;
}
function C4(e) {
  const t = e.lastIndexOf(":");
  if (t < 0) return 0;
  const r = parseInt(e.slice(t + 1), 10);
  return Number.isFinite(r) ? r : 0;
}
function GP(e) {
  if (!Hd(e) || !P4(e.clearedAtMs) || !P4(e.expiresAtMs)) return;
  const t = ia(e.normalizedServerUrl),
    r = ia(e.serverOrigin),
    n = ia(e.clientId),
    s = ia(e.authHash),
    i = zP(e.expiredTombstone);
  return {
    clearedAtMs: e.clearedAtMs,
    expiresAtMs: e.expiresAtMs,
    ...(t !== void 0 ? {
      normalizedServerUrl: t
    } : {}),
    ...(r !== void 0 ? {
      serverOrigin: r
    } : {}),
    ...(n !== void 0 ? {
      clientId: n
    } : {}),
    ...(s !== void 0 ? {
      authHash: s
    } : {}),
    ...(i !== void 0 ? {
      expiredTombstone: i
    } : {})
  };
}
function KP(e) {
  if (!e) return;
  const t = JSON.stringify(Object.keys(e).sort().reduce((n, s) => (n[s] = e[s], n), {}));
  let r = 0;
  for (let n = 0; n < t.length; n++) {
    const s = t.charCodeAt(n);
    r = (r << 5) - r + s | 0;
  }
  return r.toString(36);
}
function qP(e) {
  if (!Hd(e) || typeof e.client_id != "string") return;
  const t = {
    ...e,
    client_id: e.client_id
  };
  if (!(e.client_secret !== void 0 && typeof e.client_secret != "string") && !(e.redirect_uris !== void 0 && !Bd(e.redirect_uris)) && !(e.grant_types !== void 0 && !Bd(e.grant_types)) && !(e.response_types !== void 0 && !Bd(e.response_types))) return t;
}
function jP(e) {
  if (!Hd(e) || typeof e.attemptId != "string" || typeof e.identifier != "string" || typeof e.createdAtMs != "number") return;
  const t = k4(e.owner);
  if (!t) return;
  const r = e.clientInformation !== void 0 ? qP(e.clientInformation) : void 0;
  if (!(e.clientInformation !== void 0 && r === void 0)) return {
    attemptId: e.attemptId,
    identifier: e.identifier,
    owner: t,
    createdAtMs: e.createdAtMs,
    ...(typeof e.serverUrl == "string" ? {
      serverUrl: e.serverUrl
    } : {}),
    ...(typeof e.transportServerUrl == "string" ? {
      transportServerUrl: e.transportServerUrl
    } : {}),
    ...(typeof e.codeVerifier == "string" ? {
      codeVerifier: e.codeVerifier
    } : {}),
    ...(r ? {
      clientInformation: r
    } : {}),
    ...(typeof e.authorizationServerUrl == "string" ? {
      authorizationServerUrl: e.authorizationServerUrl
    } : {}),
    ...(typeof e.activeIdentifier == "string" ? {
      activeIdentifier: e.activeIdentifier
    } : {})
  };
}
function VP(e) {
  if (!e || !("client_secret" in e)) return e;
  const {
    client_secret: t,
    ...r
  } = e;
  return r;
}
function x4(e) {
  try {
    const t = new URL(e);
    return {
      normalizedServerUrl: wt(e),
      serverOrigin: t.origin
    };
  } catch {
    return;
  }
}
function YP(e) {
  const t = x4(e.serverUrl);
  return {
    ...(t ? {
      normalizedServerUrl: t.normalizedServerUrl,
      serverOrigin: t.serverOrigin
    } : {}),
    ...(e.clientId !== void 0 ? {
      clientId: e.clientId
    } : {}),
    ...(e.authHash !== void 0 ? {
      authHash: e.authHash
    } : {})
  };
}
function XP(e, t) {
  const r = YP(t);
  return e.normalizedServerUrl === r.normalizedServerUrl && e.clientId === r.clientId && e.authHash === r.authHash;
}
async function zd(e, t) {
  return jP(await e.readAttempt(t));
}