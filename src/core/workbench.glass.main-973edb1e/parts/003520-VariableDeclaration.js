var UPb = [["azureState", "apiKey"], ["bedrockState", "accessKey"], ["bedrockState", "secretKey"]],
  nNe = class extends at {
    constructor(t, e, n, i) {
      super(), this.storageService = t, this.instantiationService = e, this.logService = n, this.singlePassStringifyGate = i, this.changeCheckStringCache = new Map(), this.applicationUserByokSecretsSyncPromise = Promise.resolve(), this._availableModelsCatalogRevision = Yt(0), this.availableModelsCatalogRevision = this._availableModelsCatalogRevision[0], this.isWindowInWindowShown = !1, this.saveIdsCache = new Mv(10), [this.applicationUserPersistentStorage, this._setApplicationUserPersistentStorage] = this.loadPersistentStorage(-1, 0, AAe, wnl, hrs, NCt), this.setApplicationUserPersistentStorage = (...r) => {
        const s = r[0];
        if (s === "availableDefaultModels2" && this.isModelCatalogOwnKeyEnabled) {
          this._setApplicationUserPersistentStorage(...r), this.changeCheckStringCache.delete(s), this.bumpAvailableModelsCatalogRevision();
          return;
        }
        const o = this.isApplicationUserByokFirstLevelKey(s) ? this.getApplicationUserByokSecretsSnapshot() : void 0,
          a = typeof s == "string" && !this.isApplicationUserByokFirstLevelKey(s),
          l = a && this.changeCheckStringCache.has(s) ? this.changeCheckStringCache.get(s) : this.stringifyApplicationUserFirstLevelValueForChangeCheck(s);
        this._setApplicationUserPersistentStorage(...r);
        const c = this.stringifyApplicationUserFirstLevelValueForChangeCheck(s);
        a ? this.changeCheckStringCache.set(s, c) : typeof s != "string" && this.changeCheckStringCache.clear();
        const u = o !== void 0 && this.didApplicationUserByokSecretsChange(o);
        (l !== c || u) && (u && this.persistApplicationUserByokSecrets(), $dI(s) && this.bumpAvailableModelsCatalogRevision(), this.saveApplicationSettingsDebounced());
      }, this._register(this.storageService.onWillSaveState(() => {
        this.savePersistentStorage(this.applicationUserPersistentStorage, -1, 0, AAe, NCt);
      })), this._register(this.storageService.onDidChangeValue(-1, AAe, this._register(new Pt()))(r => {
        const s = this.stringifyAvailableModelsCatalogForChangeCheck();
        this.updatePersistentStorage(this.applicationUserPersistentStorage, this._setApplicationUserPersistentStorage, hrs, -1, 0, AAe, r, wnl, NCt), this.stringifyAvailableModelsCatalogForChangeCheck() !== s && this.bumpAvailableModelsCatalogRevision();
      }));
      for (const r of nNe.registeredActions) r(this, this.instantiationService);
      this.applicationUserByokSecretsSyncPromise = Promise.resolve().then(() => this.initializeApplicationUserByokSecrets());
    }
    static registerAction(t) {
      this.registeredActions.push(t);
    }
    saveApplicationSettingsDebounced() {
      this.savePersistentStorage(this.applicationUserPersistentStorage, -1, 0, AAe, NCt);
    }
    manualSave() {
      this.savePersistentStorage(this.applicationUserPersistentStorage, -1, 0, AAe, NCt);
    }
    whenApplicationUserByokSecretsHydrated() {
      return this.applicationUserByokSecretsSyncPromise;
    }
    manuallyDisposedWrapper(t) {
      const e = new prs(this);
      return e.runWithOwner(t), {
        dispose: () => {
          e.dispose();
        }
      };
    }
    onChangeEffectManuallyDisposed(t) {
      const e = new prs(this);
      return e.onChangeEffect(t), {
        dispose: () => {
          e.dispose();
        }
      };
    }
    isApplicationUserByokFirstLevelKey(t) {
      return t === "azureState" || t === "bedrockState";
    }
    getApplicationUserByokSecretsSnapshot() {
      return {
        azureApiKey: this.applicationUserPersistentStorage.azureState.apiKey,
        bedrockAccessKey: this.applicationUserPersistentStorage.bedrockState?.accessKey,
        bedrockSecretKey: this.applicationUserPersistentStorage.bedrockState?.secretKey
      };
    }
    didApplicationUserByokSecretsChange(t) {
      const e = this.getApplicationUserByokSecretsSnapshot();
      return t.azureApiKey !== e.azureApiKey || t.bedrockAccessKey !== e.bedrockAccessKey || t.bedrockSecretKey !== e.bedrockSecretKey;
    }
    getApplicationUserByokSecretName(t) {
      for (const e of Object.keys(RXs)) if (RXs[e] === t) return e;
    }
    getApplicationUserByokSecretStorageService() {
      return this.applicationUserByokSecretStorageService === void 0 && (this.applicationUserByokSecretStorageService = this.instantiationService.invokeFunction(t => t.get(S3t))), this.applicationUserByokSecretStorageService;
    }
    getApplicationUserByokSecretValue(t) {
      switch (t) {
        case "azureApiKey":
          return this.applicationUserPersistentStorage.azureState.apiKey;
        case "bedrockAccessKey":
          return this.applicationUserPersistentStorage.bedrockState?.accessKey;
        case "bedrockSecretKey":
          return this.applicationUserPersistentStorage.bedrockState?.secretKey;
        default:
          return t;
      }
    }
    setApplicationUserByokSecretValue(t, e) {
      switch (t) {
        case "azureApiKey":
          this._setApplicationUserPersistentStorage("azureState", "apiKey", e);
          return;
        case "bedrockAccessKey":
          if (e === void 0 && this.applicationUserPersistentStorage.bedrockState === void 0) return;
          this._setApplicationUserPersistentStorage("bedrockState", {
            ...this.applicationUserPersistentStorage.bedrockState,
            accessKey: e
          });
          return;
        case "bedrockSecretKey":
          if (e === void 0 && this.applicationUserPersistentStorage.bedrockState === void 0) return;
          this._setApplicationUserPersistentStorage("bedrockState", {
            ...this.applicationUserPersistentStorage.bedrockState,
            secretKey: e
          });
          return;
        default:
          return t;
      }
    }
    queueApplicationUserByokSecretRefresh(t) {
      this.applicationUserByokSecretsSyncPromise = this.applicationUserByokSecretsSyncPromise.then(() => this.refreshApplicationUserByokSecret(t), e => (this.logService.error(e), this.refreshApplicationUserByokSecret(t)));
    }
    queueApplicationUserByokSecretsRefresh() {
      for (const t of Object.keys(RXs)) this.queueApplicationUserByokSecretRefresh(t);
    }
    async refreshApplicationUserByokSecret(t) {
      try {
        const e = await this.getApplicationUserByokSecretStorageService().get(RXs[t]);
        if (this.getApplicationUserByokSecretValue(t) === e) return;
        this.setApplicationUserByokSecretValue(t, e);
      } catch (e) {
        this.logService.error(e);
      }
    }
    bumpAvailableModelsCatalogRevision() {
      this._availableModelsCatalogRevision[1](t => t + 1);
    }
    stringifyAvailableModelsCatalogForChangeCheck() {
      return BPb.map(t => this.stringifyApplicationUserFirstLevelValueForChangeCheck(t) ?? "").join("\0");
    }
    stringifyApplicationUserFirstLevelValueForChangeCheck(t) {
      const e = this.applicationUserPersistentStorage[t];
      if (!this.isApplicationUserByokFirstLevelKey(t)) return JSON.stringify(Jc(e));
      const n = NCt.concat(UPb).filter(i => i[0] === t).map(i => ["value", ...i.slice(1)]);
      return nNe.stringifyStorage({
        value: e
      }, n, i => this.logService.warn(i), void 0, this.singlePassStringifyGate.isEnabled);
    }
    persistApplicationUserByokSecrets() {
      this.persistApplicationUserByokSecret(uVc, this.applicationUserPersistentStorage.azureState.apiKey), this.persistApplicationUserByokSecret(dVc, this.applicationUserPersistentStorage.bedrockState?.accessKey), this.persistApplicationUserByokSecret(hVc, this.applicationUserPersistentStorage.bedrockState?.secretKey);
    }
    async persistApplicationUserByokSecret(t, e) {
      try {
        const n = this.getApplicationUserByokSecretStorageService();
        if (e === void 0) {
          await n.delete(t);
          return;
        }
        await n.set(t, e);
      } catch (n) {
        this.logService.error(n);
      }
    }
    async initializeApplicationUserByokSecrets() {
      this._register(this.getApplicationUserByokSecretStorageService().onDidChangeSecret(t => {
        const e = this.getApplicationUserByokSecretName(t);
        e !== void 0 && this.queueApplicationUserByokSecretRefresh(e);
      })), await this.hydrateApplicationUserByokSecrets();
    }
    async hydrateApplicationUserByokSecrets() {
      let t = !1;
      t = (await this.hydrateApplicationUserByokSecret({
        secretStorageKey: uVc,
        getCurrentValue: () => this.applicationUserPersistentStorage.azureState.apiKey,
        setValue: e => this._setApplicationUserPersistentStorage("azureState", "apiKey", e)
      })) || t, t = (await this.hydrateApplicationUserByokSecret({
        secretStorageKey: dVc,
        getCurrentValue: () => this.applicationUserPersistentStorage.bedrockState?.accessKey,
        setValue: e => this._setApplicationUserPersistentStorage("bedrockState", {
          ...this.applicationUserPersistentStorage.bedrockState,
          accessKey: e
        })
      })) || t, t = (await this.hydrateApplicationUserByokSecret({
        secretStorageKey: hVc,
        getCurrentValue: () => this.applicationUserPersistentStorage.bedrockState?.secretKey,
        setValue: e => this._setApplicationUserPersistentStorage("bedrockState", {
          ...this.applicationUserPersistentStorage.bedrockState,
          secretKey: e
        })
      })) || t, t && this.savePersistentStorage(this.applicationUserPersistentStorage, -1, 0, AAe, NCt);
    }
    async hydrateApplicationUserByokSecret({
      secretStorageKey: t,
      getCurrentValue: e,
      setValue: n
    }) {
      try {
        const i = e(),
          r = this.getApplicationUserByokSecretStorageService(),
          s = await r.get(t);
        if (s !== void 0) return e() === i && n(s), i !== void 0;
        if (i !== void 0) return e() === i && (await r.set(t, i)), !0;
      } catch (i) {
        this.logService.error(i);
      }
      return !1;
    }
    restoreApplicationUserByokSecrets(t) {
      return {
        ...t,
        azureState: {
          ...t.azureState,
          apiKey: this.applicationUserPersistentStorage.azureState.apiKey
        },
        bedrockState: t.bedrockState === void 0 && this.applicationUserPersistentStorage.bedrockState === void 0 ? void 0 : {
          ...t.bedrockState,
          accessKey: this.applicationUserPersistentStorage.bedrockState?.accessKey,
          secretKey: this.applicationUserPersistentStorage.bedrockState?.secretKey
        }
      };
    }
    savePersistentStorage(t, e, n, i, r) {
      if (w$e.parentWindowId !== void 0 && this.isWindowInWindowShown !== !0) return;
      const s = xi();
      this.saveIdsCache.set(`${i}${e}`, s);
      const o = nNe.stringifyStorage(t, this.getDoNotPersistPathsForStorageKey(i, r), a => this.logService.warn(a), s, this.singlePassStringifyGate.isEnabled);
      this.storageService.store(i, o, e, n);
    }
    get isModelCatalogOwnKeyEnabled() {
      return this.storageService.getBoolean(E0r, -1, !1);
    }
    getDoNotPersistPathsForStorageKey(t, e) {
      if (t !== AAe) return e;
      let n = e.concat(UPb);
      return this.isModelCatalogOwnKeyEnabled && (n = n.concat([["availableDefaultModels2"]])), n;
    }
    static stringifyStorage(t, e, n, i, r = !1) {
      if (r) return nNe.stringifyStorageSinglePass(t, e, n, i);
      const s = (a, l) => {
          if (a === void 0) return;
          if (typeof a != "object" || a === null) return a;
          const c = l.filter(d => d.length > 0),
            u = c.filter(d => d.length === 1);
          if (Array.isArray(a)) return u.some(p => p[0] === !0) ? [] : (u.length > 0 && n(`there is a path that ends in the wrong type! expected true because we are at an array, but got ${u[0][0]}`), a.flatMap(p => {
            const f = c.filter(g => g[0] === !0);
            return typeof p == "object" && p && "SPECIAL_KEY_doNotPersist" in p && p.SPECIAL_KEY_doNotPersist === !0 ? [] : [s(p, f.map(g => g.slice(1)))];
          }));
          {
            const d = a;
            if ("SPECIAL_KEY_doNotPersist" in d && d.SPECIAL_KEY_doNotPersist === !0) return;
            const h = {};
            for (const p in d) if (p in d) {
              const f = d[p],
                g = c.filter(_ => _[0] === p);
              if (g.some(_ => _.length === 1)) continue;
              h[p] = s(f, g.map(_ => _.slice(1)));
            }
            return h;
          }
        },
        o = s(Jc(t), e);
      return i && typeof o == "object" && (o.SPECIAL_KEY_id = i), JSON.stringify(o);
    }
    static stringifyStorageSinglePass(t, e, n, i) {
      const r = new Map(),
        s = [],
        o = u => typeof u == "object" && u !== null && "SPECIAL_KEY_doNotPersist" in u && u.SPECIAL_KEY_doNotPersist === !0,
        a = (u, d) => {
          if (typeof u != "object" || u === null) return u;
          if (Array.isArray(u)) {
            const p = d.filter(_ => _.length === 1);
            if (p.some(_ => _[0] === !0)) return [];
            p.length > 0 && n(`there is a path that ends in the wrong type! expected true because we are at an array, but got ${p[0][0]}`);
            const f = u.some(o);
            if (d.length === 0 && !f) return u;
            const g = f ? u.filter(_ => !o(_)) : u.slice();
            return d.length > 0 && r.set(g, d), g;
          }
          if (o(u)) return;
          if (d.length === 0) return u;
          const h = {
            ...u
          };
          return r.set(h, d), h;
        },
        l = function (u, d) {
          const h = r.get(this);
          if (h === void 0) return a(d, s);
          let p;
          if (Array.isArray(this)) p = h.filter(f => f[0] === !0 && f.length > 1).map(f => f.slice(1));else {
            const f = h.filter(g => g[0] === u);
            if (f.some(g => g.length === 1)) return;
            p = f.map(g => g.slice(1));
          }
          return a(d, p);
        };
      let c = a(Jc(t), e.filter(u => u.length > 0));
      if (i && typeof c == "object" && c !== null && !Array.isArray(c)) {
        const u = r.get(c),
          d = {
            ...c,
            SPECIAL_KEY_id: i
          };
        u !== void 0 && r.set(d, u), c = d;
      }
      return JSON.stringify(c, l);
    }
    updatePersistentStorage(t, e, n, i, r, s, o, a, l) {
      if (o.scope === i && (o.target === void 0 || o.target === r) && o.key === s) try {
        let u = this.getOldValue(i, s, a, n, l, {
          throwIfSavedObjectIsTheSame: !0
        });
        if (s === AAe && (u = this.restoreApplicationUserByokSecrets(u)), s === AAe && this.isModelCatalogOwnKeyEnabled) {
          const d = t,
            h = u;
          h.availableDefaultModels2 = Jc(d.availableDefaultModels2);
        }
        nNe.updateWithValue(t, e, u, l), s === AAe && (this.changeCheckStringCache.clear(), this.queueApplicationUserByokSecretsRefresh());
      } catch {}
    }
    static updateWithValue(t, e, n, i) {
      const r = e;
      Am(() => {
        for (const s of Object.keys(n)) {
          const o = n[s],
            a = Jc(t[s]);
          if (Jh(a, o)) continue;
          r(s, typeof o == "object" && o !== null ? xAr(o) : o);
        }
        for (const s of Object.keys(t)) s in n || r(s, void 0);
      });
    }
    static hydrateOldValue(t, e, n, i) {
      const r = (s, o) => {
        for (const a in o) if (!s.hasOwnProperty(a)) i(`Missing property "${a}" in oldValue. Filling with value from initValue. Please add a migration if necessary.`), s[a] = typeof o[a] == "object" && o[a] !== null ? JSON.parse(JSON.stringify(o[a])) : o[a];else if (Array.isArray(s[a])) {
          if (Array.isArray(o[a])) for (const l of o[a]) typeof l == "object" && l !== null && "SPECIAL_KEY_doNotPersist" in l && l.SPECIAL_KEY_doNotPersist === !0 && s[a].push(JSON.parse(JSON.stringify(l)));
        } else typeof o[a] == "object" && o[a] !== null && s[a] !== null && r(s[a], o[a]);
      };
      return r(e, t), e;
    }
    getOldValue(t, e, n, i, r, s) {
      const o = this.storageService.get(e, t),
        a = this.saveIdsCache.get(`${e}${t}`);
      if (s.throwIfSavedObjectIsTheSame === !0 && o !== void 0 && a !== void 0 && o.lastIndexOf(`"SPECIAL_KEY_id":"${a}"`) !== -1) throw new Error("this is the same object that we just saved! we should ignore it");
      let l = {};
      try {
        o && (l = JSON.parse(o));
      } catch {}
      if (s.throwIfSavedObjectIsTheSame === !0 && typeof l == "object" && "SPECIAL_KEY_id" in l && this.saveIdsCache.get(`${e}${t}`) === l.SPECIAL_KEY_id) throw new Error("this is the same object that we just saved! we should ignore it");
      return this.instantiationService.invokeFunction(c => {
        for (const u of n) l = u(c, l);
      }), nNe.hydrateOldValue(i, l, r, c => this.logService.warn(c));
    }
    loadPersistentStorage(t, e, n, i, r, s) {
      return m0e(this.getOldValue(t, n, i, r, s, {
        throwIfSavedObjectIsTheSame: !1
      }), void 0);
    }
    createScoped(t) {
      return new prs(t);
    }
  };
