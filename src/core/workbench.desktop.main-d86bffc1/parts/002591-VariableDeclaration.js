var xrm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Arm = e => {
    throw TypeError(e);
  },
  hme = (e, t) => (n, i) => t(n, i, e),
  UoS = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Arm("Object expected");
      var i, r;
      n && (i = t[xrm("asyncDispose")]), i === void 0 && (i = t[xrm("dispose")], n && (r = i)), typeof i != "function" && Arm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  $oS = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  };
function HoS(e) {
  const t = e.previewText.split(`
`);
  return e.rangeLocations.map(n => {
    const i = n.preview,
      r = t[i.startLineNumber] ?? "",
      s = i.startLineNumber === i.endLineNumber ? i.endColumn : r.length;
    return {
      lineNumber: n.source.startLineNumber + 1,
      endLineNumber: n.source.endLineNumber + 1,
      startColumn: n.source.startColumn + 1,
      endColumn: Math.max(1, n.source.endColumn + 1),
      previewText: r,
      previewMatchStart: Math.min(i.startColumn, r.length),
      previewMatchEnd: Math.min(s, r.length)
    };
  });
}
var $ca = {
    revision: {
      query: 0,
      resultSet: 0
    },
    query: "",
    options: {
      isCaseSensitive: !1,
      isWholeWord: !1,
      isRegExp: !1
    },
    status: "idle",
    matchCount: 0,
    limitHit: !1,
    wasIndexed: !1,
    results: []
  },
  WoS = vn("glassWorkspaceSearchService"),
  NAt = {
    sidebarMode: "files",
    searchQuery: "",
    searchOptions: {
      isCaseSensitive: !1,
      isWholeWord: !1,
      isRegExp: !1
    },
    searchMode: "indexed",
    includePattern: "",
    excludePattern: "",
    replaceValue: "",
    preserveCase: !1,
    searchSnapshot: null,
    collapsedFiles: {},
    dismissedFiles: {},
    dismissedMatches: {},
    isReplaceExpanded: !1
  },
  GoS = 80,
  Rrm = 300,
  joS = 2e4,
  VoS = 5e3,
  fwr = 100,
  Hca = "cursor/glass.workspaceSearch.filters",
  Wca = {
    searchQuery: "",
    includePattern: "",
    excludePattern: "",
    searchOptions: NAt.searchOptions,
    searchHistory: []
  };
