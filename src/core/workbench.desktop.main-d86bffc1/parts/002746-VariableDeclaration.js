var Vtn = ".vscode/extensions.json",
  uRt = vn("IWorkspaceExtensionsConfigService"),
  ega = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.workspaceContextService = e, this.fileService = t, this.quickInputService = n, this.modelService = i, this.languageService = r, this.jsonEditingService = s, this._onDidChangeExtensionsConfigs = this._register(new be()), this.onDidChangeExtensionsConfigs = this._onDidChangeExtensionsConfigs.event, this._register(e.onDidChangeWorkspaceFolders(o => this._onDidChangeExtensionsConfigs.fire())), this._register(t.onDidFilesChange(o => {
        const a = e.getWorkspace();
        (a.configuration && o.affects(a.configuration) || a.folders.some(c => o.affects(c.toResource(Vtn)))) && this._onDidChangeExtensionsConfigs.fire();
      }));
    }
    async getExtensionsConfigs() {
      const e = this.workspaceContextService.getWorkspace(),
        t = [],
        n = e.configuration ? await this.resolveWorkspaceExtensionConfig(e.configuration) : void 0;
      return n && t.push(n), t.push(...(await Promise.all(e.folders.map(i => this.resolveWorkspaceFolderExtensionConfig(i))))), t;
    }
    async getRecommendations() {
      const e = await this.getExtensionsConfigs();
      return eg(e.flatMap(t => t.recommendations ? t.recommendations.map(n => n.toLowerCase()) : []));
    }
    async getUnwantedRecommendations() {
      const e = await this.getExtensionsConfigs();
      return eg(e.flatMap(t => t.unwantedRecommendations ? t.unwantedRecommendations.map(n => n.toLowerCase()) : []));
    }
    async toggleRecommendation(e) {
      e = e.toLowerCase();
      const t = this.workspaceContextService.getWorkspace(),
        n = t.configuration ? await this.resolveWorkspaceExtensionConfig(t.configuration) : void 0,
        i = new $c();
      await Promise.all(t.folders.map(async c => {
        const l = await this.resolveWorkspaceFolderExtensionConfig(c);
        i.set(c.uri, l);
      }));
      const r = n && n.recommendations?.some(c => c.toLowerCase() === e),
        s = t.folders.filter(c => i.get(c.uri)?.recommendations?.some(l => l.toLowerCase() === e)),
        o = r || s.length > 0,
        a = o ? await this.pickWorkspaceOrFolders(s, r ? t : void 0, k(12670, null)) : await this.pickWorkspaceOrFolders(t.folders, t.configuration ? t : void 0, k(12671, null));
      for (const c of a) pBt(c) ? await this.addOrRemoveWorkspaceRecommendation(e, c, n, !o) : await this.addOrRemoveWorkspaceFolderRecommendation(e, c, i.get(c.uri), !o);
    }
    async toggleUnwantedRecommendation(e) {
      const t = this.workspaceContextService.getWorkspace(),
        n = t.configuration ? await this.resolveWorkspaceExtensionConfig(t.configuration) : void 0,
        i = new $c();
      await Promise.all(t.folders.map(async c => {
        const l = await this.resolveWorkspaceFolderExtensionConfig(c);
        i.set(c.uri, l);
      }));
      const r = n && n.unwantedRecommendations?.some(c => c === e),
        s = t.folders.filter(c => i.get(c.uri)?.unwantedRecommendations?.some(l => l === e)),
        o = r || s.length > 0,
        a = o ? await this.pickWorkspaceOrFolders(s, r ? t : void 0, k(12672, null)) : await this.pickWorkspaceOrFolders(t.folders, t.configuration ? t : void 0, k(12673, null));
      for (const c of a) pBt(c) ? await this.addOrRemoveWorkspaceUnwantedRecommendation(e, c, n, !o) : await this.addOrRemoveWorkspaceFolderUnwantedRecommendation(e, c, i.get(c.uri), !o);
    }
    async addOrRemoveWorkspaceFolderRecommendation(e, t, n, i) {
      const r = [];
      if (i) {
        Array.isArray(n.recommendations) ? r.push({
          path: ["recommendations", -1],
          value: e
        }) : r.push({
          path: ["recommendations"],
          value: [e]
        });
        const s = this.getEditToRemoveValueFromArray(["unwantedRecommendations"], n.unwantedRecommendations, e);
        s && r.push(s);
      } else if (n.recommendations) {
        const s = this.getEditToRemoveValueFromArray(["recommendations"], n.recommendations, e);
        s && r.push(s);
      }
      if (r.length) return this.jsonEditingService.write(t.toResource(Vtn), r, !0);
    }
    async addOrRemoveWorkspaceRecommendation(e, t, n, i) {
      const r = [];
      if (n) {
        if (i) {
          const s = ["extensions", "recommendations"];
          Array.isArray(n.recommendations) ? r.push({
            path: [...s, -1],
            value: e
          }) : r.push({
            path: s,
            value: [e]
          });
          const o = this.getEditToRemoveValueFromArray(["extensions", "unwantedRecommendations"], n.unwantedRecommendations, e);
          o && r.push(o);
        } else if (n.recommendations) {
          const s = this.getEditToRemoveValueFromArray(["extensions", "recommendations"], n.recommendations, e);
          s && r.push(s);
        }
      } else i && r.push({
        path: ["extensions"],
        value: {
          recommendations: [e]
        }
      });
      if (r.length) return this.jsonEditingService.write(t.configuration, r, !0);
    }
    async addOrRemoveWorkspaceFolderUnwantedRecommendation(e, t, n, i) {
      const r = [];
      if (i) {
        const s = ["unwantedRecommendations"];
        Array.isArray(n.unwantedRecommendations) ? r.push({
          path: [...s, -1],
          value: e
        }) : r.push({
          path: s,
          value: [e]
        });
        const o = this.getEditToRemoveValueFromArray(["recommendations"], n.recommendations, e);
        o && r.push(o);
      } else if (n.unwantedRecommendations) {
        const s = this.getEditToRemoveValueFromArray(["unwantedRecommendations"], n.unwantedRecommendations, e);
        s && r.push(s);
      }
      if (r.length) return this.jsonEditingService.write(t.toResource(Vtn), r, !0);
    }
    async addOrRemoveWorkspaceUnwantedRecommendation(e, t, n, i) {
      const r = [];
      if (n) {
        if (i) {
          const s = ["extensions", "unwantedRecommendations"];
          Array.isArray(n.recommendations) ? r.push({
            path: [...s, -1],
            value: e
          }) : r.push({
            path: s,
            value: [e]
          });
          const o = this.getEditToRemoveValueFromArray(["extensions", "recommendations"], n.recommendations, e);
          o && r.push(o);
        } else if (n.unwantedRecommendations) {
          const s = this.getEditToRemoveValueFromArray(["extensions", "unwantedRecommendations"], n.unwantedRecommendations, e);
          s && r.push(s);
        }
      } else i && r.push({
        path: ["extensions"],
        value: {
          unwantedRecommendations: [e]
        }
      });
      if (r.length) return this.jsonEditingService.write(t.configuration, r, !0);
    }
    async pickWorkspaceOrFolders(e, t, n) {
      const i = t ? [...e, t] : [...e];
      if (i.length === 1) return i;
      const r = e.map(o => ({
        label: o.name,
        description: k(12674, null),
        workspaceOrFolder: o,
        iconClasses: w1(this.modelService, this.languageService, o.uri, Mg.ROOT_FOLDER)
      }));
      return t && (r.push({
        type: "separator"
      }), r.push({
        label: k(12675, null),
        workspaceOrFolder: t
      })), ((await this.quickInputService.pick(r, {
        placeHolder: n,
        canPickMany: !0
      })) || []).map(o => o.workspaceOrFolder);
    }
    async resolveWorkspaceExtensionConfig(e) {
      try {
        const t = await this.fileService.readFile(e),
          n = jk(t.value.toString()).extensions;
        return n ? this.parseExtensionConfig(n) : void 0;
      } catch {}
    }
    async resolveWorkspaceFolderExtensionConfig(e) {
      try {
        const t = await this.fileService.readFile(e.toResource(Vtn)),
          n = jk(t.value.toString());
        return this.parseExtensionConfig(n);
      } catch {}
      return {};
    }
    parseExtensionConfig(e) {
      return {
        recommendations: eg((e.recommendations || []).map(t => t.toLowerCase())),
        unwantedRecommendations: eg((e.unwantedRecommendations || []).map(t => t.toLowerCase()))
      };
    }
    getEditToRemoveValueFromArray(e, t, n) {
      const i = t?.indexOf(n);
      if (i !== void 0 && i !== -1) return {
        path: [...e, i],
        value: void 0
      };
    }
  };
