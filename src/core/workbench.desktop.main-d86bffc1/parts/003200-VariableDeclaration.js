var Jje = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.modelService = e, this.editorService = t, this.logService = n, this.extensionService = i, this.fileService = r, this.uriIdentityService = s, this.metricsService = o, this.fileSearchProviders = new Map(), this.textSearchProviders = new Map(), this.deferredFileSearchesByScheme = new Map(), this.deferredTextSearchesByScheme = new Map(), this.loggedSchemesMissingProviders = new Set(), this.sortedFileSearchSequencer = new rMe();
  }
  registerSearchResultProvider(e, t, n) {
    let i, r;
    if (t === 0) i = this.fileSearchProviders, r = this.deferredFileSearchesByScheme;else if (t === 1) i = this.textSearchProviders, r = this.deferredTextSearchesByScheme;else throw new Error("Unknown SearchProviderType");
    return i.set(e, n), r.has(e) && (r.get(e).complete(n), r.delete(e)), en(() => {
      i.get(e) === n && i.delete(e);
    });
  }
  async textSearch(e, t, n) {
    const i = this.textSearchSplitSyncAsync(e, t, n),
      r = i.syncResults,
      s = await i.asyncResults;
    return {
      limitHit: s.limitHit || r.limitHit,
      results: [...s.results, ...r.results],
      messages: [...s.messages, ...r.messages]
    };
  }
  openEditorsTextSearch(e, t, n) {
    const i = this.getOpenEditorResults(e);
    if (n) for (const s of id([...i.results.values()])) n(s);
    const r = {
      results: id([...i.results.values()]),
      limitHit: i.limitHit ?? !1,
      messages: []
    };
    return Promise.resolve(r);
  }
  textSearchSplitSyncAsync(e, t, n, i, r) {
    const s = this.getOpenEditorResults(e);
    return n && id([...s.results.values()]).filter(c => !(i && i.has(c.resource))).forEach(n), {
      syncResults: {
        results: id([...s.results.values()]),
        limitHit: s.limitHit ?? !1,
        messages: []
      },
      asyncResults: (async () => {
        const c = (await r) ?? new UO(),
          l = u => {
            BEo(u) ? !s.results.has(u.resource) && !c.has(u.resource) && n && n(u) : n && n(u), Mk_(u) && this.logService.debug("SearchService#search", u.message);
          };
        return await this.doSearch(e, t, l);
      })()
    };
  }
  fileSearch(e, t) {
    return this.doSearch(e, t);
  }
  schemeHasFileSearchProvider(e) {
    return this.fileSearchProviders.has(e);
  }
  recordRipgrepInvocation(e) {
    try {
      const t = new Set();
      for (const r of e.folderQueries ?? []) t.add(r.folder.scheme);
      let n, i;
      switch (e.type) {
        case 1:
          n = "file", i = e.filePattern?.length ?? 0;
          break;
        case 2:
          n = "text", i = e.contentPattern?.pattern?.length ?? 0;
          break;
        default:
          n = "unknown", i = 0;
      }
      stw({
        timestamp: Date.now(),
        reason: e._reason ?? "unknown",
        queryType: n,
        schemes: [...t].join(","),
        folderCount: e.folderQueries?.length ?? 0,
        useIndex: e.useIndex === !0,
        patternLength: i,
        hasIncludes: e.includePattern !== void 0,
        hasExcludes: e.excludePattern !== void 0
      });
    } catch {}
  }
  doSearch(e, t, n) {
    this.logService.trace("SearchService#search", JSON.stringify(e));
    const i = "log" in e ? e.log : void 0;
    i?.("doSearch:start"), rtw() && this.recordRipgrepInvocation(e);
    const r = this.getSchemesInQuery(e),
      s = [Promise.resolve(null)];
    r.forEach(a => s.push(this.extensionService.activateByEvent(`onSearch:${a}`, void 0, i).finally(() => {
      i?.(`doSearch:afterActivateByEvent:${a}`);
    }))), s.push(this.extensionService.activateByEvent("onSearch:file", void 0, i).finally(() => {
      i?.("doSearch:afterActivateByEvent:file");
    }));
    const o = (async () => {
      try {
        i?.(`doSearch:beforeActivations: ${Array.from(r).join(",")}`), (await op(Promise.all(s), this.getProviderReadyTimeoutMs())) === void 0 ? (this.logService.warn(`[SearchService] Extension activation timed out after ${this.getProviderReadyTimeoutMs()}ms`), i?.("doSearch:activationsTimedOut")) : i?.("doSearch:afterActivations");
      } catch (l) {
        this.logService.error("[SearchService] Extension activation failed during search", l);
      }
      try {
        i?.("doSearch:beforeExtensionsRegistered"), (await op(this.extensionService.whenInstalledExtensionsRegistered(), this.getProviderReadyTimeoutMs())) === void 0 ? (this.logService.warn(`[SearchService] Extension registration timed out after ${this.getProviderReadyTimeoutMs()}ms`), i?.("doSearch:extensionsRegisteredTimedOut")) : i?.("doSearch:afterExtensionsRegistered");
      } catch (l) {
        this.logService.error("[SearchService] Extension registration failed during search", l);
      }
      if (t && t.isCancellationRequested) return i?.("doSearch:cancellationRequested"), Promise.reject(new Ml());
      const a = l => {
        t && t.isCancellationRequested || (i?.("doSearch:progress"), n?.(l));
      };
      i?.("doSearch:beforeExists");
      let c = await this.searchExistingFolders(e, a, t, i);
      return i?.("doSearch:afterSearchWithProviders"), c = id(c), c.length ? {
        limitHit: c[0] && c[0].limitHit,
        stats: c[0].stats,
        messages: id(c.flatMap(l => l.messages)).filter(_4g(l => l.type + l.text + l.trusted)),
        results: c.flatMap(l => l.results)
      } : {
        limitHit: !1,
        results: [],
        messages: []
      };
    })();
    return t ? BP(o, t) : o;
  }
  async searchExistingFolders(e, t, n, i) {
    const r = this.getSortedFileSearchSession(e),
      s = (l, u, h) => {
        const p = () => h?.isCancellationRequested ? Promise.reject(new Ml()) : this.searchWithProviders(l, u, h);
        return r ? this.sortedFileSearchSequencer.queue(r, p) : p();
      },
      o = Promise.all(e.folderQueries.map(l => this.fileService.exists(l.folder).catch(() => !0)));
    if (this.fillsFileSearchCache(e)) {
      const l = await o;
      return i?.("doSearch:afterExists"), e.folderQueries = e.folderQueries.filter((u, h) => l[h]), s(e, t, n);
    }
    const a = {
        ...e
      },
      c = new So(n);
    try {
      const l = [];
      let u = !1;
      const h = s(a, g => {
        u ? t(g) : l.push(g);
      }, c.token);
      h.catch(() => {});
      const p = await o;
      if (i?.("doSearch:afterExists"), p.every(g => g)) {
        u = !0, l.forEach(t);
        const g = await h;
        return e.useIndex = a.useIndex, g;
      }
      return c.cancel(), e.folderQueries = e.folderQueries.filter((g, f) => p[f]), await s(e, t, n);
    } finally {
      c.dispose();
    }
  }
  fillsFileSearchCache(e) {
    return e.type === 1 && !!e.cacheKey && !e.filePattern;
  }
  getSortedFileSearchSession(e) {
    return e.type === 1 && e.sortByScore && e.filePattern ? e.cacheKey : void 0;
  }
  getSchemesInQuery(e) {
    const t = new Set();
    return e.folderQueries?.forEach(n => t.add(n.folder.scheme)), e.extraFileResources?.forEach(n => t.add(n.scheme)), t;
  }
  async waitForProvider(e, t, n) {
    const i = this.getDeferredTextSearchesByScheme(e);
    n?.(`waitForProvider:scheme=${t}:queryType=${e}:alreadyWaiting=${i.has(t)}`);
    let r = i.get(t);
    r ? n?.(`waitForProvider:scheme=${t}:reusingExistingDeferred`) : (n?.(`waitForProvider:scheme=${t}:creatingNewDeferred`), r = new $p(), i.set(t, r)), n?.(`waitForProvider:scheme=${t}:awaitingDeferred`);
    const s = Dk.create(!1),
      o = await op(r.p, this.getProviderReadyTimeoutMs(t));
    if (this.metricsService?.distribution({
      stat: "searchService.providerWait.duration_ms",
      value: s.elapsed(),
      tags: {
        scheme: t,
        queryType: e === 1 ? "file" : "text",
        outcome: o ? "registered" : "timed_out"
      }
    }), o) return o;
    throw n?.(`waitForProvider:scheme=${t}:timedOut`), new Error(`No search provider registered for scheme: ${t}`);
  }
  getSearchProvider(e) {
    switch (e) {
      case 1:
        return this.fileSearchProviders;
      case 2:
        return this.textSearchProviders;
      default:
        throw new Error(`Unknown query type: ${e}`);
    }
  }
  getDeferredTextSearchesByScheme(e) {
    switch (e) {
      case 1:
        return this.deferredFileSearchesByScheme;
      case 2:
        return this.deferredTextSearchesByScheme;
      default:
        throw new Error(`Unknown query type: ${e}`);
    }
  }
  getIndexedSearchFallbackTimeoutMs() {
    return Jje.INDEXED_SEARCH_FALLBACK_TIMEOUT_MS;
  }
  getProviderReadyTimeoutMs(e) {
    return e === ft.file ? Jje.LOCAL_FILE_PROVIDER_READY_TIMEOUT_MS : Jje.PROVIDER_READY_TIMEOUT_MS;
  }
  async searchWithProviders(e, t, n) {
    const i = "log" in e ? e.log : void 0,
      r = Dk.create(!1),
      s = [];
    let o = !1;
    const a = this.groupFolderQueriesByScheme(e),
      c = [...a.keys()],
      l = c.some(u => this.getSearchProvider(e.type).has(u));
    return i?.(`searchWithProviders:schemes=${c.join(",")},someSchemeHasProvider=${l}`), i?.("searchWithProviders:beforeAllSchemes"), await Promise.all(c.map(async u => {
      if (i?.(`searchWithProviders:scheme:${u}:start`), e.onlyFileScheme && u !== ft.file) {
        i?.(`searchWithProviders:scheme:${u}:skipped:onlyFileScheme`);
        return;
      }
      const h = a.get(u);
      let p = this.getSearchProvider(e.type).get(u),
        g;
      if (i?.(`searchWithProviders:scheme:${u}:hasProvider=${!!p}`), e.type === 2 && u === ft.file && e.useIndex === !0 && (g = this.getSearchProvider(e.type).get("file-indexed"), i?.(`searchWithProviders:scheme:${u}:hasIndexedProvider=${!!g}`)), !p) if (l) {
        this.loggedSchemesMissingProviders.has(u) || (this.logService.warn(`No search provider registered for scheme: ${u}. Another scheme has a provider, not waiting for ${u}`), this.loggedSchemesMissingProviders.add(u)), i?.(`searchWithProviders:scheme:${u}:skipped:otherSchemeHasProvider`);
        return;
      } else {
        this.loggedSchemesMissingProviders.has(u) || (this.logService.warn(`No search provider registered for scheme: ${u}, waiting`), this.loggedSchemesMissingProviders.add(u)), i?.(`searchWithProviders:scheme:${u}:waitingForProvider`);
        try {
          p = await this.waitForProvider(e.type, u, i), i?.(`searchWithProviders:scheme:${u}:providerReceived`);
        } catch (b) {
          throw this.logService.error(`[SearchService] Failed waiting for provider for scheme ${u}`, b), i?.(`searchWithProviders:scheme:${u}:providerFailed`), b;
        }
      }
      const f = {
          ...e,
          folderQueries: h
        },
        v = () => {
          switch (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:start:queryType=${e.type}`), e.type) {
            case 1:
              return p.fileSearch(f, n).then(b => (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:fileSearch:done`), b));
            case 2:
              {
                if (g === void 0) return p.textSearch(f, t, n).then(A => (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:textSearch:done`), A));
                i?.(`searchWithProviders:scheme:${u}:doProviderSearch:usingIndexedProvider`);
                const b = () => (e.useIndex = !1, i?.(`searchWithProviders:scheme:${u}:doProviderSearch:fallbackToRegular`), p.textSearch(f, t, n).then(A => (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:fallbackTextSearch:done`), A)));
                let y = !1,
                  w = !1;
                const E = A => {
                    y || (BEo(A) && (w = !0), t(A));
                  },
                  x = g.textSearch(f, E, n);
                return op(x, this.getIndexedSearchFallbackTimeoutMs()).then(A => A === void 0 ? w ? (o = !0, x) : (y = !0, i?.(`searchWithProviders:scheme:${u}:doProviderSearch:indexedTextSearch:timeout`), b()) : (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:indexedTextSearch:done:failed=${A.failed}`), A.failed === !0 ? b() : (o = !0, A)));
              }
            default:
              return p.textSearch(f, t, n).then(b => (i?.(`searchWithProviders:scheme:${u}:doProviderSearch:defaultTextSearch:done`), b));
          }
        };
      i?.(`searchWithProviders:scheme:${u}:pushingSearch`), s.push(v()), i?.(`searchWithProviders:scheme:${u}:done`);
    })), i?.("searchWithProviders:afterAllSchemes"), Promise.all(s).then(u => {
      e.type === 2 && e.useIndex === !0 && !o && (e.useIndex = !1);
      const h = r.elapsed();
      return i?.(`searchWithProviders:afterAllCompletes: ${h}ms`), this.logService.trace(`SearchService#search: ${h}ms`), u;
    }, u => {
      const h = r.elapsed();
      this.logService.trace(`SearchService#search: ${h}ms`);
      const p = Pk_(u);
      throw i?.(`searchWithProviders:afterAllCompletes:error ${p.stack}`), this.logService.trace(`SearchService#searchError: ${p.message}`), p;
    });
  }
  groupFolderQueriesByScheme(e) {
    const t = new Map();
    return e.folderQueries.forEach(n => {
      const i = t.get(n.folder.scheme) || [];
      i.push(n), t.set(n.folder.scheme, i);
    }), t;
  }
  getOpenEditorResults(e) {
    const t = new $c(i => this.uriIdentityService.extUri.getComparisonKey(i));
    let n = !1;
    if (e.type === 2) {
      const i = new $c();
      for (const s of this.editorService.editors) {
        const o = Cd.getCanonicalUri(s, {
            supportSideBySide: Qd.PRIMARY
          }),
          a = Cd.getOriginalUri(s, {
            supportSideBySide: Qd.PRIMARY
          });
        o && i.set(o, a ?? o);
      }
      this.modelService.getModels().forEach(s => {
        const o = s.uri;
        if (!o || n) return;
        const a = i.get(o);
        if (!a || s.getLanguageId() === pit && !(e.includePattern && e.includePattern["**/*.code-search"]) || a.scheme !== ft.untitled && !this.fileService.hasProvider(a) || a.scheme === "git" || !this.matches(a, e)) return;
        const c = (R0(e.maxResults) ? e.maxResults : v1t) + 1;
        let l = s.findMatches(e.contentPattern.pattern, !1, !!e.contentPattern.isRegExp, !!e.contentPattern.isCaseSensitive, e.contentPattern.isWordMatch ? e.contentPattern.wordSeparators : null, !1, c);
        if (l.length) {
          c && l.length >= c && (n = !0, l = l.slice(0, c - 1));
          const u = new eEh(a);
          t.set(a, u);
          const h = KNm(l, s, e.previewOptions);
          u.results = dIa(h, s, e);
        } else t.set(a, null);
      });
    }
    return {
      results: t,
      limitHit: n
    };
  }
  matches(e, t) {
    return Y5n(t, e.fsPath);
  }
  async clearCache(e) {
    const t = Array.from(this.fileSearchProviders.values()).map(n => n && n.clearCache(e));
    await Promise.all(t);
  }
};
Jje.INDEXED_SEARCH_FALLBACK_TIMEOUT_MS = 5e3, Jje.PROVIDER_READY_TIMEOUT_MS = 5e3, Jje.LOCAL_FILE_PROVIDER_READY_TIMEOUT_MS = 6e4, Jje = re([C(0, yc), C(1, hn), C(2, Gn), C(3, Ua), C(4, Mi), C(5, xa)], Jje);
var MBa = class extends Jje {
  constructor(e, t, n, i, r, s, o) {
    super(e, t, n, i, r, s, o);
  }
};
MBa = re([C(0, yc), C(1, hn), C(2, Gn), C(3, Ua), C(4, Mi), C(5, xa), C(6, yp)], MBa), un(AZ, MBa, 1), I(), I(), ut(), Ct(), Ir(), pr(), ms(), Nd(), I(), ut(), gn(), Lr(), we(), lc(), Sn(), zP(), ul(), Nc(), Tu(), gL(), hi(), enr(), di(), Wi();
var u3e = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.workingCopyService = e, this.workingCopyHistoryService = t, this.uriIdentityService = n, this.pathService = i, this.configurationService = r, this.undoRedoService = s, this.contextService = o, this.fileService = a, this.limiter = this._register(new pA(ZRr)), this.resourceExcludeMatcher = this._register(new r_n(() => this._register(new PZ(l => this.configurationService.getValue(u3e.SETTINGS.EXCLUDES, {
      resource: l
    }), l => l.affectsConfiguration(u3e.SETTINGS.EXCLUDES), this.contextService, this.configurationService)))), this.pendingAddHistoryEntryOperations = new $c(c => this.uriIdentityService.extUri.getComparisonKey(c)), this.workingCopyContentVersion = new $c(c => this.uriIdentityService.extUri.getComparisonKey(c)), this.historyEntryContentVersion = new $c(c => this.uriIdentityService.extUri.getComparisonKey(c)), this.registerListeners();
  }
  registerListeners() {
    this._register(this.fileService.onDidRunOperation(e => this.onDidRunFileOperation(e))), this._register(this.workingCopyService.onDidChangeContent(e => this.onDidChangeContent(e))), this._register(this.workingCopyService.onDidSave(e => this.onDidSave(e)));
  }
  async onDidRunFileOperation(e) {
    if (!this.shouldTrackHistoryFromFileOperationEvent(e)) return;
    const t = e.resource,
      n = e.target.resource,
      i = await this.workingCopyHistoryService.moveEntries(t, n);
    for (const r of i) {
      const s = this.getContentVersion(r);
      this.historyEntryContentVersion.set(r, s);
    }
  }
  onDidChangeContent(e) {
    const t = this.getContentVersion(e.resource);
    this.workingCopyContentVersion.set(e.resource, t + 1);
  }
  getContentVersion(e) {
    return this.workingCopyContentVersion.get(e) || 0;
  }
  onDidSave(e) {
    if (!this.shouldTrackHistoryFromSaveEvent(e)) return;
    const t = this.getContentVersion(e.workingCopy.resource);
    if (this.historyEntryContentVersion.get(e.workingCopy.resource) === t) return;
    this.pendingAddHistoryEntryOperations.get(e.workingCopy.resource)?.dispose(!0);
    const n = new So();
    this.pendingAddHistoryEntryOperations.set(e.workingCopy.resource, n), this.limiter.queue(async () => {
      if (n.token.isCancellationRequested) return;
      const i = this.getContentVersion(e.workingCopy.resource);
      let r = e.source;
      e.source || (r = this.resolveSourceFromUndoRedo(e)), await this.workingCopyHistoryService.addEntry({
        resource: e.workingCopy.resource,
        source: r,
        timestamp: e.stat.mtime
      }, n.token), this.historyEntryContentVersion.set(e.workingCopy.resource, i), !n.token.isCancellationRequested && this.pendingAddHistoryEntryOperations.delete(e.workingCopy.resource);
    });
  }
  resolveSourceFromUndoRedo(e) {
    const t = this.undoRedoService.getLastElement(e.workingCopy.resource);
    if (t) return t.code === "undoredo.textBufferEdit" ? void 0 : t.label;
    const n = this.undoRedoService.getElements(e.workingCopy.resource);
    if (n.future.length > 0 || n.past.length > 0) return u3e.UNDO_REDO_SAVE_SOURCE;
  }
  shouldTrackHistoryFromSaveEvent(e) {
    return GXS(e) ? this.shouldTrackHistory(e.workingCopy.resource, e.stat) : !1;
  }
  shouldTrackHistoryFromFileOperationEvent(e) {
    return e.isOperation(2) ? this.shouldTrackHistory(e.target.resource, e.target) : !1;
  }
  shouldTrackHistory(e, t) {
    if (e.scheme !== this.pathService.defaultUriScheme && e.scheme !== ft.vscodeUserData && e.scheme !== ft.inMemory) return !1;
    const n = 1024 * this.configurationService.getValue(u3e.SETTINGS.SIZE_LIMIT, {
      resource: e
    });
    return t.size > n || this.configurationService.getValue(u3e.SETTINGS.ENABLED, {
      resource: e
    }) === !1 ? !1 : !this.resourceExcludeMatcher.value.matches(e);
  }
};
u3e.SETTINGS = {
  ENABLED: "workbench.localHistory.enabled",
  SIZE_LIMIT: "workbench.localHistory.maxFileSize",
  EXCLUDES: "workbench.localHistory.exclude"
}, u3e.UNDO_REDO_SAVE_SOURCE = U5.registerSource("undoRedo.source", k(13497, null)), u3e = re([C(0, VM), C(1, fie), C(2, xa), C(3, ql), C(4, qt), C(5, qP), C(6, ei), C(7, Mi)], u3e), we(), Wi(), Mp(), Qt(), gn(), Ui(), jr(), t_(), wI(), Lr(), lc(), ul(), xu(), Fo(), Xn(), Nc(), Sn(), br(), Ls();
var KMr = class Xlt {
  constructor(t, n, i, r, s, o, a, c, l, u, h) {
    this.historyHome = n, this.entryAddedEmitter = i, this.entryChangedEmitter = r, this.entryReplacedEmitter = s, this.entryRemovedEmitter = o, this.options = a, this.fileService = c, this.labelService = l, this.logService = u, this.configurationService = h, this.entries = [], this.whenResolved = void 0, this.workingCopyResource = void 0, this.workingCopyName = void 0, this.historyEntriesFolder = void 0, this.historyEntriesListingFile = void 0, this.historyEntriesNameMatcher = void 0, this.versionId = 0, this.storedVersionId = this.versionId, this.storeLimiter = new pA(1), this.setWorkingCopy(t);
  }
  setWorkingCopy(t) {
    this.workingCopyResource = t, this.workingCopyName = this.labelService.getUriBasenameLabel(t), this.historyEntriesNameMatcher = new RegExp(`[A-Za-z0-9]{4}${KC(o1(t))}`), this.historyEntriesFolder = this.toHistoryEntriesFolder(this.historyHome, t), this.historyEntriesListingFile = Zr(this.historyEntriesFolder, Xlt.ENTRIES_FILE), this.entries = [], this.whenResolved = void 0;
  }
  toHistoryEntriesFolder(t, n) {
    return Zr(t, vC(n.toString()).toString(16));
  }
  async addEntry(t = Xlt.FILE_SAVED_SOURCE, n = void 0, i = Date.now(), r) {
    let s;
    const o = this.entries.at(-1);
    if (o && o.source === t) {
      const c = this.configurationService.getValue(Xlt.SETTINGS.MERGE_PERIOD, {
        resource: this.workingCopyResource
      });
      i - o.timestamp <= c * 1e3 && (s = o);
    }
    let a;
    return s ? a = await this.doReplaceEntry(s, t, n, i, r) : a = await this.doAddEntry(t, n, i, r), this.options.flushOnChange && !r.isCancellationRequested && (await this.store(r)), a;
  }
  async doAddEntry(t, n = void 0, i, r) {
    const s = al(this.workingCopyResource),
      o = al(this.workingCopyName),
      a = al(this.historyEntriesFolder),
      c = `${Vts(void 0, void 0, 4)}${o1(s)}`,
      l = Zr(a, c);
    await this.fileService.cloneFile(s, l);
    const u = {
      id: c,
      workingCopy: {
        resource: s,
        name: o
      },
      location: l,
      timestamp: i,
      source: t,
      sourceDescription: n
    };
    return this.entries.push(u), this.versionId++, this.entryAddedEmitter.fire({
      entry: u
    }), u;
  }
  async doReplaceEntry(t, n, i = void 0, r, s) {
    const o = al(this.workingCopyResource);
    return await this.fileService.cloneFile(o, t.location), t.source = n, t.sourceDescription = i, t.timestamp = r, this.versionId++, this.entryReplacedEmitter.fire({
      entry: t
    }), t;
  }
  async removeEntry(t, n) {
    if (await this.resolveEntriesOnce(), n.isCancellationRequested) return !1;
    const i = this.entries.indexOf(t);
    return i === -1 ? !1 : (await this.deleteEntry(t), this.entries.splice(i, 1), this.versionId++, this.entryRemovedEmitter.fire({
      entry: t
    }), this.options.flushOnChange && !n.isCancellationRequested && (await this.store(n)), !0);
  }
  async updateEntry(t, n, i) {
    await this.resolveEntriesOnce(), !(i.isCancellationRequested || this.entries.indexOf(t) === -1) && (t.source = n.source, this.versionId++, this.entryChangedEmitter.fire({
      entry: t
    }), this.options.flushOnChange && !i.isCancellationRequested && (await this.store(i)));
  }
  async getEntries() {
    await this.resolveEntriesOnce();
    const t = this.configurationService.getValue(Xlt.SETTINGS.MAX_ENTRIES, {
      resource: this.workingCopyResource
    });
    return this.entries.length > t ? this.entries.slice(this.entries.length - t) : this.entries;
  }
  async hasEntries(t) {
    return t || (await this.resolveEntriesOnce()), this.entries.length > 0;
  }
  resolveEntriesOnce() {
    return this.whenResolved || (this.whenResolved = this.doResolveEntries()), this.whenResolved;
  }
  async doResolveEntries() {
    const t = await this.resolveEntriesFromDisk();
    for (const n of this.entries) t.set(n.id, n);
    this.entries = Array.from(t.values()).sort((n, i) => n.timestamp - i.timestamp);
  }
  async resolveEntriesFromDisk() {
    const t = al(this.workingCopyResource),
      n = al(this.workingCopyName),
      [i, r] = await Promise.all([this.readEntriesFile(), this.readEntriesFolder()]),
      s = new Map();
    if (r) for (const o of r) s.set(o.name, {
      id: o.name,
      workingCopy: {
        resource: t,
        name: n
      },
      location: o.resource,
      timestamp: o.mtime,
      source: Xlt.FILE_SAVED_SOURCE,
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
  async moveEntries(t, n, i) {
    const r = Date.now(),
      s = this.labelService.getUriLabel(al(this.workingCopyResource)),
      o = al(this.historyEntriesFolder),
      a = al(t.historyEntriesFolder);
    try {
      for (const h of this.entries) await this.fileService.move(h.location, Zr(a, h.id), !0);
      await this.fileService.del(o, {
        recursive: !0
      });
    } catch (h) {
      if (!this.isFileNotFound(h)) try {
        await this.fileService.move(o, a, !0);
      } catch (p) {
        this.isFileNotFound(p) || this.traceError(p);
      }
    }
    const c = eg([...this.entries, ...t.entries], h => h.id).sort((h, p) => h.timestamp - p.timestamp),
      l = al(t.workingCopyResource);
    this.setWorkingCopy(l);
    const u = al(t.workingCopyName);
    for (const h of c) this.entries.push({
      id: h.id,
      location: Zr(a, h.id),
      source: h.source,
      sourceDescription: h.sourceDescription,
      timestamp: h.timestamp,
      workingCopy: {
        resource: l,
        name: u
      }
    });
    await this.addEntry(n, s, r, i), await this.store(i);
  }
  async store(t) {
    this.shouldStore() && (await this.storeLimiter.queue(async () => {
      if (!(t.isCancellationRequested || !this.shouldStore())) return this.doStore(t);
    }));
  }
  shouldStore() {
    return this.storedVersionId !== this.versionId;
  }
  async doStore(t) {
    const n = al(this.historyEntriesFolder);
    if (await this.resolveEntriesOnce(), t.isCancellationRequested) return;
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
    const t = this.configurationService.getValue(Xlt.SETTINGS.MAX_ENTRIES, {
      resource: this.workingCopyResource
    });
    if (this.entries.length <= t) return;
    const n = this.entries.slice(0, this.entries.length - t),
      i = this.entries.slice(this.entries.length - t);
    for (const r of n) await this.deleteEntry(r);
    this.entries = i;
    for (const r of n) this.entryRemovedEmitter.fire({
      entry: r
    });
  }
  async deleteEntry(t) {
    try {
      await this.fileService.del(t.location);
    } catch (n) {
      this.traceError(n);
    }
  }
  async writeEntriesFile() {
    const t = al(this.workingCopyResource),
      n = al(this.historyEntriesListingFile),
      i = {
        version: 1,
        resource: t.toString(),
        entries: this.entries.map(r => ({
          id: r.id,
          source: r.source !== Xlt.FILE_SAVED_SOURCE ? r.source : void 0,
          sourceDescription: r.sourceDescription,
          timestamp: r.timestamp
        }))
      };
    await this.fileService.writeFile(n, Ai.fromString(JSON.stringify(i)));
  }
  async readEntriesFile() {
    const t = al(this.historyEntriesListingFile);
    let n;
    try {
      n = JSON.parse((await this.fileService.readFile(t)).value.toString());
    } catch (i) {
      this.isFileNotFound(i) || this.traceError(i);
    }
    return n;
  }
  async readEntriesFolder() {
    const t = al(this.historyEntriesFolder),
      n = al(this.historyEntriesNameMatcher);
    let i;
    try {
      i = (await this.fileService.resolve(t, {
        resolveMetadata: !0
      })).children;
    } catch (r) {
      this.isFileNotFound(r) || this.traceError(r);
    }
    if (i) return i.filter(r => !xc(r.resource, this.historyEntriesListingFile) && n.test(r.name));
  }
  isFileNotFound(t) {
    return t instanceof qT && t.fileOperationResult === 1;
  }
  traceError(t) {
    this.logService.trace("[Working Copy History Service]", t);
  }
};
KMr.ENTRIES_FILE = "entries.json", KMr.FILE_SAVED_SOURCE = U5.registerSource("default.source", k(13493, null)), KMr.SETTINGS = {
  MAX_ENTRIES: "workbench.localHistory.maxFileEntries",
  MERGE_PERIOD: "workbench.localHistory.mergeWindow"
};
var kWm = KMr,
  LDt = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.fileService = e, this.remoteAgentService = t, this.environmentService = n, this.uriIdentityService = i, this.labelService = r, this.logService = s, this.configurationService = o, this._onDidAddEntry = this._register(new be()), this.onDidAddEntry = this._onDidAddEntry.event, this._onDidChangeEntry = this._register(new be()), this.onDidChangeEntry = this._onDidChangeEntry.event, this._onDidReplaceEntry = this._register(new be()), this.onDidReplaceEntry = this._onDidReplaceEntry.event, this._onDidMoveEntries = this._register(new be()), this.onDidMoveEntries = this._onDidMoveEntries.event, this._onDidRemoveEntry = this._register(new be()), this.onDidRemoveEntry = this._onDidRemoveEntry.event, this._onDidRemoveEntries = this._register(new be()), this.onDidRemoveEntries = this._onDidRemoveEntries.event, this.localHistoryHome = new $p(), this.models = new $c(a => this.uriIdentityService.extUri.getComparisonKey(a)), this.resolveLocalHistoryHome();
    }
    async resolveLocalHistoryHome() {
      let e;
      try {
        const t = await this.remoteAgentService.getEnvironment();
        t && (e = t.localHistoryHome);
      } catch (t) {
        this.logService.trace(t);
      }
      e || (e = this.environmentService.localHistoryHome), this.localHistoryHome.complete(e);
    }
    async moveEntries(e, t) {
      const n = new pA(ZRr),
        i = [];
      for (const [s, o] of this.models) {
        if (!this.uriIdentityService.extUri.isEqualOrParent(s, e)) continue;
        let a;
        if (this.uriIdentityService.extUri.isEqual(e, s)) a = t;else {
          const l = jts(s.path, e.path);
          a = Zr(t, s.path.substr(l + e.path.length + 1));
        }
        let c;
        this.uriIdentityService.extUri.isEqual(fl(s), fl(a)) ? c = LDt.FILE_RENAMED_SOURCE : c = LDt.FILE_MOVED_SOURCE, i.push(n.queue(() => this.doMoveEntries(o, c, s, a)));
      }
      if (!i.length) return [];
      const r = await Promise.all(i);
      return this._onDidMoveEntries.fire(), r;
    }
    async doMoveEntries(e, t, n, i) {
      const r = await this.getModel(i);
      return await e.moveEntries(r, t, ur.None), this.models.delete(n), this.models.set(i, e), i;
    }
    async addEntry({
      resource: e,
      source: t,
      timestamp: n
    }, i) {
      if (!this.fileService.hasProvider(e)) return;
      const r = await this.getModel(e);
      if (!i.isCancellationRequested) return r.addEntry(t, void 0, n, i);
    }
    async updateEntry(e, t, n) {
      const i = await this.getModel(e.workingCopy.resource);
      if (!n.isCancellationRequested) return i.updateEntry(e, t, n);
    }
    async removeEntry(e, t) {
      const n = await this.getModel(e.workingCopy.resource);
      return t.isCancellationRequested ? !1 : n.removeEntry(e, t);
    }
    async removeAll(e) {
      const t = await this.localHistoryHome.p;
      e.isCancellationRequested || (this.models.clear(), await this.fileService.del(t, {
        recursive: !0
      }), this._onDidRemoveEntries.fire());
    }
    async getEntries(e, t) {
      const n = await this.getModel(e);
      return t.isCancellationRequested ? [] : (await n.getEntries()) ?? [];
    }
    async getAll(e) {
      const t = await this.localHistoryHome.p;
      if (e.isCancellationRequested) return [];
      const n = new $c();
      for (const [i, r] of this.models) (await r.hasEntries(!0)) && n.set(i, !0);
      try {
        const i = await this.fileService.resolve(t);
        if (i.children) {
          const r = new pA(ZRr),
            s = [];
          for (const o of i.children) s.push(r.queue(async () => {
            if (!e.isCancellationRequested) try {
              const a = JSON.parse((await this.fileService.readFile(Zr(o.resource, kWm.ENTRIES_FILE))).value.toString());
              a.entries.length > 0 && n.set(Ae.parse(a.resource), !0);
            } catch {}
          }));
          await Promise.all(s);
        }
      } catch {}
      return Array.from(n.keys());
    }
    async getModel(e) {
      const t = await this.localHistoryHome.p;
      let n = this.models.get(e);
      return n || (n = new kWm(e, t, this._onDidAddEntry, this._onDidChangeEntry, this._onDidReplaceEntry, this._onDidRemoveEntry, this.getModelOptions(), this.fileService, this.labelService, this.logService, this.configurationService), this.models.set(e, n)), n;
    }
  };
LDt.FILE_MOVED_SOURCE = U5.registerSource("moved.source", k(13494, null)), LDt.FILE_RENAMED_SOURCE = U5.registerSource("renamed.source", k(13495, null)), LDt = re([C(0, Mi), C(1, Jd), C(2, nr), C(3, xa), C(4, pc), C(5, Gn), C(6, qt)], LDt);
var Cti = class extends LDt {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, t, n, i, r, o, a), this.lifecycleService = s, this.isRemotelyStored = typeof this.environmentService.remoteAuthority == "string", this.storeAllCts = this._register(new So()), this.storeAllScheduler = this._register(new sc(() => this.storeAll(this.storeAllCts.token), Cti.STORE_ALL_INTERVAL)), this.registerListeners();
  }
  registerListeners() {
    this.isRemotelyStored || (this._register(this.lifecycleService.onWillShutdown(e => this.onWillShutdown(e))), this._register(It.any(this.onDidAddEntry, this.onDidChangeEntry, this.onDidReplaceEntry, this.onDidRemoveEntry)(() => this.onDidChangeModels())));
  }
  getModelOptions() {
    return {
      flushOnChange: this.isRemotelyStored
    };
  }
  onWillShutdown(e) {
    this.storeAllScheduler.dispose(), this.storeAllCts.dispose(!0), e.join(this.storeAll(e.token), {
      id: "join.workingCopyHistory",
      label: k(13496, null)
    });
  }
  onDidChangeModels() {
    this.storeAllScheduler.isScheduled() || this.storeAllScheduler.schedule();
  }
  async storeAll(e) {
    const t = new pA(ZRr),
      n = [],
      i = Array.from(this.models.values());
    for (const r of i) n.push(t.queue(async () => {
      if (!e.isCancellationRequested) try {
        await r.store(e);
      } catch (s) {
        this.logService.trace(s);
      }
    }));
    await Promise.all(n);
  }
};
Cti.STORE_ALL_INTERVAL = 300 * 1e3, Cti = re([C(0, Mi), C(1, Jd), C(2, nr), C(3, xa), C(4, pc), C(5, Ed), C(6, Gn), C(7, qt)], Cti), yn.as(Mu.Workbench).registerWorkbenchContribution(u3e, 3), Mn(), un(fie, Cti, 1), I(), Jt(), ro(), Lr(), ii(), hi(), Sx(), qn(), ut(), Uu(), ni(), wi(), Sn(), jc(), Bg(), V_(), Wi(), Mn(), nt(), Xn(), tr(), lo(), Xa(), OR(), voe(), ap(), di(), OC(), ES(), I(), Jt(), Ins(), ro(), gn(), Fo(), ii(), Ct(), we(), hi(), qn(), Ui(), Qt(), eo(), ut(), hm(), xu(), DI(), Xn(), Xa(), Vn(), ap(), _4(), fv(), SC(), di(), A_(), $Z(), qE(), I(), Fo(), qn();
var tan = (e => (e[e.Desktop = 1] = "Desktop", e[e.Web = 2] = "Web", e))(tan || {}),
  otw = new Set([3221226091, 1073807364]);
function atw(e) {
  return e >>> 0;
}
function wWm(e) {
  return e == null ? !1 : otw.has(atw(e));
}
function ctw({
  status: e,
  os: t
}) {
  return t === Wl.Windows || e <= 255 || e > 65280 || (e & 255) !== 0 ? e : e >> 8;
}
function CWm(e) {
  const t = Ai.alloc(1);
  switch (e) {
    case 0:
      t.writeUInt8(1, 0);
      break;
    case 1:
      t.writeUInt8(2, 0);
      break;
    case 2:
      t.writeUInt8(3, 0);
      break;
  }
  return t;
}
function nan(e, t) {
  if (e.byteLength !== 1) return !1;
  switch (e.readUInt8(0)) {
    case 1:
      return t === 0;
    case 2:
      return t === 1;
    case 3:
      return t === 2;
    default:
      return !1;
  }
}