var o9x = class {
    constructor(t, e, n) {
      this.donotCacheResourcesWithSchemes = t, this.fileService = n, this.cachedConfigurations = new Map(), this.cacheHome = e.cacheHome;
    }
    needsCaching(t) {
      return !this.donotCacheResourcesWithSchemes.includes(t.scheme);
    }
    read(t) {
      return this.getCachedConfiguration(t).read();
    }
    write(t, e) {
      return this.getCachedConfiguration(t).save(e);
    }
    remove(t) {
      return this.getCachedConfiguration(t).remove();
    }
    getCachedConfiguration({
      type: t,
      key: e
    }) {
      const n = `${t}:${e}`;
      let i = this.cachedConfigurations.get(n);
      return i || (i = new a9x({
        type: t,
        key: e
      }, this.cacheHome, this.fileService), this.cachedConfigurations.set(n, i)), i;
    }
  },
  a9x = class {
    constructor({
      type: t,
      key: e
    }, n, i) {
      this.fileService = i, this.cachedConfigurationFolderResource = js(n, "CachedConfigurations", t, e), this.cachedConfigurationFileResource = js(this.cachedConfigurationFolderResource, t === "workspaces" ? "workspace.json" : "configuration.json"), this.queue = new Rke();
    }
    async read() {
      try {
        return (await this.fileService.readFile(this.cachedConfigurationFileResource)).value.toString();
      } catch {
        return "";
      }
    }
    async save(t) {
      (await this.createCachedFolder()) && (await this.queue.queue(async () => {
        await this.fileService.writeFile(this.cachedConfigurationFileResource, Ar.fromString(t));
      }));
    }
    async remove() {
      try {
        await this.queue.queue(() => this.fileService.del(this.cachedConfigurationFolderResource, {
          recursive: !0,
          useTrash: !1
        }));
      } catch (t) {
        if (t.fileOperationResult !== 1) throw t;
      }
    }
    async createCachedFolder() {
      if (await this.fileService.exists(this.cachedConfigurationFolderResource)) return !0;
      try {
        return await this.fileService.createFolder(this.cachedConfigurationFolderResource), !0;
      } catch {
        return !1;
      }
    }
  };
