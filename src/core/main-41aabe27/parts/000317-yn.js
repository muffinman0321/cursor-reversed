yn,
  o4,
  d4e,
  u4e,
  xb,
  m4e,
  p4e = g({
    "configurationModels.js"() {
      "use strict";

      p(), $n(), re(), ei(), j(), mr(), ss(), tt(), Se(), ot(), _a(), ci(), GM(), yn = class Ol {
        constructor(t, n, r, s, i) {
          this._contents = t, this._keys = n, this._overrides = r, this.raw = s, this.logService = i, this.overrideConfigurations = new Map();
        }
        static createEmptyModel(t) {
          return new Ol({}, [], [], void 0, t);
        }
        get rawConfiguration() {
          if (!this._rawConfiguration) if (this.raw) {
            const t = (Array.isArray(this.raw) ? this.raw : [this.raw]).map(n => {
              if (n instanceof Ol) return n;
              const r = new o4("", this.logService);
              return r.parseRaw(n), r.configurationModel;
            });
            this._rawConfiguration = t.reduce((n, r) => r === n ? r : n.merge(r), t[0]);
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
          return t ? kT(this.contents, t) : this.contents;
        }
        inspect(t, n) {
          const r = this;
          return {
            get value() {
              return S_(r.rawConfiguration.getValue(t));
            },
            get override() {
              return n ? S_(r.rawConfiguration.getOverrideValue(t, n)) : void 0;
            },
            get merged() {
              return S_(n ? r.rawConfiguration.override(n).getValue(t) : r.rawConfiguration.getValue(t));
            },
            get overrides() {
              const s = [];
              for (const {
                contents: i,
                identifiers: a,
                keys: o
              } of r.rawConfiguration.overrides) {
                const l = new Ol(i, o, [], void 0, r.logService).getValue(t);
                l !== void 0 && s.push({
                  identifiers: a,
                  value: l
                });
              }
              return s.length ? S_(s) : void 0;
            }
          };
        }
        getOverrideValue(t, n) {
          const r = this.getContentsForOverrideIdentifer(n);
          return r ? t ? kT(r, t) : r : void 0;
        }
        getKeysForOverrideIdentifier(t) {
          const n = [];
          for (const r of this.overrides) r.identifiers.includes(t) && n.push(...r.keys);
          return si(n);
        }
        getAllOverrideIdentifiers() {
          const t = [];
          for (const n of this.overrides) t.push(...n.identifiers);
          return si(t);
        }
        override(t) {
          let n = this.overrideConfigurations.get(t);
          return n || (n = this.createOverrideConfigurationModel(t), this.overrideConfigurations.set(t, n)), n;
        }
        overrideWithGlobs(t, n) {
          const r = this.getAllOverrideIdentifiers().filter(v3);
          if (r.length === 0) return this;
          let s;
          if (n) {
            const o = n.folders.find(l => t.toString().startsWith(l.uri.toString()));
            o ? (s = t.path.substring(o.uri.path.length), s.startsWith("/") && (s = s.substring(1))) : s = t.path;
          } else s = t.path;
          const i = [];
          for (const o of r) {
            const l = Q3e(o);
            l && yKe(l, s) && i.push(o);
          }
          if (i.length === 0) return this;
          let a = this;
          for (const o of i) a = a.override(o);
          return a;
        }
        merge(...t) {
          const n = Vs(this.contents),
            r = Vs(this.overrides),
            s = [...this.keys],
            i = this.raw ? Array.isArray(this.raw) ? [...this.raw] : [this.raw] : [this];
          for (const a of t) if (i.push(...(a.raw ? Array.isArray(a.raw) ? a.raw : [a.raw] : [a])), !a.isEmpty()) {
            this.mergeContents(n, a.contents);
            for (const o of a.overrides) {
              const [l] = r.filter(d => jm(d.identifiers, o.identifiers));
              l ? (this.mergeContents(l.contents, o.contents), l.keys.push(...o.keys), l.keys = si(l.keys)) : r.push(Vs(o));
            }
            for (const o of a.keys) s.indexOf(o) === -1 && s.push(o);
          }
          return new Ol(n, s, r, !i.length || i.every(a => a instanceof Ol) ? void 0 : i, this.logService);
        }
        createOverrideConfigurationModel(t) {
          const n = this.getContentsForOverrideIdentifer(t);
          if (!n || typeof n != "object" || !Object.keys(n).length) return this;
          const r = {};
          for (const s of si([...Object.keys(this.contents), ...Object.keys(n)])) {
            let i = this.contents[s];
            const a = n[s];
            a && (typeof i == "object" && typeof a == "object" ? (i = Vs(i), this.mergeContents(i, a)) : i = a), r[s] = i;
          }
          return new Ol(r, this.keys, this.overrides, void 0, this.logService);
        }
        mergeContents(t, n) {
          for (const r of Object.keys(n)) {
            if (r in t && Un(t[r]) && Un(n[r])) {
              this.mergeContents(t[r], n[r]);
              continue;
            }
            t[r] = Vs(n[r]);
          }
        }
        getContentsForOverrideIdentifer(t) {
          let n = null,
            r = null;
          const s = i => {
            i && (r ? this.mergeContents(r, i) : r = Vs(i));
          };
          for (const i of this.overrides) i.identifiers.length === 1 && i.identifiers[0] === t ? n = i.contents : i.identifiers.includes(t) && s(i.contents);
          return s(n), r;
        }
        toJSON() {
          return {
            contents: this.contents,
            overrides: this.overrides,
            keys: this.keys
          };
        }
        addValue(t, n) {
          this.updateValue(t, n, !0);
        }
        setValue(t, n) {
          this.updateValue(t, n, !1);
        }
        removeValue(t) {
          const n = this.keys.indexOf(t);
          n !== -1 && (this.keys.splice(n, 1), q3e(this.contents, t), Ni.test(t) && this.overrides.splice(this.overrides.findIndex(r => jm(r.identifiers, sp(t))), 1));
        }
        updateValue(t, n, r) {
          if (m3(this.contents, t, n, s => this.logService.error(s)), r = r || this.keys.indexOf(t) === -1, r && this.keys.push(t), Ni.test(t)) {
            const s = sp(t),
              i = {
                identifiers: s,
                keys: Object.keys(this.contents[t]),
                contents: c0(this.contents[t], o => this.logService.error(o))
              },
              a = this.overrides.findIndex(o => jm(o.identifiers, s));
            a !== -1 ? this.overrides[a] = i : this.overrides.push(i);
          }
        }
      }, o4 = class {
        constructor(e, t) {
          this._name = e, this.logService = t, this._raw = null, this._configurationModel = null, this._restrictedConfigurations = [], this._parseErrors = [];
        }
        get configurationModel() {
          return this._configurationModel || yn.createEmptyModel(this.logService);
        }
        get restrictedConfigurations() {
          return this._restrictedConfigurations;
        }
        get errors() {
          return this._parseErrors;
        }
        parse(e, t) {
          if (!yr(e)) {
            const n = this.doParseContent(e);
            this.parseRaw(n, t);
          }
        }
        reparse(e) {
          this._raw && this.parseRaw(this._raw, e);
        }
        parseRaw(e, t) {
          this._raw = e;
          const {
            contents: n,
            keys: r,
            overrides: s,
            restricted: i,
            hasExcludedProperties: a
          } = this.doParseRaw(e, t);
          this._configurationModel = new yn(n, r, s, a ? [e] : void 0, this.logService), this._restrictedConfigurations = i || [];
        }
        doParseContent(e) {
          let t = {},
            n = null,
            r = [];
          const s = [],
            i = [];
          function a(l) {
            Array.isArray(r) ? r.push(l) : n !== null && (r[n] = l);
          }
          const o = {
            onObjectBegin: () => {
              const l = {};
              a(l), s.push(r), r = l, n = null;
            },
            onObjectProperty: l => {
              n = l;
            },
            onObjectEnd: () => {
              r = s.pop();
            },
            onArrayBegin: () => {
              const l = [];
              a(l), s.push(r), r = l, n = null;
            },
            onArrayEnd: () => {
              r = s.pop();
            },
            onLiteralValue: a,
            onError: (l, d, u) => {
              i.push({
                error: l,
                offset: d,
                length: u
              });
            }
          };
          if (e) try {
            Yv(e, o), t = r[0] || {};
          } catch (l) {
            this.logService.error(`Error while parsing settings file ${this._name}: ${l}`), this._parseErrors = [l];
          }
          return t;
        }
        doParseRaw(e, t) {
          const n = hr.as(Qr.Configuration).getConfigurationProperties(),
            r = this.filter(e, n, !0, t);
          e = r.raw;
          const s = c0(e, o => this.logService.error(`Conflict in settings file ${this._name}: ${o}`)),
            i = Object.keys(e),
            a = this.toOverrides(e, o => this.logService.error(`Conflict in settings file ${this._name}: ${o}`));
          return {
            contents: s,
            keys: i,
            overrides: a,
            restricted: r.restricted,
            hasExcludedProperties: r.hasExcludedProperties
          };
        }
        filter(e, t, n, r) {
          let s = !1;
          if (!r?.scopes && !r?.skipRestricted && !r?.exclude?.length) return {
            raw: e,
            restricted: [],
            hasExcludedProperties: s
          };
          const i = {},
            a = [];
          for (const o in e) if (Ni.test(o) && n) {
            const l = this.filter(e[o], t, !1, r);
            i[o] = l.raw, s = s || l.hasExcludedProperties, a.push(...l.restricted);
          } else {
            const l = this.filterProperty(o, e[o], t, r);
            a.push(...l.restricted), s = s || l.hasExcludedProperties, l.included ? i[o] = l.value : s = !0;
          }
          return {
            raw: i,
            restricted: a,
            hasExcludedProperties: s
          };
        }
        filterProperty(e, t, n, r) {
          const s = n[e];
          if (s) return {
            included: this.shouldInclude(e, s, r),
            value: t,
            restricted: s.restricted ? [e] : [],
            hasExcludedProperties: !1
          };
          if (!Un(t) || Array.isArray(t)) return {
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
          const i = Object.keys(t);
          if (i.length === 0) return {
            included: this.shouldInclude(e, s, r),
            value: t,
            restricted: [],
            hasExcludedProperties: !1
          };
          const a = {},
            o = [];
          let l = !1,
            d = !1;
          for (const u of i) {
            const m = this.filterProperty(`${e}.${u}`, t[u], n, r);
            m.restricted.length && o.push(...m.restricted), d = d || m.hasExcludedProperties, m.included ? (a[u] = m.value, l = !0) : d = !0;
          }
          return {
            included: l,
            value: a,
            restricted: o,
            hasExcludedProperties: d
          };
        }
        shouldInclude(e, t, n) {
          if (n.exclude?.includes(e)) return !1;
          if (n.include?.includes(e)) return !0;
          if (n.skipRestricted && t?.restricted || n.skipUnregistered && !t) return !1;
          const r = t ? typeof t.scope < "u" ? t.scope : 4 : void 0;
          return r === void 0 || n.scopes === void 0 ? !0 : n.scopes.includes(r);
        }
        toOverrides(e, t) {
          const n = [];
          for (const r of Object.keys(e)) if (Ni.test(r)) {
            const s = {};
            for (const i in e[r]) s[i] = e[r][i];
            n.push({
              identifiers: sp(r),
              keys: Object.keys(s),
              contents: c0(s, t)
            });
          }
          return n;
        }
      }, d4e = class extends Y {
        constructor(e, t, n, r, s) {
          super(), this.userSettingsResource = e, this.parseOptions = t, this.fileService = r, this.logService = s, this._onDidChange = this._register(new N()), this.onDidChange = this._onDidChange.event, this.parser = new o4(this.userSettingsResource.toString(), s), this._register(this.fileService.watch(n.dirname(this.userSettingsResource))), this._register(this.fileService.watch(this.userSettingsResource)), this._register(O.any(O.filter(this.fileService.onDidFilesChange, i => i.contains(this.userSettingsResource)), O.filter(this.fileService.onDidRunOperation, i => (i.isOperation(0) || i.isOperation(3) || i.isOperation(1) || i.isOperation(4)) && n.isEqual(i.resource, e)))(() => this._onDidChange.fire()));
        }
        async loadConfiguration() {
          try {
            const e = await this.fileService.readFile(this.userSettingsResource);
            return this.parser.parse(e.value.toString() || "{}", this.parseOptions), this.parser.configurationModel;
          } catch {
            return yn.createEmptyModel(this.logService);
          }
        }
        reparse(e) {
          return e && (this.parseOptions = e), this.parser.reparse(this.parseOptions), this.parser.configurationModel;
        }
        getRestrictedSettings() {
          return this.parser.restrictedConfigurations;
        }
      }, u4e = class {
        constructor(e, t, n, r, s, i, a, o, l, d, u, m, f) {
          this.key = e, this.overrides = t, this._value = n, this.overrideIdentifiers = r, this.defaultConfiguration = s, this.policyConfiguration = i, this.applicationConfiguration = a, this.userConfiguration = o, this.localUserConfiguration = l, this.remoteUserConfiguration = d, this.workspaceConfiguration = u, this.folderConfigurationModel = m, this.memoryConfigurationModel = f;
        }
        get value() {
          return S_(this._value);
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
      }, xb = class nFe {
        constructor(t, n, r, s, i, a, o, l, d, u) {
          this._defaultConfiguration = t, this._policyConfiguration = n, this._applicationConfiguration = r, this._localUserConfiguration = s, this._remoteUserConfiguration = i, this._workspaceConfiguration = a, this._folderConfigurations = o, this._memoryConfiguration = l, this._memoryConfigurationByResource = d, this.logService = u, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations = new Xn(), this._userConfiguration = null;
        }
        getValue(t, n, r) {
          return this.getConsolidatedConfigurationModel(t, n, r).getValue(t);
        }
        updateValue(t, n, r = {}) {
          let s;
          r.resource ? (s = this._memoryConfigurationByResource.get(r.resource), s || (s = yn.createEmptyModel(this.logService), this._memoryConfigurationByResource.set(r.resource, s))) : s = this._memoryConfiguration, n === void 0 ? s.removeValue(t) : s.setValue(t, n), r.resource || (this._workspaceConsolidatedConfiguration = null);
        }
        inspect(t, n, r) {
          const s = this.getConsolidatedConfigurationModel(t, n, r),
            i = this.getFolderConfigurationModelForResource(n.resource, r),
            a = n.resource ? this._memoryConfigurationByResource.get(n.resource) || this._memoryConfiguration : this._memoryConfiguration,
            o = new Set();
          for (const l of s.overrides) for (const d of l.identifiers) s.getOverrideValue(t, d) !== void 0 && o.add(d);
          return new u4e(t, n, s.getValue(t), o.size ? [...o] : void 0, this._defaultConfiguration, this._policyConfiguration.isEmpty() ? void 0 : this._policyConfiguration, this.applicationConfiguration.isEmpty() ? void 0 : this.applicationConfiguration, this.userConfiguration, this.localUserConfiguration, this.remoteUserConfiguration, r ? this._workspaceConfiguration : void 0, i || void 0, a);
        }
        keys(t) {
          const n = this.getFolderConfigurationModelForResource(void 0, t);
          return {
            default: this._defaultConfiguration.keys.slice(0),
            user: this.userConfiguration.keys.slice(0),
            workspace: this._workspaceConfiguration.keys.slice(0),
            workspaceFolder: n ? n.keys.slice(0) : []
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
        updateFolderConfiguration(t, n) {
          this._folderConfigurations.set(t, n), this._foldersConsolidatedConfigurations.delete(t);
        }
        deleteFolderConfiguration(t) {
          this.folderConfigurations.delete(t), this._foldersConsolidatedConfigurations.delete(t);
        }
        compareAndUpdateDefaultConfiguration(t, n) {
          const r = [];
          if (!n) {
            const {
              added: s,
              updated: i,
              removed: a
            } = Ko(this._defaultConfiguration, t);
            n = [...s, ...i, ...a];
          }
          for (const s of n) for (const i of sp(s)) {
            const a = this._defaultConfiguration.getKeysForOverrideIdentifier(i),
              o = t.getKeysForOverrideIdentifier(i),
              l = [...o.filter(d => a.indexOf(d) === -1), ...a.filter(d => o.indexOf(d) === -1), ...a.filter(d => !$s(this._defaultConfiguration.override(i).getValue(d), t.override(i).getValue(d)))];
            r.push([i, l]);
          }
          return this.updateDefaultConfiguration(t), {
            keys: n,
            overrides: r
          };
        }
        compareAndUpdatePolicyConfiguration(t) {
          const {
              added: n,
              updated: r,
              removed: s
            } = Ko(this._policyConfiguration, t),
            i = [...n, ...r, ...s];
          return i.length && this.updatePolicyConfiguration(t), {
            keys: i,
            overrides: []
          };
        }
        compareAndUpdateApplicationConfiguration(t) {
          const {
              added: n,
              updated: r,
              removed: s,
              overrides: i
            } = Ko(this.applicationConfiguration, t),
            a = [...n, ...r, ...s];
          return a.length && this.updateApplicationConfiguration(t), {
            keys: a,
            overrides: i
          };
        }
        compareAndUpdateLocalUserConfiguration(t) {
          const {
              added: n,
              updated: r,
              removed: s,
              overrides: i
            } = Ko(this.localUserConfiguration, t),
            a = [...n, ...r, ...s];
          return a.length && this.updateLocalUserConfiguration(t), {
            keys: a,
            overrides: i
          };
        }
        compareAndUpdateRemoteUserConfiguration(t) {
          const {
              added: n,
              updated: r,
              removed: s,
              overrides: i
            } = Ko(this.remoteUserConfiguration, t),
            a = [...n, ...r, ...s];
          return a.length && this.updateRemoteUserConfiguration(t), {
            keys: a,
            overrides: i
          };
        }
        compareAndUpdateWorkspaceConfiguration(t) {
          const {
              added: n,
              updated: r,
              removed: s,
              overrides: i
            } = Ko(this.workspaceConfiguration, t),
            a = [...n, ...r, ...s];
          return a.length && this.updateWorkspaceConfiguration(t), {
            keys: a,
            overrides: i
          };
        }
        compareAndUpdateFolderConfiguration(t, n) {
          const r = this.folderConfigurations.get(t),
            {
              added: s,
              updated: i,
              removed: a,
              overrides: o
            } = Ko(r, n),
            l = [...s, ...i, ...a];
          return (l.length || !r) && this.updateFolderConfiguration(t, n), {
            keys: l,
            overrides: o
          };
        }
        compareAndDeleteFolderConfiguration(t) {
          const n = this.folderConfigurations.get(t);
          if (!n) throw new Error("Unknown folder");
          this.deleteFolderConfiguration(t);
          const {
            added: r,
            updated: s,
            removed: i,
            overrides: a
          } = Ko(n, void 0);
          return {
            keys: [...r, ...s, ...i],
            overrides: a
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
            this._userConfiguration = new yn(t.contents, t.keys, t.overrides, void 0, this.logService);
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
        getConsolidatedConfigurationModel(t, n, r) {
          let s = this.getConsolidatedConfigurationModelForResource(n, r);
          if (n.overrideIdentifier && (s = s.override(n.overrideIdentifier)), n.resource && (s = s.overrideWithGlobs(n.resource, r)), !this._policyConfiguration.isEmpty() && this._policyConfiguration.getValue(t) !== void 0) {
            s = s.merge();
            for (const i of this._policyConfiguration.keys) s.setValue(i, this._policyConfiguration.getValue(i));
          }
          return s;
        }
        getConsolidatedConfigurationModelForResource({
          resource: t
        }, n) {
          let r = this.getWorkspaceConsolidatedConfiguration();
          if (n && t) {
            const s = n.getFolder(t);
            s && (r = this.getFolderConsolidatedConfiguration(s.uri) || r);
            const i = this._memoryConfigurationByResource.get(t);
            i && (r = r.merge(i));
          }
          return r;
        }
        getWorkspaceConsolidatedConfiguration() {
          return this._workspaceConsolidatedConfiguration || (this._workspaceConsolidatedConfiguration = this._defaultConfiguration.merge(this.applicationConfiguration, this.userConfiguration, this._workspaceConfiguration, this._memoryConfiguration)), this._workspaceConsolidatedConfiguration;
        }
        getFolderConsolidatedConfiguration(t) {
          let n = this._foldersConsolidatedConfigurations.get(t);
          if (!n) {
            const r = this.getWorkspaceConsolidatedConfiguration(),
              s = this._folderConfigurations.get(t);
            s ? (n = r.merge(s), this._foldersConsolidatedConfigurations.set(t, n)) : n = r;
          }
          return n;
        }
        getFolderConfigurationModelForResource(t, n) {
          if (n && t) {
            const r = n.getFolder(t);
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
            folders: [...this._folderConfigurations.keys()].reduce((t, n) => {
              const {
                contents: r,
                overrides: s,
                keys: i
              } = this._folderConfigurations.get(n);
              return t.push([n, {
                contents: r,
                overrides: s,
                keys: i
              }]), t;
            }, [])
          };
        }
        allKeys() {
          const t = new Set();
          return this._defaultConfiguration.keys.forEach(n => t.add(n)), this.userConfiguration.keys.forEach(n => t.add(n)), this._workspaceConfiguration.keys.forEach(n => t.add(n)), this._folderConfigurations.forEach(n => n.keys.forEach(r => t.add(r))), [...t.values()];
        }
        allOverrideIdentifiers() {
          const t = new Set();
          return this._defaultConfiguration.getAllOverrideIdentifiers().forEach(n => t.add(n)), this.userConfiguration.getAllOverrideIdentifiers().forEach(n => t.add(n)), this._workspaceConfiguration.getAllOverrideIdentifiers().forEach(n => t.add(n)), this._folderConfigurations.forEach(n => n.getAllOverrideIdentifiers().forEach(r => t.add(r))), [...t.values()];
        }
        getAllKeysForOverrideIdentifier(t) {
          const n = new Set();
          return this._defaultConfiguration.getKeysForOverrideIdentifier(t).forEach(r => n.add(r)), this.userConfiguration.getKeysForOverrideIdentifier(t).forEach(r => n.add(r)), this._workspaceConfiguration.getKeysForOverrideIdentifier(t).forEach(r => n.add(r)), this._folderConfigurations.forEach(r => r.getKeysForOverrideIdentifier(t).forEach(s => n.add(s))), [...n.values()];
        }
        static parse(t, n) {
          const r = this.parseConfigurationModel(t.defaults, n),
            s = this.parseConfigurationModel(t.policy, n),
            i = this.parseConfigurationModel(t.application, n),
            a = this.parseConfigurationModel(t.userLocal, n),
            o = this.parseConfigurationModel(t.userRemote, n),
            l = this.parseConfigurationModel(t.workspace, n),
            d = t.folders.reduce((u, m) => (u.set(F.revive(m[0]), this.parseConfigurationModel(m[1], n)), u), new Xn());
          return new nFe(r, s, i, a, o, l, d, yn.createEmptyModel(n), new Xn(), n);
        }
        static parseConfigurationModel(t, n) {
          return new yn(t.contents, t.keys, t.overrides, t.raw, n);
        }
      }, m4e = class {
        constructor(e, t, n, r, s) {
          this.change = e, this.previous = t, this.currentConfiguraiton = n, this.currentWorkspace = r, this.logService = s, this._marker = `
`, this._markerCode1 = this._marker.charCodeAt(0), this._markerCode2 = 46, this.affectedKeys = new Set(), this._previousConfiguration = void 0;
          for (const i of e.keys) this.affectedKeys.add(i);
          for (const [, i] of e.overrides) for (const a of i) this.affectedKeys.add(a);
          this._affectsConfigStr = this._marker;
          for (const i of this.affectedKeys) this._affectsConfigStr += i + this._marker;
        }
        get previousConfiguration() {
          return !this._previousConfiguration && this.previous && (this._previousConfiguration = xb.parse(this.previous.data, this.logService)), this._previousConfiguration;
        }
        affectsConfiguration(e, t) {
          const n = this._marker + e,
            r = this._affectsConfigStr.indexOf(n);
          if (r < 0) return !1;
          const s = r + n.length;
          if (s >= this._affectsConfigStr.length) return !1;
          const i = this._affectsConfigStr.charCodeAt(s);
          if (i !== this._markerCode1 && i !== this._markerCode2) return !1;
          if (t) {
            const a = this.previousConfiguration ? this.previousConfiguration.getValue(e, t, this.previous?.workspace) : void 0,
              o = this.currentConfiguraiton.getValue(e, t, this.currentWorkspace);
            return !$s(a, o);
          }
          return !0;
        }
      };
    }
  }),
  h4e,
  g4e,
  Fb