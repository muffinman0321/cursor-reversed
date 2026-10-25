Ter.ENV_PREWARM_DISPOSE_DELAY_MS = 16 * 1e3, Ter = Ae([TH(0, $sn), TH(1, i0), TH(2, tg), TH(3, yi), TH(4, qh), TH(5, Mh), TH(6, H9b), TH(7, WD), TH(8, Pr), TH(9, no), TH(10, sN), TH(11, JB), TH(12, Ni), TH(13, NM), TH(14, Vr), TH(15, rh), TH(16, sr), TH(17, kJs), TH(18, ts), TH(19, fi), TH(20, Sie), TH(21, zT)], Ter), qf(), jp(), rNn(), E(), jD(), Xi(), Ve(), bi(), E();
var $ny = {
    request: "vscode:createSharedProcessChannelConnection",
    response: "vscode:createSharedProcessChannelConnectionResult"
  },
  Hny = {
    request: "vscode:createSharedProcessRawConnection",
    response: "vscode:createSharedProcessRawConnectionResult"
  };
uP(), Xn();
var Rio = class extends at {
  constructor(t, e, n = qQe) {
    super(), this.windowId = t, this.logService = e, this.acquireMessagePort = n, this.connection = this._register(new ei()), this.restoredBarrier = new b8();
  }
  async connect() {
    this.logService.trace("Renderer->SharedProcess#connect");
    const t = pd(2e3);
    try {
      await Promise.race([this.restoredBarrier.wait(), t]);
    } finally {
      t.cancel();
    }
    if (this._store.isDisposed) throw new Mc();
    ad("code/willConnectSharedProcess"), this.logService.trace("Renderer->SharedProcess#connect: before acquirePort");
    const e = await this.acquireMessagePort($ny.request, $ny.response);
    if (ad("code/didConnectSharedProcess"), this.logService.trace("Renderer->SharedProcess#connect: connection established"), this._store.isDisposed) throw e.close(), new Mc();
    const n = new Ion(e, `window:${this.windowId}`);
    return this.connection.value = n, n;
  }
  async start() {
    await this.ensureConnection();
  }
  stop() {
    this.connection.clear(), this.withSharedProcessConnection = void 0;
  }
  notifyRestored() {
    this.restoredBarrier.isOpen() || this.restoredBarrier.open();
  }
  getChannel(t) {
    return vrs(this.ensureConnection().then(e => e.getChannel(t)));
  }
  registerChannel(t, e) {
    this.ensureConnection().then(n => n.registerChannel(t, e));
  }
  async createRawConnection() {
    await this.ensureConnection(), this.logService.trace("Renderer->SharedProcess#createRawConnection: before acquirePort");
    const t = await qQe(Hny.request, Hny.response);
    return this.logService.trace("Renderer->SharedProcess#createRawConnection: connection established"), t;
  }
  ensureConnection() {
    return this.withSharedProcessConnection || (this.withSharedProcessConnection = this.connect()), this.withSharedProcessConnection;
  }
};
Rio = Ae([F(1, Ni)], Rio), aIt(), E(), Xi(), bi(), Ve(), E(), Xn();
var l4x = {
    entrypointLoaded: "entrypoint_loaded",
    configWaitStarted: "config_wait_started",
    configReceived: "config_received",
    mainEntered: "main_entered",
    beforeIpcReady: "before_ipc_ready",
    afterIpcReady: "after_ipc_ready",
    initServicesStart: "init_services_start",
    initServicesEnd: "init_services_end",
    initChannelsStart: "init_channels_start",
    initChannelsEnd: "init_channels_end",
    beforeInitDone: "before_init_done",
    afterInitDone: "after_init_done",
    initFailed: "init_failed"
  },
  Yu2 = new Set(Object.values(l4x)),
  Wny = {
    request: "vscode:createMcpProcessChannelConnection",
    response: "vscode:createMcpProcessChannelConnectionResult"
  },
  Gny = {
    request: "vscode:createMcpProcessRawConnection",
    response: "vscode:createMcpProcessRawConnectionResult"
  },
  X8e = {
    diagnostics: "mcp.diagnostics",
    servers: "mcp.servers",
    lifecycle: "mcp.lifecycle",
    tools: "mcp.tools",
    snapshots: "mcp.snapshots",
    auth: "mcp.auth",
    elicitation: "mcp.elicitation",
    commandBridge: "mcpProcessCommandBridge",
    structuredLogs: "mcp.structuredLogs",
    experiments: "mcp.experiments",
    networkControls: "mcp.networkControls",
    networkResume: "mcp.networkResume",
    proxy: "mcp.proxy"
  },
  Xu2 = 600 * 1e3;
