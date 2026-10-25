var cCk = yn.as(p2.JSONContribution),
  Dxa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
      super(), this.delegate = e, this.editorService = t, this.configurationService = n, this.quickInputService = i, this.instantiationService = r, this.commandService = s, this.extensionService = o, this.environmentService = a, this.contextKeyService = c, this.languageService = l, this.dialogService = u, this.lifecycleService = h, this.tasksService = p, this.menuService = g, this.debugAdapterFactories = new Map(), this._onDidRegisterDebugger = this._register(new be()), this._onDidDebuggersExtPointRead = this._register(new be()), this.breakpointContributions = [], this.debuggerWhenKeys = new Set(), this.taskLabels = [], this.usedDebugTypes = new Set(), this.adapterDescriptorFactories = [], this.debuggers = [], this.registerListeners(), this.contextKeyService.bufferChangeEvents(() => {
        this.debuggersAvailable = PS.bindTo(c), this.debugExtensionsAvailable = gWp.bindTo(c);
      }), this._register(this.contextKeyService.onDidChangeContext(v => {
        v.affectsSome(this.debuggerWhenKeys) && (this.debuggersAvailable.set(this.hasEnabledDebuggers()), this.updateDebugAdapterSchema());
      })), this._register(this.onDidDebuggersExtPointRead(() => {
        this.debugExtensionsAvailable.set(this.debuggers.length > 0);
      }));
      const f = this._register(new sc(() => this.updateTaskLabels(), 5e3));
      this._register(It.any(p.onDidChangeTaskConfig, p.onDidChangeTaskProviders)(() => {
        f.cancel(), f.schedule();
      })), this.lifecycleService.when(4).then(() => this.debugExtensionsAvailable.set(this.debuggers.length > 0)), this._register(e.onDidNewSession(v => {
        this.usedDebugTypes.add(v.configuration.type);
      })), f.schedule();
    }
    registerListeners() {
      this._register(sCk.setHandler((e, t) => {
        if (this.environmentService.isGlass) {
          this.debuggers = [], this.updateDebugAdapterSchema(), this._onDidDebuggersExtPointRead.fire();
          return;
        }
        t.added.forEach(n => {
          n.value.forEach(i => {
            if ((!i.type || typeof i.type != "string") && n.collector.error(k(5610, null)), i.type !== "*") {
              const r = this.getDebugger(i.type);
              if (r) r.merge(i, n.description);else {
                const s = this.instantiationService.createInstance(Axa, this, i, n.description);
                s.when?.keys().forEach(o => this.debuggerWhenKeys.add(o)), this.debuggers.push(s);
              }
            }
          });
        }), e.forEach(n => {
          n.value.forEach(i => {
            i.type === "*" && this.debuggers.forEach(r => r.merge(i, n.description));
          });
        }), t.removed.forEach(n => {
          const i = n.value.map(r => r.type);
          this.debuggers = this.debuggers.filter(r => i.indexOf(r.type) === -1);
        }), this.updateDebugAdapterSchema(), this._onDidDebuggersExtPointRead.fire();
      })), this._register(oCk.setHandler(e => {
        this.breakpointContributions = e.flatMap(t => t.value.map(n => this.instantiationService.createInstance(xxa, n)));
      }));
    }
    updateTaskLabels() {
      this.tasksService.getKnownTasks().then(e => {
        this.taskLabels = e.map(t => t._label), this.updateDebugAdapterSchema();
      });
    }
    updateDebugAdapterSchema() {
      const e = Krn.properties.configurations.items,
        t = CIe.getJsonSchema(),
        n = {
          common: {
            properties: {
              name: {
                type: "string",
                description: k(5611, null),
                default: "Launch"
              },
              debugServer: {
                type: "number",
                description: k(5612, null),
                default: 4711
              },
              preLaunchTask: {
                anyOf: [t, {
                  type: ["string"]
                }],
                default: "",
                defaultSnippets: [{
                  body: {
                    task: "",
                    type: ""
                  }
                }],
                description: k(5613, null),
                examples: this.taskLabels
              },
              postDebugTask: {
                anyOf: [t, {
                  type: ["string"]
                }],
                default: "",
                defaultSnippets: [{
                  body: {
                    task: "",
                    type: ""
                  }
                }],
                description: k(5614, null),
                examples: this.taskLabels
              },
              presentation: eOm,
              internalConsoleOptions: CWp,
              suppressMultipleSessionWarning: {
                type: "boolean",
                description: k(5615, null),
                default: !0
              }
            }
          }
        };
      Krn.definitions = n, e.oneOf = [], e.defaultSnippets = [], this.debuggers.forEach(i => {
        const r = i.getSchemaAttributes(n);
        r && e.oneOf && e.oneOf.push(...r);
        const s = i.configurationSnippets;
        s && e.defaultSnippets && e.defaultSnippets.push(...s);
      }), cCk.registerSchema(QJt, Krn);
    }
    registerDebugAdapterFactory(e, t) {
      return e.forEach(n => this.debugAdapterFactories.set(n, t)), this.debuggersAvailable.set(this.hasEnabledDebuggers()), this._onDidRegisterDebugger.fire(), {
        dispose: () => {
          e.forEach(n => this.debugAdapterFactories.delete(n));
        }
      };
    }
    hasEnabledDebuggers() {
      for (const [e] of this.debugAdapterFactories) {
        const t = this.getDebugger(e);
        if (t && t.enabled) return !0;
      }
      return !1;
    }
    createDebugAdapter(e) {
      const t = this.debugAdapterFactories.get(e.configuration.type);
      if (t) return t.createDebugAdapter(e);
    }
    substituteVariables(e, t, n) {
      const i = this.debugAdapterFactories.get(e);
      return i ? i.substituteVariables(t, n) : Promise.resolve(n);
    }
    runInTerminal(e, t, n) {
      const i = this.debugAdapterFactories.get(e);
      return i ? i.runInTerminal(t, n) : Promise.resolve(void 0);
    }
    registerDebugAdapterDescriptorFactory(e) {
      return this.adapterDescriptorFactories.push(e), {
        dispose: () => {
          this.unregisterDebugAdapterDescriptorFactory(e);
        }
      };
    }
    unregisterDebugAdapterDescriptorFactory(e) {
      const t = this.adapterDescriptorFactories.indexOf(e);
      t >= 0 && this.adapterDescriptorFactories.splice(t, 1);
    }
    getDebugAdapterDescriptor(e) {
      const t = e.configuration,
        n = this.adapterDescriptorFactories.filter(i => i.type === t.type && i.createDebugAdapterDescriptor);
      return n.length === 1 ? n[0].createDebugAdapterDescriptor(e) : Promise.resolve(void 0);
    }
    getDebuggerLabel(e) {
      const t = this.getDebugger(e);
      if (t) return t.label;
    }
    get onDidRegisterDebugger() {
      return this._onDidRegisterDebugger.event;
    }
    get onDidDebuggersExtPointRead() {
      return this._onDidDebuggersExtPointRead.event;
    }
    canSetBreakpointsIn(e) {
      const t = e.getLanguageId();
      return !t || t === "jsonc" || t === "log" ? !1 : this.configurationService.getValue("debug").allowBreakpointsEverywhere ? !0 : this.breakpointContributions.some(n => n.language === t && n.enabled);
    }
    getDebugger(e) {
      return this.debuggers.find(t => jb(t.type, e));
    }
    getEnabledDebugger(e) {
      const t = this.getDebugger(e);
      return t && t.enabled ? t : void 0;
    }
    someDebuggerInterestedInLanguage(e) {
      return !!this.debuggers.filter(t => t.enabled).find(t => t.interestedInLanguage(e));
    }
    async guessDebugger(e) {
      const t = this.editorService.activeTextEditorControl;
      let n = [],
        i = null,
        r = null;
      if (Wp(t)) {
        r = t.getModel();
        const h = r ? r.getLanguageId() : void 0;
        h && (i = this.languageService.getLanguageName(h));
        const p = this.debuggers.filter(g => g.enabled).filter(g => h && g.interestedInLanguage(h));
        if (p.length === 1) return {
          debugger: p[0]
        };
        p.length > 1 && (n = p);
      }
      if ((!i || e || r && this.canSetBreakpointsIn(r)) && n.length === 0 && (await this.activateDebuggers("onDebugInitialConfigurations"), n = this.debuggers.filter(h => h.enabled).filter(h => h.hasInitialConfiguration() || h.hasDynamicConfigurationProviders() || h.hasConfigurationProvider())), n.length === 0 && i) {
        i.indexOf(" ") >= 0 && (i = `'${i}'`);
        const {
          confirmed: h
        } = await this.dialogService.confirm({
          type: Ws.Warning,
          message: k(5616, null, i),
          primaryButton: k(5617, null, i)
        });
        h && (await this.commandService.executeCommand("debug.installAdditionalDebuggers", i));
        return;
      }
      this.initExtensionActivationsIfNeeded(), n.sort((h, p) => h.label.localeCompare(p.label)), n = n.filter(h => !h.isHiddenFromDropdown);
      const s = [],
        o = [];
      n.forEach(h => {
        const p = h.getMainExtensionDescriptor();
        p.id && this.earlyActivatedExtensions?.has(p.id) || this.usedDebugTypes.has(h.type) ? s.push(h) : o.push(h);
      });
      const a = [],
        c = await this.delegate.configurationManager().getDynamicProviders();
      if (s.length > 0 && a.push({
        type: "separator",
        label: k(5618, null)
      }, ...s.map(h => ({
        label: h.label,
        pick: () => ({
          debugger: h
        })
      }))), o.length > 0 && (a.length > 0 && a.push({
        type: "separator",
        label: ""
      }), a.push(...o.map(h => ({
        label: h.label,
        pick: () => ({
          debugger: h
        })
      })))), c.length) {
        a.length && a.push({
          type: "separator",
          label: ""
        });
        for (const h of c) a.push({
          label: k(5619, null, h.label),
          pick: async () => {
            const p = await h.pick();
            if (p) return p && {
              debugger: this.getDebugger(h.type),
              withConfig: p
            };
          }
        });
      }
      a.push({
        type: "separator",
        label: ""
      }, {
        label: i ? k(5620, null, i) : k(5621, null)
      });
      const l = this.menuService.getMenuActions(Le.DebugCreateConfiguration, this.contextKeyService);
      for (const [, h] of l) for (const p of h) a.push(p);
      const u = k(5622, null);
      return this.quickInputService.pick(a, {
        activeItem: a[0],
        placeHolder: u
      }).then(async h => {
        if (h && "pick" in h && typeof h.pick == "function") return await h.pick();
        if (h instanceof iv) {
          h.run();
          return;
        }
        h && this.commandService.executeCommand("debug.installAdditionalDebuggers", i);
      });
    }
    initExtensionActivationsIfNeeded() {
      if (!this.earlyActivatedExtensions) {
        this.earlyActivatedExtensions = new Set();
        const e = this.extensionService.getExtensionsStatus();
        for (const t in e) e[t].activationTimes && this.earlyActivatedExtensions.add(t);
      }
    }
    async activateDebuggers(e, t) {
      this.initExtensionActivationsIfNeeded();
      const n = [this.extensionService.activateByEvent(e), this.extensionService.activateByEvent("onDebug")];
      t && n.push(this.extensionService.activateByEvent(`${e}:${t}`)), await Promise.all(n);
    }
  };
