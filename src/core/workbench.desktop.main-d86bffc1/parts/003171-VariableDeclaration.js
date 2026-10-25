var CFa = class extends Ee {
  constructor(e, t, n) {
    super(), this.statusbarService = e, this.commandService = t, this.keybindingService = n, this.disposable = this._register(new on()), this.zoomLevelLabel = void 0;
  }
  updateZoomEntry(e, t) {
    typeof e == "string" ? (this.disposable.value || this.createZoomEntry(e), this.updateZoomLevelLabel(t)) : this.disposable.clear();
  }
  createZoomEntry(e) {
    const t = new We();
    this.disposable.value = t;
    const n = ze(".zoom-status"),
      i = ze(".zoom-status-left");
    n.appendChild(i);
    const r = t.add(new dr("workbench.action.zoomOut", k(12070, null), Ft.asClassName(Oe.remove), !0, () => this.commandService.executeCommand(r.id))),
      s = t.add(new dr("workbench.action.zoomIn", k(12071, null), Ft.asClassName(Oe.plus), !0, () => this.commandService.executeCommand(s.id))),
      o = t.add(new dr("workbench.action.zoomReset", k(12072, null), void 0, !0, () => this.commandService.executeCommand(o.id)));
    o.tooltip = k(12073, null, o.label, this.keybindingService.lookupKeybinding(o.id)?.getLabel());
    const a = t.add(new dr("workbench.action.openSettings", k(12074, null), Ft.asClassName(Oe.settingsGear), !0, () => this.commandService.executeCommand(a.id, "window.zoom"))),
      c = t.add(new dr("zoomLabel", void 0, void 0, !1));
    this.zoomLevelLabel = c, t.add(en(() => this.zoomLevelLabel = void 0));
    const l = t.add(new pm(i, {
      hoverDelegate: Y5t
    }));
    l.push(r, {
      icon: !0,
      label: !1,
      keybinding: this.keybindingService.lookupKeybinding(r.id)?.getLabel()
    }), l.push(this.zoomLevelLabel, {
      icon: !1,
      label: !0
    }), l.push(s, {
      icon: !0,
      label: !1,
      keybinding: this.keybindingService.lookupKeybinding(s.id)?.getLabel()
    });
    const u = ze(".zoom-status-right");
    n.appendChild(u);
    const h = t.add(new pm(u, {
      hoverDelegate: Y5t
    }));
    h.push(o, {
      icon: !1,
      label: !0
    }), h.push(a, {
      icon: !0,
      label: !1,
      keybinding: this.keybindingService.lookupKeybinding(a.id)?.getLabel()
    });
    const p = k(12075, null);
    t.add(this.statusbarService.addEntry({
      name: p,
      text: e,
      tooltip: n,
      ariaLabel: p,
      command: tzt,
      kind: "prominent"
    }, "status.windowZoom", 1, 102));
  }
  updateZoomLevelLabel(e) {
    if (this.zoomLevelLabel) {
      const t = dee(e, !0).window,
        n = Math.round(aee(t) * 100),
        i = Yre(t);
      this.zoomLevelLabel.label = `${i}`, this.zoomLevelLabel.tooltip = k(12076, null, i, n);
    }
  }
};
CFa = re([C(0, CS), C(1, Wn), C(2, Yr)], CFa), e_(), Jt(), ii(), Ct(), Qt(), I(), Qt(), Ct(), lc(), bu(), we(), gn(), hi(), F3(), di(), I(), br(), Ct(), YE(), we(), lc(), bu(), Ir(), Qt(), Sn(), _h(), pr(), ZD();
function jei(e) {
  return Object.isFrozen(e) ? e : VHg(e);
}
var QI = class oPt {
    constructor(t, n, i, r, s) {
      this._contents = t, this._keys = n, this._overrides = i, this.raw = r, this.logService = s, this.overrideConfigurations = new Map();
    }
    static createEmptyModel(t) {
      return new oPt({}, [], [], void 0, t);
    }
    get rawConfiguration() {
      if (!this._rawConfiguration) if (this.raw) {
        const t = (Array.isArray(this.raw) ? this.raw : [this.raw]).map(n => {
          if (n instanceof oPt) return n;
          const i = new Yje("", this.logService);
          return i.parseRaw(n), i.configurationModel;
        });
        this._rawConfiguration = t.reduce((n, i) => i === n ? i : n.merge(i), t[0]);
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
      return t ? Tki(this.contents, t) : this.contents;
    }
    inspect(t, n) {
      const i = this;
      return {
        get value() {
          return jei(i.rawConfiguration.getValue(t));
        },
        get override() {
          return n ? jei(i.rawConfiguration.getOverrideValue(t, n)) : void 0;
        },
        get merged() {
          return jei(n ? i.rawConfiguration.override(n).getValue(t) : i.rawConfiguration.getValue(t));
        },
        get overrides() {
          const r = [];
          for (const {
            contents: s,
            identifiers: o,
            keys: a
          } of i.rawConfiguration.overrides) {
            const c = new oPt(s, a, [], void 0, i.logService).getValue(t);
            c !== void 0 && r.push({
              identifiers: o,
              value: c
            });
          }
          return r.length ? jei(r) : void 0;
        }
      };
    }
    getOverrideValue(t, n) {
      const i = this.getContentsForOverrideIdentifer(n);
      return i ? t ? Tki(i, t) : i : void 0;
    }
    getKeysForOverrideIdentifier(t) {
      const n = [];
      for (const i of this.overrides) i.identifiers.includes(t) && n.push(...i.keys);
      return eg(n);
    }
    getAllOverrideIdentifiers() {
      const t = [];
      for (const n of this.overrides) t.push(...n.identifiers);
      return eg(t);
    }
    override(t) {
      let n = this.overrideConfigurations.get(t);
      return n || (n = this.createOverrideConfigurationModel(t), this.overrideConfigurations.set(t, n)), n;
    }
    overrideWithGlobs(t, n) {
      const i = this.getAllOverrideIdentifiers().filter(OHc);
      if (i.length === 0) return this;
      let r;
      if (n) {
        const a = n.folders.find(c => t.toString().startsWith(c.uri.toString()));
        a ? (r = t.path.substring(a.uri.path.length), r.startsWith("/") && (r = r.substring(1))) : r = t.path;
      } else r = t.path;
      const s = [];
      for (const a of i) {
        const c = d$g(a);
        c && EF(c, r) && s.push(a);
      }
      if (s.length === 0) return this;
      let o = this;
      for (const a of s) o = o.override(a);
      return o;
    }
    merge(...t) {
      const n = lu(this.contents),
        i = lu(this.overrides),
        r = [...this.keys],
        s = this.raw ? Array.isArray(this.raw) ? [...this.raw] : [this.raw] : [this];
      for (const o of t) if (s.push(...(o.raw ? Array.isArray(o.raw) ? o.raw : [o.raw] : [o])), !o.isEmpty()) {
        this.mergeContents(n, o.contents);
        for (const a of o.overrides) {
          const [c] = i.filter(l => nh(l.identifiers, a.identifiers));
          c ? (this.mergeContents(c.contents, a.contents), c.keys.push(...a.keys), c.keys = eg(c.keys)) : i.push(lu(a));
        }
        for (const a of o.keys) r.indexOf(a) === -1 && r.push(a);
      }
      return new oPt(n, r, i, !s.length || s.every(o => o instanceof oPt) ? void 0 : s, this.logService);
    }
    createOverrideConfigurationModel(t) {
      const n = this.getContentsForOverrideIdentifer(t);
      if (!n || typeof n != "object" || !Object.keys(n).length) return this;
      const i = {};
      for (const r of eg([...Object.keys(this.contents), ...Object.keys(n)])) {
        let s = this.contents[r];
        const o = n[r];
        o && (typeof s == "object" && typeof o == "object" ? (s = lu(s), this.mergeContents(s, o)) : s = o), i[r] = s;
      }
      return new oPt(i, this.keys, this.overrides, void 0, this.logService);
    }
    mergeContents(t, n) {
      for (const i of Object.keys(n)) {
        if (i in t && up(t[i]) && up(n[i])) {
          this.mergeContents(t[i], n[i]);
          continue;
        }
        t[i] = lu(n[i]);
      }
    }
    getContentsForOverrideIdentifer(t) {
      let n = null,
        i = null;
      const r = s => {
        s && (i ? this.mergeContents(i, s) : i = lu(s));
      };
      for (const s of this.overrides) s.identifiers.length === 1 && s.identifiers[0] === t ? n = s.contents : s.identifiers.includes(t) && r(s.contents);
      return r(n), i;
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
      n !== -1 && (this.keys.splice(n, 1), s$g(this.contents, t), IU.test(t) && this.overrides.splice(this.overrides.findIndex(i => nh(i.identifiers, F3t(t))), 1));
    }
    updateValue(t, n, i) {
      if (THc(this.contents, t, n, r => this.logService.error(r)), i = i || this.keys.indexOf(t) === -1, i && this.keys.push(t), IU.test(t)) {
        const r = F3t(t),
          s = {
            identifiers: r,
            keys: Object.keys(this.contents[t]),
            contents: pbn(this.contents[t], a => this.logService.error(a))
          },
          o = this.overrides.findIndex(a => nh(a.identifiers, r));
        o !== -1 ? this.overrides[o] = s : this.overrides.push(s);
      }
    }
  },
  Yje = class {
    constructor(e, t) {
      this._name = e, this.logService = t, this._raw = null, this._configurationModel = null, this._restrictedConfigurations = [], this._parseErrors = [];
    }
    get configurationModel() {
      return this._configurationModel || QI.createEmptyModel(this.logService);
    }
    get restrictedConfigurations() {
      return this._restrictedConfigurations;
    }
    get errors() {
      return this._parseErrors;
    }
    parse(e, t) {
      if (!wf(e)) {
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
        keys: i,
        overrides: r,
        restricted: s,
        hasExcludedProperties: o
      } = this.doParseRaw(e, t);
      this._configurationModel = new QI(n, i, r, o ? [e] : void 0, this.logService), this._restrictedConfigurations = s || [];
    }
    doParseContent(e) {
      let t = {},
        n = null,
        i = [];
      const r = [],
        s = [];
      function o(c) {
        Array.isArray(i) ? i.push(c) : n !== null && (i[n] = c);
      }
      const a = {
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
      };
      if (e) try {
        Nnt(e, a), t = i[0] || {};
      } catch (c) {
        this.logService.error(`Error while parsing settings file ${this._name}: ${c}`), this._parseErrors = [c];
      }
      return t;
    }
    doParseRaw(e, t) {
      const n = yn.as(gu.Configuration).getConfigurationProperties(),
        i = this.filter(e, n, !0, t);
      e = i.raw;
      const r = pbn(e, a => this.logService.error(`Conflict in settings file ${this._name}: ${a}`)),
        s = Object.keys(e),
        o = this.toOverrides(e, a => this.logService.error(`Conflict in settings file ${this._name}: ${a}`));
      return {
        contents: r,
        keys: s,
        overrides: o,
        restricted: i.restricted,
        hasExcludedProperties: i.hasExcludedProperties
      };
    }
    filter(e, t, n, i) {
      let r = !1;
      if (!i?.scopes && !i?.skipRestricted && !i?.exclude?.length) return {
        raw: e,
        restricted: [],
        hasExcludedProperties: r
      };
      const s = {},
        o = [];
      for (const a in e) if (IU.test(a) && n) {
        const c = this.filter(e[a], t, !1, i);
        s[a] = c.raw, r = r || c.hasExcludedProperties, o.push(...c.restricted);
      } else {
        const c = this.filterProperty(a, e[a], t, i);
        o.push(...c.restricted), r = r || c.hasExcludedProperties, c.included ? s[a] = c.value : r = !0;
      }
      return {
        raw: s,
        restricted: o,
        hasExcludedProperties: r
      };
    }
    filterProperty(e, t, n, i) {
      const r = n[e];
      if (r) return {
        included: this.shouldInclude(e, r, i),
        value: t,
        restricted: r.restricted ? [e] : [],
        hasExcludedProperties: !1
      };
      if (!up(t) || Array.isArray(t)) return {
        included: this.shouldInclude(e, r, i),
        value: t,
        restricted: [],
        hasExcludedProperties: !1
      };
      if (i.exclude?.includes(e)) return {
        included: !1,
        value: t,
        restricted: [],
        hasExcludedProperties: !1
      };
      const s = Object.keys(t);
      if (s.length === 0) return {
        included: this.shouldInclude(e, r, i),
        value: t,
        restricted: [],
        hasExcludedProperties: !1
      };
      const o = {},
        a = [];
      let c = !1,
        l = !1;
      for (const u of s) {
        const h = this.filterProperty(`${e}.${u}`, t[u], n, i);
        h.restricted.length && a.push(...h.restricted), l = l || h.hasExcludedProperties, h.included ? (o[u] = h.value, c = !0) : l = !0;
      }
      return {
        included: c,
        value: o,
        restricted: a,
        hasExcludedProperties: l
      };
    }
    shouldInclude(e, t, n) {
      if (n.exclude?.includes(e)) return !1;
      if (n.include?.includes(e)) return !0;
      if (n.skipRestricted && t?.restricted || n.skipUnregistered && !t) return !1;
      const i = t ? typeof t.scope < "u" ? t.scope : 4 : void 0;
      return i === void 0 || n.scopes === void 0 ? !0 : n.scopes.includes(i);
    }
    toOverrides(e, t) {
      const n = [];
      for (const i of Object.keys(e)) if (IU.test(i)) {
        const r = {};
        for (const s in e[i]) r[s] = e[i][s];
        n.push({
          identifiers: F3t(i),
          keys: Object.keys(r),
          contents: pbn(r, t)
        });
      }
      return n;
    }
  },
  E$m = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.userSettingsResource = e, this.parseOptions = t, this.fileService = i, this.logService = r, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.parser = new Yje(this.userSettingsResource.toString(), r), this._register(this.fileService.watch(n.dirname(this.userSettingsResource))), this._register(this.fileService.watch(this.userSettingsResource)), this._register(It.any(It.filter(this.fileService.onDidFilesChange, s => s.contains(this.userSettingsResource)), It.filter(this.fileService.onDidRunOperation, s => (s.isOperation(0) || s.isOperation(3) || s.isOperation(1) || s.isOperation(4)) && n.isEqual(s.resource, e)))(() => this._onDidChange.fire()));
    }
    async loadConfiguration() {
      try {
        const e = await this.fileService.readFile(this.userSettingsResource);
        return this.parser.parse(e.value.toString() || "{}", this.parseOptions), this.parser.configurationModel;
      } catch {
        return QI.createEmptyModel(this.logService);
      }
    }
    reparse(e) {
      return e && (this.parseOptions = e), this.parser.reparse(this.parseOptions), this.parser.configurationModel;
    }
    getRestrictedSettings() {
      return this.parser.restrictedConfigurations;
    }
  },
  $Yk = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      this.key = e, this.overrides = t, this._value = n, this.overrideIdentifiers = i, this.defaultConfiguration = r, this.policyConfiguration = s, this.applicationConfiguration = o, this.userConfiguration = a, this.localUserConfiguration = c, this.remoteUserConfiguration = l, this.workspaceConfiguration = u, this.folderConfigurationModel = h, this.memoryConfigurationModel = p;
    }
    get value() {
      return jei(this._value);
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
  I$m = class Gng {
    constructor(t, n, i, r, s, o, a, c, l, u) {
      this._defaultConfiguration = t, this._policyConfiguration = n, this._applicationConfiguration = i, this._localUserConfiguration = r, this._remoteUserConfiguration = s, this._workspaceConfiguration = o, this._folderConfigurations = a, this._memoryConfiguration = c, this._memoryConfigurationByResource = l, this.logService = u, this._workspaceConsolidatedConfiguration = null, this._foldersConsolidatedConfigurations = new $c(), this._userConfiguration = null;
    }
    getValue(t, n, i) {
      return this.getConsolidatedConfigurationModel(t, n, i).getValue(t);
    }
    updateValue(t, n, i = {}) {
      let r;
      i.resource ? (r = this._memoryConfigurationByResource.get(i.resource), r || (r = QI.createEmptyModel(this.logService), this._memoryConfigurationByResource.set(i.resource, r))) : r = this._memoryConfiguration, n === void 0 ? r.removeValue(t) : r.setValue(t, n), i.resource || (this._workspaceConsolidatedConfiguration = null);
    }
    inspect(t, n, i) {
      const r = this.getConsolidatedConfigurationModel(t, n, i),
        s = this.getFolderConfigurationModelForResource(n.resource, i),
        o = n.resource ? this._memoryConfigurationByResource.get(n.resource) || this._memoryConfiguration : this._memoryConfiguration,
        a = new Set();
      for (const c of r.overrides) for (const l of c.identifiers) r.getOverrideValue(t, l) !== void 0 && a.add(l);
      return new $Yk(t, n, r.getValue(t), a.size ? [...a] : void 0, this._defaultConfiguration, this._policyConfiguration.isEmpty() ? void 0 : this._policyConfiguration, this.applicationConfiguration.isEmpty() ? void 0 : this.applicationConfiguration, this.userConfiguration, this.localUserConfiguration, this.remoteUserConfiguration, i ? this._workspaceConfiguration : void 0, s || void 0, o);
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
      const i = [];
      if (!n) {
        const {
          added: r,
          updated: s,
          removed: o
        } = Ilt(this._defaultConfiguration, t);
        n = [...r, ...s, ...o];
      }
      for (const r of n) for (const s of F3t(r)) {
        const o = this._defaultConfiguration.getKeysForOverrideIdentifier(s),
          a = t.getKeysForOverrideIdentifier(s),
          c = [...a.filter(l => o.indexOf(l) === -1), ...o.filter(l => a.indexOf(l) === -1), ...o.filter(l => !Wd(this._defaultConfiguration.override(s).getValue(l), t.override(s).getValue(l)))];
        i.push([s, c]);
      }
      return this.updateDefaultConfiguration(t), {
        keys: n,
        overrides: i
      };
    }
    compareAndUpdatePolicyConfiguration(t) {
      const {
          added: n,
          updated: i,
          removed: r
        } = Ilt(this._policyConfiguration, t),
        s = [...n, ...i, ...r];
      return s.length && this.updatePolicyConfiguration(t), {
        keys: s,
        overrides: []
      };
    }
    compareAndUpdateApplicationConfiguration(t) {
      const {
          added: n,
          updated: i,
          removed: r,
          overrides: s
        } = Ilt(this.applicationConfiguration, t),
        o = [...n, ...i, ...r];
      return o.length && this.updateApplicationConfiguration(t), {
        keys: o,
        overrides: s
      };
    }
    compareAndUpdateLocalUserConfiguration(t) {
      const {
          added: n,
          updated: i,
          removed: r,
          overrides: s
        } = Ilt(this.localUserConfiguration, t),
        o = [...n, ...i, ...r];
      return o.length && this.updateLocalUserConfiguration(t), {
        keys: o,
        overrides: s
      };
    }
    compareAndUpdateRemoteUserConfiguration(t) {
      const {
          added: n,
          updated: i,
          removed: r,
          overrides: s
        } = Ilt(this.remoteUserConfiguration, t),
        o = [...n, ...i, ...r];
      return o.length && this.updateRemoteUserConfiguration(t), {
        keys: o,
        overrides: s
      };
    }
    compareAndUpdateWorkspaceConfiguration(t) {
      const {
          added: n,
          updated: i,
          removed: r,
          overrides: s
        } = Ilt(this.workspaceConfiguration, t),
        o = [...n, ...i, ...r];
      return o.length && this.updateWorkspaceConfiguration(t), {
        keys: o,
        overrides: s
      };
    }
    compareAndUpdateFolderConfiguration(t, n) {
      const i = this.folderConfigurations.get(t),
        {
          added: r,
          updated: s,
          removed: o,
          overrides: a
        } = Ilt(i, n),
        c = [...r, ...s, ...o];
      return (c.length || !i) && this.updateFolderConfiguration(t, n), {
        keys: c,
        overrides: a
      };
    }
    compareAndDeleteFolderConfiguration(t) {
      const n = this.folderConfigurations.get(t);
      if (!n) throw new Error("Unknown folder");
      this.deleteFolderConfiguration(t);
      const {
        added: i,
        updated: r,
        removed: s,
        overrides: o
      } = Ilt(n, void 0);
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
        const t = this._localUserConfiguration.merge(this._remoteUserConfiguration);
        this._userConfiguration = new QI(t.contents, t.keys, t.overrides, void 0, this.logService);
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
    getConsolidatedConfigurationModel(t, n, i) {
      let r = this.getConsolidatedConfigurationModelForResource(n, i);
      if (n.overrideIdentifier && (r = r.override(n.overrideIdentifier)), n.resource && (r = r.overrideWithGlobs(n.resource, i)), !this._policyConfiguration.isEmpty() && this._policyConfiguration.getValue(t) !== void 0) {
        r = r.merge();
        for (const s of this._policyConfiguration.keys) r.setValue(s, this._policyConfiguration.getValue(s));
      }
      return r;
    }
    getConsolidatedConfigurationModelForResource({
      resource: t
    }, n) {
      let i = this.getWorkspaceConsolidatedConfiguration();
      if (n && t) {
        const r = n.getFolder(t);
        r && (i = this.getFolderConsolidatedConfiguration(r.uri) || i);
        const s = this._memoryConfigurationByResource.get(t);
        s && (i = i.merge(s));
      }
      return i;
    }
    getWorkspaceConsolidatedConfiguration() {
      return this._workspaceConsolidatedConfiguration || (this._workspaceConsolidatedConfiguration = this._defaultConfiguration.merge(this.applicationConfiguration, this.userConfiguration, this._workspaceConfiguration, this._memoryConfiguration)), this._workspaceConsolidatedConfiguration;
    }
    getFolderConsolidatedConfiguration(t) {
      let n = this._foldersConsolidatedConfigurations.get(t);
      if (!n) {
        const i = this.getWorkspaceConsolidatedConfiguration(),
          r = this._folderConfigurations.get(t);
        r ? (n = i.merge(r), this._foldersConsolidatedConfigurations.set(t, n)) : n = i;
      }
      return n;
    }
    getFolderConfigurationModelForResource(t, n) {
      if (n && t) {
        const i = n.getFolder(t);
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
        folders: [...this._folderConfigurations.keys()].reduce((t, n) => {
          const {
            contents: i,
            overrides: r,
            keys: s
          } = this._folderConfigurations.get(n);
          return t.push([n, {
            contents: i,
            overrides: r,
            keys: s
          }]), t;
        }, [])
      };
    }
    allKeys() {
      const t = new Set();
      return this._defaultConfiguration.keys.forEach(n => t.add(n)), this.userConfiguration.keys.forEach(n => t.add(n)), this._workspaceConfiguration.keys.forEach(n => t.add(n)), this._folderConfigurations.forEach(n => n.keys.forEach(i => t.add(i))), [...t.values()];
    }
    allOverrideIdentifiers() {
      const t = new Set();
      return this._defaultConfiguration.getAllOverrideIdentifiers().forEach(n => t.add(n)), this.userConfiguration.getAllOverrideIdentifiers().forEach(n => t.add(n)), this._workspaceConfiguration.getAllOverrideIdentifiers().forEach(n => t.add(n)), this._folderConfigurations.forEach(n => n.getAllOverrideIdentifiers().forEach(i => t.add(i))), [...t.values()];
    }
    getAllKeysForOverrideIdentifier(t) {
      const n = new Set();
      return this._defaultConfiguration.getKeysForOverrideIdentifier(t).forEach(i => n.add(i)), this.userConfiguration.getKeysForOverrideIdentifier(t).forEach(i => n.add(i)), this._workspaceConfiguration.getKeysForOverrideIdentifier(t).forEach(i => n.add(i)), this._folderConfigurations.forEach(i => i.getKeysForOverrideIdentifier(t).forEach(r => n.add(r))), [...n.values()];
    }
    static parse(t, n) {
      const i = this.parseConfigurationModel(t.defaults, n),
        r = this.parseConfigurationModel(t.policy, n),
        s = this.parseConfigurationModel(t.application, n),
        o = this.parseConfigurationModel(t.userLocal, n),
        a = this.parseConfigurationModel(t.userRemote, n),
        c = this.parseConfigurationModel(t.workspace, n),
        l = t.folders.reduce((u, h) => (u.set(Ae.revive(h[0]), this.parseConfigurationModel(h[1], n)), u), new $c());
      return new Gng(i, r, s, o, a, c, l, QI.createEmptyModel(n), new $c(), n);
    }
    static parseConfigurationModel(t, n) {
      return new QI(t.contents, t.keys, t.overrides, t.raw, n);
    }
  };
function x$m(...e) {
  if (e.length === 0) return {
    keys: [],
    overrides: []
  };
  if (e.length === 1) return e[0];
  const t = new Set(),
    n = new Map();
  for (const r of e) r.keys.forEach(s => t.add(s)), r.overrides.forEach(([s, o]) => {
    const a = qmt(n, s, new Set());
    o.forEach(c => a.add(c));
  });
  const i = [];
  return n.forEach((r, s) => i.push([s, [...r.values()]])), {
    keys: [...t.values()],
    overrides: i
  };
}
var HYk = class {
  constructor(e, t, n, i, r) {
    this.change = e, this.previous = t, this.currentConfiguraiton = n, this.currentWorkspace = i, this.logService = r, this._marker = `
`, this._markerCode1 = this._marker.charCodeAt(0), this._markerCode2 = 46, this.affectedKeys = new Set(), this._previousConfiguration = void 0;
    for (const s of e.keys) this.affectedKeys.add(s);
    for (const [, s] of e.overrides) for (const o of s) this.affectedKeys.add(o);
    this._affectsConfigStr = this._marker;
    for (const s of this.affectedKeys) this._affectsConfigStr += s + this._marker;
  }
  get previousConfiguration() {
    return !this._previousConfiguration && this.previous && (this._previousConfiguration = I$m.parse(this.previous.data, this.logService)), this._previousConfiguration;
  }
  affectsConfiguration(e, t) {
    const n = this._marker + e,
      i = this._affectsConfigStr.indexOf(n);
    if (i < 0) return !1;
    const r = i + n.length;
    if (r >= this._affectsConfigStr.length) return !1;
    const s = this._affectsConfigStr.charCodeAt(r);
    if (s !== this._markerCode1 && s !== this._markerCode2) return !1;
    if (t) {
      const o = this.previousConfiguration ? this.previousConfiguration.getValue(e, t, this.previous?.workspace) : void 0,
        a = this.currentConfiguraiton.getValue(e, t, this.currentWorkspace);
      return !Wd(o, a);
    }
    return !0;
  }
};
function Ilt(e, t) {
  const {
      added: n,
      removed: i,
      updated: r
    } = A$m(t?.rawConfiguration, e?.rawConfiguration),
    s = [],
    o = e?.getAllOverrideIdentifiers() || [],
    a = t?.getAllOverrideIdentifiers() || [];
  if (t) {
    const c = a.filter(l => !o.includes(l));
    for (const l of c) s.push([l, t.getKeysForOverrideIdentifier(l)]);
  }
  if (e) {
    const c = o.filter(l => !a.includes(l));
    for (const l of c) s.push([l, e.getKeysForOverrideIdentifier(l)]);
  }
  if (t && e) {
    for (const c of o) if (a.includes(c)) {
      const l = A$m({
        contents: e.getOverrideValue(void 0, c) || {},
        keys: e.getKeysForOverrideIdentifier(c)
      }, {
        contents: t.getOverrideValue(void 0, c) || {},
        keys: t.getKeysForOverrideIdentifier(c)
      });
      s.push([c, [...l.added, ...l.removed, ...l.updated]]);
    }
  }
  return {
    added: n,
    removed: i,
    updated: r,
    overrides: s
  };
}
function A$m(e, t) {
  const n = e ? t ? e.keys.filter(s => t.keys.indexOf(s) === -1) : [...e.keys] : [],
    i = t ? e ? t.keys.filter(s => e.keys.indexOf(s) === -1) : [...t.keys] : [],
    r = [];
  if (e && t) {
    for (const s of t.keys) if (e.keys.indexOf(s) !== -1) {
      const o = Tki(t.contents, s),
        a = Tki(e.contents, s);
      Wd(o, a) || r.push(s);
    }
  }
  return {
    added: n,
    removed: i,
    updated: r
  };
}
Sn(), I(), br(), Ct(), we(), bu(), Ir(), _h(), Xn(), I(), Ct(), Ag(), we(), nt();