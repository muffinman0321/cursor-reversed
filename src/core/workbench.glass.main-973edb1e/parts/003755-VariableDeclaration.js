var $no = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    this._extensionsProposedApi = t, this._extensionScanner = e, this._getExtensionRegistrySnapshotWhenReady = n, this._isExtensionSignatureVerificationEnabled = i, this._getWatchdogEnabled = r, this._isDeferCursorAgentExecActivationEnabled = s, this._cursorIsolationEnabled = o, this._privateInferenceEnabled = a, this._instantiationService = l, this.environmentService = c, this._extensionEnablementService = u, this._storageService = d, this._remoteAgentService = p, this._remoteAuthorityResolverService = f, this._logService = g, this._webWorkerExtHostEnablement = eey(c, h, this._preferWebWorkerExtHost());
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
  _filterExtensionsForScan(t) {
    return t;
  }
  _filterRemoteWorkspaceExtensions(t, e) {
    return t;
  }
  _computeLayoutTag() {
    return YVe({
      isGlass: !1,
      storageService: this._storageService
    });
  }
  _filterOutCursorCommitsIfNeeded(t) {
    return this._cursorIsolationEnabled ? t : t.filter(e => e.identifier.value !== JJb);
  }
  createExtensionHost(t, e, n) {
    const i = this._computeLayoutTag();
    switch (e.kind) {
      case 1:
        {
          if (!this._shouldCreateLocalProcessExtensionHost()) return null;
          const r = n ? 2 : 1,
            s = t.getExtensionHostRoleForLocalAffinity(e.affinity);
          return this._instantiationService.createInstance(rer, e, r, this._createLocalProcessExtensionHostDataProvider(t, n, e), s, i);
        }
      case 2:
        {
          if (this._webWorkerExtHostEnablement !== 0) {
            const r = n ? this._webWorkerExtHostEnablement === 2 ? 3 : 2 : 1;
            return this._instantiationService.createInstance(Icu, e, r, this._createWebWorkerExtensionHostDataProvider(t, e, n));
          }
          return null;
        }
      case 3:
        {
          if (!this._shouldCreateRemoteExtensionHost()) return null;
          const r = this._remoteAgentService.getConnection();
          return r ? this._instantiationService.createInstance(Ucu, e, this._createRemoteExtensionHostDataProvider(t, r.remoteAuthority), i, this._getWatchdogEnabled) : null;
        }
    }
  }
  _createLocalProcessExtensionHostDataProvider(t, e, n) {
    return {
      getInitData: async () => {
        if (e) {
          const i = await this._extensionScanner.scannedExtensions,
            r = this._filterOutCursorCommitsIfNeeded(i),
            s = this._filterExtensionsForScan(r);
          sW && this._logService.info(`NativeExtensionHostFactory._createLocalProcessExtensionHostDataProvider.scannedExtensions: ${s.map(d => d.identifier.value).join(",")}`);
          const o = hWn(this._logService, this._extensionEnablementService, this._extensionsProposedApi, s, !0),
            a = this._filterRemoteWorkspaceExtensions(o, t);
          Lcu(a, this._isDeferCursorAgentExecActivationEnabled(), d => this._logService.info(d)), sW && this._logService.info(`NativeExtensionHostFactory._createLocalProcessExtensionHostDataProvider.localExtensions: ${a.map(d => d.identifier.value).join(",")}`);
          const l = t.computeRunningLocation(a, [], !1),
            c = u9i(a, l, d => n.equals(d), {
              environmentService: this.environmentService,
              storageService: this._storageService,
              checkGate: t.getCheckGate(),
              cursorAgentHostEnabled: t.cursorAgentHostEnabled
            }),
            u = new gKt(0, a, c.map(d => d.identifier));
          return sW && this._logService.info(`NativeExtensionHostFactory._createLocalProcessExtensionHostDataProvider.myExtensions: ${c.map(d => d.identifier.value).join(",")}`), {
            extensions: u
          };
        } else {
          const i = await this._getExtensionRegistrySnapshotWhenReady(),
            r = t.filterByRunningLocation(i.extensions, n);
          return {
            extensions: new gKt(i.versionId, i.extensions, r.map(o => o.identifier))
          };
        }
      }
    };
  }
  _createWebWorkerExtensionHostDataProvider(t, e, n) {
    return {
      getInitData: async () => {
        if (n && this._shouldScanWebWorkerExtensionsOnInitialStart()) {
          const i = await this._extensionScanner.scannedExtensions,
            r = this._filterOutCursorCommitsIfNeeded(i),
            s = this._filterExtensionsForScan(r),
            o = hWn(this._logService, this._extensionEnablementService, this._extensionsProposedApi, s, !0);
          Lcu(o, this._isDeferCursorAgentExecActivationEnabled(), u => this._logService.info(u));
          const a = t.computeRunningLocation(o, [], !1),
            l = u9i(o, a, u => e.equals(u), {
              environmentService: this.environmentService,
              storageService: this._storageService,
              checkGate: t.getCheckGate()
            });
          return {
            extensions: new gKt(0, o, l.map(u => u.identifier))
          };
        } else {
          const i = await this._getExtensionRegistrySnapshotWhenReady(),
            r = t.filterByRunningLocation(i.extensions, e);
          return {
            extensions: new gKt(i.versionId, i.extensions, r.map(o => o.identifier))
          };
        }
      }
    };
  }
  _createRemoteExtensionHostDataProvider(t, e) {
    return {
      remoteAuthority: e,
      getInitData: async () => {
        const n = await this._getExtensionRegistrySnapshotWhenReady(),
          i = await this._remoteAgentService.getEnvironment();
        if (!i) throw new Error("Cannot provide init data for remote extension host!");
        const r = t.filterByExtensionHostKind(n.extensions, 3),
          s = new gKt(n.versionId, n.extensions, r.map(o => o.identifier));
        return {
          connectionData: this._remoteAuthorityResolverService.getConnectionData(e),
          pid: i.pid,
          appRoot: i.appRoot,
          rendererPerformanceTimeOrigin: performance.timeOrigin,
          extensionHostLogsPath: i.extensionHostLogsPath,
          globalStorageHome: i.globalStorageHome,
          workspaceStorageHome: i.workspaceStorageHome,
          extensions: s,
          cursorAgentHostEnabled: t.cursorAgentHostEnabled,
          nativeWindowId: this.environmentService.window.id,
          privateInferenceEnabled: this._privateInferenceEnabled
        };
      }
    };
  }
};
$no = Ae([F(8, _n), F(9, wb), F(10, mU), F(11, yi), F(12, fi), F(13, Fh), F(14, EF), F(15, Ni)], $no);
function eey(t, e, n) {
  if (n || t.isExtensionDevelopment && t.extensionDevelopmentKind?.some(i => i === "web")) return 1;
  {
    const i = e.getValue(Ppl);
    return i === !0 ? 1 : i === "auto" ? 2 : 0;
  }
}
var Hno = class {
  constructor(t, e, n, i = !!t.args["web-worker-exthost"]) {
    this._logService = n, this._hasRemoteExtHost = !!t.remoteAuthority, this._preferWebWorkerExtHost = i;
    const r = eey(t, e, this._preferWebWorkerExtHost);
    this._hasWebWorkerExtHost = r !== 0;
  }
  pickExtensionHostKind(t, e, n, i, r) {
    const s = Hno.pickExtensionHostKind(e, n, i, r, this._hasRemoteExtHost, this._hasWebWorkerExtHost, this._preferWebWorkerExtHost);
    return this._logService.trace(`pickRunningLocation for ${t.value}, extension kinds: [${e.join(", ")}], isInstalledLocally: ${n}, isInstalledRemotely: ${i}, preference: ${Oxk(r)} => ${XI(s)}`), s;
  }
  static pickExtensionHostKind(t, e, n, i, r, s, o = !1) {
    const a = t.length > 0 && t[0] === "ui";
    if (o && a && s && e && t.includes("web")) return 2;
    const l = [];
    for (const c of t) {
      if (c === "ui" && e) {
        if (i === 0 || i === 1) return 1;
        l.push(1);
      }
      if (c === "workspace" && n) {
        if (i === 0 || i === 2) return 3;
        l.push(3);
      }
      if (c === "workspace" && !r) {
        if (i === 0 || i === 1) return 1;
        l.push(1);
      }
      if (c === "web" && e && s) {
        if (i === 0 || i === 1) return 2;
        l.push(2);
      }
    }
    return l.length > 0 ? l[0] : null;
  }
};
Hno = Ae([F(0, wb), F(1, fi), F(2, Ni)], Hno);
var VDx = class extends ln {
  constructor() {
    super({
      id: "workbench.action.restartExtensionHost",
      title: xt(12821, "Restart Extension Host"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(nd);
    (await e.stopExtensionHosts(D(12820, null))) && e.startExtensionHosts();
  }
};
Ht(VDx), Cn(nd, mWn, 0), If(), KO(), Cu(), xc(), fu();
var KDx = new Set(["background-composer", "ssh-remote"]);
function xan(t) {
  return t.glassWorkspaceRole === "agentWorkspace" && !!v2(t.remoteAuthority);
}
function tey(t, e) {
  const n = e.glassWorkspaceRole === "agentWorkspace" ? y0r : b0r,
    i = new Set(n);
  return t.filter(r => i.has(r.identifier.value.toLowerCase()));
}
var YDx = class extends $no {
    _preferWebWorkerExtHost() {
      return super._preferWebWorkerExtHost() || xan(this.environmentService);
    }
    _shouldCreateLocalProcessExtensionHost() {
      return !xan(this.environmentService);
    }
    _shouldCreateRemoteExtensionHost() {
      return !this.environmentService.isFolderPickerWorkspace;
    }
    _shouldScanWebWorkerExtensionsOnInitialStart() {
      return xan(this.environmentService);
    }
    _filterExtensionsForScan(t) {
      return tey(t, this.environmentService);
    }
    _filterRemoteWorkspaceExtensions(t, e) {
      return this.environmentService.glassWorkspaceRole !== "agentWorkspace" || !this.environmentService.remoteAuthority || xan(this.environmentService) ? t : t.filter(n => e.readExtensionKinds(n).includes("ui"));
    }
    _computeLayoutTag() {
      return "glass";
    }
  },
  Hcu = class extends mWn {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H) {
      super(t, e.vscodeService, n, i, r, s.vscodeService, o.vscodeService, a, l.vscodeService, c.vscodeService, u, d.vscodeService, h, p, f.vscodeService, g, _, b, y.vscodeService, S, k, w, T.vscodeService, I, A, P, M, N, O, U, j.vscodeService, $, H), this._glassEnvironmentService = n, this._glassExtensionPointScope = xi(), this._register({
        dispose: () => {
          vI.disposeGlassExtensionPointScope(this._glassExtensionPointScope);
        }
      });
    }
    static _preferWebWorkerExtHostFromEnvironment(t) {
      return super._preferWebWorkerExtHostFromEnvironment(t) || xan(t);
    }
    _createExtensionHostFactory(t, e, n, i, r) {
      return new YDx(t, e, () => this._getExtensionRegistrySnapshotWhenReady(), () => this._isExtensionSignatureVerificationEnabled(), () => this._experimentService.checkFeatureGate("remote_exthost_watchdog", {
        disableExposureLog: !1
      }), () => this._shouldDeferCursorAgentExecActivation(), n, this._privateInferenceEnablementService.enablement === "enabled", r, i, this._extensionEnablementService, this._storageService, this._configurationService, this._remoteAgentService, this._remoteAuthorityResolverService, this._logService);
    }
    _prepareExtensionForDelta(t) {
      return VMx(t);
    }
    _filterExtensionsForScan(t) {
      return tey(t, this._glassEnvironmentService);
    }
    _scheduleExtensionHostStart(t) {
      if (Ut.document.visibilityState === "hidden") {
        Mde(t);
        return;
      }
      super._scheduleExtensionHostStart(t);
    }
    _resolverHostKind() {
      return xan(this._glassEnvironmentService) ? 2 : 1;
    }
    _shouldSkipWorkspaceTrustForRemote(t) {
      return e4e(t) === "background-composer";
    }
    _shouldNotifyRemoteEnvironmentFailure(t) {
      return e4e(t) !== "background-composer";
    }
    _shouldPrimeCursorFanoutHosts() {
      return this._cursorIsolationEnabled && !xan(this._glassEnvironmentService);
    }
    _getSignatureVerificationLogContext() {
      return {
        isGlass: !0
      };
    }
    _getGlassExtensionPointScope() {
      const t = this._glassEnvironmentService.remoteAuthority;
      return !this._glassEnvironmentService.isGlass || t === void 0 || !KDx.has(e4e(t)) ? w1s : this._glassExtensionPointScope;
    }
    _shouldSuspendRemoteInitializationAfterResolverFailure() {
      return !0;
    }
    _shouldRethrowRemoteAuthorityResolverError() {
      return !0;
    }
  };
Hcu = Ae([F(0, _n), F(1, el), F(2, wb), F(3, Ov), F(4, mU), F(5, a_), F(6, gDt), F(7, NG), F(8, J_), F(9, bL), F(10, gye), F(11, Lc), F(12, Fh), F(13, OVi), F(14, KBe), F(15, EF), F(16, iQe), F(17, Ah), F(18, $C), F(19, l3), F(20, $D), F(21, NM), F(22, xYe), F(23, hat), F(24, Sie), F(25, zT), F(26, Pr), F(27, SY), F(28, Mh), F(29, ia), F(30, Vu), F(31, qh), F(32, VFe)], Hcu), E(), E(), Lt(), Yi(), FA(), If(), Un(), E(), By(), n5(), Xi(), nT(), ho(), fo(), Lt(), au(), ur(), Xn(), NTe(), fs(), E(), zp(), E(), M0(), E(), qt(), sp(), Sn(), E(), ho(), Xn(), fo(), bi(), qt(), Ve(), hu(), Ri(), Sn(), Lt(), By(), n5(), M0(), FOn(), Xi(), au(), zv(), zp(), s2(), Rk();
var Wno = class extends at {
  constructor(t, e) {
    super(), this.productService = t, this.allowedExtensionsService = e;
  }
  async canInstall(t) {
    const e = this.allowedExtensionsService.isAllowed({
      id: t.identifier.id,
      publisherDisplayName: t.publisherDisplayName
    });
    if (e !== !0) return new zg(D(1921, null, e.value));
    if (!(await this.isExtensionPlatformCompatible(t))) {
      const n = ih ? "https://aka.ms/vscode-web-extensions-guide" : "https://aka.ms/vscode-platform-specific-extensions";
      return new zg(`${D(1922, null, t.displayName ?? t.identifier.id, this.productService.nameLong, vil(await this.getTargetPlatform()))} [${D(1923, null)}](${n})`);
    }
    return !0;
  }
  async isExtensionPlatformCompatible(t) {
    const e = await this.getTargetPlatform();
    return t.allTargetPlatforms.some(n => qrs(n, t.allTargetPlatforms, e));
  }
  createImportInstallOptions(t) {
    return {
      ...t,
      context: {
        ...t?.context,
        [i4e]: !0
      }
    };
  }
};
Wno = Ae([F(0, _c), F(1, Yae)], Wno);