var PDt = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.fileService = e, this.logService = t, this.workspaceService = n, this.extensionsScannerService = i, this.storageService = r, this.uriIdentityService = s, this._onDidChangeInvalidExtensions = this._register(new be()), this.onDidChangeInvalidExtensions = this._onDidChangeInvalidExtensions.event, this.extensions = [], this.unscannedExtensionLocations = [], this.invalidExtensionWatchers = this._register(new We()), this._register(It.debounce(this.fileService.onDidFilesChange, (o, a) => ((o = o ?? []).push(a), o), 1e3)(o => {
      const a = this.extensions.filter(c => !c.isValid && o.some(l => l.affects(c.location)));
      a.length && this.checkExtensionsValidity(a);
    })), this.initializePromise = this.initialize();
  }
  async initialize() {
    const e = this.getInstalledWorkspaceExtensionsLocations();
    if (!e.length) return;
    let t = !1;
    await Promise.allSettled(e.map(async n => {
      if (!this.workspaceService.isInsideWorkspace(n)) {
        this.logService.info(`Removing the workspace extension ${n.toString()} as it is not inside the workspace`), t = !0;
        return;
      }
      try {
        const i = await this.scanWorkspaceExtension(n);
        i ? this.extensions.push(i) : n.scheme !== ft.file ? (this.logService.info(`Preserving the workspace extension ${n.toString()} as it could not be scanned`), this.addUnscannedExtensionLocation(n)) : (this.logService.info(`Removing the workspace extension ${n.toString()} as it does not exist`), t = !0);
      } catch (i) {
        this.logService.error("Preserving the workspace extension as it could not be scanned", n.toString(), i), this.addUnscannedExtensionLocation(n);
      }
    })), t ? this.saveWorkspaceExtensions() : this.watchInvalidExtensions();
  }
  watchInvalidExtensions() {
    this.invalidExtensionWatchers.clear();
    for (const e of this.extensions) e.isValid || this.invalidExtensionWatchers.add(this.fileService.watch(e.location));
  }
  async checkExtensionsValidity(e) {
    const t = [];
    await Promise.all(e.map(async i => {
      const r = await this.scanWorkspaceExtension(i.location);
      r?.isValid && t.push(r);
    }));
    let n = !1;
    for (const i of t) {
      const r = this.extensions.findIndex(s => this.uriIdentityService.extUri.isEqual(s.location, i.location));
      r !== -1 && (n = !0, this.extensions.splice(r, 1, i));
    }
    n && (this.saveWorkspaceExtensions(), this._onDidChangeInvalidExtensions.fire(t));
  }
  async getInstalled(e) {
    return await this.initializePromise, this.extensions.filter(t => e || t.isValid);
  }
  async install(e) {
    await this.initializePromise;
    const t = await this.scanWorkspaceExtension(e.location);
    if (!t) throw new Error("Cannot install the extension as it does not exist.");
    this.removeUnscannedExtensionLocation(e.location);
    const n = this.extensions.findIndex(i => Ao(i.identifier, e.identifier));
    return n === -1 ? this.extensions.push(t) : this.extensions.splice(n, 1, t), this.saveWorkspaceExtensions(), t;
  }
  async uninstall(e) {
    await this.initializePromise;
    const t = this.extensions.findIndex(n => Ao(n.identifier, e.identifier));
    this.removeUnscannedExtensionLocation(e.location), t !== -1 && (this.extensions.splice(t, 1), this.saveWorkspaceExtensions());
  }
  getInstalledWorkspaceExtensionsLocations() {
    const e = [];
    try {
      const t = JSON.parse(this.storageService.get(PDt.WORKSPACE_EXTENSIONS_KEY, 1, "[]"));
      if (Array.isArray(t)) for (const n of t) ns(n) ? this.workspaceService.getWorkbenchState() === 2 ? e.push(this.workspaceService.getWorkspace().folders[0].toResource(n)) : this.logService.warn(`Invalid value for 'extensions' in workspace storage: ${n}`) : e.push(Ae.revive(n));else this.logService.warn(`Invalid value for 'extensions' in workspace storage: ${t}`);
    } catch (t) {
      this.logService.warn(`Error parsing workspace extensions locations: ${Wm(t)}`);
    }
    return e;
  }
  saveWorkspaceExtensions() {
    const e = this.getWorkspaceExtensionLocationsToStore();
    this.workspaceService.getWorkbenchState() === 2 ? this.storageService.store(PDt.WORKSPACE_EXTENSIONS_KEY, JSON.stringify(id(e.map(t => this.uriIdentityService.extUri.relativePath(this.workspaceService.getWorkspace().folders[0].uri, t)))), 1, 1) : this.storageService.store(PDt.WORKSPACE_EXTENSIONS_KEY, JSON.stringify(e), 1, 1), this.watchInvalidExtensions();
  }
  getWorkspaceExtensionLocationsToStore() {
    const e = [],
      t = n => {
        e.some(i => this.uriIdentityService.extUri.isEqual(i, n)) || e.push(n);
      };
    for (const n of this.extensions) t(n.location);
    for (const n of this.unscannedExtensionLocations) t(n);
    return e;
  }
  addUnscannedExtensionLocation(e) {
    this.unscannedExtensionLocations.some(t => this.uriIdentityService.extUri.isEqual(t, e)) || this.unscannedExtensionLocations.push(e);
  }
  removeUnscannedExtensionLocation(e) {
    const t = this.unscannedExtensionLocations.findIndex(n => this.uriIdentityService.extUri.isEqual(n, e));
    t !== -1 && this.unscannedExtensionLocations.splice(t, 1);
  }
  async scanWorkspaceExtension(e) {
    const t = await this.extensionsScannerService.scanExistingExtension(e, 1, {
      includeInvalid: !0
    });
    return t ? this.toLocalWorkspaceExtension(t) : null;
  }
  async toLocalWorkspaceExtension(e) {
    const t = await this.fileService.resolve(e.location);
    let n, i;
    t.children && (n = t.children.find(({
      name: o
    }) => /^readme(\.txt|\.md|)$/i.test(o))?.resource, i = t.children.find(({
      name: o
    }) => /^changelog(\.txt|\.md|)$/i.test(o))?.resource);
    const r = [...e.validations];
    let s = e.isValid;
    return e.manifest.main && ((await this.fileService.exists(this.uriIdentityService.extUri.joinPath(e.location, e.manifest.main))) || (s = !1, r.push([Ws.Error, k(12660, null, e.manifest.main)]))), {
      identifier: e.identifier,
      type: e.type,
      isBuiltin: e.isBuiltin || !!e.metadata?.isBuiltin,
      location: e.location,
      manifest: e.manifest,
      targetPlatform: e.targetPlatform,
      validations: r,
      isValid: s,
      readmeUrl: n,
      changelogUrl: i,
      publisherDisplayName: e.metadata?.publisherDisplayName,
      publisherId: e.metadata?.publisherId || null,
      isApplicationScoped: !!e.metadata?.isApplicationScoped,
      isMachineScoped: !!e.metadata?.isMachineScoped,
      isPreReleaseVersion: !!e.metadata?.isPreReleaseVersion,
      hasPreReleaseVersion: !!e.metadata?.hasPreReleaseVersion,
      preRelease: !!e.metadata?.preRelease,
      installedTimestamp: e.metadata?.installedTimestamp,
      updated: !!e.metadata?.updated,
      pinned: !!e.metadata?.pinned,
      isWorkspaceScoped: !0,
      private: !1,
      source: "resource",
      size: e.metadata?.size ?? 0
    };
  }
};
PDt.WORKSPACE_EXTENSIONS_KEY = "workspaceExtensions.locations", PDt = re([C(0, Mi), C(1, Gn), C(2, ei), C(3, vti), C(4, _n), C(5, xa)], PDt), Mn(), ES(), hi(), Sn(), Xa(), Ui(), jc(), OC(), nt(), Wi(), Xn(), py(), SC(), Vn(), Na(), sd(), Ks();
var eBa = class extends J3a {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
    super(t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b), this.environmentService = e, this.reactiveStorageService = y, this.experimentService = w;
  }
  shouldVerifyExtensionSignature() {
    if (!this.experimentService.checkFeatureGate("extension_signature_verification", {
      disableExposureLog: !1
    })) return !1;
    const t = this.productService.extensionsGallery?.serviceUrl ?? "";
    if (!Gma(t)) return !1;
    const i = this.reactiveStorageService?.applicationUserPersistentStorage?.teamAdminSettings?.extensionSigningSettings?.verificationEnabled ?? !1,
      r = ph(this.storageService, "extensionSigningVerificationEnabled") ?? !1;
    return i || r;
  }
  shouldSkipSignatureVerificationForExtension(e) {
    if (super.shouldSkipSignatureVerificationForExtension(e)) return !0;
    const n = this.experimentService.getDynamicConfig("extension_signature_verification_bypass_list", {
      disableExposureLog: !1
    })?.extensionIds ?? [];
    return new Set(n.map(r => r.toLowerCase())).has(e.toLowerCase());
  }
  async installVSIXInServer(e, t, n) {
    if (e.scheme === ft.vscodeRemote && t === this.extensionManagementServerService.localExtensionManagementServer) {
      const i = Zr(this.environmentService.tmpDir, zn());
      await this.downloadService.download(e, i), e = i;
    }
    return super.installVSIXInServer(e, t, n);
  }
};
eBa = re([C(0, yv), C(1, qM), C(2, l0), C(3, Z_), C(4, zb), C(5, qt), C(6, Ko), C(7, bJt), C(8, Mc), C(9, cz), C(10, N4), C(11, Mi), C(12, Gn), C(13, wt), C(14, vti), C(15, c4), C(16, _n), C(17, Co), C(18, zr)], eBa), un(aP, eBa, 1), I(), aO(Zea, "encryption"), I(), r$(), qn(), Zp(), ut(), jc(), tf(), Mn(), Xn(), tr(), lo(), Vn(), mpe();
var tBa = class extends Qea {
  constructor(e, t, n, i, r, s, o, a) {
    super(!!r.useInMemorySecretStorage, s, o, a), this._notificationService = e, this._dialogService = t, this._openerService = n, this._jsonEditingService = i, this._environmentService = r, this.notifyOfNoEncryptionOnce = f6(() => this.notifyOfNoEncryption());
  }
  set(e, t) {
    return this._sequencer.queue(e, async () => {
      await this.resolvedStorageService, this.type !== "persisted" && !this._environmentService.useInMemorySecretStorage && (this._logService.trace("[NativeSecretStorageService] Notifying user that secrets are not being stored on disk."), await this.notifyOfNoEncryptionOnce());
    }), super.set(e, t);
  }
  async notifyOfNoEncryption() {
    const e = [],
      t = {
        label: k(13003, null),
        run: () => this._openerService.open("https://go.microsoft.com/fwlink/?linkid=2239490"),
        keepOpen: !0
      };
    e.push(t);
    let n = k(13004, null);
    if (!ff) {
      this._notificationService.prompt(Ws.Error, n, e);
      return;
    }
    const i = await this._encryptionService.getKeyStorageProvider();
    if (i === "basic_text") {
      const r = k(13005, null),
        s = {
          label: k(13006, null),
          run: async () => {
            await this._encryptionService.setUsePlainTextEncryption(), await this._jsonEditingService.write(this._environmentService.argvResource, [{
              path: ["password-store"],
              value: "basic"
            }], !0), this.reinitialize();
          }
        };
      e.unshift(s), await this._dialogService.prompt({
        type: "error",
        buttons: e,
        message: n,
        detail: r
      });
      return;
    }
    pIy(i) ? n = k(13007, null) : hIy(i) && (n = k(13008, null)), this._notificationService.prompt(Ws.Error, n, e);
  }
};
tBa = re([C(0, pi), C(1, Mc), C(2, zs), C(3, KZ), C(4, cse), C(5, _n), C(6, Zea), C(7, Gn)], tBa), un(Mxt, tBa, 1), I(), Elt(uWn, "languagePacks"), I(), ap(), _4(), Sn(), we(), Xa(), I();
var Rew = class {
  constructor(e) {
    this.channel = e;
  }
  log(e, t) {
    return this.channel.call("log", {
      eventName: e,
      data: t
    }).then(void 0, n => `Failed to log telemetry: ${console.warn(n)}`), Promise.resolve(null);
  }
  flush() {
    return Promise.resolve();
  }
  registerAuthId(e) {
    this.channel.call("registerAuthId", {
      eventName: "registerAuthId",
      data: e
    });
  }
  capture(e, t) {
    return this.channel.call("capture", {
      eventName: e,
      data: t
    }).then(void 0, n => `Failed to log telemetry: ${console.warn(n)}`), Promise.resolve(null);
  }
};
Vn(), I(), zAh(), ap(), _4();
function Mew(e, t, n, i, r, s, o, a, c, l, u, h) {
  const p = c1_(t, n, u.arch, i, r, s, o, a, c, l),
    g = e.get(XSn, -1),
    f = e.get(Qds, -1);
  return p["common.version.shell"] = u.versions?.electron, p["common.version.renderer"] = u.versions?.chrome, p["common.firstSessionDate"] = g, p["common.lastSessionDate"] = f || "", p["common.isNewSession"] = f ? "0" : "1", p["common.remoteAuthority"] = oEe(h), p["common.cli"] = !!u.env.VSCODE_CLI, p;
}
I(), we(), bu(), qn(), Ls(), ut(), Sn(), _h(), OW(), Xa(), pr(), ap(), _4();
var bti = class {
  constructor(e, t, n) {
    this._configurationService = t, this._productService = n, this._experimentProperties = {}, this._disposables = new We(), this._cleanupPatterns = [], this._appenders = e.appenders, this._commonProperties = e.commonProperties ?? Object.create(null), this.sessionId = this._commonProperties.sessionID, this.machineId = this._commonProperties["common.machineId"], this.macMachineId = this._commonProperties["common.macMachineId"], this.sqmId = this._commonProperties["common.sqmId"], this.devDeviceId = this._commonProperties["common.devDeviceId"], this.firstSessionDate = this._commonProperties["common.firstSessionDate"], this.msftInternal = this._commonProperties["common.msftInternal"], this._piiPaths = e.piiPaths || [], this._telemetryLevel = 3, this._sendErrorTelemetry = !!e.sendErrorTelemetry, this._cleanupPatterns = [/(vscode-)?file:\/\/\/.*?\/resources\/app\//gi];
    for (const i of this._piiPaths) this._cleanupPatterns.push(new RegExp(KC(i), "gi")), i.indexOf("\\") >= 0 && this._cleanupPatterns.push(new RegExp(KC(i.replace(/\\/g, "/")), "gi"));
    this._updateTelemetryLevel(), this._disposables.add(this._configurationService.onDidChangeConfiguration(i => {
      (i.affectsConfiguration(kXe) || i.affectsConfiguration(ZSn) || i.affectsConfiguration(Jds)) && this._updateTelemetryLevel();
    }));
  }
  setExperimentProperty(e, t) {
    this._experimentProperties[e] = t;
  }
  _updateTelemetryLevel() {
    let e = S9n(this._configurationService);
    const t = this._productService.enabledTelemetryLevels;
    if (t) {
      this._sendErrorTelemetry = this.sendErrorTelemetry ? t.error : !1;
      const n = t.usage ? 3 : t.error ? 2 : 0;
      e = Math.min(e, n);
    }
    this._telemetryLevel = e;
  }
  get sendErrorTelemetry() {
    return this._sendErrorTelemetry;
  }
  get telemetryLevel() {
    return this._telemetryLevel;
  }
  dispose() {
    this._disposables.dispose();
  }
  _log(e, t, n) {
    this._telemetryLevel < t || (n = $3(n, this._experimentProperties), n = KAh(n, this._cleanupPatterns), n = $3(n, this._commonProperties), this._appenders.forEach(i => i.log(e, n)));
  }
  _capture(e, t, n) {
    this._telemetryLevel < t || (n = $3(n, this._experimentProperties), n = KAh(n, this._cleanupPatterns), n = $3(n, this._commonProperties), this._appenders.forEach(i => {
      i.capture(e, n);
    }));
  }
  registerAuthId(e) {
    this._appenders.forEach(t => t.registerAuthId(e));
  }
  publicLog(e, t) {
    this._log(e, 3, t);
  }
  publicLogError(e, t) {
    this._sendErrorTelemetry && this._log(e, 2, t);
  }
  publicLogError2(e, t) {
    this.publicLogError(e, t);
  }
  publicLogCapture(e, t) {
    this._capture(e, 3, t);
  }
};
bti.IDLE_START_EVENT_NAME = "UserIdleStart", bti.IDLE_STOP_EVENT_NAME = "UserIdleStop", bti = re([C(1, qt), C(2, Ko)], bti);
function Dew() {
  const e = k(2248, null, sw.nameLong),
    t = k(2249, null, "https://cursor.com/privacy", "https://cursor.com/security"),
    n = Fl ? "" : k(2250, null);
  return `
${e} ${t} ${n}
`;
}
var Pew = yn.as(gu.Configuration);
Pew.registerConfiguration({
  id: enl,
  order: 1,
  type: "object",
  title: "Crash Reporting",
  properties: {
    [kXe]: {
      type: "string",
      enum: ["all", "off"],
      enumDescriptions: ["Send OS-level crash reports.", "Disable crash reporting."],
      markdownDescription: Dew(),
      default: "all",
      restricted: !0,
      scope: 1,
      tags: ["usesOnlineServices", "telemetry"]
    },
    [ZSn]: {
      type: "boolean",
      markdownDescription: sw.privacyStatementUrl ? k(2252, null, sw.nameLong, sw.privacyStatementUrl) : k(2251, null, sw.nameLong),
      default: !0,
      restricted: !0,
      markdownDeprecationMessage: k(2253, null, `\`#${kXe}#\``),
      scope: 1,
      tags: ["usesOnlineServices", "telemetry"]
    }
  }
}), Mn();
var nBa = class extends Ee {
  get sessionId() {
    return this.impl.sessionId;
  }
  get machineId() {
    return this.impl.machineId;
  }
  get macMachineId() {
    return this.impl.macMachineId;
  }
  get sqmId() {
    return this.impl.sqmId;
  }
  get devDeviceId() {
    return this.impl.devDeviceId;
  }
  get firstSessionDate() {
    return this.impl.firstSessionDate;
  }
  get msftInternal() {
    return this.impl.msftInternal;
  }
  constructor(e, t, n, i, r) {
    if (super(), E1t(t, e)) {
      const s = u1_(t, r),
        o = n.getChannel("telemetryAppender"),
        a = {
          appenders: [new Rew(o)],
          commonProperties: Mew(i, e.os.release, e.os.hostname, t.commit, t.version, e.machineId, e.macMachineId, e.sqmId, e.devDeviceId, s, X2, e.remoteAuthority),
          piiPaths: d1_(e),
          sendErrorTelemetry: !0
        };
      this.impl = this._register(new bti(a, r, t));
    } else this.impl = XAh;
    this.sendErrorTelemetry = this.impl.sendErrorTelemetry;
  }
  setExperimentProperty(e, t) {
    return this.impl.setExperimentProperty(e, t);
  }
  get telemetryLevel() {
    return this.impl.telemetryLevel;
  }
  registerAuthId(e) {
    this.impl.registerAuthId(e);
  }
  publicLogError(e, t) {
    this.impl.publicLogError(e, t);
  }
  publicLogError2(e, t) {
    this.publicLogError(e, t);
  }
  publicLogCapture(e, t) {
    this.impl.publicLogCapture(e, t);
  }
};
nBa = re([C(0, yv), C(1, Ko), C(2, zje), C(3, _n), C(4, qt)], nBa), un(jh, nBa, 1), I(), I(), nt();
var oWm = vn("extensionHostStarter"),
  Lew = "extensionHostStarter";
aO(oWm, Lew), I(), Mn(), Wi(), Xa(), Vn(), tf(), Sn(), Lr(), Xn();
var iBa = class extends $Bb {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, t, n, i, r, s, a), this._requestService = o;
  }
  async readExtensionResource(e) {
    if (await this.isExtensionGalleryResource(e)) {
      const n = await this.getExtensionGalleryRequestHeaders(),
        i = await this._requestService.request({
          url: e.toString(),
          headers: n
        }, ur.None);
      return (await uxt(i)) || "";
    }
    return (await this._fileService.readFile(e)).value.toString();
  }
};
iBa = re([C(0, Mi), C(1, _n), C(2, Ko), C(3, rv), C(4, qt), C(5, aSe), C(6, Gae), C(7, Gn)], iBa), un(dot, iBa, 1), I(), aO(mra, "localAgentStorageService"), I(), ut(), _h(), pr();
var New = "cursor.agentHost.updateMode";
yn.as(gu.Configuration).registerConfiguration({
  id: "agentHost",
  title: k(1797, null),
  type: "object",
  properties: {
    [New]: {
      type: "string",
      enum: ["default", "on", "none"],
      default: "default",
      scope: 1,
      tags: ["usesOnlineServices"],
      description: k(1798, null),
      enumDescriptions: [k(1799, null), k(1800, null), k(1801, null)],
      policy: {
        name: "AgentHostUpdateMode",
        minimumVersion: "1.99"
      }
    }
  }
}), I(), LZi(), aO(PZi, "localModeDataImportService"), I(), ro(), gn(), ii(), we(), Mir(), Mn(), nt(), Xn(), iYt(), N_(), Nd(), Ks(), Tp(), I(), Jt(), nHe(), ro(), gn(), t_(), we(), hi(), Mir(), Mn(), nt(), Xn(), Tp(), wo(), Ks(), Nd(), azt(), wz(), I(), gn(), we(), I();
var Oew = "cloudAgentTranscriptIndexWorkerHost",
  Few = 3e3,
  Bew = 5e3,
  Uew = class extends Ee {
    constructor(e) {
      super(), this.options = e, this.reconcileQueue = this._register(new LW()), this.utilityPortQueue = this._register(new LW()), this.idleHandle = this._register(new on()), this.targetedRefreshHandle = this._register(new on()), this.dirtyTranscriptIds = new Set(), this.reconcileRevision = 0, this.utilityPortAttached = !1, this.utilityPortReplacementRequested = !1, this.bodyWorkPending = !1, this.currentSnapshot = e.snapshot, this.workerClient = this._register(e.createWorkerClient()), this.workerClient.setChannel(Oew, {
        $requestUtilityPort: () => this.replaceUtilityPort(),
        $requestReconcile: () => this.requestReconcile(!0)
      }), this._register(e.cloudAgentCacheService.onDidCommitTranscriptWrites(t => this.handleCommittedTranscriptWrites(t))), this.requestReconcile();
    }
    updateSnapshot(e) {
      this._store.isDisposed || (this.currentSnapshot = e, !this.isWorkerSnapshotReconciled(e) && this.requestReconcile());
    }
    requestReconcile(e = !1) {
      if (this._store.isDisposed || !e && this.isWorkerSnapshotReconciled(this.currentSnapshot)) return Promise.resolve();
      const t = ++this.reconcileRevision;
      return this.bodyWorkPending = !1, this.reconcileQueue.queue(() => this.reconcile(t)).catch(n => {
        this.isCurrent(t) && (e && (this.lastReconciledCandidates = void 0), this.options.logService.warn("[CachedCloudTranscriptIndexSession] reconciliation failed", n));
      });
    }
    async reconcile(e) {
      if (await this.options.cloudAgentCacheService.flushPendingWrites(), await this.attachUtilityPort(!1), !this.isCurrent(e)) return;
      const t = this.currentSnapshot.candidates,
        n = await this.workerClient.proxy.$reconcile({
          scope: this.options.scope,
          conversations: t
        });
      if (this.isCurrent(e)) {
        if (this.bodyWorkPending = n.hasMore, this.lastReconciledCandidates = t, !this.isWorkerSnapshotReconciled(this.currentSnapshot)) {
          this.requestReconcile();
          return;
        }
        this.scheduleIdleDrain(), this.scheduleTargetedRefresh();
      }
    }
    attachUtilityPort(e) {
      return this._store.isDisposed ? Promise.resolve() : (e && (this.utilityPortAttached = !1, this.utilityPortReplacementRequested = !0), this.utilityPortQueue.queue(async () => {
        if (this._store.isDisposed || this.utilityPortAttached && !this.utilityPortReplacementRequested) return;
        this.utilityPortReplacementRequested = !1;
        const t = await this.options.acquireUtilityPort();
        if (this._store.isDisposed) {
          t.close();
          return;
        }
        try {
          await this.workerClient.proxy.$attachUtilityPort(t);
        } catch (n) {
          throw t.close(), n;
        }
        this.utilityPortAttached = !0;
      }));
    }
    async replaceUtilityPort() {
      this._store.isDisposed || (await this.attachUtilityPort(!0), this.requestReconcile(!0));
    }
    handleCommittedTranscriptWrites(e) {
      if (!this._store.isDisposed) {
        for (const t of e) this.dirtyTranscriptIds.add(t);
        this.scheduleTargetedRefresh();
      }
    }
    scheduleTargetedRefresh() {
      this._store.isDisposed || this.dirtyTranscriptIds.size === 0 || this.targetedRefreshHandle.value !== void 0 || (this.targetedRefreshHandle.value = this.options.scheduleDelayed(() => {
        this.targetedRefreshHandle.clear(), this.refreshDirtyCandidateStatuses();
      }, Few));
    }
    async refreshDirtyCandidateStatuses() {
      if (this._store.isDisposed || !this.isWorkerSnapshotReconciled(this.currentSnapshot)) return;
      const e = new Set(this.currentSnapshot.candidates.map(n => n.conversationId)),
        t = [...this.dirtyTranscriptIds].filter(n => e.has(n));
      if (this.dirtyTranscriptIds.clear(), t.length !== 0) try {
        const n = await this.workerClient.proxy.$refreshCandidateStatuses({
          scope: this.options.scope,
          conversationIds: t
        });
        if (this._store.isDisposed) return;
        this.options.metricsService.increment({
          stat: "glass.conversation_search.cloud_hydration.targeted_refresh"
        }), this.bodyWorkPending = n.hasMore, this.scheduleIdleDrain();
      } catch (n) {
        if (this._store.isDisposed) return;
        for (const i of t) this.dirtyTranscriptIds.add(i);
        this.options.logService.warn("[CachedCloudTranscriptIndexSession] candidate refresh failed", n), this.scheduleTargetedRefresh();
      }
    }
    scheduleIdleDrain() {
      if (!this.bodyWorkPending || this.idleHandle.value !== void 0 || this._store.isDisposed) return;
      const e = () => {
          this.idleHandle.clear(), this.drainNextPayload();
        },
        t = this.options.scheduleWindowIdle(e),
        n = this.options.scheduleDelayed(e, Bew);
      this.idleHandle.value = en(() => {
        t.dispose(), n.dispose();
      });
    }
    async drainNextPayload() {
      try {
        const e = await this.workerClient.proxy.$drainNextPayload();
        if (this._store.isDisposed) return;
        e.committedBodyCount > 0 && this.options.metricsService.increment({
          stat: "glass.conversation_search.cloud_hydration.bodies_committed",
          value: e.committedBodyCount
        }), this.bodyWorkPending = e.hasMore, this.scheduleIdleDrain();
      } catch (e) {
        if (this._store.isDisposed) return;
        this.options.logService.warn("[CachedCloudTranscriptIndexSession] body drain failed", e), this.bodyWorkPending = !0, this.scheduleIdleDrain();
      }
    }
    isCurrent(e) {
      return !this._store.isDisposed && this.reconcileRevision === e;
    }
    isWorkerSnapshotReconciled(e) {
      const t = this.lastReconciledCandidates;
      return t === void 0 || t.length !== e.candidates.length ? !1 : t.every((n, i) => {
        const r = e.candidates[i];
        return n.conversationId === r.conversationId && n.title === r.title && n.recency === r.recency && n.isArchived === r.isArchived && n.branches === r.branches;
      });
    }
  },
  rBa = 1e3,
  $ew = 3e4,
  aWm = Zu("cachedCloudTranscriptIndexCoordinator"),
  sBa = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.cloudAgentCacheService = n, this.authenticationService = i, this.metricsService = s, this.logService = o, this.activeSession = this._register(new on()), this.clearRetryTimer = this._register(new on()), this.latestSnapshotRevision = 0, this.requiredSnapshotRevision = 0, this.terminalCacheClearFailure = !1, this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1, this.clearRetryDelayMs = rBa, this.latestImmediateRetrySnapshotRevision = 0, this.activation = 0, this.searchGateEnabled = !1, this.cloudIndexingDisabled = !1, this.currentSnapshot = t.cloudAgentListSnapshot.value, this.latestSnapshotRevision = this.currentSnapshot?.revision ?? 0, this.lifecycleReady = r.when(4);
      const a = e.getFeatureGateProperty("local_agent_transcript_search_in_glass");
      this.searchGateEnabled = a.nonReactive();
      const c = e.getFeatureGateProperty("disable_cloud_agent_transcript_indexing_in_glass");
      this.cloudIndexingDisabled = c.nonReactive(), this._register(a.event(l => {
        this.searchGateEnabled !== l && (this.searchGateEnabled = l, this.refreshSession());
      })), this._register(c.event(l => {
        this.cloudIndexingDisabled !== l && (this.cloudIndexingDisabled = l, this.refreshSession());
      })), this._register(t.cloudAgentListSnapshot.onChange(l => {
        this.currentSnapshot = l, l !== void 0 && (this.latestSnapshotRevision = Math.max(this.latestSnapshotRevision, l.revision)), this.refreshSession(!0);
      })), this._register(n.onWillClearAll(l => this.handleCacheClear(l))), this.refreshSession();
    }
    getCurrentScope() {
      return this.currentScope;
    }
    createWorkerClient() {
      return TEt($d.asBrowserUri("vs/workbench/services/agentData/browser/cloudAgentTranscriptIndexWorkerMain.js"), "CloudAgentTranscriptIndexWorker");
    }
    acquireUtilityPort() {
      return o3e(rTt.request, rTt.response);
    }
    scheduleWindowIdle(e) {
      return YO(rn, e);
    }
    scheduleClearRetry(e, t) {
      return nl(e, t);
    }
    async resolveScope(e) {
      const t = await this.authenticationService.getAccessToken();
      if (t === void 0) return;
      const n = this.authenticationService.getAuthIdFromToken(t);
      if (n !== void 0) return fgt(`${n}\0${e.selectedTeamId ?? "personal"}`);
    }
    async clearIndexedScopes() {
      const e = await o3e(rTt.request, rTt.response),
        t = new We();
      try {
        await t.add(new ADt(e, "cloud-transcript-index-cleanup")).getChannel(kDo.search).call("clearCloudCache", [{}]);
      } finally {
        t.dispose(), e.close();
      }
    }
    refreshSession(e = !1) {
      const t = ++this.activation,
        n = this.currentSnapshot;
      if (this._store.isDisposed || !this.searchGateEnabled || this.cloudIndexingDisabled) {
        this.withdrawCurrentScope();
        return;
      }
      if (this.pendingClear !== void 0) {
        this.withdrawCurrentScope(), e && !this.terminalCacheClearFailure && this.isSnapshotEligible(n) && n.revision > this.latestImmediateRetrySnapshotRevision && (this.latestImmediateRetrySnapshotRevision = n.revision, this.clearRetryTimer.clear(), this.clearAttempt !== void 0 ? this.retryAfterClearAttempt = !0 : this.runPendingClear().catch(s => this.logClearFailure(s)));
        return;
      }
      if (!this.isSnapshotEligible(n)) {
        this.withdrawCurrentScope();
        return;
      }
      const i = `${n.authenticationEpoch}:${n.selectedTeamId ?? "personal"}`,
        r = this.activeSession.value;
      if (r !== void 0 && this.activeSessionIdentity === i) {
        r.updateSnapshot(n);
        return;
      }
      this.withdrawCurrentScope(), this.createSessionWhenCurrent(t, n, i);
    }
    async createSessionWhenCurrent(e, t, n) {
      try {
        if (await this.lifecycleReady, !this.isCreationCurrent(e, t)) return;
        const i = await this.resolveScope(t);
        if (i === void 0 || !this.isCreationCurrent(e, t)) return;
        const r = new Uew({
          scope: i,
          snapshot: t,
          cloudAgentCacheService: this.cloudAgentCacheService,
          createWorkerClient: () => this.createWorkerClient(),
          acquireUtilityPort: () => this.acquireUtilityPort(),
          scheduleWindowIdle: s => this.scheduleWindowIdle(s),
          scheduleDelayed: nl,
          metricsService: this.metricsService,
          logService: this.logService
        });
        this.activeSession.value = r, this.activeSessionIdentity = n, this.currentScope = i;
      } catch (i) {
        !this._store.isDisposed && this.activation === e && (this.withdrawCurrentScope(), this.logService.warn("[CachedCloudTranscriptIndexCoordinator] session activation failed", i));
      }
    }
    isCreationCurrent(e, t) {
      return !this._store.isDisposed && this.searchGateEnabled && !this.cloudIndexingDisabled && this.pendingClear === void 0 && this.activation === e && this.currentSnapshot === t && this.isSnapshotEligible(t);
    }
    withdrawCurrentScope() {
      this.currentScope = void 0, this.activeSession.clear(), this.activeSessionIdentity = void 0;
    }
    handleCacheClear(e) {
      if (this._store.isDisposed) return;
      this.requiredSnapshotRevision = this.latestSnapshotRevision, this.pendingClear = e.cacheCleared, this.terminalCacheClearFailure = !1, this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1, this.clearRetryDelayMs = rBa, this.latestImmediateRetrySnapshotRevision = this.requiredSnapshotRevision, this.clearRetryTimer.clear(), this.activation++, this.withdrawCurrentScope();
      const t = this.runPendingClear();
      e.waitUntil(t.catch(n => {
        throw this.logClearFailure(n), n;
      }));
    }
    runPendingClear() {
      const e = this.pendingClear;
      if (e === void 0 || this.terminalCacheClearFailure) return Promise.resolve();
      if (this.clearAttempt !== void 0) return this.clearAttemptTarget === e ? this.clearAttempt : this.clearAttempt.then(() => this.runPendingClear(), () => this.runPendingClear());
      const n = (async () => {
        try {
          await e;
        } catch (i) {
          throw this.pendingClear === e && (this.terminalCacheClearFailure = !0, this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1), i;
        }
        if (this.pendingClear === e) {
          try {
            await this.clearIndexedScopes();
          } catch (i) {
            throw this.pendingClear === e && (this.scheduleRetryAfterClearAttempt = !0), i;
          }
          this.pendingClear === e && (this.pendingClear = void 0, this.clearRetryDelayMs = rBa, this.clearRetryTimer.clear(), this._store.isDisposed || this.refreshSession());
        }
      })().finally(() => {
        if (this.clearAttempt === n) {
          this.clearAttempt = void 0, this.clearAttemptTarget = void 0;
          const i = this.retryAfterClearAttempt,
            r = this.scheduleRetryAfterClearAttempt;
          if (this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1, this.pendingClear !== e || this.terminalCacheClearFailure || this._store.isDisposed) return;
          i ? this.runPendingClear().catch(s => this.logClearFailure(s)) : r && this.armClearRetryTimer();
        }
      });
      return this.clearAttempt = n, this.clearAttemptTarget = e, n;
    }
    armClearRetryTimer() {
      if (this.clearRetryTimer.value !== void 0 || this.clearAttempt !== void 0 || this.pendingClear === void 0 || this.terminalCacheClearFailure || this._store.isDisposed) return;
      const e = this.clearRetryDelayMs;
      this.clearRetryDelayMs = Math.min(e * 2, $ew), this.clearRetryTimer.value = this.scheduleClearRetry(() => {
        this.clearRetryTimer.clear(), this.runPendingClear().catch(t => this.logClearFailure(t));
      }, e);
    }
    logClearFailure(e) {
      this.logService.warn("[CachedCloudTranscriptIndexCoordinator] cloud scope clear failed", e);
    }
    isSnapshotEligible(e) {
      return e !== void 0 && e.revision > this.requiredSnapshotRevision && e.selectedTeamId === this.authenticationService.getTeamId();
    }
    dispose() {
      this.activation++, this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1, this.clearRetryTimer.clear(), this.withdrawCurrentScope(), super.dispose();
    }
  };
sBa = re([C(0, zr), C(1, kz), C(2, y1t), C(3, Xs), C(4, Ed), C(5, yp), C(6, Gn)], sBa), un(aWm, sBa, 0, 1);
var Hew = "local-sqlite",
  cWm = 100,
  Wew = 1e4,
  Gew = 360 * 60 * 1e3;
function oBa(e) {
  return e instanceof Error ? e.name : typeof e;
}