au(), zp(), E(), zp(), Un(), fs(), Rr(), E();
var Zny,
  Wdu = class {
    constructor(t, e, n) {
      this.level = t, this.key = e, this.value = n, this.forward = [];
    }
  },
  Rer = void 0,
  l9x = class jGn {
    constructor(e, n = 2 ** 16) {
      this.comparator = e, this[Zny] = "SkipList", this._level = 0, this._size = 0, this._maxLevel = Math.max(1, Math.log2(n) | 0), this._header = new Wdu(this._maxLevel, Rer, Rer);
    }
    get size() {
      return this._size;
    }
    clear() {
      this._header = new Wdu(this._maxLevel, Rer, Rer), this._size = 0;
    }
    has(e) {
      return !!jGn._search(this, e, this.comparator);
    }
    get(e) {
      return jGn._search(this, e, this.comparator)?.value;
    }
    set(e, n) {
      return jGn._insert(this, e, n, this.comparator) && (this._size += 1), this;
    }
    delete(e) {
      const n = jGn._delete(this, e, this.comparator);
      return n && (this._size -= 1), n;
    }
    forEach(e, n) {
      let i = this._header.forward[0];
      for (; i;) e.call(n, i.value, i.key, this), i = i.forward[0];
    }
    [(Zny = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    *entries() {
      let e = this._header.forward[0];
      for (; e;) yield [e.key, e.value], e = e.forward[0];
    }
    *keys() {
      let e = this._header.forward[0];
      for (; e;) yield e.key, e = e.forward[0];
    }
    *values() {
      let e = this._header.forward[0];
      for (; e;) yield e.value, e = e.forward[0];
    }
    toString() {
      let e = "[SkipList]:",
        n = this._header.forward[0];
      for (; n;) e += `node(${n.key}, ${n.value}, lvl:${n.level})`, n = n.forward[0];
      return e;
    }
    static _search(e, n, i) {
      let r = e._header;
      for (let s = e._level - 1; s >= 0; s--) for (; r.forward[s] && i(r.forward[s].key, n) < 0;) r = r.forward[s];
      if (r = r.forward[0], r && i(r.key, n) === 0) return r;
    }
    static _insert(e, n, i, r) {
      const s = [];
      let o = e._header;
      for (let a = e._level - 1; a >= 0; a--) {
        for (; o.forward[a] && r(o.forward[a].key, n) < 0;) o = o.forward[a];
        s[a] = o;
      }
      if (o = o.forward[0], o && r(o.key, n) === 0) return o.value = i, !1;
      {
        const a = jGn._randomLevel(e);
        if (a > e._level) {
          for (let l = e._level; l < a; l++) s[l] = e._header;
          e._level = a;
        }
        o = new Wdu(a, n, i);
        for (let l = 0; l < a; l++) o.forward[l] = s[l].forward[l], s[l].forward[l] = o;
        return !0;
      }
    }
    static _randomLevel(e, n = .5) {
      let i = 1;
      for (; Math.random() < n && i < e._maxLevel;) i += 1;
      return i;
    }
    static _delete(e, n, i) {
      const r = [];
      let s = e._header;
      for (let o = e._level - 1; o >= 0; o--) {
        for (; s.forward[o] && i(s.forward[o].key, n) < 0;) s = s.forward[o];
        r[o] = s;
      }
      if (s = s.forward[0], !s || i(s.key, n) !== 0) return !1;
      for (let o = 0; o < e._level && r[o].forward[o] === s; o++) r[o].forward[o] = s.forward[o];
      for (; e._level > 0 && e._header.forward[e._level - 1] === Rer;) e._level -= 1;
      return !0;
    }
  };
qt(), Ve();
var Jny = class _bu {
  constructor(e) {
    this.uri = e, this.time = _bu._clock++;
  }
  touch() {
    return this.time = _bu._clock++, this;
  }
};
Jny._clock = 0;
var eiy = Jny,
  Nio = class {
    constructor(t) {
      this._fileService = t, this._dispooables = new Pt(), this._limit = 2 ** 16, this._comparisonKeys = new WeakMap();
      const e = new Map(),
        n = i => {
          let r = e.get(i.scheme);
          return r === void 0 && (r = t.hasProvider(i) && !this._fileService.hasCapability(i, 1024), e.set(i.scheme, r)), r;
        };
      this._dispooables.add(sn.any(t.onDidChangeFileSystemProviderRegistrations, t.onDidChangeFileSystemProviderCapabilities)(i => {
        e.delete(i.scheme), this._comparisonKeys = new WeakMap();
      })), this.extUri = new Eei(n), this._canonicalUris = new l9x((i, r) => {
        if (i === r) return 0;
        const s = this._getComparisonKey(i),
          o = this._getComparisonKey(r);
        return s < o ? -1 : s > o ? 1 : 0;
      }, this._limit);
    }
    _getComparisonKey(t) {
      let e = this._comparisonKeys.get(t);
      return e === void 0 && (e = this.extUri.getComparisonKey(t, !0), this._comparisonKeys.set(t, e)), e;
    }
    dispose() {
      this._dispooables.dispose(), this._canonicalUris.clear();
    }
    asCanonicalUri(t) {
      this._fileService.hasProvider(t) && (t = sbt(t));
      const e = this._canonicalUris.get(t);
      return e ? e.touch().uri.with({
        fragment: t.fragment
      }) : (this._canonicalUris.set(t, new eiy(t)), this._checkTrim(), t);
    }
    _checkTrim() {
      if (this._canonicalUris.size < this._limit) return;
      const t = [...this._canonicalUris.entries()].sort((n, i) => n[1].time < i[1].time ? 1 : n[1].time > i[1].time ? -1 : 0);
      eiy._clock = 0, this._canonicalUris.clear();
      const e = this._limit * .5;
      for (let n = 0; n < e; n++) this._canonicalUris.set(t[n][0], t[n][1].touch());
    }
  };
Nio = Ae([F(0, Vr)], Nio), Cn(rh, Nio, 1), E(), Ve(), qt(), Ri(), jD(), kt();
var tiy = Qn("nativeKeyboardLayoutService"),
  Gdu = class extends at {
    constructor(t) {
      super(), this._onDidChangeKeyboardLayout = this._register(new Ze()), this.onDidChangeKeyboardLayout = this._onDidChangeKeyboardLayout.event, this._keyboardLayoutService = EP.toService(t.getChannel("keyboardLayout")), this._initPromise = null, this._keyboardMapping = null, this._keyboardLayoutInfo = null, this._register(this._keyboardLayoutService.onDidChangeKeyboardLayout(async ({
        keyboardLayoutInfo: e,
        keyboardMapping: n
      }) => {
        await this.initialize(), !c9x(this._keyboardMapping, n) && (this._keyboardMapping = n, this._keyboardLayoutInfo = e, this._onDidChangeKeyboardLayout.fire());
      }));
    }
    initialize() {
      return this._initPromise || (this._initPromise = this._doInitialize()), this._initPromise;
    }
    async _doInitialize() {
      const t = await this._keyboardLayoutService.getKeyboardLayoutData(),
        {
          keyboardLayoutInfo: e,
          keyboardMapping: n
        } = t;
      this._keyboardMapping = n, this._keyboardLayoutInfo = e;
    }
    getRawKeyboardMapping() {
      return this._keyboardMapping;
    }
    getCurrentKeyboardLayout() {
      return this._keyboardLayoutInfo;
    }
  };
Gdu = Ae([F(0, XF)], Gdu);
function c9x(t, e) {
  return Hf === Ju.Windows ? vKE(t, e) : bKE(t, e);
}
E(), Ve(), E(), za(), qt(), jD(), E();
var u9x = class {
    constructor(t, e) {
      this.sender = t, this.onMessage = e;
    }
    send(t) {
      try {
        this.sender.send("vscode:message", t.buffer);
      } catch {}
    }
    disconnect() {
      this.sender.send("vscode:disconnect", null);
    }
  },
  d9x = class Igy extends yrs {
    static createProtocol() {
      const e = sn.fromNodeEventEmitter(Cm, "vscode:message", (n, i) => Ar.wrap(i));
      return Cm.send("vscode:hello"), new u9x(Cm, e);
    }
    constructor(e) {
      const n = Igy.createProtocol();
      super(n, e), this.protocol = n;
    }
    dispose() {
      this.protocol.disconnect(), super.dispose();
    }
  },
  h9x = class extends at {
    constructor(t) {
      super(), this.mainProcessConnection = this._register(new d9x(kXs(t)));
    }
    getChannel(t) {
      return this.mainProcessConnection.getChannel(t);
    }
    registerChannel(t, e) {
      this.mainProcessConnection.registerChannel(t, e);
    }
    sendRawMessage(t, e) {
      Cm.invoke(t);
    }
  };
jD(), E(), Xi(), Ve(), E(), Ve(), Xi();
var qdu = class extends at {
  get vscodeService() {
    return this;
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  constructor(t, e = []) {
    super(), this.logger = new fgd([t, ...e]), t.isDisposed || this._register(t.onDidChangeLogLevel(n => this.setLevel(n)));
  }
  get onDidChangeLogLevel() {
    return this.logger.onDidChangeLogLevel;
  }
  setLevel(t) {
    this.logger.setLevel(t);
  }
  getLevel() {
    return this.logger.getLevel();
  }
  trace(t, ...e) {
    this.logger.trace(t, ...e);
  }
  debug(t, ...e) {
    this.logger.debug(t, ...e);
  }
  info(t, ...e) {
    this.logger.info(t, ...e);
  }
  warn(t, ...e) {
    this.logger.warn(t, ...e);
  }
  error(t, ...e) {
    this.logger.error(t, ...e);
  }
  flush() {
    this.logger.flush();
  }
};
E(), lve(), g_();
var p9x = class {
    constructor(t) {
      this.baseLogger = t, this.onDidChangeLogLevel = this.baseLogger.onDidChangeLogLevel;
    }
    get isDisposed() {
      return this.baseLogger.isDisposed;
    }
    getLevel() {
      return this.baseLogger.getLevel();
    }
    setLevel(t) {
      this.baseLogger.setLevel(t);
    }
    trace(t, ...e) {
      this.baseLogger.trace(t, ...e);
    }
    debug(t, ...e) {
      this.baseLogger.debug(t, ...e);
    }
    info(t, ...e) {
      this.baseLogger.info(t, ...e);
    }
    warn(t, ...e) {
      this.baseLogger.warn(t, ...e);
    }
    error(t, ...e) {
      if (this.baseLogger.error(t, ...e), !(rR().enabled && Math.random() >= rR().loggerSampleRate)) {
        if (t instanceof Error) {
          M3(t);
          return;
        }
        for (const n of e) if (n instanceof Error) {
          M3(n);
          return;
        }
      }
    }
    flush() {
      this.baseLogger.flush();
    }
    dispose() {
      this.baseLogger.dispose();
    }
  },
  m9x = class extends qdu {
    constructor(t, e) {
      const n = new Pt(),
        i = t.createLogger(e.logFile, {
          id: NKs,
          name: usn.name,
          group: usn
        }),
        r = n.add(new p9x(i));
      let s;
      e.isExtensionDevelopment && e.extensionTestsLocationURI ? s = t.createConsoleMainLogger() : s = new pgd(r.getLevel()), super(r, [s]), this._register(n);
    }
  };
S3i(), qx(), sp(), Ri(), Yi(), E(), Lt(), Ri(), E(), Xn(), bi(), qt(), JR(), Ve(), Gl(), Xi();
var f9x = class extends at {
  constructor(t, e) {
    super(), this.logService = t, this.options = e, this._onDidChangeFile = this._register(new Ze()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidWatchError = this._register(new Ze()), this.onDidWatchError = this._onDidWatchError.event, this.universalWatchRequests = new Set(), this.universalWatchRequestDelayer = this._register(new lW(this.getRefreshWatchersDelay(this.universalWatchRequests.size))), this.nonRecursiveWatchRequests = new Set(), this.nonRecursiveWatchRequestDelayer = this._register(new lW(this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)));
  }
  watch(t, e) {
    return e.recursive || this.options?.watcher?.forceUniversal ? this.watchUniversal(t, e) : this.watchNonRecursive(t, e);
  }
  getRefreshWatchersDelay(t) {
    return t > 200 ? 500 : 0;
  }
  watchUniversal(t, e) {
    const n = this.toWatchRequest(t, e);
    return this.universalWatchRequests.add(n), this.refreshUniversalWatchers(), On(() => {
      this.universalWatchRequests.delete(n), this.refreshUniversalWatchers();
    });
  }
  toWatchRequest(t, e) {
    const n = {
      path: this.toWatchPath(t),
      excludes: e.excludes,
      includes: e.includes,
      recursive: e.recursive,
      filter: e.filter,
      correlationId: e.correlationId
    };
    if (e9x(n)) {
      const i = this.options?.watcher?.recursive?.usePolling;
      i === !0 ? n.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3 : Array.isArray(i) && i.includes(n.path) && (n.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3);
    }
    return n;
  }
  refreshUniversalWatchers() {
    this.universalWatchRequestDelayer.trigger(() => this.doRefreshUniversalWatchers(), this.getRefreshWatchersDelay(this.universalWatchRequests.size)).catch(t => Sr(t));
  }
  doRefreshUniversalWatchers() {
    return this.universalWatcher || (this.universalWatcher = this._register(this.createUniversalWatcher(t => this._onDidChangeFile.fire(Hdu(t)), t => this.onWatcherLogMessage(t), this.logService.getLevel() === af.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.universalWatcher?.setVerboseLogging(this.logService.getLevel() === af.Trace);
    }))), this.universalWatcher.watch(Array.from(this.universalWatchRequests));
  }
  watchNonRecursive(t, e) {
    const n = {
      path: this.toWatchPath(t),
      excludes: e.excludes,
      includes: e.includes,
      recursive: !1,
      filter: e.filter,
      correlationId: e.correlationId
    };
    return this.nonRecursiveWatchRequests.add(n), this.refreshNonRecursiveWatchers(), On(() => {
      this.nonRecursiveWatchRequests.delete(n), this.refreshNonRecursiveWatchers();
    });
  }
  refreshNonRecursiveWatchers() {
    this.nonRecursiveWatchRequestDelayer.trigger(() => this.doRefreshNonRecursiveWatchers(), this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)).catch(t => Sr(t));
  }
  doRefreshNonRecursiveWatchers() {
    return this.nonRecursiveWatcher || (this.nonRecursiveWatcher = this._register(this.createNonRecursiveWatcher(t => this._onDidChangeFile.fire(Hdu(t)), t => this.onWatcherLogMessage(t), this.logService.getLevel() === af.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.nonRecursiveWatcher?.setVerboseLogging(this.logService.getLevel() === af.Trace);
    }))), this.nonRecursiveWatcher.watch(Array.from(this.nonRecursiveWatchRequests));
  }
  onWatcherLogMessage(t) {
    t.type === "error" && this._onDidWatchError.fire(t.message), this.logWatcherMessage(t);
  }
  logWatcherMessage(t) {
    this.logService[t.type](t.message);
  }
  toFilePath(t) {
    return qN(t.fsPath);
  }
  toWatchPath(t) {
    const e = this.toFilePath(t);
    return hyr(e);
  }
};
E(), jD();
var g9x = class extends n9x {
  constructor(t, e, n, i) {
    super(t, e, n), this.utilityProcessWorkerWorkbenchService = i, this.init();
  }
  createWatcher(t) {
    return EP.toService(vrs((async () => {
      const n = await this.utilityProcessWorkerWorkbenchService.createWorker({
        moduleId: "vs/platform/files/node/watcher/watcherMain",
        type: "fileWatcher"
      });
      if (t.isDisposed) return n.dispose(), n.client.getChannel("watcher");
      const {
        client: i,
        onDidTerminate: r
      } = t.add(n);
      return r.then(({
        reason: s
      }) => {
        t.isDisposed || (s?.code === 0 ? this.trace(`terminated by itself with code ${s.code}, signal: ${s.signal}`) : this.onError(`terminated by itself unexpectedly with code ${s?.code}, signal: ${s?.signal} (ETERM)`));
      }), i.getChannel("watcher");
    })()));
  }
};
Ve();
var v9x = class extends f9x {
  constructor(t, e, n, i, r) {
    super(n, {
      watcher: {
        forceUniversal: !0
      }
    }), this.utilityProcessWorkerWorkbenchService = e, this.loggerService = i, this.disableRecursiveWatches = r, this._watcherLogService = void 0, this.provider = this._register(new Qny(t.getChannel(i9x), {
      pathCaseSensitive: n_,
      trash: !0
    })), this.registerListeners();
  }
  registerListeners() {
    this._register(this.provider.onDidChangeFile(t => this._onDidChangeFile.fire(t))), this._register(this.provider.onDidWatchError(t => this._onDidWatchError.fire(t)));
  }
  get onDidChangeCapabilities() {
    return this.provider.onDidChangeCapabilities;
  }
  get capabilities() {
    return this.provider.capabilities;
  }
  stat(t) {
    return this.provider.stat(t);
  }
  readdir(t) {
    return this.provider.readdir(t);
  }
  readdirWithMetadata(t) {
    return this.provider.readdirWithMetadata(t);
  }
  realpath(t) {
    return this.provider.realpath(t);
  }
  readFile(t, e) {
    return this.provider.readFile(t, e);
  }
  readFileStream(t, e, n) {
    return this.provider.readFileStream(t, e, n);
  }
  writeFile(t, e, n) {
    return this.provider.writeFile(t, e, n);
  }
  open(t, e) {
    return this.provider.open(t, e);
  }
  close(t) {
    return this.provider.close(t);
  }
  read(t, e, n, i, r) {
    return this.provider.read(t, e, n, i, r);
  }
  write(t, e, n, i, r) {
    return this.provider.write(t, e, n, i, r);
  }
  mkdir(t) {
    return this.provider.mkdir(t);
  }
  delete(t, e) {
    return this.provider.delete(t, e);
  }
  rename(t, e, n) {
    return this.provider.rename(t, e, n);
  }
  copy(t, e, n) {
    return this.provider.copy(t, e, n);
  }
  cloneFile(t, e) {
    return this.provider.cloneFile(t, e);
  }
  watch(t, e) {
    return e.recursive ? this.disableRecursiveWatches ? (this.logService.trace(`[DiskFileSystemProvider] recursive watches are disabled in this workbench, ignoring: ${t.toString(!0)}`), at.None) : super.watch(t, e) : this.provider.watch(t, e);
  }
  createUniversalWatcher(t, e, n) {
    return new g9x(i => t(i), i => e(i), n, this.utilityProcessWorkerWorkbenchService);
  }
  createNonRecursiveWatcher() {
    throw new Error("Method not implemented in sandbox.");
  }
  get watcherLogService() {
    return this._watcherLogService || (this._watcherLogService = new qdu(this.loggerService.createLogger("fileWatcher", {
      name: D(12822, null)
    }))), this._watcherLogService;
  }
  logWatcherMessage(t) {
    this.watcherLogService[t.type](t.message), t.type !== "trace" && t.type !== "debug" && super.logWatcherMessage(t);
  }
};
E(), qt(), Ve(), fs(), cve(), hu();
var _9x = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.fileSystemScheme = t, this.fileSystemProvider = e, this.userDataScheme = n, this.userDataProfilesService = i, this.uriIdentityService = r, this.logService = s, this.capabilities = B3o(this.fileSystemProvider) ? this.fileSystemProvider.capabilities : this.fileSystemProvider.capabilities & -262145, this.onDidChangeCapabilities = this.fileSystemProvider.onDidChangeCapabilities, this._onDidChangeFile = this._register(new Ze()), this.onDidChangeFile = this._onDidChangeFile.event, this.watchResources = dz.forUris(() => !(this.capabilities & 1024)), this.atomicReadWriteResources = new lZ(o => this.uriIdentityService.extUri.getComparisonKey(this.toFileSystemResource(o))), this.updateAtomicReadWritesResources(), this._register(i.onDidChangeProfiles(() => this.updateAtomicReadWritesResources())), this._register(this.fileSystemProvider.onDidChangeFile(o => this.handleFileChanges(o)));
  }
  updateAtomicReadWritesResources() {
    this.atomicReadWriteResources.clear();
    for (const t of this.userDataProfilesService.profiles) this.atomicReadWriteResources.add(t.settingsResource), this.atomicReadWriteResources.add(t.keybindingsResource), this.atomicReadWriteResources.add(t.tasksResource), this.atomicReadWriteResources.add(t.extensionsResource);
  }
  open(t, e) {
    return this.fileSystemProvider.open(this.toFileSystemResource(t), e);
  }
  close(t) {
    return this.fileSystemProvider.close(t);
  }
  read(t, e, n, i, r) {
    return this.fileSystemProvider.read(t, e, n, i, r);
  }
  write(t, e, n, i, r) {
    return this.fileSystemProvider.write(t, e, n, i, r);
  }
  watch(t, e) {
    this.watchResources.set(t, t);
    const n = this.fileSystemProvider.watch(this.toFileSystemResource(t), e);
    return On(() => {
      this.watchResources.delete(t), n.dispose();
    });
  }
  stat(t) {
    return this.fileSystemProvider.stat(this.toFileSystemResource(t));
  }
  mkdir(t) {
    return this.fileSystemProvider.mkdir(this.toFileSystemResource(t));
  }
  rename(t, e, n) {
    return this.fileSystemProvider.rename(this.toFileSystemResource(t), this.toFileSystemResource(e), n);
  }
  readFile(t, e) {
    return this.fileSystemProvider.readFile(this.toFileSystemResource(t), e);
  }
  readFileStream(t, e, n) {
    return this.fileSystemProvider.readFileStream(this.toFileSystemResource(t), e, n);
  }
  readdir(t) {
    return this.fileSystemProvider.readdir(this.toFileSystemResource(t));
  }
  readdirWithMetadata(t) {
    if (B3o(this.fileSystemProvider)) return this.fileSystemProvider.readdirWithMetadata(this.toFileSystemResource(t));
    throw new Error("readdirWithMetadata not supported");
  }
  enforceAtomicReadFile(t) {
    return this.atomicReadWriteResources.has(t);
  }
  writeFile(t, e, n) {
    return this.fileSystemProvider.writeFile(this.toFileSystemResource(t), e, n);
  }
  enforceAtomicWriteFile(t) {
    return this.atomicReadWriteResources.has(t) ? {
      postfix: ".vsctmp"
    } : !1;
  }
  delete(t, e) {
    return this.fileSystemProvider.delete(this.toFileSystemResource(t), e);
  }
  copy(t, e, n) {
    if (U3o(this.fileSystemProvider)) return this.fileSystemProvider.copy(this.toFileSystemResource(t), this.toFileSystemResource(e), n);
    throw new Error("copy not supported");
  }
  cloneFile(t, e) {
    if (o_d(this.fileSystemProvider)) return this.fileSystemProvider.cloneFile(this.toFileSystemResource(t), this.toFileSystemResource(e));
    throw new Error("clone not supported");
  }
  handleFileChanges(t) {
    const e = [];
    for (const n of t) {
      if (n.resource.scheme !== this.fileSystemScheme) continue;
      const i = this.toUserDataResource(n.resource);
      this.watchResources.findSubstr(i) && e.push({
        resource: i,
        type: n.type,
        cId: n.cId
      });
    }
    e.length && (this.logService.debug("User data changed"), this._onDidChangeFile.fire(e));
  }
  toFileSystemResource(t) {
    return t.with({
      scheme: this.fileSystemScheme
    });
  }
  toUserDataResource(t) {
    return t.with({
      scheme: this.userDataScheme
    });
  }
};
s2(), E(), qt(), Ve();
var b9x = class extends Ycu {
  constructor(t, e) {
    super(), this.channel = e;
    for (const n in t) {
      const {
        definition: i,
        value: r
      } = t[n];
      this.policyDefinitions[n] = i, r !== void 0 && this.policies.set(n, r);
    }
    this._register(this.channel.listen("onDidChange")(n => {
      for (const i in n) {
        const r = n[i];
        r === null ? this.policies.delete(i) : this.policies.set(i, r);
      }
      this._onDidChange.fire(Object.keys(n));
    }));
  }
  async _updatePolicyDefinitions(t) {
    const e = await this.channel.call("updatePolicyDefinitions", t);
    for (const n in e) this.policies.set(n, e[n]);
  }
};
E(), Xn(), qt(), Ve(), sp();
var y9x = class extends at {
  constructor(t) {
    super(), this._onDidChangeCurrentProfile = this._register(new Ze()), this.onDidChangeCurrentProfile = this._onDidChangeCurrentProfile.event, this._currentProfile = t;
  }
  get currentProfile() {
    return this._currentProfile;
  }
  async updateCurrentProfile(t) {
    if (Jh(this._currentProfile, t)) return;
    const e = this._currentProfile;
    this._currentProfile = t;
    const n = [];
    this._onDidChangeCurrentProfile.fire({
      previous: e,
      profile: t,
      join(i) {
        n.push(i);
      }
    }), await x_.settled(n);
  }
};
Rw(), E(), qn(), Xn(), za(), qt(), Ve(), Trs(), AM(), Ns();
var S9x = class extends at {
    constructor(t, e) {
      super(), this._onData = this._register(new Ze()), this.onData = this._onData.event, this._onOpen = this._register(new Ze()), this.onOpen = this._onOpen.event, this._onClose = this._register(new Ze()), this.onClose = this._onClose.event, this._onError = this._register(new Ze()), this.onError = this._onError.event, this._debugLabel = e, this._socket = new WebSocket(t), this._socket.binaryType = "arraybuffer", this.traceSocketEvent("created", {
        type: "BrowserWebSocket",
        url: t
      }), this._isClosed = !1, this._socketMessageListener = a => {
        const l = a.data;
        this.traceSocketEvent("read", l), this._onData.fire(l);
      }, this._socket.addEventListener("message", this._socketMessageListener), this._register(si(this._socket, "open", a => {
        this.traceSocketEvent("open"), this._onOpen.fire();
      }));
      let n = null;
      const i = () => {
          const a = n;
          n = null, this._onError.fire(a);
        },
        r = this._register(new Wu(i, 0)),
        s = a => {
          r.cancel(), n = a, r.schedule();
        },
        o = a => {
          r.cancel(), n = a, i();
        };
      this._register(si(this._socket, "close", a => {
        this.traceSocketEvent("close", {
          code: a.code,
          reason: a.reason,
          wasClean: a.wasClean
        }), this._isClosed = !0, n && (navigator.onLine ? a.wasClean ? (r.cancel(), i()) : o(new B4(a.reason || `WebSocket close with status code ${a.code}`, ICe.TemporarilyNotAvailable, a)) : o(new B4("Browser is offline", ICe.TemporarilyNotAvailable, a))), this._onClose.fire({
          code: a.code,
          reason: a.reason,
          wasClean: a.wasClean,
          event: a
        });
      })), this._register(si(this._socket, "error", a => {
        this.traceSocketEvent("error", {
          message: a?.message
        }), s(a);
      }));
    }
    traceSocketEvent(t, e) {
      vEi.traceSocketEvent(this._socket, this._debugLabel, t, e);
    }
    send(t) {
      this._isClosed || (this.traceSocketEvent("write", t), this._socket.send(t));
    }
    close() {
      this._isClosed = !0, this.traceSocketEvent("close"), this._socket.close(), this._socket.removeEventListener("message", this._socketMessageListener), this.dispose();
    }
  },
  k9x = new class {
    create(t, e) {
      return new S9x(t, e);
    }
  }(),
  w9x = class {
    traceSocketEvent(t, e) {
      typeof this.socket.traceSocketEvent == "function" ? this.socket.traceSocketEvent(t, e) : vEi.traceSocketEvent(this.socket, this.debugLabel, t, e);
    }
    constructor(t, e) {
      this.socket = t, this.debugLabel = e;
    }
    dispose() {
      this.socket.close();
    }
    onData(t) {
      return this.socket.onData(e => t(Ar.wrap(new Uint8Array(e))));
    }
    onClose(t) {
      const e = n => {
        t(typeof n > "u" ? n : {
          type: 1,
          code: n.code,
          reason: n.reason,
          wasClean: n.wasClean,
          event: n.event
        });
      };
      return this.socket.onClose(e);
    }
    onEnd(t) {
      return at.None;
    }
    write(t) {
      this.socket.send(t.buffer);
    }
    end() {
      this.socket.close();
    }
    drain() {
      return Promise.resolve();
    }
  },
  C9x = class {
    constructor(t) {
      this._webSocketFactory = t || k9x;
    }
    supports(t) {
      return !0;
    }
    connect({
      host: t,
      port: e
    }, n, i, r) {
      return new Promise((s, o) => {
        const a = /^https:/.test(Ut.location.href) ? "wss" : "ws",
          l = this._webSocketFactory.create(`${a}://${/:/.test(t) && !/\[/.test(t) ? `[${t}]` : t}:${e}${n}?${i}&skipWebSocketFrames=false`, r),
          c = new Pt();
        l.onError(o, void 0, c), l.onOpen(() => {
          c.dispose(), s(new w9x(l, r));
        }, void 0, c);
      });
    }
  };