function qoS(e) {
  if (!e) return Wca;
  try {
    const t = JSON.parse(e);
    if (!t || typeof t != "object") return Wca;
    const n = t,
      i = n.searchOptions && typeof n.searchOptions == "object" ? n.searchOptions : void 0;
    return {
      searchQuery: typeof n.searchQuery == "string" ? n.searchQuery : "",
      includePattern: typeof n.includePattern == "string" ? n.includePattern : "",
      excludePattern: typeof n.excludePattern == "string" ? n.excludePattern : "",
      searchHistory: Array.isArray(n.searchHistory) ? n.searchHistory.filter(r => typeof r == "string") : [],
      searchOptions: {
        isCaseSensitive: typeof i?.isCaseSensitive == "boolean" ? i.isCaseSensitive : NAt.searchOptions.isCaseSensitive,
        isWholeWord: typeof i?.isWholeWord == "boolean" ? i.isWholeWord : NAt.searchOptions.isWholeWord,
        isRegExp: typeof i?.isRegExp == "boolean" ? i.isRegExp : NAt.searchOptions.isRegExp
      }
    };
  } catch {
    return Wca;
  }
}
function zoS(e) {
  return e.includePattern.trim().length > 0 || e.excludePattern.trim().length > 0;
}
function KoS(e) {
  return `${e.lineNumber}:${e.startColumn}:${e.endLineNumber}:${e.endColumn}:${e.previewText}`;
}
function Mrm(e) {
  const t = A0t(e, ",").map(i => i.trim()).filter(i => i.length > 0);
  if (t.length === 0) return "";
  const n = "*";
  return t.map(i => /[*?{}[\]/\\!.]/.test(i) ? i : n + i + n).join(",");
}
function YoS(e, t) {
  const n = t.getWorkspace().folders;
  for (const i of n) {
    const r = VO(i.uri, e);
    if (XoS(r)) return {
      displayPath: n.length > 1 ? `${i.name}/${r}` : r,
      rootRelativePath: r,
      workspaceFolderName: i.name,
      workspaceFolderUriString: i.uri.toString(),
      workspaceFolderIndex: i.index
    };
  }
  throw new Error(`Workspace search result was outside the queried workspace folders: ${e.toString()}`);
}
function XoS(e) {
  return e !== void 0 && e !== "" && e !== ".." && !e.startsWith("../");
}
function ZoS(e, t) {
  const n = e.workspaceFolderIndex ?? Number.MAX_SAFE_INTEGER,
    i = t.workspaceFolderIndex ?? Number.MAX_SAFE_INTEGER;
  return n !== i ? n - i : (e.rootRelativePath ?? e.displayPath).localeCompare(t.rootRelativePath ?? t.displayPath);
}
function QoS(e) {
  switch (e) {
    case "connected":
      return;
    case "disconnected":
      return "Workspace is disconnected. Reconnect to search.";
    case "preparing":
      return "Workspace is still connecting. Search will be available when connected.";
    case "reconnecting":
      return "Workspace is reconnecting. Search will be available when connected.";
    case "repairing":
      return "Workspace is repairing the connection. Search will be available when connected.";
  }
}
var BVn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this._workspaceContextService = t, this._searchService = n, this._textModelService = i, this._bulkEditService = r, this._textFileService = s, this._fileService = o, this._storageService = a, this._referencesService = c, this._glassActiveAgentService = l, this._glassTabPersistenceService = u, this._workspaceConnectionService = h, this._extensionService = p, this._state = {
      ...NAt
    }, this._queryRevision = 0, this._resultSetRevision = 0, this._currentSnapshotRevision = {
      query: 0,
      resultSet: 0
    }, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this.scrollTop = 0, this._searchVersion = 0, this._triggerQueryDelayer = this._register(new bg(Rrm)), this._fileMap = new Map(), this._deletedResourceKeys = new Set(), this._dirty = !1, this._register(this._fileService.onDidFilesChange(f => this._onFilesChanged(f))), this._queryBuilder = e.createInstance(rz);
    const g = qoS(this._storageService.get(Hca, vBt.WORKSPACE));
    this._searchHistoryEntries = g.searchHistory.length > fwr ? g.searchHistory.slice(-fwr) : [...g.searchHistory], this._searchHistoryIndex = this._searchHistoryEntries.length, this._state = {
      ...NAt,
      searchQuery: g.searchQuery,
      includePattern: g.includePattern,
      excludePattern: g.excludePattern,
      searchOptions: g.searchOptions
    };
  }
  get state() {
    return this._state;
  }
  updateState(e) {
    const t = "searchQuery" in e || "includePattern" in e || "excludePattern" in e || "searchOptions" in e,
      n = this._state.sidebarMode === "references" && e.sidebarMode !== void 0 && e.sidebarMode !== "references",
      i = {
        ...this._state,
        ...e
      };
    if (e.sidebarMode === "search" && zoS(i) && (i.isReplaceExpanded = !0), this._didSearchInputChange(i)) {
      const r = this._advanceQueryRevision();
      this._pendingStateQueryGeneration = {
        revision: r,
        query: i.searchQuery,
        options: i.searchOptions,
        includePattern: i.includePattern,
        excludePattern: i.excludePattern
      }, i.searchSnapshot !== null && (i.searchSnapshot = {
        ...i.searchSnapshot,
        revision: r
      });
    }
    n && this._referencesService.clear(), this._state = i, t && this._persistSearchInput(), this._onDidChangeState.fire();
  }
  _didSearchInputChange(e) {
    return this._state.searchQuery !== e.searchQuery || this._state.searchMode !== e.searchMode || this._state.includePattern !== e.includePattern || this._state.excludePattern !== e.excludePattern || this._state.searchOptions.isCaseSensitive !== e.searchOptions.isCaseSensitive || this._state.searchOptions.isWholeWord !== e.searchOptions.isWholeWord || this._state.searchOptions.isRegExp !== e.searchOptions.isRegExp;
  }
  _advanceQueryRevision() {
    return this._queryRevision++, this._currentSnapshotRevision = {
      query: this._queryRevision,
      resultSet: this._resultSetRevision
    }, this._currentSnapshotRevision;
  }
  _advanceResultSetRevision(e) {
    return this._resultSetRevision++, this._currentSnapshotRevision = {
      query: e.query,
      resultSet: this._resultSetRevision
    }, this._currentSnapshotRevision;
  }
  _claimQueryRevision({
    query: e,
    options: t,
    includePattern: n,
    excludePattern: i
  }) {
    const r = this._pendingStateQueryGeneration;
    return this._pendingStateQueryGeneration = void 0, r?.query === e && r.includePattern === n && r.excludePattern === i && r.options.isCaseSensitive === t.isCaseSensitive && r.options.isWholeWord === t.isWholeWord && r.options.isRegExp === t.isRegExp ? r.revision : this._advanceQueryRevision();
  }
  _publishQueryRevision(e) {
    const t = this._state.searchSnapshot;
    t === null || t.revision === e || this.updateState({
      searchSnapshot: {
        ...t,
        revision: e
      }
    });
  }
  _isCurrentSearch(e, t) {
    return this._searchVersion === e && this._currentSnapshotRevision === t;
  }
  clearSearch() {
    this.cancel(), this.scrollTop = 0, this.updateState({
      searchQuery: "",
      includePattern: "",
      excludePattern: "",
      replaceValue: "",
      searchMode: "indexed",
      searchSnapshot: null,
      collapsedFiles: {},
      dismissedFiles: {},
      dismissedMatches: {}
    });
  }
  syncSearchFromState(e) {
    const t = this._state.searchQuery;
    if (t.length === 0) {
      this.cancel();
      const n = {};
      this._state.searchMode !== "indexed" && (n.searchMode = "indexed"), this._state.searchSnapshot !== null && (n.searchSnapshot = null), Object.keys(n).length > 0 && this.updateState(n);
      return;
    }
    this.triggerQueryChange(t, this._state.searchOptions, {
      delay: e?.delay,
      canUseIndex: (e?.canUseIndex ?? !1) && this._state.searchMode === "indexed" && t.length >= 3,
      includePattern: this._state.includePattern,
      excludePattern: this._state.excludePattern,
      recordHistory: e?.recordHistory
    });
  }
  _persistSearchInput() {
    const e = {
        searchQuery: this._state.searchQuery,
        includePattern: this._state.includePattern,
        excludePattern: this._state.excludePattern,
        searchOptions: this._state.searchOptions,
        searchHistory: [...this._searchHistoryEntries]
      },
      t = e.searchOptions.isCaseSensitive || e.searchOptions.isWholeWord || e.searchOptions.isRegExp;
    if (!e.searchQuery && !e.includePattern && !e.excludePattern && e.searchHistory.length === 0 && !t) {
      this._storageService.remove(Hca, vBt.WORKSPACE);
      return;
    }
    this._storageService.store(Hca, JSON.stringify(e), vBt.WORKSPACE, dwi.USER);
  }
  _capSearchHistoryEntries(e) {
    return e.length <= fwr ? [...e] : e.slice(-fwr);
  }
  _resetSearchHistoryCursorToEnd() {
    this._searchHistoryIndex = this._searchHistoryEntries.length;
  }
  _replaceLastSearchHistoryEntry(e) {
    const t = this._searchHistoryEntries.slice(0, -1),
      n = t[t.length - 1] === e ? t : [...t, e];
    this._searchHistoryEntries = this._capSearchHistoryEntries(n), this._resetSearchHistoryCursorToEnd(), this._persistSearchInput();
  }
  _noteSearchQueryForNavigation(e) {
    if (e.length === 0) return;
    const t = this._searchHistoryEntries;
    if (this._historyCurrent() === e) return;
    const n = t[t.length - 1];
    if (n !== e) {
      if (n && e.startsWith(n)) {
        this._replaceLastSearchHistoryEntry(e);
        return;
      }
      t.includes(e) || (this._searchHistoryEntries = this._capSearchHistoryEntries([...t, e]), this._resetSearchHistoryCursorToEnd(), this._persistSearchInput());
    }
  }
  _recordSearchQueryFromExecution(e) {
    if (e.length === 0) return;
    const t = this._searchHistoryEntries,
      n = t[t.length - 1];
    if (n !== e) {
      if (n && e.startsWith(n)) {
        this._replaceLastSearchHistoryEntry(e);
        return;
      }
      this._searchHistoryEntries = this._capSearchHistoryEntries([...t, e]), this._resetSearchHistoryCursorToEnd(), this._persistSearchInput();
    }
  }
  _historyCurrent() {
    const e = this._searchHistoryEntries.length;
    return this._searchHistoryIndex < 0 || this._searchHistoryIndex >= e ? null : this._searchHistoryEntries[this._searchHistoryIndex];
  }
  _historyPrevious() {
    return this._searchHistoryIndex <= 0 ? null : (this._searchHistoryIndex--, this._historyCurrent());
  }
  _historyNext() {
    const e = this._searchHistoryEntries.length;
    return this._searchHistoryIndex = Math.min(this._searchHistoryIndex + 1, e), this._historyCurrent();
  }
  _updateSearchQueryFromHistory(e) {
    this._state.searchQuery !== e && (this.updateState({
      searchMode: "indexed",
      searchQuery: e,
      collapsedFiles: {},
      dismissedFiles: {},
      dismissedMatches: {}
    }), this.syncSearchFromState({
      recordHistory: !1
    }));
  }
  showPreviousSearchQuery() {
    const e = this._state.searchQuery;
    this._noteSearchQueryForNavigation(e);
    let t = this._historyPrevious();
    for (; t === e;) t = this._historyPrevious();
    t !== null && this._updateSearchQueryFromHistory(t);
  }
  showNextSearchQuery() {
    const e = this._state.searchQuery;
    this._noteSearchQueryForNavigation(e);
    let t = this._historyNext();
    for (; t === e;) t = this._historyNext();
    this._updateSearchQueryFromHistory(t ?? "");
  }
  triggerQueryChange(e, t, n) {
    const i = n?.includePattern ?? "",
      r = n?.excludePattern ?? "",
      s = this._claimQueryRevision({
        query: e,
        options: t,
        includePattern: i,
        excludePattern: r
      });
    if (e.length === 0) {
      this._triggerQueryDelayer.cancel(), this.updateState({
        searchMode: "indexed",
        searchSnapshot: null
      }), this.cancel();
      return;
    }
    const o = n?.delay ?? Rrm,
      a = n?.canUseIndex ?? !1,
      c = n?.maxResults ?? VoS,
      l = n?.recordHistory ?? !0;
    this.cancel(), this._publishQueryRevision(s), this._triggerQueryDelayer.trigger(() => {
      this._currentSnapshotRevision === s && this.search(e, t, a, c, i, r, l, this._getCurrentEditorPanelAgentId(), s);
    }, o);
  }
  _computeDisplayInfo(e) {
    if (this._workspaceContextService.getWorkspace().folders.length === 0) {
      const n = e.path.split("/").pop() || e.path;
      return {
        displayPath: n,
        rootRelativePath: n
      };
    }
    return YoS(e, this._workspaceContextService);
  }
  _onFilesChanged(e) {
    if (!e.gotDeleted()) return;
    let t = !1;
    for (const [s, o] of this._fileMap) e.contains(o.uri, owi.DELETED) && (this._fileMap.delete(s), this._deletedResourceKeys.add(s), t = !0);
    const n = this._state.searchSnapshot;
    if (!n || n.results.length === 0) return;
    const i = [];
    let r = 0;
    for (const s of n.results) {
      if (e.contains(s.uri, owi.DELETED)) {
        this._deletedResourceKeys.add(s.uriString), t = !0;
        continue;
      }
      r += s.matches.length, i.push(s);
    }
    t && this.updateState({
      searchSnapshot: {
        ...n,
        matchCount: r,
        results: i
      }
    });
  }
  _ingestFileMatch(e) {
    const t = e.resource.toString();
    if (this._deletedResourceKeys.has(t)) return;
    let n = this._fileMap.get(t);
    if (!n) {
      const i = this._computeDisplayInfo(e.resource);
      n = {
        uri: e.resource,
        uriString: t,
        ...i,
        matches: new Map()
      }, this._fileMap.set(t, n);
    }
    for (const i of e.results ?? []) if (izt(i)) for (const r of HoS(i)) n.matches.set(KoS(r), r);
  }
  _snapshotFromFileMap() {
    let e = 0;
    const t = [];
    for (const n of this._fileMap.values()) {
      if (n.matches.size === 0) continue;
      const i = [...n.matches.values()];
      e += i.length, t.push({
        uri: n.uri,
        uriString: n.uriString,
        displayPath: n.displayPath,
        rootRelativePath: n.rootRelativePath,
        workspaceFolderName: n.workspaceFolderName,
        workspaceFolderUriString: n.workspaceFolderUriString,
        workspaceFolderIndex: n.workspaceFolderIndex,
        matches: i
      });
    }
    return t.sort(ZoS), {
      results: t,
      matchCount: e
    };
  }
  _clearPendingFlush() {
    this._fileMap.clear(), this._dirty = !1, this._flushTimer !== void 0 && (clearTimeout(this._flushTimer), this._flushTimer = void 0);
  }
  _getOpenFileUrisForAgent(e) {
    if (!this._glassTabPersistenceService.manager.getGroup(Bca)) return [];
    const t = new Set(),
      n = [];
    for (const i of this._glassTabPersistenceService.manager.getAllTabs()) {
      if (i.kind !== B1.File) continue;
      const r = i.props,
        s = r.filePath;
      typeof s != "string" || s.length === 0 || this._glassTabPersistenceService.isTabVisibleForAgent({
        kind: i.kind,
        props: r
      }, e) && (t.has(s) || (t.add(s), n.push(Ae.parse(s))));
    }
    return n;
  }
  _getCurrentEditorPanelAgentId() {
    return this._glassActiveAgentService.getActiveAgentId() ?? sne;
  }
  search(e, t, n = !1, i = joS, r = "", s = "", o = !0, a, c) {
    const l = c ?? this._claimQueryRevision({
      query: e,
      options: t,
      includePattern: r,
      excludePattern: s
    });
    this._search({
      query: e,
      options: t,
      useIndex: n,
      maxResults: i,
      includePattern: r,
      excludePattern: s,
      recordHistory: o,
      agentId: a,
      queryRevision: l
    });
  }
  _search({
    query: e,
    options: t,
    useIndex: n,
    maxResults: i,
    includePattern: r,
    excludePattern: s,
    recordHistory: o,
    agentId: a,
    queryRevision: c
  }) {
    if (this._currentSnapshotRevision !== c) return;
    o && this._recordSearchQueryFromExecution(e), this._cancelCurrentSearch(), this._clearPendingFlush(), this._deletedResourceKeys.clear(), this._searchVersion++;
    const l = this._searchVersion,
      u = this._advanceResultSetRevision(c),
      h = this._workspaceContextService.getWorkspace().folders.map(G => G.uri),
      p = FoS(h),
      g = p === void 0 ? void 0 : QoS(this._workspaceConnectionService.connectionState.value);
    if (g !== void 0) {
      this.updateState({
        searchSnapshot: {
          revision: u,
          query: e,
          options: t,
          status: "error",
          matchCount: 0,
          limitHit: !1,
          wasIndexed: n,
          results: [],
          errorMessage: g
        }
      });
      return;
    }
    const f = r.trim(),
      v = s.trim(),
      b = Mrm(f),
      y = Mrm(v),
      w = {
        pattern: e,
        isCaseSensitive: t.isCaseSensitive,
        isWordMatch: t.isWholeWord,
        isRegExp: t.isRegExp
      };
    let E;
    if (h.length === 0) {
      const G = a === void 0 ? [] : this._getOpenFileUrisForAgent(a).filter(j => j.scheme === "file");
      if (G.length === 0) {
        this.updateState({
          searchSnapshot: {
            ...$ca,
            revision: u
          }
        });
        return;
      }
      E = this._queryBuilder.textFromFileList(w, G, {
        previewOptions: {
          matchLines: 1,
          charsPerLine: t.isRegExp ? 1e4 : 1e3
        },
        maxResults: i,
        includePattern: b || void 0,
        excludePattern: y ? [{
          pattern: y
        }] : void 0,
        expandPatterns: !0
      });
    } else E = this._queryBuilder.text(w, h, {
      previewOptions: {
        matchLines: 1,
        charsPerLine: t.isRegExp ? 1e4 : 1e3
      },
      maxResults: i,
      useIndex: n && h.every(G => G.scheme === ft.file),
      includePattern: b || void 0,
      excludePattern: y ? [{
        pattern: y
      }] : void 0,
      expandPatterns: !0
    });
    const x = () => {
        if (!this._isCurrentSearch(l, u) || !this._dirty) return;
        this._dirty = !1;
        const {
            results: G,
            matchCount: j
          } = this._snapshotFromFileMap(),
          q = this._state.searchSnapshot ?? $ca;
        this.updateState({
          searchSnapshot: {
            ...q,
            revision: u,
            results: G,
            matchCount: j
          }
        });
      },
      A = () => {
        this._flushTimer === void 0 && (this._flushTimer = setTimeout(() => {
          this._flushTimer = void 0, x();
        }, GoS));
      },
      M = G => {
        this._isCurrentSearch(l, u) && BEo(G) && (this._ingestFileMatch(G), this._dirty = !0, A());
      },
      D = new So();
    this._searchCts = D;
    const {
      syncResults: L,
      asyncResults: O
    } = this._searchService.textSearchSplitSyncAsync(E, D.token, M);
    for (const G of L.results) this._ingestFileMatch(G);
    this._dirty = !1, this._flushTimer !== void 0 && (clearTimeout(this._flushTimer), this._flushTimer = void 0);
    const {
      results: F,
      matchCount: H
    } = this._snapshotFromFileMap();
    this.updateState({
      searchSnapshot: {
        revision: u,
        query: e,
        options: t,
        status: "searching",
        matchCount: H,
        limitHit: L.limitHit ?? !1,
        wasIndexed: E.useIndex ?? !1,
        results: F
      }
    }), (p === void 0 ? O : BoS(this._extensionService, p, D.token, O)).then(G => {
      if (!this._isCurrentSearch(l, u)) return;
      this._flushTimer !== void 0 && (clearTimeout(this._flushTimer), this._flushTimer = void 0);
      const {
        results: j,
        matchCount: q
      } = this._snapshotFromFileMap();
      this._fileMap.clear();
      const z = this._state.searchSnapshot ?? $ca;
      this.updateState({
        searchSnapshot: {
          ...z,
          revision: u,
          status: "done",
          results: j,
          matchCount: q,
          limitHit: G.limitHit || L.limitHit || !1,
          wasIndexed: E.useIndex ?? !1
        }
      });
    }, G => {
      if (!this._isCurrentSearch(l, u)) return;
      this._retireCurrentSearch(), this._clearPendingFlush();
      const j = G instanceof Error ? G.message : "Search failed";
      this.updateState({
        searchSnapshot: {
          revision: u,
          query: e,
          options: t,
          status: "error",
          matchCount: 0,
          limitHit: !1,
          wasIndexed: n,
          results: [],
          errorMessage: j
        }
      });
    });
  }
  async replace(e, t, n, i, r = !1) {
    if (e.length === 0) return;
    const s = new Oca(i, {
        pattern: t,
        isRegExp: n.isRegExp,
        isCaseSensitive: n.isCaseSensitive,
        isWordMatch: n.isWholeWord
      }),
      o = [];
    for (const h of e) {
      var a = [];
      try {
        const g = UoS(a, await this._textModelService.createModelReference(h.fileTarget.uri)).object.textEditorModel,
          {
            lineNumber: f,
            startColumn: v,
            endLineNumber: b,
            endColumn: y
          } = h.match,
          w = new _t(f, v, b, y),
          E = g.getValueInRange(w),
          x = this._getReplaceString(s, E, r);
        x !== null && o.push(new zM(h.fileTarget.uri, {
          range: w,
          text: x
        }));
      } catch (p) {
        var c = p,
          l = !0;
      } finally {
        $oS(a, c, l);
      }
    }
    if (o.length === 0) return;
    await this._bulkEditService.apply(o, {
      quotableLabel: "Search and Replace"
    });
    const u = BVn.REPLACE_SAVE_SOURCE;
    await Promise.all(o.map(h => this._textFileService.files.get(h.resource)?.save({
      source: u
    })));
  }
  _getReplaceString(e, t, n = !1) {
    const i = e.getReplaceString(t, n);
    if (i !== null) return i;
    const r = t.replace(/\r\n/g, `
`);
    return r !== t ? e.getReplaceString(r, n) : null;
  }
  cancel() {
    this._triggerQueryDelayer.cancel(), this._searchVersion++, this._cancelCurrentSearch(), this._clearPendingFlush();
  }
  dispose() {
    this.cancel(), this._pendingStateQueryGeneration = void 0, this._state = {
      ...NAt
    }, this.scrollTop = 0, super.dispose();
  }
  _cancelCurrentSearch() {
    this._searchCts?.cancel(), this._searchCts?.dispose(), this._searchCts = void 0;
  }
  _retireCurrentSearch() {
    this._searchVersion++, this._cancelCurrentSearch();
  }
};
BVn.REPLACE_SAVE_SOURCE = U5.registerSource("glassSearchReplace.source", "Search and Replace"), BVn = re([hme(0, wt), hme(1, pkr), hme(2, AZ), hme(3, Dca), hme(4, wL), hme(5, tm), hme(6, Lca), hme(7, Rca), hme(8, wrm), hme(9, B8), hme(10, N7n), hme(11, Y7e), hme(12, Ua)], BVn), un(WoS, BVn, 1), hz(), vEe(), I(), YUo();
var vwr = new Map();
function JoS(e) {
  try {
    const t = e.getEmptyStateDraft();
    if (F8(t.workspaceIdentifier) || t.workspaceFactory.workspace.value !== void 0) return;
    t.workspaceFactory.load(P1.Unknown).catch(n => Vr(n));
  } catch (t) {
    if (t instanceof LAt) return;
    Vr(t);
  }
}
async function eaS(e, t) {
  await S6n(e.agentRepositoryService, t, async n => {
    if (F8(n.workspaceIdentifier)) return;
    n.workspaceFactory.workspace.value === void 0 && n.workspaceFactory.load(P1.Composer).catch(r => Vr(r));
    const i = await Nit(n.workspaceFactory, P1.Composer, A6n);
    i !== void 0 && e.glassActiveAgentService.getActiveAgentId() === t && dj(i, S4).prewarmAgentHostSession(t);
  });
}
function Drm(e, t) {
  const n = t ?? e.glassActiveAgentService.getActiveAgentId();
  if (!(n === void 0 || n === sne)) try {
    if (!e.agentRepositoryService.isAgentLoaded(n)) return;
    const i = vwr.get(n);
    if (i !== void 0) {
      i.catch(s => Vr(s));
      return;
    }
    const r = eaS(e, n).finally(() => {
      vwr.get(n) === r && vwr.delete(n);
    });
    vwr.set(n, r), r.catch(s => Vr(s));
  } catch (i) {
    Vr(i);
  }
}
var UVn = (e => (e[e.EMPTY_WORKSPACE = 1] = "EMPTY_WORKSPACE", e[e.AGENT_WORKSPACE = 2] = "AGENT_WORKSPACE", e))(UVn || {}),
  Gca = Object.freeze([]);
