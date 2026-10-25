var uZk = "request",
  Z$m = "remoteResourceHandler",
  dZk = {
    listen(e, t) {
      throw new Error(`Event not found: ${t}`);
    },
    call(e, t) {
      return Promise.reject(new Error(`Remote resource loader is disposed (command: ${t})`));
    }
  },
  Von = class extends Ee {
    constructor(e, t, n) {
      super(), this.windowId = e, this.mainProcessService = t, this.fileService = n, this.channel = {
        listen(i, r) {
          throw new Error(`Event not found: ${r}`);
        },
        call: (i, r, s) => {
          switch (r) {
            case uZk:
              return this.doRequest(Ae.revive(s[0]));
          }
          throw new Error(`Call not found: ${r}`);
        }
      }, Von.registrationStack.push(this), this.mainProcessService.registerChannel(Z$m, this.channel);
    }
    dispose() {
      const e = Von.registrationStack,
        t = e.indexOf(this);
      if (t !== -1) {
        const n = t === e.length - 1;
        if (e.splice(t, 1), n) {
          const i = e[e.length - 1];
          this.mainProcessService.registerChannel(Z$m, i ? i.channel : dZk);
        }
      }
      super.dispose();
    }
    async doRequest(e) {
      let t;
      try {
        const i = new URLSearchParams(e.query),
          r = e.with({
            scheme: i.get("scheme"),
            authority: i.get("authority"),
            query: ""
          });
        t = await this.fileService.readFile(r);
      } catch (i) {
        const r = vx(Ai.fromString(i.message));
        return i instanceof qT && i.fileOperationResult === 1 ? {
          statusCode: 404,
          body: r
        } : {
          statusCode: 500,
          body: r
        };
      }
      const n = e.path && a$g(e.path);
      return {
        statusCode: 200,
        body: vx(t.value),
        mimeType: n
      };
    }
    getResourceUriProvider() {
      const e = this.windowId;
      return t => t.with({
        scheme: ft.vscodeManagedRemoteResource,
        authority: `window:${e}`,
        query: new URLSearchParams({
          authority: t.authority,
          scheme: t.scheme
        }).toString()
      });
    }
  };
Von.registrationStack = [], Von = re([C(1, YN), C(2, Mi)], Von), ro(), I(), nt(), Ct(), we(), gn();
var YFa = vn("defaultAccountService"),
  hZk = class extends Ee {
    constructor() {
      super(), this._defaultAccount = void 0, this.initBarrier = new L3(), this._onDidChangeDefaultAccount = this._register(new be()), this.onDidChangeDefaultAccount = this._onDidChangeDefaultAccount.event, this.setDefaultAccount(null);
    }
    get defaultAccount() {
      return this._defaultAccount ?? null;
    }
    async getDefaultAccount() {
      return await this.initBarrier.wait(), this.defaultAccount;
    }
    setDefaultAccount(e) {
      const t = this._defaultAccount;
      this._defaultAccount = e, t !== this._defaultAccount && this._onDidChangeDefaultAccount.fire(this._defaultAccount), this.initBarrier.open();
    }
  };
