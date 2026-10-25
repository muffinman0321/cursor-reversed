var F0e = class {
    constructor(e, n, a, r) {
      this._onDidChangeConfiguration = new w(), this._proxy = e, this._logService = r, this._extHostWorkspace = n, this._configuration = Qb.parse(a, r), this._configurationScopes = this._toMap(a.configurationScopes);
    }
    get onDidChangeConfiguration() {
      return this._onDidChangeConfiguration && this._onDidChangeConfiguration.event;
    }
    $acceptConfigurationChanged(e, n) {
      const a = {
        data: this._configuration.toData(),
        workspace: this._extHostWorkspace.workspace
      };
      this._configuration = Qb.parse(e, this._logService), this._configurationScopes = this._toMap(e.configurationScopes), this._onDidChangeConfiguration.fire(this._toConfigurationChangeEvent(n, a));
    }
    getConfiguration(e, n, a) {
      const r = mV(n) || {},
        s = this._toReadonlyValue(this._configuration.getValue(e, r, this._extHostWorkspace.workspace));
      e && this._validateConfigurationAccess(e, r, a?.identifier);
      function o(l) {
        if (l == null) return null;
        if (typeof l == "boolean") return l ? 2 : 5;
        switch (l) {
          case I_.Global:
            return 2;
          case I_.Workspace:
            return 5;
          case I_.WorkspaceFolder:
            return 6;
        }
      }
      const i = {
        has(l) {
          return typeof zS(s, l) < "u";
        },
        get: (l, m) => {
          this._validateConfigurationAccess(e ? `${e}.${l}` : l, r, a?.identifier);
          let d = zS(s, l);
          if (typeof d > "u") d = m;else {
            let u;
            const p = (_, g) => {
              if (Hn(_)) {
                let v;
                const R = () => {
                  u = u || Rn(s), v = v || zS(u, g);
                };
                return new Proxy(_, {
                  get: (E, S) => {
                    if (typeof S == "string" && S.toLowerCase() === "tojson") return R(), () => v;
                    if (u) return v = v || zS(u, g), v[S];
                    const C = E[S];
                    return typeof S == "string" ? p(C, `${g}.${S}`) : C;
                  },
                  set: (E, S, C) => (R(), v && (v[S] = C), !0),
                  deleteProperty: (E, S) => (R(), v && delete v[S], !0),
                  defineProperty: (E, S, C) => (R(), v && Object.defineProperty(v, S, C), !0)
                });
              }
              return Array.isArray(_) ? Rn(_) : _;
            };
            d = p(d, l);
          }
          return d;
        },
        update: (l, m, d, u) => {
          l = e ? `${e}.${l}` : l;
          const p = o(d);
          return m !== void 0 ? this._proxy.$updateConfigurationOption(p, l, m, r, u) : this._proxy.$removeConfigurationOption(p, l, r, u);
        },
        inspect: l => {
          l = e ? `${e}.${l}` : l;
          const m = this._configuration.inspect(l, r, this._extHostWorkspace.workspace);
          if (m) return {
            key: l,
            defaultValue: Rn(m.policy?.value ?? m.default?.value),
            globalLocalValue: Rn(m.userLocal?.value),
            globalRemoteValue: Rn(m.userRemote?.value),
            globalValue: Rn(m.user?.value ?? m.application?.value),
            workspaceValue: Rn(m.workspace?.value),
            workspaceFolderValue: Rn(m.workspaceFolder?.value),
            defaultLanguageValue: Rn(m.default?.override),
            globalLocalLanguageValue: Rn(m.userLocal?.override),
            globalRemoteLanguageValue: Rn(m.userRemote?.override),
            globalLanguageValue: Rn(m.user?.override ?? m.application?.override),
            workspaceLanguageValue: Rn(m.workspace?.override),
            workspaceFolderLanguageValue: Rn(m.workspaceFolder?.override),
            languageIds: Rn(m.overrideIdentifiers)
          };
        }
      };
      return typeof s == "object" && Zr(i, s, !1), Object.freeze(i);
    }
    _toReadonlyValue(e) {
      const n = a => Hn(a) ? new Proxy(a, {
        get: (r, s) => n(r[s]),
        set: (r, s, o) => {
          throw new Error(`TypeError: Cannot assign to read only property '${String(s)}' of object`);
        },
        deleteProperty: (r, s) => {
          throw new Error(`TypeError: Cannot delete read only property '${String(s)}' of object`);
        },
        defineProperty: (r, s) => {
          throw new Error(`TypeError: Cannot define property '${String(s)}' for a readonly object`);
        },
        setPrototypeOf: r => {
          throw new Error("TypeError: Cannot set prototype for a readonly object");
        },
        isExtensible: () => !1,
        preventExtensions: () => !0
      }) : a;
      return n(e);
    }
    _validateConfigurationAccess(e, n, a) {
      const r = Ys.test(e) ? 5 : this._configurationScopes.get(e),
        s = a ? `[${a.value}] ` : "";
      if (r === 5) {
        typeof n?.resource > "u" && this._logService.warn(`${s}Accessing a resource scoped configuration without providing a resource is not expected. To get the effective value for '${e}', provide the URI of a resource or 'null' for any resource.`);
        return;
      }
      if (r === 4) {
        n?.resource && this._logService.warn(`${s}Accessing a window scoped configuration for a resource is not expected. To associate '${e}' to a resource, define its scope to 'resource' in configuration contributions in 'package.json'.`);
        return;
      }
    }
    _toConfigurationChangeEvent(e, n) {
      const a = new w0e(e, n, this._configuration, this._extHostWorkspace.workspace, this._logService);
      return Object.freeze({
        affectsConfiguration: (r, s) => a.affectsConfiguration(r, mV(s))
      });
    }
    _toMap(e) {
      return e.reduce((n, a) => (n.set(a[0], a[1]), n), new Map());
    }
  },
  er = _e("IExtHostConfiguration");
