var y3x = class extends at {
    constructor({
      remoteAuthority: t,
      configurationCache: e
    }, n, i, r, s, o, a, l, c) {
      if (super(), this.userDataProfileService = i, this.userDataProfilesService = r, this.fileService = s, this.remoteAgentService = o, this.uriIdentityService = a, this.logService = l, this.initialized = !1, this.applicationConfiguration = null, this.remoteUserConfiguration = null, this.cachedFolderConfigs = this._register(new ua(new od())), this._onDidChangeConfiguration = this._register(new Ze()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._onWillChangeWorkspaceFolders = this._register(new Ze()), this.onWillChangeWorkspaceFolders = this._onWillChangeWorkspaceFolders.event, this._onDidChangeWorkspaceFolders = this._register(new Ze()), this.onDidChangeWorkspaceFolders = this._onDidChangeWorkspaceFolders.event, this._onDidChangeWorkspaceName = this._register(new Ze()), this.onDidChangeWorkspaceName = this._onDidChangeWorkspaceName.event, this._onDidChangeWorkbenchState = this._register(new Ze()), this.onDidChangeWorkbenchState = this._onDidChangeWorkbenchState.event, this.isWorkspaceTrusted = !0, this._restrictedSettings = {
        default: []
      }, this._onDidChangeRestrictedSettings = this._register(new Ze()), this.onDidChangeRestrictedSettings = this._onDidChangeRestrictedSettings.event, this.configurationRegistry = Ui.as(_p.Configuration), this.initRemoteUserConfigurationBarrier = new b8(), this.completeWorkspaceBarrier = new b8(), this.defaultConfiguration = this._register(new l3x(e, n, l)), this.policyConfiguration = c instanceof s3x ? new a3x() : this._register(new Xcu(this.defaultConfiguration, c, l)), this.configurationCache = e, this._configuration = new dey(this.defaultConfiguration.configurationModel, this.policyConfiguration.configurationModel, WP.createEmptyModel(l), WP.createEmptyModel(l), WP.createEmptyModel(l), WP.createEmptyModel(l), new od(), WP.createEmptyModel(l), new od(), this.workspace, l), this.applicationConfigurationDisposables = this._register(new Pt()), this.createApplicationConfiguration(), this.localUserConfiguration = this._register(new u3x(i.currentProfile.settingsResource, i.currentProfile.tasksResource, {
        scopes: mey(i.currentProfile, !!t)
      }, s, a, l)), this._register(this.localUserConfiguration.onDidChangeConfiguration(u => this.onLocalUserConfigurationChanged(u))), this.remoteAuthority = t, t) {
        const u = this.remoteUserConfiguration = this._register(new d3x(t, e, s, a, o, l));
        this._register(u.onDidInitialize(d => {
          this._register(u.onDidChangeConfiguration(h => this.onRemoteUserConfigurationChanged(h))), this.onRemoteUserConfigurationChanged(d), this.initRemoteUserConfigurationBarrier.open();
        }));
      } else this.initRemoteUserConfigurationBarrier.open();
      this.workspaceConfiguration = this._register(new p3x(e, s, a, l)), this._register(this.workspaceConfiguration.onDidUpdateConfiguration(u => {
        this.onWorkspaceConfigurationChanged(u).then(() => {
          this.workspace.initialized = this.workspaceConfiguration.initialized, this.checkAndMarkWorkspaceComplete(u);
        });
      })), this._register(this.defaultConfiguration.onDidChangeConfiguration(({
        properties: u,
        defaults: d
      }) => this.onDefaultConfigurationChanged(d, u))), this._register(this.policyConfiguration.onDidChangeConfiguration(u => this.onPolicyConfigurationChanged(u))), this._register(i.onDidChangeCurrentProfile(u => this.onUserDataProfileChanged(u))), this.workspaceEditingQueue = new Rke();
    }
    get restrictedSettings() {
      return this._restrictedSettings;
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    createApplicationConfiguration() {
      this.applicationConfigurationDisposables.clear(), this.userDataProfileService.currentProfile.isDefault || this.userDataProfileService.currentProfile.useDefaultFlags?.settings ? this.applicationConfiguration = null : (this.applicationConfiguration = this.applicationConfigurationDisposables.add(this._register(new c3x(this.userDataProfilesService, this.fileService, this.uriIdentityService, this.logService))), this.applicationConfigurationDisposables.add(this.applicationConfiguration.onDidChangeConfiguration(t => this.onApplicationConfigurationChanged(t))));
    }
    async getCompleteWorkspace() {
      return await this.completeWorkspaceBarrier.wait(), this.getWorkspace();
    }
    getWorkspace() {
      return this.workspace;
    }
    asRelativePath(t, e) {
      let n = this.getWorkspaceFolder(t);
      if (!n) {
        const s = this.getWorkspace().folders.at(0);
        s && t.scheme !== s.uri.scheme && t.path.startsWith(Cd.sep) && (n = this.getWorkspaceFolder(s.uri.with({
          path: t.path
        })));
      }
      if (!n) return iR(t, !1, t.scheme === Mt.vscodeRemote);
      e === void 0 && (e = this.getWorkspace().folders.length > 1);
      let i = hD(n.uri, t);
      return e && n.name && i && (i = Cd.join(n.name, i)), i ?? iR(t, !1, t.scheme === Mt.vscodeRemote);
    }
    resolveRelativePath(t, e) {
      t = v3x(t);
      const n = this.getWorkspace().folders;
      if (e = e ?? n.length > 1, e) {
        const r = t.split(Cd.sep)[0],
          s = n.find(o => o.name === r);
        if (s) return t = t.substring(r.length + 1), s.uri.with({
          path: Cd.join(s.uri.path, t)
        });
      }
      if (Aj(t) || fey(t) || this.remoteUserConfiguration && _3x(t)) {
        if (this.remoteUserConfiguration) {
          t = b3x(t);
          const r = this.workspace.folders[0];
          return r?.uri.scheme === Mt.vscodeRemote && r.uri.authority ? r.uri.with({
            path: t
          }) : st.from({
            scheme: Mt.vscodeRemote,
            authority: this.remoteAuthority,
            path: t
          });
        }
        return st.file(t);
      }
      if (n.length === 0) return st.file(t);
      const i = n[0];
      return i.uri.with({
        path: Cd.join(i.uri.path, t)
      });
    }
    getWorkbenchState() {
      return this.workspace.configuration ? 3 : this.workspace.folders.length === 1 ? 2 : 1;
    }
    getWorkspaceFolder(t) {
      return this.workspace.getFolder(t);
    }
    addFolders(t, e) {
      return this.updateFolders(t, [], e);
    }
    removeFolders(t) {
      return this.updateFolders([], t);
    }
    async updateFolders(t, e, n) {
      return this.workspaceEditingQueue.queue(() => this.doUpdateFolders(t, e, n));
    }
    isInsideWorkspace(t) {
      return !!this.getWorkspaceFolder(t);
    }
    isCurrentWorkspace(t) {
      switch (this.getWorkbenchState()) {
        case 2:
          {
            let e;
            return st.isUri(t) ? e = t : Kl(t) && (e = t.uri), st.isUri(e) && this.uriIdentityService.extUri.isEqual(e, this.workspace.folders[0].uri);
          }
        case 3:
          return Eh(t) && this.workspace.id === t.id;
      }
      return !1;
    }
    async doUpdateFolders(t, e, n) {
      if (this.getWorkbenchState() !== 3 || t.length + e.length === 0) return Promise.resolve(void 0);
      let i = !1,
        r = this.getWorkspace().folders,
        s = r.map(o => o.raw).filter((o, a) => Jrs(o) ? !this.contains(e, r[a].uri) : !0);
      if (i = r.length !== s.length, t.length) {
        const o = this.getWorkspace().configuration,
          a = this.uriIdentityService.extUri.dirname(o);
        r = $Ei(s, o, this.uriIdentityService.extUri);
        const l = r.map(u => u.uri),
          c = [];
        for (const u of t) {
          const d = u.uri;
          if (!this.contains(l, d)) {
            try {
              if (!(await this.fileService.stat(d)).isDirectory) continue;
            } catch {}
            c.push(Mil(d, !1, u.name, a, this.uriIdentityService.extUri));
          }
        }
        c.length > 0 && (i = !0, typeof n == "number" && n >= 0 && n < s.length ? (s = s.slice(0), s.splice(n, 0, ...c)) : s = [...s, ...c]);
      }
      return i ? this.setFolders(s) : Promise.resolve(void 0);
    }
    async setFolders(t) {
      if (!this.instantiationService) throw new Error("Cannot update workspace folders because workspace service is not yet ready to accept writes.");
      return await this.instantiationService.invokeFunction(e => this.workspaceConfiguration.setFolders(t, e.get(aTe))), this.onWorkspaceConfigurationChanged(!1);
    }
    contains(t, e) {
      return t.some(n => this.uriIdentityService.extUri.isEqual(n, e));
    }
    getConfigurationData() {
      return this._configuration.toData();
    }
    getValue(t, e) {
      const n = typeof t == "string" ? t : void 0,
        i = N4o(t) ? t : N4o(e) ? e : void 0;
      return this._configuration.getValue(n, i);
    }
    async updateValue(t, e, n, i, r) {
      const s = Vs1(n) ? n : N4o(n) ? {
          resource: n.resource,
          overrideIdentifiers: n.overrideIdentifier ? [n.overrideIdentifier] : void 0
        } : void 0,
        o = s ? i : n,
        a = o ? [o] : [];
      if (s?.overrideIdentifiers && (s.overrideIdentifiers = Tk(s.overrideIdentifiers), s.overrideIdentifiers = s.overrideIdentifiers.length ? s.overrideIdentifiers : void 0), !a.length) {
        if (s?.overrideIdentifiers && s.overrideIdentifiers.length > 1) throw new Error("Configuration Target is required while updating the value for multiple override identifiers");
        const l = this.inspect(t, {
          resource: s?.resource,
          overrideIdentifier: s?.overrideIdentifiers ? s.overrideIdentifiers[0] : void 0
        });
        a.push(...this.deriveConfigurationTargets(t, e, l)), Jh(e, l.defaultValue) && a.length === 1 && (a[0] === 2 || a[0] === 3) && (e = void 0);
      }
      await x_.settled(a.map(l => this.writeConfigurationValue(t, e, l, s, r)));
    }
    async reloadConfiguration(t) {
      if (t === void 0) {
        this.reloadDefaultConfiguration();
        const e = await this.reloadApplicationConfiguration(!0),
          {
            local: n,
            remote: i
          } = await this.reloadUserConfiguration();
        await this.reloadWorkspaceConfiguration(), await this.loadConfiguration(e, n, i, !0);
        return;
      }
      if (zOe(t)) {
        await this.reloadWorkspaceFolderConfiguration(t);
        return;
      }
      switch (t) {
        case 7:
          this.reloadDefaultConfiguration();
          return;
        case 2:
          {
            const {
              local: e,
              remote: n
            } = await this.reloadUserConfiguration();
            await this.loadConfiguration(this._configuration.applicationConfiguration, e, n, !0);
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
    inspect(t, e) {
      return this._configuration.inspect(t, e);
    }
    keys() {
      return this._configuration.keys();
    }
    async whenRemoteConfigurationLoaded() {
      await this.initRemoteUserConfigurationBarrier.wait();
    }
    async initialize(t) {
      ad("code/willInitWorkspaceService");
      const e = this.initialized;
      this.initialized = !1;
      const n = await this.createWorkspace(t);
      await this.updateWorkspaceAndInitializeConfiguration(n, e), this.checkAndMarkWorkspaceComplete(!1), ad("code/didInitWorkspaceService");
    }
    updateWorkspaceTrust(t) {
      if (this.isWorkspaceTrusted !== t) {
        this.isWorkspaceTrusted = t;
        const e = this._configuration.toData(),
          n = [];
        for (const r of this.workspace.folders) {
          const s = this.cachedFolderConfigs.get(r.uri);
          let o;
          s && (o = s.updateWorkspaceTrust(this.isWorkspaceTrusted), this._configuration.updateFolderConfiguration(r.uri, o)), n.push(o);
        }
        this.getWorkbenchState() === 2 ? n[0] && this._configuration.updateWorkspaceConfiguration(n[0]) : this._configuration.updateWorkspaceConfiguration(this.workspaceConfiguration.updateWorkspaceTrust(this.isWorkspaceTrusted)), this.updateRestrictedSettings();
        let i = [];
        this.restrictedSettings.userLocal && i.push(...this.restrictedSettings.userLocal), this.restrictedSettings.userRemote && i.push(...this.restrictedSettings.userRemote), this.restrictedSettings.workspace && i.push(...this.restrictedSettings.workspace), this.restrictedSettings.workspaceFolder?.forEach(r => i.push(...r)), i = Tk(i), i.length && this.triggerConfigurationChange({
          keys: i,
          overrides: []
        }, {
          data: e,
          workspace: this.workspace
        }, 5);
      }
    }
    acquireInstantiationService(t) {
      this.instantiationService = t;
    }
    isSettingAppliedForAllProfiles(t) {
      const e = this.configurationRegistry.getConfigurationProperties()[t]?.scope;
      if (e && msn.includes(e)) return !0;
      const n = this.getValue(k8e) ?? [];
      return Array.isArray(n) && n.includes(t);
    }
    async createWorkspace(t) {
      return Eh(t) ? this.createMultiFolderWorkspace(t) : Kl(t) ? this.createSingleFolderWorkspace(t) : this.createEmptyWorkspace(t);
    }
    async createMultiFolderWorkspace(t) {
      await this.workspaceConfiguration.initialize({
        id: t.id,
        configPath: t.configPath
      }, this.isWorkspaceTrusted);
      const e = t.configPath,
        n = $Ei(this.workspaceConfiguration.getFolders(), e, this.uriIdentityService.extUri),
        i = t.id,
        r = new Jcu(i, n, this.workspaceConfiguration.isTransient(), e, s => this.uriIdentityService.extUri.ignorePathCasing(s));
      return r.initialized = this.workspaceConfiguration.initialized, r;
    }
    createSingleFolderWorkspace(t) {
      const e = new Jcu(t.id, [I1r(t.uri)], !1, null, n => this.uriIdentityService.extUri.ignorePathCasing(n));
      return e.initialized = !0, e;
    }
    createEmptyWorkspace(t) {
      const e = new Jcu(t.id, [], !1, null, n => this.uriIdentityService.extUri.ignorePathCasing(n));
      return e.initialized = !0, Promise.resolve(e);
    }
    checkAndMarkWorkspaceComplete(t) {
      !this.completeWorkspaceBarrier.isOpen() && this.workspace.initialized && (this.completeWorkspaceBarrier.open(), this.validateWorkspaceFoldersAndReload(t));
    }
    async updateWorkspaceAndInitializeConfiguration(t, e) {
      const n = !!this.workspace;
      let i,
        r,
        s = [];
      if (n ? (i = this.getWorkbenchState(), r = this.workspace.configuration ? this.workspace.configuration.fsPath : void 0, s = this.workspace.folders, this.workspace.update(t)) : this.workspace = t, await this.initializeConfiguration(e), n) {
        const o = this.getWorkbenchState();
        i && o !== i && this._onDidChangeWorkbenchState.fire(o);
        const a = this.workspace.configuration ? this.workspace.configuration.fsPath : void 0;
        (r && a !== r || o !== i) && this._onDidChangeWorkspaceName.fire();
        const l = this.compareFolders(s, this.workspace.folders);
        l && (l.added.length || l.removed.length || l.changed.length) && (this.logWorkspaceFoldersChanged("initializeWorkspace", l, s.length, this.workspace.folders, !1), await this.handleWillChangeWorkspaceFolders(l, !1), this._onDidChangeWorkspaceFolders.fire(l));
      }
      this.localUserConfiguration.hasTasksLoaded || this._register(_4(Ut, () => this.reloadLocalUserConfiguration(!1, this._configuration.localUserConfiguration)));
    }
    compareFolders(t, e) {
      const n = {
        added: [],
        removed: [],
        changed: []
      };
      n.added = e.filter(i => !t.some(r => i.uri.toString() === r.uri.toString()));
      for (let i = 0; i < t.length; i++) {
        const r = t[i];
        let s = 0;
        for (s = 0; s < e.length && r.uri.toString() !== e[s].uri.toString(); s++);
        s < e.length ? (i !== s || r.name !== e[s].name) && n.changed.push(r) : n.removed.push(r);
      }
      return n;
    }
    async initializeConfiguration(t) {
      await this.defaultConfiguration.initialize();
      const e = this.policyConfiguration.initialize(),
        n = this.applicationConfiguration ? this.applicationConfiguration.initialize() : Promise.resolve(WP.createEmptyModel(this.logService)),
        i = async () => {
          ad("code/willInitUserConfiguration");
          const a = await Promise.all([this.localUserConfiguration.initialize(), this.remoteUserConfiguration ? this.remoteUserConfiguration.initialize() : Promise.resolve(WP.createEmptyModel(this.logService))]);
          if (this.applicationConfiguration) {
            const l = await n;
            a[0] = this.localUserConfiguration.reparse({
              exclude: l.getValue(k8e)
            });
          }
          return ad("code/didInitUserConfiguration"), a;
        },
        [, r, [s, o]] = await Promise.all([e, n, i()]);
      this.remoteUserConfiguration && !this.initRemoteUserConfigurationBarrier.isOpen() && this.initRemoteUserConfigurationBarrier.open(), ad("code/willInitWorkspaceConfiguration"), await this.loadConfiguration(r, s, o, t), ad("code/didInitWorkspaceConfiguration");
    }
    reloadDefaultConfiguration() {
      this.onDefaultConfigurationChanged(this.defaultConfiguration.reload());
    }
    async reloadApplicationConfiguration(t) {
      if (!this.applicationConfiguration) return WP.createEmptyModel(this.logService);
      const e = await this.applicationConfiguration.loadConfiguration();
      return t || this.onApplicationConfigurationChanged(e), e;
    }
    async reloadUserConfiguration() {
      const [t, e] = await Promise.all([this.reloadLocalUserConfiguration(!0), this.reloadRemoteUserConfiguration(!0)]);
      return {
        local: t,
        remote: e
      };
    }
    async reloadLocalUserConfiguration(t, e) {
      const n = await this.localUserConfiguration.reload(e);
      return t || this.onLocalUserConfigurationChanged(n), n;
    }
    async reloadRemoteUserConfiguration(t) {
      if (this.remoteUserConfiguration) {
        const e = await this.remoteUserConfiguration.reload();
        return t || this.onRemoteUserConfigurationChanged(e), e;
      }
      return WP.createEmptyModel(this.logService);
    }
    async reloadWorkspaceConfiguration() {
      const t = this.getWorkbenchState();
      if (t === 2) return this.onWorkspaceFolderConfigurationChanged(this.workspace.folders[0]);
      if (t === 3) return this.workspaceConfiguration.reload().then(() => this.onWorkspaceConfigurationChanged(!1));
    }
    reloadWorkspaceFolderConfiguration(t) {
      return this.onWorkspaceFolderConfigurationChanged(t);
    }
    async loadConfiguration(t, e, n, i) {
      this.cachedFolderConfigs.clearAndDisposeAll();
      const r = this.workspace.folders,
        s = await this.loadFolderConfigurations(r),
        o = this.getWorkspaceConfigurationModel(s),
        a = new od();
      s.forEach((c, u) => a.set(r[u].uri, c));
      const l = this._configuration;
      if (this._configuration = new dey(this.defaultConfiguration.configurationModel, this.policyConfiguration.configurationModel, t, e, n, o, a, WP.createEmptyModel(this.logService), new od(), this.workspace, this.logService), this.initialized = !0, i) {
        const c = this._configuration.compare(l);
        this.triggerConfigurationChange(c, {
          data: l.toData(),
          workspace: this.workspace
        }, 5);
      }
      this.updateRestrictedSettings();
    }
    getWorkspaceConfigurationModel(t) {
      switch (this.getWorkbenchState()) {
        case 2:
          return t[0];
        case 3:
          return this.workspaceConfiguration.getConfiguration();
        default:
          return WP.createEmptyModel(this.logService);
      }
    }
    onUserDataProfileChanged(t) {
      t.join((async () => {
        const e = [];
        e.push(this.localUserConfiguration.reset(t.profile.settingsResource, t.profile.tasksResource, {
          scopes: mey(t.profile, !!this.remoteUserConfiguration)
        })), (t.previous.isDefault !== t.profile.isDefault || !!t.previous.useDefaultFlags?.settings != !!t.profile.useDefaultFlags?.settings) && (this.createApplicationConfiguration(), this.applicationConfiguration && e.push(this.reloadApplicationConfiguration(!0)));
        let [n, i] = await Promise.all(e);
        i = i ?? this._configuration.applicationConfiguration, this.applicationConfiguration && (n = this.localUserConfiguration.reparse({
          exclude: i.getValue(k8e)
        })), await this.loadConfiguration(i, n, this._configuration.remoteUserConfiguration, !0);
      })());
    }
    onDefaultConfigurationChanged(t, e) {
      if (this.workspace) {
        const n = this._configuration.toData(),
          i = this._configuration.compareAndUpdateDefaultConfiguration(t, e);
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
    onPolicyConfigurationChanged(t) {
      const e = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        n = this._configuration.compareAndUpdatePolicyConfiguration(t);
      this.triggerConfigurationChange(n, e, 7);
    }
    onApplicationConfigurationChanged(t) {
      const e = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        n = this._configuration.applicationConfiguration.getValue(k8e) ?? [],
        i = this._configuration.compareAndUpdateApplicationConfiguration(t),
        r = this.getValue(k8e) ?? [],
        s = this.configurationRegistry.getConfigurationProperties(),
        o = [];
      for (const a of i.keys) {
        const l = s[a]?.scope;
        if (l && msn.includes(l)) {
          if (o.push(a), a === k8e) {
            for (const c of n) r.includes(c) || o.push(c);
            for (const c of r) n.includes(c) || o.push(c);
          }
        } else r.includes(a) && o.push(a);
      }
      i.keys = o, i.keys.includes(k8e) && this._configuration.updateLocalUserConfiguration(this.localUserConfiguration.reparse({
        exclude: r
      })), this.triggerConfigurationChange(i, e, 2);
    }
    onLocalUserConfigurationChanged(t) {
      const e = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        n = this._configuration.compareAndUpdateLocalUserConfiguration(t);
      this.triggerConfigurationChange(n, e, 2);
    }
    onRemoteUserConfigurationChanged(t) {
      const e = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        n = this._configuration.compareAndUpdateRemoteUserConfiguration(t);
      this.triggerConfigurationChange(n, e, 2);
    }
    async onWorkspaceConfigurationChanged(t) {
      if (this.workspace && this.workspace.configuration) {
        let e = $Ei(this.workspaceConfiguration.getFolders(), this.workspace.configuration, this.uriIdentityService.extUri);
        if (this.workspace.initialized) {
          const {
            added: n,
            removed: i,
            changed: r
          } = this.compareFolders(this.workspace.folders, e);
          n.length || i.length || r.length ? e = await this.toValidWorkspaceFolders(e) : e = this.workspace.folders;
        }
        await this.updateWorkspaceConfiguration(e, this.workspaceConfiguration.getConfiguration(), t);
      }
    }
    updateRestrictedSettings() {
      const t = [],
        e = this.configurationRegistry.getConfigurationProperties(),
        n = Object.keys(e).filter(p => e[p].restricted).sort((p, f) => p.localeCompare(f)),
        i = W4t(n, this._restrictedSettings.default, (p, f) => p.localeCompare(f));
      t.push(...i.added, ...i.removed);
      const r = (this.applicationConfiguration?.getRestrictedSettings() || []).sort((p, f) => p.localeCompare(f)),
        s = W4t(r, this._restrictedSettings.application || [], (p, f) => p.localeCompare(f));
      t.push(...s.added, ...s.removed);
      const o = this.localUserConfiguration.getRestrictedSettings().sort((p, f) => p.localeCompare(f)),
        a = W4t(o, this._restrictedSettings.userLocal || [], (p, f) => p.localeCompare(f));
      t.push(...a.added, ...a.removed);
      const l = (this.remoteUserConfiguration?.getRestrictedSettings() || []).sort((p, f) => p.localeCompare(f)),
        c = W4t(l, this._restrictedSettings.userRemote || [], (p, f) => p.localeCompare(f));
      t.push(...c.added, ...c.removed);
      const u = new od();
      for (const p of this.workspace.folders) {
        const g = (this.cachedFolderConfigs.get(p.uri)?.getRestrictedSettings() || []).sort((y, S) => y.localeCompare(S));
        g.length && u.set(p.uri, g);
        const _ = this._restrictedSettings.workspaceFolder?.get(p.uri) || [],
          b = W4t(g, _, (y, S) => y.localeCompare(S));
        t.push(...b.added, ...b.removed);
      }
      const d = this.getWorkbenchState() === 3 ? this.workspaceConfiguration.getRestrictedSettings().sort((p, f) => p.localeCompare(f)) : this.workspace.folders[0] ? u.get(this.workspace.folders[0].uri) || [] : [],
        h = W4t(d, this._restrictedSettings.workspace || [], (p, f) => p.localeCompare(f));
      t.push(...h.added, ...h.removed), t.length && (this._restrictedSettings = {
        default: n,
        application: r.length ? r : void 0,
        userLocal: o.length ? o : void 0,
        userRemote: l.length ? l : void 0,
        workspace: d.length ? d : void 0,
        workspaceFolder: u.size ? u : void 0
      }, this._onDidChangeRestrictedSettings.fire(this.restrictedSettings));
    }
    async updateWorkspaceConfiguration(t, e, n) {
      const i = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        r = this._configuration.compareAndUpdateWorkspaceConfiguration(e),
        s = this.compareFolders(this.workspace.folders, t);
      if (s.added.length || s.removed.length || s.changed.length) {
        this.logWorkspaceFoldersChanged("updateWorkspaceConfiguration", s, this.workspace.folders.length, t, n), this.workspace.folders = t;
        const o = await this.onFoldersChanged();
        await this.handleWillChangeWorkspaceFolders(s, n), this.triggerConfigurationChange(o, i, 6), this._onDidChangeWorkspaceFolders.fire(s);
      } else this.triggerConfigurationChange(r, i, 5);
      this.updateRestrictedSettings();
    }
    logWorkspaceFoldersChanged(t, e, n, i, r) {
      this.logService.info("[WorkspaceService] Workspace folders changed", JSON.stringify({
        source: t,
        workspaceId: this.workspace.id,
        workbenchState: this.getWorkbenchState(),
        fromCache: r,
        workspaceInitialized: this.workspace.initialized,
        workspaceConfigurationInitialized: this.workspaceConfiguration.initialized,
        hasWorkspaceConfiguration: this.workspace.configuration !== null,
        previousFolderCount: n,
        nextFolderCount: i.length,
        addedCount: e.added.length,
        removedCount: e.removed.length,
        changedCount: e.changed.length
      }));
    }
    async handleWillChangeWorkspaceFolders(t, e) {
      const n = [];
      this._onWillChangeWorkspaceFolders.fire({
        join(i) {
          n.push(i);
        },
        changes: t,
        fromCache: e
      });
      try {
        await x_.settled(n);
      } catch {}
    }
    async onWorkspaceFolderConfigurationChanged(t) {
      const [e] = await this.loadFolderConfigurations([t]),
        n = {
          data: this._configuration.toData(),
          workspace: this.workspace
        },
        i = this._configuration.compareAndUpdateFolderConfiguration(t.uri, e);
      if (this.getWorkbenchState() === 2) {
        const r = this._configuration.compareAndUpdateWorkspaceConfiguration(e);
        this.triggerConfigurationChange(aey(i, r), n, 5);
      } else this.triggerConfigurationChange(i, n, 6);
      this.updateRestrictedSettings();
    }
    async onFoldersChanged() {
      const t = [];
      for (const n of this.cachedFolderConfigs.keys()) this.workspace.folders.filter(i => i.uri.toString() === n.toString())[0] || (this.cachedFolderConfigs.deleteAndDispose(n), t.push(this._configuration.compareAndDeleteFolderConfiguration(n)));
      const e = this.workspace.folders.filter(n => !this.cachedFolderConfigs.has(n.uri));
      return e.length && (await this.loadFolderConfigurations(e)).forEach((i, r) => {
        t.push(this._configuration.compareAndUpdateFolderConfiguration(e[r].uri, i));
      }), aey(...t);
    }
    loadFolderConfigurations(t) {
      return Promise.all([...t.map(e => {
        let n = this.cachedFolderConfigs.get(e.uri);
        return n || (n = new g3x(!this.initialized, e, Jzi, this.getWorkbenchState(), this.isWorkspaceTrusted, this.fileService, this.uriIdentityService, this.logService, this.configurationCache), n.addRelated(n.onDidChange(() => this.onWorkspaceFolderConfigurationChanged(e))), this.cachedFolderConfigs.set(e.uri, n)), n.loadConfiguration();
      })]);
    }
    async validateWorkspaceFoldersAndReload(t) {
      const e = await this.toValidWorkspaceFolders(this.workspace.folders),
        {
          removed: n
        } = this.compareFolders(this.workspace.folders, e);
      n.length && (await this.updateWorkspaceConfiguration(e, this.workspaceConfiguration.getConfiguration(), t));
    }
    async toValidWorkspaceFolders(t) {
      const e = [];
      for (const n of t) {
        try {
          if (!(await this.fileService.stat(n.uri)).isDirectory) continue;
        } catch (i) {
          this.logService.warn(`Ignoring the error while validating workspace folder ${n.uri.toString()} - ${Gg(i)}`);
        }
        e.push(n);
      }
      return e;
    }
    async writeConfigurationValue(t, e, n, i, r) {
      if (!this.instantiationService) throw new Error("Cannot write configuration because the configuration service is not yet ready to accept writes.");
      if (n === 7) throw new Error("Invalid configuration target");
      if (n === 8) {
        const o = {
          data: this._configuration.toData(),
          workspace: this.workspace
        };
        this._configuration.updateValue(t, e, i), this.triggerConfigurationChange({
          keys: i?.overrideIdentifiers?.length ? [REd(i.overrideIdentifiers), t] : [t],
          overrides: i?.overrideIdentifiers?.length ? i.overrideIdentifiers.map(a => [a, [t]]) : []
        }, o, n);
        return;
      }
      const s = this.toEditableConfigurationTarget(n, t);
      if (!s) throw new Error("Invalid configuration target");
      if (s === 2 && !this.remoteUserConfiguration) throw new Error("Invalid configuration target");
      if (i?.overrideIdentifiers?.length && i.overrideIdentifiers.length > 1) {
        const o = this.getConfigurationModelForEditableConfigurationTarget(s, i.resource);
        if (o) {
          const a = i.overrideIdentifiers.sort(),
            l = o.overrides.find(c => dm([...c.identifiers].sort(), a));
          l && (i.overrideIdentifiers = l.identifiers);
        }
      }
      switch (this.configurationEditing = this.configurationEditing ?? this.createConfigurationEditingService(this.instantiationService), await (await this.configurationEditing).writeConfiguration(s, {
        key: t,
        value: e
      }, {
        scopes: i,
        ...r
      }), s) {
        case 1:
          this.applicationConfiguration && this.isSettingAppliedForAllProfiles(t) ? await this.reloadApplicationConfiguration() : await this.reloadLocalUserConfiguration();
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
    async createConfigurationEditingService(t) {
      const e = (await this.remoteAgentService.getEnvironment())?.settingsPath ?? null;
      return t.createInstance(Qcu, e);
    }
    getConfigurationModelForEditableConfigurationTarget(t, e) {
      switch (t) {
        case 1:
          return this._configuration.localUserConfiguration;
        case 2:
          return this._configuration.remoteUserConfiguration;
        case 3:
          return this._configuration.workspaceConfiguration;
        case 4:
          return e ? this._configuration.folderConfigurations.get(e) : void 0;
      }
    }
    getConfigurationModel(t, e) {
      switch (t) {
        case 3:
          return this._configuration.localUserConfiguration;
        case 4:
          return this._configuration.remoteUserConfiguration;
        case 5:
          return this._configuration.workspaceConfiguration;
        case 6:
          return e ? this._configuration.folderConfigurations.get(e) : void 0;
        default:
          return;
      }
    }
    deriveConfigurationTargets(t, e, n) {
      if (Jh(e, n.value)) return [];
      const i = [];
      return n.workspaceFolderValue !== void 0 && i.push(6), n.workspaceValue !== void 0 && i.push(5), n.userRemoteValue !== void 0 && i.push(4), n.userLocalValue !== void 0 && i.push(3), n.applicationValue !== void 0 && i.push(1), e === void 0 ? i : [i[0] || 2];
    }
    triggerConfigurationChange(t, e, n) {
      if (t.keys.length) {
        n !== 7 && this.logService.debug(`Configuration keys changed in ${Ks1(n)} target`, ...t.keys);
        const i = new r3x(t, e, this._configuration, this.workspace, this.logService);
        i.source = n, this._onDidChangeConfiguration.fire(i);
      }
    }
    toEditableConfigurationTarget(t, e) {
      if (t === 1) return 1;
      if (t === 2) {
        if (this.remoteUserConfiguration) {
          const n = this.configurationRegistry.getConfigurationProperties()[e]?.scope;
          if (n === 2 || n === 7 || n === 3 || this.inspect(e).userRemoteValue !== void 0) return 2;
        }
        return 1;
      }
      return t === 3 ? 1 : t === 4 ? 2 : t === 5 ? 3 : t === 6 ? 4 : null;
    }
  },
  Yno = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.workspaceContextService = t, this.environmentService = e, this.workspaceTrustManagementService = n, i.whenInstalledExtensionsRegistered().then(() => {
        if (this._store.isDisposed) return;
        this.registerConfigurationSchemas();
        const s = Ui.as(_p.Configuration),
          o = this._register(new OI(50));
        this._register(sn.any(s.onDidUpdateConfiguration, s.onDidSchemaChange, n.onDidChangeTrust)(() => o.trigger(() => this.registerConfigurationSchemas(), r.phase === 4 ? void 0 : 2500)));
      });
    }
    registerConfigurationSchemas() {
      const t = {
          properties: Rte.properties,
          patternProperties: Rte.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        e = this.environmentService.remoteAuthority ? {
          properties: Object.assign({}, Mfn.properties, I$e.properties, RAe.properties),
          patternProperties: Rte.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        } : t,
        n = {
          properties: Object.assign({}, nBt.properties, E$e.properties, I$e.properties, RAe.properties),
          patternProperties: Rte.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        i = {
          properties: Object.assign({}, Dfn.properties, nBt.properties, E$e.properties, I$e.properties, RAe.properties),
          patternProperties: Rte.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        r = {
          properties: Object.assign({}, this.checkAndFilterPropertiesRequiringTrust(E$e.properties), this.checkAndFilterPropertiesRequiringTrust(I$e.properties), this.checkAndFilterPropertiesRequiringTrust(RAe.properties)),
          patternProperties: Rte.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        s = {
          properties: Object.keys(Rte.properties).reduce((l, c) => (l[c] = Object.assign({
            deprecationMessage: void 0
          }, Rte.properties[c]), l), {}),
          patternProperties: Object.keys(Rte.patternProperties).reduce((l, c) => (l[c] = Object.assign({
            deprecationMessage: void 0
          }, Rte.patternProperties[c]), l), {}),
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        },
        o = this.workspaceContextService.getWorkbenchState() === 3 ? {
          properties: Object.assign({}, this.checkAndFilterPropertiesRequiringTrust(E$e.properties), this.checkAndFilterPropertiesRequiringTrust(RAe.properties)),
          patternProperties: Rte.patternProperties,
          additionalProperties: !0,
          allowTrailingCommas: !0,
          allowComments: !0
        } : r,
        a = {
          type: "object",
          description: D(12252, null),
          properties: Object.assign({}, this.filterDefaultOverridableProperties(E$e.properties), this.filterDefaultOverridableProperties(I$e.properties), this.filterDefaultOverridableProperties(RAe.properties)),
          patternProperties: {
            [x$e]: {
              type: "object",
              default: {},
              $ref: btt
            }
          },
          additionalProperties: !1
        };
      this.registerSchemas({
        defaultSettingsSchema: s,
        userSettingsSchema: e,
        profileSettingsSchema: n,
        machineSettingsSchema: i,
        workspaceSettingsSchema: r,
        folderSettingsSchema: o,
        configDefaultsSchema: a
      });
    }
    registerSchemas(t) {
      const e = Ui.as(w8.JSONContribution);
      e.registerSchema($WE, t.defaultSettingsSchema), e.registerSchema(HWE, t.userSettingsSchema), e.registerSchema(WWE, t.profileSettingsSchema), e.registerSchema(GWE, t.machineSettingsSchema), e.registerSchema(Bkb, t.workspaceSettingsSchema), e.registerSchema(qWE, t.folderSettingsSchema), e.registerSchema(O4o, t.configDefaultsSchema);
    }
    checkAndFilterPropertiesRequiringTrust(t) {
      if (this.workspaceTrustManagementService.isWorkspaceTrusted()) return t;
      const e = {};
      return Object.entries(t).forEach(([n, i]) => {
        i.restricted || (e[n] = i);
      }), e;
    }
    filterDefaultOverridableProperties(t) {
      const e = {};
      return Object.entries(t).forEach(([n, i]) => {
        i.disallowConfigurationDefault || (e[n] = i);
      }), e;
    }
  };