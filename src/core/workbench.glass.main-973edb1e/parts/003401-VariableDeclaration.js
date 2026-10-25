var LYs = ".vscode/extensions.json",
  oTb = Qn("IWorkspaceExtensionsConfigService"),
  kHc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.workspaceContextService = t, this.fileService = e, this.quickInputService = n, this.modelService = i, this.languageService = r, this.jsonEditingService = s, this._onDidChangeExtensionsConfigs = this._register(new Ze()), this.onDidChangeExtensionsConfigs = this._onDidChangeExtensionsConfigs.event, this._register(t.onDidChangeWorkspaceFolders(o => this._onDidChangeExtensionsConfigs.fire())), this._register(e.onDidFilesChange(o => {
        const a = t.getWorkspace();
        (a.configuration && o.affects(a.configuration) || a.folders.some(l => o.affects(l.toResource(LYs)))) && this._onDidChangeExtensionsConfigs.fire();
      }));
    }
    async getExtensionsConfigs() {
      const t = this.workspaceContextService.getWorkspace(),
        e = [],
        n = t.configuration ? await this.resolveWorkspaceExtensionConfig(t.configuration) : void 0;
      return n && e.push(n), e.push(...(await Promise.all(t.folders.map(i => this.resolveWorkspaceFolderExtensionConfig(i))))), e;
    }
    async getRecommendations() {
      const t = await this.getExtensionsConfigs();
      return Tk(t.flatMap(e => e.recommendations ? e.recommendations.map(n => n.toLowerCase()) : []));
    }
    async getUnwantedRecommendations() {
      const t = await this.getExtensionsConfigs();
      return Tk(t.flatMap(e => e.unwantedRecommendations ? e.unwantedRecommendations.map(n => n.toLowerCase()) : []));
    }
    async toggleRecommendation(t) {
      t = t.toLowerCase();
      const e = this.workspaceContextService.getWorkspace(),
        n = e.configuration ? await this.resolveWorkspaceExtensionConfig(e.configuration) : void 0,
        i = new od();
      await Promise.all(e.folders.map(async l => {
        const c = await this.resolveWorkspaceFolderExtensionConfig(l);
        i.set(l.uri, c);
      }));
      const r = n && n.recommendations?.some(l => l.toLowerCase() === t),
        s = e.folders.filter(l => i.get(l.uri)?.recommendations?.some(c => c.toLowerCase() === t)),
        o = r || s.length > 0,
        a = o ? await this.pickWorkspaceOrFolders(s, r ? e : void 0, D(12670, null)) : await this.pickWorkspaceOrFolders(e.folders, e.configuration ? e : void 0, D(12671, null));
      for (const l of a) Emn(l) ? await this.addOrRemoveWorkspaceRecommendation(t, l, n, !o) : await this.addOrRemoveWorkspaceFolderRecommendation(t, l, i.get(l.uri), !o);
    }
    async toggleUnwantedRecommendation(t) {
      const e = this.workspaceContextService.getWorkspace(),
        n = e.configuration ? await this.resolveWorkspaceExtensionConfig(e.configuration) : void 0,
        i = new od();
      await Promise.all(e.folders.map(async l => {
        const c = await this.resolveWorkspaceFolderExtensionConfig(l);
        i.set(l.uri, c);
      }));
      const r = n && n.unwantedRecommendations?.some(l => l === t),
        s = e.folders.filter(l => i.get(l.uri)?.unwantedRecommendations?.some(c => c === t)),
        o = r || s.length > 0,
        a = o ? await this.pickWorkspaceOrFolders(s, r ? e : void 0, D(12672, null)) : await this.pickWorkspaceOrFolders(e.folders, e.configuration ? e : void 0, D(12673, null));
      for (const l of a) Emn(l) ? await this.addOrRemoveWorkspaceUnwantedRecommendation(t, l, n, !o) : await this.addOrRemoveWorkspaceFolderUnwantedRecommendation(t, l, i.get(l.uri), !o);
    }
    async addOrRemoveWorkspaceFolderRecommendation(t, e, n, i) {
      const r = [];
      if (i) {
        Array.isArray(n.recommendations) ? r.push({
          path: ["recommendations", -1],
          value: t
        }) : r.push({
          path: ["recommendations"],
          value: [t]
        });
        const s = this.getEditToRemoveValueFromArray(["unwantedRecommendations"], n.unwantedRecommendations, t);
        s && r.push(s);
      } else if (n.recommendations) {
        const s = this.getEditToRemoveValueFromArray(["recommendations"], n.recommendations, t);
        s && r.push(s);
      }
      if (r.length) return this.jsonEditingService.write(e.toResource(LYs), r, !0);
    }
    async addOrRemoveWorkspaceRecommendation(t, e, n, i) {
      const r = [];
      if (n) {
        if (i) {
          const s = ["extensions", "recommendations"];
          Array.isArray(n.recommendations) ? r.push({
            path: [...s, -1],
            value: t
          }) : r.push({
            path: s,
            value: [t]
          });
          const o = this.getEditToRemoveValueFromArray(["extensions", "unwantedRecommendations"], n.unwantedRecommendations, t);
          o && r.push(o);
        } else if (n.recommendations) {
          const s = this.getEditToRemoveValueFromArray(["extensions", "recommendations"], n.recommendations, t);
          s && r.push(s);
        }
      } else i && r.push({
        path: ["extensions"],
        value: {
          recommendations: [t]
        }
      });
      if (r.length) return this.jsonEditingService.write(e.configuration, r, !0);
    }
    async addOrRemoveWorkspaceFolderUnwantedRecommendation(t, e, n, i) {
      const r = [];
      if (i) {
        const s = ["unwantedRecommendations"];
        Array.isArray(n.unwantedRecommendations) ? r.push({
          path: [...s, -1],
          value: t
        }) : r.push({
          path: s,
          value: [t]
        });
        const o = this.getEditToRemoveValueFromArray(["recommendations"], n.recommendations, t);
        o && r.push(o);
      } else if (n.unwantedRecommendations) {
        const s = this.getEditToRemoveValueFromArray(["unwantedRecommendations"], n.unwantedRecommendations, t);
        s && r.push(s);
      }
      if (r.length) return this.jsonEditingService.write(e.toResource(LYs), r, !0);
    }
    async addOrRemoveWorkspaceUnwantedRecommendation(t, e, n, i) {
      const r = [];
      if (n) {
        if (i) {
          const s = ["extensions", "unwantedRecommendations"];
          Array.isArray(n.recommendations) ? r.push({
            path: [...s, -1],
            value: t
          }) : r.push({
            path: s,
            value: [t]
          });
          const o = this.getEditToRemoveValueFromArray(["extensions", "recommendations"], n.recommendations, t);
          o && r.push(o);
        } else if (n.unwantedRecommendations) {
          const s = this.getEditToRemoveValueFromArray(["extensions", "unwantedRecommendations"], n.unwantedRecommendations, t);
          s && r.push(s);
        }
      } else i && r.push({
        path: ["extensions"],
        value: {
          unwantedRecommendations: [t]
        }
      });
      if (r.length) return this.jsonEditingService.write(e.configuration, r, !0);
    }
    async pickWorkspaceOrFolders(t, e, n) {
      const i = e ? [...t, e] : [...t];
      if (i.length === 1) return i;
      const r = t.map(o => ({
        label: o.name,
        description: D(12674, null),
        workspaceOrFolder: o,
        iconClasses: gR(this.modelService, this.languageService, o.uri, Ek.ROOT_FOLDER)
      }));
      return e && (r.push({
        type: "separator"
      }), r.push({
        label: D(12675, null),
        workspaceOrFolder: e
      })), ((await this.quickInputService.pick(r, {
        placeHolder: n,
        canPickMany: !0
      })) || []).map(o => o.workspaceOrFolder);
    }
    async resolveWorkspaceExtensionConfig(t) {
      try {
        const e = await this.fileService.readFile(t),
          n = VT(e.value.toString()).extensions;
        return n ? this.parseExtensionConfig(n) : void 0;
      } catch {}
    }
    async resolveWorkspaceFolderExtensionConfig(t) {
      try {
        const e = await this.fileService.readFile(t.toResource(LYs)),
          n = VT(e.value.toString());
        return this.parseExtensionConfig(n);
      } catch {}
      return {};
    }
    parseExtensionConfig(t) {
      return {
        recommendations: Tk((t.recommendations || []).map(e => e.toLowerCase())),
        unwantedRecommendations: Tk((t.unwantedRecommendations || []).map(e => e.toLowerCase()))
      };
    }
    getEditToRemoveValueFromArray(t, e, n) {
      const i = e?.indexOf(n);
      if (i !== void 0 && i !== -1) return {
        path: [...t, i],
        value: void 0
      };
    }
  };
