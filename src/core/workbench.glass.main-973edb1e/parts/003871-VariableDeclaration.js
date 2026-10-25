var Umu = class extends at {
  constructor(t, e, n) {
    super();
    const i = t.getConnection();
    i && this._register(i.onDidStateChange(async r => {
      if (r.type === 4) {
        const s = await e.resolveAuthority(i.remoteAuthority);
        s.options && s.options.extensionHostEnv && (await n.setRemoteEnvironment(s.options.extensionHostEnv));
      }
    }));
  }
};
Umu = Ae([F(0, Fh), F(1, EF), F(2, nd)], Umu);
var ytr = class extends at {
  constructor(t, e) {
    super(), this.remoteAgentService = t, this.configurationService = e, this.updateRemoteTelemetryEnablement(), this._register(e.onDidChangeConfiguration(n => {
      n.affectsConfiguration(K1t) && this.updateRemoteTelemetryEnablement();
    }));
  }
  updateRemoteTelemetryEnablement() {
    return this.remoteAgentService.updateTelemetryLevel(xcs(this.configurationService));
  }
};
ytr.ID = "workbench.contrib.remoteTelemetryEnablementUpdater", ytr = Ae([F(0, Fh), F(1, fi)], ytr);
var Str = class extends at {
  constructor(t, e, n, i, r) {
    super();
    function s() {
      const h = n.getValue("workbench.startupEditor");
      return h !== "welcomePage" && h !== "welcomePageInEmptyWorkbench";
    }
    function o() {
      return s();
    }
    const {
      remoteAuthority: a,
      filesToDiff: l,
      filesToMerge: c,
      filesToOpenOrCreate: u,
      filesToWait: d
    } = t;
    a && r.getWorkbenchState() === 1 && !l?.length && !c?.length && !u?.length && !d && e.resolveAuthority(a).then(() => {
      s() && i.executeCommand("workbench.view.explorer"), o() && i.executeCommand("workbench.action.terminal.toggleTerminal");
    });
  }
};
Str.ID = "workbench.contrib.remoteEmptyWorkbenchPresentation", Str = Ae([F(0, wb), F(1, EF), F(2, fi), F(3, sr), F(4, kr)], Str);
var ktr = class extends at {
  constructor(t, e, n, i) {
    super();
    const r = "wslFeatureInstalled",
      s = "remote.wslFeatureInstalled",
      o = n.getBoolean(s, -1, void 0),
      l = new pn(r, !!o, D(9056, null)).bindTo(t);
    o === void 0 && i.when(4).then(async () => {
      e.hasWSLFeatureInstalled().then(c => {
        c && (l.set(!0), n.store(s, !0, -1, 1));
      });
    });
  }
};
ktr.ID = "workbench.contrib.wslContextKeyInitializer", ktr = Ae([F(0, Dr), F(1, Ah), F(2, yi), F(3, Cp)], ktr);
var uoy = Ui.as(gf.Workbench);
uoy.registerWorkbenchContribution(Bmu, 4), uoy.registerWorkbenchContribution(Umu, 4), Wo(ytr.ID, ytr, Ho.BlockRestore), Wo(Str.ID, Str, Ho.BlockRestore), La && Wo(ktr.ID, ktr, Ho.BlockRestore), Ui.as(_p.Configuration).registerConfiguration({
  id: "remote",
  title: D(9057, null),
  type: "object",
  properties: {
    "remote.downloadExtensionsLocally": {
      type: "boolean",
      markdownDescription: D(9058, null),
      default: !1
    }
  }
}), vr ? Ga.registerCommandAndKeybindingRule({
  id: PWn.ID,
  weight: 200,
  primary: dt.CtrlCmd | Xe.KeyO,
  when: fer,
  metadata: {
    description: PWn.LABEL,
    args: []
  },
  handler: PWn.handler()
}) : (Ga.registerCommandAndKeybindingRule({
  id: xWn.ID,
  weight: 200,
  primary: dt.CtrlCmd | Xe.KeyO,
  when: fer,
  metadata: {
    description: xWn.LABEL,
    args: []
  },
  handler: xWn.handler()
}), Ga.registerCommandAndKeybindingRule({
  id: RWn.ID,
  weight: 200,
  primary: Xl(wf, dt.CtrlCmd | Xe.KeyO),
  mac: {
    primary: Xl(ag, dt.CtrlCmd | Xe.KeyO)
  },
  when: fer,
  metadata: {
    description: RWn.LABEL,
    args: []
  },
  handler: RWn.handler()
})), Ga.registerCommandAndKeybindingRule({
  id: AWn.ID,
  weight: 200,
  primary: dt.CtrlCmd | dt.Shift | Xe.KeyS,
  when: fer,
  metadata: {
    description: AWn.LABEL,
    args: []
  },
  handler: AWn.handler()
}), E(), Lt(), F9e(), fo(), Xn(), Ri(), Yi(), Ve(), bi(), E();
var jmu = "agentHostUpdaterRelay";
If(), sa(), jp(), wr(), er(), fs(), _d(), rb(), By(), n5(), ds(), Xi(), F$(), FA();
var Xqx = "anysphere.remote-ssh",
  Qqx = "glass.remoteSshExtensionInstalledByDefault",
  Zqx = "anysphere.remote-wsl",
  Jqx = "glass.remoteWslExtensionInstalledByDefault",
  ezx = "anysphere.remote-containers",
  tzx = "glass.remoteContainersExtensionInstalledByDefault",
  xLt = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.environmentService = t, this.workspaceContextService = e, this.fileService = n, this.dialogService = i, this.storageService = r, this.didWarnThisSession = !1, this.checkScheduler = this._register(new Wu(() => void this.checkAndWarn(), 500)), s.when(3).then(() => this.checkScheduler.schedule()), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => this.checkScheduler.schedule())), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => this.checkScheduler.schedule()));
    }
    isWslRemote(t) {
      return !!t && (t.startsWith("wsl+") || t.includes("@wsl+"));
    }
    isMntPath(t) {
      return t === "/mnt" || t.startsWith("/mnt/");
    }
    async checkAndWarn() {
      if (this.didWarnThisSession || this.storageService.getBoolean(xLt.DISABLE_STORAGE_KEY, -1, !1)) return;
      const t = this.environmentService.remoteAuthority;
      if (!this.isWslRemote(t)) return;
      const e = this.workspaceContextService.getWorkspace().folders;
      if (e.length) for (const n of e) {
        const i = n.uri;
        if (i.scheme !== Mt.vscodeRemote || t && i.authority !== t) continue;
        let r = i;
        try {
          r = await this.fileService.realpath(i);
        } catch {}
        if (this.isMntPath(r.path)) {
          this.didWarnThisSession = !0, await this.showWarning(r.path);
          return;
        }
      }
    }
    async showWarning(t) {
      try {
        const {
          checkboxChecked: e
        } = await this.dialogService.prompt({
          type: Wa.Warning,
          message: D(9059, null),
          detail: D(9060, null, t),
          checkbox: {
            label: D(9061, null)
          },
          buttons: [{
            label: D(9062, null),
            run: () => {}
          }]
        });
        e && this.storageService.store(xLt.DISABLE_STORAGE_KEY, !0, -1, 1);
      } catch {}
    }
  };