ega = re([C(0, ei), C(1, Mi), C(2, Vs), C(3, yc), C(4, gc), C(5, KZ)], ega), un(uRt, ega, 1);
var tga = "extensionsAssistant/ignored_recommendations",
  nga = class extends Ee {
    constructor(e, t) {
      super(), this.workspaceExtensionsConfigService = e, this.storageService = t, this._onDidChangeIgnoredRecommendations = this._register(new be()), this.onDidChangeIgnoredRecommendations = this._onDidChangeIgnoredRecommendations.event, this._globalIgnoredRecommendations = [], this._onDidChangeGlobalIgnoredRecommendation = this._register(new be()), this.onDidChangeGlobalIgnoredRecommendation = this._onDidChangeGlobalIgnoredRecommendation.event, this.ignoredWorkspaceRecommendations = [], this._globalIgnoredRecommendations = this.getCachedIgnoredRecommendations(), this._register(this.storageService.onDidChangeValue(0, tga, this._store)(() => this.onDidStorageChange())), this.initIgnoredWorkspaceRecommendations();
    }
    get globalIgnoredRecommendations() {
      return [...this._globalIgnoredRecommendations];
    }
    get ignoredRecommendations() {
      return eg([...this.globalIgnoredRecommendations, ...this.ignoredWorkspaceRecommendations]);
    }
    async initIgnoredWorkspaceRecommendations() {
      this.ignoredWorkspaceRecommendations = await this.workspaceExtensionsConfigService.getUnwantedRecommendations(), this._onDidChangeIgnoredRecommendations.fire(), this._register(this.workspaceExtensionsConfigService.onDidChangeExtensionsConfigs(async () => {
        this.ignoredWorkspaceRecommendations = await this.workspaceExtensionsConfigService.getUnwantedRecommendations(), this._onDidChangeIgnoredRecommendations.fire();
      }));
    }
    toggleGlobalIgnoredRecommendation(e, t) {
      e = e.toLowerCase(), this._globalIgnoredRecommendations.indexOf(e) !== -1 !== t && (this._globalIgnoredRecommendations = t ? [...this._globalIgnoredRecommendations, e] : this._globalIgnoredRecommendations.filter(i => i !== e), this.storeCachedIgnoredRecommendations(this._globalIgnoredRecommendations), this._onDidChangeGlobalIgnoredRecommendation.fire({
        extensionId: e,
        isRecommended: !t
      }), this._onDidChangeIgnoredRecommendations.fire());
    }
    getCachedIgnoredRecommendations() {
      return JSON.parse(this.ignoredRecommendationsValue).map(t => t.toLowerCase());
    }
    onDidStorageChange() {
      this.ignoredRecommendationsValue !== this.getStoredIgnoredRecommendationsValue() && (this._ignoredRecommendationsValue = void 0, this._globalIgnoredRecommendations = this.getCachedIgnoredRecommendations(), this._onDidChangeIgnoredRecommendations.fire());
    }
    storeCachedIgnoredRecommendations(e) {
      this.ignoredRecommendationsValue = JSON.stringify(e);
    }
    get ignoredRecommendationsValue() {
      return this._ignoredRecommendationsValue || (this._ignoredRecommendationsValue = this.getStoredIgnoredRecommendationsValue()), this._ignoredRecommendationsValue;
    }
    set ignoredRecommendationsValue(e) {
      this.ignoredRecommendationsValue !== e && (this._ignoredRecommendationsValue = e, this.setStoredIgnoredRecommendationsValue(e));
    }
    getStoredIgnoredRecommendationsValue() {
      return this.storageService.get(tga, 0, "[]");
    }
    setStoredIgnoredRecommendationsValue(e) {
      this.storageService.store(tga, e, 0, 0);
    }
  };
