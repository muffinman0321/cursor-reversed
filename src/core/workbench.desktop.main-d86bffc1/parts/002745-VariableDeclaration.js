var N0r = class extends Ee {
  constructor(e, t) {
    super(), this._onDidChangeEnablement = this._register(new be()), this.onDidChangeEnablement = this._onDidChangeEnablement.event, this.storageManager = this._register(new Xvm(e)), this._register(this.storageManager.onDidChange(n => this._onDidChangeEnablement.fire({
      extensions: n,
      source: "storage"
    }))), this._register(t.onDidInstallExtensions(n => n.forEach(({
      local: i,
      operation: r
    }) => {
      i && r === 4 && this._removeFromDisabledExtensions(i.identifier);
    })));
  }
  async enableExtension(e, t) {
    return this._removeFromDisabledExtensions(e) ? (this._onDidChangeEnablement.fire({
      extensions: [e],
      source: t
    }), !0) : !1;
  }
  async disableExtension(e, t) {
    return this._addToDisabledExtensions(e) ? (this._onDidChangeEnablement.fire({
      extensions: [e],
      source: t
    }), !0) : !1;
  }
  getDisabledExtensions() {
    return this._getExtensions(Pnt);
  }
  async getDisabledExtensionsAsync() {
    return this.getDisabledExtensions();
  }
  _addToDisabledExtensions(e) {
    const t = this.getDisabledExtensions();
    return t.every(n => !Ao(n, e)) ? (t.push(e), this._setDisabledExtensions(t), !0) : !1;
  }
  _removeFromDisabledExtensions(e) {
    const t = this.getDisabledExtensions();
    for (let n = 0; n < t.length; n++) {
      const i = t[n];
      if (Ao(i, e)) return t.splice(n, 1), this._setDisabledExtensions(t), !0;
    }
    return !1;
  }
  _setDisabledExtensions(e) {
    this._setExtensions(Pnt, e);
  }
  _getExtensions(e) {
    return this.storageManager.get(e, 0);
  }
  _setExtensions(e, t) {
    this.storageManager.set(e, t, 0);
  }
};
N0r = re([C(0, _n), C(1, KE)], N0r);
var Xvm = class extends Ee {
  constructor(e) {
    super(), this.storageService = e, this.storage = Object.create(null), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(e.onDidChangeValue(0, void 0, this._store)(t => this.onDidStorageChange(t)));
  }
  get(e, t) {
    let n;
    return t === 0 ? (wf(this.storage[e]) && (this.storage[e] = this._get(e, t)), n = this.storage[e]) : n = this._get(e, t), JSON.parse(n);
  }
  set(e, t, n) {
    const i = JSON.stringify(t.map(({
      id: s,
      uuid: o
    }) => ({
      id: s,
      uuid: o
    })));
    this._get(e, n) !== i && (n === 0 && (t.length ? this.storage[e] = i : delete this.storage[e]), this._set(e, t.length ? i : void 0, n));
  }
  onDidStorageChange(e) {
    if (!wf(this.storage[e.key]) && this._get(e.key, e.scope) !== this.storage[e.key]) {
      const n = this.get(e.key, e.scope);
      delete this.storage[e.key];
      const i = this.get(e.key, e.scope),
        r = n.filter(o => !i.some(a => Ao(o, a))),
        s = i.filter(o => !n.some(a => Ao(a, o)));
      (r.length || s.length) && this._onDidChange.fire([...r, ...s]);
    }
  }
  _get(e, t) {
    return this.storageService.get(e, t, "[]");
  }
  _set(e, t, n) {
    t ? this.storageService.store(e, t, n, 1) : this.storageService.remove(e, n);
  }
};
mc(), Nd(), tr(), Ul(), I(), ut(), Bg(), Vn(), V_(), Mn(), tr(), Ul(), nt(), ni(), dn(), jc(), pr(), ms(), wi(), Xn(), Xa(), jr(), Xw(), Uu(), ES();
var Vat = vn("IExtensionBisectService"),
  Kma = class $eg {
    constructor(t, n, i, r = (n + i) / 2 | 0) {
      this.extensions = t, this.low = n, this.high = i, this.mid = r;
    }
    static fromJSON(t) {
      if (t) try {
        const n = JSON.parse(t);
        return new $eg(n.extensions, n.low, n.high, n.mid);
      } catch {
        return;
      }
    }
  },
  qat = class {
    constructor(e, t, n) {
      this._storageService = t, this._envService = n, this._disabled = new Map();
      const i = t.get(qat._storageKey, -1);
      if (this._state = Kma.fromJSON(i), this._state) {
        const {
          mid: r,
          high: s
        } = this._state;
        for (let o = 0; o < this._state.extensions.length; o++) {
          const a = o >= r && o < s;
          this._disabled.set(this._state.extensions[o], a);
        }
        e.warn("extension BISECT active", [...this._disabled]);
      }
    }
    get isActive() {
      return !!this._state;
    }
    get disabledCount() {
      return this._state ? this._state.high - this._state.mid : -1;
    }
    isDisabledByBisect(e) {
      return !this._state || LXs(e.manifest, this._envService.remoteAuthority) || this._isEnabledInEnv(e) ? !1 : this._disabled.get(e.identifier.id) ?? !1;
    }
    _isEnabledInEnv(e) {
      return Array.isArray(this._envService.enableExtensions) && this._envService.enableExtensions.some(t => Ao({
        id: t
      }, e.identifier));
    }
    async start(e) {
      if (this._state) throw new Error("invalid state");
      const t = e.map(i => i.identifier.id),
        n = new Kma(t, 0, t.length, 0);
      this._storageService.store(qat._storageKey, JSON.stringify(n), -1, 1), await this._storageService.flush();
    }
    async next(e) {
      if (!this._state) throw new Error("invalid state");
      if (e && this._state.mid === 0 && this._state.high === this._state.extensions.length) return {
        bad: !0,
        id: ""
      };
      if (this._state.low === this._state.high - 1) return await this.reset(), {
        id: this._state.extensions[this._state.low],
        bad: e
      };
      const t = new Kma(this._state.extensions, e ? this._state.low : this._state.mid, e ? this._state.mid : this._state.high);
      this._storageService.store(qat._storageKey, JSON.stringify(t), -1, 1), await this._storageService.flush();
    }
    async reset() {
      this._storageService.remove(qat._storageKey, -1), await this._storageService.flush();
    }
  };
