var $an = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.fileService = t, this.logService = e, this.workspaceService = n, this.extensionsScannerService = i, this.storageService = r, this.uriIdentityService = s, this._onDidChangeInvalidExtensions = this._register(new Ze()), this.onDidChangeInvalidExtensions = this._onDidChangeInvalidExtensions.event, this.extensions = [], this.unscannedExtensionLocations = [], this.invalidExtensionWatchers = this._register(new Pt()), this._register(sn.debounce(this.fileService.onDidFilesChange, (o, a) => ((o = o ?? []).push(a), o), 1e3)(o => {
      const a = this.extensions.filter(l => !l.isValid && o.some(c => c.affects(l.location)));
      a.length && this.checkExtensionsValidity(a);
    })), this.initializePromise = this.initialize();
  }
  async initialize() {
    const t = this.getInstalledWorkspaceExtensionsLocations();
    if (!t.length) return;
    let e = !1;
    await Promise.allSettled(t.map(async n => {
      if (!this.workspaceService.isInsideWorkspace(n)) {
        this.logService.info(`Removing the workspace extension ${n.toString()} as it is not inside the workspace`), e = !0;
        return;
      }
      try {
        const i = await this.scanWorkspaceExtension(n);
        i ? this.extensions.push(i) : n.scheme !== Mt.file ? (this.logService.info(`Preserving the workspace extension ${n.toString()} as it could not be scanned`), this.addUnscannedExtensionLocation(n)) : (this.logService.info(`Removing the workspace extension ${n.toString()} as it does not exist`), e = !0);
      } catch (i) {
        this.logService.error("Preserving the workspace extension as it could not be scanned", n.toString(), i), this.addUnscannedExtensionLocation(n);
      }
    })), e ? this.saveWorkspaceExtensions() : this.watchInvalidExtensions();
  }
  watchInvalidExtensions() {
    this.invalidExtensionWatchers.clear();
    for (const t of this.extensions) t.isValid || this.invalidExtensionWatchers.add(this.fileService.watch(t.location));
  }
  async checkExtensionsValidity(t) {
    const e = [];
    await Promise.all(t.map(async i => {
      const r = await this.scanWorkspaceExtension(i.location);
      r?.isValid && e.push(r);
    }));
    let n = !1;
    for (const i of e) {
      const r = this.extensions.findIndex(s => this.uriIdentityService.extUri.isEqual(s.location, i.location));
      r !== -1 && (n = !0, this.extensions.splice(r, 1, i));
    }
    n && (this.saveWorkspaceExtensions(), this._onDidChangeInvalidExtensions.fire(e));
  }
  async getInstalled(t) {
    return await this.initializePromise, this.extensions.filter(e => t || e.isValid);
  }
  async install(t) {
    await this.initializePromise;
    const e = await this.scanWorkspaceExtension(t.location);
    if (!e) throw new Error("Cannot install the extension as it does not exist.");
    this.removeUnscannedExtensionLocation(t.location);
    const n = this.extensions.findIndex(i => Yc(i.identifier, t.identifier));
    return n === -1 ? this.extensions.push(e) : this.extensions.splice(n, 1, e), this.saveWorkspaceExtensions(), e;
  }
  async uninstall(t) {
    await this.initializePromise;
    const e = this.extensions.findIndex(n => Yc(n.identifier, t.identifier));
    this.removeUnscannedExtensionLocation(t.location), e !== -1 && (this.extensions.splice(e, 1), this.saveWorkspaceExtensions());
  }
  getInstalledWorkspaceExtensionsLocations() {
    const t = [];
    try {
      const e = JSON.parse(this.storageService.get($an.WORKSPACE_EXTENSIONS_KEY, 1, "[]"));
      if (Array.isArray(e)) for (const n of e) Zo(n) ? this.workspaceService.getWorkbenchState() === 2 ? t.push(this.workspaceService.getWorkspace().folders[0].toResource(n)) : this.logService.warn(`Invalid value for 'extensions' in workspace storage: ${n}`) : t.push(st.revive(n));else this.logService.warn(`Invalid value for 'extensions' in workspace storage: ${e}`);
    } catch (e) {
      this.logService.warn(`Error parsing workspace extensions locations: ${sg(e)}`);
    }
    return t;
  }
  saveWorkspaceExtensions() {
    const t = this.getWorkspaceExtensionLocationsToStore();
    this.workspaceService.getWorkbenchState() === 2 ? this.storageService.store($an.WORKSPACE_EXTENSIONS_KEY, JSON.stringify(xm(t.map(e => this.uriIdentityService.extUri.relativePath(this.workspaceService.getWorkspace().folders[0].uri, e)))), 1, 1) : this.storageService.store($an.WORKSPACE_EXTENSIONS_KEY, JSON.stringify(t), 1, 1), this.watchInvalidExtensions();
  }
  getWorkspaceExtensionLocationsToStore() {
    const t = [],
      e = n => {
        t.some(i => this.uriIdentityService.extUri.isEqual(i, n)) || t.push(n);
      };
    for (const n of this.extensions) e(n.location);
    for (const n of this.unscannedExtensionLocations) e(n);
    return t;
  }
  addUnscannedExtensionLocation(t) {
    this.unscannedExtensionLocations.some(e => this.uriIdentityService.extUri.isEqual(e, t)) || this.unscannedExtensionLocations.push(t);
  }
  removeUnscannedExtensionLocation(t) {
    const e = this.unscannedExtensionLocations.findIndex(n => this.uriIdentityService.extUri.isEqual(n, t));
    e !== -1 && this.unscannedExtensionLocations.splice(e, 1);
  }
  async scanWorkspaceExtension(t) {
    const e = await this.extensionsScannerService.scanExistingExtension(t, 1, {
      includeInvalid: !0
    });
    return e ? this.toLocalWorkspaceExtension(e) : null;
  }
  async toLocalWorkspaceExtension(t) {
    const e = await this.fileService.resolve(t.location);
    let n, i;
    e.children && (n = e.children.find(({
      name: o
    }) => /^readme(\.txt|\.md|)$/i.test(o))?.resource, i = e.children.find(({
      name: o
    }) => /^changelog(\.txt|\.md|)$/i.test(o))?.resource);
    const r = [...t.validations];
    let s = t.isValid;
    return t.manifest.main && ((await this.fileService.exists(this.uriIdentityService.extUri.joinPath(t.location, t.manifest.main))) || (s = !1, r.push([Wa.Error, D(12660, null, t.manifest.main)]))), {
      identifier: t.identifier,
      type: t.type,
      isBuiltin: t.isBuiltin || !!t.metadata?.isBuiltin,
      location: t.location,
      manifest: t.manifest,
      targetPlatform: t.targetPlatform,
      validations: r,
      isValid: s,
      readmeUrl: n,
      changelogUrl: i,
      publisherDisplayName: t.metadata?.publisherDisplayName,
      publisherId: t.metadata?.publisherId || null,
      isApplicationScoped: !!t.metadata?.isApplicationScoped,
      isMachineScoped: !!t.metadata?.isMachineScoped,
      isPreReleaseVersion: !!t.metadata?.isPreReleaseVersion,
      hasPreReleaseVersion: !!t.metadata?.hasPreReleaseVersion,
      preRelease: !!t.metadata?.preRelease,
      installedTimestamp: t.metadata?.installedTimestamp,
      updated: !!t.metadata?.updated,
      pinned: !!t.metadata?.pinned,
      isWorkspaceScoped: !0,
      private: !1,
      source: "resource",
      size: t.metadata?.size ?? 0
    };
  }
};
$an.WORKSPACE_EXTENSIONS_KEY = "workspaceExtensions.locations", $an = Ae([F(0, Vr), F(1, Ni), F(2, kr), F(3, Etn), F(4, yi), F(5, rh)], $an), Un(), FA(), Yi(), ur(), au(), Rr(), _d(), qx(), NTe(), kt(), fs(), Xi(), Rw(), N8i(), s2(), er(), Ja(), wu(), bs();
var $hu = class extends jhu {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
    super(e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _), this.environmentService = t, this.reactiveStorageService = b, this.experimentService = y;
  }
  shouldVerifyExtensionSignature() {
    if (!this.experimentService.checkFeatureGate("extension_signature_verification", {
      disableExposureLog: !1
    })) return !1;
    const e = this.productService.extensionsGallery?.serviceUrl ?? "";
    if (!dHc(e)) return !1;
    const i = this.reactiveStorageService?.applicationUserPersistentStorage?.teamAdminSettings?.extensionSigningSettings?.verificationEnabled ?? !1,
      r = Lh(this.storageService, "extensionSigningVerificationEnabled") ?? !1;
    return i || r;
  }
  shouldSkipSignatureVerificationForExtension(t) {
    if (super.shouldSkipSignatureVerificationForExtension(t)) return !0;
    const n = this.experimentService.getDynamicConfig("extension_signature_verification_bypass_list", {
      disableExposureLog: !1
    })?.extensionIds ?? [];
    return new Set(n.map(r => r.toLowerCase())).has(t.toLowerCase());
  }
  async installVSIXInServer(t, e, n) {
    if (t.scheme === Mt.vscodeRemote && e === this.extensionManagementServerService.localExtensionManagementServer) {
      const i = js(this.environmentService.tmpDir, xi());
      await this.downloadService.download(t, i), t = i;
    }
    return super.installVSIXInServer(t, e, n);
  }
};
$hu = Ae([F(0, wb), F(1, i9e), F(2, $D), F(3, O0), F(4, dP), F(5, fi), F(6, _c), F(7, Krn), F(8, ud), F(9, zCe), F(10, gye), F(11, Vr), F(12, Ni), F(13, _n), F(14, Etn), F(15, Yae), F(16, yi), F(17, ia), F(18, Pr)], $hu), Cn(NG, $hu, 1), E(), f9(AUc, "encryption"), E(), Nse(), Ri(), rb(), Lt(), _d(), hb(), Un(), Xi(), Gs(), kc(), er(), mMe();
var Hhu = class extends RUc {
  constructor(t, e, n, i, r, s, o, a) {
    super(!!r.useInMemorySecretStorage, s, o, a), this._notificationService = t, this._dialogService = e, this._openerService = n, this._jsonEditingService = i, this._environmentService = r, this.notifyOfNoEncryptionOnce = aZ(() => this.notifyOfNoEncryption());
  }
  set(t, e) {
    return this._sequencer.queue(t, async () => {
      await this.resolvedStorageService, this.type !== "persisted" && !this._environmentService.useInMemorySecretStorage && (this._logService.trace("[NativeSecretStorageService] Notifying user that secrets are not being stored on disk."), await this.notifyOfNoEncryptionOnce());
    }), super.set(t, e);
  }
  async notifyOfNoEncryption() {
    const t = [],
      e = {
        label: D(13003, null),
        run: () => this._openerService.open("https://go.microsoft.com/fwlink/?linkid=2239490"),
        keepOpen: !0
      };
    t.push(e);
    let n = D(13004, null);
    if (!n_) {
      this._notificationService.prompt(Wa.Error, n, t);
      return;
    }
    const i = await this._encryptionService.getKeyStorageProvider();
    if (i === "basic_text") {
      const r = D(13005, null),
        s = {
          label: D(13006, null),
          run: async () => {
            await this._encryptionService.setUsePlainTextEncryption(), await this._jsonEditingService.write(this._environmentService.argvResource, [{
              path: ["password-store"],
              value: "basic"
            }], !0), this.reinitialize();
          }
        };
      t.unshift(s), await this._dialogService.prompt({
        type: "error",
        buttons: t,
        message: n,
        detail: r
      });
      return;
    }
    Y$E(i) ? n = D(13007, null) : K$E(i) && (n = D(13008, null)), this._notificationService.prompt(Wa.Error, n, t);
  }
};
Hhu = Ae([F(0, $r), F(1, ud), F(2, oc), F(3, aTe), F(4, Mke), F(5, yi), F(6, AUc), F(7, Ni)], Hhu), Cn(S3t, Hhu, 1), E(), Ton(izi, "languagePacks"), E(), zv(), wV(), ur(), Ve(), au(), E();
var l8x = class {
  constructor(t) {
    this.channel = t;
  }
  log(t, e) {
    return this.channel.call("log", {
      eventName: t,
      data: e
    }).then(void 0, n => `Failed to log telemetry: ${console.warn(n)}`), Promise.resolve(null);
  }
  flush() {
    return Promise.resolve();
  }
  registerAuthId(t) {
    this.channel.call("registerAuthId", {
      eventName: "registerAuthId",
      data: t
    });
  }
  capture(t, e) {
    return this.channel.call("capture", {
      eventName: t,
      data: e
    }).then(void 0, n => `Failed to log telemetry: ${console.warn(n)}`), Promise.resolve(null);
  }
};
er(), E(), $wf(), zv(), wV();
function c8x(t, e, n, i, r, s, o, a, l, c, u, d) {
  const h = AYk(e, n, u.arch, i, r, s, o, a, l, c),
    p = t.get(B2r, -1),
    f = t.get(wea, -1);
  return h["common.version.shell"] = u.versions?.electron, h["common.version.renderer"] = u.versions?.chrome, h["common.firstSessionDate"] = p, h["common.lastSessionDate"] = f || "", h["common.isNewSession"] = f ? "0" : "1", h["common.remoteAuthority"] = x4e(d), h["common.cli"] = !!u.env.VSCODE_CLI, h;
}
E(), Ve(), sp(), Ri(), Da(), Lt(), ur(), Jf(), cz(), au(), To(), zv(), wV();
var Ver = class {
  constructor(t, e, n) {
    this._configurationService = e, this._productService = n, this._experimentProperties = {}, this._disposables = new Pt(), this._cleanupPatterns = [], this._appenders = t.appenders, this._commonProperties = t.commonProperties ?? Object.create(null), this.sessionId = this._commonProperties.sessionID, this.machineId = this._commonProperties["common.machineId"], this.macMachineId = this._commonProperties["common.macMachineId"], this.sqmId = this._commonProperties["common.sqmId"], this.devDeviceId = this._commonProperties["common.devDeviceId"], this.firstSessionDate = this._commonProperties["common.firstSessionDate"], this.msftInternal = this._commonProperties["common.msftInternal"], this._piiPaths = t.piiPaths || [], this._telemetryLevel = 3, this._sendErrorTelemetry = !!t.sendErrorTelemetry, this._cleanupPatterns = [/(vscode-)?file:\/\/\/.*?\/resources\/app\//gi];
    for (const i of this._piiPaths) this._cleanupPatterns.push(new RegExp(NI(i), "gi")), i.indexOf("\\") >= 0 && this._cleanupPatterns.push(new RegExp(NI(i.replace(/\\/g, "/")), "gi"));
    this._updateTelemetryLevel(), this._disposables.add(this._configurationService.onDidChangeConfiguration(i => {
      (i.affectsConfiguration(K1t) || i.affectsConfiguration(Bci) || i.affectsConfiguration(Cea)) && this._updateTelemetryLevel();
    }));
  }
  setExperimentProperty(t, e) {
    this._experimentProperties[t] = e;
  }
  _updateTelemetryLevel() {
    let t = xcs(this._configurationService);
    const e = this._productService.enabledTelemetryLevels;
    if (e) {
      this._sendErrorTelemetry = this.sendErrorTelemetry ? e.error : !1;
      const n = e.usage ? 3 : e.error ? 2 : 0;
      t = Math.min(t, n);
    }
    this._telemetryLevel = t;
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
  _log(t, e, n) {
    this._telemetryLevel < e || (n = RY(n, this._experimentProperties), n = Hwf(n, this._cleanupPatterns), n = RY(n, this._commonProperties), this._appenders.forEach(i => i.log(t, n)));
  }
  _capture(t, e, n) {
    this._telemetryLevel < e || (n = RY(n, this._experimentProperties), n = Hwf(n, this._cleanupPatterns), n = RY(n, this._commonProperties), this._appenders.forEach(i => {
      i.capture(t, n);
    }));
  }
  registerAuthId(t) {
    this._appenders.forEach(e => e.registerAuthId(t));
  }
  publicLog(t, e) {
    this._log(t, 3, e);
  }
  publicLogError(t, e) {
    this._sendErrorTelemetry && this._log(t, 2, e);
  }
  publicLogError2(t, e) {
    this.publicLogError(t, e);
  }
  publicLogCapture(t, e) {
    this._capture(t, 3, e);
  }
};
Ver.IDLE_START_EVENT_NAME = "UserIdleStart", Ver.IDLE_STOP_EVENT_NAME = "UserIdleStop", Ver = Ae([F(1, fi), F(2, _c)], Ver);
function u8x() {
  const t = D(2248, null, Qw.nameLong),
    e = D(2249, null, "https://cursor.com/privacy", "https://cursor.com/security"),
    n = ih ? "" : D(2250, null);
  return `
${t} ${e} ${n}
`;
}
var d8x = Ui.as(_p.Configuration);
d8x.registerConfiguration({
  id: pdh,
  order: 1,
  type: "object",
  title: "Crash Reporting",
  properties: {
    [K1t]: {
      type: "string",
      enum: ["all", "off"],
      enumDescriptions: ["Send OS-level crash reports.", "Disable crash reporting."],
      markdownDescription: u8x(),
      default: "all",
      restricted: !0,
      scope: 1,
      tags: ["usesOnlineServices", "telemetry"]
    },
    [Bci]: {
      type: "boolean",
      markdownDescription: Qw.privacyStatementUrl ? D(2252, null, Qw.nameLong, Qw.privacyStatementUrl) : D(2251, null, Qw.nameLong),
      default: !0,
      restricted: !0,
      markdownDeprecationMessage: D(2253, null, `\`#${K1t}#\``),
      scope: 1,
      tags: ["usesOnlineServices", "telemetry"]
    }
  }
}), Un();
var Whu = class extends at {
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
  constructor(t, e, n, i, r) {
    if (super(), pKt(e, t)) {
      const s = PYk(e, r),
        o = n.getChannel("telemetryAppender"),
        a = {
          appenders: [new l8x(o)],
          commonProperties: c8x(i, t.os.release, t.os.hostname, e.commit, e.version, t.machineId, t.macMachineId, t.sqmId, t.devDeviceId, s, YF, t.remoteAuthority),
          piiPaths: MYk(t),
          sendErrorTelemetry: !0
        };
      this.impl = this._register(new Ver(a, r, e));
    } else this.impl = Gwf;
    this.sendErrorTelemetry = this.impl.sendErrorTelemetry;
  }
  setExperimentProperty(t, e) {
    return this.impl.setExperimentProperty(t, e);
  }
  get telemetryLevel() {
    return this.impl.telemetryLevel;
  }
  registerAuthId(t) {
    this.impl.registerAuthId(t);
  }
  publicLogError(t, e) {
    this.impl.publicLogError(t, e);
  }
  publicLogError2(t, e) {
    this.publicLogError(t, e);
  }
  publicLogCapture(t, e) {
    this.impl.publicLogCapture(t, e);
  }
};
Whu = Ae([F(0, wb), F(1, _c), F(2, GQe), F(3, yi), F(4, fi)], Whu), Cn(Ov, Whu, 1), E(), f9(KJb, ODx), E(), Un(), fs(), au(), er(), hb(), ur(), fo(), zxt(), qxt(), Xi();
var Ghu = class extends Tag {
  constructor(t, e, n, i, r, s, o, a) {
    super(t, e, n, i, r, s, a), this._requestService = o;
  }
  async readExtensionResource(t) {
    if (await this.isExtensionGalleryResource(t)) {
      const n = await this.getExtensionGalleryRequestHeaders(),
        i = await this._requestService.request({
          url: t.toString(),
          headers: n
        }, Qs.None);
      return (await Xrn(i)) || "";
    }
    return (await this._fileService.readFile(t)).value.toString();
  }
};
Ghu = Ae([F(0, Vr), F(1, yi), F(2, _c), F(3, oy), F(4, fi), F(5, Gxt), F(6, D1e), F(7, Ni)], Ghu), Cn(qVe, Ghu, 1), E(), f9($sn, "localAgentStorageService"), E(), Lt(), Jf(), To();
var h8x = "cursor.agentHost.updateMode";
Ui.as(_p.Configuration).registerConfiguration({
  id: "agentHost",
  title: D(1797, null),
  type: "object",
  properties: {
    [h8x]: {
      type: "string",
      enum: ["default", "on", "none"],
      default: "default",
      scope: 1,
      tags: ["usesOnlineServices"],
      description: D(1798, null),
      enumDescriptions: [D(1799, null), D(1800, null), D(1801, null)],
      policy: {
        name: "AgentHostUpdateMode",
        minimumVersion: "1.99"
      }
    }
  }
}), E(), DEi(), f9(MEi, "localModeDataImportService"), E(), Ns(), Xn(), bi(), Ve(), yds(), Un(), kt(), Xi(), fIt(), ul(), jp(), bs(), rp(), E(), qn(), b9e(), Ns(), Xn(), yy(), Ve(), Yi(), yds(), Un(), kt(), Xi(), rp(), Rs(), bs(), jp(), rKt(), vT(), E(), Xn(), Ve(), E();
var p8x = "cloudAgentTranscriptIndexWorkerHost",
  m8x = 3e3,
  f8x = 5e3,
  g8x = class extends at {
    constructor(t) {
      super(), this.options = t, this.reconcileQueue = this._register(new cbt()), this.utilityPortQueue = this._register(new cbt()), this.idleHandle = this._register(new ei()), this.targetedRefreshHandle = this._register(new ei()), this.dirtyTranscriptIds = new Set(), this.reconcileRevision = 0, this.utilityPortAttached = !1, this.utilityPortReplacementRequested = !1, this.bodyWorkPending = !1, this.currentSnapshot = t.snapshot, this.workerClient = this._register(t.createWorkerClient()), this.workerClient.setChannel(p8x, {
        $requestUtilityPort: () => this.replaceUtilityPort(),
        $requestReconcile: () => this.requestReconcile(!0)
      }), this._register(t.cloudAgentCacheService.onDidCommitTranscriptWrites(e => this.handleCommittedTranscriptWrites(e))), this.requestReconcile();
    }
    updateSnapshot(t) {
      this._store.isDisposed || (this.currentSnapshot = t, !this.isWorkerSnapshotReconciled(t) && this.requestReconcile());
    }
    requestReconcile(t = !1) {
      if (this._store.isDisposed || !t && this.isWorkerSnapshotReconciled(this.currentSnapshot)) return Promise.resolve();
      const e = ++this.reconcileRevision;
      return this.bodyWorkPending = !1, this.reconcileQueue.queue(() => this.reconcile(e)).catch(n => {
        this.isCurrent(e) && (t && (this.lastReconciledCandidates = void 0), this.options.logService.warn("[CachedCloudTranscriptIndexSession] reconciliation failed", n));
      });
    }
    async reconcile(t) {
      if (await this.options.cloudAgentCacheService.flushPendingWrites(), await this.attachUtilityPort(!1), !this.isCurrent(t)) return;
      const e = this.currentSnapshot.candidates,
        n = await this.workerClient.proxy.$reconcile({
          scope: this.options.scope,
          conversations: e
        });
      if (this.isCurrent(t)) {
        if (this.bodyWorkPending = n.hasMore, this.lastReconciledCandidates = e, !this.isWorkerSnapshotReconciled(this.currentSnapshot)) {
          this.requestReconcile();
          return;
        }
        this.scheduleIdleDrain(), this.scheduleTargetedRefresh();
      }
    }
    attachUtilityPort(t) {
      return this._store.isDisposed ? Promise.resolve() : (t && (this.utilityPortAttached = !1, this.utilityPortReplacementRequested = !0), this.utilityPortQueue.queue(async () => {
        if (this._store.isDisposed || this.utilityPortAttached && !this.utilityPortReplacementRequested) return;
        this.utilityPortReplacementRequested = !1;
        const e = await this.options.acquireUtilityPort();
        if (this._store.isDisposed) {
          e.close();
          return;
        }
        try {
          await this.workerClient.proxy.$attachUtilityPort(e);
        } catch (n) {
          throw e.close(), n;
        }
        this.utilityPortAttached = !0;
      }));
    }
    async replaceUtilityPort() {
      this._store.isDisposed || (await this.attachUtilityPort(!0), this.requestReconcile(!0));
    }
    handleCommittedTranscriptWrites(t) {
      if (!this._store.isDisposed) {
        for (const e of t) this.dirtyTranscriptIds.add(e);
        this.scheduleTargetedRefresh();
      }
    }
    scheduleTargetedRefresh() {
      this._store.isDisposed || this.dirtyTranscriptIds.size === 0 || this.targetedRefreshHandle.value !== void 0 || (this.targetedRefreshHandle.value = this.options.scheduleDelayed(() => {
        this.targetedRefreshHandle.clear(), this.refreshDirtyCandidateStatuses();
      }, m8x));
    }
    async refreshDirtyCandidateStatuses() {
      if (this._store.isDisposed || !this.isWorkerSnapshotReconciled(this.currentSnapshot)) return;
      const t = new Set(this.currentSnapshot.candidates.map(n => n.conversationId)),
        e = [...this.dirtyTranscriptIds].filter(n => t.has(n));
      if (this.dirtyTranscriptIds.clear(), e.length !== 0) try {
        const n = await this.workerClient.proxy.$refreshCandidateStatuses({
          scope: this.options.scope,
          conversationIds: e
        });
        if (this._store.isDisposed) return;
        this.options.metricsService.increment({
          stat: "glass.conversation_search.cloud_hydration.targeted_refresh"
        }), this.bodyWorkPending = n.hasMore, this.scheduleIdleDrain();
      } catch (n) {
        if (this._store.isDisposed) return;
        for (const i of e) this.dirtyTranscriptIds.add(i);
        this.options.logService.warn("[CachedCloudTranscriptIndexSession] candidate refresh failed", n), this.scheduleTargetedRefresh();
      }
    }
    scheduleIdleDrain() {
      if (!this.bodyWorkPending || this.idleHandle.value !== void 0 || this._store.isDisposed) return;
      const t = () => {
          this.idleHandle.clear(), this.drainNextPayload();
        },
        e = this.options.scheduleWindowIdle(t),
        n = this.options.scheduleDelayed(t, f8x);
      this.idleHandle.value = On(() => {
        e.dispose(), n.dispose();
      });
    }
    async drainNextPayload() {
      try {
        const t = await this.workerClient.proxy.$drainNextPayload();
        if (this._store.isDisposed) return;
        t.committedBodyCount > 0 && this.options.metricsService.increment({
          stat: "glass.conversation_search.cloud_hydration.bodies_committed",
          value: t.committedBodyCount
        }), this.bodyWorkPending = t.hasMore, this.scheduleIdleDrain();
      } catch (t) {
        if (this._store.isDisposed) return;
        this.options.logService.warn("[CachedCloudTranscriptIndexSession] body drain failed", t), this.bodyWorkPending = !0, this.scheduleIdleDrain();
      }
    }
    isCurrent(t) {
      return !this._store.isDisposed && this.reconcileRevision === t;
    }
    isWorkerSnapshotReconciled(t) {
      const e = this.lastReconciledCandidates;
      return e === void 0 || e.length !== t.candidates.length ? !1 : e.every((n, i) => {
        const r = t.candidates[i];
        return n.conversationId === r.conversationId && n.title === r.title && n.recency === r.recency && n.isArchived === r.isArchived && n.branches === r.branches;
      });
    }
  },
  qhu = 1e3,
  v8x = 3e4,
  Viy = gl("cachedCloudTranscriptIndexCoordinator"),
  zhu = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.cloudAgentCacheService = n, this.authenticationService = i, this.metricsService = s, this.logService = o, this.activeSession = this._register(new ei()), this.clearRetryTimer = this._register(new ei()), this.latestSnapshotRevision = 0, this.requiredSnapshotRevision = 0, this.terminalCacheClearFailure = !1, this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1, this.clearRetryDelayMs = qhu, this.latestImmediateRetrySnapshotRevision = 0, this.activation = 0, this.searchGateEnabled = !1, this.cloudIndexingDisabled = !1, this.currentSnapshot = e.cloudAgentListSnapshot.value, this.latestSnapshotRevision = this.currentSnapshot?.revision ?? 0, this.lifecycleReady = r.when(4);
      const a = t.getFeatureGateProperty("local_agent_transcript_search_in_glass");
      this.searchGateEnabled = a.nonReactive();
      const l = t.getFeatureGateProperty("disable_cloud_agent_transcript_indexing_in_glass");
      this.cloudIndexingDisabled = l.nonReactive(), this._register(a.event(c => {
        this.searchGateEnabled !== c && (this.searchGateEnabled = c, this.refreshSession());
      })), this._register(l.event(c => {
        this.cloudIndexingDisabled !== c && (this.cloudIndexingDisabled = c, this.refreshSession());
      })), this._register(e.cloudAgentListSnapshot.onChange(c => {
        this.currentSnapshot = c, c !== void 0 && (this.latestSnapshotRevision = Math.max(this.latestSnapshotRevision, c.revision)), this.refreshSession(!0);
      })), this._register(n.onWillClearAll(c => this.handleCacheClear(c))), this.refreshSession();
    }
    getCurrentScope() {
      return this.currentScope;
    }
    createWorkerClient() {
      return qMn(Gp.asBrowserUri("vs/workbench/services/agentData/browser/cloudAgentTranscriptIndexWorkerMain.js"), "CloudAgentTranscriptIndexWorker");
    }
    acquireUtilityPort() {
      return qQe(zKt.request, zKt.response);
    }
    scheduleWindowIdle(t) {
      return _4(Ut, t);
    }
    scheduleClearRetry(t, e) {
      return $l(t, e);
    }
    async resolveScope(t) {
      const e = await this.authenticationService.getAccessToken();
      if (e === void 0) return;
      const n = this.authenticationService.getAuthIdFromToken(e);
      if (n !== void 0) return d9t(`${n}\0${t.selectedTeamId ?? "personal"}`);
    }
    async clearIndexedScopes() {
      const t = await qQe(zKt.request, zKt.response),
        e = new Pt();
      try {
        await e.add(new Ion(t, "cloud-transcript-index-cleanup")).getChannel(Svl.search).call("clearCloudCache", [{}]);
      } finally {
        e.dispose(), t.close();
      }
    }
    refreshSession(t = !1) {
      const e = ++this.activation,
        n = this.currentSnapshot;
      if (this._store.isDisposed || !this.searchGateEnabled || this.cloudIndexingDisabled) {
        this.withdrawCurrentScope();
        return;
      }
      if (this.pendingClear !== void 0) {
        this.withdrawCurrentScope(), t && !this.terminalCacheClearFailure && this.isSnapshotEligible(n) && n.revision > this.latestImmediateRetrySnapshotRevision && (this.latestImmediateRetrySnapshotRevision = n.revision, this.clearRetryTimer.clear(), this.clearAttempt !== void 0 ? this.retryAfterClearAttempt = !0 : this.runPendingClear().catch(s => this.logClearFailure(s)));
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
      this.withdrawCurrentScope(), this.createSessionWhenCurrent(e, n, i);
    }
    async createSessionWhenCurrent(t, e, n) {
      try {
        if (await this.lifecycleReady, !this.isCreationCurrent(t, e)) return;
        const i = await this.resolveScope(e);
        if (i === void 0 || !this.isCreationCurrent(t, e)) return;
        const r = new g8x({
          scope: i,
          snapshot: e,
          cloudAgentCacheService: this.cloudAgentCacheService,
          createWorkerClient: () => this.createWorkerClient(),
          acquireUtilityPort: () => this.acquireUtilityPort(),
          scheduleWindowIdle: s => this.scheduleWindowIdle(s),
          scheduleDelayed: $l,
          metricsService: this.metricsService,
          logService: this.logService
        });
        this.activeSession.value = r, this.activeSessionIdentity = n, this.currentScope = i;
      } catch (i) {
        !this._store.isDisposed && this.activation === t && (this.withdrawCurrentScope(), this.logService.warn("[CachedCloudTranscriptIndexCoordinator] session activation failed", i));
      }
    }
    isCreationCurrent(t, e) {
      return !this._store.isDisposed && this.searchGateEnabled && !this.cloudIndexingDisabled && this.pendingClear === void 0 && this.activation === t && this.currentSnapshot === e && this.isSnapshotEligible(e);
    }
    withdrawCurrentScope() {
      this.currentScope = void 0, this.activeSession.clear(), this.activeSessionIdentity = void 0;
    }
    handleCacheClear(t) {
      if (this._store.isDisposed) return;
      this.requiredSnapshotRevision = this.latestSnapshotRevision, this.pendingClear = t.cacheCleared, this.terminalCacheClearFailure = !1, this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1, this.clearRetryDelayMs = qhu, this.latestImmediateRetrySnapshotRevision = this.requiredSnapshotRevision, this.clearRetryTimer.clear(), this.activation++, this.withdrawCurrentScope();
      const e = this.runPendingClear();
      t.waitUntil(e.catch(n => {
        throw this.logClearFailure(n), n;
      }));
    }
    runPendingClear() {
      const t = this.pendingClear;
      if (t === void 0 || this.terminalCacheClearFailure) return Promise.resolve();
      if (this.clearAttempt !== void 0) return this.clearAttemptTarget === t ? this.clearAttempt : this.clearAttempt.then(() => this.runPendingClear(), () => this.runPendingClear());
      const n = (async () => {
        try {
          await t;
        } catch (i) {
          throw this.pendingClear === t && (this.terminalCacheClearFailure = !0, this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1), i;
        }
        if (this.pendingClear === t) {
          try {
            await this.clearIndexedScopes();
          } catch (i) {
            throw this.pendingClear === t && (this.scheduleRetryAfterClearAttempt = !0), i;
          }
          this.pendingClear === t && (this.pendingClear = void 0, this.clearRetryDelayMs = qhu, this.clearRetryTimer.clear(), this._store.isDisposed || this.refreshSession());
        }
      })().finally(() => {
        if (this.clearAttempt === n) {
          this.clearAttempt = void 0, this.clearAttemptTarget = void 0;
          const i = this.retryAfterClearAttempt,
            r = this.scheduleRetryAfterClearAttempt;
          if (this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1, this.pendingClear !== t || this.terminalCacheClearFailure || this._store.isDisposed) return;
          i ? this.runPendingClear().catch(s => this.logClearFailure(s)) : r && this.armClearRetryTimer();
        }
      });
      return this.clearAttempt = n, this.clearAttemptTarget = t, n;
    }
    armClearRetryTimer() {
      if (this.clearRetryTimer.value !== void 0 || this.clearAttempt !== void 0 || this.pendingClear === void 0 || this.terminalCacheClearFailure || this._store.isDisposed) return;
      const t = this.clearRetryDelayMs;
      this.clearRetryDelayMs = Math.min(t * 2, v8x), this.clearRetryTimer.value = this.scheduleClearRetry(() => {
        this.clearRetryTimer.clear(), this.runPendingClear().catch(e => this.logClearFailure(e));
      }, t);
    }
    logClearFailure(t) {
      this.logService.warn("[CachedCloudTranscriptIndexCoordinator] cloud scope clear failed", t);
    }
    isSnapshotEligible(t) {
      return t !== void 0 && t.revision > this.requiredSnapshotRevision && t.selectedTeamId === this.authenticationService.getTeamId();
    }
    dispose() {
      this.activation++, this.retryAfterClearAttempt = !1, this.scheduleRetryAfterClearAttempt = !1, this.clearRetryTimer.clear(), this.withdrawCurrentScope(), super.dispose();
    }
  };
zhu = Ae([F(0, Pr), F(1, BC), F(2, bEt), F(3, ts), F(4, Cp), F(5, Mh), F(6, Ni)], zhu), Cn(Viy, zhu, 0, 1);
var _8x = "local-sqlite",
  Kiy = 100,
  b8x = 1e4,
  y8x = 360 * 60 * 1e3;
function Vhu(t) {
  return t instanceof Error ? t.name : typeof t;
}