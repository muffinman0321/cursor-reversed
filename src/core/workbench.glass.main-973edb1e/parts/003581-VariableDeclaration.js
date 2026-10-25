var bXi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._instantiationService = t, this._contextKeyService = e, this._environmentService = n, this._remoteAgentService = i, this._lifecycleService = r, this._backendRegistration = new Map(), this._ownedRemoteBackends = new Map(), this._globalBackendRegistration = this._register(new ei()), this._onDidCreateInstance = this._register(new Ze()), this._onDidRegisterBackend = this._register(new Ze()), this._workbenchHasShutdown = !1, this._terminalShellTypeContextKey = is.shellType.bindTo(this._contextKeyService), this._register(this._lifecycleService.onDidShutdown(() => this._onWorkbenchShutdown()));
    for (const s of [void 0, n.remoteAuthority]) {
      const {
        promise: o,
        resolve: a
      } = $Oe();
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
  createInstance(t, e) {
    const n = this.convertProfileToShellLaunchConfig(t),
      i = this._instantiationService.createInstance(gU, this._terminalShellTypeContextKey, n);
    return i.target = e, this._onDidCreateInstance.fire(i), i;
  }
  convertProfileToShellLaunchConfig(t, e) {
    if (t && "profileName" in t) {
      const n = t;
      return n.path ? {
        executable: n.path,
        args: n.args,
        env: n.env,
        icon: n.icon,
        color: n.color,
        name: n.overrideName ? n.profileName : void 0,
        cwd: e
      } : t;
    }
    return t ? (e && (t.cwd = e), t) : {};
  }
  async getBackend(t) {
    const e = this._ownedRemoteBackends.get(this._backendKey(t));
    if (e) return e;
    let n;
    const i = this._remoteAgentService.getConnection();
    if (i?.remoteAuthority && t === i.remoteAuthority) {
      if (this._store.isDisposed) return;
      const r = this._instantiationService.createInstance(UQc, i.remoteAuthority, i.getChannel(kSI)),
        s = this._instantiationService.createInstance(IQc, i.remoteAuthority, r);
      this._ownedRemoteBackends.set(this._backendKey(i.remoteAuthority), s), this._register(On(() => {
        this._ownedRemoteBackends.get(this._backendKey(i.remoteAuthority)) === s && this._ownedRemoteBackends.delete(this._backendKey(i.remoteAuthority)), s.dispose();
      })), n = s, Ui.as(xIt.Backend).getTerminalBackend(t) || (this._globalBackendRegistration.value = Ui.as(xIt.Backend).registerTerminalBackend(s)), this.didRegisterBackend(s);
    } else n = Ui.as(xIt.Backend).getTerminalBackend(t), n || (await this._backendRegistration.get(t)?.promise, n = Ui.as(xIt.Backend).getTerminalBackend(t));
    return n;
  }
  *getRegisteredBackends() {
    const t = new Set(),
      e = new Set(this._ownedRemoteBackends.keys());
    for (const n of Ui.as(xIt.Backend).backends.values()) n.remoteAuthority !== void 0 && e.has(this._backendKey(n.remoteAuthority)) || (t.add(n), yield n);
    for (const n of this._ownedRemoteBackends.values()) t.has(n) || (yield n);
  }
  didRegisterBackend(t) {
    this._backendRegistration.get(t.remoteAuthority)?.resolve(), this._onDidRegisterBackend.fire(t);
  }
  _onWorkbenchShutdown() {
    this._workbenchHasShutdown = !0, this._globalBackendRegistration.clear();
  }
  _backendKey(t) {
    return t?.toLowerCase() ?? "";
  }
};
bXi = Ae([F(0, _n), F(1, Dr), F(2, cs), F(3, Fh), F(4, Cp)], bXi), Cn(xJ, bXi, 1), E(), Ve(), Yi(), Xf(), UC(), xv(), Ixt(), cye(), LF(), ao(), jp();
var yXi = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this._init(t, e, n, i, r, s, o, a, l);
  }
  async _init(t, e, n, i, r, s, o, a, l) {
    this._register(e.onDidCreateTerminal(async c => {
      const u = await s.createTerminal({
        config: c,
        location: Jb.Panel,
        skipContributedProfileCheck: !0
      });
      s.setActiveInstance(u), await s.revealActiveTerminal();
    })), await r.when(3), this._register(t.registerEditor(`${Mt.vscodeTerminal}:/**`, {
      id: IKt,
      label: jg.terminal,
      priority: nw.exclusive
    }, {
      canSupportResource: c => c.scheme === Mt.vscodeTerminal,
      singlePerResource: !0
    }, {
      createEditorInput: async ({
        resource: c,
        options: u
      }) => {
        let d = s.getInstanceFromResource(c);
        if (d) a.getGroupForInstance(d)?.removeInstance(d);else {
          const f = dDn(c);
          if (!f.instanceId) throw new Error("Terminal identifier without instanceId");
          const g = s.getPrimaryBackend();
          if (!g) throw new Error("No terminal primary backend");
          const _ = await g.requestDetachInstance(f.workspaceId, f.instanceId);
          if (!_) throw new Error("No terminal persistent process to attach");
          d = l.createInstance({
            attachPersistentProcess: _
          }, Jb.Editor);
        }
        const h = o.resolveResource(d);
        return {
          editor: o.getInputFromResource(h),
          options: {
            ...u,
            pinned: !0,
            forceReload: !0,
            override: IKt
          }
        };
      }
    })), this._register(i.registerFormatter({
      scheme: Mt.vscodeTerminal,
      formatting: {
        label: "${path}",
        separator: ""
      }
    }));
  }
};
yXi.ID = "terminalMain", yXi = Ae([F(0, NF), F(1, TTb), F(2, cs), F(3, Kp), F(4, Cp), F(5, uy), F(6, alt), F(7, IV), F(8, xJ)], yXi), E(), ho(), sp(), Xn(), uM(), qt(), Ve(), Ri(), ur(), Vi(), dbs(), xv(), jG(), ex(), E(), d5(), wR(), kt(), Sn(), Ve();
var TSI = vI.registerExtensionPoint(BGf),
  uLb = Qn("terminalContributionsService"),
  ESI = class extends at {
    constructor() {
      super(), this._terminalProfiles = [], this._register(TSI.setHandler(t => {
        this._terminalProfiles = t.map(e => e.value?.profiles?.filter(n => ISI(n)).map(n => ({
          ...n,
          extensionIdentifier: e.description.identifier.value
        })) || []).flat();
      }));
    }
    get terminalProfiles() {
      return this._terminalProfiles;
    }
  };