I(), Xn();
var XFa = class extends TFa {
  constructor(e, t) {
    super(), this.logService = e, this.defaultAccountService = t, this.chatPreviewFeaturesEnabled = !0, this.defaultAccountService.getDefaultAccount().then(n => {
      this._update(n?.chat_preview_features_enabled ?? !0), this._register(this.defaultAccountService.onDidChangeDefaultAccount(i => this._update(i?.chat_preview_features_enabled ?? !0)));
    });
  }
  _update(e) {
    const t = e === void 0 || e;
    this.chatPreviewFeaturesEnabled !== t && (this.chatPreviewFeaturesEnabled = t, this._updatePolicyDefinitions(this.policyDefinitions));
  }
  async _updatePolicyDefinitions(e) {
    this.logService.trace(`AccountPolicyService#_updatePolicyDefinitions: Got ${Object.keys(e).length} policy definitions`);
    const t = [];
    for (const n in e) {
      const i = e[n];
      if (i.previewFeature) {
        if (this.chatPreviewFeaturesEnabled) {
          this.policies.delete(n), t.push(n);
          continue;
        }
        const r = i.defaultValue,
          s = r === void 0 ? !1 : r;
        if (this.policies.get(n) === s) continue;
        this.policies.set(n, s), t.push(n);
      }
    }
    t.length && this._onDidChange.fire(t);
  }
};
XFa = re([C(0, Gn), C(1, YFa)], XFa), I(), Ag(), Ct(), Xn();
var ZFa = class extends TFa {
  constructor(e, t) {
    super(), this.policyServices = e, this.logService = t, this.updatePolicies(), this._register(It.any(...this.policyServices.map(n => n.onDidChange))(n => {
      this.updatePolicies(), this._onDidChange.fire(n);
    }));
  }
  async updatePolicyDefinitions(e) {
    return await this._updatePolicyDefinitions(e), ba.reduce(this.policies.entries(), (t, [n, i]) => ({
      ...t,
      [n]: i
    }), {});
  }
  async _updatePolicyDefinitions(e) {
    await Promise.all(this.policyServices.map(t => t.updatePolicyDefinitions(e))), this.updatePolicies();
  }
  updatePolicies() {
    this.policies.clear();
    const e = [];
    for (const n of this.policyServices) {
      const i = n.policyDefinitions;
      for (const r in i) {
        const s = n.getPolicyValue(r);
        this.policyDefinitions[r] = i[r], s !== void 0 && (e.push(r), this.policies.set(r, s));
      }
    }
    const t = new Set();
    for (const n of e) t.has(n) && this.logService.warn(`MultiplexPolicyService#_updatePolicyDefinitions - Found overlapping keys in policy services: ${n}`), t.add(n);
  }
};
ZFa = re([C(1, Gn)], ZFa), Yw(), d0(), N_(), Nd(), Ihr(), I(), gn(), Mn();
var pZk = class {
    constructor() {
      this.instances = new Map();
    }
    capture(e, t = xHc()) {
      const n = this.pendingCapture = new $p();
      try {
        e.invokeFunction(i => {
          for (const r of t) this.instances.set(r, i.get(r));
        });
      } finally {
        this.pendingCapture = void 0, n.complete();
      }
    }
    async injectInto(e) {
      this.pendingCapture && (await this.pendingCapture.p);
      for (const [t, n] of this.instances) e.set(t, n);
    }
  },
  mZk = class extends Ee {
    constructor(e) {
      super(), this.configuration = e, this.windowScopedServices = new pZk(), this.agentRepositoryProxy = new roS(), this.emptyWorkspaceCollectionService = {
        _serviceBrand: void 0,
        onDidChangeDiagnostics: It.None,
        onDidChangeMaterializedWorkspaceIdentifiers: It.None,
        onDidChangeMaterializedWorkspaceFolders: It.None,
        createWorkspaceReference: () => {
          throw new Error("Workspace collection is not available");
        },
        getMaterializedWorkspaceIdentifiers: () => [],
        getMaterializedWorkspaceFolders: () => [],
        findWorkspaceOwningTextModel: () => {},
        getDiagnostics: () => ({
          totalCount: 0,
          workspaces: [],
          pendingOpenWorkspaceIds: [],
          pendingDisposalCount: 0,
          failedDisposalCount: 0
        })
      }, this._register(this.agentRepositoryProxy), this.init();
    }
    init() {
      this.reviveUris(), R4g(this.configuration.os.release), l_n(!!this.configuration.fullscreen, rn);
    }
    reviveUris() {
      const e = GCe(this.configuration.workspace);
      (mk(e) || hp(e)) && (this.configuration.workspace = e);
      const t = this.configuration.filesToWait,
        n = t?.paths;
      for (const i of [n, this.configuration.filesToOpenOrCreate, this.configuration.filesToDiff, this.configuration.filesToMerge]) if (Array.isArray(i)) for (const r of i) r.fileUri && (r.fileUri = Ae.revive(r.fileUri));
      t && (t.waitMarkerFileUri = Ae.revive(t.waitMarkerFileUri));
    }
    async open() {
      await this.openSingleWorkspace();
    }
    async prepareWorkspace() {
      await y7g(rn), this.applyWindowInWindowClasses();
    }
    applyWindowInWindowClasses() {
      if (this.configuration.windowInWindowBodyClass) {
        const e = this.configuration.windowInWindowBodyClass.split(" ");
        for (const t of e) rn.document.body.classList.add(t);
      }
      this.configuration.windowInWindow !== void 0 && (rn.document.body.classList.add("bc-window"), rn.document.body.classList.add("window-in-window"));
    }
    ensureSharedMainProcessService() {
      if (!this.sharedMainProcessService) {
        const e = this.configuration.windowId;
        this.sharedMainProcessService = this._register(new ZXk(e));
      }
    }
    async openSingleWorkspace() {
      await this.prepareWorkspace(), this.ensureSharedMainProcessService();
      const e = await this.initServicesWithWorkspace();
      Vl("code/willOpenSingleWorkspace"), this.applyWindowZoomLevel(e.configurationService);
      const n = this.configuration.chat === !0 ? rn.document.createElement("div") : rn.document.body,
        i = new fYk(n, {
          extraClasses: this.getExtraClasses()
        }, e.serviceCollection, e.logService);
      this.registerListeners(i, e.storageService);
      const r = i.startup();
      this.finalizeWorkbenchStartup(r), Vl("code/didOpenSingleWorkspace");
    }
    finalizeWorkbenchStartup(e) {
      e.invokeFunction(t => {
        t.get(Jxo);
      }), this._register(e.createInstance(Gei));
    }
    applyWindowZoomLevel(e) {
      let t;
      if (this.configuration.isCustomZoomLevel && typeof this.configuration.zoomLevel == "number") t = this.configuration.zoomLevel;else {
        const n = e.getValue();
        t = typeof n.window?.zoomLevel == "number" ? n.window.zoomLevel : 0;
      }
      Gon(t, rn);
    }
    getExtraClasses() {
      return Di && pts(this.configuration.os.release) ? ["macos-tahoe"] : [];
    }
    registerListeners(e, t) {
      this._register(e.onWillShutdown(n => n.join(t.close(), {
        id: "join.closeStorage",
        label: k(12027, null)
      }))), this.workspaceCollectionService || this._register(e.onDidShutdown(() => this.dispose()));
    }
    captureWindowScopedServices(e) {
      this.windowScopedServices.capture(e);
    }
    createLoggerService(e, t, n) {
      const i = this.configuration.loggers.map(r => ({
        ...r,
        resource: Ae.revive(r.resource)
      }));
      return new KAk(e, this.configuration.logLevel, t.windowLogsPath, i, n.getChannel("logger"));
    }
    disableLocalRecursiveWatches(e) {
      return this.configuration.windowInWindow !== void 0;
    }
    async initServicesWithWorkspace(e, t, n = this._store) {
      const i = this.configuration.windowId,
        r = t !== void 0 ? `${i}:${t}` : String(i),
        s = new wy();
      if (s.set(oz, this.workspaceCollectionService ?? this.emptyWorkspaceCollectionService), s.set($f, this.agentRepositoryProxy), await this.windowScopedServices.injectInto(s), !this.sharedMainProcessService) throw new Error("sharedMainProcessService must be initialized before calling initServicesWithWorkspace");
      const o = this.sharedMainProcessService;
      s.set(YN, o);
      const a = new wMr(i, o);
      let c;
      e && (c = null, hp(e) && e.uri.scheme === ft.vscodeRemote ? c = e.uri.authority : mk(e) && e.configPath.scheme === ft.vscodeRemote ? c = e.configPath.authority : mk(e) && e.configPath.scheme === ft.file && (c = (await a.getRemoteAuthorityForWorkspaceConfigPath(e.configPath)) ?? null));
      const l = {
        _serviceBrand: void 0,
        ...sw
      };
      s.set(Ko, l);
      const u = e ?? GCe(this.configuration.workspace) ?? p$,
        h = V7_(u),
        p = new fy(this.configuration, l, t, c, {
          isGlassCursorWorktreeAgentWorkspace: h,
          isFolderPickerWorkspace: jPm(u)
        });
      s.set(yv, p);
      const g = e ?? this.resolveWorkspaceIdentifier(p),
        f = this.createLoggerService(i, p, o);
      s.set(c1, f);
      const v = n.add(new JXk(f, p));
      s.set(Gn, v), _6 && v.info("workbench#open()"), v.getLevel() === Nh.Trace && v.trace("workbench#open(): with configuration", eyn({
        ...this.configuration,
        nls: void 0
      }));
      const b = n.add(new hZk());
      s.set(YFa, b);
      let y;
      const w = n.add(new XFa(v, b));
      if (this.configuration.policiesData) {
        const K = n.add(new rZk(this.configuration.policiesData, o.getChannel("policy")));
        y = n.add(new ZFa([K, w], v));
      } else y = w;
      s.set(R$m, y);
      const E = n.add(new DFa(r, v));
      s.set(zje, E);
      const x = n.add(new PFa(String(i), v));
      s.set(xDt, x);
      const A = n.add(new fFa(i, g.id, v, o));
      s.set(y$m, A);
      const M = Nx.toService(o.getChannel("sign"));
      s.set(XWn, M);
      const D = n.add(new Yei(v));
      s.set(Mi, D);
      const L = n.add(new Von(p.window.id, o, D)),
        O = n.add(new HFa(l, L));
      s.set(F2, O);
      const F = n.add(new nZk(o, A, v, f, this.disableLocalRecursiveWatches(p)));
      D.registerProvider(ft.file, F);
      const H = n.add(new TMr(D));
      s.set(xa, H);
      const B = n.add(new u_m(this.configuration.profiles.all, Ae.revive(this.configuration.profiles.home).with({
        scheme: p.userRoamingDataHome.scheme
      }), o.getChannel("userDataProfiles")));
      s.set(zb, B);
      const G = n.add(new sZk(ave(this.configuration.profiles.profile, B.profilesHome.scheme)));
      s.set(Z_, G), D.registerProvider(ft.vscodeUserData, n.add(new iZk(ft.file, F, ft.vscodeUserData, B, H, v)));
      const j = new Kdh();
      n.add(j.register(0, new lZk(null))), s.set(VVt, j);
      const q = n.add(new GFa(j, G, p, l, O, M, v, new L3p()));
      s.set(Jd, q), n.add(jXk.register(q, D, v));
      const [z, Y] = await Promise.all([vV(this.createWorkspaceService(g, p, G, B, D, q, H, v, y), n).then(K => (s.set(ei, K), s.set(Une, K), K)), this.createStorageService(g, p, G, B, o, t).then(K => (s.set(_n, K), K)), vV(this.createKeyboardLayoutService(o), n).then(K => (s.set(X$m, K), K))]);
      t !== void 0 && s.set(Ed, new uc(hne));
      const Z = n.add(new KXo(z, p));
      s.set(wit, Z);
      const X = n.add(new YXo(z, O, Y, H, p, z, Z, D));
      return s.set(oE, X), z.updateWorkspaceTrust(X.isWorkspaceTrusted()), n.add(X.onDidChangeTrust(() => z.updateWorkspaceTrust(X.isWorkspaceTrusted()))), {
        serviceCollection: s,
        environmentService: p,
        logService: v,
        storageService: Y,
        configurationService: z
      };
    }
    resolveWorkspaceIdentifier(e) {
      return this.configuration.workspace ? this.configuration.workspace : fS(this.configuration.backupPath, e.isExtensionDevelopment);
    }
    async createWorkspaceService(e, t, n, i, r, s, o, a, c) {
      const l = new VXk([ft.file, ft.vscodeUserData], t, r),
        u = new iXk({
          remoteAuthority: t.remoteAuthority,
          configurationCache: l
        }, t, n, i, r, s, o, a, c);
      try {
        return await u.initialize(e), u;
      } catch (h) {
        return Vr(h), u;
      }
    }
    async createStorageService(e, t, n, i, r, s) {
      const o = new oXk(e, n, i, r, t, this.sharedGlassApplicationStorage);
      try {
        return await o.initialize(), s === 0 && o.getBoolean(yis, -1, !1) && (this.sharedGlassApplicationStorage = o.shareApplicationStorage()), o;
      } catch (a) {
        return Vr(a), o;
      }
    }
    async createKeyboardLayoutService(e) {
      const t = new zFa(e);
      try {
        return await t.initialize(), t;
      } catch (n) {
        return Vr(n), t;
      }
    }
  };
