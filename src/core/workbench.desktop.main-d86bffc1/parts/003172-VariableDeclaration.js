var R$m = vn("policy"),
  TFa = class extends Ee {
    constructor() {
      super(...arguments), this.policyDefinitions = {}, this.policies = new Map(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
    }
    async updatePolicyDefinitions(e) {
      const t = Object.keys(this.policyDefinitions).length;
      return this.policyDefinitions = {
        ...e,
        ...this.policyDefinitions
      }, t !== Object.keys(this.policyDefinitions).length && (await this._updatePolicyDefinitions(this.policyDefinitions)), ba.reduce(this.policies.entries(), (n, [i, r]) => ({
        ...n,
        [i]: r
      }), {});
    }
    getPolicyValue(e) {
      return this.policies.get(e);
    }
    serialize() {
      return ba.reduce(Object.entries(this.policyDefinitions), (e, [t, n]) => ({
        ...e,
        [t]: {
          definition: n,
          value: this.policies.get(t)
        }
      }), {});
    }
  },
  WYk = class {
    constructor() {
      this.onDidChange = It.None, this.policyDefinitions = {};
    }
    async updatePolicyDefinitions() {
      return {};
    }
    getPolicyValue() {}
    serialize() {}
  };
pr(), ii(), YE();
var GYk = class extends Ee {
    constructor(e) {
      super(), this.logService = e, this._onDidChangeConfiguration = this._register(new be()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = QI.createEmptyModel(this.logService);
    }
    get configurationModel() {
      return this._configurationModel;
    }
    async initialize() {
      return this.resetConfigurationModel(), this._register(yn.as(gu.Configuration).onDidUpdateConfiguration(({
        properties: e,
        defaultsOverrides: t
      }) => this.onDidUpdateConfiguration(Array.from(e), t))), this.configurationModel;
    }
    reload() {
      return this.resetConfigurationModel(), this.configurationModel;
    }
    onDidUpdateConfiguration(e, t) {
      this.updateConfigurationModel(e, yn.as(gu.Configuration).getConfigurationProperties()), this._onDidChangeConfiguration.fire({
        defaults: this.configurationModel,
        properties: e
      });
    }
    getConfigurationDefaultOverrides() {
      return {};
    }
    resetConfigurationModel() {
      this._configurationModel = QI.createEmptyModel(this.logService);
      const e = yn.as(gu.Configuration).getConfigurationProperties();
      this.updateConfigurationModel(Object.keys(e), e);
    }
    updateConfigurationModel(e, t) {
      const n = this.getConfigurationDefaultOverrides();
      for (const i of e) {
        const r = n[i],
          s = t[i];
        r !== void 0 ? this._configurationModel.setValue(i, r) : s ? this._configurationModel.setValue(i, lu(s.default)) : this._configurationModel.removeValue(i);
      }
    }
  },
  jYk = class {
    constructor() {
      this.onDidChangeConfiguration = It.None, this.configurationModel = QI.createEmptyModel(new X$c());
    }
    async initialize() {
      return this.configurationModel;
    }
  },
  EFa = class extends Ee {
    constructor(e, t, n) {
      super(), this.defaultConfiguration = e, this.policyService = t, this.logService = n, this._onDidChangeConfiguration = this._register(new be()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = QI.createEmptyModel(this.logService), this.configurationRegistry = yn.as(gu.Configuration);
    }
    get configurationModel() {
      return this._configurationModel;
    }
    async initialize() {
      return this.logService.trace("PolicyConfiguration#initialize"), this.update(await this.updatePolicyDefinitions(this.defaultConfiguration.configurationModel.keys), !1), this.update(await this.updatePolicyDefinitions(Object.keys(this.configurationRegistry.getExcludedConfigurationProperties())), !1), this._register(this.policyService.onDidChange(e => this.onDidChangePolicies(e))), this._register(this.defaultConfiguration.onDidChangeConfiguration(async ({
        properties: e
      }) => this.update(await this.updatePolicyDefinitions(e), !0))), this._configurationModel;
    }
    async updatePolicyDefinitions(e) {
      this.logService.trace("PolicyConfiguration#updatePolicyDefinitions", e);
      const t = {},
        n = [],
        i = this.configurationRegistry.getConfigurationProperties(),
        r = this.configurationRegistry.getExcludedConfigurationProperties();
      for (const s of e) {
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
            previewFeature: c
          } = o.policy;
          n.push(s), t[o.policy.name] = {
            type: o.type === "number" ? "number" : o.type === "boolean" ? "boolean" : "string",
            previewFeature: c,
            defaultValue: a
          };
        }
      }
      return Ofe(t) || (await this.policyService.updatePolicyDefinitions(t)), n;
    }
    onDidChangePolicies(e) {
      this.logService.trace("PolicyConfiguration#onDidChangePolicies", e);
      const t = this.configurationRegistry.getPolicyConfigurations(),
        n = id(e.map(i => t.get(i)));
      this.update(n, !0);
    }
    update(e, t) {
      this.logService.trace("PolicyConfiguration#update", e);
      const n = this.configurationRegistry.getConfigurationProperties(),
        i = this.configurationRegistry.getExcludedConfigurationProperties(),
        r = [],
        s = this._configurationModel.isEmpty();
      for (const o of e) {
        const a = n[o] ?? i[o],
          c = a?.policy?.name;
        if (c) {
          let l = this.policyService.getPolicyValue(c);
          if (ns(l) && a.type !== "string") try {
            l = this.parse(l);
          } catch (u) {
            this.logService.error(`Error parsing policy value ${c}:`, Wm(u));
            continue;
          }
          (s ? l !== void 0 : !Wd(this._configurationModel.getValue(o), l)) && r.push([o, l]);
        } else this._configurationModel.getValue(o) !== void 0 && r.push([o, void 0]);
      }
      if (r.length) {
        this.logService.trace("PolicyConfiguration#changed", r);
        const o = this._configurationModel;
        this._configurationModel = QI.createEmptyModel(this.logService);
        for (const a of o.keys) this._configurationModel.setValue(a, o.getValue(a));
        for (const [a, c] of r) c === void 0 ? this._configurationModel.removeValue(a) : this._configurationModel.setValue(a, c);
        t && this._onDidChangeConfiguration.fire(this._configurationModel);
      }
    }
    parse(e) {
      let t = {},
        n = null,
        i = [];
      const r = [],
        s = [];
      function o(c) {
        if (Array.isArray(i)) i.push(c);else if (n !== null) {
          if (i[n] !== void 0) throw new Error(`Duplicate property found: ${n}`);
          i[n] = c;
        }
      }
      if (e && (Nnt(e, {
        onObjectBegin: () => {
          const c = {};
          o(c), r.push(i), i = c, n = null;
        },
        onObjectProperty: c => {
          n = c;
        },
        onObjectEnd: () => {
          i = r.pop();
        },
        onArrayBegin: () => {
          const c = [];
          o(c), r.push(i), i = c, n = null;
        },
        onArrayEnd: () => {
          i = r.pop();
        },
        onLiteralValue: o,
        onError: (c, l, u) => {
          s.push({
            error: c,
            offset: l,
            length: u
          });
        }
      }), t = i[0] || {}), s.length > 0) throw new Error(s.map(c => Wm(c.error)).join(`
`));
      return t;
    }
  };
EFa = re([C(1, R$m), C(2, Gn)], EFa), I(), bu(), Sn(), Ir(), br();
var yMr = class extends Yje {
    constructor(e, t) {
      super(e, t), this._folders = [], this._transient = !1, this._settingsModelParser = new Yje(e, t), this._launchModel = QI.createEmptyModel(t), this._tasksModel = QI.createEmptyModel(t);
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
    reparseWorkspaceSettings(e) {
      this._settingsModelParser.reparse(e);
    }
    getRestrictedWorkspaceSettings() {
      return this._settingsModelParser.restrictedConfigurations;
    }
    doParseRaw(e, t) {
      return this._folders = e.folders || [], this._transient = kI(e.transient) && e.transient, this._settingsModelParser.parseRaw(e.settings, t), this._launchModel = this.createConfigurationModelFrom(e, "launch"), this._tasksModel = this.createConfigurationModelFrom(e, "tasks"), super.doParseRaw(e, t);
    }
    createConfigurationModelFrom(e, t) {
      const n = e[t];
      if (n) {
        const i = pbn(n, o => console.error(`Conflict in settings file ${this._name}: ${o}`)),
          r = Object.create(null);
        r[t] = i;
        const s = Object.keys(n).map(o => `${t}.${o}`);
        return new QI(r, s, [], void 0, this.logService);
      }
      return QI.createEmptyModel(this.logService);
    }
  },
  M$m = class extends Yje {
    constructor(e, t, n) {
      super(e, n), this.scope = t;
    }
    doParseRaw(e, t) {
      const n = pbn(e, s => console.error(`Conflict in settings file ${this._name}: ${s}`)),
        i = Object.create(null);
      i[this.scope] = n;
      const r = Object.keys(e).map(s => `${this.scope}.${s}`);
      return {
        contents: i,
        keys: r,
        overrides: []
      };
    }
  },
  D$m = class extends I$m {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(e, t, n, i, r, s, o, a, c, u), this._workspace = l;
    }
    getValue(e, t = {}) {
      return super.getValue(e, t, this._workspace);
    }
    inspect(e, t = {}) {
      return super.inspect(e, t, this._workspace);
    }
    keys() {
      return super.keys(this._workspace);
    }
    compareAndDeleteFolderConfiguration(e) {
      return this._workspace && this._workspace.folders.length > 0 && this._workspace.folders[0].uri.toString() === e.toString() ? {
        keys: [],
        overrides: []
      } : super.compareAndDeleteFolderConfiguration(e);
    }
    compare(e) {
      const t = (s, o, a) => {
          const c = [];
          return c.push(...o.filter(l => s.indexOf(l) === -1)), c.push(...s.filter(l => o.indexOf(l) === -1)), c.push(...s.filter(l => o.indexOf(l) === -1 ? !1 : Wd(this.getValue(l, {
            overrideIdentifier: a
          }), e.getValue(l, {
            overrideIdentifier: a
          })) ? this._workspace && this._workspace.folders.some(u => !Wd(this.getValue(l, {
            resource: u.uri,
            overrideIdentifier: a
          }), e.getValue(l, {
            resource: u.uri,
            overrideIdentifier: a
          }))) : !0)), c;
        },
        n = t(this.allKeys(), e.allKeys()),
        i = [],
        r = eg([...this.allOverrideIdentifiers(), ...e.allOverrideIdentifiers()]);
      for (const s of r) {
        const o = t(this.getAllKeysForOverrideIdentifier(s), e.getAllKeysForOverrideIdentifier(s), s);
        o.length && i.push([s, o]);
      }
      return {
        keys: n,
        overrides: i
      };
    }
  };
pr(), _h(), FR(), I(), ut(), YE(), T7e(), gn(), pr(), di(), Dg(), Wi(), jl(), _h(), $i(), tr(), QS(), ul(), rr(), hR(), vf(), py(), SC(), ii(), aE();
var P$m = class extends $T {
    constructor(e, t) {
      super(e), this.code = t;
    }
  },
  IFa = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      this.remoteSettingsResource = e, this.configurationService = t, this.contextService = n, this.userDataProfileService = i, this.userDataProfilesService = r, this.fileService = s, this.textModelResolverService = o, this.textFileService = a, this.notificationService = c, this.preferencesService = l, this.editorService = u, this.uriIdentityService = h, this.filesConfigurationService = p, this.queue = new qre();
    }
    async writeConfiguration(e, t, n = {}) {
      const i = this.getConfigurationEditOperation(e, t, n.scopes || {});
      return this.queue.queue(async () => {
        try {
          await this.doWriteConfiguration(i, n);
        } catch (r) {
          if (n.donotNotifyError) throw r;
          await this.onError(r, i, n.scopes);
        }
      });
    }
    async doWriteConfiguration(e, t) {
      await this.validate(e.target, e, !t.handleDirtyFile, t.scopes || {});
      const n = e.resource,
        i = await this.resolveModelReference(n);
      try {
        const r = this.getFormattingOptions(i.object.textEditorModel);
        await this.updateConfiguration(e, i.object.textEditorModel, r, t);
      } finally {
        i.dispose();
      }
    }
    async updateConfiguration(e, t, n, i) {
      if (this.hasParseErrors(t.getValue(), e)) throw this.toConfigurationEditingError(11, e.target, e);
      if (this.textFileService.isDirty(t.uri) && i.handleDirtyFile) switch (i.handleDirtyFile) {
        case "save":
          await this.save(t, e);
          break;
        case "revert":
          await this.textFileService.revert(t.uri);
          break;
      }
      const r = this.getEdits(e, t.getValue(), n)[0];
      if (r) {
        let s;
        try {
          s = this.filesConfigurationService.enableAutoSaveAfterShortDelay(t.uri), this.applyEditsToBuffer(r, t) && (await this.save(t, e));
        } finally {
          s?.dispose();
        }
      }
    }
    async save(e, t) {
      try {
        await this.textFileService.save(e.uri, {
          ignoreErrorHandler: !0
        });
      } catch (n) {
        throw n.fileOperationResult === 3 ? this.toConfigurationEditingError(10, t.target, t) : new P$m(k(12254, null, this.stringifyTarget(t.target), n.message), 13);
      }
    }
    applyEditsToBuffer(e, t) {
      const n = t.getPositionAt(e.offset),
        i = t.getPositionAt(e.offset + e.length),
        r = new _t(n.lineNumber, n.column, i.lineNumber, i.column),
        s = t.getValueInRange(r);
      if (e.content !== s) {
        const o = s ? Iv.replace(r, e.content) : Iv.insert(n, e.content);
        return t.pushEditOperations([new Ja(n.lineNumber, n.column, n.lineNumber, n.column)], [o], () => []), !0;
      }
      return !1;
    }
    getEdits({
      value: e,
      jsonPath: t
    }, n, i) {
      return t.length ? Yq(n, t, e, i) : [{
        content: JSON.stringify(e, null, i.insertSpaces && i.tabSize ? " ".repeat(i.tabSize) : "	"),
        length: n.length,
        offset: 0
      }];
    }
    getFormattingOptions(e) {
      const {
          insertSpaces: t,
          tabSize: n
        } = e.getOptions(),
        i = e.getEOL();
      return {
        insertSpaces: t,
        tabSize: n,
        eol: i
      };
    }
    async onError(e, t, n) {
      switch (e.code) {
        case 11:
          this.onInvalidConfigurationError(e, t);
          break;
        case 9:
          this.onConfigurationFileDirtyError(e, t, n);
          break;
        case 10:
          return this.doWriteConfiguration(t, {
            scopes: n,
            handleDirtyFile: "revert"
          });
        default:
          this.notificationService.error(e.message);
      }
    }
    onInvalidConfigurationError(e, t) {
      const n = t.workspaceStandAloneConfigurationKey === Qae ? k(12255, null) : t.workspaceStandAloneConfigurationKey === Vot ? k(12256, null) : t.workspaceStandAloneConfigurationKey === kOe ? k(12257, null) : null;
      n ? this.notificationService.prompt(_i.Error, e.message, [{
        label: n,
        run: () => this.openFile(t.resource)
      }]) : this.notificationService.prompt(_i.Error, e.message, [{
        label: k(12258, null),
        run: () => this.openSettings(t)
      }]);
    }
    onConfigurationFileDirtyError(e, t, n) {
      const i = t.workspaceStandAloneConfigurationKey === Qae ? k(12259, null) : t.workspaceStandAloneConfigurationKey === Vot ? k(12260, null) : null;
      i ? this.notificationService.prompt(_i.Error, e.message, [{
        label: k(12261, null),
        run: () => {
          const r = t.key ? `${t.workspaceStandAloneConfigurationKey}.${t.key}` : t.workspaceStandAloneConfigurationKey;
          this.writeConfiguration(t.target, {
            key: r,
            value: t.value
          }, {
            handleDirtyFile: "save",
            scopes: n
          });
        }
      }, {
        label: i,
        run: () => this.openFile(t.resource)
      }]) : this.notificationService.prompt(_i.Error, e.message, [{
        label: k(12262, null),
        run: () => this.writeConfiguration(t.target, {
          key: t.key,
          value: t.value
        }, {
          handleDirtyFile: "save",
          scopes: n
        })
      }, {
        label: k(12263, null),
        run: () => this.openSettings(t)
      }]);
    }
    openSettings(e) {
      const t = {
        jsonEditor: !0
      };
      switch (e.target) {
        case 1:
          this.preferencesService.openUserSettings(t);
          break;
        case 2:
          this.preferencesService.openRemoteSettings(t);
          break;
        case 3:
          this.preferencesService.openWorkspaceSettings(t);
          break;
        case 4:
          if (e.resource) {
            const n = this.contextService.getWorkspaceFolder(e.resource);
            n && this.preferencesService.openFolderSettings({
              folderUri: n.uri,
              jsonEditor: !0
            });
          }
          break;
      }
    }
    openFile(e) {
      this.editorService.openEditor({
        resource: e,
        options: {
          pinned: !0
        }
      });
    }
    toConfigurationEditingError(e, t, n) {
      const i = this.toErrorMessage(e, t, n);
      return new P$m(i, e);
    }
    toErrorMessage(e, t, n) {
      switch (e) {
        case 12:
          return k(12264, null, n.key);
        case 0:
          return k(12265, null, this.stringifyTarget(t), n.key);
        case 1:
          return k(12266, null, n.key);
        case 2:
          return k(12267, null, n.key);
        case 3:
          return k(12268, null, n.key);
        case 4:
          return k(12269, null, n.key);
        case 5:
          return k(12270, null, n.key);
        case 6:
          return k(12271, null);
        case 7:
          return k(12272, null, n.key);
        case 8:
          return k(12273, null, this.stringifyTarget(t));
        case 11:
          {
            if (n.workspaceStandAloneConfigurationKey === Qae) return k(12274, null);
            if (n.workspaceStandAloneConfigurationKey === Vot) return k(12275, null);
            if (n.workspaceStandAloneConfigurationKey === kOe) return k(12276, null);
            switch (t) {
              case 1:
                return k(12277, null);
              case 2:
                return k(12278, null);
              case 3:
                return k(12279, null);
              case 4:
                {
                  let i = "<<unknown>>";
                  if (n.resource) {
                    const r = this.contextService.getWorkspaceFolder(n.resource);
                    r && (i = r.name);
                  }
                  return k(12280, null, i);
                }
              default:
                return "";
            }
          }
        case 9:
          {
            if (n.workspaceStandAloneConfigurationKey === Qae) return k(12281, null);
            if (n.workspaceStandAloneConfigurationKey === Vot) return k(12282, null);
            if (n.workspaceStandAloneConfigurationKey === kOe) return k(12283, null);
            switch (t) {
              case 1:
                return k(12284, null);
              case 2:
                return k(12285, null);
              case 3:
                return k(12286, null);
              case 4:
                {
                  let i = "<<unknown>>";
                  if (n.resource) {
                    const r = this.contextService.getWorkspaceFolder(n.resource);
                    r && (i = r.name);
                  }
                  return k(12287, null, i);
                }
              default:
                return "";
            }
          }
        case 10:
          if (n.workspaceStandAloneConfigurationKey === Qae) return k(12288, null);
          if (n.workspaceStandAloneConfigurationKey === Vot) return k(12289, null);
          if (n.workspaceStandAloneConfigurationKey === kOe) return k(12290, null);
          switch (t) {
            case 1:
              return k(12291, null);
            case 2:
              return k(12292, null);
            case 3:
              return k(12293, null);
            case 4:
              return k(12294, null);
          }
        case 13:
          return k(12295, null, this.stringifyTarget(t));
      }
    }
    stringifyTarget(e) {
      switch (e) {
        case 1:
          return k(12296, null);
        case 2:
          return k(12297, null);
        case 3:
          return k(12298, null);
        case 4:
          return k(12299, null);
        default:
          return "";
      }
    }
    defaultResourceValue(e) {
      const t = this.uriIdentityService.extUri.basename(e);
      switch (t.substr(0, t.length - this.uriIdentityService.extUri.extname(e).length)) {
        case Qae:
          return jDy;
        default:
          return "{}";
      }
    }
    async resolveModelReference(e) {
      return (await this.fileService.exists(e)) || (await this.textFileService.write(e, this.defaultResourceValue(e), {
        encoding: "utf8"
      })), this.textModelResolverService.createModelReference(e);
    }
    hasParseErrors(e, t) {
      if (t.workspaceStandAloneConfigurationKey && !t.key) return !1;
      const n = [];
      return jk(e, n, {
        allowTrailingComma: !0,
        allowEmptyContent: !0
      }), n.length > 0;
    }
    async validate(e, t, n, i) {
      if (this.configurationService.inspect(t.key).policyValue !== void 0) throw this.toConfigurationEditingError(12, e, t);
      const s = yn.as(gu.Configuration).getConfigurationProperties()[t.key]?.scope;
      if (!t.workspaceStandAloneConfigurationKey && this.configurationService.keys().default.indexOf(t.key) < 0 && !IU.test(t.key) && t.value !== void 0) throw this.toConfigurationEditingError(0, e, t);
      if (t.workspaceStandAloneConfigurationKey && t.workspaceStandAloneConfigurationKey !== Qae && t.workspaceStandAloneConfigurationKey !== kOe && (e === 1 || e === 2)) throw this.toConfigurationEditingError(4, e, t);
      if ((e === 3 || e === 4) && this.contextService.getWorkbenchState() === 1) throw this.toConfigurationEditingError(8, e, t);
      if (e === 3 && !t.workspaceStandAloneConfigurationKey && !IU.test(t.key)) {
        if (s && NIe.includes(s)) throw this.toConfigurationEditingError(1, e, t);
        if (s === 2) throw this.toConfigurationEditingError(2, e, t);
      }
      if (e === 4) {
        if (!t.resource) throw this.toConfigurationEditingError(6, e, t);
        if (!t.workspaceStandAloneConfigurationKey && !IU.test(t.key) && s !== void 0 && !Byr.includes(s)) throw this.toConfigurationEditingError(3, e, t);
      }
      if (i.overrideIdentifiers?.length && s !== 6) throw this.toConfigurationEditingError(7, e, t);
      if (!t.resource) throw this.toConfigurationEditingError(6, e, t);
      if (n && this.textFileService.isDirty(t.resource)) throw this.toConfigurationEditingError(9, e, t);
    }
    getConfigurationEditOperation(e, t, n) {
      if (t.key) {
        const c = e === 1 ? Qna : Uyr,
          l = Object.keys(c);
        for (const u of l) {
          const h = this.getConfigurationFileResource(e, u, c[u], n.resource, void 0),
            p = this.isWorkspaceConfigurationResource(h) || h?.fsPath === this.userDataProfileService.currentProfile.settingsResource.fsPath;
          if (t.key === u) {
            const f = p ? [u] : [];
            return {
              key: f[f.length - 1],
              jsonPath: f,
              value: t.value,
              resource: h ?? void 0,
              workspaceStandAloneConfigurationKey: u,
              target: e
            };
          }
          const g = `${u}.`;
          if (t.key.indexOf(g) === 0) {
            const f = p ? [u, t.key.substr(g.length)] : [t.key.substr(g.length)];
            return {
              key: f[f.length - 1],
              jsonPath: f,
              value: t.value,
              resource: h ?? void 0,
              workspaceStandAloneConfigurationKey: u,
              target: e
            };
          }
        }
      }
      const i = t.key,
        s = yn.as(gu.Configuration).getConfigurationProperties()[i]?.scope;
      let o = n.overrideIdentifiers?.length ? [FHc(n.overrideIdentifiers), i] : [i];
      if (e === 1 || e === 2) return {
        key: i,
        jsonPath: o,
        value: t.value,
        resource: this.getConfigurationFileResource(e, i, "", null, s) ?? void 0,
        target: e
      };
      const a = this.getConfigurationFileResource(e, i, ODy, n.resource, s);
      return this.isWorkspaceConfigurationResource(a) && (o = ["settings", ...o]), {
        key: i,
        jsonPath: o,
        value: t.value,
        resource: a ?? void 0,
        target: e
      };
    }
    isWorkspaceConfigurationResource(e) {
      const t = this.contextService.getWorkspace();
      return !!(t.configuration && e && t.configuration.fsPath === e.fsPath);
    }
    getConfigurationFileResource(e, t, n, i, r) {
      if (e === 1) return t === Qae ? this.userDataProfileService.currentProfile.tasksResource : !this.userDataProfileService.currentProfile.isDefault && this.configurationService.isSettingAppliedForAllProfiles(t) ? this.userDataProfilesService.defaultProfile.settingsResource : this.userDataProfileService.currentProfile.settingsResource;
      if (e === 2) return this.remoteSettingsResource;
      const s = this.contextService.getWorkbenchState();
      if (s !== 1) {
        const o = this.contextService.getWorkspace();
        if (e === 3) {
          if (s === 3) return o.configuration ?? null;
          if (s === 2) return o.folders[0].toResource(n);
        }
        if (e === 4 && i) {
          const a = this.contextService.getWorkspaceFolder(i);
          if (a) return a.toResource(n);
        }
      }
      return null;
    }
  };