function ISI(t) {
  return !t.icon || typeof t.icon == "string" || st.isUri(t.icon) || "light" in t.icon && "dark" in t.icon && st.isUri(t.icon.light) && st.isUri(t.icon.dark);
}
ao(), id(), If();
var WQs = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._contextKeyService = t, this._configurationService = e, this._terminalContributionService = n, this._extensionService = i, this._remoteAgentService = r, this._environmentService = s, this._terminalInstanceService = o, this._contributedProfiles = [], this._platformConfigJustRefreshed = !1, this._profileProviders = new Map(), this._onDidChangeAvailableProfiles = this._register(new Ze()), this._register(this._extensionService.onDidChangeExtensions(() => this.refreshAvailableProfiles())), this._webExtensionContributedProfileContextKey = is.webExtensionContributedProfile.bindTo(this._contextKeyService), this._updateWebContextKey(), this._profilesReadyPromise = this._remoteAgentService.getEnvironment().then(() => (this._profilesReadyBarrier = new Aei(2e4), this._profilesReadyBarrier.wait().then(() => {}))), this.refreshAvailableProfiles(), this._setupConfigListener();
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
    const t = this._availableProfiles?.map(e => e.profileName) || [];
    return this._contributedProfiles?.filter(e => !t.includes(e.title)) || [];
  }
  async _setupConfigListener() {
    const t = await this.getPlatformKey();
    this._store.isDisposed || this._register(this._configurationService.onDidChangeConfiguration(async e => {
      (e.affectsConfiguration("terminal.integrated.automationProfile." + t) || e.affectsConfiguration("terminal.integrated.defaultProfile." + t) || e.affectsConfiguration("terminal.integrated.profiles." + t) || e.affectsConfiguration("terminal.integrated.useWslProfiles")) && (e.source !== 7 ? (this.refreshAvailableProfiles(), this._platformConfigJustRefreshed = !1) : this._platformConfigJustRefreshed = !0);
    }));
  }
  getDefaultProfileName() {
    return this._defaultProfileName;
  }
  getDefaultProfile(t) {
    let e;
    if (t) {
      if (e = this._configurationService.getValue(`terminal.integrated.defaultProfile.${this._getOsKey(t)}`), !e || typeof e != "string") return;
    } else e = this._defaultProfileName;
    if (e) return this.availableProfiles.find(n => n.profileName === e && !n.isAutoDetected);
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
  refreshAvailableProfiles() {
    this._refreshAvailableProfilesNow();
  }
  async _refreshAvailableProfilesNow() {
    if (this._store.isDisposed) return;
    const t = await this._detectProfiles(!0),
      e = !dm(t, this._availableProfiles, xSI),
      n = await this._updateContributedProfiles(),
      i = await this.getPlatformKey(),
      r = this._configurationService.getValue(`terminal.integrated.automationProfile.${i}`),
      s = !Jh(r, this._automationProfile);
    this._store.isDisposed || (e || n || s) && (this._availableProfiles = t, this._automationProfile = r, this._onDidChangeAvailableProfiles.fire(this._availableProfiles), this._profilesReadyBarrier.open(), this._updateWebContextKey(), await this._refreshPlatformConfig(this._availableProfiles));
  }
  async _updateContributedProfiles() {
    const t = await this.getPlatformKey(),
      e = [],
      n = this._configurationService.getValue("terminal.integrated.profiles." + t);
    for (const [s, o] of Object.entries(n)) o === null && e.push(s);
    const i = Array.from(this._terminalContributionService.terminalProfiles.filter(s => !e.includes(s.title))),
      r = !dm(i, this._contributedProfiles, ASI);
    return this._contributedProfiles = i, r;
  }
  getContributedProfileProvider(t, e) {
    return this._profileProviders.get(t)?.get(e);
  }
  async _detectProfiles(t) {
    const e = await this._terminalInstanceService.getBackend(this._environmentService.remoteAuthority);
    if (!e) return this._availableProfiles || [];
    const n = await this.getPlatformKey();
    return this._defaultProfileName = this._configurationService.getValue(`terminal.integrated.defaultProfile.${n}`) ?? void 0, e.getProfiles(this._configurationService.getValue(`terminal.integrated.profiles.${n}`), this._defaultProfileName, t);
  }
  _updateWebContextKey() {
    this._webExtensionContributedProfileContextKey.set(ih && this._contributedProfiles.length > 0);
  }
  async _refreshPlatformConfig(t) {
    const e = await this._remoteAgentService.getEnvironment();
    this._store.isDisposed || (tLb({
      os: e?.os || Hf,
      profiles: t
    }, this._contributedProfiles), $ig(t));
  }
  async getPlatformKey() {
    const t = await this._remoteAgentService.getEnvironment();
    return t ? t.os === Ju.Windows ? "windows" : t.os === Ju.Macintosh ? "osx" : "linux" : La ? "windows" : vr ? "osx" : "linux";
  }
  registerTerminalProfileProvider(t, e, n) {
    let i = this._profileProviders.get(t);
    return i || (i = new Map(), this._profileProviders.set(t, i)), i.set(e, n), On(() => {
      i.delete(e), i.size === 0 && this._profileProviders.delete(t);
    });
  }
  async registerContributedProfile(t) {
    const e = await this.getPlatformKey(),
      n = await this._configurationService.getValue(`terminal.integrated.profiles.${e}`);
    if (typeof n == "object") {
      const i = {
        extensionIdentifier: t.extensionIdentifier,
        icon: t.options.icon,
        id: t.id,
        title: t.title,
        color: t.options.color
      };
      n[t.title] = i;
    }
    await this._configurationService.updateValue(`terminal.integrated.profiles.${e}`, n, 2);
  }
  async getContributedDefaultProfile(t) {
    if (t && !t.extHostTerminalId && !("executable" in t)) {
      const e = await this.getPlatformKey(),
        n = this._configurationService.getValue(`terminal.integrated.defaultProfile.${e}`);
      return this.contributedProfiles.find(r => r.title === n);
    }
  }
};
Ae([qli(2e3)], WQs.prototype, "refreshAvailableProfiles", null), WQs = Ae([F(0, Dr), F(1, fi), F(2, uLb), F(3, nd), F(4, Fh), F(5, cs), F(6, xJ)], WQs);
function xSI(t, e) {
  return t.profileName === e.profileName && _C0(t.args, e.args) && t.color === e.color && bC0(t.icon, e.icon) && t.isAutoDetected === e.isAutoDetected && t.isDefault === e.isDefault && t.overrideName === e.overrideName && t.path === e.path;
}
function ASI(t, e) {
  return t.extensionIdentifier === e.extensionIdentifier && t.color === e.color && t.icon === e.icon && t.id === e.id && t.title === e.title;
}
$Xt(), KIt(), Cn(K4, SQc, 1), Cn(IJ, AQc, 1), Cn(uy, WJ, 1), Cn(alt, NQc, 1), Cn(IV, BQc, 1), Cn(xJ, bXi, 1), Cn(mVe, WQs, 1), Wo(yXi.ID, yXi, Ho.BlockStartup), Wo(_Xi.ID, _Xi, Ho.AfterRestored), pSI(), mSI(mZo), Ui.as(Vv.EditorFactory).registerEditorSerializer(jV.ID, DQc), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(MQc, IKt, jg.terminal), [new qp(jV)]), Ui.as(Lbn.DragAndDropContribution).register({
  dataFormatKey: "Terminals",
  getEditorInputs(t) {
    const e = [];
    try {
      const n = JSON.parse(t);
      for (const i of n) e.push({
        resource: st.parse(i)
      });
    } catch {}
    return e;
  },
  setData(t, e) {
    const n = t.filter(({
      resource: i
    }) => i.scheme === Mt.vscodeTerminal);
    n.length && e.dataTransfer?.setData("Terminals", JSON.stringify(n.map(({
      resource: i
    }) => i.toString())));
  }
}), SE0(), fSI(), bSI(), aE0(), E(), Lt(), US(), To(), dk(), wR(), Ui.as(uC.ViewContainersRegistry).registerViewContainer({
  id: OA,
  title: xt(10205, "Terminal"),
  ctorDescriptor: new qp(Bpt, [OA, {
    mergeViewWithContainerWhenSingleView: !0
  }]),
  storageId: OA
}, 1, {
  doNotRegisterOpenCommand: !0,
  isDefault: !0
}), E(), E(), E(), qt(), uM(), er(), id(), vrg(), EDi(), Ve();
var SXi = class extends at {
  constructor(t, e) {
    super(), this._extensionService = t, this._storageService = e, this.collections = new Map(), this._onDidChangeCollections = this._register(new Ze()), this._storageService.remove("terminal.integrated.environmentVariableCollections", 1);
    const n = this._storageService.get("terminal.integrated.environmentVariableCollectionsV2", 1);
    n && (JSON.parse(n).forEach(r => this.collections.set(r.extensionIdentifier, {
      persistent: !0,
      map: OAl(r.collection),
      descriptionMap: FAl(r.description)
    })), this._invalidateExtensionCollections()), this.mergedCollection = this._resolveMergedCollection(), this._register(this._extensionService.onDidChangeExtensions(() => this._invalidateExtensionCollections()));
  }
  get onDidChangeCollections() {
    return this._onDidChangeCollections.event;
  }
  set(t, e) {
    this.collections.set(t, e), this._updateCollections();
  }
  delete(t) {
    this.collections.delete(t), this._updateCollections();
  }
  _updateCollections() {
    this._persistCollectionsEventually(), this.mergedCollection = this._resolveMergedCollection(), this._notifyCollectionUpdatesEventually();
  }
  _persistCollectionsEventually() {
    this._persistCollections();
  }
  _persistCollections() {
    const t = [];
    this.collections.forEach((n, i) => {
      n.persistent && t.push({
        extensionIdentifier: i,
        collection: nys(this.collections.get(i).map),
        description: LAl(n.descriptionMap)
      });
    });
    const e = JSON.stringify(t);
    this._storageService.store("terminal.integrated.environmentVariableCollectionsV2", e, 1, 1);
  }
  _notifyCollectionUpdatesEventually() {
    this._notifyCollectionUpdates();
  }
  _notifyCollectionUpdates() {
    this._onDidChangeCollections.fire(this.mergedCollection);
  }
  _resolveMergedCollection() {
    return new $Al(this.collections);
  }
  async _invalidateExtensionCollections() {
    await this._extensionService.whenInstalledExtensionsRegistered();
    const t = this._extensionService.extensions;
    let e = !1;
    this.collections.forEach((n, i) => {
      t.some(s => s.identifier.value === i) || (this.collections.delete(i), e = !0);
    }), e && this._updateCollections();
  }
};
Ae([qli(1e3)], SXi.prototype, "_persistCollectionsEventually", null), Ae([CZ(1e3)], SXi.prototype, "_notifyCollectionUpdatesEventually", null), SXi = Ae([F(0, nd), F(1, yi)], SXi), Un(), ADi(), Cn(mDn, SXi, 1), E(), Un(), Cn(uLb, ESI, 1), E(), qt(), Oa(), Ve(), Ri(), qc(), Lt(), Cy(), p2(), ss(), ur(), Vi(), kt(), RDi(), xze(), E(), vs(), Oa(), Fd(), Lt(), ss(), Vi(), xze(), lf();
var $Qc = {
    id: Nt.AccessibleView,
    group: "navigation",
    when: q4
  },
  kXi = {
    id: Nt.CommandPalette,
    group: "",
    order: 1
  },
  RSI = class extends ln {
    constructor() {
      super({
        id: "editor.action.accessibleViewNext",
        precondition: ft.and(q4, mAi),
        keybinding: {
          primary: dt.Alt | Xe.BracketRight,
          weight: 200
        },
        menu: [kXi, {
          ...$Qc,
          when: ft.and(q4, mAi)
        }],
        icon: yt.arrowDown,
        title: D(4704, null)
      });
    }
    run(t) {
      t.get(Uee).next();
    }
  };
