var uft = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.modelService = t, this.editorService = e, this.logService = n, this.extensionService = i, this.fileService = r, this.uriIdentityService = s, this.metricsService = o, this.fileSearchProviders = new Map(), this.textSearchProviders = new Map(), this.deferredFileSearchesByScheme = new Map(), this.deferredTextSearchesByScheme = new Map(), this.loggedSchemesMissingProviders = new Set(), this.sortedFileSearchSequencer = new HOe();
  }
  registerSearchResultProvider(t, e, n) {
    let i, r;
    if (e === 0) i = this.fileSearchProviders, r = this.deferredFileSearchesByScheme;else if (e === 1) i = this.textSearchProviders, r = this.deferredTextSearchesByScheme;else throw new Error("Unknown SearchProviderType");
    return i.set(t, n), r.has(t) && (r.get(t).complete(n), r.delete(t)), On(() => {
      i.get(t) === n && i.delete(t);
    });
  }
  async textSearch(t, e, n) {
    const i = this.textSearchSplitSyncAsync(t, e, n),
      r = i.syncResults,
      s = await i.asyncResults;
    return {
      limitHit: s.limitHit || r.limitHit,
      results: [...s.results, ...r.results],
      messages: [...s.messages, ...r.messages]
    };
  }
  openEditorsTextSearch(t, e, n) {
    const i = this.getOpenEditorResults(t);
    if (n) for (const s of xm([...i.results.values()])) n(s);
    const r = {
      results: xm([...i.results.values()]),
      limitHit: i.limitHit ?? !1,
      messages: []
    };
    return Promise.resolve(r);
  }
  textSearchSplitSyncAsync(t, e, n, i, r) {
    const s = this.getOpenEditorResults(t);
    return n && xm([...s.results.values()]).filter(l => !(i && i.has(l.resource))).forEach(n), {
      syncResults: {
        results: xm([...s.results.values()]),
        limitHit: s.limitHit ?? !1,
        messages: []
      },
      asyncResults: (async () => {
        const l = (await r) ?? new lZ(),
          c = u => {
            sdl(u) ? !s.results.has(u.resource) && !l.has(u.resource) && n && n(u) : n && n(u), szk(u) && this.logService.debug("SearchService#search", u.message);
          };
        return await this.doSearch(t, e, c);
      })()
    };
  }
  fileSearch(t, e) {
    return this.doSearch(t, e);
  }
  schemeHasFileSearchProvider(t) {
    return this.fileSearchProviders.has(t);
  }
  recordRipgrepInvocation(t) {
    try {
      const e = new Set();
      for (const r of t.folderQueries ?? []) e.add(r.folder.scheme);
      let n, i;
      switch (t.type) {
        case 1:
          n = "file", i = t.filePattern?.length ?? 0;
          break;
        case 2:
          n = "text", i = t.contentPattern?.pattern?.length ?? 0;
          break;
        default:
          n = "unknown", i = 0;
      }
      P8x({
        timestamp: Date.now(),
        reason: t._reason ?? "unknown",
        queryType: n,
        schemes: [...e].join(","),
        folderCount: t.folderQueries?.length ?? 0,
        useIndex: t.useIndex === !0,
        patternLength: i,
        hasIncludes: t.includePattern !== void 0,
        hasExcludes: t.excludePattern !== void 0
      });
    } catch {}
  }
  doSearch(t, e, n) {
    this.logService.trace("SearchService#search", JSON.stringify(t));
    const i = "log" in t ? t.log : void 0;
    i?.("doSearch:start"), R8x() && this.recordRipgrepInvocation(t);
    const r = this.getSchemesInQuery(t),
      s = [Promise.resolve(null)];
    r.forEach(a => s.push(this.extensionService.activateByEvent(`onSearch:${a}`, void 0, i).finally(() => {
      i?.(`doSearch:afterActivateByEvent:${a}`);
    }))), s.push(this.extensionService.activateByEvent("onSearch:file", void 0, i).finally(() => {
      i?.("doSearch:afterActivateByEvent:file");
    }));
    const o = (async () => {
      try {
        i?.(`doSearch:beforeActivations: ${Array.from(r).join(",")}`), (await Xd(Promise.all(s), this.getProviderReadyTimeoutMs())) === void 0 ? (this.logService.warn(`[SearchService] Extension activation timed out after ${this.getProviderReadyTimeoutMs()}ms`), i?.("doSearch:activationsTimedOut")) : i?.("doSearch:afterActivations");
      } catch (c) {
        this.logService.error("[SearchService] Extension activation failed during search", c);
      }
      try {
        i?.("doSearch:beforeExtensionsRegistered"), (await Xd(this.extensionService.whenInstalledExtensionsRegistered(), this.getProviderReadyTimeoutMs())) === void 0 ? (this.logService.warn(`[SearchService] Extension registration timed out after ${this.getProviderReadyTimeoutMs()}ms`), i?.("doSearch:extensionsRegisteredTimedOut")) : i?.("doSearch:afterExtensionsRegistered");
      } catch (c) {
        this.logService.error("[SearchService] Extension registration failed during search", c);
      }
      if (e && e.isCancellationRequested) return i?.("doSearch:cancellationRequested"), Promise.reject(new Mc());
      const a = c => {
        e && e.isCancellationRequested || (i?.("doSearch:progress"), n?.(c));
      };
      i?.("doSearch:beforeExists");
      let l = await this.searchExistingFolders(t, a, e, i);
      return i?.("doSearch:afterSearchWithProviders"), l = xm(l), l.length ? {
        limitHit: l[0] && l[0].limitHit,
        stats: l[0].stats,
        messages: xm(l.flatMap(c => c.messages)).filter(YYy(c => c.type + c.text + c.trusted)),
        results: l.flatMap(c => c.results)
      } : {
        limitHit: !1,
        results: [],
        messages: []
      };
    })();
    return e ? zN(o, e) : o;
  }
  async searchExistingFolders(t, e, n, i) {
    const r = this.getSortedFileSearchSession(t),
      s = (c, u, d) => {
        const h = () => d?.isCancellationRequested ? Promise.reject(new Mc()) : this.searchWithProviders(c, u, d);
        return r ? this.sortedFileSearchSequencer.queue(r, h) : h();
      },
      o = Promise.all(t.folderQueries.map(c => this.fileService.exists(c.folder).catch(() => !0)));
    if (this.fillsFileSearchCache(t)) {
      const c = await o;
      return i?.("doSearch:afterExists"), t.folderQueries = t.folderQueries.filter((u, d) => c[d]), s(t, e, n);
    }
    const a = {
        ...t
      },
      l = new Al(n);
    try {
      const c = [];
      let u = !1;
      const d = s(a, p => {
        u ? e(p) : c.push(p);
      }, l.token);
      d.catch(() => {});
      const h = await o;
      if (i?.("doSearch:afterExists"), h.every(p => p)) {
        u = !0, c.forEach(e);
        const p = await d;
        return t.useIndex = a.useIndex, p;
      }
      return l.cancel(), t.folderQueries = t.folderQueries.filter((p, f) => h[f]), await s(t, e, n);
    } finally {
      l.dispose();
    }
  }
  fillsFileSearchCache(t) {
    return t.type === 1 && !!t.cacheKey && !t.filePattern;
  }
  getSortedFileSearchSession(t) {
    return t.type === 1 && t.sortByScore && t.filePattern ? t.cacheKey : void 0;
  }
  getSchemesInQuery(t) {
    const e = new Set();
    return t.folderQueries?.forEach(n => e.add(n.folder.scheme)), t.extraFileResources?.forEach(n => e.add(n.scheme)), e;
  }
  async waitForProvider(t, e, n) {
    const i = this.getDeferredTextSearchesByScheme(t);
    n?.(`waitForProvider:scheme=${e}:queryType=${t}:alreadyWaiting=${i.has(e)}`);
    let r = i.get(e);
    r ? n?.(`waitForProvider:scheme=${e}:reusingExistingDeferred`) : (n?.(`waitForProvider:scheme=${e}:creatingNewDeferred`), r = new df(), i.set(e, r)), n?.(`waitForProvider:scheme=${e}:awaitingDeferred`);
    const s = eT.create(!1),
      o = await Xd(r.p, this.getProviderReadyTimeoutMs(e));
    if (this.metricsService?.distribution({
      stat: "searchService.providerWait.duration_ms",
      value: s.elapsed(),
      tags: {
        scheme: e,
        queryType: t === 1 ? "file" : "text",
        outcome: o ? "registered" : "timed_out"
      }
    }), o) return o;
    throw n?.(`waitForProvider:scheme=${e}:timedOut`), new Error(`No search provider registered for scheme: ${e}`);
  }
  getSearchProvider(t) {
    switch (t) {
      case 1:
        return this.fileSearchProviders;
      case 2:
        return this.textSearchProviders;
      default:
        throw new Error(`Unknown query type: ${t}`);
    }
  }
  getDeferredTextSearchesByScheme(t) {
    switch (t) {
      case 1:
        return this.deferredFileSearchesByScheme;
      case 2:
        return this.deferredTextSearchesByScheme;
      default:
        throw new Error(`Unknown query type: ${t}`);
    }
  }
  getIndexedSearchFallbackTimeoutMs() {
    return uft.INDEXED_SEARCH_FALLBACK_TIMEOUT_MS;
  }
  getProviderReadyTimeoutMs(t) {
    return t === Mt.file ? uft.LOCAL_FILE_PROVIDER_READY_TIMEOUT_MS : uft.PROVIDER_READY_TIMEOUT_MS;
  }
  async searchWithProviders(t, e, n) {
    const i = "log" in t ? t.log : void 0,
      r = eT.create(!1),
      s = [];
    let o = !1;
    const a = this.groupFolderQueriesByScheme(t),
      l = [...a.keys()],
      c = l.some(u => this.getSearchProvider(t.type).has(u));
    return i?.(`searchWithProviders:schemes=${l.join(",")},someSchemeHasProvider=${c}`), i?.("searchWithProviders:beforeAllSchemes"), await Promise.all(l.map(async u => {
      if (i?.(`searchWithProviders:scheme:${u}:start`), t.onlyFileScheme && u !== Mt.file) {
        i?.(`searchWithProviders:scheme:${u}:skipped:onlyFileScheme`);
        return;
      }
      const d = a.get(u);
      let h = this.getSearchProvider(t.type).get(u),
        p;
      if (i?.(`searchWithProviders:scheme:${u}:hasProvider=${!!h}`), t.type === 2 && u === Mt.file && t.useIndex === !0 && (p = this.getSearchProvider(t.type).get("file-indexed"), i?.(`searchWithProviders:scheme:${u}:hasIndexedProvider=${!!p}`)), !h) if (c) {
        this.loggedSchemesMissingProviders.has(u) || (this.logService.warn(`No search provider registered for scheme: ${u}. Another scheme has a provider, not waiting for ${u}`), this.loggedSchemesMissingProviders.add(u)), i?.(`searchWithProviders:scheme:${u}:skipped:otherSchemeHasProvider`);
        return;
      } else {
        this.loggedSchemesMissingProviders.has(u) || (this.logService.warn(`No search provider registered for scheme: ${u}, waiting`), this.loggedSchemesMissingProviders.add(u)), i?.(`searchWithProviders:scheme:${u}:waitingForProvider`);
        try {
          h = await this.waitForProvider(t.type, u, i), i?.(`searchWithProviders:scheme:${u}:providerReceived`);
        } catch (_) {
          throw this.logService.error(`[SearchService] Failed waiting for provider for scheme ${u}`, _), i?.(`searchWithProviders:scheme:${u}:providerFailed`), _;
        }
      }
      const f = {
          ...t,
          folderQueries: d
        },
        g = () => {
          switch (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:start:queryType=${t.type}`), t.type) {
            case 1:
              return h.fileSearch(f, n).then(_ => (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:fileSearch:done`), _));
            case 2:
              {
                if (p === void 0) return h.textSearch(f, e, n).then(w => (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:textSearch:done`), w));
                i?.(`searchWithProviders:scheme:${u}:doProviderSearch:usingIndexedProvider`);
                const _ = () => (t.useIndex = !1, i?.(`searchWithProviders:scheme:${u}:doProviderSearch:fallbackToRegular`), h.textSearch(f, e, n).then(w => (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:fallbackTextSearch:done`), w)));
                let b = !1,
                  y = !1;
                const S = w => {
                    b || (sdl(w) && (y = !0), e(w));
                  },
                  k = p.textSearch(f, S, n);
                return Xd(k, this.getIndexedSearchFallbackTimeoutMs()).then(w => w === void 0 ? y ? (o = !0, k) : (b = !0, i?.(`searchWithProviders:scheme:${u}:doProviderSearch:indexedTextSearch:timeout`), _()) : (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:indexedTextSearch:done:failed=${w.failed}`), w.failed === !0 ? _() : (o = !0, w)));
              }
            default:
              return h.textSearch(f, e, n).then(_ => (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:defaultTextSearch:done`), _));
          }
        };
      i?.(`searchWithProviders:scheme:${u}:pushingSearch`), s.push(g()), i?.(`searchWithProviders:scheme:${u}:done`);
    })), i?.("searchWithProviders:afterAllSchemes"), Promise.all(s).then(u => {
      t.type === 2 && t.useIndex === !0 && !o && (t.useIndex = !1);
      const d = r.elapsed();
      return i?.(`searchWithProviders:afterAllCompletes: ${d}ms`), this.logService.trace(`SearchService#search: ${d}ms`), u;
    }, u => {
      const d = r.elapsed();
      this.logService.trace(`SearchService#search: ${d}ms`);
      const h = azk(u);
      throw i?.(`searchWithProviders:afterAllCompletes:error ${h.stack}`), this.logService.trace(`SearchService#searchError: ${h.message}`), h;
    });
  }
  groupFolderQueriesByScheme(t) {
    const e = new Map();
    return t.folderQueries.forEach(n => {
      const i = e.get(n.folder.scheme) || [];
      i.push(n), e.set(n.folder.scheme, i);
    }), e;
  }
  getOpenEditorResults(t) {
    const e = new od(i => this.uriIdentityService.extUri.getComparisonKey(i));
    let n = !1;
    if (t.type === 2) {
      const i = new od();
      for (const s of this.editorService.editors) {
        const o = $m.getCanonicalUri(s, {
            supportSideBySide: Mm.PRIMARY
          }),
          a = $m.getOriginalUri(s, {
            supportSideBySide: Mm.PRIMARY
          });
        o && i.set(o, a ?? o);
      }
      this.modelService.getModels().forEach(s => {
        const o = s.uri;
        if (!o || n) return;
        const a = i.get(o);
        if (!a || s.getLanguageId() === adl && !(t.includePattern && t.includePattern["**/*.code-search"]) || a.scheme !== Mt.untitled && !this.fileService.hasProvider(a) || a.scheme === "git" || !this.matches(a, t)) return;
        const l = (ZR(t.maxResults) ? t.maxResults : oRn) + 1;
        let c = s.findMatches(t.contentPattern.pattern, !1, !!t.contentPattern.isRegExp, !!t.contentPattern.isCaseSensitive, t.contentPattern.isWordMatch ? t.contentPattern.wordSeparators : null, !1, l);
        if (c.length) {
          l && c.length >= l && (n = !0, c = c.slice(0, l - 1));
          const u = new W1f(a);
          e.set(a, u);
          const d = ufb(c, s, t.previewOptions);
          u.results = MBc(d, s, t);
        } else e.set(a, null);
      });
    }
    return {
      results: e,
      limitHit: n
    };
  }
  matches(t, e) {
    return Nls(e, t.fsPath);
  }
  async clearCache(t) {
    const e = Array.from(this.fileSearchProviders.values()).map(n => n && n.clearCache(t));
    await Promise.all(e);
  }
};
uft.INDEXED_SEARCH_FALLBACK_TIMEOUT_MS = 5e3, uft.PROVIDER_READY_TIMEOUT_MS = 5e3, uft.LOCAL_FILE_PROVIDER_READY_TIMEOUT_MS = 6e4, uft = Ae([F(0, ld), F(1, mr), F(2, Ni), F(3, nd), F(4, Vr), F(5, rh)], uft);
var dpu = class extends uft {
  constructor(t, e, n, i, r, s, o) {
    super(t, e, n, i, r, s, o);
  }
};
dpu = Ae([F(0, ld), F(1, mr), F(2, Ni), F(3, nd), F(4, Vr), F(5, rh), F(6, Mh)], dpu), Cn(WCe, dpu, 1), E(), E(), Lt(), qt(), Eo(), To(), sa(), jp(), E(), Lt(), Xn(), fo(), Ve(), hu(), ur(), rB(), zp(), cd(), sh(), G4(), Yi(), Ucs(), wr(), fs();
var dZe = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.workingCopyService = t, this.workingCopyHistoryService = e, this.uriIdentityService = n, this.pathService = i, this.configurationService = r, this.undoRedoService = s, this.contextService = o, this.fileService = a, this.limiter = this._register(new Rx(tJs)), this.resourceExcludeMatcher = this._register(new Mei(() => this._register(new cle(c => this.configurationService.getValue(dZe.SETTINGS.EXCLUDES, {
      resource: c
    }), c => c.affectsConfiguration(dZe.SETTINGS.EXCLUDES), this.contextService, this.configurationService)))), this.pendingAddHistoryEntryOperations = new od(l => this.uriIdentityService.extUri.getComparisonKey(l)), this.workingCopyContentVersion = new od(l => this.uriIdentityService.extUri.getComparisonKey(l)), this.historyEntryContentVersion = new od(l => this.uriIdentityService.extUri.getComparisonKey(l)), this.registerListeners();
  }
  registerListeners() {
    this._register(this.fileService.onDidRunOperation(t => this.onDidRunFileOperation(t))), this._register(this.workingCopyService.onDidChangeContent(t => this.onDidChangeContent(t))), this._register(this.workingCopyService.onDidSave(t => this.onDidSave(t)));
  }
  async onDidRunFileOperation(t) {
    if (!this.shouldTrackHistoryFromFileOperationEvent(t)) return;
    const e = t.resource,
      n = t.target.resource,
      i = await this.workingCopyHistoryService.moveEntries(e, n);
    for (const r of i) {
      const s = this.getContentVersion(r);
      this.historyEntryContentVersion.set(r, s);
    }
  }
  onDidChangeContent(t) {
    const e = this.getContentVersion(t.resource);
    this.workingCopyContentVersion.set(t.resource, e + 1);
  }
  getContentVersion(t) {
    return this.workingCopyContentVersion.get(t) || 0;
  }
  onDidSave(t) {
    if (!this.shouldTrackHistoryFromSaveEvent(t)) return;
    const e = this.getContentVersion(t.workingCopy.resource);
    if (this.historyEntryContentVersion.get(t.workingCopy.resource) === e) return;
    this.pendingAddHistoryEntryOperations.get(t.workingCopy.resource)?.dispose(!0);
    const n = new Al();
    this.pendingAddHistoryEntryOperations.set(t.workingCopy.resource, n), this.limiter.queue(async () => {
      if (n.token.isCancellationRequested) return;
      const i = this.getContentVersion(t.workingCopy.resource);
      let r = t.source;
      t.source || (r = this.resolveSourceFromUndoRedo(t)), await this.workingCopyHistoryService.addEntry({
        resource: t.workingCopy.resource,
        source: r,
        timestamp: t.stat.mtime
      }, n.token), this.historyEntryContentVersion.set(t.workingCopy.resource, i), !n.token.isCancellationRequested && this.pendingAddHistoryEntryOperations.delete(t.workingCopy.resource);
    });
  }
  resolveSourceFromUndoRedo(t) {
    const e = this.undoRedoService.getLastElement(t.workingCopy.resource);
    if (e) return e.code === "undoredo.textBufferEdit" ? void 0 : e.label;
    const n = this.undoRedoService.getElements(t.workingCopy.resource);
    if (n.future.length > 0 || n.past.length > 0) return dZe.UNDO_REDO_SAVE_SOURCE;
  }
  shouldTrackHistoryFromSaveEvent(t) {
    return imI(t) ? this.shouldTrackHistory(t.workingCopy.resource, t.stat) : !1;
  }
  shouldTrackHistoryFromFileOperationEvent(t) {
    return t.isOperation(2) ? this.shouldTrackHistory(t.target.resource, t.target) : !1;
  }
  shouldTrackHistory(t, e) {
    if (t.scheme !== this.pathService.defaultUriScheme && t.scheme !== Mt.vscodeUserData && t.scheme !== Mt.inMemory) return !1;
    const n = 1024 * this.configurationService.getValue(dZe.SETTINGS.SIZE_LIMIT, {
      resource: t
    });
    return e.size > n || this.configurationService.getValue(dZe.SETTINGS.ENABLED, {
      resource: t
    }) === !1 ? !1 : !this.resourceExcludeMatcher.value.matches(t);
  }
};
dZe.SETTINGS = {
  ENABLED: "workbench.localHistory.enabled",
  SIZE_LIMIT: "workbench.localHistory.maxFileSize",
  EXCLUDES: "workbench.localHistory.exclude"
}, dZe.UNDO_REDO_SAVE_SOURCE = NW.registerSource("undoRedo.source", D(13497, null)), dZe = Ae([F(0, i5), F(1, xfe), F(2, rh), F(3, yd), F(4, fi), F(5, N8), F(6, kr), F(7, Vr)], dZe), Ve(), fs(), If(), Sn(), Xn(), Rr(), ao(), yy(), JR(), fo(), hu(), zp(), Xf(), za(), Xi(), cd(), ur(), ho(), Da();
var Kio = class qLt {
  constructor(e, n, i, r, s, o, a, l, c, u, d) {
    this.historyHome = n, this.entryAddedEmitter = i, this.entryChangedEmitter = r, this.entryReplacedEmitter = s, this.entryRemovedEmitter = o, this.options = a, this.fileService = l, this.labelService = c, this.logService = u, this.configurationService = d, this.entries = [], this.whenResolved = void 0, this.workingCopyResource = void 0, this.workingCopyName = void 0, this.historyEntriesFolder = void 0, this.historyEntriesListingFile = void 0, this.historyEntriesNameMatcher = void 0, this.versionId = 0, this.storedVersionId = this.versionId, this.storeLimiter = new Rx(1), this.setWorkingCopy(e);
  }
  setWorkingCopy(e) {
    this.workingCopyResource = e, this.workingCopyName = this.labelService.getUriBasenameLabel(e), this.historyEntriesNameMatcher = new RegExp(`[A-Za-z0-9]{4}${NI(n2(e))}`), this.historyEntriesFolder = this.toHistoryEntriesFolder(this.historyHome, e), this.historyEntriesListingFile = js(this.historyEntriesFolder, qLt.ENTRIES_FILE), this.entries = [], this.whenResolved = void 0;
  }
  toHistoryEntriesFolder(e, n) {
    return js(e, sR(n.toString()).toString(16));
  }
  async addEntry(e = qLt.FILE_SAVED_SOURCE, n = void 0, i = Date.now(), r) {
    let s;
    const o = this.entries.at(-1);
    if (o && o.source === e) {
      const l = this.configurationService.getValue(qLt.SETTINGS.MERGE_PERIOD, {
        resource: this.workingCopyResource
      });
      i - o.timestamp <= l * 1e3 && (s = o);
    }
    let a;
    return s ? a = await this.doReplaceEntry(s, e, n, i, r) : a = await this.doAddEntry(e, n, i, r), this.options.flushOnChange && !r.isCancellationRequested && (await this.store(r)), a;
  }
  async doAddEntry(e, n = void 0, i, r) {
    const s = Pd(this.workingCopyResource),
      o = Pd(this.workingCopyName),
      a = Pd(this.historyEntriesFolder),
      l = `${LMo(void 0, void 0, 4)}${n2(s)}`,
      c = js(a, l);
    await this.fileService.cloneFile(s, c);
    const u = {
      id: l,
      workingCopy: {
        resource: s,
        name: o
      },
      location: c,
      timestamp: i,
      source: e,
      sourceDescription: n
    };
    return this.entries.push(u), this.versionId++, this.entryAddedEmitter.fire({
      entry: u
    }), u;
  }
  async doReplaceEntry(e, n, i = void 0, r, s) {
    const o = Pd(this.workingCopyResource);
    return await this.fileService.cloneFile(o, e.location), e.source = n, e.sourceDescription = i, e.timestamp = r, this.versionId++, this.entryReplacedEmitter.fire({
      entry: e
    }), e;
  }
  async removeEntry(e, n) {
    if (await this.resolveEntriesOnce(), n.isCancellationRequested) return !1;
    const i = this.entries.indexOf(e);
    return i === -1 ? !1 : (await this.deleteEntry(e), this.entries.splice(i, 1), this.versionId++, this.entryRemovedEmitter.fire({
      entry: e
    }), this.options.flushOnChange && !n.isCancellationRequested && (await this.store(n)), !0);
  }
  async updateEntry(e, n, i) {
    await this.resolveEntriesOnce(), !(i.isCancellationRequested || this.entries.indexOf(e) === -1) && (e.source = n.source, this.versionId++, this.entryChangedEmitter.fire({
      entry: e
    }), this.options.flushOnChange && !i.isCancellationRequested && (await this.store(i)));
  }
  async getEntries() {
    await this.resolveEntriesOnce();
    const e = this.configurationService.getValue(qLt.SETTINGS.MAX_ENTRIES, {
      resource: this.workingCopyResource
    });
    return this.entries.length > e ? this.entries.slice(this.entries.length - e) : this.entries;
  }
  async hasEntries(e) {
    return e || (await this.resolveEntriesOnce()), this.entries.length > 0;
  }
  resolveEntriesOnce() {
    return this.whenResolved || (this.whenResolved = this.doResolveEntries()), this.whenResolved;
  }
  async doResolveEntries() {
    const e = await this.resolveEntriesFromDisk();
    for (const n of this.entries) e.set(n.id, n);
    this.entries = Array.from(e.values()).sort((n, i) => n.timestamp - i.timestamp);
  }
  async resolveEntriesFromDisk() {
    const e = Pd(this.workingCopyResource),
      n = Pd(this.workingCopyName),
      [i, r] = await Promise.all([this.readEntriesFile(), this.readEntriesFolder()]),
      s = new Map();
    if (r) for (const o of r) s.set(o.name, {
      id: o.name,
      workingCopy: {
        resource: e,
        name: n
      },
      location: o.resource,
      timestamp: o.mtime,
      source: qLt.FILE_SAVED_SOURCE,
      sourceDescription: void 0
    });
    if (i) for (const o of i.entries) {
      const a = s.get(o.id);
      a && s.set(o.id, {
        ...a,
        timestamp: o.timestamp,
        source: o.source ?? a.source,
        sourceDescription: o.sourceDescription ?? a.sourceDescription
      });
    }
    return s;
  }
  async moveEntries(e, n, i) {
    const r = Date.now(),
      s = this.labelService.getUriLabel(Pd(this.workingCopyResource)),
      o = Pd(this.historyEntriesFolder),
      a = Pd(e.historyEntriesFolder);
    try {
      for (const d of this.entries) await this.fileService.move(d.location, js(a, d.id), !0);
      await this.fileService.del(o, {
        recursive: !0
      });
    } catch (d) {
      if (!this.isFileNotFound(d)) try {
        await this.fileService.move(o, a, !0);
      } catch (h) {
        this.isFileNotFound(h) || this.traceError(h);
      }
    }
    const l = Tk([...this.entries, ...e.entries], d => d.id).sort((d, h) => d.timestamp - h.timestamp),
      c = Pd(e.workingCopyResource);
    this.setWorkingCopy(c);
    const u = Pd(e.workingCopyName);
    for (const d of l) this.entries.push({
      id: d.id,
      location: js(a, d.id),
      source: d.source,
      sourceDescription: d.sourceDescription,
      timestamp: d.timestamp,
      workingCopy: {
        resource: c,
        name: u
      }
    });
    await this.addEntry(n, s, r, i), await this.store(i);
  }
  async store(e) {
    this.shouldStore() && (await this.storeLimiter.queue(async () => {
      if (!(e.isCancellationRequested || !this.shouldStore())) return this.doStore(e);
    }));
  }
  shouldStore() {
    return this.storedVersionId !== this.versionId;
  }
  async doStore(e) {
    const n = Pd(this.historyEntriesFolder);
    if (await this.resolveEntriesOnce(), e.isCancellationRequested) return;
    await this.cleanUpEntries();
    const i = this.versionId;
    if (this.entries.length === 0) try {
      await this.fileService.del(n, {
        recursive: !0
      });
    } catch (r) {
      this.traceError(r);
    } else await this.writeEntriesFile();
    this.storedVersionId = i;
  }
  async cleanUpEntries() {
    const e = this.configurationService.getValue(qLt.SETTINGS.MAX_ENTRIES, {
      resource: this.workingCopyResource
    });
    if (this.entries.length <= e) return;
    const n = this.entries.slice(0, this.entries.length - e),
      i = this.entries.slice(this.entries.length - e);
    for (const r of n) await this.deleteEntry(r);
    this.entries = i;
    for (const r of n) this.entryRemovedEmitter.fire({
      entry: r
    });
  }
  async deleteEntry(e) {
    try {
      await this.fileService.del(e.location);
    } catch (n) {
      this.traceError(n);
    }
  }
  async writeEntriesFile() {
    const e = Pd(this.workingCopyResource),
      n = Pd(this.historyEntriesListingFile),
      i = {
        version: 1,
        resource: e.toString(),
        entries: this.entries.map(r => ({
          id: r.id,
          source: r.source !== qLt.FILE_SAVED_SOURCE ? r.source : void 0,
          sourceDescription: r.sourceDescription,
          timestamp: r.timestamp
        }))
      };
    await this.fileService.writeFile(n, Ar.fromString(JSON.stringify(i)));
  }
  async readEntriesFile() {
    const e = Pd(this.historyEntriesListingFile);
    let n;
    try {
      n = JSON.parse((await this.fileService.readFile(e)).value.toString());
    } catch (i) {
      this.isFileNotFound(i) || this.traceError(i);
    }
    return n;
  }
  async readEntriesFolder() {
    const e = Pd(this.historyEntriesFolder),
      n = Pd(this.historyEntriesNameMatcher);
    let i;
    try {
      i = (await this.fileService.resolve(e, {
        resolveMetadata: !0
      })).children;
    } catch (r) {
      this.isFileNotFound(r) || this.traceError(r);
    }
    if (i) return i.filter(r => !Xc(r.resource, this.historyEntriesListingFile) && n.test(r.name));
  }
  isFileNotFound(e) {
    return e instanceof vA && e.fileOperationResult === 1;
  }
  traceError(e) {
    this.logService.trace("[Working Copy History Service]", e);
  }
};
Kio.ENTRIES_FILE = "entries.json", Kio.FILE_SAVED_SOURCE = NW.registerSource("default.source", D(13493, null)), Kio.SETTINGS = {
  MAX_ENTRIES: "workbench.localHistory.maxFileEntries",
  MERGE_PERIOD: "workbench.localHistory.mergeWindow"
};
var rry = Kio,
  Han = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.fileService = t, this.remoteAgentService = e, this.environmentService = n, this.uriIdentityService = i, this.labelService = r, this.logService = s, this.configurationService = o, this._onDidAddEntry = this._register(new Ze()), this.onDidAddEntry = this._onDidAddEntry.event, this._onDidChangeEntry = this._register(new Ze()), this.onDidChangeEntry = this._onDidChangeEntry.event, this._onDidReplaceEntry = this._register(new Ze()), this.onDidReplaceEntry = this._onDidReplaceEntry.event, this._onDidMoveEntries = this._register(new Ze()), this.onDidMoveEntries = this._onDidMoveEntries.event, this._onDidRemoveEntry = this._register(new Ze()), this.onDidRemoveEntry = this._onDidRemoveEntry.event, this._onDidRemoveEntries = this._register(new Ze()), this.onDidRemoveEntries = this._onDidRemoveEntries.event, this.localHistoryHome = new df(), this.models = new od(a => this.uriIdentityService.extUri.getComparisonKey(a)), this.resolveLocalHistoryHome();
    }
    async resolveLocalHistoryHome() {
      let t;
      try {
        const e = await this.remoteAgentService.getEnvironment();
        e && (t = e.localHistoryHome);
      } catch (e) {
        this.logService.trace(e);
      }
      t || (t = this.environmentService.localHistoryHome), this.localHistoryHome.complete(t);
    }
    async moveEntries(t, e) {
      const n = new Rx(tJs),
        i = [];
      for (const [s, o] of this.models) {
        if (!this.uriIdentityService.extUri.isEqualOrParent(s, t)) continue;
        let a;
        if (this.uriIdentityService.extUri.isEqual(t, s)) a = e;else {
          const c = NMo(s.path, t.path);
          a = js(e, s.path.substr(c + t.path.length + 1));
        }
        let l;
        this.uriIdentityService.extUri.isEqual(Dc(s), Dc(a)) ? l = Han.FILE_RENAMED_SOURCE : l = Han.FILE_MOVED_SOURCE, i.push(n.queue(() => this.doMoveEntries(o, l, s, a)));
      }
      if (!i.length) return [];
      const r = await Promise.all(i);
      return this._onDidMoveEntries.fire(), r;
    }
    async doMoveEntries(t, e, n, i) {
      const r = await this.getModel(i);
      return await t.moveEntries(r, e, Qs.None), this.models.delete(n), this.models.set(i, t), i;
    }
    async addEntry({
      resource: t,
      source: e,
      timestamp: n
    }, i) {
      if (!this.fileService.hasProvider(t)) return;
      const r = await this.getModel(t);
      if (!i.isCancellationRequested) return r.addEntry(e, void 0, n, i);
    }
    async updateEntry(t, e, n) {
      const i = await this.getModel(t.workingCopy.resource);
      if (!n.isCancellationRequested) return i.updateEntry(t, e, n);
    }
    async removeEntry(t, e) {
      const n = await this.getModel(t.workingCopy.resource);
      return e.isCancellationRequested ? !1 : n.removeEntry(t, e);
    }
    async removeAll(t) {
      const e = await this.localHistoryHome.p;
      t.isCancellationRequested || (this.models.clear(), await this.fileService.del(e, {
        recursive: !0
      }), this._onDidRemoveEntries.fire());
    }
    async getEntries(t, e) {
      const n = await this.getModel(t);
      return e.isCancellationRequested ? [] : (await n.getEntries()) ?? [];
    }
    async getAll(t) {
      const e = await this.localHistoryHome.p;
      if (t.isCancellationRequested) return [];
      const n = new od();
      for (const [i, r] of this.models) (await r.hasEntries(!0)) && n.set(i, !0);
      try {
        const i = await this.fileService.resolve(e);
        if (i.children) {
          const r = new Rx(tJs),
            s = [];
          for (const o of i.children) s.push(r.queue(async () => {
            if (!t.isCancellationRequested) try {
              const a = JSON.parse((await this.fileService.readFile(js(o.resource, rry.ENTRIES_FILE))).value.toString());
              a.entries.length > 0 && n.set(st.parse(a.resource), !0);
            } catch {}
          }));
          await Promise.all(s);
        }
      } catch {}
      return Array.from(n.keys());
    }
    async getModel(t) {
      const e = await this.localHistoryHome.p;
      let n = this.models.get(t);
      return n || (n = new rry(t, e, this._onDidAddEntry, this._onDidChangeEntry, this._onDidReplaceEntry, this._onDidRemoveEntry, this.getModelOptions(), this.fileService, this.labelService, this.logService, this.configurationService), this.models.set(t, n)), n;
    }
  };
