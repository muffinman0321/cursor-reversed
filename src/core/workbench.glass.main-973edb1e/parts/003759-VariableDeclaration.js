var o3x = class extends at {
    constructor(t) {
      super(), this.logService = t, this._onDidChangeConfiguration = this._register(new Ze()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = WP.createEmptyModel(this.logService);
    }
    get configurationModel() {
      return this._configurationModel;
    }
    async initialize() {
      return this.resetConfigurationModel(), this._register(Ui.as(_p.Configuration).onDidUpdateConfiguration(({
        properties: t,
        defaultsOverrides: e
      }) => this.onDidUpdateConfiguration(Array.from(t), e))), this.configurationModel;
    }
    reload() {
      return this.resetConfigurationModel(), this.configurationModel;
    }
    onDidUpdateConfiguration(t, e) {
      this.updateConfigurationModel(t, Ui.as(_p.Configuration).getConfigurationProperties()), this._onDidChangeConfiguration.fire({
        defaults: this.configurationModel,
        properties: t
      });
    }
    getConfigurationDefaultOverrides() {
      return {};
    }
    resetConfigurationModel() {
      this._configurationModel = WP.createEmptyModel(this.logService);
      const t = Ui.as(_p.Configuration).getConfigurationProperties();
      this.updateConfigurationModel(Object.keys(t), t);
    }
    updateConfigurationModel(t, e) {
      const n = this.getConfigurationDefaultOverrides();
      for (const i of t) {
        const r = n[i],
          s = e[i];
        r !== void 0 ? this._configurationModel.setValue(i, r) : s ? this._configurationModel.setValue(i, Zh(s.default)) : this._configurationModel.removeValue(i);
      }
    }
  },
  a3x = class {
    constructor() {
      this.onDidChangeConfiguration = sn.None, this.configurationModel = WP.createEmptyModel(new vgd());
    }
    async initialize() {
      return this.configurationModel;
    }
  },
  Xcu = class extends at {
    constructor(t, e, n) {
      super(), this.defaultConfiguration = t, this.policyService = e, this.logService = n, this._onDidChangeConfiguration = this._register(new Ze()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = WP.createEmptyModel(this.logService), this.configurationRegistry = Ui.as(_p.Configuration);
    }
    get configurationModel() {
      return this._configurationModel;
    }
    async initialize() {
      return this.logService.trace("PolicyConfiguration#initialize"), this.update(await this.updatePolicyDefinitions(this.defaultConfiguration.configurationModel.keys), !1), this.update(await this.updatePolicyDefinitions(Object.keys(this.configurationRegistry.getExcludedConfigurationProperties())), !1), this._register(this.policyService.onDidChange(t => this.onDidChangePolicies(t))), this._register(this.defaultConfiguration.onDidChangeConfiguration(async ({
        properties: t
      }) => this.update(await this.updatePolicyDefinitions(t), !0))), this._configurationModel;
    }
    async updatePolicyDefinitions(t) {
      this.logService.trace("PolicyConfiguration#updatePolicyDefinitions", t);
      const e = {},
        n = [],
        i = this.configurationRegistry.getConfigurationProperties(),
        r = this.configurationRegistry.getExcludedConfigurationProperties();
      for (const s of t) {
        const o = i[s] ?? r[s];
        if (!o) {
          n.push(s);
          continue;
        }
        if (o.policy) {
          if (o.type !== "string" && o.type !== "number" && o.type !== "array" && o.type !== "object" && o.type !== "boolean") {
            this.logService.warn(`Policy ${o.policy.name} has unsupported type ${o.type}`);
            continue;
          }
          const {
            defaultValue: a,
            previewFeature: l
          } = o.policy;
          n.push(s), e[o.policy.name] = {
            type: o.type === "number" ? "number" : o.type === "boolean" ? "boolean" : "string",
            previewFeature: l,
            defaultValue: a
          };
        }
      }
      return NOe(e) || (await this.policyService.updatePolicyDefinitions(e)), n;
    }
    onDidChangePolicies(t) {
      this.logService.trace("PolicyConfiguration#onDidChangePolicies", t);
      const e = this.configurationRegistry.getPolicyConfigurations(),
        n = xm(t.map(i => e.get(i)));
      this.update(n, !0);
    }
    update(t, e) {
      this.logService.trace("PolicyConfiguration#update", t);
      const n = this.configurationRegistry.getConfigurationProperties(),
        i = this.configurationRegistry.getExcludedConfigurationProperties(),
        r = [],
        s = this._configurationModel.isEmpty();
      for (const o of t) {
        const a = n[o] ?? i[o],
          l = a?.policy?.name;
        if (l) {
          let c = this.policyService.getPolicyValue(l);
          if (Zo(c) && a.type !== "string") try {
            c = this.parse(c);
          } catch (u) {
            this.logService.error(`Error parsing policy value ${l}:`, sg(u));
            continue;
          }
          (s ? c !== void 0 : !Jh(this._configurationModel.getValue(o), c)) && r.push([o, c]);
        } else this._configurationModel.getValue(o) !== void 0 && r.push([o, void 0]);
      }
      if (r.length) {
        this.logService.trace("PolicyConfiguration#changed", r);
        const o = this._configurationModel;
        this._configurationModel = WP.createEmptyModel(this.logService);
        for (const a of o.keys) this._configurationModel.setValue(a, o.getValue(a));
        for (const [a, l] of r) l === void 0 ? this._configurationModel.removeValue(a) : this._configurationModel.setValue(a, l);
        e && this._onDidChangeConfiguration.fire(this._configurationModel);
      }
    }
    parse(t) {
      let e = {},
        n = null,
        i = [];
      const r = [],
        s = [];
      function o(l) {
        if (Array.isArray(i)) i.push(l);else if (n !== null) {
          if (i[n] !== void 0) throw new Error(`Duplicate property found: ${n}`);
          i[n] = l;
        }
      }
      if (t && (oVt(t, {
        onObjectBegin: () => {
          const l = {};
          o(l), r.push(i), i = l, n = null;
        },
        onObjectProperty: l => {
          n = l;
        },
        onObjectEnd: () => {
          i = r.pop();
        },
        onArrayBegin: () => {
          const l = [];
          o(l), r.push(i), i = l, n = null;
        },
        onArrayEnd: () => {
          i = r.pop();
        },
        onLiteralValue: o,
        onError: (l, c, u) => {
          s.push({
            error: l,
            offset: c,
            length: u
          });
        }
      }), e = i[0] || {}), s.length > 0) throw new Error(s.map(l => sg(l.error)).join(`
`));
      return e;
    }
  };
Xcu = Ae([F(1, cey), F(2, Ni)], Xcu), E(), sp(), ur(), Eo(), ho();
var zno = class extends eft {
    constructor(t, e) {
      super(t, e), this._folders = [], this._transient = !1, this._settingsModelParser = new eft(t, e), this._launchModel = WP.createEmptyModel(e), this._tasksModel = WP.createEmptyModel(e);
    }
    get folders() {
      return this._folders;
    }
    get transient() {
      return this._transient;
    }
    get settingsModel() {
      return this._settingsModelParser.configurationModel;
    }
    get launchModel() {
      return this._launchModel;
    }
    get tasksModel() {
      return this._tasksModel;
    }
    reparseWorkspaceSettings(t) {
      this._settingsModelParser.reparse(t);
    }
    getRestrictedWorkspaceSettings() {
      return this._settingsModelParser.restrictedConfigurations;
    }
    doParseRaw(t, e) {
      return this._folders = t.folders || [], this._transient = lP(t.transient) && t.transient, this._settingsModelParser.parseRaw(t.settings, e), this._launchModel = this.createConfigurationModelFrom(t, "launch"), this._tasksModel = this.createConfigurationModelFrom(t, "tasks"), super.doParseRaw(t, e);
    }
    createConfigurationModelFrom(t, e) {
      const n = t[e];
      if (n) {
        const i = zni(n, o => console.error(`Conflict in settings file ${this._name}: ${o}`)),
          r = Object.create(null);
        r[e] = i;
        const s = Object.keys(n).map(o => `${e}.${o}`);
        return new WP(r, s, [], void 0, this.logService);
      }
      return WP.createEmptyModel(this.logService);
    }
  },
  uey = class extends eft {
    constructor(t, e, n) {
      super(t, n), this.scope = e;
    }
    doParseRaw(t, e) {
      const n = zni(t, s => console.error(`Conflict in settings file ${this._name}: ${s}`)),
        i = Object.create(null);
      i[this.scope] = n;
      const r = Object.keys(t).map(s => `${this.scope}.${s}`);
      return {
        contents: i,
        keys: r,
        overrides: []
      };
    }
  },
  dey = class extends oey {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(t, e, n, i, r, s, o, a, l, u), this._workspace = c;
    }
    getValue(t, e = {}) {
      return super.getValue(t, e, this._workspace);
    }
    inspect(t, e = {}) {
      return super.inspect(t, e, this._workspace);
    }
    keys() {
      return super.keys(this._workspace);
    }
    compareAndDeleteFolderConfiguration(t) {
      return this._workspace && this._workspace.folders.length > 0 && this._workspace.folders[0].uri.toString() === t.toString() ? {
        keys: [],
        overrides: []
      } : super.compareAndDeleteFolderConfiguration(t);
    }
    compare(t) {
      const e = (s, o, a) => {
          const l = [];
          return l.push(...o.filter(c => s.indexOf(c) === -1)), l.push(...s.filter(c => o.indexOf(c) === -1)), l.push(...s.filter(c => o.indexOf(c) === -1 ? !1 : Jh(this.getValue(c, {
            overrideIdentifier: a
          }), t.getValue(c, {
            overrideIdentifier: a
          })) ? this._workspace && this._workspace.folders.some(u => !Jh(this.getValue(c, {
            resource: u.uri,
            overrideIdentifier: a
          }), t.getValue(c, {
            resource: u.uri,
            overrideIdentifier: a
          }))) : !0)), l;
        },
        n = e(this.allKeys(), t.allKeys()),
        i = [],
        r = Tk([...this.allOverrideIdentifiers(), ...t.allOverrideIdentifiers()]);
      for (const s of r) {
        const o = e(this.getAllKeysForOverrideIdentifier(s), t.getAllKeysForOverrideIdentifier(s), s);
        o.length && i.push([s, o]);
      }
      return {
        keys: n,
        overrides: i
      };
    }
  };
To(), Jf(), HD(), E(), Lt(), PM(), HTt(), Xn(), To(), wr(), y_(), fs(), Pm(), Jf(), $o(), Gs(), jM(), zp(), Js(), $j(), wy(), Rw(), s2(), bi(), ZI();
var hey = class extends uD {
    constructor(t, e) {
      super(t), this.code = e;
    }
  },
  Qcu = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      this.remoteSettingsResource = t, this.configurationService = e, this.contextService = n, this.userDataProfileService = i, this.userDataProfilesService = r, this.fileService = s, this.textModelResolverService = o, this.textFileService = a, this.notificationService = l, this.preferencesService = c, this.editorService = u, this.uriIdentityService = d, this.filesConfigurationService = h, this.queue = new Rke();
    }
    async writeConfiguration(t, e, n = {}) {
      const i = this.getConfigurationEditOperation(t, e, n.scopes || {});
      return this.queue.queue(async () => {
        try {
          await this.doWriteConfiguration(i, n);
        } catch (r) {
          if (n.donotNotifyError) throw r;
          await this.onError(r, i, n.scopes);
        }
      });
    }
    async doWriteConfiguration(t, e) {
      await this.validate(t.target, t, !e.handleDirtyFile, e.scopes || {});
      const n = t.resource,
        i = await this.resolveModelReference(n);
      try {
        const r = this.getFormattingOptions(i.object.textEditorModel);
        await this.updateConfiguration(t, i.object.textEditorModel, r, e);
      } finally {
        i.dispose();
      }
    }
    async updateConfiguration(t, e, n, i) {
      if (this.hasParseErrors(e.getValue(), t)) throw this.toConfigurationEditingError(11, t.target, t);
      if (this.textFileService.isDirty(e.uri) && i.handleDirtyFile) switch (i.handleDirtyFile) {
        case "save":
          await this.save(e, t);
          break;
        case "revert":
          await this.textFileService.revert(e.uri);
          break;
      }
      const r = this.getEdits(t, e.getValue(), n)[0];
      if (r) {
        let s;
        try {
          s = this.filesConfigurationService.enableAutoSaveAfterShortDelay(e.uri), this.applyEditsToBuffer(r, e) && (await this.save(e, t));
        } finally {
          s?.dispose();
        }
      }
    }
    async save(t, e) {
      try {
        await this.textFileService.save(t.uri, {
          ignoreErrorHandler: !0
        });
      } catch (n) {
        throw n.fileOperationResult === 3 ? this.toConfigurationEditingError(10, e.target, e) : new hey(D(12254, null, this.stringifyTarget(e.target), n.message), 13);
      }
    }
    applyEditsToBuffer(t, e) {
      const n = e.getPositionAt(t.offset),
        i = e.getPositionAt(t.offset + t.length),
        r = new zt(n.lineNumber, n.column, i.lineNumber, i.column),
        s = e.getValueInRange(r);
      if (t.content !== s) {
        const o = s ? Ak.replace(r, t.content) : Ak.insert(n, t.content);
        return e.pushEditOperations([new _u(n.lineNumber, n.column, n.lineNumber, n.column)], [o], () => []), !0;
      }
      return !1;
    }
    getEdits({
      value: t,
      jsonPath: e
    }, n, i) {
      return e.length ? Ape(n, e, t, i) : [{
        content: JSON.stringify(t, null, i.insertSpaces && i.tabSize ? " ".repeat(i.tabSize) : "	"),
        length: n.length,
        offset: 0
      }];
    }
    getFormattingOptions(t) {
      const {
          insertSpaces: e,
          tabSize: n
        } = t.getOptions(),
        i = t.getEOL();
      return {
        insertSpaces: e,
        tabSize: n,
        eol: i
      };
    }
    async onError(t, e, n) {
      switch (t.code) {
        case 11:
          this.onInvalidConfigurationError(t, e);
          break;
        case 9:
          this.onConfigurationFileDirtyError(t, e, n);
          break;
        case 10:
          return this.doWriteConfiguration(e, {
            scopes: n,
            handleDirtyFile: "revert"
          });
        default:
          this.notificationService.error(t.message);
      }
    }
    onInvalidConfigurationError(t, e) {
      const n = e.workspaceStandAloneConfigurationKey === B1e ? D(12255, null) : e.workspaceStandAloneConfigurationKey === C3t ? D(12256, null) : e.workspaceStandAloneConfigurationKey === aQe ? D(12257, null) : null;
      n ? this.notificationService.prompt(ii.Error, t.message, [{
        label: n,
        run: () => this.openFile(e.resource)
      }]) : this.notificationService.prompt(ii.Error, t.message, [{
        label: D(12258, null),
        run: () => this.openSettings(e)
      }]);
    }
    onConfigurationFileDirtyError(t, e, n) {
      const i = e.workspaceStandAloneConfigurationKey === B1e ? D(12259, null) : e.workspaceStandAloneConfigurationKey === C3t ? D(12260, null) : null;
      i ? this.notificationService.prompt(ii.Error, t.message, [{
        label: D(12261, null),
        run: () => {
          const r = e.key ? `${e.workspaceStandAloneConfigurationKey}.${e.key}` : e.workspaceStandAloneConfigurationKey;
          this.writeConfiguration(e.target, {
            key: r,
            value: e.value
          }, {
            handleDirtyFile: "save",
            scopes: n
          });
        }
      }, {
        label: i,
        run: () => this.openFile(e.resource)
      }]) : this.notificationService.prompt(ii.Error, t.message, [{
        label: D(12262, null),
        run: () => this.writeConfiguration(e.target, {
          key: e.key,
          value: e.value
        }, {
          handleDirtyFile: "save",
          scopes: n
        })
      }, {
        label: D(12263, null),
        run: () => this.openSettings(e)
      }]);
    }
    openSettings(t) {
      const e = {
        jsonEditor: !0
      };
      switch (t.target) {
        case 1:
          this.preferencesService.openUserSettings(e);
          break;
        case 2:
          this.preferencesService.openRemoteSettings(e);
          break;
        case 3:
          this.preferencesService.openWorkspaceSettings(e);
          break;
        case 4:
          if (t.resource) {
            const n = this.contextService.getWorkspaceFolder(t.resource);
            n && this.preferencesService.openFolderSettings({
              folderUri: n.uri,
              jsonEditor: !0
            });
          }
          break;
      }
    }
    openFile(t) {
      this.editorService.openEditor({
        resource: t,
        options: {
          pinned: !0
        }
      });
    }
    toConfigurationEditingError(t, e, n) {
      const i = this.toErrorMessage(t, e, n);
      return new hey(i, t);
    }
    toErrorMessage(t, e, n) {
      switch (t) {
        case 12:
          return D(12264, null, n.key);
        case 0:
          return D(12265, null, this.stringifyTarget(e), n.key);
        case 1:
          return D(12266, null, n.key);
        case 2:
          return D(12267, null, n.key);
        case 3:
          return D(12268, null, n.key);
        case 4:
          return D(12269, null, n.key);
        case 5:
          return D(12270, null, n.key);
        case 6:
          return D(12271, null);
        case 7:
          return D(12272, null, n.key);
        case 8:
          return D(12273, null, this.stringifyTarget(e));
        case 11:
          {
            if (n.workspaceStandAloneConfigurationKey === B1e) return D(12274, null);
            if (n.workspaceStandAloneConfigurationKey === C3t) return D(12275, null);
            if (n.workspaceStandAloneConfigurationKey === aQe) return D(12276, null);
            switch (e) {
              case 1:
                return D(12277, null);
              case 2:
                return D(12278, null);
              case 3:
                return D(12279, null);
              case 4:
                {
                  let i = "<<unknown>>";
                  if (n.resource) {
                    const r = this.contextService.getWorkspaceFolder(n.resource);
                    r && (i = r.name);
                  }
                  return D(12280, null, i);
                }
              default:
                return "";
            }
          }
        case 9:
          {
            if (n.workspaceStandAloneConfigurationKey === B1e) return D(12281, null);
            if (n.workspaceStandAloneConfigurationKey === C3t) return D(12282, null);
            if (n.workspaceStandAloneConfigurationKey === aQe) return D(12283, null);
            switch (e) {
              case 1:
                return D(12284, null);
              case 2:
                return D(12285, null);
              case 3:
                return D(12286, null);
              case 4:
                {
                  let i = "<<unknown>>";
                  if (n.resource) {
                    const r = this.contextService.getWorkspaceFolder(n.resource);
                    r && (i = r.name);
                  }
                  return D(12287, null, i);
                }
              default:
                return "";
            }
          }
        case 10:
          if (n.workspaceStandAloneConfigurationKey === B1e) return D(12288, null);
          if (n.workspaceStandAloneConfigurationKey === C3t) return D(12289, null);
          if (n.workspaceStandAloneConfigurationKey === aQe) return D(12290, null);
          switch (e) {
            case 1:
              return D(12291, null);
            case 2:
              return D(12292, null);
            case 3:
              return D(12293, null);
            case 4:
              return D(12294, null);
          }
        case 13:
          return D(12295, null, this.stringifyTarget(e));
      }
    }
    stringifyTarget(t) {
      switch (t) {
        case 1:
          return D(12296, null);
        case 2:
          return D(12297, null);
        case 3:
          return D(12298, null);
        case 4:
          return D(12299, null);
        default:
          return "";
      }
    }
    defaultResourceValue(t) {
      const e = this.uriIdentityService.extUri.basename(t);
      switch (e.substr(0, e.length - this.uriIdentityService.extUri.extname(t).length)) {
        case B1e:
          return XWE;
        default:
          return "{}";
      }
    }
    async resolveModelReference(t) {
      return (await this.fileService.exists(t)) || (await this.textFileService.write(t, this.defaultResourceValue(t), {
        encoding: "utf8"
      })), this.textModelResolverService.createModelReference(t);
    }
    hasParseErrors(t, e) {
      if (e.workspaceStandAloneConfigurationKey && !e.key) return !1;
      const n = [];
      return VT(t, n, {
        allowTrailingComma: !0,
        allowEmptyContent: !0
      }), n.length > 0;
    }
    async validate(t, e, n, i) {
      if (this.configurationService.inspect(e.key).policyValue !== void 0) throw this.toConfigurationEditingError(12, t, e);
      const s = Ui.as(_p.Configuration).getConfigurationProperties()[e.key]?.scope;
      if (!e.workspaceStandAloneConfigurationKey && this.configurationService.keys().default.indexOf(e.key) < 0 && !fz.test(e.key) && e.value !== void 0) throw this.toConfigurationEditingError(0, t, e);
      if (e.workspaceStandAloneConfigurationKey && e.workspaceStandAloneConfigurationKey !== B1e && e.workspaceStandAloneConfigurationKey !== aQe && (t === 1 || t === 2)) throw this.toConfigurationEditingError(4, t, e);
      if ((t === 3 || t === 4) && this.contextService.getWorkbenchState() === 1) throw this.toConfigurationEditingError(8, t, e);
      if (t === 3 && !e.workspaceStandAloneConfigurationKey && !fz.test(e.key)) {
        if (s && msn.includes(s)) throw this.toConfigurationEditingError(1, t, e);
        if (s === 2) throw this.toConfigurationEditingError(2, t, e);
      }
      if (t === 4) {
        if (!e.resource) throw this.toConfigurationEditingError(6, t, e);
        if (!e.workspaceStandAloneConfigurationKey && !fz.test(e.key) && s !== void 0 && !rjc.includes(s)) throw this.toConfigurationEditingError(3, t, e);
      }
      if (i.overrideIdentifiers?.length && s !== 6) throw this.toConfigurationEditingError(7, t, e);
      if (!e.resource) throw this.toConfigurationEditingError(6, t, e);
      if (n && this.textFileService.isDirty(e.resource)) throw this.toConfigurationEditingError(9, t, e);
    }
    getConfigurationEditOperation(t, e, n) {
      if (e.key) {
        const l = t === 1 ? sjc : $Ks,
          c = Object.keys(l);
        for (const u of c) {
          const d = this.getConfigurationFileResource(t, u, l[u], n.resource, void 0),
            h = this.isWorkspaceConfigurationResource(d) || d?.fsPath === this.userDataProfileService.currentProfile.settingsResource.fsPath;
          if (e.key === u) {
            const f = h ? [u] : [];
            return {
              key: f[f.length - 1],
              jsonPath: f,
              value: e.value,
              resource: d ?? void 0,
              workspaceStandAloneConfigurationKey: u,
              target: t
            };
          }
          const p = `${u}.`;
          if (e.key.indexOf(p) === 0) {
            const f = h ? [u, e.key.substr(p.length)] : [e.key.substr(p.length)];
            return {
              key: f[f.length - 1],
              jsonPath: f,
              value: e.value,
              resource: d ?? void 0,
              workspaceStandAloneConfigurationKey: u,
              target: t
            };
          }
        }
      }
      const i = e.key,
        s = Ui.as(_p.Configuration).getConfigurationProperties()[i]?.scope;
      let o = n.overrideIdentifiers?.length ? [REd(n.overrideIdentifiers), i] : [i];
      if (t === 1 || t === 2) return {
        key: i,
        jsonPath: o,
        value: e.value,
        resource: this.getConfigurationFileResource(t, i, "", null, s) ?? void 0,
        target: t
      };
      const a = this.getConfigurationFileResource(t, i, jWE, n.resource, s);
      return this.isWorkspaceConfigurationResource(a) && (o = ["settings", ...o]), {
        key: i,
        jsonPath: o,
        value: e.value,
        resource: a ?? void 0,
        target: t
      };
    }
    isWorkspaceConfigurationResource(t) {
      const e = this.contextService.getWorkspace();
      return !!(e.configuration && t && e.configuration.fsPath === t.fsPath);
    }
    getConfigurationFileResource(t, e, n, i, r) {
      if (t === 1) return e === B1e ? this.userDataProfileService.currentProfile.tasksResource : !this.userDataProfileService.currentProfile.isDefault && this.configurationService.isSettingAppliedForAllProfiles(e) ? this.userDataProfilesService.defaultProfile.settingsResource : this.userDataProfileService.currentProfile.settingsResource;
      if (t === 2) return this.remoteSettingsResource;
      const s = this.contextService.getWorkbenchState();
      if (s !== 1) {
        const o = this.contextService.getWorkspace();
        if (t === 3) {
          if (s === 3) return o.configuration ?? null;
          if (s === 2) return o.folders[0].toResource(n);
        }
        if (t === 4 && i) {
          const a = this.contextService.getWorkspaceFolder(i);
          if (a) return a.toResource(n);
        }
      }
      return null;
    }
  };
