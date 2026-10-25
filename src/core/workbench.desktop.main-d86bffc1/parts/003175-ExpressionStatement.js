RFa = re([C(0, ei), C(1, nr), C(2, oE), C(3, Ua), C(4, Ed)], RFa);
var MFa = class extends Ee {
  constructor(e, t) {
    super(), e.hasCachedConfigurationDefaultsOverrides() && t.whenInstalledExtensionsRegistered().then(() => e.reloadConfiguration(7));
  }
};
MFa = re([C(0, qt), C(1, Ua)], MFa);
var Vei = class extends Ee {
  constructor(e) {
    super(), this.workbenchAssignmentService = e, this.processedExperimentalSettings = new Set(), this.configurationRegistry = yn.as(gu.Configuration), this.processExperimentalSettings(Object.keys(this.configurationRegistry.getConfigurationProperties())), this._register(this.configurationRegistry.onDidUpdateConfiguration(({
      properties: t
    }) => this.processExperimentalSettings(t)));
  }
  async processExperimentalSettings(e) {
    const t = {},
      n = this.configurationRegistry.getConfigurationProperties();
    for (const i of e) {
      const r = n[i],
        s = r?.tags;
      if (!(!s || !s.some(o => o.toLowerCase() === "onexp")) && !this.processedExperimentalSettings.has(i)) {
        this.processedExperimentalSettings.add(i);
        try {
          const o = await this.workbenchAssignmentService.getTreatment(`config.${i}`);
          !dm(o) && !Wd(o, r.default) && (t[i] = o);
        } catch {}
      }
    }
    Object.keys(t).length && this.configurationRegistry.registerDefaultConfigurations([{
      overrides: t
    }]);
  }
};
Vei.ID = "workbench.contrib.updateExperimentalSettingsDefaults", Vei = re([C(0, izn)], Vei);
var F$m = yn.as(Mu.Workbench);
F$m.registerWorkbenchContribution(RFa, 3, {
  disableInGlass: !0
}), F$m.registerWorkbenchContribution(MFa, 4), ls(Vei.ID, Vei, ds.BlockRestore);
var rXk = yn.as(gu.Configuration);
rXk.registerConfiguration({
  ...lz,
  properties: {
    [Gz]: {
      type: "array",
      description: k(12253, null),
      default: [],
      scope: 1,
      additionalProperties: !0,
      uniqueItems: !0
    }
  }
}), XC(), wm(), Xn(), I(), we(), I(), gn(), we(), hi(), Ui(), Sos(), Vn(), SC();
var sXk = class extends Zbn {
    constructor(e, t, n, i, r) {
      super(), this.remoteService = n, this.environmentService = i, this.profileStorageDisposables = this._register(new We()), this.workspaceStorageDisposables = this._register(new We()), this.applicationStorageProfile = t.defaultProfile, this.ownsApplicationStorage = !r, this.applicationStorage = r ?? this.createApplicationStorage(), this.applicationStorageListener = this._register(this.applicationStorage.onDidChangeStorage(s => this.emitDidChangeValue(-1, s))), this.profileStorageProfile = t.currentProfile, this.profileStorage = this.createProfileStorage(this.profileStorageProfile), this.workspaceStorageId = e?.id, this.workspaceStorage = this.createWorkspaceStorage(e);
    }
    createApplicationStorage() {
      const e = this._register(new r_m(this.remoteService.getChannel("storage")));
      return this._register(new O9e(e));
    }
    shouldKeepOwnedApplicationStorageOpen() {
      return !1;
    }
    createProfileStorage(e) {
      this.profileStorageDisposables.clear(), this.profileStorageProfile = e;
      let t;
      if (Xbn(e)) t = this.applicationStorage;else {
        const n = this.profileStorageDisposables.add(new s_m(this.remoteService.getChannel("storage"), e));
        t = this.profileStorageDisposables.add(new O9e(n));
      }
      return this.profileStorageDisposables.add(t.onDidChangeStorage(n => this.emitDidChangeValue(0, n))), t;
    }
    createWorkspaceStorage(e) {
      this.workspaceStorageDisposables.clear(), this.workspaceStorageId = e?.id;
      let t;
      if (e) {
        const n = this.workspaceStorageDisposables.add(new HBS(this.remoteService.getChannel("storage"), e));
        t = this.workspaceStorageDisposables.add(new O9e(n)), this.workspaceStorageDisposables.add(t.onDidChangeStorage(i => this.emitDidChangeValue(1, i)));
      }
      return t;
    }
    async doInitialize() {
      await Lm.settled([this.applicationStorage.init(), this.profileStorage.init(), this.workspaceStorage?.init() ?? Promise.resolve()]);
    }
    getStorage(e) {
      const t = this.detachedApplicationStorage;
      if (t) switch (e) {
        case -1:
          return t;
        case 0:
          return this.profileStorage === t ? t : void 0;
        default:
          return;
      }
      switch (e) {
        case -1:
          return this.applicationStorage;
        case 0:
          return this.profileStorage;
        default:
          return this.workspaceStorage;
      }
    }
    async createDetachedApplicationStorageSnapshot(e) {
      const t = new qbn();
      await t.updateItems({
        insert: new Map(e)
      });
      const n = this._register(new O9e(t, {
        hint: lBt.STORAGE_IN_MEMORY
      }));
      return await n.init(), n;
    }
    getLogDetails(e) {
      switch (e) {
        case -1:
          return this.applicationStorageProfile.globalStorageHome.with({
            scheme: ft.file
          }).fsPath;
        case 0:
          return this.profileStorageProfile?.globalStorageHome.with({
            scheme: ft.file
          }).fsPath;
        default:
          return this.workspaceStorageId ? `${Zr(this.environmentService.workspaceStorageHome, this.workspaceStorageId, "state.vscdb").with({
            scheme: ft.file
          }).fsPath}` : void 0;
      }
    }
    async close() {
      this.stopFlushWhenIdle(), this.emitWillSaveState(TY.SHUTDOWN);
      for (const n of this.onDiskShouldSaveCallbacks) try {
        await n(TY.SHUTDOWN);
      } catch (i) {
        console.error(i);
      }
      const e = !this.ownsApplicationStorage || this.shouldKeepOwnedApplicationStorageOpen(),
        t = this.profileStorage === this.applicationStorage;
      if (e) {
        const n = await this.createDetachedApplicationStorageSnapshot(this.applicationStorage.items);
        this.detachedApplicationStorage = n, t && (this.profileStorage = n);
      }
      await Lm.settled([e ? this.applicationStorage.flush(0) : this.applicationStorage.close(), t && e ? Promise.resolve() : this.profileStorage.close(), this.workspaceStorage?.close() ?? Promise.resolve()]), this.workspaceStorageDisposables.clear(), e && (this.applicationStorageListener.dispose(), this.profileStorageDisposables.clear());
    }
    async switch(e, t) {
      if (!this.detachedApplicationStorage) return super.switch(e, t);
    }
    async switchToProfile(e) {
      if (!this.canSwitchProfile(this.profileStorageProfile, e)) return;
      const t = this.profileStorage,
        n = t.items;
      t !== this.applicationStorage && (await t.close()), this.profileStorage = this.createProfileStorage(e), await this.profileStorage.init(), this.switchData(n, this.profileStorage, 0);
    }
    async switchToWorkspace(e, t) {
      const n = this.workspaceStorage,
        i = n?.items ?? new Map();
      await n?.close(), this.workspaceStorage = this.createWorkspaceStorage(e), await this.workspaceStorage.init(), this.switchData(i, this.workspaceStorage, 1);
    }
    hasScope(e) {
      return AYe(e) ? this.profileStorageProfile.id === e.id : this.workspaceStorageId === e.id;
    }
  },
  oXk = class extends sXk {
    constructor(e, t, n, i, r, s) {
      super(e, {
        currentProfile: t.currentProfile,
        defaultProfile: n.defaultProfile
      }, i, r, s), this.userDataProfileService = t, this.applicationStorageShared = !1, this.profileListener = this._register(new on()), this.applicationStorageShared = s !== void 0, this.registerListeners();
    }
    shareApplicationStorage() {
      return this.applicationStorageShared = !0, this.applicationStorage;
    }
    shouldKeepOwnedApplicationStorageOpen() {
      return this.applicationStorageShared;
    }
    registerListeners() {
      this.profileListener.value = this.userDataProfileService.onDidChangeCurrentProfile(e => e.join(this.switchToProfile(e.profile)));
    }
    async close() {
      this.profileListener.clear(), await super.close();
    }
  };
