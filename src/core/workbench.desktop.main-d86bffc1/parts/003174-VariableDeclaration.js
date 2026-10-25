var iXk = class extends Ee {
    constructor({
      remoteAuthority: e,
      configurationCache: t
    }, n, i, r, s, o, a, c, l) {
      if (super(), this.userDataProfileService = i, this.userDataProfilesService = r, this.fileService = s, this.remoteAgentService = o, this.uriIdentityService = a, this.logService = c, this.initialized = !1, this.applicationConfiguration = null, this.remoteUserConfiguration = null, this.cachedFolderConfigs = this._register(new fo(new $c())), this._onDidChangeConfiguration = this._register(new be()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._onWillChangeWorkspaceFolders = this._register(new be()), this.onWillChangeWorkspaceFolders = this._onWillChangeWorkspaceFolders.event, this._onDidChangeWorkspaceFolders = this._register(new be()), this.onDidChangeWorkspaceFolders = this._onDidChangeWorkspaceFolders.event, this._onDidChangeWorkspaceName = this._register(new be()), this.onDidChangeWorkspaceName = this._onDidChangeWorkspaceName.event, this._onDidChangeWorkbenchState = this._register(new be()), this.onDidChangeWorkbenchState = this._onDidChangeWorkbenchState.event, this.isWorkspaceTrusted = !0, this._restrictedSettings = {
        default: []
      }, this._onDidChangeRestrictedSettings = this._register(new be()), this.onDidChangeRestrictedSettings = this._onDidChangeRestrictedSettings.event, this.configurationRegistry = yn.as(gu.Configuration), this.initRemoteUserConfigurationBarrier = new L3(), this.completeWorkspaceBarrier = new L3(), this.defaultConfiguration = this._register(new VYk(t, n, c)), this.policyConfiguration = l instanceof WYk ? new jYk() : this._register(new EFa(this.defaultConfiguration, l, c)), this.configurationCache = t, this._configuration = new D$m(this.defaultConfiguration.configurationModel, this.policyConfiguration.configurationModel, QI.createEmptyModel(c), QI.createEmptyModel(c), QI.createEmptyModel(c), QI.createEmptyModel(c), new $c(), QI.createEmptyModel(c), new $c(), this.workspace, c), this.applicationConfigurationDisposables = this._register(new We()), this.createApplicationConfiguration(), this.localUserConfiguration = this._register(new zYk(i.currentProfile.settingsResource, i.currentProfile.tasksResource, {
        scopes: N$m(i.currentProfile, !!e)
      }, s, a, c)), this._register(this.localUserConfiguration.onDidChangeConfiguration(u => this.onLocalUserConfigurationChanged(u))), this.remoteAuthority = e, e) {
        const u = this.remoteUserConfiguration = this._register(new KYk(e, t, s, a, o, c));
        this._register(u.onDidInitialize(h => {
          this._register(u.onDidChangeConfiguration(p => this.onRemoteUserConfigurationChanged(p))), this.onRemoteUserConfigurationChanged(h), this.initRemoteUserConfigurationBarrier.open();
        }));
      } else this.initRemoteUserConfigurationBarrier.open();
      this.workspaceConfiguration = this._register(new XYk(t, s, a, c)), this._register(this.workspaceConfiguration.onDidUpdateConfiguration(u => {
        this.onWorkspaceConfigurationChanged(u).then(() => {
          this.workspace.initialized = this.workspaceConfiguration.initialized, this.checkAndMarkWorkspaceComplete(u);
        });
      })), this._register(this.defaultConfiguration.onDidChangeConfiguration(({
        properties: u,
        defaults: h
      }) => this.onDefaultConfigurationChanged(h, u))), this._register(this.policyConfiguration.onDidChangeConfiguration(u => this.onPolicyConfigurationChanged(u))), this._register(i.onDidChangeCurrentProfile(u => this.onUserDataProfileChanged(u))), this.workspaceEditingQueue = new qre();
    }
    get restrictedSettings() {
      return this._restrictedSettings;
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    createApplicationConfiguration() {
      this.applicationConfigurationDisposables.clear(), this.userDataProfileService.currentProfile.isDefault || this.userDataProfileService.currentProfile.useDefaultFlags?.settings ? this.applicationConfiguration = null : (this.applicationConfiguration = this.applicationConfigurationDisposables.add(this._register(new qYk(this.userDataProfilesService, this.fileService, this.uriIdentityService, this.logService))), this.applicationConfigurationDisposables.add(this.applicationConfiguration.onDidChangeConfiguration(e => this.onApplicationConfigurationChanged(e))));
    }
    async getCompleteWorkspace() {
      return await this.completeWorkspaceBarrier.wait(), this.getWorkspace();
    }
    getWorkspace() {
      return this.workspace;
    }
    asRelativePath(e, t) {
      let n = this.getWorkspaceFolder(e);
      if (!n) {
        const s = this.getWorkspace().folders.at(0);
        s && e.scheme !== s.uri.scheme && e.path.startsWith(su.sep) && (n = this.getWorkspaceFolder(s.uri.with({
          path: e.path
        })));
      }
      if (!n) return aR(e, !1, e.scheme === ft.vscodeRemote);
      t === void 0 && (t = this.getWorkspace().folders.length > 1);
      let i = VO(n.uri, e);
      return t && n.name && i && (i = su.join(n.name, i)), i ?? aR(e, !1, e.scheme === ft.vscodeRemote);
    }
    resolveRelativePath(e, t) {
      e = eXk(e);
      const n = this.getWorkspace().folders;
      if (t = t ?? n.length > 1, t) {
        const r = e.split(su.sep)[0],
          s = n.find(o => o.name === r);
        if (s) return e = e.substring(r.length + 1), s.uri.with({
          path: su.join(s.uri.path, e)
        });
      }
      if (nN(e) || O$m(e) || this.remoteUserConfiguration && tXk(e)) {
        if (this.remoteUserConfiguration) {
          e = nXk(e);
          const r = this.workspace.folders[0];
          return r?.uri.scheme === ft.vscodeRemote && r.uri.authority ? r.uri.with({
            path: e
          }) : Ae.from({
            scheme: ft.vscodeRemote,
            authority: this.remoteAuthority,
            path: e
          });
        }
        return Ae.file(e);
      }
      if (n.length === 0) return Ae.file(e);
      const i = n[0];
      return i.uri.with({
        path: su.join(i.uri.path, e)
      });
    }
    getWorkbenchState() {
      return this.workspace.configuration ? 3 : this.workspace.folders.length === 1 ? 2 : 1;
    }
    getWorkspaceFolder(e) {
      return this.workspace.getFolder(e);
    }
    addFolders(e, t) {
      return this.updateFolders(e, [], t);
    }
    removeFolders(e) {
      return this.updateFolders([], e);
    }
    async updateFolders(e, t, n) {
      return this.workspaceEditingQueue.queue(() => this.doUpdateFolders(e, t, n));
    }
    isInsideWorkspace(e) {
      return !!this.getWorkspaceFolder(e);
    }
    isCurrentWorkspace(e) {
      switch (this.getWorkbenchState()) {
        case 2:
          {
            let t;
            return Ae.isUri(e) ? t = e : hp(e) && (t = e.uri), Ae.isUri(t) && this.uriIdentityService.extUri.isEqual(t, this.workspace.folders[0].uri);
          }
        case 3:
          return mk(e) && this.workspace.id === e.id;
      }
      return !1;
    }
    async doUpdateFolders(e, t, n) {
      if (this.getWorkbenchState() !== 3 || e.length + t.length === 0) return Promise.resolve(void 0);
      let i = !1,
        r = this.getWorkspace().folders,
        s = r.map(o => o.raw).filter((o, a) => BSo(o) ? !this.contains(t, r[a].uri) : !0);
      if (i = r.length !== s.length, e.length) {
        const o = this.getWorkspace().configuration,
          a = this.uriIdentityService.extUri.dirname(o);
        r = GZi(s, o, this.uriIdentityService.extUri);
        const c = r.map(u => u.uri),
          l = [];
        for (const u of e) {
          const h = u.uri;
          if (!this.contains(c, h)) {
            try {
              if (!(await this.fileService.stat(h)).isDirectory) continue;
            } catch {}
            l.push(gph(h, !1, u.name, a, this.uriIdentityService.extUri));
          }
        }
        l.length > 0 && (i = !0, typeof n == "number" && n >= 0 && n < s.length ? (s = s.slice(0), s.splice(n, 0, ...l)) : s = [...s, ...l]);
      }
      return i ? this.setFolders(s) : Promise.resolve(void 0);
    }
    async setFolders(e) {
      if (!this.instantiationService) throw new Error("Cannot update workspace folders because workspace service is not yet ready to accept writes.");
      return await this.instantiationService.invokeFunction(t => this.workspaceConfiguration.setFolders(e, t.get(KZ))), this.onWorkspaceConfigurationChanged(!1);
    }
    contains(e, t) {
      return e.some(n => this.uriIdentityService.extUri.isEqual(n, t));
    }
    getConfigurationData() {
      return this._configuration.toData();
    }
    getValue(e, t) {
      const n = typeof e == "string" ? e : void 0,
        i = ass(e) ? e : ass(t) ? t : void 0;
      return this._configuration.getValue(n, i);
    }
    async updateValue(e, t, n, i, r) {
      const s = i$g(n) ? n : ass(n) ? {
          resource: n.resource,
          overrideIdentifiers: n.overrideIdentifier ? [n.overrideIdentifier] : void 0
        } : void 0,
        o = s ? i : n,
        a = o ? [o] : [];
      if (s?.overrideIdentifiers && (s.overrideIdentifiers = eg(s.overrideIdentifiers), s.overrideIdentifiers = s.overrideIdentifiers.length ? s.overrideIdentifiers : void 0), !a.length) {
        if (s?.overrideIdentifiers && s.overrideIdentifiers.length > 1) throw new Error("Configuration Target is required while updating the value for multiple override identifiers");
        const c = this.inspect(e, {
          resource: s?.resource,
          overrideIdentifier: s?.overrideIdentifiers ? s.overrideIdentifiers[0] : void 0
        });
        a.push(...this.deriveConfigurationTargets(e, t, c)), Wd(t, c.defaultValue) && a.length === 1 && (a[0] === 2 || a[0] === 3) && (t = void 0);
      }
      await Lm.settled(a.map(c => this.writeConfigurationValue(e, t, c, s, r)));
    }
    async reloadConfiguration(e) {
      if (e === void 0) {
        this.reloadDefaultConfiguration();
        const t = await this.reloadApplicationConfiguration(!0),
          {
            local: n,
            remote: i
          } = await this.reloadUserConfiguration();
        await this.reloadWorkspaceConfiguration(), await this.loadConfiguration(t, n, i, !0);
        return;
      }
      if (jCe(e)) {
        await this.reloadWorkspaceFolderConfiguration(e);
        return;
      }
      switch (e) {
        case 7:
          this.reloadDefaultConfiguration();
          return;
        case 2:
          {
            const {
              local: t,
              remote: n
            } = await this.reloadUserConfiguration();
            await this.loadConfiguration(this._configuration.applicationConfiguration, t, n, !0);
            return;
          }
        case 3:
          await this.reloadLocalUserConfiguration();
          return;
        case 4:
          await this.reloadRemoteUserConfiguration();
          return;
        case 5:
        case 6:
          await this.reloadWorkspaceConfiguration();
          return;
      }
    }
    hasCachedConfigurationDefaultsOverrides() {
      return this.defaultConfiguration.hasCachedConfigurationDefaultsOverrides();
    }
    inspect(e, t) {
      return this._configuration.inspect(e, t);
    }
    keys() {
      return this._configuration.keys();
    }
    async whenRemoteConfigurationLoaded() {
      await this.initRemoteUserConfigurationBarrier.wait();
    }
    async initialize(e) {
      Vl("code/willInitWorkspaceService");
      const t = this.initialized;
      this.initialized = !1;
      const n = await this.createWorkspace(e);
      await this.updateWorkspaceAndInitializeConfiguration(n, t), this.checkAndMarkWorkspaceComplete(!1), Vl("code/didInitWorkspaceService");
    }
    updateWorkspaceTrust(e) {
      if (this.isWorkspaceTrusted !== e) {
        this.isWorkspaceTrusted = e;
        const t = this._configuration.toData(),
          n = [];
        for (const r of this.workspace.folders) {
          const s = this.cachedFolderConfigs.get(r.uri);
          let o;
          s && (o = s.updateWorkspaceTrust(this.isWorkspaceTrusted), this._configuration.updateFolderConfiguration(r.uri, o)), n.push(o);
        }
        this.getWorkbenchState() === 2 ? n[0] && this._configuration.updateWorkspaceConfiguration(n[0]) : this._configuration.updateWorkspaceConfiguration(this.workspaceConfiguration.updateWorkspaceTrust(this.isWorkspaceTrusted)), this.updateRestrictedSettings();
        let i = [];
        this.restrictedSettings.userLocal && i.push(...this.restrictedSettings.userLocal), this.restrictedSettings.userRemote && i.push(...this.restrictedSettings.userRemote), this.restrictedSettings.workspace && i.push(...this.restrictedSettings.workspace), this.restrictedSettings.workspaceFolder?.forEach(r => i.push(...r)), i = eg(i), i.length && this.triggerConfigurationChange({
          keys: i,
          overrides: []
        }, {
          data: t,
          workspace: this.workspace
        }, 5);
      }
    }
    acquireInstantiationService(e) {
      this.instantiationService = e;
    }
    isSettingAppliedForAllProfiles(e) {
      const t = this.configurationRegistry.getConfigurationProperties()[e]?.scope;
      if (t && NIe.includes(t)) return !0;
      const n = this.getValue(Gz) ?? [];
      return Array.isArray(n) && n.includes(e);
    }
    async createWorkspace(e) {
      return mk(e) ? this.createMultiFolderWorkspace(e) : hp(e) ? this.createSingleFolderWorkspace(e) : this.createEmptyWorkspace(e);
    }
    async createMultiFolderWorkspace(e) {
      await this.workspaceConfiguration.initialize({
        id: e.id,
        configPath: e.configPath
      }, this.isWorkspaceTrusted);
      const t = e.configPath,
        n = GZi(this.workspaceConfiguration.getFolders(), t, this.uriIdentityService.extUri),
        i = e.id,
        r = new AFa(i, n, this.workspaceConfiguration.isTransient(), t, s => this.uriIdentityService.extUri.ignorePathCasing(s));
      return r.initialized = this.workspaceConfiguration.initialized, r;
    }
    createSingleFolderWorkspace(e) {
      const t = new AFa(e.id, [awi(e.uri)], !1, null, n => this.uriIdentityService.extUri.ignorePathCasing(n));
      return t.initialized = !0, t;
    }
    createEmptyWorkspace(e) {
      const t = new AFa(e.id, [], !1, null, n => this.uriIdentityService.extUri.ignorePathCasing(n));
      return t.initialized = !0, Promise.resolve(t);
    }
    checkAndMarkWorkspaceComplete(e) {
      !this.completeWorkspaceBarrier.isOpen() && this.workspace.initialized && (this.completeWorkspaceBarrier.open(), this.validateWorkspaceFoldersAndReload(e));
    }
    async updateWorkspaceAndInitializeConfiguration(e, t) {
      const n = !!this.workspace;
      let i,
        r,
        s = [];
      if (n ? (i = this.getWorkbenchState(), r = this.workspace.configuration ? this.workspace.configuration.fsPath : void 0, s = this.workspace.folders, this.workspace.update(e)) : this.workspace = e, await this.initializeConfiguration(t), n) {
        const o = this.getWorkbenchState();
        i && o !== i && this._onDidChangeWorkbenchState.fire(o);
        const a = this.workspace.configuration ? this.workspace.configuration.fsPath : void 0;
        (r && a !== r || o !== i) && this._onDidChangeWorkspaceName.fire();
        const c = this.compareFolders(s, this.workspace.folders);
        c && (c.added.length || c.removed.length || c.changed.length) && (this.logWorkspaceFoldersChanged("initializeWorkspace", c, s.length, this.workspace.folders, !1), await this.handleWillChangeWorkspaceFolders(c, !1), this._onDidChangeWorkspaceFolders.fire(c));
      }
      this.localUserConfiguration.hasTasksLoaded || this._register(YO(rn, () => this.reloadLocalUserConfiguration(!1, this._configuration.localUserConfiguration)));
    }
    compareFolders(e, t) {
      const n = {
        added: [],
        removed: [],
        changed: []
      };
      n.added = t.filter(i => !e.some(r => i.uri.toString() === r.uri.toString()));
      for (let i = 0; i < e.length; i++) {
        const r = e[i];
        let s = 0;
        for (s = 0; s < t.length && r.uri.toString() !== t[s].uri.toString(); s++);
        s < t.length ? (i !== s || r.name !== t[s].name) && n.changed.push(r) : n.removed.push(r);
      }
      return n;
    }
    async initializeConfiguration(e) {
      await this.defaultConfiguration.initialize();
      const t = this.policyConfiguration.initialize(),
        n = this.applicationConfiguration ? this.applicationConfiguration.initialize() : Promise.resolve(QI.createEmptyModel(this.logService)),
        i = async () => {
          Vl("code/willInitUserConfiguration");
          const a = await Promise.all([this.localUserConfiguration.initialize(), this.remoteUserConfiguration ? this.remoteUserConfiguration.initialize() : Promise.resolve(QI.createEmptyModel(this.logService))]);
          if (this.applicationConfiguration) {
            const c = await n;
            a[0] = this.localUserConfiguration.reparse({
              exclude: c.getValue(Gz)
            });
          }
          return Vl("code/didInitUserConfiguration"), a;
        },
        [, r, [s, o]] = await Promise.all([t, n, i()]);
      this.remoteUserConfiguration && !this.initRemoteUserConfigurationBarrier.isOpen() && this.initRemoteUserConfigurationBarrier.open(), Vl("code/willInitWorkspaceConfiguration"), await this.loadConfiguration(r, s, o, e), Vl("code/didInitWorkspaceConfiguration");
    }
    reloadDefaultConfiguration() {
      this.onDefaultConfigurationChanged(this.defaultConfiguration.reload());
    }
    async reloadApplicationConfiguration(e) {
      if (!this.applicationConfiguration) return QI.createEmptyModel(this.logService);
      const t = await this.applicationConfiguration.loadConfiguration();
      return e || this.onApplicationConfigurationChanged(t), t;
    }
    async reloadUserConfiguration() {
      const [e, t] = await Promise.all([this.reloadLocalUserConfiguration(!0), this.reloadRemoteUserConfiguration(!0)]);
      return {
        local: e,
        remote: t
      };
    }
    async reloadLocalUserConfiguration(e, t) {
      const n = await this.localUserConfiguration.reload(t);
      return e || this.onLocalUserConfigurationChanged(n), n;
    }
    async reloadRemoteUserConfiguration(e) {
      if (this.remoteUserConfiguration) {
        const t = await this.remoteUserConfiguration.reload();
        return e || this.onRemoteUserConfigurationChanged(t), t;
      }
      return QI.createEmptyModel(this.logService);
    }
    async reloadWorkspaceConfiguration() {
      const e = this.getWorkbenchState();
      if (e === 2) return this.onWorkspaceFolderConfigurationChanged(this.workspace.folders[0]);
      if (e === 3) return this.workspaceConfiguration.reload().then(() => this.onWorkspaceConfigurationChanged(!1));
    }
    reloadWorkspaceFolderConfiguration(e) {
      return this.onWorkspaceFolderConfigurationChanged(e);
    }
    async loadConfiguration(e, t, n, i) {
      this.cachedFolderConfigs.clearAndDisposeAll();
      const r = this.workspace.folders,
        s = await this.loadFolderConfigurations(r),
        o = this.getWorkspaceConfigurationModel(s),
        a = new $c();
      s.forEach((l, u) => a.set(r[u].uri, l));
      const c = this._configuration;
      if (this._configuration = new D$m(this.defaultConfiguration.configurationModel, this.policyConfiguration.configurationModel, e, t, n, o, a, QI.createEmptyModel(this.logService), new $c(), this.workspace, this.logService), this.initialized = !0, i) {
        const l = this._configuration.compare(c);
        this.triggerConfigurationChange(l, {
          data: c.toData(),
          workspace: this.workspace
        }, 5);
      }
      this.updateRestrictedSettings();
    }
    getWorkspaceConfigurationModel(e) {
      switch (this.getWorkbenchState()) {
        case 2:
          return e[0];
        case 3:
          return this.workspaceConfiguration.getConfiguration();
        default:
          return QI.createEmptyModel(this.logService);
      }
    }
    onUserDataProfileChanged(e) {
      e.join((async () => {
        const t = [];
        t.push(this.localUserConfiguration.reset(e.profile.settingsResource, e.profile.tasksResource, {
          scopes: N$m(e.profile, !!this.remoteUserConfiguration)
        })), (e.previous.isDefault !== e.profile.isDefault || !!e.previous.useDefaultFlags?.settings != !!e.profile.useDefaultFlags?.settings) && (this.createApplicationConfiguration(), this.applicationConfiguration && t.push(this.reloadApplicationConfiguration(!0)));
        let [n, i] = await Promise.all(t);
        i = i ?? this._configuration.applicationConfiguration, this.applicationConfiguration && (n = this.localUserConfiguration.reparse({
          exclude: i.getValue(Gz)
        })), await this.loadConfiguration(i, n, this._configuration.remoteUserConfiguration, !0);
      })());
    }
    onDefaultConfigurationChanged(e, t) {
      if (this.workspace) {
        const n = this._configuration.toData(),
          i = this._configuration.compareAndUpdateDefaultConfiguration(e, t);
        if (this.applicationConfiguration && this._configuration.updateApplicationConfiguration(this.applicationConfiguration.reparse()), this.remoteUserConfiguration && (this._configuration.updateLocalUserConfiguration(this.localUserConfiguration.reparse()), this._configuration.updateRemoteUserConfiguration(this.remoteUserConfiguration.reparse())), this.getWorkbenchState() === 2) {
          const r = this.cachedFolderConfigs.get(this.workspace.folders[0].uri);
          r && (this._configuration.updateWorkspaceConfiguration(r.reparse()), this._configuration.updateFolderConfiguration(this.workspace.folders[0].uri, r.reparse()));
        } else {
          this._configuration.updateWorkspaceConfiguration(this.workspaceConfiguration.reparseWorkspaceSettings());
          for (const r of this.workspace.folders) {
            const s = this.cachedFolderConfigs.get(r.uri);
            s && this._configuration.updateFolderConfiguration(r.uri, s.reparse());
          }
        }
        this.triggerConfigurationChange(i, {
          data: n,
          workspace: this.workspace
        }, 7), this.updateRestrictedSettings();
      }
    }
    onPolicyConfigurationChanged(e) {
      const t = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        n = this._configuration.compareAndUpdatePolicyConfiguration(e);
      this.triggerConfigurationChange(n, t, 7);
    }
    onApplicationConfigurationChanged(e) {
      const t = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        n = this._configuration.applicationConfiguration.getValue(Gz) ?? [],
        i = this._configuration.compareAndUpdateApplicationConfiguration(e),
        r = this.getValue(Gz) ?? [],
        s = this.configurationRegistry.getConfigurationProperties(),
        o = [];
      for (const a of i.keys) {
        const c = s[a]?.scope;
        if (c && NIe.includes(c)) {
          if (o.push(a), a === Gz) {
            for (const l of n) r.includes(l) || o.push(l);
            for (const l of r) n.includes(l) || o.push(l);
          }
        } else r.includes(a) && o.push(a);
      }
      i.keys = o, i.keys.includes(Gz) && this._configuration.updateLocalUserConfiguration(this.localUserConfiguration.reparse({
        exclude: r
      })), this.triggerConfigurationChange(i, t, 2);
    }
    onLocalUserConfigurationChanged(e) {
      const t = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        n = this._configuration.compareAndUpdateLocalUserConfiguration(e);
      this.triggerConfigurationChange(n, t, 2);
    }
    onRemoteUserConfigurationChanged(e) {
      const t = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        n = this._configuration.compareAndUpdateRemoteUserConfiguration(e);
      this.triggerConfigurationChange(n, t, 2);
    }
    async onWorkspaceConfigurationChanged(e) {
      if (this.workspace && this.workspace.configuration) {
        let t = GZi(this.workspaceConfiguration.getFolders(), this.workspace.configuration, this.uriIdentityService.extUri);
        if (this.workspace.initialized) {
          const {
            added: n,
            removed: i,
            changed: r
          } = this.compareFolders(this.workspace.folders, t);
          n.length || i.length || r.length ? t = await this.toValidWorkspaceFolders(t) : t = this.workspace.folders;
        }
        await this.updateWorkspaceConfiguration(t, this.workspaceConfiguration.getConfiguration(), e);
      }
    }
    updateRestrictedSettings() {
      const e = [],
        t = this.configurationRegistry.getConfigurationProperties(),
        n = Object.keys(t).filter(g => t[g].restricted).sort((g, f) => g.localeCompare(f)),
        i = NKe(n, this._restrictedSettings.default, (g, f) => g.localeCompare(f));
      e.push(...i.added, ...i.removed);
      const r = (this.applicationConfiguration?.getRestrictedSettings() || []).sort((g, f) => g.localeCompare(f)),
        s = NKe(r, this._restrictedSettings.application || [], (g, f) => g.localeCompare(f));
      e.push(...s.added, ...s.removed);
      const o = this.localUserConfiguration.getRestrictedSettings().sort((g, f) => g.localeCompare(f)),
        a = NKe(o, this._restrictedSettings.userLocal || [], (g, f) => g.localeCompare(f));
      e.push(...a.added, ...a.removed);
      const c = (this.remoteUserConfiguration?.getRestrictedSettings() || []).sort((g, f) => g.localeCompare(f)),
        l = NKe(c, this._restrictedSettings.userRemote || [], (g, f) => g.localeCompare(f));
      e.push(...l.added, ...l.removed);
      const u = new $c();
      for (const g of this.workspace.folders) {
        const v = (this.cachedFolderConfigs.get(g.uri)?.getRestrictedSettings() || []).sort((w, E) => w.localeCompare(E));
        v.length && u.set(g.uri, v);
        const b = this._restrictedSettings.workspaceFolder?.get(g.uri) || [],
          y = NKe(v, b, (w, E) => w.localeCompare(E));
        e.push(...y.added, ...y.removed);
      }
      const h = this.getWorkbenchState() === 3 ? this.workspaceConfiguration.getRestrictedSettings().sort((g, f) => g.localeCompare(f)) : this.workspace.folders[0] ? u.get(this.workspace.folders[0].uri) || [] : [],
        p = NKe(h, this._restrictedSettings.workspace || [], (g, f) => g.localeCompare(f));
      e.push(...p.added, ...p.removed), e.length && (this._restrictedSettings = {
        default: n,
        application: r.length ? r : void 0,
        userLocal: o.length ? o : void 0,
        userRemote: c.length ? c : void 0,
        workspace: h.length ? h : void 0,
        workspaceFolder: u.size ? u : void 0
      }, this._onDidChangeRestrictedSettings.fire(this.restrictedSettings));
    }
    async updateWorkspaceConfiguration(e, t, n) {
      const i = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        r = this._configuration.compareAndUpdateWorkspaceConfiguration(t),
        s = this.compareFolders(this.workspace.folders, e);
      if (s.added.length || s.removed.length || s.changed.length) {
        this.logWorkspaceFoldersChanged("updateWorkspaceConfiguration", s, this.workspace.folders.length, e, n), this.workspace.folders = e;
        const o = await this.onFoldersChanged();
        await this.handleWillChangeWorkspaceFolders(s, n), this.triggerConfigurationChange(o, i, 6), this._onDidChangeWorkspaceFolders.fire(s);
      } else this.triggerConfigurationChange(r, i, 5);
      this.updateRestrictedSettings();
    }
    logWorkspaceFoldersChanged(e, t, n, i, r) {
      this.logService.info("[WorkspaceService] Workspace folders changed", JSON.stringify({
        source: e,
        workspaceId: this.workspace.id,
        workbenchState: this.getWorkbenchState(),
        fromCache: r,
        workspaceInitialized: this.workspace.initialized,
        workspaceConfigurationInitialized: this.workspaceConfiguration.initialized,
        hasWorkspaceConfiguration: this.workspace.configuration !== null,
        previousFolderCount: n,
        nextFolderCount: i.length,
        addedCount: t.added.length,
        removedCount: t.removed.length,
        changedCount: t.changed.length
      }));
    }
    async handleWillChangeWorkspaceFolders(e, t) {
      const n = [];
      this._onWillChangeWorkspaceFolders.fire({
        join(i) {
          n.push(i);
        },
        changes: e,
        fromCache: t
      });
      try {
        await Lm.settled(n);
      } catch {}
    }
    async onWorkspaceFolderConfigurationChanged(e) {
      const [t] = await this.loadFolderConfigurations([e]),
        n = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        i = this._configuration.compareAndUpdateFolderConfiguration(e.uri, t);
      if (this.getWorkbenchState() === 2) {
        const r = this._configuration.compareAndUpdateWorkspaceConfiguration(t);
        this.triggerConfigurationChange(x$m(i, r), n, 5);
      } else this.triggerConfigurationChange(i, n, 6);
      this.updateRestrictedSettings();
    }
    async onFoldersChanged() {
      const e = [];
      for (const n of this.cachedFolderConfigs.keys()) this.workspace.folders.filter(i => i.uri.toString() === n.toString())[0] || (this.cachedFolderConfigs.deleteAndDispose(n), e.push(this._configuration.compareAndDeleteFolderConfiguration(n)));
      const t = this.workspace.folders.filter(n => !this.cachedFolderConfigs.has(n.uri));
      return t.length && (await this.loadFolderConfigurations(t)).forEach((i, r) => {
        e.push(this._configuration.compareAndUpdateFolderConfiguration(t[r].uri, i));
      }), x$m(...e);
    }
    loadFolderConfigurations(e) {
      return Promise.all([...e.map(t => {
        let n = this.cachedFolderConfigs.get(t.uri);
        return n || (n = new JYk(!this.initialized, t, ejn, this.getWorkbenchState(), this.isWorkspaceTrusted, this.fileService, this.uriIdentityService, this.logService, this.configurationCache), n.addRelated(n.onDidChange(() => this.onWorkspaceFolderConfigurationChanged(t))), this.cachedFolderConfigs.set(t.uri, n)), n.loadConfiguration();
      })]);
    }
    async validateWorkspaceFoldersAndReload(e) {
      const t = await this.toValidWorkspaceFolders(this.workspace.folders),
        {
          removed: n
        } = this.compareFolders(this.workspace.folders, t);
      n.length && (await this.updateWorkspaceConfiguration(t, this.workspaceConfiguration.getConfiguration(), e));
    }
    async toValidWorkspaceFolders(e) {
      const t = [];
      for (const n of e) {
        try {
          if (!(await this.fileService.stat(n.uri)).isDirectory) continue;
        } catch (i) {
          this.logService.warn(`Ignoring the error while validating workspace folder ${n.uri.toString()} - ${Rg(i)}`);
        }
        t.push(n);
      }
      return t;
    }
    async writeConfigurationValue(e, t, n, i, r) {
      if (!this.instantiationService) throw new Error("Cannot write configuration because the configuration service is not yet ready to accept writes.");
      if (n === 7) throw new Error("Invalid configuration target");
      if (n === 8) {
        const o = {
          data: this._configuration.toData(),
          workspace: this.workspace
        };
        this._configuration.updateValue(e, t, i), this.triggerConfigurationChange({
          keys: i?.overrideIdentifiers?.length ? [FHc(i.overrideIdentifiers), e] : [e],
          overrides: i?.overrideIdentifiers?.length ? i.overrideIdentifiers.map(a => [a, [e]]) : []
        }, o, n);
        return;
      }
      const s = this.toEditableConfigurationTarget(n, e);
      if (!s) throw new Error("Invalid configuration target");
      if (s === 2 && !this.remoteUserConfiguration) throw new Error("Invalid configuration target");
      if (i?.overrideIdentifiers?.length && i.overrideIdentifiers.length > 1) {
        const o = this.getConfigurationModelForEditableConfigurationTarget(s, i.resource);
        if (o) {
          const a = i.overrideIdentifiers.sort(),
            c = o.overrides.find(l => nh([...l.identifiers].sort(), a));
          c && (i.overrideIdentifiers = c.identifiers);
        }
      }
      switch (this.configurationEditing = this.configurationEditing ?? this.createConfigurationEditingService(this.instantiationService), await (await this.configurationEditing).writeConfiguration(s, {
        key: e,
        value: t
      }, {
        scopes: i,
        ...r
      }), s) {
        case 1:
          this.applicationConfiguration && this.isSettingAppliedForAllProfiles(e) ? await this.reloadApplicationConfiguration() : await this.reloadLocalUserConfiguration();
          return;
        case 2:
          return this.reloadRemoteUserConfiguration().then(() => {});
        case 3:
          return this.reloadWorkspaceConfiguration();
        case 4:
          {
            const o = i && i.resource ? this.workspace.getFolder(i.resource) : null;
            if (o) return this.reloadWorkspaceFolderConfiguration(o);
          }
      }
    }
    async createConfigurationEditingService(e) {
      const t = (await this.remoteAgentService.getEnvironment())?.settingsPath ?? null;
      return e.createInstance(IFa, t);
    }
    getConfigurationModelForEditableConfigurationTarget(e, t) {
      switch (e) {
        case 1:
          return this._configuration.localUserConfiguration;
        case 2:
          return this._configuration.remoteUserConfiguration;
        case 3:
          return this._configuration.workspaceConfiguration;
        case 4:
          return t ? this._configuration.folderConfigurations.get(t) : void 0;
      }
    }
    getConfigurationModel(e, t) {
      switch (e) {
        case 3:
          return this._configuration.localUserConfiguration;
        case 4:
          return this._configuration.remoteUserConfiguration;
        case 5:
          return this._configuration.workspaceConfiguration;
        case 6:
          return t ? this._configuration.folderConfigurations.get(t) : void 0;
        default:
          return;
      }
    }
    deriveConfigurationTargets(e, t, n) {
      if (Wd(t, n.value)) return [];
      const i = [];
      return n.workspaceFolderValue !== void 0 && i.push(6), n.workspaceValue !== void 0 && i.push(5), n.userRemoteValue !== void 0 && i.push(4), n.userLocalValue !== void 0 && i.push(3), n.applicationValue !== void 0 && i.push(1), t === void 0 ? i : [i[0] || 2];
    }
    triggerConfigurationChange(e, t, n) {
      if (e.keys.length) {
        n !== 7 && this.logService.debug(`Configuration keys changed in ${r$g(n)} target`, ...e.keys);
        const i = new HYk(e, t, this._configuration, this.workspace, this.logService);
        i.source = n, this._onDidChangeConfiguration.fire(i);
      }
    }
    toEditableConfigurationTarget(e, t) {
      if (e === 1) return 1;
      if (e === 2) {
        if (this.remoteUserConfiguration) {
          const n = this.configurationRegistry.getConfigurationProperties()[t]?.scope;
          if (n === 2 || n === 7 || n === 3 || this.inspect(t).userRemoteValue !== void 0) return 2;
        }
        return 1;
      }
      return e === 3 ? 1 : e === 4 ? 2 : e === 5 ? 3 : e === 6 ? 4 : null;
    }
  },
  RFa = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.workspaceContextService = e, this.environmentService = t, this.workspaceTrustManagementService = n, i.whenInstalledExtensionsRegistered().then(() => {
        if (this._store.isDisposed) return;
        this.registerConfigurationSchemas();
        const s = yn.as(gu.Configuration),
          o = this._register(new bg(50));
        this._register(It.any(s.onDidUpdateConfiguration, s.onDidSchemaChange, n.onDidChangeTrust)(() => o.trigger(() => this.registerConfigurationSchemas(), r.phase === 4 ? void 0 : 2500)));
      });
    }
    registerConfigurationSchemas() {
      const e = {
          properties: xV.properties,
          patternProperties: xV.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        t = this.environmentService.remoteAuthority ? {
          properties: Object.assign({}, B3t.properties, vMe.properties, eve.properties),
          patternProperties: xV.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        } : e,
        n = {
          properties: Object.assign({}, Ggt.properties, fMe.properties, vMe.properties, eve.properties),
          patternProperties: xV.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        i = {
          properties: Object.assign({}, U3t.properties, Ggt.properties, fMe.properties, vMe.properties, eve.properties),
          patternProperties: xV.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        r = {
          properties: Object.assign({}, this.checkAndFilterPropertiesRequiringTrust(fMe.properties), this.checkAndFilterPropertiesRequiringTrust(vMe.properties), this.checkAndFilterPropertiesRequiringTrust(eve.properties)),
          patternProperties: xV.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        s = {
          properties: Object.keys(xV.properties).reduce((c, l) => (c[l] = Object.assign({
            deprecationMessage: void 0
          }, xV.properties[l]), c), {}),
          patternProperties: Object.keys(xV.patternProperties).reduce((c, l) => (c[l] = Object.assign({
            deprecationMessage: void 0
          }, xV.patternProperties[l]), c), {}),
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        o = this.workspaceContextService.getWorkbenchState() === 3 ? {
          properties: Object.assign({}, this.checkAndFilterPropertiesRequiringTrust(fMe.properties), this.checkAndFilterPropertiesRequiringTrust(eve.properties)),
          patternProperties: xV.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        } : r,
        a = {
          type: "object",
          description: k(12252, null),
          properties: Object.assign({}, this.filterDefaultOverridableProperties(fMe.properties), this.filterDefaultOverridableProperties(vMe.properties), this.filterDefaultOverridableProperties(eve.properties)),
          patternProperties: {
            [_Me]: {
              type: "object",
              default: {},
              $ref: I9e
            }
          },
          additionalProperties: !1
        };
      this.registerSchemas({
        defaultSettingsSchema: s,
        userSettingsSchema: t,
        profileSettingsSchema: n,
        machineSettingsSchema: i,
        workspaceSettingsSchema: r,
        folderSettingsSchema: o,
        configDefaultsSchema: a
      });
    }
    registerSchemas(e) {
      const t = yn.as(p2.JSONContribution);
      t.registerSchema(FDy, e.defaultSettingsSchema), t.registerSchema(BDy, e.userSettingsSchema), t.registerSchema(UDy, e.profileSettingsSchema), t.registerSchema($Dy, e.machineSettingsSchema), t.registerSchema(KVp, e.workspaceSettingsSchema), t.registerSchema(HDy, e.folderSettingsSchema), t.registerSchema(pss, e.configDefaultsSchema);
    }
    checkAndFilterPropertiesRequiringTrust(e) {
      if (this.workspaceTrustManagementService.isWorkspaceTrusted()) return e;
      const t = {};
      return Object.entries(e).forEach(([n, i]) => {
        i.restricted || (t[n] = i);
      }), t;
    }
    filterDefaultOverridableProperties(e) {
      const t = {};
      return Object.entries(e).forEach(([n, i]) => {
        i.disallowConfigurationDefault || (t[n] = i);
      }), t;
    }
  };