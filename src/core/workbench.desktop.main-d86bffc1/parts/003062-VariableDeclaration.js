var pMa = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._contextKeyService = e, this._instantiationService = t, this._viewsService = n, this._viewDescriptorService = i, this._tooltipService = r, this._quickInputService = s, this.groups = [], this.activeGroupIndex = -1, this.lastAccessedMenu = "inline-tab", this._isQuickInputOpened = !1, this._onDidChangeActiveGroup = this._register(new be()), this.onDidChangeActiveGroup = this._onDidChangeActiveGroup.event, this._onDidDisposeGroup = this._register(new be()), this.onDidDisposeGroup = this._onDidDisposeGroup.event, this._onDidChangeGroups = this._register(new be()), this.onDidChangeGroups = this._onDidChangeGroups.event, this._onDidShow = this._register(new be()), this.onDidShow = this._onDidShow.event, this._onDidDisposeInstance = this._register(new be()), this.onDidDisposeInstance = this._onDidDisposeInstance.event, this._onDidFocusInstance = this._register(new be()), this.onDidFocusInstance = this._onDidFocusInstance.event, this._onDidChangeActiveInstance = this._register(new be()), this.onDidChangeActiveInstance = this._onDidChangeActiveInstance.event, this._onDidChangeInstances = this._register(new be()), this.onDidChangeInstances = this._onDidChangeInstances.event, this._onDidChangeInstanceCapability = this._register(new be()), this.onDidChangeInstanceCapability = this._onDidChangeInstanceCapability.event, this._onDidChangePanelOrientation = this._register(new be()), this.onDidChangePanelOrientation = this._onDidChangePanelOrientation.event, this._getValidTerminalGroups = c => new Set(c.map(l => this.getGroupForInstance(l)).filter(l => l !== void 0));
    const o = Or.groupCount.bindTo(this._contextKeyService);
    this._register(It.runAndSubscribe(this.onDidChangeGroups, () => o.set(this.groups.length)));
    const a = Or.splitTerminalActive.bindTo(this._contextKeyService);
    this._register(It.runAndSubscribe(this.onDidFocusInstance, () => {
      const c = this.activeInstance;
      a.set(c ? this.instanceIsSplit(c) : !1);
    })), this._register(this.onDidDisposeGroup(c => this._removeGroup(c))), this._register(It.any(this.onDidChangeActiveGroup, this.onDidChangeInstances)(() => this.updateVisibility())), this._register(this._quickInputService.onShow(() => this._isQuickInputOpened = !0)), this._register(this._quickInputService.onHide(() => this._isQuickInputOpened = !1));
  }
  get instances() {
    return this.groups.reduce((e, t) => e.concat(t.terminalInstances), []);
  }
  hidePanel() {
    const e = this._viewDescriptorService.getViewContainerByViewId(O1);
    e && this._viewDescriptorService.getViewContainerModel(e).visibleViewDescriptors.length === 1 && (this._viewsService.closeView(O1), Or.tabsMouse.bindTo(this._contextKeyService).set(!1));
  }
  get activeGroup() {
    if (!(this.activeGroupIndex < 0 || this.activeGroupIndex >= this.groups.length)) return this.groups[this.activeGroupIndex];
  }
  set activeGroup(e) {
    if (e === void 0) return;
    const t = this.groups.findIndex(n => n === e);
    this.setActiveGroupByIndex(t);
  }
  get activeInstance() {
    return this.activeGroup?.activeInstance;
  }
  setActiveInstance(e) {
    this.setActiveInstanceByIndex(this._getIndexFromId(e.instanceId));
  }
  _getIndexFromId(e) {
    const t = this.instances.findIndex(n => n.instanceId === e);
    if (t === -1) throw new Error(`Terminal with ID ${e} does not exist (has it already been disposed?)`);
    return t;
  }
  setContainer(e) {
    this._container = e, this.groups.forEach(t => t.attachToElement(e));
  }
  async focusTabs() {
    if (this.instances.length === 0) return;
    await this.showPanel(!0), this._viewsService.getActiveViewWithId(O1)?.terminalTabbedView?.focusTabs();
  }
  async focusHover() {
    if (this.instances.length === 0) return;
    this._viewsService.getActiveViewWithId(O1)?.terminalTabbedView?.focusHover();
  }
  async focusInstance(e) {
    return this.showPanel(!0);
  }
  async focusActiveInstance() {
    return this.showPanel(!0);
  }
  createGroup(e) {
    const t = this._instantiationService.createInstance(hMa, this._container, e);
    return this.groups.push(t), t.addDisposable(It.forward(t.onPanelOrientationChanged, this._onDidChangePanelOrientation)), t.addDisposable(It.forward(t.onDidDisposeInstance, this._onDidDisposeInstance)), t.addDisposable(It.forward(t.onDidFocusInstance, this._onDidFocusInstance)), t.addDisposable(It.forward(t.onDidChangeInstanceCapability, this._onDidChangeInstanceCapability)), t.addDisposable(It.forward(t.onInstancesChanged, this._onDidChangeInstances)), t.addDisposable(It.forward(t.onDisposed, this._onDidDisposeGroup)), t.addDisposable(t.onDidChangeActiveInstance(n => {
      t === this.activeGroup && this._onDidChangeActiveInstance.fire(n);
    })), t.terminalInstances.length > 0 && this._onDidChangeInstances.fire(), this.instances.length === 1 && this.setActiveInstanceByIndex(0), this._onDidChangeGroups.fire(), t;
  }
  async showPanel(e) {
    this._tooltipService.registerEvent("terminal.show");
    const t = this._viewsService.getActiveViewWithId(O1) ?? (await this._viewsService.openView(O1, e));
    if (t?.setExpanded(!0), e) {
      await $l(0);
      const n = this.activeInstance;
      n && (t && !t.isVisible() && (await this._viewsService.openView(O1, e)), await n.focusWhenReady(!0));
    }
    this._onDidShow.fire();
  }
  getInstanceFromResource(e) {
    return G4o(this.instances, e);
  }
  _removeGroup(e) {
    const t = this.activeGroup,
      n = e === t,
      i = this.groups.indexOf(e);
    if (i !== -1 && (this.groups.splice(i, 1), this._onDidChangeGroups.fire()), n) {
      if (this.groups.length > 0 && !this._isQuickInputOpened) {
        const r = i < this.groups.length ? i : this.groups.length - 1;
        this.setActiveGroupByIndex(r, !0), e.hadFocusOnExit && this.activeInstance?.focus(!0);
      }
    } else this.activeGroupIndex > i && this.setActiveGroupByIndex(this.activeGroupIndex - 1);
    this.activeGroupIndex >= this.groups.length && this.setActiveGroupByIndex(this.groups.length - 1), this._onDidChangeInstances.fire(), this._onDidChangeGroups.fire(), n && (this._onDidChangeActiveGroup.fire(this.activeGroup), this._onDidChangeActiveInstance.fire(this.activeInstance));
  }
  setActiveGroupByIndex(e, t) {
    if (e === -1 && this.groups.length === 0) {
      this.activeGroupIndex !== -1 && (this.activeGroupIndex = -1, this._onDidChangeActiveGroup.fire(this.activeGroup), this._onDidChangeActiveInstance.fire(this.activeInstance));
      return;
    }
    if (e < 0 || e >= this.groups.length) return;
    const n = this.activeGroup;
    this.activeGroupIndex = e, (t || n !== this.activeGroup) && (this._onDidChangeActiveGroup.fire(this.activeGroup), this._onDidChangeActiveInstance.fire(this.activeInstance));
  }
  _getInstanceLocation(e) {
    let t = 0;
    for (; e >= 0 && t < this.groups.length;) {
      const n = this.groups[t],
        i = n.terminalInstances.length;
      if (e < i) return {
        group: n,
        groupIndex: t,
        instance: n.terminalInstances[e],
        instanceIndex: e
      };
      e -= i, t++;
    }
  }
  setActiveInstanceByIndex(e) {
    const t = this.activeInstance,
      n = this._getInstanceLocation(e),
      i = n?.group.terminalInstances[n.instanceIndex];
    if (!n || t === i) return;
    const r = n.instanceIndex;
    this.activeGroupIndex = n.groupIndex, this._onDidChangeActiveGroup.fire(this.activeGroup), n.group.setActiveInstanceByIndex(r, !0);
  }
  setActiveGroupToNext() {
    if (this.groups.length <= 1) return;
    let e = this.activeGroupIndex + 1;
    e >= this.groups.length && (e = 0), this.setActiveGroupByIndex(e);
  }
  setActiveGroupToPrevious() {
    if (this.groups.length <= 1) return;
    let e = this.activeGroupIndex - 1;
    e < 0 && (e = this.groups.length - 1), this.setActiveGroupByIndex(e);
  }
  moveGroup(e, t) {
    e = fV(e);
    const n = this._getValidTerminalGroups(e),
      i = this.getGroupForInstance(t);
    if (!i || n.size === 0) return;
    if (n.size === 1 && n.has(i)) {
      const l = i.terminalInstances.indexOf(t),
        u = e.sort((g, f) => i.terminalInstances.indexOf(g) - i.terminalInstances.indexOf(f)),
        p = i.terminalInstances.indexOf(u[0]) < l ? "after" : "before";
      i.moveInstance(u, l, p), this._onDidChangeInstances.fire();
      return;
    }
    const r = this.groups.indexOf(i),
      s = Array.from(n).sort((l, u) => this.groups.indexOf(l) - this.groups.indexOf(u)),
      a = this.groups.indexOf(s[0]) < r ? "after" : "before",
      c = a === "after" ? r + 1 : r;
    this.groups.splice(c, 0, ...s);
    for (const l of s) {
      const u = a === "after" ? this.groups.indexOf(l) : this.groups.lastIndexOf(l);
      this.groups.splice(u, 1);
    }
    this._onDidChangeInstances.fire();
  }
  moveGroupToEnd(e) {
    e = fV(e);
    const t = this._getValidTerminalGroups(e);
    if (t.size === 0) return;
    const n = this.groups.length - 1,
      i = Array.from(t).sort((r, s) => this.groups.indexOf(r) - this.groups.indexOf(s));
    this.groups.splice(n + 1, 0, ...i);
    for (const r of i) {
      const s = this.groups.indexOf(r);
      this.groups.splice(s, 1);
    }
    this._onDidChangeInstances.fire();
  }
  moveInstance(e, t, n) {
    const i = this.getGroupForInstance(e),
      r = this.getGroupForInstance(t);
    if (!i || !r) return;
    i !== r && (i.removeInstance(e), r.addInstance(e));
    const s = r.terminalInstances.indexOf(t) + (n === "after" ? 1 : 0);
    r.moveInstance(e, s, n);
  }
  unsplitInstance(e) {
    const t = this.getGroupForInstance(e);
    !t || t.terminalInstances.length < 2 || (t.removeInstance(e), this.createGroup(e));
  }
  joinInstances(e) {
    const t = this.getGroupForInstance(e[0]);
    if (t) {
      let s = !0;
      for (let o = 1; o < t.terminalInstances.length; o++) if (t.terminalInstances.includes(e[o])) {
        s = !1;
        break;
      }
      if (!s && t.terminalInstances.length === e.length) return;
    }
    let n, i;
    for (const s of e) {
      const o = this.getGroupForInstance(s);
      if (o?.terminalInstances.length === 1) {
        n = s, i = o;
        break;
      }
    }
    i || (i = this.createGroup());
    const r = this.activeGroup === i;
    for (const s of e) {
      if (s === n) continue;
      const o = this.getGroupForInstance(s);
      o && (o.removeInstance(s), i.addInstance(s));
    }
    this.setActiveInstance(e[0]), this._onDidChangeInstances.fire(), r || this._onDidChangeActiveGroup.fire(this.activeGroup);
  }
  instanceIsSplit(e) {
    const t = this.getGroupForInstance(e);
    return t ? t.terminalInstances.length > 1 : !1;
  }
  getGroupForInstance(e) {
    return this.groups.find(t => t.terminalInstances.includes(e));
  }
  getGroupLabels() {
    return this.groups.filter(e => e.terminalInstances.length > 0).map((e, t) => `${t + 1}: ${e.title ? e.title : ""}`);
  }
  updateVisibility() {
    const e = this._viewsService.isViewVisible(O1);
    this.groups.forEach((t, n) => t.setVisible(e && n === this.activeGroupIndex));
  }
};
pMa = re([C(0, Tn), C(1, wt), C(2, Oc), C(3, ah), C(4, EY), C(5, Vs)], pMa), I(), rg(), Mn(), we(), Tw(), nt(), t7n(), dn(), Ct(), jI(), pr(), jr(), gn(), Mp(), Nd(), I(), OR(), di(), j8n(), tj(), Nc(), $i(), hi(), xu(), z8n(), Tw(), TTt();
var iEk = "remoteterminal",
  mMa = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this._remoteAuthority = e, this._channel = t, this._configurationService = n, this._workspaceContextService = i, this._resolverService = r, this._environmentVariableService = s, this._remoteAuthorityResolverService = o, this._logService = a, this._editorService = c, this._labelService = l;
    }
    get onPtyHostExit() {
      return this._channel.listen("$onPtyHostExitEvent");
    }
    get onPtyHostStart() {
      return this._channel.listen("$onPtyHostStartEvent");
    }
    get onPtyHostUnresponsive() {
      return this._channel.listen("$onPtyHostUnresponsiveEvent");
    }
    get onPtyHostResponsive() {
      return this._channel.listen("$onPtyHostResponsiveEvent");
    }
    get onPtyHostRequestResolveVariables() {
      return this._channel.listen("$onPtyHostRequestResolveVariablesEvent");
    }
    get onProcessData() {
      return this._channel.listen("$onProcessDataEvent");
    }
    get onProcessExit() {
      return this._channel.listen("$onProcessExitEvent");
    }
    get onProcessReady() {
      return this._channel.listen("$onProcessReadyEvent");
    }
    get onProcessReplay() {
      return this._channel.listen("$onProcessReplayEvent");
    }
    get onProcessOrphanQuestion() {
      return this._channel.listen("$onProcessOrphanQuestion");
    }
    get onExecuteCommand() {
      return this._channel.listen("$onExecuteCommand");
    }
    get onDidRequestDetach() {
      return this._channel.listen("$onDidRequestDetach");
    }
    get onDidChangeProperty() {
      return this._channel.listen("$onDidChangeProperty");
    }
    restartPtyHost() {
      return this._channel.call("$restartPtyHost", []);
    }
    async createProcess(e, t, n, i, r, s, o, a) {
      await this._configurationService.whenRemoteConfigurationLoaded();
      const c = Object.create(null),
        l = n ? this._workspaceContextService.getWorkspaceFolder(n) ?? void 0 : void 0,
        u = fye.parse({
          shellLaunchConfig: e,
          configuration: t
        });
      try {
        await this._resolverService.resolveAsync(l, u);
      } catch (E) {
        this._logService.error(E);
      }
      for (const [{
        inner: E
      }, x] of u.resolved()) (/^config:/.test(E) || E === "selectedText" || E === "lineNumber") && (c[E] = x.value);
      const h = [];
      for (const [E, x] of this._environmentVariableService.collections.entries()) h.push([E, pdr(x.map), K4o(x.descriptionMap)]);
      const p = await this._remoteAuthorityResolverService.resolveAuthority(this._remoteAuthority),
        g = p.options && p.options.extensionHostEnv,
        f = this._workspaceContextService.getWorkspace(),
        v = f.folders,
        b = n ? this._workspaceContextService.getWorkspaceFolder(n) : null,
        y = Cd.getOriginalUri(this._editorService.activeEditor, {
          supportSideBySide: Qd.PRIMARY,
          filterByScheme: [ft.file, ft.vscodeUserData, ft.vscodeRemote]
        }),
        w = {
          configuration: t,
          resolvedVariables: c,
          envVariableCollections: h,
          shellLaunchConfig: e,
          workspaceId: f.id,
          workspaceName: this._labelService.getWorkspaceLabel(f),
          workspaceFolders: v,
          activeWorkspaceFolder: b,
          activeFileResource: y,
          shouldPersistTerminal: r,
          options: i,
          cols: s,
          rows: o,
          unicodeVersion: a,
          resolverEnv: g
        };
      return await this._channel.call("$createProcess", w);
    }
    requestDetachInstance(e, t) {
      return this._channel.call("$requestDetachInstance", [e, t]);
    }
    acceptDetachInstanceReply(e, t) {
      return this._channel.call("$acceptDetachInstanceReply", [e, t]);
    }
    attachToProcess(e) {
      return this._channel.call("$attachToProcess", [e]);
    }
    detachFromProcess(e, t) {
      return this._channel.call("$detachFromProcess", [e, t]);
    }
    listProcesses() {
      return this._channel.call("$listProcesses");
    }
    getLatency() {
      return this._channel.call("$getLatency");
    }
    getPerformanceMarks() {
      return this._channel.call("$getPerformanceMarks");
    }
    reduceConnectionGraceTime() {
      return this._channel.call("$reduceConnectionGraceTime");
    }
    processBinary(e, t) {
      return this._channel.call("$processBinary", [e, t]);
    }
    start(e) {
      return this._channel.call("$start", [e]);
    }
    input(e, t) {
      return this._channel.call("$input", [e, t]);
    }
    sendSignal(e, t) {
      return this._channel.call("$sendSignal", [e, t]);
    }
    acknowledgeDataEvent(e, t) {
      return this._channel.call("$acknowledgeDataEvent", [e, t]);
    }
    setUnicodeVersion(e, t) {
      return this._channel.call("$setUnicodeVersion", [e, t]);
    }
    shutdown(e, t) {
      return this._channel.call("$shutdown", [e, t]);
    }
    resize(e, t, n) {
      return this._channel.call("$resize", [e, t, n]);
    }
    clearBuffer(e) {
      return this._channel.call("$clearBuffer", [e]);
    }
    getInitialCwd(e) {
      return this._channel.call("$getInitialCwd", [e]);
    }
    getCwd(e) {
      return this._channel.call("$getCwd", [e]);
    }
    orphanQuestionReply(e) {
      return this._channel.call("$orphanQuestionReply", [e]);
    }
    sendCommandResult(e, t, n) {
      return this._channel.call("$sendCommandResult", [e, t, n]);
    }
    freePortKillProcess(e) {
      return this._channel.call("$freePortKillProcess", [e]);
    }
    getDefaultSystemShell(e) {
      return this._channel.call("$getDefaultSystemShell", [e]);
    }
    getProfiles(e, t, n) {
      return this._channel.call("$getProfiles", [this._workspaceContextService.getWorkspace().id, e, t, n]);
    }
    acceptPtyHostResolvedVariables(e, t) {
      return this._channel.call("$acceptPtyHostResolvedVariables", [e, t]);
    }
    getEnvironment() {
      return this._channel.call("$getEnvironment");
    }
    getWslPath(e, t) {
      return this._channel.call("$getWslPath", [e, t]);
    }
    setTerminalLayoutInfo(e) {
      const n = {
        workspaceId: this._workspaceContextService.getWorkspace().id,
        tabs: e ? e.tabs : []
      };
      return this._channel.call("$setTerminalLayoutInfo", n);
    }
    updateTitle(e, t, n) {
      return this._channel.call("$updateTitle", [e, t, n]);
    }
    updateIcon(e, t, n, i) {
      return this._channel.call("$updateIcon", [e, t, n, i]);
    }
    refreshProperty(e, t) {
      return this._channel.call("$refreshProperty", [e, t]);
    }
    updateProperty(e, t, n) {
      return this._channel.call("$updateProperty", [e, t, n]);
    }
    getTerminalLayoutInfo() {
      const t = {
        workspaceId: this._workspaceContextService.getWorkspace().id
      };
      return this._channel.call("$getTerminalLayoutInfo", t);
    }
    reviveTerminalProcesses(e, t, n) {
      return this._channel.call("$reviveTerminalProcesses", [e, t, n]);
    }
    getRevivedPtyNewId(e, t) {
      return this._channel.call("$getRevivedPtyNewId", [e, t]);
    }
    serializeTerminalState(e) {
      return this._channel.call("$serializeTerminalState", [e]);
    }
    installAutoReply(e, t) {
      return this._channel.call("$installAutoReply", [e, t]);
    }
    uninstallAllAutoReplies() {
      return this._channel.call("$uninstallAllAutoReplies", []);
    }
  };
