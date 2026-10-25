var qBa = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    this._extensionsProposedApi = e, this._extensionScanner = t, this._getExtensionRegistrySnapshotWhenReady = n, this._isExtensionSignatureVerificationEnabled = i, this._getWatchdogEnabled = r, this._isDeferCursorAgentExecActivationEnabled = s, this._cursorIsolationEnabled = o, this._privateInferenceEnabled = a, this._instantiationService = c, this.environmentService = l, this._extensionEnablementService = u, this._storageService = h, this._remoteAgentService = g, this._remoteAuthorityResolverService = f, this._logService = v, this._webWorkerExtHostEnablement = $Wm(l, p, this._preferWebWorkerExtHost());
  }
  _preferWebWorkerExtHost() {
    return !!this.environmentService.args["web-worker-exthost"];
  }
  _shouldCreateLocalProcessExtensionHost() {
    return !0;
  }
  _shouldCreateRemoteExtensionHost() {
    return !0;
  }
  _shouldScanWebWorkerExtensionsOnInitialStart() {
    return !1;
  }
  _filterExtensionsForScan(e) {
    return e;
  }
  _filterRemoteWorkspaceExtensions(e, t) {
    return e;
  }
  _computeLayoutTag() {
    return pOe({
      isGlass: !1,
      storageService: this._storageService
    });
  }
  _filterOutCursorCommitsIfNeeded(e) {
    return this._cursorIsolationEnabled ? e : e.filter(t => t.identifier.value !== UWm);
  }
  createExtensionHost(e, t, n) {
    const i = this._computeLayoutTag();
    switch (t.kind) {
      case 1:
        {
          if (!this._shouldCreateLocalProcessExtensionHost()) return null;
          const r = n ? 2 : 1,
            s = e.getExtensionHostRoleForLocalAffinity(t.affinity);
          return this._instantiationService.createInstance(xti, t, r, this._createLocalProcessExtensionHostDataProvider(e, n, t), s, i);
        }
      case 2:
        {
          if (this._webWorkerExtHostEnablement !== 0) {
            const r = n ? this._webWorkerExtHostEnablement === 2 ? 3 : 2 : 1;
            return this._instantiationService.createInstance(DBa, t, r, this._createWebWorkerExtensionHostDataProvider(e, t, n));
          }
          return null;
        }
      case 3:
        {
          if (!this._shouldCreateRemoteExtensionHost()) return null;
          const r = this._remoteAgentService.getConnection();
          return r ? this._instantiationService.createInstance(GBa, t, this._createRemoteExtensionHostDataProvider(e, r.remoteAuthority), i, this._getWatchdogEnabled) : null;
        }
    }
  }
  _createLocalProcessExtensionHostDataProvider(e, t, n) {
    return {
      getInitData: async () => {
        if (t) {
          const i = await this._extensionScanner.scannedExtensions,
            r = this._filterOutCursorCommitsIfNeeded(i),
            s = this._filterExtensionsForScan(r);
          _6 && this._logService.info(`NativeExtensionHostFactory._createLocalProcessExtensionHostDataProvider.scannedExtensions: ${s.map(h => h.identifier.value).join(",")}`);
          const o = ran(this._logService, this._extensionEnablementService, this._extensionsProposedApi, s, !0),
            a = this._filterRemoteWorkspaceExtensions(o, e);
          $Ba(a, this._isDeferCursorAgentExecActivationEnabled(), h => this._logService.info(h)), _6 && this._logService.info(`NativeExtensionHostFactory._createLocalProcessExtensionHostDataProvider.localExtensions: ${a.map(h => h.identifier.value).join(",")}`);
          const c = e.computeRunningLocation(a, [], !1),
            l = kQn(a, c, h => n.equals(h), {
              environmentService: this.environmentService,
              storageService: this._storageService,
              checkGate: e.getCheckGate(),
              cursorAgentHostEnabled: e.cursorAgentHostEnabled
            }),
            u = new x1t(0, a, l.map(h => h.identifier));
          return _6 && this._logService.info(`NativeExtensionHostFactory._createLocalProcessExtensionHostDataProvider.myExtensions: ${l.map(h => h.identifier.value).join(",")}`), {
            extensions: u
          };
        } else {
          const i = await this._getExtensionRegistrySnapshotWhenReady(),
            r = e.filterByRunningLocation(i.extensions, n);
          return {
            extensions: new x1t(i.versionId, i.extensions, r.map(o => o.identifier))
          };
        }
      }
    };
  }
  _createWebWorkerExtensionHostDataProvider(e, t, n) {
    return {
      getInitData: async () => {
        if (n && this._shouldScanWebWorkerExtensionsOnInitialStart()) {
          const i = await this._extensionScanner.scannedExtensions,
            r = this._filterOutCursorCommitsIfNeeded(i),
            s = this._filterExtensionsForScan(r),
            o = ran(this._logService, this._extensionEnablementService, this._extensionsProposedApi, s, !0);
          $Ba(o, this._isDeferCursorAgentExecActivationEnabled(), u => this._logService.info(u));
          const a = e.computeRunningLocation(o, [], !1),
            c = kQn(o, a, u => t.equals(u), {
              environmentService: this.environmentService,
              storageService: this._storageService,
              checkGate: e.getCheckGate()
            });
          return {
            extensions: new x1t(0, o, c.map(u => u.identifier))
          };
        } else {
          const i = await this._getExtensionRegistrySnapshotWhenReady(),
            r = e.filterByRunningLocation(i.extensions, t);
          return {
            extensions: new x1t(i.versionId, i.extensions, r.map(o => o.identifier))
          };
        }
      }
    };
  }
  _createRemoteExtensionHostDataProvider(e, t) {
    return {
      remoteAuthority: t,
      getInitData: async () => {
        const n = await this._getExtensionRegistrySnapshotWhenReady(),
          i = await this._remoteAgentService.getEnvironment();
        if (!i) throw new Error("Cannot provide init data for remote extension host!");
        const r = e.filterByExtensionHostKind(n.extensions, 3),
          s = new x1t(n.versionId, n.extensions, r.map(o => o.identifier));
        return {
          connectionData: this._remoteAuthorityResolverService.getConnectionData(t),
          pid: i.pid,
          appRoot: i.appRoot,
          rendererPerformanceTimeOrigin: performance.timeOrigin,
          extensionHostLogsPath: i.extensionHostLogsPath,
          globalStorageHome: i.globalStorageHome,
          workspaceStorageHome: i.workspaceStorageHome,
          extensions: s,
          cursorAgentHostEnabled: e.cursorAgentHostEnabled,
          nativeWindowId: this.environmentService.window.id,
          privateInferenceEnabled: this._privateInferenceEnabled
        };
      }
    };
  }
};
qBa = re([C(8, wt), C(9, yv), C(10, qk), C(11, _n), C(12, qt), C(13, Jd), C(14, F2), C(15, Gn)], qBa);
function $Wm(e, t, n) {
  if (n || e.isExtensionDevelopment && e.extensionDevelopmentKind?.some(i => i === "web")) return 1;
  {
    const i = t.getValue(rAo);
    return i === !0 ? 1 : i === "auto" ? 2 : 0;
  }
}
var ZMr = class {
  constructor(e, t, n, i = !!e.args["web-worker-exthost"]) {
    this._logService = n, this._hasRemoteExtHost = !!e.remoteAuthority, this._preferWebWorkerExtHost = i;
    const r = $Wm(e, t, this._preferWebWorkerExtHost);
    this._hasWebWorkerExtHost = r !== 0;
  }
  pickExtensionHostKind(e, t, n, i, r) {
    const s = ZMr.pickExtensionHostKind(t, n, i, r, this._hasRemoteExtHost, this._hasWebWorkerExtHost, this._preferWebWorkerExtHost);
    return this._logService.trace(`pickRunningLocation for ${e.value}, extension kinds: [${t.join(", ")}], isInstalledLocally: ${n}, isInstalledRemotely: ${i}, preference: ${qQv(r)} => ${F0(s)}`), s;
  }
  static pickExtensionHostKind(e, t, n, i, r, s, o = !1) {
    const a = e.length > 0 && e[0] === "ui";
    if (o && a && s && t && e.includes("web")) return 2;
    const c = [];
    for (const l of e) {
      if (l === "ui" && t) {
        if (i === 0 || i === 1) return 1;
        c.push(1);
      }
      if (l === "workspace" && n) {
        if (i === 0 || i === 2) return 3;
        c.push(3);
      }
      if (l === "workspace" && !r) {
        if (i === 0 || i === 1) return 1;
        c.push(1);
      }
      if (l === "web" && t && s) {
        if (i === 0 || i === 1) return 2;
        c.push(2);
      }
    }
    return c.length > 0 ? c[0] : null;
  }
};
ZMr = re([C(0, yv), C(1, qt), C(2, Gn)], ZMr);
var rnw = class extends vt {
  constructor() {
    super({
      id: "workbench.action.restartExtensionHost",
      title: De(12821, "Restart Extension Host"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Ua);
    (await t.stopExtensionHosts(k(12820, null))) && t.startExtensionHosts();
  }
};
Ye(rnw), un(Ua, Ati, 0), I(), Mn(), Vn(), Xn(), SC();
var zBa = class extends WBS {
  constructor(e, t, n, i) {
    super(!1, e, t, n, i);
  }
};
zBa = re([C(0, YN), C(1, zb), C(2, _n), C(3, Gn)], zBa), un(U0r, zBa, 1), I(), ut(), Mn(), ep(), Sn(), jc(), Sx(), nt(), Ul(), e_(), Jt(), jr(), qn();
var QMr = class extends nSr {
  constructor(e, t, n, i, r, s, o, a, c, l = !1) {
    super(e, t, n, i, o, a, l), this.nativeHostService = r, this.instantiationService = s, this.dialogService = c, this.skipUnloadConfirmation = !1, this.maximized = !1, Di || this.handleMaximizedState(), this.handleFullScreenState();
  }
  handleMaximizedState() {
    (async () => this.maximized = await this.nativeHostService.isMaximized({
      targetWindowId: this.window.vscodeWindowId
    }))(), this._register(this.nativeHostService.onDidMaximizeWindow(e => {
      e === this.window.vscodeWindowId && (this.maximized = !0);
    })), this._register(this.nativeHostService.onDidUnmaximizeWindow(e => {
      e === this.window.vscodeWindowId && (this.maximized = !1);
    }));
  }
  async handleFullScreenState() {
    (await this.nativeHostService.isFullScreen({
      targetWindowId: this.window.vscodeWindowId
    })) && l_n(!0, this.window);
  }
  async handleVetoBeforeClose(e, t) {
    this.preventUnload(e), await this.dialogService.error(t, k(12251, null));
  }
  async confirmBeforeClose(e) {
    if (this.skipUnloadConfirmation) return;
    this.preventUnload(e), (await this.instantiationService.invokeFunction(n => QMr.confirmOnShutdown(n, 1))) && (this.skipUnloadConfirmation = !0, this.nativeHostService.closeWindow({
      targetWindowId: this.window.vscodeWindowId
    }));
  }
  preventUnload(e) {
    e.preventDefault(), e.returnValue = !0;
  }
  createState() {
    const e = super.createState(),
      t = yV(this.window);
    return {
      ...e,
      bounds: e.bounds,
      mode: this.maximized ? eAt.Maximized : t ? eAt.Fullscreen : eAt.Normal
    };
  }
};
QMr = re([C(3, qt), C(4, yd), C(5, wt), C(6, ec), C(7, nr), C(8, Mc)], QMr);
var KBa = class extends MWe {
  constructor(e, t, n, i, r, s, o) {
    super(e, i, t, s, o), this.nativeHostService = n, this.instantiationService = r;
  }
  async resolveWindowId(e) {
    Vl("code/auxiliaryWindow/willResolveWindowId");
    const t = await e.vscode.ipcRenderer.invoke("vscode:registerAuxiliaryWindow", this.nativeHostService.windowId);
    return Vl("code/auxiliaryWindow/didResolveWindowId"), t;
  }
  createContainer(e, t, n) {
    let i;
    return typeof n?.zoomLevel == "number" ? i = n.zoomLevel : i = Yre(ua()), Gon(i, e), super.createContainer(e, t, n);
  }
  createAuxiliaryWindow(e, t, n, i) {
    return new QMr(e, t, n, this.configurationService, this.nativeHostService, this.instantiationService, this.hostService, this.environmentService, this.dialogService, i?.supplemental === !0);
  }
};
KBa = re([C(0, Vc), C(1, qt), C(2, yd), C(3, Mc), C(4, wt), C(5, ec), C(6, nr)], KBa), un(Czp, KBa, 2), I(), NR(), Mn(), I(), Fo();
function YBa(e) {
  return vx(Ai.fromString(e, {
    dontUseNodeBuffer: !0
  }), !1, !0);
}
function snw(e) {
  return /^\[profile:[A-Za-z0-9_-]+\] /.test(e);
}
function HWm({
  key: e,
  profileId: t,
  isDefaultProfile: n
}) {
  return !t || n ? e : `[profile:${YBa(t)}] ${e}`;
}
function onw({
  key: e,
  profileId: t,
  isDefaultProfile: n
}) {
  if (!t || n) return e;
  const r = `[profile:${YBa(t)}] `;
  return e.startsWith(r) ? e.slice(r.length) : e;
}
function WWm({
  profileId: e,
  isDefaultProfile: t
}) {
  return e && !t ? `${YBa(e)}_` : "";
}
function anw({
  attemptId: e,
  profileId: t,
  isDefaultProfile: n
}) {
  const i = WWm({
    profileId: t,
    isDefaultProfile: n
  });
  return i ? `${i}${e}` : e;
}
function cnw({
  attemptId: e,
  profileId: t,
  isDefaultProfile: n
}) {
  const i = WWm({
    profileId: t,
    isDefaultProfile: n
  });
  return i ? e.startsWith(i) ? e.slice(i.length) : void 0 : lnw(e) ? void 0 : e;
}
function lnw(e) {
  return /_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(e);
}
I(), nt();
var unw = "mcpOAuthStore",
  WOC = vn("mcpOAuthStoreMainService");
py();
var XBa = class {
  constructor(e, t) {
    this.mainProcessService = e, this.userDataProfileService = t;
  }
  async call(e) {
    const t = this.getMcpOAuthStore();
    switch (e.kind) {
      case "globalState.get":
        return t.getGlobalState(this.getProfileScopedKey(e.key));
      case "globalState.update":
        await t.updateGlobalState(this.getProfileScopedKey(e.key), e.value);
        return;
      case "globalState.keys":
        return this.getUnscopedKeys(await t.getGlobalStateKeys());
      case "secrets.get":
        return t.getSecret(this.getProfileScopedKey(e.key));
      case "secrets.store":
        await t.setSecret(this.getProfileScopedKey(e.key), e.value);
        return;
      case "secrets.storeIfAbsent":
        return t.setSecretIfAbsent(this.getProfileScopedKey(e.key), e.value);
      case "secrets.delete":
        await t.deleteSecret(this.getProfileScopedKey(e.key));
        return;
      case "secrets.deleteIfEquals":
        return t.deleteSecretIfEquals(this.getProfileScopedKey(e.key), e.expectedValue);
      case "attempts.read":
        return this.fromStoredAttemptValue(await t.readAttempt(this.getProfileScopedAttemptId(e.attemptId)));
      case "attempts.write":
        await t.writeAttempt(this.getProfileScopedAttemptId(e.attemptId), this.toStoredAttemptValue(e.attemptId, e.value));
        return;
      case "attempts.delete":
        await t.deleteAttempt(this.getProfileScopedAttemptId(e.attemptId));
        return;
      case "attempts.list":
        return (await t.listAttempts()).map(i => this.fromStoredAttemptValue(i)).filter(i => i !== void 0);
      case "attempts.sweep":
        return this.sweepCurrentProfileAttempts(t, e.maxAgeMs);
      case "diskKV.setIfAbsent":
        return t.diskKVSetIfAbsent(this.getProfileScopedKey(e.key), e.value);
      case "diskKV.replaceIfEquals":
        return t.diskKVReplaceIfEquals(this.getProfileScopedKey(e.key), e.expectedValue, e.newValue);
      case "diskKV.delete":
        await t.diskKVDelete(this.getProfileScopedKey(e.key), e.expectedValue);
        return;
      case "diskKV.get":
        return t.diskKVGet(this.getProfileScopedKey(e.key));
      case "migration.markComplete":
        await t.markExtensionMigrationComplete();
        return;
      case "migration.isComplete":
        return t.isExtensionMigrationComplete();
    }
    const n = e;
    throw new Error(`Unhandled MCP OAuth store request kind: ${n.kind ?? "<unknown>"}`);
  }
  getMcpOAuthStore() {
    return this._mcpOAuthStore ??= Nx.toService(this.mainProcessService.getChannel(unw)), this._mcpOAuthStore;
  }
  getProfileScopedKey(e) {
    if (snw(e)) throw new Error("MCP OAuth store keys must be unscoped");
    return HWm({
      key: e,
      profileId: this.userDataProfileService.currentProfile.id,
      isDefaultProfile: this.userDataProfileService.currentProfile.isDefault
    });
  }
  getProfileScopedAttemptId(e) {
    const t = this.userDataProfileService.currentProfile;
    return anw({
      attemptId: e,
      profileId: t.id,
      isDefaultProfile: t.isDefault
    });
  }
  fromStoredAttemptId(e) {
    const t = this.userDataProfileService.currentProfile;
    return cnw({
      attemptId: e,
      profileId: t.id,
      isDefaultProfile: t.isDefault
    });
  }
  toStoredAttemptValue(e, t) {
    if (!t || typeof t != "object") return t;
    const n = this.getProfileScopedAttemptId(e),
      i = this.userDataProfileService.currentProfile;
    return {
      ...t,
      attemptId: n,
      ...(i.isDefault ? {} : {
        profileId: i.id
      })
    };
  }
  fromStoredAttemptValue(e) {
    if (!e || typeof e != "object") return e;
    const t = e.attemptId;
    if (typeof t != "string") return e;
    const n = e.profileId,
      i = this.userDataProfileService.currentProfile;
    if (typeof n == "string" && n !== i.id || typeof n == "string" && i.isDefault) return;
    const r = this.fromStoredAttemptId(t);
    if (r !== void 0) return {
      ...e,
      attemptId: r
    };
  }
  async sweepCurrentProfileAttempts(e, t) {
    const n = Date.now(),
      i = [];
    for (const r of await e.listAttempts()) {
      const s = this.fromStoredAttemptValue(r);
      if (!s || typeof s != "object") continue;
      const o = s;
      typeof o.attemptId != "string" || typeof o.createdAtMs != "number" || n - o.createdAtMs <= t || (await e.deleteAttempt(this.getProfileScopedAttemptId(o.attemptId)), i.push(o.attemptId));
    }
    return i;
  }
  getUnscopedKeys(e) {
    const t = this.userDataProfileService.currentProfile;
    if (t.isDefault) return e.filter(i => !i.startsWith("[profile:")).filter((i, r, s) => s.indexOf(i) === r);
    const n = HWm({
      key: "",
      profileId: t.id,
      isDefaultProfile: !1
    });
    return e.filter(i => i.startsWith(n)).map(i => onw({
      key: i,
      profileId: t.id,
      isDefaultProfile: !1
    })).filter((i, r, s) => s.indexOf(i) === r);
  }
};
XBa = re([C(0, YN), C(1, Z_)], XBa), un(bJo, XBa, 1), I(), NR(), Mn(), I(), nt();
var dnw = "mcpGrantMigration",
  GOC = vn("mcpGrantMigrationMainService");
Ks(), dsr(), py(), di(), NA();
var ZBa = class {
  constructor(e, t, n, i, r) {
    this.mcpService = t, this.experimentService = n, this.userDataProfileService = i, this.workspaceContextService = r, this.mainService = Nx.toService(e.getChannel(dnw));
  }
  isEnabled() {
    return this.experimentService.checkFeatureGate(mUk, {
      disableExposureLog: !0
    });
  }
  async migrateServerPlacedGrants() {
    return this.isEnabled() ? {
      enabled: !0,
      outcome: await this.mainService.migrateGrants(this.describeLocalServers())
    } : {
      enabled: !1
    };
  }
  convertGrantHoldsAfterServerLogin(e) {
    return this.mainService.convertGrantHoldsAfterServerLogin(e, this.describeLocalServers());
  }
  releaseHoldsForRow(e) {
    return this.mainService.releaseHoldsForRow(e, this.describeLocalServers());
  }
  describeLocalServers() {
    const e = this.userDataProfileService.currentProfile,
      t = this.workspaceContextService.getWorkspace().id,
      n = [];
    for (const i of this.mcpService.allServers()) i.type !== "streamableHttp" || !i.url || n.push({
      identifier: i.identifier,
      serverUrl: i.url,
      processRouted: this.mcpService.shouldUseMcpProcessOutput(i),
      oauthScope: {
        identifier: g8h({
          serverId: i.identifier,
          profileId: e.id,
          isDefaultProfile: e.isDefault,
          projectScopeHash: hnw(i, t)
        }),
        profileId: e.id,
        isDefaultProfile: e.isDefault
      }
    });
    return n;
  }
};
ZBa = re([C(0, YN), C(1, $0), C(2, zr), C(3, Z_), C(4, ei)], ZBa);
function hnw(e, t) {
  return e.projectManaged === !0 && e.projectPath ? usr(t, e.projectPath) : void 0;
}
un(pon, ZBa, 1), I(), we(), eo(), Sn(), I(), gn(), Fo(), Ct(), we();
var pnw = "cursorStartupHttp",
  mnw = "fetch",
  gnw = "open",
  fnw = "close";
function vnw(e) {
  return [e.url, e.method, e.headers, e.body];
}
function _nw(e) {
  switch (e[0]) {
    case "head":
      return {
        type: "head",
        status: e[1],
        headers: e[2]
      };
    case "chunk":
      return {
        type: "chunk",
        data: e[1]
      };
    case "end":
      return {
        type: "end"
      };
    case "error":
      return {
        type: "error",
        message: e[1],
        aborted: e[2],
        refused: e[3]
      };
  }
}
var bnw = new Set(["localhost", "127.0.0.1", "lclhst.build"]);
function ynw(e) {
  try {
    return new URL(e);
  } catch {
    return;
  }
}
function Snw(e, t) {
  const n = ynw(e);
  return n === void 0 || n.username !== "" || n.password !== "" ? !1 : t.origins.includes(n.origin) ? !0 : t.allowDevLoopback && (n.protocol === "https:" || n.protocol === "http:") && bnw.has(n.hostname);
}
var knw = new Set(["authorization", "content-type", "connect-protocol-version", "connect-timeout-ms", "connect-accept-encoding", "connect-content-encoding", "user-agent", "traceparent", "x-request-id", "x-amzn-trace-id", "x-ghost-mode", "x-new-onboarding-completed", "x-session-id", "x-client-key", "x-dev-experiment-overrides", "local-client-mode"]),
  wnw = "x-cursor-";
function Cnw(e) {
  const t = e.toLowerCase();
  return knw.has(t) || t.startsWith(wnw);
}
var jOC = {
  maxRequestBodyBytes: 4 * 1024 * 1024,
  maxResponseBytes: 32 * 1024 * 1024,
  headTimeoutMs: 3e4,
  maxLifetimeMs: 5 * 6e4,
  maxInFlight: 64,
  sessionMaxMs: 12e4
};
nt(), qp(), em(), cgt(), fv(), ms(), wo(), jr(), Ks(), qE(), g7e(), sE(), I(), fm(), yi(), gn(), Fo(), Sx();
var GWm = new WeakSet();
function jWm(e) {
  return e instanceof Error && GWm.has(e);
}
function Tnw(e) {
  const t = new Wo(e, ps.Unavailable);
  return GWm.add(t), t;
}
function Enw(e) {
  return async t => {
    t.signal?.throwIfAborted();
    const n = t.body ? await xnw(t.body) : void 0,
      i = {
        url: t.url,
        method: t.method,
        headers: [...t.header],
        body: n === void 0 ? void 0 : Ai.wrap(n)
      },
      r = new $p();
    let s = !1;
    const o = new Inw(() => c()),
      a = e.listen(mnw, vnw(i))(g => {
        const f = _nw(g);
        switch (f.type) {
          case "head":
            r.complete({
              status: f.status,
              headers: f.headers
            });
            return;
          case "chunk":
            o.push(f.data.buffer);
            return;
          case "end":
            o.end(), c();
            return;
          case "error":
            l(f.refused ? Tnw(f.message) : new Wo(f.message, f.aborted ? ps.Canceled : ps.Unavailable));
            return;
        }
      });
    function c() {
      s || (s = !0, a.dispose(), t.signal?.removeEventListener("abort", u));
    }
    function l(g) {
      r.isSettled || r.error(g), o.fail(g), c();
    }
    function u() {
      l(new Wo("The operation was aborted", ps.Canceled));
    }
    t.signal?.addEventListener("abort", u);
    const {
      status: h,
      headers: p
    } = await r.p;
    return {
      status: h,
      header: new Headers(p),
      body: o.iterate(),
      trailer: new Headers()
    };
  };
}
var Inw = class {
  constructor(e) {
    this.onSettled = e, this.chunks = [], this.done = !1;
  }
  push(e) {
    this.chunks.push(e), this.signal();
  }
  end() {
    this.done = !0, this.signal();
  }
  fail(e) {
    this.error ??= e, this.signal();
  }
  async *iterate() {
    try {
      for (;;) {
        const e = this.chunks.shift();
        if (e !== void 0) {
          yield e;
          continue;
        }
        if (this.error !== void 0) throw this.error;
        if (this.done) return;
        await new Promise(t => this.wake = t);
      }
    } finally {
      this.onSettled();
    }
  }
  signal() {
    const e = this.wake;
    this.wake = void 0, e?.();
  }
};
async function xnw(e) {
  const t = [];
  let n = 0;
  for await (const s of e) t.push(s), n += s.byteLength;
  if (n === 0) return;
  const i = new Uint8Array(n);
  let r = 0;
  for (const s of t) i.set(s, r), r += s.byteLength;
  return i;
}
var Anw = new Set(["StreamNextCursorPrediction", "GetCppEditClassification", "CppConfig", "StreamCpp", "CppEditHistoryAppend", "CppAppend", "StreamUnifiedChatWithTools", "StreamUnifiedChatWithToolsIdempotent", "WarmStreamUnifiedChatWithTools", "StreamStt", "StreamBugBotAgentic", "StreamUiBestOfNJudge", "Run", "RunInference"]),
  Rnw = new Set(["ListBackgroundComposerSecrets", "CreateBackgroundComposerSecret", "RevokeBackgroundComposerSecret"]),
  Mnw = new Set(["aiserver.v1.RepositoryService", "aiserver.v1.GitIndexService", "aiserver.v1.UploadService", "aiserver.v1.CmdKService", "aiserver.v1.FileSyncService", "aiserver.v1.HealthService", "agent.v1.AgentService", "aiserver.v1.RemoteAgentHostPresenceService", "aiserver.v1.PrivateInferenceService"]),
  Dnw = "aiserver.v1.BackgroundComposerService",
  Pnw = "origin.v1.OriginService";
function Lnw(e, t, n) {
  if (!(Anw.has(n) || Mnw.has(t))) return t === Dnw || Rnw.has(n) ? e.bcProxyUrl : t === Pnw ? e.originBackendUrl : e.backendUrl;
}
function Nnw(e) {
  const t = s => async o => (await e.applyHeaders(o), s(o)),
    n = new Map(),
    i = s => {
      let o = n.get(s);
      if (o === void 0) {
        const a = _Zv({
          httpClient: e.httpClient,
          baseUrl: s,
          useBinaryFormat: !0,
          interceptors: [t],
          acceptCompression: [],
          sendCompression: null,
          compressMinBytes: Number.MAX_SAFE_INTEGER,
          readMaxBytes: Number.MAX_SAFE_INTEGER,
          writeMaxBytes: Number.MAX_SAFE_INTEGER
        });
        o = e.wrapRouted?.(a) ?? a, n.set(s, o);
      }
      return o;
    },
    r = (s, o, a, c) => {
      if (!e.isOpen() || a !== se.Unary && a !== se.ServerStreaming) return;
      for (const [u] of new Headers(c)) if (!Cnw(u)) return;
      const l = e.resolveBaseUrl(s, o);
      return l !== void 0 && Snw(l, e.originPolicy) ? i(l) : void 0;
    };
  return {
    unary: async (s, o, a, c, l, u, h) => {
      const p = r(s.typeName, o.name, o.kind, l);
      if (p !== void 0) try {
        return await p.unary(s, o, a, c, l, u, h);
      } catch (g) {
        if (!jWm(g)) throw g;
      }
      return (await e.fallback()).unary(s, o, a, c, l, u, h);
    },
    stream: async (s, o, a, c, l, u, h) => {
      const p = r(s.typeName, o.name, o.kind, l);
      if (p === void 0) return (await e.fallback()).stream(s, o, a, c, l, u, h);
      const g = [];
      for await (const f of u) g.push(f);
      try {
        return await p.stream(s, o, a, c, l, qWm(g), h);
      } catch (f) {
        if (!jWm(f)) throw f;
      }
      return (await e.fallback()).stream(s, o, a, c, l, qWm(g), h);
    }
  };
}
var Onw = "code/cursor/didReceiveFirstConnectResponse/startup",
  QBa = !1;
function VWm() {
  QBa || (QBa = !0, Vl(Onw));
}
function Fnw(e, t) {
  return {
    [Symbol.asyncIterator]() {
      const n = e[Symbol.asyncIterator]();
      let i = !1;
      const r = {
        next: async (...s) => {
          const o = await n.next(...s);
          return !i && !o.done && (i = !0, t()), o;
        }
      };
      return n.return && (r.return = s => n.return(s)), n.throw && (r.throw = s => n.throw(s)), r;
    }
  };
}
function Bnw(e) {
  return {
    unary: async (t, n, i, r, s, o, a) => {
      const c = await e.unary(t, n, i, r, s, o, a);
      return VWm(), c;
    },
    stream: async (t, n, i, r, s, o, a) => {
      const c = await e.stream(t, n, i, r, s, o, a);
      return QBa ? c : {
        ...c,
        message: Fnw(c.message, VWm)
      };
    }
  };
}
async function* qWm(e) {
  yield* e;
}
I(), jnh();
function Unw(e, t, n) {
  const i = $Qv(e);
  if (!i || n()) return "ineligible";
  const r = t.checkFeatureGate("glass_startup_connect_transport", {
    disableExposureLog: !0
  });
  return HQv({
    settingEnabled: i,
    gateEnabled: r
  }) ? "treatment" : "control";
}
function zWm(e) {
  e.checkFeatureGate("glass_startup_connect_transport", {
    disableExposureLog: !1
  });
}
var Rti = class extends Ee {
  constructor(e, t, n, i) {
    if (super(), t.glassWorkspaceRole === "agentWorkspace") return;
    const r = Unw(e, i, () => n.invokeFunction(s => s.get(A1).enablement === "enabled"));
    r === "control" && zWm(i), r === "treatment" && this._register(n.createInstance(JBa));
  }
};
Rti.ID = "workbench.contrib.startupConnectTransport", Rti = re([C(0, qt), C(1, nr), C(2, wt), C(3, zr)], Rti);
var JBa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.environmentService = e, this.mainProcessService = t, this.aiConnectRequestService = n, this.cursorAuthenticationService = i, this.cursorCredsService = r, this.experimentService = s, this.structuredLogService = o, this.open = !1, this.start();
  }
  async start() {
    const e = this.mainProcessService.getChannel(pnw);
    let t;
    try {
      t = await e.call(gnw);
    } catch (r) {
      this.structuredLogService.info("transport", "Startup HTTP channel unavailable", {
        subkey: "startup_connect_transport_unavailable",
        reason: r instanceof Error ? r.message : String(r)
      });
      return;
    }
    if (this._store.isDisposed) return;
    zWm(this.experimentService), this.open = !0;
    const n = Nnw({
      httpClient: Enw(e),
      originPolicy: t,
      isOpen: () => this.open,
      resolveBaseUrl: (r, s) => Lnw(this.getCreds(), r, s),
      applyHeaders: r => this.applyHeaders(r),
      fallback: () => this.aiConnectRequestService.extensionHostTransport(),
      wrapRouted: r => this.withRendererTracing(Bnw(r))
    });
    this.aiConnectRequestService.registerStartupConnectTransportProvider(n), this.signalAuthReadyOnceTokenIsWired();
    const i = () => {
      this.open && (this.open = !1, e.call(fnw).catch(() => {}));
    };
    this._register(en(i)), this.aiConnectRequestService.extensionHostTransport().then(i, i);
  }
  getCreds() {
    const e = this.cursorCredsService.getCredentials(),
      t = this.environmentService.testBackendUrl;
    return t ? {
      ...e,
      backendUrl: t
    } : e;
  }
  async signalAuthReadyOnceTokenIsWired() {
    const e = Date.now();
    let t = !1;
    try {
      t = (await this.cursorAuthenticationService.getAccessToken()) !== void 0;
    } finally {
      this.aiConnectRequestService.signalAuthReady(t), this.structuredLogService.info("auth", "Startup Connect transport signalled auth ready", {
        subkey: "startup_connect_transport_auth_ready",
        hasToken: String(t),
        waitedMs: String(Date.now() - e)
      });
    }
  }
  async applyHeaders(e) {
    const t = e.header.get("x-request-id") ?? zn();
    e.header.set("x-request-id", t), e.header.has("x-amzn-trace-id") || e.header.set("x-amzn-trace-id", `Root=${t}`), this.cursorAuthenticationService.setCommonHeaders(e), e.header.set("x-cursor-streaming", "true");
    const n = await this.cursorAuthenticationService.getAccessToken();
    n !== void 0 && e.header.set("Authorization", `Bearer ${n}`);
    const i = this.cursorAuthenticationService.getTeamId();
    i !== void 0 && !e.header.has(zKi) && e.header.set(zKi, i.toString());
  }
  withRendererTracing(e) {
    const t = (i, r) => i.typeName === Y_r.typeName ? oee : GT(`${i.typeName}.${r.name}`),
      n = (i, r) => {
        const s = new Headers(r);
        s.set(a_n, Gyi(i));
        const o = this.experimentService.getOverridesForHeader();
        return o !== void 0 && s.set("X-Dev-Experiment-Overrides", o), Object.fromEntries(s);
      };
    return {
      unary: (i, r, s, o, a, c, l) => Vfe(t(i, r), u => e.unary(i, r, s, o, n(u, a), c, l)),
      stream: (i, r, s, o, a, c, l) => Vfe(t(i, r), u => e.stream(i, r, s, o, n(u, a), c, l))
    };
  }
};
JBa = re([C(0, nr), C(1, YN), C(2, YLe), C(3, Xs), C(4, D1), C(5, zr), C(6, Yh)], JBa), ls(Rti.ID, Rti, ds.BlockRestore), I(), Xn(), SC(), ul(), Wi(), tf(), Qt(), Mn();
var e5a = class extends Y3a {
  constructor(e, t, n, i, r) {
    super(Ae.file(e.extensionsPath), t, n, i, r);
  }
};
e5a = re([C(0, cse), C(1, Mi), C(2, zb), C(3, xa), C(4, Gn)], e5a), un(fti, e5a, 1), I(), I(), nt();
var $nw = vn("IWebContentExtractorService"),
  Hnw = vn("ISharedWebContentExtractorService");