uP(), Xn(), qt();
function c4x(t, e) {
  for (const [n, i] of e) t.registerChannel(n, i);
}
var Pio = class extends at {
  constructor(t, e, n = qQe) {
    super(), this.windowId = t, this.logService = e, this.acquireMessagePort = n, this.connection = this._register(new ei()), this.pendingChannels = new Map(), this.activeListens = new Set(), this.restoredBarrier = new b8(), this._register(On(() => {
      for (const i of this.activeListens) i.relay.dispose();
      this.activeListens.clear();
    }));
  }
  async connect() {
    this.logService.trace("Renderer->McpProcess#connect");
    const t = pd(2e3);
    try {
      await Promise.race([this.restoredBarrier.wait(), t]);
    } finally {
      t.cancel();
    }
    if (this._store.isDisposed) throw new Mc();
    ad("code/willConnectMcpProcess"), this.logService.trace("Renderer->McpProcess#connect: before acquirePort");
    const e = await this.acquireMessagePort(Wny.request, Wny.response);
    if (ad("code/didConnectMcpProcess"), this.logService.trace("Renderer->McpProcess#connect: connection established"), this._store.isDisposed) throw e.close(), new Mc();
    const n = new Ion(e, `window:${this.windowId}`);
    let i = !1;
    const r = () => {
      e.removeEventListener("close", r), i = !0, this.connection.value === n && (this.logService.warn("Renderer->McpProcess: MessagePort closed; dropping cached connection"), this.withMcpProcessConnection = void 0, this.connection.clear());
    };
    if (e.addEventListener("close", r), c4x(n, this.pendingChannels), this.connection.value = n, i) return this.logService.warn("Renderer->McpProcess: MessagePort closed before connection was cached; dropping cached connection"), this.withMcpProcessConnection = void 0, this.connection.clear(), n;
    for (const s of this.activeListens) s.relay.input = n.getChannel(s.channelName).listen(s.event, s.arg);
    return n;
  }
  async start() {
    await this.ensureConnection();
  }
  stop() {
    this.connection.clear(), this.withMcpProcessConnection = void 0;
  }
  notifyRestored() {
    this.restoredBarrier.isOpen() || this.restoredBarrier.open();
  }
  getChannel(t) {
    return {
      call: (e, n, i) => this.ensureConnection().then(r => r.getChannel(t).call(e, n, i)),
      listen: (e, n) => {
        const i = new hY();
        this.activeListens.add({
          channelName: t,
          event: e,
          arg: n,
          relay: i
        });
        const r = this.connection.value;
        return r ? i.input = r.getChannel(t).listen(e, n) : this.ensureConnection().catch(s => this.logService.warn(`Renderer->McpProcess: cannot listen on channel '${t}' while disconnected`, s)), i.event;
      }
    };
  }
  registerChannel(t, e) {
    this.pendingChannels.set(t, e), this.ensureConnection().then(n => n.registerChannel(t, e));
  }
  async createRawConnection() {
    await this.ensureConnection(), this.logService.trace("Renderer->McpProcess#createRawConnection: before acquirePort");
    const t = await this.acquireMessagePort(Gny.request, Gny.response);
    return this.logService.trace("Renderer->McpProcess#createRawConnection: connection established"), t;
  }
  ensureConnection() {
    return this.withMcpProcessConnection || (this.withMcpProcessConnection = this.connect().catch(t => {
      throw this.withMcpProcessConnection = void 0, t;
    })), this.withMcpProcessConnection;
  }
};
Pio = Ae([F(1, Ni)], Pio), E(), Ve(), jD(), sa(), ds(), bs(), Jy(), wr(), jm(), E();
var u4x = "mcp_structured_logging",
  d4x = class {
    constructor(t, e) {
      this.experimentService = t, this.structuredLogService = e, this.hasLoggedGateExposure = !1;
    }
    async log(t) {
      if (!this.isEnabled()) return;
      const e = {
        disableConsoleFallback: !0
      };
      if (t.level === "error") {
        this.structuredLogService.error(t.key, t.message, this.toError(t), t.metadata, e);
        return;
      }
      this.structuredLogService[t.level](t.key, t.message, t.metadata, e);
    }
    isEnabled() {
      const t = this.experimentService.checkFeatureGate(u4x, {
        disableExposureLog: this.hasLoggedGateExposure
      });
      return this.hasLoggedGateExposure = !0, t;
    }
    toError(t) {
      if (!t.error) return;
      const e = new Error(t.error.message);
      return e.name = t.error.name ?? e.name, e.stack = t.error.stack, e;
    }
  };