kHc = Ae([F(0, kr), F(1, Vr), F(2, Pl), F(3, ld), F(4, Dh), F(5, aTe)], kHc), Cn(oTb, kHc, 1);
var wHc = "extensionsAssistant/ignored_recommendations",
  CHc = class extends at {
    constructor(t, e) {
      super(), this.workspaceExtensionsConfigService = t, this.storageService = e, this._onDidChangeIgnoredRecommendations = this._register(new Ze()), this.onDidChangeIgnoredRecommendations = this._onDidChangeIgnoredRecommendations.event, this._globalIgnoredRecommendations = [], this._onDidChangeGlobalIgnoredRecommendation = this._register(new Ze()), this.onDidChangeGlobalIgnoredRecommendation = this._onDidChangeGlobalIgnoredRecommendation.event, this.ignoredWorkspaceRecommendations = [], this._globalIgnoredRecommendations = this.getCachedIgnoredRecommendations(), this._register(this.storageService.onDidChangeValue(0, wHc, this._store)(() => this.onDidStorageChange())), this.initIgnoredWorkspaceRecommendations();
    }
    get globalIgnoredRecommendations() {
      return [...this._globalIgnoredRecommendations];
    }
    get ignoredRecommendations() {
      return Tk([...this.globalIgnoredRecommendations, ...this.ignoredWorkspaceRecommendations]);
    }
    async initIgnoredWorkspaceRecommendations() {
      this.ignoredWorkspaceRecommendations = await this.workspaceExtensionsConfigService.getUnwantedRecommendations(), this._onDidChangeIgnoredRecommendations.fire(), this._register(this.workspaceExtensionsConfigService.onDidChangeExtensionsConfigs(async () => {
        this.ignoredWorkspaceRecommendations = await this.workspaceExtensionsConfigService.getUnwantedRecommendations(), this._onDidChangeIgnoredRecommendations.fire();
      }));
    }
    toggleGlobalIgnoredRecommendation(t, e) {
      t = t.toLowerCase(), this._globalIgnoredRecommendations.indexOf(t) !== -1 !== e && (this._globalIgnoredRecommendations = e ? [...this._globalIgnoredRecommendations, t] : this._globalIgnoredRecommendations.filter(i => i !== t), this.storeCachedIgnoredRecommendations(this._globalIgnoredRecommendations), this._onDidChangeGlobalIgnoredRecommendation.fire({
        extensionId: t,
        isRecommended: !e
      }), this._onDidChangeIgnoredRecommendations.fire());
    }
    getCachedIgnoredRecommendations() {
      return JSON.parse(this.ignoredRecommendationsValue).map(e => e.toLowerCase());
    }
    onDidStorageChange() {
      this.ignoredRecommendationsValue !== this.getStoredIgnoredRecommendationsValue() && (this._ignoredRecommendationsValue = void 0, this._globalIgnoredRecommendations = this.getCachedIgnoredRecommendations(), this._onDidChangeIgnoredRecommendations.fire());
    }
    storeCachedIgnoredRecommendations(t) {
      this.ignoredRecommendationsValue = JSON.stringify(t);
    }
    get ignoredRecommendationsValue() {
      return this._ignoredRecommendationsValue || (this._ignoredRecommendationsValue = this.getStoredIgnoredRecommendationsValue()), this._ignoredRecommendationsValue;
    }
    set ignoredRecommendationsValue(t) {
      this.ignoredRecommendationsValue !== t && (this._ignoredRecommendationsValue = t, this.setStoredIgnoredRecommendationsValue(t));
    }
    getStoredIgnoredRecommendationsValue() {
      return this.storageService.get(wHc, 0, "[]");
    }
    setStoredIgnoredRecommendationsValue(t) {
      this.storageService.store(wHc, t, 0, 0);
    }
  };