aO($nw, "webContentExtractor"), Elt(Hnw, "sharedWebContentExtractor"), I(), aO(Vae, "tracing"), I(), aO(hJo, "abuse"), I(), aO(S8m, HGk), I(), I(), nt();
var t5a = vn("browserSessionDataMainService");
aO(t5a, "browserSessionData"), I(), OBh(), aO(wPo, "power"), I(), we(), NR(), bTt(), Mn();
var n5a = class extends Ee {
  constructor(e) {
    super(), this._mainProcessOperationsService = Nx.toService(e.getChannel("agentAnalyticsOperations"));
  }
  async getGitRoot(e) {
    return this._mainProcessOperationsService.getGitRoot(e);
  }
  async getRemotes(e) {
    return this._mainProcessOperationsService.getRemotes(e);
  }
  async getGitUser(e) {
    return this._mainProcessOperationsService.getGitUser(e);
  }
  async getCommitsByAuthor(e, t, n, i, r) {
    const s = typeof t == "string" ? {
      author: t,
      limit: n ?? 0,
      sinceMs: i,
      allRefs: r
    } : t;
    return this._mainProcessOperationsService.getCommitsByAuthor(e, s);
  }
  async getRecentCommits(e, t, n) {
    return this._mainProcessOperationsService.getRecentCommits(e, t, n);
  }
  async getCurrentBranch(e) {
    return this._mainProcessOperationsService.getCurrentBranch(e);
  }
  async getDefaultBranch(e) {
    return this._mainProcessOperationsService.getDefaultBranch(e);
  }
  async getUpstreamUrl(e) {
    return this._mainProcessOperationsService.getUpstreamUrl(e);
  }
  async getSubmodules(e) {
    return this._mainProcessOperationsService.getSubmodules(e);
  }
  async commitExists(e, t) {
    return this._mainProcessOperationsService.commitExists(e, t);
  }
  async hashObject(e, t) {
    return this._mainProcessOperationsService.hashObject(e, t);
  }
  async catBlob(e, t) {
    return this._mainProcessOperationsService.catBlob(e, t);
  }
  async discoverRepos(e) {
    return this._mainProcessOperationsService.discoverRepos(e);
  }
  async getRepoInfo(e) {
    return this._mainProcessOperationsService.getRepoInfo(e);
  }
  async getUserCommits(e, t) {
    return this._mainProcessOperationsService.getUserCommits(e, t);
  }
  async gitRelativePath(e, t) {
    return this._mainProcessOperationsService.gitRelativePath(e, t);
  }
  async getAiCodeTrackingDbPath() {
    return this._mainProcessOperationsService.getAiCodeTrackingDbPath();
  }
  async storeAiCodeHashes(e, t, n, i, r) {
    return this._mainProcessOperationsService.storeAiCodeHashes(e, t, n, i, r);
  }
  async storePreGeneratedHashes(e) {
    return this._mainProcessOperationsService.storePreGeneratedHashes(e);
  }
  async getAiCodeHashes(e, t, n, i) {
    return t !== void 0 && typeof t == "object" && t !== null ? await this._mainProcessOperationsService.getAiCodeHashes(e, t, n, i) : await this._mainProcessOperationsService.getAiCodeHashes(e, t, n);
  }
  async markCommitsScored(e) {
    return this._mainProcessOperationsService.markCommitsScored(e);
  }
  async areCommitsScored(e) {
    return await this._mainProcessOperationsService.areCommitsScored(e);
  }
  async getTrackingStartTime() {
    return this._mainProcessOperationsService.getTrackingStartTime();
  }
  async setTrackingStartTime(e) {
    return this._mainProcessOperationsService.setTrackingStartTime(e);
  }
  async getOrCreateAllAiTrackingStartTime(e) {
    return this._mainProcessOperationsService.getOrCreateAllAiTrackingStartTime(e);
  }
  async storeConversationSummary(e) {
    return this._mainProcessOperationsService.storeConversationSummary(e);
  }
  async storeConversationSummaries(e) {
    return this._mainProcessOperationsService.storeConversationSummaries(e);
  }
  async getConversationSummaries(e) {
    return this._mainProcessOperationsService.getConversationSummaries(e);
  }
  async recordAiDeletedFile(e, t) {
    return this._mainProcessOperationsService.recordAiDeletedFile(e, t);
  }
  async getAiDeletedFiles(e, t) {
    return this._mainProcessOperationsService.getAiDeletedFiles(e, t);
  }
};
n5a = re([C(0, YN)], n5a), un(XNe, n5a, 1), I(), I(), Mn(), nne(), dzt(), I(), nt();
var KWm = Zu("teamCommandsService");
Wi(), Xn(), Qt(), Ui(), gn(), we(), di(), $i(), Gc(), Ct(), ea(), jr(), Tu(), Vn(), Fo(), wi(), W2(), Yfe(), sd(), Ks(), nt(), NC();
function Wnw(e) {
  const t = e.fullPath?.replace(/\\/g, "/");
  if (!t || !t.endsWith("SKILL.md") || !bit(t) && !epe(t)) return;
  const n = t.split("/"),
    i = n[n.length - 2];
  return i && i.length > 0 ? i : void 0;
}