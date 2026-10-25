var NYs = class extends at {
  constructor(t, e) {
    super(), this._onDidChangeEnablement = this._register(new Ze()), this.onDidChangeEnablement = this._onDidChangeEnablement.event, this.storageManager = this._register(new sTb(t)), this._register(this.storageManager.onDidChange(n => this._onDidChangeEnablement.fire({
      extensions: n,
      source: "storage"
    }))), this._register(e.onDidInstallExtensions(n => n.forEach(({
      local: i,
      operation: r
    }) => {
      i && r === 4 && this._removeFromDisabledExtensions(i.identifier);
    })));
  }
  async enableExtension(t, e) {
    return this._removeFromDisabledExtensions(t) ? (this._onDidChangeEnablement.fire({
      extensions: [t],
      source: e
    }), !0) : !1;
  }
  async disableExtension(t, e) {
    return this._addToDisabledExtensions(t) ? (this._onDidChangeEnablement.fire({
      extensions: [t],
      source: e
    }), !0) : !1;
  }
  getDisabledExtensions() {
    return this._getExtensions(UTt);
  }
  async getDisabledExtensionsAsync() {
    return this.getDisabledExtensions();
  }
  _addToDisabledExtensions(t) {
    const e = this.getDisabledExtensions();
    return e.every(n => !Yc(n, t)) ? (e.push(t), this._setDisabledExtensions(e), !0) : !1;
  }
  _removeFromDisabledExtensions(t) {
    const e = this.getDisabledExtensions();
    for (let n = 0; n < e.length; n++) {
      const i = e[n];
      if (Yc(i, t)) return e.splice(n, 1), this._setDisabledExtensions(e), !0;
    }
    return !1;
  }
  _setDisabledExtensions(t) {
    this._setExtensions(UTt, t);
  }
  _getExtensions(t) {
    return this.storageManager.get(t, 0);
  }
  _setExtensions(t, e) {
    this.storageManager.set(t, e, 0);
  }
};
NYs = Ae([F(0, yi), F(1, hL)], NYs);
var sTb = class extends at {
  constructor(t) {
    super(), this.storageService = t, this.storage = Object.create(null), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._register(t.onDidChangeValue(0, void 0, this._store)(e => this.onDidStorageChange(e)));
  }
  get(t, e) {
    let n;
    return e === 0 ? (G0(this.storage[t]) && (this.storage[t] = this._get(t, e)), n = this.storage[t]) : n = this._get(t, e), JSON.parse(n);
  }
  set(t, e, n) {
    const i = JSON.stringify(e.map(({
      id: s,
      uuid: o
    }) => ({
      id: s,
      uuid: o
    })));
    this._get(t, n) !== i && (n === 0 && (e.length ? this.storage[t] = i : delete this.storage[t]), this._set(t, e.length ? i : void 0, n));
  }
  onDidStorageChange(t) {
    if (!G0(this.storage[t.key]) && this._get(t.key, t.scope) !== this.storage[t.key]) {
      const n = this.get(t.key, t.scope);
      delete this.storage[t.key];
      const i = this.get(t.key, t.scope),
        r = n.filter(o => !i.some(a => Yc(o, a))),
        s = i.filter(o => !n.some(a => Yc(a, o)));
      (r.length || s.length) && this._onDidChange.fire([...r, ...s]);
    }
  }
  _get(t, e) {
    return this.storageService.get(t, e, "[]");
  }
  _set(t, e, n) {
    e ? this.storageService.store(t, e, n, 1) : this.storageService.remove(t, n);
  }
};
id(), jp(), Gs(), bd(), E(), Lt(), By(), er(), M0(), Un(), Gs(), bd(), kt(), ss(), Vi(), _d(), To(), sa(), ds(), Xi(), au(), ao(), n5(), Wm(), FA();
var $3t = Qn("IExtensionBisectService"),
  gHc = class ify {
    constructor(e, n, i, r = (n + i) / 2 | 0) {
      this.extensions = e, this.low = n, this.high = i, this.mid = r;
    }
    static fromJSON(e) {
      if (e) try {
        const n = JSON.parse(e);
        return new ify(n.extensions, n.low, n.high, n.mid);
      } catch {
        return;
      }
    }
  },
  H3t = class {
    constructor(t, e, n) {
      this._storageService = e, this._envService = n, this._disabled = new Map();
      const i = e.get(H3t._storageKey, -1);
      if (this._state = gHc.fromJSON(i), this._state) {
        const {
          mid: r,
          high: s
        } = this._state;
        for (let o = 0; o < this._state.extensions.length; o++) {
          const a = o >= r && o < s;
          this._disabled.set(this._state.extensions[o], a);
        }
        t.warn("extension BISECT active", [...this._disabled]);
      }
    }
    get isActive() {
      return !!this._state;
    }
    get disabledCount() {
      return this._state ? this._state.high - this._state.mid : -1;
    }
    isDisabledByBisect(t) {
      return !this._state || dUa(t.manifest, this._envService.remoteAuthority) || this._isEnabledInEnv(t) ? !1 : this._disabled.get(t.identifier.id) ?? !1;
    }
    _isEnabledInEnv(t) {
      return Array.isArray(this._envService.enableExtensions) && this._envService.enableExtensions.some(e => Yc({
        id: e
      }, t.identifier));
    }
    async start(t) {
      if (this._state) throw new Error("invalid state");
      const e = t.map(i => i.identifier.id),
        n = new gHc(e, 0, e.length, 0);
      this._storageService.store(H3t._storageKey, JSON.stringify(n), -1, 1), await this._storageService.flush();
    }
    async next(t) {
      if (!this._state) throw new Error("invalid state");
      if (t && this._state.mid === 0 && this._state.high === this._state.extensions.length) return {
        bad: !0,
        id: ""
      };
      if (this._state.low === this._state.high - 1) return await this.reset(), {
        id: this._state.extensions[this._state.low],
        bad: t
      };
      const e = new gHc(this._state.extensions, t ? this._state.low : this._state.mid, t ? this._state.mid : this._state.high);
      this._storageService.store(H3t._storageKey, JSON.stringify(e), -1, 1), await this._storageService.flush();
    }
    async reset() {
      this._storageService.remove(H3t._storageKey, -1), await this._storageService.flush();
    }
  };