T(), T(), T();
var q0e = class {
    constructor(e, n) {
      this.versionId = e, this.removedDueToLooping = n;
    }
  },
  ET = class O_e extends pe {
    constructor(n, a) {
      super(), this._activationEventsReader = n, this._onDidChange = this._register(new w()), this.onDidChange = this._onDidChange.event, this._versionId = 0, this._extensionDescriptions = a, this._initialize();
    }
    static isHostExtension(n, a, r) {
      if (a.getExtensionDescription(n)) return !1;
      const s = r.getExtensionDescription(n);
      return s ? !!((s.main || s.browser) && s.api === "none") : !1;
    }
    _initialize() {
      this._extensionDescriptions.sort(V0e), this._extensionsMap = new $l(), this._extensionsArr = [], this._activationMap = new Map();
      for (const n of this._extensionDescriptions) {
        if (this._extensionsMap.has(n.identifier)) {
          console.error("Extension `" + n.identifier.value + "` is already registered");
          continue;
        }
        this._extensionsMap.set(n.identifier, n), this._extensionsArr.push(n);
        const a = this._activationEventsReader.readActivationEvents(n);
        for (const r of a) this._activationMap.has(r) || this._activationMap.set(r, []), this._activationMap.get(r).push(n);
      }
    }
    set(n) {
      return this._extensionDescriptions = n, this._initialize(), this._versionId++, this._onDidChange.fire(void 0), {
        versionId: this._versionId
      };
    }
    deltaExtensions(n, a) {
      this._extensionDescriptions = cV(this._extensionDescriptions, a), this._extensionDescriptions = this._extensionDescriptions.concat(n);
      const r = O_e._findLoopingExtensions(this._extensionDescriptions);
      return this._extensionDescriptions = cV(this._extensionDescriptions, r.map(s => s.identifier)), this._initialize(), this._versionId++, this._onDidChange.fire(void 0), new q0e(this._versionId, r);
    }
    static _findLoopingExtensions(n) {
      const a = new class {
          constructor() {
            this._arcs = new Map(), this._nodesSet = new Set(), this._nodesArr = [];
          }
          addNode(l) {
            this._nodesSet.has(l) || (this._nodesSet.add(l), this._nodesArr.push(l));
          }
          addArc(l, m) {
            this.addNode(l), this.addNode(m), this._arcs.has(l) ? this._arcs.get(l).push(m) : this._arcs.set(l, [m]);
          }
          getArcs(l) {
            return this._arcs.has(l) ? this._arcs.get(l) : [];
          }
          hasOnlyGoodArcs(l, m) {
            const d = a.getArcs(l);
            for (let u = 0; u < d.length; u++) if (!m.has(d[u])) return !1;
            return !0;
          }
          getNodes() {
            return this._nodesArr;
          }
        }(),
        r = new $l();
      for (const l of n) if (r.set(l.identifier, l), l.extensionDependencies) for (const m of l.extensionDependencies) a.addArc(Dn.toKey(l.identifier), Dn.toKey(m));
      const s = new Set();
      a.getNodes().filter(l => a.getArcs(l).length === 0).forEach(l => s.add(l));
      const o = a.getNodes().filter(l => !s.has(l));
      let i;
      do {
        i = !1;
        for (let l = 0; l < o.length; l++) {
          const m = o[l];
          a.hasOnlyGoodArcs(m, s) && (o.splice(l, 1), l--, s.add(m), i = !0);
        }
      } while (i);
      return o.map(l => r.get(l));
    }
    containsActivationEvent(n) {
      return this._activationMap.has(n);
    }
    containsExtension(n) {
      return this._extensionsMap.has(n);
    }
    getExtensionDescriptionsForActivationEvent(n) {
      const a = this._activationMap.get(n);
      return a ? a.slice(0) : [];
    }
    getAllExtensionDescriptions() {
      return this._extensionsArr.slice(0);
    }
    getSnapshot() {
      return new H0e(this._versionId, this.getAllExtensionDescriptions());
    }
    getExtensionDescription(n) {
      const a = this._extensionsMap.get(n);
      return a || void 0;
    }
    getExtensionDescriptionByUUID(n) {
      for (const a of this._extensionsArr) if (a.uuid === n) return a;
    }
    getExtensionDescriptionByIdOrUUID(n, a) {
      return this.getExtensionDescription(n) ?? (a ? this.getExtensionDescriptionByUUID(a) : void 0);
    }
  },
  H0e = class {
    constructor(e, n) {
      this.versionId = e, this.extensions = n;
    }
  };
