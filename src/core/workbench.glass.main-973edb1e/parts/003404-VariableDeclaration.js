var wTb = class extends at {
  constructor(t, e, n) {
    super(), this.profilesHome = e, this.channel = n, this._profiles = [], this._onDidChangeProfiles = this._register(new Ze()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._profiles = t.map(i => wAe(i, this.profilesHome.scheme)), this._register(this.channel.listen("onDidChangeProfiles")(i => {
      const r = i.added.map(a => wAe(a, this.profilesHome.scheme)),
        s = i.removed.map(a => wAe(a, this.profilesHome.scheme)),
        o = i.updated.map(a => wAe(a, this.profilesHome.scheme));
      this._profiles = i.all.map(a => wAe(a, this.profilesHome.scheme)), this._onDidChangeProfiles.fire({
        added: r,
        removed: s,
        updated: o,
        all: this.profiles
      });
    })), this.onDidResetWorkspaces = this.channel.listen("onDidResetWorkspaces");
  }
  get defaultProfile() {
    return this.profiles[0];
  }
  get profiles() {
    return this._profiles;
  }
  async createNamedProfile(t, e, n) {
    const i = await this.channel.call("createNamedProfile", [t, e, n]);
    return wAe(i, this.profilesHome.scheme);
  }
  async createProfile(t, e, n, i) {
    const r = await this.channel.call("createProfile", [t, e, n, i]);
    return wAe(r, this.profilesHome.scheme);
  }
  async createTransientProfile(t) {
    const e = await this.channel.call("createTransientProfile", [t]);
    return wAe(e, this.profilesHome.scheme);
  }
  async setProfileForWorkspace(t, e) {
    await this.channel.call("setProfileForWorkspace", [t, e]);
  }
  removeProfile(t) {
    return this.channel.call("removeProfile", [t]);
  }
  async updateProfile(t, e) {
    const n = await this.channel.call("updateProfile", [t, e]);
    return wAe(n, this.profilesHome.scheme);
  }
  resetWorkspaces() {
    return this.channel.call("resetWorkspaces");
  }
  cleanUp() {
    return this.channel.call("cleanUp");
  }
  cleanUpTransientProfiles() {
    return this.channel.call("cleanUpTransientProfiles");
  }
};
bi();
var jHc = "associatedRemoteProfiles",
  WYs = Qn("IRemoteUserDataProfilesService"),
  $Hc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.environmentService = t, this.remoteAgentService = e, this.userDataProfilesService = n, this.userDataProfileService = i, this.storageService = r, this.logService = s, this.initPromise = this.init();
    }
    async init() {
      const t = this.remoteAgentService.getConnection();
      if (!t) return;
      const e = await this.remoteAgentService.getEnvironment();
      if (!e) return;
      this.remoteUserDataProfilesService = new wTb(e.profiles.all, e.profiles.home, t.getChannel("userDataProfiles")), this._register(this.userDataProfilesService.onDidChangeProfiles(i => this.onDidChangeLocalProfiles(i)));
      const n = await this.getAssociatedRemoteProfile(this.userDataProfileService.currentProfile, this.remoteUserDataProfilesService);
      n.isDefault || this.setAssociatedRemoteProfiles([...this.getAssociatedRemoteProfiles(), n.id]), this.cleanUp();
    }
    async onDidChangeLocalProfiles(t) {
      for (const e of t.removed) {
        const n = this.remoteUserDataProfilesService?.profiles.find(i => i.id === e.id);
        n && (await this.remoteUserDataProfilesService?.removeProfile(n));
      }
    }
    async getRemoteProfiles() {
      if (await this.initPromise, !this.remoteUserDataProfilesService) throw new uD("Remote profiles service not available in the current window");
      return this.remoteUserDataProfilesService.profiles;
    }
    async getRemoteProfile(t) {
      if (await this.initPromise, !this.remoteUserDataProfilesService) throw new uD("Remote profiles service not available in the current window");
      return this.getAssociatedRemoteProfile(t, this.remoteUserDataProfilesService);
    }
    async getAssociatedRemoteProfile(t, e) {
      if (t.isDefault) return e.defaultProfile;
      let n = e.profiles.find(i => i.id === t.id);
      return n || (n = await e.createProfile(t.id, t.name, {
        transient: t.isTransient,
        useDefaultFlags: t.useDefaultFlags
      }), this.setAssociatedRemoteProfiles([...this.getAssociatedRemoteProfiles(), this.userDataProfileService.currentProfile.id])), n;
    }
    getAssociatedRemoteProfiles() {
      return this.environmentService.remoteAuthority ? this.parseAssociatedRemoteProfiles()[this.environmentService.remoteAuthority] ?? [] : [];
    }
    setAssociatedRemoteProfiles(t) {
      if (this.environmentService.remoteAuthority) {
        const e = this.parseAssociatedRemoteProfiles();
        t = Tk(t), t.length ? e[this.environmentService.remoteAuthority] = t : delete e[this.environmentService.remoteAuthority], Object.keys(e).length ? this.storageService.store(jHc, JSON.stringify(e), -1, 1) : this.storageService.remove(jHc, -1);
      }
    }
    parseAssociatedRemoteProfiles() {
      if (this.environmentService.remoteAuthority) {
        const t = this.storageService.get(jHc, -1);
        try {
          return t ? JSON.parse(t) : {};
        } catch (e) {
          this.logService.error(e);
        }
      }
      return {};
    }
    async cleanUp() {
      const t = [];
      for (const e of this.getAssociatedRemoteProfiles()) {
        const n = this.remoteUserDataProfilesService?.profiles.find(r => r.id === e);
        if (!n) continue;
        const i = this.userDataProfilesService.profiles.find(r => r.id === e);
        if (i) {
          i.name !== n.name && (await this.remoteUserDataProfilesService?.updateProfile(n, {
            name: i.name
          })), t.push(e);
          continue;
        }
        n && (await this.remoteUserDataProfilesService?.removeProfile(n));
      }
      this.setAssociatedRemoteProfiles(t);
    }
  };