Han.FILE_MOVED_SOURCE = NW.registerSource("moved.source", D(13494, null)), Han.FILE_RENAMED_SOURCE = NW.registerSource("renamed.source", D(13495, null)), Han = Ae([F(0, Vr), F(1, Fh), F(2, cs), F(3, rh), F(4, Kp), F(5, Ni), F(6, fi)], Han);
var Zer = class extends Han {
  constructor(t, e, n, i, r, s, o, a) {
    super(t, e, n, i, r, o, a), this.lifecycleService = s, this.isRemotelyStored = typeof this.environmentService.remoteAuthority == "string", this.storeAllCts = this._register(new Al()), this.storeAllScheduler = this._register(new Wu(() => this.storeAll(this.storeAllCts.token), Zer.STORE_ALL_INTERVAL)), this.registerListeners();
  }
  registerListeners() {
    this.isRemotelyStored || (this._register(this.lifecycleService.onWillShutdown(t => this.onWillShutdown(t))), this._register(sn.any(this.onDidAddEntry, this.onDidChangeEntry, this.onDidReplaceEntry, this.onDidRemoveEntry)(() => this.onDidChangeModels())));
  }
  getModelOptions() {
    return {
      flushOnChange: this.isRemotelyStored
    };
  }
  onWillShutdown(t) {
    this.storeAllScheduler.dispose(), this.storeAllCts.dispose(!0), t.join(this.storeAll(t.token), {
      id: "join.workingCopyHistory",
      label: D(13496, null)
    });
  }
  onDidChangeModels() {
    this.storeAllScheduler.isScheduled() || this.storeAllScheduler.schedule();
  }
  async storeAll(t) {
    const e = new Rx(tJs),
      n = [],
      i = Array.from(this.models.values());
    for (const r of i) n.push(e.queue(async () => {
      if (!t.isCancellationRequested) try {
        await r.store(t);
      } catch (s) {
        this.logService.trace(s);
      }
    }));
    await Promise.all(n);
  }
};
Zer.STORE_ALL_INTERVAL = 300 * 1e3, Zer = Ae([F(0, Vr), F(1, Fh), F(2, cs), F(3, rh), F(4, Kp), F(5, Cp), F(6, Ni), F(7, fi)], Zer), Ui.as(gf.Workbench).registerWorkbenchContribution(dZe, 3), Un(), Cn(xfe, Zer, 1), E(), Un(), er(), Xi(), s2();
var hpu = class extends BXE {
  constructor(t, e, n, i) {
    super(!1, t, e, n, i);
  }
};
hpu = Ae([F(0, XF), F(1, dP), F(2, yi), F(3, Ni)], hpu), Cn(HYs, hpu, 1), E(), Lt(), Un(), Iv(), ur(), _d(), uP(), kt(), bd(), R_(), qn(), ao(), Ri();
var Yio = class extends rYs {
  constructor(t, e, n, i, r, s, o, a, l, c = !1) {
    super(t, e, n, i, o, a, c), this.nativeHostService = r, this.instantiationService = s, this.dialogService = l, this.skipUnloadConfirmation = !1, this.maximized = !1, vr || this.handleMaximizedState(), this.handleFullScreenState();
  }
  handleMaximizedState() {
    (async () => this.maximized = await this.nativeHostService.isMaximized({
      targetWindowId: this.window.vscodeWindowId
    }))(), this._register(this.nativeHostService.onDidMaximizeWindow(t => {
      t === this.window.vscodeWindowId && (this.maximized = !0);
    })), this._register(this.nativeHostService.onDidUnmaximizeWindow(t => {
      t === this.window.vscodeWindowId && (this.maximized = !1);
    }));
  }
  async handleFullScreenState() {
    (await this.nativeHostService.isFullScreen({
      targetWindowId: this.window.vscodeWindowId
    })) && Uoi(!0, this.window);
  }
  async handleVetoBeforeClose(t, e) {
    this.preventUnload(t), await this.dialogService.error(e, D(12251, null));
  }
  async confirmBeforeClose(t) {
    if (this.skipUnloadConfirmation) return;
    this.preventUnload(t), (await this.instantiationService.invokeFunction(n => Yio.confirmOnShutdown(n, 1))) && (this.skipUnloadConfirmation = !0, this.nativeHostService.closeWindow({
      targetWindowId: this.window.vscodeWindowId
    }));
  }
  preventUnload(t) {
    t.preventDefault(), t.returnValue = !0;
  }
  createState() {
    const t = super.createState(),
      e = TY(this.window);
    return {
      ...t,
      bounds: t.bounds,
      mode: this.maximized ? pQe.Maximized : e ? pQe.Fullscreen : pQe.Normal
    };
  }
};
Yio = Ae([F(3, fi), F(4, Ah), F(5, _n), F(6, Ec), F(7, cs), F(8, ud)], Yio);