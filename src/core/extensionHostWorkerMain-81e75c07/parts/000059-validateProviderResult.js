function validateProviderResult(e) {
  if (extensionResultIsMatch(e)) {
    if (Array.isArray(e.ranges)) {
      if (!Array.isArray(e.preview.matches)) return console.warn("INVALID - A text search provider match's`ranges` and`matches` properties must have the same type."), !1;
      if (e.preview.matches.length !== e.ranges.length) return console.warn("INVALID - A text search provider match's`ranges` and`matches` properties must have the same length."), !1;
    } else if (Array.isArray(e.preview.matches)) return console.warn("INVALID - A text search provider match's`ranges` and`matches` properties must have the same length."), !1;
  }
  return !0;
}
function extensionResultIsMatch(e) {
  return !!e.preview;
}
var FolderQuerySearchTree = class extends TernarySearchTree {
    constructor(e, a, n = () => !1) {
      const t = new UriIterator(n, () => !1);
      super(t);
      const s = new ResourceMap();
      e.forEach((r, o) => {
        const i = r.folder.with({
          query: "",
          fragment: ""
        });
        s.has(i) ? s.get(i).push({
          fq: r,
          i: o
        }) : s.set(i, [{
          fq: r,
          i: o
        }]);
      }), s.forEach((r, o) => {
        const i = new Map();
        for (const l of r) {
          const m = a(l.fq, l.i);
          i.set(this.encodeKey(l.fq.folder), m);
        }
        super.set(o, i);
      });
    }
    findQueryFragmentAwareSubstr(e) {
      const a = super.findSubstr(e.with({
        query: "",
        fragment: ""
      }));
      if (!a) return;
      const n = this.encodeKey(e);
      return a.get(n);
    }
    forEachFolderQueryInfo(e) {
      return this.forEach(a => a.forEach(n => e(n)));
    }
    encodeKey(e) {
      let a = "";
      return e.query && (a += e.query), e.fragment && (a += "#" + e.fragment), a;
    }
  },
  FileSearchEngine = class {
    constructor(e, a, n) {
      this.config = e, this.provider = a, this.sessionLifecycle = n, this.isLimitHit = !1, this.resultCount = 0, this.isCanceled = !1, this.filePattern = e.filePattern, this.includePattern = e.includePattern && parse4(e.includePattern), this.maxResults = e.maxResults || void 0, this.exists = e.exists, this.activeCancellationTokens = new Set(), this.globalExcludePattern = e.excludePattern && parse4(e.excludePattern);
    }
    cancel() {
      this.isCanceled = !0, this.activeCancellationTokens.forEach(e => e.cancel()), this.activeCancellationTokens = new Set();
    }
    search(e) {
      const a = this.config.folderQueries || [];
      return new Promise((n, t) => {
        const s = r => {
          this.resultCount++, e(r);
        };
        if (this.isCanceled) return n({
          limitHit: this.isLimitHit
        });
        this.config.extraFileResources && this.config.extraFileResources.forEach(r => {
          const o = r.toString(),
            i = basename(o);
          this.globalExcludePattern && this.globalExcludePattern(o, i) || this.matchFile(s, {
            base: r,
            basename: i
          });
        }), this.doSearch(a, s).then(r => {
          n({
            limitHit: this.isLimitHit,
            stats: r || void 0
          });
        }, r => {
          t(new Error(toErrorMessage(r)));
        });
      });
    }
    async doSearch(e, a) {
      const n = new CancellationTokenSource(),
        t = e.map(m => this.getSearchOptionsForFolder(m)),
        s = this.provider instanceof OldFileSearchProviderConverter ? this.sessionLifecycle?.tokenSource.token : this.sessionLifecycle?.obj,
        r = {
          folderOptions: t,
          maxResults: this.config.maxResults ?? DEFAULT_MAX_SEARCH_RESULTS,
          session: s,
          maxDepth: this.config.maxDepth
        },
        o = m => {
          const d = new QueryGlobTester(this.config, m),
            c = !d.hasSiblingExcludeClauses();
          return {
            queryTester: d,
            noSiblingsClauses: c,
            folder: m.folder,
            tree: this.initDirectoryTree()
          };
        },
        i = new FolderQuerySearchTree(e, o);
      let l;
      try {
        this.activeCancellationTokens.add(n), l = StopWatch.create();
        const m = await this.provider.provideFileSearchResults(this.config.filePattern || "", r, n.token),
          d = l.elapsed(),
          c = StopWatch.create();
        return this.isCanceled && !this.isLimitHit || (m && m.forEach(u => {
          const _ = i.findQueryFragmentAwareSubstr(u),
            T = posix.relative(_.folder.path, u.path);
          if (_.noSiblingsClauses) {
            const v = basename(u.path);
            this.matchFile(a, {
              base: _.folder,
              relativePath: T,
              basename: v
            });
            return;
          }
          this.addDirectoryEntries(_.tree, _.folder, T, a);
        }), this.isCanceled && !this.isLimitHit) ? null : (i.forEachFolderQueryInfo(u => {
          this.matchDirectoryTree(u.tree, u.queryTester, a);
        }), {
          providerTime: d,
          postProcessTime: c.elapsed()
        });
      } finally {
        n.dispose(), this.activeCancellationTokens.delete(n);
      }
    }
    getSearchOptionsForFolder(e) {
      const a = resolvePatternsForProvider(this.config.includePattern, e.includePattern);
      let n = e.excludePattern?.map(s => ({
        folder: s.folder,
        patterns: resolvePatternsForProvider(this.config.excludePattern, s.pattern)
      }));
      n?.length || (n = [{
        folder: void 0,
        patterns: resolvePatternsForProvider(this.config.excludePattern, void 0)
      }]);
      const t = excludeToGlobPattern(n);
      return {
        folder: e.folder,
        excludes: t,
        includes: a,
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
    }, a, n, t) {
      if (n === this.filePattern) {
        const r = basename(this.filePattern);
        this.matchFile(t, {
          base: a,
          relativePath: this.filePattern,
          basename: r
        });
      }
      function s(r) {
        const o = basename(r),
          i = dirname(r);
        let l = e[i];
        l || (l = e[i] = [], s(i)), l.push({
          base: a,
          relativePath: r,
          basename: o
        });
      }
      s(n);
    }
    matchDirectoryTree({
      rootEntries: e,
      pathToEntries: a
    }, n, t) {
      const s = this,
        r = this.filePattern;
      function o(i) {
        const l = hasSiblingFn(() => i.map(m => m.basename));
        for (let m = 0, d = i.length; m < d; m++) {
          const c = i[m],
            {
              relativePath: u,
              basename: _
            } = c;
          if (n.matchesExcludesSync(u, _, r !== _ ? l : void 0)) continue;
          const T = a[u];
          if (T) o(T);else {
            if (u === r) continue;
            s.matchFile(t, c);
          }
          if (s.isLimitHit) break;
        }
      }
      o(e);
    }
    matchFile(e, a) {
      (!this.includePattern || a.relativePath && this.includePattern(a.relativePath, a.basename)) && ((this.exists || this.maxResults && this.resultCount >= this.maxResults) && (this.isLimitHit = !0, this.cancel()), this.isLimitHit || e(a));
    }
  },
  SessionLifecycle = class {
    constructor() {
      this._obj = new Object(), this.tokenSource = new CancellationTokenSource();
    }
    get obj() {
      if (this._obj) return this._obj;
      throw new Error("Session object has been dereferenced.");
    }
    cancel() {
      this.tokenSource.cancel(), this._obj = void 0;
    }
  },
  _FileSearchManager = class _s {
    constructor() {
      this.sessions = new Map();
    }
    fileSearch(a, n, t, s) {
      const r = this.getSessionTokenSource(a.cacheKey),
        o = new FileSearchEngine(a, n, r);
      let i = 0;
      const l = m => {
        i += m.length, t(m.map(d => this.rawMatchToSearchItem(d)));
      };
      return this.doSearch(o, _s.BATCH_SIZE, l, s).then(m => ({
        limitHit: m.limitHit,
        stats: m.stats ? {
          fromCache: !1,
          type: "fileSearchProvider",
          resultCount: i,
          detailStats: m.stats
        } : void 0,
        messages: []
      }));
    }
    clearCache(a) {
      this.sessions.get(a)?.cancel(), this.sessions.delete(a);
    }
    getSessionTokenSource(a) {
      if (a) return this.sessions.has(a) || this.sessions.set(a, new SessionLifecycle()), this.sessions.get(a);
    }
    rawMatchToSearchItem(a) {
      return a.relativePath ? {
        resource: joinPath(a.base, a.relativePath)
      } : {
        resource: a.base
      };
    }
    doSearch(a, n, t, s) {
      const r = s.onCancellationRequested(() => {
          a.cancel();
        }),
        o = l => {
          l && (i.push(l), n > 0 && i.length >= n && (t(i), i = []));
        };
      let i = [];
      return a.search(o).then(l => (i.length && t(i), r.dispose(), l), l => (i.length && t(i), r.dispose(), Promise.reject(l)));
    }
  };
