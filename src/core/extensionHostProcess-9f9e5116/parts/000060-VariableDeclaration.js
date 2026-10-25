var DW = class extends Pi {
    constructor(e, n, a = () => !1) {
      const r = new Y8(a, () => !1);
      super(r);
      const s = new Ua();
      e.forEach((o, i) => {
        const l = o.folder.with({
          query: "",
          fragment: ""
        });
        s.has(l) ? s.get(l).push({
          fq: o,
          i
        }) : s.set(l, [{
          fq: o,
          i
        }]);
      }), s.forEach((o, i) => {
        const l = new Map();
        for (const m of o) {
          const d = n(m.fq, m.i);
          l.set(this.encodeKey(m.fq.folder), d);
        }
        super.set(i, l);
      });
    }
    findQueryFragmentAwareSubstr(e) {
      const n = super.findSubstr(e.with({
        query: "",
        fragment: ""
      }));
      if (!n) return;
      const a = this.encodeKey(e);
      return n.get(a);
    }
    forEachFolderQueryInfo(e) {
      return this.forEach(n => n.forEach(a => e(a)));
    }
    encodeKey(e) {
      let n = "";
      return e.query && (n += e.query), e.fragment && (n += "#" + e.fragment), n;
    }
  },
  q2e = class {
    constructor(e, n, a) {
      this.config = e, this.provider = n, this.sessionLifecycle = a, this.isLimitHit = !1, this.resultCount = 0, this.isCanceled = !1, this.filePattern = e.filePattern, this.includePattern = e.includePattern && dr(e.includePattern), this.maxResults = e.maxResults || void 0, this.exists = e.exists, this.activeCancellationTokens = new Set(), this.globalExcludePattern = e.excludePattern && dr(e.excludePattern);
    }
    cancel() {
      this.isCanceled = !0, this.activeCancellationTokens.forEach(e => e.cancel()), this.activeCancellationTokens = new Set();
    }
    search(e) {
      const n = this.config.folderQueries || [];
      return new Promise((a, r) => {
        const s = o => {
          this.resultCount++, e(o);
        };
        if (this.isCanceled) return a({
          limitHit: this.isLimitHit
        });
        this.config.extraFileResources && this.config.extraFileResources.forEach(o => {
          const i = o.toString(),
            l = Zn(i);
          this.globalExcludePattern && this.globalExcludePattern(i, l) || this.matchFile(s, {
            base: o,
            basename: l
          });
        }), this.doSearch(n, s).then(o => {
          a({
            limitHit: this.isLimitHit,
            stats: o || void 0
          });
        }, o => {
          r(new Error(Po(o)));
        });
      });
    }
    async doSearch(e, n) {
      const a = new on(),
        r = e.map(d => this.getSearchOptionsForFolder(d)),
        s = this.provider instanceof PW ? this.sessionLifecycle?.tokenSource.token : this.sessionLifecycle?.obj,
        o = {
          folderOptions: r,
          maxResults: this.config.maxResults ?? vR,
          session: s,
          maxDepth: this.config.maxDepth
        },
        i = d => {
          const u = new m7(this.config, d),
            p = !u.hasSiblingExcludeClauses();
          return {
            queryTester: u,
            noSiblingsClauses: p,
            folder: d.folder,
            tree: this.initDirectoryTree()
          };
        },
        l = new DW(e, i);
      let m;
      try {
        this.activeCancellationTokens.add(a), m = Rr.create();
        const d = await this.provider.provideFileSearchResults(this.config.filePattern || "", o, a.token),
          u = m.elapsed(),
          p = Rr.create();
        return this.isCanceled && !this.isLimitHit || (d && d.forEach(_ => {
          const g = l.findQueryFragmentAwareSubstr(_),
            v = ln.relative(g.folder.path, _.path);
          if (g.noSiblingsClauses) {
            const R = Zn(_.path);
            this.matchFile(n, {
              base: g.folder,
              relativePath: v,
              basename: R
            });
            return;
          }
          this.addDirectoryEntries(g.tree, g.folder, v, n);
        }), this.isCanceled && !this.isLimitHit) ? null : (l.forEachFolderQueryInfo(_ => {
          this.matchDirectoryTree(_.tree, _.queryTester, n);
        }), {
          providerTime: u,
          postProcessTime: p.elapsed()
        });
      } finally {
        a.dispose(), this.activeCancellationTokens.delete(a);
      }
    }
    getSearchOptionsForFolder(e) {
      const n = Vd(this.config.includePattern, e.includePattern);
      let a = e.excludePattern?.map(s => ({
        folder: s.folder,
        patterns: Vd(this.config.excludePattern, s.pattern)
      }));
      a?.length || (a = [{
        folder: void 0,
        patterns: Vd(this.config.excludePattern, void 0)
      }]);
      const r = d7(a);
      return {
        folder: e.folder,
        excludes: r,
        includes: n,
        useIgnoreFiles: {
          local: !e.disregardIgnoreFiles,
          parent: !e.disregardParentIgnoreFiles,
          global: !e.disregardGlobalIgnoreFiles
        },
        followSymlinks: !e.ignoreSymlinks
      };
    }
    initDirectoryTree() {
      const e = {
        rootEntries: [],
        pathToEntries: Object.create(null)
      };
      return e.pathToEntries["."] = e.rootEntries, e;
    }
    addDirectoryEntries({
      pathToEntries: e
    }, n, a, r) {
      if (a === this.filePattern) {
        const o = Zn(this.filePattern);
        this.matchFile(r, {
          base: n,
          relativePath: this.filePattern,
          basename: o
        });
      }
      function s(o) {
        const i = Zn(o),
          l = Et(o);
        let m = e[l];
        m || (m = e[l] = [], s(l)), m.push({
          base: n,
          relativePath: o,
          basename: i
        });
      }
      s(a);
    }
    matchDirectoryTree({
      rootEntries: e,
      pathToEntries: n
    }, a, r) {
      const s = this,
        o = this.filePattern;
      function i(l) {
        const m = DP(() => l.map(d => d.basename));
        for (let d = 0, u = l.length; d < u; d++) {
          const p = l[d],
            {
              relativePath: _,
              basename: g
            } = p;
          if (a.matchesExcludesSync(_, g, o !== g ? m : void 0)) continue;
          const v = n[_];
          if (v) i(v);else {
            if (_ === o) continue;
            s.matchFile(r, p);
          }
          if (s.isLimitHit) break;
        }
      }
      i(e);
    }
    matchFile(e, n) {
      (!this.includePattern || n.relativePath && this.includePattern(n.relativePath, n.basename)) && ((this.exists || this.maxResults && this.resultCount >= this.maxResults) && (this.isLimitHit = !0, this.cancel()), this.isLimitHit || e(n));
    }
  },
  H2e = class {
    constructor() {
      this._obj = new Object(), this.tokenSource = new on();
    }
    get obj() {
      if (this._obj) return this._obj;
      throw new Error("Session object has been dereferenced.");
    }
    cancel() {
      this.tokenSource.cancel(), this._obj = void 0;
    }
  },
  UW = class G_e {
    constructor() {
      this.sessions = new Map();
    }
    fileSearch(n, a, r, s) {
      const o = this.getSessionTokenSource(n.cacheKey),
        i = new q2e(n, a, o);
      let l = 0;
      const m = d => {
        l += d.length, r(d.map(u => this.rawMatchToSearchItem(u)));
      };
      return this.doSearch(i, G_e.BATCH_SIZE, m, s).then(d => ({
        limitHit: d.limitHit,
        stats: d.stats ? {
          fromCache: !1,
          type: "fileSearchProvider",
          resultCount: l,
          detailStats: d.stats
        } : void 0,
        messages: []
      }));
    }
    clearCache(n) {
      this.sessions.get(n)?.cancel(), this.sessions.delete(n);
    }
    getSessionTokenSource(n) {
      if (n) return this.sessions.has(n) || this.sessions.set(n, new H2e()), this.sessions.get(n);
    }
    rawMatchToSearchItem(n) {
      return n.relativePath ? {
        resource: ea(n.base, n.relativePath)
      } : {
        resource: n.base
      };
    }
    doSearch(n, a, r, s) {
      const o = s.onCancellationRequested(() => {
          n.cancel();
        }),
        i = m => {
          m && (l.push(m), a > 0 && l.length >= a && (r(l), l = []));
        };
      let l = [];
      return n.search(i).then(m => (l.length && r(l), o.dispose(), m), m => (l.length && r(l), o.dispose(), Promise.reject(m)));
    }
  };