function $Vn(e, t, n) {
  return e === t ? !0 : e === void 0 || t === void 0 || e.length !== t.length ? !1 : e.every((i, r) => n(i, t[r]));
}
function _wr(e, t) {
  return e === t ? !0 : e == null || t === null || t === void 0 ? !1 : e.equals(t);
}
function jca(e, t) {
  return e === t ? !0 : e === void 0 || t === void 0 ? !1 : e.primary === t.primary && $Vn(e.secondary, t.secondary, Object.is);
}
function taS(e, t) {
  return e.primary === t.primary && $Vn(e.secondary, t.secondary, Object.is) && jca(e.win, t.win) && jca(e.linux, t.linux) && jca(e.mac, t.mac) && e.weight === t.weight && Object.is(e.args, t.args) && _wr(e.when, t.when) && _wr(e.availableWhen, t.availableWhen);
}
function naS(e, t) {
  if (e === t) return !0;
  if (e === void 0 || t === void 0 || e.size !== t.size) return !1;
  for (const [n, i] of e) if (!t.has(n) || !Object.is(i, t.get(n))) return !1;
  return !0;
}
function iaS(e, t) {
  return e.commandId === t.commandId && e.title === t.title && $Vn(e.dynamicTitle, t.dynamicTitle, (n, i) => n.title === i.title && _wr(n.when, i.when)) && e.icon === t.icon && e.glassCategory === t.glassCategory && $Vn(e.keywords, t.keywords, Object.is) && e.opensNestedPalette === t.opensNestedPalette && e.themePreviewSettingsId === t.themePreviewSettingsId && e.f1 === t.f1 && _wr(e.f1When, t.f1When) && e.scope === t.scope && e.keybindingCategory === t.keybindingCategory && e.hidden === t.hidden && e.keybindingDescription === t.keybindingDescription && e.activeInAuxiliaryWindow === t.activeInAuxiliaryWindow && e.menuKeybindingCommandId === t.menuKeybindingCommandId && naS(e.menuAcceleratorOverrides, t.menuAcceleratorOverrides) && $Vn(e.glassKeybindingRules, t.glassKeybindingRules, taS) && e.keybindingCommandId === t.keybindingCommandId;
}
function raS(e, t) {
  return e.length === t.length && e.every((n, i) => n === t[i]);
}
var saS = class {
    constructor() {
      this._commands = new Map(), this._paletteCommands = Gca, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this.getPaletteCommands = () => this._paletteCommands;
    }
    register(e) {
      const t = Symbol(e.commandId),
        n = this._commands.get(e.commandId),
        i = n !== void 0 && iaS(n.entry, e) ? n.entry : e;
      return this._commands.set(e.commandId, {
        entry: i,
        ownerToken: t
      }), (n === void 0 || i !== n.entry) && this._publishChange(), en(() => {
        this._commands.get(e.commandId)?.ownerToken === t && (this._commands.delete(e.commandId), this._publishChange());
      });
    }
    has(e) {
      return this._commands.has(e);
    }
    getCommandScope(e) {
      return this._commands.get(e)?.entry.scope;
    }
    getCommand(e) {
      return this._commands.get(e)?.entry;
    }
    getAllCommands() {
      return Array.from(this._commands.values(), e => e.entry);
    }
    dispose() {
      this._commands.clear(), this._paletteCommands = Gca, this._onDidChange.dispose();
    }
    _publishChange() {
      const e = [];
      for (const {
        entry: t
      } of this._commands.values()) t.f1 && e.push(t);
      raS(this._paletteCommands, e) || (this._paletteCommands = e.length === 0 ? Gca : Object.freeze(e)), this._onDidChange.fire();
    }
  },
  Vca = new saS();