E(), _a(), $Ai();
function Mio(t) {
  return typeof t == "object" && t !== null;
}
function qny(t) {
  if (!Mio(t)) return {
    action: "decline"
  };
  const e = t.action;
  if (e !== "accept" && e !== "decline" && e !== "cancel") return {
    action: "decline"
  };
  const n = Mio(t.content) ? t.content : void 0;
  return n ? {
    action: e,
    content: n
  } : {
    action: e
  };
}
function Adu(t, e) {
  if (!Mio(e)) return e;
  const n = jAi(t.identifier),
    i = {
      ...e
    };
  if (typeof i.identifier == "string" && (i.identifier = n), typeof i.serverIdentifier == "string" && (i.serverIdentifier = n), Mio(i.request)) {
    const r = {
      ...i.request
    };
    typeof r.serverIdentifier == "string" && (r.serverIdentifier = n), i.request = r;
  }
  return i;
}
var h4x = class {
  constructor(t) {
    this.currentWindowId = t.currentWindowId, this.currentWorkspaceId = t.currentWorkspaceId, this.commandService = t.commandService, this.cursorAuthenticationService = t.cursorAuthenticationService;
  }
  async routeProgressNotification(t, e) {
    this.assertTarget(t, "progress notification"), await this.commandService.executeCommand("mcp.progressNotification", Adu(t, e));
  }
  async routeElicitationRequest(t, e) {
    this.assertTarget(t, "elicitation request");
    const n = await this.commandService.executeCommand("mcp.elicitationRequest", Adu(t, e));
    return qny(n);
  }
  async routeLeaseElicitationRequest(t, e) {
    this.assertTarget(t, "lease elicitation request");
    const n = await this.commandService.executeCommand("mcp.leaseElicitationRequest", Adu(t, e));
    return qny(n);
  }
  async routeCursorAccessToken(t, e) {
    this.assertTarget(t, "Cursor access token");
    const n = jAi(t.identifier);
    if (FNo({
      identifier: n,
      serverUrl: e.serverUrl
    })) return this.cursorAuthenticationService.getAccessToken();
  }
  assertTarget(t, e) {
    p4x(t, {
      windowId: this.currentWindowId,
      workspaceId: this.currentWorkspaceId
    }, e);
  }
};
function p4x(t, e, n) {
  if (!t.identifier) throw new Error(`Cannot route MCP ${n} without a server identifier`);
  if (t.windowId !== void 0) {
    if (t.windowId !== e.windowId) throw new Error(`Cannot route MCP ${n} for window ${t.windowId} in window ${e.windowId}`);
    return;
  }
  if (t.workspaceId !== void 0 && t.workspaceId !== e.workspaceId) throw new Error(`Cannot route MCP ${n} for workspace ${t.workspaceId} in workspace ${e.workspaceId}`);
}
E();
var m4x = class {
  constructor(t) {
    this.experimentService = t;
  }
  async checkFeatureGate(t) {
    return this.experimentService.checkFeatureGate(t, {
      disableExposureLog: !0
    });
  }
  async getDynamicConfigValue(t) {
    return this.experimentService.getDynamicConfig(t, {
      disableExposureLog: !0
    });
  }
};
E(), qt(), Ve(), Ri(), nus();
var f4x = "mcp_settings_overhaul",
  g4x = "mcp_user_extension_stdio_unsandboxed_win32",
  v4x = class extends at {
    constructor(t, e) {
      super(), this.adminSettingsService = t, this.experimentService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._register(this.adminSettingsService.onDidChange(() => this._onDidChange.fire())), this._register(this.experimentService.onDidChangeGates(() => this._onDidChange.fire()));
    }
    async getMcpNetworkControlsConfig(t) {
      const e = this.adminSettingsService.getCached(),
        n = e.allowedMcpConfiguration;
      if (!this.experimentService.checkFeatureGate(f4x, {
        disableExposureLog: !0
      })) return {
        enabled: !1,
        localAgentNetworkAllowlist: e.networkAllowlist
      };
      const r = La && this.isWin32UserExtensionStdioUnsandboxEnabled();
      return pQk({
        allowedMcpConfiguration: n,
        server: t,
        localAgentNetworkAllowlist: e.networkAllowlist,
        unmatchedServerAllowlist: [],
        stdioPlatform: La ? "win32" : void 0,
        unsandboxUserExtensionStdio: r
      });
    }
    isWin32UserExtensionStdioUnsandboxEnabled() {
      try {
        return this.experimentService.checkFeatureGate(g4x, {
          disableExposureLog: !1
        });
      } catch {
        return !1;
      }
    }
  };