Ht(RSI);
var PSI = class extends ln {
  constructor() {
    super({
      id: "editor.action.accessibleViewPrevious",
      precondition: ft.and(q4, mAi),
      keybinding: {
        primary: dt.Alt | Xe.BracketLeft,
        weight: 200
      },
      icon: yt.arrowUp,
      menu: [kXi, {
        ...$Qc,
        when: ft.and(q4, mAi)
      }],
      title: D(4705, null)
    });
  }
  run(t) {
    t.get(Uee).previous();
  }
};
Ht(PSI);
var MSI = class extends ln {
  constructor() {
    super({
      id: "editor.action.accessibleViewGoToSymbol",
      precondition: ft.and(ft.or(q4, R4e), Qpl),
      keybinding: {
        primary: dt.CtrlCmd | dt.Shift | Xe.KeyO,
        secondary: [dt.CtrlCmd | dt.Shift | Xe.Period],
        weight: 210
      },
      icon: yt.symbolMisc,
      menu: [kXi, {
        ...$Qc,
        when: ft.and(ft.or(q4, R4e), Qpl)
      }],
      title: D(4706, null)
    });
  }
  run(t) {
    t.get(Uee).goToSymbol();
  }
};
Ht(MSI);
function dLb(t) {
  return t.register(), t;
}
var GQs = dLb(new cnt({
    id: "editor.action.accessibilityHelp",
    precondition: void 0,
    kbOpts: {
      primary: dt.Alt | Xe.F1,
      weight: 200,
      linux: {
        primary: dt.Alt | dt.Shift | Xe.F1,
        secondary: [dt.Alt | Xe.F1]
      },
      kbExpr: R4e.toNegated()
    },
    menuOpts: [{
      menuId: Nt.CommandPalette,
      group: "",
      title: D(4707, null),
      order: 1
    }]
  })),
  hLb = dLb(new cnt({
    id: "editor.action.accessibleView",
    precondition: void 0,
    kbOpts: {
      primary: dt.Alt | Xe.F2,
      weight: 200,
      linux: {
        primary: dt.Alt | dt.Shift | Xe.F2,
        secondary: [dt.Alt | Xe.F2]
      }
    },
    menuOpts: [{
      menuId: Nt.CommandPalette,
      group: "",
      title: D(4708, null),
      order: 1
    }]
  })),
  DSI = class extends ln {
    constructor() {
      super({
        id: "editor.action.accessibleViewDisableHint",
        precondition: ft.and(ft.or(q4, R4e), Xpl),
        keybinding: {
          primary: dt.Alt | Xe.F6,
          weight: 200
        },
        icon: yt.bellSlash,
        menu: [kXi, {
          id: Nt.AccessibleView,
          group: "navigation",
          when: ft.and(ft.or(q4, R4e), Xpl)
        }],
        title: D(4709, null)
      });
    }
    run(t) {
      t.get(Uee).disableHint();
    }
  };
