var au = class fc {
    constructor(n, a, r, s, o) {
      this._contents = n, this._keys = a, this._overrides = r, this.raw = s, this.logService = o, this.overrideConfigurations = new Map();
    }
    static createEmptyModel(n) {
      return new fc({}, [], [], void 0, n);
    }
    get rawConfiguration() {
      if (!this._rawConfiguration) if (this.raw) {
        const n = (Array.isArray(this.raw) ? this.raw : [this.raw]).map(a => {
          if (a instanceof fc) return a;
          const r = new D0e("", this.logService);
          return r.parseRaw(a), r.configurationModel;
        });
        this._rawConfiguration = n.reduce((a, r) => r === a ? r : a.merge(r), n[0]);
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
    getValue(n) {
      return n ? GS(this.contents, n) : this.contents;
    }
    inspect(n, a) {
      const r = this;
      return {
        get value() {
          return fT(r.rawConfiguration.getValue(n));
        },
        get override() {
          return a ? fT(r.rawConfiguration.getOverrideValue(n, a)) : void 0;
        },
        get merged() {
          return fT(a ? r.rawConfiguration.override(a).getValue(n) : r.rawConfiguration.getValue(n));
        },
        get overrides() {
          const s = [];
          for (const {
            contents: o,
            identifiers: i,
            keys: l
          } of r.rawConfiguration.overrides) {
            const m = new fc(o, l, [], void 0, r.logService).getValue(n);
            m !== void 0 && s.push({
              identifiers: i,
              value: m
            });
          }
          return s.length ? fT(s) : void 0;
        }
      };
    }
    getOverrideValue(n, a) {
      const r = this.getContentsForOverrideIdentifer(a);
      return r ? n ? GS(r, n) : r : void 0;
    }
    getKeysForOverrideIdentifier(n) {
      const a = [];
      for (const r of this.overrides) r.identifiers.includes(n) && a.push(...r.keys);
      return Mc(a);
    }
    getAllOverrideIdentifiers() {
      const n = [];
      for (const a of this.overrides) n.push(...a.identifiers);
      return Mc(n);
    }
    override(n) {
      let a = this.overrideConfigurations.get(n);
      return a || (a = this.createOverrideConfigurationModel(n), this.overrideConfigurations.set(n, a)), a;
    }
    overrideWithGlobs(n, a) {
      const r = this.getAllOverrideIdentifiers().filter(iV);
      if (r.length === 0) return this;
      let s;
      if (a) {
        const l = a.folders.find(m => n.toString().startsWith(m.uri.toString()));
        l ? (s = n.path.substring(l.uri.path.length), s.startsWith("/") && (s = s.substring(1))) : s = n.path;
      } else s = n.path;
      const o = [];
      for (const l of r) {
        const m = O0e(l);
        m && tm(m, s) && o.push(l);
      }
      if (o.length === 0) return this;
      let i = this;
      for (const l of o) i = i.override(l);
      return i;
    }
    merge(...n) {
      const a = Rn(this.contents),
        r = Rn(this.overrides),
        s = [...this.keys],
        o = this.raw ? Array.isArray(this.raw) ? [...this.raw] : [this.raw] : [this];
      for (const i of n) if (o.push(...(i.raw ? Array.isArray(i.raw) ? i.raw : [i.raw] : [i])), !i.isEmpty()) {
        this.mergeContents(a, i.contents);
        for (const l of i.overrides) {
          const [m] = r.filter(d => fr(d.identifiers, l.identifiers));
          m ? (this.mergeContents(m.contents, l.contents), m.keys.push(...l.keys), m.keys = Mc(m.keys)) : r.push(Rn(l));
        }
        for (const l of i.keys) s.indexOf(l) === -1 && s.push(l);
      }
      return new fc(a, s, r, !o.length || o.every(i => i instanceof fc) ? void 0 : o, this.logService);
    }
    createOverrideConfigurationModel(n) {
      const a = this.getContentsForOverrideIdentifer(n);
      if (!a || typeof a != "object" || !Object.keys(a).length) return this;
      const r = {};
      for (const s of Mc([...Object.keys(this.contents), ...Object.keys(a)])) {
        let o = this.contents[s];
        const i = a[s];
        i && (typeof o == "object" && typeof i == "object" ? (o = Rn(o), this.mergeContents(o, i)) : o = i), r[s] = o;
      }
      return new fc(r, this.keys, this.overrides, void 0, this.logService);
    }
    mergeContents(n, a) {
      for (const r of Object.keys(a)) {
        if (r in n && Hn(n[r]) && Hn(a[r])) {
          this.mergeContents(n[r], a[r]);
          continue;
        }
        n[r] = Rn(a[r]);
      }
    }
    getContentsForOverrideIdentifer(n) {
      let a = null,
        r = null;
      const s = o => {
        o && (r ? this.mergeContents(r, o) : r = Rn(o));
      };
      for (const o of this.overrides) o.identifiers.length === 1 && o.identifiers[0] === n ? a = o.contents : o.identifiers.includes(n) && s(o.contents);
      return s(a), r;
    }
    toJSON() {
      return {
        contents: this.contents,
        overrides: this.overrides,
        keys: this.keys
      };
    }
    addValue(n, a) {
      this.updateValue(n, a, !0);
    }
    setValue(n, a) {
      this.updateValue(n, a, !1);
    }
    removeValue(n) {
      const a = this.keys.indexOf(n);
      a !== -1 && (this.keys.splice(a, 1), S0e(this.contents, n), Ys.test(n) && this.overrides.splice(this.overrides.findIndex(r => fr(r.identifiers, hT(n))), 1));
    }
    updateValue(n, a, r) {
      if (nV(this.contents, n, a, s => this.logService.error(s)), r = r || this.keys.indexOf(n) === -1, r && this.keys.push(n), Ys.test(n)) {
        const s = hT(n),
          o = {
            identifiers: s,
            keys: Object.keys(this.contents[n]),
            contents: Jb(this.contents[n], l => this.logService.error(l))
          },
          i = this.overrides.findIndex(l => fr(l.identifiers, s));
        i !== -1 ? this.overrides[i] = o : this.overrides.push(o);
      }
    }
  },
  D0e = class {
    constructor(e, n) {
      this._name = e, this.logService = n, this._raw = null, this._configurationModel = null, this._restrictedConfigurations = [], this._parseErrors = [];
    }
    get configurationModel() {
      return this._configurationModel || au.createEmptyModel(this.logService);
    }
    get restrictedConfigurations() {
      return this._restrictedConfigurations;
    }
    get errors() {
      return this._parseErrors;
    }
    parse(e, n) {
      if (!pa(e)) {
        const a = this.doParseContent(e);
        this.parseRaw(a, n);
      }
    }
    reparse(e) {
      this._raw && this.parseRaw(this._raw, e);
    }
    parseRaw(e, n) {
      this._raw = e;
      const {
        contents: a,
        keys: r,
        overrides: s,
        restricted: o,
        hasExcludedProperties: i
      } = this.doParseRaw(e, n);
      this._configurationModel = new au(a, r, s, i ? [e] : void 0, this.logService), this._restrictedConfigurations = o || [];
    }
    doParseContent(e) {
      let n = {},
        a = null,
        r = [];
      const s = [],
        o = [];
      function i(m) {
        Array.isArray(r) ? r.push(m) : a !== null && (r[a] = m);
      }
      const l = {
        onObjectBegin: () => {
          const m = {};
          i(m), s.push(r), r = m, a = null;
        },
        onObjectProperty: m => {
          a = m;
        },
        onObjectEnd: () => {
          r = s.pop();
        },
        onArrayBegin: () => {
          const m = [];
          i(m), s.push(r), r = m, a = null;
        },
        onArrayEnd: () => {
          r = s.pop();
        },
        onLiteralValue: i,
        onError: (m, d, u) => {
          o.push({
            error: m,
            offset: d,
            length: u
          });
        }
      };
      if (e) try {
        R0e(e, l), n = r[0] || {};
      } catch (m) {
        this.logService.error(`Error while parsing settings file ${this._name}: ${m}`), this._parseErrors = [m];
      }
      return n;
    }
    doParseRaw(e, n) {
      const a = Ya.as(nu.Configuration).getConfigurationProperties(),
        r = this.filter(e, a, !0, n);
      e = r.raw;
      const s = Jb(e, l => this.logService.error(`Conflict in settings file ${this._name}: ${l}`)),
        o = Object.keys(e),
        i = this.toOverrides(e, l => this.logService.error(`Conflict in settings file ${this._name}: ${l}`));
      return {
        contents: s,
        keys: o,
        overrides: i,
        restricted: r.restricted,
        hasExcludedProperties: r.hasExcludedProperties
      };
    }
    filter(e, n, a, r) {
      let s = !1;
      if (!r?.scopes && !r?.skipRestricted && !r?.exclude?.length) return {
        raw: e,
        restricted: [],
        hasExcludedProperties: s
      };
      const o = {},
        i = [];
      for (const l in e) if (Ys.test(l) && a) {
        const m = this.filter(e[l], n, !1, r);
        o[l] = m.raw, s = s || m.hasExcludedProperties, i.push(...m.restricted);
      } else {
        const m = this.filterProperty(l, e[l], n, r);
        i.push(...m.restricted), s = s || m.hasExcludedProperties, m.included ? o[l] = m.value : s = !0;
      }
      return {
        raw: o,
        restricted: i,
        hasExcludedProperties: s
      };
    }
    filterProperty(e, n, a, r) {
      const s = a[e];
      if (s) return {
        included: this.shouldInclude(e, s, r),
        value: n,
        restricted: s.restricted ? [e] : [],
        hasExcludedProperties: !1
      };
      if (!Hn(n) || Array.isArray(n)) return {
        included: this.shouldInclude(e, s, r),
        value: n,
        restricted: [],
        hasExcludedProperties: !1
      };
      if (r.exclude?.includes(e)) return {
        included: !1,
        value: n,
        restricted: [],
        hasExcludedProperties: !1
      };
      const o = Object.keys(n);
      if (o.length === 0) return {
        included: this.shouldInclude(e, s, r),
        value: n,
        restricted: [],
        hasExcludedProperties: !1
      };
      const i = {},
        l = [];
      let m = !1,
        d = !1;
      for (const u of o) {
        const p = this.filterProperty(`${e}.${u}`, n[u], a, r);
        p.restricted.length && l.push(...p.restricted), d = d || p.hasExcludedProperties, p.included ? (i[u] = p.value, m = !0) : d = !0;
      }
      return {
        included: m,
        value: i,
        restricted: l,
        hasExcludedProperties: d
      };
    }
    shouldInclude(e, n, a) {
      if (a.exclude?.includes(e)) return !1;
      if (a.include?.includes(e)) return !0;
      if (a.skipRestricted && n?.restricted || a.skipUnregistered && !n) return !1;
      const r = n ? typeof n.scope < "u" ? n.scope : 4 : void 0;
      return r === void 0 || a.scopes === void 0 ? !0 : a.scopes.includes(r);
    }
    toOverrides(e, n) {
      const a = [];
      for (const r of Object.keys(e)) if (Ys.test(r)) {
        const s = {};
        for (const o in e[r]) s[o] = e[r][o];
        a.push({
          identifiers: hT(r),
          keys: Object.keys(s),
          contents: Jb(s, n)
        });
      }
      return a;
    }
  },
  U0e = class {
    constructor(e, n, a, r, s, o, i, l, m, d, u, p, _) {
      this.key = e, this.overrides = n, this._value = a, this.overrideIdentifiers = r, this.defaultConfiguration = s, this.policyConfiguration = o, this.applicationConfiguration = i, this.userConfiguration = l, this.localUserConfiguration = m, this.remoteUserConfiguration = d, this.workspaceConfiguration = u, this.folderConfigurationModel = p, this.memoryConfigurationModel = _;
    }
    get value() {
      return fT(this._value);
    }
    toInspectValue(e) {
      return e?.value !== void 0 || e?.override !== void 0 || e?.overrides !== void 0 ? e : void 0;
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
  Qb = class M_e {
    constructor(n, a, r, s, o, i, l, m, d, u) {
      this._defaultConfiguration = n, this._policyConfiguration = a, this._applicationConfiguration = r, this._localUserConfiguration = s, this._remoteUserConfiguration = o, this._workspaceConfiguration = i, this._folderConfigurations = l, this._memoryConfiguration = m, this._memoryConfigurationByResource = d, this.logService = u, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations = new Ua(), this._userConfiguration = null;
    }
    getValue(n, a, r) {
      return this.getConsolidatedConfigurationModel(n, a, r).getValue(n);
    }
    updateValue(n, a, r = {}) {
      let s;
      r.resource ? (s = this._memoryConfigurationByResource.get(r.resource), s || (s = au.createEmptyModel(this.logService), this._memoryConfigurationByResource.set(r.resource, s))) : s = this._memoryConfiguration, a === void 0 ? s.removeValue(n) : s.setValue(n, a), r.resource || (this._workspaceConsolidatedConfiguration = null);
    }
    inspect(n, a, r) {
      const s = this.getConsolidatedConfigurationModel(n, a, r),
        o = this.getFolderConfigurationModelForResource(a.resource, r),
        i = a.resource ? this._memoryConfigurationByResource.get(a.resource) || this._memoryConfiguration : this._memoryConfiguration,
        l = new Set();
      for (const m of s.overrides) for (const d of m.identifiers) s.getOverrideValue(n, d) !== void 0 && l.add(d);
      return new U0e(n, a, s.getValue(n), l.size ? [...l] : void 0, this._defaultConfiguration, this._policyConfiguration.isEmpty() ? void 0 : this._policyConfiguration, this.applicationConfiguration.isEmpty() ? void 0 : this.applicationConfiguration, this.userConfiguration, this.localUserConfiguration, this.remoteUserConfiguration, r ? this._workspaceConfiguration : void 0, o || void 0, i);
    }
    keys(n) {
      const a = this.getFolderConfigurationModelForResource(void 0, n);
      return {
        default: this._defaultConfiguration.keys.slice(0),
        user: this.userConfiguration.keys.slice(0),
        workspace: this._workspaceConfiguration.keys.slice(0),
        workspaceFolder: a ? a.keys.slice(0) : []
      };
    }
    updateDefaultConfiguration(n) {
      this._defaultConfiguration = n, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updatePolicyConfiguration(n) {
      this._policyConfiguration = n;
    }
    updateApplicationConfiguration(n) {
      this._applicationConfiguration = n, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateLocalUserConfiguration(n) {
      this._localUserConfiguration = n, this._userConfiguration = null, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateRemoteUserConfiguration(n) {
      this._remoteUserConfiguration = n, this._userConfiguration = null, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateWorkspaceConfiguration(n) {
      this._workspaceConfiguration = n, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateFolderConfiguration(n, a) {
      this._folderConfigurations.set(n, a), this._foldersConsolidatedConfigurations.delete(n);
    }
    deleteFolderConfiguration(n) {
      this.folderConfigurations.delete(n), this._foldersConsolidatedConfigurations.delete(n);
    }
    compareAndUpdateDefaultConfiguration(n, a) {
      const r = [];
      if (!a) {
        const {
          added: s,
          updated: o,
          removed: i
        } = Yi(this._defaultConfiguration, n);
        a = [...s, ...o, ...i];
      }
      for (const s of a) for (const o of hT(s)) {
        const i = this._defaultConfiguration.getKeysForOverrideIdentifier(o),
          l = n.getKeysForOverrideIdentifier(o),
          m = [...l.filter(d => i.indexOf(d) === -1), ...i.filter(d => l.indexOf(d) === -1), ...i.filter(d => !Kt(this._defaultConfiguration.override(o).getValue(d), n.override(o).getValue(d)))];
        r.push([o, m]);
      }
      return this.updateDefaultConfiguration(n), {
        keys: a,
        overrides: r
      };
    }
    compareAndUpdatePolicyConfiguration(n) {
      const {
          added: a,
          updated: r,
          removed: s
        } = Yi(this._policyConfiguration, n),
        o = [...a, ...r, ...s];
      return o.length && this.updatePolicyConfiguration(n), {
        keys: o,
        overrides: []
      };
    }
    compareAndUpdateApplicationConfiguration(n) {
      const {
          added: a,
          updated: r,
          removed: s,
          overrides: o
        } = Yi(this.applicationConfiguration, n),
        i = [...a, ...r, ...s];
      return i.length && this.updateApplicationConfiguration(n), {
        keys: i,
        overrides: o
      };
    }
    compareAndUpdateLocalUserConfiguration(n) {
      const {
          added: a,
          updated: r,
          removed: s,
          overrides: o
        } = Yi(this.localUserConfiguration, n),
        i = [...a, ...r, ...s];
      return i.length && this.updateLocalUserConfiguration(n), {
        keys: i,
        overrides: o
      };
    }
    compareAndUpdateRemoteUserConfiguration(n) {
      const {
          added: a,
          updated: r,
          removed: s,
          overrides: o
        } = Yi(this.remoteUserConfiguration, n),
        i = [...a, ...r, ...s];
      return i.length && this.updateRemoteUserConfiguration(n), {
        keys: i,
        overrides: o
      };
    }
    compareAndUpdateWorkspaceConfiguration(n) {
      const {
          added: a,
          updated: r,
          removed: s,
          overrides: o
        } = Yi(this.workspaceConfiguration, n),
        i = [...a, ...r, ...s];
      return i.length && this.updateWorkspaceConfiguration(n), {
        keys: i,
        overrides: o
      };
    }
    compareAndUpdateFolderConfiguration(n, a) {
      const r = this.folderConfigurations.get(n),
        {
          added: s,
          updated: o,
          removed: i,
          overrides: l
        } = Yi(r, a),
        m = [...s, ...o, ...i];
      return (m.length || !r) && this.updateFolderConfiguration(n, a), {
        keys: m,
        overrides: l
      };
    }
    compareAndDeleteFolderConfiguration(n) {
      const a = this.folderConfigurations.get(n);
      if (!a) throw new Error("Unknown folder");
      this.deleteFolderConfiguration(n);
      const {
        added: r,
        updated: s,
        removed: o,
        overrides: i
      } = Yi(a, void 0);
      return {
        keys: [...r, ...s, ...o],
        overrides: i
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
        const n = this._localUserConfiguration.merge(this._remoteUserConfiguration);
        this._userConfiguration = new au(n.contents, n.keys, n.overrides, void 0, this.logService);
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
    getConsolidatedConfigurationModel(n, a, r) {
      let s = this.getConsolidatedConfigurationModelForResource(a, r);
      if (a.overrideIdentifier && (s = s.override(a.overrideIdentifier)), a.resource && (s = s.overrideWithGlobs(a.resource, r)), !this._policyConfiguration.isEmpty() && this._policyConfiguration.getValue(n) !== void 0) {
        s = s.merge();
        for (const o of this._policyConfiguration.keys) s.setValue(o, this._policyConfiguration.getValue(o));
      }
      return s;
    }
    getConsolidatedConfigurationModelForResource({
      resource: n
    }, a) {
      let r = this.getWorkspaceConsolidatedConfiguration();
      if (a && n) {
        const s = a.getFolder(n);
        s && (r = this.getFolderConsolidatedConfiguration(s.uri) || r);
        const o = this._memoryConfigurationByResource.get(n);
        o && (r = r.merge(o));
      }
      return r;
    }
    getWorkspaceConsolidatedConfiguration() {
      return this._workspaceConsolidatedConfiguration || (this._workspaceConsolidatedConfiguration = this._defaultConfiguration.merge(this.applicationConfiguration, this.userConfiguration, this._workspaceConfiguration, this._memoryConfiguration)), this._workspaceConsolidatedConfiguration;
    }
    getFolderConsolidatedConfiguration(n) {
      let a = this._foldersConsolidatedConfigurations.get(n);
      if (!a) {
        const r = this.getWorkspaceConsolidatedConfiguration(),
          s = this._folderConfigurations.get(n);
        s ? (a = r.merge(s), this._foldersConsolidatedConfigurations.set(n, a)) : a = r;
      }
      return a;
    }
    getFolderConfigurationModelForResource(n, a) {
      if (a && n) {
        const r = a.getFolder(n);
        if (r) return this._folderConfigurations.get(r.uri);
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
        folders: [...this._folderConfigurations.keys()].reduce((n, a) => {
          const {
            contents: r,
            overrides: s,
            keys: o
          } = this._folderConfigurations.get(a);
          return n.push([a, {
            contents: r,
            overrides: s,
            keys: o
          }]), n;
        }, [])
      };
    }
    allKeys() {
      const n = new Set();
      return this._defaultConfiguration.keys.forEach(a => n.add(a)), this.userConfiguration.keys.forEach(a => n.add(a)), this._workspaceConfiguration.keys.forEach(a => n.add(a)), this._folderConfigurations.forEach(a => a.keys.forEach(r => n.add(r))), [...n.values()];
    }
    allOverrideIdentifiers() {
      const n = new Set();
      return this._defaultConfiguration.getAllOverrideIdentifiers().forEach(a => n.add(a)), this.userConfiguration.getAllOverrideIdentifiers().forEach(a => n.add(a)), this._workspaceConfiguration.getAllOverrideIdentifiers().forEach(a => n.add(a)), this._folderConfigurations.forEach(a => a.getAllOverrideIdentifiers().forEach(r => n.add(r))), [...n.values()];
    }
    getAllKeysForOverrideIdentifier(n) {
      const a = new Set();
      return this._defaultConfiguration.getKeysForOverrideIdentifier(n).forEach(r => a.add(r)), this.userConfiguration.getKeysForOverrideIdentifier(n).forEach(r => a.add(r)), this._workspaceConfiguration.getKeysForOverrideIdentifier(n).forEach(r => a.add(r)), this._folderConfigurations.forEach(r => r.getKeysForOverrideIdentifier(n).forEach(s => a.add(s))), [...a.values()];
    }
    static parse(n, a) {
      const r = this.parseConfigurationModel(n.defaults, a),
        s = this.parseConfigurationModel(n.policy, a),
        o = this.parseConfigurationModel(n.application, a),
        i = this.parseConfigurationModel(n.userLocal, a),
        l = this.parseConfigurationModel(n.userRemote, a),
        m = this.parseConfigurationModel(n.workspace, a),
        d = n.folders.reduce((u, p) => (u.set(A.revive(p[0]), this.parseConfigurationModel(p[1], a)), u), new Ua());
      return new M_e(r, s, o, i, l, m, d, au.createEmptyModel(a), new Ua(), a);
    }
    static parseConfigurationModel(n, a) {
      return new au(n.contents, n.keys, n.overrides, n.raw, a);
    }
  },
  w0e = class {
    constructor(e, n, a, r, s) {
      this.change = e, this.previous = n, this.currentConfiguraiton = a, this.currentWorkspace = r, this.logService = s, this._marker = `
`, this._markerCode1 = this._marker.charCodeAt(0), this._markerCode2 = 46, this.affectedKeys = new Set(), this._previousConfiguration = void 0;
      for (const o of e.keys) this.affectedKeys.add(o);
      for (const [, o] of e.overrides) for (const i of o) this.affectedKeys.add(i);
      this._affectsConfigStr = this._marker;
      for (const o of this.affectedKeys) this._affectsConfigStr += o + this._marker;
    }
    get previousConfiguration() {
      return !this._previousConfiguration && this.previous && (this._previousConfiguration = Qb.parse(this.previous.data, this.logService)), this._previousConfiguration;
    }
    affectsConfiguration(e, n) {
      const a = this._marker + e,
        r = this._affectsConfigStr.indexOf(a);
      if (r < 0) return !1;
      const s = r + a.length;
      if (s >= this._affectsConfigStr.length) return !1;
      const o = this._affectsConfigStr.charCodeAt(s);
      if (o !== this._markerCode1 && o !== this._markerCode2) return !1;
      if (n) {
        const i = this.previousConfiguration ? this.previousConfiguration.getValue(e, n, this.previous?.workspace) : void 0,
          l = this.currentConfiguraiton.getValue(e, n, this.currentWorkspace);
        return !Kt(i, l);
      }
      return !0;
    }
  };
function Yi(e, n) {
  const {
      added: a,
      removed: r,
      updated: s
    } = lV(n?.rawConfiguration, e?.rawConfiguration),
    o = [],
    i = e?.getAllOverrideIdentifiers() || [],
    l = n?.getAllOverrideIdentifiers() || [];
  if (n) {
    const m = l.filter(d => !i.includes(d));
    for (const d of m) o.push([d, n.getKeysForOverrideIdentifier(d)]);
  }
  if (e) {
    const m = i.filter(d => !l.includes(d));
    for (const d of m) o.push([d, e.getKeysForOverrideIdentifier(d)]);
  }
  if (n && e) {
    for (const m of i) if (l.includes(m)) {
      const d = lV({
        contents: e.getOverrideValue(void 0, m) || {},
        keys: e.getKeysForOverrideIdentifier(m)
      }, {
        contents: n.getOverrideValue(void 0, m) || {},
        keys: n.getKeysForOverrideIdentifier(m)
      });
      o.push([m, [...d.added, ...d.removed, ...d.updated]]);
    }
  }
  return {
    added: a,
    removed: r,
    updated: s,
    overrides: o
  };
}
function lV(e, n) {
  const a = e ? n ? e.keys.filter(o => n.keys.indexOf(o) === -1) : [...e.keys] : [],
    r = n ? e ? n.keys.filter(o => e.keys.indexOf(o) === -1) : [...n.keys] : [],
    s = [];
  if (e && n) {
    for (const o of n.keys) if (e.keys.indexOf(o) !== -1) {
      const i = GS(n.contents, o),
        l = GS(e.contents, o);
      Kt(i, l) || s.push(o);
    }
  }
  return {
    added: a,
    removed: r,
    updated: s
  };
}
function zS(e, n) {
  if (n) {
    const a = n.split(".");
    let r = e;
    for (let s = 0; r && s < a.length; s++) r = r[a[s]];
    return r;
  }
}
function L0e(e) {
  return e instanceof A;
}
function G0e(e) {
  return e && e.uri instanceof A && e.languageId && typeof e.languageId == "string";
}
function x0e(e) {
  return e && !e.uri && e.languageId && typeof e.languageId == "string";
}
function B0e(e) {
  return e && e.uri instanceof A && (!e.name || typeof e.name == "string") && (!e.index || typeof e.index == "number");
}
function mV(e) {
  if (L0e(e)) return {
    resource: e
  };
  if (G0e(e)) return {
    resource: e.uri,
    overrideIdentifier: e.languageId
  };
  if (x0e(e)) return {
    overrideIdentifier: e.languageId
  };
  if (B0e(e)) return {
    resource: e.uri
  };
  if (e === null) return {
    resource: null
  };
}
var Zb = class {
  constructor(e, n, a) {
    this._proxy = e.getProxy(Te.MainThreadConfiguration), this._extHostWorkspace = n, this._logService = a, this._barrier = new Cr(), this._actual = null;
  }
  getConfigProvider() {
    return this._barrier.wait().then(e => this._actual);
  }
  $initializeConfiguration(e) {
    this._actual = new F0e(this._proxy, this._extHostWorkspace, e, this._logService), this._barrier.open();
  }
  $acceptConfigurationChanged(e, n) {
    this.getConfigProvider().then(a => a.$acceptConfigurationChanged(e, n));
  }
};
Zb = J([L(0, ze), L(1, _r), L(2, en)], Zb);