mMa = re([C(2, Une), C(3, ei), C(4, _z), C(5, eZt), C(6, F2), C(7, FN), C(8, hn), C(9, pc)], mMa);
var jFm;
function rEk(e) {
  if (jFm) throw new Error("A local terminal backend factory was already registered.");
  jFm = e;
}
var eAr = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._instantiationService = e, this._contextKeyService = t, this._environmentService = n, this._remoteAgentService = i, this._lifecycleService = r, this._backendRegistration = new Map(), this._ownedRemoteBackends = new Map(), this._globalBackendRegistration = this._register(new on()), this._onDidCreateInstance = this._register(new be()), this._onDidRegisterBackend = this._register(new be()), this._workbenchHasShutdown = !1, this._terminalShellTypeContextKey = Or.shellType.bindTo(this._contextKeyService), this._register(this._lifecycleService.onDidShutdown(() => this._onWorkbenchShutdown()));
    for (const s of [void 0, n.remoteAuthority]) {
      const {
        promise: o,
        resolve: a
      } = Gfe();
      this._backendRegistration.set(s, {
        promise: o,
        resolve: a
      });
    }
  }
  get onDidCreateInstance() {
    return this._onDidCreateInstance.event;
  }
  get onDidRegisterBackend() {
    return this._onDidRegisterBackend.event;
  }
  createInstance(e, t) {
    const n = this.convertProfileToShellLaunchConfig(e),
      i = this._instantiationService.createInstance(S9, this._terminalShellTypeContextKey, n);
    return i.target = t, this._onDidCreateInstance.fire(i), i;
  }
  convertProfileToShellLaunchConfig(e, t) {
    if (e && "profileName" in e) {
      const n = e;
      return n.path ? {
        executable: n.path,
        args: n.args,
        env: n.env,
        icon: n.icon,
        color: n.color,
        name: n.overrideName ? n.profileName : void 0,
        cwd: t
      } : e;
    }
    return e ? (t && (e.cwd = t), e) : {};
  }
  async getBackend(e) {
    const t = this._ownedRemoteBackends.get(this._backendKey(e));
    if (t) return t;
    let n;
    const i = this._remoteAgentService.getConnection();
    if (i?.remoteAuthority && e === i.remoteAuthority) {
      if (this._store.isDisposed) return;
      const r = this._instantiationService.createInstance(mMa, i.remoteAuthority, i.getChannel(iEk)),
        s = this._instantiationService.createInstance(oMa, i.remoteAuthority, r);
      this._ownedRemoteBackends.set(this._backendKey(i.remoteAuthority), s), this._register(en(() => {
        this._ownedRemoteBackends.get(this._backendKey(i.remoteAuthority)) === s && this._ownedRemoteBackends.delete(this._backendKey(i.remoteAuthority)), s.dispose();
      })), n = s, yn.as(grt.Backend).getTerminalBackend(e) || (this._globalBackendRegistration.value = yn.as(grt.Backend).registerTerminalBackend(s)), this.didRegisterBackend(s);
    } else n = yn.as(grt.Backend).getTerminalBackend(e), n || (await this._backendRegistration.get(e)?.promise, n = yn.as(grt.Backend).getTerminalBackend(e));
    return n;
  }
  *getRegisteredBackends() {
    const e = new Set(),
      t = new Set(this._ownedRemoteBackends.keys());
    for (const n of yn.as(grt.Backend).backends.values()) n.remoteAuthority !== void 0 && t.has(this._backendKey(n.remoteAuthority)) || (e.add(n), yield n);
    for (const n of this._ownedRemoteBackends.values()) e.has(n) || (yield n);
  }
  didRegisterBackend(e) {
    this._backendRegistration.get(e.remoteAuthority)?.resolve(), this._onDidRegisterBackend.fire(e);
  }
  _onWorkbenchShutdown() {
    this._workbenchHasShutdown = !0, this._globalBackendRegistration.clear();
  }
  _backendKey(e) {
    return e?.toLowerCase() ?? "";
  }
};
eAr = re([C(0, wt), C(1, Tn), C(2, nr), C(3, Jd), C(4, Ed)], eAr), un(dz, eAr, 1), I(), we(), hi(), xu(), Tw(), rg(), $Et(), Mpe(), qx(), jr(), Nd();
var xQn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this._init(e, t, n, i, r, s, o, a, c);
  }
  async _init(e, t, n, i, r, s, o, a, c) {
    this._register(t.onDidCreateTerminal(async l => {
      const u = await s.createTerminal({
        config: l,
        location: Mf.Panel,
        skipContributedProfileCheck: !0
      });
      s.setActiveInstance(u), await s.revealActiveTerminal();
    })), await r.when(3), this._register(e.registerEditor(`${ft.vscodeTerminal}:/**`, {
      id: U1t,
      label: Bm.terminal,
      priority: _b.exclusive
    }, {
      canSupportResource: l => l.scheme === ft.vscodeTerminal,
      singlePerResource: !0
    }, {
      createEditorInput: async ({
        resource: l,
        options: u
      }) => {
        let h = s.getInstanceFromResource(l);
        if (h) a.getGroupForInstance(h)?.removeInstance(h);else {
          const f = U8n(l);
          if (!f.instanceId) throw new Error("Terminal identifier without instanceId");
          const v = s.getPrimaryBackend();
          if (!v) throw new Error("No terminal primary backend");
          const b = await v.requestDetachInstance(f.workspaceId, f.instanceId);
          if (!b) throw new Error("No terminal persistent process to attach");
          h = c.createInstance({
            attachPersistentProcess: b
          }, Mf.Editor);
        }
        const p = o.resolveResource(h);
        return {
          editor: o.getInputFromResource(p),
          options: {
            ...u,
            pinned: !0,
            forceReload: !0,
            override: U1t
          }
        };
      }
    })), this._register(i.registerFormatter({
      scheme: ft.vscodeTerminal,
      formatting: {
        label: "${path}",
        separator: ""
      }
    }));
  }
};
xQn.ID = "terminalMain", xQn = re([C(0, Vx), C(1, h_m), C(2, nr), C(3, pc), C(4, Ed), C(5, Af), C(6, a$e), C(7, rP), C(8, dz)], xQn), I(), br(), bu(), gn(), dw(), Ct(), we(), qn(), Sn(), dn(), vur(), rg(), wB(), jI(), I(), fT(), nt(), Qt(), we();
var sEk = Iw.registerExtensionPoint(FXh),
  VFm = vn("terminalContributionsService"),
  oEk = class extends Ee {
    constructor() {
      super(), this._terminalProfiles = [], this._register(sEk.setHandler(e => {
        this._terminalProfiles = e.map(t => t.value?.profiles?.filter(n => aEk(n)).map(n => ({
          ...n,
          extensionIdentifier: t.description.identifier.value
        })) || []).flat();
      }));
    }
    get terminalProfiles() {
      return this._terminalProfiles;
    }
  };
