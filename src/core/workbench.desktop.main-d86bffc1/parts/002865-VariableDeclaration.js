var vCm = [["azureState", "apiKey"], ["bedrockState", "accessKey"], ["bedrockState", "secretKey"]],
  qSe = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.storageService = e, this.instantiationService = t, this.logService = n, this.singlePassStringifyGate = i, this.changeCheckStringCache = new Map(), this.applicationUserByokSecretsSyncPromise = Promise.resolve(), this._availableModelsCatalogRevision = $t(0), this.availableModelsCatalogRevision = this._availableModelsCatalogRevision[0], this.isWindowInWindowShown = !1, this.saveIdsCache = new ug(10), [this.applicationUserPersistentStorage, this._setApplicationUserPersistentStorage] = this.loadPersistentStorage(-1, 0, zfe, Lyo, eZi, Jet), this.setApplicationUserPersistentStorage = (...r) => {
        const s = r[0];
        if (s === "availableDefaultModels2" && this.isModelCatalogOwnKeyEnabled) {
          this._setApplicationUserPersistentStorage(...r), this.changeCheckStringCache.delete(s), this.bumpAvailableModelsCatalogRevision();
          return;
        }
        const o = this.isApplicationUserByokFirstLevelKey(s) ? this.getApplicationUserByokSecretsSnapshot() : void 0,
          a = typeof s == "string" && !this.isApplicationUserByokFirstLevelKey(s),
          c = a && this.changeCheckStringCache.has(s) ? this.changeCheckStringCache.get(s) : this.stringifyApplicationUserFirstLevelValueForChangeCheck(s);
        this._setApplicationUserPersistentStorage(...r);
        const l = this.stringifyApplicationUserFirstLevelValueForChangeCheck(s);
        a ? this.changeCheckStringCache.set(s, l) : typeof s != "string" && this.changeCheckStringCache.clear();
        const u = o !== void 0 && this.didApplicationUserByokSecretsChange(o);
        (c !== l || u) && (u && this.persistApplicationUserByokSecrets(), fqS(s) && this.bumpAvailableModelsCatalogRevision(), this.saveApplicationSettingsDebounced());
      }, this._register(this.storageService.onWillSaveState(() => {
        this.savePersistentStorage(this.applicationUserPersistentStorage, -1, 0, zfe, Jet);
      })), this._register(this.storageService.onDidChangeValue(-1, zfe, this._register(new We()))(r => {
        const s = this.stringifyAvailableModelsCatalogForChangeCheck();
        this.updatePersistentStorage(this.applicationUserPersistentStorage, this._setApplicationUserPersistentStorage, eZi, -1, 0, zfe, r, Lyo, Jet), this.stringifyAvailableModelsCatalogForChangeCheck() !== s && this.bumpAvailableModelsCatalogRevision();
      }));
      for (const r of qSe.registeredActions) r(this, this.instantiationService);
      this.applicationUserByokSecretsSyncPromise = Promise.resolve().then(() => this.initializeApplicationUserByokSecrets());
    }
    static registerAction(e) {
      this.registeredActions.push(e);
    }
    saveApplicationSettingsDebounced() {
      this.savePersistentStorage(this.applicationUserPersistentStorage, -1, 0, zfe, Jet);
    }
    manualSave() {
      this.savePersistentStorage(this.applicationUserPersistentStorage, -1, 0, zfe, Jet);
    }
    whenApplicationUserByokSecretsHydrated() {
      return this.applicationUserByokSecretsSyncPromise;
    }
    manuallyDisposedWrapper(e) {
      const t = new tZi(this);
      return t.runWithOwner(e), {
        dispose: () => {
          t.dispose();
        }
      };
    }
    onChangeEffectManuallyDisposed(e) {
      const t = new tZi(this);
      return t.onChangeEffect(e), {
        dispose: () => {
          t.dispose();
        }
      };
    }
    isApplicationUserByokFirstLevelKey(e) {
      return e === "azureState" || e === "bedrockState";
    }
    getApplicationUserByokSecretsSnapshot() {
      return {
        azureApiKey: this.applicationUserPersistentStorage.azureState.apiKey,
        bedrockAccessKey: this.applicationUserPersistentStorage.bedrockState?.accessKey,
        bedrockSecretKey: this.applicationUserPersistentStorage.bedrockState?.secretKey
      };
    }
    didApplicationUserByokSecretsChange(e) {
      const t = this.getApplicationUserByokSecretsSnapshot();
      return e.azureApiKey !== t.azureApiKey || e.bedrockAccessKey !== t.bedrockAccessKey || e.bedrockSecretKey !== t.bedrockSecretKey;
    }
    getApplicationUserByokSecretName(e) {
      for (const t of Object.keys(C1r)) if (C1r[t] === e) return t;
    }
    getApplicationUserByokSecretStorageService() {
      return this.applicationUserByokSecretStorageService === void 0 && (this.applicationUserByokSecretStorageService = this.instantiationService.invokeFunction(e => e.get(Mxt))), this.applicationUserByokSecretStorageService;
    }
    getApplicationUserByokSecretValue(e) {
      switch (e) {
        case "azureApiKey":
          return this.applicationUserPersistentStorage.azureState.apiKey;
        case "bedrockAccessKey":
          return this.applicationUserPersistentStorage.bedrockState?.accessKey;
        case "bedrockSecretKey":
          return this.applicationUserPersistentStorage.bedrockState?.secretKey;
        default:
          return e;
      }
    }
    setApplicationUserByokSecretValue(e, t) {
      switch (e) {
        case "azureApiKey":
          this._setApplicationUserPersistentStorage("azureState", "apiKey", t);
          return;
        case "bedrockAccessKey":
          if (t === void 0 && this.applicationUserPersistentStorage.bedrockState === void 0) return;
          this._setApplicationUserPersistentStorage("bedrockState", {
            ...this.applicationUserPersistentStorage.bedrockState,
            accessKey: t
          });
          return;
        case "bedrockSecretKey":
          if (t === void 0 && this.applicationUserPersistentStorage.bedrockState === void 0) return;
          this._setApplicationUserPersistentStorage("bedrockState", {
            ...this.applicationUserPersistentStorage.bedrockState,
            secretKey: t
          });
          return;
        default:
          return e;
      }
    }
    queueApplicationUserByokSecretRefresh(e) {
      this.applicationUserByokSecretsSyncPromise = this.applicationUserByokSecretsSyncPromise.then(() => this.refreshApplicationUserByokSecret(e), t => (this.logService.error(t), this.refreshApplicationUserByokSecret(e)));
    }
    queueApplicationUserByokSecretsRefresh() {
      for (const e of Object.keys(C1r)) this.queueApplicationUserByokSecretRefresh(e);
    }
    async refreshApplicationUserByokSecret(e) {
      try {
        const t = await this.getApplicationUserByokSecretStorageService().get(C1r[e]);
        if (this.getApplicationUserByokSecretValue(e) === t) return;
        this.setApplicationUserByokSecretValue(e, t);
      } catch (t) {
        this.logService.error(t);
      }
    }
    bumpAvailableModelsCatalogRevision() {
      this._availableModelsCatalogRevision[1](e => e + 1);
    }
    stringifyAvailableModelsCatalogForChangeCheck() {
      return fCm.map(e => this.stringifyApplicationUserFirstLevelValueForChangeCheck(e) ?? "").join("\0");
    }
    stringifyApplicationUserFirstLevelValueForChangeCheck(e) {
      const t = this.applicationUserPersistentStorage[e];
      if (!this.isApplicationUserByokFirstLevelKey(e)) return JSON.stringify(xl(t));
      const n = Jet.concat(vCm).filter(i => i[0] === e).map(i => ["value", ...i.slice(1)]);
      return qSe.stringifyStorage({
        value: t
      }, n, i => this.logService.warn(i), void 0, this.singlePassStringifyGate.isEnabled);
    }
    persistApplicationUserByokSecrets() {
      this.persistApplicationUserByokSecret(qba, this.applicationUserPersistentStorage.azureState.apiKey), this.persistApplicationUserByokSecret(zba, this.applicationUserPersistentStorage.bedrockState?.accessKey), this.persistApplicationUserByokSecret(Kba, this.applicationUserPersistentStorage.bedrockState?.secretKey);
    }
    async persistApplicationUserByokSecret(e, t) {
      try {
        const n = this.getApplicationUserByokSecretStorageService();
        if (t === void 0) {
          await n.delete(e);
          return;
        }
        await n.set(e, t);
      } catch (n) {
        this.logService.error(n);
      }
    }
    async initializeApplicationUserByokSecrets() {
      this._register(this.getApplicationUserByokSecretStorageService().onDidChangeSecret(e => {
        const t = this.getApplicationUserByokSecretName(e);
        t !== void 0 && this.queueApplicationUserByokSecretRefresh(t);
      })), await this.hydrateApplicationUserByokSecrets();
    }
    async hydrateApplicationUserByokSecrets() {
      let e = !1;
      e = (await this.hydrateApplicationUserByokSecret({
        secretStorageKey: qba,
        getCurrentValue: () => this.applicationUserPersistentStorage.azureState.apiKey,
        setValue: t => this._setApplicationUserPersistentStorage("azureState", "apiKey", t)
      })) || e, e = (await this.hydrateApplicationUserByokSecret({
        secretStorageKey: zba,
        getCurrentValue: () => this.applicationUserPersistentStorage.bedrockState?.accessKey,
        setValue: t => this._setApplicationUserPersistentStorage("bedrockState", {
          ...this.applicationUserPersistentStorage.bedrockState,
          accessKey: t
        })
      })) || e, e = (await this.hydrateApplicationUserByokSecret({
        secretStorageKey: Kba,
        getCurrentValue: () => this.applicationUserPersistentStorage.bedrockState?.secretKey,
        setValue: t => this._setApplicationUserPersistentStorage("bedrockState", {
          ...this.applicationUserPersistentStorage.bedrockState,
          secretKey: t
        })
      })) || e, e && this.savePersistentStorage(this.applicationUserPersistentStorage, -1, 0, zfe, Jet);
    }
    async hydrateApplicationUserByokSecret({
      secretStorageKey: e,
      getCurrentValue: t,
      setValue: n
    }) {
      try {
        const i = t(),
          r = this.getApplicationUserByokSecretStorageService(),
          s = await r.get(e);
        if (s !== void 0) return t() === i && n(s), i !== void 0;
        if (i !== void 0) return t() === i && (await r.set(e, i)), !0;
      } catch (i) {
        this.logService.error(i);
      }
      return !1;
    }
    restoreApplicationUserByokSecrets(e) {
      return {
        ...e,
        azureState: {
          ...e.azureState,
          apiKey: this.applicationUserPersistentStorage.azureState.apiKey
        },
        bedrockState: e.bedrockState === void 0 && this.applicationUserPersistentStorage.bedrockState === void 0 ? void 0 : {
          ...e.bedrockState,
          accessKey: this.applicationUserPersistentStorage.bedrockState?.accessKey,
          secretKey: this.applicationUserPersistentStorage.bedrockState?.secretKey
        }
      };
    }
    savePersistentStorage(e, t, n, i, r) {
      if (aMe.parentWindowId !== void 0 && this.isWindowInWindowShown !== !0) return;
      const s = zn();
      this.saveIdsCache.set(`${i}${t}`, s);
      const o = qSe.stringifyStorage(e, this.getDoNotPersistPathsForStorageKey(i, r), a => this.logService.warn(a), s, this.singlePassStringifyGate.isEnabled);
      this.storageService.store(i, o, t, n);
    }
    get isModelCatalogOwnKeyEnabled() {
      return this.storageService.getBoolean(gSi, -1, !1);
    }
    getDoNotPersistPathsForStorageKey(e, t) {
      if (e !== zfe) return t;
      let n = t.concat(vCm);
      return this.isModelCatalogOwnKeyEnabled && (n = n.concat([["availableDefaultModels2"]])), n;
    }
    static stringifyStorage(e, t, n, i, r = !1) {
      if (r) return qSe.stringifyStorageSinglePass(e, t, n, i);
      const s = (a, c) => {
          if (a === void 0) return;
          if (typeof a != "object" || a === null) return a;
          const l = c.filter(h => h.length > 0),
            u = l.filter(h => h.length === 1);
          if (Array.isArray(a)) return u.some(g => g[0] === !0) ? [] : (u.length > 0 && n(`there is a path that ends in the wrong type! expected true because we are at an array, but got ${u[0][0]}`), a.flatMap(g => {
            const f = l.filter(v => v[0] === !0);
            return typeof g == "object" && g && "SPECIAL_KEY_doNotPersist" in g && g.SPECIAL_KEY_doNotPersist === !0 ? [] : [s(g, f.map(v => v.slice(1)))];
          }));
          {
            const h = a;
            if ("SPECIAL_KEY_doNotPersist" in h && h.SPECIAL_KEY_doNotPersist === !0) return;
            const p = {};
            for (const g in h) if (g in h) {
              const f = h[g],
                v = l.filter(b => b[0] === g);
              if (v.some(b => b.length === 1)) continue;
              p[g] = s(f, v.map(b => b.slice(1)));
            }
            return p;
          }
        },
        o = s(xl(e), t);
      return i && typeof o == "object" && (o.SPECIAL_KEY_id = i), JSON.stringify(o);
    }
    static stringifyStorageSinglePass(e, t, n, i) {
      const r = new Map(),
        s = [],
        o = u => typeof u == "object" && u !== null && "SPECIAL_KEY_doNotPersist" in u && u.SPECIAL_KEY_doNotPersist === !0,
        a = (u, h) => {
          if (typeof u != "object" || u === null) return u;
          if (Array.isArray(u)) {
            const g = h.filter(b => b.length === 1);
            if (g.some(b => b[0] === !0)) return [];
            g.length > 0 && n(`there is a path that ends in the wrong type! expected true because we are at an array, but got ${g[0][0]}`);
            const f = u.some(o);
            if (h.length === 0 && !f) return u;
            const v = f ? u.filter(b => !o(b)) : u.slice();
            return h.length > 0 && r.set(v, h), v;
          }
          if (o(u)) return;
          if (h.length === 0) return u;
          const p = {
            ...u
          };
          return r.set(p, h), p;
        },
        c = function (u, h) {
          const p = r.get(this);
          if (p === void 0) return a(h, s);
          let g;
          if (Array.isArray(this)) g = p.filter(f => f[0] === !0 && f.length > 1).map(f => f.slice(1));else {
            const f = p.filter(v => v[0] === u);
            if (f.some(v => v.length === 1)) return;
            g = f.map(v => v.slice(1));
          }
          return a(h, g);
        };
      let l = a(xl(e), t.filter(u => u.length > 0));
      if (i && typeof l == "object" && l !== null && !Array.isArray(l)) {
        const u = r.get(l),
          h = {
            ...l,
            SPECIAL_KEY_id: i
          };
        u !== void 0 && r.set(h, u), l = h;
      }
      return JSON.stringify(l, c);
    }
    updatePersistentStorage(e, t, n, i, r, s, o, a, c) {
      if (o.scope === i && (o.target === void 0 || o.target === r) && o.key === s) try {
        let u = this.getOldValue(i, s, a, n, c, {
          throwIfSavedObjectIsTheSame: !0
        });
        if (s === zfe && (u = this.restoreApplicationUserByokSecrets(u)), s === zfe && this.isModelCatalogOwnKeyEnabled) {
          const h = e,
            p = u;
          p.availableDefaultModels2 = xl(h.availableDefaultModels2);
        }
        qSe.updateWithValue(e, t, u, c), s === zfe && (this.changeCheckStringCache.clear(), this.queueApplicationUserByokSecretsRefresh());
      } catch {}
    }
    static updateWithValue(e, t, n, i) {
      const r = t;
      bh(() => {
        for (const s of Object.keys(n)) {
          const o = n[s],
            a = xl(e[s]);
          if (Wd(a, o)) continue;
          r(s, typeof o == "object" && o !== null ? uCi(o) : o);
        }
        for (const s of Object.keys(e)) s in n || r(s, void 0);
      });
    }
    static hydrateOldValue(e, t, n, i) {
      const r = (s, o) => {
        for (const a in o) if (!s.hasOwnProperty(a)) i(`Missing property "${a}" in oldValue. Filling with value from initValue. Please add a migration if necessary.`), s[a] = typeof o[a] == "object" && o[a] !== null ? JSON.parse(JSON.stringify(o[a])) : o[a];else if (Array.isArray(s[a])) {
          if (Array.isArray(o[a])) for (const c of o[a]) typeof c == "object" && c !== null && "SPECIAL_KEY_doNotPersist" in c && c.SPECIAL_KEY_doNotPersist === !0 && s[a].push(JSON.parse(JSON.stringify(c)));
        } else typeof o[a] == "object" && o[a] !== null && s[a] !== null && r(s[a], o[a]);
      };
      return r(t, e), t;
    }
    getOldValue(e, t, n, i, r, s) {
      const o = this.storageService.get(t, e),
        a = this.saveIdsCache.get(`${t}${e}`);
      if (s.throwIfSavedObjectIsTheSame === !0 && o !== void 0 && a !== void 0 && o.lastIndexOf(`"SPECIAL_KEY_id":"${a}"`) !== -1) throw new Error("this is the same object that we just saved! we should ignore it");
      let c = {};
      try {
        o && (c = JSON.parse(o));
      } catch {}
      if (s.throwIfSavedObjectIsTheSame === !0 && typeof c == "object" && "SPECIAL_KEY_id" in c && this.saveIdsCache.get(`${t}${e}`) === c.SPECIAL_KEY_id) throw new Error("this is the same object that we just saved! we should ignore it");
      return this.instantiationService.invokeFunction(l => {
        for (const u of n) c = u(l, c);
      }), qSe.hydrateOldValue(i, c, r, l => this.logService.warn(l));
    }
    loadPersistentStorage(e, t, n, i, r, s) {
      return DV(this.getOldValue(e, n, i, r, s, {
        throwIfSavedObjectIsTheSame: !1
      }), void 0);
    }
    createScoped(e) {
      return new tZi(e);
    }
  };
