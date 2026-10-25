var qe = class wr {
    constructor(t, i, r, s, n) {
      this._contents = t, this._keys = i, this._overrides = r, this.raw = s, this.logService = n, this.overrideConfigurations = new Map();
    }
    static createEmptyModel(t) {
      return new wr({}, [], [], void 0, t);
    }
    get rawConfiguration() {
      if (!this._rawConfiguration) if (this.raw) {
        const t = (Array.isArray(this.raw) ? this.raw : [this.raw]).map(i => {
          if (i instanceof wr) return i;
          const r = new _g("", this.logService);
          return r.parseRaw(i), r.configurationModel;
        });
        this._rawConfiguration = t.reduce((i, r) => r === i ? r : i.merge(r), t[0]);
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
    getValue(t) {
      return t ? bo(this.contents, t) : this.contents;
    }
    inspect(t, i) {
      const r = this;
      return {
        get value() {
          return Qs(r.rawConfiguration.getValue(t));
        },
        get override() {
          return i ? Qs(r.rawConfiguration.getOverrideValue(t, i)) : void 0;
        },
        get merged() {
          return Qs(i ? r.rawConfiguration.override(i).getValue(t) : r.rawConfiguration.getValue(t));
        },
        get overrides() {
          const s = [];
          for (const {
            contents: n,
            identifiers: o,
            keys: a
          } of r.rawConfiguration.overrides) {
            const c = new wr(n, a, [], void 0, r.logService).getValue(t);
            c !== void 0 && s.push({
              identifiers: o,
              value: c
            });
          }
          return s.length ? Qs(s) : void 0;
        }
      };
    }
    getOverrideValue(t, i) {
      const r = this.getContentsForOverrideIdentifer(i);
      return r ? t ? bo(r, t) : r : void 0;
    }
    getKeysForOverrideIdentifier(t) {
      const i = [];
      for (const r of this.overrides) r.identifiers.includes(t) && i.push(...r.keys);
      return ri(i);
    }
    getAllOverrideIdentifiers() {
      const t = [];
      for (const i of this.overrides) t.push(...i.identifiers);
      return ri(t);
    }
    override(t) {
      let i = this.overrideConfigurations.get(t);
      return i || (i = this.createOverrideConfigurationModel(t), this.overrideConfigurations.set(t, i)), i;
    }
    overrideWithGlobs(t, i) {
      const r = this.getAllOverrideIdentifiers().filter(Wp);
      if (r.length === 0) return this;
      let s;
      if (i) {
        const a = i.folders.find(c => t.toString().startsWith(c.uri.toString()));
        a ? (s = t.path.substring(a.uri.path.length), s.startsWith("/") && (s = s.substring(1))) : s = t.path;
      } else s = t.path;
      const n = [];
      for (const a of r) {
        const c = NS(a);
        c && rE(c, s) && n.push(a);
      }
      if (n.length === 0) return this;
      let o = this;
      for (const a of n) o = o.override(a);
      return o;
    }
    merge(...t) {
      const i = Di(this.contents),
        r = Di(this.overrides),
        s = [...this.keys],
        n = this.raw ? Array.isArray(this.raw) ? [...this.raw] : [this.raw] : [this];
      for (const o of t) if (n.push(...(o.raw ? Array.isArray(o.raw) ? o.raw : [o.raw] : [o])), !o.isEmpty()) {
        this.mergeContents(i, o.contents);
        for (const a of o.overrides) {
          const [c] = r.filter(l => br(l.identifiers, a.identifiers));
          c ? (this.mergeContents(c.contents, a.contents), c.keys.push(...a.keys), c.keys = ri(c.keys)) : r.push(Di(a));
        }
        for (const a of o.keys) s.indexOf(a) === -1 && s.push(a);
      }
      return new wr(i, s, r, !n.length || n.every(o => o instanceof wr) ? void 0 : n, this.logService);
    }
    createOverrideConfigurationModel(t) {
      const i = this.getContentsForOverrideIdentifer(t);
      if (!i || typeof i != "object" || !Object.keys(i).length) return this;
      const r = {};
      for (const s of ri([...Object.keys(this.contents), ...Object.keys(i)])) {
        let n = this.contents[s];
        const o = i[s];
        o && (typeof n == "object" && typeof o == "object" ? (n = Di(n), this.mergeContents(n, o)) : n = o), r[s] = n;
      }
      return new wr(r, this.keys, this.overrides, void 0, this.logService);
    }
    mergeContents(t, i) {
      for (const r of Object.keys(i)) {
        if (r in t && Ve(t[r]) && Ve(i[r])) {
          this.mergeContents(t[r], i[r]);
          continue;
        }
        t[r] = Di(i[r]);
      }
    }
    getContentsForOverrideIdentifer(t) {
      let i = null,
        r = null;
      const s = n => {
        n && (r ? this.mergeContents(r, n) : r = Di(n));
      };
      for (const n of this.overrides) n.identifiers.length === 1 && n.identifiers[0] === t ? i = n.contents : n.identifiers.includes(t) && s(n.contents);
      return s(i), r;
    }
    toJSON() {
      return {
        contents: this.contents,
        overrides: this.overrides,
        keys: this.keys
      };
    }
    addValue(t, i) {
      this.updateValue(t, i, !0);
    }
    setValue(t, i) {
      this.updateValue(t, i, !1);
    }
    removeValue(t) {
      const i = this.keys.indexOf(t);
      i !== -1 && (this.keys.splice(i, 1), RS(this.contents, t), Ti.test(t) && this.overrides.splice(this.overrides.findIndex(r => br(r.identifiers, Hs(t))), 1));
    }
    updateValue(t, i, r) {
      if (Lp(this.contents, t, i, s => this.logService.error(s)), r = r || this.keys.indexOf(t) === -1, r && this.keys.push(t), Ti.test(t)) {
        const s = Hs(t),
          n = {
            identifiers: s,
            keys: Object.keys(this.contents[t]),
            contents: el(this.contents[t], a => this.logService.error(a))
          },
          o = this.overrides.findIndex(a => br(a.identifiers, s));
        o !== -1 ? this.overrides[o] = n : this.overrides.push(n);
      }
    }
  },
  _g = class {
    constructor(e, t) {
      this._name = e, this.logService = t, this._raw = null, this._configurationModel = null, this._restrictedConfigurations = [], this._parseErrors = [];
    }
    get configurationModel() {
      return this._configurationModel || qe.createEmptyModel(this.logService);
    }
    get restrictedConfigurations() {
      return this._restrictedConfigurations;
    }
    get errors() {
      return this._parseErrors;
    }
    parse(e, t) {
      if (!ot(e)) {
        const i = this.doParseContent(e);
        this.parseRaw(i, t);
      }
    }
    reparse(e) {
      this._raw && this.parseRaw(this._raw, e);
    }
    parseRaw(e, t) {
      this._raw = e;
      const {
        contents: i,
        keys: r,
        overrides: s,
        restricted: n,
        hasExcludedProperties: o
      } = this.doParseRaw(e, t);
      this._configurationModel = new qe(i, r, s, o ? [e] : void 0, this.logService), this._restrictedConfigurations = n || [];
    }
    doParseContent(e) {
      let t = {},
        i = null,
        r = [];
      const s = [],
        n = [];
      function o(c) {
        Array.isArray(r) ? r.push(c) : i !== null && (r[i] = c);
      }
      const a = {
        onObjectBegin: () => {
          const c = {};
          o(c), s.push(r), r = c, i = null;
        },
        onObjectProperty: c => {
          i = c;
        },
        onObjectEnd: () => {
          r = s.pop();
        },
        onArrayBegin: () => {
          const c = [];
          o(c), s.push(r), r = c, i = null;
        },
        onArrayEnd: () => {
          r = s.pop();
        },
        onLiteralValue: o,
        onError: (c, l, h) => {
          n.push({
            error: c,
            offset: l,
            length: h
          });
        }
      };
      if (e) try {
        Fo(e, a), t = r[0] || {};
      } catch (c) {
        this.logService.error(`Error while parsing settings file ${this._name}: ${c}`), this._parseErrors = [c];
      }
      return t;
    }
    doParseRaw(e, t) {
      const i = $t.as(li.Configuration).getConfigurationProperties(),
        r = this.filter(e, i, !0, t);
      e = r.raw;
      const s = el(e, a => this.logService.error(`Conflict in settings file ${this._name}: ${a}`)),
        n = Object.keys(e),
        o = this.toOverrides(e, a => this.logService.error(`Conflict in settings file ${this._name}: ${a}`));
      return {
        contents: s,
        keys: n,
        overrides: o,
        restricted: r.restricted,
        hasExcludedProperties: r.hasExcludedProperties
      };
    }
    filter(e, t, i, r) {
      let s = !1;
      if (!r?.scopes && !r?.skipRestricted && !r?.exclude?.length) return {
        raw: e,
        restricted: [],
        hasExcludedProperties: s
      };
      const n = {},
        o = [];
      for (const a in e) if (Ti.test(a) && i) {
        const c = this.filter(e[a], t, !1, r);
        n[a] = c.raw, s = s || c.hasExcludedProperties, o.push(...c.restricted);
      } else {
        const c = this.filterProperty(a, e[a], t, r);
        o.push(...c.restricted), s = s || c.hasExcludedProperties, c.included ? n[a] = c.value : s = !0;
      }
      return {
        raw: n,
        restricted: o,
        hasExcludedProperties: s
      };
    }
    filterProperty(e, t, i, r) {
      const s = i[e];
      if (s) return {
        included: this.shouldInclude(e, s, r),
        value: t,
        restricted: s.restricted ? [e] : [],
        hasExcludedProperties: !1
      };
      if (!Ve(t) || Array.isArray(t)) return {
        included: this.shouldInclude(e, s, r),
        value: t,
        restricted: [],
        hasExcludedProperties: !1
      };
      if (r.exclude?.includes(e)) return {
        included: !1,
        value: t,
        restricted: [],
        hasExcludedProperties: !1
      };
      const n = Object.keys(t);
      if (n.length === 0) return {
        included: this.shouldInclude(e, s, r),
        value: t,
        restricted: [],
        hasExcludedProperties: !1
      };
      const o = {},
        a = [];
      let c = !1,
        l = !1;
      for (const h of n) {
        const d = this.filterProperty(`${e}.${h}`, t[h], i, r);
        d.restricted.length && a.push(...d.restricted), l = l || d.hasExcludedProperties, d.included ? (o[h] = d.value, c = !0) : l = !0;
      }
      return {
        included: c,
        value: o,
        restricted: a,
        hasExcludedProperties: l
      };
    }
    shouldInclude(e, t, i) {
      if (i.exclude?.includes(e)) return !1;
      if (i.include?.includes(e)) return !0;
      if (i.skipRestricted && t?.restricted || i.skipUnregistered && !t) return !1;
      const r = t ? typeof t.scope < "u" ? t.scope : 4 : void 0;
      return r === void 0 || i.scopes === void 0 ? !0 : i.scopes.includes(r);
    }
    toOverrides(e, t) {
      const i = [];
      for (const r of Object.keys(e)) if (Ti.test(r)) {
        const s = {};
        for (const n in e[r]) s[n] = e[r][n];
        i.push({
          identifiers: Hs(r),
          keys: Object.keys(s),
          contents: el(s, t)
        });
      }
      return i;
    }
  },
  aE = class extends $ {
    constructor(e, t, i, r, s) {
      super(), this.userSettingsResource = e, this.parseOptions = t, this.fileService = r, this.logService = s, this._onDidChange = this._register(new D()), this.onDidChange = this._onDidChange.event, this.parser = new _g(this.userSettingsResource.toString(), s), this._register(this.fileService.watch(i.dirname(this.userSettingsResource))), this._register(this.fileService.watch(this.userSettingsResource)), this._register(B.any(B.filter(this.fileService.onDidFilesChange, n => n.contains(this.userSettingsResource)), B.filter(this.fileService.onDidRunOperation, n => (n.isOperation(0) || n.isOperation(3) || n.isOperation(1) || n.isOperation(4)) && i.isEqual(n.resource, e)))(() => this._onDidChange.fire()));
    }
    async loadConfiguration() {
      try {
        const e = await this.fileService.readFile(this.userSettingsResource);
        return this.parser.parse(e.value.toString() || "{}", this.parseOptions), this.parser.configurationModel;
      } catch {
        return qe.createEmptyModel(this.logService);
      }
    }
    reparse(e) {
      return e && (this.parseOptions = e), this.parser.reparse(this.parseOptions), this.parser.configurationModel;
    }
    getRestrictedSettings() {
      return this.parser.restrictedConfigurations;
    }
  },
  cE = class {
    constructor(e, t, i, r, s, n, o, a, c, l, h, d, f) {
      this.key = e, this.overrides = t, this._value = i, this.overrideIdentifiers = r, this.defaultConfiguration = s, this.policyConfiguration = n, this.applicationConfiguration = o, this.userConfiguration = a, this.localUserConfiguration = c, this.remoteUserConfiguration = l, this.workspaceConfiguration = h, this.folderConfigurationModel = d, this.memoryConfigurationModel = f;
    }
    get value() {
      return Qs(this._value);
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
  Il = class Bv {
    constructor(t, i, r, s, n, o, a, c, l, h) {
      this._defaultConfiguration = t, this._policyConfiguration = i, this._applicationConfiguration = r, this._localUserConfiguration = s, this._remoteUserConfiguration = n, this._workspaceConfiguration = o, this._folderConfigurations = a, this._memoryConfiguration = c, this._memoryConfigurationByResource = l, this.logService = h, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations = new at(), this._userConfiguration = null;
    }
    getValue(t, i, r) {
      return this.getConsolidatedConfigurationModel(t, i, r).getValue(t);
    }
    updateValue(t, i, r = {}) {
      let s;
      r.resource ? (s = this._memoryConfigurationByResource.get(r.resource), s || (s = qe.createEmptyModel(this.logService), this._memoryConfigurationByResource.set(r.resource, s))) : s = this._memoryConfiguration, i === void 0 ? s.removeValue(t) : s.setValue(t, i), r.resource || (this._workspaceConsolidatedConfiguration = null);
    }
    inspect(t, i, r) {
      const s = this.getConsolidatedConfigurationModel(t, i, r),
        n = this.getFolderConfigurationModelForResource(i.resource, r),
        o = i.resource ? this._memoryConfigurationByResource.get(i.resource) || this._memoryConfiguration : this._memoryConfiguration,
        a = new Set();
      for (const c of s.overrides) for (const l of c.identifiers) s.getOverrideValue(t, l) !== void 0 && a.add(l);
      return new cE(t, i, s.getValue(t), a.size ? [...a] : void 0, this._defaultConfiguration, this._policyConfiguration.isEmpty() ? void 0 : this._policyConfiguration, this.applicationConfiguration.isEmpty() ? void 0 : this.applicationConfiguration, this.userConfiguration, this.localUserConfiguration, this.remoteUserConfiguration, r ? this._workspaceConfiguration : void 0, n || void 0, o);
    }
    keys(t) {
      const i = this.getFolderConfigurationModelForResource(void 0, t);
      return {
        default: this._defaultConfiguration.keys.slice(0),
        user: this.userConfiguration.keys.slice(0),
        workspace: this._workspaceConfiguration.keys.slice(0),
        workspaceFolder: i ? i.keys.slice(0) : []
      };
    }
    updateDefaultConfiguration(t) {
      this._defaultConfiguration = t, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updatePolicyConfiguration(t) {
      this._policyConfiguration = t;
    }
    updateApplicationConfiguration(t) {
      this._applicationConfiguration = t, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateLocalUserConfiguration(t) {
      this._localUserConfiguration = t, this._userConfiguration = null, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateRemoteUserConfiguration(t) {
      this._remoteUserConfiguration = t, this._userConfiguration = null, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateWorkspaceConfiguration(t) {
      this._workspaceConfiguration = t, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations.clear();
    }
    updateFolderConfiguration(t, i) {
      this._folderConfigurations.set(t, i), this._foldersConsolidatedConfigurations.delete(t);
    }
    deleteFolderConfiguration(t) {
      this.folderConfigurations.delete(t), this._foldersConsolidatedConfigurations.delete(t);
    }
    compareAndUpdateDefaultConfiguration(t, i) {
      const r = [];
      if (!i) {
        const {
          added: s,
          updated: n,
          removed: o
        } = Ki(this._defaultConfiguration, t);
        i = [...s, ...n, ...o];
      }
      for (const s of i) for (const n of Hs(s)) {
        const o = this._defaultConfiguration.getKeysForOverrideIdentifier(n),
          a = t.getKeysForOverrideIdentifier(n),
          c = [...a.filter(l => o.indexOf(l) === -1), ...o.filter(l => a.indexOf(l) === -1), ...o.filter(l => !ui(this._defaultConfiguration.override(n).getValue(l), t.override(n).getValue(l)))];
        r.push([n, c]);
      }
      return this.updateDefaultConfiguration(t), {
        keys: i,
        overrides: r
      };
    }
    compareAndUpdatePolicyConfiguration(t) {
      const {
          added: i,
          updated: r,
          removed: s
        } = Ki(this._policyConfiguration, t),
        n = [...i, ...r, ...s];
      return n.length && this.updatePolicyConfiguration(t), {
        keys: n,
        overrides: []
      };
    }
    compareAndUpdateApplicationConfiguration(t) {
      const {
          added: i,
          updated: r,
          removed: s,
          overrides: n
        } = Ki(this.applicationConfiguration, t),
        o = [...i, ...r, ...s];
      return o.length && this.updateApplicationConfiguration(t), {
        keys: o,
        overrides: n
      };
    }
    compareAndUpdateLocalUserConfiguration(t) {
      const {
          added: i,
          updated: r,
          removed: s,
          overrides: n
        } = Ki(this.localUserConfiguration, t),
        o = [...i, ...r, ...s];
      return o.length && this.updateLocalUserConfiguration(t), {
        keys: o,
        overrides: n
      };
    }
    compareAndUpdateRemoteUserConfiguration(t) {
      const {
          added: i,
          updated: r,
          removed: s,
          overrides: n
        } = Ki(this.remoteUserConfiguration, t),
        o = [...i, ...r, ...s];
      return o.length && this.updateRemoteUserConfiguration(t), {
        keys: o,
        overrides: n
      };
    }
    compareAndUpdateWorkspaceConfiguration(t) {
      const {
          added: i,
          updated: r,
          removed: s,
          overrides: n
        } = Ki(this.workspaceConfiguration, t),
        o = [...i, ...r, ...s];
      return o.length && this.updateWorkspaceConfiguration(t), {
        keys: o,
        overrides: n
      };
    }
    compareAndUpdateFolderConfiguration(t, i) {
      const r = this.folderConfigurations.get(t),
        {
          added: s,
          updated: n,
          removed: o,
          overrides: a
        } = Ki(r, i),
        c = [...s, ...n, ...o];
      return (c.length || !r) && this.updateFolderConfiguration(t, i), {
        keys: c,
        overrides: a
      };
    }
    compareAndDeleteFolderConfiguration(t) {
      const i = this.folderConfigurations.get(t);
      if (!i) throw new Error("Unknown folder");
      this.deleteFolderConfiguration(t);
      const {
        added: r,
        updated: s,
        removed: n,
        overrides: o
      } = Ki(i, void 0);
      return {
        keys: [...r, ...s, ...n],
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
        const t = this._localUserConfiguration.merge(this._remoteUserConfiguration);
        this._userConfiguration = new qe(t.contents, t.keys, t.overrides, void 0, this.logService);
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
    getConsolidatedConfigurationModel(t, i, r) {
      let s = this.getConsolidatedConfigurationModelForResource(i, r);
      if (i.overrideIdentifier && (s = s.override(i.overrideIdentifier)), i.resource && (s = s.overrideWithGlobs(i.resource, r)), !this._policyConfiguration.isEmpty() && this._policyConfiguration.getValue(t) !== void 0) {
        s = s.merge();
        for (const n of this._policyConfiguration.keys) s.setValue(n, this._policyConfiguration.getValue(n));
      }
      return s;
    }
    getConsolidatedConfigurationModelForResource({
      resource: t
    }, i) {
      let r = this.getWorkspaceConsolidatedConfiguration();
      if (i && t) {
        const s = i.getFolder(t);
        s && (r = this.getFolderConsolidatedConfiguration(s.uri) || r);
        const n = this._memoryConfigurationByResource.get(t);
        n && (r = r.merge(n));
      }
      return r;
    }
    getWorkspaceConsolidatedConfiguration() {
      return this._workspaceConsolidatedConfiguration || (this._workspaceConsolidatedConfiguration = this._defaultConfiguration.merge(this.applicationConfiguration, this.userConfiguration, this._workspaceConfiguration, this._memoryConfiguration)), this._workspaceConsolidatedConfiguration;
    }
    getFolderConsolidatedConfiguration(t) {
      let i = this._foldersConsolidatedConfigurations.get(t);
      if (!i) {
        const r = this.getWorkspaceConsolidatedConfiguration(),
          s = this._folderConfigurations.get(t);
        s ? (i = r.merge(s), this._foldersConsolidatedConfigurations.set(t, i)) : i = r;
      }
      return i;
    }
    getFolderConfigurationModelForResource(t, i) {
      if (i && t) {
        const r = i.getFolder(t);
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
        folders: [...this._folderConfigurations.keys()].reduce((t, i) => {
          const {
            contents: r,
            overrides: s,
            keys: n
          } = this._folderConfigurations.get(i);
          return t.push([i, {
            contents: r,
            overrides: s,
            keys: n
          }]), t;
        }, [])
      };
    }
    allKeys() {
      const t = new Set();
      return this._defaultConfiguration.keys.forEach(i => t.add(i)), this.userConfiguration.keys.forEach(i => t.add(i)), this._workspaceConfiguration.keys.forEach(i => t.add(i)), this._folderConfigurations.forEach(i => i.keys.forEach(r => t.add(r))), [...t.values()];
    }
    allOverrideIdentifiers() {
      const t = new Set();
      return this._defaultConfiguration.getAllOverrideIdentifiers().forEach(i => t.add(i)), this.userConfiguration.getAllOverrideIdentifiers().forEach(i => t.add(i)), this._workspaceConfiguration.getAllOverrideIdentifiers().forEach(i => t.add(i)), this._folderConfigurations.forEach(i => i.getAllOverrideIdentifiers().forEach(r => t.add(r))), [...t.values()];
    }
    getAllKeysForOverrideIdentifier(t) {
      const i = new Set();
      return this._defaultConfiguration.getKeysForOverrideIdentifier(t).forEach(r => i.add(r)), this.userConfiguration.getKeysForOverrideIdentifier(t).forEach(r => i.add(r)), this._workspaceConfiguration.getKeysForOverrideIdentifier(t).forEach(r => i.add(r)), this._folderConfigurations.forEach(r => r.getKeysForOverrideIdentifier(t).forEach(s => i.add(s))), [...i.values()];
    }
    static parse(t, i) {
      const r = this.parseConfigurationModel(t.defaults, i),
        s = this.parseConfigurationModel(t.policy, i),
        n = this.parseConfigurationModel(t.application, i),
        o = this.parseConfigurationModel(t.userLocal, i),
        a = this.parseConfigurationModel(t.userRemote, i),
        c = this.parseConfigurationModel(t.workspace, i),
        l = t.folders.reduce((h, d) => (h.set(P.revive(d[0]), this.parseConfigurationModel(d[1], i)), h), new at());
      return new Bv(r, s, n, o, a, c, l, qe.createEmptyModel(i), new at(), i);
    }
    static parseConfigurationModel(t, i) {
      return new qe(t.contents, t.keys, t.overrides, t.raw, i);
    }
  },
  lE = class {
    constructor(e, t, i, r, s) {
      this.change = e, this.previous = t, this.currentConfiguraiton = i, this.currentWorkspace = r, this.logService = s, this._marker = `
`, this._markerCode1 = this._marker.charCodeAt(0), this._markerCode2 = 46, this.affectedKeys = new Set(), this._previousConfiguration = void 0;
      for (const n of e.keys) this.affectedKeys.add(n);
      for (const [, n] of e.overrides) for (const o of n) this.affectedKeys.add(o);
      this._affectsConfigStr = this._marker;
      for (const n of this.affectedKeys) this._affectsConfigStr += n + this._marker;
    }
    get previousConfiguration() {
      return !this._previousConfiguration && this.previous && (this._previousConfiguration = Il.parse(this.previous.data, this.logService)), this._previousConfiguration;
    }
    affectsConfiguration(e, t) {
      const i = this._marker + e,
        r = this._affectsConfigStr.indexOf(i);
      if (r < 0) return !1;
      const s = r + i.length;
      if (s >= this._affectsConfigStr.length) return !1;
      const n = this._affectsConfigStr.charCodeAt(s);
      if (n !== this._markerCode1 && n !== this._markerCode2) return !1;
      if (t) {
        const o = this.previousConfiguration ? this.previousConfiguration.getValue(e, t, this.previous?.workspace) : void 0,
          a = this.currentConfiguraiton.getValue(e, t, this.currentWorkspace);
        return !ui(o, a);
      }
      return !0;
    }
  };
function Ki(e, t) {
  const {
      added: i,
      removed: r,
      updated: s
    } = yg(t?.rawConfiguration, e?.rawConfiguration),
    n = [],
    o = e?.getAllOverrideIdentifiers() || [],
    a = t?.getAllOverrideIdentifiers() || [];
  if (t) {
    const c = a.filter(l => !o.includes(l));
    for (const l of c) n.push([l, t.getKeysForOverrideIdentifier(l)]);
  }
  if (e) {
    const c = o.filter(l => !a.includes(l));
    for (const l of c) n.push([l, e.getKeysForOverrideIdentifier(l)]);
  }
  if (t && e) {
    for (const c of o) if (a.includes(c)) {
      const l = yg({
        contents: e.getOverrideValue(void 0, c) || {},
        keys: e.getKeysForOverrideIdentifier(c)
      }, {
        contents: t.getOverrideValue(void 0, c) || {},
        keys: t.getKeysForOverrideIdentifier(c)
      });
      n.push([c, [...l.added, ...l.removed, ...l.updated]]);
    }
  }
  return {
    added: i,
    removed: r,
    updated: s,
    overrides: n
  };
}
function yg(e, t) {
  const i = e ? t ? e.keys.filter(n => t.keys.indexOf(n) === -1) : [...e.keys] : [],
    r = t ? e ? t.keys.filter(n => e.keys.indexOf(n) === -1) : [...t.keys] : [],
    s = [];
  if (e && t) {
    for (const n of t.keys) if (e.keys.indexOf(n) !== -1) {
      const o = bo(t.contents, n),
        a = bo(e.contents, n);
      ui(o, a) || s.push(n);
    }
  }
  return {
    added: i,
    removed: r,
    updated: s
  };
}
g(), g();