nga = re([C(0, uRt), C(1, _n)], nga), un(zOe, nga, 1), I(), Ct(), V_(), we(), Mn(), Vn(), pr(), Ir(), jc(), ut(), mc(), br(), bu();
var iga = "extension.features.state",
  rga = class extends Ee {
    constructor(e, t, n) {
      super(), this.storageService = e, this.dialogService = t, this.extensionService = n, this._onDidChangeEnablement = this._register(new be()), this.onDidChangeEnablement = this._onDidChangeEnablement.event, this._onDidChangeAccessData = this._register(new be()), this.onDidChangeAccessData = this._onDidChangeAccessData.event, this.extensionFeaturesState = new Map(), this.registry = yn.as(TL.ExtensionFeaturesRegistry), this.extensionFeaturesState = this.loadState(), this.garbageCollectOldRequests(), this._register(e.onDidChangeValue(0, iga, this._store)(i => this.onDidStorageChange(i)));
    }
    isEnabled(e, t) {
      const n = this.registry.getExtensionFeature(t);
      if (!n) return !1;
      const i = this.getExtensionFeatureState(e, t)?.disabled;
      if (kI(i)) return !i;
      const r = n.access.extensionsList?.[e._lower];
      return kI(r) ? r : !n.access.requireUserConsent;
    }
    setEnablement(e, t, n) {
      if (!this.registry.getExtensionFeature(t)) throw new Error(`No feature with id '${t}'`);
      const r = this.getAndSetIfNotExistsExtensionFeatureState(e, t);
      r.disabled !== !n && (r.disabled = !n, this._onDidChangeEnablement.fire({
        extension: e,
        featureId: t,
        enabled: n
      }), this.saveState());
    }
    getEnablementData(e) {
      const t = [];
      if (this.registry.getExtensionFeature(e)) for (const [i, r] of this.extensionFeaturesState) {
        const s = r.get(e);
        s?.disabled !== void 0 && t.push({
          extension: new Bu(i),
          enabled: !s.disabled
        });
      }
      return t;
    }
    async getAccess(e, t, n) {
      const i = this.registry.getExtensionFeature(t);
      if (!i) return !1;
      const r = this.getAndSetIfNotExistsExtensionFeatureState(e, t);
      if (r.disabled) return !1;
      if (r.disabled === void 0) {
        let o = !0;
        if (i.access.requireUserConsent) {
          const a = this.extensionService.extensions.find(l => Bu.equals(l.identifier, e));
          o = (await this.dialogService.confirm({
            title: k(12615, null, i.label),
            message: k(12616, null, a?.displayName ?? e._lower, i.label),
            detail: n ?? i.description,
            custom: !0,
            primaryButton: k(12617, null),
            cancelButton: k(12618, null)
          })).confirmed;
        }
        if (this.setEnablement(e, t, o), !o) return !1;
      }
      const s = new Date();
      return r.accessData.current = {
        accessTimes: [s].concat(r.accessData.current?.accessTimes ?? []),
        lastAccessed: s,
        status: r.accessData.current?.status
      }, r.accessData.accessTimes = (r.accessData.accessTimes ?? []).concat(s), this.saveState(), this._onDidChangeAccessData.fire({
        extension: e,
        featureId: t,
        accessData: r.accessData
      }), !0;
    }
    getAllAccessDataForExtension(e) {
      const t = new Map(),
        n = this.extensionFeaturesState.get(e._lower);
      if (n) for (const [i, r] of n) t.set(i, r.accessData);
      return t;
    }
    getAccessData(e, t) {
      if (this.registry.getExtensionFeature(t)) return this.getExtensionFeatureState(e, t)?.accessData;
    }
    setStatus(e, t, n) {
      if (!this.registry.getExtensionFeature(t)) throw new Error(`No feature with id '${t}'`);
      const r = this.getAndSetIfNotExistsExtensionFeatureState(e, t);
      r.accessData.current = {
        accessTimes: r.accessData.current?.accessTimes ?? [],
        lastAccessed: r.accessData.current?.lastAccessed ?? new Date(),
        status: n
      }, this._onDidChangeAccessData.fire({
        extension: e,
        featureId: t,
        accessData: this.getAccessData(e, t)
      });
    }
    getExtensionFeatureState(e, t) {
      return this.extensionFeaturesState.get(e._lower)?.get(t);
    }
    getAndSetIfNotExistsExtensionFeatureState(e, t) {
      let n = this.extensionFeaturesState.get(e._lower);
      n || (n = new Map(), this.extensionFeaturesState.set(e._lower, n));
      let i = n.get(t);
      return i || (i = {
        accessData: {
          accessTimes: []
        }
      }, n.set(t, i)), i;
    }
    onDidStorageChange(e) {
      if (e.external) {
        const t = this.extensionFeaturesState;
        this.extensionFeaturesState = this.loadState();
        for (const n of eg([...t.keys(), ...this.extensionFeaturesState.keys()])) {
          const i = new Bu(n),
            r = t.get(n),
            s = this.extensionFeaturesState.get(n);
          for (const o of eg([...(r?.keys() ?? []), ...(s?.keys() ?? [])])) {
            const a = this.isEnabled(i, o),
              c = !r?.get(o)?.disabled;
            a !== c && this._onDidChangeEnablement.fire({
              extension: i,
              featureId: o,
              enabled: a
            });
            const l = this.getAccessData(i, o),
              u = r?.get(o)?.accessData;
            Wd(l, u) || this._onDidChangeAccessData.fire({
              extension: i,
              featureId: o,
              accessData: l ?? {
                accessTimes: []
              }
            });
          }
        }
      }
    }
    loadState() {
      let e = {};
      const t = this.storageService.get(iga, 0, "{}");
      try {
        e = JSON.parse(t);
      } catch {}
      const n = new Map();
      for (const i in e) {
        const r = new Map(),
          s = e[i];
        for (const o in s) {
          const a = s[o];
          r.set(o, {
            disabled: a.disabled,
            accessData: {
              accessTimes: (a.accessTimes ?? []).map(c => new Date(c))
            }
          });
        }
        n.set(i.toLowerCase(), r);
      }
      return n;
    }
    saveState() {
      const e = {};
      this.extensionFeaturesState.forEach((t, n) => {
        const i = {};
        t.forEach((r, s) => {
          i[s] = {
            disabled: r.disabled,
            accessTimes: r.accessData.accessTimes.map(o => o.getTime())
          };
        }), e[n] = i;
      }), this.storageService.store(iga, JSON.stringify(e), 0, 0);
    }
    garbageCollectOldRequests() {
      const e = new Date(),
        t = new Date(e.setDate(e.getDate() - 30));
      let n = !1;
      for (const [, i] of this.extensionFeaturesState) for (const [, r] of i) {
        const s = r.accessData.accessTimes.length;
        r.accessData.accessTimes = r.accessData.accessTimes.filter(o => o > t), r.accessData.accessTimes.length !== s && (n = !0);
      }
      n && this.saveState();
    }
  };