UW.BATCH_SIZE = 512;
var V2e = UW;
T();
var wW = class {
  constructor(e, n, a) {
    this.queryProviderPair = e, this.fileUtils = n, this.processType = a, this.collector = null, this.isLimitHit = !1, this.resultCount = 0;
  }
  get query() {
    return this.queryProviderPair.query;
  }
  search(e, n) {
    const a = this.query.folderQueries || [],
      r = new on(n);
    return new Promise((s, o) => {
      this.collector = new K2e(e);
      let i = !1;
      const l = (m, d) => {
        if (!i && !this.isLimitHit) {
          const u = this.resultSize(m);
          m instanceof Lo && typeof this.query.maxResults == "number" && this.resultCount + u > this.query.maxResults && (this.isLimitHit = !0, i = !0, r.cancel(), m = this.trimResultToSize(m, this.query.maxResults - this.resultCount));
          const p = this.resultSize(m);
          this.resultCount += p;
          const _ = m instanceof Lo;
          (p > 0 || !_) && this.collector.add(m, d);
        }
      };
      this.doSearch(a, l, r.token).then(m => {
        r.dispose(), this.collector.flush(), s({
          limitHit: this.isLimitHit || m?.limitHit,
          failed: m?.failed,
          messages: this.getMessagesFromResults(m),
          stats: {
            type: this.processType
          }
        });
      }, m => {
        r.dispose();
        const d = Po(m);
        o(new Error(d));
      });
    });
  }
  getMessagesFromResults(e) {
    return e?.message ? Array.isArray(e.message) ? e.message : [e.message] : [];
  }
  resultSize(e) {
    return e instanceof Lo ? Array.isArray(e.ranges) ? e.ranges.length : 1 : 0;
  }
  trimResultToSize(e, n) {
    return new Lo(e.uri, e.ranges.slice(0, n), e.previewText);
  }
  async doSearch(e, n, a) {
    const r = new DW(e, (d, u) => ({
        queryTester: new m7(this.query, d),
        folder: d.folder,
        folderIdx: u
      }), () => !0),
      s = [],
      o = {
        report: d => {
          if (d.uri === void 0) throw Error("Text search result URI is undefined. Please check provider implementation.");
          const u = r.findQueryFragmentAwareSubstr(d.uri),
            p = u.folder.scheme === ue.file ? zMe(() => this.fileUtils.readdir(bh(d.uri))) : void 0,
            _ = gF(u.folder, d.uri);
          if (_) {
            const g = u.queryTester.includedInQuery(_, Zn(_), p);
            Eo(g) ? s.push(g.then(v => {
              v && n(d, u.folderIdx);
            })) : g && n(d, u.folderIdx);
          }
        }
      },
      l = {
        folderOptions: e.map(d => this.getSearchOptionsForFolder(d)),
        maxFileSize: this.query.maxFileSize,
        maxResults: this.query.maxResults ?? vR,
        previewOptions: this.query.previewOptions ?? UP,
        surroundingContext: this.query.surroundingContext ?? 0
      };
    "usePCRE2" in this.query && (l.usePCRE2 = this.query.usePCRE2);
    const m = await this.queryProviderPair.provider.provideTextSearchResults(W2e(this.queryProviderPair.query.contentPattern), l, o, a);
    return s.length && (await Promise.all(s)), m;
  }
  getSearchOptionsForFolder(e) {
    const n = Vd(this.query.includePattern, e.includePattern);
    let a = e.excludePattern?.map(o => ({
      folder: o.folder,
      patterns: Vd(this.query.excludePattern, o.pattern)
    }));
    (!a || a.length === 0) && (a = [{
      folder: void 0,
      patterns: Vd(this.query.excludePattern, void 0)
    }]);
    const r = d7(a);
    return {
      folder: A.from(e.folder),
      excludes: r,
      includes: n,
      useIgnoreFiles: {
        local: !e.disregardIgnoreFiles,
        parent: !e.disregardParentIgnoreFiles,
        global: !e.disregardGlobalIgnoreFiles
      },
      followSymlinks: !e.ignoreSymlinks,
      encoding: (e.fileEncoding && this.fileUtils.toCanonicalName(e.fileEncoding)) ?? ""
    };
  }
};
function W2e(e) {
  return {
    isCaseSensitive: e.isCaseSensitive || !1,
    isRegExp: e.isRegExp || !1,
    isWordMatch: e.isWordMatch || !1,
    isMultiline: e.isMultiline || !1,
    pattern: e.pattern
  };
}
var K2e = class {
  constructor(e) {
    this._onResult = e, this._currentFolderIdx = -1, this._currentFileMatch = null, this._batchedCollector = new z2e(512, n => this.sendItems(n));
  }
  add(e, n) {
    this._currentFileMatch && (this._currentFolderIdx !== n || !TF(this._currentUri, e.uri)) && (this.pushToCollector(), this._currentFileMatch = null), this._currentFileMatch || (this._currentFolderIdx = n, this._currentFileMatch = {
      resource: e.uri,
      results: []
    }), this._currentFileMatch.results.push($2e(e));
  }
  pushToCollector() {
    const e = this._currentFileMatch && this._currentFileMatch.results ? this._currentFileMatch.results.length : 0;
    this._batchedCollector.addItem(this._currentFileMatch, e);
  }
  flush() {
    this.pushToCollector(), this._batchedCollector.flush();
  }
  sendItems(e) {
    this._onResult(e);
  }
};
function $2e(e) {
  return e instanceof Lo ? {
    previewText: e.previewText,
    rangeLocations: e.ranges.map(n => ({
      preview: {
        startLineNumber: n.previewRange.start.line,
        startColumn: n.previewRange.start.character,
        endLineNumber: n.previewRange.end.line,
        endColumn: n.previewRange.end.character
      },
      source: {
        startLineNumber: n.sourceRange.start.line,
        startColumn: n.sourceRange.start.character,
        endLineNumber: n.sourceRange.end.line,
        endColumn: n.sourceRange.end.character
      }
    }))
  } : {
    text: e.text,
    lineNumber: e.lineNumber
  };
}
var l9 = class G2 {
  constructor(n, a) {
    this.maxBatchSize = n, this.cb = a, this.totalNumberCompleted = 0, this.batch = [], this.batchSize = 0;
  }
  addItem(n, a) {
    n && this.addItemToBatch(n, a);
  }
  addItems(n, a) {
    n && this.addItemsToBatch(n, a);
  }
  addItemToBatch(n, a) {
    this.batch.push(n), this.batchSize += a, this.onUpdate();
  }
  addItemsToBatch(n, a) {
    this.batch = this.batch.concat(n), this.batchSize += a, this.onUpdate();
  }
  onUpdate() {
    this.totalNumberCompleted < G2.START_BATCH_AFTER_COUNT ? this.flush() : this.batchSize >= this.maxBatchSize ? this.flush() : this.timeoutHandle || (this.timeoutHandle = setTimeout(() => {
      this.flush();
    }, G2.TIMEOUT));
  }
  flush() {
    this.batchSize && (this.totalNumberCompleted += this.batchSize, this.cb(this.batch), this.batch = [], this.batchSize = 0, this.timeoutHandle && (clearTimeout(this.timeoutHandle), this.timeoutHandle = 0));
  }
};
l9.TIMEOUT = 4e3, l9.START_BATCH_AFTER_COUNT = 50;
var z2e = l9,
  m9 = _e("IExtHostSearch"),
  k1 = class {
    constructor(e, n, a) {
      this.extHostRpc = e, this._uriTransformer = n, this._logService = a, this._handlePool = 0, this._textSearchProvider = new Map(), this._textSearchUsedSchemes = new Set(), this._aiTextSearchUsedSchemes = new Set(), this._fileSearchProvider = new Map(), this._fileSearchUsedSchemes = new Set(), this._fileSearchManager = new V2e(), this._proxy = this.extHostRpc.getProxy(Te.MainThreadSearch);
    }
    _transformScheme(e) {
      return this._uriTransformer.transformOutgoingScheme(e);
    }
    registerTextSearchProviderOld(e, n) {
      if (this._textSearchUsedSchemes.has(e)) throw new Error(`a text search provider for the scheme '${e}' is already registered`);
      this._textSearchUsedSchemes.add(e);
      const a = this._handlePool++;
      return this._textSearchProvider.set(a, new x2e(n)), this._proxy.$registerTextSearchProvider(a, this._transformScheme(e)), de(() => {
        this._textSearchUsedSchemes.delete(e), this._textSearchProvider.delete(a), this._proxy.$unregisterProvider(a);
      });
    }
    registerTextSearchProvider(e, n) {
      if (this._textSearchUsedSchemes.has(e)) throw new Error(`a text search provider for the scheme '${e}' is already registered`);
      this._textSearchUsedSchemes.add(e);
      const a = this._handlePool++;
      return this._textSearchProvider.set(a, n), this._proxy.$registerTextSearchProvider(a, this._transformScheme(e)), de(() => {
        this._textSearchUsedSchemes.delete(e), this._textSearchProvider.delete(a), this._proxy.$unregisterProvider(a);
      });
    }
    registerAITextSearchProvider(e, n) {
      if (this._aiTextSearchUsedSchemes.has(e)) throw new Error(`an AI text search provider for the scheme '${e}' is already registered`);
      return this._aiTextSearchUsedSchemes.add(e), de(() => {
        this._aiTextSearchUsedSchemes.delete(e);
      });
    }
    registerFileSearchProviderOld(e, n) {
      if (this._fileSearchUsedSchemes.has(e)) throw new Error(`a file search provider for the scheme '${e}' is already registered`);
      this._fileSearchUsedSchemes.add(e);
      const a = this._handlePool++;
      return this._fileSearchProvider.set(a, new PW(n)), this._proxy.$registerFileSearchProvider(a, this._transformScheme(e)), de(() => {
        this._fileSearchUsedSchemes.delete(e), this._fileSearchProvider.delete(a), this._proxy.$unregisterProvider(a);
      });
    }
    registerFileSearchProvider(e, n) {
      if (this._fileSearchUsedSchemes.has(e)) throw new Error(`a file search provider for the scheme '${e}' is already registered`);
      this._fileSearchUsedSchemes.add(e);
      const a = this._handlePool++;
      return this._fileSearchProvider.set(a, n), this._proxy.$registerFileSearchProvider(a, this._transformScheme(e)), de(() => {
        this._fileSearchUsedSchemes.delete(e), this._fileSearchProvider.delete(a), this._proxy.$unregisterProvider(a);
      });
    }
    $provideFileSearchResults(e, n, a, r) {
      const s = c9(a),
        o = this._fileSearchProvider.get(e);
      if (o) return this._fileSearchManager.fileSearch(s, o, i => {
        this._proxy.$handleFileMatch(e, n, i.map(l => l.resource));
      }, r);
      throw new Error("unknown provider: " + e);
    }
    async doInternalFileSearchWithCustomCallback(e, n, a) {
      return {
        messages: []
      };
    }
    $clearCache(e) {
      return this._fileSearchManager.clearCache(e), Promise.resolve(void 0);
    }
    $provideTextSearchResults(e, n, a, r) {
      const s = this._textSearchProvider.get(e);
      if (!s || !s.provideTextSearchResults) throw new Error(`Unknown Text Search Provider ${e}`);
      const o = c9(a);
      return this.createTextSearchManager(o, s).search(l => this._proxy.$handleTextMatch(e, n, l), r);
    }
    $enableExtensionHostSearch() {}
    async $runRipgrepRaw(e, n) {
      throw new Error("Raw ripgrep not implemented in this host");
    }
    createTextSearchManager(e, n) {
      return new wW({
        query: e,
        provider: n
      }, {
        readdir: a => Promise.resolve([]),
        toCanonicalName: a => a
      }, "textSearchProvider");
    }
  };
