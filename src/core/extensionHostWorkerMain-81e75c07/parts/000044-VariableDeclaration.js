var ExtHostConfigProvider = class {
    constructor(e, a, n, t) {
      this._onDidChangeConfiguration = new Emitter(), this._proxy = e, this._logService = t, this._extHostWorkspace = a, this._configuration = Configuration.parse(n, t), this._configurationScopes = this._toMap(n.configurationScopes);
    }
    get onDidChangeConfiguration() {
      return this._onDidChangeConfiguration && this._onDidChangeConfiguration.event;
    }
    $acceptConfigurationChanged(e, a) {
      const n = {
        data: this._configuration.toData(),
        workspace: this._extHostWorkspace.workspace
      };
      this._configuration = Configuration.parse(e, this._logService), this._configurationScopes = this._toMap(e.configurationScopes), this._onDidChangeConfiguration.fire(this._toConfigurationChangeEvent(a, n));
    }
    getConfiguration(e, a, n) {
      const t = scopeToOverrides(a) || {},
        s = this._toReadonlyValue(this._configuration.getValue(e, t, this._extHostWorkspace.workspace));
      e && this._validateConfigurationAccess(e, t, n?.identifier);
      function r(i) {
        if (i == null) return null;
        if (typeof i == "boolean") return i ? 2 : 5;
        switch (i) {
          case ConfigurationTarget.Global:
            return 2;
          case ConfigurationTarget.Workspace:
            return 5;
          case ConfigurationTarget.WorkspaceFolder:
            return 6;
        }
      }
      const o = {
        has(i) {
          return typeof lookUp(s, i) < "u";
        },
        get: (i, l) => {
          this._validateConfigurationAccess(e ? `${e}.${i}` : i, t, n?.identifier);
          let m = lookUp(s, i);
          if (typeof m > "u") m = l;else {
            let d;
            const c = (u, _) => {
              if (isObject(u)) {
                let T;
                const v = () => {
                  d = d || deepClone(s), T = T || lookUp(d, _);
                };
                return new Proxy(u, {
                  get: (g, h) => {
                    if (typeof h == "string" && h.toLowerCase() === "tojson") return v(), () => T;
                    if (d) return T = T || lookUp(d, _), T[h];
                    const S = g[h];
                    return typeof h == "string" ? c(S, `${_}.${h}`) : S;
                  },
                  set: (g, h, S) => (v(), T && (T[h] = S), !0),
                  deleteProperty: (g, h) => (v(), T && delete T[h], !0),
                  defineProperty: (g, h, S) => (v(), T && Object.defineProperty(T, h, S), !0)
                });
              }
              return Array.isArray(u) ? deepClone(u) : u;
            };
            m = c(m, i);
          }
          return m;
        },
        update: (i, l, m, d) => {
          i = e ? `${e}.${i}` : i;
          const c = r(m);
          return l !== void 0 ? this._proxy.$updateConfigurationOption(c, i, l, t, d) : this._proxy.$removeConfigurationOption(c, i, t, d);
        },
        inspect: i => {
          i = e ? `${e}.${i}` : i;
          const l = this._configuration.inspect(i, t, this._extHostWorkspace.workspace);
          if (l) return {
            key: i,
            defaultValue: deepClone(l.policy?.value ?? l.default?.value),
            globalLocalValue: deepClone(l.userLocal?.value),
            globalRemoteValue: deepClone(l.userRemote?.value),
            globalValue: deepClone(l.user?.value ?? l.application?.value),
            workspaceValue: deepClone(l.workspace?.value),
            workspaceFolderValue: deepClone(l.workspaceFolder?.value),
            defaultLanguageValue: deepClone(l.default?.override),
            globalLocalLanguageValue: deepClone(l.userLocal?.override),
            globalRemoteLanguageValue: deepClone(l.userRemote?.override),
            globalLanguageValue: deepClone(l.user?.override ?? l.application?.override),
            workspaceLanguageValue: deepClone(l.workspace?.override),
            workspaceFolderLanguageValue: deepClone(l.workspaceFolder?.override),
            languageIds: deepClone(l.overrideIdentifiers)
          };
        }
      };
      return typeof s == "object" && mixin(o, s, !1), Object.freeze(o);
    }
    _toReadonlyValue(e) {
      const a = n => isObject(n) ? new Proxy(n, {
        get: (t, s) => a(t[s]),
        set: (t, s, r) => {
          throw new Error(`TypeError: Cannot assign to read only property '${String(s)}' of object`);
        },
        deleteProperty: (t, s) => {
          throw new Error(`TypeError: Cannot delete read only property '${String(s)}' of object`);
        },
        defineProperty: (t, s) => {
          throw new Error(`TypeError: Cannot define property '${String(s)}' for a readonly object`);
        },
        setPrototypeOf: t => {
          throw new Error("TypeError: Cannot set prototype for a readonly object");
        },
        isExtensible: () => !1,
        preventExtensions: () => !0
      }) : n;
      return a(e);
    }
    _validateConfigurationAccess(e, a, n) {
      const t = OVERRIDE_PROPERTY_REGEX.test(e) ? 5 : this._configurationScopes.get(e),
        s = n ? `[${n.value}] ` : "";
      if (t === 5) {
        typeof a?.resource > "u" && this._logService.warn(`${s}Accessing a resource scoped configuration without providing a resource is not expected. To get the effective value for '${e}', provide the URI of a resource or 'null' for any resource.`);
        return;
      }
      if (t === 4) {
        a?.resource && this._logService.warn(`${s}Accessing a window scoped configuration for a resource is not expected. To associate '${e}' to a resource, define its scope to 'resource' in configuration contributions in 'package.json'.`);
        return;
      }
    }
    _toConfigurationChangeEvent(e, a) {
      const n = new ConfigurationChangeEvent(e, a, this._configuration, this._extHostWorkspace.workspace, this._logService);
      return Object.freeze({
        affectsConfiguration: (t, s) => n.affectsConfiguration(t, scopeToOverrides(s))
      });
    }
    _toMap(e) {
      return e.reduce((a, n) => (a.set(n[0], n[1]), a), new Map());
    }
  },
  IExtHostConfiguration = createDecorator("IExtHostConfiguration"),
  DeltaExtensionsResult = class {
    constructor(e, a) {
      this.versionId = e, this.removedDueToLooping = a;
    }
  },
  ExtensionDescriptionRegistry = class ds extends Disposable {
    constructor(a, n) {
      super(), this._activationEventsReader = a, this._onDidChange = this._register(new Emitter()), this.onDidChange = this._onDidChange.event, this._versionId = 0, this._extensionDescriptions = n, this._initialize();
    }
    static isHostExtension(a, n, t) {
      if (n.getExtensionDescription(a)) return !1;
      const s = t.getExtensionDescription(a);
      return s ? !!((s.main || s.browser) && s.api === "none") : !1;
    }
    _initialize() {
      this._extensionDescriptions.sort(extensionCmp), this._extensionsMap = new ExtensionIdentifierMap(), this._extensionsArr = [], this._activationMap = new Map();
      for (const a of this._extensionDescriptions) {
        if (this._extensionsMap.has(a.identifier)) {
          console.error("Extension `" + a.identifier.value + "` is already registered");
          continue;
        }
        this._extensionsMap.set(a.identifier, a), this._extensionsArr.push(a);
        const n = this._activationEventsReader.readActivationEvents(a);
        for (const t of n) this._activationMap.has(t) || this._activationMap.set(t, []), this._activationMap.get(t).push(a);
      }
    }
    set(a) {
      return this._extensionDescriptions = a, this._initialize(), this._versionId++, this._onDidChange.fire(void 0), {
        versionId: this._versionId
      };
    }
    deltaExtensions(a, n) {
      this._extensionDescriptions = removeExtensions(this._extensionDescriptions, n), this._extensionDescriptions = this._extensionDescriptions.concat(a);
      const t = ds._findLoopingExtensions(this._extensionDescriptions);
      return this._extensionDescriptions = removeExtensions(this._extensionDescriptions, t.map(s => s.identifier)), this._initialize(), this._versionId++, this._onDidChange.fire(void 0), new DeltaExtensionsResult(this._versionId, t);
    }
    static _findLoopingExtensions(a) {
      const n = new class {
          constructor() {
            this._arcs = new Map(), this._nodesSet = new Set(), this._nodesArr = [];
          }
          addNode(i) {
            this._nodesSet.has(i) || (this._nodesSet.add(i), this._nodesArr.push(i));
          }
          addArc(i, l) {
            this.addNode(i), this.addNode(l), this._arcs.has(i) ? this._arcs.get(i).push(l) : this._arcs.set(i, [l]);
          }
          getArcs(i) {
            return this._arcs.has(i) ? this._arcs.get(i) : [];
          }
          hasOnlyGoodArcs(i, l) {
            const m = n.getArcs(i);
            for (let d = 0; d < m.length; d++) if (!l.has(m[d])) return !1;
            return !0;
          }
          getNodes() {
            return this._nodesArr;
          }
        }(),
        t = new ExtensionIdentifierMap();
      for (const i of a) if (t.set(i.identifier, i), i.extensionDependencies) for (const l of i.extensionDependencies) n.addArc(ExtensionIdentifier.toKey(i.identifier), ExtensionIdentifier.toKey(l));
      const s = new Set();
      n.getNodes().filter(i => n.getArcs(i).length === 0).forEach(i => s.add(i));
      const r = n.getNodes().filter(i => !s.has(i));
      let o;
      do {
        o = !1;
        for (let i = 0; i < r.length; i++) {
          const l = r[i];
          n.hasOnlyGoodArcs(l, s) && (r.splice(i, 1), i--, s.add(l), o = !0);
        }
      } while (o);
      return r.map(i => t.get(i));
    }
    containsActivationEvent(a) {
      return this._activationMap.has(a);
    }
    containsExtension(a) {
      return this._extensionsMap.has(a);
    }
    getExtensionDescriptionsForActivationEvent(a) {
      const n = this._activationMap.get(a);
      return n ? n.slice(0) : [];
    }
    getAllExtensionDescriptions() {
      return this._extensionsArr.slice(0);
    }
    getSnapshot() {
      return new ExtensionDescriptionRegistrySnapshot(this._versionId, this.getAllExtensionDescriptions());
    }
    getExtensionDescription(a) {
      const n = this._extensionsMap.get(a);
      return n || void 0;
    }
    getExtensionDescriptionByUUID(a) {
      for (const n of this._extensionsArr) if (n.uuid === a) return n;
    }
    getExtensionDescriptionByIdOrUUID(a, n) {
      return this.getExtensionDescription(a) ?? (n ? this.getExtensionDescriptionByUUID(n) : void 0);
    }
  },
  ExtensionDescriptionRegistrySnapshot = class {
    constructor(e, a) {
      this.versionId = e, this.extensions = a;
    }
  };