I(), pr(), ut(), ni(), _h(), Hr(), qn(), I(), ut(), $i(), ni(), Uu(), jr(), Hr(), Qt(), Jt();
var gZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.toggleDevTools",
        title: De(11928, "Toggle Developer Tools"),
        category: Kn.Developer,
        f1: !0,
        keybinding: {
          weight: 250,
          primary: Me.CtrlCmd | Me.Shift | ve.KeyI,
          mac: {
            primary: Me.CtrlCmd | Me.Alt | ve.KeyI
          }
        },
        menu: {
          id: Le.MenubarHelpMenu,
          group: "5_tools",
          order: 1
        }
      });
    }
    async run(e) {
      return e.get(yd).toggleDevTools({
        targetWindowId: ua().vscodeWindowId
      });
    }
  },
  fZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.configureRuntimeArguments",
        title: De(11929, "Configure Runtime Arguments"),
        category: Kn.Preferences,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(nr);
      await t.openEditor({
        resource: n.argvResource,
        options: {
          pinned: !0
        }
      });
    }
  },
  vZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.reloadWindowWithExtensionsDisabled",
        title: De(11930, "Reload with Extensions Disabled"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      return e.get(yd).reload({
        disableExtensions: !0
      });
    }
  },
  _Zk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.revealUserDataFolder",
        title: De(11931, "Reveal User Data Folder"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yd),
        n = e.get(yv);
      return t.showItemInFolder(Ae.file(n.userDataPath).fsPath);
    }
  },
  bZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.showGPUInfo",
        title: De(11932, "Show GPU Info"),
        category: Kn.Developer,
        f1: !0
      });
    }
    run(e) {
      e.get(yd).openGPUInfoWindow();
    }
  };
