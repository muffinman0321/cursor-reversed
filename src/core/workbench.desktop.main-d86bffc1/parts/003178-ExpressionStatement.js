Yei.WATCHER_CORRELATION_IDS = 0, Yei = re([C(0, Gn)], Yei);
var BXk = class extends We {
  constructor(e) {
    super(), this.provider = e;
  }
};
Wi(), I(), ii(), we(), hi(), qn(), Qt(), I(), Fo(), GS(), ii(), Ct(), we(), LCe(), Qt(), eo(), Wi(), I(), ZD(), we(), ga(), qn(), Qt(), Wi();
function UXk(e) {
  return e.recursive === !0;
}
var V$m = class jng extends Ee {
  constructor(t, n, i, r) {
    super(), this.onFileChanges = t, this.onLogMessage = n, this.verboseLogging = i, this.options = r, this.watcherDisposables = this._register(new on()), this.requests = void 0, this.restartCounter = 0;
  }
  init() {
    const t = new We();
    this.watcherDisposables.value = t, this.watcher = this.createWatcher(t), this.watcher.setVerboseLogging(this.verboseLogging), t.add(this.watcher.onDidChangeFile(n => this.onFileChanges(n))), t.add(this.watcher.onDidLogMessage(n => this.onLogMessage(n))), t.add(this.watcher.onDidError(n => this.onError(n.error, n.request)));
  }
  onError(t, n) {
    this._store.isDisposed || (this.canRestart(t, n) ? this.restartCounter < jng.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${t}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${t}`) : this.error(t));
  }
  canRestart(t, n) {
    return !(!this.options.restartOnError || n || t.indexOf("No space left on device") !== -1 || t.indexOf("EMFILE") !== -1);
  }
  restart(t) {
    this.restartCounter++, this.init(), this.watch(t);
  }
  async watch(t) {
    this.requests = t, await this.watcher?.watch(t);
  }
  async setVerboseLogging(t) {
    this.verboseLogging = t, await this.watcher?.setVerboseLogging(t);
  }
  error(t) {
    this.onLogMessage({
      type: "error",
      message: `[File Watcher (${this.options.type})] ${t}`
    });
  }
  trace(t) {
    this.onLogMessage({
      type: "trace",
      message: `[File Watcher (${this.options.type})] ${t}`
    });
  }
  dispose() {
    return this.watcher = void 0, super.dispose();
  }
};
V$m.MAX_RESTARTS = 5;
var $Xk = V$m,
  HXk = class extends $Xk {
    constructor(e, t, n) {
      super(e, t, n, {
        type: "universal",
        restartOnError: !0
      });
    }
  };
function VFa(e) {
  return e.map(t => ({
    type: t.type,
    resource: Ae.revive(t.resource),
    cId: t.cId
  }));
}
var WXk = "localFilesystem",
  q$m = class extends Ee {
    constructor(e, t) {
      super(), this.channel = e, this.extraCapabilities = t, this.onDidChangeCapabilities = It.None, this._onDidChange = this._register(new be()), this.onDidChangeFile = this._onDidChange.event, this._onDidWatchError = this._register(new be()), this.onDidWatchError = this._onDidWatchError.event, this.sessionId = zn(), this.watches = new Map(), this.registerFileChangeListeners();
    }
    get capabilities() {
      return this._capabilities || (this._capabilities = 516126, this.extraCapabilities.pathCaseSensitive && (this._capabilities |= 1024), this.extraCapabilities.trash && (this._capabilities |= 4096)), this._capabilities;
    }
    stat(e) {
      return this.channel.call("stat", [e]);
    }
    readdir(e) {
      return this.channel.call("readdir", [e]);
    }
    readdirWithMetadata(e) {
      return this.channel.call("readdirWithMetadata", [e]);
    }
    realpath(e) {
      return this.channel.call("realpath", [e]).then(t => Ae.revive(t));
    }
    async readFile(e, t) {
      const {
        buffer: n
      } = await this.channel.call("readFile", [e, t]);
      return n;
    }
    readFileStream(e, t, n) {
      const i = t9e(s => Ai.concat(s.map(o => Ai.wrap(o))).buffer),
        r = new We();
      return r.add(this.channel.listen("readFileStream", [e, t])(s => {
        if (s instanceof Ai) i.write(s.buffer);else {
          if (s === "end") i.end();else {
            let o;
            if (s instanceof Error) o = s;else {
              const a = s;
              o = WP(a.message ?? Rg(a), a.code ?? xb.Unknown);
            }
            i.error(o), i.end();
          }
          r.dispose();
        }
      })), r.add(n.onCancellationRequested(() => {
        i.error(Pfe()), i.end(), r.dispose();
      })), i;
    }
    writeFile(e, t, n) {
      return this.channel.call("writeFile", [e, Ai.wrap(t), n]);
    }
    open(e, t) {
      return this.channel.call("open", [e, t]);
    }
    close(e) {
      return this.channel.call("close", [e]);
    }
    async read(e, t, n, i, r) {
      const [s, o] = await this.channel.call("read", [e, t, r]);
      return n.set(s.buffer.slice(0, o), i), o;
    }
    write(e, t, n, i, r) {
      return this.channel.call("write", [e, t, Ai.wrap(n), i, r]);
    }
    mkdir(e) {
      return this.channel.call("mkdir", [e]);
    }
    delete(e, t) {
      return this.channel.call("delete", [e, t]);
    }
    rename(e, t, n) {
      return this.channel.call("rename", [e, t, n]);
    }
    copy(e, t, n) {
      return this.channel.call("copy", [e, t, n]);
    }
    cloneFile(e, t) {
      return this.channel.call("cloneFile", [e, t]);
    }
    registerFileChangeListeners() {
      this._register(this.channel.listen("fileChange", [this.sessionId])(e => {
        if (Array.isArray(e)) {
          const t = e;
          this._onDidChange.fire(VFa(t));
        } else {
          const t = e;
          this._onDidWatchError.fire(t);
        }
      }));
    }
    watch(e, t) {
      const n = zn();
      return this.watches.set(n, {
        resource: e,
        opts: t
      }), this.channel.call("watch", [this.sessionId, n, e, t]), en(() => {
        this.watches.delete(n), this.channel.call("unwatch", [this.sessionId, n]);
      });
    }
    replayWatches() {
      for (const [e, {
        resource: t,
        opts: n
      }] of this.watches) this.channel.call("watch", [this.sessionId, e, t, n]);
    }
  },
  GXk = "remoteFilesystem",
  jXk = class Vng extends q$m {
    static register(t, n, i) {
      const r = t.getConnection();
      if (!r) return Ee.None;
      const s = new We(),
        o = Ae.from({
          scheme: ft.vscodeRemote
        });
      let a;
      const c = () => n.hasProvider(o) ? Promise.resolve() : a || (a = (async () => {
        try {
          const l = await t.getRawEnvironment();
          l ? n.hasProvider(o) || n.registerProvider(ft.vscodeRemote, s.add(new Vng(l, r))) : i.error("Cannot register remote filesystem provider. Remote environment doesnot exist.");
        } catch (l) {
          i.error("Cannot register remote filesystem provider. Error while fetching remote environment.", Wm(l));
        } finally {
          a = void 0;
        }
      })(), a);
      return c(), s.add(n.onWillActivateFileSystemProvider(l => {
        l.scheme === ft.vscodeRemote && l.join(c());
      })), s;
    }
    constructor(t, n) {
      super(n.getChannel(GXk), {
        pathCaseSensitive: t.os === Wl.Linux
      });
      let i = n.reconnectionToken;
      this._register(n.onDidStateChange(r => {
        r.type === 4 && r.reconnectionToken !== i && (i = r.reconnectionToken, this.replayWatches());
      }));
    }
  };
I(), Ui(), Fo(), gn();
var VXk = class {
    constructor(e, t, n) {
      this.donotCacheResourcesWithSchemes = e, this.fileService = n, this.cachedConfigurations = new Map(), this.cacheHome = t.cacheHome;
    }
    needsCaching(e) {
      return !this.donotCacheResourcesWithSchemes.includes(e.scheme);
    }
    read(e) {
      return this.getCachedConfiguration(e).read();
    }
    write(e, t) {
      return this.getCachedConfiguration(e).save(t);
    }
    remove(e) {
      return this.getCachedConfiguration(e).remove();
    }
    getCachedConfiguration({
      type: e,
      key: t
    }) {
      const n = `${e}:${t}`;
      let i = this.cachedConfigurations.get(n);
      return i || (i = new qXk({
        type: e,
        key: t
      }, this.cacheHome, this.fileService), this.cachedConfigurations.set(n, i)), i;
    }
  },
  qXk = class {
    constructor({
      type: e,
      key: t
    }, n, i) {
      this.fileService = i, this.cachedConfigurationFolderResource = Zr(n, "CachedConfigurations", e, t), this.cachedConfigurationFileResource = Zr(this.cachedConfigurationFolderResource, e === "workspaces" ? "workspace.json" : "configuration.json"), this.queue = new qre();
    }
    async read() {
      try {
        return (await this.fileService.readFile(this.cachedConfigurationFileResource)).value.toString();
      } catch {
        return "";
      }
    }
    async save(e) {
      (await this.createCachedFolder()) && (await this.queue.queue(async () => {
        await this.fileService.writeFile(this.cachedConfigurationFileResource, Ai.fromString(e));
      }));
    }
    async remove() {
      try {
        await this.queue.queue(() => this.fileService.del(this.cachedConfigurationFolderResource, {
          recursive: !0,
          useTrash: !1
        }));
      } catch (e) {
        if (e.fileOperationResult !== 1) throw e;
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
Xa(), ul(), I(), ul(), Mn(), Wi(), Ui(), I();
var z$m,
  qFa = class {
    constructor(e, t, n) {
      this.level = e, this.key = t, this.value = n, this.forward = [];
    }
  },
  Xei = void 0,
  zXk = class ccn {
    constructor(t, n = 2 ** 16) {
      this.comparator = t, this[z$m] = "SkipList", this._level = 0, this._size = 0, this._maxLevel = Math.max(1, Math.log2(n) | 0), this._header = new qFa(this._maxLevel, Xei, Xei);
    }
    get size() {
      return this._size;
    }
    clear() {
      this._header = new qFa(this._maxLevel, Xei, Xei), this._size = 0;
    }
    has(t) {
      return !!ccn._search(this, t, this.comparator);
    }
    get(t) {
      return ccn._search(this, t, this.comparator)?.value;
    }
    set(t, n) {
      return ccn._insert(this, t, n, this.comparator) && (this._size += 1), this;
    }
    delete(t) {
      const n = ccn._delete(this, t, this.comparator);
      return n && (this._size -= 1), n;
    }
    forEach(t, n) {
      let i = this._header.forward[0];
      for (; i;) t.call(n, i.value, i.key, this), i = i.forward[0];
    }
    [(z$m = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    *entries() {
      let t = this._header.forward[0];
      for (; t;) yield [t.key, t.value], t = t.forward[0];
    }
    *keys() {
      let t = this._header.forward[0];
      for (; t;) yield t.key, t = t.forward[0];
    }
    *values() {
      let t = this._header.forward[0];
      for (; t;) yield t.value, t = t.forward[0];
    }
    toString() {
      let t = "[SkipList]:",
        n = this._header.forward[0];
      for (; n;) t += `node(${n.key}, ${n.value}, lvl:${n.level})`, n = n.forward[0];
      return t;
    }
    static _search(t, n, i) {
      let r = t._header;
      for (let s = t._level - 1; s >= 0; s--) for (; r.forward[s] && i(r.forward[s].key, n) < 0;) r = r.forward[s];
      if (r = r.forward[0], r && i(r.key, n) === 0) return r;
    }
    static _insert(t, n, i, r) {
      const s = [];
      let o = t._header;
      for (let a = t._level - 1; a >= 0; a--) {
        for (; o.forward[a] && r(o.forward[a].key, n) < 0;) o = o.forward[a];
        s[a] = o;
      }
      if (o = o.forward[0], o && r(o.key, n) === 0) return o.value = i, !1;
      {
        const a = ccn._randomLevel(t);
        if (a > t._level) {
          for (let c = t._level; c < a; c++) s[c] = t._header;
          t._level = a;
        }
        o = new qFa(a, n, i);
        for (let c = 0; c < a; c++) o.forward[c] = s[c].forward[c], s[c].forward[c] = o;
        return !0;
      }
    }
    static _randomLevel(t, n = .5) {
      let i = 1;
      for (; Math.random() < n && i < t._maxLevel;) i += 1;
      return i;
    }
    static _delete(t, n, i) {
      const r = [];
      let s = t._header;
      for (let o = t._level - 1; o >= 0; o--) {
        for (; s.forward[o] && i(s.forward[o].key, n) < 0;) s = s.forward[o];
        r[o] = s;
      }
      if (s = s.forward[0], !s || i(s.key, n) !== 0) return !1;
      for (let o = 0; o < t._level && r[o].forward[o] === s; o++) r[o].forward[o] = s.forward[o];
      for (; t._level > 0 && t._header.forward[t._level - 1] === Xei;) t._level -= 1;
      return !0;
    }
  };
Ct(), we();
var K$m = class N7a {
  constructor(t) {
    this.uri = t, this.time = N7a._clock++;
  }
  touch() {
    return this.time = N7a._clock++, this;
  }
};
K$m._clock = 0;
var Y$m = K$m,
  TMr = class {
    constructor(e) {
      this._fileService = e, this._dispooables = new We(), this._limit = 2 ** 16, this._comparisonKeys = new WeakMap();
      const t = new Map(),
        n = i => {
          let r = t.get(i.scheme);
          return r === void 0 && (r = e.hasProvider(i) && !this._fileService.hasCapability(i, 1024), t.set(i.scheme, r)), r;
        };
      this._dispooables.add(It.any(e.onDidChangeFileSystemProviderRegistrations, e.onDidChangeFileSystemProviderCapabilities)(i => {
        t.delete(i.scheme), this._comparisonKeys = new WeakMap();
      })), this.extUri = new Jvn(n), this._canonicalUris = new zXk((i, r) => {
        if (i === r) return 0;
        const s = this._getComparisonKey(i),
          o = this._getComparisonKey(r);
        return s < o ? -1 : s > o ? 1 : 0;
      }, this._limit);
    }
    _getComparisonKey(e) {
      let t = this._comparisonKeys.get(e);
      return t === void 0 && (t = this.extUri.getComparisonKey(e, !0), this._comparisonKeys.set(e, t)), t;
    }
    dispose() {
      this._dispooables.dispose(), this._canonicalUris.clear();
    }
    asCanonicalUri(e) {
      this._fileService.hasProvider(e) && (e = Myi(e));
      const t = this._canonicalUris.get(e);
      return t ? t.touch().uri.with({
        fragment: e.fragment
      }) : (this._canonicalUris.set(e, new Y$m(e)), this._checkTrim(), e);
    }
    _checkTrim() {
      if (this._canonicalUris.size < this._limit) return;
      const e = [...this._canonicalUris.entries()].sort((n, i) => n[1].time < i[1].time ? 1 : n[1].time > i[1].time ? -1 : 0);
      Y$m._clock = 0, this._canonicalUris.clear();
      const t = this._limit * .5;
      for (let n = 0; n < t; n++) this._canonicalUris.set(e[n][0], e[n][1].touch());
    }
  };
TMr = re([C(0, Mi)], TMr), un(xa, TMr, 1), I(), we(), Ct(), qn(), NR(), nt();
var X$m = vn("nativeKeyboardLayoutService"),
  zFa = class extends Ee {
    constructor(e) {
      super(), this._onDidChangeKeyboardLayout = this._register(new be()), this.onDidChangeKeyboardLayout = this._onDidChangeKeyboardLayout.event, this._keyboardLayoutService = Nx.toService(e.getChannel("keyboardLayout")), this._initPromise = null, this._keyboardMapping = null, this._keyboardLayoutInfo = null, this._register(this._keyboardLayoutService.onDidChangeKeyboardLayout(async ({
        keyboardLayoutInfo: t,
        keyboardMapping: n
      }) => {
        await this.initialize(), !KXk(this._keyboardMapping, n) && (this._keyboardMapping = n, this._keyboardLayoutInfo = t, this._onDidChangeKeyboardLayout.fire());
      }));
    }
    initialize() {
      return this._initPromise || (this._initPromise = this._doInitialize()), this._initPromise;
    }
    async _doInitialize() {
      const e = await this._keyboardLayoutService.getKeyboardLayoutData(),
        {
          keyboardLayoutInfo: t,
          keyboardMapping: n
        } = e;
      this._keyboardMapping = n, this._keyboardLayoutInfo = t;
    }
    getRawKeyboardMapping() {
      return this._keyboardMapping;
    }
    getCurrentKeyboardLayout() {
      return this._keyboardLayoutInfo;
    }
  };
zFa = re([C(0, YN)], zFa);
function KXk(e, t) {
  return dp === Wl.Windows ? gFS(e, t) : vFS(e, t);
}
I(), we(), I(), Fo(), Ct(), NR(), I();
var YXk = class {
    constructor(e, t) {
      this.sender = e, this.onMessage = t;
    }
    send(e) {
      try {
        this.sender.send("vscode:message", e.buffer);
      } catch {}
    }
    disconnect() {
      this.sender.send("vscode:disconnect", null);
    }
  },
  XXk = class qng extends cZi {
    static createProtocol() {
      const t = It.fromNodeEventEmitter($h, "vscode:message", (n, i) => Ai.wrap(i));
      return $h.send("vscode:hello"), new YXk($h, t);
    }
    constructor(t) {
      const n = qng.createProtocol();
      super(n, t), this.protocol = n;
    }
    dispose() {
      this.protocol.disconnect(), super.dispose();
    }
  },
  ZXk = class extends Ee {
    constructor(e) {
      super(), this.mainProcessConnection = this._register(new XXk(Swm(e)));
    }
    getChannel(e) {
      return this.mainProcessConnection.getChannel(e);
    }
    registerChannel(e, t) {
      this.mainProcessConnection.registerChannel(e, t);
    }
    sendRawMessage(e, t) {
      $h.invoke(e);
    }
  };
NR(), I(), Xn(), we(), I(), we(), Xn();
var KFa = class extends Ee {
  get vscodeService() {
    return this;
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  constructor(e, t = []) {
    super(), this.logger = new K$c([e, ...t]), e.isDisposed || this._register(e.onDidChangeLogLevel(n => this.setLevel(n)));
  }
  get onDidChangeLogLevel() {
    return this.logger.onDidChangeLogLevel;
  }
  setLevel(e) {
    this.logger.setLevel(e);
  }
  getLevel() {
    return this.logger.getLevel();
  }
  trace(e, ...t) {
    this.logger.trace(e, ...t);
  }
  debug(e, ...t) {
    this.logger.debug(e, ...t);
  }
  info(e, ...t) {
    this.logger.info(e, ...t);
  }
  warn(e, ...t) {
    this.logger.warn(e, ...t);
  }
  error(e, ...t) {
    this.logger.error(e, ...t);
  }
  flush() {
    this.logger.flush();
  }
};
I(), Kre(), fv();
var QXk = class {
    constructor(e) {
      this.baseLogger = e, this.onDidChangeLogLevel = this.baseLogger.onDidChangeLogLevel;
    }
    get isDisposed() {
      return this.baseLogger.isDisposed;
    }
    getLevel() {
      return this.baseLogger.getLevel();
    }
    setLevel(e) {
      this.baseLogger.setLevel(e);
    }
    trace(e, ...t) {
      this.baseLogger.trace(e, ...t);
    }
    debug(e, ...t) {
      this.baseLogger.debug(e, ...t);
    }
    info(e, ...t) {
      this.baseLogger.info(e, ...t);
    }
    warn(e, ...t) {
      this.baseLogger.warn(e, ...t);
    }
    error(e, ...t) {
      if (this.baseLogger.error(e, ...t), !(WT().enabled && Math.random() >= WT().loggerSampleRate)) {
        if (e instanceof Error) {
          u2(e);
          return;
        }
        for (const n of t) if (n instanceof Error) {
          u2(n);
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
  JXk = class extends KFa {
    constructor(e, t) {
      const n = new We(),
        i = e.createLogger(t.logFile, {
          id: hyr,
          name: $xt.name,
          group: $xt
        }),
        r = n.add(new QXk(i));
      let s;
      t.isExtensionDevelopment && t.extensionTestsLocationURI ? s = e.createConsoleMainLogger() : s = new q$c(r.getLevel()), super(r, [s]), this._register(n);
    }
  };
OC(), bu(), qn(), hi(), I(), ut(), qn(), I(), gn(), ii(), Ct(), wI(), we(), ga(), Xn();
var eZk = class extends Ee {
  constructor(e, t) {
    super(), this.logService = e, this.options = t, this._onDidChangeFile = this._register(new be()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidWatchError = this._register(new be()), this.onDidWatchError = this._onDidWatchError.event, this.universalWatchRequests = new Set(), this.universalWatchRequestDelayer = this._register(new qO(this.getRefreshWatchersDelay(this.universalWatchRequests.size))), this.nonRecursiveWatchRequests = new Set(), this.nonRecursiveWatchRequestDelayer = this._register(new qO(this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)));
  }
  watch(e, t) {
    return t.recursive || this.options?.watcher?.forceUniversal ? this.watchUniversal(e, t) : this.watchNonRecursive(e, t);
  }
  getRefreshWatchersDelay(e) {
    return e > 200 ? 500 : 0;
  }
  watchUniversal(e, t) {
    const n = this.toWatchRequest(e, t);
    return this.universalWatchRequests.add(n), this.refreshUniversalWatchers(), en(() => {
      this.universalWatchRequests.delete(n), this.refreshUniversalWatchers();
    });
  }
  toWatchRequest(e, t) {
    const n = {
      path: this.toWatchPath(e),
      excludes: t.excludes,
      includes: t.includes,
      recursive: t.recursive,
      filter: t.filter,
      correlationId: t.correlationId
    };
    if (UXk(n)) {
      const i = this.options?.watcher?.recursive?.usePolling;
      i === !0 ? n.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3 : Array.isArray(i) && i.includes(n.path) && (n.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3);
    }
    return n;
  }
  refreshUniversalWatchers() {
    this.universalWatchRequestDelayer.trigger(() => this.doRefreshUniversalWatchers(), this.getRefreshWatchersDelay(this.universalWatchRequests.size)).catch(e => Vr(e));
  }
  doRefreshUniversalWatchers() {
    return this.universalWatcher || (this.universalWatcher = this._register(this.createUniversalWatcher(e => this._onDidChangeFile.fire(VFa(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === Nh.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.universalWatcher?.setVerboseLogging(this.logService.getLevel() === Nh.Trace);
    }))), this.universalWatcher.watch(Array.from(this.universalWatchRequests));
  }
  watchNonRecursive(e, t) {
    const n = {
      path: this.toWatchPath(e),
      excludes: t.excludes,
      includes: t.includes,
      recursive: !1,
      filter: t.filter,
      correlationId: t.correlationId
    };
    return this.nonRecursiveWatchRequests.add(n), this.refreshNonRecursiveWatchers(), en(() => {
      this.nonRecursiveWatchRequests.delete(n), this.refreshNonRecursiveWatchers();
    });
  }
  refreshNonRecursiveWatchers() {
    this.nonRecursiveWatchRequestDelayer.trigger(() => this.doRefreshNonRecursiveWatchers(), this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)).catch(e => Vr(e));
  }
  doRefreshNonRecursiveWatchers() {
    return this.nonRecursiveWatcher || (this.nonRecursiveWatcher = this._register(this.createNonRecursiveWatcher(e => this._onDidChangeFile.fire(VFa(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === Nh.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.nonRecursiveWatcher?.setVerboseLogging(this.logService.getLevel() === Nh.Trace);
    }))), this.nonRecursiveWatcher.watch(Array.from(this.nonRecursiveWatchRequests));
  }
  onWatcherLogMessage(e) {
    e.type === "error" && this._onDidWatchError.fire(e.message), this.logWatcherMessage(e);
  }
  logWatcherMessage(e) {
    this.logService[e.type](e.message);
  }
  toFilePath(e) {
    return yM(e.fsPath);
  }
  toWatchPath(e) {
    const t = this.toFilePath(e);
    return Cyi(t);
  }
};
I(), NR();
var tZk = class extends HXk {
  constructor(e, t, n, i) {
    super(e, t, n), this.utilityProcessWorkerWorkbenchService = i, this.init();
  }
  createWatcher(e) {
    return Nx.toService(sZi((async () => {
      const n = await this.utilityProcessWorkerWorkbenchService.createWorker({
        moduleId: "vs/platform/files/node/watcher/watcherMain",
        type: "fileWatcher"
      });
      if (e.isDisposed) return n.dispose(), n.client.getChannel("watcher");
      const {
        client: i,
        onDidTerminate: r
      } = e.add(n);
      return r.then(({
        reason: s
      }) => {
        e.isDisposed || (s?.code === 0 ? this.trace(`terminated by itself with code ${s.code}, signal: ${s.signal}`) : this.onError(`terminated by itself unexpectedly with code ${s?.code}, signal: ${s?.signal} (ETERM)`));
      }), i.getChannel("watcher");
    })()));
  }
};
we();
var nZk = class extends eZk {
  constructor(e, t, n, i, r) {
    super(n, {
      watcher: {
        forceUniversal: !0
      }
    }), this.utilityProcessWorkerWorkbenchService = t, this.loggerService = i, this.disableRecursiveWatches = r, this._watcherLogService = void 0, this.provider = this._register(new q$m(e.getChannel(WXk), {
      pathCaseSensitive: ff,
      trash: !0
    })), this.registerListeners();
  }
  registerListeners() {
    this._register(this.provider.onDidChangeFile(e => this._onDidChangeFile.fire(e))), this._register(this.provider.onDidWatchError(e => this._onDidWatchError.fire(e)));
  }
  get onDidChangeCapabilities() {
    return this.provider.onDidChangeCapabilities;
  }
  get capabilities() {
    return this.provider.capabilities;
  }
  stat(e) {
    return this.provider.stat(e);
  }
  readdir(e) {
    return this.provider.readdir(e);
  }
  readdirWithMetadata(e) {
    return this.provider.readdirWithMetadata(e);
  }
  realpath(e) {
    return this.provider.realpath(e);
  }
  readFile(e, t) {
    return this.provider.readFile(e, t);
  }
  readFileStream(e, t, n) {
    return this.provider.readFileStream(e, t, n);
  }
  writeFile(e, t, n) {
    return this.provider.writeFile(e, t, n);
  }
  open(e, t) {
    return this.provider.open(e, t);
  }
  close(e) {
    return this.provider.close(e);
  }
  read(e, t, n, i, r) {
    return this.provider.read(e, t, n, i, r);
  }
  write(e, t, n, i, r) {
    return this.provider.write(e, t, n, i, r);
  }
  mkdir(e) {
    return this.provider.mkdir(e);
  }
  delete(e, t) {
    return this.provider.delete(e, t);
  }
  rename(e, t, n) {
    return this.provider.rename(e, t, n);
  }
  copy(e, t, n) {
    return this.provider.copy(e, t, n);
  }
  cloneFile(e, t) {
    return this.provider.cloneFile(e, t);
  }
  watch(e, t) {
    return t.recursive ? this.disableRecursiveWatches ? (this.logService.trace(`[DiskFileSystemProvider] recursive watches are disabled in this workbench, ignoring: ${e.toString(!0)}`), Ee.None) : super.watch(e, t) : this.provider.watch(e, t);
  }
  createUniversalWatcher(e, t, n) {
    return new tZk(i => e(i), i => t(i), n, this.utilityProcessWorkerWorkbenchService);
  }
  createNonRecursiveWatcher() {
    throw new Error("Method not implemented in sandbox.");
  }
  get watcherLogService() {
    return this._watcherLogService || (this._watcherLogService = new KFa(this.loggerService.createLogger("fileWatcher", {
      name: k(12822, null)
    }))), this._watcherLogService;
  }
  logWatcherMessage(e) {
    this.watcherLogService[e.type](e.message), e.type !== "trace" && e.type !== "debug" && super.logWatcherMessage(e);
  }
};
I(), Ct(), we(), Wi(), gee(), lc();
var iZk = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.fileSystemScheme = e, this.fileSystemProvider = t, this.userDataScheme = n, this.userDataProfilesService = i, this.uriIdentityService = r, this.logService = s, this.capabilities = wos(this.fileSystemProvider) ? this.fileSystemProvider.capabilities : this.fileSystemProvider.capabilities & -262145, this.onDidChangeCapabilities = this.fileSystemProvider.onDidChangeCapabilities, this._onDidChangeFile = this._register(new be()), this.onDidChangeFile = this._onDidChangeFile.event, this.watchResources = I6.forUris(() => !(this.capabilities & 1024)), this.atomicReadWriteResources = new UO(o => this.uriIdentityService.extUri.getComparisonKey(this.toFileSystemResource(o))), this.updateAtomicReadWritesResources(), this._register(i.onDidChangeProfiles(() => this.updateAtomicReadWritesResources())), this._register(this.fileSystemProvider.onDidChangeFile(o => this.handleFileChanges(o)));
  }
  updateAtomicReadWritesResources() {
    this.atomicReadWriteResources.clear();
    for (const e of this.userDataProfilesService.profiles) this.atomicReadWriteResources.add(e.settingsResource), this.atomicReadWriteResources.add(e.keybindingsResource), this.atomicReadWriteResources.add(e.tasksResource), this.atomicReadWriteResources.add(e.extensionsResource);
  }
  open(e, t) {
    return this.fileSystemProvider.open(this.toFileSystemResource(e), t);
  }
  close(e) {
    return this.fileSystemProvider.close(e);
  }
  read(e, t, n, i, r) {
    return this.fileSystemProvider.read(e, t, n, i, r);
  }
  write(e, t, n, i, r) {
    return this.fileSystemProvider.write(e, t, n, i, r);
  }
  watch(e, t) {
    this.watchResources.set(e, e);
    const n = this.fileSystemProvider.watch(this.toFileSystemResource(e), t);
    return en(() => {
      this.watchResources.delete(e), n.dispose();
    });
  }
  stat(e) {
    return this.fileSystemProvider.stat(this.toFileSystemResource(e));
  }
  mkdir(e) {
    return this.fileSystemProvider.mkdir(this.toFileSystemResource(e));
  }
  rename(e, t, n) {
    return this.fileSystemProvider.rename(this.toFileSystemResource(e), this.toFileSystemResource(t), n);
  }
  readFile(e, t) {
    return this.fileSystemProvider.readFile(this.toFileSystemResource(e), t);
  }
  readFileStream(e, t, n) {
    return this.fileSystemProvider.readFileStream(this.toFileSystemResource(e), t, n);
  }
  readdir(e) {
    return this.fileSystemProvider.readdir(this.toFileSystemResource(e));
  }
  readdirWithMetadata(e) {
    if (wos(this.fileSystemProvider)) return this.fileSystemProvider.readdirWithMetadata(this.toFileSystemResource(e));
    throw new Error("readdirWithMetadata not supported");
  }
  enforceAtomicReadFile(e) {
    return this.atomicReadWriteResources.has(e);
  }
  writeFile(e, t, n) {
    return this.fileSystemProvider.writeFile(this.toFileSystemResource(e), t, n);
  }
  enforceAtomicWriteFile(e) {
    return this.atomicReadWriteResources.has(e) ? {
      postfix: ".vsctmp"
    } : !1;
  }
  delete(e, t) {
    return this.fileSystemProvider.delete(this.toFileSystemResource(e), t);
  }
  copy(e, t, n) {
    if (Cos(this.fileSystemProvider)) return this.fileSystemProvider.copy(this.toFileSystemResource(e), this.toFileSystemResource(t), n);
    throw new Error("copy not supported");
  }
  cloneFile(e, t) {
    if (Ijc(this.fileSystemProvider)) return this.fileSystemProvider.cloneFile(this.toFileSystemResource(e), this.toFileSystemResource(t));
    throw new Error("clone not supported");
  }
  handleFileChanges(e) {
    const t = [];
    for (const n of e) {
      if (n.resource.scheme !== this.fileSystemScheme) continue;
      const i = this.toUserDataResource(n.resource);
      this.watchResources.findSubstr(i) && t.push({
        resource: i,
        type: n.type,
        cId: n.cId
      });
    }
    t.length && (this.logService.debug("User data changed"), this._onDidChangeFile.fire(t));
  }
  toFileSystemResource(e) {
    return e.with({
      scheme: this.fileSystemScheme
    });
  }
  toUserDataResource(e) {
    return e.with({
      scheme: this.userDataScheme
    });
  }
};
SC(), I(), Ct(), we();
var rZk = class extends TFa {
  constructor(e, t) {
    super(), this.channel = t;
    for (const n in e) {
      const {
        definition: i,
        value: r
      } = e[n];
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
  async _updatePolicyDefinitions(e) {
    const t = await this.channel.call("updatePolicyDefinitions", e);
    for (const n in t) this.policies.set(n, t[n]);
  }
};
I(), gn(), Ct(), we(), bu();
var sZk = class extends Ee {
  constructor(e) {
    super(), this._onDidChangeCurrentProfile = this._register(new be()), this.onDidChangeCurrentProfile = this._onDidChangeCurrentProfile.event, this._currentProfile = e;
  }
  get currentProfile() {
    return this._currentProfile;
  }
  async updateCurrentProfile(e) {
    if (Wd(this._currentProfile, e)) return;
    const t = this._currentProfile;
    this._currentProfile = e;
    const n = [];
    this._onDidChangeCurrentProfile.fire({
      previous: t,
      profile: e,
      join(i) {
        n.push(i);
      }
    }), await Lm.settled(n);
  }
};
py(), I(), Jt(), gn(), Fo(), Ct(), we(), pZi(), OR(), ro();
var oZk = class extends Ee {
    constructor(e, t) {
      super(), this._onData = this._register(new be()), this.onData = this._onData.event, this._onOpen = this._register(new be()), this.onOpen = this._onOpen.event, this._onClose = this._register(new be()), this.onClose = this._onClose.event, this._onError = this._register(new be()), this.onError = this._onError.event, this._debugLabel = t, this._socket = new WebSocket(e), this._socket.binaryType = "arraybuffer", this.traceSocketEvent("created", {
        type: "BrowserWebSocket",
        url: e
      }), this._isClosed = !1, this._socketMessageListener = a => {
        const c = a.data;
        this.traceSocketEvent("read", c), this._onData.fire(c);
      }, this._socket.addEventListener("message", this._socketMessageListener), this._register(Yt(this._socket, "open", a => {
        this.traceSocketEvent("open"), this._onOpen.fire();
      }));
      let n = null;
      const i = () => {
          const a = n;
          n = null, this._onError.fire(a);
        },
        r = this._register(new sc(i, 0)),
        s = a => {
          r.cancel(), n = a, r.schedule();
        },
        o = a => {
          r.cancel(), n = a, i();
        };
      this._register(Yt(this._socket, "close", a => {
        this.traceSocketEvent("close", {
          code: a.code,
          reason: a.reason,
          wasClean: a.wasClean
        }), this._isClosed = !0, n && (navigator.onLine ? a.wasClean ? (r.cancel(), i()) : o(new TF(a.reason || `WebSocket close with status code ${a.code}`, Whe.TemporarilyNotAvailable, a)) : o(new TF("Browser is offline", Whe.TemporarilyNotAvailable, a))), this._onClose.fire({
          code: a.code,
          reason: a.reason,
          wasClean: a.wasClean,
          event: a
        });
      })), this._register(Yt(this._socket, "error", a => {
        this.traceSocketEvent("error", {
          message: a?.message
        }), s(a);
      }));
    }
    traceSocketEvent(e, t) {
      X3n.traceSocketEvent(this._socket, this._debugLabel, e, t);
    }
    send(e) {
      this._isClosed || (this.traceSocketEvent("write", e), this._socket.send(e));
    }
    close() {
      this._isClosed = !0, this.traceSocketEvent("close"), this._socket.close(), this._socket.removeEventListener("message", this._socketMessageListener), this.dispose();
    }
  },
  aZk = new class {
    create(e, t) {
      return new oZk(e, t);
    }
  }(),
  cZk = class {
    traceSocketEvent(e, t) {
      typeof this.socket.traceSocketEvent == "function" ? this.socket.traceSocketEvent(e, t) : X3n.traceSocketEvent(this.socket, this.debugLabel, e, t);
    }
    constructor(e, t) {
      this.socket = e, this.debugLabel = t;
    }
    dispose() {
      this.socket.close();
    }
    onData(e) {
      return this.socket.onData(t => e(Ai.wrap(new Uint8Array(t))));
    }
    onClose(e) {
      const t = n => {
        e(typeof n > "u" ? n : {
          type: 1,
          code: n.code,
          reason: n.reason,
          wasClean: n.wasClean,
          event: n.event
        });
      };
      return this.socket.onClose(t);
    }
    onEnd(e) {
      return Ee.None;
    }
    write(e) {
      this.socket.send(e.buffer);
    }
    end() {
      this.socket.close();
    }
    drain() {
      return Promise.resolve();
    }
  },
  lZk = class {
    constructor(e) {
      this._webSocketFactory = e || aZk;
    }
    supports(e) {
      return !0;
    }
    connect({
      host: e,
      port: t
    }, n, i, r) {
      return new Promise((s, o) => {
        const a = /^https:/.test(rn.location.href) ? "wss" : "ws",
          c = this._webSocketFactory.create(`${a}://${/:/.test(e) && !/\[/.test(e) ? `[${e}]` : e}:${t}${n}?${i}&skipWebSocketFrames=false`, r),
          l = new We();
        c.onError(o, void 0, l), c.onOpen(() => {
          l.dispose(), s(new cZk(c, r));
        }, void 0, l);
      });
    }
  };
qVt(), I(), Fo(), we(), E6(), hi(), Qt(), Wi(), I();