rga = re([C(0, _n), C(1, Mc), C(2, Ua)], rga), un(_Ie, rga, 1), I(), ut(), tr(), we(), Ct(), Mn(), zo(), Vn();
var KOe = class extends Ee {
  constructor(e) {
    super(), this.storageService = e, this.model = this._register(new FFy()), this._onDidAddNotification = this._register(new be()), this.onDidAddNotification = this._onDidAddNotification.event, this._onDidRemoveNotification = this._register(new be()), this.onDidRemoveNotification = this._onDidRemoveNotification.event, this._onDidChangeFilter = this._register(new be()), this.onDidChangeFilter = this._onDidChangeFilter.event, this.mapSourceToFilter = (() => {
      const t = new Map();
      for (const n of this.storageService.getObject(KOe.PER_SOURCE_FILTER_SETTINGS_KEY, -1, [])) t.set(n.id, n);
      return t;
    })(), this.globalFilterEnabled = this.storageService.getBoolean(KOe.GLOBAL_FILTER_SETTINGS_KEY, -1, !1), this.updateFilters(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.model.onDidChangeNotification(e => {
      switch (e.kind) {
        case 0:
        case 3:
          {
            const t = typeof e.item.sourceId == "string" && typeof e.item.source == "string" ? {
                id: e.item.sourceId,
                label: e.item.source
              } : e.item.source,
              n = {
                message: e.item.message.original,
                severity: e.item.severity,
                source: t,
                priority: e.item.priority
              };
            e.kind === 0 && (jki(t) && (this.mapSourceToFilter.has(t.id) ? this.updateSourceFilter(t) : this.setFilter({
              ...t,
              filter: Ok.OFF
            })), this._onDidAddNotification.fire(n)), e.kind === 3 && this._onDidRemoveNotification.fire(n);
            break;
          }
      }
    }));
  }
  resetGlobalFilter() {
    const e = this.storageService.getBoolean(KOe.GLOBAL_FILTER_SETTINGS_KEY, -1, !1);
    e !== this.globalFilterEnabled && this.setFilter(e ? Ok.ERROR : Ok.OFF, {
      doNotPersist: !0
    });
  }
  setFilter(e, t) {
    if (typeof e == "number") {
      if (this.globalFilterEnabled === (e === Ok.ERROR)) return;
      this.globalFilterEnabled = e === Ok.ERROR, t?.doNotPersist !== !0 && this.storageService.store(KOe.GLOBAL_FILTER_SETTINGS_KEY, this.globalFilterEnabled, -1, 1), this.updateFilters(), this._onDidChangeFilter.fire();
    } else {
      const n = this.mapSourceToFilter.get(e.id);
      if (n?.filter === e.filter && n.label === e.label) return;
      this.mapSourceToFilter.set(e.id, {
        id: e.id,
        label: e.label,
        filter: e.filter
      }), this.saveSourceFilters(), this.updateFilters();
    }
  }
  getFilter(e) {
    return e ? this.mapSourceToFilter.get(e.id)?.filter ?? Ok.OFF : this.globalFilterEnabled ? Ok.ERROR : Ok.OFF;
  }
  updateSourceFilter(e) {
    const t = this.mapSourceToFilter.get(e.id);
    t && t.label !== e.label && (this.mapSourceToFilter.set(e.id, {
      id: e.id,
      label: e.label,
      filter: t.filter
    }), this.saveSourceFilters());
  }
  saveSourceFilters() {
    this.storageService.store(KOe.PER_SOURCE_FILTER_SETTINGS_KEY, JSON.stringify([...this.mapSourceToFilter.values()]), -1, 1);
  }
  getFilters() {
    return [...this.mapSourceToFilter.values()];
  }
  updateFilters() {
    this.model.setFilter({
      global: this.globalFilterEnabled ? Ok.ERROR : Ok.OFF,
      sources: new Map([...this.mapSourceToFilter.values()].map(e => [e.id, e.filter]))
    });
  }
  removeFilter(e) {
    this.mapSourceToFilter.delete(e) && (this.saveSourceFilters(), this.updateFilters());
  }
  info(e) {
    if (Array.isArray(e)) {
      for (const t of e) this.info(t);
      return;
    }
    this.model.addNotification({
      severity: _i.Info,
      message: e
    });
  }
  warn(e) {
    if (Array.isArray(e)) {
      for (const t of e) this.warn(t);
      return;
    }
    this.model.addNotification({
      severity: _i.Warning,
      message: e
    });
  }
  error(e) {
    if (Array.isArray(e)) {
      for (const t of e) this.error(t);
      return;
    }
    this.model.addNotification({
      severity: _i.Error,
      message: e
    });
  }
  notify(e) {
    const t = new We();
    if (e.neverShowAgain) {
      const i = this.toStorageScope(e.neverShowAgain),
        r = e.neverShowAgain.id;
      if (this.storageService.getBoolean(r, i)) return new Vki();
      const s = t.add(new dr("workbench.notification.neverShowAgain", k(12927, null), void 0, !0, async () => {
          n.close(), this.storageService.store(r, !0, i, 0);
        })),
        o = {
          primary: e.actions?.primary || [],
          secondary: e.actions?.secondary || []
        };
      e.neverShowAgain.isSecondary ? o.secondary = [...o.secondary, s] : o.primary = [s, ...o.primary], e.actions = o;
    }
    const n = this.model.addNotification(e);
    return It.once(n.onDidClose)(() => t.dispose()), n;
  }
  toStorageScope(e) {
    switch (e.scope) {
      case mue.APPLICATION:
        return -1;
      case mue.PROFILE:
        return 0;
      case mue.WORKSPACE:
        return 1;
      default:
        return -1;
    }
  }
  prompt(e, t, n, i) {
    if (i?.neverShowAgain) {
      const u = this.toStorageScope(i.neverShowAgain),
        h = i.neverShowAgain.id;
      if (this.storageService.getBoolean(h, u)) return new Vki();
      const p = {
        label: k(12928, null),
        run: () => this.storageService.store(h, !0, u, 0),
        isSecondary: i.neverShowAgain.isSecondary
      };
      i.neverShowAgain.isSecondary ? n = [...n, p] : n = [p, ...n];
    }
    let r = !1;
    const s = new We(),
      o = [],
      a = [];
    n.forEach((u, h) => {
      const p = new Ajn(`workbench.dialog.choice.${h}`, u);
      u.isSecondary ? a.push(p) : o.push(p), s.add(p.onDidRun(() => {
        r = !0, u.keepOpen || l.close();
      })), s.add(p);
    });
    const c = {
        primary: o,
        secondary: a
      },
      l = this.notify({
        id: i?.id,
        severity: e,
        message: t,
        actions: c,
        sticky: i?.sticky,
        priority: i?.priority,
        toastTitle: i?.toastTitle,
        toastDescription: i?.toastDescription,
        toastCode: i?.toastCode
      });
    return It.once(l.onDidClose)(() => {
      s.dispose(), i && typeof i.onCancel == "function" && !r && i.onCancel();
    }), l;
  }
  status(e, t) {
    return this.model.showStatusMessage(e, t);
  }
};
KOe.GLOBAL_FILTER_SETTINGS_KEY = "notifications.doNotDisturbMode", KOe.PER_SOURCE_FILTER_SETTINGS_KEY = "notifications.perSourceDoNotDisturbMode", KOe = re([C(0, _n)], KOe), un(pi, KOe, 1), I(), ao(), I(), br(), Ir(), ut(), _h(), Bg(), nt(), F3(), pr();
function sga() {
  const e = yn.as(gu.Configuration).getConfigurationProperties();
  return Object.keys(e).filter(t => !!e[t].disallowSyncIgnore);
}
function O0r(e = !1) {
  const t = yn.as(gu.Configuration).getConfigurationProperties(),
    n = cBS(t, e),
    i = sga();
  return eg([...n, ...i]);
}
function cBS(e, t) {
  const n = new Set();
  for (const i in e) {
    if (t && e[i].source) continue;
    const r = ns(e[i].scope) ? $Hc(e[i].scope) : e[i].scope;
    (e[i].ignoreSync || r === 2 || r === 7) && n.add(i);
  }
  return [...n.values()];
}
var lBS = "settingsSync.keybindingsPerPlatform";
function uBS() {
  const e = "vscode://schemas/ignoredSettings",
    t = yn.as(gu.Configuration);
  t.registerConfiguration({
    id: "settingsSync",
    order: 30,
    title: k(2636, null),
    type: "object",
    properties: {
      [lBS]: {
        type: "boolean",
        description: k(2637, null),
        default: !0,
        scope: 1,
        tags: ["sync", "usesOnlineServices"]
      },
      "settingsSync.ignoredExtensions": {
        type: "array",
        markdownDescription: k(2638, null),
        items: [{
          type: "string",
          pattern: Dnt,
          errorMessage: k(2639, null)
        }],
        default: [],
        scope: 1,
        uniqueItems: !0,
        disallowSyncIgnore: !0,
        tags: ["sync", "usesOnlineServices"]
      },
      "settingsSync.ignoredSettings": {
        type: "array",
        description: k(2640, null),
        default: [],
        scope: 1,
        $ref: e,
        additionalProperties: !0,
        uniqueItems: !0,
        disallowSyncIgnore: !0,
        tags: ["sync", "usesOnlineServices"]
      }
    }
  });
  const n = yn.as(p2.JSONContribution),
    i = () => {
      const r = sga(),
        s = O0r(),
        o = Object.keys(xV.properties).filter(l => !s.includes(l)),
        a = s.filter(l => !r.includes(l)),
        c = {
          items: {
            type: "string",
            enum: [...o, ...a.map(l => `-${l}`)]
          }
        };
      n.registerSchema(e, c);
    };
  return t.onDidUpdateConfiguration(() => i());
}
var dBS = vn("IUserDataSyncStoreManagementService"),
  hBS = vn("IUserDataSyncStoreService"),
  pBS = vn("IUserDataSyncLocalStoreService"),
  qtn = class extends Error {
    constructor(e, t, n, i) {
      super(e), this.code = t, this.resource = n, this.operationId = i, this.name = `${this.code} (UserDataSyncError) syncResource:${this.resource || "unknown"} operationId:${this.operationId || "unknown"}`;
    }
  };
