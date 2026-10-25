var WP = class pln {
    constructor(e, n, i, r, s) {
      this._contents = e, this._keys = n, this._overrides = i, this.raw = r, this.logService = s, this.overrideConfigurations = new Map();
    }
    static createEmptyModel(e) {
      return new pln({}, [], [], void 0, e);
    }
    get rawConfiguration() {
      if (!this._rawConfiguration) if (this.raw) {
        const e = (Array.isArray(this.raw) ? this.raw : [this.raw]).map(n => {
          if (n instanceof pln) return n;
          const i = new eft("", this.logService);
          return i.parseRaw(n), i.configurationModel;
        });
        this._rawConfiguration = e.reduce((n, i) => i === n ? i : n.merge(i), e[0]);
      } else this._rawConfiguration = this;
      return this._rawConfiguration;
    }
    get contents() {
      return this._contents;
    }
    get overrides() {
      return this._overrides;
    }
    get keys() {
      return this._keys;
    }
    isEmpty() {
      return this._keys.length === 0 && Object.keys(this._contents).length === 0 && this._overrides.length === 0;
    }
    getValue(e) {
      return e ? W0r(this.contents, e) : this.contents;
    }
    inspect(e, n) {
      const i = this;
      return {
        get value() {
          return ser(i.rawConfiguration.getValue(e));
        },
        get override() {
          return n ? ser(i.rawConfiguration.getOverrideValue(e, n)) : void 0;
        },
        get merged() {
          return ser(n ? i.rawConfiguration.override(n).getValue(e) : i.rawConfiguration.getValue(e));
        },
        get overrides() {
          const r = [];
          for (const {
            contents: s,
            identifiers: o,
            keys: a
          } of i.rawConfiguration.overrides) {
            const l = new pln(s, a, [], void 0, i.logService).getValue(e);
            l !== void 0 && r.push({
              identifiers: o,
              value: l
            });
          }
          return r.length ? ser(r) : void 0;
        }
      };
    }
    getOverrideValue(e, n) {
      const i = this.getContentsForOverrideIdentifer(n);
      return i ? e ? W0r(i, e) : i : void 0;
    }
    getKeysForOverrideIdentifier(e) {
      const n = [];
      for (const i of this.overrides) i.identifiers.includes(e) && n.push(...i.keys);
      return Tk(n);
    }
    getAllOverrideIdentifiers() {
      const e = [];
      for (const n of this.overrides) e.push(...n.identifiers);
      return Tk(e);
    }
    override(e) {
      let n = this.overrideConfigurations.get(e);
      return n || (n = this.createOverrideConfigurationModel(e), this.overrideConfigurations.set(e, n)), n;
    }
    overrideWithGlobs(e, n) {
      const i = this.getAllOverrideIdentifiers().filter(AEd);
      if (i.length === 0) return this;
      let r;
      if (n) {
        const a = n.folders.find(l => e.toString().startsWith(l.uri.toString()));
        a ? (r = e.path.substring(a.uri.path.length), r.startsWith("/") && (r = r.substring(1))) : r = e.path;
      } else r = e.path;
      const s = [];
      for (const a of i) {
        const l = eo1(a);
        l && f$(l, r) && s.push(a);
      }
      if (s.length === 0) return this;
      let o = this;
      for (const a of s) o = o.override(a);
      return o;
    }
    merge(...e) {
      const n = Zh(this.contents),
        i = Zh(this.overrides),
        r = [...this.keys],
        s = this.raw ? Array.isArray(this.raw) ? [...this.raw] : [this.raw] : [this];
      for (const o of e) if (s.push(...(o.raw ? Array.isArray(o.raw) ? o.raw : [o.raw] : [o])), !o.isEmpty()) {
        this.mergeContents(n, o.contents);
        for (const a of o.overrides) {
          const [l] = i.filter(c => dm(c.identifiers, a.identifiers));
          l ? (this.mergeContents(l.contents, a.contents), l.keys.push(...a.keys), l.keys = Tk(l.keys)) : i.push(Zh(a));
        }
        for (const a of o.keys) r.indexOf(a) === -1 && r.push(a);
      }
      return new pln(n, r, i, !s.length || s.every(o => o instanceof pln) ? void 0 : s, this.logService);
    }
    createOverrideConfigurationModel(e) {
      const n = this.getContentsForOverrideIdentifer(e);
      if (!n || typeof n != "object" || !Object.keys(n).length) return this;
      const i = {};
      for (const r of Tk([...Object.keys(this.contents), ...Object.keys(n)])) {
        let s = this.contents[r];
        const o = n[r];
        o && (typeof s == "object" && typeof o == "object" ? (s = Zh(s), this.mergeContents(s, o)) : s = o), i[r] = s;
      }
      return new pln(i, this.keys, this.overrides, void 0, this.logService);
    }
    mergeContents(e, n) {
      for (const i of Object.keys(n)) {
        if (i in e && Sg(e[i]) && Sg(n[i])) {
          this.mergeContents(e[i], n[i]);
          continue;
        }
        e[i] = Zh(n[i]);
      }
    }
    getContentsForOverrideIdentifer(e) {
      let n = null,
        i = null;
      const r = s => {
        s && (i ? this.mergeContents(i, s) : i = Zh(s));
      };
      for (const s of this.overrides) s.identifiers.length === 1 && s.identifiers[0] === e ? n = s.contents : s.identifiers.includes(e) && r(s.contents);
      return r(n), i;
    }
    toJSON() {
      return {
        contents: this.contents,
        overrides: this.overrides,
        keys: this.keys
      };
    }
    addValue(e, n) {
      this.updateValue(e, n, !0);
    }
    setValue(e, n) {
      this.updateValue(e, n, !1);
    }
    removeValue(e) {
      const n = this.keys.indexOf(e);
      n !== -1 && (this.keys.splice(n, 1), Ys1(this.contents, e), fz.test(e) && this.overrides.splice(this.overrides.findIndex(i => dm(i.identifiers, Pfn(e))), 1));
    }
    updateValue(e, n, i) {
      if (CEd(this.contents, e, n, r => this.logService.error(r)), i = i || this.keys.indexOf(e) === -1, i && this.keys.push(e), fz.test(e)) {
        const r = Pfn(e),
          s = {
            identifiers: r,
            keys: Object.keys(this.contents[e]),
            contents: zni(this.contents[e], a => this.logService.error(a))
          },
          o = this.overrides.findIndex(a => dm(a.identifiers, r));
        o !== -1 ? this.overrides[o] = s : this.overrides.push(s);
      }
    }
  },
  eft = class {
    constructor(t, e) {
      this._name = t, this.logService = e, this._raw = null, this._configurationModel = null, this._restrictedConfigurations = [], this._parseErrors = [];
    }
    get configurationModel() {
      return this._configurationModel || WP.createEmptyModel(this.logService);
    }
    get restrictedConfigurations() {
      return this._restrictedConfigurations;
    }
    get errors() {
      return this._parseErrors;
    }
    parse(t, e) {
      if (!G0(t)) {
        const n = this.doParseContent(t);
        this.parseRaw(n, e);
      }
    }
    reparse(t) {
      this._raw && this.parseRaw(this._raw, t);
    }
    parseRaw(t, e) {
      this._raw = t;
      const {
        contents: n,
        keys: i,
        overrides: r,
        restricted: s,
        hasExcludedProperties: o
      } = this.doParseRaw(t, e);
      this._configurationModel = new WP(n, i, r, o ? [t] : void 0, this.logService), this._restrictedConfigurations = s || [];
    }
    doParseContent(t) {
      let e = {},
        n = null,
        i = [];
      const r = [],
        s = [];
      function o(l) {
        Array.isArray(i) ? i.push(l) : n !== null && (i[n] = l);
      }
      const a = {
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
      };
      if (t) try {
        oVt(t, a), e = i[0] || {};
      } catch (l) {
        this.logService.error(`Error while parsing settings file ${this._name}: ${l}`), this._parseErrors = [l];
      }
      return e;
    }
    doParseRaw(t, e) {
      const n = Ui.as(_p.Configuration).getConfigurationProperties(),
        i = this.filter(t, n, !0, e);
      t = i.raw;
      const r = zni(t, a => this.logService.error(`Conflict in settings file ${this._name}: ${a}`)),
        s = Object.keys(t),
        o = this.toOverrides(t, a => this.logService.error(`Conflict in settings file ${this._name}: ${a}`));
      return {
        contents: r,
        keys: s,
        overrides: o,
        restricted: i.restricted,
        hasExcludedProperties: i.hasExcludedProperties
      };
    }
    filter(t, e, n, i) {
      let r = !1;
      if (!i?.scopes && !i?.skipRestricted && !i?.exclude?.length) return {
        raw: t,
        restricted: [],
        hasExcludedProperties: r
      };
      const s = {},
        o = [];
      for (const a in t) if (fz.test(a) && n) {
        const l = this.filter(t[a], e, !1, i);
        s[a] = l.raw, r = r || l.hasExcludedProperties, o.push(...l.restricted);
      } else {
        const l = this.filterProperty(a, t[a], e, i);
        o.push(...l.restricted), r = r || l.hasExcludedProperties, l.included ? s[a] = l.value : r = !0;
      }
      return {
        raw: s,
        restricted: o,
        hasExcludedProperties: r
      };
    }
    filterProperty(t, e, n, i) {
      const r = n[t];
      if (r) return {
        included: this.shouldInclude(t, r, i),
        value: e,
        restricted: r.restricted ? [t] : [],
        hasExcludedProperties: !1
      };
      if (!Sg(e) || Array.isArray(e)) return {
        included: this.shouldInclude(t, r, i),
        value: e,
        restricted: [],
        hasExcludedProperties: !1
      };
      if (i.exclude?.includes(t)) return {
        included: !1,
        value: e,
        restricted: [],
        hasExcludedProperties: !1
      };
      const s = Object.keys(e);
      if (s.length === 0) return {
        included: this.shouldInclude(t, r, i),
        value: e,
        restricted: [],
        hasExcludedProperties: !1
      };
      const o = {},
        a = [];
      let l = !1,
        c = !1;
      for (const u of s) {
        const d = this.filterProperty(`${t}.${u}`, e[u], n, i);
        d.restricted.length && a.push(...d.restricted), c = c || d.hasExcludedProperties, d.included ? (o[u] = d.value, l = !0) : c = !0;
      }
      return {
        included: l,
        value: o,
        restricted: a,
        hasExcludedProperties: c
      };
    }
    shouldInclude(t, e, n) {
      if (n.exclude?.includes(t)) return !1;
      if (n.include?.includes(t)) return !0;
      if (n.skipRestricted && e?.restricted || n.skipUnregistered && !e) return !1;
      const i = e ? typeof e.scope < "u" ? e.scope : 4 : void 0;
      return i === void 0 || n.scopes === void 0 ? !0 : n.scopes.includes(i);
    }
    toOverrides(t, e) {
      const n = [];
      for (const i of Object.keys(t)) if (fz.test(i)) {
        const r = {};
        for (const s in t[i]) r[s] = t[i][s];
        n.push({
          identifiers: Pfn(i),
          keys: Object.keys(r),
          contents: zni(r, e)
        });
      }
      return n;
    }
  },
  sey = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.userSettingsResource = t, this.parseOptions = e, this.fileService = i, this.logService = r, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.parser = new eft(this.userSettingsResource.toString(), r), this._register(this.fileService.watch(n.dirname(this.userSettingsResource))), this._register(this.fileService.watch(this.userSettingsResource)), this._register(sn.any(sn.filter(this.fileService.onDidFilesChange, s => s.contains(this.userSettingsResource)), sn.filter(this.fileService.onDidRunOperation, s => (s.isOperation(0) || s.isOperation(3) || s.isOperation(1) || s.isOperation(4)) && n.isEqual(s.resource, t)))(() => this._onDidChange.fire()));
    }
    async loadConfiguration() {
      try {
        const t = await this.fileService.readFile(this.userSettingsResource);
        return this.parser.parse(t.value.toString() || "{}", this.parseOptions), this.parser.configurationModel;
      } catch {
        return WP.createEmptyModel(this.logService);
      }
    }
    reparse(t) {
      return t && (this.parseOptions = t), this.parser.reparse(this.parseOptions), this.parser.configurationModel;
    }
    getRestrictedSettings() {
      return this.parser.restrictedConfigurations;
    }
  },
  i3x = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      this.key = t, this.overrides = e, this._value = n, this.overrideIdentifiers = i, this.defaultConfiguration = r, this.policyConfiguration = s, this.applicationConfiguration = o, this.userConfiguration = a, this.localUserConfiguration = l, this.remoteUserConfiguration = c, this.workspaceConfiguration = u, this.folderConfigurationModel = d, this.memoryConfigurationModel = h;
    }
    get value() {
      return ser(this._value);
    }
    toInspectValue(t) {
      return t?.value !== void 0 || t?.override !== void 0 || t?.overrides !== void 0 ? t : void 0;
    }
    get defaultInspectValue() {
      return this._defaultInspectValue || (this._defaultInspectValue = this.defaultConfiguration.inspect(this.key, this.overrides.overrideIdentifier)), this._defaultInspectValue;
    }
    get defaultValue() {
      return this.defaultInspectValue.merged;
    }
    get default() {
      return this.toInspectValue(this.defaultInspectValue);
    }
    get policyInspectValue() {
      return this._policyInspectValue === void 0 && (this._policyInspectValue = this.policyConfiguration ? this.policyConfiguration.inspect(this.key) : null), this._policyInspectValue;
    }
    get policyValue() {
      return this.policyInspectValue?.merged;
    }
    get policy() {
      return this.policyInspectValue?.value !== void 0 ? {
        value: this.policyInspectValue.value
      } : void 0;
    }
    get applicationInspectValue() {
      return this._applicationInspectValue === void 0 && (this._applicationInspectValue = this.applicationConfiguration ? this.applicationConfiguration.inspect(this.key) : null), this._applicationInspectValue;
    }
    get applicationValue() {
      return this.applicationInspectValue?.merged;
    }
    get application() {
      return this.toInspectValue(this.applicationInspectValue);
    }
    get userInspectValue() {
      return this._userInspectValue || (this._userInspectValue = this.userConfiguration.inspect(this.key, this.overrides.overrideIdentifier)), this._userInspectValue;
    }
    get userValue() {
      return this.userInspectValue.merged;
    }
    get user() {
      return this.toInspectValue(this.userInspectValue);
    }
    get userLocalInspectValue() {
      return this._userLocalInspectValue || (this._userLocalInspectValue = this.localUserConfiguration.inspect(this.key, this.overrides.overrideIdentifier)), this._userLocalInspectValue;
    }
    get userLocalValue() {
      return this.userLocalInspectValue.merged;
    }
    get userLocal() {
      return this.toInspectValue(this.userLocalInspectValue);
    }
    get userRemoteInspectValue() {
      return this._userRemoteInspectValue || (this._userRemoteInspectValue = this.remoteUserConfiguration.inspect(this.key, this.overrides.overrideIdentifier)), this._userRemoteInspectValue;
    }
    get userRemoteValue() {
      return this.userRemoteInspectValue.merged;
    }
    get userRemote() {
      return this.toInspectValue(this.userRemoteInspectValue);
    }
    get workspaceInspectValue() {
      return this._workspaceInspectValue === void 0 && (this._workspaceInspectValue = this.workspaceConfiguration ? this.workspaceConfiguration.inspect(this.key, this.overrides.overrideIdentifier) : null), this._workspaceInspectValue;
    }
    get workspaceValue() {
      return this.workspaceInspectValue?.merged;
    }
    get workspace() {
      return this.toInspectValue(this.workspaceInspectValue);
    }
    get workspaceFolderInspectValue() {
      return this._workspaceFolderInspectValue === void 0 && (this._workspaceFolderInspectValue = this.folderConfigurationModel ? this.folderConfigurationModel.inspect(this.key, this.overrides.overrideIdentifier) : null), this._workspaceFolderInspectValue;
    }
    get workspaceFolderValue() {
      return this.workspaceFolderInspectValue?.merged;
    }
    get workspaceFolder() {
      return this.toInspectValue(this.workspaceFolderInspectValue);
    }
    get memoryInspectValue() {
      return this._memoryInspectValue === void 0 && (this._memoryInspectValue = this.memoryConfigurationModel.inspect(this.key, this.overrides.overrideIdentifier)), this._memoryInspectValue;
    }
    get memoryValue() {
      return this.memoryInspectValue.merged;
    }
    get memory() {
      return this.toInspectValue(this.memoryInspectValue);
    }
  },
  oey = class ygy {
    constructor(e, n, i, r, s, o, a, l, c, u) {
      this._defaultConfiguration = e, this._policyConfiguration = n, this._applicationConfiguration = i, this._localUserConfiguration = r, this._remoteUserConfiguration = s, this._workspaceConfiguration = o, this._folderConfigurations = a, this._memoryConfiguration = l, this._memoryConfigurationByResource = c, this.logService = u, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations = new od(), this._userConfiguration = null;
    }
    getValue(e, n, i) {
      return this.getConsolidatedConfigurationModel(e, n, i).getValue(e);
    }
    updateValue(e, n, i = {}) {
      let r;
      i.resource ? (r = this._memoryConfigurationByResource.get(i.resource), r || (r = WP.createEmptyModel(this.logService), this._memoryConfigurationByResource.set(i.resource, r))) : r = this._memoryConfiguration, n === void 0 ? r.removeValue(e) : r.setValue(e, n), i.resource || (this._workspaceConsolidatedConfiguration = null);
    }
    inspect(e, n, i) {
      const r = this.getConsolidatedConfigurationModel(e, n, i),
        s = this.getFolderConfigurationModelForResource(n.resource, i),
        o = n.resource ? this._memoryConfigurationByResource.get(n.resource) || this._memoryConfiguration : this._memoryConfiguration,
        a = new Set();
      for (const l of r.overrides) for (const c of l.identifiers) r.getOverrideValue(e, c) !== void 0 && a.add(c);
      return new i3x(e, n, r.getValue(e), a.size ? [...a] : void 0, this._defaultConfiguration, this._policyConfiguration.isEmpty() ? void 0 : this._policyConfiguration, this.applicationConfiguration.isEmpty() ? void 0 : this.applicationConfiguration, this.userConfiguration, this.localUserConfiguration, this.remoteUserConfiguration, i ? this._workspaceConfiguration : void 0, s || void 0, o);
    }
    keys(e) {
      const n = this.getFolderConfigurationModelForResource(void 0, e);
      return {
        default: this._defaultConfiguration.keys.slice(0),
        user: this.userConfiguration.keys.slice(0),
        workspace: this._workspaceConfiguration.keys.slice(0),
        workspaceFolder: n ? n.keys.slice(0) : []
      };
    }
    updateDefaultConfiguration(e) {
      this._defaultConfiguration = e, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updatePolicyConfiguration(e) {
      this._policyConfiguration = e;
    }
    updateApplicationConfiguration(e) {
      this._applicationConfiguration = e, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateLocalUserConfiguration(e) {
      this._localUserConfiguration = e, this._userConfiguration = null, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateRemoteUserConfiguration(e) {
      this._remoteUserConfiguration = e, this._userConfiguration = null, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateWorkspaceConfiguration(e) {
      this._workspaceConfiguration = e, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateFolderConfiguration(e, n) {
      this._folderConfigurations.set(e, n), this._foldersConsolidatedConfigurations.delete(e);
    }
    deleteFolderConfiguration(e) {
      this.folderConfigurations.delete(e), this._foldersConsolidatedConfigurations.delete(e);
    }
    compareAndUpdateDefaultConfiguration(e, n) {
      const i = [];
      if (!n) {
        const {
          added: r,
          updated: s,
          removed: o
        } = mLt(this._defaultConfiguration, e);
        n = [...r, ...s, ...o];
      }
      for (const r of n) for (const s of Pfn(r)) {
        const o = this._defaultConfiguration.getKeysForOverrideIdentifier(s),
          a = e.getKeysForOverrideIdentifier(s),
          l = [...a.filter(c => o.indexOf(c) === -1), ...o.filter(c => a.indexOf(c) === -1), ...o.filter(c => !Jh(this._defaultConfiguration.override(s).getValue(c), e.override(s).getValue(c)))];
        i.push([s, l]);
      }
      return this.updateDefaultConfiguration(e), {
        keys: n,
        overrides: i
      };
    }
    compareAndUpdatePolicyConfiguration(e) {
      const {
          added: n,
          updated: i,
          removed: r
        } = mLt(this._policyConfiguration, e),
        s = [...n, ...i, ...r];
      return s.length && this.updatePolicyConfiguration(e), {
        keys: s,
        overrides: []
      };
    }
    compareAndUpdateApplicationConfiguration(e) {
      const {
          added: n,
          updated: i,
          removed: r,
          overrides: s
        } = mLt(this.applicationConfiguration, e),
        o = [...n, ...i, ...r];
      return o.length && this.updateApplicationConfiguration(e), {
        keys: o,
        overrides: s
      };
    }
    compareAndUpdateLocalUserConfiguration(e) {
      const {
          added: n,
          updated: i,
          removed: r,
          overrides: s
        } = mLt(this.localUserConfiguration, e),
        o = [...n, ...i, ...r];
      return o.length && this.updateLocalUserConfiguration(e), {
        keys: o,
        overrides: s
      };
    }
    compareAndUpdateRemoteUserConfiguration(e) {
      const {
          added: n,
          updated: i,
          removed: r,
          overrides: s
        } = mLt(this.remoteUserConfiguration, e),
        o = [...n, ...i, ...r];
      return o.length && this.updateRemoteUserConfiguration(e), {
        keys: o,
        overrides: s
      };
    }
    compareAndUpdateWorkspaceConfiguration(e) {
      const {
          added: n,
          updated: i,
          removed: r,
          overrides: s
        } = mLt(this.workspaceConfiguration, e),
        o = [...n, ...i, ...r];
      return o.length && this.updateWorkspaceConfiguration(e), {
        keys: o,
        overrides: s
      };
    }
    compareAndUpdateFolderConfiguration(e, n) {
      const i = this.folderConfigurations.get(e),
        {
          added: r,
          updated: s,
          removed: o,
          overrides: a
        } = mLt(i, n),
        l = [...r, ...s, ...o];
      return (l.length || !i) && this.updateFolderConfiguration(e, n), {
        keys: l,
        overrides: a
      };
    }
    compareAndDeleteFolderConfiguration(e) {
      const n = this.folderConfigurations.get(e);
      if (!n) throw new Error("Unknown folder");
      this.deleteFolderConfiguration(e);
      const {
        added: i,
        updated: r,
        removed: s,
        overrides: o
      } = mLt(n, void 0);
      return {
        keys: [...i, ...r, ...s],
        overrides: o
      };
    }
    get defaults() {
      return this._defaultConfiguration;
    }
    get applicationConfiguration() {
      return this._applicationConfiguration;
    }
    get userConfiguration() {
      if (!this._userConfiguration) if (this._remoteUserConfiguration.isEmpty()) this._userConfiguration = this._localUserConfiguration;else {
        const e = this._localUserConfiguration.merge(this._remoteUserConfiguration);
        this._userConfiguration = new WP(e.contents, e.keys, e.overrides, void 0, this.logService);
      }
      return this._userConfiguration;
    }
    get localUserConfiguration() {
      return this._localUserConfiguration;
    }
    get remoteUserConfiguration() {
      return this._remoteUserConfiguration;
    }
    get workspaceConfiguration() {
      return this._workspaceConfiguration;
    }
    get folderConfigurations() {
      return this._folderConfigurations;
    }
    getConsolidatedConfigurationModel(e, n, i) {
      let r = this.getConsolidatedConfigurationModelForResource(n, i);
      if (n.overrideIdentifier && (r = r.override(n.overrideIdentifier)), n.resource && (r = r.overrideWithGlobs(n.resource, i)), !this._policyConfiguration.isEmpty() && this._policyConfiguration.getValue(e) !== void 0) {
        r = r.merge();
        for (const s of this._policyConfiguration.keys) r.setValue(s, this._policyConfiguration.getValue(s));
      }
      return r;
    }
    getConsolidatedConfigurationModelForResource({
      resource: e
    }, n) {
      let i = this.getWorkspaceConsolidatedConfiguration();
      if (n && e) {
        const r = n.getFolder(e);
        r && (i = this.getFolderConsolidatedConfiguration(r.uri) || i);
        const s = this._memoryConfigurationByResource.get(e);
        s && (i = i.merge(s));
      }
      return i;
    }
    getWorkspaceConsolidatedConfiguration() {
      return this._workspaceConsolidatedConfiguration || (this._workspaceConsolidatedConfiguration = this._defaultConfiguration.merge(this.applicationConfiguration, this.userConfiguration, this._workspaceConfiguration, this._memoryConfiguration)), this._workspaceConsolidatedConfiguration;
    }
    getFolderConsolidatedConfiguration(e) {
      let n = this._foldersConsolidatedConfigurations.get(e);
      if (!n) {
        const i = this.getWorkspaceConsolidatedConfiguration(),
          r = this._folderConfigurations.get(e);
        r ? (n = i.merge(r), this._foldersConsolidatedConfigurations.set(e, n)) : n = i;
      }
      return n;
    }
    getFolderConfigurationModelForResource(e, n) {
      if (n && e) {
        const i = n.getFolder(e);
        if (i) return this._folderConfigurations.get(i.uri);
      }
    }
    toData() {
      return {
        defaults: {
          contents: this._defaultConfiguration.contents,
          overrides: this._defaultConfiguration.overrides,
          keys: this._defaultConfiguration.keys
        },
        policy: {
          contents: this._policyConfiguration.contents,
          overrides: this._policyConfiguration.overrides,
          keys: this._policyConfiguration.keys
        },
        application: {
          contents: this.applicationConfiguration.contents,
          overrides: this.applicationConfiguration.overrides,
          keys: this.applicationConfiguration.keys,
          raw: Array.isArray(this.applicationConfiguration.raw) ? void 0 : this.applicationConfiguration.raw
        },
        userLocal: {
          contents: this.localUserConfiguration.contents,
          overrides: this.localUserConfiguration.overrides,
          keys: this.localUserConfiguration.keys,
          raw: Array.isArray(this.localUserConfiguration.raw) ? void 0 : this.localUserConfiguration.raw
        },
        userRemote: {
          contents: this.remoteUserConfiguration.contents,
          overrides: this.remoteUserConfiguration.overrides,
          keys: this.remoteUserConfiguration.keys,
          raw: Array.isArray(this.remoteUserConfiguration.raw) ? void 0 : this.remoteUserConfiguration.raw
        },
        workspace: {
          contents: this._workspaceConfiguration.contents,
          overrides: this._workspaceConfiguration.overrides,
          keys: this._workspaceConfiguration.keys
        },
        folders: [...this._folderConfigurations.keys()].reduce((e, n) => {
          const {
            contents: i,
            overrides: r,
            keys: s
          } = this._folderConfigurations.get(n);
          return e.push([n, {
            contents: i,
            overrides: r,
            keys: s
          }]), e;
        }, [])
      };
    }
    allKeys() {
      const e = new Set();
      return this._defaultConfiguration.keys.forEach(n => e.add(n)), this.userConfiguration.keys.forEach(n => e.add(n)), this._workspaceConfiguration.keys.forEach(n => e.add(n)), this._folderConfigurations.forEach(n => n.keys.forEach(i => e.add(i))), [...e.values()];
    }
    allOverrideIdentifiers() {
      const e = new Set();
      return this._defaultConfiguration.getAllOverrideIdentifiers().forEach(n => e.add(n)), this.userConfiguration.getAllOverrideIdentifiers().forEach(n => e.add(n)), this._workspaceConfiguration.getAllOverrideIdentifiers().forEach(n => e.add(n)), this._folderConfigurations.forEach(n => n.getAllOverrideIdentifiers().forEach(i => e.add(i))), [...e.values()];
    }
    getAllKeysForOverrideIdentifier(e) {
      const n = new Set();
      return this._defaultConfiguration.getKeysForOverrideIdentifier(e).forEach(i => n.add(i)), this.userConfiguration.getKeysForOverrideIdentifier(e).forEach(i => n.add(i)), this._workspaceConfiguration.getKeysForOverrideIdentifier(e).forEach(i => n.add(i)), this._folderConfigurations.forEach(i => i.getKeysForOverrideIdentifier(e).forEach(r => n.add(r))), [...n.values()];
    }
    static parse(e, n) {
      const i = this.parseConfigurationModel(e.defaults, n),
        r = this.parseConfigurationModel(e.policy, n),
        s = this.parseConfigurationModel(e.application, n),
        o = this.parseConfigurationModel(e.userLocal, n),
        a = this.parseConfigurationModel(e.userRemote, n),
        l = this.parseConfigurationModel(e.workspace, n),
        c = e.folders.reduce((u, d) => (u.set(st.revive(d[0]), this.parseConfigurationModel(d[1], n)), u), new od());
      return new ygy(i, r, s, o, a, l, c, WP.createEmptyModel(n), new od(), n);
    }
    static parseConfigurationModel(e, n) {
      return new WP(e.contents, e.keys, e.overrides, e.raw, n);
    }
  };
function aey(...t) {
  if (t.length === 0) return {
    keys: [],
    overrides: []
  };
  if (t.length === 1) return t[0];
  const e = new Set(),
    n = new Map();
  for (const r of t) r.keys.forEach(s => e.add(s)), r.overrides.forEach(([s, o]) => {
    const a = G4t(n, s, new Set());
    o.forEach(l => a.add(l));
  });
  const i = [];
  return n.forEach((r, s) => i.push([s, [...r.values()]])), {
    keys: [...e.values()],
    overrides: i
  };
}
var r3x = class {
  constructor(t, e, n, i, r) {
    this.change = t, this.previous = e, this.currentConfiguraiton = n, this.currentWorkspace = i, this.logService = r, this._marker = `
`, this._markerCode1 = this._marker.charCodeAt(0), this._markerCode2 = 46, this.affectedKeys = new Set(), this._previousConfiguration = void 0;
    for (const s of t.keys) this.affectedKeys.add(s);
    for (const [, s] of t.overrides) for (const o of s) this.affectedKeys.add(o);
    this._affectsConfigStr = this._marker;
    for (const s of this.affectedKeys) this._affectsConfigStr += s + this._marker;
  }
  get previousConfiguration() {
    return !this._previousConfiguration && this.previous && (this._previousConfiguration = oey.parse(this.previous.data, this.logService)), this._previousConfiguration;
  }
  affectsConfiguration(t, e) {
    const n = this._marker + t,
      i = this._affectsConfigStr.indexOf(n);
    if (i < 0) return !1;
    const r = i + n.length;
    if (r >= this._affectsConfigStr.length) return !1;
    const s = this._affectsConfigStr.charCodeAt(r);
    if (s !== this._markerCode1 && s !== this._markerCode2) return !1;
    if (e) {
      const o = this.previousConfiguration ? this.previousConfiguration.getValue(t, e, this.previous?.workspace) : void 0,
        a = this.currentConfiguraiton.getValue(t, e, this.currentWorkspace);
      return !Jh(o, a);
    }
    return !0;
  }
};
function mLt(t, e) {
  const {
      added: n,
      removed: i,
      updated: r
    } = ley(e?.rawConfiguration, t?.rawConfiguration),
    s = [],
    o = t?.getAllOverrideIdentifiers() || [],
    a = e?.getAllOverrideIdentifiers() || [];
  if (e) {
    const l = a.filter(c => !o.includes(c));
    for (const c of l) s.push([c, e.getKeysForOverrideIdentifier(c)]);
  }
  if (t) {
    const l = o.filter(c => !a.includes(c));
    for (const c of l) s.push([c, t.getKeysForOverrideIdentifier(c)]);
  }
  if (e && t) {
    for (const l of o) if (a.includes(l)) {
      const c = ley({
        contents: t.getOverrideValue(void 0, l) || {},
        keys: t.getKeysForOverrideIdentifier(l)
      }, {
        contents: e.getOverrideValue(void 0, l) || {},
        keys: e.getKeysForOverrideIdentifier(l)
      });
      s.push([l, [...c.added, ...c.removed, ...c.updated]]);
    }
  }
  return {
    added: n,
    removed: i,
    updated: r,
    overrides: s
  };
}
function ley(t, e) {
  const n = t ? e ? t.keys.filter(s => e.keys.indexOf(s) === -1) : [...t.keys] : [],
    i = e ? t ? e.keys.filter(s => t.keys.indexOf(s) === -1) : [...e.keys] : [],
    r = [];
  if (t && e) {
    for (const s of e.keys) if (t.keys.indexOf(s) !== -1) {
      const o = W0r(e.contents, s),
        a = W0r(t.contents, s);
      Jh(o, a) || r.push(s);
    }
  }
  return {
    added: n,
    removed: i,
    updated: r
  };
}
ur(), E(), ho(), qt(), Ve(), sp(), Eo(), Jf(), Xi(), E(), qt(), PT(), Ve(), kt();
var cey = Qn("policy"),
  Ycu = class extends at {
    constructor() {
      super(...arguments), this.policyDefinitions = {}, this.policies = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
    }
    async updatePolicyDefinitions(t) {
      const e = Object.keys(this.policyDefinitions).length;
      return this.policyDefinitions = {
        ...t,
        ...this.policyDefinitions
      }, e !== Object.keys(this.policyDefinitions).length && (await this._updatePolicyDefinitions(this.policyDefinitions)), ip.reduce(this.policies.entries(), (n, [i, r]) => ({
        ...n,
        [i]: r
      }), {});
    }
    getPolicyValue(t) {
      return this.policies.get(t);
    }
    serialize() {
      return ip.reduce(Object.entries(this.policyDefinitions), (t, [e, n]) => ({
        ...t,
        [e]: {
          definition: n,
          value: this.policies.get(e)
        }
      }), {});
    }
  },
  s3x = class {
    constructor() {
      this.onDidChange = sn.None, this.policyDefinitions = {};
    }
    async updatePolicyDefinitions() {
      return {};
    }
    getPolicyValue() {}
    serialize() {}
  };
To(), bi(), PM();