CHc = Ae([F(0, oTb), F(1, yi)], CHc), Cn(sXE, CHc, 1), E(), qt(), M0(), Ve(), Un(), er(), To(), Eo(), _d(), Lt(), id(), ho(), sp();
var THc = "extension.features.state",
  EHc = class extends at {
    constructor(t, e, n) {
      super(), this.storageService = t, this.dialogService = e, this.extensionService = n, this._onDidChangeEnablement = this._register(new Ze()), this.onDidChangeEnablement = this._onDidChangeEnablement.event, this._onDidChangeAccessData = this._register(new Ze()), this.onDidChangeAccessData = this._onDidChangeAccessData.event, this.extensionFeaturesState = new Map(), this.registry = Ui.as(wK.ExtensionFeaturesRegistry), this.extensionFeaturesState = this.loadState(), this.garbageCollectOldRequests(), this._register(t.onDidChangeValue(0, THc, this._store)(i => this.onDidStorageChange(i)));
    }
    isEnabled(t, e) {
      const n = this.registry.getExtensionFeature(e);
      if (!n) return !1;
      const i = this.getExtensionFeatureState(t, e)?.disabled;
      if (lP(i)) return !i;
      const r = n.access.extensionsList?.[t._lower];
      return lP(r) ? r : !n.access.requireUserConsent;
    }
    setEnablement(t, e, n) {
      if (!this.registry.getExtensionFeature(e)) throw new Error(`No feature with id '${e}'`);
      const r = this.getAndSetIfNotExistsExtensionFeatureState(t, e);
      r.disabled !== !n && (r.disabled = !n, this._onDidChangeEnablement.fire({
        extension: t,
        featureId: e,
        enabled: n
      }), this.saveState());
    }
    getEnablementData(t) {
      const e = [];
      if (this.registry.getExtensionFeature(t)) for (const [i, r] of this.extensionFeaturesState) {
        const s = r.get(t);
        s?.disabled !== void 0 && e.push({
          extension: new am(i),
          enabled: !s.disabled
        });
      }
      return e;
    }
    async getAccess(t, e, n) {
      const i = this.registry.getExtensionFeature(e);
      if (!i) return !1;
      const r = this.getAndSetIfNotExistsExtensionFeatureState(t, e);
      if (r.disabled) return !1;
      if (r.disabled === void 0) {
        let o = !0;
        if (i.access.requireUserConsent) {
          const a = this.extensionService.extensions.find(c => am.equals(c.identifier, t));
          o = (await this.dialogService.confirm({
            title: D(12615, null, i.label),
            message: D(12616, null, a?.displayName ?? t._lower, i.label),
            detail: n ?? i.description,
            custom: !0,
            primaryButton: D(12617, null),
            cancelButton: D(12618, null)
          })).confirmed;
        }
        if (this.setEnablement(t, e, o), !o) return !1;
      }
      const s = new Date();
      return r.accessData.current = {
        accessTimes: [s].concat(r.accessData.current?.accessTimes ?? []),
        lastAccessed: s,
        status: r.accessData.current?.status
      }, r.accessData.accessTimes = (r.accessData.accessTimes ?? []).concat(s), this.saveState(), this._onDidChangeAccessData.fire({
        extension: t,
        featureId: e,
        accessData: r.accessData
      }), !0;
    }
    getAllAccessDataForExtension(t) {
      const e = new Map(),
        n = this.extensionFeaturesState.get(t._lower);
      if (n) for (const [i, r] of n) e.set(i, r.accessData);
      return e;
    }
    getAccessData(t, e) {
      if (this.registry.getExtensionFeature(e)) return this.getExtensionFeatureState(t, e)?.accessData;
    }
    setStatus(t, e, n) {
      if (!this.registry.getExtensionFeature(e)) throw new Error(`No feature with id '${e}'`);
      const r = this.getAndSetIfNotExistsExtensionFeatureState(t, e);
      r.accessData.current = {
        accessTimes: r.accessData.current?.accessTimes ?? [],
        lastAccessed: r.accessData.current?.lastAccessed ?? new Date(),
        status: n
      }, this._onDidChangeAccessData.fire({
        extension: t,
        featureId: e,
        accessData: this.getAccessData(t, e)
      });
    }
    getExtensionFeatureState(t, e) {
      return this.extensionFeaturesState.get(t._lower)?.get(e);
    }
    getAndSetIfNotExistsExtensionFeatureState(t, e) {
      let n = this.extensionFeaturesState.get(t._lower);
      n || (n = new Map(), this.extensionFeaturesState.set(t._lower, n));
      let i = n.get(e);
      return i || (i = {
        accessData: {
          accessTimes: []
        }
      }, n.set(e, i)), i;
    }
    onDidStorageChange(t) {
      if (t.external) {
        const e = this.extensionFeaturesState;
        this.extensionFeaturesState = this.loadState();
        for (const n of Tk([...e.keys(), ...this.extensionFeaturesState.keys()])) {
          const i = new am(n),
            r = e.get(n),
            s = this.extensionFeaturesState.get(n);
          for (const o of Tk([...(r?.keys() ?? []), ...(s?.keys() ?? [])])) {
            const a = this.isEnabled(i, o),
              l = !r?.get(o)?.disabled;
            a !== l && this._onDidChangeEnablement.fire({
              extension: i,
              featureId: o,
              enabled: a
            });
            const c = this.getAccessData(i, o),
              u = r?.get(o)?.accessData;
            Jh(c, u) || this._onDidChangeAccessData.fire({
              extension: i,
              featureId: o,
              accessData: c ?? {
                accessTimes: []
              }
            });
          }
        }
      }
    }
    loadState() {
      let t = {};
      const e = this.storageService.get(THc, 0, "{}");
      try {
        t = JSON.parse(e);
      } catch {}
      const n = new Map();
      for (const i in t) {
        const r = new Map(),
          s = t[i];
        for (const o in s) {
          const a = s[o];
          r.set(o, {
            disabled: a.disabled,
            accessData: {
              accessTimes: (a.accessTimes ?? []).map(l => new Date(l))
            }
          });
        }
        n.set(i.toLowerCase(), r);
      }
      return n;
    }
    saveState() {
      const t = {};
      this.extensionFeaturesState.forEach((e, n) => {
        const i = {};
        e.forEach((r, s) => {
          i[s] = {
            disabled: r.disabled,
            accessTimes: r.accessData.accessTimes.map(o => o.getTime())
          };
        }), t[n] = i;
      }), this.storageService.store(THc, JSON.stringify(t), 0, 0);
    }
    garbageCollectOldRequests() {
      const t = new Date(),
        e = new Date(t.setDate(t.getDate() - 30));
      let n = !1;
      for (const [, i] of this.extensionFeaturesState) for (const [, r] of i) {
        const s = r.accessData.accessTimes.length;
        r.accessData.accessTimes = r.accessData.accessTimes.filter(o => o > e), r.accessData.accessTimes.length !== s && (n = !0);
      }
      n && this.saveState();
    }
  };