Dxa = re([C(1, hn), C(2, qt), C(3, Vs), C(4, wt), C(5, Wn), C(6, Ua), C(7, nr), C(8, Tn), C(9, gc), C(10, Mc), C(11, Ed), C(12, dOe), C(13, hu)], Dxa), I(), br(), gn(), Lr(), Ct(), YE(), we(), Ui(), Ar(), Qt(), ut(), Sn(), dn(), Wi(), nt(), F3(), Xn(), tc(), pr(), Vn(), ul(), di(), $i(), mc(), L8(), QS(), Dg();
var nOm = yn.as(p2.JSONContribution);
nOm.registerSchema(QJt, Krn);
var Pxa = "debug.selectedconfigname",
  Lxa = "debug.selectedroot",
  iOm = "debug.selectedtype",
  Nxa = "debug.recentdynamicconfigurations",
  Yrn = "onDebugDynamicConfigurations",
  Oxa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this.adapterManager = e, this.contextService = t, this.configurationService = n, this.quickInputService = i, this.instantiationService = r, this.storageService = s, this.extensionService = o, this.historyService = a, this.uriIdentityService = c, this.logService = u, this.getSelectedConfig = () => Promise.resolve(void 0), this.selectedDynamic = !1, this._onDidSelectConfigurationName = this._register(new be()), this._onDidChangeConfigurationProviders = new be(), this.onDidChangeConfigurationProviders = this._onDidChangeConfigurationProviders.event, this.configProviders = [], this._register(this._onDidChangeConfigurationProviders), this.initLaunches(), this.setCompoundSchemaValues(), this.registerListeners();
      const h = this.storageService.get(Lxa, 1),
        p = this.storageService.get(iOm, 1),
        g = this.launches.find(b => b.uri.toString() === h),
        f = this.storageService.get(Pxa, 1);
      this.debugConfigurationTypeContext = yxy.bindTo(l);
      const v = p ? {
        type: p
      } : void 0;
      g && g.getConfigurationNames().length ? this.selectConfiguration(g, f, void 0, v) : this.launches.length > 0 && this.selectConfiguration(void 0, f, void 0, v);
    }
    registerDebugConfigurationProvider(e) {
      return this.configProviders.push(e), this._onDidChangeConfigurationProviders.fire(), {
        dispose: () => {
          this.unregisterDebugConfigurationProvider(e), this._onDidChangeConfigurationProviders.fire();
        }
      };
    }
    unregisterDebugConfigurationProvider(e) {
      const t = this.configProviders.indexOf(e);
      t >= 0 && this.configProviders.splice(t, 1);
    }
    hasDebugConfigurationProvider(e, t) {
      return t === void 0 && (t = Oxt.Initial), !!this.configProviders.find(i => i.provideDebugConfigurations && i.type === e && i.triggerKind === t);
    }
    async resolveConfigurationByProviders(e, t, n, i) {
      const r = async (a, c) => {
        a !== "*" && (await this.adapterManager.activateDebuggers("onDebugResolve", a));
        for (const l of this.configProviders) l.type === a && l.resolveDebugConfiguration && c && (c = await l.resolveDebugConfiguration(e, c, i));
        return c;
      };
      let s = n.type ?? t,
        o = n;
      for (let a = new Set(); o && !a.has(s);) a.add(s), o = await r(s, o), o = await r("*", o), s = o?.type ?? t;
      return o;
    }
    async resolveDebugConfigurationWithSubstitutedVariables(e, t, n, i) {
      const r = this.configProviders.filter(o => o.type === t && o.resolveDebugConfigurationWithSubstitutedVariables).concat(this.configProviders.filter(o => o.type === "*" && o.resolveDebugConfigurationWithSubstitutedVariables));
      let s = n;
      return await iUc(r.map(o => async () => {
        s && (s = await o.resolveDebugConfigurationWithSubstitutedVariables(e, s, i));
      })), s;
    }
    async provideDebugConfigurations(e, t, n) {
      return await this.adapterManager.activateDebuggers("onDebugInitialConfigurations"), (await Promise.all(this.configProviders.filter(r => r.type === t && r.triggerKind === Oxt.Initial && r.provideDebugConfigurations).map(r => r.provideDebugConfigurations(e, n)))).reduce((r, s) => r.concat(s), []);
    }
    async getDynamicProviders() {
      await this.extensionService.whenInstalledExtensionsRegistered();
      const e = this.extensionService.extensions.reduce((t, n) => {
        if (!n.activationEvents) return t;
        const i = [];
        let r = !1;
        for (const s of n.activationEvents) s === Yrn ? r = !0 : s.startsWith(`${Yrn}:`) && i.push(s.slice(Yrn.length + 1));
        if (i.length) i.forEach(s => t.add(s));else if (r) {
          const s = n.contributes?.debuggers?.[0].type;
          s && t.add(s);
        }
        return t;
      }, new Set());
      for (const t of this.configProviders) t.triggerKind === Oxt.Dynamic && e.add(t.type);
      return [...e].map(t => ({
        label: this.adapterManager.getDebuggerLabel(t),
        getProvider: async () => (await this.adapterManager.activateDebuggers(Yrn, t), this.configProviders.find(n => n.type === t && n.triggerKind === Oxt.Dynamic && n.provideDebugConfigurations)),
        type: t,
        pick: async () => {
          await this.adapterManager.activateDebuggers(Yrn, t);
          const n = new We(),
            i = new So();
          n.add(i);
          const r = n.add(this.quickInputService.createQuickPick());
          r.busy = !0, r.placeholder = k(5670, null);
          const s = new Promise(c => {
            n.add(r.onDidAccept(() => c(r.activeItems[0]))), n.add(r.onDidTriggerItemButton(async l => {
              c(void 0);
              const {
                launch: u,
                config: h
              } = l.item;
              await u.openConfigFile({
                preserveFocus: !1,
                type: h.type,
                suppressInitialConfigs: !0
              }), await u.writeConfiguration(h), await this.selectConfiguration(u, h.name), this.removeRecentDynamicConfigurations(h.name, h.type);
            })), n.add(r.onDidHide(() => c(void 0)));
          }).finally(() => i.cancel());
          let o;
          try {
            o = await this.getDynamicConfigurationsByType(t, i.token);
          } catch (c) {
            this.logService.error(c), n.dispose();
            return;
          }
          r.items = o, r.busy = !1, r.show();
          const a = await s;
          return n.dispose(), a;
        }
      }));
    }
    async getDynamicConfigurationsByType(e, t = ur.None) {
      await this.adapterManager.activateDebuggers(Yrn, e);
      const n = [],
        i = this.configProviders.find(r => r.type === e && r.triggerKind === Oxt.Dynamic && r.provideDebugConfigurations);
      return this.getLaunches().forEach(r => {
        i && n.push(i.provideDebugConfigurations(r.workspace?.uri, t).then(s => s.map(o => ({
          label: o.name,
          description: r.name,
          config: o,
          buttons: [{
            iconClass: Ft.asClassName(jSa),
            tooltip: k(5671, null)
          }],
          launch: r
        }))));
      }), (await Promise.all(n)).flat();
    }
    getAllConfigurations() {
      const e = [];
      for (const t of this.launches) for (const n of t.getConfigurationNames()) {
        const i = t.getConfiguration(n) || t.getCompound(n);
        i && e.push({
          launch: t,
          name: n,
          presentation: i.presentation
        });
      }
      return RWp(e);
    }
    removeRecentDynamicConfigurations(e, t) {
      const n = this.getRecentDynamicConfigurations().filter(i => i.name !== e || i.type !== t);
      this.storageService.store(Nxa, JSON.stringify(n), 1, 1), this.selectedConfiguration.name === e && this.selectedType === t && this.selectedDynamic ? this.selectConfiguration(void 0, void 0) : this._onDidSelectConfigurationName.fire();
    }
    getRecentDynamicConfigurations() {
      return JSON.parse(this.storageService.get(Nxa, 1, "[]"));
    }
    registerListeners() {
      this._register(It.any(this.contextService.onDidChangeWorkspaceFolders, this.contextService.onDidChangeWorkbenchState)(() => {
        this.initLaunches(), this.selectConfiguration(void 0), this.setCompoundSchemaValues();
      })), this._register(this.configurationService.onDidChangeConfiguration(async e => {
        e.affectsConfiguration("launch") && (await this.selectConfiguration(void 0), this.setCompoundSchemaValues());
      })), this._register(this.adapterManager.onDidDebuggersExtPointRead(() => {
        this.setCompoundSchemaValues();
      }));
    }
    initLaunches() {
      this.launches = this.contextService.getWorkspace().folders.map(e => this.instantiationService.createInstance(Bxa, this, this.adapterManager, e)), this.contextService.getWorkbenchState() === 3 && this.launches.push(this.instantiationService.createInstance(xxr, this, this.adapterManager)), this.launches.push(this.instantiationService.createInstance(Axr, this, this.adapterManager)), this.selectedLaunch && this.launches.indexOf(this.selectedLaunch) === -1 && this.selectConfiguration(void 0);
    }
    setCompoundSchemaValues() {
      const e = Krn.properties.compounds.items.properties.configurations,
        t = this.launches.map(i => i.getConfigurationNames(!0)).reduce((i, r) => i.concat(r), []);
      e.items.oneOf[0].enum = t, e.items.oneOf[1].properties.name.enum = t;
      const n = this.contextService.getWorkspace().folders.map(i => i.name);
      e.items.oneOf[1].properties.folder.enum = n, nOm.registerSchema(QJt, Krn);
    }
    getLaunches() {
      return this.launches;
    }
    getLaunch(e) {
      if (Ae.isUri(e)) return this.launches.find(t => t.workspace && this.uriIdentityService.extUri.isEqual(t.workspace.uri, e));
    }
    get selectedConfiguration() {
      return {
        launch: this.selectedLaunch,
        name: this.selectedName,
        getConfig: this.getSelectedConfig,
        type: this.selectedType
      };
    }
    get onDidSelectConfiguration() {
      return this._onDidSelectConfigurationName.event;
    }
    getWorkspaceLaunch() {
      if (this.contextService.getWorkbenchState() === 3) return this.launches[this.launches.length - 1];
    }
    async selectConfiguration(e, t, n, i) {
      if (typeof e > "u") {
        const l = this.historyService.getLastActiveWorkspaceRoot();
        e = this.getLaunch(l), (!e || e.getConfigurationNames().length === 0) && (e = this.launches.find(u => !!(u && u.getConfigurationNames().length)) || e || this.launches[0]);
      }
      const r = this.selectedLaunch,
        s = this.selectedName,
        o = this.selectedDynamic;
      this.selectedLaunch = e, this.selectedLaunch ? this.storageService.store(Lxa, this.selectedLaunch.uri.toString(), 1, 1) : this.storageService.remove(Lxa, 1);
      const a = e ? e.getConfigurationNames() : [];
      this.getSelectedConfig = () => {
        const l = this.selectedName ? e?.getConfiguration(this.selectedName) : void 0;
        return Promise.resolve(l || n);
      };
      let c = n?.type;
      if (t && a.indexOf(t) >= 0) this.setSelectedLaunchName(t);else if (i && i.type) {
        if (c = i.type, !n) {
          const u = (await this.getDynamicProviders()).filter(h => h.type === c);
          this.getSelectedConfig = async () => {
            const h = await Promise.all(u.map(g => g.getProvider())),
              p = h.length > 0 ? h[0] : void 0;
            if (p && e && e.workspace) {
              const g = new So(),
                v = (await p.provideDebugConfigurations(e.workspace.uri, g.token)).find(b => b.name === t);
              if (v) return v;
            }
          };
        }
        this.setSelectedLaunchName(t);
        let l = this.getRecentDynamicConfigurations();
        t && i.type && (l.unshift({
          name: t,
          type: i.type
        }), l = eg(l, u => `${u.name} : ${u.type}`), this.storageService.store(Nxa, JSON.stringify(l), 1, 1));
      } else if (!this.selectedName || a.indexOf(this.selectedName) === -1) {
        const l = a.length ? a[0] : void 0;
        this.setSelectedLaunchName(l);
      }
      !n && e && this.selectedName && (n = e.getConfiguration(this.selectedName), c = n?.type), this.selectedType = i?.type || n?.type, this.selectedDynamic = !!i, this.storageService.store(iOm, i ? this.selectedType : void 0, 1, 1), c ? this.debugConfigurationTypeContext.set(c) : this.debugConfigurationTypeContext.reset(), (this.selectedLaunch !== r || this.selectedName !== s || o !== this.selectedDynamic) && this._onDidSelectConfigurationName.fire();
    }
    setSelectedLaunchName(e) {
      this.selectedName = e, this.selectedName ? this.storageService.store(Pxa, this.selectedName, 1, 1) : this.storageService.remove(Pxa, 1);
    }
  };