function V0e(e, n) {
  const a = e.isBuiltin ? 0 : e.isUnderDevelopment ? 2 : 1,
    r = n.isBuiltin ? 0 : n.isUnderDevelopment ? 2 : 1;
  if (a !== r) return a - r;
  const s = ln.basename(e.extensionLocation.path),
    o = ln.basename(n.extensionLocation.path);
  return s < o ? -1 : s > o ? 1 : 0;
}
function cV(e, n) {
  const a = new Jc(n);
  return e.filter(r => !a.has(r.identifier));
}
var eD = class {
  constructor(n, a, r, s) {
    this.startup = n, this.codeLoadingTime = a, this.activateCallTime = r, this.activateResolvedTime = s;
  }
};
eD.NONE = new eD(!1, -1, -1, -1);
var YS = eD,
  nD = class {
    constructor(e) {
      this._startup = e, this._codeLoadingStart = -1, this._codeLoadingStop = -1, this._activateCallStart = -1, this._activateCallStop = -1, this._activateResolveStart = -1, this._activateResolveStop = -1;
    }
    _delta(e, n) {
      return e === -1 || n === -1 ? -1 : n - e;
    }
    build() {
      return new YS(this._startup, this._delta(this._codeLoadingStart, this._codeLoadingStop), this._delta(this._activateCallStart, this._activateCallStop), this._delta(this._activateResolveStart, this._activateResolveStop));
    }
    codeLoadingStart() {
      this._codeLoadingStart = Date.now();
    }
    codeLoadingStop() {
      this._codeLoadingStop = Date.now();
    }
    activateCallStart() {
      this._activateCallStart = Date.now();
    }
    activateCallStop() {
      this._activateCallStop = Date.now();
    }
    activateResolveStart() {
      this._activateResolveStart = Date.now();
    }
    activateResolveStop() {
      this._activateResolveStop = Date.now();
    }
  },
  jS = class {
    constructor(e, n, a, r, s, o) {
      this.activationFailed = e, this.activationFailedError = n, this.activationTimes = a, this.module = r, this.exports = s, this.disposable = o;
    }
  },
  W0e = class extends jS {
    constructor(e) {
      super(!1, null, e, {
        activate: void 0,
        deactivate: void 0
      }, void 0, pe.None);
    }
  },
  K0e = class extends jS {
    constructor() {
      super(!1, null, YS.NONE, {
        activate: void 0,
        deactivate: void 0
      }, void 0, pe.None);
    }
  },
  XS = class extends jS {
    constructor(e) {
      super(!0, e, YS.NONE, {
        activate: void 0,
        deactivate: void 0
      }, void 0, pe.None);
    }
  };
