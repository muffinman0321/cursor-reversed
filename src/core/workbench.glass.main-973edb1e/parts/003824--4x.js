function $4x(t) {
  return t.remoteAuthority !== void 0 ? xFe(t.remoteAuthority) === "background-composer" ? "cloud" : x4e(t.remoteAuthority) : t.workspaceId === eI.id ? "empty" : "local";
}
rp(), Bh(), id(), FA(), E(), Lt(), cz(), R_(), qn(), bi(), qt(), Sn(), IW(), US(), Xi(), E(), Ve(), E(), Xn(), Ve(), Yi(), Rr(), O3o(), er(), s2();
var H4x = class extends cti {
    constructor(t, e, n, i, r) {
      super(), this.remoteService = n, this.environmentService = i, this.profileStorageDisposables = this._register(new Pt()), this.workspaceStorageDisposables = this._register(new Pt()), this.applicationStorageProfile = e.defaultProfile, this.ownsApplicationStorage = !r, this.applicationStorage = r ?? this.createApplicationStorage(), this.applicationStorageListener = this._register(this.applicationStorage.onDidChangeStorage(s => this.emitDidChangeValue(-1, s))), this.profileStorageProfile = e.currentProfile, this.profileStorage = this.createProfileStorage(this.profileStorageProfile), this.workspaceStorageId = t?.id, this.workspaceStorage = this.createWorkspaceStorage(t);
    }
    createApplicationStorage() {
      const t = this._register(new fTb(this.remoteService.getChannel("storage")));
      return this._register(new ntt(t));
    }
    shouldKeepOwnedApplicationStorageOpen() {
      return !1;
    }
    createProfileStorage(t) {
      this.profileStorageDisposables.clear(), this.profileStorageProfile = t;
      let e;
      if (lti(t)) e = this.applicationStorage;else {
        const n = this.profileStorageDisposables.add(new gTb(this.remoteService.getChannel("storage"), t));
        e = this.profileStorageDisposables.add(new ntt(n));
      }
      return this.profileStorageDisposables.add(e.onDidChangeStorage(n => this.emitDidChangeValue(0, n))), e;
    }
    createWorkspaceStorage(t) {
      this.workspaceStorageDisposables.clear(), this.workspaceStorageId = t?.id;
      let e;
      if (t) {
        const n = this.workspaceStorageDisposables.add(new FXE(this.remoteService.getChannel("storage"), t));
        e = this.workspaceStorageDisposables.add(new ntt(n)), this.workspaceStorageDisposables.add(e.onDidChangeStorage(i => this.emitDidChangeValue(1, i)));
      }
      return e;
    }
    async doInitialize() {
      await x_.settled([this.applicationStorage.init(), this.profileStorage.init(), this.workspaceStorage?.init() ?? Promise.resolve()]);
    }
    getStorage(t) {
      const e = this.detachedApplicationStorage;
      if (e) switch (t) {
        case -1:
          return e;
        case 0:
          return this.profileStorage === e ? e : void 0;
        default:
          return;
      }
      switch (t) {
        case -1:
          return this.applicationStorage;
        case 0:
          return this.profileStorage;
        default:
          return this.workspaceStorage;
      }
    }
    async createDetachedApplicationStorageSnapshot(t) {
      const e = new iti();
      await e.updateItems({
        insert: new Map(t)
      });
      const n = this._register(new ntt(e, {
        hint: kmn.STORAGE_IN_MEMORY
      }));
      return await n.init(), n;
    }
    getLogDetails(t) {
      switch (t) {
        case -1:
          return this.applicationStorageProfile.globalStorageHome.with({
            scheme: Mt.file
          }).fsPath;
        case 0:
          return this.profileStorageProfile?.globalStorageHome.with({
            scheme: Mt.file
          }).fsPath;
        default:
          return this.workspaceStorageId ? `${js(this.environmentService.workspaceStorageHome, this.workspaceStorageId, "state.vscdb").with({
            scheme: Mt.file
          }).fsPath}` : void 0;
      }
    }
    async close() {
      this.stopFlushWhenIdle(), this.emitWillSaveState(uve.SHUTDOWN);
      for (const n of this.onDiskShouldSaveCallbacks) try {
        await n(uve.SHUTDOWN);
      } catch (i) {
        console.error(i);
      }
      const t = !this.ownsApplicationStorage || this.shouldKeepOwnedApplicationStorageOpen(),
        e = this.profileStorage === this.applicationStorage;
      if (t) {
        const n = await this.createDetachedApplicationStorageSnapshot(this.applicationStorage.items);
        this.detachedApplicationStorage = n, e && (this.profileStorage = n);
      }
      await x_.settled([t ? this.applicationStorage.flush(0) : this.applicationStorage.close(), e && t ? Promise.resolve() : this.profileStorage.close(), this.workspaceStorage?.close() ?? Promise.resolve()]), this.workspaceStorageDisposables.clear(), t && (this.applicationStorageListener.dispose(), this.profileStorageDisposables.clear());
    }
    async switch(t, e) {
      if (!this.detachedApplicationStorage) return super.switch(t, e);
    }
    async switchToProfile(t) {
      if (!this.canSwitchProfile(this.profileStorageProfile, t)) return;
      const e = this.profileStorage,
        n = e.items;
      e !== this.applicationStorage && (await e.close()), this.profileStorage = this.createProfileStorage(t), await this.profileStorage.init(), this.switchData(n, this.profileStorage, 0);
    }
    async switchToWorkspace(t, e) {
      const n = this.workspaceStorage,
        i = n?.items ?? new Map();
      await n?.close(), this.workspaceStorage = this.createWorkspaceStorage(t), await this.workspaceStorage.init(), this.switchData(i, this.workspaceStorage, 1);
    }
    hasScope(t) {
      return S_d(t) ? this.profileStorageProfile.id === t.id : this.workspaceStorageId === t.id;
    }
  },
  W4x = class extends H4x {
    constructor(t, e, n, i, r, s) {
      super(t, {
        currentProfile: e.currentProfile,
        defaultProfile: n.defaultProfile
      }, i, r, s), this.userDataProfileService = e, this.applicationStorageShared = !1, this.profileListener = this._register(new ei()), this.applicationStorageShared = s !== void 0, this.registerListeners();
    }
    shareApplicationStorage() {
      return this.applicationStorageShared = !0, this.applicationStorage;
    }
    shouldKeepOwnedApplicationStorageOpen() {
      return this.applicationStorageShared;
    }
    registerListeners() {
      this.profileListener.value = this.userDataProfileService.onDidChangeCurrentProfile(t => t.join(this.switchToProfile(t.profile)));
    }
    async close() {
      this.profileListener.clear(), await super.close();
    }
  };