Ht(DSI);
var NSI = class extends ln {
  constructor() {
    super({
      id: "editor.action.accessibilityHelpConfigureKeybindings",
      precondition: ft.and(R4e, Zpl),
      icon: yt.recordKeys,
      keybinding: {
        primary: dt.Alt | Xe.KeyK,
        weight: 200
      },
      menu: [{
        id: Nt.AccessibleView,
        group: "navigation",
        order: 3,
        when: Zpl
      }],
      title: D(4710, null)
    });
  }
  async run(t) {
    await t.get(Uee).configureKeybindings(!0);
  }
};
Ht(NSI);
var LSI = class extends ln {
  constructor() {
    super({
      id: "editor.action.accessibilityHelpConfigureAssignedKeybindings",
      precondition: ft.and(R4e, Jpl),
      icon: yt.recordKeys,
      keybinding: {
        primary: dt.Alt | Xe.KeyA,
        weight: 200
      },
      menu: [{
        id: Nt.AccessibleView,
        group: "navigation",
        order: 4,
        when: Jpl
      }],
      title: D(4711, null)
    });
  }
  async run(t) {
    await t.get(Uee).configureKeybindings(!1);
  }
};
Ht(LSI);
var OSI = class extends ln {
  constructor() {
    super({
      id: "editor.action.accessibilityHelpOpenHelpLink",
      precondition: ft.and(R4e),
      keybinding: {
        primary: dt.Alt | Xe.KeyH,
        weight: 200
      },
      title: D(4712, null)
    });
  }
  run(t) {
    t.get(Uee).openHelpLink();
  }
};
Ht(OSI);
var FSI = class extends ln {
  constructor() {
    super({
      id: "editor.action.accessibleViewAcceptInlineCompletion",
      precondition: ft.and(q4, ft.equals(TJ.key, "inlineCompletions")),
      keybinding: {
        primary: dt.CtrlCmd | Xe.Slash,
        mac: {
          primary: dt.WinCtrl | Xe.Slash
        },
        weight: 200
      },
      icon: yt.check,
      menu: [kXi, {
        id: Nt.AccessibleView,
        group: "navigation",
        order: 0,
        when: ft.and(q4, ft.equals(TJ.key, "inlineCompletions"))
      }],
      title: D(4713, null)
    });
  }
  async run(t) {
    const e = t.get(Xu),
      n = e.getActiveCodeEditor() || e.getFocusedCodeEditor();
    if (!n) return;
    const i = $R.get(n)?.model.get(),
      r = i?.state.get();
    !i || !r || (await i.accept(n), i.stop(), n.focus());
  }
};
Ht(FSI), xv(), jG(), PX(), ex(), E(), Ve(), ur(), UC();
var HQc = class extends at {
  constructor(t, e, n) {
    super(), this._xterm = t, this._configurationService = e, this._logService = n, this._lastCachedMarker = this._register(new ei()), this._priorEditorViewportLineCount = 0, this._lines = [], this.bufferToEditorLineMapping = new Map();
  }
  get lines() {
    return this._lines;
  }
  reset() {
    this._lines = [], this._lastCachedMarker.clear(), this.update();
  }
  update() {
    this._lastCachedMarker.value?.isDisposed && (this._lines = [], this._lastCachedMarker.clear()), this._removeViewportContent(), this._updateCachedContent(), this._updateViewportContent(), this._lastCachedMarker.value = this._xterm.raw.registerMarker(), this._logService.debug("Buffer content tracker: set ", this._lines.length, " lines");
  }
  _updateCachedContent() {
    const t = this._xterm.raw.buffer.active,
      e = this._lastCachedMarker.value?.line ? this._lastCachedMarker.value.line - this._xterm.raw.rows + 1 : 0,
      n = t.baseY;
    if (e < 0 || e > n) return;
    const r = this._configurationService.getValue("terminal.integrated.scrollback") + this._xterm.raw.rows - 1,
      s = n - e;
    if (s + this._lines.length > r) {
      const l = s + this._lines.length - r;
      for (let c = 0; c < l; c++) this._lines.shift();
      this._logService.debug("Buffer content tracker: removed ", l, " lines from top of cached lines, now ", this._lines.length, " lines");
    }
    const o = [];
    let a = "";
    for (let l = e; l < n; l++) {
      const c = t.getLine(l);
      if (!c) continue;
      this.bufferToEditorLineMapping.set(l, this._lines.length + o.length);
      const u = t.getLine(l + 1)?.isWrapped;
      a += c.translateToString(!u), (a && !u || l === t.baseY + this._xterm.raw.rows - 1) && c.length && (o.push(a), a = "");
    }
    this._logService.debug("Buffer content tracker:", o.length, " lines cached"), this._lines.push(...o);
  }
  _removeViewportContent() {
    if (!this._lines.length) return;
    let t = this._priorEditorViewportLineCount,
      e = 1;
    for (; t;) this.bufferToEditorLineMapping.forEach((n, i) => {
      n === this._lines.length - e && this.bufferToEditorLineMapping.delete(i);
    }), this._lines.pop(), e++, t--;
    this._logService.debug("Buffer content tracker: removed lines from viewport, now ", this._lines.length, " lines cached");
  }
  _updateViewportContent() {
    const t = this._xterm.raw.buffer.active;
    this._priorEditorViewportLineCount = 0;
    let e = "";
    for (let n = t.baseY; n < t.baseY + this._xterm.raw.rows; n++) {
      const i = t.getLine(n);
      if (!i) continue;
      this.bufferToEditorLineMapping.set(n, this._lines.length);
      const r = t.getLine(n + 1)?.isWrapped;
      e += i.translateToString(!r), (e && !r || n === t.baseY + this._xterm.raw.rows - 1) && e.length && (this._priorEditorViewportLineCount++, this._lines.push(e), e = "");
    }
    this._logService.debug("Viewport content update complete, ", this._lines.length, " lines in the viewport");
  }
};
HQc = Ae([F(1, fi), F(2, K4)], HQc), E(), Ve(), Lt(), ds(), Vi(), ur(), xze();
var qQs = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._instance = t, this._commandService = n, this._configurationService = i, this._contextKeyService = r, this.id = "terminal-help", this._hasShellIntegration = !1, this.options = {
      type: "help",
      readMoreUrl: "https://code.visualstudio.com/docs/editor/accessibility#_terminal-accessibility"
    }, this.verbositySettingKey = "accessibility.verbosity.terminal", this._hasShellIntegration = e.shellIntegration.status === 2;
  }
  onClose() {
    ft.and(q4, ft.equals(TJ.key, "terminal-help"))?.evaluate(this._contextKeyService.getContext(null)) ? this._commandService.executeCommand("workbench.action.terminal.focusAccessibleBuffer") : this._instance.focus(), this.dispose();
  }
  provideContent() {
    const t = [D(10656, null, "workbench.action.terminal.focusAccessibleBuffer"), D(10657, null), D(10658, null, "workbench.action.terminal.openDetectedLink"), D(10659, null, "workbench.action.terminal.newWithProfile"), D(10660, null, "terminal.integrated.focusAfterRun")];
    return this._configurationService.getValue("terminal.integrated.accessibleViewFocusOnCommandExecution") || t.push(D(10661, null)), this._configurationService.getValue("terminal.integrated.suggest.enabled") && (t.push(D(10662, null, "workbench.action.terminal.requestCompletions")), t.push(D(10663, null)), t.push(D(10664, null, "workbench.action.terminal.acceptSelectedSuggestion", "workbench.action.terminal.configureSuggestSettings")), t.push(D(10665, null, "workbench.action.terminal.suggestToggleDetails", "workbench.action.terminal.suggestToggleDetailsFocus"))), this._instance.shellType === "cmd" && t.push(D(10666, null)), this._hasShellIntegration ? (t.push(D(10667, null)), t.push("- " + D(10668, null, "workbench.action.terminal.accessibleBufferGoToNextCommand")), t.push("- " + D(10669, null, "workbench.action.terminal.accessibleBufferGoToPreviousCommand")), t.push("- " + D(10670, null, "editor.action.accessibleViewGoToSymbol")), t.push("- " + D(10671, null, "workbench.action.terminal.runRecentCommand")), t.push("- " + D(10672, null, "workbench.action.terminal.goToRecentDirectory"))) : t.push(D(10673, null)), t.join(`
`);
  }
};
qQs = Ae([F(2, sr), F(3, fi), F(4, Dr)], qQs), E(), Ve(), ur(), RDi();
var WQc = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._instance = t, this._bufferTracker = e, this.onDidRequestClearLastProvider = i, this.id = "terminal", this.options = {
      type: "view",
      language: "terminal",
      id: "terminal"
    }, this.verbositySettingKey = "accessibility.verbosity.terminal", this.options.customHelp = n, this.options.position = r.getValue("terminal.integrated.accessibleViewPreserveCursorPosition") ? "initial-bottom" : "bottom", this._register(r.onDidChangeConfiguration(s => {
      s.affectsConfiguration("terminal.integrated.accessibleViewPreserveCursorPosition") && (this.options.position = r.getValue("terminal.integrated.accessibleViewPreserveCursorPosition") ? "initial-bottom" : "bottom");
    }));
  }
  onClose() {
    this._instance.focus();
  }
  provideContent() {
    return this._bufferTracker.update(), this._bufferTracker.lines.join(`
`);
  }
  getSymbols() {
    const t = this._getCommandsWithEditorLine() ?? [],
      e = [];
    for (const n of t) {
      const i = n.command.command;
      i && e.push({
        label: i,
        lineNumber: n.lineNumber
      });
    }
    return e;
  }
  _getCommandsWithEditorLine() {
    const t = this._instance.capabilities.get(2),
      e = t?.commands,
      n = t?.currentCommand;
    if (!e?.length) return;
    const i = [];
    for (const r of e) {
      const s = this._getEditorLineForCommand(r);
      s !== void 0 && i.push({
        command: r,
        lineNumber: s,
        exitCode: r.exitCode
      });
    }
    if (n) {
      const r = this._getEditorLineForCommand(n);
      r !== void 0 && i.push({
        command: n,
        lineNumber: r
      });
    }
    return i;
  }
  _getEditorLineForCommand(t) {
    let e;
    if (wct(t) ? e = t.marker?.line : e = t.commandStartMarker?.line, !(e === void 0 || e < 0) && (e = this._bufferTracker.bufferToEditorLineMapping.get(e), e !== void 0)) return e + 1;
  }
};
WQc = Ae([F(4, fi)], WQc), E(), uM(), qt(), Ve(), Cy(), ur(), UC();
var wXi = class extends at {
  constructor(t, e, n, i) {
    super(), this._capabilities = t, this._accessibilityService = e, this._configurationService = n, this._logService = i, this._listeners = this._register(new ei()), this._register(sn.runAndSubscribe(sn.any(this._capabilities.onDidAddCapability, this._capabilities.onDidRemoveCapability, this._accessibilityService.onDidChangeScreenReaderOptimized), () => {
      this._refreshListeners();
    }));
  }
  activate(t) {
    this._terminal = t, this._refreshListeners();
  }
  _refreshListeners() {
    const t = this._capabilities.get(2);
    if (this._shouldBeActive() && t) {
      if (!this._listeners.value) {
        const e = this._terminal?.textarea;
        e && (this._listeners.value = sn.runAndSubscribe(t.promptInputModel.onDidChangeInput, () => this._sync(e)));
      }
    } else this._listeners.clear();
  }
  _shouldBeActive() {
    return this._accessibilityService.isScreenReaderOptimized() || this._configurationService.getValue("terminal.integrated.developer.devMode");
  }
  _sync(t) {
    const e = this._capabilities.get(2);
    e && (t.value = e.promptInputModel.value, t.selectionStart = e.promptInputModel.cursorIndex, t.selectionEnd = e.promptInputModel.cursorIndex, this._logService.debug(`TextAreaSyncAddon#sync: text changed to "${t.value}"`));
  }
};
Ae([CZ(50)], wXi.prototype, "_sync", null), wXi = Ae([F(1, Q1), F(2, fi), F(3, K4)], wXi), gD();
var i$n = class extends Pt {
  constructor(t, e) {
    super(), this._ctx = t, this._instantiationService = e;
  }
  static get(t) {
    return t.getContribution(i$n.ID);
  }
  layout(t) {
    this._addon || (this._addon = this.add(this._instantiationService.createInstance(wXi, this._ctx.instance.capabilities)), t.raw.loadAddon(this._addon), this._addon.activate(t.raw));
  }
};
i$n.ID = "terminal.textAreaSync", i$n = Ae([F(1, _n)], i$n), RX(i$n.ID, i$n);