function extensionCmp(e, a) {
  const n = e.isBuiltin ? 0 : e.isUnderDevelopment ? 2 : 1,
    t = a.isBuiltin ? 0 : a.isUnderDevelopment ? 2 : 1;
  if (n !== t) return n - t;
  const s = posix.basename(e.extensionLocation.path),
    r = posix.basename(a.extensionLocation.path);
  return s < r ? -1 : s > r ? 1 : 0;
}
function removeExtensions(e, a) {
  const n = new ExtensionIdentifierSet(a);
  return e.filter(t => !n.has(t.identifier));
}
var _ExtensionActivationTimes = class {
  constructor(a, n, t, s) {
    this.startup = a, this.codeLoadingTime = n, this.activateCallTime = t, this.activateResolvedTime = s;
  }
};
_ExtensionActivationTimes.NONE = new _ExtensionActivationTimes(!1, -1, -1, -1);
var ExtensionActivationTimes = _ExtensionActivationTimes,
  ExtensionActivationTimesBuilder = class {
    constructor(e) {
      this._startup = e, this._codeLoadingStart = -1, this._codeLoadingStop = -1, this._activateCallStart = -1, this._activateCallStop = -1, this._activateResolveStart = -1, this._activateResolveStop = -1;
    }
    _delta(e, a) {
      return e === -1 || a === -1 ? -1 : a - e;
    }
    build() {
      return new ExtensionActivationTimes(this._startup, this._delta(this._codeLoadingStart, this._codeLoadingStop), this._delta(this._activateCallStart, this._activateCallStop), this._delta(this._activateResolveStart, this._activateResolveStop));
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
  ActivatedExtension = class {
    constructor(e, a, n, t, s, r) {
      this.activationFailed = e, this.activationFailedError = a, this.activationTimes = n, this.module = t, this.exports = s, this.disposable = r;
    }
  },
  EmptyExtension = class extends ActivatedExtension {
    constructor(e) {
      super(!1, null, e, {
        activate: void 0,
        deactivate: void 0
      }, void 0, Disposable.None);
    }
  },
  HostExtension = class extends ActivatedExtension {
    constructor() {
      super(!1, null, ExtensionActivationTimes.NONE, {
        activate: void 0,
        deactivate: void 0
      }, void 0, Disposable.None);
    }
  },
  FailedExtension = class extends ActivatedExtension {
    constructor(e) {
      super(!0, e, ExtensionActivationTimes.NONE, {
        activate: void 0,
        deactivate: void 0
      }, void 0, Disposable.None);
    }
  };
function isEagerActivationReason(e) {
  return e.startup || e.activationEvent === "*" || e.activationEvent.startsWith("workspaceContains:");
}
var ExtensionsActivator = class {
  constructor(e, a, n, t) {
    this._logService = t, this._registry = e, this._globalRegistry = a, this._host = n, this._operations = new ExtensionIdentifierMap(), this._alreadyActivatedEvents = Object.create(null);
  }
  dispose() {
    for (const [e, a] of this._operations) a.dispose();
  }
  async waitForActivatingExtensions() {
    const e = [];
    for (const [a, n] of this._operations) e.push(n.wait());
    await Promise.all(e);
  }
  async waitForActivatingEagerExtensions() {
    const e = [];
    for (const [a, n] of this._operations) isEagerActivationReason(n.reason) && e.push(n.wait());
    await Promise.all(e);
  }
  get activatingEagerExtensionsCount() {
    let e = 0;
    for (const [a, n] of this._operations) !n.value && isEagerActivationReason(n.reason) && e++;
    return e;
  }
  isActivated(e) {
    const a = this._operations.get(e);
    return !!(a && a.value);
  }
  getActivatedExtension(e) {
    const a = this._operations.get(e);
    if (!a || !a.value) throw new Error(`Extension '${e.value}' is not known or not activated`);
    return a.value;
  }
  async activateByEvent(e, a, n = () => {}) {
    if (this._alreadyActivatedEvents[e]) return;
    const t = this._registry.getExtensionDescriptionsForActivationEvent(e);
    n(`activateByEvent:${e}:activateExtensions:start:${t.length}`), await this._activateExtensions(t.map(s => ({
      id: s.identifier,
      reason: {
        startup: a,
        extensionId: s.identifier,
        activationEvent: e
      }
    })), n), n(`activateByEvent:${e}:activateExtensions:end`), this._alreadyActivatedEvents[e] = !0;
  }
  activateById(e, a) {
    const n = this._registry.getExtensionDescription(e);
    if (!n) throw new Error(`Extension '${e.value}' is not known`);
    return this._activateExtensions([{
      id: n.identifier,
      reason: a
    }]);
  }
  async _activateExtensions(e, a = () => {}) {
    const n = e.filter(t => !this.isActivated(t.id)).map(t => this._handleActivationRequest(t, a));
    await Promise.all(n.map(t => t.wait()));
  }
  _handleActivationRequest(e, a = () => {}) {
    if (a(`handleActivation:${e.id.value}:start`), this._operations.has(e.id)) return a(`handleActivation:${e.id.value}:cached`), this._operations.get(e.id);
    if (this._isHostExtension(e.id)) return a(`handleActivation:${e.id.value}:hostExtension`), this._createAndSaveOperation(e, null, [], null, a);
    const n = this._registry.getExtensionDescription(e.id);
    if (!n) {
      a(`handleActivation:${e.id.value}:error:unknown`);
      const r = new Error(`Cannot activate unknown extension '${e.id.value}'`),
        o = this._createAndSaveOperation(e, null, [], new FailedExtension(r));
      return this._host.onExtensionActivationError(e.id, r, new MissingExtensionDependency(e.id.value)), o;
    }
    const t = [],
      s = typeof n.extensionDependencies > "u" ? [] : n.extensionDependencies;
    a(`handleActivation:${e.id.value}:deps:count=${s.length}`);
    for (const r of s) {
      if (this._isResolvedExtension(r)) {
        a(`handleActivation:${e.id.value}:dep:${r}:resolved`);
        continue;
      }
      const o = this._operations.get(r);
      if (o) {
        t.push(o);
        continue;
      }
      if (this._isHostExtension(r)) {
        a(`handleActivation:${e.id.value}:dep:${r}:hostExtension`), t.push(this._handleActivationRequest({
          id: this._globalRegistry.getExtensionDescription(r).identifier,
          reason: e.reason
        }, a));
        continue;
      }
      const i = this._registry.getExtensionDescription(r);
      if (i) {
        if (!i.main && !i.browser) {
          a(`handleActivation:${e.id.value}:dep:${r}:descriptiveOnly`);
          continue;
        }
        a(`handleActivation:${e.id.value}:dep:${r}:needsActivation`), t.push(this._handleActivationRequest({
          id: i.identifier,
          reason: e.reason
        }, a));
        continue;
      }
      a(`handleActivation:${e.id.value}:dep:${r}:error:unknown`);
      const l = n.displayName || n.identifier.value,
        m = new Error(`Cannot activate the '${l}' extension because it depends on unknown extension '${r}'`),
        d = this._createAndSaveOperation(e, n.displayName, [], new FailedExtension(m), a);
      return this._host.onExtensionActivationError(n.identifier, m, new MissingExtensionDependency(r)), d;
    }
    return a(`handleActivation:${e.id.value}:creating:waitingFor=${t.length}`), this._createAndSaveOperation(e, n.displayName, t, null, a);
  }
  _createAndSaveOperation(e, a, n, t, s = () => {}) {
    const r = new ActivationOperation(e.id, a, e.reason, n, t, this._host, this._logService, s);
    return this._operations.set(e.id, r), r;
  }
  _isHostExtension(e) {
    return ExtensionDescriptionRegistry.isHostExtension(e, this._registry, this._globalRegistry);
  }
  _isResolvedExtension(e) {
    const a = this._globalRegistry.getExtensionDescription(e);
    return a ? !a.main && !a.browser : !1;
  }
};
ExtensionsActivator = __decorate([__param(3, ILogService)], ExtensionsActivator);
var ActivationOperation = class {
  constructor(e, a, n, t, s, r, o, i = () => {}) {
    this._id = e, this._displayName = a, this._reason = n, this._deps = t, this._value = s, this._host = r, this._logService = o, this._log = i, this._barrier = new Barrier(), this._isDisposed = !1, this._initialize();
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
          const a = this._deps[e];
          if (a.value && !a.value.activationFailed) {
            this._deps.splice(e, 1), e--;
            continue;
          }
          if (a.value && a.value.activationFailed) {
            const n = new Error(`Cannot activate the '${this.friendlyName}' extension because its dependency '${a.friendlyName}' failed to activate`);
            n.detail = a.value.activationFailedError, this._value = new FailedExtension(n), this._host.onExtensionActivationError(this._id, n, null);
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
      const a = new Error();
      if (e && e.name && (a.name = e.name), e && e.message ? a.message = `Activating extension '${this._id.value}' failed: ${e.message}.` : a.message = `Activating extension '${this._id.value}' failed: ${e}.`, e && e.stack && (a.stack = e.stack), this._value = new FailedExtension(a), this._isDisposed && isCancellationError(e)) return;
      this._host.onExtensionActivationError(this._id, a, null), this._logService.error(`Activating extension ${this._id.value} failed due to an error:`), this._logService.error(e);
    }
  }
};
ActivationOperation = __decorate([__param(6, ILogService)], ActivationOperation);
var ExtHostStorage = class {
    constructor(e, a) {
      this._logService = a, this._onDidChangeStorage = new Emitter(), this.onDidChangeStorage = this._onDidChangeStorage.event, this._proxy = e.getProxy(MainContext.MainThreadStorage);
    }
    registerExtensionStorageKeysToSync(e, a) {
      this._proxy.$registerExtensionStorageKeysToSync(e, a);
    }
    async initializeExtensionStorage(e, a, n) {
      const t = await this._proxy.$initializeExtensionStorage(e, a);
      let s;
      return t && (s = this.safeParseValue(e, a, t)), s || n;
    }
    setValue(e, a, n) {
      return this._proxy.$setValue(e, a, n);
    }
    $acceptValue(e, a, n) {
      const t = this.safeParseValue(e, a, n);
      t && this._onDidChangeStorage.fire({
        shared: e,
        key: a,
        value: t
      });
    }
    safeParseValue(e, a, n) {
      try {
        return JSON.parse(n);
      } catch (t) {
        this._logService.error(`[extHostStorage] unexpected error parsing storage contents (extensionId: ${a}, global: ${e}): ${t}`);
      }
    }
  },
  IExtHostStorage = createDecorator("IExtHostStorage"),
  ExtensionMemento = class {
    constructor(e, a, n) {
      this._deferredPromises = new Map(), this._id = e, this._shared = a, this._storage = n, this._init = this._storage.initializeExtensionStorage(this._shared, this._id, Object.create(null)).then(t => (this._value = t, this)), this._storageListener = this._storage.onDidChangeStorage(t => {
        t.shared === this._shared && t.key === this._id && (this._value = t.value);
      }), this._scheduler = new RunOnceScheduler(() => {
        const t = this._deferredPromises;
        this._deferredPromises = new Map(), (async () => {
          try {
            await this._storage.setValue(this._shared, this._id, this._value);
            for (const s of t.values()) s.complete();
          } catch (s) {
            for (const r of t.values()) r.error(s);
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
    get(e, a) {
      let n = this._value[e];
      return typeof n > "u" && (n = a), n;
    }
    update(e, a) {
      a !== null && typeof a == "object" ? this._value[e] = JSON.parse(JSON.stringify(a)) : this._value[e] = a;
      const n = this._deferredPromises.get(e);
      if (n !== void 0) return n.p;
      const t = new DeferredPromise();
      return this._deferredPromises.set(e, t), this._scheduler.isScheduled() || this._scheduler.schedule(), t.p;
    }
    dispose() {
      this._storageListener.dispose();
    }
  },
  ExtensionGlobalMemento = class extends ExtensionMemento {
    setKeysForSync(e) {
      this._storage.registerExtensionStorageKeysToSync({
        id: this._id,
        version: this._extension.version
      }, e);
    }
    constructor(e, a) {
      super(e.identifier.value, !0, a), this._extension = e;
    }
  },
  ExtHostConsumerFileSystem = class {
    constructor(e, a) {
      this._fileSystemProvider = new Map(), this._activatedSchemes = new Set(), this._pendingActivations = new Map(), this._writeQueue = new ResourceQueue(), this._proxy = e.getProxy(MainContext.MainThreadFileSystem);
      const n = this;
      this.value = Object.freeze({
        async stat(t) {
          try {
            let s;
            const r = n._fileSystemProvider.get(t.scheme);
            return r ? (await n._ensureActivation(t.scheme), s = await r.impl.stat(t)) : s = await n._proxy.$stat(t), {
              type: s.type,
              ctime: s.ctime,
              mtime: s.mtime,
              size: s.size,
              permissions: s.permissions === FilePermission.Readonly ? 1 : void 0
            };
          } catch (s) {
            ExtHostConsumerFileSystem._handleError(s);
          }
        },
        async readDirectory(t) {
          try {
            const s = n._fileSystemProvider.get(t.scheme);
            return s ? (await n._ensureActivation(t.scheme), (await s.impl.readDirectory(t)).slice()) : await n._proxy.$readdir(t);
          } catch (s) {
            return ExtHostConsumerFileSystem._handleError(s);
          }
        },
        async createDirectory(t) {
          try {
            const s = n._fileSystemProvider.get(t.scheme);
            return s && !s.isReadonly ? (await n._ensureActivation(t.scheme), await n.mkdirp(s.impl, s.extUri, t)) : await n._proxy.$mkdir(t);
          } catch (s) {
            return ExtHostConsumerFileSystem._handleError(s);
          }
        },
        async readFile(t) {
          try {
            const s = n._fileSystemProvider.get(t.scheme);
            return s ? (await n._ensureActivation(t.scheme), (await s.impl.readFile(t)).slice()) : (await n._proxy.$readFile(t)).buffer;
          } catch (s) {
            return ExtHostConsumerFileSystem._handleError(s);
          }
        },
        async writeFile(t, s) {
          try {
            const r = n._fileSystemProvider.get(t.scheme);
            return r && !r.isReadonly ? (await n._ensureActivation(t.scheme), await n.mkdirp(r.impl, r.extUri, r.extUri.dirname(t)), await n._writeQueue.queueFor(t, () => Promise.resolve(r.impl.writeFile(t, s, {
              create: !0,
              overwrite: !0
            })))) : await n._proxy.$writeFile(t, VSBuffer.wrap(s));
          } catch (r) {
            return ExtHostConsumerFileSystem._handleError(r);
          }
        },
        async delete(t, s) {
          try {
            const r = n._fileSystemProvider.get(t.scheme);
            return r && !r.isReadonly && !s?.useTrash ? (await n._ensureActivation(t.scheme), await r.impl.delete(t, {
              recursive: !1,
              ...s
            })) : await n._proxy.$delete(t, {
              recursive: !1,
              useTrash: !1,
              atomic: !1,
              ...s
            });
          } catch (r) {
            return ExtHostConsumerFileSystem._handleError(r);
          }
        },
        async rename(t, s, r) {
          try {
            return await n._proxy.$rename(t, s, {
              overwrite: !1,
              ...r
            });
          } catch (o) {
            return ExtHostConsumerFileSystem._handleError(o);
          }
        },
        async copy(t, s, r) {
          try {
            return await n._proxy.$copy(t, s, {
              overwrite: !1,
              ...r
            });
          } catch (o) {
            return ExtHostConsumerFileSystem._handleError(o);
          }
        },
        async realpath(t) {
          try {
            const s = await n._proxy.$realpath(t);
            return URI.revive(s);
          } catch (s) {
            return ExtHostConsumerFileSystem._handleError(s);
          }
        },
        isWritableFileSystem(t) {
          const s = a.getCapabilities(t);
          if (typeof s == "number") return !(s & FileSystemProviderCapabilities.Readonly);
        }
      });
    }
    _ensureActivation(e) {
      if (this._activatedSchemes.has(e)) return ExtHostConsumerFileSystem._alreadyActivated;
      let a = this._pendingActivations.get(e);
      return a || (a = this._proxy.$ensureActivation(e).then(() => {
        this._activatedSchemes.add(e), this._pendingActivations.delete(e);
      }, n => {
        throw this._pendingActivations.delete(e), n;
      }), this._pendingActivations.set(e, a)), a;
    }
    async mkdirp(e, a, n) {
      const t = [];
      for (; !a.isEqual(n, a.dirname(n));) try {
        if (((await e.stat(n)).type & FileType.Directory) === 0) throw FileSystemError.FileExists(`Unable to create folder '${n.scheme === Schemas.file ? n.fsPath : n.toString(!0)}' that already exists but is not a directory`);
        break;
      } catch (s) {
        if (toFileSystemProviderErrorCode(s) !== FileSystemProviderErrorCode.FileNotFound) throw s;
        t.push(a.basename(n)), n = a.dirname(n);
      }
      for (let s = t.length - 1; s >= 0; s--) {
        n = a.joinPath(n, t[s]);
        try {
          await e.createDirectory(n);
        } catch (r) {
          if (toFileSystemProviderErrorCode(r) !== FileSystemProviderErrorCode.FileExists) throw r;
        }
      }
    }
    static _handleError(e) {
      if (e instanceof FileSystemError) throw e;
      if (e instanceof FileSystemProviderError) switch (e.code) {
        case FileSystemProviderErrorCode.FileExists:
          throw FileSystemError.FileExists(e.message);
        case FileSystemProviderErrorCode.FileNotFound:
          throw FileSystemError.FileNotFound(e.message);
        case FileSystemProviderErrorCode.FileNotADirectory:
          throw FileSystemError.FileNotADirectory(e.message);
        case FileSystemProviderErrorCode.FileIsADirectory:
          throw FileSystemError.FileIsADirectory(e.message);
        case FileSystemProviderErrorCode.NoPermissions:
          throw FileSystemError.NoPermissions(e.message);
        case FileSystemProviderErrorCode.Unavailable:
          throw FileSystemError.Unavailable(e.message);
        default:
          throw new FileSystemError(e.message, e.name);
      }
      if (!(e instanceof Error)) throw new FileSystemError(String(e));
      if (e.name === "ENOPRO" || e.message.includes("ENOPRO")) throw FileSystemError.Unavailable(e.message);
      switch (e.name) {
        case FileSystemProviderErrorCode.FileExists:
          throw FileSystemError.FileExists(e.message);
        case FileSystemProviderErrorCode.FileNotFound:
          throw FileSystemError.FileNotFound(e.message);
        case FileSystemProviderErrorCode.FileNotADirectory:
          throw FileSystemError.FileNotADirectory(e.message);
        case FileSystemProviderErrorCode.FileIsADirectory:
          throw FileSystemError.FileIsADirectory(e.message);
        case FileSystemProviderErrorCode.NoPermissions:
          throw FileSystemError.NoPermissions(e.message);
        case FileSystemProviderErrorCode.Unavailable:
          throw FileSystemError.Unavailable(e.message);
        default:
          throw new FileSystemError(e.message, e.name);
      }
    }
    addFileSystemProvider(e, a, n) {
      return this._fileSystemProvider.set(e, {
        impl: a,
        extUri: n?.isCaseSensitive ? extUri : extUriIgnorePathCase,
        isReadonly: !!n?.isReadonly
      }), toDisposable(() => this._fileSystemProvider.delete(e));
    }
    getFileSystemProviderExtUri(e) {
      return this._fileSystemProvider.get(e)?.extUri ?? extUri;
    }
  };
ExtHostConsumerFileSystem._alreadyActivated = Promise.resolve(), ExtHostConsumerFileSystem = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostFileSystemInfo)], ExtHostConsumerFileSystem);
var IExtHostConsumerFileSystem = createDecorator("IExtHostConsumerFileSystem"),
  IExtensionStoragePaths = createDecorator("IExtensionStoragePaths"),
  ExtensionStoragePaths = class {
    constructor(e, a, n) {
      this._logService = a, this._extHostFileSystem = n, this._workspace = e.workspace ?? void 0, this._environment = e.environment, this.whenReady = this._getOrCreateWorkspaceStoragePath().then(t => this._value = t);
    }
    async _getWorkspaceStorageURI(e) {
      return URI.joinPath(this._environment.workspaceStorageHome, e);
    }
    async _getOrCreateWorkspaceStoragePath() {
      if (!this._workspace) return Promise.resolve(void 0);
      const e = this._workspace.id,
        a = await this._getWorkspaceStorageURI(e);
      try {
        return await this._extHostFileSystem.value.stat(a), this._logService.trace("[ExtHostStorage] storage dir already exists", a), a;
      } catch {}
      try {
        return this._logService.trace("[ExtHostStorage] creating dir and metadata-file", a), await this._extHostFileSystem.value.createDirectory(a), await this._extHostFileSystem.value.writeFile(URI.joinPath(a, "meta.json"), new TextEncoder().encode(JSON.stringify({
          id: this._workspace.id,
          configuration: URI.revive(this._workspace.configuration)?.toString(),
          name: this._workspace.name
        }, void 0, 2))), a;
      } catch (n) {
        this._logService.error("[ExtHostStorage]", n);
        return;
      }
    }
    workspaceValue(e) {
      if (this._value) return URI.joinPath(this._value, e.identifier.value);
    }
    globalValue(e) {
      return URI.joinPath(this._environment.globalStorageHome, e.identifier.value.toLowerCase());
    }
    onWillDeactivateAll() {}
  };
ExtensionStoragePaths = __decorate([__param(0, IExtHostInitDataService), __param(1, ILogService), __param(2, IExtHostConsumerFileSystem)], ExtensionStoragePaths);
var SIGN_SERVICE_ID = "signService",
  ISignService = createDecorator(SIGN_SERVICE_ID),
  ITunnelService = createDecorator("tunnelService"),
  ISharedTunnelsService = createDecorator("sharedTunnelsService"),
  TunnelProtocol = (e => (e.Http = "http", e.Https = "https", e))(TunnelProtocol || {}),
  TunnelPrivacyId = (e => (e.ConstantPrivate = "constantPrivate", e.Private = "private", e.Public = "public", e))(TunnelPrivacyId || {}),
  ProvidedOnAutoForward = (e => (e[e.Notify = 1] = "Notify", e[e.OpenBrowser = 2] = "OpenBrowser", e[e.OpenPreview = 3] = "OpenPreview", e[e.Silent = 4] = "Silent", e[e.Ignore = 5] = "Ignore", e[e.OpenBrowserOnce = 6] = "OpenBrowserOnce", e))(ProvidedOnAutoForward || {});
function extractLocalHostUriMetaDataForPortMapping(e) {
  if (e.scheme !== "http" && e.scheme !== "https") return;
  const a = /^(localhost|127\.0\.0\.1|0\.0\.0\.0):(\d+)$/.exec(e.authority);
  if (a) return {
    address: a[1],
    port: +a[2]
  };
}
var LOCALHOST_ADDRESSES = ["localhost", "127.0.0.1", "0:0:0:0:0:0:0:1", "::1"];
function isLocalhost(e) {
  return LOCALHOST_ADDRESSES.indexOf(e) >= 0;
}
var ALL_INTERFACES_ADDRESSES = ["0.0.0.0", "0:0:0:0:0:0:0:0", "::"];
function isAllInterfaces(e) {
  return ALL_INTERFACES_ADDRESSES.indexOf(e) >= 0;
}