k1 = J([L(0, ze), L(1, W_), L(2, en)], k1);
function c9(e) {
  return {
    ...e,
    folderQueries: e.folderQueries && e.folderQueries.map(Y2e),
    extraFileResources: e.extraFileResources && e.extraFileResources.map(n => A.revive(n))
  };
}
function Y2e(e) {
  return Qr(e);
}
T();
var wT = class {
  constructor(e, n) {
    this._onDidChangeWindowState = new w(), this.onDidChangeWindowState = this._onDidChangeWindowState.event, this._state = wT.InitialState, e.handle && (this._nativeHandle = Ah(e.handle).buffer), this._proxy = n.getProxy(Te.MainThreadWindow), this._proxy.$getInitialState().then(({
      isFocused: a,
      isActive: r
    }) => {
      this.onDidChangeWindowProperty("focused", a), this.onDidChangeWindowProperty("active", r);
    });
  }
  getState() {
    const e = this._state;
    return {
      get focused() {
        return e.focused;
      },
      get active() {
        return e.active;
      }
    };
  }
  get nativeHandle() {
    return this._nativeHandle;
  }
  $onDidChangeActiveNativeWindowHandle(e) {
    this._nativeHandle = e ? Ah(e).buffer : void 0;
  }
  $onDidChangeWindowFocus(e) {
    this.onDidChangeWindowProperty("focused", e);
  }
  $onDidChangeWindowActive(e) {
    this.onDidChangeWindowProperty("active", e);
  }
  onDidChangeWindowProperty(e, n) {
    n !== this._state[e] && (this._state = {
      ...this._state,
      [e]: n
    }, this._onDidChangeWindowState.fire(this._state));
  }
  openUri(e, n) {
    let a;
    if (typeof e == "string") {
      a = e;
      try {
        e = A.parse(e);
      } catch {
        return Promise.reject(`Invalid uri - '${e}'`);
      }
    }
    return fh(e.scheme) ? Promise.reject("Invalid scheme - cannot be empty") : e.scheme === ue.command ? Promise.reject(`Invalid scheme '${e.scheme}'`) : this._proxy.$openUri(e, a, n);
  }
  async asExternalUri(e, n) {
    if (fh(e.scheme)) return Promise.reject("Invalid scheme - cannot be empty");
    const a = await this._proxy.$asExternalUri(e, n);
    return A.from(a);
  }
};
wT.InitialState = {
  focused: !0,
  active: !0
}, wT = J([L(0, Ea), L(1, ze)], wT);
var LW = _e("IExtHostWindow");
T();
var v1 = class extends OCe {
  constructor(e, n) {
    super(n.logLevel, n.logsLocation, n.loggers.map(a => Qr(a))), this._proxy = e.getProxy(Te.MainThreadLogger);
  }
  $setLogLevel(e, n) {
    n ? this.setLogLevel(A.revive(n), e) : this.setLogLevel(e);
  }
  $flushLogs() {
    for (const e of this.getRegisteredLoggers()) this.getLogger(e.resource)?.flush();
  }
  setVisibility(e, n) {
    super.setVisibility(e, n), this._proxy.$setVisibility(e, n);
  }
  doCreateLogger(e, n, a) {
    return new j2e(this._proxy, e, n, a);
  }
};
v1 = J([L(0, ze), L(1, Ea)], v1);
var j2e = class extends CM {
  constructor(e, n, a, r) {
    super(r?.logLevel === "always"), this.proxy = e, this.file = n, this.isLoggerCreated = !1, this.buffer = [], this.setLevel(a), this.proxy.$createLogger(n, r).then(() => {
      this.doLog(this.buffer), this.isLoggerCreated = !0;
    });
  }
  log(e, n) {
    const a = [[e, n]];
    this.isLoggerCreated ? this.doLog(a) : this.buffer.push(...a);
  }
  doLog(e) {
    this.proxy.$log(this.file, e);
  }
  flush() {
    this.proxy.$flush(this.file);
  }
};
T(), T();
var X2e = "__",
  pvt = _e("IAuthenticationService"),
  _vt = _e("IAuthenticationExtensionsService"),
  GW = _e("IExtHostAuthentication"),
  d9 = class {
    constructor(e) {
      this._authenticationProviders = new Map(), this._onDidChangeSessions = new w(), this._getSessionTaskSingler = new J2e(), this._proxy = e.getProxy(Te.MainThreadAuthentication);
    }
    getExtensionScopedSessionsEvent(e) {
      const n = e.toLowerCase();
      return De.chain(this._onDidChangeSessions.event, a => a.filter(r => !r.extensionIdFilter || r.extensionIdFilter.includes(n)).map(r => ({
        provider: r.provider
      })));
    }
    async getSession(e, n, a, r = {}) {
      const s = Dn.toKey(e.identifier),
        o = [...a].sort().join(" "),
        l = Object.keys(r).sort().map(m => `${m}:${!!r[m]}`).join(", ");
      return await this._getSessionTaskSingler.getOrCreate(`${s} ${n} ${o} ${l}`, async () => {
        await this._proxy.$ensureProvider(n);
        const m = e.displayName || e.name;
        return this._proxy.$getSession(n, a, s, m, r);
      });
    }
    async getAccounts(e) {
      return await this._proxy.$ensureProvider(e), await this._proxy.$getAccounts(e);
    }
    async removeSession(e, n) {
      const a = this._authenticationProviders.get(e);
      return a ? a.provider.removeSession(n) : this._proxy.$removeSession(e, n);
    }
    registerAuthenticationProvider(e, n, a, r) {
      if (this._authenticationProviders.get(e)) throw new Error(`An authentication provider with id '${e}' is already registered.`);
      this._authenticationProviders.set(e, {
        label: n,
        provider: a,
        options: r ?? {
          supportsMultipleAccounts: !1
        }
      });
      const s = a.onDidChangeSessions(o => this._proxy.$sendDidChangeSessions(e, o));
      return this._proxy.$registerAuthenticationProvider(e, n, r?.supportsMultipleAccounts ?? !1), new Xe(() => {
        s.dispose(), this._authenticationProviders.delete(e), this._proxy.$unregisterAuthenticationProvider(e);
      });
    }
    async $createSession(e, n, a) {
      const r = this._authenticationProviders.get(e);
      if (r) return await r.provider.createSession(n, a);
      throw new Error(`Unable to find authentication provider with handle: ${e}`);
    }
    async $removeSession(e, n) {
      const a = this._authenticationProviders.get(e);
      if (a) return await a.provider.removeSession(n);
      throw new Error(`Unable to find authentication provider with handle: ${e}`);
    }
    async $getSessions(e, n, a) {
      const r = this._authenticationProviders.get(e);
      if (r) return await r.provider.getSessions(n, a);
      throw new Error(`Unable to find authentication provider with handle: ${e}`);
    }
    $onDidChangeAuthenticationSessions(e, n, a) {
      return e.startsWith(X2e) || this._onDidChangeSessions.fire({
        provider: {
          id: e,
          label: n
        },
        extensionIdFilter: a
      }), Promise.resolve();
    }
  };