EHc = Ae([F(0, yi), F(1, ud), F(2, nd)], EHc), Cn(HBc, EHc, 1), E(), Lt(), Gs(), AQt(), Ve(), qt(), Un(), gu(), er();
var I8e = class extends at {
  constructor(t) {
    super(), this.storageService = t, this.model = this._register(new dMg()), this._onDidAddNotification = this._register(new Ze()), this.onDidAddNotification = this._onDidAddNotification.event, this._onDidRemoveNotification = this._register(new Ze()), this.onDidRemoveNotification = this._onDidRemoveNotification.event, this._onDidChangeFilter = this._register(new Ze()), this.onDidChangeFilter = this._onDidChangeFilter.event, this.mapSourceToFilter = (() => {
      const e = new Map();
      for (const n of this.storageService.getObject(I8e.PER_SOURCE_FILTER_SETTINGS_KEY, -1, [])) e.set(n.id, n);
      return e;
    })(), this.globalFilterEnabled = this.storageService.getBoolean(I8e.GLOBAL_FILTER_SETTINGS_KEY, -1, !1), this.updateFilters(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.model.onDidChangeNotification(t => {
      switch (t.kind) {
        case 0:
        case 3:
          {
            const e = typeof t.item.sourceId == "string" && typeof t.item.source == "string" ? {
                id: t.item.sourceId,
                label: t.item.source
              } : t.item.source,
              n = {
                message: t.item.message.original,
                severity: t.item.severity,
                source: e,
                priority: t.item.priority
              };
            t.kind === 0 && (NKo(e) && (this.mapSourceToFilter.has(e.id) ? this.updateSourceFilter(e) : this.setFilter({
              ...e,
              filter: LT.OFF
            })), this._onDidAddNotification.fire(n)), t.kind === 3 && this._onDidRemoveNotification.fire(n);
            break;
          }
      }
    }));
  }
  resetGlobalFilter() {
    const t = this.storageService.getBoolean(I8e.GLOBAL_FILTER_SETTINGS_KEY, -1, !1);
    t !== this.globalFilterEnabled && this.setFilter(t ? LT.ERROR : LT.OFF, {
      doNotPersist: !0
    });
  }
  setFilter(t, e) {
    if (typeof t == "number") {
      if (this.globalFilterEnabled === (t === LT.ERROR)) return;
      this.globalFilterEnabled = t === LT.ERROR, e?.doNotPersist !== !0 && this.storageService.store(I8e.GLOBAL_FILTER_SETTINGS_KEY, this.globalFilterEnabled, -1, 1), this.updateFilters(), this._onDidChangeFilter.fire();
    } else {
      const n = this.mapSourceToFilter.get(t.id);
      if (n?.filter === t.filter && n.label === t.label) return;
      this.mapSourceToFilter.set(t.id, {
        id: t.id,
        label: t.label,
        filter: t.filter
      }), this.saveSourceFilters(), this.updateFilters();
    }
  }
  getFilter(t) {
    return t ? this.mapSourceToFilter.get(t.id)?.filter ?? LT.OFF : this.globalFilterEnabled ? LT.ERROR : LT.OFF;
  }
  updateSourceFilter(t) {
    const e = this.mapSourceToFilter.get(t.id);
    e && e.label !== t.label && (this.mapSourceToFilter.set(t.id, {
      id: t.id,
      label: t.label,
      filter: e.filter
    }), this.saveSourceFilters());
  }
  saveSourceFilters() {
    this.storageService.store(I8e.PER_SOURCE_FILTER_SETTINGS_KEY, JSON.stringify([...this.mapSourceToFilter.values()]), -1, 1);
  }
  getFilters() {
    return [...this.mapSourceToFilter.values()];
  }
  updateFilters() {
    this.model.setFilter({
      global: this.globalFilterEnabled ? LT.ERROR : LT.OFF,
      sources: new Map([...this.mapSourceToFilter.values()].map(t => [t.id, t.filter]))
    });
  }
  removeFilter(t) {
    this.mapSourceToFilter.delete(t) && (this.saveSourceFilters(), this.updateFilters());
  }
  info(t) {
    if (Array.isArray(t)) {
      for (const e of t) this.info(e);
      return;
    }
    this.model.addNotification({
      severity: ii.Info,
      message: t
    });
  }
  warn(t) {
    if (Array.isArray(t)) {
      for (const e of t) this.warn(e);
      return;
    }
    this.model.addNotification({
      severity: ii.Warning,
      message: t
    });
  }
  error(t) {
    if (Array.isArray(t)) {
      for (const e of t) this.error(e);
      return;
    }
    this.model.addNotification({
      severity: ii.Error,
      message: t
    });
  }
  notify(t) {
    const e = new Pt();
    if (t.neverShowAgain) {
      const i = this.toStorageScope(t.neverShowAgain),
        r = t.neverShowAgain.id;
      if (this.storageService.getBoolean(r, i)) return new Cxr();
      const s = e.add(new rl("workbench.notification.neverShowAgain", D(12927, null), void 0, !0, async () => {
          n.close(), this.storageService.store(r, !0, i, 0);
        })),
        o = {
          primary: t.actions?.primary || [],
          secondary: t.actions?.secondary || []
        };
      t.neverShowAgain.isSecondary ? o.secondary = [...o.secondary, s] : o.primary = [s, ...o.primary], t.actions = o;
    }
    const n = this.model.addNotification(t);
    return sn.once(n.onDidClose)(() => e.dispose()), n;
  }
  toStorageScope(t) {
    switch (t.scope) {
      case Vte.APPLICATION:
        return -1;
      case Vte.PROFILE:
        return 0;
      case Vte.WORKSPACE:
        return 1;
      default:
        return -1;
    }
  }
  prompt(t, e, n, i) {
    if (i?.neverShowAgain) {
      const u = this.toStorageScope(i.neverShowAgain),
        d = i.neverShowAgain.id;
      if (this.storageService.getBoolean(d, u)) return new Cxr();
      const h = {
        label: D(12928, null),
        run: () => this.storageService.store(d, !0, u, 0),
        isSecondary: i.neverShowAgain.isSecondary
      };
      i.neverShowAgain.isSecondary ? n = [...n, h] : n = [h, ...n];
    }
    let r = !1;
    const s = new Pt(),
      o = [],
      a = [];
    n.forEach((u, d) => {
      const h = new xQt(`workbench.dialog.choice.${d}`, u);
      u.isSecondary ? a.push(h) : o.push(h), s.add(h.onDidRun(() => {
        r = !0, u.keepOpen || c.close();
      })), s.add(h);
    });
    const l = {
        primary: o,
        secondary: a
      },
      c = this.notify({
        id: i?.id,
        severity: t,
        message: e,
        actions: l,
        sticky: i?.sticky,
        priority: i?.priority,
        toastTitle: i?.toastTitle,
        toastDescription: i?.toastDescription,
        toastCode: i?.toastCode
      });
    return sn.once(c.onDidClose)(() => {
      s.dispose(), i && typeof i.onCancel == "function" && !r && i.onCancel();
    }), c;
  }
  status(t, e) {
    return this.model.showStatusMessage(t, e);
  }
};
I8e.GLOBAL_FILTER_SETTINGS_KEY = "notifications.doNotDisturbMode", I8e.PER_SOURCE_FILTER_SETTINGS_KEY = "notifications.perSourceDoNotDisturbMode", I8e = Ae([F(0, yi)], I8e), Cn($r, I8e, 1), E(), nu(), E(), ho(), Eo(), Lt(), Jf(), By(), kt(), hW(), To();
function aTb() {
  const t = Ui.as(_p.Configuration).getConfigurationProperties();
  return Object.keys(t).filter(e => !!t[e].disallowSyncIgnore);
}
function lTb(t = !1) {
  const e = Ui.as(_p.Configuration).getConfigurationProperties(),
    n = oXE(e, t),
    i = aTb();
  return Tk([...n, ...i]);
}
function oXE(t, e) {
  const n = new Set();
  for (const i in t) {
    if (e && t[i].source) continue;
    const r = Zo(t[i].scope) ? DEd(t[i].scope) : t[i].scope;
    (t[i].ignoreSync || r === 2 || r === 7) && n.add(i);
  }
  return [...n.values()];
}
var aXE = "settingsSync.keybindingsPerPlatform";
function lXE() {
  const t = "vscode://schemas/ignoredSettings",
    e = Ui.as(_p.Configuration);
  e.registerConfiguration({
    id: "settingsSync",
    order: 30,
    title: D(2636, null),
    type: "object",
    properties: {
      [aXE]: {
        type: "boolean",
        description: D(2637, null),
        default: !0,
        scope: 1,
        tags: ["sync", "usesOnlineServices"]
      },
      "settingsSync.ignoredExtensions": {
        type: "array",
        markdownDescription: D(2638, null),
        items: [{
          type: "string",
          pattern: nVt,
          errorMessage: D(2639, null)
        }],
        default: [],
        scope: 1,
        uniqueItems: !0,
        disallowSyncIgnore: !0,
        tags: ["sync", "usesOnlineServices"]
      },
      "settingsSync.ignoredSettings": {
        type: "array",
        description: D(2640, null),
        default: [],
        scope: 1,
        $ref: t,
        additionalProperties: !0,
        uniqueItems: !0,
        disallowSyncIgnore: !0,
        tags: ["sync", "usesOnlineServices"]
      }
    }
  });
  const n = Ui.as(w8.JSONContribution),
    i = () => {
      const r = aTb(),
        s = lTb(),
        o = Object.keys(Rte.properties).filter(c => !s.includes(c)),
        a = s.filter(c => !r.includes(c)),
        l = {
          items: {
            type: "string",
            enum: [...o, ...a.map(c => `-${c}`)]
          }
        };
      n.registerSchema(t, l);
    };
  return e.onDidUpdateConfiguration(() => i());
}
var cXE = Qn("IUserDataSyncStoreManagementService"),
  uXE = Qn("IUserDataSyncStoreService"),
  dXE = Qn("IUserDataSyncLocalStoreService"),
  zUn = class extends Error {
    constructor(t, e, n, i) {
      super(t), this.code = e, this.resource = n, this.operationId = i, this.name = `${this.code} (UserDataSyncError) syncResource:${this.resource || "unknown"} operationId:${this.operationId || "unknown"}`;
    }
  };