function aEk(e) {
  return !e.icon || typeof e.icon == "string" || Ae.isUri(e.icon) || "light" in e.icon && "dark" in e.icon && Ae.isUri(e.icon.light) && Ae.isUri(e.icon.dark);
}
jr(), mc(), Mp();
var tAr = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._contextKeyService = e, this._configurationService = t, this._terminalContributionService = n, this._extensionService = i, this._remoteAgentService = r, this._environmentService = s, this._terminalInstanceService = o, this._contributedProfiles = [], this._platformConfigJustRefreshed = !1, this._profileProviders = new Map(), this._onDidChangeAvailableProfiles = this._register(new be()), this._register(this._extensionService.onDidChangeExtensions(() => this.refreshAvailableProfiles())), this._webExtensionContributedProfileContextKey = Or.webExtensionContributedProfile.bindTo(this._contextKeyService), this._updateWebContextKey(), this._profilesReadyPromise = this._remoteAgentService.getEnvironment().then(() => (this._profilesReadyBarrier = new t_n(2e4), this._profilesReadyBarrier.wait().then(() => {}))), this.refreshAvailableProfiles(), this._setupConfigListener();
  }
  get onDidChangeAvailableProfiles() {
    return this._onDidChangeAvailableProfiles.event;
  }
  get profilesReady() {
    return this._profilesReadyPromise;
  }
  get availableProfiles() {
    return this._platformConfigJustRefreshed || this.refreshAvailableProfiles(), this._availableProfiles || [];
  }
  get contributedProfiles() {
    const e = this._availableProfiles?.map(t => t.profileName) || [];
    return this._contributedProfiles?.filter(t => !e.includes(t.title)) || [];
  }
  async _setupConfigListener() {
    const e = await this.getPlatformKey();
    this._store.isDisposed || this._register(this._configurationService.onDidChangeConfiguration(async t => {
      (t.affectsConfiguration("terminal.integrated.automationProfile." + e) || t.affectsConfiguration("terminal.integrated.defaultProfile." + e) || t.affectsConfiguration("terminal.integrated.profiles." + e) || t.affectsConfiguration("terminal.integrated.useWslProfiles")) && (t.source !== 7 ? (this.refreshAvailableProfiles(), this._platformConfigJustRefreshed = !1) : this._platformConfigJustRefreshed = !0);
    }));
  }
  getDefaultProfileName() {
    return this._defaultProfileName;
  }
  getDefaultProfile(e) {
    let t;
    if (e) {
      if (t = this._configurationService.getValue(`terminal.integrated.defaultProfile.${this._getOsKey(e)}`), !t || typeof t != "string") return;
    } else t = this._defaultProfileName;
    if (t) return this.availableProfiles.find(n => n.profileName === t && !n.isAutoDetected);
  }
  _getOsKey(e) {
    switch (e) {
      case Wl.Linux:
        return "linux";
      case Wl.Macintosh:
        return "osx";
      case Wl.Windows:
        return "windows";
    }
  }
  refreshAvailableProfiles() {
    this._refreshAvailableProfilesNow();
  }
  async _refreshAvailableProfilesNow() {
    if (this._store.isDisposed) return;
    const e = await this._detectProfiles(!0),
      t = !nh(e, this._availableProfiles, cEk),
      n = await this._updateContributedProfiles(),
      i = await this.getPlatformKey(),
      r = this._configurationService.getValue(`terminal.integrated.automationProfile.${i}`),
      s = !Wd(r, this._automationProfile);
    this._store.isDisposed || (t || n || s) && (this._availableProfiles = e, this._automationProfile = r, this._onDidChangeAvailableProfiles.fire(this._availableProfiles), this._profilesReadyBarrier.open(), this._updateWebContextKey(), await this._refreshPlatformConfig(this._availableProfiles));
  }
  async _updateContributedProfiles() {
    const e = await this.getPlatformKey(),
      t = [],
      n = this._configurationService.getValue("terminal.integrated.profiles." + e);
    for (const [s, o] of Object.entries(n)) o === null && t.push(s);
    const i = Array.from(this._terminalContributionService.terminalProfiles.filter(s => !t.includes(s.title))),
      r = !nh(i, this._contributedProfiles, lEk);
    return this._contributedProfiles = i, r;
  }
  getContributedProfileProvider(e, t) {
    return this._profileProviders.get(e)?.get(t);
  }
  async _detectProfiles(e) {
    const t = await this._terminalInstanceService.getBackend(this._environmentService.remoteAuthority);
    if (!t) return this._availableProfiles || [];
    const n = await this.getPlatformKey();
    return this._defaultProfileName = this._configurationService.getValue(`terminal.integrated.defaultProfile.${n}`) ?? void 0, t.getProfiles(this._configurationService.getValue(`terminal.integrated.profiles.${n}`), this._defaultProfileName, e);
  }
  _updateWebContextKey() {
    this._webExtensionContributedProfileContextKey.set(Fl && this._contributedProfiles.length > 0);
  }
  async _refreshPlatformConfig(e) {
    const t = await this._remoteAgentService.getEnvironment();
    this._store.isDisposed || (OFm({
      os: t?.os || dp,
      profiles: e
    }, this._contributedProfiles), qsp(e));
  }
  async getPlatformKey() {
    const e = await this._remoteAgentService.getEnvironment();
    return e ? e.os === Wl.Windows ? "windows" : e.os === Wl.Macintosh ? "osx" : "linux" : Ho ? "windows" : Di ? "osx" : "linux";
  }
  registerTerminalProfileProvider(e, t, n) {
    let i = this._profileProviders.get(e);
    return i || (i = new Map(), this._profileProviders.set(e, i)), i.set(t, n), en(() => {
      i.delete(t), i.size === 0 && this._profileProviders.delete(e);
    });
  }
  async registerContributedProfile(e) {
    const t = await this.getPlatformKey(),
      n = await this._configurationService.getValue(`terminal.integrated.profiles.${t}`);
    if (typeof n == "object") {
      const i = {
        extensionIdentifier: e.extensionIdentifier,
        icon: e.options.icon,
        id: e.id,
        title: e.title,
        color: e.options.color
      };
      n[e.title] = i;
    }
    await this._configurationService.updateValue(`terminal.integrated.profiles.${t}`, n, 2);
  }
  async getContributedDefaultProfile(e) {
    if (e && !e.extHostTerminalId && !("executable" in e)) {
      const t = await this.getPlatformKey(),
        n = this._configurationService.getValue(`terminal.integrated.defaultProfile.${t}`);
      return this.contributedProfiles.find(r => r.title === n);
    }
  }
};
re([Bft(2e3)], tAr.prototype, "refreshAvailableProfiles", null), tAr = re([C(0, Tn), C(1, qt), C(2, VFm), C(3, Ua), C(4, Jd), C(5, nr), C(6, dz)], tAr);
function cEk(e, t) {
  return e.profileName === t.profileName && mV_(e.args, t.args) && e.color === t.color && gV_(e.icon, t.icon) && e.isAutoDetected === t.isAutoDetected && e.isDefault === t.isDefault && e.overrideName === t.overrideName && e.path === t.path;
}
function lEk(e, t) {
  return e.extensionIdentifier === t.extensionIdentifier && e.color === t.color && e.icon === t.icon && e.id === t.id && e.title === t.title;
}
nZt(), Urt(), un(FN, eMa, 1), un(N8, aMa, 1), un(Af, Dz, 1), un(a$e, dMa, 1), un(rP, pMa, 1), un(dz, eAr, 1), un(Cye, tAr, 1), ls(xQn.ID, xQn, ds.BlockStartup), ls(IQn.ID, IQn, ds.AfterRestored), KTk(), YTk(Wls), yn.as(Bh.EditorFactory).registerEditorSerializer(K8.ID, uMa), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(lMa, U1t, Bm.terminal), [new uc(K8)]), yn.as(X5t.DragAndDropContribution).register({
  dataFormatKey: "Terminals",
  getEditorInputs(e) {
    const t = [];
    try {
      const n = JSON.parse(e);
      for (const i of n) t.push({
        resource: Ae.parse(i)
      });
    } catch {}
    return t;
  },
  setData(e, t) {
    const n = e.filter(({
      resource: i
    }) => i.scheme === ft.vscodeTerminal);
    n.length && t.dataTransfer?.setData("Terminals", JSON.stringify(n.map(({
      resource: i
    }) => i.toString())));
  }
}), Qq_(), XTk(), eEk(), Hq_(), I(), Hr(), ut(), wm(), pr(), bd(), fT(), ZXt(), I(), eF(), Jt(), cw(), OE(), NE(), zo(), Ct(), we(), hi(), WFt(), Ar(), Qt(), ut(), Hp(), _6e(), mm(), ni(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), tr(), lo(), Vn(), Tw(), rf(), oc(), yC(), us(), bd(), fT(), jI(), rg(), wB(), BEt(), vHe(), W4o(), I(), Jt(), I$(), zo(), Ct(), we(), ut(), ni(), Sn(), dn(), ka(), yu(), nt(), Na(), Vn(), jI(), rg(), BEt(), Wsp(), odr();