Bxn(), E(), za(), Ve(), tB(), Yi(), Sn(), fs(), E();
var T9x = "request",
  niy = "remoteResourceHandler",
  E9x = {
    listen(t, e) {
      throw new Error(`Event not found: ${e}`);
    },
    call(t, e) {
      return Promise.reject(new Error(`Remote resource loader is disposed (command: ${e})`));
    }
  },
  UWn = class extends at {
    constructor(t, e, n) {
      super(), this.windowId = t, this.mainProcessService = e, this.fileService = n, this.channel = {
        listen(i, r) {
          throw new Error(`Event not found: ${r}`);
        },
        call: (i, r, s) => {
          switch (r) {
            case T9x:
              return this.doRequest(st.revive(s[0]));
          }
          throw new Error(`Call not found: ${r}`);
        }
      }, UWn.registrationStack.push(this), this.mainProcessService.registerChannel(niy, this.channel);
    }
    dispose() {
      const t = UWn.registrationStack,
        e = t.indexOf(this);
      if (e !== -1) {
        const n = e === t.length - 1;
        if (t.splice(e, 1), n) {
          const i = t[t.length - 1];
          this.mainProcessService.registerChannel(niy, i ? i.channel : E9x);
        }
      }
      super.dispose();
    }
    async doRequest(t) {
      let e;
      try {
        const i = new URLSearchParams(t.query),
          r = t.with({
            scheme: i.get("scheme"),
            authority: i.get("authority"),
            query: ""
          });
        e = await this.fileService.readFile(r);
      } catch (i) {
        const r = e2(Ar.fromString(i.message));
        return i instanceof vA && i.fileOperationResult === 1 ? {
          statusCode: 404,
          body: r
        } : {
          statusCode: 500,
          body: r
        };
      }
      const n = t.path && Ec1(t.path);
      return {
        statusCode: 200,
        body: e2(e.value),
        mimeType: n
      };
    }
    getResourceUriProvider() {
      const t = this.windowId;
      return e => e.with({
        scheme: Mt.vscodeManagedRemoteResource,
        authority: `window:${t}`,
        query: new URLSearchParams({
          authority: e.authority,
          scheme: e.scheme
        }).toString()
      });
    }
  };