nNe.registeredActions = [], Ae([CZ(200)], nNe.prototype, "saveApplicationSettingsDebounced", null), Ae([la("ReactiveStorageService.savePersistentStorage")], nNe.prototype, "savePersistentStorage", null), nNe = Ae([F(0, yi), F(1, _n), F(2, Ni), F(3, v0r)], nNe), Ja(), E(), Ve(), Sn(), Lt(), By(), au(), Rk(), ur(), Eo(), qt();
function HdI(t) {
  return t.type === "gallery";
}
function WdI(t) {
  return t.type === 1 || t.type === 0;
}
var GdI = /^(?<version>\d+\.\d+\.\d+(-.*)?)(@(?<platform>.+))?$/,
  pVc = class extends at {
    constructor(t, e) {
      super(), this.configurationService = e, this._onDidChangeAllowedExtensions = this._register(new Ze()), this.onDidChangeAllowedExtensionsConfigValue = this._onDidChangeAllowedExtensions.event, this.publisherOrgs = t.extensionPublisherOrgs?.map(n => n.toLowerCase()) ?? [], this._allowedExtensionsConfigValue = this.getAllowedExtensionsValue(), this._register(this.configurationService.onDidChangeConfiguration(n => {
        n.affectsConfiguration(rVt) && (this._allowedExtensionsConfigValue = this.getAllowedExtensionsValue(), this._onDidChangeAllowedExtensions.fire());
      }));
    }
    get allowedExtensionsConfigValue() {
      return this._allowedExtensionsConfigValue;
    }
    getAllowedExtensionsValue() {
      const t = this.configurationService.getValue(rVt);
      if (!Sg(t) || Array.isArray(t)) return;
      const e = Object.entries(t).map(([n, i]) => [n.toLowerCase(), i]);
      if (!(e.length === 1 && e[0][0] === "*" && e[0][1] === !0)) return Object.fromEntries(e);
    }
    isAllowed(t) {
      if (!this._allowedExtensionsConfigValue) return !0;
      let e, n, i, r, s, o;
      HdI(t) ? (e = t.identifier.id.toLowerCase(), n = t.version, r = t.properties.isPreReleaseVersion, s = t.publisher.toLowerCase(), o = t.publisherDisplayName.toLowerCase(), i = t.properties.targetPlatform) : WdI(t) ? (e = t.identifier.id.toLowerCase(), n = t.manifest.version, r = t.preRelease, s = t.manifest.publisher.toLowerCase(), o = t.publisherDisplayName?.toLowerCase(), i = t.targetPlatform) : (e = t.id.toLowerCase(), n = t.version ?? "*", i = t.targetPlatform ?? "universal", r = t.prerelease ?? !1, s = t.id.substring(0, t.id.indexOf(".")).toLowerCase(), o = t.publisherDisplayName?.toLowerCase());
      const a = st.parse(`command:workbench.action.openSettings?${encodeURIComponent(JSON.stringify({
          query: `@id:${rVt}`
        }))}`).toString(),
        l = this._allowedExtensionsConfigValue[e],
        c = new zg(D(1937, null, a));
      if (!Dv(l)) return lP(l) ? l ? !0 : c : l === "stable" && r ? new zg(D(1938, null, a)) : n !== "*" && Array.isArray(l) && !l.some(h => {
        const p = GdI.exec(h);
        if (p && p.groups) {
          const {
            platform: f,
            version: g
          } = p.groups;
          return !(g !== n || i !== "universal" && f && i !== f);
        }
        return !1;
      }) ? new zg(D(1939, null, n, a)) : !0;
      const u = o && this.publisherOrgs.includes(o) ? o : s,
        d = this._allowedExtensionsConfigValue[u];
      return Dv(d) ? this._allowedExtensionsConfigValue["*"] === !0 ? !0 : c : lP(d) ? d ? !0 : new zg(D(1940, null, u, a)) : d === "stable" && r ? new zg(D(1941, null, u, a)) : !0;
    }
  };