di(), O$e(), Vn(), xo(), we(), Sx(), I(), NR();
var wMr = class {
  constructor(e, t) {
    return this.windowId = e, Nx.toService(t.getChannel("nativeHost"), {
      context: e,
      properties: (() => {
        const n = new Map();
        return n.set("windowId", e), n;
      })()
    });
  }
};
wMr = re([C(1, YN)], wMr), I(), NR(), Xn(), we(), ii(), I();
var B$m = {
    request: "vscode:createSharedProcessChannelConnection",
    response: "vscode:createSharedProcessChannelConnectionResult"
  },
  U$m = {
    request: "vscode:createSharedProcessRawConnection",
    response: "vscode:createSharedProcessRawConnectionResult"
  };
Sx(), gn();
var DFa = class extends Ee {
  constructor(e, t, n = o3e) {
    super(), this.windowId = e, this.logService = t, this.acquireMessagePort = n, this.connection = this._register(new on()), this.restoredBarrier = new L3();
  }
  async connect() {
    this.logService.trace("Renderer->SharedProcess#connect");
    const e = $l(2e3);
    try {
      await Promise.race([this.restoredBarrier.wait(), e]);
    } finally {
      e.cancel();
    }
    if (this._store.isDisposed) throw new Ml();
    Vl("code/willConnectSharedProcess"), this.logService.trace("Renderer->SharedProcess#connect: before acquirePort");
    const t = await this.acquireMessagePort(B$m.request, B$m.response);
    if (Vl("code/didConnectSharedProcess"), this.logService.trace("Renderer->SharedProcess#connect: connection established"), this._store.isDisposed) throw t.close(), new Ml();
    const n = new ADt(t, `window:${this.windowId}`);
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
  getChannel(e) {
    return sZi(this.ensureConnection().then(t => t.getChannel(e)));
  }
  registerChannel(e, t) {
    this.ensureConnection().then(n => n.registerChannel(e, t));
  }
  async createRawConnection() {
    await this.ensureConnection(), this.logService.trace("Renderer->SharedProcess#createRawConnection: before acquirePort");
    const e = await o3e(U$m.request, U$m.response);
    return this.logService.trace("Renderer->SharedProcess#createRawConnection: connection established"), e;
  }
  ensureConnection() {
    return this.withSharedProcessConnection || (this.withSharedProcessConnection = this.connect()), this.withSharedProcessConnection;
  }
};
DFa = re([C(1, Gn)], DFa), I(), Xn(), ii(), we(), I(), gn();
var aXk = {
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
  wOC = new Set(Object.values(aXk)),
  $$m = {
    request: "vscode:createMcpProcessChannelConnection",
    response: "vscode:createMcpProcessChannelConnectionResult"
  },
  H$m = {
    request: "vscode:createMcpProcessRawConnection",
    response: "vscode:createMcpProcessRawConnectionResult"
  },
  a3e = {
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
  COC = 600 * 1e3;
Sx(), gn(), Ct();
function cXk(e, t) {
  for (const [n, i] of t) e.registerChannel(n, i);
}
var PFa = class extends Ee {
  constructor(e, t, n = o3e) {
    super(), this.windowId = e, this.logService = t, this.acquireMessagePort = n, this.connection = this._register(new on()), this.pendingChannels = new Map(), this.activeListens = new Set(), this.restoredBarrier = new L3(), this._register(en(() => {
      for (const i of this.activeListens) i.relay.dispose();
      this.activeListens.clear();
    }));
  }
  async connect() {
    this.logService.trace("Renderer->McpProcess#connect");
    const e = $l(2e3);
    try {
      await Promise.race([this.restoredBarrier.wait(), e]);
    } finally {
      e.cancel();
    }
    if (this._store.isDisposed) throw new Ml();
    Vl("code/willConnectMcpProcess"), this.logService.trace("Renderer->McpProcess#connect: before acquirePort");
    const t = await this.acquireMessagePort($$m.request, $$m.response);
    if (Vl("code/didConnectMcpProcess"), this.logService.trace("Renderer->McpProcess#connect: connection established"), this._store.isDisposed) throw t.close(), new Ml();
    const n = new ADt(t, `window:${this.windowId}`);
    let i = !1;
    const r = () => {
      t.removeEventListener("close", r), i = !0, this.connection.value === n && (this.logService.warn("Renderer->McpProcess: MessagePort closed; dropping cached connection"), this.withMcpProcessConnection = void 0, this.connection.clear());
    };
    if (t.addEventListener("close", r), cXk(n, this.pendingChannels), this.connection.value = n, i) return this.logService.warn("Renderer->McpProcess: MessagePort closed before connection was cached; dropping cached connection"), this.withMcpProcessConnection = void 0, this.connection.clear(), n;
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
  getChannel(e) {
    return {
      call: (t, n, i) => this.ensureConnection().then(r => r.getChannel(e).call(t, n, i)),
      listen: (t, n) => {
        const i = new v6();
        this.activeListens.add({
          channelName: e,
          event: t,
          arg: n,
          relay: i
        });
        const r = this.connection.value;
        return r ? i.input = r.getChannel(e).listen(t, n) : this.ensureConnection().catch(s => this.logService.warn(`Renderer->McpProcess: cannot listen on channel '${e}' while disconnected`, s)), i.event;
      }
    };
  }
  registerChannel(e, t) {
    this.pendingChannels.set(e, t), this.ensureConnection().then(n => n.registerChannel(e, t));
  }
  async createRawConnection() {
    await this.ensureConnection(), this.logService.trace("Renderer->McpProcess#createRawConnection: before acquirePort");
    const e = await this.acquireMessagePort(H$m.request, H$m.response);
    return this.logService.trace("Renderer->McpProcess#createRawConnection: connection established"), e;
  }
  ensureConnection() {
    return this.withMcpProcessConnection || (this.withMcpProcessConnection = this.connect().catch(e => {
      throw this.withMcpProcessConnection = void 0, e;
    })), this.withMcpProcessConnection;
  }
};
PFa = re([C(1, Gn)], PFa), I(), we(), NR(), ms(), wi(), Ks(), I1(), di(), em(), I();
var lXk = "mcp_structured_logging",
  uXk = class {
    constructor(e, t) {
      this.experimentService = e, this.structuredLogService = t, this.hasLoggedGateExposure = !1;
    }
    async log(e) {
      if (!this.isEnabled()) return;
      const t = {
        disableConsoleFallback: !0
      };
      if (e.level === "error") {
        this.structuredLogService.error(e.key, e.message, this.toError(e), e.metadata, t);
        return;
      }
      this.structuredLogService[e.level](e.key, e.message, e.metadata, t);
    }
    isEnabled() {
      const e = this.experimentService.checkFeatureGate(lXk, {
        disableExposureLog: this.hasLoggedGateExposure
      });
      return this.hasLoggedGateExposure = !0, e;
    }
    toError(e) {
      if (!e.error) return;
      const t = new Error(e.error.message);
      return t.name = e.error.name ?? t.name, t.stack = e.error.stack, t;
    }
  };
I(), Sc(), r6n();
function CMr(e) {
  return typeof e == "object" && e !== null;
}
function W$m(e) {
  if (!CMr(e)) return {
    action: "decline"
  };
  const t = e.action;
  if (t !== "accept" && t !== "decline" && t !== "cancel") return {
    action: "decline"
  };
  const n = CMr(e.content) ? e.content : void 0;
  return n ? {
    action: t,
    content: n
  } : {
    action: t
  };
}
function LFa(e, t) {
  if (!CMr(t)) return t;
  const n = i6n(e.identifier),
    i = {
      ...t
    };
  if (typeof i.identifier == "string" && (i.identifier = n), typeof i.serverIdentifier == "string" && (i.serverIdentifier = n), CMr(i.request)) {
    const r = {
      ...i.request
    };
    typeof r.serverIdentifier == "string" && (r.serverIdentifier = n), i.request = r;
  }
  return i;
}
var dXk = class {
  constructor(e) {
    this.currentWindowId = e.currentWindowId, this.currentWorkspaceId = e.currentWorkspaceId, this.commandService = e.commandService, this.cursorAuthenticationService = e.cursorAuthenticationService;
  }
  async routeProgressNotification(e, t) {
    this.assertTarget(e, "progress notification"), await this.commandService.executeCommand("mcp.progressNotification", LFa(e, t));
  }
  async routeElicitationRequest(e, t) {
    this.assertTarget(e, "elicitation request");
    const n = await this.commandService.executeCommand("mcp.elicitationRequest", LFa(e, t));
    return W$m(n);
  }
  async routeLeaseElicitationRequest(e, t) {
    this.assertTarget(e, "lease elicitation request");
    const n = await this.commandService.executeCommand("mcp.leaseElicitationRequest", LFa(e, t));
    return W$m(n);
  }
  async routeCursorAccessToken(e, t) {
    this.assertTarget(e, "Cursor access token");
    const n = i6n(e.identifier);
    if (Qms({
      identifier: n,
      serverUrl: t.serverUrl
    })) return this.cursorAuthenticationService.getAccessToken();
  }
  assertTarget(e, t) {
    hXk(e, {
      windowId: this.currentWindowId,
      workspaceId: this.currentWorkspaceId
    }, t);
  }
};
function hXk(e, t, n) {
  if (!e.identifier) throw new Error(`Cannot route MCP ${n} without a server identifier`);
  if (e.windowId !== void 0) {
    if (e.windowId !== t.windowId) throw new Error(`Cannot route MCP ${n} for window ${e.windowId} in window ${t.windowId}`);
    return;
  }
  if (e.workspaceId !== void 0 && e.workspaceId !== t.workspaceId) throw new Error(`Cannot route MCP ${n} for workspace ${e.workspaceId} in workspace ${t.workspaceId}`);
}
I();
var pXk = class {
  constructor(e) {
    this.experimentService = e;
  }
  async checkFeatureGate(e) {
    return this.experimentService.checkFeatureGate(e, {
      disableExposureLog: !0
    });
  }
  async getDynamicConfigValue(e) {
    return this.experimentService.getDynamicConfig(e, {
      disableExposureLog: !0
    });
  }
};
I(), Ct(), we(), qn(), Snr();
var mXk = "mcp_settings_overhaul",
  gXk = "mcp_user_extension_stdio_unsandboxed_win32",
  fXk = class extends Ee {
    constructor(e, t) {
      super(), this.adminSettingsService = e, this.experimentService = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(this.adminSettingsService.onDidChange(() => this._onDidChange.fire())), this._register(this.experimentService.onDidChangeGates(() => this._onDidChange.fire()));
    }
    async getMcpNetworkControlsConfig(e) {
      const t = this.adminSettingsService.getCached(),
        n = t.allowedMcpConfiguration;
      if (!this.experimentService.checkFeatureGate(mXk, {
        disableExposureLog: !0
      })) return {
        enabled: !1,
        localAgentNetworkAllowlist: t.networkAllowlist
      };
      const r = Ho && this.isWin32UserExtensionStdioUnsandboxEnabled();
      return $T_({
        allowedMcpConfiguration: n,
        server: e,
        localAgentNetworkAllowlist: t.networkAllowlist,
        unmatchedServerAllowlist: [],
        stdioPlatform: Ho ? "win32" : void 0,
        unsandboxUserExtensionStdio: r
      });
    }
    isWin32UserExtensionStdioUnsandboxEnabled() {
      try {
        return this.experimentService.checkFeatureGate(gXk, {
          disableExposureLog: !1
        });
      } catch {
        return !1;
      }
    }
  };
wo(), I(), GS(), we(), NR(), Mn(), Xn(), K7e();
var NFa = class extends Ee {
  constructor(e, t) {
    super(), this.logService = t, this.serverService = Nx.toService(e.getChannel(a3e.servers));
  }
  isEnabled() {
    return !0;
  }
  async arm(e) {
    try {
      return await this.serverService.armCloudMcpOAuthLoopback({
        state: e
      });
    } catch (t) {
      return this.logService.warn(`[CloudMcpOAuthLoopback] arm failed: ${Rg(t)}`), {
        kind: "unavailable",
        reason: "bind_failed",
        error: Rg(t)
      };
    }
  }
  async waitForCallback(e) {
    try {
      return await this.serverService.awaitCloudMcpOAuthCallback({
        state: e
      });
    } catch (t) {
      return this.logService.warn(`[CloudMcpOAuthLoopback] wait failed: ${Rg(t)}`), {
        kind: "failed",
        reason: "timeout",
        error: Rg(t)
      };
    }
  }
  async cancel(e) {
    try {
      await this.serverService.cancelCloudMcpOAuthLoopback({
        state: e
      });
    } catch (t) {
      this.logService.warn(`[CloudMcpOAuthLoopback] cancel failed: ${Rg(t)}`);
    }
  }
};
NFa = re([C(0, xDt), C(1, Gn)], NFa), un(z7e, NFa, 1), I(), gn(), we(), NR(), Mn(), I(), dsr(), KG();
function vXk(e) {
  return e.type === "stdio" ? {
    type: "stdio",
    command: e.command,
    args: e.args,
    env: e.env,
    cwd: e.cwd
  } : {
    type: e.type,
    serverUrl: e.serverUrl,
    headers: e.headers,
    auth: e.auth
  };
}
function _Xk(e) {
  return {
    name: e.name,
    description: e.description ?? "",
    parameters: JSON.stringify(e.arguments ?? [])
  };
}
function bXk(e) {
  return {
    tools: e.tools,
    prompts: e.prompts?.map(_Xk) ?? [],
    resources: e.resources,
    refreshState: e.refreshState
  };
}
function OFa(e) {
  return {
    identifier: e.serverId,
    oauthScopeKey: e.oauthScopeKey,
    name: e.serverName ?? e.serverId,
    transport: vXk(e.serverInfo),
    projectPath: e.serverInfo.projectPath,
    projectFsPath: e.projectFsPath,
    workspaceFolderFsPaths: e.workspaceFolderFsPaths,
    profileId: e.profileId,
    isDefaultProfile: e.isDefaultProfile,
    resolvedConfigHash: e.resolvedConfigHash
  };
}
var yXk = Object.freeze({
    success: !1,
    connected: !1,
    statusType: "error",
    error: Cnr
  }),
  SXk = Object.freeze({
    success: !1,
    connected: !1,
    statusType: "error",
    error: V9n
  }),
  kXk = {
    server_placed: yXk,
    placement_unknown: SXk
  },
  wXk = class {
    constructor(e) {
      this.serverId = e.serverId, this.serverName = e.serverName, this.serverService = e.serverService, this.toolService = e.toolService, this.windowId = e.windowId, this.workspaceId = e.workspaceId, this.profileId = e.profileId, this.isDefaultProfile = e.isDefaultProfile, this.projectScopeHash = e.projectScopeHash, this.projectFsPath = e.projectFsPath, this.workspaceFolderFsPaths = e.workspaceFolderFsPaths, this.withholdReason = e.withholdReason, this.oauthScopeKey = g8h({
        serverId: e.serverId,
        profileId: e.profileId,
        isDefaultProfile: e.isDefaultProfile,
        projectScopeHash: e.projectScopeHash
      });
    }
    getSubscription(e) {
      return {
        windowId: this.windowId,
        workspaceId: this.workspaceId,
        identifier: e
      };
    }
    resolveConfigHash(e) {
      return L2_(CXk(e));
    }
    updateProcessRegistryKey(e) {
      const t = N2_({
        serverId: this.serverId,
        profileId: this.profileId,
        isDefaultProfile: this.isDefaultProfile,
        projectScopeHash: this.projectScopeHash,
        resolvedConfigHash: this.resolveConfigHash(e)
      });
      return this.processRegistryKey = t, t;
    }
    async getActiveProcessRegistryKey() {
      if (this.processRegistryKey) return this.processRegistryKey;
      const t = (await this.serverService.getActiveServers()).find(n => f8h({
        scopedServerId: n,
        profileId: this.profileId,
        isDefaultProfile: this.isDefaultProfile,
        projectScopeHash: this.projectScopeHash
      }) === this.serverId);
      if (t) return this.processRegistryKey = t, t;
    }
    async requireActiveProcessRegistryKey(e) {
      const t = await this.getActiveProcessRegistryKey();
      if (!t) throw new Error(`Cannot ${e} before MCP process client is registered for server "${this.serverId}"`);
      return t;
    }
    withheldResult(e) {
      const t = e.type === "streamableHttp",
        n = this.withholdReason?.({
          identifier: this.serverId,
          url: t ? e.serverUrl : void 0,
          isHttp: t,
          ...(e.type === "streamableHttp" && e.placement !== void 0 ? {
            declaredPlacement: e.placement
          } : {})
        });
      return n === void 0 ? void 0 : kXk[n];
    }
    async createClient(e) {
      const t = this.withheldResult(e);
      if (t !== void 0) return t;
      const n = this.updateProcessRegistryKey(e),
        i = OFa({
          serverId: n,
          oauthScopeKey: this.oauthScopeKey,
          serverName: this.serverName,
          serverInfo: e,
          profileId: this.profileId,
          isDefaultProfile: this.isDefaultProfile,
          projectFsPath: this.projectFsPath,
          workspaceFolderFsPaths: this.workspaceFolderFsPaths,
          resolvedConfigHash: this.resolveConfigHash(e)
        }),
        r = await this.serverService.subscribe(this.getSubscription(n), i);
      return {
        success: r.success,
        connected: r.connected,
        statusType: r.statusType,
        error: r.error
      };
    }
    async ensureConnected(e, t = "unknown") {
      const n = this.withheldResult(e);
      if (n !== void 0) return n;
      const i = this.updateProcessRegistryKey(e),
        r = OFa({
          serverId: i,
          oauthScopeKey: this.oauthScopeKey,
          serverName: this.serverName,
          serverInfo: e,
          profileId: this.profileId,
          isDefaultProfile: this.isDefaultProfile,
          projectFsPath: this.projectFsPath,
          workspaceFolderFsPaths: this.workspaceFolderFsPaths,
          resolvedConfigHash: this.resolveConfigHash(e)
        }),
        s = await this.serverService.ensureConnected(this.getSubscription(i), r, t);
      return {
        success: s.success,
        connected: s.connected,
        statusType: s.statusType,
        error: s.error
      };
    }
    async deleteClient(e) {
      const t = await this.getActiveProcessRegistryKey();
      this.processRegistryKey = void 0, t && (await this.serverService.unsubscribe(this.getSubscription(t)));
    }
    async reloadClient(e, t = "user_requested") {
      const n = this.withheldResult(e);
      if (n !== void 0) return n;
      const i = this.updateProcessRegistryKey(e),
        r = OFa({
          serverId: i,
          oauthScopeKey: this.oauthScopeKey,
          serverName: this.serverName,
          serverInfo: e,
          profileId: this.profileId,
          isDefaultProfile: this.isDefaultProfile,
          projectFsPath: this.projectFsPath,
          workspaceFolderFsPaths: this.workspaceFolderFsPaths,
          resolvedConfigHash: this.resolveConfigHash(e)
        }),
        s = await this.serverService.reload(i, r, t);
      return {
        success: s.success,
        connected: s.connected,
        statusType: s.statusType,
        error: s.error
      };
    }
    async probeServer(e = "wake_probe") {
      const t = await this.getActiveProcessRegistryKey();
      t && (await this.serverService.probeServers([t], e));
    }
    async callTool(e, t, n) {
      const {
        abortSignal: i
      } = n;
      i?.throwIfAborted();
      const r = await this.requireActiveProcessRegistryKey("call tool"),
        s = `${r}:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`,
        o = this.toolService.callTool({
          identifier: r,
          toolName: e,
          args: t,
          toolCallId: n.toolCallId,
          composerId: n.composerId,
          useLeaseElicitation: n.useLeaseElicitation,
          correlationId: s,
          callerWindowId: this.windowId,
          callerWorkspaceId: this.workspaceId
        });
      if (!i) return (await o).result;
      let a;
      return (await Promise.race([o, new Promise((l, u) => {
        const h = () => u(new Error("Tool call was cancelled"));
        i.addEventListener("abort", h, {
          once: !0
        }), a = () => i.removeEventListener("abort", h);
      })]).finally(() => a?.())).result;
    }
    async getPrompt(e, t) {
      return this.toolService.getPrompt(await this.requireActiveProcessRegistryKey("get prompt"), e, t);
    }
    async readResource(e) {
      return this.toolService.readResource(await this.requireActiveProcessRegistryKey("read resource"), e);
    }
    async listOfferings() {
      const e = await this.toolService.listOfferings(await this.requireActiveProcessRegistryKey("list offerings"));
      return bXk(e);
    }
    async listToolsRaw() {
      return (await this.toolService.listToolsRaw(await this.requireActiveProcessRegistryKey("list raw tools"))).map(t => {
        let n, i;
        try {
          n = t.parameters ? JSON.parse(t.parameters) : void 0;
        } catch {
          n = void 0;
        }
        try {
          i = t.outputSchema ? JSON.parse(t.outputSchema) : void 0;
        } catch {
          i = void 0;
        }
        return {
          name: t.name,
          description: t.description,
          inputSchema: n,
          outputSchema: i
        };
      });
    }
    async logoutServer() {
      const e = await this.getActiveProcessRegistryKey();
      this.processRegistryKey = void 0, await this.serverService.logoutServer({
        identifier: this.oauthScopeKey,
        profileId: this.profileId,
        isDefaultProfile: this.isDefaultProfile,
        processRegistryKey: e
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
function CXk(e) {
  return e.type === "stdio" ? {
    type: e.type,
    command: e.command,
    args: e.args,
    env: e.env,
    cwd: e.cwd
  } : {
    type: e.type,
    serverUrl: e.serverUrl,
    headers: e.headers,
    auth: e.auth ? {
      CLIENT_ID: e.auth.CLIENT_ID
    } : void 0
  };
}
KG(), jr(), py(), ITt(), dsr();
function TXk(e, t) {
  return e.snapshotEpoch !== t.snapshotEpoch ? e.snapshotEpoch - t.snapshotEpoch : e.snapshotRevision - t.snapshotRevision;
}
function EXk(e, t) {
  const n = e.get(t.serverIdentifier);
  (!n || TXk(n, t) < 0) && e.set(t.serverIdentifier, t);
}