UWn.registrationStack = [], UWn = Ae([F(1, XF), F(2, Vr)], UWn), Ns(), E(), kt(), qt(), Ve(), Xn();
var zdu = Qn("defaultAccountService"),
  I9x = class extends at {
    constructor() {
      super(), this._defaultAccount = void 0, this.initBarrier = new b8(), this._onDidChangeDefaultAccount = this._register(new Ze()), this.onDidChangeDefaultAccount = this._onDidChangeDefaultAccount.event, this.setDefaultAccount(null);
    }
    get defaultAccount() {
      return this._defaultAccount ?? null;
    }
    async getDefaultAccount() {
      return await this.initBarrier.wait(), this.defaultAccount;
    }
    setDefaultAccount(t) {
      const e = this._defaultAccount;
      this._defaultAccount = t, e !== this._defaultAccount && this._onDidChangeDefaultAccount.fire(this._defaultAccount), this.initBarrier.open();
    }
  };
E(), Xi();
var Vdu = class extends Ycu {
  constructor(t, e) {
    super(), this.logService = t, this.defaultAccountService = e, this.chatPreviewFeaturesEnabled = !0, this.defaultAccountService.getDefaultAccount().then(n => {
      this._update(n?.chat_preview_features_enabled ?? !0), this._register(this.defaultAccountService.onDidChangeDefaultAccount(i => this._update(i?.chat_preview_features_enabled ?? !0)));
    });
  }
  _update(t) {
    const e = t === void 0 || t;
    this.chatPreviewFeaturesEnabled !== e && (this.chatPreviewFeaturesEnabled = e, this._updatePolicyDefinitions(this.policyDefinitions));
  }
  async _updatePolicyDefinitions(t) {
    this.logService.trace(`AccountPolicyService#_updatePolicyDefinitions: Got ${Object.keys(t).length} policy definitions`);
    const e = [];
    for (const n in t) {
      const i = t[n];
      if (i.previewFeature) {
        if (this.chatPreviewFeaturesEnabled) {
          this.policies.delete(n), e.push(n);
          continue;
        }
        const r = i.defaultValue,
          s = r === void 0 ? !1 : r;
        if (this.policies.get(n) === s) continue;
        this.policies.set(n, s), e.push(n);
      }
    }
    e.length && this._onDidChange.fire(e);
  }
};
Vdu = Ae([F(0, Ni), F(1, zdu)], Vdu), E(), PT(), qt(), Xi();
var Kdu = class extends Ycu {
  constructor(t, e) {
    super(), this.policyServices = t, this.logService = e, this.updatePolicies(), this._register(sn.any(...this.policyServices.map(n => n.onDidChange))(n => {
      this.updatePolicies(), this._onDidChange.fire(n);
    }));
  }
  async updatePolicyDefinitions(t) {
    return await this._updatePolicyDefinitions(t), ip.reduce(this.policies.entries(), (e, [n, i]) => ({
      ...e,
      [n]: i
    }), {});
  }
  async _updatePolicyDefinitions(t) {
    await Promise.all(this.policyServices.map(e => e.updatePolicyDefinitions(t))), this.updatePolicies();
  }
  updatePolicies() {
    this.policies.clear();
    const t = [];
    for (const n of this.policyServices) {
      const i = n.policyDefinitions;
      for (const r in i) {
        const s = n.getPolicyValue(r);
        this.policyDefinitions[r] = i[r], s !== void 0 && (t.push(r), this.policies.set(r, s));
      }
    }
    const e = new Set();
    for (const n of t) e.has(n) && this.logService.warn(`MultiplexPolicyService#_updatePolicyDefinitions - Found overlapping keys in policy services: ${n}`), e.add(n);
  }
};
Kdu = Ae([F(1, Ni)], Kdu), zd(), Nnc(), Bh(), ul(), ARl(), jp(), rNn(), E(), Xn(), Un();