(t => {
  function e(n) {
    if (n instanceof t) return n;
    const i = /^(.+) \(UserDataSyncError\) syncResource:(.+) operationId:(.+)$/.exec(n.name);
    if (i && i[1]) {
      const r = i[2] === "unknown" ? void 0 : i[2],
        s = i[3] === "unknown" ? void 0 : i[3];
      return new t(n.message, i[1], r, s);
    }
    return new t(n.message, "Unknown");
  }
  t.toUserDataSyncError = e;
})(zUn || (zUn = {}));
var hXE = Qn("IUserDataSyncEnablementService"),
  pXE = Qn("IUserDataSyncService"),
  mXE = Qn("IUserDataSyncResourceProviderService"),
  fXE = Qn("IUserDataAutoSyncService"),
  cTb = Qn("IUserDataSyncUtilService"),
  gXE = Qn("IUserDataSyncLogService"),
  uTb = "userDataSync";
Un(), Pm(), mT();
var IHc = class {
  constructor(t, e, n, i) {
    this.keybindingsService = t, this.textModelService = e, this.textResourcePropertiesService = n, this.textResourceConfigurationService = i;
  }
  async resolveDefaultCoreIgnoredSettings() {
    return lTb(!0);
  }
  async resolveUserBindings(t) {
    const e = {};
    for (const n of t) e[n] = this.keybindingsService.resolveUserBinding(n).map(i => i.getUserSettingsLabel()).join(" ");
    return e;
  }
  async resolveFormattingOptions(t) {
    let e;
    try {
      e = await this.textModelService.createModelReference(t);
      const {
        insertSpaces: n,
        tabSize: i
      } = e.object.textEditorModel.getOptions();
      return {
        eol: e.object.textEditorModel.getEOL(),
        insertSpaces: n,
        tabSize: i
      };
    } catch {} finally {
      e?.dispose();
    }
    return {
      eol: this.textResourcePropertiesService.getEOL(t),
      insertSpaces: !!this.textResourceConfigurationService.getValue(t, "editor.insertSpaces"),
      tabSize: this.textResourceConfigurationService.getValue(t, "editor.tabSize")
    };
  }
};
IHc = Ae([F(0, Nl), F(1, zh), F(2, AEi), F(3, ew)], IHc), Cn(cTb, IHc, 1), E(), bi(), qt(), Un(), E(), kt();
var vXE = Qn("IUserDataSyncAccountService");
E(), kt();
var _XE = Qn("IUserDataSyncMachinesService");
E(), kt();
var bXE = Qn("IUserDataSyncWorkbenchService"),
  yXE = class {
    constructor() {
      this.onDidChangeEnablement = sn.None, this.onDidChangeResourceEnablement = sn.None;
    }
    isEnabled() {
      return !1;
    }
    canToggleEnablement() {
      return !1;
    }
    setEnablement(t) {}
    isResourceEnabled(t, e) {
      return !1;
    }
    setResourceEnablement(t, e) {}
    getResourceSyncStateVersion(t) {}
    isResourceEnablementConfigured(t) {
      return !1;
    }
  },
  SXE = class {
    constructor() {
      this.onDidChangeUserDataSyncStore = sn.None, this.userDataSyncStore = void 0;
    }
    async switch(t) {}
    async getPreviousUserDataSyncStore() {}
  },
  kXE = class {
    constructor() {
      this.onDidChangeDonotMakeRequestsUntil = sn.None, this.donotMakeRequestsUntil = void 0, this.onTokenFailed = sn.None, this.onTokenSucceed = sn.None;
    }
    setAuthToken(t, e) {}
    async manifest(t) {
      return null;
    }
    async readResource(t, e) {
      throw new zUn("Settings Sync is disabled", "Unauthorized");
    }
    async writeResource(t, e, n) {
      throw new zUn("Settings Sync is disabled", "Unauthorized");
    }
    async deleteResource(t, e) {}
    async getAllResourceRefs(t) {
      return [];
    }
    async resolveResourceContent(t, e) {
      return null;
    }
    async getAllCollections() {
      return [];
    }
    async createCollection() {
      throw new zUn("Settings Sync is disabled", "Unauthorized");
    }
    async deleteCollection(t) {}
    async getActivityData() {
      throw new zUn("Settings Sync is disabled", "Unauthorized");
    }
    async clear() {}
  },
  wXE = class {
    async writeResource(t, e, n) {}
    async getAllResourceRefs(t) {
      return [];
    }
    async resolveResourceContent(t, e) {
      return null;
    }
  },
  CXE = class {
    constructor() {
      this.onTokenFailed = sn.None, this.account = void 0, this.onDidChangeAccount = sn.None;
    }
    async updateAccount(t) {}
  },
  TXE = class {
    constructor() {
      this.onDidChange = sn.None;
    }
    async getMachines() {
      return [];
    }
    async addCurrentMachine() {}
    async removeCurrentMachine() {}
    async renameMachine(t, e) {}
    async setEnablements(t) {}
  },
  EXE = class {
    constructor() {
      this.status = "uninitialized", this.onDidChangeStatus = sn.None, this.conflicts = [], this.onDidChangeConflicts = sn.None, this.onDidChangeLocal = sn.None, this.onSyncErrors = sn.None, this.lastSyncTime = void 0, this.onDidChangeLastSyncTime = sn.None, this.onDidResetRemote = sn.None, this.onDidResetLocal = sn.None;
    }
    async createSyncTask() {
      throw new Mc();
    }
    async createManualSyncTask() {
      throw new Mc();
    }
    async resolveContent(t) {
      return null;
    }
    async accept() {}
    async reset() {}
    async resetRemote() {}
    async cleanUpRemoteData() {}
    async resetLocal() {}
    async hasLocalData() {
      return !1;
    }
    async hasPreviouslySynced() {
      return !1;
    }
    async replace(t) {}
    async saveRemoteActivityData(t) {}
    async extractActivityData(t, e) {}
  },
  IXE = class {
    async getRemoteSyncedProfiles() {
      return [];
    }
    async getLocalSyncedProfiles(t) {
      return [];
    }
    async getRemoteSyncResourceHandles(t, e) {
      return [];
    }
    async getLocalSyncResourceHandles(t, e, n) {
      return [];
    }
    async getAssociatedResources(t) {
      return [];
    }
    async getMachineId(t) {}
    async getLocalSyncedMachines(t) {
      return [];
    }
    async resolveContent(t) {
      return null;
    }
    resolveUserDataSyncResource(t) {}
  },
  xXE = class {
    constructor() {
      this.onError = sn.None;
    }
    async turnOn() {}
    async turnOff(t) {}
    async triggerSync(t, e) {}
  },
  AXE = class {
    constructor() {
      this.enabled = !1, this.authenticationProviders = [], this.current = void 0, this.accountStatus = "unavailable", this.onDidChangeAccountStatus = sn.None, this.onDidTurnOnSync = sn.None;
    }
    async turnOn() {}
    async turnoff(t) {}
    async signIn() {}
    async resetSyncedData() {}
    async showSyncActivity() {}
    async syncNow() {}
    async synchroniseUserDataSyncStoreType() {}
    async showConflicts() {}
    async accept() {}
    async getAllLogResources() {
      return [];
    }
    async downloadSyncActivity() {}
  };
