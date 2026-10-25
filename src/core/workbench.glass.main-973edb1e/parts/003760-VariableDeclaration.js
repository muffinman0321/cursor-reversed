var l3x = pey,
  c3x = class extends sey {
    constructor(t, e, n, i) {
      super(t.defaultProfile.settingsResource, {
        scopes: msn,
        skipUnregistered: !0
      }, n.extUri, e, i), this._onDidChangeConfiguration = this._register(new Ze()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._register(this.onDidChange(() => this.reloadConfigurationScheduler.schedule())), this.reloadConfigurationScheduler = this._register(new Wu(() => this.loadConfiguration().then(r => this._onDidChangeConfiguration.fire(r)), 50));
    }
    async initialize() {
      return this.loadConfiguration();
    }
    async loadConfiguration() {
      const t = await super.loadConfiguration(),
        e = t.getValue(k8e),
        n = Array.isArray(e) ? e : [];
      return this.parseOptions.include || n.length ? this.reparse({
        ...this.parseOptions,
        include: n
      }) : t;
    }
  },
  u3x = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.settingsResource = t, this.tasksResource = e, this.configurationParseOptions = n, this.fileService = i, this.uriIdentityService = r, this.logService = s, this._onDidChangeConfiguration = this._register(new Ze()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this.userConfiguration = this._register(new ei()), this.userConfigurationChangeDisposable = this._register(new ei()), this.userConfiguration.value = new sey(t, this.configurationParseOptions, r.extUri, this.fileService, s), this.userConfigurationChangeDisposable.value = this.userConfiguration.value.onDidChange(() => this.reloadConfigurationScheduler.schedule()), this.reloadConfigurationScheduler = this._register(new Wu(() => this.userConfiguration.value.loadConfiguration().then(o => this._onDidChangeConfiguration.fire(o)), 50));
    }
    get hasTasksLoaded() {
      return this.userConfiguration.value instanceof Vno;
    }
    async reset(t, e, n) {
      return this.settingsResource = t, this.tasksResource = e, this.configurationParseOptions = n, this.doReset();
    }
    async doReset(t) {
      const e = this.uriIdentityService.extUri.dirname(this.settingsResource),
        n = this.tasksResource ? [[B1e, this.tasksResource]] : [],
        i = new Vno(e.toString(), this.settingsResource, n, this.configurationParseOptions, this.fileService, this.uriIdentityService, this.logService),
        r = await i.loadConfiguration(t);
      return this._store.isDisposed ? (i.dispose(), r) : (this.userConfiguration.value = i, this.userConfigurationChangeDisposable.value && (this.userConfigurationChangeDisposable.value = this.userConfiguration.value.onDidChange(() => this.reloadConfigurationScheduler.schedule())), r);
    }
    async initialize() {
      return this.userConfiguration.value.loadConfiguration();
    }
    async reload(t) {
      return this.hasTasksLoaded ? this.userConfiguration.value.loadConfiguration() : this.doReset(t);
    }
    reparse(t) {
      return this.configurationParseOptions = {
        ...this.configurationParseOptions,
        ...t
      }, this.userConfiguration.value.reparse(this.configurationParseOptions);
    }
    getRestrictedSettings() {
      return this.userConfiguration.value.getRestrictedSettings();
    }
  },
  Vno = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.settingsResource = e, this.standAloneConfigurationResources = n, this.fileService = r, this.uriIdentityService = s, this.logService = o, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.allResources = [this.settingsResource, ...this.standAloneConfigurationResources.map(([, a]) => a)], this._register(bS(...this.allResources.map(a => bS(this.fileService.watch(s.extUri.dirname(a)), this.fileService.watch(a))))), this._folderSettingsModelParser = new eft(t, o), this._folderSettingsParseOptions = i, this._standAloneConfigurations = [], this._cache = WP.createEmptyModel(this.logService), this._register(sn.debounce(sn.any(sn.filter(this.fileService.onDidFilesChange, a => this.handleFileChangesEvent(a)), sn.filter(this.fileService.onDidRunOperation, a => this.handleFileOperationEvent(a))), () => {}, 100)(() => this._onDidChange.fire()));
    }
    async resolveContents(t) {
      const e = async r => Promise.all(r.map(async s => {
          try {
            return (await this.fileService.readFile(s, {
              atomic: !0
            })).value.toString();
          } catch (o) {
            this.logService.trace(`Error while resolving configuration file '${s.toString()}': ${sg(o)}`), !Ra(o) && o.fileOperationResult !== 1 && o.fileOperationResult !== 9 && o.fileOperationResult !== 11 && this.logService.error(o);
          }
          return "{}";
        })),
        [[n], i] = await Promise.all([t ? Promise.resolve([void 0]) : e([this.settingsResource]), e(this.standAloneConfigurationResources.map(([, r]) => r))]);
      return [n, i.map((r, s) => [this.standAloneConfigurationResources[s][0], r])];
    }
    async loadConfiguration(t) {
      const [e, n] = await this.resolveContents(!!t);
      this._standAloneConfigurations = [], this._folderSettingsModelParser.parse("", this._folderSettingsParseOptions), e !== void 0 && this._folderSettingsModelParser.parse(e, this._folderSettingsParseOptions);
      for (let i = 0; i < n.length; i++) {
        const r = n[i][1];
        if (r !== void 0) {
          const s = new uey(this.standAloneConfigurationResources[i][1].toString(), this.standAloneConfigurationResources[i][0], this.logService);
          s.parse(r), this._standAloneConfigurations.push(s.configurationModel);
        }
      }
      return this.consolidate(t), this._cache;
    }
    getRestrictedSettings() {
      return this._folderSettingsModelParser.restrictedConfigurations;
    }
    reparse(t) {
      const e = this._folderSettingsModelParser.configurationModel.contents;
      return this._folderSettingsParseOptions = t, this._folderSettingsModelParser.reparse(this._folderSettingsParseOptions), Jh(e, this._folderSettingsModelParser.configurationModel.contents) || this.consolidate(), this._cache;
    }
    consolidate(t) {
      this._cache = (t ?? this._folderSettingsModelParser.configurationModel).merge(...this._standAloneConfigurations);
    }
    handleFileChangesEvent(t) {
      return !!(this.allResources.some(e => t.contains(e)) || this.allResources.some(e => t.contains(this.uriIdentityService.extUri.dirname(e), 2)));
    }
    handleFileOperationEvent(t) {
      return !!((t.isOperation(0) || t.isOperation(3) || t.isOperation(1) || t.isOperation(4)) && this.allResources.some(e => this.uriIdentityService.extUri.isEqual(t.resource, e)) || t.isOperation(1) && this.allResources.some(e => this.uriIdentityService.extUri.isEqual(t.resource, this.uriIdentityService.extUri.dirname(e))));
    }
  },
  d3x = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._userConfigurationInitializationPromise = null, this._onDidChangeConfiguration = this._register(new Ze()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._onDidInitialize = this._register(new Ze()), this.onDidInitialize = this._onDidInitialize.event, this._fileService = n, this._userConfiguration = this._cachedConfiguration = new h3x(t, e, {
        scopes: ijc
      }, s), r.getEnvironment().then(async o => {
        if (o) {
          const a = this._register(new Zcu(o.settingsPath, {
            scopes: ijc
          }, this._fileService, i, s));
          this._register(a.onDidChangeConfiguration(c => this.onDidUserConfigurationChange(c))), this._userConfigurationInitializationPromise = a.initialize();
          const l = await this._userConfigurationInitializationPromise;
          this._userConfiguration = a, this.onDidUserConfigurationChange(l), this._onDidInitialize.fire(l);
        }
      });
    }
    async initialize() {
      if (this._userConfiguration instanceof Zcu) return this._userConfiguration.initialize();
      let t = await this._userConfiguration.initialize();
      return this._userConfigurationInitializationPromise && (t = await this._userConfigurationInitializationPromise, this._userConfigurationInitializationPromise = null), t;
    }
    reload() {
      return this._userConfiguration.reload();
    }
    reparse() {
      return this._userConfiguration.reparse({
        scopes: ijc
      });
    }
    getRestrictedSettings() {
      return this._userConfiguration.getRestrictedSettings();
    }
    onDidUserConfigurationChange(t) {
      this.updateCache(), this._onDidChangeConfiguration.fire(t);
    }
    async updateCache() {
      if (this._userConfiguration instanceof Zcu) {
        let t;
        try {
          t = await this._userConfiguration.resolveContent();
        } catch (e) {
          if (e.fileOperationResult !== 1) return;
        }
        await this._cachedConfiguration.updateConfiguration(t);
      }
    }
  },
  Zcu = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.configurationResource = t, this.fileService = n, this.uriIdentityService = i, this.logService = r, this._onDidChangeConfiguration = this._register(new Ze()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this.fileWatcherDisposable = this._register(new ei()), this.directoryWatcherDisposable = this._register(new ei()), this.parser = new eft(this.configurationResource.toString(), r), this.parseOptions = e, this._register(n.onDidFilesChange(s => this.handleFileChangesEvent(s))), this._register(n.onDidRunOperation(s => this.handleFileOperationEvent(s))), this.reloadConfigurationScheduler = this._register(new Wu(() => this.reload().then(s => this._onDidChangeConfiguration.fire(s)), 50)), this._register(On(() => {
        this.stopWatchingResource(), this.stopWatchingDirectory();
      }));
    }
    watchResource() {
      this.fileWatcherDisposable.value = this.fileService.watch(this.configurationResource);
    }
    stopWatchingResource() {
      this.fileWatcherDisposable.value = void 0;
    }
    watchDirectory() {
      const t = this.uriIdentityService.extUri.dirname(this.configurationResource);
      this.directoryWatcherDisposable.value = this.fileService.watch(t);
    }
    stopWatchingDirectory() {
      this.directoryWatcherDisposable.value = void 0;
    }
    async initialize() {
      const t = await this.fileService.exists(this.configurationResource);
      return this.onResourceExists(t), this.reload();
    }
    async resolveContent() {
      return (await this.fileService.readFile(this.configurationResource, {
        atomic: !0
      })).value.toString();
    }
    async reload() {
      try {
        const t = await this.resolveContent();
        return this.parser.parse(t, this.parseOptions), this.parser.configurationModel;
      } catch {
        return WP.createEmptyModel(this.logService);
      }
    }
    reparse(t) {
      return this.parseOptions = t, this.parser.reparse(this.parseOptions), this.parser.configurationModel;
    }
    getRestrictedSettings() {
      return this.parser.restrictedConfigurations;
    }
    handleFileChangesEvent(t) {
      let e = !1;
      t.contains(this.configurationResource, 1) ? (e = !0, this.onResourceExists(!0)) : t.contains(this.configurationResource, 2) ? (e = !0, this.onResourceExists(!1)) : t.contains(this.configurationResource, 0) && (e = !0), e && this.reloadConfigurationScheduler.schedule();
    }
    handleFileOperationEvent(t) {
      (t.isOperation(0) || t.isOperation(3) || t.isOperation(1) || t.isOperation(4)) && this.uriIdentityService.extUri.isEqual(t.resource, this.configurationResource) && this.reloadConfigurationScheduler.schedule();
    }
    onResourceExists(t) {
      t ? (this.stopWatchingDirectory(), this.watchResource()) : (this.stopWatchingResource(), this.watchDirectory());
    }
  },
  h3x = class {
    constructor(t, e, n, i) {
      this.configurationCache = e, this.key = {
        type: "user",
        key: t
      }, this.parser = new eft("CachedRemoteUserConfiguration", i), this.parseOptions = n, this.configurationModel = WP.createEmptyModel(i);
    }
    getConfigurationModel() {
      return this.configurationModel;
    }
    initialize() {
      return this.reload();
    }
    reparse(t) {
      return this.parseOptions = t, this.parser.reparse(this.parseOptions), this.configurationModel = this.parser.configurationModel, this.configurationModel;
    }
    getRestrictedSettings() {
      return this.parser.restrictedConfigurations;
    }
    async reload() {
      try {
        const t = await this.configurationCache.read(this.key),
          e = JSON.parse(t);
        e.content && (this.parser.parse(e.content, this.parseOptions), this.configurationModel = this.parser.configurationModel);
      } catch {}
      return this.configurationModel;
    }
    async updateConfiguration(t) {
      return t ? this.configurationCache.write(this.key, JSON.stringify({
        content: t
      })) : this.configurationCache.remove(this.key);
    }
  },
  p3x = class extends at {
    constructor(t, e, n, i) {
      super(), this.configurationCache = t, this.fileService = e, this.uriIdentityService = n, this.logService = i, this._workspaceConfigurationDisposables = this._register(new Pt()), this._workspaceIdentifier = null, this._isWorkspaceTrusted = !1, this._onDidUpdateConfiguration = this._register(new Ze()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this._initialized = !1, this.fileService = e, this._workspaceConfiguration = this._cachedConfiguration = new m3x(t, i);
    }
    get initialized() {
      return this._initialized;
    }
    async initialize(t, e) {
      this._workspaceIdentifier = t, this._isWorkspaceTrusted = e, this._initialized || (this.configurationCache.needsCaching(this._workspaceIdentifier.configPath) ? (this._workspaceConfiguration = this._cachedConfiguration, this.waitAndInitialize(this._workspaceIdentifier)) : this.doInitialize(new Kno(this.fileService, this.uriIdentityService, this.logService))), await this.reload();
    }
    async reload() {
      this._workspaceIdentifier && (await this._workspaceConfiguration.load(this._workspaceIdentifier, {
        scopes: tVi,
        skipRestricted: this.isUntrusted()
      }));
    }
    getFolders() {
      return this._workspaceConfiguration.getFolders();
    }
    setFolders(t, e) {
      return this._workspaceIdentifier ? e.write(this._workspaceIdentifier.configPath, [{
        path: ["folders"],
        value: t
      }], !0).then(() => this.reload()) : Promise.resolve();
    }
    isTransient() {
      return this._workspaceConfiguration.isTransient();
    }
    getConfiguration() {
      return this._workspaceConfiguration.getWorkspaceSettings();
    }
    updateWorkspaceTrust(t) {
      return this._isWorkspaceTrusted = t, this.reparseWorkspaceSettings();
    }
    reparseWorkspaceSettings() {
      return this._workspaceConfiguration.reparseWorkspaceSettings({
        scopes: tVi,
        skipRestricted: this.isUntrusted()
      }), this.getConfiguration();
    }
    getRestrictedSettings() {
      return this._workspaceConfiguration.getRestrictedSettings();
    }
    async waitAndInitialize(t) {
      if (await u_d(t.configPath, this.fileService), !(this._workspaceConfiguration instanceof Kno)) {
        const e = this._register(new Kno(this.fileService, this.uriIdentityService, this.logService));
        await e.load(t, {
          scopes: tVi,
          skipRestricted: this.isUntrusted()
        }), this.doInitialize(e), this.onDidWorkspaceConfigurationChange(!1, !0);
      }
    }
    doInitialize(t) {
      this._workspaceConfigurationDisposables.clear(), this._workspaceConfiguration = this._workspaceConfigurationDisposables.add(t), this._workspaceConfigurationDisposables.add(this._workspaceConfiguration.onDidChange(e => this.onDidWorkspaceConfigurationChange(!0, !1))), this._initialized = !0;
    }
    isUntrusted() {
      return !this._isWorkspaceTrusted;
    }
    async onDidWorkspaceConfigurationChange(t, e) {
      t && (await this.reload()), this.updateCache(), this._onDidUpdateConfiguration.fire(e);
    }
    async updateCache() {
      if (this._workspaceIdentifier && this.configurationCache.needsCaching(this._workspaceIdentifier.configPath) && this._workspaceConfiguration instanceof Kno) {
        const t = await this._workspaceConfiguration.resolveContent(this._workspaceIdentifier);
        await this._cachedConfiguration.updateWorkspace(this._workspaceIdentifier, t);
      }
    }
  },
  Kno = class extends at {
    constructor(t, e, n) {
      super(), this.fileService = t, this.logService = n, this._workspaceIdentifier = null, this.workspaceConfigWatcher = this._register(new ei()), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.workspaceConfigurationModelParser = new zno("", n), this.workspaceSettings = WP.createEmptyModel(n), this._register(sn.any(sn.filter(this.fileService.onDidFilesChange, i => !!this._workspaceIdentifier && i.contains(this._workspaceIdentifier.configPath)), sn.filter(this.fileService.onDidRunOperation, i => !!this._workspaceIdentifier && (i.isOperation(0) || i.isOperation(3) || i.isOperation(1) || i.isOperation(4)) && e.extUri.isEqual(i.resource, this._workspaceIdentifier.configPath)))(() => this.reloadConfigurationScheduler.schedule())), this.reloadConfigurationScheduler = this._register(new Wu(() => this._onDidChange.fire(), 50)), this.workspaceConfigWatcher.value = this.watchWorkspaceConfigurationFile();
    }
    get workspaceIdentifier() {
      return this._workspaceIdentifier;
    }
    async resolveContent(t) {
      return (await this.fileService.readFile(t.configPath, {
        atomic: !0
      })).value.toString();
    }
    async load(t, e) {
      (!this._workspaceIdentifier || this._workspaceIdentifier.id !== t.id) && (this._workspaceIdentifier = t, this.workspaceConfigurationModelParser = new zno(this._workspaceIdentifier.id, this.logService), this.workspaceConfigWatcher.value = this.watchWorkspaceConfigurationFile());
      let n = "";
      try {
        n = await this.resolveContent(this._workspaceIdentifier);
      } catch (i) {
        (await this.fileService.exists(this._workspaceIdentifier.configPath)) && this.logService.error(i);
      }
      this.workspaceConfigurationModelParser.parse(n, e), this.consolidate();
    }
    getConfigurationModel() {
      return this.workspaceConfigurationModelParser.configurationModel;
    }
    getFolders() {
      return this.workspaceConfigurationModelParser.folders;
    }
    isTransient() {
      return this.workspaceConfigurationModelParser.transient;
    }
    getWorkspaceSettings() {
      return this.workspaceSettings;
    }
    reparseWorkspaceSettings(t) {
      return this.workspaceConfigurationModelParser.reparseWorkspaceSettings(t), this.consolidate(), this.getWorkspaceSettings();
    }
    getRestrictedSettings() {
      return this.workspaceConfigurationModelParser.getRestrictedWorkspaceSettings();
    }
    consolidate() {
      this.workspaceSettings = this.workspaceConfigurationModelParser.settingsModel.merge(this.workspaceConfigurationModelParser.launchModel, this.workspaceConfigurationModelParser.tasksModel);
    }
    watchWorkspaceConfigurationFile() {
      return this._workspaceIdentifier ? this.fileService.watch(this._workspaceIdentifier.configPath) : at.None;
    }
  },
  m3x = class {
    constructor(t, e) {
      this.configurationCache = t, this.logService = e, this.onDidChange = sn.None, this.workspaceConfigurationModelParser = new zno("", e), this.workspaceSettings = WP.createEmptyModel(e);
    }
    async load(t, e) {
      try {
        const n = this.getKey(t),
          i = await this.configurationCache.read(n),
          r = JSON.parse(i);
        r.content && (this.workspaceConfigurationModelParser = new zno(n.key, this.logService), this.workspaceConfigurationModelParser.parse(r.content, e), this.consolidate());
      } catch {}
    }
    get workspaceIdentifier() {
      return null;
    }
    getConfigurationModel() {
      return this.workspaceConfigurationModelParser.configurationModel;
    }
    getFolders() {
      return this.workspaceConfigurationModelParser.folders;
    }
    isTransient() {
      return this.workspaceConfigurationModelParser.transient;
    }
    getWorkspaceSettings() {
      return this.workspaceSettings;
    }
    reparseWorkspaceSettings(t) {
      return this.workspaceConfigurationModelParser.reparseWorkspaceSettings(t), this.consolidate(), this.getWorkspaceSettings();
    }
    getRestrictedSettings() {
      return this.workspaceConfigurationModelParser.getRestrictedWorkspaceSettings();
    }
    consolidate() {
      this.workspaceSettings = this.workspaceConfigurationModelParser.settingsModel.merge(this.workspaceConfigurationModelParser.launchModel, this.workspaceConfigurationModelParser.tasksModel);
    }
    async updateWorkspace(t, e) {
      try {
        const n = this.getKey(t);
        e ? await this.configurationCache.write(n, JSON.stringify({
          content: e
        })) : await this.configurationCache.remove(n);
      } catch {}
    }
    getKey(t) {
      return {
        type: "workspaces",
        key: t.id
      };
    }
  },
  f3x = class {
    constructor(t, e, n, i, r) {
      this.configurationCache = i, this.logService = r, this.onDidChange = sn.None, this.key = {
        type: "folder",
        key: sR(js(t, e).toString()).toString(16)
      }, this._folderSettingsModelParser = new eft("CachedFolderConfiguration", r), this._folderSettingsParseOptions = n, this._standAloneConfigurations = [], this.configurationModel = WP.createEmptyModel(r);
    }
    async loadConfiguration() {
      try {
        const t = await this.configurationCache.read(this.key),
          {
            content: e
          } = JSON.parse(t.toString());
        if (e) for (const n of Object.keys(e)) if (n === jKs) this._folderSettingsModelParser.parse(e[n], this._folderSettingsParseOptions);else {
          const i = new uey(n, n, this.logService);
          i.parse(e[n]), this._standAloneConfigurations.push(i.configurationModel);
        }
        this.consolidate();
      } catch {}
      return this.configurationModel;
    }
    async updateConfiguration(t, e) {
      const n = {};
      t && (n[jKs] = t), e.forEach(([i, r]) => {
        r && (n[i] = r);
      }), Object.keys(n).length ? await this.configurationCache.write(this.key, JSON.stringify({
        content: n
      })) : await this.configurationCache.remove(this.key);
    }
    getRestrictedSettings() {
      return this._folderSettingsModelParser.restrictedConfigurations;
    }
    reparse(t) {
      return this._folderSettingsParseOptions = t, this._folderSettingsModelParser.reparse(this._folderSettingsParseOptions), this.consolidate(), this.configurationModel;
    }
    consolidate() {
      this.configurationModel = this._folderSettingsModelParser.configurationModel.merge(...this._standAloneConfigurations);
    }
    getUnsupportedKeys() {
      return [];
    }
  },
  g3x = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this.workspaceFolder = e, this.workbenchState = i, this.workspaceTrusted = r, this.configurationCache = l, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.scopes = this.workbenchState === 3 ? rjc : tVi, this.configurationFolder = o.extUri.joinPath(e.uri, n), this.cachedFolderConfiguration = new f3x(e.uri, n, {
        scopes: this.scopes,
        skipRestricted: this.isUntrusted()
      }, l, a), t && this.configurationCache.needsCaching(e.uri) ? (this.folderConfiguration = this.cachedFolderConfiguration, u_d(e.uri, s).then(() => {
        this.folderConfiguration = this._register(this.createFileServiceBasedConfiguration(s, o, a)), this._register(this.folderConfiguration.onDidChange(c => this.onDidFolderConfigurationChange())), this.onDidFolderConfigurationChange();
      })) : (this.folderConfiguration = this._register(this.createFileServiceBasedConfiguration(s, o, a)), this._register(this.folderConfiguration.onDidChange(c => this.onDidFolderConfigurationChange())));
    }
    loadConfiguration() {
      return this.folderConfiguration.loadConfiguration();
    }
    updateWorkspaceTrust(t) {
      return this.workspaceTrusted = t, this.reparse();
    }
    reparse() {
      const t = this.folderConfiguration.reparse({
        scopes: this.scopes,
        skipRestricted: this.isUntrusted()
      });
      return this.updateCache(), t;
    }
    getRestrictedSettings() {
      return this.folderConfiguration.getRestrictedSettings();
    }
    isUntrusted() {
      return !this.workspaceTrusted;
    }
    onDidFolderConfigurationChange() {
      this.updateCache(), this._onDidChange.fire();
    }
    createFileServiceBasedConfiguration(t, e, n) {
      const i = e.extUri.joinPath(this.configurationFolder, `${jKs}.json`),
        r = [B1e, C3t, aQe].map(s => [s, e.extUri.joinPath(this.configurationFolder, `${s}.json`)]);
      return new Vno(this.configurationFolder.toString(), i, r, {
        scopes: this.scopes,
        skipRestricted: this.isUntrusted()
      }, t, e, n);
    }
    async updateCache() {
      if (this.configurationCache.needsCaching(this.configurationFolder) && this.folderConfiguration instanceof Vno) {
        const [t, e] = await this.folderConfiguration.resolveContents();
        this.cachedFolderConfiguration.updateConfiguration(t, e);
      }
    }
    addRelated(t) {
      this._register(t);
    }
  };
uP(), ao(), sa(), jp(), nT(), qx(), ho(), id(), Eo(), Lt(), mMe(), Gl(), Rr(), r5(), Ns(), qn(), Ri(), mY();
function mey(t, e) {
  return t.isDefault || t.useDefaultFlags?.settings ? e ? YWE : void 0 : e ? Ukb : KWE;
}
var Jcu = class extends g_d {
  constructor() {
    super(...arguments), this.initialized = !1;
  }
};
function v3x(t) {
  if (!La || !t || t.indexOf("%") === -1) return t;
  const e = dD || {},
    n = {};
  for (const [i, r] of Object.entries(e)) n[i.toLowerCase()] = typeof r == "string" ? r : r == null ? "" : String(r);
  return t.replace(/%([A-Za-z0-9_]+)%/g, (i, r) => {
    const s = r.toLowerCase();
    return Object.prototype.hasOwnProperty.call(n, s) ? n[s] : i;
  });
}
function fey(t) {
  return /^[A-Za-z]:[\\/]/.test(t);
}
function _3x(t) {
  return t.startsWith("\\\\");
}
function b3x(t) {
  return fey(t) ? `/${t.replaceAll("\\", "/")}` : t.startsWith("\\") ? t.replaceAll("\\", "/") : t;
}