I(), e_(), Jt(), Si(), Hr(), qn(), Ar(), Qt(), El(), VD(), Gl(), ut(), Uu(), ni(), Sn(), Wi(), ao(), tc(), AF(), di(), WR(), jr();
async function Q$m(e, t) {
  const n = t === "quit",
    i = n ? "quit" : "close";
  return (await e.openDialog({
    title: k(n ? 11943 : 11944, null),
    message: k(n ? 11945 : 11946, null),
    primaryButton: {
      id: i,
      label: k(n ? 11947 : 11948, null)
    },
    cancelButton: {
      id: "cancel",
      label: k(11949, null)
    },
    dialogKey: n ? "quitConfirmation" : "closeWindowConfirmation",
    shouldShowDontAskAgain: !0,
    checkboxAtBottom: !0
  })) === i;
}
var J$m = class zng extends vt {
  constructor() {
    super({
      id: zng.ID,
      title: {
        ...De(11962, "Close Window"),
        mnemonicTitle: k(11950, null)
      },
      f1: !0,
      keybinding: {
        weight: 200,
        mac: {
          primary: Me.CtrlCmd | Me.Shift | ve.KeyW
        },
        linux: {
          primary: Me.Alt | ve.F4,
          secondary: [Me.CtrlCmd | Me.Shift | ve.KeyW]
        },
        win: {
          primary: Me.Alt | ve.F4,
          secondary: [Me.CtrlCmd | Me.Shift | ve.KeyW]
        }
      },
      menu: {
        id: Le.MenubarFileMenu,
        group: "6_close",
        order: 4
      }
    });
  }
  async run(t) {
    const n = t.get(yd),
      i = t.get(m0),
      r = t.get(ei),
      s = async () => {
        await n.closeWindow({
          targetWindowId: ua().vscodeWindowId
        });
      };
    if (r.getWorkbenchState() === 1) {
      await s();
      return;
    }
    (await Q$m(i, "close")) && (await s());
  }
};
J$m.ID = "workbench.action.closeWindow";
var eHm = J$m,
  QFa = class qLr extends vt {
    constructor(t) {
      super(t);
    }
    async setZoomLevel(t, n) {
      const i = t.get(qt);
      let r;
      i.getValue(qLr.ZOOM_PER_WINDOW_SETTING_KEY) !== !1 ? r = Tlt.ACTIVE_WINDOW : r = Tlt.ALL_WINDOWS;
      let s;
      if (typeof n == "number") s = Math.round(n);else if (r === Tlt.ALL_WINDOWS) s = 0;else {
        const o = i.getValue(qLr.ZOOM_LEVEL_SETTING_KEY);
        typeof o == "number" ? s = o : s = 0;
      }
      s > dFa || s < hFa || (r === Tlt.ALL_WINDOWS && (await i.updateValue(qLr.ZOOM_LEVEL_SETTING_KEY, s)), Gon(s, r));
    }
  };