Cn(hXE, yXE, 1), Cn(cXE, SXE, 1), Cn(uXE, kXE, 1), Cn(dXE, wXE, 1), Cn(vXE, CXE, 1), Cn(_XE, TXE, 1), Cn(pXE, EXE, 1), Cn(mXE, IXE, 1), Cn(fXE, xXE, 1), Cn(bXE, AXE, 1), E(), Lt(), Rk(), Un(), kt(), qt(), Rw(), Ve(), _d(), zp(), y_(), fs(), Sn(), s2(), E(), za(), Jf(), fs(), Xi(), To(), E(), ho(), PM(), HTt(), Jxn(), sp(), E(), HTt();
function dTb(t, e, n, i) {
  const r = Ape(t, e, n, i)[0];
  return r && (t = t.substring(0, r.offset) + r.content + t.substring(r.offset + r.length)), t;
}
function hTb(t, e, n, i) {
  if (n.length) {
    const r = AHc(e),
      s = VT(e) || {},
      o = VT(t);
    if (!o) return t;
    const a = [];
    for (const l of n) {
      const c = s[l],
        u = o[l];
      c === void 0 ? t = dTb(t, [l], void 0, i) : u !== void 0 ? t = dTb(t, [l], c, i) : a.push(MVi(l, r));
    }
    a.sort((l, c) => l.startOffset - c.startOffset), a.forEach(l => t = RXE(l.setting.key, e, t, i));
  }
  return t;
}
function RXE(t, e, n, i) {
  const r = VT(e),
    s = AHc(e),
    o = AHc(n),
    a = PXE(t, s, o);
  return MXE(n, t, r[t], a, o, i);
}