d9 = J([L(0, ze)], d9);
var J2e = class {
  constructor() {
    this._inFlightPromises = new Map();
  }
  getOrCreate(e, n) {
    const a = this._inFlightPromises.get(e);
    if (a) return a;
    const r = n().finally(() => this._inFlightPromises.delete(e));
    return this._inFlightPromises.set(e, r), r;
  }
};
T();
var u9 = _e("IExtHostTerminalShellIntegration"),
  p9 = class extends pe {
    constructor(e, n) {
      super(), this._extHostTerminalService = n, this._activeShellIntegrations = new Map(), this._onDidChangeTerminalShellIntegration = this._register(new w()), this.onDidChangeTerminalShellIntegration = this._onDidChangeTerminalShellIntegration.event, this._onDidStartTerminalShellExecution = this._register(new w()), this.onDidStartTerminalShellExecution = this._onDidStartTerminalShellExecution.event, this._onDidEndTerminalShellExecution = this._register(new w()), this.onDidEndTerminalShellExecution = this._onDidEndTerminalShellExecution.event, this._proxy = e.getProxy(Te.MainThreadTerminalShellIntegration), this._register(de(() => {
        for (const [a, r] of this._activeShellIntegrations) r.dispose();
        this._activeShellIntegrations.clear();
      }));
    }
    $shellIntegrationChange(e) {
      const n = this._extHostTerminalService.getTerminalById(e);
      if (!n) return;
      const a = n.value;
      let r = this._activeShellIntegrations.get(e);
      r || (r = new Q2e(n.value, this._onDidStartTerminalShellExecution), this._activeShellIntegrations.set(e, r), r.store.add(n.onWillDispose(() => this._activeShellIntegrations.get(e)?.dispose())), r.store.add(r.onDidRequestShellExecution(s => this._proxy.$executeCommand(e, s))), r.store.add(r.onDidRequestEndExecution(s => this._onDidEndTerminalShellExecution.fire(s))), r.store.add(r.onDidRequestChangeShellIntegration(s => this._onDidChangeTerminalShellIntegration.fire(s))), n.shellIntegration = r.value), this._onDidChangeTerminalShellIntegration.fire({
        terminal: a,
        shellIntegration: r.value
      });
    }
    $shellExecutionStart(e, n, a, r, s) {
      this._activeShellIntegrations.has(e) || this.$shellIntegrationChange(e);
      const o = {
        value: n,
        confidence: a,
        isTrusted: r
      };
      this._activeShellIntegrations.get(e)?.startShellExecution(o, A.revive(s));
    }
    $shellExecutionEnd(e, n, a, r, s) {
      const o = {
        value: n,
        confidence: a,
        isTrusted: r
      };
      this._activeShellIntegrations.get(e)?.endShellExecution(o, s);
    }
    $shellExecutionData(e, n) {
      this._activeShellIntegrations.get(e)?.emitData(n);
    }
    $shellEnvChange(e, n, a, r) {
      this._activeShellIntegrations.get(e)?.setEnv(n, a, r);
    }
    $cwdChange(e, n) {
      this._activeShellIntegrations.get(e)?.setCwd(A.revive(n));
    }
    $closeTerminal(e) {
      this._activeShellIntegrations.get(e)?.dispose(), this._activeShellIntegrations.delete(e);
    }
  };