qat._storageKey = "extensionBisectState", qat = re([C(0, Gn), C(1, _n), C(2, nr)], qat), un(Vat, qat, 1);
var Yma = class {
  constructor(e, t) {
    t.isActive && zat.ctxIsBisectActive.bindTo(e).set(!0);
  }
};
Yma = re([C(0, Tn), C(1, Vat)], Yma);
var zat = class {
  constructor(e, t, n) {
    this._extensionBisectService = e, this._notificationService = t, this._commandService = n, e.isActive && this._showBisectPrompt();
  }
  _showBisectPrompt() {
    const e = {
        label: k(12579, null),
        run: () => this._commandService.executeCommand("extension.bisect.next", !1)
      },
      t = {
        label: k(12580, null),
        run: () => this._commandService.executeCommand("extension.bisect.next", !0)
      },
      n = {
        label: "Stop Bisect",
        run: () => this._commandService.executeCommand("extension.bisect.stop")
      },
      i = this._extensionBisectService.disabledCount === 1 ? k(12581, null) : k(12582, null, this._extensionBisectService.disabledCount);
    this._notificationService.prompt(_i.Info, i, [e, t, n], {
      sticky: !0,
      priority: Cy.URGENT
    });
  }
};
zat.ctxIsBisectActive = new Mt("isExtensionBisectActive", !1), zat = re([C(0, Vat), C(1, pi), C(2, Wn)], zat), yn.as(Mu.Workbench).registerWorkbenchContribution(Yma, 3), yn.as(Mu.Workbench).registerWorkbenchContribution(zat, 3, {
  disableInGlass: !0
}), Ye(class extends vt {
  constructor() {
    super({
      id: "extension.bisect.start",
      title: De(12599, "Start Extension Bisect"),
      category: Kn.Help,
      f1: !0,
      precondition: zat.ctxIsBisectActive.negate(),
      menu: {
        id: Le.ViewContainerTitle,
        when: he.equals("viewContainer", "workbench.view.extensions"),
        group: "2_enablement",
        order: 4
      }
    });
  }
  async run(e) {
    const t = e.get(Mc),
      n = e.get(ec),
      i = e.get(KE),
      r = e.get(qk),
      s = e.get(Vat),
      o = (await i.getInstalled(1)).filter(c => r.isEnabled(c));
    (await t.confirm({
      message: k(12583, null),
      detail: k(12584, null, 2 + Math.log2(o.length) | 0),
      primaryButton: k(12585, null)
    })).confirmed && (await s.start(o), n.reload());
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "extension.bisect.next",
      title: De(12600, "Continue Extension Bisect"),
      category: Kn.Help,
      f1: !0,
      precondition: zat.ctxIsBisectActive
    });
  }
  async run(e, t) {
    const n = e.get(Mc),
      i = e.get(ec),
      r = e.get(Vat),
      s = e.get(Ko),
      o = e.get(rqt),
      a = e.get(Wn);
    if (!r.isActive) return;
    if (t === void 0) {
      const l = await this._checkForBad(n, r);
      if (l === null) return;
      t = l;
    }
    if (t === void 0) {
      await r.reset(), i.reload();
      return;
    }
    const c = await r.next(t);
    if (!c) {
      i.reload();
      return;
    }
    if (c.bad) await n.info(k(12586, null), k(12587, null, s.nameShort));else {
      const l = await n.confirm({
        type: _i.Info,
        message: k(12588, null),
        primaryButton: k(12589, null),
        cancelButton: k(12590, null),
        detail: k(12591, null, c.id),
        checkbox: {
          label: k(12592, null),
          checked: !0
        }
      });
      l.checkboxChecked && (await o.disableExtension({
        id: c.id
      }, void 0)), l.confirmed && (await a.executeCommand("workbench.action.openIssueReporter", c.id));
    }
    await r.reset(), i.reload();
  }
  async _checkForBad(e, t) {
    const {
      result: n
    } = await e.prompt({
      type: _i.Info,
      message: k(12593, null),
      detail: k(12594, null, t.disabledCount),
      buttons: [{
        label: k(12595, null),
        run: () => !1
      }, {
        label: k(12596, null),
        run: () => !0
      }, {
        label: k(12597, null),
        run: () => {}
      }],
      cancelButton: {
        label: k(12598, null),
        run: () => null
      }
    });
    return n;
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "extension.bisect.stop",
      title: De(12601, "Stop Extension Bisect"),
      category: Kn.Help,
      f1: !0,
      precondition: zat.ctxIsBisectActive
    });
  }
  async run(e) {
    const t = e.get(Vat),
      n = e.get(ec);
    await t.reset(), n.reload();
  }
}), OC(), Hhe(), Xn(), nt(), br(), Ir(), gn();
var Xma = "IWorkbenchExtensionEnablementService",
  Zma = "extensionsEnablement/malicious",
  Qma = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      super(), this.storageService = e, this.globalExtensionEnablementService = t, this.contextService = n, this.environmentService = i, this.extensionManagementService = r, this.configurationService = s, this.extensionManagementServerService = o, this.lifecycleService = a, this.notificationService = c, this.extensionBisectService = u, this.allowedExtensionsService = h, this.workspaceTrustManagementService = p, this.workspaceTrustRequestService = g, this.extensionManifestPropertiesService = f, this.logService = b, this._onEnablementChanged = this._register(new be()), this.onEnablementChanged = this._onEnablementChanged.event, this.extensionsDisabledExtensions = [], this.delayer = this._register(new bg(0)), this.storageManager = this._register(new Xvm(e));
      const y = this._register(new on());
      y.value = It.filter(r.onDidUninstallExtension, E => !E.error)(({
        identifier: E
      }) => this._reset(E));
      let w = !1;
      this._register(en(() => w = !0)), this.extensionsManager = this._register(v.createInstance(Jma)), this.extensionsManager.whenInitialized().then(() => {
        w || (y.dispose(), this._onDidChangeExtensions([], [], !1), this._register(this.extensionsManager.onDidChangeExtensions(({
          added: E,
          removed: x,
          isProfileSwitch: A
        }) => this._onDidChangeExtensions(E, x, A))), this.loopCheckForMaliciousExtensions());
      }), this._register(this.globalExtensionEnablementService.onDidChangeEnablement(({
        extensions: E,
        source: x
      }) => this._onDidChangeGloballyDisabledExtensions(E, x))), this._register(h.onDidChangeAllowedExtensionsConfigValue(() => this._onDidChangeExtensions([], [], !1))), this._register(this.storageService.onDidChangeValue(-1, Zma, this._store)(() => this._maliciousExtensionsCache = void 0)), this.allUserExtensionsDisabled && this.lifecycleService.when(4).then(() => {
        this.notificationService.prompt(_i.Info, k(12602, null), [{
          label: k(12603, null),
          run: () => l.reload({
            disableExtensions: !1
          })
        }], {
          sticky: !0,
          priority: Cy.URGENT
        });
      });
    }
    get hasWorkspace() {
      return this.contextService.getWorkbenchState() !== 1;
    }
    get allUserExtensionsDisabled() {
      return this.environmentService.disableExtensions === !0;
    }
    getEnablementState(e) {
      return this._computeEnablementState(e, this.extensionsManager.extensions, this.getWorkspaceType());
    }
    getEnablementStates(e, t = {}) {
      const n = new Map(),
        i = {
          ...this.getWorkspaceType(),
          ...t
        },
        r = {
          globallyDisabledExtensions: this.globalExtensionEnablementService.getDisabledExtensions(),
          workspaceEnabledExtensions: this._getWorkspaceEnabledExtensions(),
          workspaceDisabledExtensions: this._getWorkspaceDisabledExtensions()
        };
      return e.map(s => this._computeEnablementState(s, e, i, n, r));
    }
    getDependenciesEnablementStates(e) {
      return Vtr(this.extensionsManager.extensions, e).map(t => [t, this.getEnablementState(t)]);
    }
    canChangeEnablement(e) {
      try {
        return this.throwErrorIfCannotChangeEnablement(e), !0;
      } catch {
        return !1;
      }
    }
    canChangeWorkspaceEnablement(e) {
      if (!this.canChangeEnablement(e)) return !1;
      try {
        return this.throwErrorIfCannotChangeWorkspaceEnablement(e), !0;
      } catch {
        return !1;
      }
    }
    throwErrorIfCannotChangeEnablement(e, t) {
      if (oLe(e.manifest)) throw new Error(k(12604, null, e.manifest.displayName || e.identifier.id));
      if (this._isEnabledInEnv(e)) throw new Error(k(12605, null, e.manifest.displayName || e.identifier.id));
      this.throwErrorIfEnablementStateCannotBeChanged(e, this.getEnablementState(e), t);
    }
    throwErrorIfEnablementStateCannotBeChanged(e, t, n) {
      switch (t) {
        case 2:
          throw new Error(k(12606, null, e.manifest.displayName || e.identifier.id));
        case 4:
          throw new Error(k(12607, null, e.manifest.displayName || e.identifier.id));
        case 5:
          throw new Error(k(12608, null, e.manifest.displayName || e.identifier.id));
        case 1:
          throw new Error(k(12609, null, e.manifest.displayName || e.identifier.id));
        case 7:
          throw new Error(k(12610, null, e.manifest.displayName || e.identifier.id));
        case 6:
          throw new Error(k(12611, null, e.manifest.displayName || e.identifier.id));
        case 8:
          if (n) break;
          for (const i of Vtr(this.extensionsManager.extensions, e)) if (!this.isEnabled(i)) throw new Error(k(12612, null, e.manifest.displayName || e.identifier.id, i.manifest.displayName || i.identifier.id));
      }
    }
    throwErrorIfCannotChangeWorkspaceEnablement(e) {
      if (!this.hasWorkspace) throw new Error(k(12613, null));
      if (u7v(e.manifest)) throw new Error(k(12614, null, e.manifest.displayName || e.identifier.id));
    }
    async setEnablement(e, t) {
      await this.extensionsManager.whenInitialized(), (t === 11 || t === 12) && e.push(...this.getExtensionsToEnableRecursively(e, this.extensionsManager.extensions, t, {
        dependencies: !0,
        pack: !0
      }));
      const n = t === 10 || t === 12;
      for (const s of e) n ? this.throwErrorIfCannotChangeWorkspaceEnablement(s) : this.throwErrorIfCannotChangeEnablement(s);
      const i = [];
      for (const s of e) {
        const o = this.getEnablementState(s);
        if (o === 0 || o === 8 && this.getDependenciesEnablementStates(s).every(([, a]) => this.isEnabledEnablementState(a) || a === 0)) {
          const a = await this.workspaceTrustRequestService.requestWorkspaceTrust();
          i.push(a ?? !1);
        } else i.push(await this._setUserEnablementState(s, t));
      }
      const r = e.filter((s, o) => i[o]);
      return r.length && this._onEnablementChanged.fire(r), i;
    }
    getExtensionsToEnableRecursively(e, t, n, i, r = []) {
      if (!i.dependencies && !i.pack) return [];
      const s = e.filter(a => r.indexOf(a) === -1);
      if (!s.length) return [];
      for (const a of s) r.push(a);
      const o = [];
      for (const a of t) {
        if (r.some(l => Ao(l.identifier, a.identifier))) continue;
        const c = this.getEnablementState(a);
        if (!this.isEnabledEnablementState(c) && c !== 1 && e.some(l => i.dependencies && l.manifest.extensionDependencies?.some(u => Ao({
          id: u
        }, a.identifier)) || i.pack && l.manifest.extensionPack?.some(u => Ao({
          id: u
        }, a.identifier)))) {
          const l = o.findIndex(u => Ao(u.identifier, a.identifier));
          if (l === -1) o.push(a);else try {
            this.throwErrorIfEnablementStateCannotBeChanged(a, c, !0), o.splice(l, 1, a);
          } catch {}
        }
      }
      return o.length && o.push(...this.getExtensionsToEnableRecursively(o, t, n, i, r)), o;
    }
    _setUserEnablementState(e, t) {
      if (this._getUserEnablementState(e.identifier) === t) return Promise.resolve(!1);
      switch (t) {
        case 11:
          this._enableExtension(e.identifier);
          break;
        case 9:
          this._disableExtension(e.identifier);
          break;
        case 12:
          this._enableExtensionInWorkspace(e.identifier);
          break;
        case 10:
          this._disableExtensionInWorkspace(e.identifier);
          break;
      }
      return Promise.resolve(!0);
    }
    isEnabled(e) {
      const t = this.getEnablementState(e);
      return this.isEnabledEnablementState(t);
    }
    isEnabledEnablementState(e) {
      return e === 3 || e === 12 || e === 11;
    }
    isDisabledGlobally(e) {
      return this._isDisabledGlobally(e.identifier);
    }
    getUserEnablementState(e) {
      return this._getUserEnablementState(e.identifier);
    }
    _computeEnablementState(e, t, n, i, r) {
      i = i ?? new Map();
      let s = i.get(e);
      if (s !== void 0) return s;
      s = this._getUserEnablementState(e.identifier, r);
      const o = this.isEnabledEnablementState(s);
      return nAo(e.identifier, this.getMaliciousExtensionsForCheck()) ? s = 4 : o && e.type === 1 && this.allowedExtensionsService.isAllowed(e) !== !0 ? s = 7 : o && !e.isValid ? s = 6 : this.extensionBisectService.isDisabledByBisect(e) || this._isDisabledInEnv(e) ? s = 2 : this._isDisabledByVirtualWorkspace(e, n) ? s = 5 : o && this._isDisabledByWorkspaceTrust(e, n) ? s = 0 : this._isDisabledByExtensionKind(e) ? s = 1 : o && this._isDisabledByExtensionDependency(e, t, n, i, r) ? s = 8 : !o && this._isEnabledInEnv(e) && (s = 3), i.set(e, s), s;
    }
    _isDisabledInEnv(e) {
      if (this.allUserExtensionsDisabled) return !e.isBuiltin && !LXs(e.manifest, this.environmentService.remoteAuthority);
      const t = this.environmentService.disableExtensions;
      return Array.isArray(t) ? t.some(n => Ao({
        id: n
      }, e.identifier)) : !!Ao({
        id: iRh.value
      }, e.identifier);
    }
    _isEnabledInEnv(e) {
      const t = this.environmentService.enableExtensions;
      return Array.isArray(t) ? t.some(n => Ao({
        id: n
      }, e.identifier)) : !1;
    }
    _isDisabledByVirtualWorkspace(e, t) {
      return !(!t.virtual || this.extensionManifestPropertiesService.getExtensionVirtualWorkspaceSupportType(e.manifest) !== !1 || this.extensionManagementServerService.getExtensionManagementServer(e) === this.extensionManagementServerService.webExtensionManagementServer && this.extensionManifestPropertiesService.canExecuteOnWeb(e.manifest));
    }
    _isDisabledByExtensionKind(e) {
      if (this.extensionManagementServerService.remoteExtensionManagementServer || this.extensionManagementServerService.webExtensionManagementServer) {
        const t = this.extensionManagementServerService.getExtensionInstallLocation(e);
        for (const n of this.extensionManifestPropertiesService.getExtensionKind(e.manifest)) {
          if (n === "ui" && t === 1 || n === "workspace" && t === 2) return !1;
          if (n === "web") {
            if (this.extensionManagementServerService.webExtensionManagementServer) {
              if (t === 3 || t === 2) return !1;
            } else if (t === 1) {
              const i = this.configurationService.getValue(rAo);
              if (i === !0 || i === "auto") return !1;
            }
          }
        }
        return !0;
      }
      return !1;
    }
    _isDisabledByWorkspaceTrust(e, t) {
      return t.trusted ? !1 : this.contextService.isInsideWorkspace(e.location) ? !0 : this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(e.manifest) === !1;
    }
    _isDisabledByExtensionDependency(e, t, n, i, r) {
      if (!e.manifest.extensionDependencies) return !1;
      const s = t.filter(a => e.manifest.extensionDependencies?.some(c => Ao(a.identifier, {
        id: c
      }) && (this.extensionManagementServerService.getExtensionManagementServer(a) === this.extensionManagementServerService.getExtensionManagementServer(e) || (a.manifest.main || a.manifest.browser) && a.manifest.api === "none")));
      if (!s.length) return !1;
      const o = i.has(e);
      o || i.set(e, 11);
      try {
        for (const a of s) {
          const c = this._computeEnablementState(a, t, n, i, r);
          if (!this.isEnabledEnablementState(c) && c !== 1) return !0;
        }
      } finally {
        o || i.delete(e);
      }
      return !1;
    }
    _getUserEnablementState(e, t) {
      if (this.hasWorkspace) {
        if ((t?.workspaceEnabledExtensions ?? this._getWorkspaceEnabledExtensions()).filter(n => Ao(n, e))[0]) return 12;
        if ((t?.workspaceDisabledExtensions ?? this._getWorkspaceDisabledExtensions()).filter(n => Ao(n, e))[0]) return 10;
      }
      return this._isDisabledGlobally(e, t) ? 9 : 11;
    }
    _isDisabledGlobally(e, t) {
      return (t?.globallyDisabledExtensions ?? this.globalExtensionEnablementService.getDisabledExtensions()).some(n => Ao(n, e));
    }
    _enableExtension(e) {
      return this._removeFromWorkspaceDisabledExtensions(e), this._removeFromWorkspaceEnabledExtensions(e), this.globalExtensionEnablementService.enableExtension(e, Xma);
    }
    _disableExtension(e) {
      return this._removeFromWorkspaceDisabledExtensions(e), this._removeFromWorkspaceEnabledExtensions(e), this.globalExtensionEnablementService.disableExtension(e, Xma);
    }
    _enableExtensionInWorkspace(e) {
      this._removeFromWorkspaceDisabledExtensions(e), this._addToWorkspaceEnabledExtensions(e);
    }
    _disableExtensionInWorkspace(e) {
      this._addToWorkspaceDisabledExtensions(e), this._removeFromWorkspaceEnabledExtensions(e);
    }
    _addToWorkspaceDisabledExtensions(e) {
      if (!this.hasWorkspace) return Promise.resolve(!1);
      const t = this._getWorkspaceDisabledExtensions();
      return t.every(n => !Ao(n, e)) ? (t.push(e), this._setDisabledExtensions(t), Promise.resolve(!0)) : Promise.resolve(!1);
    }
    async _removeFromWorkspaceDisabledExtensions(e) {
      if (!this.hasWorkspace) return !1;
      const t = this._getWorkspaceDisabledExtensions();
      for (let n = 0; n < t.length; n++) {
        const i = t[n];
        if (Ao(i, e)) return t.splice(n, 1), this._setDisabledExtensions(t), !0;
      }
      return !1;
    }
    _addToWorkspaceEnabledExtensions(e) {
      if (!this.hasWorkspace) return !1;
      const t = this._getWorkspaceEnabledExtensions();
      return t.every(n => !Ao(n, e)) ? (t.push(e), this._setEnabledExtensions(t), !0) : !1;
    }
    _removeFromWorkspaceEnabledExtensions(e) {
      if (!this.hasWorkspace) return !1;
      const t = this._getWorkspaceEnabledExtensions();
      for (let n = 0; n < t.length; n++) {
        const i = t[n];
        if (Ao(i, e)) return t.splice(n, 1), this._setEnabledExtensions(t), !0;
      }
      return !1;
    }
    _getWorkspaceEnabledExtensions() {
      return this._getExtensions(ISo);
    }
    _setEnabledExtensions(e) {
      this._setExtensions(ISo, e);
    }
    _getWorkspaceDisabledExtensions() {
      return this._getExtensions(Pnt);
    }
    _setDisabledExtensions(e) {
      this._setExtensions(Pnt, e);
    }
    _getExtensions(e) {
      return this.hasWorkspace ? this.storageManager.get(e, 1) : [];
    }
    _setExtensions(e, t) {
      this.storageManager.set(e, t, 1);
    }
    async _onDidChangeGloballyDisabledExtensions(e, t) {
      if (t !== Xma) {
        await this.extensionsManager.whenInitialized();
        const n = this.extensionsManager.extensions.filter(i => e.some(r => Ao(r, i.identifier)));
        this._onEnablementChanged.fire(n);
      }
    }
    _onDidChangeExtensions(e, t, n) {
      const i = e.filter(s => !this.isEnabledEnablementState(this.getEnablementState(s))),
        r = this.extensionsDisabledExtensions;
      this.extensionsDisabledExtensions = this.extensionsManager.extensions.filter(s => {
        const o = this.getEnablementState(s);
        return o === 8 || o === 7 || o === 4;
      });
      for (const s of r) this.extensionsDisabledExtensions.every(o => !Ao(o.identifier, s.identifier)) && i.push(s);
      for (const s of this.extensionsDisabledExtensions) r.every(o => !Ao(o.identifier, s.identifier)) && i.push(s);
      i.length && this._onEnablementChanged.fire(i), n || t.forEach(({
        identifier: s
      }) => this._reset(s));
    }
    async updateExtensionsEnablementsWhenWorkspaceTrustChanges() {
      await this.extensionsManager.whenInitialized();
      const e = s => {
          const o = new Map();
          return this.extensionsManager.extensions.map(a => [a, this._computeEnablementState(a, this.extensionsManager.extensions, s, o)]);
        },
        t = this.getWorkspaceType(),
        n = e({
          ...t,
          trusted: !0
        }),
        i = e({
          ...t,
          trusted: !1
        }),
        r = n.filter(([, s], o) => s !== i[o][1]).map(([s]) => s);
      r.length && this._onEnablementChanged.fire(r);
    }
    getWorkspaceType() {
      return {
        trusted: this.workspaceTrustManagementService.isWorkspaceTrusted(),
        virtual: GVt(this.contextService.getWorkspace())
      };
    }
    _reset(e) {
      this._removeFromWorkspaceDisabledExtensions(e), this._removeFromWorkspaceEnabledExtensions(e), this.globalExtensionEnablementService.enableExtension(e);
    }
    loopCheckForMaliciousExtensions() {
      this.checkForMaliciousExtensions().then(() => this.delayer.trigger(() => {}, 1e3 * 60 * 5)).then(() => this.loopCheckForMaliciousExtensions());
    }
    async checkForMaliciousExtensions() {
      try {
        const e = await this.extensionManagementService.getExtensionsControlManifest();
        this.storeMaliciousExtensions(e.malicious) && this._onDidChangeExtensions([], [], !1);
      } catch (e) {
        this.logService.error(e);
      }
    }
    getMaliciousExtensions() {
      return this.storageService.getObject(Zma, -1, []);
    }
    getMaliciousExtensionsForCheck() {
      return this._maliciousExtensionsCache || (this._maliciousExtensionsCache = this.getMaliciousExtensions()), this._maliciousExtensionsCache;
    }
    storeMaliciousExtensions(e) {
      const t = this.getMaliciousExtensions();
      return nh(t, e, (n, i) => !ns(n) && !ns(i) ? Ao(n, i) : n === i) ? !1 : (this._maliciousExtensionsCache = void 0, this.storageService.store(Zma, JSON.stringify(e), -1, 1), !0);
    }
  };