Oxa = re([C(1, ei), C(2, qt), C(3, Vs), C(4, wt), C(5, _n), C(6, Ua), C(7, h0), C(8, xa), C(9, Tn), C(10, Gn)], Oxa);
var Fxa = class {
  constructor(e, t) {
    this.configurationManager = e, this.adapterManager = t;
  }
  getCompound(e) {
    const t = this.getDeduplicatedConfig();
    if (!(!t || !t.compounds)) return t.compounds.find(n => n.name === e);
  }
  getConfigurationNames(e = !1) {
    const t = this.getDeduplicatedConfig();
    if (!t || !Array.isArray(t.configurations) && !Array.isArray(t.compounds)) return [];
    {
      const n = [];
      return t.configurations && n.push(...t.configurations.filter(i => i && typeof i.name == "string")), e ? n.map(i => i.name) : (t.compounds && n.push(...t.compounds.filter(i => typeof i.name == "string" && i.configurations && i.configurations.length)), RWp(n).map(i => i.name));
    }
  }
  getConfiguration(e) {
    const t = this.getDeduplicatedConfig();
    if (!t || !t.configurations) return;
    const n = t.configurations.find(i => i && i.name === e);
    if (n) return this instanceof Axr ? {
      ...n,
      __configurationTarget: 2
    } : this instanceof xxr ? {
      ...n,
      __configurationTarget: 5
    } : {
      ...n,
      __configurationTarget: 6
    };
  }
  async getInitialConfigurationContent(e, t, n, i) {
    let r = "";
    const s = t ? {
      debugger: this.adapterManager.getEnabledDebugger(t)
    } : await this.adapterManager.guessDebugger(!0);
    if (s?.withConfig && s.debugger) r = await s.debugger.getInitialConfigurationContent([s.withConfig.config]);else if (s?.debugger) {
      const o = n ? await this.configurationManager.provideDebugConfigurations(e, s.debugger.type, i || ur.None) : [];
      r = await s.debugger.getInitialConfigurationContent(o);
    }
    return r;
  }
  get hidden() {
    return !1;
  }
  getDeduplicatedConfig() {
    const e = this.getConfig();
    if (!e) return;
    const t = e.compounds?.filter(i => !!i && typeof i.name == "string") ?? [],
      n = e.configurations?.filter(i => !!i && typeof i.name == "string") ?? [];
    return {
      version: e.version,
      compounds: rOm(t),
      configurations: rOm(n)
    };
  }
};
function rOm(e) {
  const t = new Map();
  return e.map(n => {
    const i = t.get(n.name) || 0;
    return t.set(n.name, i + 1), i === 0 ? n : {
      ...n,
      name: `${n.name} (${i})`
    };
  });
}
var Bxa = class extends Fxa {
  constructor(e, t, n, i, r, s, o) {
    super(e, t), this.workspace = n, this.fileService = i, this.textFileService = r, this.editorService = s, this.configurationService = o;
  }
  get uri() {
    return Zr(this.workspace.uri, "/.vscode/launch.json");
  }
  get name() {
    return this.workspace.name;
  }
  getConfig() {
    return this.configurationService.inspect("launch", {
      resource: this.workspace.uri
    }).workspaceFolderValue;
  }
  async openConfigFile({
    preserveFocus: e,
    type: t,
    suppressInitialConfigs: n
  }, i) {
    const r = this.uri;
    let s = !1,
      o = "";
    try {
      o = (await this.fileService.readFile(r)).value.toString();
    } catch {
      if (o = await this.getInitialConfigurationContent(this.workspace.uri, t, !n, i), !o) return {
        editor: null,
        created: !1
      };
      s = !0;
      try {
        await this.textFileService.write(r, o);
      } catch (h) {
        throw new Error(k(5672, null, h.message));
      }
    }
    const a = o.indexOf(`"${this.configurationManager.selectedConfiguration.name}"`);
    let c = 1;
    for (let h = 0; h < a; h++) o.charAt(h) === `
` && c++;
    const l = c > 1 ? {
      startLineNumber: c,
      startColumn: 4
    } : void 0;
    return {
      editor: (await this.editorService.openEditor({
        resource: r,
        options: {
          selection: l,
          preserveFocus: e,
          pinned: s,
          revealIfVisible: !0
        }
      }, f1)) ?? null,
      created: s
    };
  }
  async writeConfiguration(e) {
    const t = this.getConfig() || {};
    t.configurations = [...(t.configurations || []), e], await this.configurationService.updateValue("launch", t, {
      resource: this.workspace.uri
    }, 6);
  }
};
Bxa = re([C(3, Mi), C(4, tm), C(5, hn), C(6, qt)], Bxa);
var xxr = class extends Fxa {
  constructor(e, t, n, i, r) {
    super(e, t), this.editorService = n, this.configurationService = i, this.contextService = r;
  }
  get workspace() {}
  get uri() {
    return this.contextService.getWorkspace().configuration;
  }
  get name() {
    return k(5673, null);
  }
  getConfig() {
    return this.configurationService.inspect("launch").workspaceValue;
  }
  async openConfigFile({
    preserveFocus: e,
    type: t,
    useInitialConfigs: n
  }, i) {
    if (!!!this.getConfig()) {
      const o = await this.getInitialConfigurationContent(void 0, t, n, i);
      if (o) await this.configurationService.updateValue("launch", jk(o), 5);else return {
        editor: null,
        created: !1
      };
    }
    return {
      editor: (await this.editorService.openEditor({
        resource: this.contextService.getWorkspace().configuration,
        options: {
          preserveFocus: e
        }
      }, f1)) ?? null,
      created: !1
    };
  }
};
xxr = re([C(2, hn), C(3, qt), C(4, ei)], xxr);
var Axr = class extends Fxa {
  constructor(e, t, n, i) {
    super(e, t), this.configurationService = n, this.preferencesService = i;
  }
  get workspace() {}
  get uri() {
    return this.preferencesService.userSettingsResource;
  }
  get name() {
    return k(5674, null);
  }
  get hidden() {
    return !0;
  }
  getConfig() {
    return this.configurationService.inspect("launch").userValue;
  }
  async openConfigFile({
    preserveFocus: e,
    type: t,
    useInitialContent: n
  }) {
    return {
      editor: (await this.preferencesService.openUserSettings({
        jsonEditor: !0,
        preserveFocus: e,
        revealSetting: {
          key: "launch"
        }
      })) ?? null,
      created: !1
    };
  }
};
Axr = re([C(2, qt), C(3, sg)], Axr), I(), Fo(), Ct(), we(), mA(), qC(), Wi();
var lCk = /range=([0-9]+):([0-9]+)/,
  uCk = class extends Ee {
    constructor(e) {
      super(), this.debugService = e, this.memoryFdCounter = 0, this.fdMemory = new Map(), this.changeEmitter = this._register(new be()), this.onDidChangeCapabilities = It.None, this.onDidChangeFile = this.changeEmitter.event, this.capabilities = 1028, this._register(e.onDidEndSession(({
        session: t
      }) => {
        for (const [n, i] of this.fdMemory) i.session === t && this.close(n);
      }));
    }
    watch(e, t) {
      if (t.recursive) return en(() => {});
      const {
          session: n,
          memoryReference: i,
          offset: r
        } = this.parseUri(e),
        s = new We();
      return s.add(n.onDidChangeState(() => {
        (n.state === 3 || n.state === 0) && this.changeEmitter.fire([{
          type: 2,
          resource: e
        }]);
      })), s.add(n.onDidInvalidateMemory(o => {
        o.body.memoryReference === i && (r && (o.body.offset >= r.toOffset || o.body.offset + o.body.count < r.fromOffset) || this.changeEmitter.fire([{
          resource: e,
          type: 0
        }]));
      })), s;
    }
    stat(e) {
      const {
        readOnly: t
      } = this.parseUri(e);
      return Promise.resolve({
        type: GP.File,
        mtime: 0,
        ctime: 0,
        size: 0,
        permissions: t ? B9e.Readonly : void 0
      });
    }
    mkdir() {
      throw WP("Not allowed", xb.NoPermissions);
    }
    readdir() {
      throw WP("Not allowed", xb.NoPermissions);
    }
    delete() {
      throw WP("Not allowed", xb.NoPermissions);
    }
    rename() {
      throw WP("Not allowed", xb.NoPermissions);
    }
    open(e, t) {
      const {
          session: n,
          memoryReference: i,
          offset: r
        } = this.parseUri(e),
        s = this.memoryFdCounter++;
      let o = n.getMemory(i);
      return r && (o = new dCk(o, r)), this.fdMemory.set(s, {
        session: n,
        region: o
      }), Promise.resolve(s);
    }
    close(e) {
      return this.fdMemory.get(e)?.region.dispose(), this.fdMemory.delete(e), Promise.resolve();
    }
    async writeFile(e, t) {
      const {
        offset: n
      } = this.parseUri(e);
      if (!n) throw WP("Range must be present to read a file", xb.FileNotFound);
      const i = await this.open(e, {
        create: !1
      });
      try {
        await this.write(i, n.fromOffset, t, 0, t.length);
      } finally {
        this.close(i);
      }
    }
    async readFile(e) {
      const {
        offset: t
      } = this.parseUri(e);
      if (!t) throw WP("Range must be present to read a file", xb.FileNotFound);
      const n = new Uint8Array(t.toOffset - t.fromOffset),
        i = await this.open(e, {
          create: !1
        });
      try {
        return await this.read(i, t.fromOffset, n, 0, n.length), n;
      } finally {
        this.close(i);
      }
    }
    async read(e, t, n, i, r) {
      const s = this.fdMemory.get(e);
      if (!s) throw WP("No file with that descriptor open", xb.Unavailable);
      const o = await s.region.read(t, r);
      let a = 0;
      for (const c of o) switch (c.type) {
        case 1:
          return a;
        case 2:
          if (a > 0) return a;
          throw WP(c.error, xb.Unknown);
        case 0:
          {
            const l = Math.max(0, t - c.offset),
              u = c.data.slice(l, Math.min(c.data.byteLength, l + (r - a)));
            n.set(u.buffer, i + a), a += u.byteLength;
            break;
          }
        default:
          eN(c);
      }
      return a;
    }
    write(e, t, n, i, r) {
      const s = this.fdMemory.get(e);
      if (!s) throw WP("No file with that descriptor open", xb.Unavailable);
      return s.region.write(t, Ai.wrap(n).slice(i, i + r));
    }
    parseUri(e) {
      if (e.scheme !== Zbr) throw WP(`Cannot open file with scheme ${e.scheme}`, xb.FileNotFound);
      const t = this.debugService.getModel().getSession(e.authority);
      if (!t) throw WP("Debug session not found", xb.FileNotFound);
      let n;
      const i = lCk.exec(e.query);
      i && (n = {
        fromOffset: Number(i[1]),
        toOffset: Number(i[2])
      });
      const [, r] = e.path.split("/");
      return {
        session: t,
        offset: n,
        readOnly: !t.capabilities.supportsWriteMemoryRequest,
        sessionId: e.authority,
        memoryReference: decodeURIComponent(r)
      };
    }
  },
  dCk = class extends Ee {
    constructor(e, t) {
      super(), this.parent = e, this.range = t, this.invalidateEmitter = this._register(new be()), this.onDidInvalidate = this.invalidateEmitter.event, this.writable = e.writable, this.width = this.range.toOffset - this.range.fromOffset, this._register(e), this._register(e.onDidInvalidate(n => {
        const i = H_(n.fromOffset - t.fromOffset, 0, this.width),
          r = H_(n.toOffset - t.fromOffset, 0, this.width);
        r > i && this.invalidateEmitter.fire({
          fromOffset: i,
          toOffset: r
        });
      }));
    }
    read(e, t) {
      if (e < 0) throw new RangeError(`Invalid fromOffset: ${e}`);
      return this.parent.read(this.range.fromOffset + e, this.range.fromOffset + Math.min(t, this.width));
    }
    write(e, t) {
      return this.parent.write(this.range.fromOffset + e, t);
    }
  };
I(), Jt(), gS(), ro(), br(), gn(), Lr(), ii(), Ct(), aT(), we(), bu(), qn(), Ui(), Zp(), Ir(), Qt(), eo(), ut(), Hp(), Sn(), nt(), Xn(), tr(), Xa(), ap(), ul(), di(), jr(), Ul(), Nd(), Gx(), I(), ut(), Ct(), bu(), zo(), ii(), GS(), Qt(), lo(), we(), tr(), jc(), hi();