pVc = Ae([F(0, _c), F(1, fi)], pVc), E(), To(), sa(), jp(), zv(), ao(), qt(), Ve(), E(), Ns(), bi(), Ve(), E(), ho(), bi(), Ve(), sp(), fs();
var mVc;
(t => {
  function e(n, i) {
    return n.callstack < i.callstack ? -1 : n.callstack > i.callstack ? 1 : 0;
  }
  t.compare = e;
})(mVc || (mVc = {}));
var jPb = class Afy {
  constructor(e, n = Afy.ERROR_FLUSH_TIMEOUT) {
    this._flushHandle = -1, this._buffer = [], this._disposables = new Pt(), this._telemetryService = e, this._flushDelay = n;
    const i = H4t.addListener(r => this._onErrorEvent(r));
    this._disposables.add(On(i)), this.installErrorListeners();
  }
  dispose() {
    clearTimeout(this._flushHandle), this._flushBuffer(), this._disposables.dispose();
  }
  installErrorListeners() {}
  _onErrorEvent(e) {
    if (!e || e.code || (e.detail && e.detail.stack && (e = e.detail), uD.isErrorNoTelemetry(e) || e instanceof vA || typeof e?.message == "string" && e.message.includes("Unable to read file"))) return;
    const n = Array.isArray(e.stack) ? e.stack.join(`
`) : e.stack,
      i = e.message ? e.message : Kai(e);
    n && this._enqueue({
      msg: i,
      callstack: n
    });
  }
  _enqueue(e) {
    const n = q_t(this._buffer, e, mVc.compare);
    n < 0 ? (e.count = 1, this._buffer.splice(~n, 0, e)) : (this._buffer[n].count || (this._buffer[n].count = 0), this._buffer[n].count += 1), this._flushHandle === -1 && (this._flushHandle = setTimeout(() => {
      this._flushBuffer(), this._flushHandle = -1;
    }, this._flushDelay));
  }
  _flushBuffer() {
    for (const e of this._buffer) this._telemetryService.publicLogError2("UnhandledError", e);
    this._buffer.length = 0;
  }
};
jPb.ERROR_FLUSH_TIMEOUT = 5 * 1e3;
var qdI = jPb,
  zdI = class extends qdI {
    installErrorListeners() {
      let t;
      const e = this;
      typeof Ut.onerror == "function" && (t = Ut.onerror), Ut.onerror = function (n, i, r, s, o) {
        e._onUncaughtError(n, i, r, s, o), t?.apply(this, [n, i, r, s, o]);
      }, this._disposables.add(On(() => {
        t && (Ut.onerror = t);
      }));
    }
    _onUncaughtError(t, e, n, i, r) {
      const s = {
        callstack: t,
        msg: t,
        file: e,
        line: n,
        column: i
      };
      if (r) {
        if (uD.isErrorNoTelemetry(r)) return;
        const {
          name: o,
          message: a,
          stack: l
        } = r;
        s.uncaught_error_name = o, a && (s.uncaught_error_msg = a), l && (s.callstack = Array.isArray(r.stack) ? r.stack = r.stack.join(`
`) : r.stack);
      }
      this._enqueue(s);
    }
  };