function dV(e) {
  return e.startup || e.activationEvent === "*" || e.activationEvent.startsWith("workspaceContains:");
}
var aD = class {
  constructor(e, n, a, r) {
    this._logService = r, this._registry = e, this._globalRegistry = n, this._host = a, this._operations = new $l(), this._alreadyActivatedEvents = Object.create(null);
  }
  dispose() {
    for (const [e, n] of this._operations) n.dispose();
  }
  async waitForActivatingExtensions() {
    const e = [];
    for (const [n, a] of this._operations) e.push(a.wait());
    await Promise.all(e);
  }
  async waitForActivatingEagerExtensions() {
    const e = [];
    for (const [n, a] of this._operations) dV(a.reason) && e.push(a.wait());
    await Promise.all(e);
  }
  get activatingEagerExtensionsCount() {
    let e = 0;
    for (const [n, a] of this._operations) !a.value && dV(a.reason) && e++;
    return e;
  }
  isActivated(e) {
    const n = this._operations.get(e);
    return !!(n && n.value);
  }
  getActivatedExtension(e) {
    const n = this._operations.get(e);
    if (!n || !n.value) throw new Error(`Extension '${e.value}' is not known or not activated`);
    return n.value;
  }
  async activateByEvent(e, n, a = () => {}) {
    if (this._alreadyActivatedEvents[e]) return;
    const r = this._registry.getExtensionDescriptionsForActivationEvent(e);
    a(`activateByEvent:${e}:activateExtensions:start:${r.length}`), await this._activateExtensions(r.map(s => ({
      id: s.identifier,
      reason: {
        startup: n,
        extensionId: s.identifier,
        activationEvent: e
      }
    })), a), a(`activateByEvent:${e}:activateExtensions:end`), this._alreadyActivatedEvents[e] = !0;
  }
  activateById(e, n) {
    const a = this._registry.getExtensionDescription(e);
    if (!a) throw new Error(`Extension '${e.value}' is not known`);
    return this._activateExtensions([{
      id: a.identifier,
      reason: n
    }]);
  }
  async _activateExtensions(e, n = () => {}) {
    const a = e.filter(r => !this.isActivated(r.id)).map(r => this._handleActivationRequest(r, n));
    await Promise.all(a.map(r => r.wait()));
  }
  _handleActivationRequest(e, n = () => {}) {
    if (n(`handleActivation:${e.id.value}:start`), this._operations.has(e.id)) return n(`handleActivation:${e.id.value}:cached`), this._operations.get(e.id);
    if (this._isHostExtension(e.id)) return n(`handleActivation:${e.id.value}:hostExtension`), this._createAndSaveOperation(e, null, [], null, n);
    const a = this._registry.getExtensionDescription(e.id);
    if (!a) {
      n(`handleActivation:${e.id.value}:error:unknown`);
      const o = new Error(`Cannot activate unknown extension '${e.id.value}'`),
        i = this._createAndSaveOperation(e, null, [], new XS(o));
      return this._host.onExtensionActivationError(e.id, o, new Aq(e.id.value)), i;
    }
    const r = [],
      s = typeof a.extensionDependencies > "u" ? [] : a.extensionDependencies;
    n(`handleActivation:${e.id.value}:deps:count=${s.length}`);
    for (const o of s) {
      if (this._isResolvedExtension(o)) {
        n(`handleActivation:${e.id.value}:dep:${o}:resolved`);
        continue;
      }
      const i = this._operations.get(o);
      if (i) {
        r.push(i);
        continue;
      }
      if (this._isHostExtension(o)) {
        n(`handleActivation:${e.id.value}:dep:${o}:hostExtension`), r.push(this._handleActivationRequest({
          id: this._globalRegistry.getExtensionDescription(o).identifier,
          reason: e.reason
        }, n));
        continue;
      }
      const l = this._registry.getExtensionDescription(o);
      if (l) {
        if (!l.main && !l.browser) {
          n(`handleActivation:${e.id.value}:dep:${o}:descriptiveOnly`);
          continue;
        }
        n(`handleActivation:${e.id.value}:dep:${o}:needsActivation`), r.push(this._handleActivationRequest({
          id: l.identifier,
          reason: e.reason
        }, n));
        continue;
      }
      n(`handleActivation:${e.id.value}:dep:${o}:error:unknown`);
      const m = a.displayName || a.identifier.value,
        d = new Error(`Cannot activate the '${m}' extension because it depends on unknown extension '${o}'`),
        u = this._createAndSaveOperation(e, a.displayName, [], new XS(d), n);
      return this._host.onExtensionActivationError(a.identifier, d, new Aq(o)), u;
    }
    return n(`handleActivation:${e.id.value}:creating:waitingFor=${r.length}`), this._createAndSaveOperation(e, a.displayName, r, null, n);
  }
  _createAndSaveOperation(e, n, a, r, s = () => {}) {
    const o = new tD(e.id, n, e.reason, a, r, this._host, this._logService, s);
    return this._operations.set(e.id, o), o;
  }
  _isHostExtension(e) {
    return ET.isHostExtension(e, this._registry, this._globalRegistry);
  }
  _isResolvedExtension(e) {
    const n = this._globalRegistry.getExtensionDescription(e);
    return n ? !n.main && !n.browser : !1;
  }
};
aD = J([L(3, en)], aD);
var tD = class {
  constructor(e, n, a, r, s, o, i, l = () => {}) {
    this._id = e, this._displayName = n, this._reason = a, this._deps = r, this._value = s, this._host = o, this._logService = i, this._log = l, this._barrier = new Cr(), this._isDisposed = !1, this._initialize();
  }
  get value() {
    return this._value;
  }
  get reason() {
    return this._reason;
  }
  get friendlyName() {
    return this._displayName || this._id.value;
  }
  dispose() {
    this._isDisposed = !0;
  }
  wait() {
    return this._barrier.wait();
  }
  async _initialize() {
    await this._waitForDepsThenActivate(), this._barrier.open();
  }
  async _waitForDepsThenActivate() {
    if (!this._value) {
      for (; this._deps.length > 0;) {
        for (let e = 0; e < this._deps.length; e++) {
          const n = this._deps[e];
          if (n.value && !n.value.activationFailed) {
            this._deps.splice(e, 1), e--;
            continue;
          }
          if (n.value && n.value.activationFailed) {
            const a = new Error(`Cannot activate the '${this.friendlyName}' extension because its dependency '${n.friendlyName}' failed to activate`);
            a.detail = n.value.activationFailedError, this._value = new XS(a), this._host.onExtensionActivationError(this._id, a, null);
            return;
          }
        }
        this._deps.length > 0 && (await Promise.race(this._deps.map(e => e.wait())));
      }
      await this._activate();
    }
  }
  async _activate() {
    try {
      this._log(`_activate:${this._id.value}:start`), this._value = await this._host.actualActivateExtension(this._id, this._reason, this._log), this._log(`_activate:${this._id.value}:end`);
    } catch (e) {
      const n = new Error();
      if (e && e.name && (n.name = e.name), e && e.message ? n.message = `Activating extension '${this._id.value}' failed: ${e.message}.` : n.message = `Activating extension '${this._id.value}' failed: ${e}.`, e && e.stack && (n.stack = e.stack), this._value = new XS(n), this._isDisposed && qt(e)) return;
      this._host.onExtensionActivationError(this._id, n, null), this._logService.error(`Activating extension ${this._id.value} failed due to an error:`), this._logService.error(e);
    }
  }
};
tD = J([L(6, en)], tD), T();
var uV = class {
    constructor(e, n) {
      this._logService = n, this._onDidChangeStorage = new w(), this.onDidChangeStorage = this._onDidChangeStorage.event, this._proxy = e.getProxy(Te.MainThreadStorage);
    }
    registerExtensionStorageKeysToSync(e, n) {
      this._proxy.$registerExtensionStorageKeysToSync(e, n);
    }
    async initializeExtensionStorage(e, n, a) {
      const r = await this._proxy.$initializeExtensionStorage(e, n);
      let s;
      return r && (s = this.safeParseValue(e, n, r)), s || a;
    }
    setValue(e, n, a) {
      return this._proxy.$setValue(e, n, a);
    }
    $acceptValue(e, n, a) {
      const r = this.safeParseValue(e, n, a);
      r && this._onDidChangeStorage.fire({
        shared: e,
        key: n,
        value: r
      });
    }
    safeParseValue(e, n, a) {
      try {
        return JSON.parse(a);
      } catch (r) {
        this._logService.error(`[extHostStorage] unexpected error parsing storage contents (extensionId: ${n}, global: ${e}): ${r}`);
      }
    }
  },
  rD = _e("IExtHostStorage");