xLt.ID = "workbench.contrib.wslMntWorkspaceWarning", xLt.DISABLE_STORAGE_KEY = "remote.wslMntWorkspaceWarning.disable", xLt = Ae([F(0, wb), F(1, kr), F(2, Vr), F(3, ud), F(4, yi), F(5, Cp)], xLt);
var SNe = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.environmentService = t, this.workspaceContextService = e, this.dialogService = n, this.storageService = i, this.extensionManagementService = r, this.commandService = s, this.didWarnThisSession = !1, this.checkScheduler = this._register(new Wu(() => void this.checkAndWarn(), 500)), o.when(3).then(() => this.checkScheduler.schedule()), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => this.checkScheduler.schedule())), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => this.checkScheduler.schedule()));
  }
  isWslNetworkPath(t) {
    const e = t.toLowerCase().replace(/\//g, "\\");
    return e.startsWith("\\\\wsl$\\") || e.startsWith("\\\\wsl.localhost\\");
  }
  async isWslExtensionInstalled() {
    return (await this.extensionManagementService.getInstalled()).some(e => e.identifier.id.toLowerCase() === SNe.WSL_EXTENSION_ID.toLowerCase());
  }
  async checkAndWarn() {
    if (this.didWarnThisSession || this.storageService.getBoolean(SNe.DISABLE_STORAGE_KEY, -1, !1) || this.environmentService.remoteAuthority) return;
    const e = this.workspaceContextService.getWorkspace().folders;
    if (e.length) for (const n of e) {
      const i = n.uri;
      if (i.scheme === Mt.file && this.isWslNetworkPath(i.fsPath)) if (await this.isWslExtensionInstalled()) {
        this.didWarnThisSession = !0, await this.showWarningWithExtensionInstalled(i.fsPath);
        return;
      } else {
        this.didWarnThisSession = !0, await this.showWarning(i.fsPath);
        return;
      }
    }
  }
  async showWarning(t) {
    try {
      const {
        checkboxChecked: e,
        result: n
      } = await this.dialogService.prompt({
        type: Wa.Warning,
        message: D(9063, null),
        detail: D(9064, null, t),
        checkbox: {
          label: D(9065, null)
        },
        buttons: [{
          label: D(9066, null),
          run: () => "install"
        }, {
          label: D(9067, null),
          run: () => "ok"
        }]
      });
      n === "install" && this.commandService.executeCommand(E3i, SNe.WSL_EXTENSION_ID), e && this.storageService.store(SNe.DISABLE_STORAGE_KEY, !0, -1, 1);
    } catch {}
  }
  async showWarningWithExtensionInstalled(t) {
    try {
      const {
        checkboxChecked: e
      } = await this.dialogService.prompt({
        type: Wa.Warning,
        message: D(9068, null),
        detail: D(9069, null, t),
        checkbox: {
          label: D(9070, null)
        },
        buttons: [{
          label: D(9071, null),
          run: () => {}
        }]
      });
      e && this.storageService.store(SNe.DISABLE_STORAGE_KEY, !0, -1, 1);
    } catch {}
  }
};
SNe.ID = "workbench.contrib.windowsWslPathWarning", SNe.DISABLE_STORAGE_KEY = "remote.windowsWslPathWarning.disable", SNe.WSL_EXTENSION_ID = "anysphere.remote-wsl", SNe = Ae([F(0, wb), F(1, kr), F(2, ud), F(3, yi), F(4, NG), F(5, sr), F(6, Cp)], SNe);
var wtr = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.environmentService = t, this.storageService = e, this.extensionManagementService = n, this.extensionGalleryService = i, this.logService = r, this.shouldUpdateInstalledExtension = !1, queueMicrotask(() => void this.installIfNeeded());
  }
  async installIfNeeded() {
    !this.environmentService.isGlass || this.environmentService.glassWorkspaceRole !== "rootWorkspace" || this.environmentService.remoteAuthority || (await this.shouldInstall()) && (await this.installExtensionIfNeeded());
  }
  async installExtensionIfNeeded() {
    if (!(this.storageService.getBoolean(this.storageKey, -1, !1) && !this.shouldUpdateInstalledExtension)) try {
      const e = (await this.extensionManagementService.getInstalled()).find(s => Yc(s.identifier, {
        id: this.extensionId
      }));
      if (e && !this.shouldUpdateInstalledExtension) {
        this.storeInstallComplete();
        return;
      }
      const n = await this.extensionManagementService.getTargetPlatform(),
        [i] = await this.extensionGalleryService.getExtensions([{
          id: this.extensionId
        }], {
          compatible: !0,
          targetPlatform: n
        }, Qs.None);
      if (!i) {
        this.logService.warn(`Skipping Glass remote resolver auto-install because '${this.extensionId}' was not found in the gallery`);
        return;
      }
      const r = eQt(i.version);
      if (!r) {
        this.logService.warn(`Skipping Glass remote resolver auto-install because '${this.extensionId}' has a non-semver gallery version '${i.version}'`);
        return;
      }
      if (e) {
        const s = eQt(e.manifest.version);
        if (s && !tQt(r, s)) {
          this.storeInstallComplete();
          return;
        }
        s || this.logService.warn(`Updating '${this.extensionId}' for Glass because the installed version '${e.manifest.version}' is not semver-compatible`), this.logService.info(`Updating '${this.extensionId}' for Glass from ${e.manifest.version} to ${r}`), await this.extensionManagementService.updateFromGallery(i, e, {
          donotIncludePackAndDependencies: !0,
          operation: 3,
          pinned: !1,
          context: {
            [i4e]: !0
          }
        }), this.storeInstallComplete(), this.logService.info(`Updated '${this.extensionId}' for Glass to ${r}`);
        return;
      }
      this.logService.info(`Installing '${this.extensionId}' by default for Glass`), await this.extensionManagementService.installFromGallery(i, {
        isApplicationScoped: !0,
        donotIncludePackAndDependencies: !0,
        context: {
          [i4e]: !0
        }
      }), this.storeInstallComplete(), this.logService.info(`Installed '${this.extensionId}' by default for Glass`);
    } catch (t) {
      this.logService.error(`Failed to auto-install '${this.extensionId}' for Glass`, t);
    }
  }
  storeInstallComplete() {
    this.storageService.store(this.storageKey, !0, -1, 1);
  }
};
wtr = Ae([F(0, wb), F(1, yi), F(2, NG), F(3, $D), F(4, Ni)], wtr);
var $mu = class extends wtr {
  constructor() {
    super(...arguments), this.extensionId = Xqx, this.storageKey = Qqx, this.shouldUpdateInstalledExtension = !0;
  }
  async shouldInstall() {
    return !0;
  }
};
$mu.ID = "workbench.contrib.glassRemoteSshAutoInstaller";
var Ctr = class extends wtr {
  constructor(t, e, n, i, r, s) {
    super(t, e, n, i, r), this.nativeHostService = s, this.extensionId = Zqx, this.storageKey = Jqx, this.shouldUpdateInstalledExtension = !0;
  }
  async shouldInstall() {
    if (!La) return !1;
    try {
      return await this.nativeHostService.hasWSLFeatureInstalled();
    } catch (t) {
      return this.logService.warn("Failed to detect WSL feature state before Glass WSL auto-install", t), !1;
    }
  }
};
Ctr.ID = "workbench.contrib.glassRemoteWslAutoInstaller", Ctr = Ae([F(0, wb), F(1, yi), F(2, NG), F(3, $D), F(4, Ni), F(5, Ah)], Ctr);
var Ttr = class extends wtr {
  constructor(t, e, n, i, r, s) {
    super(t, e, n, i, r), this.nativeHostService = s, this.extensionId = ezx, this.storageKey = tzx, this.shouldUpdateInstalledExtension = !0;
  }
  async shouldInstall() {
    try {
      return await this.nativeHostService.hasDockerInstalled();
    } catch (t) {
      return this.logService.warn("Failed to detect Docker before Glass Dev Containers auto-install", t), !1;
    }
  }
};
Ttr.ID = "workbench.contrib.glassRemoteDevContainersAutoInstaller", Ttr = Ae([F(0, wb), F(1, yi), F(2, NG), F(3, $D), F(4, Ni), F(5, Ah)], Ttr);
var Hmu = class extends at {
  constructor(t, e, n, i) {
    super();
    const r = t.getConnection();
    if (!r) return;
    const s = e.getChannel(jmu),
      o = a => i.warn(`[AgentHostUpdater] the remote does not get this client's agent host updates: ${sg(a)}`);
    s.call("source").then(a => {
      if (a === void 0 || this._store.isDisposed) return;
      r.registerChannel(jmu, {
        listen(c, u) {
          throw new Error(`Invalid listen: ${u}`);
        },
        async call(c, u, d, h) {
          switch (u) {
            case "fetch":
              return s.call(u, d, h);
            case "outcome":
              n.incrementMainMetric("agent_host.updater.outcome", {
                ...d,
                remote: "true"
              });
              return;
            case "retry":
              n.incrementMainMetric("agent_host.updater.retry", {
                ...d,
                remote: "true"
              });
              return;
            case "signature":
              n.incrementMainMetric("agent_host.updater.signature", {
                ...d,
                remote: "true"
              });
              return;
            case "heartbeat":
              n.incrementMainMetric("agent_host.updater.heartbeat", {
                ...d,
                remote: "true"
              });
              return;
            case "sidecar":
              n.incrementMainMetric("agent_host.updater.sidecar", {
                ...d,
                remote: "true"
              });
              return;
            case "applyDelay":
              {
                const [p, f] = d;
                n.distributionMainMetric("agent_host.updater.apply_delay_ms", p, {
                  ...f,
                  remote: "true"
                });
                return;
              }
            case "stage":
              {
                const [p, f] = d;
                n.distributionMainMetric("agent_host.updater.stage_ms", p, {
                  ...f,
                  remote: "true"
                });
                return;
              }
          }
          throw new Error(`Invalid call: ${u}`);
        }
      });
      const l = () => {
        r.withChannel(jmu, c => c.call("follow", a)).catch(o);
      };
      this._register(r.onDidStateChange(c => {
        c.type === 4 && l();
      })), l();
    }, o);
  }
};
Hmu = Ae([F(0, Fh), F(1, GQe), F(2, O1e), F(3, Ni)], Hmu), Wo(void 0, Hmu, Ho.AfterRestored), Wo($mu.ID, $mu, Ho.AfterRestored), Wo(Ctr.ID, Ctr, Ho.AfterRestored), Wo(Ttr.ID, Ttr, Ho.AfterRestored), La && Wo(SNe.ID, SNe, Ho.BlockRestore), Wo(xLt.ID, xLt, Ho.BlockRestore), E(), qt(), Ve(), Ns(), FTt(), sa(), E(), qt(), Ve();
function nzx(t, e, n) {
  const i = new Pt(),
    r = i.add(new ei());
  return i.add(t.onDidSuspendOS(() => {
    r.clear(), n.suspended();
  })), i.add(t.onDidResumeOS(() => {
    if (e.isOnline()) {
      r.clear(), n.resumed();
      return;
    }
    n.suspended(), r.value = sn.once(e.onDidComeOnline)(() => {
      r.clear(), n.resumed();
    });
  })), i;
}
var Etr = class extends at {
  constructor(t) {
    super(), this._register(nzx(t, {
      isOnline: () => Ut.navigator.onLine,
      onDidComeOnline: sn.fromDOMEventEmitter(Ut, "online")
    }, {
      suspended: () => hV.notifySystemSuspended(),
      resumed: () => hV.notifySystemResumed()
    }));
  }
};
Etr.ID = "workbench.contrib.remoteSystemPower", Etr = Ae([F(0, Ah)], Etr), Wo(Etr.ID, Etr, Ho.WindowEventually, {
  skipIdleQueue: !0
}), E(), Un(), To(), UC(), sa(), wR(), E(), Sn(), fs(), E(), Yi(), Lt(), hb(), AM(), jG(), CV();
var doy = !1;
function izx() {
  doy || (doy = !0, k_({
    id: "workbench.action.terminal.newLocal",
    title: xt(10650, "Create New Integrated Terminal (Local)"),
    run: async (t, e) => {
      const n = e.get(hI),
        i = e.get(EF),
        r = e.get(Mke);
      let s;
      try {
        const a = n.getLastActiveWorkspaceRoot(Mt.vscodeRemote);
        if (a) {
          const l = await i.getCanonicalURI(a);
          l.scheme === Mt.file && (s = l);
        }
      } catch {}
      s || (s = r.userHome);
      const o = await t.service.createTerminal({
        cwd: s
      });
      return o ? (t.service.setActiveInstance(o), t.groupService.showPanel(!0)) : Promise.resolve(void 0);
    }
  }));
}
If(), Ve(), xv(), qn();
var mro = new Set(),
  hoy = !1;
