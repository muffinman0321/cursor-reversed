var u_m = class extends Ee {
  constructor(e, t, n) {
    super(), this.profilesHome = t, this.channel = n, this._profiles = [], this._onDidChangeProfiles = this._register(new be()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._profiles = e.map(i => ave(i, this.profilesHome.scheme)), this._register(this.channel.listen("onDidChangeProfiles")(i => {
      const r = i.added.map(a => ave(a, this.profilesHome.scheme)),
        s = i.removed.map(a => ave(a, this.profilesHome.scheme)),
        o = i.updated.map(a => ave(a, this.profilesHome.scheme));
      this._profiles = i.all.map(a => ave(a, this.profilesHome.scheme)), this._onDidChangeProfiles.fire({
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
  async createNamedProfile(e, t, n) {
    const i = await this.channel.call("createNamedProfile", [e, t, n]);
    return ave(i, this.profilesHome.scheme);
  }
  async createProfile(e, t, n, i) {
    const r = await this.channel.call("createProfile", [e, t, n, i]);
    return ave(r, this.profilesHome.scheme);
  }
  async createTransientProfile(e) {
    const t = await this.channel.call("createTransientProfile", [e]);
    return ave(t, this.profilesHome.scheme);
  }
  async setProfileForWorkspace(e, t) {
    await this.channel.call("setProfileForWorkspace", [e, t]);
  }
  removeProfile(e) {
    return this.channel.call("removeProfile", [e]);
  }
  async updateProfile(e, t) {
    const n = await this.channel.call("updateProfile", [e, t]);
    return ave(n, this.profilesHome.scheme);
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
ii();
var yga = "associatedRemoteProfiles",
  $0r = vn("IRemoteUserDataProfilesService"),
  Sga = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.environmentService = e, this.remoteAgentService = t, this.userDataProfilesService = n, this.userDataProfileService = i, this.storageService = r, this.logService = s, this.initPromise = this.init();
    }
    async init() {
      const e = this.remoteAgentService.getConnection();
      if (!e) return;
      const t = await this.remoteAgentService.getEnvironment();
      if (!t) return;
      this.remoteUserDataProfilesService = new u_m(t.profiles.all, t.profiles.home, e.getChannel("userDataProfiles")), this._register(this.userDataProfilesService.onDidChangeProfiles(i => this.onDidChangeLocalProfiles(i)));
      const n = await this.getAssociatedRemoteProfile(this.userDataProfileService.currentProfile, this.remoteUserDataProfilesService);
      n.isDefault || this.setAssociatedRemoteProfiles([...this.getAssociatedRemoteProfiles(), n.id]), this.cleanUp();
    }
    async onDidChangeLocalProfiles(e) {
      for (const t of e.removed) {
        const n = this.remoteUserDataProfilesService?.profiles.find(i => i.id === t.id);
        n && (await this.remoteUserDataProfilesService?.removeProfile(n));
      }
    }
    async getRemoteProfiles() {
      if (await this.initPromise, !this.remoteUserDataProfilesService) throw new $T("Remote profiles service not available in the current window");
      return this.remoteUserDataProfilesService.profiles;
    }
    async getRemoteProfile(e) {
      if (await this.initPromise, !this.remoteUserDataProfilesService) throw new $T("Remote profiles service not available in the current window");
      return this.getAssociatedRemoteProfile(e, this.remoteUserDataProfilesService);
    }
    async getAssociatedRemoteProfile(e, t) {
      if (e.isDefault) return t.defaultProfile;
      let n = t.profiles.find(i => i.id === e.id);
      return n || (n = await t.createProfile(e.id, e.name, {
        transient: e.isTransient,
        useDefaultFlags: e.useDefaultFlags
      }), this.setAssociatedRemoteProfiles([...this.getAssociatedRemoteProfiles(), this.userDataProfileService.currentProfile.id])), n;
    }
    getAssociatedRemoteProfiles() {
      return this.environmentService.remoteAuthority ? this.parseAssociatedRemoteProfiles()[this.environmentService.remoteAuthority] ?? [] : [];
    }
    setAssociatedRemoteProfiles(e) {
      if (this.environmentService.remoteAuthority) {
        const t = this.parseAssociatedRemoteProfiles();
        e = eg(e), e.length ? t[this.environmentService.remoteAuthority] = e : delete t[this.environmentService.remoteAuthority], Object.keys(t).length ? this.storageService.store(yga, JSON.stringify(t), -1, 1) : this.storageService.remove(yga, -1);
      }
    }
    parseAssociatedRemoteProfiles() {
      if (this.environmentService.remoteAuthority) {
        const e = this.storageService.get(yga, -1);
        try {
          return e ? JSON.parse(e) : {};
        } catch (t) {
          this.logService.error(t);
        }
      }
      return {};
    }
    async cleanUp() {
      const e = [];
      for (const t of this.getAssociatedRemoteProfiles()) {
        const n = this.remoteUserDataProfilesService?.profiles.find(r => r.id === t);
        if (!n) continue;
        const i = this.userDataProfilesService.profiles.find(r => r.id === t);
        if (i) {
          i.name !== n.name && (await this.remoteUserDataProfilesService?.updateProfile(n, {
            name: i.name
          })), e.push(t);
          continue;
        }
        n && (await this.remoteUserDataProfilesService?.removeProfile(n));
      }
      this.setAssociatedRemoteProfiles(e);
    }
  };
Sga = re([C(0, nr), C(1, Jd), C(2, zb), C(3, Z_), C(4, _n), C(5, Gn)], Sga), un($0r, Sga, 1), I(), Mp(), I(), nt();
var pzn = vn("IRemoteExtensionsScannerService"),
  zBS = "remoteExtensionsScanner";
qn(), Qt(), py(), jr(), Xn(), Mn(), I(), nt();
var Xtn = vn("localizationService"),
  d_m = vn("activeLanguageService");
ES();
var kga = class {
  constructor(e, t, n, i, r, s, o) {
    this.remoteAgentService = e, this.environmentService = t, this.userDataProfileService = n, this.remoteUserDataProfilesService = i, this.activeLanguagePackService = r, this.extensionManagementService = s, this.logService = o;
  }
  whenExtensionsReady() {
    return this.withChannel(e => e.call("whenExtensionsReady"), {
      failed: []
    });
  }
  async scanExtensions() {
    try {
      const e = await this.activeLanguagePackService.getExtensionIdProvidingCurrentLocale();
      return await this.withChannel(async t => {
        const n = this.userDataProfileService.currentProfile.isDefault ? void 0 : (await this.remoteUserDataProfilesService.getRemoteProfile(this.userDataProfileService.currentProfile)).extensionsResource,
          i = await t.call("scanExtensions", [nw, n, this.extensionManagementService.getInstalledWorkspaceExtensionLocations(), this.environmentService.extensionDevelopmentLocationURI, e]);
        return i.forEach(r => {
          r.extensionLocation = Ae.revive(r.extensionLocation);
        }), i;
      }, []);
    } catch (e) {
      return this.logService.error(e), [];
    }
  }
  withChannel(e, t) {
    const n = this.remoteAgentService.getConnection();
    return n ? n.withChannel(zBS, i => e(i)) : Promise.resolve(t);
  }
};
kga = re([C(0, Jd), C(1, nr), C(2, Z_), C(3, $0r), C(4, d_m), C(5, aP), C(6, Gn)], kga), un(pzn, kga, 1), I(), Mn(), nt(), Ct(), we();
var h_m = vn("embedderTerminalService"),
  KBS = class {
    constructor() {
      this._onDidCreateTerminal = new be(), this.onDidCreateTerminal = It.buffer(this._onDidCreateTerminal.event);
    }
    createTerminal(e) {
      const t = {
        name: e.name,
        isFeatureTerminal: !0,
        customPtyImplementation(n, i, r) {
          return new YBS(n, e.pty);
        }
      };
      this._onDidCreateTerminal.fire(t);
    }
  },
  YBS = class extends Ee {
    constructor(e, t) {
      super(), this.id = e, this.shouldPersist = !1, this._onProcessReady = this._register(new be()), this.onProcessReady = this._onProcessReady.event, this._onDidChangeProperty = this._register(new be()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new be()), this.onProcessExit = this._onProcessExit.event, this._pty = t, this.onProcessData = this._pty.onDidWrite, this._pty.onDidClose && this._register(this._pty.onDidClose(n => this._onProcessExit.fire(n || void 0))), this._pty.onDidChangeName && this._register(this._pty.onDidChangeName(n => this._onDidChangeProperty.fire({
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
    sendSignal(e) {}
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
    refreshProperty(e) {
      throw new Error(`refreshProperty is not suppported in EmbedderTerminalProcess. property: ${e}`);
    }
    updateProperty(e, t) {
      throw new Error(`updateProperty is not suppported in EmbedderTerminalProcess. property: ${e}, value: ${t}`);
    }
  };
un(h_m, KBS, 1), gL(), aE(), I(), bd(), dn(), Vn(), mc(), pr(), we(), wm(), Mn(), Ct(), eo(), nt(), I(), bd(), dn(), Vn(), pr(), we(), Ct(), nt(), Qt(), br(), Ir(), Ui(), Ar(), Xn(), lc(), zC();
function p_m(e) {
  return `${e}.hidden`;
}
var wga = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.viewContainerName = t, this.storageService = n, this._onDidChangeStoredState = this._register(new be()), this.onDidChangeStoredState = this._onDidChangeStoredState.event, this.logger = new zf(() => i.createLogger(cQi, {
      name: lQi,
      group: $xt
    })), this.globalViewsStateStorageId = p_m(e), this.workspaceViewsStateStorageId = e, this._register(this.storageService.onDidChangeValue(0, this.globalViewsStateStorageId, this._store)(() => this.onDidStorageChange())), this.state = this.initialize();
  }
  set(e, t) {
    this.state.set(e, t);
  }
  get(e) {
    return this.state.get(e);
  }
  updateState(e) {
    this.updateWorkspaceState(e), this.updateGlobalState(e);
  }
  updateWorkspaceState(e) {
    const t = this.getStoredWorkspaceState();
    for (const n of e) {
      const i = this.get(n.id);
      i && (t[n.id] = {
        collapsed: !!i.collapsed,
        isHidden: !i.visibleWorkspace,
        size: i.size,
        order: n.workspace && i ? i.order : void 0
      });
    }
    Object.keys(t).length > 0 ? this.storageService.store(this.workspaceViewsStateStorageId, JSON.stringify(t), 1, 1) : this.storageService.remove(this.workspaceViewsStateStorageId, 1);
  }
  updateGlobalState(e) {
    const t = this.getStoredGlobalState();
    for (const n of e) {
      const i = this.get(n.id);
      t.set(n.id, {
        id: n.id,
        isHidden: i && n.canToggleVisibility ? !i.visibleGlobal : !1,
        order: !n.workspace && i ? i.order : void 0
      });
    }
    this.setStoredGlobalState(t);
  }
  onDidStorageChange() {
    if (this.globalViewsStatesValue !== this.getStoredGlobalViewsStatesValue()) {
      this._globalViewsStatesValue = void 0;
      const e = this.getStoredGlobalState(),
        t = this.getStoredWorkspaceState(),
        n = [];
      for (const [i, r] of e) {
        const s = this.get(i);
        if (s) s.visibleGlobal !== !r.isHidden && (r.isHidden || this.logger.value.trace(`View visibility state changed: ${i} is now visible`, this.viewContainerName), n.push({
          id: i,
          visible: !r.isHidden
        }));else {
          const o = t[i];
          this.set(i, {
            active: !1,
            visibleGlobal: !r.isHidden,
            visibleWorkspace: dm(o?.isHidden) ? void 0 : !o?.isHidden,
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
    const e = new Map(),
      t = this.getStoredWorkspaceState();
    for (const o of Object.keys(t)) {
      const a = t[o];
      e.set(o, {
        active: !1,
        visibleGlobal: void 0,
        visibleWorkspace: dm(a.isHidden) ? void 0 : !a.isHidden,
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
        const c = e.get(o);
        c ? dm(c.visibleWorkspace) && (c.visibleWorkspace = !a) : e.set(o, {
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
      order: c
    } of r.values()) {
      const l = e.get(o);
      l ? (l.visibleGlobal = !a, dm(c) || (l.order = c)) : e.set(o, {
        active: !1,
        visibleGlobal: !a,
        order: c,
        collapsed: void 0,
        visibleWorkspace: void 0
      });
    }
    return e;
  }
  getStoredWorkspaceState() {
    return JSON.parse(this.storageService.get(this.workspaceViewsStateStorageId, 1, "{}"));
  }
  getStoredGlobalState() {
    return this.parseStoredGlobalState(this.globalViewsStatesValue).state;
  }
  setStoredGlobalState(e) {
    this.globalViewsStatesValue = JSON.stringify([...e.values()]);
  }
  parseStoredGlobalState(e) {
    const t = JSON.parse(e);
    let n = !1;
    return {
      state: t.reduce((r, s) => (typeof s == "string" ? (n = n || r.has(s), r.set(s, {
        id: s,
        isHidden: !0
      })) : (n = n || r.has(s.id), r.set(s.id, s)), r), new Map()),
      hasDuplicates: n
    };
  }
  get globalViewsStatesValue() {
    return this._globalViewsStatesValue || (this._globalViewsStatesValue = this.getStoredGlobalViewsStatesValue()), this._globalViewsStatesValue;
  }
  set globalViewsStatesValue(e) {
    this.globalViewsStatesValue !== e && (this._globalViewsStatesValue = e, this.setStoredGlobalViewsStatesValue(e));
  }
  getStoredGlobalViewsStatesValue() {
    return this.storageService.get(this.globalViewsStateStorageId, 0, "[]");
  }
  setStoredGlobalViewsStatesValue(e) {
    this.storageService.store(this.globalViewsStateStorageId, e, 0, 0);
  }
};
wga = re([C(2, _n), C(3, c1)], wga);
var Cga = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.viewContainer = e, this.contextKeyService = n, this.contextKeys = new Xes(), this.viewDescriptorItems = [], this._onDidChangeContainerInfo = this._register(new be()), this.onDidChangeContainerInfo = this._onDidChangeContainerInfo.event, this._onDidChangeAllViewDescriptors = this._register(new be()), this.onDidChangeAllViewDescriptors = this._onDidChangeAllViewDescriptors.event, this._onDidChangeActiveViewDescriptors = this._register(new be()), this.onDidChangeActiveViewDescriptors = this._onDidChangeActiveViewDescriptors.event, this._onDidAddVisibleViewDescriptors = this._register(new be()), this.onDidAddVisibleViewDescriptors = this._onDidAddVisibleViewDescriptors.event, this._onDidRemoveVisibleViewDescriptors = this._register(new be()), this.onDidRemoveVisibleViewDescriptors = this._onDidRemoveVisibleViewDescriptors.event, this._onDidMoveVisibleViewDescriptors = this._register(new be()), this.onDidMoveVisibleViewDescriptors = this._onDidMoveVisibleViewDescriptors.event, this.logger = new zf(() => i.createLogger(cQi, {
      name: lQi,
      group: $xt
    })), this._register(It.filter(n.onDidChangeContext, r => r.affectsSome(this.contextKeys))(() => this.onDidChangeContext())), this.viewDescriptorsState = this._register(t.createInstance(wga, e.storageId || `${e.id}.state`, typeof e.title == "string" ? e.title : e.title.original)), this._register(this.viewDescriptorsState.onDidChangeStoredState(r => this.updateVisibility(r))), this.updateContainerInfo();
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
    return this.viewDescriptorItems.map(e => e.viewDescriptor);
  }
  get activeViewDescriptors() {
    return this.viewDescriptorItems.filter(e => e.state.active).map(e => e.viewDescriptor);
  }
  get visibleViewDescriptors() {
    return this.viewDescriptorItems.filter(e => this.isViewDescriptorVisible(e)).map(e => e.viewDescriptor);
  }
  updateContainerInfo() {
    const e = this.viewContainer.alwaysUseContainerInfo || this.visibleViewDescriptors.length === 0 || this.visibleViewDescriptors.some(a => yn.as(Am.ViewsRegistry).getViewContainer(a.id) === this.viewContainer),
      t = e ? typeof this.viewContainer.title == "string" ? this.viewContainer.title : this.viewContainer.title.value : this.visibleViewDescriptors[0]?.containerTitle || this.visibleViewDescriptors[0]?.name?.value || "";
    let n = !1;
    this._title !== t && (this._title = t, n = !0);
    const i = e ? this.viewContainer.icon : this.visibleViewDescriptors[0]?.containerIcon || uQi;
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
  isEqualIcon(e) {
    return Ae.isUri(e) ? Ae.isUri(this._icon) && xc(e, this._icon) : Ft.isThemeIcon(e) ? Ft.isThemeIcon(this._icon) && Ft.isEqual(e, this._icon) : e === this._icon;
  }
  isVisible(e) {
    const t = this.viewDescriptorItems.find(n => n.viewDescriptor.id === e);
    if (!t) throw new Error(`Unknown view ${e}`);
    return this.isViewDescriptorVisible(t);
  }
  setVisible(e, t) {
    this.updateVisibility([{
      id: e,
      visible: t
    }]);
  }
  updateVisibility(e) {
    const t = id(e.filter(({
        visible: r
      }) => !r).map(({
        id: r
      }) => this.findAndIgnoreIfNotFound(r))),
      n = [];
    for (const {
      viewDescriptorItem: r,
      visibleIndex: s
    } of t) this.updateViewDescriptorItemVisibility(r, !1) && n.push({
      viewDescriptor: r.viewDescriptor,
      index: s
    });
    n.length && this.broadCastRemovedVisibleViewDescriptors(n);
    const i = [];
    for (const {
      id: r,
      visible: s
    } of e) {
      if (!s) continue;
      const o = this.findAndIgnoreIfNotFound(r);
      if (!o) continue;
      const {
        viewDescriptorItem: a,
        visibleIndex: c
      } = o;
      this.updateViewDescriptorItemVisibility(a, !0) && i.push({
        index: c,
        viewDescriptor: a.viewDescriptor,
        size: a.state.size,
        collapsed: !!a.state.collapsed
      });
    }
    i.length && this.broadCastAddedVisibleViewDescriptors(i);
  }
  updateViewDescriptorItemVisibility(e, t) {
    return !e.viewDescriptor.canToggleVisibility || this.isViewDescriptorVisibleWhenActive(e) === t ? !1 : (e.viewDescriptor.workspace ? e.state.visibleWorkspace = t : (e.state.visibleGlobal = t, t && this.logger.value.trace(`Showing view ${e.viewDescriptor.id} in the container ${this.viewContainer.id}`)), this.isViewDescriptorVisible(e) === t);
  }
  isCollapsed(e) {
    return !!this.find(e).viewDescriptorItem.state.collapsed;
  }
  setCollapsed(e, t) {
    const {
      viewDescriptorItem: n
    } = this.find(e);
    n.state.collapsed !== t && (n.state.collapsed = t), this.viewDescriptorsState.updateState(this.allViewDescriptors);
  }
  getSize(e) {
    return this.find(e).viewDescriptorItem.state.size;
  }
  setSizes(e) {
    for (const {
      id: t,
      size: n
    } of e) {
      const {
        viewDescriptorItem: i
      } = this.find(t);
      i.state.size !== n && (i.state.size = n);
    }
    this.viewDescriptorsState.updateState(this.allViewDescriptors);
  }
  move(e, t) {
    const n = this.viewDescriptorItems.findIndex(o => o.viewDescriptor.id === e),
      i = this.viewDescriptorItems.findIndex(o => o.viewDescriptor.id === t),
      r = this.viewDescriptorItems[n],
      s = this.viewDescriptorItems[i];
    v4g(this.viewDescriptorItems, n, i);
    for (let o = 0; o < this.viewDescriptorItems.length; o++) this.viewDescriptorItems[o].state.order = o;
    this.broadCastMovedViewDescriptors({
      index: n,
      viewDescriptor: r.viewDescriptor
    }, {
      index: i,
      viewDescriptor: s.viewDescriptor
    });
  }
  add(e) {
    const t = [];
    for (const r of e) {
      const s = r.viewDescriptor;
      if (s.when) for (const a of s.when.keys()) this.contextKeys.add(a);
      let o = this.viewDescriptorsState.get(s.id);
      if (o) {
        if (s.workspace) o.visibleWorkspace = wf(r.visible) ? wf(o.visibleWorkspace) ? !s.hideByDefault : o.visibleWorkspace : r.visible;else {
          const a = o.visibleGlobal;
          o.visibleGlobal = wf(r.visible) ? wf(o.visibleGlobal) ? !s.hideByDefault : o.visibleGlobal : r.visible, o.visibleGlobal && !a && this.logger.value.trace(`Added view ${s.id} in the container ${this.viewContainer.id} and showing it.`, `${a}`, `${s.hideByDefault}`, `${r.visible}`);
        }
        o.collapsed = wf(r.collapsed) ? wf(o.collapsed) ? !!s.collapsed : o.collapsed : r.collapsed;
      } else o = {
        active: !1,
        visibleGlobal: wf(r.visible) ? !s.hideByDefault : r.visible,
        visibleWorkspace: wf(r.visible) ? !s.hideByDefault : r.visible,
        collapsed: wf(r.collapsed) ? !!s.collapsed : r.collapsed
      };
      this.viewDescriptorsState.set(s.id, o), o.active = this.contextKeyService.contextMatchesRules(s.when), t.push({
        viewDescriptor: s,
        state: o
      });
    }
    this.viewDescriptorItems.push(...t), this.viewDescriptorItems.sort(this.compareViewDescriptors.bind(this)), this._onDidChangeAllViewDescriptors.fire({
      added: t.map(({
        viewDescriptor: r
      }) => r),
      removed: []
    });
    const n = [];
    for (const r of t) r.state.active && n.push({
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
  remove(e) {
    const t = [],
      n = [],
      i = [],
      r = [];
    for (const s of e) {
      if (s.when) for (const a of s.when.keys()) this.contextKeys.delete(a);
      const o = this.viewDescriptorItems.findIndex(a => a.viewDescriptor.id === s.id);
      if (o !== -1) {
        t.push(s);
        const a = this.viewDescriptorItems[o];
        if (a.state.active && i.push(a.viewDescriptor), this.isViewDescriptorVisible(a)) {
          const {
            visibleIndex: c
          } = this.find(a.viewDescriptor.id);
          r.push({
            index: c,
            viewDescriptor: a.viewDescriptor
          });
        }
        n.push(a);
      }
    }
    n.forEach(s => this.viewDescriptorItems.splice(this.viewDescriptorItems.indexOf(s), 1)), this.broadCastRemovedVisibleViewDescriptors(r), i.length && this._onDidChangeActiveViewDescriptors.fire({
      added: [],
      removed: i
    }), t.length && this._onDidChangeAllViewDescriptors.fire({
      added: [],
      removed: t
    });
  }
  onDidChangeContext() {
    const e = [],
      t = [];
    for (const r of this.viewDescriptorItems) {
      const s = r.state.active,
        o = this.contextKeyService.contextMatchesRules(r.viewDescriptor.when);
      s !== o && (o ? e.push({
        item: r,
        visibleWhenActive: this.isViewDescriptorVisibleWhenActive(r)
      }) : t.push(r));
    }
    const n = [];
    for (const r of t) if (this.isViewDescriptorVisible(r)) {
      const {
        visibleIndex: s
      } = this.find(r.viewDescriptor.id);
      n.push({
        index: s,
        viewDescriptor: r.viewDescriptor
      });
    }
    t.forEach(r => r.state.active = !1), e.forEach(({
      item: r
    }) => r.state.active = !0), this.broadCastRemovedVisibleViewDescriptors(n), (e.length || t.length) && this._onDidChangeActiveViewDescriptors.fire({
      added: e.map(({
        item: r
      }) => r.viewDescriptor),
      removed: t.map(r => r.viewDescriptor)
    });
    const i = [];
    for (const {
      item: r,
      visibleWhenActive: s
    } of e) if (s && this.isViewDescriptorVisible(r)) {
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
  broadCastAddedVisibleViewDescriptors(e) {
    e.length && (this._onDidAddVisibleViewDescriptors.fire(e.sort((t, n) => t.index - n.index)), this.updateState(`Added views:${e.map(t => t.viewDescriptor.id).join(",")} in ${this.viewContainer.id}`));
  }
  broadCastRemovedVisibleViewDescriptors(e) {
    e.length && (this._onDidRemoveVisibleViewDescriptors.fire(e.sort((t, n) => n.index - t.index)), this.updateState(`Removed views:${e.map(t => t.viewDescriptor.id).join(",")} from ${this.viewContainer.id}`));
  }
  broadCastMovedViewDescriptors(e, t) {
    this._onDidMoveVisibleViewDescriptors.fire({
      from: e,
      to: t
    }), this.updateState(`Moved view ${e.viewDescriptor.id} to ${t.viewDescriptor.id} in ${this.viewContainer.id}`);
  }
  updateState(e) {
    this.logger.value.trace(e), this.viewDescriptorsState.updateState(this.allViewDescriptors), this.updateContainerInfo();
  }
  isViewDescriptorVisible(e) {
    return e.state.active ? this.isViewDescriptorVisibleWhenActive(e) : !1;
  }
  isViewDescriptorVisibleWhenActive(e) {
    return e.viewDescriptor.workspace ? !!e.state.visibleWorkspace : !!e.state.visibleGlobal;
  }
  find(e) {
    const t = this.findAndIgnoreIfNotFound(e);
    if (t) return t;
    throw new Error(`view descriptor ${e} not found`);
  }
  findAndIgnoreIfNotFound(e) {
    for (let t = 0, n = 0; t < this.viewDescriptorItems.length; t++) {
      const i = this.viewDescriptorItems[t];
      if (i.viewDescriptor.id === e) return {
        index: t,
        visibleIndex: n,
        viewDescriptorItem: i
      };
      this.isViewDescriptorVisible(i) && n++;
    }
  }
  compareViewDescriptors(e, t) {
    return e.viewDescriptor.id === t.viewDescriptor.id ? 0 : this.getViewOrder(e) - this.getViewOrder(t) || this.getGroupOrderResult(e.viewDescriptor, t.viewDescriptor);
  }
  getViewOrder(e) {
    const t = typeof e.state.order == "number" ? e.state.order : e.viewDescriptor.order;
    return typeof t == "number" ? t : Number.MAX_VALUE;
  }
  getGroupOrderResult(e, t) {
    return !e.group || !t.group || e.group === t.group ? 0 : e.group < t.group ? -1 : 1;
  }
};
Cga = re([C(1, wt), C(2, Tn), C(3, c1)], Cga), ni(), ut(), Xn(), zC(), Op(), M8();
function m_m(e) {
  return `${e}.state`;
}