IFa = re([C(1, Une), C(2, ei), C(3, Z_), C(4, zb), C(5, Mi), C(6, wc), C(7, tm), C(8, pi), C(9, sg), C(10, hn), C(11, xa), C(12, Zw)], IFa), I(), Ct(), ii(), we(), gn(), Wi(), _h(), bu(), t_(), Ui(), pr(), Ir();
var L$m = class VLr extends GYk {
  constructor(t, n, i) {
    super(i), this.configurationCache = t, this.configurationRegistry = yn.as(gu.Configuration), this.cachedConfigurationDefaultsOverrides = {}, this.cacheKey = {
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
    return !Ofe(this.cachedConfigurationDefaultsOverrides);
  }
  initializeCachedConfigurationDefaultsOverrides() {
    return this.initiaizeCachedConfigurationDefaultsOverridesPromise || (this.initiaizeCachedConfigurationDefaultsOverridesPromise = (async () => {
      try {
        if (localStorage.getItem(VLr.DEFAULT_OVERRIDES_CACHE_EXISTS_KEY)) {
          const t = await this.configurationCache.read(this.cacheKey);
          t && (this.cachedConfigurationDefaultsOverrides = JSON.parse(t));
        }
      } catch {}
      this.cachedConfigurationDefaultsOverrides = up(this.cachedConfigurationDefaultsOverrides) ? this.cachedConfigurationDefaultsOverrides : {};
    })()), this.initiaizeCachedConfigurationDefaultsOverridesPromise;
  }
  onDidUpdateConfiguration(t, n) {
    super.onDidUpdateConfiguration(t, n), n && this.updateCachedConfigurationDefaultsOverrides();
  }
  async updateCachedConfigurationDefaultsOverrides() {
    if (!this.updateCache) return;
    const t = {},
      n = this.configurationRegistry.getConfigurationDefaultsOverrides();
    for (const [i, r] of n) !IU.test(i) && r.value !== void 0 && (t[i] = r.value);
    try {
      Object.keys(t).length ? (localStorage.setItem(VLr.DEFAULT_OVERRIDES_CACHE_EXISTS_KEY, "yes"), await this.configurationCache.write(this.cacheKey, JSON.stringify(t))) : (localStorage.removeItem(VLr.DEFAULT_OVERRIDES_CACHE_EXISTS_KEY), await this.configurationCache.remove(this.cacheKey));
    } catch {}
  }
};
L$m.DEFAULT_OVERRIDES_CACHE_EXISTS_KEY = "DefaultOverridesCacheExists";