QFa.ZOOM_LEVEL_SETTING_KEY = "window.zoomLevel", QFa.ZOOM_PER_WINDOW_SETTING_KEY = "window.zoomPerWindow";
var EMr = QFa,
  yZk = class extends EMr {
    constructor() {
      super({
        id: "workbench.action.zoomIn",
        title: {
          ...De(11963, "Zoom In"),
          mnemonicTitle: k(11951, null)
        },
        category: Kn.View,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.Equal,
          secondary: [Me.CtrlCmd | Me.Shift | ve.Equal, Me.CtrlCmd | ve.NumpadAdd]
        },
        menu: {
          id: Le.MenubarAppearanceMenu,
          group: "5_zoom",
          order: 1
        }
      });
    }
    run(e) {
      return super.setZoomLevel(e, Yre(ua()) + 1);
    }
  },
  SZk = class extends EMr {
    constructor() {
      super({
        id: "workbench.action.setZoomLevel",
        title: {
          ...De(11964, "Set Zoom Level"),
          mnemonicTitle: k(11952, null)
        },
        category: Kn.View
      });
    }
    run(e, t) {
      return super.setZoomLevel(e, t);
    }
  },
  kZk = class extends EMr {
    constructor() {
      super({
        id: "workbench.action.zoomOut",
        title: {
          ...De(11965, "Zoom Out"),
          mnemonicTitle: k(11953, null)
        },
        category: Kn.View,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.Minus,
          secondary: [Me.CtrlCmd | Me.Shift | ve.Minus, Me.CtrlCmd | ve.NumpadSubtract],
          linux: {
            primary: Me.CtrlCmd | ve.Minus,
            secondary: [Me.CtrlCmd | ve.NumpadSubtract]
          }
        },
        menu: {
          id: Le.MenubarAppearanceMenu,
          group: "5_zoom",
          order: 2
        }
      });
    }
    run(e) {
      return super.setZoomLevel(e, Yre(ua()) - 1);
    }
  },
  wZk = class extends EMr {
    constructor() {
      super({
        id: "workbench.action.zoomReset",
        title: {
          ...De(11966, "Reset Zoom"),
          mnemonicTitle: k(11954, null)
        },
        category: Kn.View,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.Numpad0
        },
        menu: {
          id: Le.MenubarAppearanceMenu,
          group: "5_zoom",
          order: 3
        }
      });
    }
    run(e) {
      return super.setZoomLevel(e, !0);
    }
  },
  tHm = class extends vt {
    constructor(e) {
      super(e), this.closeWindowAction = {
        iconClass: Ft.asClassName(Oe.removeClose),
        tooltip: k(11955, null)
      }, this.closeDirtyWindowAction = {
        iconClass: "dirty-window " + Ft.asClassName(Oe.closeDirty),
        tooltip: k(11956, null),
        alwaysVisible: !0
      };
    }
    async run(e) {
      const t = e.get(Vs),
        n = e.get(Yr),
        i = e.get(yc),
        r = e.get(gc),
        s = e.get(yd),
        o = ua().vscodeWindowId,
        a = await s.getWindows({
          includeAuxiliaryWindows: !0
        }),
        c = new Set(),
        l = new Map();
      for (const g of a) if (Fph(g)) {
        let f = l.get(g.parentId);
        f || (f = new Set(), l.set(g.parentId, f)), f.add(g);
      } else c.add(g);
      function u(g) {
        return typeof g?.windowId == "number";
      }
      const h = [];
      for (const g of c) {
        const f = l.get(g.id);
        l.size > 0 && h.push({
          type: "separator",
          label: f ? k(11957, null) : void 0
        });
        const v = g.filename ? Ae.file(g.filename) : hp(g.workspace) ? g.workspace.uri : mk(g.workspace) ? g.workspace.configPath : void 0,
          b = g.filename ? Mg.FILE : hp(g.workspace) ? Mg.FOLDER : mk(g.workspace) ? Mg.ROOT_FOLDER : Mg.FILE,
          y = {
            windowId: g.id,
            label: g.title,
            ariaLabel: g.dirty ? k(11958, null, g.title) : g.title,
            iconClasses: w1(i, r, v, b),
            description: o === g.id ? k(11959, null) : void 0,
            buttons: o !== g.id ? g.dirty ? [this.closeDirtyWindowAction] : [this.closeWindowAction] : void 0
          };
        if (h.push(y), f) for (const w of f) {
          const E = {
            windowId: w.id,
            label: w.title,
            iconClasses: w1(i, r, w.filename ? Ae.file(w.filename) : void 0, Mg.FILE),
            description: o === w.id ? k(11960, null) : void 0,
            buttons: [this.closeWindowAction]
          };
          h.push(E);
        }
      }
      const p = await t.pick(h, {
        contextKey: "inWindowsPicker",
        activeItem: (() => {
          for (let g = 0; g < h.length; g++) {
            const f = h[g];
            if (u(f) && f.windowId === o) {
              let v = h[g + 1];
              if (u(v) || (v = h[g + 2], u(v))) return v;
            }
          }
        })(),
        placeHolder: k(11961, null),
        quickNavigate: this.isQuickNavigate() ? {
          keybindings: n.lookupKeybindings(this.desc.id)
        } : void 0,
        hideInput: this.isQuickNavigate(),
        onDidTriggerItemButton: async g => {
          await s.closeWindow({
            targetWindowId: g.item.windowId
          }), g.removeItem();
        }
      });
      p && s.focusWindow({
        targetWindowId: p.windowId
      });
    }
  },
  CZk = class extends tHm {
    constructor() {
      super({
        id: "workbench.action.switchWindow",
        title: De(11967, "Switch Window..."),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: 0,
          mac: {
            primary: Me.WinCtrl | ve.KeyW
          }
        }
      });
    }
    isQuickNavigate() {
      return !1;
    }
  },
  TZk = class extends tHm {
    constructor() {
      super({
        id: "workbench.action.quickSwitchWindow",
        title: De(11968, "Quick Switch Window..."),
        f1: !1
      });
    }
    isQuickNavigate() {
      return !0;
    }
  };
