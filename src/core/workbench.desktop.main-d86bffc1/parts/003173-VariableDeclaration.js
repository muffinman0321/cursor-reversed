var VYk = L$m,
  qYk = class extends E$m {
    constructor(e, t, n, i) {
      super(e.defaultProfile.settingsResource, {
        scopes: NIe,
        skipUnregistered: !0
      }, n.extUri, t, i), this._onDidChangeConfiguration = this._register(new be()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._register(this.onDidChange(() => this.reloadConfigurationScheduler.schedule())), this.reloadConfigurationScheduler = this._register(new sc(() => this.loadConfiguration().then(r => this._onDidChangeConfiguration.fire(r)), 50));
    }
    async initialize() {
      return this.loadConfiguration();
    }
    async loadConfiguration() {
      const e = await super.loadConfiguration(),
        t = e.getValue(Gz),
        n = Array.isArray(t) ? t : [];
      return this.parseOptions.include || n.length ? this.reparse({
        ...this.parseOptions,
        include: n
      }) : e;
    }
  },
  zYk = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.settingsResource = e, this.tasksResource = t, this.configurationParseOptions = n, this.fileService = i, this.uriIdentityService = r, this.logService = s, this._onDidChangeConfiguration = this._register(new be()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this.userConfiguration = this._register(new on()), this.userConfigurationChangeDisposable = this._register(new on()), this.userConfiguration.value = new E$m(e, this.configurationParseOptions, r.extUri, this.fileService, s), this.userConfigurationChangeDisposable.value = this.userConfiguration.value.onDidChange(() => this.reloadConfigurationScheduler.schedule()), this.reloadConfigurationScheduler = this._register(new sc(() => this.userConfiguration.value.loadConfiguration().then(o => this._onDidChangeConfiguration.fire(o)), 50));
    }
    get hasTasksLoaded() {
      return this.userConfiguration.value instanceof SMr;
    }
    async reset(e, t, n) {
      return this.settingsResource = e, this.tasksResource = t, this.configurationParseOptions = n, this.doReset();
    }
    async doReset(e) {
      const t = this.uriIdentityService.extUri.dirname(this.settingsResource),
        n = this.tasksResource ? [[Qae, this.tasksResource]] : [],
        i = new SMr(t.toString(), this.settingsResource, n, this.configurationParseOptions, this.fileService, this.uriIdentityService, this.logService),
        r = await i.loadConfiguration(e);
      return this._store.isDisposed ? (i.dispose(), r) : (this.userConfiguration.value = i, this.userConfigurationChangeDisposable.value && (this.userConfigurationChangeDisposable.value = this.userConfiguration.value.onDidChange(() => this.reloadConfigurationScheduler.schedule())), r);
    }
    async initialize() {
      return this.userConfiguration.value.loadConfiguration();
    }
    async reload(e) {
      return this.hasTasksLoaded ? this.userConfiguration.value.loadConfiguration() : this.doReset(e);
    }
    reparse(e) {
      return this.configurationParseOptions = {
        ...this.configurationParseOptions,
        ...e
      }, this.userConfiguration.value.reparse(this.configurationParseOptions);
    }
    getRestrictedSettings() {
      return this.userConfiguration.value.getRestrictedSettings();
    }
  },
  SMr = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.settingsResource = t, this.standAloneConfigurationResources = n, this.fileService = r, this.uriIdentityService = s, this.logService = o, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.allResources = [this.settingsResource, ...this.standAloneConfigurationResources.map(([, a]) => a)], this._register(T_(...this.allResources.map(a => T_(this.fileService.watch(s.extUri.dirname(a)), this.fileService.watch(a))))), this._folderSettingsModelParser = new Yje(e, o), this._folderSettingsParseOptions = i, this._standAloneConfigurations = [], this._cache = QI.createEmptyModel(this.logService), this._register(It.debounce(It.any(It.filter(this.fileService.onDidFilesChange, a => this.handleFileChangesEvent(a)), It.filter(this.fileService.onDidRunOperation, a => this.handleFileOperationEvent(a))), () => {}, 100)(() => this._onDidChange.fire()));
    }
    async resolveContents(e) {
      const t = async r => Promise.all(r.map(async s => {
          try {
            return (await this.fileService.readFile(s, {
              atomic: !0
            })).value.toString();
          } catch (o) {
            this.logService.trace(`Error while resolving configuration file '${s.toString()}': ${Wm(o)}`), !Ia(o) && o.fileOperationResult !== 1 && o.fileOperationResult !== 9 && o.fileOperationResult !== 11 && this.logService.error(o);
          }
          return "{}";
        })),
        [[n], i] = await Promise.all([e ? Promise.resolve([void 0]) : t([this.settingsResource]), t(this.standAloneConfigurationResources.map(([, r]) => r))]);
      return [n, i.map((r, s) => [this.standAloneConfigurationResources[s][0], r])];
    }
    async loadConfiguration(e) {
      const [t, n] = await this.resolveContents(!!e);
      this._standAloneConfigurations = [], this._folderSettingsModelParser.parse("", this._folderSettingsParseOptions), t !== void 0 && this._folderSettingsModelParser.parse(t, this._folderSettingsParseOptions);
      for (let i = 0; i < n.length; i++) {
        const r = n[i][1];
        if (r !== void 0) {
          const s = new M$m(this.standAloneConfigurationResources[i][1].toString(), this.standAloneConfigurationResources[i][0], this.logService);
          s.parse(r), this._standAloneConfigurations.push(s.configurationModel);
        }
      }
      return this.consolidate(e), this._cache;
    }
    getRestrictedSettings() {
      return this._folderSettingsModelParser.restrictedConfigurations;
    }
    reparse(e) {
      const t = this._folderSettingsModelParser.configurationModel.contents;
      return this._folderSettingsParseOptions = e, this._folderSettingsModelParser.reparse(this._folderSettingsParseOptions), Wd(t, this._folderSettingsModelParser.configurationModel.contents) || this.consolidate(), this._cache;
    }
    consolidate(e) {
      this._cache = (e ?? this._folderSettingsModelParser.configurationModel).merge(...this._standAloneConfigurations);
    }
    handleFileChangesEvent(e) {
      return !!(this.allResources.some(t => e.contains(t)) || this.allResources.some(t => e.contains(this.uriIdentityService.extUri.dirname(t), 2)));
    }
    handleFileOperationEvent(e) {
      return !!((e.isOperation(0) || e.isOperation(3) || e.isOperation(1) || e.isOperation(4)) && this.allResources.some(t => this.uriIdentityService.extUri.isEqual(e.resource, t)) || e.isOperation(1) && this.allResources.some(t => this.uriIdentityService.extUri.isEqual(e.resource, this.uriIdentityService.extUri.dirname(t))));
    }
  },
  KYk = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._userConfigurationInitializationPromise = null, this._onDidChangeConfiguration = this._register(new be()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._onDidInitialize = this._register(new be()), this.onDidInitialize = this._onDidInitialize.event, this._fileService = n, this._userConfiguration = this._cachedConfiguration = new YYk(e, t, {
        scopes: Fyr
      }, s), r.getEnvironment().then(async o => {
        if (o) {
          const a = this._register(new xFa(o.settingsPath, {
            scopes: Fyr
          }, this._fileService, i, s));
          this._register(a.onDidChangeConfiguration(l => this.onDidUserConfigurationChange(l))), this._userConfigurationInitializationPromise = a.initialize();
          const c = await this._userConfigurationInitializationPromise;
          this._userConfiguration = a, this.onDidUserConfigurationChange(c), this._onDidInitialize.fire(c);
        }
      });
    }
    async initialize() {
      if (this._userConfiguration instanceof xFa) return this._userConfiguration.initialize();
      let e = await this._userConfiguration.initialize();
      return this._userConfigurationInitializationPromise && (e = await this._userConfigurationInitializationPromise, this._userConfigurationInitializationPromise = null), e;
    }
    reload() {
      return this._userConfiguration.reload();
    }
    reparse() {
      return this._userConfiguration.reparse({
        scopes: Fyr
      });
    }
    getRestrictedSettings() {
      return this._userConfiguration.getRestrictedSettings();
    }
    onDidUserConfigurationChange(e) {
      this.updateCache(), this._onDidChangeConfiguration.fire(e);
    }
    async updateCache() {
      if (this._userConfiguration instanceof xFa) {
        let e;
        try {
          e = await this._userConfiguration.resolveContent();
        } catch (t) {
          if (t.fileOperationResult !== 1) return;
        }
        await this._cachedConfiguration.updateConfiguration(e);
      }
    }
  },
  xFa = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.configurationResource = e, this.fileService = n, this.uriIdentityService = i, this.logService = r, this._onDidChangeConfiguration = this._register(new be()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this.fileWatcherDisposable = this._register(new on()), this.directoryWatcherDisposable = this._register(new on()), this.parser = new Yje(this.configurationResource.toString(), r), this.parseOptions = t, this._register(n.onDidFilesChange(s => this.handleFileChangesEvent(s))), this._register(n.onDidRunOperation(s => this.handleFileOperationEvent(s))), this.reloadConfigurationScheduler = this._register(new sc(() => this.reload().then(s => this._onDidChangeConfiguration.fire(s)), 50)), this._register(en(() => {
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
      const e = this.uriIdentityService.extUri.dirname(this.configurationResource);
      this.directoryWatcherDisposable.value = this.fileService.watch(e);
    }
    stopWatchingDirectory() {
      this.directoryWatcherDisposable.value = void 0;
    }
    async initialize() {
      const e = await this.fileService.exists(this.configurationResource);
      return this.onResourceExists(e), this.reload();
    }
    async resolveContent() {
      return (await this.fileService.readFile(this.configurationResource, {
        atomic: !0
      })).value.toString();
    }
    async reload() {
      try {
        const e = await this.resolveContent();
        return this.parser.parse(e, this.parseOptions), this.parser.configurationModel;
      } catch {
        return QI.createEmptyModel(this.logService);
      }
    }
    reparse(e) {
      return this.parseOptions = e, this.parser.reparse(this.parseOptions), this.parser.configurationModel;
    }
    getRestrictedSettings() {
      return this.parser.restrictedConfigurations;
    }
    handleFileChangesEvent(e) {
      let t = !1;
      e.contains(this.configurationResource, 1) ? (t = !0, this.onResourceExists(!0)) : e.contains(this.configurationResource, 2) ? (t = !0, this.onResourceExists(!1)) : e.contains(this.configurationResource, 0) && (t = !0), t && this.reloadConfigurationScheduler.schedule();
    }
    handleFileOperationEvent(e) {
      (e.isOperation(0) || e.isOperation(3) || e.isOperation(1) || e.isOperation(4)) && this.uriIdentityService.extUri.isEqual(e.resource, this.configurationResource) && this.reloadConfigurationScheduler.schedule();
    }
    onResourceExists(e) {
      e ? (this.stopWatchingDirectory(), this.watchResource()) : (this.stopWatchingResource(), this.watchDirectory());
    }
  },
  YYk = class {
    constructor(e, t, n, i) {
      this.configurationCache = t, this.key = {
        type: "user",
        key: e
      }, this.parser = new Yje("CachedRemoteUserConfiguration", i), this.parseOptions = n, this.configurationModel = QI.createEmptyModel(i);
    }
    getConfigurationModel() {
      return this.configurationModel;
    }
    initialize() {
      return this.reload();
    }
    reparse(e) {
      return this.parseOptions = e, this.parser.reparse(this.parseOptions), this.configurationModel = this.parser.configurationModel, this.configurationModel;
    }
    getRestrictedSettings() {
      return this.parser.restrictedConfigurations;
    }
    async reload() {
      try {
        const e = await this.configurationCache.read(this.key),
          t = JSON.parse(e);
        t.content && (this.parser.parse(t.content, this.parseOptions), this.configurationModel = this.parser.configurationModel);
      } catch {}
      return this.configurationModel;
    }
    async updateConfiguration(e) {
      return e ? this.configurationCache.write(this.key, JSON.stringify({
        content: e
      })) : this.configurationCache.remove(this.key);
    }
  },
  XYk = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.configurationCache = e, this.fileService = t, this.uriIdentityService = n, this.logService = i, this._workspaceConfigurationDisposables = this._register(new We()), this._workspaceIdentifier = null, this._isWorkspaceTrusted = !1, this._onDidUpdateConfiguration = this._register(new be()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this._initialized = !1, this.fileService = t, this._workspaceConfiguration = this._cachedConfiguration = new ZYk(e, i);
    }
    get initialized() {
      return this._initialized;
    }
    async initialize(e, t) {
      this._workspaceIdentifier = e, this._isWorkspaceTrusted = t, this._initialized || (this.configurationCache.needsCaching(this._workspaceIdentifier.configPath) ? (this._workspaceConfiguration = this._cachedConfiguration, this.waitAndInitialize(this._workspaceIdentifier)) : this.doInitialize(new kMr(this.fileService, this.uriIdentityService, this.logService))), await this.reload();
    }
    async reload() {
      this._workspaceIdentifier && (await this._workspaceConfiguration.load(this._workspaceIdentifier, {
        scopes: JJt,
        skipRestricted: this.isUntrusted()
      }));
    }
    getFolders() {
      return this._workspaceConfiguration.getFolders();
    }
    setFolders(e, t) {
      return this._workspaceIdentifier ? t.write(this._workspaceIdentifier.configPath, [{
        path: ["folders"],
        value: e
      }], !0).then(() => this.reload()) : Promise.resolve();
    }
    isTransient() {
      return this._workspaceConfiguration.isTransient();
    }
    getConfiguration() {
      return this._workspaceConfiguration.getWorkspaceSettings();
    }
    updateWorkspaceTrust(e) {
      return this._isWorkspaceTrusted = e, this.reparseWorkspaceSettings();
    }
    reparseWorkspaceSettings() {
      return this._workspaceConfiguration.reparseWorkspaceSettings({
        scopes: JJt,
        skipRestricted: this.isUntrusted()
      }), this.getConfiguration();
    }
    getRestrictedSettings() {
      return this._workspaceConfiguration.getRestrictedSettings();
    }
    async waitAndInitialize(e) {
      if (await Mjc(e.configPath, this.fileService), !(this._workspaceConfiguration instanceof kMr)) {
        const t = this._register(new kMr(this.fileService, this.uriIdentityService, this.logService));
        await t.load(e, {
          scopes: JJt,
          skipRestricted: this.isUntrusted()
        }), this.doInitialize(t), this.onDidWorkspaceConfigurationChange(!1, !0);
      }
    }
    doInitialize(e) {
      this._workspaceConfigurationDisposables.clear(), this._workspaceConfiguration = this._workspaceConfigurationDisposables.add(e), this._workspaceConfigurationDisposables.add(this._workspaceConfiguration.onDidChange(t => this.onDidWorkspaceConfigurationChange(!0, !1))), this._initialized = !0;
    }
    isUntrusted() {
      return !this._isWorkspaceTrusted;
    }
    async onDidWorkspaceConfigurationChange(e, t) {
      e && (await this.reload()), this.updateCache(), this._onDidUpdateConfiguration.fire(t);
    }
    async updateCache() {
      if (this._workspaceIdentifier && this.configurationCache.needsCaching(this._workspaceIdentifier.configPath) && this._workspaceConfiguration instanceof kMr) {
        const e = await this._workspaceConfiguration.resolveContent(this._workspaceIdentifier);
        await this._cachedConfiguration.updateWorkspace(this._workspaceIdentifier, e);
      }
    }
  },
  kMr = class extends Ee {
    constructor(e, t, n) {
      super(), this.fileService = e, this.logService = n, this._workspaceIdentifier = null, this.workspaceConfigWatcher = this._register(new on()), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.workspaceConfigurationModelParser = new yMr("", n), this.workspaceSettings = QI.createEmptyModel(n), this._register(It.any(It.filter(this.fileService.onDidFilesChange, i => !!this._workspaceIdentifier && i.contains(this._workspaceIdentifier.configPath)), It.filter(this.fileService.onDidRunOperation, i => !!this._workspaceIdentifier && (i.isOperation(0) || i.isOperation(3) || i.isOperation(1) || i.isOperation(4)) && t.extUri.isEqual(i.resource, this._workspaceIdentifier.configPath)))(() => this.reloadConfigurationScheduler.schedule())), this.reloadConfigurationScheduler = this._register(new sc(() => this._onDidChange.fire(), 50)), this.workspaceConfigWatcher.value = this.watchWorkspaceConfigurationFile();
    }
    get workspaceIdentifier() {
      return this._workspaceIdentifier;
    }
    async resolveContent(e) {
      return (await this.fileService.readFile(e.configPath, {
        atomic: !0
      })).value.toString();
    }
    async load(e, t) {
      (!this._workspaceIdentifier || this._workspaceIdentifier.id !== e.id) && (this._workspaceIdentifier = e, this.workspaceConfigurationModelParser = new yMr(this._workspaceIdentifier.id, this.logService), this.workspaceConfigWatcher.value = this.watchWorkspaceConfigurationFile());
      let n = "";
      try {
        n = await this.resolveContent(this._workspaceIdentifier);
      } catch (i) {
        (await this.fileService.exists(this._workspaceIdentifier.configPath)) && this.logService.error(i);
      }
      this.workspaceConfigurationModelParser.parse(n, t), this.consolidate();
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
    reparseWorkspaceSettings(e) {
      return this.workspaceConfigurationModelParser.reparseWorkspaceSettings(e), this.consolidate(), this.getWorkspaceSettings();
    }
    getRestrictedSettings() {
      return this.workspaceConfigurationModelParser.getRestrictedWorkspaceSettings();
    }
    consolidate() {
      this.workspaceSettings = this.workspaceConfigurationModelParser.settingsModel.merge(this.workspaceConfigurationModelParser.launchModel, this.workspaceConfigurationModelParser.tasksModel);
    }
    watchWorkspaceConfigurationFile() {
      return this._workspaceIdentifier ? this.fileService.watch(this._workspaceIdentifier.configPath) : Ee.None;
    }
  },
  ZYk = class {
    constructor(e, t) {
      this.configurationCache = e, this.logService = t, this.onDidChange = It.None, this.workspaceConfigurationModelParser = new yMr("", t), this.workspaceSettings = QI.createEmptyModel(t);
    }
    async load(e, t) {
      try {
        const n = this.getKey(e),
          i = await this.configurationCache.read(n),
          r = JSON.parse(i);
        r.content && (this.workspaceConfigurationModelParser = new yMr(n.key, this.logService), this.workspaceConfigurationModelParser.parse(r.content, t), this.consolidate());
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
    reparseWorkspaceSettings(e) {
      return this.workspaceConfigurationModelParser.reparseWorkspaceSettings(e), this.consolidate(), this.getWorkspaceSettings();
    }
    getRestrictedSettings() {
      return this.workspaceConfigurationModelParser.getRestrictedWorkspaceSettings();
    }
    consolidate() {
      this.workspaceSettings = this.workspaceConfigurationModelParser.settingsModel.merge(this.workspaceConfigurationModelParser.launchModel, this.workspaceConfigurationModelParser.tasksModel);
    }
    async updateWorkspace(e, t) {
      try {
        const n = this.getKey(e);
        t ? await this.configurationCache.write(n, JSON.stringify({
          content: t
        })) : await this.configurationCache.remove(n);
      } catch {}
    }
    getKey(e) {
      return {
        type: "workspaces",
        key: e.id
      };
    }
  },
  QYk = class {
    constructor(e, t, n, i, r) {
      this.configurationCache = i, this.logService = r, this.onDidChange = It.None, this.key = {
        type: "folder",
        key: vC(Zr(e, t).toString()).toString(16)
      }, this._folderSettingsModelParser = new Yje("CachedFolderConfiguration", r), this._folderSettingsParseOptions = n, this._standAloneConfigurations = [], this.configurationModel = QI.createEmptyModel(r);
    }
    async loadConfiguration() {
      try {
        const e = await this.configurationCache.read(this.key),
          {
            content: t
          } = JSON.parse(e.toString());
        if (t) for (const n of Object.keys(t)) if (n === Oyr) this._folderSettingsModelParser.parse(t[n], this._folderSettingsParseOptions);else {
          const i = new M$m(n, n, this.logService);
          i.parse(t[n]), this._standAloneConfigurations.push(i.configurationModel);
        }
        this.consolidate();
      } catch {}
      return this.configurationModel;
    }
    async updateConfiguration(e, t) {
      const n = {};
      e && (n[Oyr] = e), t.forEach(([i, r]) => {
        r && (n[i] = r);
      }), Object.keys(n).length ? await this.configurationCache.write(this.key, JSON.stringify({
        content: n
      })) : await this.configurationCache.remove(this.key);
    }
    getRestrictedSettings() {
      return this._folderSettingsModelParser.restrictedConfigurations;
    }
    reparse(e) {
      return this._folderSettingsParseOptions = e, this._folderSettingsModelParser.reparse(this._folderSettingsParseOptions), this.consolidate(), this.configurationModel;
    }
    consolidate() {
      this.configurationModel = this._folderSettingsModelParser.configurationModel.merge(...this._standAloneConfigurations);
    }
    getUnsupportedKeys() {
      return [];
    }
  },
  JYk = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this.workspaceFolder = t, this.workbenchState = i, this.workspaceTrusted = r, this.configurationCache = c, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.scopes = this.workbenchState === 3 ? Byr : JJt, this.configurationFolder = o.extUri.joinPath(t.uri, n), this.cachedFolderConfiguration = new QYk(t.uri, n, {
        scopes: this.scopes,
        skipRestricted: this.isUntrusted()
      }, c, a), e && this.configurationCache.needsCaching(t.uri) ? (this.folderConfiguration = this.cachedFolderConfiguration, Mjc(t.uri, s).then(() => {
        this.folderConfiguration = this._register(this.createFileServiceBasedConfiguration(s, o, a)), this._register(this.folderConfiguration.onDidChange(l => this.onDidFolderConfigurationChange())), this.onDidFolderConfigurationChange();
      })) : (this.folderConfiguration = this._register(this.createFileServiceBasedConfiguration(s, o, a)), this._register(this.folderConfiguration.onDidChange(l => this.onDidFolderConfigurationChange())));
    }
    loadConfiguration() {
      return this.folderConfiguration.loadConfiguration();
    }
    updateWorkspaceTrust(e) {
      return this.workspaceTrusted = e, this.reparse();
    }
    reparse() {
      const e = this.folderConfiguration.reparse({
        scopes: this.scopes,
        skipRestricted: this.isUntrusted()
      });
      return this.updateCache(), e;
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
    createFileServiceBasedConfiguration(e, t, n) {
      const i = t.extUri.joinPath(this.configurationFolder, `${Oyr}.json`),
        r = [Qae, Vot, kOe].map(s => [s, t.extUri.joinPath(this.configurationFolder, `${s}.json`)]);
      return new SMr(this.configurationFolder.toString(), i, r, {
        scopes: this.scopes,
        skipRestricted: this.isUntrusted()
      }, e, t, n);
    }
    async updateCache() {
      if (this.configurationCache.needsCaching(this.configurationFolder) && this.folderConfiguration instanceof SMr) {
        const [e, t] = await this.folderConfiguration.resolveContents();
        this.cachedFolderConfiguration.updateConfiguration(e, t);
      }
    }
    addRelated(e) {
      this._register(e);
    }
  };
Sx(), jr(), ms(), Nd(), GS(), OC(), br(), mc(), Ir(), ut(), mpe(), ga(), Ui(), Ux(), ro(), Jt(), qn(), PW();
function N$m(e, t) {
  return e.isDefault || e.useDefaultFlags?.settings ? t ? XVp : void 0 : t ? YVp : GDy;
}
var AFa = class extends Fjc {
  constructor() {
    super(...arguments), this.initialized = !1;
  }
};
function eXk(e) {
  if (!Ho || !e || e.indexOf("%") === -1) return e;
  const t = oR || {},
    n = {};
  for (const [i, r] of Object.entries(t)) n[i.toLowerCase()] = typeof r == "string" ? r : r == null ? "" : String(r);
  return e.replace(/%([A-Za-z0-9_]+)%/g, (i, r) => {
    const s = r.toLowerCase();
    return Object.prototype.hasOwnProperty.call(n, s) ? n[s] : i;
  });
}
function O$m(e) {
  return /^[A-Za-z]:[\\/]/.test(e);
}
function tXk(e) {
  return e.startsWith("\\\\");
}
function nXk(e) {
  return O$m(e) ? `/${e.replaceAll("\\", "/")}` : e.startsWith("\\") ? e.replaceAll("\\", "/") : e;
}