T();
var pV = class {
    constructor(e, n, a) {
      this._deferredPromises = new Map(), this._id = e, this._shared = n, this._storage = a, this._init = this._storage.initializeExtensionStorage(this._shared, this._id, Object.create(null)).then(r => (this._value = r, this)), this._storageListener = this._storage.onDidChangeStorage(r => {
        r.shared === this._shared && r.key === this._id && (this._value = r.value);
      }), this._scheduler = new yo(() => {
        const r = this._deferredPromises;
        this._deferredPromises = new Map(), (async () => {
          try {
            await this._storage.setValue(this._shared, this._id, this._value);
            for (const s of r.values()) s.complete();
          } catch (s) {
            for (const o of r.values()) o.error(s);
          }
        })();
      }, 0);
    }
    keys() {
      return Object.entries(this._value ?? {}).filter(([, e]) => e !== void 0).map(([e]) => e);
    }
    get whenReady() {
      return this._init;
    }
    get(e, n) {
      let a = this._value[e];
      return typeof a > "u" && (a = n), a;
    }
    update(e, n) {
      n !== null && typeof n == "object" ? this._value[e] = JSON.parse(JSON.stringify(n)) : this._value[e] = n;
      const a = this._deferredPromises.get(e);
      if (a !== void 0) return a.p;
      const r = new Co();
      return this._deferredPromises.set(e, r), this._scheduler.isScheduled() || this._scheduler.schedule(), r.p;
    }
    dispose() {
      this._storageListener.dispose();
    }
  },
  $0e = class extends pV {
    setKeysForSync(e) {
      this._storage.registerExtensionStorageKeysToSync({
        id: this._id,
        version: this._extension.version
      }, e);
    }
    constructor(e, n) {
      super(e.identifier.value, !0, n), this._extension = e;
    }
  };