qSe.registeredActions = [], re([FU(200)], qSe.prototype, "saveApplicationSettingsDebounced", null), re([Zs("ReactiveStorageService.savePersistentStorage")], qSe.prototype, "savePersistentStorage", null), qSe = re([C(0, _n), C(1, wt), C(2, Gn), C(3, VYi)], qSe), Na(), I(), we(), Qt(), ut(), Bg(), Xa(), kg(), Sn(), Ir(), Ct();
function vqS(e) {
  return e.type === "gallery";
}
function _qS(e) {
  return e.type === 1 || e.type === 0;
}
var bqS = /^(?<version>\d+\.\d+\.\d+(-.*)?)(@(?<platform>.+))?$/,
  Yba = class extends Ee {
    constructor(e, t) {
      super(), this.configurationService = t, this._onDidChangeAllowedExtensions = this._register(new be()), this.onDidChangeAllowedExtensionsConfigValue = this._onDidChangeAllowedExtensions.event, this.publisherOrgs = e.extensionPublisherOrgs?.map(n => n.toLowerCase()) ?? [], this._allowedExtensionsConfigValue = this.getAllowedExtensionsValue(), this._register(this.configurationService.onDidChangeConfiguration(n => {
        n.affectsConfiguration(D0t) && (this._allowedExtensionsConfigValue = this.getAllowedExtensionsValue(), this._onDidChangeAllowedExtensions.fire());
      }));
    }
    get allowedExtensionsConfigValue() {
      return this._allowedExtensionsConfigValue;
    }
    getAllowedExtensionsValue() {
      const e = this.configurationService.getValue(D0t);
      if (!up(e) || Array.isArray(e)) return;
      const t = Object.entries(e).map(([n, i]) => [n.toLowerCase(), i]);
      if (!(t.length === 1 && t[0][0] === "*" && t[0][1] === !0)) return Object.fromEntries(t);
    }
    isAllowed(e) {
      if (!this._allowedExtensionsConfigValue) return !0;
      let t, n, i, r, s, o;
      vqS(e) ? (t = e.identifier.id.toLowerCase(), n = e.version, r = e.properties.isPreReleaseVersion, s = e.publisher.toLowerCase(), o = e.publisherDisplayName.toLowerCase(), i = e.properties.targetPlatform) : _qS(e) ? (t = e.identifier.id.toLowerCase(), n = e.manifest.version, r = e.preRelease, s = e.manifest.publisher.toLowerCase(), o = e.publisherDisplayName?.toLowerCase(), i = e.targetPlatform) : (t = e.id.toLowerCase(), n = e.version ?? "*", i = e.targetPlatform ?? "universal", r = e.prerelease ?? !1, s = e.id.substring(0, e.id.indexOf(".")).toLowerCase(), o = e.publisherDisplayName?.toLowerCase());
      const a = Ae.parse(`command:workbench.action.openSettings?${encodeURIComponent(JSON.stringify({
          query: `@id:${D0t}`
        }))}`).toString(),
        c = this._allowedExtensionsConfigValue[t],
        l = new Lc(k(1937, null, a));
      if (!dm(c)) return kI(c) ? c ? !0 : l : c === "stable" && r ? new Lc(k(1938, null, a)) : n !== "*" && Array.isArray(c) && !c.some(p => {
        const g = bqS.exec(p);
        if (g && g.groups) {
          const {
            platform: f,
            version: v
          } = g.groups;
          return !(v !== n || i !== "universal" && f && i !== f);
        }
        return !1;
      }) ? new Lc(k(1939, null, n, a)) : !0;
      const u = o && this.publisherOrgs.includes(o) ? o : s,
        h = this._allowedExtensionsConfigValue[u];
      return dm(h) ? this._allowedExtensionsConfigValue["*"] === !0 ? !0 : l : kI(h) ? h ? !0 : new Lc(k(1940, null, u, a)) : h === "stable" && r ? new Lc(k(1941, null, u, a)) : !0;
    }
  };