$Hc = Ae([F(0, cs), F(1, Fh), F(2, dP), F(3, O0), F(4, yi), F(5, Ni)], $Hc), Cn(WYs, $Hc, 1), E(), If(), E(), kt();
var OVi = Qn("IRemoteExtensionsScannerService"),
  WXE = "remoteExtensionsScanner";
Ri(), Sn(), Rw(), ao(), Xi(), Un(), E(), kt();
var FVi = Qn("localizationService"),
  CTb = Qn("activeLanguageService");
FA();
var HHc = class {
  constructor(t, e, n, i, r, s, o) {
    this.remoteAgentService = t, this.environmentService = e, this.userDataProfileService = n, this.remoteUserDataProfilesService = i, this.activeLanguagePackService = r, this.extensionManagementService = s, this.logService = o;
  }
  whenExtensionsReady() {
    return this.withChannel(t => t.call("whenExtensionsReady"), {
      failed: []
    });
  }
  async scanExtensions() {
    try {
      const t = await this.activeLanguagePackService.getExtensionIdProvidingCurrentLocale();
      return await this.withChannel(async e => {
        const n = this.userDataProfileService.currentProfile.isDefault ? void 0 : (await this.remoteUserDataProfilesService.getRemoteProfile(this.userDataProfileService.currentProfile)).extensionsResource,
          i = await e.call("scanExtensions", [oM, n, this.extensionManagementService.getInstalledWorkspaceExtensionLocations(), this.environmentService.extensionDevelopmentLocationURI, t]);
        return i.forEach(r => {
          r.extensionLocation = st.revive(r.extensionLocation);
        }), i;
      }, []);
    } catch (t) {
      return this.logService.error(t), [];
    }
  }
  withChannel(t, e) {
    const n = this.remoteAgentService.getConnection();
    return n ? n.withChannel(WXE, i => t(i)) : Promise.resolve(e);
  }
};
HHc = Ae([F(0, Fh), F(1, cs), F(2, O0), F(3, WYs), F(4, CTb), F(5, NG), F(6, Ni)], HHc), Cn(OVi, HHc, 1), E(), Un(), kt(), qt(), Ve();
var TTb = Qn("embedderTerminalService"),
  GXE = class {
    constructor() {
      this._onDidCreateTerminal = new Ze(), this.onDidCreateTerminal = sn.buffer(this._onDidCreateTerminal.event);
    }
    createTerminal(t) {
      const e = {
        name: t.name,
        isFeatureTerminal: !0,
        customPtyImplementation(n, i, r) {
          return new qXE(n, t.pty);
        }
      };
      this._onDidCreateTerminal.fire(e);
    }
  },
  qXE = class extends at {
    constructor(t, e) {
      super(), this.id = t, this.shouldPersist = !1, this._onProcessReady = this._register(new Ze()), this.onProcessReady = this._onProcessReady.event, this._onDidChangeProperty = this._register(new Ze()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new Ze()), this.onProcessExit = this._onProcessExit.event, this._pty = e, this.onProcessData = this._pty.onDidWrite, this._pty.onDidClose && this._register(this._pty.onDidClose(n => this._onProcessExit.fire(n || void 0))), this._pty.onDidChangeName && this._register(this._pty.onDidChangeName(n => this._onDidChangeProperty.fire({
        type: "title",
        value: n
      })));
    }
    async start() {
      this._onProcessReady.fire({
        pid: -1,
        cwd: "",
        windowsPty: void 0
      }), this._pty.open();
    }
    shutdown() {
      this._pty.close();
    }
    input() {}
    sendSignal(t) {}
    async processBinary() {}
    resize() {}
    clearBuffer() {}
    acknowledgeDataEvent() {}
    async setUnicodeVersion() {}
    async getInitialCwd() {
      return "";
    }
    async getCwd() {
      return "";
    }
    refreshProperty(t) {
      throw new Error(`refreshProperty is not suppported in EmbedderTerminalProcess. property: ${t}`);
    }
    updateProperty(t, e) {
      throw new Error(`updateProperty is not suppported in EmbedderTerminalProcess. property: ${t}, value: ${e}`);
    }
  };