function EZk(e, t) {
  return $ph(e.getValue("window"), {
    isGlassWindow: t.isGlass,
    isMacintosh: t.isMacintosh
  });
}
function qon(e) {
  if (!Di) return !1;
  const t = e.get(nr),
    n = e.get(qt);
  return EZk(n, {
    isGlass: t.isGlass === !0
  });
}
var IZk = function (e) {
    if (qon(e)) return e.get(yd).newWindowTab();
  },
  xZk = function (e) {
    if (qon(e)) return e.get(yd).showPreviousWindowTab();
  },
  AZk = function (e) {
    if (qon(e)) return e.get(yd).showNextWindowTab();
  },
  RZk = function (e) {
    if (qon(e)) return e.get(yd).moveWindowTabToNewWindow();
  },
  MZk = function (e) {
    if (qon(e)) return e.get(yd).mergeAllWindowTabs();
  },
  DZk = function (e) {
    if (qon(e)) return e.get(yd).toggleWindowTabsBar();
  };
dn(), ob(), wi(), nt(), sf(), F3(), I(), ut(), ni(), OW(), jc(), GS(), Xa(), ii();
var IMr = De(11939, "Shell Command"),
  PZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.installCommandLine",
        title: De(11940, "Install '{0}' command", sw.applicationName),
        category: IMr,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yd),
        n = e.get(Mc),
        i = e.get(Ko);
      try {
        await t.installShellCommand(), n.info(k(11934, null, i.applicationName));
      } catch (r) {
        n.error(Rg(r));
      }
    }
  },
  LZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.replaceCommandLine",
        title: {
          value: k(11935, null),
          original: "Install 'code' command"
        },
        category: IMr,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yd),
        n = e.get(Mc);
      try {
        await t.replaceShellCommand(), n.info(k(11936, null));
      } catch (i) {
        if (Ia(i)) return;
        n.error(Rg(i));
      }
    }
  },
  NZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.restoreCommandLine",
        title: De(11941, "Uninstall '{0}' command from PATH", "code"),
        category: IMr,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yd),
        n = e.get(Mc);
      try {
        await t.restoreShellCommand(), n.info(k(11937, null));
      } catch (i) {
        if (Ia(i)) return;
        n.error(Rg(i));
      }
    }
  },
  OZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.uninstallCommandLine",
        title: De(11942, "Uninstall '{0}' command from PATH", sw.applicationName),
        category: IMr,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yd),
        n = e.get(Mc),
        i = e.get(Ko);
      try {
        await t.uninstallShellCommand(), n.info(k(11938, null, i.applicationName));
      } catch (r) {
        if (Ia(r)) return;
        n.error(Rg(r));
      }
    }
  };