T(), T();
var nr = class {
  constructor(e, n) {
    this._fileSystemProvider = new Map(), this._activatedSchemes = new Set(), this._pendingActivations = new Map(), this._writeQueue = new SF(), this._proxy = e.getProxy(Te.MainThreadFileSystem);
    const a = this;
    this.value = Object.freeze({
      async stat(r) {
        try {
          let s;
          const o = a._fileSystemProvider.get(r.scheme);
          return o ? (await a._ensureActivation(r.scheme), s = await o.impl.stat(r)) : s = await a._proxy.$stat(r), {
            type: s.type,
            ctime: s.ctime,
            mtime: s.mtime,
            size: s.size,
            permissions: s.permissions === em.Readonly ? 1 : void 0
          };
        } catch (s) {
          nr._handleError(s);
        }
      },
      async readDirectory(r) {
        try {
          const s = a._fileSystemProvider.get(r.scheme);
          return s ? (await a._ensureActivation(r.scheme), (await s.impl.readDirectory(r)).slice()) : await a._proxy.$readdir(r);
        } catch (s) {
          return nr._handleError(s);
        }
      },
      async createDirectory(r) {
        try {
          const s = a._fileSystemProvider.get(r.scheme);
          return s && !s.isReadonly ? (await a._ensureActivation(r.scheme), await a.mkdirp(s.impl, s.extUri, r)) : await a._proxy.$mkdir(r);
        } catch (s) {
          return nr._handleError(s);
        }
      },
      async readFile(r) {
        try {
          const s = a._fileSystemProvider.get(r.scheme);
          return s ? (await a._ensureActivation(r.scheme), (await s.impl.readFile(r)).slice()) : (await a._proxy.$readFile(r)).buffer;
        } catch (s) {
          return nr._handleError(s);
        }
      },
      async writeFile(r, s) {
        try {
          const o = a._fileSystemProvider.get(r.scheme);
          return o && !o.isReadonly ? (await a._ensureActivation(r.scheme), await a.mkdirp(o.impl, o.extUri, o.extUri.dirname(r)), await a._writeQueue.queueFor(r, () => Promise.resolve(o.impl.writeFile(r, s, {
            create: !0,
            overwrite: !0
          })))) : await a._proxy.$writeFile(r, $.wrap(s));
        } catch (o) {
          return nr._handleError(o);
        }
      },
      async delete(r, s) {
        try {
          const o = a._fileSystemProvider.get(r.scheme);
          return o && !o.isReadonly && !s?.useTrash ? (await a._ensureActivation(r.scheme), await o.impl.delete(r, {
            recursive: !1,
            ...s
          })) : await a._proxy.$delete(r, {
            recursive: !1,
            useTrash: !1,
            atomic: !1,
            ...s
          });
        } catch (o) {
          return nr._handleError(o);
        }
      },
      async rename(r, s, o) {
        try {
          return await a._proxy.$rename(r, s, {
            overwrite: !1,
            ...o
          });
        } catch (i) {
          return nr._handleError(i);
        }
      },
      async copy(r, s, o) {
        try {
          return await a._proxy.$copy(r, s, {
            overwrite: !1,
            ...o
          });
        } catch (i) {
          return nr._handleError(i);
        }
      },
      async realpath(r) {
        try {
          const s = await a._proxy.$realpath(r);
          return A.revive(s);
        } catch (s) {
          return nr._handleError(s);
        }
      },
      isWritableFileSystem(r) {
        const s = n.getCapabilities(r);
        if (typeof s == "number") return !(s & nm.Readonly);
      }
    });
  }
  _ensureActivation(e) {
    if (this._activatedSchemes.has(e)) return nr._alreadyActivated;
    let n = this._pendingActivations.get(e);
    return n || (n = this._proxy.$ensureActivation(e).then(() => {
      this._activatedSchemes.add(e), this._pendingActivations.delete(e);
    }, a => {
      throw this._pendingActivations.delete(e), a;
    }), this._pendingActivations.set(e, n)), n;
  }
  async mkdirp(e, n, a) {
    const r = [];
    for (; !n.isEqual(a, n.dirname(a));) try {
      if (((await e.stat(a)).type & cr.Directory) === 0) throw yn.FileExists(`Unable to create folder '${a.scheme === ue.file ? a.fsPath : a.toString(!0)}' that already exists but is not a directory`);
      break;
    } catch (s) {
      if (Uf(s) !== pn.FileNotFound) throw s;
      r.push(n.basename(a)), a = n.dirname(a);
    }
    for (let s = r.length - 1; s >= 0; s--) {
      a = n.joinPath(a, r[s]);
      try {
        await e.createDirectory(a);
      } catch (o) {
        if (Uf(o) !== pn.FileExists) throw o;
      }
    }
  }
  static _handleError(e) {
    if (e instanceof yn) throw e;
    if (e instanceof Df) switch (e.code) {
      case pn.FileExists:
        throw yn.FileExists(e.message);
      case pn.FileNotFound:
        throw yn.FileNotFound(e.message);
      case pn.FileNotADirectory:
        throw yn.FileNotADirectory(e.message);
      case pn.FileIsADirectory:
        throw yn.FileIsADirectory(e.message);
      case pn.NoPermissions:
        throw yn.NoPermissions(e.message);
      case pn.Unavailable:
        throw yn.Unavailable(e.message);
      default:
        throw new yn(e.message, e.name);
    }
    if (!(e instanceof Error)) throw new yn(String(e));
    if (e.name === "ENOPRO" || e.message.includes("ENOPRO")) throw yn.Unavailable(e.message);
    switch (e.name) {
      case pn.FileExists:
        throw yn.FileExists(e.message);
      case pn.FileNotFound:
        throw yn.FileNotFound(e.message);
      case pn.FileNotADirectory:
        throw yn.FileNotADirectory(e.message);
      case pn.FileIsADirectory:
        throw yn.FileIsADirectory(e.message);
      case pn.NoPermissions:
        throw yn.NoPermissions(e.message);
      case pn.Unavailable:
        throw yn.Unavailable(e.message);
      default:
        throw new yn(e.message, e.name);
    }
  }
  addFileSystemProvider(e, n, a) {
    return this._fileSystemProvider.set(e, {
      impl: n,
      extUri: a?.isCaseSensitive ? vn : lfe,
      isReadonly: !!a?.isReadonly
    }), de(() => this._fileSystemProvider.delete(e));
  }
  getFileSystemProviderExtUri(e) {
    return this._fileSystemProvider.get(e)?.extUri ?? vn;
  }
};
nr._alreadyActivated = Promise.resolve(), nr = J([L(0, ze), L(1, Hd)], nr);
var RT = _e("IExtHostConsumerFileSystem"),
  sD = _e("IExtensionStoragePaths"),
  oD = class {
    constructor(e, n, a) {
      this._logService = n, this._extHostFileSystem = a, this._workspace = e.workspace ?? void 0, this._environment = e.environment, this.whenReady = this._getOrCreateWorkspaceStoragePath().then(r => this._value = r);
    }
    async _getWorkspaceStorageURI(e) {
      return A.joinPath(this._environment.workspaceStorageHome, e);
    }
    async _getOrCreateWorkspaceStoragePath() {
      if (!this._workspace) return Promise.resolve(void 0);
      const e = this._workspace.id,
        n = await this._getWorkspaceStorageURI(e);
      try {
        return await this._extHostFileSystem.value.stat(n), this._logService.trace("[ExtHostStorage] storage dir already exists", n), n;
      } catch {}
      try {
        return this._logService.trace("[ExtHostStorage] creating dir and metadata-file", n), await this._extHostFileSystem.value.createDirectory(n), await this._extHostFileSystem.value.writeFile(A.joinPath(n, "meta.json"), new TextEncoder().encode(JSON.stringify({
          id: this._workspace.id,
          configuration: A.revive(this._workspace.configuration)?.toString(),
          name: this._workspace.name
        }, void 0, 2))), n;
      } catch (a) {
        this._logService.error("[ExtHostStorage]", a);
        return;
      }
    }
    workspaceValue(e) {
      if (this._value) return A.joinPath(this._value, e.identifier.value);
    }
    globalValue(e) {
      return A.joinPath(this._environment.globalStorageHome, e.identifier.value.toLowerCase());
    }
    onWillDeactivateAll() {}
  };