Yba = re([C(0, Ko), C(1, qt)], Yba), I(), pr(), ms(), Nd(), ap(), jr(), Ct(), we(), I(), ro(), ii(), we(), I(), br(), ii(), we(), bu(), Wi();
var Xba;
(e => {
  function t(n, i) {
    return n.callstack < i.callstack ? -1 : n.callstack > i.callstack ? 1 : 0;
  }
  e.compare = t;
})(Xba || (Xba = {}));
var _Cm = class rtg {
  constructor(t, n = rtg.ERROR_FLUSH_TIMEOUT) {
    this._flushHandle = -1, this._buffer = [], this._disposables = new We(), this._telemetryService = t, this._flushDelay = n;
    const i = Vmt.addListener(r => this._onErrorEvent(r));
    this._disposables.add(en(i)), this.installErrorListeners();
  }
  dispose() {
    clearTimeout(this._flushHandle), this._flushBuffer(), this._disposables.dispose();
  }
  installErrorListeners() {}
  _onErrorEvent(t) {
    if (!t || t.code || (t.detail && t.detail.stack && (t = t.detail), $T.isErrorNoTelemetry(t) || t instanceof qT || typeof t?.message == "string" && t.message.includes("Unable to read file"))) return;
    const n = Array.isArray(t.stack) ? t.stack.join(`
`) : t.stack,
      i = t.message ? t.message : eyn(t);
    n && this._enqueue({
      msg: i,
      callstack: n
    });
  }
  _enqueue(t) {
    const n = V5e(this._buffer, t, Xba.compare);
    n < 0 ? (t.count = 1, this._buffer.splice(~n, 0, t)) : (this._buffer[n].count || (this._buffer[n].count = 0), this._buffer[n].count += 1), this._flushHandle === -1 && (this._flushHandle = setTimeout(() => {
      this._flushBuffer(), this._flushHandle = -1;
    }, this._flushDelay));
  }
  _flushBuffer() {
    for (const t of this._buffer) this._telemetryService.publicLogError2("UnhandledError", t);
    this._buffer.length = 0;
  }
};
_Cm.ERROR_FLUSH_TIMEOUT = 5 * 1e3;
var yqS = _Cm,
  SqS = class extends yqS {
    installErrorListeners() {
      let e;
      const t = this;
      typeof rn.onerror == "function" && (e = rn.onerror), rn.onerror = function (n, i, r, s, o) {
        t._onUncaughtError(n, i, r, s, o), e?.apply(this, [n, i, r, s, o]);
      }, this._disposables.add(en(() => {
        e && (rn.onerror = e);
      }));
    }
    _onUncaughtError(e, t, n, i, r) {
      const s = {
        callstack: e,
        msg: e,
        file: t,
        line: n,
        column: i
      };
      if (r) {
        if ($T.isErrorNoTelemetry(r)) return;
        const {
          name: o,
          message: a,
          stack: c
        } = r;
        s.uncaught_error_name = o, a && (s.uncaught_error_msg = a), c && (s.callstack = Array.isArray(r.stack) ? r.stack = r.stack.join(`
`) : r.stack);
      }
      this._enqueue(s);
    }
  };