Rs(), E(), nT(), Ve(), jD(), Un(), Xi(), gze();
var Rdu = class extends at {
  constructor(t, e) {
    super(), this.logService = e, this.serverService = EP.toService(t.getChannel(X8e.servers));
  }
  isEnabled() {
    return !0;
  }
  async arm(t) {
    try {
      return await this.serverService.armCloudMcpOAuthLoopback({
        state: t
      });
    } catch (e) {
      return this.logService.warn(`[CloudMcpOAuthLoopback] arm failed: ${Gg(e)}`), {
        kind: "unavailable",
        reason: "bind_failed",
        error: Gg(e)
      };
    }
  }
  async waitForCallback(t) {
    try {
      return await this.serverService.awaitCloudMcpOAuthCallback({
        state: t
      });
    } catch (e) {
      return this.logService.warn(`[CloudMcpOAuthLoopback] wait failed: ${Gg(e)}`), {
        kind: "failed",
        reason: "timeout",
        error: Gg(e)
      };
    }
  }
  async cancel(t) {
    try {
      await this.serverService.cancelCloudMcpOAuthLoopback({
        state: t
      });
    } catch (e) {
      this.logService.warn(`[CloudMcpOAuthLoopback] cancel failed: ${Gg(e)}`);
    }
  }
};
Rdu = Ae([F(0, kNt), F(1, Ni)], Rdu), Cn(k4e, Rdu, 1), E(), Xn(), Ve(), jD(), Un(), E(), hps(), EJ();
function _4x(t) {
  return t.type === "stdio" ? {
    type: "stdio",
    command: t.command,
    args: t.args,
    env: t.env,
    cwd: t.cwd
  } : {
    type: t.type,
    serverUrl: t.serverUrl,
    headers: t.headers,
    auth: t.auth
  };
}
function b4x(t) {
  return {
    name: t.name,
    description: t.description ?? "",
    parameters: JSON.stringify(t.arguments ?? [])
  };
}
function y4x(t) {
  return {
    tools: t.tools,
    prompts: t.prompts?.map(b4x) ?? [],
    resources: t.resources,
    refreshState: t.refreshState
  };
}
function Pdu(t) {
  return {
    identifier: t.serverId,
    oauthScopeKey: t.oauthScopeKey,
    name: t.serverName ?? t.serverId,
    transport: _4x(t.serverInfo),
    projectPath: t.serverInfo.projectPath,
    projectFsPath: t.projectFsPath,
    workspaceFolderFsPaths: t.workspaceFolderFsPaths,
    profileId: t.profileId,
    isDefaultProfile: t.isDefaultProfile,
    resolvedConfigHash: t.resolvedConfigHash
  };
}
var S4x = Object.freeze({
    success: !1,
    connected: !1,
    statusType: "error",
    error: sus
  }),
  k4x = Object.freeze({
    success: !1,
    connected: !1,
    statusType: "error",
    error: RAi
  }),
  w4x = {
    server_placed: S4x,
    placement_unknown: k4x
  },
  C4x = class {
    constructor(t) {
      this.serverId = t.serverId, this.serverName = t.serverName, this.serverService = t.serverService, this.toolService = t.toolService, this.windowId = t.windowId, this.workspaceId = t.workspaceId, this.profileId = t.profileId, this.isDefaultProfile = t.isDefaultProfile, this.projectScopeHash = t.projectScopeHash, this.projectFsPath = t.projectFsPath, this.workspaceFolderFsPaths = t.workspaceFolderFsPaths, this.withholdReason = t.withholdReason, this.oauthScopeKey = j6f({
        serverId: t.serverId,
        profileId: t.profileId,
        isDefaultProfile: t.isDefaultProfile,
        projectScopeHash: t.projectScopeHash
      });
    }
    getSubscription(t) {
      return {
        windowId: this.windowId,
        workspaceId: this.workspaceId,
        identifier: t
      };
    }
    resolveConfigHash(t) {
      return Qa0(T4x(t));
    }
    updateProcessRegistryKey(t) {
      const e = Za0({
        serverId: this.serverId,
        profileId: this.profileId,
        isDefaultProfile: this.isDefaultProfile,
        projectScopeHash: this.projectScopeHash,
        resolvedConfigHash: this.resolveConfigHash(t)
      });
      return this.processRegistryKey = e, e;
    }
    async getActiveProcessRegistryKey() {
      if (this.processRegistryKey) return this.processRegistryKey;
      const e = (await this.serverService.getActiveServers()).find(n => $6f({
        scopedServerId: n,
        profileId: this.profileId,
        isDefaultProfile: this.isDefaultProfile,
        projectScopeHash: this.projectScopeHash
      }) === this.serverId);
      if (e) return this.processRegistryKey = e, e;
    }
    async requireActiveProcessRegistryKey(t) {
      const e = await this.getActiveProcessRegistryKey();
      if (!e) throw new Error(`Cannot ${t} before MCP process client is registered for server "${this.serverId}"`);
      return e;
    }
    withheldResult(t) {
      const e = t.type === "streamableHttp",
        n = this.withholdReason?.({
          identifier: this.serverId,
          url: e ? t.serverUrl : void 0,
          isHttp: e,
          ...(t.type === "streamableHttp" && t.placement !== void 0 ? {
            declaredPlacement: t.placement
          } : {})
        });
      return n === void 0 ? void 0 : w4x[n];
    }
    async createClient(t) {
      const e = this.withheldResult(t);
      if (e !== void 0) return e;
      const n = this.updateProcessRegistryKey(t),
        i = Pdu({
          serverId: n,
          oauthScopeKey: this.oauthScopeKey,
          serverName: this.serverName,
          serverInfo: t,
          profileId: this.profileId,
          isDefaultProfile: this.isDefaultProfile,
          projectFsPath: this.projectFsPath,
          workspaceFolderFsPaths: this.workspaceFolderFsPaths,
          resolvedConfigHash: this.resolveConfigHash(t)
        }),
        r = await this.serverService.subscribe(this.getSubscription(n), i);
      return {
        success: r.success,
        connected: r.connected,
        statusType: r.statusType,
        error: r.error
      };
    }
    async ensureConnected(t, e = "unknown") {
      const n = this.withheldResult(t);
      if (n !== void 0) return n;
      const i = this.updateProcessRegistryKey(t),
        r = Pdu({
          serverId: i,
          oauthScopeKey: this.oauthScopeKey,
          serverName: this.serverName,
          serverInfo: t,
          profileId: this.profileId,
          isDefaultProfile: this.isDefaultProfile,
          projectFsPath: this.projectFsPath,
          workspaceFolderFsPaths: this.workspaceFolderFsPaths,
          resolvedConfigHash: this.resolveConfigHash(t)
        }),
        s = await this.serverService.ensureConnected(this.getSubscription(i), r, e);
      return {
        success: s.success,
        connected: s.connected,
        statusType: s.statusType,
        error: s.error
      };
    }
    async deleteClient(t) {
      const e = await this.getActiveProcessRegistryKey();
      this.processRegistryKey = void 0, e && (await this.serverService.unsubscribe(this.getSubscription(e)));
    }
    async reloadClient(t, e = "user_requested") {
      const n = this.withheldResult(t);
      if (n !== void 0) return n;
      const i = this.updateProcessRegistryKey(t),
        r = Pdu({
          serverId: i,
          oauthScopeKey: this.oauthScopeKey,
          serverName: this.serverName,
          serverInfo: t,
          profileId: this.profileId,
          isDefaultProfile: this.isDefaultProfile,
          projectFsPath: this.projectFsPath,
          workspaceFolderFsPaths: this.workspaceFolderFsPaths,
          resolvedConfigHash: this.resolveConfigHash(t)
        }),
        s = await this.serverService.reload(i, r, e);
      return {
        success: s.success,
        connected: s.connected,
        statusType: s.statusType,
        error: s.error
      };
    }
    async probeServer(t = "wake_probe") {
      const e = await this.getActiveProcessRegistryKey();
      e && (await this.serverService.probeServers([e], t));
    }
    async callTool(t, e, n) {
      const {
        abortSignal: i
      } = n;
      i?.throwIfAborted();
      const r = await this.requireActiveProcessRegistryKey("call tool"),
        s = `${r}:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`,
        o = this.toolService.callTool({
          identifier: r,
          toolName: t,
          args: e,
          toolCallId: n.toolCallId,
          composerId: n.composerId,
          useLeaseElicitation: n.useLeaseElicitation,
          correlationId: s,
          callerWindowId: this.windowId,
          callerWorkspaceId: this.workspaceId
        });
      if (!i) return (await o).result;
      let a;
      return (await Promise.race([o, new Promise((c, u) => {
        const d = () => u(new Error("Tool call was cancelled"));
        i.addEventListener("abort", d, {
          once: !0
        }), a = () => i.removeEventListener("abort", d);
      })]).finally(() => a?.())).result;
    }
    async getPrompt(t, e) {
      return this.toolService.getPrompt(await this.requireActiveProcessRegistryKey("get prompt"), t, e);
    }
    async readResource(t) {
      return this.toolService.readResource(await this.requireActiveProcessRegistryKey("read resource"), t);
    }
    async listOfferings() {
      const t = await this.toolService.listOfferings(await this.requireActiveProcessRegistryKey("list offerings"));
      return y4x(t);
    }
    async listToolsRaw() {
      return (await this.toolService.listToolsRaw(await this.requireActiveProcessRegistryKey("list raw tools"))).map(e => {
        let n, i;
        try {
          n = e.parameters ? JSON.parse(e.parameters) : void 0;
        } catch {
          n = void 0;
        }
        try {
          i = e.outputSchema ? JSON.parse(e.outputSchema) : void 0;
        } catch {
          i = void 0;
        }
        return {
          name: e.name,
          description: e.description,
          inputSchema: n,
          outputSchema: i
        };
      });
    }
    async logoutServer() {
      const t = await this.getActiveProcessRegistryKey();
      this.processRegistryKey = void 0, await this.serverService.logoutServer({
        identifier: this.oauthScopeKey,
        profileId: this.profileId,
        isDefaultProfile: this.isDefaultProfile,
        processRegistryKey: t
      });
    }
    async clearAllTokens() {
      await this.serverService.clearAllTokens({
        identifier: this.oauthScopeKey,
        profileId: this.profileId,
        isDefaultProfile: this.isDefaultProfile,
        processRegistryKey: await this.getActiveProcessRegistryKey()
      });
    }
  };