Qcu = Ae([F(1, Fpt), F(2, kr), F(3, O0), F(4, dP), F(5, Vr), F(6, zh), F(7, lv), F(8, $r), F(9, xy), F(10, mr), F(11, rh), F(12, gT)], Qcu), E(), qt(), bi(), Ve(), Xn(), fs(), Jf(), sp(), yy(), Rr(), To(), Eo();
var pey = class Loo extends o3x {
  constructor(e, n, i) {
    super(i), this.configurationCache = e, this.configurationRegistry = Ui.as(_p.Configuration), this.cachedConfigurationDefaultsOverrides = {}, this.cacheKey = {
      type: "defaults",
      key: "configurationDefaultsOverrides"
    }, this.updateCache = !1, n.options?.configurationDefaults && this.configurationRegistry.registerDefaultConfigurations([{
      overrides: n.options.configurationDefaults
    }]);
  }
  getConfigurationDefaultOverrides() {
    return this.cachedConfigurationDefaultsOverrides;
  }
  async initialize() {
    return await this.initializeCachedConfigurationDefaultsOverrides(), super.initialize();
  }
  reload() {
    return this.updateCache = !0, this.cachedConfigurationDefaultsOverrides = {}, this.updateCachedConfigurationDefaultsOverrides(), super.reload();
  }
  hasCachedConfigurationDefaultsOverrides() {
    return !NOe(this.cachedConfigurationDefaultsOverrides);
  }
  initializeCachedConfigurationDefaultsOverrides() {
    return this.initiaizeCachedConfigurationDefaultsOverridesPromise || (this.initiaizeCachedConfigurationDefaultsOverridesPromise = (async () => {
      try {
        if (localStorage.getItem(Loo.DEFAULT_OVERRIDES_CACHE_EXISTS_KEY)) {
          const e = await this.configurationCache.read(this.cacheKey);
          e && (this.cachedConfigurationDefaultsOverrides = JSON.parse(e));
        }
      } catch {}
      this.cachedConfigurationDefaultsOverrides = Sg(this.cachedConfigurationDefaultsOverrides) ? this.cachedConfigurationDefaultsOverrides : {};
    })()), this.initiaizeCachedConfigurationDefaultsOverridesPromise;
  }
  onDidUpdateConfiguration(e, n) {
    super.onDidUpdateConfiguration(e, n), n && this.updateCachedConfigurationDefaultsOverrides();
  }
  async updateCachedConfigurationDefaultsOverrides() {
    if (!this.updateCache) return;
    const e = {},
      n = this.configurationRegistry.getConfigurationDefaultsOverrides();
    for (const [i, r] of n) !fz.test(i) && r.value !== void 0 && (e[i] = r.value);
    try {
      Object.keys(e).length ? (localStorage.setItem(Loo.DEFAULT_OVERRIDES_CACHE_EXISTS_KEY, "yes"), await this.configurationCache.write(this.cacheKey, JSON.stringify(e))) : (localStorage.removeItem(Loo.DEFAULT_OVERRIDES_CACHE_EXISTS_KEY), await this.configurationCache.remove(this.cacheKey));
    } catch {}
  }
};
pey.DEFAULT_OVERRIDES_CACHE_EXISTS_KEY = "DefaultOverridesCacheExists";