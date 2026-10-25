var Amu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(), this._extensionService = t, this._editorService = e, this._instantiationService = n, this._nativeHostService = i, this._dialogService = r, this._commandService = s, this._quickInputService = o, this._statusbarService = a, this._productService = l, this._notificationService = c, this._environmentService = u, this._remoteAgentService = d, this._onDidChangeState = this._register(new Ze()), this.onDidChangeState = this._onDidChangeState.event, this._onDidChangeLastProfile = this._register(new Ze()), this.onDidChangeLastProfile = this._onDidChangeLastProfile.event, this._unresponsiveProfiles = new D4(), this._state = $7.None, this.profilingStatusBarIndicatorLabelUpdater = this._register(new ei()), this.profilingMaxDurationTimeout = this._register(new ei()), this._profileStatusTarget = D(6864, null), this._profile = null, this._profileSession = null, this._setState($7.None), us.registerCommand("workbench.action.extensionHostProfiler.stop", () => {
      this.stopProfiling(), this._editorService.openEditor(gXi.instance, {
        pinned: !0
      });
    }), us.registerCommand("workbench.action.extensionHostProfiler.stopAndSave", async () => {
      await this.stopProfilingAndSave();
    });
  }
  get state() {
    return this._state;
  }
  get lastProfile() {
    return this._profile;
  }
  _setState(t) {
    this._state !== t && (this._state = t, this._state === $7.Running ? this.updateProfilingStatusBarIndicator(!0) : (this.profilingMaxDurationTimeout.clear(), this.updateProfilingStatusBarIndicator(!1)), this._onDidChangeState.fire(void 0));
  }
  updateProfilingStatusBarIndicator(t) {
    if (this.profilingStatusBarIndicatorLabelUpdater.clear(), t) {
      const e = this._profileStatusTarget,
        n = {
          name: D(6865, null),
          text: D(6866, null, e),
          showProgress: !0,
          ariaLabel: D(6867, null, e),
          tooltip: D(6868, null),
          command: "workbench.action.extensionHostProfiler.stop"
        },
        i = Date.now(),
        r = ont(Ut, () => {
          this.profilingStatusBarIndicator?.update({
            ...n,
            text: D(6869, null, e, Math.round((new Date().getTime() - i) / 1e3))
          });
        }, 1e3);
      this.profilingStatusBarIndicatorLabelUpdater.value = r, this.profilingStatusBarIndicator ? this.profilingStatusBarIndicator.update(n) : this.profilingStatusBarIndicator = this._statusbarService.addEntry(n, "status.profiler", 1);
    } else this.profilingStatusBarIndicator && (this.profilingStatusBarIndicator.dispose(), this.profilingStatusBarIndicator = void 0);
  }
  async startProfiling(t = "cpu") {
    if (this._state !== $7.None) return !1;
    const [e, n] = await Promise.all([this._extensionService.getExtensionHostsInfo(1, !0), this._extensionService.getExtensionHostsInfo(3, !0)]),
      i = [...e.map(s => this._toQuickPickItem(s)), ...n.map(s => this._toQuickPickItem(s))];
    if (i.length === 0) return (await this._dialogService.confirm({
      type: "info",
      message: D(6870, null),
      detail: D(6871, null, this._productService.nameLong),
      primaryButton: D(6872, null)
    })).confirmed && this._nativeHostService.relaunch({
      addArgs: [`--inspect-extensions=${pWn()}`]
    }), !1;
    const r = await this._quickInputService.pick(i, {
      placeHolder: D(6873, null),
      matchOnDetail: !0
    });
    return r ? await this._startProfilingHostInfo(r.hostInfo, t) : !1;
  }
  async startCurrentWorkspaceProfiling(t = "cpu") {
    if (this._state !== $7.None) return !1;
    const e = this._environmentService.remoteAuthority ? 3 : 1,
      n = await this._extensionService.getExtensionHostsInfo(e, !0);
    if (n.length === 0) return await this._confirmRestartForCurrentWorkspaceProfiling(e);
    const i = this._pickCurrentWorkspaceHostInfo(n);
    return i || console.warn("[ExtensionHostProfileService] Could not uniquely identify current workspace extension host. Falling back to the first available host."), await this._startProfilingHostInfo(i ?? n[0], t);
  }
  async startRemoteProfiling() {
    if (this._state !== $7.None) return !1;
    const t = (await this._extensionService.getExtensionHostsInfo(3, !0)).map(n => n.inspectInfo);
    return t.length === 0 ? ((await this._dialogService.confirm({
      type: "info",
      message: D(6874, null),
      detail: D(6875, null, this._productService.nameLong),
      primaryButton: D(6876, null)
    })).confirmed && this._nativeHostService.relaunch({
      addArgs: [`--inspect-extensions=${pWn()}`]
    }), !1) : (t.length > 1 && console.warn("There are multiple remote extension hosts available for profiling. Picking the first one..."), (await this._startProfilingOnInspectInfo(t[0], "cpu")) ? (await this._showRunningNotificationWithStop(D(6877, null)), !0) : !1);
  }
  async startRemoteAgentProfiling() {
    if (this._state !== $7.None) return !1;
    if (!this._environmentService.remoteAuthority) return this._notificationService.info(D(6878, null)), !1;
    this._profileStatusTarget = D(6879, null), this._setState($7.Starting);
    let t;
    try {
      const e = await this._remoteAgentService.startRemoteAgentCpuProfile();
      if (!e) return this._notificationService.info(D(6880, null)), this._setState($7.None), !1;
      t = e.sessionId, this._profileSession = {
        stop: async () => {
          const i = await this._remoteAgentService.stopRemoteAgentCpuProfile({
            sessionId: e.sessionId
          });
          if (!i) throw new Error("Remote server CPU profile session ended without a profile.");
          return Lqx(i);
        }
      };
      const n = setTimeout(() => {
        this._notificationService.info(D(6881, null)), this.stopProfiling();
      }, e.maxDurationMs);
      return this.profilingMaxDurationTimeout.value = On(() => clearTimeout(n)), this._setState($7.Running), await this._showRunningNotificationWithStop(D(6882, null)), !0;
    } catch (e) {
      return t && (await this._remoteAgentService.stopRemoteAgentCpuProfile({
        sessionId: t
      }).catch(() => {})), this._profileSession = null, Sr(e), this._setState($7.None), !1;
    }
  }
  stopProfiling() {
    this._state !== $7.Running || !this._profileSession || (this._setState($7.Stopping), this._profileSession.stop().then(t => {
      this._setLastProfile(t), this._setState($7.None);
    }, t => {
      Sr(t), this._setState($7.None);
    }), this._profileSession = null);
  }
  async stopProfilingAndSave() {
    if (this._state !== $7.Running || !this._profileSession) return;
    const t = this._profileSession;
    this._profileSession = null, this._setState($7.Stopping);
    try {
      const e = await t.stop();
      this._setLastProfile(e), this._setState($7.None), await this._commandService.executeCommand(Emu.ID);
    } catch (e) {
      Sr(e), this._setState($7.None);
    }
  }
  _setLastProfile(t) {
    this._profile = t, this.lastProfileSavedTo = void 0, this.lastHeapProfileSavedTo = void 0, this.lastMemoryTimelineSavedTo = void 0, this.lastMemoryTraceSavedTo = void 0, this._onDidChangeLastProfile.fire(void 0);
  }
  getUnresponsiveProfile(t) {
    return this._unresponsiveProfiles.get(t);
  }
  setUnresponsiveProfile(t, e) {
    this._unresponsiveProfiles.set(t, e), this._setLastProfile(e);
  }
  _toQuickPickItem(t) {
    const e = t.inspectInfo,
      n = t.isRemote ? D(6883, null) : D(6884, null),
      i = t.extHostPid ?? D(6885, null),
      r = this._getHostDescription(t),
      s = this._getLocalHostRole(t);
    return {
      label: t.isRemote ? n : s ? `${n}: ${s}` : n,
      description: r,
      detail: `${n} (PID: ${i}) - ${e.host}:${e.port}`,
      hostInfo: t
    };
  }
  _getLocalHostRole(t) {
    return t.role;
  }
  _getHostDescription(t) {
    const e = t.extensions.filter(n => !n.isBuiltin);
    if (e.length > 0) {
      const n = e.map(r => r.name || r.id).slice(0, 3),
        i = e.length - n.length;
      return i > 0 ? D(6886, null, n.join(", "), i) : D(6887, null, n.join(", "));
    }
    if (t.extensions.length > 0) {
      const n = t.extensions.map(r => r.name || r.id).slice(0, 3),
        i = t.extensions.length - n.length;
      return i > 0 ? D(6888, null, n.join(", "), i) : D(6889, null, n.join(", "));
    }
    return D(6890, null);
  }
  _pickCurrentWorkspaceHostInfo(t) {
    const e = t.find(i => i.role === "user");
    if (e) return e;
    const n = t.find(i => i.role === void 0);
    if (n) return n;
    if (t.length === 1) return t[0];
  }
  async _confirmRestartForCurrentWorkspaceProfiling(t) {
    const e = D(t === 3 ? 6891 : 6892, null);
    return (await this._dialogService.confirm({
      type: "info",
      message: D(6893, null),
      detail: D(6894, null, e, this._productService.nameLong),
      primaryButton: D(6895, null)
    })).confirmed && this._nativeHostService.relaunch({
      addArgs: [`--inspect-extensions=${pWn()}`]
    }), !1;
  }
  async _startProfilingHostInfo(t, e) {
    if (!(await this._startProfilingOnInspectInfo(t.inspectInfo, e))) return !1;
    const i = this._getRunningMessage(t.isRemote, e);
    return await this._showRunningNotificationWithStop(i), !0;
  }
  async _startProfilingOnInspectInfo(t, e) {
    this._profileStatusTarget = D(6896, null), this._setState($7.Starting);
    try {
      return this._profileSession = await this._instantiationService.createInstance(xmu, t.host, t.port, e).start(), this._setState($7.Running), !0;
    } catch (n) {
      return Sr(n), this._setState($7.None), !1;
    }
  }
  _getRunningMessage(t, e) {
    return D(e === "heap" ? t ? 6897 : 6898 : t ? 6899 : 6900, null);
  }
  async _showRunningNotificationWithStop(t) {
    const e = {
        id: "stopExtensionHostProfiler",
        label: "Stop",
        tooltip: "Stop",
        enabled: !0,
        class: "codicon codicon-stop",
        run: async () => {
          e.enabled = !1, await this.stopProfilingAndSave(), n.close();
        }
      },
      n = await this._notificationService.notify({
        severity: ii.Info,
        message: t,
        progress: {
          infinite: !0
        },
        actions: {
          primary: [e]
        }
      });
  }
};
Amu = Ae([F(0, nd), F(1, mr), F(2, _n), F(3, Ah), F(4, ud), F(5, sr), F(6, Pl), F(7, zD), F(8, _c), F(9, $r), F(10, cs), F(11, Fh)], Amu);
function Lqx(t) {
  const e = t.timeDeltas?.reduce((r, s) => r + s, 0) ?? Math.max(0, t.endTime - t.startTime),
    n = e > 0 ? ["remoteServer"] : [],
    i = e > 0 ? [e] : [];
  return {
    kind: "cpu",
    startTime: t.startTime,
    endTime: t.endTime,
    deltas: i,
    ids: n,
    data: t,
    getAggregatedTimes: () => {
      const r = new Map();
      for (let s = 0; s < n.length; s++) r.set(n[s], i[s]);
      return r;
    }
  };
}
E(), Lt(), fs(), Sn(), Yi(), ss(), By(), Wm();
var Oqx = class extends ln {
    constructor() {
      super({
        id: "workbench.extensions.action.openExtensionsFolder",
        title: xt(6902, "Open Extensions Folder"),
        category: Qsf,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Ah),
        n = t.get(Vr),
        i = t.get(wb),
        r = st.file(i.extensionsPath),
        s = await n.resolve(r);
      let o;
      if (s.children && s.children.length > 0 ? o = s.children[0].resource : o = r, o.scheme === Mt.file) return e.showItemInFolder(o.fsPath);
    }
  },
  Fqx = class extends ln {
    constructor() {
      super({
        id: "_workbench.extensions.action.cleanUpExtensionsFolder",
        title: xt(6903, "Cleanup Extensions Folder"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      return t.get(hL).cleanUp();
    }
  };
E(), fo(), ur(), By(), n5(), Xi(), FA(), If(), F$();
var Rmu = class {
  constructor(t, e, n, i, r, s, o) {
    this.remoteAgentService = t, this.remoteExtensionsScannerService = e, this.extensionGalleryService = n, this.extensionManagementServerService = i, this.extensionsWorkbenchService = r, this.logService = s, this.configurationService = o, this.installExtensionsIfInstalledLocallyInRemote(), this.installFailedRemoteExtensions();
  }
  async installExtensionsIfInstalledLocallyInRemote() {
    if (!this.remoteAgentService.getConnection()) return;
    if (!this.extensionManagementServerService.remoteExtensionManagementServer) {
      this.logService.error("No remote extension management server available");
      return;
    }
    if (!this.extensionManagementServerService.localExtensionManagementServer) {
      this.logService.error("No local extension management server available");
      return;
    }
    const t = this.configurationService.getValue(a6b);
    if (!t?.length) return;
    const e = await this.extensionsWorkbenchService.queryLocal(this.extensionManagementServerService.localExtensionManagementServer),
      n = await this.extensionsWorkbenchService.queryLocal(this.extensionManagementServerService.remoteExtensionManagementServer),
      i = e.filter(r => t.some(s => Yc(r.identifier, {
        id: s
      }))).filter(r => !n.some(s => Yc(s.identifier, r.identifier)));
    i.length && (await Promise.allSettled(i.map(r => {
      this.extensionsWorkbenchService.installInServer(r, this.extensionManagementServerService.remoteExtensionManagementServer, {
        donotIncludePackAndDependencies: !0
      });
    })));
  }
  async installFailedRemoteExtensions() {
    if (!this.remoteAgentService.getConnection()) return;
    const {
      failed: t
    } = await this.remoteExtensionsScannerService.whenExtensionsReady();
    if (t.length === 0) {
      this.logService.trace("No extensions relayed from server");
      return;
    }
    if (!this.extensionManagementServerService.remoteExtensionManagementServer) {
      this.logService.error("No remote extension management server available");
      return;
    }
    this.logService.info(`Installing '${t.length}' extensions relayed from server`);
    const e = await this.extensionGalleryService.getExtensions(t.map(({
        id: i
      }) => ({
        id: i
      })), Qs.None),
      n = [];
    for (const {
      id: i,
      installOptions: r
    } of t) {
      const s = e.find(o => Yc(o.identifier, {
        id: i
      }));
      s ? n.push({
        extension: s,
        options: {
          ...r,
          downloadExtensionsLocally: !0
        }
      }) : this.logService.warn(`Relayed failed extension '${i}' from server is not found in the gallery`);
    }
    n.length && (await Promise.allSettled(n.map(i => this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.installFromGallery(i.extension, i.options))));
  }
};
Rmu = Ae([F(0, Fh), F(1, OVi), F(2, $D), F(3, i9e), F(4, O$), F(5, Ni), F(6, fi)], Rmu), Cn(hZe, Amu, 1), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(pZe, pZe.ID, D(6901, null)), [new qp(gXi)]);
var Bqx = class {
  canSerialize(t) {
    return !0;
  }
  serialize(t) {
    return "";
  }
  deserialize(t) {
    return gXi.instance;
  }
};
Ui.as(Vv.EditorFactory).registerEditorSerializer(gXi.ID, Bqx);
var Pmu = class extends at {
  constructor(t, e) {
    super(), e.registerChannel("extensionRecommendationNotification", new bqx(t)), this._register(Ht(Oqx)), this._register(Ht(Fqx));
  }
};
Pmu = Ae([F(0, WNb), F(1, GQe)], Pmu);
var Mmu = Ui.as(gf.Workbench);
Mmu.registerWorkbenchContribution(Pmu, 3, {
  disableInGlass: !0
}), Mmu.registerWorkbenchContribution(Rmu, 3), Mmu.registerWorkbenchContribution(Imu, 3), Ht(Dqx), Ht(Nqx), Ht(Cqx), Ht(Tqx), Ht(Eqx), Ht(Iqx), Ht(xqx), Ht(Aqx), Ht(Emu), Ht(Rqx), Ht(Pqx), Ht(Mqx), E(), To(), sa(), E(), Lt(), By(), au(), Ve(), ss(), Rw(), _d(), Gs(), FA(), bd(), s2(), kt(), Wm(), Un(), Vi(), To(), sa(), er(), kc(), Sn(), ug(), A_(), ds(), ba();
var hro = Qn("ITroubleshootIssueService"),
  pro = class jgy {
    constructor(e, n) {
      this.stage = e, this.profile = n;
    }
    static fromJSON(e) {
      if (e) try {
        const n = JSON.parse(e);
        if ((n.stage === 1 || n.stage === 2) && typeof n.profile == "string") return new jgy(n.stage, n.profile);
      } catch {}
    }
  },
  ILt = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
      super(), this.userDataProfileService = t, this.userDataProfilesService = e, this.userDataProfileManagementService = n, this.userDataProfileImportExportService = i, this.dialogService = r, this.extensionBisectService = s, this.notificationService = o, this.extensionManagementService = a, this.extensionEnablementService = l, this.commandService = c, this.productService = u, this.hostService = d, this.storageService = h, this.openerService = p;
    }
    isActive() {
      return this.state !== void 0;
    }
    async start() {
      if (this.isActive()) throw new Error("invalid state");
      if (!(await this.dialogService.confirm({
        message: D(7407, null),
        detail: D(7408, null, this.productService.nameLong),
        primaryButton: D(7409, null),
        custom: !0
      })).confirmed) return;
      const e = this.userDataProfileService.currentProfile;
      await this.userDataProfileImportExportService.createTroubleshootProfile(), this.state = new pro(1, e.id), await this.resume();
    }
    async resume() {
      this.isActive() && (this.state?.stage === 1 && !this.extensionBisectService.isActive && (await this.reproduceIssueWithExtensionsDisabled()), this.state?.stage === 2 && (await this.reproduceIssueWithEmptyProfile()), await this.stop());
    }
    async stop() {
      if (!this.isActive()) return;
      this.notificationHandle && (this.notificationHandle.close(), this.notificationHandle = void 0), this.extensionBisectService.isActive && (await this.extensionBisectService.reset());
      const t = this.userDataProfilesService.profiles.find(e => e.id === this.state?.profile) ?? this.userDataProfilesService.defaultProfile;
      this.state = void 0, await this.userDataProfileManagementService.switchProfile(t);
    }
    async reproduceIssueWithExtensionsDisabled() {
      if (!(await this.extensionManagementService.getInstalled(1)).length) {
        this.state = new pro(2, this.state.profile);
        return;
      }
      const t = await this.askToReproduceIssue(D(7410, null));
      if (t === "good") {
        const e = this.userDataProfilesService.profiles.find(n => n.id === this.state.profile) ?? this.userDataProfilesService.defaultProfile;
        await this.reproduceIssueWithExtensionsBisect(e);
      }
      t === "bad" && (this.state = new pro(2, this.state.profile)), t === "stop" && (await this.stop());
    }
    async reproduceIssueWithEmptyProfile() {
      await this.userDataProfileManagementService.createAndEnterTransientProfile(), this.updateState(this.state);
      const t = await this.askToReproduceIssue(D(7411, null));
      t === "stop" && (await this.stop()), t === "good" && (await this.askToReportIssue(D(7412, null))), t === "bad" && (await this.askToReportIssue(D(7413, null, this.productService.nameLong)));
    }
    async reproduceIssueWithExtensionsBisect(t) {
      await this.userDataProfileManagementService.switchProfile(t);
      const e = (await this.extensionManagementService.getInstalled(1)).filter(n => this.extensionEnablementService.isEnabled(n));
      await this.extensionBisectService.start(e), await this.hostService.reload();
    }
    askToReproduceIssue(t) {
      return new Promise((e, n) => {
        const i = {
            label: D(7414, null),
            run: () => e("good")
          },
          r = {
            label: D(7415, null),
            run: () => e("bad")
          },
          s = {
            label: D(7416, null),
            run: () => e("stop")
          };
        this.notificationHandle = this.notificationService.prompt(ii.Info, t, [i, r, s], {
          sticky: !0,
          priority: $S.URGENT
        });
      });
    }
    async askToReportIssue(t) {
      if (this.productService.quality === "stable") {
        const e = await this.askToReproduceIssueWithInsiders();
        if (e === "good") {
          await this.dialogService.prompt({
            type: ii.Info,
            message: D(7417, null),
            detail: D(7418, null, this.productService.nameLong),
            custom: !0
          });
          return;
        }
        if (e === "stop") {
          await this.stop();
          return;
        }
      }
      await this.dialogService.prompt({
        type: ii.Info,
        message: D(7419, null),
        detail: t,
        custom: !0
      }), await this.commandService.executeCommand(Dni);
    }
    async askToReproduceIssueWithInsiders() {
      return !(await this.dialogService.confirm({
        type: "info",
        message: D(7420, null),
        primaryButton: D(7421, null, this.productService.nameLong),
        cancelButton: D(7422, null),
        detail: D(7423, null, this.productService.nameLong),
        custom: {
          disableCloseAction: !0
        }
      })).confirmed || !(await this.openerService.open(st.parse("https://aka.ms/vscode-insiders"))) ? void 0 : (await this.dialogService.prompt({
        type: "info",
        message: D(7424, null),
        buttons: [{
          label: D(7425, null),
          run: () => "good"
        }, {
          label: D(7426, null),
          run: () => "bad"
        }],
        cancelButton: {
          label: D(7427, null),
          run: () => "stop"
        },
        detail: D(7428, null, this.productService.nameLong),
        custom: {
          disableCloseAction: !0
        }
      })).result;
    }
    get state() {
      if (this._state === void 0) {
        const t = this.storageService.get(ILt.storageKey, 0);
        this._state = pro.fromJSON(t);
      }
      return this._state || void 0;
    }
    set state(t) {
      this._state = t ?? null, this.updateState(t);
    }
    updateState(t) {
      t ? this.storageService.store(ILt.storageKey, JSON.stringify(t), 0, 1) : this.storageService.remove(ILt.storageKey, 0);
    }
  };
ILt.storageKey = "issueTroubleshootState", ILt = Ae([F(0, O0), F(1, dP), F(2, _gs), F(3, bgs), F(4, ud), F(5, $3t), F(6, $r), F(7, hL), F(8, mU), F(9, sr), F(10, _c), F(11, Ec), F(12, yi), F(13, oc)], ILt);
var zan = class extends at {
  constructor(t, e, n) {
    super(), this.contextKeyService = t, this.troubleshootIssueService = e, this.updateContext(), e.isActive() && e.resume(), this._register(n.onDidChangeValue(0, ILt.storageKey, this._store)(() => {
      this.updateContext();
    }));
  }
  updateContext() {
    zan.ctxIsTroubleshootActive.bindTo(this.contextKeyService).set(this.troubleshootIssueService.isActive());
  }
};
zan.ctxIsTroubleshootActive = new pn("isIssueTroubleshootActive", !1), zan = Ae([F(0, Dr), F(1, hro), F(2, yi)], zan), Ui.as(gf.Workbench).registerWorkbenchContribution(zan, 3), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.troubleshootIssue.start",
      title: xt(7429, "Troubleshoot Issue..."),
      category: Zi.Help,
      f1: !0,
      precondition: ft.and(zan.ctxIsTroubleshootActive.negate(), XYt.isEqualTo(""), vve.negate())
    });
  }
  run(e) {
    return e.get(hro).start();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.troubleshootIssue.stop",
      title: xt(7430, "Stop Troubleshoot Issue"),
      category: Zi.Help,
      f1: !0,
      precondition: zan.ctxIsTroubleshootActive
    });
  }
  async run(t) {
    return t.get(hro).stop();
  }
}), Cn(hro, ILt, 1), E(), ba(), Ve(), ds();
var Uqx = "workbench.action.openIssueReporter",
  jqx = "vscode.openIssueReporter",
  Jsy = {
    description: "Open Cursor feedback. Prefill arguments from the legacy VS Code issue reporter are ignored.",
    args: [{
      name: "options",
      description: "Legacy issue-reporter options (ignored).",
      isOptional: !0,
      schema: {
        oneOf: [{
          type: "string",
          description: "The extension id (ignored)."
        }, {
          type: "object",
          properties: {
            extensionId: {
              type: "string"
            },
            issueTitle: {
              type: "string"
            },
            issueBody: {
              type: "string"
            }
          }
        }]
      }
    }]
  };