H3t._storageKey = "extensionBisectState", H3t = Ae([F(0, Ni), F(1, yi), F(2, cs)], H3t), Cn($3t, H3t, 1);
var vHc = class {
  constructor(t, e) {
    e.isActive && W3t.ctxIsBisectActive.bindTo(t).set(!0);
  }
};
vHc = Ae([F(0, Dr), F(1, $3t)], vHc);
var W3t = class {
  constructor(t, e, n) {
    this._extensionBisectService = t, this._notificationService = e, this._commandService = n, t.isActive && this._showBisectPrompt();
  }
  _showBisectPrompt() {
    const t = {
        label: D(12579, null),
        run: () => this._commandService.executeCommand("extension.bisect.next", !1)
      },
      e = {
        label: D(12580, null),
        run: () => this._commandService.executeCommand("extension.bisect.next", !0)
      },
      n = {
        label: "Stop Bisect",
        run: () => this._commandService.executeCommand("extension.bisect.stop")
      },
      i = this._extensionBisectService.disabledCount === 1 ? D(12581, null) : D(12582, null, this._extensionBisectService.disabledCount);
    this._notificationService.prompt(ii.Info, i, [t, e, n], {
      sticky: !0,
      priority: $S.URGENT
    });
  }
};
W3t.ctxIsBisectActive = new pn("isExtensionBisectActive", !1), W3t = Ae([F(0, $3t), F(1, $r), F(2, sr)], W3t), Ui.as(gf.Workbench).registerWorkbenchContribution(vHc, 3), Ui.as(gf.Workbench).registerWorkbenchContribution(W3t, 3, {
  disableInGlass: !0
}), Ht(class extends ln {
  constructor() {
    super({
      id: "extension.bisect.start",
      title: xt(12599, "Start Extension Bisect"),
      category: Zi.Help,
      f1: !0,
      precondition: W3t.ctxIsBisectActive.negate(),
      menu: {
        id: Nt.ViewContainerTitle,
        when: ft.equals("viewContainer", "workbench.view.extensions"),
        group: "2_enablement",
        order: 4
      }
    });
  }
  async run(t) {
    const e = t.get(ud),
      n = t.get(Ec),
      i = t.get(hL),
      r = t.get(mU),
      s = t.get($3t),
      o = (await i.getInstalled(1)).filter(l => r.isEnabled(l));
    (await e.confirm({
      message: D(12583, null),
      detail: D(12584, null, 2 + Math.log2(o.length) | 0),
      primaryButton: D(12585, null)
    })).confirmed && (await s.start(o), n.reload());
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "extension.bisect.next",
      title: xt(12600, "Continue Extension Bisect"),
      category: Zi.Help,
      f1: !0,
      precondition: W3t.ctxIsBisectActive
    });
  }
  async run(t, e) {
    const n = t.get(ud),
      i = t.get(Ec),
      r = t.get($3t),
      s = t.get(_c),
      o = t.get(Vxn),
      a = t.get(sr);
    if (!r.isActive) return;
    if (e === void 0) {
      const c = await this._checkForBad(n, r);
      if (c === null) return;
      e = c;
    }
    if (e === void 0) {
      await r.reset(), i.reload();
      return;
    }
    const l = await r.next(e);
    if (!l) {
      i.reload();
      return;
    }
    if (l.bad) await n.info(D(12586, null), D(12587, null, s.nameShort));else {
      const c = await n.confirm({
        type: ii.Info,
        message: D(12588, null),
        primaryButton: D(12589, null),
        cancelButton: D(12590, null),
        detail: D(12591, null, l.id),
        checkbox: {
          label: D(12592, null),
          checked: !0
        }
      });
      c.checkboxChecked && (await o.disableExtension({
        id: l.id
      }, void 0)), c.confirmed && (await a.executeCommand("workbench.action.openIssueReporter", l.id));
    }
    await r.reset(), i.reload();
  }
  async _checkForBad(t, e) {
    const {
      result: n
    } = await t.prompt({
      type: ii.Info,
      message: D(12593, null),
      detail: D(12594, null, e.disabledCount),
      buttons: [{
        label: D(12595, null),
        run: () => !1
      }, {
        label: D(12596, null),
        run: () => !0
      }, {
        label: D(12597, null),
        run: () => {}
      }],
      cancelButton: {
        label: D(12598, null),
        run: () => null
      }
    });
    return n;
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "extension.bisect.stop",
      title: xt(12601, "Stop Extension Bisect"),
      category: Zi.Help,
      f1: !0,
      precondition: W3t.ctxIsBisectActive
    });
  }
  async run(t) {
    const e = t.get($3t),
      n = t.get(Ec);
    await e.reset(), n.reload();
  }
}), qx(), NTe(), Hqe(), Xi(), kt(), ho(), Eo(), Xn();
var _Hc = "IWorkbenchExtensionEnablementService",
  bHc = "extensionsEnablement/malicious",
  yHc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
      super(), this.storageService = t, this.globalExtensionEnablementService = e, this.contextService = n, this.environmentService = i, this.extensionManagementService = r, this.configurationService = s, this.extensionManagementServerService = o, this.lifecycleService = a, this.notificationService = l, this.extensionBisectService = u, this.allowedExtensionsService = d, this.workspaceTrustManagementService = h, this.workspaceTrustRequestService = p, this.extensionManifestPropertiesService = f, this.logService = _, this._onEnablementChanged = this._register(new Ze()), this.onEnablementChanged = this._onEnablementChanged.event, this.extensionsDisabledExtensions = [], this.delayer = this._register(new OI(0)), this.storageManager = this._register(new sTb(t));
      const b = this._register(new ei());
      b.value = sn.filter(r.onDidUninstallExtension, S => !S.error)(({
        identifier: S
      }) => this._reset(S));
      let y = !1;
      this._register(On(() => y = !0)), this.extensionsManager = this._register(g.createInstance(SHc)), this.extensionsManager.whenInitialized().then(() => {
        y || (b.dispose(), this._onDidChangeExtensions([], [], !1), this._register(this.extensionsManager.onDidChangeExtensions(({
          added: S,
          removed: k,
          isProfileSwitch: w
        }) => this._onDidChangeExtensions(S, k, w))), this.loopCheckForMaliciousExtensions());
      }), this._register(this.globalExtensionEnablementService.onDidChangeEnablement(({
        extensions: S,
        source: k
      }) => this._onDidChangeGloballyDisabledExtensions(S, k))), this._register(d.onDidChangeAllowedExtensionsConfigValue(() => this._onDidChangeExtensions([], [], !1))), this._register(this.storageService.onDidChangeValue(-1, bHc, this._store)(() => this._maliciousExtensionsCache = void 0)), this.allUserExtensionsDisabled && this.lifecycleService.when(4).then(() => {
        this.notificationService.prompt(ii.Info, D(12602, null), [{
          label: D(12603, null),
          run: () => c.reload({
            disableExtensions: !1
          })
        }], {
          sticky: !0,
          priority: $S.URGENT
        });
      });
    }
    get hasWorkspace() {
      return this.contextService.getWorkbenchState() !== 1;
    }
    get allUserExtensionsDisabled() {
      return this.environmentService.disableExtensions === !0;
    }
    getEnablementState(t) {
      return this._computeEnablementState(t, this.extensionsManager.extensions, this.getWorkspaceType());
    }
    getEnablementStates(t, e = {}) {
      const n = new Map(),
        i = {
          ...this.getWorkspaceType(),
          ...e
        },
        r = {
          globallyDisabledExtensions: this.globalExtensionEnablementService.getDisabledExtensions(),
          workspaceEnabledExtensions: this._getWorkspaceEnabledExtensions(),
          workspaceDisabledExtensions: this._getWorkspaceDisabledExtensions()
        };
      return t.map(s => this._computeEnablementState(s, t, i, n, r));
    }
    getDependenciesEnablementStates(t) {
      return Vwf(this.extensionsManager.extensions, t).map(e => [e, this.getEnablementState(e)]);
    }
    canChangeEnablement(t) {
      try {
        return this.throwErrorIfCannotChangeEnablement(t), !0;
      } catch {
        return !1;
      }
    }
    canChangeWorkspaceEnablement(t) {
      if (!this.canChangeEnablement(t)) return !1;
      try {
        return this.throwErrorIfCannotChangeWorkspaceEnablement(t), !0;
      } catch {
        return !1;
      }
    }
    throwErrorIfCannotChangeEnablement(t, e) {
      if (REn(t.manifest)) throw new Error(D(12604, null, t.manifest.displayName || t.identifier.id));
      if (this._isEnabledInEnv(t)) throw new Error(D(12605, null, t.manifest.displayName || t.identifier.id));
      this.throwErrorIfEnablementStateCannotBeChanged(t, this.getEnablementState(t), e);
    }
    throwErrorIfEnablementStateCannotBeChanged(t, e, n) {
      switch (e) {
        case 2:
          throw new Error(D(12606, null, t.manifest.displayName || t.identifier.id));
        case 4:
          throw new Error(D(12607, null, t.manifest.displayName || t.identifier.id));
        case 5:
          throw new Error(D(12608, null, t.manifest.displayName || t.identifier.id));
        case 1:
          throw new Error(D(12609, null, t.manifest.displayName || t.identifier.id));
        case 7:
          throw new Error(D(12610, null, t.manifest.displayName || t.identifier.id));
        case 6:
          throw new Error(D(12611, null, t.manifest.displayName || t.identifier.id));
        case 8:
          if (n) break;
          for (const i of Vwf(this.extensionsManager.extensions, t)) if (!this.isEnabled(i)) throw new Error(D(12612, null, t.manifest.displayName || t.identifier.id, i.manifest.displayName || i.identifier.id));
      }
    }
    throwErrorIfCannotChangeWorkspaceEnablement(t) {
      if (!this.hasWorkspace) throw new Error(D(12613, null));
      if (qgk(t.manifest)) throw new Error(D(12614, null, t.manifest.displayName || t.identifier.id));
    }
    async setEnablement(t, e) {
      await this.extensionsManager.whenInitialized(), (e === 11 || e === 12) && t.push(...this.getExtensionsToEnableRecursively(t, this.extensionsManager.extensions, e, {
        dependencies: !0,
        pack: !0
      }));
      const n = e === 10 || e === 12;
      for (const s of t) n ? this.throwErrorIfCannotChangeWorkspaceEnablement(s) : this.throwErrorIfCannotChangeEnablement(s);
      const i = [];
      for (const s of t) {
        const o = this.getEnablementState(s);
        if (o === 0 || o === 8 && this.getDependenciesEnablementStates(s).every(([, a]) => this.isEnabledEnablementState(a) || a === 0)) {
          const a = await this.workspaceTrustRequestService.requestWorkspaceTrust();
          i.push(a ?? !1);
        } else i.push(await this._setUserEnablementState(s, e));
      }
      const r = t.filter((s, o) => i[o]);
      return r.length && this._onEnablementChanged.fire(r), i;
    }
    getExtensionsToEnableRecursively(t, e, n, i, r = []) {
      if (!i.dependencies && !i.pack) return [];
      const s = t.filter(a => r.indexOf(a) === -1);
      if (!s.length) return [];
      for (const a of s) r.push(a);
      const o = [];
      for (const a of e) {
        if (r.some(c => Yc(c.identifier, a.identifier))) continue;
        const l = this.getEnablementState(a);
        if (!this.isEnabledEnablementState(l) && l !== 1 && t.some(c => i.dependencies && c.manifest.extensionDependencies?.some(u => Yc({
          id: u
        }, a.identifier)) || i.pack && c.manifest.extensionPack?.some(u => Yc({
          id: u
        }, a.identifier)))) {
          const c = o.findIndex(u => Yc(u.identifier, a.identifier));
          if (c === -1) o.push(a);else try {
            this.throwErrorIfEnablementStateCannotBeChanged(a, l, !0), o.splice(c, 1, a);
          } catch {}
        }
      }
      return o.length && o.push(...this.getExtensionsToEnableRecursively(o, e, n, i, r)), o;
    }
    _setUserEnablementState(t, e) {
      if (this._getUserEnablementState(t.identifier) === e) return Promise.resolve(!1);
      switch (e) {
        case 11:
          this._enableExtension(t.identifier);
          break;
        case 9:
          this._disableExtension(t.identifier);
          break;
        case 12:
          this._enableExtensionInWorkspace(t.identifier);
          break;
        case 10:
          this._disableExtensionInWorkspace(t.identifier);
          break;
      }
      return Promise.resolve(!0);
    }
    isEnabled(t) {
      const e = this.getEnablementState(t);
      return this.isEnabledEnablementState(e);
    }
    isEnabledEnablementState(t) {
      return t === 3 || t === 12 || t === 11;
    }
    isDisabledGlobally(t) {
      return this._isDisabledGlobally(t.identifier);
    }
    getUserEnablementState(t) {
      return this._getUserEnablementState(t.identifier);
    }
    _computeEnablementState(t, e, n, i, r) {
      i = i ?? new Map();
      let s = i.get(t);
      if (s !== void 0) return s;
      s = this._getUserEnablementState(t.identifier, r);
      const o = this.isEnabledEnablementState(s);
      return Apl(t.identifier, this.getMaliciousExtensionsForCheck()) ? s = 4 : o && t.type === 1 && this.allowedExtensionsService.isAllowed(t) !== !0 ? s = 7 : o && !t.isValid ? s = 6 : this.extensionBisectService.isDisabledByBisect(t) || this._isDisabledInEnv(t) ? s = 2 : this._isDisabledByVirtualWorkspace(t, n) ? s = 5 : o && this._isDisabledByWorkspaceTrust(t, n) ? s = 0 : this._isDisabledByExtensionKind(t) ? s = 1 : o && this._isDisabledByExtensionDependency(t, e, n, i, r) ? s = 8 : !o && this._isEnabledInEnv(t) && (s = 3), i.set(t, s), s;
    }
    _isDisabledInEnv(t) {
      if (this.allUserExtensionsDisabled) return !t.isBuiltin && !dUa(t.manifest, this.environmentService.remoteAuthority);
      const e = this.environmentService.disableExtensions;
      return Array.isArray(e) ? e.some(n => Yc({
        id: n
      }, t.identifier)) : !!Yc({
        id: Zwf.value
      }, t.identifier);
    }
    _isEnabledInEnv(t) {
      const e = this.environmentService.enableExtensions;
      return Array.isArray(e) ? e.some(n => Yc({
        id: n
      }, t.identifier)) : !1;
    }
    _isDisabledByVirtualWorkspace(t, e) {
      return !(!e.virtual || this.extensionManifestPropertiesService.getExtensionVirtualWorkspaceSupportType(t.manifest) !== !1 || this.extensionManagementServerService.getExtensionManagementServer(t) === this.extensionManagementServerService.webExtensionManagementServer && this.extensionManifestPropertiesService.canExecuteOnWeb(t.manifest));
    }
    _isDisabledByExtensionKind(t) {
      if (this.extensionManagementServerService.remoteExtensionManagementServer || this.extensionManagementServerService.webExtensionManagementServer) {
        const e = this.extensionManagementServerService.getExtensionInstallLocation(t);
        for (const n of this.extensionManifestPropertiesService.getExtensionKind(t.manifest)) {
          if (n === "ui" && e === 1 || n === "workspace" && e === 2) return !1;
          if (n === "web") {
            if (this.extensionManagementServerService.webExtensionManagementServer) {
              if (e === 3 || e === 2) return !1;
            } else if (e === 1) {
              const i = this.configurationService.getValue(Ppl);
              if (i === !0 || i === "auto") return !1;
            }
          }
        }
        return !0;
      }
      return !1;
    }
    _isDisabledByWorkspaceTrust(t, e) {
      return e.trusted ? !1 : this.contextService.isInsideWorkspace(t.location) ? !0 : this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(t.manifest) === !1;
    }
    _isDisabledByExtensionDependency(t, e, n, i, r) {
      if (!t.manifest.extensionDependencies) return !1;
      const s = e.filter(a => t.manifest.extensionDependencies?.some(l => Yc(a.identifier, {
        id: l
      }) && (this.extensionManagementServerService.getExtensionManagementServer(a) === this.extensionManagementServerService.getExtensionManagementServer(t) || (a.manifest.main || a.manifest.browser) && a.manifest.api === "none")));
      if (!s.length) return !1;
      const o = i.has(t);
      o || i.set(t, 11);
      try {
        for (const a of s) {
          const l = this._computeEnablementState(a, e, n, i, r);
          if (!this.isEnabledEnablementState(l) && l !== 1) return !0;
        }
      } finally {
        o || i.delete(t);
      }
      return !1;
    }
    _getUserEnablementState(t, e) {
      if (this.hasWorkspace) {
        if ((e?.workspaceEnabledExtensions ?? this._getWorkspaceEnabledExtensions()).filter(n => Yc(n, t))[0]) return 12;
        if ((e?.workspaceDisabledExtensions ?? this._getWorkspaceDisabledExtensions()).filter(n => Yc(n, t))[0]) return 10;
      }
      return this._isDisabledGlobally(t, e) ? 9 : 11;
    }
    _isDisabledGlobally(t, e) {
      return (e?.globallyDisabledExtensions ?? this.globalExtensionEnablementService.getDisabledExtensions()).some(n => Yc(n, t));
    }
    _enableExtension(t) {
      return this._removeFromWorkspaceDisabledExtensions(t), this._removeFromWorkspaceEnabledExtensions(t), this.globalExtensionEnablementService.enableExtension(t, _Hc);
    }
    _disableExtension(t) {
      return this._removeFromWorkspaceDisabledExtensions(t), this._removeFromWorkspaceEnabledExtensions(t), this.globalExtensionEnablementService.disableExtension(t, _Hc);
    }
    _enableExtensionInWorkspace(t) {
      this._removeFromWorkspaceDisabledExtensions(t), this._addToWorkspaceEnabledExtensions(t);
    }
    _disableExtensionInWorkspace(t) {
      this._addToWorkspaceDisabledExtensions(t), this._removeFromWorkspaceEnabledExtensions(t);
    }
    _addToWorkspaceDisabledExtensions(t) {
      if (!this.hasWorkspace) return Promise.resolve(!1);
      const e = this._getWorkspaceDisabledExtensions();
      return e.every(n => !Yc(n, t)) ? (e.push(t), this._setDisabledExtensions(e), Promise.resolve(!0)) : Promise.resolve(!1);
    }
    async _removeFromWorkspaceDisabledExtensions(t) {
      if (!this.hasWorkspace) return !1;
      const e = this._getWorkspaceDisabledExtensions();
      for (let n = 0; n < e.length; n++) {
        const i = e[n];
        if (Yc(i, t)) return e.splice(n, 1), this._setDisabledExtensions(e), !0;
      }
      return !1;
    }
    _addToWorkspaceEnabledExtensions(t) {
      if (!this.hasWorkspace) return !1;
      const e = this._getWorkspaceEnabledExtensions();
      return e.every(n => !Yc(n, t)) ? (e.push(t), this._setEnabledExtensions(e), !0) : !1;
    }
    _removeFromWorkspaceEnabledExtensions(t) {
      if (!this.hasWorkspace) return !1;
      const e = this._getWorkspaceEnabledExtensions();
      for (let n = 0; n < e.length; n++) {
        const i = e[n];
        if (Yc(i, t)) return e.splice(n, 1), this._setEnabledExtensions(e), !0;
      }
      return !1;
    }
    _getWorkspaceEnabledExtensions() {
      return this._getExtensions(Sil);
    }
    _setEnabledExtensions(t) {
      this._setExtensions(Sil, t);
    }
    _getWorkspaceDisabledExtensions() {
      return this._getExtensions(UTt);
    }
    _setDisabledExtensions(t) {
      this._setExtensions(UTt, t);
    }
    _getExtensions(t) {
      return this.hasWorkspace ? this.storageManager.get(t, 1) : [];
    }
    _setExtensions(t, e) {
      this.storageManager.set(t, e, 1);
    }
    async _onDidChangeGloballyDisabledExtensions(t, e) {
      if (e !== _Hc) {
        await this.extensionsManager.whenInitialized();
        const n = this.extensionsManager.extensions.filter(i => t.some(r => Yc(r, i.identifier)));
        this._onEnablementChanged.fire(n);
      }
    }
    _onDidChangeExtensions(t, e, n) {
      const i = t.filter(s => !this.isEnabledEnablementState(this.getEnablementState(s))),
        r = this.extensionsDisabledExtensions;
      this.extensionsDisabledExtensions = this.extensionsManager.extensions.filter(s => {
        const o = this.getEnablementState(s);
        return o === 8 || o === 7 || o === 4;
      });
      for (const s of r) this.extensionsDisabledExtensions.every(o => !Yc(o.identifier, s.identifier)) && i.push(s);
      for (const s of this.extensionsDisabledExtensions) r.every(o => !Yc(o.identifier, s.identifier)) && i.push(s);
      i.length && this._onEnablementChanged.fire(i), n || e.forEach(({
        identifier: s
      }) => this._reset(s));
    }
    async updateExtensionsEnablementsWhenWorkspaceTrustChanges() {
      await this.extensionsManager.whenInitialized();
      const t = s => {
          const o = new Map();
          return this.extensionsManager.extensions.map(a => [a, this._computeEnablementState(a, this.extensionsManager.extensions, s, o)]);
        },
        e = this.getWorkspaceType(),
        n = t({
          ...e,
          trusted: !0
        }),
        i = t({
          ...e,
          trusted: !1
        }),
        r = n.filter(([, s], o) => s !== i[o][1]).map(([s]) => s);
      r.length && this._onEnablementChanged.fire(r);
    }
    getWorkspaceType() {
      return {
        trusted: this.workspaceTrustManagementService.isWorkspaceTrusted(),
        virtual: xnl(this.contextService.getWorkspace())
      };
    }
    _reset(t) {
      this._removeFromWorkspaceDisabledExtensions(t), this._removeFromWorkspaceEnabledExtensions(t), this.globalExtensionEnablementService.enableExtension(t);
    }
    loopCheckForMaliciousExtensions() {
      this.checkForMaliciousExtensions().then(() => this.delayer.trigger(() => {}, 1e3 * 60 * 5)).then(() => this.loopCheckForMaliciousExtensions());
    }
    async checkForMaliciousExtensions() {
      try {
        const t = await this.extensionManagementService.getExtensionsControlManifest();
        this.storeMaliciousExtensions(t.malicious) && this._onDidChangeExtensions([], [], !1);
      } catch (t) {
        this.logService.error(t);
      }
    }
    getMaliciousExtensions() {
      return this.storageService.getObject(bHc, -1, []);
    }
    getMaliciousExtensionsForCheck() {
      return this._maliciousExtensionsCache || (this._maliciousExtensionsCache = this.getMaliciousExtensions()), this._maliciousExtensionsCache;
    }
    storeMaliciousExtensions(t) {
      const e = this.getMaliciousExtensions();
      return dm(e, t, (n, i) => !Zo(n) && !Zo(i) ? Yc(n, i) : n === i) ? !1 : (this._maliciousExtensionsCache = void 0, this.storageService.store(bHc, JSON.stringify(t), -1, 1), !0);
    }
  };