oD = J([L(0, Ea), L(1, en), L(2, RT)], oD), T(), T();
var z0e = "signService",
  ym = _e(z0e);
T();
var Y0e = _e("tunnelService"),
  Dkt = _e("sharedTunnelsService"),
  cs = (e => (e.Http = "http", e.Https = "https", e))(cs || {}),
  ji = (e => (e.ConstantPrivate = "constantPrivate", e.Private = "private", e.Public = "public", e))(ji || {});
function j0e(e) {
  return !!e.forwardPort;
}
var Cm = (e => (e[e.Notify = 1] = "Notify", e[e.OpenBrowser = 2] = "OpenBrowser", e[e.OpenPreview = 3] = "OpenPreview", e[e.Silent = 4] = "Silent", e[e.Ignore = 5] = "Ignore", e[e.OpenBrowserOnce = 6] = "OpenBrowserOnce", e))(Cm || {});
function X0e(e) {
  if (e.scheme !== "http" && e.scheme !== "https") return;
  const n = /^(localhost|127\.0\.0\.1|0\.0\.0\.0):(\d+)$/.exec(e.authority);
  if (n) return {
    address: n[1],
    port: +n[2]
  };
}
var ST = ["localhost", "127.0.0.1", "0:0:0:0:0:0:0:1", "::1"];
function Im(e) {
  return ST.indexOf(e) >= 0;
}
var JS = ["0.0.0.0", "0:0:0:0:0:0:0:0", "::"];
function qo(e) {
  return JS.indexOf(e) >= 0;
}
function J0e(e, n, a, r) {
  if (a === Is.Windows) return !1;
  if (a === Is.Macintosh && qo(n)) {
    const s = /(\d+)\.(\d+)\.(\d+)/g.exec(r);
    if (s?.length === 4 && parseInt(s[1]) >= 18) return !1;
  }
  return e < 1024;
}