p9 = J([L(0, ze), L(1, js)], p9);
var Q2e = class extends pe {
    constructor(e, n) {
      super(), this._terminal = e, this._onDidStartTerminalShellExecution = n, this._pendingExecutions = [], this.store = this._register(new ke()), this._onDidRequestChangeShellIntegration = this._register(new w()), this.onDidRequestChangeShellIntegration = this._onDidRequestChangeShellIntegration.event, this._onDidRequestShellExecution = this._register(new w()), this.onDidRequestShellExecution = this._onDidRequestShellExecution.event, this._onDidRequestEndExecution = this._register(new w()), this.onDidRequestEndExecution = this._onDidRequestEndExecution.event, this._onDidRequestNewExecution = this._register(new w()), this.onDidRequestNewExecution = this._onDidRequestNewExecution.event;
      const a = this;
      this.value = {
        get cwd() {
          return a._cwd;
        },
        get env() {
          if (a._env) return Object.freeze({
            isTrusted: a._env.isTrusted,
            value: Object.freeze({
              ...a._env.value
            })
          });
        },
        executeCommand(r, s) {
          let o = r;
          if (s) for (const m of s) !m.match(/["'`]/) && m.match(/\s/) ? o += ` "${m}"` : o += ` ${m}`;
          a._onDidRequestShellExecution.fire(o);
          const i = {
            value: o,
            confidence: fE.High,
            isTrusted: !0
          };
          return a.requestNewShellExecution(i, a._cwd).value;
        }
      };
    }
    get currentExecution() {
      return this._currentExecution;
    }
    requestNewShellExecution(e, n) {
      const a = new xW(e, n ?? this._cwd);
      return h1(e.value).length > 1 && (this._currentExecutionProperties = {
        isMultiLine: !0,
        unresolvedCommandLines: h1(e.value)
      }), this._pendingExecutions.push(a), this._onDidRequestNewExecution.fire(e.value), a;
    }
    startShellExecution(e, n) {
      if (this._pendingEndingExecution && (this._onDidRequestEndExecution.fire({
        terminal: this._terminal,
        shellIntegration: this.value,
        execution: this._pendingEndingExecution.value,
        exitCode: void 0
      }), this._pendingEndingExecution = void 0), this._currentExecution) {
        if (this._currentExecutionProperties?.isMultiLine && this._currentExecutionProperties.unresolvedCommandLines) {
          const r = BW(this._currentExecutionProperties.unresolvedCommandLines, e);
          if (r) {
            this._currentExecutionProperties.unresolvedCommandLines = r.unresolvedCommandLines;
            return;
          }
        }
        this._currentExecution.endExecution(void 0), this._currentExecution.flush(), this._onDidRequestEndExecution.fire({
          terminal: this._terminal,
          shellIntegration: this.value,
          execution: this._currentExecution.value,
          exitCode: void 0
        });
      }
      let a;
      if (e.confidence === fE.High) {
        for (const [r, s] of this._pendingExecutions.entries()) if (s.value.commandLine.value === e.value) {
          a = s, this._currentExecutionProperties = {
            isMultiLine: !1,
            unresolvedCommandLines: void 0
          }, a = s, this._pendingExecutions.splice(r, 1);
          break;
        } else {
          const o = BW(h1(s.value.commandLine.value), e);
          if (o) {
            this._currentExecutionProperties = {
              isMultiLine: !0,
              unresolvedCommandLines: o.unresolvedCommandLines
            }, a = s, this._pendingExecutions.splice(r, 1);
            break;
          }
        }
      } else a = this._pendingExecutions.shift();
      a || (a = new xW(e, n ?? this._cwd)), this._currentExecution = a, this._onDidStartTerminalShellExecution.fire({
        terminal: this._terminal,
        shellIntegration: this.value,
        execution: this._currentExecution.value
      });
    }
    emitData(e) {
      this.currentExecution?.emitData(e);
    }
    endShellExecution(e, n) {
      if (!(this._currentExecutionProperties?.isMultiLine && this._currentExecutionProperties.unresolvedCommandLines && this._currentExecutionProperties.unresolvedCommandLines.length > 0) && this._currentExecution) {
        const a = this._currentExecutionProperties?.isMultiLine ? this._currentExecution.value.commandLine : e;
        this._currentExecution.endExecution(a);
        const r = this._currentExecution;
        this._pendingEndingExecution = r, this._currentExecution = void 0, r.flush().then(() => {
          this._pendingEndingExecution === r && (this._onDidRequestEndExecution.fire({
            terminal: this._terminal,
            shellIntegration: this.value,
            execution: r.value,
            exitCode: n
          }), this._pendingEndingExecution = void 0);
        });
      }
    }
    setEnv(e, n, a) {
      const r = {};
      for (let s = 0; s < e.length; s++) r[e[s]] = n[s];
      this._env = {
        value: r,
        isTrusted: a
      }, this._fireChangeEvent();
    }
    setCwd(e) {
      let n = !1;
      A.isUri(this._cwd) ? n = !A.isUri(e) || this._cwd.toString() !== e.toString() : this._cwd !== e && (n = !0), n && (this._cwd = e, this._fireChangeEvent());
    }
    _fireChangeEvent() {
      this._onDidRequestChangeShellIntegration.fire({
        terminal: this._terminal,
        shellIntegration: this.value
      });
    }
  },
  xW = class {
    constructor(e, n) {
      this._commandLine = e, this.cwd = n, this._isEnded = !1;
      const a = this;
      this.value = {
        get commandLine() {
          return a._commandLine;
        },
        get cwd() {
          return a.cwd;
        },
        read() {
          return a._createDataStream();
        }
      };
    }
    _createDataStream() {
      if (!this._dataStream) {
        if (this._isEnded) return cN.EMPTY;
        this._dataStream = new Z2e();
      }
      return this._dataStream.createIterable();
    }
    emitData(e) {
      this._isEnded || this._dataStream?.emitData(e);
    }
    endExecution(e) {
      e && (this._commandLine = e), this._dataStream?.endExecution(), this._isEnded = !0;
    }
    async flush() {
      this._dataStream && (await this._dataStream.flush(), this._dataStream.dispose(), this._dataStream = void 0);
    }
  },
  Z2e = class extends pe {
    constructor() {
      super(...arguments), this._iterables = [], this._emitters = [];
    }
    createIterable() {
      this._barrier || (this._barrier = new Cr());
      const e = this._barrier,
        n = new cN(async a => {
          this._emitters.push(a), await e.wait();
        });
      return this._iterables.push(n), n;
    }
    emitData(e) {
      for (const n of this._emitters) n.emitOne(e);
    }
    endExecution() {
      this._barrier?.open();
    }
    async flush() {
      await Promise.all(this._iterables.map(e => e.toPromise()));
    }
  };
function h1(e) {
  return e.split(`
`).map(n => n.trim()).filter(n => n.length > 0);
}
function BW(e, n) {
  if (e.length === 0) return !1;
  const a = [...e],
    r = h1(n.value);
  if (a && a.length > 0) {
    for (; a.length > 0 && a[0] === r[0];) a.shift(), r.shift();
    if (r.length === 0) return {
      unresolvedCommandLines: a
    };
  }
  return !1;
}
T();