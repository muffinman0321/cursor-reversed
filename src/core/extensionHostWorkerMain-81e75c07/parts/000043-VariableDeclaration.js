var ConfigurationModel = class qe {
    constructor(a, n, t, s, r) {
      this._contents = a, this._keys = n, this._overrides = t, this.raw = s, this.logService = r, this.overrideConfigurations = new Map();
    }
    static createEmptyModel(a) {
      return new qe({}, [], [], void 0, a);
    }
    get rawConfiguration() {
      if (!this._rawConfiguration) if (this.raw) {
        const a = (Array.isArray(this.raw) ? this.raw : [this.raw]).map(n => {
          if (n instanceof qe) return n;
          const t = new ConfigurationModelParser("", this.logService);
          return t.parseRaw(n), t.configurationModel;
        });
        this._rawConfiguration = a.reduce((n, t) => t === n ? t : n.merge(t), a[0]);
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
    getValue(a) {
      return a ? getConfigurationValue(this.contents, a) : this.contents;
    }
    inspect(a, n) {
      const t = this;
      return {
        get value() {
          return freeze(t.rawConfiguration.getValue(a));
        },
        get override() {
          return n ? freeze(t.rawConfiguration.getOverrideValue(a, n)) : void 0;
        },
        get merged() {
          return freeze(n ? t.rawConfiguration.override(n).getValue(a) : t.rawConfiguration.getValue(a));
        },
        get overrides() {
          const s = [];
          for (const {
            contents: r,
            identifiers: o,
            keys: i
          } of t.rawConfiguration.overrides) {
            const l = new qe(r, i, [], void 0, t.logService).getValue(a);
            l !== void 0 && s.push({
              identifiers: o,
              value: l
            });
          }
          return s.length ? freeze(s) : void 0;
        }
      };
    }
    getOverrideValue(a, n) {
      const t = this.getContentsForOverrideIdentifer(n);
      return t ? a ? getConfigurationValue(t, a) : t : void 0;
    }
    getKeysForOverrideIdentifier(a) {
      const n = [];
      for (const t of this.overrides) t.identifiers.includes(a) && n.push(...t.keys);
      return distinct(n);
    }
    getAllOverrideIdentifiers() {
      const a = [];
      for (const n of this.overrides) a.push(...n.identifiers);
      return distinct(a);
    }
    override(a) {
      let n = this.overrideConfigurations.get(a);
      return n || (n = this.createOverrideConfigurationModel(a), this.overrideConfigurations.set(a, n)), n;
    }
    overrideWithGlobs(a, n) {
      const t = this.getAllOverrideIdentifiers().filter(isGlobOverrideIdentifier);
      if (t.length === 0) return this;
      let s;
      if (n) {
        const i = n.folders.find(l => a.toString().startsWith(l.uri.toString()));
        i ? (s = a.path.substring(i.uri.path.length), s.startsWith("/") && (s = s.substring(1))) : s = a.path;
      } else s = a.path;
      const r = [];
      for (const i of t) {
        const l = getGlobPatternFromOverrideIdentifier(i);
        l && match(l, s) && r.push(i);
      }
      if (r.length === 0) return this;
      let o = this;
      for (const i of r) o = o.override(i);
      return o;
    }
    merge(...a) {
      const n = deepClone(this.contents),
        t = deepClone(this.overrides),
        s = [...this.keys],
        r = this.raw ? Array.isArray(this.raw) ? [...this.raw] : [this.raw] : [this];
      for (const o of a) if (r.push(...(o.raw ? Array.isArray(o.raw) ? o.raw : [o.raw] : [o])), !o.isEmpty()) {
        this.mergeContents(n, o.contents);
        for (const i of o.overrides) {
          const [l] = t.filter(m => equals(m.identifiers, i.identifiers));
          l ? (this.mergeContents(l.contents, i.contents), l.keys.push(...i.keys), l.keys = distinct(l.keys)) : t.push(deepClone(i));
        }
        for (const i of o.keys) s.indexOf(i) === -1 && s.push(i);
      }
      return new qe(n, s, t, !r.length || r.every(o => o instanceof qe) ? void 0 : r, this.logService);
    }
    createOverrideConfigurationModel(a) {
      const n = this.getContentsForOverrideIdentifer(a);
      if (!n || typeof n != "object" || !Object.keys(n).length) return this;
      const t = {};
      for (const s of distinct([...Object.keys(this.contents), ...Object.keys(n)])) {
        let r = this.contents[s];
        const o = n[s];
        o && (typeof r == "object" && typeof o == "object" ? (r = deepClone(r), this.mergeContents(r, o)) : r = o), t[s] = r;
      }
      return new qe(t, this.keys, this.overrides, void 0, this.logService);
    }
    mergeContents(a, n) {
      for (const t of Object.keys(n)) {
        if (t in a && isObject(a[t]) && isObject(n[t])) {
          this.mergeContents(a[t], n[t]);
          continue;
        }
        a[t] = deepClone(n[t]);
      }
    }
    getContentsForOverrideIdentifer(a) {
      let n = null,
        t = null;
      const s = r => {
        r && (t ? this.mergeContents(t, r) : t = deepClone(r));
      };
      for (const r of this.overrides) r.identifiers.length === 1 && r.identifiers[0] === a ? n = r.contents : r.identifiers.includes(a) && s(r.contents);
      return s(n), t;
    }
    toJSON() {
      return {
        contents: this.contents,
        overrides: this.overrides,
        keys: this.keys
      };
    }
    addValue(a, n) {
      this.updateValue(a, n, !0);
    }
    setValue(a, n) {
      this.updateValue(a, n, !1);
    }
    removeValue(a) {
      const n = this.keys.indexOf(a);
      n !== -1 && (this.keys.splice(n, 1), removeFromValueTree(this.contents, a), OVERRIDE_PROPERTY_REGEX.test(a) && this.overrides.splice(this.overrides.findIndex(t => equals(t.identifiers, overrideIdentifiersFromKey(a))), 1));
    }
    updateValue(a, n, t) {
      if (addToValueTree(this.contents, a, n, s => this.logService.error(s)), t = t || this.keys.indexOf(a) === -1, t && this.keys.push(a), OVERRIDE_PROPERTY_REGEX.test(a)) {
        const s = overrideIdentifiersFromKey(a),
          r = {
            identifiers: s,
            keys: Object.keys(this.contents[a]),
            contents: toValuesTree(this.contents[a], i => this.logService.error(i))
          },
          o = this.overrides.findIndex(i => equals(i.identifiers, s));
        o !== -1 ? this.overrides[o] = r : this.overrides.push(r);
      }
    }
  },
  ConfigurationModelParser = class {
    constructor(e, a) {
      this._name = e, this.logService = a, this._raw = null, this._configurationModel = null, this._restrictedConfigurations = [], this._parseErrors = [];
    }
    get configurationModel() {
      return this._configurationModel || ConfigurationModel.createEmptyModel(this.logService);
    }
    get restrictedConfigurations() {
      return this._restrictedConfigurations;
    }
    get errors() {
      return this._parseErrors;
    }
    parse(e, a) {
      if (!isUndefinedOrNull(e)) {
        const n = this.doParseContent(e);
        this.parseRaw(n, a);
      }
    }
    reparse(e) {
      this._raw && this.parseRaw(this._raw, e);
    }
    parseRaw(e, a) {
      this._raw = e;
      const {
        contents: n,
        keys: t,
        overrides: s,
        restricted: r,
        hasExcludedProperties: o
      } = this.doParseRaw(e, a);
      this._configurationModel = new ConfigurationModel(n, t, s, o ? [e] : void 0, this.logService), this._restrictedConfigurations = r || [];
    }
    doParseContent(e) {
      let a = {},
        n = null,
        t = [];
      const s = [],
        r = [];
      function o(l) {
        Array.isArray(t) ? t.push(l) : n !== null && (t[n] = l);
      }
      const i = {
        onObjectBegin: () => {
          const l = {};
          o(l), s.push(t), t = l, n = null;
        },
        onObjectProperty: l => {
          n = l;
        },
        onObjectEnd: () => {
          t = s.pop();
        },
        onArrayBegin: () => {
          const l = [];
          o(l), s.push(t), t = l, n = null;
        },
        onArrayEnd: () => {
          t = s.pop();
        },
        onLiteralValue: o,
        onError: (l, m, d) => {
          r.push({
            error: l,
            offset: m,
            length: d
          });
        }
      };
      if (e) try {
        visit2(e, i), a = t[0] || {};
      } catch (l) {
        this.logService.error(`Error while parsing settings file ${this._name}: ${l}`), this._parseErrors = [l];
      }
      return a;
    }
    doParseRaw(e, a) {
      const n = Registry.as(Extensions2.Configuration).getConfigurationProperties(),
        t = this.filter(e, n, !0, a);
      e = t.raw;
      const s = toValuesTree(e, i => this.logService.error(`Conflict in settings file ${this._name}: ${i}`)),
        r = Object.keys(e),
        o = this.toOverrides(e, i => this.logService.error(`Conflict in settings file ${this._name}: ${i}`));
      return {
        contents: s,
        keys: r,
        overrides: o,
        restricted: t.restricted,
        hasExcludedProperties: t.hasExcludedProperties
      };
    }
    filter(e, a, n, t) {
      let s = !1;
      if (!t?.scopes && !t?.skipRestricted && !t?.exclude?.length) return {
        raw: e,
        restricted: [],
        hasExcludedProperties: s
      };
      const r = {},
        o = [];
      for (const i in e) if (OVERRIDE_PROPERTY_REGEX.test(i) && n) {
        const l = this.filter(e[i], a, !1, t);
        r[i] = l.raw, s = s || l.hasExcludedProperties, o.push(...l.restricted);
      } else {
        const l = this.filterProperty(i, e[i], a, t);
        o.push(...l.restricted), s = s || l.hasExcludedProperties, l.included ? r[i] = l.value : s = !0;
      }
      return {
        raw: r,
        restricted: o,
        hasExcludedProperties: s
      };
    }
    filterProperty(e, a, n, t) {
      const s = n[e];
      if (s) return {
        included: this.shouldInclude(e, s, t),
        value: a,
        restricted: s.restricted ? [e] : [],
        hasExcludedProperties: !1
      };
      if (!isObject(a) || Array.isArray(a)) return {
        included: this.shouldInclude(e, s, t),
        value: a,
        restricted: [],
        hasExcludedProperties: !1
      };
      if (t.exclude?.includes(e)) return {
        included: !1,
        value: a,
        restricted: [],
        hasExcludedProperties: !1
      };
      const r = Object.keys(a);
      if (r.length === 0) return {
        included: this.shouldInclude(e, s, t),
        value: a,
        restricted: [],
        hasExcludedProperties: !1
      };
      const o = {},
        i = [];
      let l = !1,
        m = !1;
      for (const d of r) {
        const c = this.filterProperty(`${e}.${d}`, a[d], n, t);
        c.restricted.length && i.push(...c.restricted), m = m || c.hasExcludedProperties, c.included ? (o[d] = c.value, l = !0) : m = !0;
      }
      return {
        included: l,
        value: o,
        restricted: i,
        hasExcludedProperties: m
      };
    }
    shouldInclude(e, a, n) {
      if (n.exclude?.includes(e)) return !1;
      if (n.include?.includes(e)) return !0;
      if (n.skipRestricted && a?.restricted || n.skipUnregistered && !a) return !1;
      const t = a ? typeof a.scope < "u" ? a.scope : 4 : void 0;
      return t === void 0 || n.scopes === void 0 ? !0 : n.scopes.includes(t);
    }
    toOverrides(e, a) {
      const n = [];
      for (const t of Object.keys(e)) if (OVERRIDE_PROPERTY_REGEX.test(t)) {
        const s = {};
        for (const r in e[t]) s[r] = e[t][r];
        n.push({
          identifiers: overrideIdentifiersFromKey(t),
          keys: Object.keys(s),
          contents: toValuesTree(s, a)
        });
      }
      return n;
    }
  },
  ConfigurationInspectValue = class {
    constructor(e, a, n, t, s, r, o, i, l, m, d, c, u) {
      this.key = e, this.overrides = a, this._value = n, this.overrideIdentifiers = t, this.defaultConfiguration = s, this.policyConfiguration = r, this.applicationConfiguration = o, this.userConfiguration = i, this.localUserConfiguration = l, this.remoteUserConfiguration = m, this.workspaceConfiguration = d, this.folderConfigurationModel = c, this.memoryConfigurationModel = u;
    }
    get value() {
      return freeze(this._value);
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
  Configuration = class ms {
    constructor(a, n, t, s, r, o, i, l, m, d) {
      this._defaultConfiguration = a, this._policyConfiguration = n, this._applicationConfiguration = t, this._localUserConfiguration = s, this._remoteUserConfiguration = r, this._workspaceConfiguration = o, this._folderConfigurations = i, this._memoryConfiguration = l, this._memoryConfigurationByResource = m, this.logService = d, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations = new ResourceMap(), this._userConfiguration = null;
    }
    getValue(a, n, t) {
      return this.getConsolidatedConfigurationModel(a, n, t).getValue(a);
    }
    updateValue(a, n, t = {}) {
      let s;
      t.resource ? (s = this._memoryConfigurationByResource.get(t.resource), s || (s = ConfigurationModel.createEmptyModel(this.logService), this._memoryConfigurationByResource.set(t.resource, s))) : s = this._memoryConfiguration, n === void 0 ? s.removeValue(a) : s.setValue(a, n), t.resource || (this._workspaceConsolidatedConfiguration = null);
    }
    inspect(a, n, t) {
      const s = this.getConsolidatedConfigurationModel(a, n, t),
        r = this.getFolderConfigurationModelForResource(n.resource, t),
        o = n.resource ? this._memoryConfigurationByResource.get(n.resource) || this._memoryConfiguration : this._memoryConfiguration,
        i = new Set();
      for (const l of s.overrides) for (const m of l.identifiers) s.getOverrideValue(a, m) !== void 0 && i.add(m);
      return new ConfigurationInspectValue(a, n, s.getValue(a), i.size ? [...i] : void 0, this._defaultConfiguration, this._policyConfiguration.isEmpty() ? void 0 : this._policyConfiguration, this.applicationConfiguration.isEmpty() ? void 0 : this.applicationConfiguration, this.userConfiguration, this.localUserConfiguration, this.remoteUserConfiguration, t ? this._workspaceConfiguration : void 0, r || void 0, o);
    }
    keys(a) {
      const n = this.getFolderConfigurationModelForResource(void 0, a);
      return {
        default: this._defaultConfiguration.keys.slice(0),
        user: this.userConfiguration.keys.slice(0),
        workspace: this._workspaceConfiguration.keys.slice(0),
        workspaceFolder: n ? n.keys.slice(0) : []
      };
    }
    updateDefaultConfiguration(a) {
      this._defaultConfiguration = a, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updatePolicyConfiguration(a) {
      this._policyConfiguration = a;
    }
    updateApplicationConfiguration(a) {
      this._applicationConfiguration = a, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateLocalUserConfiguration(a) {
      this._localUserConfiguration = a, this._userConfiguration = null, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateRemoteUserConfiguration(a) {
      this._remoteUserConfiguration = a, this._userConfiguration = null, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateWorkspaceConfiguration(a) {
      this._workspaceConfiguration = a, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateFolderConfiguration(a, n) {
      this._folderConfigurations.set(a, n), this._foldersConsolidatedConfigurations.delete(a);
    }
    deleteFolderConfiguration(a) {
      this.folderConfigurations.delete(a), this._foldersConsolidatedConfigurations.delete(a);
    }
    compareAndUpdateDefaultConfiguration(a, n) {
      const t = [];
      if (!n) {
        const {
          added: s,
          updated: r,
          removed: o
        } = compare2(this._defaultConfiguration, a);
        n = [...s, ...r, ...o];
      }
      for (const s of n) for (const r of overrideIdentifiersFromKey(s)) {
        const o = this._defaultConfiguration.getKeysForOverrideIdentifier(r),
          i = a.getKeysForOverrideIdentifier(r),
          l = [...i.filter(m => o.indexOf(m) === -1), ...o.filter(m => i.indexOf(m) === -1), ...o.filter(m => !equals2(this._defaultConfiguration.override(r).getValue(m), a.override(r).getValue(m)))];
        t.push([r, l]);
      }
      return this.updateDefaultConfiguration(a), {
        keys: n,
        overrides: t
      };
    }
    compareAndUpdatePolicyConfiguration(a) {
      const {
          added: n,
          updated: t,
          removed: s
        } = compare2(this._policyConfiguration, a),
        r = [...n, ...t, ...s];
      return r.length && this.updatePolicyConfiguration(a), {
        keys: r,
        overrides: []
      };
    }
    compareAndUpdateApplicationConfiguration(a) {
      const {
          added: n,
          updated: t,
          removed: s,
          overrides: r
        } = compare2(this.applicationConfiguration, a),
        o = [...n, ...t, ...s];
      return o.length && this.updateApplicationConfiguration(a), {
        keys: o,
        overrides: r
      };
    }
    compareAndUpdateLocalUserConfiguration(a) {
      const {
          added: n,
          updated: t,
          removed: s,
          overrides: r
        } = compare2(this.localUserConfiguration, a),
        o = [...n, ...t, ...s];
      return o.length && this.updateLocalUserConfiguration(a), {
        keys: o,
        overrides: r
      };
    }
    compareAndUpdateRemoteUserConfiguration(a) {
      const {
          added: n,
          updated: t,
          removed: s,
          overrides: r
        } = compare2(this.remoteUserConfiguration, a),
        o = [...n, ...t, ...s];
      return o.length && this.updateRemoteUserConfiguration(a), {
        keys: o,
        overrides: r
      };
    }
    compareAndUpdateWorkspaceConfiguration(a) {
      const {
          added: n,
          updated: t,
          removed: s,
          overrides: r
        } = compare2(this.workspaceConfiguration, a),
        o = [...n, ...t, ...s];
      return o.length && this.updateWorkspaceConfiguration(a), {
        keys: o,
        overrides: r
      };
    }
    compareAndUpdateFolderConfiguration(a, n) {
      const t = this.folderConfigurations.get(a),
        {
          added: s,
          updated: r,
          removed: o,
          overrides: i
        } = compare2(t, n),
        l = [...s, ...r, ...o];
      return (l.length || !t) && this.updateFolderConfiguration(a, n), {
        keys: l,
        overrides: i
      };
    }
    compareAndDeleteFolderConfiguration(a) {
      const n = this.folderConfigurations.get(a);
      if (!n) throw new Error("Unknown folder");
      this.deleteFolderConfiguration(a);
      const {
        added: t,
        updated: s,
        removed: r,
        overrides: o
      } = compare2(n, void 0);
      return {
        keys: [...t, ...s, ...r],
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
        const a = this._localUserConfiguration.merge(this._remoteUserConfiguration);
        this._userConfiguration = new ConfigurationModel(a.contents, a.keys, a.overrides, void 0, this.logService);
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
    getConsolidatedConfigurationModel(a, n, t) {
      let s = this.getConsolidatedConfigurationModelForResource(n, t);
      if (n.overrideIdentifier && (s = s.override(n.overrideIdentifier)), n.resource && (s = s.overrideWithGlobs(n.resource, t)), !this._policyConfiguration.isEmpty() && this._policyConfiguration.getValue(a) !== void 0) {
        s = s.merge();
        for (const r of this._policyConfiguration.keys) s.setValue(r, this._policyConfiguration.getValue(r));
      }
      return s;
    }
    getConsolidatedConfigurationModelForResource({
      resource: a
    }, n) {
      let t = this.getWorkspaceConsolidatedConfiguration();
      if (n && a) {
        const s = n.getFolder(a);
        s && (t = this.getFolderConsolidatedConfiguration(s.uri) || t);
        const r = this._memoryConfigurationByResource.get(a);
        r && (t = t.merge(r));
      }
      return t;
    }
    getWorkspaceConsolidatedConfiguration() {
      return this._workspaceConsolidatedConfiguration || (this._workspaceConsolidatedConfiguration = this._defaultConfiguration.merge(this.applicationConfiguration, this.userConfiguration, this._workspaceConfiguration, this._memoryConfiguration)), this._workspaceConsolidatedConfiguration;
    }
    getFolderConsolidatedConfiguration(a) {
      let n = this._foldersConsolidatedConfigurations.get(a);
      if (!n) {
        const t = this.getWorkspaceConsolidatedConfiguration(),
          s = this._folderConfigurations.get(a);
        s ? (n = t.merge(s), this._foldersConsolidatedConfigurations.set(a, n)) : n = t;
      }
      return n;
    }
    getFolderConfigurationModelForResource(a, n) {
      if (n && a) {
        const t = n.getFolder(a);
        if (t) return this._folderConfigurations.get(t.uri);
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
        folders: [...this._folderConfigurations.keys()].reduce((a, n) => {
          const {
            contents: t,
            overrides: s,
            keys: r
          } = this._folderConfigurations.get(n);
          return a.push([n, {
            contents: t,
            overrides: s,
            keys: r
          }]), a;
        }, [])
      };
    }
    allKeys() {
      const a = new Set();
      return this._defaultConfiguration.keys.forEach(n => a.add(n)), this.userConfiguration.keys.forEach(n => a.add(n)), this._workspaceConfiguration.keys.forEach(n => a.add(n)), this._folderConfigurations.forEach(n => n.keys.forEach(t => a.add(t))), [...a.values()];
    }
    allOverrideIdentifiers() {
      const a = new Set();
      return this._defaultConfiguration.getAllOverrideIdentifiers().forEach(n => a.add(n)), this.userConfiguration.getAllOverrideIdentifiers().forEach(n => a.add(n)), this._workspaceConfiguration.getAllOverrideIdentifiers().forEach(n => a.add(n)), this._folderConfigurations.forEach(n => n.getAllOverrideIdentifiers().forEach(t => a.add(t))), [...a.values()];
    }
    getAllKeysForOverrideIdentifier(a) {
      const n = new Set();
      return this._defaultConfiguration.getKeysForOverrideIdentifier(a).forEach(t => n.add(t)), this.userConfiguration.getKeysForOverrideIdentifier(a).forEach(t => n.add(t)), this._workspaceConfiguration.getKeysForOverrideIdentifier(a).forEach(t => n.add(t)), this._folderConfigurations.forEach(t => t.getKeysForOverrideIdentifier(a).forEach(s => n.add(s))), [...n.values()];
    }
    static parse(a, n) {
      const t = this.parseConfigurationModel(a.defaults, n),
        s = this.parseConfigurationModel(a.policy, n),
        r = this.parseConfigurationModel(a.application, n),
        o = this.parseConfigurationModel(a.userLocal, n),
        i = this.parseConfigurationModel(a.userRemote, n),
        l = this.parseConfigurationModel(a.workspace, n),
        m = a.folders.reduce((d, c) => (d.set(URI.revive(c[0]), this.parseConfigurationModel(c[1], n)), d), new ResourceMap());
      return new ms(t, s, r, o, i, l, m, ConfigurationModel.createEmptyModel(n), new ResourceMap(), n);
    }
    static parseConfigurationModel(a, n) {
      return new ConfigurationModel(a.contents, a.keys, a.overrides, a.raw, n);
    }
  },
  ConfigurationChangeEvent = class {
    constructor(e, a, n, t, s) {
      this.change = e, this.previous = a, this.currentConfiguraiton = n, this.currentWorkspace = t, this.logService = s, this._marker = `
`, this._markerCode1 = this._marker.charCodeAt(0), this._markerCode2 = 46, this.affectedKeys = new Set(), this._previousConfiguration = void 0;
      for (const r of e.keys) this.affectedKeys.add(r);
      for (const [, r] of e.overrides) for (const o of r) this.affectedKeys.add(o);
      this._affectsConfigStr = this._marker;
      for (const r of this.affectedKeys) this._affectsConfigStr += r + this._marker;
    }
    get previousConfiguration() {
      return !this._previousConfiguration && this.previous && (this._previousConfiguration = Configuration.parse(this.previous.data, this.logService)), this._previousConfiguration;
    }
    affectsConfiguration(e, a) {
      const n = this._marker + e,
        t = this._affectsConfigStr.indexOf(n);
      if (t < 0) return !1;
      const s = t + n.length;
      if (s >= this._affectsConfigStr.length) return !1;
      const r = this._affectsConfigStr.charCodeAt(s);
      if (r !== this._markerCode1 && r !== this._markerCode2) return !1;
      if (a) {
        const o = this.previousConfiguration ? this.previousConfiguration.getValue(e, a, this.previous?.workspace) : void 0,
          i = this.currentConfiguraiton.getValue(e, a, this.currentWorkspace);
        return !equals2(o, i);
      }
      return !0;
    }
  };
function compare2(e, a) {
  const {
      added: n,
      removed: t,
      updated: s
    } = compareConfigurationContents(a?.rawConfiguration, e?.rawConfiguration),
    r = [],
    o = e?.getAllOverrideIdentifiers() || [],
    i = a?.getAllOverrideIdentifiers() || [];
  if (a) {
    const l = i.filter(m => !o.includes(m));
    for (const m of l) r.push([m, a.getKeysForOverrideIdentifier(m)]);
  }
  if (e) {
    const l = o.filter(m => !i.includes(m));
    for (const m of l) r.push([m, e.getKeysForOverrideIdentifier(m)]);
  }
  if (a && e) {
    for (const l of o) if (i.includes(l)) {
      const m = compareConfigurationContents({
        contents: e.getOverrideValue(void 0, l) || {},
        keys: e.getKeysForOverrideIdentifier(l)
      }, {
        contents: a.getOverrideValue(void 0, l) || {},
        keys: a.getKeysForOverrideIdentifier(l)
      });
      r.push([l, [...m.added, ...m.removed, ...m.updated]]);
    }
  }
  return {
    added: n,
    removed: t,
    updated: s,
    overrides: r
  };
}
function compareConfigurationContents(e, a) {
  const n = e ? a ? e.keys.filter(r => a.keys.indexOf(r) === -1) : [...e.keys] : [],
    t = a ? e ? a.keys.filter(r => e.keys.indexOf(r) === -1) : [...a.keys] : [],
    s = [];
  if (e && a) {
    for (const r of a.keys) if (e.keys.indexOf(r) !== -1) {
      const o = getConfigurationValue(a.contents, r),
        i = getConfigurationValue(e.contents, r);
      equals2(o, i) || s.push(r);
    }
  }
  return {
    added: n,
    removed: t,
    updated: s
  };
}
function lookUp(e, a) {
  if (a) {
    const n = a.split(".");
    let t = e;
    for (let s = 0; t && s < n.length; s++) t = t[n[s]];
    return t;
  }
}
function isUri2(e) {
  return e instanceof URI;
}
function isResourceLanguage(e) {
  return e && e.uri instanceof URI && e.languageId && typeof e.languageId == "string";
}
function isLanguage(e) {
  return e && !e.uri && e.languageId && typeof e.languageId == "string";
}
function isWorkspaceFolder(e) {
  return e && e.uri instanceof URI && (!e.name || typeof e.name == "string") && (!e.index || typeof e.index == "number");
}
function scopeToOverrides(e) {
  if (isUri2(e)) return {
    resource: e
  };
  if (isResourceLanguage(e)) return {
    resource: e.uri,
    overrideIdentifier: e.languageId
  };
  if (isLanguage(e)) return {
    overrideIdentifier: e.languageId
  };
  if (isWorkspaceFolder(e)) return {
    resource: e.uri
  };
  if (e === null) return {
    resource: null
  };
}
var ExtHostConfiguration = class {
  constructor(e, a, n) {
    this._proxy = e.getProxy(MainContext.MainThreadConfiguration), this._extHostWorkspace = a, this._logService = n, this._barrier = new Barrier(), this._actual = null;
  }
  getConfigProvider() {
    return this._barrier.wait().then(e => this._actual);
  }
  $initializeConfiguration(e) {
    this._actual = new ExtHostConfigProvider(this._proxy, this._extHostWorkspace, e, this._logService), this._barrier.open();
  }
  $acceptConfigurationChanged(e, a) {
    this.getConfigProvider().then(n => n.$acceptConfigurationChanged(e, a));
  }
};
ExtHostConfiguration = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostWorkspace), __param(2, ILogService)], ExtHostConfiguration);