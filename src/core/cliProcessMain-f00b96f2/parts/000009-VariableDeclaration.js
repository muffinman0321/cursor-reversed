var Oe = class Gi {
    constructor(t, i, r, s, n) {
      this._contents = t, this._keys = i, this._overrides = r, this.raw = s, this.logService = n, this.overrideConfigurations = new Map();
    }
    static createEmptyModel(t) {
      return new Gi({}, [], [], void 0, t);
    }
    get rawConfiguration() {
      if (!this._rawConfiguration) if (this.raw) {
        const t = (Array.isArray(this.raw) ? this.raw : [this.raw]).map(i => {
          if (i instanceof Gi) return i;
          const r = new Tu("", this.logService);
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
      return t ? Hs(this.contents, t) : this.contents;
    }
    inspect(t, i) {
      const r = this;
      return {
        get value() {
          return Kr(r.rawConfiguration.getValue(t));
        },
        get override() {
          return i ? Kr(r.rawConfiguration.getOverrideValue(t, i)) : void 0;
        },
        get merged() {
          return Kr(i ? r.rawConfiguration.override(i).getValue(t) : r.rawConfiguration.getValue(t));
        },
        get overrides() {
          const s = [];
          for (const {
            contents: n,
            identifiers: o,
            keys: a
          } of r.rawConfiguration.overrides) {
            const l = new Gi(n, a, [], void 0, r.logService).getValue(t);
            l !== void 0 && s.push({
              identifiers: o,
              value: l
            });
          }
          return s.length ? Kr(s) : void 0;
        }
      };
    }
    getOverrideValue(t, i) {
      const r = this.getContentsForOverrideIdentifer(i);
      return r ? t ? Hs(r, t) : r : void 0;
    }
    getKeysForOverrideIdentifier(t) {
      const i = [];
      for (const r of this.overrides) r.identifiers.includes(t) && i.push(...r.keys);
      return $t(i);
    }
    getAllOverrideIdentifiers() {
      const t = [];
      for (const i of this.overrides) t.push(...i.identifiers);
      return $t(t);
    }
    override(t) {
      let i = this.overrideConfigurations.get(t);
      return i || (i = this.createOverrideConfigurationModel(t), this.overrideConfigurations.set(t, i)), i;
    }
    overrideWithGlobs(t, i) {
      const r = this.getAllOverrideIdentifiers().filter(Eu);
      if (r.length === 0) return this;
      let s;
      if (i) {
        const a = i.folders.find(l => t.toString().startsWith(l.uri.toString()));
        a ? (s = t.path.substring(a.uri.path.length), s.startsWith("/") && (s = s.substring(1))) : s = t.path;
      } else s = t.path;
      const n = [];
      for (const a of r) {
        const l = wg(a);
        l && Ug(l, s) && n.push(a);
      }
      if (n.length === 0) return this;
      let o = this;
      for (const a of n) o = o.override(a);
      return o;
    }
    merge(...t) {
      const i = Yt(this.contents),
        r = Yt(this.overrides),
        s = [...this.keys],
        n = this.raw ? Array.isArray(this.raw) ? [...this.raw] : [this.raw] : [this];
      for (const o of t) if (n.push(...(o.raw ? Array.isArray(o.raw) ? o.raw : [o.raw] : [o])), !o.isEmpty()) {
        this.mergeContents(i, o.contents);
        for (const a of o.overrides) {
          const [l] = r.filter(c => Hi(c.identifiers, a.identifiers));
          l ? (this.mergeContents(l.contents, a.contents), l.keys.push(...a.keys), l.keys = $t(l.keys)) : r.push(Yt(a));
        }
        for (const a of o.keys) s.indexOf(a) === -1 && s.push(a);
      }
      return new Gi(i, s, r, !n.length || n.every(o => o instanceof Gi) ? void 0 : n, this.logService);
    }
    createOverrideConfigurationModel(t) {
      const i = this.getContentsForOverrideIdentifer(t);
      if (!i || typeof i != "object" || !Object.keys(i).length) return this;
      const r = {};
      for (const s of $t([...Object.keys(this.contents), ...Object.keys(i)])) {
        let n = this.contents[s];
        const o = i[s];
        o && (typeof n == "object" && typeof o == "object" ? (n = Yt(n), this.mergeContents(n, o)) : n = o), r[s] = n;
      }
      return new Gi(r, this.keys, this.overrides, void 0, this.logService);
    }
    mergeContents(t, i) {
      for (const r of Object.keys(i)) {
        if (r in t && Ne(t[r]) && Ne(i[r])) {
          this.mergeContents(t[r], i[r]);
          continue;
        }
        t[r] = Yt(i[r]);
      }
    }
    getContentsForOverrideIdentifer(t) {
      let i = null,
        r = null;
      const s = n => {
        n && (r ? this.mergeContents(r, n) : r = Yt(n));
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
      i !== -1 && (this.keys.splice(i, 1), rg(this.contents, t), Zt.test(t) && this.overrides.splice(this.overrides.findIndex(r => Hi(r.identifiers, zr(t))), 1));
    }
    updateValue(t, i, r) {
      if (hu(this.contents, t, i, s => this.logService.error(s)), r = r || this.keys.indexOf(t) === -1, r && this.keys.push(t), Zt.test(t)) {
        const s = zr(t),
          n = {
            identifiers: s,
            keys: Object.keys(this.contents[t]),
            contents: Eo(this.contents[t], a => this.logService.error(a))
          },
          o = this.overrides.findIndex(a => Hi(a.identifiers, s));
        o !== -1 ? this.overrides[o] = n : this.overrides.push(n);
      }
    }
  },
  Tu = class {
    constructor(e, t) {
      this._name = e, this.logService = t, this._raw = null, this._configurationModel = null, this._restrictedConfigurations = [], this._parseErrors = [];
    }
    get configurationModel() {
      return this._configurationModel || Oe.createEmptyModel(this.logService);
    }
    get restrictedConfigurations() {
      return this._restrictedConfigurations;
    }
    get errors() {
      return this._parseErrors;
    }
    parse(e, t) {
      if (!Ze(e)) {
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
      this._configurationModel = new Oe(i, r, s, o ? [e] : void 0, this.logService), this._restrictedConfigurations = n || [];
    }
    doParseContent(e) {
      let t = {},
        i = null,
        r = [];
      const s = [],
        n = [];
      function o(l) {
        Array.isArray(r) ? r.push(l) : i !== null && (r[i] = l);
      }
      const a = {
        onObjectBegin: () => {
          const l = {};
          o(l), s.push(r), r = l, i = null;
        },
        onObjectProperty: l => {
          i = l;
        },
        onObjectEnd: () => {
          r = s.pop();
        },
        onArrayBegin: () => {
          const l = [];
          o(l), s.push(r), r = l, i = null;
        },
        onArrayEnd: () => {
          r = s.pop();
        },
        onLiteralValue: o,
        onError: (l, c, h) => {
          n.push({
            error: l,
            offset: c,
            length: h
          });
        }
      };
      if (e) try {
        Qs(e, a), t = r[0] || {};
      } catch (l) {
        this.logService.error(`Error while parsing settings file ${this._name}: ${l}`), this._parseErrors = [l];
      }
      return t;
    }
    doParseRaw(e, t) {
      const i = Ft.as(di.Configuration).getConfigurationProperties(),
        r = this.filter(e, i, !0, t);
      e = r.raw;
      const s = Eo(e, a => this.logService.error(`Conflict in settings file ${this._name}: ${a}`)),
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
      for (const a in e) if (Zt.test(a) && i) {
        const l = this.filter(e[a], t, !1, r);
        n[a] = l.raw, s = s || l.hasExcludedProperties, o.push(...l.restricted);
      } else {
        const l = this.filterProperty(a, e[a], t, r);
        o.push(...l.restricted), s = s || l.hasExcludedProperties, l.included ? n[a] = l.value : s = !0;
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
      if (!Ne(t) || Array.isArray(t)) return {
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
      let l = !1,
        c = !1;
      for (const h of n) {
        const f = this.filterProperty(`${e}.${h}`, t[h], i, r);
        f.restricted.length && a.push(...f.restricted), c = c || f.hasExcludedProperties, f.included ? (o[h] = f.value, l = !0) : c = !0;
      }
      return {
        included: l,
        value: o,
        restricted: a,
        hasExcludedProperties: c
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
      for (const r of Object.keys(e)) if (Zt.test(r)) {
        const s = {};
        for (const n in e[r]) s[n] = e[r][n];
        i.push({
          identifiers: zr(r),
          keys: Object.keys(s),
          contents: Eo(s, t)
        });
      }
      return i;
    }
  },
  Vg = class extends Q {
    constructor(e, t, i, r, s) {
      super(), this.userSettingsResource = e, this.parseOptions = t, this.fileService = r, this.logService = s, this._onDidChange = this._register(new M()), this.onDidChange = this._onDidChange.event, this.parser = new Tu(this.userSettingsResource.toString(), s), this._register(this.fileService.watch(i.dirname(this.userSettingsResource))), this._register(this.fileService.watch(this.userSettingsResource)), this._register(ne.any(ne.filter(this.fileService.onDidFilesChange, n => n.contains(this.userSettingsResource)), ne.filter(this.fileService.onDidRunOperation, n => (n.isOperation(0) || n.isOperation(3) || n.isOperation(1) || n.isOperation(4)) && i.isEqual(n.resource, e)))(() => this._onDidChange.fire()));
    }
    async loadConfiguration() {
      try {
        const e = await this.fileService.readFile(this.userSettingsResource);
        return this.parser.parse(e.value.toString() || "{}", this.parseOptions), this.parser.configurationModel;
      } catch {
        return Oe.createEmptyModel(this.logService);
      }
    }
    reparse(e) {
      return e && (this.parseOptions = e), this.parser.reparse(this.parseOptions), this.parser.configurationModel;
    }
    getRestrictedSettings() {
      return this.parser.restrictedConfigurations;
    }
  },
  Wg = class {
    constructor(e, t, i, r, s, n, o, a, l, c, h, f, d) {
      this.key = e, this.overrides = t, this._value = i, this.overrideIdentifiers = r, this.defaultConfiguration = s, this.policyConfiguration = n, this.applicationConfiguration = o, this.userConfiguration = a, this.localUserConfiguration = l, this.remoteUserConfiguration = c, this.workspaceConfiguration = h, this.folderConfigurationModel = f, this.memoryConfigurationModel = d;
    }
    get value() {
      return Kr(this._value);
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
  ko = class Jf {
    constructor(t, i, r, s, n, o, a, l, c, h) {
      this._defaultConfiguration = t, this._policyConfiguration = i, this._applicationConfiguration = r, this._localUserConfiguration = s, this._remoteUserConfiguration = n, this._workspaceConfiguration = o, this._folderConfigurations = a, this._memoryConfiguration = l, this._memoryConfigurationByResource = c, this.logService = h, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations = new Ye(), this._userConfiguration = null;
    }
    getValue(t, i, r) {
      return this.getConsolidatedConfigurationModel(t, i, r).getValue(t);
    }
    updateValue(t, i, r = {}) {
      let s;
      r.resource ? (s = this._memoryConfigurationByResource.get(r.resource), s || (s = Oe.createEmptyModel(this.logService), this._memoryConfigurationByResource.set(r.resource, s))) : s = this._memoryConfiguration, i === void 0 ? s.removeValue(t) : s.setValue(t, i), r.resource || (this._workspaceConsolidatedConfiguration = null);
    }
    inspect(t, i, r) {
      const s = this.getConsolidatedConfigurationModel(t, i, r),
        n = this.getFolderConfigurationModelForResource(i.resource, r),
        o = i.resource ? this._memoryConfigurationByResource.get(i.resource) || this._memoryConfiguration : this._memoryConfiguration,
        a = new Set();
      for (const l of s.overrides) for (const c of l.identifiers) s.getOverrideValue(t, c) !== void 0 && a.add(c);
      return new Wg(t, i, s.getValue(t), a.size ? [...a] : void 0, this._defaultConfiguration, this._policyConfiguration.isEmpty() ? void 0 : this._policyConfiguration, this.applicationConfiguration.isEmpty() ? void 0 : this.applicationConfiguration, this.userConfiguration, this.localUserConfiguration, this.remoteUserConfiguration, r ? this._workspaceConfiguration : void 0, n || void 0, o);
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
        } = gi(this._defaultConfiguration, t);
        i = [...s, ...n, ...o];
      }
      for (const s of i) for (const n of zr(s)) {
        const o = this._defaultConfiguration.getKeysForOverrideIdentifier(n),
          a = t.getKeysForOverrideIdentifier(n),
          l = [...a.filter(c => o.indexOf(c) === -1), ...o.filter(c => a.indexOf(c) === -1), ...o.filter(c => !Nt(this._defaultConfiguration.override(n).getValue(c), t.override(n).getValue(c)))];
        r.push([n, l]);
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
        } = gi(this._policyConfiguration, t),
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
        } = gi(this.applicationConfiguration, t),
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
        } = gi(this.localUserConfiguration, t),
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
        } = gi(this.remoteUserConfiguration, t),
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
        } = gi(this.workspaceConfiguration, t),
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
        } = gi(r, i),
        l = [...s, ...n, ...o];
      return (l.length || !r) && this.updateFolderConfiguration(t, i), {
        keys: l,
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
      } = gi(i, void 0);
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
        this._userConfiguration = new Oe(t.contents, t.keys, t.overrides, void 0, this.logService);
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
        l = this.parseConfigurationModel(t.workspace, i),
        c = t.folders.reduce((h, f) => (h.set(k.revive(f[0]), this.parseConfigurationModel(f[1], i)), h), new Ye());
      return new Jf(r, s, n, o, a, l, c, Oe.createEmptyModel(i), new Ye(), i);
    }
    static parseConfigurationModel(t, i) {
      return new Oe(t.contents, t.keys, t.overrides, t.raw, i);
    }
  },
  $g = class {
    constructor(e, t, i, r, s) {
      this.change = e, this.previous = t, this.currentConfiguraiton = i, this.currentWorkspace = r, this.logService = s, this._marker = `
`, this._markerCode1 = this._marker.charCodeAt(0), this._markerCode2 = 46, this.affectedKeys = new Set(), this._previousConfiguration = void 0;
      for (const n of e.keys) this.affectedKeys.add(n);
      for (const [, n] of e.overrides) for (const o of n) this.affectedKeys.add(o);
      this._affectsConfigStr = this._marker;
      for (const n of this.affectedKeys) this._affectsConfigStr += n + this._marker;
    }
    get previousConfiguration() {
      return !this._previousConfiguration && this.previous && (this._previousConfiguration = ko.parse(this.previous.data, this.logService)), this._previousConfiguration;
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
        return !Nt(o, a);
      }
      return !0;
    }
  };
function gi(e, t) {
  const {
      added: i,
      removed: r,
      updated: s
    } = Cu(t?.rawConfiguration, e?.rawConfiguration),
    n = [],
    o = e?.getAllOverrideIdentifiers() || [],
    a = t?.getAllOverrideIdentifiers() || [];
  if (t) {
    const l = a.filter(c => !o.includes(c));
    for (const c of l) n.push([c, t.getKeysForOverrideIdentifier(c)]);
  }
  if (e) {
    const l = o.filter(c => !a.includes(c));
    for (const c of l) n.push([c, e.getKeysForOverrideIdentifier(c)]);
  }
  if (t && e) {
    for (const l of o) if (a.includes(l)) {
      const c = Cu({
        contents: e.getOverrideValue(void 0, l) || {},
        keys: e.getKeysForOverrideIdentifier(l)
      }, {
        contents: t.getOverrideValue(void 0, l) || {},
        keys: t.getKeysForOverrideIdentifier(l)
      });
      n.push([l, [...c.added, ...c.removed, ...c.updated]]);
    }
  }
  return {
    added: i,
    removed: r,
    updated: s,
    overrides: n
  };
}
function Cu(e, t) {
  const i = e ? t ? e.keys.filter(n => t.keys.indexOf(n) === -1) : [...e.keys] : [],
    r = t ? e ? t.keys.filter(n => e.keys.indexOf(n) === -1) : [...t.keys] : [],
    s = [];
  if (e && t) {
    for (const n of t.keys) if (e.keys.indexOf(n) !== -1) {
      const o = Hs(t.contents, n),
        a = Hs(e.contents, n);
      Nt(o, a) || s.push(n);
    }
  }
  return {
    added: i,
    removed: r,
    updated: s
  };
}
b(), b(), b();
function cr(e) {
  return Do(e, 0);
}
function Do(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? ei(349, t) : Array.isArray(e) ? qg(e, t) : zg(e, t);
    case "string":
      return Ou(e, t);
    case "boolean":
      return Bg(e, t);
    case "number":
      return ei(e, t);
    case "undefined":
      return ei(937, t);
    default:
      return ei(617, t);
  }
}
function ei(e, t) {
  return (t << 5) - t + e | 0;
}
function Bg(e, t) {
  return ei(e ? 433 : 863, t);
}
function Ou(e, t) {
  t = ei(149417, t);
  for (let i = 0, r = e.length; i < r; i++) t = ei(e.charCodeAt(i), t);
  return t;
}
function qg(e, t) {
  return t = ei(104579, t), e.reduce((i, r) => Do(r, i), t);
}
function zg(e, t) {
  return t = ei(181387, t), Object.keys(e).sort().reduce((i, r) => (i = Ou(r, i), Do(e[r], i)), t);
}
function Lo(e, t, i = 32) {
  const r = i - t,
    s = ~((1 << r) - 1);
  return (e << t | (s & e) >>> r) >>> 0;
}
function jr(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(i => i.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}