wr(), Ult(), er(), ba(), Ve(), uP(), E(), jD();
var Dio = class {
  constructor(t, e) {
    return this.windowId = t, EP.toService(e.getChannel("nativeHost"), {
      context: t,
      properties: (() => {
        const n = new Map();
        return n.set("windowId", t), n;
      })()
    });
  }
};
Dio = Ae([F(1, XF)], Dio), E(), Xn(), bi(), qt(), Ve(), Yi(), au(), E(), Xn();
function G4x(t, e, n) {
  let i = t.get(e);
  (!i || i.isSettled) && (i = new df(), t.set(e, i)), i.complete(n);
}
var Bdu = class extends at {
  constructor(t, e) {
    super(), this.remoteResourceLoader = e, this._onDidChangeConnectionData = this._register(new Ze()), this.onDidChangeConnectionData = this._onDidChangeConnectionData.event, this._resolveAuthorityAttempts = new Map(), this._resolveAuthorityRequests = new Map(), this._connectionTokens = new Map(), this._canonicalURIRequests = new Map(), this._canonicalURIProvider = null, BOe.setServerRootPath(t, void 0);
  }
  resolveAuthority(t) {
    return this._resolveAuthorityRequests.has(t) || this._resolveAuthorityRequests.set(t, new df()), this._resolveAuthorityRequests.get(t).p;
  }
  async getCanonicalURI(t) {
    const e = t.toString(),
      n = this._canonicalURIRequests.get(e);
    if (n) return n.result.p;
    const i = new df();
    return this._canonicalURIProvider?.(t).then(r => i.complete(r), r => i.error(r)), this._canonicalURIRequests.set(e, {
      input: t,
      result: i
    }), i.p;
  }
  getConnectionData(t) {
    if (!this._resolveAuthorityRequests.has(t)) return null;
    const e = this._resolveAuthorityRequests.get(t);
    if (!e.isResolved) return null;
    const n = this._connectionTokens.get(t);
    return {
      connectTo: e.value.authority.connectTo,
      connectionToken: n
    };
  }
  _beginResolveAuthorityAttempt(t, e) {
    this._resolveAuthorityAttempts.set(t, e);
  }
  _clearResolvedAuthorityForAttempt(t, e) {
    return this._resolveAuthorityAttempts.get(t) !== e ? !1 : (this._clearResolvedAuthority(t), !0);
  }
  _setResolvedAuthorityForAttempt(t, e, n) {
    return this._resolveAuthorityAttempts.get(t.authority) !== n ? !1 : (this._setResolvedAuthority(t, e), !0);
  }
  _setResolvedAuthorityErrorForAttempt(t, e, n) {
    return this._resolveAuthorityAttempts.get(t) !== n ? !1 : (this._setResolvedAuthorityError(t, e), !0);
  }
  _clearResolvedAuthority(t) {
    this._resolveAuthorityAttempts.delete(t), this._resolveAuthorityRequests.has(t) && (this._resolveAuthorityRequests.get(t).cancel(), this._resolveAuthorityRequests.delete(t), this._onDidChangeConnectionData.fire());
  }
  _setResolvedAuthority(t, e) {
    const n = t.authority;
    this._resolveAuthorityAttempts.delete(n), t.connectTo.type === 0 ? BOe.set(n, t.connectTo.host, t.connectTo.port) : BOe.setDelegate(this.remoteResourceLoader.getResourceUriProvider()), t.connectionToken && (BOe.setConnectionToken(n, t.connectionToken), this._connectionTokens.set(n, t.connectionToken));
    const i = {
      authority: t,
      options: e
    };
    G4x(this._resolveAuthorityRequests, n, i), this._onDidChangeConnectionData.fire();
  }
  _setResolvedAuthorityError(t, e) {
    if (this._resolveAuthorityAttempts.delete(t), this._resolveAuthorityRequests.has(t)) {
      const n = this._resolveAuthorityRequests.get(t),
        i = e instanceof Error ? e : new Error("Unknown remote authority resolution error");
      n.error(uD.fromError(i));
    }
  }
  _setAuthorityConnectionToken(t, e) {
    this._connectionTokens.set(t, e), BOe.setConnectionToken(t, e), this._onDidChangeConnectionData.fire();
  }
  _setCanonicalURIProvider(t) {
    this._canonicalURIProvider = t, this._canonicalURIRequests.forEach(({
      result: e,
      input: n
    }) => {
      this._canonicalURIProvider(n).then(i => e.complete(i), i => e.error(i));
    });
  }
};
Bdu = Ae([F(0, _c)], Bdu), AM(), E(), Lt(), If(), AM(), au(), E(), Ve(), bi(), Xn(), mp(), fo(), jD(), ao(), FTt(), If(), AM(), E(), Sn(), uz();
var AIe = class {
  static async getEnvironmentData(t, e, n) {
    const i = {
        remoteAuthority: e,
        profile: n
      },
      r = await t.call("getEnvironmentData", i);
    return {
      pid: r.pid,
      connectionToken: r.connectionToken,
      appRoot: st.revive(r.appRoot),
      settingsPath: st.revive(r.settingsPath),
      logsPath: st.revive(r.logsPath),
      extensionHostLogsPath: st.revive(r.extensionHostLogsPath),
      globalStorageHome: st.revive(r.globalStorageHome),
      workspaceStorageHome: st.revive(r.workspaceStorageHome),
      localHistoryHome: st.revive(r.localHistoryHome),
      userHome: st.revive(r.userHome),
      os: r.os,
      arch: r.arch,
      marks: r.marks,
      useHostProxy: r.useHostProxy,
      profiles: _Y(r.profiles),
      isUnsupportedGlibc: r.isUnsupportedGlibc
    };
  }
  static async getExtensionHostExitInfo(t, e, n) {
    const i = {
      remoteAuthority: e,
      reconnectionToken: n
    };
    return t.call("getExtensionHostExitInfo", i);
  }
  static async enableExtensionHostInspectPort(t, e, n, i) {
    const r = {
      remoteAuthority: e,
      reconnectionToken: n,
      timeoutMs: i
    };
    return t.call("enableExtensionHostInspectPort", r);
  }
  static async crashExtensionHostForDev(t, e, n) {
    const i = {
      remoteAuthority: e,
      reconnectionToken: n
    };
    return t.call("crashExtensionHostForDev", i);
  }
  static async startRemoteAgentCpuProfile(t, e, n) {
    const i = {
      remoteAuthority: e,
      maxDurationMs: n
    };
    return t.call("startRemoteAgentCpuProfile", i);
  }
  static async stopRemoteAgentCpuProfile(t, e) {
    return t.call("stopRemoteAgentCpuProfile", e);
  }
  static onWatchdogReportsUnresponsive(t, e, n) {
    const i = {
      remoteAuthority: e,
      reconnectionToken: n
    };
    return t.listen("onWatchdogReportsUnresponsive", i);
  }
  static getDiagnosticInfo(t, e) {
    return t.call("getDiagnosticInfo", e);
  }
  static updateTelemetryLevel(t, e) {
    return t.call("updateTelemetryLevel", {
      telemetryLevel: e
    });
  }
  static logTelemetry(t, e, n) {
    return t.call("logTelemetry", {
      eventName: e,
      data: n
    });
  }
  static registerAuthId(t, e) {
    return t.call("registerAuthId", {
      authId: e
    });
  }
  static flushTelemetry(t) {
    return t.call("flushTelemetry");
  }
  static async ping(t) {
    await t.call("ping");
  }
};
qt(), Xi(), au(), Rw(), Bxn();
async function q4x(t, e, n) {
  const i = n?.cancellationToken ?? Qs.None;
  let r = !1,
    s;
  const o = t.onDidStateChange(a => {
    a.type === 3 && (r = !0, (a.reason === Ars || a.reason === Rrs) && (s = a.reason));
  });
  try {
    await zN(t.retryNow(), i);
  } finally {
    o.dispose();
  }
  return s !== void 0 ? msf(s, n) ? (await zN(e(), i), {
    type: "replacedManagementConnection"
  }) : {
    type: "permanentFailure"
  } : r ? {
    type: "permanentFailure"
  } : {
    type: "reconnected"
  };
}
var Udu = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.remoteSocketFactoryService = t, this.userDataProfileService = e, this._environmentService = n, this._remoteAuthorityResolverService = r, this._environmentService.remoteAuthority ? this._connection = this._register(new V4x(this._environmentService.remoteAuthority, i.commit, i.quality, this.remoteSocketFactoryService, this._remoteAuthorityResolverService, s, o, a, this._environmentService.isGlass)) : this._connection = null, this._environment = null, this._connection && this._register(this._connection.onDidStateChange(l => {
      l.type === 0 && (this._environment = null);
    }));
  }
  getConnection() {
    return this._connection;
  }
  getEnvironment() {
    return this.getRawEnvironment().then(void 0, () => null);
  }
  getRawEnvironment() {
    if (!this._environment) {
      const t = this._withChannel(async (e, n) => {
        const i = await AIe.getEnvironmentData(e, n.remoteAuthority, this.userDataProfileService.currentProfile.isDefault ? void 0 : this.userDataProfileService.currentProfile.id);
        return this._remoteAuthorityResolverService._setAuthorityConnectionToken(n.remoteAuthority, i.connectionToken), i;
      }, null);
      this._environment = t, t.catch(() => {
        this._environment === t && (this._environment = null);
      });
    }
    return this._environment;
  }
  getExtensionHostExitInfo(t) {
    return this._withChannel((e, n) => AIe.getExtensionHostExitInfo(e, n.remoteAuthority, t), null);
  }
  onWatchdogReportsUnresponsive(t) {
    const e = this.getConnection();
    if (!e) return sn.None;
    const n = e.getChannel("remoteextensionsenvironment");
    return AIe.onWatchdogReportsUnresponsive(n, e.remoteAuthority, t);
  }
  enableExtensionHostInspectPort(t, e) {
    return this._withChannel((n, i) => AIe.enableExtensionHostInspectPort(n, i.remoteAuthority, t, e), null);
  }
  crashExtensionHostForDev(t) {
    return this._withChannel((e, n) => AIe.crashExtensionHostForDev(e, n.remoteAuthority, t), null);
  }
  startRemoteAgentCpuProfile(t) {
    return this._withChannel((e, n) => AIe.startRemoteAgentCpuProfile(e, n.remoteAuthority, t), null);
  }
  stopRemoteAgentCpuProfile(t) {
    return this._withChannel((e, n) => AIe.stopRemoteAgentCpuProfile(e, {
      remoteAuthority: n.remoteAuthority,
      sessionId: t.sessionId
    }), null);
  }
  getDiagnosticInfo(t) {
    return this._withChannel(e => AIe.getDiagnosticInfo(e, t), void 0);
  }
  updateTelemetryLevel(t) {
    return this._withTelemetryChannel(e => AIe.updateTelemetryLevel(e, t), void 0);
  }
  registerAuthId(t) {
    return this._withTelemetryChannel(e => AIe.registerAuthId(e, t), void 0);
  }
  logTelemetry(t, e) {
    return this._withTelemetryChannel(n => AIe.logTelemetry(n, t, e), void 0);
  }
  flushTelemetry() {
    return this._withTelemetryChannel(t => AIe.flushTelemetry(t), void 0);
  }
  getRoundTripTime() {
    return this._withTelemetryChannel(async t => {
      const e = Date.now();
      return await AIe.ping(t), Date.now() - e;
    }, void 0);
  }
  async endConnection() {
    this._connection && (await this._connection.end(), this._connection.dispose());
  }
  async retryConnection() {
    this._connection && (await this._connection.retryConnection());
  }
  async suspendConnectionForDormancy() {
    return this._connection ? hV.suspendAllForDormancy(this._connection.remoteAuthority) : 0;
  }
  async resumeConnectionFromDormancy() {
    return this._connection ? hV.resumeAllFromDormancy(this._connection.remoteAuthority) : !1;
  }
  isConnectionDormant() {
    return this._connection ? hV.isDormant(this._connection.remoteAuthority) : !1;
  }
  getConnectionPermanentFailure() {
    return this._connection ? hV.getPermanentFailureKind(this._connection.remoteAuthority) : void 0;
  }
  getDormantConnectionQueueStats() {
    return this._connection ? hV.getDormantQueueStats(this._connection.remoteAuthority) : {
      connections: 0,
      queuedMessages: 0,
      queuedBytes: 0
    };
  }
  async repairConnection(t) {
    return this._connection ? (this._environment = null, this._connection.repairConnection(t)) : {
      type: "permanentFailure"
    };
  }
  _withChannel(t, e) {
    const n = this.getConnection();
    return n ? n.withChannel("remoteextensionsenvironment", i => t(i, n)) : Promise.resolve(e);
  }
  _withTelemetryChannel(t, e) {
    const n = this.getConnection();
    return n ? n.withChannel("telemetry", i => t(i, n)) : Promise.resolve(e);
  }
};
Udu = Ae([F(0, Fxn), F(1, O0), F(2, cs), F(3, _c), F(4, EF), F(5, Azi), F(6, Ni), F(7, iQe)], Udu);
function z4x(t, e, n, i) {
  return i ? {
    call: (r, s, o) => e().then(a => a.getChannel(t).call(r, s, o)),
    listen: (r, s) => (o, a = null, l) => {
      const c = new Pt(),
        u = c.add(new hY());
      let d = !1;
      const h = () => {
        e().then(f => {
          d || (u.input = f.getChannel(t).listen(r, s));
        }, () => {
          d || (u.input = sn.None);
        });
      };
      h(), c.add(n(f => {
        f.type === 4 && h();
      })), c.add(u.event(o, a));
      const p = On(() => {
        d = !0, c.dispose();
      });
      return l instanceof Pt ? l.add(p) : Array.isArray(l) && l.push(p), p;
    }
  } : vrs(e().then(r => r.getChannel(t)));
}
var V4x = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this._commit = e, this._quality = n, this._remoteSocketFactoryService = i, this._remoteAuthorityResolverService = r, this._signService = s, this._logService = o, this._remoteConnectionProgressService = a, this._isGlass = l, this._onReconnecting = this._register(new Ze()), this.onReconnecting = this._onReconnecting.event, this._onDidStateChange = this._register(new Ze()), this.onDidStateChange = this._onDidStateChange.event, this._hasLatchedPermanentInitialConnectionFailure = !1, this._registeredChannels = new Map(), this.end = () => Promise.resolve(), this.remoteAuthority = t, this._connection = null, this._initialConnectionGate = pF(t) !== void 0 ? new df() : void 0, this._register(On(() => this.openInitialConnectionGate()));
  }
  get _pendingInitialConnectionGate() {
    return this._initialConnectionGate && !this._initialConnectionGate.isSettled ? this._initialConnectionGate : void 0;
  }
  openInitialConnectionGate() {
    this._pendingInitialConnectionGate?.complete(void 0);
  }
  whenInitialConnectionGateOpen() {
    return this._pendingInitialConnectionGate?.p;
  }
  getChannel(t) {
    return z4x(t, () => this._getOrCreateConnection(), this.onDidStateChange, this._isGlass === !0);
  }
  withChannel(t, e) {
    const n = this.getChannel(t);
    return e(n);
  }
  registerChannel(t, e) {
    this._registeredChannels.set(t, e), this._getOrCreateConnection().then(n => n.registerChannel(t, e));
  }
  async getInitialConnectionTimeMs() {
    try {
      await this._getOrCreateConnection();
    } catch {}
    return this._initialConnectionMs;
  }
  cancelReconnect() {
    const t = this._managementPersistentConnection;
    t && t.then(e => e.cancelReconnect(), () => {}).catch(e => this._logService.error("[remote-connection] Failed to cancel reconnecting:", e));
  }
  async retryConnection() {
    const t = this._prepareToRecoverByCreate(),
      e = await this._getConnectionHandle();
    if (t) {
      this._onDidStateChange.fire(new $xn(e.reconnectionToken, 0, 1));
      return;
    }
    await e.retryNow();
  }
  async repairConnection(t) {
    const e = this._prepareToRecoverByCreate(),
      n = await this._getConnectionHandle();
    return e ? (this._onDidStateChange.fire(new $xn(n.reconnectionToken, 0, 1)), {
      type: "reconnected"
    }) : q4x(n, () => this._replaceManagementConnectionAfterServerRestart(n), t);
  }
  _prepareToRecoverByCreate() {
    return this._managementPersistentConnection !== void 0 ? !1 : (this._hasLatchedPermanentInitialConnectionFailure && (this._hasLatchedPermanentInitialConnectionFailure = !1, this._connection = null), hV.clearPermanentFailure(this.remoteAuthority), !0);
  }
  async _replaceManagementConnectionAfterServerRestart(t) {
    t.dispose(), hV.clearPermanentFailure(this.remoteAuthority), this._managementPersistentConnection = void 0, this._connection = null, await this._getOrCreateConnection();
    const e = await this._getConnectionHandle();
    this._onDidStateChange.fire(new $xn(e.reconnectionToken, 0, 1));
  }
  _getOrCreateConnection() {
    return this._connection || (this._connection = this._createConnection()), this._connection;
  }
  async _getConnectionHandle() {
    this._managementPersistentConnection || (await this._getOrCreateConnection());
    const t = this._managementPersistentConnection;
    if (!t) throw new Error("Remote connection is not available");
    return t;
  }
  _throwIfDisposed() {
    if (this._store.isDisposed) throw this._initialConnectionMs ??= 0, new Mc();
  }
  async _createConnection() {
    this._throwIfDisposed();
    const t = this.whenInitialConnectionGateOpen();
    t && (await t, this._throwIfDisposed());
    let e = !0;
    const n = {
      commit: this._commit,
      quality: this._quality,
      addressProvider: {
        getAddress: async () => {
          e ? e = !1 : this._onReconnecting.fire(void 0);
          const {
            authority: s
          } = await this._remoteAuthorityResolverService.resolveAuthority(this.remoteAuthority);
          return {
            connectTo: s.connectTo,
            connectionToken: s.connectionToken
          };
        }
      },
      remoteSocketFactoryService: this._remoteSocketFactoryService,
      signService: this._signService,
      logService: this._logService,
      ipcLogger: null,
      keepSocketOnPermanentFailure: this._isGlass === !0
    };
    let i;
    const r = Date.now();
    try {
      if (this._managementPersistentConnection = D3k(n, this.remoteAuthority, "renderer"), i = await this._managementPersistentConnection, this._store.isDisposed) throw i.dispose(), new Mc();
      this._register(i), this.reconnectionToken = i.reconnectionToken;
      for (const [s, o] of this._registeredChannels) i.client.registerChannel(s, o);
      this._remoteConnectionProgressService.report({
        authority: this.remoteAuthority,
        phase: "connected"
      });
    } catch (s) {
      throw this._managementPersistentConnection = void 0, Uxn(s) ? this._hasLatchedPermanentInitialConnectionFailure = !0 : this._store.isDisposed || (this._connection = null), s;
    } finally {
      this._initialConnectionMs = Date.now() - r;
    }
    return i.protocol.onDidDispose(() => {
      i.dispose();
    }), this.end = () => (i.protocol.sendDisconnect(), i.protocol.drain()), this._register(i.onDidStateChange(s => {
      this._onDidStateChange.fire(s);
    })), i.client;
  }
};
Xi(), ao(), Gs(), sa(), zv(), Sn(), kc(), Rw(), Bxn(), ds();
var jdu = class extends Udu {
  constructor(t, e, n, i, r, s, o, a) {
    super(t, e, n, i, r, s, o, a);
  }
};
jdu = Ae([F(0, Fxn), F(1, O0), F(2, cs), F(3, _c), F(4, EF), F(5, Azi), F(6, Ni), F(7, iQe)], jdu);
var xer = class {
  constructor(t, e, n, i, r, s, o, a) {
    this._remoteAgentService = t, this._remoteAuthorityResolverService = s, this._remoteAgentService.getRawEnvironment().then(void 0, l => {
      if (!B4.isHandled(l)) {
        const c = [{
            label: "Reload Window",
            run: () => a.executeCommand("workbench.action.reloadWindow")
          }],
          u = this._getTroubleshootingURL();
        u && c.push({
          label: D(12999, null),
          run: () => o.open(u, {
            openExternal: !0
          })
        }), e.prompt(ii.Error, D(13e3, null, l ? l.message : ""), c);
      }
    });
  }
  _getTroubleshootingURL() {
    const t = this._remoteAgentService.getConnection();
    if (!t) return null;
    const e = this._remoteAuthorityResolverService.getConnectionData(t.remoteAuthority);
    return !e || e.connectTo.type !== 0 ? null : st.from({
      scheme: "http",
      authority: `${e.connectTo.host}:${e.connectTo.port}`,
      path: "/version"
    });
  }
};
xer.ID = "workbench.contrib.nativeRemoteConnectionFailureNotification", xer = Ae([F(0, Fh), F(1, $r), F(2, cs), F(3, Ov), F(4, Ah), F(5, EF), F(6, oc), F(7, sr)], xer), Wo(xer.ID, xer, Ho.BlockRestore), If(), E(), ho(), Xn(), za(), fo(), qt(), yy(), PT(), Ve(), cve(), Yi(), uP(), Rr(), FOe(), Lt(), fs(), E(), za(), bi(), Lt(), fs();
async function K4x(t, e, n, i, r, s) {
  let o;
  try {
    await Y4x(t, e, n, i, r, s);
  } catch (a) {
    o = a;
  } finally {
    o && r.errorTransformer && (o = r.errorTransformer(o)), typeof o < "u" && n.error(o), n.end();
  }
}
async function Y4x(t, e, n, i, r, s) {
  $du(s);
  const o = await t.open(e, {
    create: !1
  });
  try {
    $du(s);
    let a = 0,
      l = 0,
      c = r && typeof r.length == "number" ? r.length : void 0,
      u = Ar.alloc(Math.min(r.bufferSize, typeof c == "number" ? c : r.bufferSize)),
      d = r && typeof r.position == "number" ? r.position : 0,
      h = 0;
    do l = await t.read(o, d, u.buffer, h, u.byteLength - h), d += l, h += l, a += l, typeof c == "number" && (c -= l), h === u.byteLength && (await n.write(i(u)), u = Ar.alloc(Math.min(r.bufferSize, typeof c == "number" ? c : r.bufferSize)), h = 0); while (l > 0 && (typeof c != "number" || c > 0) && $du(s) && X4x(a, r));
    if (h > 0) {
      let p = h;
      typeof c == "number" && (p = Math.min(h, c)), n.write(i(u.slice(0, p)));
    }
  } catch (a) {
    throw T9t(a);
  } finally {
    await t.close(o);
  }
}
function $du(t) {
  if (t.isCancellationRequested) throw DOe();
  return !0;
}
function X4x(t, e) {
  if (typeof e?.limits?.size == "number" && t > e.limits.size) throw cW(D(2057, null), sk.FileTooLarge);
  return !0;
}
Xi(), bi(), E();
function Q4x(t) {
  return (t.scheme === "file" || t.scheme === "vscode-remote") && t.path.endsWith(".mdc");
}