function rzx() {
  hoy || (hoy = !0, Cm.on("vscode:openFiles", (t, e) => {
    for (const n of mro) if (mro.size === 1 || n.terminalService.activeInstance?.hasFocus) {
      n.handleOpenFilesRequest(e);
      return;
    }
  }));
}
var Wmu = class extends at {
  constructor(t, e, n, i) {
    super(), this._fileService = t, this._terminalService = e;
    const r = {
      terminalService: e,
      handleOpenFilesRequest: o => {
        this._onOpenFileRequest(o);
      }
    };
    mro.add(r), this._register(On(() => mro.delete(r))), rzx(), this._register(i.onDidResumeOS(() => this._onOsResume())), this._terminalService.setNativeDelegate({
      getWindowCount: () => i.getWindowCount()
    });
    const s = n.getConnection();
    s && s.remoteAuthority && izx();
  }
  _onOsResume() {
    for (const t of this._terminalService.instances) t.xterm?.forceRedraw();
  }
  async _onOpenFileRequest(t) {
    if (t.termProgram === "vscode" && t.filesToWait) {
      const e = st.revive(t.filesToWait.waitMarkerFileUri);
      await this._whenFileDeleted(e), this._terminalService.activeInstance?.focus();
    }
  }
  _whenFileDeleted(t) {
    return new Promise(e => {
      let n = !1;
      const i = ont(al(), async () => {
        if (!n) {
          n = !0;
          const r = await this._fileService.exists(t);
          n = !1, r || (i.dispose(), e(void 0));
        }
      }, 1e3);
    });
  }
};
Wmu = Ae([F(0, Vr), F(1, uy), F(2, Fh), F(3, Ah)], Wmu), E(), bi(), ur(), UC(), wr(), xv(), E(), Yi(), Ri(), Gl(), vs(), v_(), uM(), na(), Sn(), sp(), dbs(), Ve();
var poy = "Generated",
  moy = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this._context = t, this._configurationService = e, this._configurationResolverService = n, this._historyService = i, this._logService = r, this._terminalProfileService = s, this._workspaceContextService = o, this._remoteAgentService = a, this._iconRegistry = x6e(), this._remoteAgentService.getConnection() ? this._remoteAgentService.getEnvironment().then(l => this._primaryBackendOs = l?.os || Hf) : this._primaryBackendOs = Hf, this._register(this._configurationService.onDidChangeConfiguration(l => {
        (l.affectsConfiguration("terminal.integrated.defaultProfile.windows") || l.affectsConfiguration("terminal.integrated.defaultProfile.osx") || l.affectsConfiguration("terminal.integrated.defaultProfile.linux")) && this._refreshDefaultProfileName();
      })), this._register(this._terminalProfileService.onDidChangeAvailableProfiles(() => this._refreshDefaultProfileName()));
    }
    get defaultProfileName() {
      return this._defaultProfileName;
    }
    async _refreshDefaultProfileName() {
      this._primaryBackendOs && (this._defaultProfileName = (await this.getDefaultProfile({
        remoteAuthority: this._remoteAgentService.getConnection()?.remoteAuthority,
        os: this._primaryBackendOs
      }))?.profileName);
    }
    resolveIcon(t, e) {
      if (t.icon) {
        t.icon = this._getCustomIcon(t.icon) || this.getDefaultIcon();
        return;
      }
      if (t.customPtyImplementation) {
        t.icon = this.getDefaultIcon();
        return;
      }
      if (t.executable) return;
      const n = this._getUnresolvedRealDefaultProfile(e);
      n && (t.icon = n.icon), t.icon || (t.icon = this.getDefaultIcon());
    }
    getDefaultIcon(t) {
      return this._iconRegistry.getIcon(this._configurationService.getValue("terminal.integrated.tabs.defaultIcon", {
        resource: t
      })) || yt.terminal;
    }
    async resolveShellLaunchConfig(t, e) {
      let n;
      t.executable ? n = await this._resolveProfile({
        path: t.executable,
        args: t.args,
        profileName: poy,
        isDefault: !1
      }, e) : n = await this.getDefaultProfile(e), t.executable = n.path, t.args = n.args, n.env && (t.env ? t.env = {
        ...t.env,
        ...n.env
      } : t.env = n.env);
      const i = t === void 0 || typeof t.cwd == "string" ? void 0 : t.cwd;
      t.icon = this._getCustomIcon(t.icon) || this._getCustomIcon(n.icon) || this.getDefaultIcon(i), n.overrideName && (t.name = n.profileName), t.color = t.color || n.color || this._configurationService.getValue("terminal.integrated.tabs.defaultColor", {
        resource: i
      }), t.useShellEnvironment === void 0 && (t.useShellEnvironment = this._configurationService.getValue("terminal.integrated.inheritEnv"));
    }
    async getDefaultShell(t) {
      return (await this.getDefaultProfile(t)).path;
    }
    async getDefaultShellArgs(t) {
      return (await this.getDefaultProfile(t)).args || [];
    }
    async getDefaultProfile(t) {
      return this._resolveProfile(await this._getUnresolvedDefaultProfile(t), t);
    }
    getEnvironment(t) {
      return this._context.getEnvironment(t);
    }
    _getCustomIcon(t) {
      if (t) {
        if (typeof t == "string") return ni.fromId(t);
        if (ni.isThemeIcon(t)) return t;
        if (st.isUri(t) || lct(t)) return st.revive(t);
        if (typeof t == "object" && "light" in t && "dark" in t) {
          const e = t;
          if ((st.isUri(e.light) || lct(e.light)) && (st.isUri(e.dark) || lct(e.dark))) return {
            light: st.revive(e.light),
            dark: st.revive(e.dark)
          };
        }
      }
    }
    async _getUnresolvedDefaultProfile(t) {
      if (t.allowAutomationShell) {
        const n = this._getUnresolvedAutomationShellProfile(t);
        if (n) return n;
      }
      await this._terminalProfileService.profilesReady;
      const e = this._getUnresolvedRealDefaultProfile(t.os);
      return e ? this._setIconForAutomation(t, e) : this._setIconForAutomation(t, await this._getUnresolvedFallbackDefaultProfile(t));
    }
    _setIconForAutomation(t, e) {
      if (t.allowAutomationShell) {
        const n = Zh(e);
        return n.icon = yt.tools, n;
      }
      return e;
    }
    _getUnresolvedRealDefaultProfile(t) {
      return this._terminalProfileService.getDefaultProfile(t);
    }
    async _getUnresolvedFallbackDefaultProfile(t) {
      const e = await this._context.getDefaultSystemShell(t.remoteAuthority, t.os);
      if (t.os === Hf) {
        let r = this._terminalProfileService.availableProfiles.find(s => Y4t(s.path).name === Y4t(e).name);
        if (r) return t.allowAutomationShell && (r = Zh(r), r.icon = yt.tools), r;
      }
      let n;
      t.os === Ju.Macintosh && Y4t(e).name.match(/(zsh|bash)/) ? n = ["--login"] : n = [];
      const i = this._guessProfileIcon(e);
      return {
        profileName: poy,
        path: e,
        args: n,
        icon: i,
        isDefault: !1
      };
    }
    _getUnresolvedAutomationShellProfile(t) {
      const e = this._configurationService.getValue(`terminal.integrated.automationProfile.${this._getOsKey(t.os)}`);
      if (this._isValidAutomationProfile(e, t.os)) return e.icon = this._getCustomIcon(e.icon) || yt.tools, e;
    }
    async _resolveProfile(t, e) {
      const n = await this._context.getEnvironment(e.remoteAuthority);
      if (e.os === Ju.Windows) {
        const s = !!n.hasOwnProperty("PROCESSOR_ARCHITEW6432"),
          o = n.windir;
        if (!s && o) {
          const a = MT(o, "Sysnative").replace(/\//g, "\\").toLowerCase();
          t.path && t.path.toLowerCase().indexOf(a) === 0 && (t.path = MT(o, "System32", t.path.substr(a.length + 1)));
        }
        t.path && (t.path = t.path.replace(/\//g, "\\"));
      }
      const i = this._historyService.getLastActiveWorkspaceRoot(e.remoteAuthority ? Mt.vscodeRemote : Mt.file),
        r = i ? this._workspaceContextService.getWorkspaceFolder(i) ?? void 0 : void 0;
      return t.path = await this._resolveVariables(t.path, n, r), t.args && (typeof t.args == "string" ? t.args = await this._resolveVariables(t.args, n, r) : t.args = await Promise.all(t.args.map(s => this._resolveVariables(s, n, r)))), t;
    }
    async _resolveVariables(t, e, n) {
      try {
        t = await this._configurationResolverService.resolveWithEnvironment(e, n, t);
      } catch (i) {
        this._logService.error("Could not resolve shell", i);
      }
      return t;
    }
    _getOsKey(t) {
      switch (t) {
        case Ju.Linux:
          return "linux";
        case Ju.Macintosh:
          return "osx";
        case Ju.Windows:
          return "windows";
      }
    }
    _guessProfileIcon(t) {
      switch (Y4t(t).name) {
        case "bash":
          return yt.terminalBash;
        case "pwsh":
        case "powershell":
          return yt.terminalPowershell;
        case "tmux":
          return yt.terminalTmux;
        case "cmd":
          return yt.terminalCmd;
        default:
          return;
      }
    }
    _isValidAutomationProfile(t, e) {
      return t == null || typeof t != "object" ? !1 : "path" in t && typeof t.path == "string";
    }
  };
Ae([CZ(200)], moy.prototype, "_refreshDefaultProfileName", null), wR(), wle(), CV(), If();
var Gmu = class extends moy {
  constructor(t, e, n, i, r, s, o, a) {
    super({
      getDefaultSystemShell: async (l, c) => {
        const u = await a.getBackend(l);
        if (!u) throw new uD(`Cannot get default system shell when there is no backend for remote authority '${l}'`);
        return u.getDefaultSystemShell(c);
      },
      getEnvironment: async l => {
        const c = await a.getBackend(l);
        if (!c) throw new uD(`Cannot get environment when there is no backend for remote authority '${l}'`);
        return c.getEnvironment();
      }
    }, e, t, n, i, s, r, o);
  }
};
Gmu = Ae([F(0, rme), F(1, fi), F(2, hI), F(3, K4), F(4, kr), F(5, mVe), F(6, Fh), F(7, xJ)], Gmu), E(), qt(), Ri(), ur(), kt(), Xf(), To(), er(), UC(), wr(), xv(), wR(), E();
var foy = class extends aLb {
  constructor(t, e, n) {
    super(t, e), this._proxy = n;
  }
  start() {
    return this._proxy.start(this.id);
  }
  detach(t) {
    return this._proxy.detachFromProcess(this.id, t);
  }
  shutdown(t) {
    this._proxy.shutdown(this.id, t);
  }
  async processBinary(t) {
    if (!this._inReplay) return this._proxy.processBinary(this.id, t);
  }
  input(t) {
    this._inReplay || this._proxy.input(this.id, t);
  }
  sendSignal(t) {
    this._inReplay || this._proxy.sendSignal(this.id, t);
  }
  resize(t, e) {
    this._inReplay || this._lastDimensions.cols === t && this._lastDimensions.rows === e || (this._lastDimensions.cols = t, this._lastDimensions.rows = e, this._proxy.resize(this.id, t, e));
  }
  async clearBuffer() {
    this._proxy.clearBuffer?.(this.id);
  }
  freePortKillProcess(t) {
    if (!this._proxy.freePortKillProcess) throw new Error("freePortKillProcess does not exist on the local pty service");
    return this._proxy.freePortKillProcess(t);
  }
  async refreshProperty(t) {
    return this._proxy.refreshProperty(this.id, t);
  }
  async updateProperty(t, e) {
    return this._proxy.updateProperty(this.id, t, e);
  }
  acknowledgeDataEvent(t) {
    this._inReplay || this._proxy.acknowledgeDataEvent(this.id, t);
  }
  setUnicodeVersion(t) {
    return this._proxy.setUnicodeVersion(this.id, t);
  }
  handleOrphanQuestion() {
    this._proxy.orphanQuestionReply(this.id);
  }
};
wle(), pIt(), CV(), oys(), au(), ADi(), jD(), uP(), jp(), rNn(), Xn(), fL(), uM(), GN(), If(), IDi(), Ve(), wSI(t => t.createInstance(JWn));
var Itr = class extends at {
  constructor(t, e) {
    super();
    const n = t.createInstance(JWn);
    this._register(Ui.as(xIt.Backend).registerTerminalBackend(n)), e.didRegisterBackend(n);
  }
};
Itr.ID = "workbench.contrib.localTerminalBackend", Itr = Ae([F(0, _n), F(1, xJ)], Itr);