_4(), Xa(), ni(), ut(), Uu(), OA(), Xn();
var bCm;
function kqS() {
  bCm === void 0 && (bCm = Ye(class extends vt {
    constructor() {
      super({
        id: "workbench.action.showTelemetry",
        title: De(10195, "Show Telemetry"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(t) {
      const n = t.get(c1),
        i = t.get(Vk);
      for (const r of n.getRegisteredLoggers()) r.group?.id === jtr.id && (n.setLogLevel(r.resource, Nh.Trace), n.setVisibility(r.resource, !0));
      i.showChannel(jtr.id);
    }
  }));
}
var Zba = class extends Ee {
  constructor(e) {
    super(), this._register(new SqS(e));
  }
};
Zba = re([C(0, jh)], Zba);
var Qba = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.loggerService = i, this._register(e.onDidShutdown(() => this.dispose())), E1t(n, t) && (kqS(), this.handleTelemetryOutputVisibility());
  }
  async handleTelemetryOutputVisibility() {
    [...this.loggerService.getRegisteredLoggers()].find(t => t.id === wzt) || (await It.toPromise(It.filter(this.loggerService.onDidChangeLoggers, t => [...t.added].some(n => n.id === wzt))));
    let e = !1;
    for (const t of this.loggerService.getRegisteredLoggers()) if (t.id === wzt) {
      e = this.loggerService.getLogLevel() === Nh.Trace || !t.hidden, e && this.loggerService.setVisibility(t.id, !0);
      break;
    }
    if (e) {
      const t = n => {
        for (const i of n) i.group?.id === jtr.id && (this.loggerService.setLogLevel(i.resource, Nh.Trace), this.loggerService.setVisibility(i.id, !0));
      };
      t(this.loggerService.getRegisteredLoggers()), this._register(this.loggerService.onDidChangeLoggers(n => t(n.added)));
    }
  }
};
Qba = re([C(0, Ed), C(1, nr), C(2, Ko), C(3, c1)], Qba);
var yCm = yn.as(Mu.Workbench);
yCm.registerWorkbenchContribution(Qba, 3), yCm.registerWorkbenchContribution(Zba, 3, {
  disableInGlass: !0
}), I(), I(), I(), mi(), we(), sd(), Vn(), ms();
var RKn = class extends Ee {
  constructor(e) {
    super(), this._register(en(c6f({
      get: () => ph(e, "videoPlayerMuted"),
      set: t => Lv(e, "videoPlayerMuted", t)
    })));
  }
};
RKn.ID = "workbench.contrib.videoMutePreference", RKn = re([C(0, _n)], RKn), ls(RKn.ID, RKn, ds.BlockRestore), I(), we(), ms(), Tp(), Ks(), Sn(), Vn(), di(), ep(), Op(), Mp(), qn(), ro(), xo(), rNe(), dHe(), Gc(), sd(), Na();
var SRt = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this._metricsService = e, this._experimentService = t, this._workspaceContextService = n, this._storageService = i, this._layoutService = r, this._configurationService = s, this._viewsService = o, this._remoteAgentService = a, this._editorGroupsService = c, this._embeddedAuxBarEditorPartService = l, this._reactiveStorageService = u, this._disposed = !1, this._loopTimer = this._register(new on()), this._cachedRemoteInfo = void 0, this._remoteInfoInitialized = !1, this._runLoop();
  }
  _runLoop() {
    try {
      if (this._disposed) return;
      this._remoteInfoInitialized || this._initializeRemoteInfo(), this._emitAllMetrics();
    } catch (e) {
      console.error("[EditorStateGauges] Error in runLoop:", e);
    }
    if (!this._disposed) {
      const e = rn.setTimeout(() => this._runLoop(), SRt.INTERVAL_MS);
      this._loopTimer.value = en(() => rn.clearTimeout(e));
    }
  }
  _initializeRemoteInfo() {
    const e = this._remoteAgentService.getConnection();
    if (!e) {
      this._cachedRemoteInfo = {
        isRemote: !1,
        scheme: "local",
        isDevContainerOverSsh: !1,
        remoteOs: "local",
        remoteArch: "local"
      }, this._remoteInfoInitialized = !0;
      return;
    }
    const t = e.remoteAuthority,
      n = this._extractScheme(t),
      i = this._isDevContainerOverSsh(t);
    this._cachedRemoteInfo = {
      isRemote: !0,
      scheme: n,
      isDevContainerOverSsh: i,
      remoteOs: "unknown",
      remoteArch: "unknown"
    }, this._remoteInfoInitialized = !0, this._remoteAgentService.getEnvironment().then(r => {
      r && (this._cachedRemoteInfo = {
        isRemote: !0,
        scheme: n,
        isDevContainerOverSsh: i,
        remoteOs: this._osToString(r.os),
        remoteArch: r.arch ?? "unknown"
      });
    }).catch(() => {});
  }
  _extractScheme(e) {
    const t = e.indexOf("+");
    return t === -1 ? e : e.substring(0, t);
  }
  _isDevContainerOverSsh(e) {
    return e.startsWith("dev-container+") && e.includes("@ssh-remote+");
  }
  _osToString(e) {
    switch (e) {
      case Wl.Windows:
        return "windows";
      case Wl.Macintosh:
        return "mac";
      case Wl.Linux:
        return "linux";
      default:
        return "unknown";
    }
  }
  _emitAllMetrics() {
    this._emitWorkspaceMetric(), this._emitLayoutMetric(), this._emitNotificationPreferencesMetric(), this._emitLocaleMetric();
  }
  _emitWorkspaceMetric() {
    const e = this._workspaceContextService.getWorkbenchState();
    let t;
    switch (e) {
      case 1:
        t = "no_folder";
        break;
      case 2:
        t = "single_folder";
        break;
      case 3:
        t = "multi_root";
        break;
      default:
        t = "unknown";
    }
    const n = this._cachedRemoteInfo ?? {
      isRemote: !1,
      scheme: "local",
      isDevContainerOverSsh: !1,
      remoteOs: "local",
      remoteArch: "local"
    };
    this._metricsService.gauge({
      stat: "editor.workspaceType",
      value: 1,
      tags: {
        is_remote: String(n.isRemote),
        remote_scheme: n.scheme,
        is_dev_container_over_ssh: String(n.isDevContainerOverSsh),
        remote_os: n.remoteOs,
        remote_arch: n.remoteArch,
        workspace_type: t
      }
    });
  }
  _emitLayoutMetric() {
    const e = this._layoutService.isVisible("workbench.parts.editor", rn),
      t = this._layoutService.isVisible("workbench.parts.panel"),
      n = this._layoutService.isVisible("workbench.parts.sidebar"),
      i = this._layoutService.isVisible("workbench.parts.auxiliarybar"),
      r = this._layoutService.isVisible("workbench.parts.unifiedsidebar"),
      s = this._viewsService.isViewContainerVisible(i3t),
      o = this._layoutService.getSideBarPosition(),
      a = o === 0 ? "right" : "left",
      c = aI(this._storageService, this._experimentService),
      u = this._configurationService.getValue("workbench.activityBar.location") === "hidden" ? "hidden" : this._layoutService.activityBarDirection,
      h = ph(this._storageService, "reviewControlLocation"),
      p = h === "breadcrumb" ? "breadcrumb" : h === "island" ? "island" : "unknown",
      {
        totalGroups: g,
        groupsWithChats: f
      } = this._getEditorGroupMetrics(),
      v = e1r(this._storageService, "show") === "show",
      b = this._configurationService.getValue("workbench.statusBar.visible") ?? !0,
      y = ph(this._storageService, "autoHideEditorWhenEmpty") ?? !1;
    this._metricsService.gauge({
      stat: "editor.workspaceLayout",
      value: 1,
      tags: {
        agents_view_visible: String(s),
        editors_visible: String(e),
        panel_visible: String(t),
        sidebar_visible: String(n),
        auxiliary_bar_visible: String(i),
        unified_sidebar_visible: String(r),
        layout_mode: "agent",
        review_control_location: p,
        title_bar_visible: String(v),
        status_bar_visible: String(b),
        auto_hide_editor_when_empty: String(y),
        agent_sidebar_position: a,
        primary_sidebar_position: o === 0 ? "left" : "right",
        activity_bar_orientation: u,
        chat_editor_group_enabled: String(c),
        editor_group_count: String(g),
        editor_group_with_chat_count: String(f)
      }
    });
  }
  _emitNotificationPreferencesMetric() {
    const e = this._reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1,
      t = this._reactiveStorageService.applicationUserPersistentStorage.systemTrayEnabled ?? !0,
      n = this._configurationService.getValue(l9e) ?? !1;
    this._metricsService.gauge({
      stat: "editor.notificationPreferences",
      value: 1,
      tags: {
        system_notifications_enabled: String(e),
        menu_bar_or_tray_icon_enabled: String(t),
        completion_sound_enabled: String(n)
      }
    });
  }
  _getEditorGroupMetrics() {
    const e = new Map();
    for (const n of this._editorGroupsService.groups) e.set(n.id, {
      editors: n.editors
    });
    for (const n of this._embeddedAuxBarEditorPartService.getPart()?.groups ?? []) e.has(n.id) || e.set(n.id, {
      editors: n.editors
    });
    let t = 0;
    for (const n of e.values()) n.editors.some(i => Rpe(i.typeId)) && t++;
    return {
      totalGroups: e.size,
      groupsWithChats: t
    };
  }
  _emitLocaleMetric() {
    let e;
    try {
      e = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "unknown";
    } catch {
      e = "unknown";
    }
    const t = nw || "unknown";
    this._metricsService.gauge({
      stat: "editor.locale",
      value: 1,
      tags: {
        timezone: e,
        language: t
      }
    });
  }
  dispose() {
    this._disposed = !0, this._loopTimer.clear(), super.dispose();
  }
};
SRt.ID = "workbench.contrib.editorStateGauges", SRt.INTERVAL_MS = 900 * 1e3, SRt = re([C(0, yp), C(1, zr), C(2, ei), C(3, _n), C(4, Vc), C(5, qt), C(6, Oc), C(7, Jd), C(8, ys), C(9, Fte), C(10, Co)], SRt), ls(SRt.ID, SRt, ds.AfterRestored), I(), gn(), we(), ms(), Ks(), Tp(), qZ(), NA(), jr(), em(), S1t();
var RGe = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._mcpService = t, this._metricsService = n, this._environmentService = i, this._disposed = !1, this._loopTimer = this._register(new IE()), this._windowedLoopTimer = this._register(new IE()), this._log = $Io(r, "uptime_gauges"), this._mcpVersionTag = "snapshots", this._mcpService.whenInitialized.then(() => {
      this._runLoop(), this._runWindowedLoop();
    });
  }
  _runLoop() {
    try {
      if (this._disposed) return;
      this._emitGauges();
    } catch (e) {
      this._log("error", "[MCPUptimeGauges] Error in runLoop:", e);
    }
    this._disposed || this._loopTimer.cancelAndSet(() => this._runLoop(), RGe.INTERVAL_MS);
  }
  _emitGauges() {
    const e = this._mcpService.allServers(),
      t = this._mcpService.statusCache(),
      n = this._mcpService.toolsCache(),
      i = this._mcpVersionTag,
      r = this._environmentService.isGlass ? "glass" : "ide";
    let s = 0,
      o = 0,
      a = 0,
      c = 0,
      l = 0,
      u = 0;
    for (const p of e) {
      const g = t[p.identifier]?.type ?? "disconnected",
        f = this._mcpService.isServerEnabled(p),
        v = zte(p),
        b = n[p.identifier]?.length ?? 0;
      switch (f && s++, this._metricsService.gauge({
        stat: "mcp.server.status",
        value: 1,
        tags: {
          status: g,
          server_type: p.type,
          source: v,
          enabled: String(f),
          mcp_version: i,
          clienttype: r
        }
      }), f && b > 0 && this._metricsService.gauge({
        stat: "mcp.server.tool_count",
        value: b,
        tags: {
          source: v,
          server_type: p.type,
          mcp_version: i,
          clienttype: r
        }
      }), g) {
        case "connected":
          o++;
          break;
        case "degraded":
          o++;
          break;
        case "error":
          a++;
          break;
        case "needsAuth":
          c++;
          break;
        case "disconnected":
          l++;
          break;
        case "initializing":
          u++;
          break;
        default:
          {
            const y = g;
          }
      }
    }
    const h = {
      mcp_version: i,
      clienttype: r
    };
    this._metricsService.gauge({
      stat: "mcp.servers.total_configured",
      value: e.length,
      tags: h
    }), this._metricsService.gauge({
      stat: "mcp.servers.total_enabled",
      value: s,
      tags: h
    }), this._metricsService.gauge({
      stat: "mcp.servers.connected",
      value: o,
      tags: h
    }), this._metricsService.gauge({
      stat: "mcp.servers.errored",
      value: a,
      tags: h
    }), this._metricsService.gauge({
      stat: "mcp.servers.needs_auth",
      value: c,
      tags: h
    }), this._metricsService.gauge({
      stat: "mcp.servers.disconnected",
      value: l,
      tags: h
    }), this._metricsService.gauge({
      stat: "mcp.servers.initializing",
      value: u,
      tags: h
    });
  }
  _runWindowedLoop() {
    if (!this._disposed) {
      try {
        this._emitWindowedGoldenMetrics();
      } catch (e) {
        this._log("error", "[MCPUptimeGauges] Error in windowed loop:", e);
      }
      this._disposed || this._windowedLoopTimer.cancelAndSet(() => this._runWindowedLoop(), RGe.WINDOWED_INTERVAL_MS);
    }
  }
  _emitWindowedGoldenMetrics() {
    const e = this._mcpService.drainWindowedCounters(),
      t = this._environmentService.isGlass ? "glass" : "ide",
      n = {
        mcp_version: e.mcpVersion,
        clienttype: t
      };
    this._metricsService.gauge({
      stat: "mcp.windowed.reconnects_5m",
      value: e.reconnects,
      tags: n
    }), this._metricsService.gauge({
      stat: "mcp.windowed.disconnects_5m",
      value: e.disconnects,
      tags: n
    }), this._metricsService.gauge({
      stat: "mcp.windowed.errors_5m",
      value: e.errors,
      tags: n
    }), this._metricsService.gauge({
      stat: "mcp.windowed.tool_call_successes_5m",
      value: e.toolCallSuccesses,
      tags: n
    }), this._metricsService.gauge({
      stat: "mcp.windowed.tool_call_failures_5m",
      value: e.toolCallFailures,
      tags: n
    });
  }
  dispose() {
    this._disposed = !0, super.dispose();
  }
};