function T4x(t) {
  return t.type === "stdio" ? {
    type: t.type,
    command: t.command,
    args: t.args,
    env: t.env,
    cwd: t.cwd
  } : {
    type: t.type,
    serverUrl: t.serverUrl,
    headers: t.headers,
    auth: t.auth ? {
      CLIENT_ID: t.auth.CLIENT_ID
    } : void 0
  };
}
EJ(), ao(), Rw(), aIt(), hps();
function E4x(t, e) {
  return t.snapshotEpoch !== e.snapshotEpoch ? t.snapshotEpoch - e.snapshotEpoch : t.snapshotRevision - e.snapshotRevision;
}
function I4x(t, e) {
  const n = t.get(e.serverIdentifier);
  (!n || E4x(n, e) < 0) && t.set(e.serverIdentifier, e);
}
var Mdu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.mcpProcessService = t, this.environmentService = e, this.liveWorkspaceMcpServiceRegistry = n, this.userDataProfileService = i, this.hostedMcpPlacementService = r, this.processListeners = this._register(new ei()), this.serviceListeners = this._register(new Pt()), this.serviceListenerDisposables = new WeakMap(), this.workspaceRegistrations = new Map(), this.enabled = !1, this.allowedWorkspaceIds = new Set(), this.generation = 0, this.sharedProcessGateEnabledByWorkspaceId = new Map(), this.sharedProcessSessionModeByWorkspaceId = new Map(), this.routingReadyByWorkspaceId = new Map(), this.activeProfile = this.userDataProfileService.currentProfile, this.serverService = EP.toService(this.mcpProcessService.getChannel(X8e.servers)), this.toolService = EP.toService(this.mcpProcessService.getChannel(X8e.tools)), this.initialize(), this._register(this.userDataProfileService.onDidChangeCurrentProfile(s => {
      this.activeProfile = s.profile, this.handleProfileChange();
    })), this._register(this.liveWorkspaceMcpServiceRegistry.onDidChangeRegisteredWorkspaceService(s => {
      s.type === "added" ? (this.attachServiceListeners(s.workspaceId, s.mcpService), this.hydrateService(s.workspaceId, s.mcpService)) : this.detachServiceListeners(s.mcpService);
    }));
    for (const {
      workspaceId: s,
      mcpService: o
    } of this.liveWorkspaceMcpServiceRegistry.entries()) this.attachServiceListeners(s, o);
  }
  registerWorkspaceMcpService(t, e) {
    const n = this.workspaceRegistrations.get(t);
    if (n?.mcpService === e) return n.refCount++, On(() => this.releaseWorkspaceRegistration(t, e));
    n && this.disposeWorkspaceRegistration(n);
    const i = {
      workspaceId: t,
      mcpService: e,
      registryRegistration: this.liveWorkspaceMcpServiceRegistry.register(t, e),
      refCount: 1,
      hasFactory: !1
    };
    return this.workspaceRegistrations.set(t, i), this.syncFactoryForRegistration(i), this.hydrateService(t, e), On(() => this.releaseWorkspaceRegistration(t, e));
  }
  setSharedProcessSessionMode(t, e) {
    (this.sharedProcessSessionModeByWorkspaceId.get(t) ?? "pending") !== e && (this.sharedProcessSessionModeByWorkspaceId.set(t, e), this.initialize());
  }
  setSharedProcessGateEnabled(t, e) {
    this.sharedProcessGateEnabledByWorkspaceId.set(t, e);
  }
  isSharedProcessGateEnabled(t) {
    return this.sharedProcessGateEnabledByWorkspaceId.get(t) ?? !1;
  }
  isSharedProcessSessionCommitted() {
    for (const t of this.sharedProcessSessionModeByWorkspaceId.values()) if (t === "shared-process") return !0;
    return !1;
  }
  setSharedProcessRoutingAllowed(t, e) {
    const n = this.workspaceRegistrations.get(t);
    this.allowedWorkspaceIds.has(t) !== e && (e ? this.allowedWorkspaceIds.add(t) : this.allowedWorkspaceIds.delete(t), n && (this.syncFactoryForRegistration(n), e && this.hydrateService(t, n.mcpService)));
  }
  isSharedProcessRoutingAllowed(t) {
    return this.allowedWorkspaceIds.has(t);
  }
  markSharedProcessRoutingReady(t) {
    const e = this.routingReadyByWorkspaceId.get(t);
    if (e?.isSettled) return;
    const n = e ?? new df();
    e || this.routingReadyByWorkspaceId.set(t, n), n.complete();
  }
  whenSharedProcessRoutingReady(t) {
    const e = this.routingReadyByWorkspaceId.get(t);
    if (e?.isSettled) return Promise.resolve();
    let n = e;
    return n || (n = new df(), this.routingReadyByWorkspaceId.set(t, n)), n.p;
  }
  async clearAllSharedProcessTokensForCurrentProfile() {
    return this.environmentService.remoteAuthority ? 0 : (await this.serverService.clearAllTokensForProfile({
      profileId: this.activeProfile.id,
      isDefaultProfile: this.activeProfile.isDefault
    })).length;
  }
  handleProfileChange() {
    this.generation++;
    const t = this.generation;
    for (const e of this.workspaceRegistrations.values()) e.hasFactory = !1, this.syncFactoryForRegistration(e), this.allowedWorkspaceIds.has(e.workspaceId) && this.hydrateService(e.workspaceId, e.mcpService, t);
  }
  initialize() {
    const t = this.isSharedProcessSessionCommitted();
    if (t === this.enabled || (this.enabled = t, this.generation++, this.processListeners.clear(), this.snapshotService = void 0, this.syncRegisteredServiceFactories(), !t)) return;
    const e = EP.toService(this.mcpProcessService.getChannel(X8e.snapshots));
    this.snapshotService = e;
    const n = this.generation,
      i = new Pt();
    i.add(e.onDidReceiveSnapshots(r => {
      this.applySnapshotsToRegisteredServices(r);
    })), this.processListeners.value = i, this.hydrateRegisteredServices(n);
  }
  attachServiceListeners(t, e) {
    if (this.serviceListenerDisposables.has(e)) return;
    const n = new Pt();
    n.add(e.onDidInitialize(() => {
      this.hydrateService(t, e, this.generation);
    })), n.add(e.onSettingsChanged(() => {
      this.hydrateService(t, e, this.generation);
    })), n.add(On(() => this.serviceListenerDisposables.delete(e))), this.serviceListenerDisposables.set(e, n), this.serviceListeners.add(n);
  }
  detachServiceListeners(t) {
    const e = this.serviceListenerDisposables.get(t);
    e && e.dispose();
  }
  async hydrateRegisteredServices(t) {
    const e = this.snapshotService;
    if (!this.enabled || !e) return;
    const n = await e.getSnapshots();
    t !== this.generation || !this.enabled || this.snapshotService !== e || this.applySnapshotsToRegisteredServices(n, {
      isHydration: !0
    });
  }
  async hydrateService(t, e, n = this.generation) {
    const i = this.snapshotService;
    if (!this.enabled || !i || !this.allowedWorkspaceIds.has(t)) return;
    const r = await i.getSnapshots();
    n !== this.generation || !this.enabled || this.snapshotService !== i || !this.allowedWorkspaceIds.has(t) || this.applySnapshotsToService(t, e, r, {
      isHydration: !0
    });
  }
  applySnapshotsToRegisteredServices(t, e = {}) {
    if (this.enabled && !(t.length === 0 && !e.isHydration)) for (const {
      workspaceId: n,
      mcpService: i
    } of this.liveWorkspaceMcpServiceRegistry.entries()) this.allowedWorkspaceIds.has(n) && this.applySnapshotsToService(n, i, t, e);
  }
  applySnapshotsToService(t, e, n, i = {}) {
    if (!this.allowedWorkspaceIds.has(t)) return;
    const r = e.allServers(),
      s = new Map();
    for (const a of n) for (const l of r) {
      const c = this.toMcpServiceSnapshot(t, l.identifier, l.projectManaged === !0, l.projectPath, a);
      if (c) {
        I4x(s, c);
        break;
      }
    }
    const o = Array.from(s.values());
    o.length === 0 && !i.isHydration || e.receiveMcpSnapshots(o, {
      source: "mcp_process",
      isHydration: i.isHydration,
      incomingSnapshotCount: n.length,
      workspaceId: t
    });
  }
  toMcpServiceSnapshot(t, e, n, i, r) {
    const s = this.activeProfile,
      o = $6f({
        scopedServerId: r.serverIdentifier,
        profileId: s.id,
        isDefaultProfile: s.isDefault,
        projectScopeHash: n && i ? dps(t, i) : void 0
      });
    if (o === e) return {
      serverIdentifier: o,
      serverName: r.serverName,
      snapshotEpoch: r.snapshotEpoch,
      snapshotRevision: r.snapshotRevision,
      status: r.status,
      statusDetail: r.statusDetail,
      statusRetryable: r.statusRetryable,
      tools: r.tools.map(a => ({
        ...a
      })),
      resources: r.resources.map(a => ({
        ...a
      })),
      prompts: r.prompts.map(a => ({
        ...a,
        arguments: a.arguments ? [...a.arguments] : void 0
      })),
      instructions: r.instructions
    };
  }
  syncRegisteredServiceFactories() {
    for (const t of this.workspaceRegistrations.values()) this.syncFactoryForRegistration(t);
  }
  syncFactoryForRegistration(t) {
    this.enabled && this.allowedWorkspaceIds.has(t.workspaceId) ? this.applyFactoryForRegistration(t) : this.clearFactoryForRegistration(t);
  }
  applyFactoryForRegistration(t) {
    if (t.hasFactory) return;
    const {
        workspaceId: e,
        mcpService: n
      } = t,
      i = this.mcpProcessService.windowId;
    n.setMcpProcessClientFactory(({
      serverId: r,
      serverName: s,
      projectScopeHash: o,
      projectFsPath: a,
      workspaceFolderFsPaths: l
    }) => {
      const c = n.allServers().find(d => d.identifier === r),
        u = this.activeProfile;
      return new C4x({
        serverId: r,
        serverName: s,
        windowId: i,
        workspaceId: e,
        profileId: u.id,
        isDefaultProfile: u.isDefault,
        projectScopeHash: o ?? (c?.projectManaged === !0 && c.projectPath ? dps(e, c.projectPath) : void 0),
        projectFsPath: a,
        workspaceFolderFsPaths: l,
        serverService: this.serverService,
        toolService: this.toolService,
        withholdReason: d => this.hostedMcpPlacementService.withholdReason(d)
      });
    }), t.hasFactory = !0;
  }
  clearFactoryForRegistration(t) {
    t.hasFactory && (t.mcpService.setMcpProcessClientFactory(void 0), t.hasFactory = !1);
  }
  releaseWorkspaceRegistration(t, e) {
    const n = this.workspaceRegistrations.get(t);
    n?.mcpService === e && (n.refCount--, !(n.refCount > 0) && this.disposeWorkspaceRegistration(n));
  }
  disposeWorkspaceRegistration(t) {
    this.workspaceRegistrations.delete(t.workspaceId), this.clearFactoryForRegistration(t), t.registryRegistration.dispose();
  }
};
Mdu = Ae([F(0, kNt), F(1, cs), F(2, j9b), F(3, O0), F(4, XCe)], Mdu), Cn(wlt, Mdu, 1, 1);
var Eer = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.mcpProcessService = t, this.workspaceContextService = i, this.commandService = r, this.mcpProcessService.registerChannel(X8e.structuredLogs, EP.fromService(new d4x(e, s), this._store)), this.mcpProcessService.registerChannel(X8e.experiments, EP.fromService(new m4x(e), this._store)), this.mcpProcessService.registerChannel(X8e.commandBridge, EP.fromService(new h4x({
      currentWindowId: this.mcpProcessService.windowId,
      currentWorkspaceId: this.workspaceContextService.getWorkspace().id,
      commandService: this.commandService,
      cursorAuthenticationService: o
    }), this._store)), this.mcpProcessService.registerChannel(X8e.networkControls, EP.fromService(this._register(new v4x(n, e)), this._store));
  }
};
Eer.ID = "workbench.contrib.mcpProcessBlockRestore", Eer = Ae([F(0, kNt), F(1, Pr), F(2, fb), F(3, kr), F(4, sr), F(5, qh), F(6, ts)], Eer), Wo(Eer.ID, Eer, Ho.BlockRestore), E(), Ve(), jD(), sa(), I2(), ds(), Xi(), bs(), wr(), ao(), yX(), aIt(), E();
var xIe = {
    initFailed: "mcp_shared_process_routing_init_failed",
    remoteDisabled: "mcp_shared_process_routing_remote_disabled",
    oauthMigrationIncomplete: "mcp_shared_process_oauth_migration_incomplete",
    routingLatchedEnabled: "mcp_shared_process_routing_latched_enabled",
    routingLatchedDisabledAfterMigration: "mcp_shared_process_routing_latched_disabled_after_migration",
    routingLatchedDisabled: "mcp_shared_process_routing_latched_disabled",
    waitingForExperiment: "mcp_shared_process_routing_waiting_for_experiment",
    experimentInitTimeout: "mcp_shared_process_experiment_init_timeout",
    gateChangedWhileLatched: "mcp_shared_process_routing_gate_changed_while_latched",
    oauthMigrationStatusReadFailed: "mcp_shared_process_oauth_migration_status_read_failed",
    oauthMigrationCommandFailed: "mcp_shared_process_oauth_migration_command_failed",
    oauthCallbackHandlerFailed: "mcp_shared_process_oauth_callback_handler_failed",
    oauthCallbackHandlerError: "mcp_shared_process_oauth_callback_handler_error"
  },
  x4x = "shared_process_routing",
  A4x = "workbench";
jm(), sKt(), E(), Ve(), jD(), sa(), ds(), Xi();
var zny = "mcp.onBrowserConnectivityChanged",
  Ier = class extends at {
    constructor(t, e, n) {
      super(), this.commandService = e, this.logService = n, this.networkResumeService = EP.toService(t.getChannel(X8e.networkResume)), this._register(this.networkResumeService.onDidConnectivityChanged(i => {
        i.online && this.commandService.executeCommand(zny, i).catch(r => {
          this.logService.trace(`[McpConnectivityRecoveryForwarder] ${zny} not delivered`, r);
        });
      }));
    }
  };
Ier.ID = "workbench.contrib.mcpConnectivityRecoveryForwarder", Ier = Ae([F(0, XF), F(1, sr), F(2, Ni)], Ier), Wo(Ier.ID, Ier, Ho.AfterRestored);