(e => {
  function t(n) {
    if (n instanceof e) return n;
    const i = /^(.+) \(UserDataSyncError\) syncResource:(.+) operationId:(.+)$/.exec(n.name);
    if (i && i[1]) {
      const r = i[2] === "unknown" ? void 0 : i[2],
        s = i[3] === "unknown" ? void 0 : i[3];
      return new e(n.message, i[1], r, s);
    }
    return new e(n.message, "Unknown");
  }
  e.toUserDataSyncError = t;
})(qtn || (qtn = {}));
var mBS = vn("IUserDataSyncEnablementService"),
  gBS = vn("IUserDataSyncService"),
  fBS = vn("IUserDataSyncResourceProviderService"),
  vBS = vn("IUserDataAutoSyncService"),
  Zvm = vn("IUserDataSyncUtilService"),
  _BS = vn("IUserDataSyncLogService"),
  Qvm = "userDataSync";
Mn(), jl(), L_();
var oga = class {
  constructor(e, t, n, i) {
    this.keybindingsService = e, this.textModelService = t, this.textResourcePropertiesService = n, this.textResourceConfigurationService = i;
  }
  async resolveDefaultCoreIgnoredSettings() {
    return O0r(!0);
  }
  async resolveUserBindings(e) {
    const t = {};
    for (const n of e) t[n] = this.keybindingsService.resolveUserBinding(n).map(i => i.getUserSettingsLabel()).join(" ");
    return t;
  }
  async resolveFormattingOptions(e) {
    let t;
    try {
      t = await this.textModelService.createModelReference(e);
      const {
        insertSpaces: n,
        tabSize: i
      } = t.object.textEditorModel.getOptions();
      return {
        eol: t.object.textEditorModel.getEOL(),
        insertSpaces: n,
        tabSize: i
      };
    } catch {} finally {
      t?.dispose();
    }
    return {
      eol: this.textResourcePropertiesService.getEOL(e),
      insertSpaces: !!this.textResourceConfigurationService.getValue(e, "editor.insertSpaces"),
      tabSize: this.textResourceConfigurationService.getValue(e, "editor.tabSize")
    };
  }
};
oga = re([C(0, Yr), C(1, wc), C(2, Mnt), C(3, Fv)], oga), un(Zvm, oga, 1), I(), ii(), Ct(), Mn(), I(), nt();
var bBS = vn("IUserDataSyncAccountService");
I(), nt();
var yBS = vn("IUserDataSyncMachinesService");
I(), nt();
var SBS = vn("IUserDataSyncWorkbenchService"),
  kBS = class {
    constructor() {
      this.onDidChangeEnablement = It.None, this.onDidChangeResourceEnablement = It.None;
    }
    isEnabled() {
      return !1;
    }
    canToggleEnablement() {
      return !1;
    }
    setEnablement(e) {}
    isResourceEnabled(e, t) {
      return !1;
    }
    setResourceEnablement(e, t) {}
    getResourceSyncStateVersion(e) {}
    isResourceEnablementConfigured(e) {
      return !1;
    }
  },
  wBS = class {
    constructor() {
      this.onDidChangeUserDataSyncStore = It.None, this.userDataSyncStore = void 0;
    }
    async switch(e) {}
    async getPreviousUserDataSyncStore() {}
  },
  CBS = class {
    constructor() {
      this.onDidChangeDonotMakeRequestsUntil = It.None, this.donotMakeRequestsUntil = void 0, this.onTokenFailed = It.None, this.onTokenSucceed = It.None;
    }
    setAuthToken(e, t) {}
    async manifest(e) {
      return null;
    }
    async readResource(e, t) {
      throw new qtn("Settings Sync is disabled", "Unauthorized");
    }
    async writeResource(e, t, n) {
      throw new qtn("Settings Sync is disabled", "Unauthorized");
    }
    async deleteResource(e, t) {}
    async getAllResourceRefs(e) {
      return [];
    }
    async resolveResourceContent(e, t) {
      return null;
    }
    async getAllCollections() {
      return [];
    }
    async createCollection() {
      throw new qtn("Settings Sync is disabled", "Unauthorized");
    }
    async deleteCollection(e) {}
    async getActivityData() {
      throw new qtn("Settings Sync is disabled", "Unauthorized");
    }
    async clear() {}
  },
  TBS = class {
    async writeResource(e, t, n) {}
    async getAllResourceRefs(e) {
      return [];
    }
    async resolveResourceContent(e, t) {
      return null;
    }
  },
  EBS = class {
    constructor() {
      this.onTokenFailed = It.None, this.account = void 0, this.onDidChangeAccount = It.None;
    }
    async updateAccount(e) {}
  },
  IBS = class {
    constructor() {
      this.onDidChange = It.None;
    }
    async getMachines() {
      return [];
    }
    async addCurrentMachine() {}
    async removeCurrentMachine() {}
    async renameMachine(e, t) {}
    async setEnablements(e) {}
  },
  xBS = class {
    constructor() {
      this.status = "uninitialized", this.onDidChangeStatus = It.None, this.conflicts = [], this.onDidChangeConflicts = It.None, this.onDidChangeLocal = It.None, this.onSyncErrors = It.None, this.lastSyncTime = void 0, this.onDidChangeLastSyncTime = It.None, this.onDidResetRemote = It.None, this.onDidResetLocal = It.None;
    }
    async createSyncTask() {
      throw new Ml();
    }
    async createManualSyncTask() {
      throw new Ml();
    }
    async resolveContent(e) {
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
    async replace(e) {}
    async saveRemoteActivityData(e) {}
    async extractActivityData(e, t) {}
  },
  ABS = class {
    async getRemoteSyncedProfiles() {
      return [];
    }
    async getLocalSyncedProfiles(e) {
      return [];
    }
    async getRemoteSyncResourceHandles(e, t) {
      return [];
    }
    async getLocalSyncResourceHandles(e, t, n) {
      return [];
    }
    async getAssociatedResources(e) {
      return [];
    }
    async getMachineId(e) {}
    async getLocalSyncedMachines(e) {
      return [];
    }
    async resolveContent(e) {
      return null;
    }
    resolveUserDataSyncResource(e) {}
  },
  RBS = class {
    constructor() {
      this.onError = It.None;
    }
    async turnOn() {}
    async turnOff(e) {}
    async triggerSync(e, t) {}
  },
  MBS = class {
    constructor() {
      this.enabled = !1, this.authenticationProviders = [], this.current = void 0, this.accountStatus = "unavailable", this.onDidChangeAccountStatus = It.None, this.onDidTurnOnSync = It.None;
    }
    async turnOn() {}
    async turnoff(e) {}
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
un(mBS, kBS, 1), un(dBS, wBS, 1), un(hBS, CBS, 1), un(pBS, TBS, 1), un(bBS, EBS, 1), un(yBS, IBS, 1), un(gBS, xBS, 1), un(fBS, ABS, 1), un(vBS, RBS, 1), un(SBS, MBS, 1), I(), ut(), kg(), Mn(), nt(), Ct(), py(), we(), jc(), ul(), Dg(), Wi(), Qt(), SC(), I(), Fo(), _h(), Wi(), Xn(), pr(), I(), br(), YE(), T7e(), uqt(), bu(), I(), T7e();
function Jvm(e, t, n, i) {
  const r = Yq(e, t, n, i)[0];
  return r && (e = e.substring(0, r.offset) + r.content + e.substring(r.offset + r.length)), e;
}
function e_m(e, t, n) {
  let i = [];
  n ? i = PBS(n) : i = DBS(t);
  const r = [],
    s = [...sga()];
  if (Array.isArray(i)) for (const o of i) o.startsWith("-") ? s.push(o.substring(1)) : r.push(o);
  return eg([...e, ...r].filter(o => !s.includes(o)));
}
function DBS(e) {
  let t = e.inspect("settingsSync.ignoredSettings").userValue;
  return t !== void 0 || (t = e.inspect("sync.ignoredSettings").userValue, t !== void 0) ? t : e.getValue("settingsSync.ignoredSettings") || [];
}
function PBS(e) {
  const t = jk(e);
  return t ? t["settingsSync.ignoredSettings"] || t["sync.ignoredSettings"] || [] : [];
}
function t_m(e, t, n, i) {
  if (n.length) {
    const r = cga(t),
      s = jk(t) || {},
      o = jk(e);
    if (!o) return e;
    const a = [];
    for (const c of n) {
      const l = s[c],
        u = o[c];
      l === void 0 ? e = Jvm(e, [c], void 0, i) : u !== void 0 ? e = Jvm(e, [c], l, i) : a.push(rzn(c, r));
    }
    a.sort((c, l) => c.startOffset - l.startOffset), a.forEach(c => e = LBS(c.setting.key, t, e, i));
  }
  return e;
}
function LBS(e, t, n, i) {
  const r = jk(t),
    s = cga(t),
    o = cga(n),
    a = NBS(e, s, o);
  return OBS(n, e, r[e], a, o, i);
}