async function Dmu(t) {
  await t.executeCommand(Dni);
}
var $qx = class extends at {
    constructor() {
      super(), this._register(us.registerCommand({
        id: Uqx,
        handler: t => Dmu(t.get(sr)),
        metadata: Jsy
      })), this._register(us.registerCommand({
        id: jqx,
        handler: t => Dmu(t.get(sr)),
        metadata: Jsy
      })), this._register(us.registerCommand({
        id: "workbench.action.reportPerformanceIssueUsingReporter",
        handler: t => Dmu(t.get(sr))
      }));
    }
  },
  Hqx = class extends $qx {
    constructor() {
      super();
    }
  };
Ui.as(gf.Workbench).registerWorkbenchContribution(Hqx, 3), E(), Lt(), ss(), E(), kt();
var Nmu = Qn("workbenchProcessService");
ds(), Wm(), hb(), _d(), sb(), Gs(), E(), R_(), mY(), Un(), au(), Ip(), jl(), zd(), Ns();
var Lmu = class {
  constructor(t, e, n, i, r) {
    this.processMainService = t, this.themeService = e, this.environmentService = n, this.productService = i, this.workspaceCollectionService = r;
  }
  openProcessExplorer(t) {
    const e = this.themeService.getColorTheme(),
      n = t?.mode === "workspaceGroups" ? "workspaceGroups" : "default",
      i = {
        pid: this.environmentService.mainPid,
        zoomLevel: Ave(Ut),
        styles: {
          backgroundColor: J1e(e, Jk),
          color: J1e(e, bD),
          listHoverBackground: J1e(e, vnt),
          listHoverForeground: J1e(e, Wai),
          listFocusBackground: J1e(e, Nxr),
          listFocusForeground: J1e(e, Lxr),
          listFocusOutline: J1e(e, Oxr),
          listActiveSelectionBackground: J1e(e, Dve),
          listActiveSelectionForeground: J1e(e, gnt),
          listHoverOutline: J1e(e, xk),
          scrollbarShadowColor: J1e(e, oHe),
          scrollbarSliderActiveBackgroundColor: J1e(e, N7t),
          scrollbarSliderBackgroundColor: J1e(e, M7t),
          scrollbarSliderHoverBackgroundColor: J1e(e, D7t)
        },
        platform: V_t,
        applicationName: this.productService.applicationName,
        mode: n,
        workspaceContext: n === "workspaceGroups" ? {
          workspaceEntries: this.workspaceCollectionService.getDiagnostics().workspaces.map(r => ({
            workspaceId: r.workspaceId,
            displayName: r.displayName,
            remoteAuthority: r.remoteAuthority
          }))
        } : void 0
      };
    return this.processMainService.openProcessExplorer(i);
  }
};
Lmu = Ae([F(0, _Ne), F(1, Ul), F(2, wb), F(3, _c), F(4, i0)], Lmu);
function J1e(t, e) {
  const n = t.getColor(e);
  return n ? n.toString() : void 0;
}
Cn(Nmu, Lmu, 1), E(), f9(_Ne, "process");
var eoy = class $gy extends ln {
  constructor() {
    super({
      id: $gy.ID,
      title: xt(7442, "Open Process Explorer"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    return e.get(Nmu).openProcessExplorer();
  }
};
eoy.ID = "workbench.action.openProcessExplorer";
var toy = eoy;
Ht(toy);
var noy = class Hgy extends ln {
  constructor() {
    super({
      id: Hgy.ID,
      title: xt(7443, "Open Workspace Process Explorer"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    return e.get(Nmu).openProcessExplorer({
      mode: "workspaceGroups"
    });
  }
};
noy.ID = "workbench.action.openGlassProcessExplorer";
var Wqx = noy;
Ht(Wqx), Gi.appendMenuItem(Nt.MenubarHelpMenu, {
  group: "5_tools",
  command: {
    id: toy.ID,
    title: D(7431, null)
  },
  order: 2
});
var ioy = class Wgy extends ln {
  constructor() {
    super({
      id: Wgy.ID,
      title: xt(7444, "Start Electron Trace"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get($r),
      i = e.get(_Ne),
      r = e.get(HS),
      s = async () => {
        await r.withProgress({
          location: 20,
          title: D(7432, null),
          cancellable: !1,
          detail: D(7433, null)
        }, () => i.cursorStopProfiler());
      };
    if (await i.cursorIsProfilerRunning()) {
      await s();
      return;
    }
    await i.cursorStartProfilerCPU();
    const o = {
        id: "stopCPUProfiler",
        label: "Stop",
        tooltip: "Stop",
        enabled: !0,
        class: "codicon codicon-stop",
        run: async () => {
          o.enabled = !1, await s(), a.close();
        }
      },
      a = await n.notify({
        severity: ii.Info,
        message: "Electron Trace is running",
        progress: {
          infinite: !0
        },
        actions: {
          primary: [o]
        }
      });
  }
};
ioy.ID = "workbench.action.toggleCPUProfiler";
var Gqx = ioy;
Ht(Gqx);
var roy = class Ggy extends ln {
  constructor() {
    super({
      id: Ggy.ID,
      title: xt(7445, "Start Memory Profiler"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get($r),
      i = e.get(_Ne),
      r = e.get(HS),
      s = async () => {
        await r.withProgress({
          location: 20,
          title: D(7434, null),
          cancellable: !1,
          detail: D(7435, null)
        }, () => i.cursorStopProfiler());
      };
    if (await i.cursorIsProfilerRunning()) {
      await s();
      return;
    }
    await i.cursorStartProfilerMemory();
    const o = {
        id: "stopMemoryProfiler",
        label: "Stop",
        tooltip: "Stop",
        enabled: !0,
        class: "codicon codicon-stop",
        run: async () => {
          o.enabled = !1, await s(), a.close();
        }
      },
      a = await n.notify({
        severity: ii.Info,
        message: "Memory Profiler is running",
        progress: {
          infinite: !0
        },
        actions: {
          primary: [o]
        }
      });
  }
};
roy.ID = "workbench.action.toggleMemoryProfiler";
var qqx = roy;
Ht(qqx);
var soy = class qgy extends ln {
  constructor() {
    super({
      id: qgy.ID,
      title: xt(7446, "Start GC Profiler"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get($r),
      i = e.get(_Ne),
      r = e.get(HS),
      s = async () => {
        await r.withProgress({
          location: 20,
          title: D(7436, null),
          cancellable: !1,
          detail: D(7437, null)
        }, () => i.cursorStopProfiler());
      };
    if (await i.cursorIsProfilerRunning()) {
      await s();
      return;
    }
    await i.cursorStartProfilerGC();
    const o = {
        id: "stopGCProfiler",
        label: "Stop",
        tooltip: "Stop",
        enabled: !0,
        class: "codicon codicon-stop",
        run: async () => {
          o.enabled = !1, await s(), a.close();
        }
      },
      a = await n.notify({
        severity: ii.Info,
        message: "GC Profiler is running",
        progress: {
          infinite: !0
        },
        actions: {
          primary: [o]
        }
      });
  }
};
soy.ID = "workbench.action.toggleGCProfiler";
var zqx = soy;
Ht(zqx);
var ooy = class zgy extends ln {
  constructor() {
    super({
      id: zgy.ID,
      title: xt(7447, "Stop Tracing"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(_Ne),
      i = e.get(Mke),
      r = e.get(ud),
      s = e.get(Ah),
      o = e.get(HS);
    if (!i.args.trace) {
      const {
        confirmed: a
      } = await r.confirm({
        message: D(7438, null),
        primaryButton: D(7439, null)
      });
      if (a) return s.relaunch({
        addArgs: ["--trace"]
      });
    }
    await o.withProgress({
      location: 20,
      title: D(7440, null),
      cancellable: !1,
      detail: D(7441, null)
    }, () => n.stopTracing());
  }
};
ooy.ID = "workbench.action.stopTracing";
var Vqx = ooy;
Ht(Vqx), us.registerCommand("_issues.getSystemStatus", t => t.get(_Ne).getSystemStatus()), E(), Ve(), Xi(), id(), sa(), To(), ss(), Lt(), Wm(), F$(), E(), R_(), mY(), Un(), E(), kt();
var aoy = Qn("extensionMonitorMainService");
au(), Ip(), jl(), F$(), Ns();
var Omu = class {
  constructor(t, e, n, i) {
    this.extensionMonitorMainService = t, this.themeService = e, this.environmentService = n, this.productService = i;
  }
  openExtensionMonitor() {
    const t = this.themeService.getColorTheme(),
      e = {
        pid: this.environmentService.mainPid,
        zoomLevel: Ave(Ut),
        styles: {
          backgroundColor: eSe(t, Jk),
          color: eSe(t, bD),
          listHoverBackground: eSe(t, vnt),
          listHoverForeground: eSe(t, Wai),
          listFocusBackground: eSe(t, Nxr),
          listFocusForeground: eSe(t, Lxr),
          listFocusOutline: eSe(t, Oxr),
          listActiveSelectionBackground: eSe(t, Dve),
          listActiveSelectionForeground: eSe(t, gnt),
          listHoverOutline: eSe(t, xk),
          scrollbarShadowColor: eSe(t, oHe),
          scrollbarSliderActiveBackgroundColor: eSe(t, N7t),
          scrollbarSliderBackgroundColor: eSe(t, M7t),
          scrollbarSliderHoverBackgroundColor: eSe(t, D7t)
        },
        platform: V_t,
        applicationName: this.productService.applicationName
      };
    return this.extensionMonitorMainService.openExtensionMonitor(e);
  }
};
Omu = Ae([F(0, aoy), F(1, Ul), F(2, wb), F(3, _c)], Omu);
function eSe(t, e) {
  const n = t.getColor(e);
  return n ? n.toString() : void 0;
}
Cn(C2l, Omu, 1), E(), f9(aoy, "extensionMonitor"), Gs(), Ri(), r5(), Jf(), ur();
var Fmu = class extends at {
  constructor(t, e, n, i) {
    super(), this.logService = t, this.extensionService = e, this.notificationService = n, this.configurationService = i, this.configurationService.getValue("application.experimental.extensionMonitor.enabled") && (this._registerIpcListeners(), this._registerCommand());
  }
  _registerIpcListeners() {
    const t = (e, {
      id: n,
      from: i,
      args: r
    }) => {
      switch (n) {
        case "extensionMonitor.refresh":
          break;
        case "extensionMonitor.openExtensionDetails":
          break;
        default:
          this.logService.warn(`[ExtensionMonitor] Unknown action: ${n}`);
      }
    };
    Cm.on("vscode:extensionWarning", (e, {
      message: n
    }) => {
      this.notificationService.warn(n);
    }), this._register({
      dispose: () => {
        Cm.removeListener("vscode:runAction", t);
      }
    });
  }
  _registerCommand() {
    Ht(coy), Gi.appendMenuItem(Nt.MenubarHelpMenu, {
      group: "5_tools",
      command: {
        id: coy.ID,
        title: D(6861, null)
      },
      order: 2
    });
  }
};
Fmu = Ae([F(0, Ni), F(1, nd), F(2, $r), F(3, fi)], Fmu);
var Kqx = Ui.as(gf.Workbench);
Kqx.registerWorkbenchContribution(Fmu, 3);
var loy = class Vgy extends ln {
  constructor() {
    super({
      id: Vgy.ID,
      title: xt(6863, "Open Extension Monitor"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    return e.get(C2l).openExtensionMonitor();
  }
};
loy.ID = "workbench.action.openExtensionMonitor";
var coy = loy,
  Yqx = Ui.as(_p.Configuration);
Yqx.registerConfiguration({
  ...hAi,
  properties: {
    "application.experimental.extensionMonitor.enabled": {
      type: "boolean",
      default: !1,
      scope: 1,
      description: D(6862, null),
      included: vw,
      tags: ["experimental"]
    }
  }
}), E(), Lt(), To(), If(), Ve(), Ri(), Oa(), NT(), sa(), jp(), Xf(), ds(), Yi(), id(), ur(), Jf(), AM(), wr(), zv(), wV(), Vi(), er(), mp();
var Bmu = class {
  constructor(t, e) {
    Cm.on("vscode:getDiagnosticInfo", (n, i) => {
      const r = t.getConnection();
      if (r) {
        let s = e.getHostLabel(Mt.vscodeRemote, r.remoteAuthority);
        s || (s = r.remoteAuthority);
        const o = v2(r.remoteAuthority);
        o && (s = `cloud-agent (${o})`), t.getDiagnosticInfo(i.args).then(a => {
          a && (a.hostName = s, vat.latency?.high && (a.latency = {
            average: vat.latency.average,
            current: vat.latency.current
          })), Cm.send(i.replyChannel, a);
        }).catch(a => {
          const l = a && a.message ? `Connection to '${s}' could not be established  ${a.message}` : `Connection to '${s}' could not be established `;
          Cm.send(i.replyChannel, {
            hostName: s,
            errorMessage: l
          });
        });
      } else Cm.send(i.replyChannel);
    });
  }
};
Bmu = Ae([F(0, Fh), F(1, Kp)], Bmu);