Qma = re([C(0, _n), C(1, rqt), C(2, ei), C(3, nr), C(4, KE), C(5, qt), C(6, qM), C(7, Ed), C(8, pi), C(9, ec), C(10, Vat), C(11, c4), C(12, oE), C(13, cz), C(14, N4), C(15, wt), C(16, Gn)], Qma);
var Jma = class extends Ee {
  constructor(e, t, n) {
    super(), this.extensionManagementService = e, this.extensionManagementServerService = t, this.logService = n, this._extensions = [], this._onDidChangeExtensions = this._register(new be()), this.onDidChangeExtensions = this._onDidChangeExtensions.event, this.disposed = !1, this._register(en(() => this.disposed = !0)), this.initializePromise = this.initialize();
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
    } catch (e) {
      this.logService.error(e);
    }
    this.disposed || (this._register(this.extensionManagementService.onDidInstallExtensions(e => this.updateExtensions(e.reduce((t, {
      local: n,
      operation: i
    }) => (n && i !== 4 && t.push(n), t), []), [], void 0, !1))), this._register(It.filter(this.extensionManagementService.onDidUninstallExtension, e => !e.error)(e => this.updateExtensions([], [e.identifier], e.server, !1))), this._register(this.extensionManagementService.onDidChangeProfile(({
      added: e,
      removed: t,
      server: n
    }) => {
      this.updateExtensions(e, t.map(({
        identifier: i
      }) => i), n, !0);
    })));
  }
  updateExtensions(e, t, n, i) {
    if (e.length) {
      for (const s of e) {
        const o = this.extensionManagementServerService.getExtensionManagementServer(s),
          a = this._extensions.findIndex(c => Ao(c.identifier, s.identifier) && this.extensionManagementServerService.getExtensionManagementServer(c) === o);
        a !== -1 && this._extensions.splice(a, 1);
      }
      this._extensions.push(...e);
    }
    const r = [];
    for (const s of t) {
      const o = this._extensions.findIndex(a => Ao(a.identifier, s) && this.extensionManagementServerService.getExtensionManagementServer(a) === n);
      o !== -1 && r.push(...this._extensions.splice(o, 1));
    }
    (e.length || r.length) && this._onDidChangeExtensions.fire({
      added: e,
      removed: r,
      isProfileSwitch: i
    });
  }
};
Jma = re([C(0, aP), C(1, qM), C(2, Gn)], Jma), un(qk, Qma, 1), I(), br(), Ct(), we(), Mn(), Vn(), I(), nt();
var bGe = vn("extensionRecommendationsService"),
  zOe = vn("IExtensionIgnoredRecommendationsService");
I(), br(), Ct(), YE(), we(), VD(), Wi(), Mn(), nt(), di(), tc(), Gl(), El(), ut(), mpe(), lc();