_FileSearchManager.BATCH_SIZE = 512;
var FileSearchManager = _FileSearchManager,
  TextSearchManager = class {
    constructor(e, a, n) {
      this.queryProviderPair = e, this.fileUtils = a, this.processType = n, this.collector = null, this.isLimitHit = !1, this.resultCount = 0;
    }
    get query() {
      return this.queryProviderPair.query;
    }
    search(e, a) {
      const n = this.query.folderQueries || [],
        t = new CancellationTokenSource(a);
      return new Promise((s, r) => {
        this.collector = new TextSearchResultsCollector(e);
        let o = !1;
        const i = (l, m) => {
          if (!o && !this.isLimitHit) {
            const d = this.resultSize(l);
            l instanceof TextSearchMatch2 && typeof this.query.maxResults == "number" && this.resultCount + d > this.query.maxResults && (this.isLimitHit = !0, o = !0, t.cancel(), l = this.trimResultToSize(l, this.query.maxResults - this.resultCount));
            const c = this.resultSize(l);
            this.resultCount += c;
            const u = l instanceof TextSearchMatch2;
            (c > 0 || !u) && this.collector.add(l, m);
          }
        };
        this.doSearch(n, i, t.token).then(l => {
          t.dispose(), this.collector.flush(), s({
            limitHit: this.isLimitHit || l?.limitHit,
            failed: l?.failed,
            messages: this.getMessagesFromResults(l),
            stats: {
              type: this.processType
            }
          });
        }, l => {
          t.dispose();
          const m = toErrorMessage(l);
          r(new Error(m));
        });
      });
    }
    getMessagesFromResults(e) {
      return e?.message ? Array.isArray(e.message) ? e.message : [e.message] : [];
    }
    resultSize(e) {
      return e instanceof TextSearchMatch2 ? Array.isArray(e.ranges) ? e.ranges.length : 1 : 0;
    }
    trimResultToSize(e, a) {
      return new TextSearchMatch2(e.uri, e.ranges.slice(0, a), e.previewText);
    }
    async doSearch(e, a, n) {
      const t = new FolderQuerySearchTree(e, (m, d) => ({
          queryTester: new QueryGlobTester(this.query, m),
          folder: m.folder,
          folderIdx: d
        }), () => !0),
        s = [],
        r = {
          report: m => {
            if (m.uri === void 0) throw Error("Text search result URI is undefined. Please check provider implementation.");
            const d = t.findQueryFragmentAwareSubstr(m.uri),
              c = d.folder.scheme === Schemas.file ? hasSiblingPromiseFn(() => this.fileUtils.readdir(dirname2(m.uri))) : void 0,
              u = relativePath(d.folder, m.uri);
            if (u) {
              const _ = d.queryTester.includedInQuery(u, basename(u), c);
              isThenable(_) ? s.push(_.then(T => {
                T && a(m, d.folderIdx);
              })) : _ && a(m, d.folderIdx);
            }
          }
        },
        i = {
          folderOptions: e.map(m => this.getSearchOptionsForFolder(m)),
          maxFileSize: this.query.maxFileSize,
          maxResults: this.query.maxResults ?? DEFAULT_MAX_SEARCH_RESULTS,
          previewOptions: this.query.previewOptions ?? DEFAULT_TEXT_SEARCH_PREVIEW_OPTIONS,
          surroundingContext: this.query.surroundingContext ?? 0
        };
      "usePCRE2" in this.query && (i.usePCRE2 = this.query.usePCRE2);
      const l = await this.queryProviderPair.provider.provideTextSearchResults(patternInfoToQuery(this.queryProviderPair.query.contentPattern), i, r, n);
      return s.length && (await Promise.all(s)), l;
    }
    getSearchOptionsForFolder(e) {
      const a = resolvePatternsForProvider(this.query.includePattern, e.includePattern);
      let n = e.excludePattern?.map(r => ({
        folder: r.folder,
        patterns: resolvePatternsForProvider(this.query.excludePattern, r.pattern)
      }));
      (!n || n.length === 0) && (n = [{
        folder: void 0,
        patterns: resolvePatternsForProvider(this.query.excludePattern, void 0)
      }]);
      const t = excludeToGlobPattern(n);
      return {
        folder: URI.from(e.folder),
        excludes: t,
        includes: a,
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
function patternInfoToQuery(e) {
  return {
    isCaseSensitive: e.isCaseSensitive || !1,
    isRegExp: e.isRegExp || !1,
    isWordMatch: e.isWordMatch || !1,
    isMultiline: e.isMultiline || !1,
    pattern: e.pattern
  };
}
var TextSearchResultsCollector = class {
  constructor(e) {
    this._onResult = e, this._currentFolderIdx = -1, this._currentFileMatch = null, this._batchedCollector = new BatchedCollector(512, a => this.sendItems(a));
  }
  add(e, a) {
    this._currentFileMatch && (this._currentFolderIdx !== a || !isEqual(this._currentUri, e.uri)) && (this.pushToCollector(), this._currentFileMatch = null), this._currentFileMatch || (this._currentFolderIdx = a, this._currentFileMatch = {
      resource: e.uri,
      results: []
    }), this._currentFileMatch.results.push(extensionResultToFrontendResult(e));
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
function extensionResultToFrontendResult(e) {
  return e instanceof TextSearchMatch2 ? {
    previewText: e.previewText,
    rangeLocations: e.ranges.map(a => ({
      preview: {
        startLineNumber: a.previewRange.start.line,
        startColumn: a.previewRange.start.character,
        endLineNumber: a.previewRange.end.line,
        endColumn: a.previewRange.end.character
      },
      source: {
        startLineNumber: a.sourceRange.start.line,
        startColumn: a.sourceRange.start.character,
        endLineNumber: a.sourceRange.end.line,
        endColumn: a.sourceRange.end.character
      }
    }))
  } : {
    text: e.text,
    lineNumber: e.lineNumber
  };
}
var _BatchedCollector = class Rt {
  constructor(a, n) {
    this.maxBatchSize = a, this.cb = n, this.totalNumberCompleted = 0, this.batch = [], this.batchSize = 0;
  }
  addItem(a, n) {
    a && this.addItemToBatch(a, n);
  }
  addItems(a, n) {
    a && this.addItemsToBatch(a, n);
  }
  addItemToBatch(a, n) {
    this.batch.push(a), this.batchSize += n, this.onUpdate();
  }
  addItemsToBatch(a, n) {
    this.batch = this.batch.concat(a), this.batchSize += n, this.onUpdate();
  }
  onUpdate() {
    this.totalNumberCompleted < Rt.START_BATCH_AFTER_COUNT ? this.flush() : this.batchSize >= this.maxBatchSize ? this.flush() : this.timeoutHandle || (this.timeoutHandle = setTimeout(() => {
      this.flush();
    }, Rt.TIMEOUT));
  }
  flush() {
    this.batchSize && (this.totalNumberCompleted += this.batchSize, this.cb(this.batch), this.batch = [], this.batchSize = 0, this.timeoutHandle && (clearTimeout(this.timeoutHandle), this.timeoutHandle = 0));
  }
};
_BatchedCollector.TIMEOUT = 4e3, _BatchedCollector.START_BATCH_AFTER_COUNT = 50;
var BatchedCollector = _BatchedCollector,
  IExtHostSearch = createDecorator("IExtHostSearch"),
  ExtHostSearch = class {
    constructor(e, a, n) {
      this.extHostRpc = e, this._uriTransformer = a, this._logService = n, this._handlePool = 0, this._textSearchProvider = new Map(), this._textSearchUsedSchemes = new Set(), this._aiTextSearchUsedSchemes = new Set(), this._fileSearchProvider = new Map(), this._fileSearchUsedSchemes = new Set(), this._fileSearchManager = new FileSearchManager(), this._proxy = this.extHostRpc.getProxy(MainContext.MainThreadSearch);
    }
    _transformScheme(e) {
      return this._uriTransformer.transformOutgoingScheme(e);
    }
    registerTextSearchProviderOld(e, a) {
      if (this._textSearchUsedSchemes.has(e)) throw new Error(`a text search provider for the scheme '${e}' is already registered`);
      this._textSearchUsedSchemes.add(e);
      const n = this._handlePool++;
      return this._textSearchProvider.set(n, new OldTextSearchProviderConverter(a)), this._proxy.$registerTextSearchProvider(n, this._transformScheme(e)), toDisposable(() => {
        this._textSearchUsedSchemes.delete(e), this._textSearchProvider.delete(n), this._proxy.$unregisterProvider(n);
      });
    }
    registerTextSearchProvider(e, a) {
      if (this._textSearchUsedSchemes.has(e)) throw new Error(`a text search provider for the scheme '${e}' is already registered`);
      this._textSearchUsedSchemes.add(e);
      const n = this._handlePool++;
      return this._textSearchProvider.set(n, a), this._proxy.$registerTextSearchProvider(n, this._transformScheme(e)), toDisposable(() => {
        this._textSearchUsedSchemes.delete(e), this._textSearchProvider.delete(n), this._proxy.$unregisterProvider(n);
      });
    }
    registerAITextSearchProvider(e, a) {
      if (this._aiTextSearchUsedSchemes.has(e)) throw new Error(`an AI text search provider for the scheme '${e}' is already registered`);
      return this._aiTextSearchUsedSchemes.add(e), toDisposable(() => {
        this._aiTextSearchUsedSchemes.delete(e);
      });
    }
    registerFileSearchProviderOld(e, a) {
      if (this._fileSearchUsedSchemes.has(e)) throw new Error(`a file search provider for the scheme '${e}' is already registered`);
      this._fileSearchUsedSchemes.add(e);
      const n = this._handlePool++;
      return this._fileSearchProvider.set(n, new OldFileSearchProviderConverter(a)), this._proxy.$registerFileSearchProvider(n, this._transformScheme(e)), toDisposable(() => {
        this._fileSearchUsedSchemes.delete(e), this._fileSearchProvider.delete(n), this._proxy.$unregisterProvider(n);
      });
    }
    registerFileSearchProvider(e, a) {
      if (this._fileSearchUsedSchemes.has(e)) throw new Error(`a file search provider for the scheme '${e}' is already registered`);
      this._fileSearchUsedSchemes.add(e);
      const n = this._handlePool++;
      return this._fileSearchProvider.set(n, a), this._proxy.$registerFileSearchProvider(n, this._transformScheme(e)), toDisposable(() => {
        this._fileSearchUsedSchemes.delete(e), this._fileSearchProvider.delete(n), this._proxy.$unregisterProvider(n);
      });
    }
    $provideFileSearchResults(e, a, n, t) {
      const s = reviveQuery(n),
        r = this._fileSearchProvider.get(e);
      if (r) return this._fileSearchManager.fileSearch(s, r, o => {
        this._proxy.$handleFileMatch(e, a, o.map(i => i.resource));
      }, t);
      throw new Error("unknown provider: " + e);
    }
    async doInternalFileSearchWithCustomCallback(e, a, n) {
      return {
        messages: []
      };
    }
    $clearCache(e) {
      return this._fileSearchManager.clearCache(e), Promise.resolve(void 0);
    }
    $provideTextSearchResults(e, a, n, t) {
      const s = this._textSearchProvider.get(e);
      if (!s || !s.provideTextSearchResults) throw new Error(`Unknown Text Search Provider ${e}`);
      const r = reviveQuery(n);
      return this.createTextSearchManager(r, s).search(i => this._proxy.$handleTextMatch(e, a, i), t);
    }
    $enableExtensionHostSearch() {}
    async $runRipgrepRaw(e, a) {
      throw new Error("Raw ripgrep not implemented in this host");
    }
    createTextSearchManager(e, a) {
      return new TextSearchManager({
        query: e,
        provider: a
      }, {
        readdir: n => Promise.resolve([]),
        toCanonicalName: n => n
      }, "textSearchProvider");
    }
  };
ExtHostSearch = __decorate([__param(0, IExtHostRpcService), __param(1, IURITransformerService), __param(2, ILogService)], ExtHostSearch);
function reviveQuery(e) {
  return {
    ...e,
    folderQueries: e.folderQueries && e.folderQueries.map(reviveFolderQuery),
    extraFileResources: e.extraFileResources && e.extraFileResources.map(a => URI.revive(a))
  };
}
function reviveFolderQuery(e) {
  return revive(e);
}
var ExtHostWindow = class {
  constructor(e, a) {
    this._onDidChangeWindowState = new Emitter(), this.onDidChangeWindowState = this._onDidChangeWindowState.event, this._state = ExtHostWindow.InitialState, e.handle && (this._nativeHandle = decodeBase64(e.handle).buffer), this._proxy = a.getProxy(MainContext.MainThreadWindow), this._proxy.$getInitialState().then(({
      isFocused: n,
      isActive: t
    }) => {
      this.onDidChangeWindowProperty("focused", n), this.onDidChangeWindowProperty("active", t);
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
    this._nativeHandle = e ? decodeBase64(e).buffer : void 0;
  }
  $onDidChangeWindowFocus(e) {
    this.onDidChangeWindowProperty("focused", e);
  }
  $onDidChangeWindowActive(e) {
    this.onDidChangeWindowProperty("active", e);
  }
  onDidChangeWindowProperty(e, a) {
    a !== this._state[e] && (this._state = {
      ...this._state,
      [e]: a
    }, this._onDidChangeWindowState.fire(this._state));
  }
  openUri(e, a) {
    let n;
    if (typeof e == "string") {
      n = e;
      try {
        e = URI.parse(e);
      } catch {
        return Promise.reject(`Invalid uri - '${e}'`);
      }
    }
    return isFalsyOrWhitespace(e.scheme) ? Promise.reject("Invalid scheme - cannot be empty") : e.scheme === Schemas.command ? Promise.reject(`Invalid scheme '${e.scheme}'`) : this._proxy.$openUri(e, n, a);
  }
  async asExternalUri(e, a) {
    if (isFalsyOrWhitespace(e.scheme)) return Promise.reject("Invalid scheme - cannot be empty");
    const n = await this._proxy.$asExternalUri(e, a);
    return URI.from(n);
  }
};
ExtHostWindow.InitialState = {
  focused: !0,
  active: !0
}, ExtHostWindow = __decorate([__param(0, IExtHostInitDataService), __param(1, IExtHostRpcService)], ExtHostWindow);
var IExtHostWindow = createDecorator("IExtHostWindow"),
  ExtHostLoggerService = class extends AbstractLoggerService {
    constructor(e, a) {
      super(a.logLevel, a.logsLocation, a.loggers.map(n => revive(n))), this._proxy = e.getProxy(MainContext.MainThreadLogger);
    }
    $setLogLevel(e, a) {
      a ? this.setLogLevel(URI.revive(a), e) : this.setLogLevel(e);
    }
    $flushLogs() {
      for (const e of this.getRegisteredLoggers()) this.getLogger(e.resource)?.flush();
    }
    setVisibility(e, a) {
      super.setVisibility(e, a), this._proxy.$setVisibility(e, a);
    }
    doCreateLogger(e, a, n) {
      return new Logger(this._proxy, e, a, n);
    }
  };
ExtHostLoggerService = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostInitDataService)], ExtHostLoggerService);
var Logger = class extends AbstractMessageLogger {
    constructor(e, a, n, t) {
      super(t?.logLevel === "always"), this.proxy = e, this.file = a, this.isLoggerCreated = !1, this.buffer = [], this.setLevel(n), this.proxy.$createLogger(a, t).then(() => {
        this.doLog(this.buffer), this.isLoggerCreated = !0;
      });
    }
    log(e, a) {
      const n = [[e, a]];
      this.isLoggerCreated ? this.doLog(n) : this.buffer.push(...n);
    }
    doLog(e) {
      this.proxy.$log(this.file, e);
    }
    flush() {
      this.proxy.$flush(this.file);
    }
  },
  INTERNAL_AUTH_PROVIDER_PREFIX = "__",
  IAuthenticationService = createDecorator("IAuthenticationService"),
  IAuthenticationExtensionsService = createDecorator("IAuthenticationExtensionsService"),
  IExtHostAuthentication = createDecorator("IExtHostAuthentication"),
  ExtHostAuthentication = class {
    constructor(e) {
      this._authenticationProviders = new Map(), this._onDidChangeSessions = new Emitter(), this._getSessionTaskSingler = new TaskSingler(), this._proxy = e.getProxy(MainContext.MainThreadAuthentication);
    }
    getExtensionScopedSessionsEvent(e) {
      const a = e.toLowerCase();
      return Event2.chain(this._onDidChangeSessions.event, n => n.filter(t => !t.extensionIdFilter || t.extensionIdFilter.includes(a)).map(t => ({
        provider: t.provider
      })));
    }
    async getSession(e, a, n, t = {}) {
      const s = ExtensionIdentifier.toKey(e.identifier),
        r = [...n].sort().join(" "),
        i = Object.keys(t).sort().map(l => `${l}:${!!t[l]}`).join(", ");
      return await this._getSessionTaskSingler.getOrCreate(`${s} ${a} ${r} ${i}`, async () => {
        await this._proxy.$ensureProvider(a);
        const l = e.displayName || e.name;
        return this._proxy.$getSession(a, n, s, l, t);
      });
    }
    async getAccounts(e) {
      return await this._proxy.$ensureProvider(e), await this._proxy.$getAccounts(e);
    }
    async removeSession(e, a) {
      const n = this._authenticationProviders.get(e);
      return n ? n.provider.removeSession(a) : this._proxy.$removeSession(e, a);
    }
    registerAuthenticationProvider(e, a, n, t) {
      if (this._authenticationProviders.get(e)) throw new Error(`An authentication provider with id '${e}' is already registered.`);
      this._authenticationProviders.set(e, {
        label: a,
        provider: n,
        options: t ?? {
          supportsMultipleAccounts: !1
        }
      });
      const s = n.onDidChangeSessions(r => this._proxy.$sendDidChangeSessions(e, r));
      return this._proxy.$registerAuthenticationProvider(e, a, t?.supportsMultipleAccounts ?? !1), new Disposable2(() => {
        s.dispose(), this._authenticationProviders.delete(e), this._proxy.$unregisterAuthenticationProvider(e);
      });
    }
    async $createSession(e, a, n) {
      const t = this._authenticationProviders.get(e);
      if (t) return await t.provider.createSession(a, n);
      throw new Error(`Unable to find authentication provider with handle: ${e}`);
    }
    async $removeSession(e, a) {
      const n = this._authenticationProviders.get(e);
      if (n) return await n.provider.removeSession(a);
      throw new Error(`Unable to find authentication provider with handle: ${e}`);
    }
    async $getSessions(e, a, n) {
      const t = this._authenticationProviders.get(e);
      if (t) return await t.provider.getSessions(a, n);
      throw new Error(`Unable to find authentication provider with handle: ${e}`);
    }
    $onDidChangeAuthenticationSessions(e, a, n) {
      return e.startsWith(INTERNAL_AUTH_PROVIDER_PREFIX) || this._onDidChangeSessions.fire({
        provider: {
          id: e,
          label: a
        },
        extensionIdFilter: n
      }), Promise.resolve();
    }
  };
ExtHostAuthentication = __decorate([__param(0, IExtHostRpcService)], ExtHostAuthentication);
var TaskSingler = class {
    constructor() {
      this._inFlightPromises = new Map();
    }
    getOrCreate(e, a) {
      const n = this._inFlightPromises.get(e);
      if (n) return n;
      const t = a().finally(() => this._inFlightPromises.delete(e));
      return this._inFlightPromises.set(e, t), t;
    }
  },
  IExtHostTerminalShellIntegration = createDecorator("IExtHostTerminalShellIntegration"),
  ExtHostTerminalShellIntegration = class extends Disposable {
    constructor(e, a) {
      super(), this._extHostTerminalService = a, this._activeShellIntegrations = new Map(), this._onDidChangeTerminalShellIntegration = this._register(new Emitter()), this.onDidChangeTerminalShellIntegration = this._onDidChangeTerminalShellIntegration.event, this._onDidStartTerminalShellExecution = this._register(new Emitter()), this.onDidStartTerminalShellExecution = this._onDidStartTerminalShellExecution.event, this._onDidEndTerminalShellExecution = this._register(new Emitter()), this.onDidEndTerminalShellExecution = this._onDidEndTerminalShellExecution.event, this._proxy = e.getProxy(MainContext.MainThreadTerminalShellIntegration), this._register(toDisposable(() => {
        for (const [n, t] of this._activeShellIntegrations) t.dispose();
        this._activeShellIntegrations.clear();
      }));
    }
    $shellIntegrationChange(e) {
      const a = this._extHostTerminalService.getTerminalById(e);
      if (!a) return;
      const n = a.value;
      let t = this._activeShellIntegrations.get(e);
      t || (t = new InternalTerminalShellIntegration(a.value, this._onDidStartTerminalShellExecution), this._activeShellIntegrations.set(e, t), t.store.add(a.onWillDispose(() => this._activeShellIntegrations.get(e)?.dispose())), t.store.add(t.onDidRequestShellExecution(s => this._proxy.$executeCommand(e, s))), t.store.add(t.onDidRequestEndExecution(s => this._onDidEndTerminalShellExecution.fire(s))), t.store.add(t.onDidRequestChangeShellIntegration(s => this._onDidChangeTerminalShellIntegration.fire(s))), a.shellIntegration = t.value), this._onDidChangeTerminalShellIntegration.fire({
        terminal: n,
        shellIntegration: t.value
      });
    }
    $shellExecutionStart(e, a, n, t, s) {
      this._activeShellIntegrations.has(e) || this.$shellIntegrationChange(e);
      const r = {
        value: a,
        confidence: n,
        isTrusted: t
      };
      this._activeShellIntegrations.get(e)?.startShellExecution(r, URI.revive(s));
    }
    $shellExecutionEnd(e, a, n, t, s) {
      const r = {
        value: a,
        confidence: n,
        isTrusted: t
      };
      this._activeShellIntegrations.get(e)?.endShellExecution(r, s);
    }
    $shellExecutionData(e, a) {
      this._activeShellIntegrations.get(e)?.emitData(a);
    }
    $shellEnvChange(e, a, n, t) {
      this._activeShellIntegrations.get(e)?.setEnv(a, n, t);
    }
    $cwdChange(e, a) {
      this._activeShellIntegrations.get(e)?.setCwd(URI.revive(a));
    }
    $closeTerminal(e) {
      this._activeShellIntegrations.get(e)?.dispose(), this._activeShellIntegrations.delete(e);
    }
  };
ExtHostTerminalShellIntegration = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostTerminalService)], ExtHostTerminalShellIntegration);