yHc = Ae([F(0, yi), F(1, Vxn), F(2, kr), F(3, cs), F(4, hL), F(5, fi), F(6, i9e), F(7, Cp), F(8, $r), F(9, Ec), F(10, $3t), F(11, Yae), F(12, NM), F(13, zCe), F(14, gye), F(15, _n), F(16, Ni)], yHc);
var SHc = class extends at {
  constructor(t, e, n) {
    super(), this.extensionManagementService = t, this.extensionManagementServerService = e, this.logService = n, this._extensions = [], this._onDidChangeExtensions = this._register(new Ze()), this.onDidChangeExtensions = this._onDidChangeExtensions.event, this.disposed = !1, this._register(On(() => this.disposed = !0)), this.initializePromise = this.initialize();
  }
  get extensions() {
    return this._extensions;
  }
  whenInitialized() {
    return this.initializePromise;
  }
  async initialize() {
    try {
      if (this._extensions = [...(await this.extensionManagementService.getInstalled()), ...(await this.extensionManagementService.getInstalledWorkspaceExtensions(!0))], this.disposed) return;
      this._onDidChangeExtensions.fire({
        added: this.extensions,
        removed: [],
        isProfileSwitch: !1
      });
    } catch (t) {
      this.logService.error(t);
    }
    this.disposed || (this._register(this.extensionManagementService.onDidInstallExtensions(t => this.updateExtensions(t.reduce((e, {
      local: n,
      operation: i
    }) => (n && i !== 4 && e.push(n), e), []), [], void 0, !1))), this._register(sn.filter(this.extensionManagementService.onDidUninstallExtension, t => !t.error)(t => this.updateExtensions([], [t.identifier], t.server, !1))), this._register(this.extensionManagementService.onDidChangeProfile(({
      added: t,
      removed: e,
      server: n
    }) => {
      this.updateExtensions(t, e.map(({
        identifier: i
      }) => i), n, !0);
    })));
  }
  updateExtensions(t, e, n, i) {
    if (t.length) {
      for (const s of t) {
        const o = this.extensionManagementServerService.getExtensionManagementServer(s),
          a = this._extensions.findIndex(l => Yc(l.identifier, s.identifier) && this.extensionManagementServerService.getExtensionManagementServer(l) === o);
        a !== -1 && this._extensions.splice(a, 1);
      }
      this._extensions.push(...t);
    }
    const r = [];
    for (const s of e) {
      const o = this._extensions.findIndex(a => Yc(a.identifier, s) && this.extensionManagementServerService.getExtensionManagementServer(a) === n);
      o !== -1 && r.push(...this._extensions.splice(o, 1));
    }
    (t.length || r.length) && this._onDidChangeExtensions.fire({
      added: t,
      removed: r,
      isProfileSwitch: i
    });
  }
};
SHc = Ae([F(0, NG), F(1, i9e), F(2, Ni)], SHc), Cn(mU, yHc, 1), E(), ho(), qt(), Ve(), Un(), er(), E(), kt();
var rXE = Qn("extensionRecommendationsService"),
  sXE = Qn("IExtensionIgnoredRecommendationsService");
E(), ho(), qt(), PM(), Ve(), NB(), fs(), Un(), kt(), wr(), Gu(), Ep(), Vp(), Lt(), mMe(), hu();