I(), Jt();
function oaS(e) {
  return e.localName === "input" || e.localName === "textarea" || !!e.editContext;
}
function bwr(e) {
  if (!cu(e)) return;
  if (oaS(e)) return e;
  let t = e.closest("[contenteditable]");
  for (; t;) {
    if (cu(t) && t.contentEditable !== "false") return t;
    t = t.parentElement?.closest("[contenteditable]") ?? null;
  }
}
function aaS(e, t) {
  const n = bwr(e),
    i = n ?? (cu(e) ? e : void 0);
  if (!i) return !1;
  const r = `[data-editor-owns-history~="${t}"]`,
    s = n ? r : `${r}, [data-chrome-owns-history~="${t}"]`;
  return i.closest(s) !== null;
}
vEe(), I(), wd(), sf();
var caS = Object.freeze([[uoS.key, !0], [mn.focus.key, !1], [mn.editorTextFocus.key, !1], [mn.textInputFocus.key, !0], [VU.key, !0]]);
function Prm(e) {
  for (const [t, n] of caS) e.isFocused ? e.setContext(t, n) : e.deleteContext(t);
}
I(), Jt(), qn();
function laS(e, t, n = Di) {
  const i = e.key === "Home" ? "backward" : e.key === "End" ? "forward" : void 0;
  if (!n || i === void 0 || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || !z_n(t) && !Lgt(t) || t.ownerDocument.activeElement !== t) return !1;
  const {
    selectionStart: r,
    selectionEnd: s,
    selectionDirection: o
  } = t;
  return r === null ? !1 : (t.ownerDocument.getSelection()?.modify(e.shiftKey ? "extend" : "move", i, "lineboundary"), t.selectionStart !== r || t.selectionEnd !== s || t.selectionDirection !== o);
}
function uaS(e, t, {
  macintosh: n = Di,
  auxiliaryWindow: i = !1
} = {}) {
  const r = CWc(e, t, n);
  if (r !== void 0) return r;
  if (e.shiftKey) return;
  const s = n && !i;
  switch (t) {
    case "c":
      return s ? void 0 : "copy";
    case "v":
      return s ? void 0 : "paste";
    case "x":
      return s ? void 0 : "cut";
    default:
      return;
  }
}
function daS(e, t) {
  const n = TWc(t);
  return n !== void 0 && (bwr(e)?.closest('[data-editor-owns-history="true"]') != null || aaS(e, n));
}
function haS(e, t) {
  return e.querySelector("[data-block-global-shortcuts]") !== null && e.querySelector(`[data-block-global-shortcuts=""], [data-block-global-shortcuts~="${CSS.escape(t)}"]`) !== null;
}
function paS(e, t) {
  let n = maS(e.target);
  for (; n !== null;) {
    if (cu(n) && n.classList.contains(t)) return !0;
    n = gaS(n);
  }
  return !1;
}
function maS(e) {
  if (!cu(e)) return mrs(e) ? e : null;
  let t = e;
  for (; t.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
  return t;
}
function gaS(e) {
  if (cu(e) && e.assignedSlot !== null) return e.assignedSlot;
  const t = e.parentNode;
  return t !== null && prs(t) ? t.host : t;
}
function faS(e) {
  return e.key === "Escape" && !e.isComposing && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey;
}
var vaS = '[role="dialog"], [role="alertdialog"], [role="menu"], [aria-modal="true"], dialog[open]';
function _aS(e) {
  for (const t of e.querySelectorAll(vaS)) if (t.checkVisibility()) return !0;
  return !1;
}
function baS(e) {
  return e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "c";
}
function yaS(e) {
  if (!e) return !1;
  const t = e.tagName;
  if (t === "INPUT" || t === "TEXTAREA") {
    const a = e;
    return a.selectionStart !== null && a.selectionEnd !== null && a.selectionStart !== a.selectionEnd;
  }
  const n = e.ownerDocument.defaultView?.getSelection();
  if (!n || n.isCollapsed) return !1;
  const i = n.anchorNode,
    r = n.focusNode,
    s = e.ownerDocument.activeElement,
    o = cu(s) && s.contains(e) ? s : e;
  return i !== null && r !== null && o.contains(i) && o.contains(r);
}
function Lrm(e, t) {
  const i = (cu(e) ? e.ownerDocument : rn.document).defaultView?.getSelection();
  if (!i || i.isCollapsed) return !1;
  const r = i.anchorNode,
    s = i.focusNode;
  return r === null || s === null ? !1 : t === void 0 || !t.contains(r) || !t.contains(s);
}
function SaS(e) {
  return e.workspaceFactory.workspace.value?.workspaceIdentifier.id;
}