wV(), au(), ss(), Lt(), Wm(), aN(), Xi();
var $Pb;
function VdI() {
  $Pb === void 0 && ($Pb = Ht(class extends ln {
    constructor() {
      super({
        id: "workbench.action.showTelemetry",
        title: xt(10195, "Show Telemetry"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(e) {
      const n = e.get(gA),
        i = e.get(KT);
      for (const r of n.getRegisteredLoggers()) r.group?.id === Rcs.id && (n.setLogLevel(r.resource, af.Trace), n.setVisibility(r.resource, !0));
      i.showChannel(Rcs.id);
    }
  }));
}
var PXs = class extends at {
  constructor(t) {
    super(), this._register(new zdI(t));
  }
};
PXs = Ae([F(0, Ov)], PXs);
var fVc = class extends at {
  constructor(t, e, n, i) {
    super(), this.loggerService = i, this._register(t.onDidShutdown(() => this.dispose())), pKt(n, e) && (VdI(), this.handleTelemetryOutputVisibility());
  }
  async handleTelemetryOutputVisibility() {
    [...this.loggerService.getRegisteredLoggers()].find(e => e.id === SRn) || (await sn.toPromise(sn.filter(this.loggerService.onDidChangeLoggers, e => [...e.added].some(n => n.id === SRn))));
    let t = !1;
    for (const e of this.loggerService.getRegisteredLoggers()) if (e.id === SRn) {
      t = this.loggerService.getLogLevel() === af.Trace || !e.hidden, t && this.loggerService.setVisibility(e.id, !0);
      break;
    }
    if (t) {
      const e = n => {
        for (const i of n) i.group?.id === Rcs.id && (this.loggerService.setLogLevel(i.resource, af.Trace), this.loggerService.setVisibility(i.id, !0));
      };
      e(this.loggerService.getRegisteredLoggers()), this._register(this.loggerService.onDidChangeLoggers(n => e(n.added)));
    }
  }
};
fVc = Ae([F(0, Cp), F(1, cs), F(2, _c), F(3, gA)], fVc);
var HPb = Ui.as(gf.Workbench);
HPb.registerWorkbenchContribution(fVc, 3), HPb.registerWorkbenchContribution(PXs, 3, {
  disableInGlass: !0
}), E(), E(), E(), Rt(), Ve(), wu(), er(), sa();
var JKi = class extends at {
  constructor(t) {
    super(), this._register(On(ZZh({
      get: () => Lh(t, "videoPlayerMuted"),
      set: e => gg(t, "videoPlayerMuted", e)
    })));
  }
};
JKi.ID = "workbench.contrib.videoMutePreference", JKi = Ae([F(0, yi)], JKi), Wo(JKi.ID, JKi, Ho.BlockRestore), E(), Ve(), sa(), rp(), bs(), ur(), er(), wr(), Iv(), YT(), If(), Ri(), Ns(), ba(), Yqe(), _L(), gct(), Nd(), wu(), Ja(), I2s();
var Vsn = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this._metricsService = t, this._experimentService = e, this._workspaceContextService = n, this._storageService = i, this._layoutService = r, this._configurationService = s, this._viewsService = o, this._remoteAgentService = a, this._editorGroupsService = l, this._embeddedAuxBarEditorPartService = c, this._reactiveStorageService = u, this._disposed = !1, this._loopTimer = this._register(new ei()), this._cachedRemoteInfo = void 0, this._remoteInfoInitialized = !1, this._runLoop();
  }
  _runLoop() {
    try {
      if (this._disposed) return;
      this._remoteInfoInitialized || this._initializeRemoteInfo(), this._emitAllMetrics();
    } catch (t) {
      console.error("[EditorStateGauges] Error in runLoop:", t);
    }
    if (!this._disposed) {
      const t = Ut.setTimeout(() => this._runLoop(), Vsn.INTERVAL_MS);
      this._loopTimer.value = On(() => Ut.clearTimeout(t));
    }
  }
  _initializeRemoteInfo() {
    const t = this._remoteAgentService.getConnection();
    if (!t) {
      this._cachedRemoteInfo = {
        isRemote: !1,
        scheme: "local",
        isDevContainerOverSsh: !1,
        remoteOs: "local",
        remoteArch: "local"
      }, this._remoteInfoInitialized = !0;
      return;
    }
    const e = t.remoteAuthority,
      n = this._extractScheme(e),
      i = this._isDevContainerOverSsh(e);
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
  _extractScheme(t) {
    const e = t.indexOf("+");
    return e === -1 ? t : t.substring(0, e);
  }
  _isDevContainerOverSsh(t) {
    return t.startsWith("dev-container+") && t.includes("@ssh-remote+");
  }
  _osToString(t) {
    switch (t) {
      case Ju.Windows:
        return "windows";
      case Ju.Macintosh:
        return "mac";
      case Ju.Linux:
        return "linux";
      default:
        return "unknown";
    }
  }
  _emitAllMetrics() {
    this._emitWorkspaceMetric(), this._emitLayoutMetric(), this._emitNotificationPreferencesMetric(), this._emitLocaleMetric();
  }
  _emitWorkspaceMetric() {
    const t = this._workspaceContextService.getWorkbenchState();
    let e;
    switch (t) {
      case 1:
        e = "no_folder";
        break;
      case 2:
        e = "single_folder";
        break;
      case 3:
        e = "multi_root";
        break;
      default:
        e = "unknown";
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
        workspace_type: e
      }
    });
  }
  _emitLayoutMetric() {
    const t = this._layoutService.isVisible("workbench.parts.editor", Ut),
      e = this._layoutService.isVisible("workbench.parts.panel"),
      n = this._layoutService.isVisible("workbench.parts.sidebar"),
      i = this._layoutService.isVisible("workbench.parts.auxiliarybar"),
      r = this._layoutService.isVisible("workbench.parts.unifiedsidebar"),
      s = this._viewsService.isViewContainerVisible(WFo),
      o = this._layoutService.getSideBarPosition(),
      a = o === 0 ? "right" : "left",
      l = NP(this._storageService, this._experimentService),
      u = this._configurationService.getValue("workbench.activityBar.location") === "hidden" ? "hidden" : this._layoutService.activityBarDirection,
      d = Lh(this._storageService, "reviewControlLocation"),
      h = d === "breadcrumb" ? "breadcrumb" : d === "island" ? "island" : "unknown",
      {
        totalGroups: p,
        groupsWithChats: f
      } = this._getEditorGroupMetrics(),
      g = lZl(this._storageService, "show") === "show",
      _ = this._configurationService.getValue("workbench.statusBar.visible") ?? !0,
      b = Lh(this._storageService, "autoHideEditorWhenEmpty") ?? !1;
    this._metricsService.gauge({
      stat: "editor.workspaceLayout",
      value: 1,
      tags: {
        agents_view_visible: String(s),
        editors_visible: String(t),
        panel_visible: String(e),
        sidebar_visible: String(n),
        auxiliary_bar_visible: String(i),
        unified_sidebar_visible: String(r),
        layout_mode: "agent",
        review_control_location: h,
        title_bar_visible: String(g),
        status_bar_visible: String(_),
        auto_hide_editor_when_empty: String(b),
        agent_sidebar_position: a,
        primary_sidebar_position: o === 0 ? "left" : "right",
        activity_bar_orientation: u,
        chat_editor_group_enabled: String(l),
        editor_group_count: String(p),
        editor_group_with_chat_count: String(f)
      }
    });
  }
  _emitNotificationPreferencesMetric() {
    const t = this._reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1,
      e = this._reactiveStorageService.applicationUserPersistentStorage.systemTrayEnabled ?? !0,
      n = this._configurationService.getValue(vtt) ?? !1;
    this._metricsService.gauge({
      stat: "editor.notificationPreferences",
      value: 1,
      tags: {
        system_notifications_enabled: String(t),
        menu_bar_or_tray_icon_enabled: String(e),
        completion_sound_enabled: String(n)
      }
    });
  }
  _getEditorGroupMetrics() {
    const t = new Map();
    for (const n of this._editorGroupsService.groups) t.set(n.id, {
      editors: n.editors
    });
    for (const n of this._embeddedAuxBarEditorPartService.getPart()?.groups ?? []) t.has(n.id) || t.set(n.id, {
      editors: n.editors
    });
    let e = 0;
    for (const n of t.values()) n.editors.some(i => MTe(i.typeId)) && e++;
    return {
      totalGroups: t.size,
      groupsWithChats: e
    };
  }
  _emitLocaleMetric() {
    let t;
    try {
      t = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "unknown";
    } catch {
      t = "unknown";
    }
    const e = oM || "unknown";
    this._metricsService.gauge({
      stat: "editor.locale",
      value: 1,
      tags: {
        timezone: t,
        language: e
      }
    });
  }
  dispose() {
    this._disposed = !0, this._loopTimer.clear(), super.dispose();
  }
};
Vsn.ID = "workbench.contrib.editorStateGauges", Vsn.INTERVAL_MS = 900 * 1e3, Vsn = Ae([F(0, Mh), F(1, Pr), F(2, kr), F(3, yi), F(4, Td), F(5, fi), F(6, bb), F(7, Fh), F(8, wa), F(9, Ppe), F(10, ia)], Vsn), Wo(Vsn.ID, Vsn, Ho.AfterRestored), E(), Xn(), Ve(), sa(), bs(), rp(), DV(), I2(), ao(), jm(), sKt();
var nmt = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._mcpService = e, this._metricsService = n, this._environmentService = i, this._disposed = !1, this._loopTimer = this._register(new ZE()), this._windowedLoopTimer = this._register(new ZE()), this._log = ohl(r, "uptime_gauges"), this._mcpVersionTag = "snapshots", this._mcpService.whenInitialized.then(() => {
      this._runLoop(), this._runWindowedLoop();
    });
  }
  _runLoop() {
    try {
      if (this._disposed) return;
      this._emitGauges();
    } catch (t) {
      this._log("error", "[MCPUptimeGauges] Error in runLoop:", t);
    }
    this._disposed || this._loopTimer.cancelAndSet(() => this._runLoop(), nmt.INTERVAL_MS);
  }
  _emitGauges() {
    const t = this._mcpService.allServers(),
      e = this._mcpService.statusCache(),
      n = this._mcpService.toolsCache(),
      i = this._mcpVersionTag,
      r = this._environmentService.isGlass ? "glass" : "ide";
    let s = 0,
      o = 0,
      a = 0,
      l = 0,
      c = 0,
      u = 0;
    for (const h of t) {
      const p = e[h.identifier]?.type ?? "disconnected",
        f = this._mcpService.isServerEnabled(h),
        g = $pe(h),
        _ = n[h.identifier]?.length ?? 0;
      switch (f && s++, this._metricsService.gauge({
        stat: "mcp.server.status",
        value: 1,
        tags: {
          status: p,
          server_type: h.type,
          source: g,
          enabled: String(f),
          mcp_version: i,
          clienttype: r
        }
      }), f && _ > 0 && this._metricsService.gauge({
        stat: "mcp.server.tool_count",
        value: _,
        tags: {
          source: g,
          server_type: h.type,
          mcp_version: i,
          clienttype: r
        }
      }), p) {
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
          l++;
          break;
        case "disconnected":
          c++;
          break;
        case "initializing":
          u++;
          break;
        default:
          {
            const b = p;
          }
      }
    }
    const d = {
      mcp_version: i,
      clienttype: r
    };
    this._metricsService.gauge({
      stat: "mcp.servers.total_configured",
      value: t.length,
      tags: d
    }), this._metricsService.gauge({
      stat: "mcp.servers.total_enabled",
      value: s,
      tags: d
    }), this._metricsService.gauge({
      stat: "mcp.servers.connected",
      value: o,
      tags: d
    }), this._metricsService.gauge({
      stat: "mcp.servers.errored",
      value: a,
      tags: d
    }), this._metricsService.gauge({
      stat: "mcp.servers.needs_auth",
      value: l,
      tags: d
    }), this._metricsService.gauge({
      stat: "mcp.servers.disconnected",
      value: c,
      tags: d
    }), this._metricsService.gauge({
      stat: "mcp.servers.initializing",
      value: u,
      tags: d
    });
  }
  _runWindowedLoop() {
    if (!this._disposed) {
      try {
        this._emitWindowedGoldenMetrics();
      } catch (t) {
        this._log("error", "[MCPUptimeGauges] Error in windowed loop:", t);
      }
      this._disposed || this._windowedLoopTimer.cancelAndSet(() => this._runWindowedLoop(), nmt.WINDOWED_INTERVAL_MS);
    }
  }
  _emitWindowedGoldenMetrics() {
    const t = this._mcpService.drainWindowedCounters(),
      e = this._environmentService.isGlass ? "glass" : "ide",
      n = {
        mcp_version: t.mcpVersion,
        clienttype: e
      };
    this._metricsService.gauge({
      stat: "mcp.windowed.reconnects_5m",
      value: t.reconnects,
      tags: n
    }), this._metricsService.gauge({
      stat: "mcp.windowed.disconnects_5m",
      value: t.disconnects,
      tags: n
    }), this._metricsService.gauge({
      stat: "mcp.windowed.errors_5m",
      value: t.errors,
      tags: n
    }), this._metricsService.gauge({
      stat: "mcp.windowed.tool_call_successes_5m",
      value: t.toolCallSuccesses,
      tags: n
    }), this._metricsService.gauge({
      stat: "mcp.windowed.tool_call_failures_5m",
      value: t.toolCallFailures,
      tags: n
    });
  }
  dispose() {
    this._disposed = !0, super.dispose();
  }
};