Cn(TTb, GXE, 1), G4(), Hle(), ZI(), E(), dk(), Vi(), er(), id(), To(), Ve(), US(), Un(), qt(), ta(), kt(), E(), dk(), Vi(), er(), To(), Ve(), qt(), kt(), Sn(), ho(), Eo(), Rr(), na(), Xi(), hu(), cP();
function ETb(t) {
  return `${t}.hidden`;
}
var WHc = class extends at {
  constructor(t, e, n, i) {
    super(), this.viewContainerName = e, this.storageService = n, this._onDidChangeStoredState = this._register(new Ze()), this.onDidChangeStoredState = this._onDidChangeStoredState.event, this.logger = new A1(() => i.createLogger(vss, {
      name: _ss,
      group: usn
    })), this.globalViewsStateStorageId = ETb(t), this.workspaceViewsStateStorageId = t, this._register(this.storageService.onDidChangeValue(0, this.globalViewsStateStorageId, this._store)(() => this.onDidStorageChange())), this.state = this.initialize();
  }
  set(t, e) {
    this.state.set(t, e);
  }
  get(t) {
    return this.state.get(t);
  }
  updateState(t) {
    this.updateWorkspaceState(t), this.updateGlobalState(t);
  }
  updateWorkspaceState(t) {
    const e = this.getStoredWorkspaceState();
    for (const n of t) {
      const i = this.get(n.id);
      i && (e[n.id] = {
        collapsed: !!i.collapsed,
        isHidden: !i.visibleWorkspace,
        size: i.size,
        order: n.workspace && i ? i.order : void 0
      });
    }
    Object.keys(e).length > 0 ? this.storageService.store(this.workspaceViewsStateStorageId, JSON.stringify(e), 1, 1) : this.storageService.remove(this.workspaceViewsStateStorageId, 1);
  }
  updateGlobalState(t) {
    const e = this.getStoredGlobalState();
    for (const n of t) {
      const i = this.get(n.id);
      e.set(n.id, {
        id: n.id,
        isHidden: i && n.canToggleVisibility ? !i.visibleGlobal : !1,
        order: !n.workspace && i ? i.order : void 0
      });
    }
    this.setStoredGlobalState(e);
  }
  onDidStorageChange() {
    if (this.globalViewsStatesValue !== this.getStoredGlobalViewsStatesValue()) {
      this._globalViewsStatesValue = void 0;
      const t = this.getStoredGlobalState(),
        e = this.getStoredWorkspaceState(),
        n = [];
      for (const [i, r] of t) {
        const s = this.get(i);
        if (s) s.visibleGlobal !== !r.isHidden && (r.isHidden || this.logger.value.trace(`View visibility state changed: ${i} is now visible`, this.viewContainerName), n.push({
          id: i,
          visible: !r.isHidden
        }));else {
          const o = e[i];
          this.set(i, {
            active: !1,
            visibleGlobal: !r.isHidden,
            visibleWorkspace: Dv(o?.isHidden) ? void 0 : !o?.isHidden,
            collapsed: o?.collapsed,
            order: o?.order,
            size: o?.size
          });
        }
      }
      if (n.length) {
        this._onDidChangeStoredState.fire(n);
        for (const i of n) {
          const r = this.get(i.id);
          r && (r.visibleGlobal = i.visible);
        }
      }
    }
  }
  initialize() {
    const t = new Map(),
      e = this.getStoredWorkspaceState();
    for (const o of Object.keys(e)) {
      const a = e[o];
      t.set(o, {
        active: !1,
        visibleGlobal: void 0,
        visibleWorkspace: Dv(a.isHidden) ? void 0 : !a.isHidden,
        collapsed: a.collapsed,
        order: a.order,
        size: a.size
      });
    }
    const n = this.storageService.get(this.globalViewsStateStorageId, 1, "[]"),
      {
        state: i
      } = this.parseStoredGlobalState(n);
    if (i.size > 0) {
      for (const {
        id: o,
        isHidden: a
      } of i.values()) {
        const l = t.get(o);
        l ? Dv(l.visibleWorkspace) && (l.visibleWorkspace = !a) : t.set(o, {
          active: !1,
          collapsed: void 0,
          visibleGlobal: void 0,
          visibleWorkspace: !a
        });
      }
      this.storageService.remove(this.globalViewsStateStorageId, 1);
    }
    const {
      state: r,
      hasDuplicates: s
    } = this.parseStoredGlobalState(this.globalViewsStatesValue);
    s && this.setStoredGlobalState(r);
    for (const {
      id: o,
      isHidden: a,
      order: l
    } of r.values()) {
      const c = t.get(o);
      c ? (c.visibleGlobal = !a, Dv(l) || (c.order = l)) : t.set(o, {
        active: !1,
        visibleGlobal: !a,
        order: l,
        collapsed: void 0,
        visibleWorkspace: void 0
      });
    }
    return t;
  }
  getStoredWorkspaceState() {
    return JSON.parse(this.storageService.get(this.workspaceViewsStateStorageId, 1, "{}"));
  }
  getStoredGlobalState() {
    return this.parseStoredGlobalState(this.globalViewsStatesValue).state;
  }
  setStoredGlobalState(t) {
    this.globalViewsStatesValue = JSON.stringify([...t.values()]);
  }
  parseStoredGlobalState(t) {
    const e = JSON.parse(t);
    let n = !1;
    return {
      state: e.reduce((r, s) => (typeof s == "string" ? (n = n || r.has(s), r.set(s, {
        id: s,
        isHidden: !0
      })) : (n = n || r.has(s.id), r.set(s.id, s)), r), new Map()),
      hasDuplicates: n
    };
  }
  get globalViewsStatesValue() {
    return this._globalViewsStatesValue || (this._globalViewsStatesValue = this.getStoredGlobalViewsStatesValue()), this._globalViewsStatesValue;
  }
  set globalViewsStatesValue(t) {
    this.globalViewsStatesValue !== t && (this._globalViewsStatesValue = t, this.setStoredGlobalViewsStatesValue(t));
  }
  getStoredGlobalViewsStatesValue() {
    return this.storageService.get(this.globalViewsStateStorageId, 0, "[]");
  }
  setStoredGlobalViewsStatesValue(t) {
    this.storageService.store(this.globalViewsStateStorageId, t, 0, 0);
  }
};
WHc = Ae([F(2, yi), F(3, gA)], WHc);
var GHc = class extends at {
  constructor(t, e, n, i) {
    super(), this.viewContainer = t, this.contextKeyService = n, this.contextKeys = new WPo(), this.viewDescriptorItems = [], this._onDidChangeContainerInfo = this._register(new Ze()), this.onDidChangeContainerInfo = this._onDidChangeContainerInfo.event, this._onDidChangeAllViewDescriptors = this._register(new Ze()), this.onDidChangeAllViewDescriptors = this._onDidChangeAllViewDescriptors.event, this._onDidChangeActiveViewDescriptors = this._register(new Ze()), this.onDidChangeActiveViewDescriptors = this._onDidChangeActiveViewDescriptors.event, this._onDidAddVisibleViewDescriptors = this._register(new Ze()), this.onDidAddVisibleViewDescriptors = this._onDidAddVisibleViewDescriptors.event, this._onDidRemoveVisibleViewDescriptors = this._register(new Ze()), this.onDidRemoveVisibleViewDescriptors = this._onDidRemoveVisibleViewDescriptors.event, this._onDidMoveVisibleViewDescriptors = this._register(new Ze()), this.onDidMoveVisibleViewDescriptors = this._onDidMoveVisibleViewDescriptors.event, this.logger = new A1(() => i.createLogger(vss, {
      name: _ss,
      group: usn
    })), this._register(sn.filter(n.onDidChangeContext, r => r.affectsSome(this.contextKeys))(() => this.onDidChangeContext())), this.viewDescriptorsState = this._register(e.createInstance(WHc, t.storageId || `${t.id}.state`, typeof t.title == "string" ? t.title : t.title.original)), this._register(this.viewDescriptorsState.onDidChangeStoredState(r => this.updateVisibility(r))), this.updateContainerInfo();
  }
  get title() {
    return this._title;
  }
  get icon() {
    return this._icon;
  }
  get keybindingId() {
    return this._keybindingId;
  }
  get allViewDescriptors() {
    return this.viewDescriptorItems.map(t => t.viewDescriptor);
  }
  get activeViewDescriptors() {
    return this.viewDescriptorItems.filter(t => t.state.active).map(t => t.viewDescriptor);
  }
  get visibleViewDescriptors() {
    return this.viewDescriptorItems.filter(t => this.isViewDescriptorVisible(t)).map(t => t.viewDescriptor);
  }
  updateContainerInfo() {
    const t = this.viewContainer.alwaysUseContainerInfo || this.visibleViewDescriptors.length === 0 || this.visibleViewDescriptors.some(a => Ui.as(uC.ViewsRegistry).getViewContainer(a.id) === this.viewContainer),
      e = t ? typeof this.viewContainer.title == "string" ? this.viewContainer.title : this.viewContainer.title.value : this.visibleViewDescriptors[0]?.containerTitle || this.visibleViewDescriptors[0]?.name?.value || "";
    let n = !1;
    this._title !== e && (this._title = e, n = !0);
    const i = t ? this.viewContainer.icon : this.visibleViewDescriptors[0]?.containerIcon || bss;
    let r = !1;
    this.isEqualIcon(i) || (this._icon = i, r = !0);
    const s = this.viewContainer.openCommandActionDescriptor?.id ?? this.activeViewDescriptors.find(a => a.openCommandActionDescriptor)?.openCommandActionDescriptor?.id;
    let o = !1;
    this._keybindingId !== s && (this._keybindingId = s, o = !0), (n || r || o) && this._onDidChangeContainerInfo.fire({
      title: n,
      icon: r,
      keybindingId: o
    });
  }
  isEqualIcon(t) {
    return st.isUri(t) ? st.isUri(this._icon) && Xc(t, this._icon) : ni.isThemeIcon(t) ? ni.isThemeIcon(this._icon) && ni.isEqual(t, this._icon) : t === this._icon;
  }
  isVisible(t) {
    const e = this.viewDescriptorItems.find(n => n.viewDescriptor.id === t);
    if (!e) throw new Error(`Unknown view ${t}`);
    return this.isViewDescriptorVisible(e);
  }
  setVisible(t, e) {
    this.updateVisibility([{
      id: t,
      visible: e
    }]);
  }
  updateVisibility(t) {
    const e = xm(t.filter(({
        visible: r
      }) => !r).map(({
        id: r
      }) => this.findAndIgnoreIfNotFound(r))),
      n = [];
    for (const {
      viewDescriptorItem: r,
      visibleIndex: s
    } of e) this.updateViewDescriptorItemVisibility(r, !1) && n.push({
      viewDescriptor: r.viewDescriptor,
      index: s
    });
    n.length && this.broadCastRemovedVisibleViewDescriptors(n);
    const i = [];
    for (const {
      id: r,
      visible: s
    } of t) {
      if (!s) continue;
      const o = this.findAndIgnoreIfNotFound(r);
      if (!o) continue;
      const {
        viewDescriptorItem: a,
        visibleIndex: l
      } = o;
      this.updateViewDescriptorItemVisibility(a, !0) && i.push({
        index: l,
        viewDescriptor: a.viewDescriptor,
        size: a.state.size,
        collapsed: !!a.state.collapsed
      });
    }
    i.length && this.broadCastAddedVisibleViewDescriptors(i);
  }
  updateViewDescriptorItemVisibility(t, e) {
    return !t.viewDescriptor.canToggleVisibility || this.isViewDescriptorVisibleWhenActive(t) === e ? !1 : (t.viewDescriptor.workspace ? t.state.visibleWorkspace = e : (t.state.visibleGlobal = e, e && this.logger.value.trace(`Showing view ${t.viewDescriptor.id} in the container ${this.viewContainer.id}`)), this.isViewDescriptorVisible(t) === e);
  }
  isCollapsed(t) {
    return !!this.find(t).viewDescriptorItem.state.collapsed;
  }
  setCollapsed(t, e) {
    const {
      viewDescriptorItem: n
    } = this.find(t);
    n.state.collapsed !== e && (n.state.collapsed = e), this.viewDescriptorsState.updateState(this.allViewDescriptors);
  }
  getSize(t) {
    return this.find(t).viewDescriptorItem.state.size;
  }
  setSizes(t) {
    for (const {
      id: e,
      size: n
    } of t) {
      const {
        viewDescriptorItem: i
      } = this.find(e);
      i.state.size !== n && (i.state.size = n);
    }
    this.viewDescriptorsState.updateState(this.allViewDescriptors);
  }
  move(t, e) {
    const n = this.viewDescriptorItems.findIndex(o => o.viewDescriptor.id === t),
      i = this.viewDescriptorItems.findIndex(o => o.viewDescriptor.id === e),
      r = this.viewDescriptorItems[n],
      s = this.viewDescriptorItems[i];
    KYy(this.viewDescriptorItems, n, i);
    for (let o = 0; o < this.viewDescriptorItems.length; o++) this.viewDescriptorItems[o].state.order = o;
    this.broadCastMovedViewDescriptors({
      index: n,
      viewDescriptor: r.viewDescriptor
    }, {
      index: i,
      viewDescriptor: s.viewDescriptor
    });
  }
  add(t) {
    const e = [];
    for (const r of t) {
      const s = r.viewDescriptor;
      if (s.when) for (const a of s.when.keys()) this.contextKeys.add(a);
      let o = this.viewDescriptorsState.get(s.id);
      if (o) {
        if (s.workspace) o.visibleWorkspace = G0(r.visible) ? G0(o.visibleWorkspace) ? !s.hideByDefault : o.visibleWorkspace : r.visible;else {
          const a = o.visibleGlobal;
          o.visibleGlobal = G0(r.visible) ? G0(o.visibleGlobal) ? !s.hideByDefault : o.visibleGlobal : r.visible, o.visibleGlobal && !a && this.logger.value.trace(`Added view ${s.id} in the container ${this.viewContainer.id} and showing it.`, `${a}`, `${s.hideByDefault}`, `${r.visible}`);
        }
        o.collapsed = G0(r.collapsed) ? G0(o.collapsed) ? !!s.collapsed : o.collapsed : r.collapsed;
      } else o = {
        active: !1,
        visibleGlobal: G0(r.visible) ? !s.hideByDefault : r.visible,
        visibleWorkspace: G0(r.visible) ? !s.hideByDefault : r.visible,
        collapsed: G0(r.collapsed) ? !!s.collapsed : r.collapsed
      };
      this.viewDescriptorsState.set(s.id, o), o.active = this.contextKeyService.contextMatchesRules(s.when), e.push({
        viewDescriptor: s,
        state: o
      });
    }
    this.viewDescriptorItems.push(...e), this.viewDescriptorItems.sort(this.compareViewDescriptors.bind(this)), this._onDidChangeAllViewDescriptors.fire({
      added: e.map(({
        viewDescriptor: r
      }) => r),
      removed: []
    });
    const n = [];
    for (const r of e) r.state.active && n.push({
      viewDescriptorItem: r,
      visible: this.isViewDescriptorVisible(r)
    });
    n.length && this._onDidChangeActiveViewDescriptors.fire({
      added: n.map(({
        viewDescriptorItem: r
      }) => r.viewDescriptor),
      removed: []
    });
    const i = [];
    for (const {
      viewDescriptorItem: r,
      visible: s
    } of n) if (s && this.isViewDescriptorVisible(r)) {
      const {
        visibleIndex: o
      } = this.find(r.viewDescriptor.id);
      i.push({
        index: o,
        viewDescriptor: r.viewDescriptor,
        size: r.state.size,
        collapsed: !!r.state.collapsed
      });
    }
    this.broadCastAddedVisibleViewDescriptors(i);
  }
  remove(t) {
    const e = [],
      n = [],
      i = [],
      r = [];
    for (const s of t) {
      if (s.when) for (const a of s.when.keys()) this.contextKeys.delete(a);
      const o = this.viewDescriptorItems.findIndex(a => a.viewDescriptor.id === s.id);
      if (o !== -1) {
        e.push(s);
        const a = this.viewDescriptorItems[o];
        if (a.state.active && i.push(a.viewDescriptor), this.isViewDescriptorVisible(a)) {
          const {
            visibleIndex: l
          } = this.find(a.viewDescriptor.id);
          r.push({
            index: l,
            viewDescriptor: a.viewDescriptor
          });
        }
        n.push(a);
      }
    }
    n.forEach(s => this.viewDescriptorItems.splice(this.viewDescriptorItems.indexOf(s), 1)), this.broadCastRemovedVisibleViewDescriptors(r), i.length && this._onDidChangeActiveViewDescriptors.fire({
      added: [],
      removed: i
    }), e.length && this._onDidChangeAllViewDescriptors.fire({
      added: [],
      removed: e
    });
  }
  onDidChangeContext() {
    const t = [],
      e = [];
    for (const r of this.viewDescriptorItems) {
      const s = r.state.active,
        o = this.contextKeyService.contextMatchesRules(r.viewDescriptor.when);
      s !== o && (o ? t.push({
        item: r,
        visibleWhenActive: this.isViewDescriptorVisibleWhenActive(r)
      }) : e.push(r));
    }
    const n = [];
    for (const r of e) if (this.isViewDescriptorVisible(r)) {
      const {
        visibleIndex: s
      } = this.find(r.viewDescriptor.id);
      n.push({
        index: s,
        viewDescriptor: r.viewDescriptor
      });
    }
    e.forEach(r => r.state.active = !1), t.forEach(({
      item: r
    }) => r.state.active = !0), this.broadCastRemovedVisibleViewDescriptors(n), (t.length || e.length) && this._onDidChangeActiveViewDescriptors.fire({
      added: t.map(({
        item: r
      }) => r.viewDescriptor),
      removed: e.map(r => r.viewDescriptor)
    });
    const i = [];
    for (const {
      item: r,
      visibleWhenActive: s
    } of t) if (s && this.isViewDescriptorVisible(r)) {
      const {
        visibleIndex: o
      } = this.find(r.viewDescriptor.id);
      i.push({
        index: o,
        viewDescriptor: r.viewDescriptor,
        size: r.state.size,
        collapsed: !!r.state.collapsed
      });
    }
    this.broadCastAddedVisibleViewDescriptors(i);
  }
  broadCastAddedVisibleViewDescriptors(t) {
    t.length && (this._onDidAddVisibleViewDescriptors.fire(t.sort((e, n) => e.index - n.index)), this.updateState(`Added views:${t.map(e => e.viewDescriptor.id).join(",")} in ${this.viewContainer.id}`));
  }
  broadCastRemovedVisibleViewDescriptors(t) {
    t.length && (this._onDidRemoveVisibleViewDescriptors.fire(t.sort((e, n) => n.index - e.index)), this.updateState(`Removed views:${t.map(e => e.viewDescriptor.id).join(",")} from ${this.viewContainer.id}`));
  }
  broadCastMovedViewDescriptors(t, e) {
    this._onDidMoveVisibleViewDescriptors.fire({
      from: t,
      to: e
    }), this.updateState(`Moved view ${t.viewDescriptor.id} to ${e.viewDescriptor.id} in ${this.viewContainer.id}`);
  }
  updateState(t) {
    this.logger.value.trace(t), this.viewDescriptorsState.updateState(this.allViewDescriptors), this.updateContainerInfo();
  }
  isViewDescriptorVisible(t) {
    return t.state.active ? this.isViewDescriptorVisibleWhenActive(t) : !1;
  }
  isViewDescriptorVisibleWhenActive(t) {
    return t.viewDescriptor.workspace ? !!t.state.visibleWorkspace : !!t.state.visibleGlobal;
  }
  find(t) {
    const e = this.findAndIgnoreIfNotFound(t);
    if (e) return e;
    throw new Error(`view descriptor ${t} not found`);
  }
  findAndIgnoreIfNotFound(t) {
    for (let e = 0, n = 0; e < this.viewDescriptorItems.length; e++) {
      const i = this.viewDescriptorItems[e];
      if (i.viewDescriptor.id === t) return {
        index: e,
        visibleIndex: n,
        viewDescriptorItem: i
      };
      this.isViewDescriptorVisible(i) && n++;
    }
  }
  compareViewDescriptors(t, e) {
    return t.viewDescriptor.id === e.viewDescriptor.id ? 0 : this.getViewOrder(t) - this.getViewOrder(e) || this.getGroupOrderResult(t.viewDescriptor, e.viewDescriptor);
  }
  getViewOrder(t) {
    const e = typeof t.state.order == "number" ? t.state.order : t.viewDescriptor.order;
    return typeof e == "number" ? e : Number.MAX_VALUE;
  }
  getGroupOrderResult(t, e) {
    return !t.group || !e.group || t.group === e.group ? 0 : t.group < e.group ? -1 : 1;
  }
};
GHc = Ae([F(1, _n), F(2, Dr), F(3, gA)], GHc), ss(), Lt(), Xi(), cP(), YT(), yX();
function ITb(t) {
  return `${t}.state`;
}