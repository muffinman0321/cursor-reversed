var zRl,
  VRl,
  mye,
  Jog,
  eag,
  a3i,
  Uxt,
  jxt,
  tag,
  KRl,
  nag,
  iag,
  l3i,
  g1s,
  v1s,
  DDn,
  $xt = L({
    "glass-workspace-search-service.js"() {
      "use strict";

      E(), QXt(), Xn(), fo(), qt(), WB(), Ve(), Yi(), Rr(), Sn(), Wj(), Js(), vv(), Un(), kt(), Sd(), cd(), oS(), gv(), id(), w4e(), Mog(), oN(), y_(), Wpe(), l_(), s3i(), fu(), rx(), Act(), Hx0(), zRl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), VRl = t => {
        throw TypeError(t);
      }, mye = (t, e) => (n, i) => e(n, i, t), Jog = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && VRl("Object expected");
          var i, r;
          n && (i = e[zRl("asyncDispose")]), i === void 0 && (i = e[zRl("dispose")], n && (r = i)), typeof i != "function" && VRl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, eag = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, a3i = {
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
      }, Uxt = Qn("glassWorkspaceSearchService"), jxt = {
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
      }, tag = 80, KRl = 300, nag = 2e4, iag = 5e3, l3i = 100, g1s = "cursor/glass.workspaceSearch.filters", v1s = {
        searchQuery: "",
        includePattern: "",
        excludePattern: "",
        searchOptions: jxt.searchOptions,
        searchHistory: []
      }, DDn = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
          super(), this._workspaceContextService = e, this._searchService = n, this._textModelService = i, this._bulkEditService = r, this._textFileService = s, this._fileService = o, this._storageService = a, this._referencesService = l, this._glassActiveAgentService = c, this._glassTabPersistenceService = u, this._workspaceConnectionService = d, this._extensionService = h, this._state = {
            ...jxt
          }, this._queryRevision = 0, this._resultSetRevision = 0, this._currentSnapshotRevision = {
            query: 0,
            resultSet: 0
          }, this._onDidChangeState = this._register(new Ze()), this.onDidChangeState = this._onDidChangeState.event, this.scrollTop = 0, this._searchVersion = 0, this._triggerQueryDelayer = this._register(new OI(KRl)), this._fileMap = new Map(), this._deletedResourceKeys = new Set(), this._dirty = !1, this._register(this._fileService.onDidFilesChange(f => this._onFilesChanged(f))), this._queryBuilder = t.createInstance(GCe);
          const p = Gx0(this._storageService.get(g1s, qo.WORKSPACE));
          this._searchHistoryEntries = p.searchHistory.length > l3i ? p.searchHistory.slice(-l3i) : [...p.searchHistory], this._searchHistoryIndex = this._searchHistoryEntries.length, this._state = {
            ...jxt,
            searchQuery: p.searchQuery,
            includePattern: p.includePattern,
            excludePattern: p.excludePattern,
            searchOptions: p.searchOptions
          };
        }
        get state() {
          return this._state;
        }
        updateState(t) {
          const e = "searchQuery" in t || "includePattern" in t || "excludePattern" in t || "searchOptions" in t,
            n = this._state.sidebarMode === "references" && t.sidebarMode !== void 0 && t.sidebarMode !== "references",
            i = {
              ...this._state,
              ...t
            };
          if (t.sidebarMode === "search" && qx0(i) && (i.isReplaceExpanded = !0), this._didSearchInputChange(i)) {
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
          n && this._referencesService.clear(), this._state = i, e && this._persistSearchInput(), this._onDidChangeState.fire();
        }
        _didSearchInputChange(t) {
          return this._state.searchQuery !== t.searchQuery || this._state.searchMode !== t.searchMode || this._state.includePattern !== t.includePattern || this._state.excludePattern !== t.excludePattern || this._state.searchOptions.isCaseSensitive !== t.searchOptions.isCaseSensitive || this._state.searchOptions.isWholeWord !== t.searchOptions.isWholeWord || this._state.searchOptions.isRegExp !== t.searchOptions.isRegExp;
        }
        _advanceQueryRevision() {
          return this._queryRevision++, this._currentSnapshotRevision = {
            query: this._queryRevision,
            resultSet: this._resultSetRevision
          }, this._currentSnapshotRevision;
        }
        _advanceResultSetRevision(t) {
          return this._resultSetRevision++, this._currentSnapshotRevision = {
            query: t.query,
            resultSet: this._resultSetRevision
          }, this._currentSnapshotRevision;
        }
        _claimQueryRevision({
          query: t,
          options: e,
          includePattern: n,
          excludePattern: i
        }) {
          const r = this._pendingStateQueryGeneration;
          return this._pendingStateQueryGeneration = void 0, r?.query === t && r.includePattern === n && r.excludePattern === i && r.options.isCaseSensitive === e.isCaseSensitive && r.options.isWholeWord === e.isWholeWord && r.options.isRegExp === e.isRegExp ? r.revision : this._advanceQueryRevision();
        }
        _publishQueryRevision(t) {
          const e = this._state.searchSnapshot;
          e === null || e.revision === t || this.updateState({
            searchSnapshot: {
              ...e,
              revision: t
            }
          });
        }
        _isCurrentSearch(t, e) {
          return this._searchVersion === t && this._currentSnapshotRevision === e;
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
        syncSearchFromState(t) {
          const e = this._state.searchQuery;
          if (e.length === 0) {
            this.cancel();
            const n = {};
            this._state.searchMode !== "indexed" && (n.searchMode = "indexed"), this._state.searchSnapshot !== null && (n.searchSnapshot = null), Object.keys(n).length > 0 && this.updateState(n);
            return;
          }
          this.triggerQueryChange(e, this._state.searchOptions, {
            delay: t?.delay,
            canUseIndex: (t?.canUseIndex ?? !1) && this._state.searchMode === "indexed" && e.length >= 3,
            includePattern: this._state.includePattern,
            excludePattern: this._state.excludePattern,
            recordHistory: t?.recordHistory
          });
        }
        _persistSearchInput() {
          const t = {
              searchQuery: this._state.searchQuery,
              includePattern: this._state.includePattern,
              excludePattern: this._state.excludePattern,
              searchOptions: this._state.searchOptions,
              searchHistory: [...this._searchHistoryEntries]
            },
            e = t.searchOptions.isCaseSensitive || t.searchOptions.isWholeWord || t.searchOptions.isRegExp;
          if (!t.searchQuery && !t.includePattern && !t.excludePattern && t.searchHistory.length === 0 && !e) {
            this._storageService.remove(g1s, qo.WORKSPACE);
            return;
          }
          this._storageService.store(g1s, JSON.stringify(t), qo.WORKSPACE, qg.USER);
        }
        _capSearchHistoryEntries(t) {
          return t.length <= l3i ? [...t] : t.slice(-l3i);
        }
        _resetSearchHistoryCursorToEnd() {
          this._searchHistoryIndex = this._searchHistoryEntries.length;
        }
        _replaceLastSearchHistoryEntry(t) {
          const e = this._searchHistoryEntries.slice(0, -1),
            n = e[e.length - 1] === t ? e : [...e, t];
          this._searchHistoryEntries = this._capSearchHistoryEntries(n), this._resetSearchHistoryCursorToEnd(), this._persistSearchInput();
        }
        _noteSearchQueryForNavigation(t) {
          if (t.length === 0) return;
          const e = this._searchHistoryEntries;
          if (this._historyCurrent() === t) return;
          const n = e[e.length - 1];
          if (n !== t) {
            if (n && t.startsWith(n)) {
              this._replaceLastSearchHistoryEntry(t);
              return;
            }
            e.includes(t) || (this._searchHistoryEntries = this._capSearchHistoryEntries([...e, t]), this._resetSearchHistoryCursorToEnd(), this._persistSearchInput());
          }
        }
        _recordSearchQueryFromExecution(t) {
          if (t.length === 0) return;
          const e = this._searchHistoryEntries,
            n = e[e.length - 1];
          if (n !== t) {
            if (n && t.startsWith(n)) {
              this._replaceLastSearchHistoryEntry(t);
              return;
            }
            this._searchHistoryEntries = this._capSearchHistoryEntries([...e, t]), this._resetSearchHistoryCursorToEnd(), this._persistSearchInput();
          }
        }
        _historyCurrent() {
          const t = this._searchHistoryEntries.length;
          return this._searchHistoryIndex < 0 || this._searchHistoryIndex >= t ? null : this._searchHistoryEntries[this._searchHistoryIndex];
        }
        _historyPrevious() {
          return this._searchHistoryIndex <= 0 ? null : (this._searchHistoryIndex--, this._historyCurrent());
        }
        _historyNext() {
          const t = this._searchHistoryEntries.length;
          return this._searchHistoryIndex = Math.min(this._searchHistoryIndex + 1, t), this._historyCurrent();
        }
        _updateSearchQueryFromHistory(t) {
          this._state.searchQuery !== t && (this.updateState({
            searchMode: "indexed",
            searchQuery: t,
            collapsedFiles: {},
            dismissedFiles: {},
            dismissedMatches: {}
          }), this.syncSearchFromState({
            recordHistory: !1
          }));
        }
        showPreviousSearchQuery() {
          const t = this._state.searchQuery;
          this._noteSearchQueryForNavigation(t);
          let e = this._historyPrevious();
          for (; e === t;) e = this._historyPrevious();
          e !== null && this._updateSearchQueryFromHistory(e);
        }
        showNextSearchQuery() {
          const t = this._state.searchQuery;
          this._noteSearchQueryForNavigation(t);
          let e = this._historyNext();
          for (; e === t;) e = this._historyNext();
          this._updateSearchQueryFromHistory(e ?? "");
        }
        triggerQueryChange(t, e, n) {
          const i = n?.includePattern ?? "",
            r = n?.excludePattern ?? "",
            s = this._claimQueryRevision({
              query: t,
              options: e,
              includePattern: i,
              excludePattern: r
            });
          if (t.length === 0) {
            this._triggerQueryDelayer.cancel(), this.updateState({
              searchMode: "indexed",
              searchSnapshot: null
            }), this.cancel();
            return;
          }
          const o = n?.delay ?? KRl,
            a = n?.canUseIndex ?? !1,
            l = n?.maxResults ?? iag,
            c = n?.recordHistory ?? !0;
          this.cancel(), this._publishQueryRevision(s), this._triggerQueryDelayer.trigger(() => {
            this._currentSnapshotRevision === s && this.search(t, e, a, l, i, r, c, this._getCurrentEditorPanelAgentId(), s);
          }, o);
        }
        _computeDisplayInfo(t) {
          if (this._workspaceContextService.getWorkspace().folders.length === 0) {
            const n = t.path.split("/").pop() || t.path;
            return {
              displayPath: n,
              rootRelativePath: n
            };
          }
          return Vx0(t, this._workspaceContextService);
        }
        _onFilesChanged(t) {
          if (!t.gotDeleted()) return;
          let e = !1;
          for (const [s, o] of this._fileMap) t.contains(o.uri, hz.DELETED) && (this._fileMap.delete(s), this._deletedResourceKeys.add(s), e = !0);
          const n = this._state.searchSnapshot;
          if (!n || n.results.length === 0) return;
          const i = [];
          let r = 0;
          for (const s of n.results) {
            if (t.contains(s.uri, hz.DELETED)) {
              this._deletedResourceKeys.add(s.uriString), e = !0;
              continue;
            }
            r += s.matches.length, i.push(s);
          }
          e && this.updateState({
            searchSnapshot: {
              ...n,
              matchCount: r,
              results: i
            }
          });
        }
        _ingestFileMatch(t) {
          const e = t.resource.toString();
          if (this._deletedResourceKeys.has(e)) return;
          let n = this._fileMap.get(e);
          if (!n) {
            const i = this._computeDisplayInfo(t.resource);
            n = {
              uri: t.resource,
              uriString: e,
              ...i,
              matches: new Map()
            }, this._fileMap.set(e, n);
          }
          for (const i of t.results ?? []) if (sRn(i)) for (const r of Wx0(i)) n.matches.set(zx0(r), r);
        }
        _snapshotFromFileMap() {
          let t = 0;
          const e = [];
          for (const n of this._fileMap.values()) {
            if (n.matches.size === 0) continue;
            const i = [...n.matches.values()];
            t += i.length, e.push({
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
          return e.sort(Yx0), {
            results: e,
            matchCount: t
          };
        }
        _clearPendingFlush() {
          this._fileMap.clear(), this._dirty = !1, this._flushTimer !== void 0 && (clearTimeout(this._flushTimer), this._flushTimer = void 0);
        }
        _getOpenFileUrisForAgent(t) {
          if (!this._glassTabPersistenceService.manager.getGroup(Ds)) return [];
          const e = new Set(),
            n = [];
          for (const i of this._glassTabPersistenceService.manager.getAllTabs()) {
            if (i.kind !== Ot.File) continue;
            const r = i.props,
              s = r.filePath;
            typeof s != "string" || s.length === 0 || this._glassTabPersistenceService.isTabVisibleForAgent({
              kind: i.kind,
              props: r
            }, t) && (e.has(s) || (e.add(s), n.push(st.parse(s))));
          }
          return n;
        }
        _getCurrentEditorPanelAgentId() {
          return this._glassActiveAgentService.getActiveAgentId() ?? uh;
        }
        search(t, e, n = !1, i = nag, r = "", s = "", o = !0, a, l) {
          const c = l ?? this._claimQueryRevision({
            query: t,
            options: e,
            includePattern: r,
            excludePattern: s
          });
          this._search({
            query: t,
            options: e,
            useIndex: n,
            maxResults: i,
            includePattern: r,
            excludePattern: s,
            recordHistory: o,
            agentId: a,
            queryRevision: c
          });
        }
        _search({
          query: t,
          options: e,
          useIndex: n,
          maxResults: i,
          includePattern: r,
          excludePattern: s,
          recordHistory: o,
          agentId: a,
          queryRevision: l
        }) {
          if (this._currentSnapshotRevision !== l) return;
          o && this._recordSearchQueryFromExecution(t), this._cancelCurrentSearch(), this._clearPendingFlush(), this._deletedResourceKeys.clear(), this._searchVersion++;
          const c = this._searchVersion,
            u = this._advanceResultSetRevision(l),
            d = this._workspaceContextService.getWorkspace().folders.map(U => U.uri),
            h = jx0(d),
            p = h === void 0 ? void 0 : Zx0(this._workspaceConnectionService.connectionState.value);
          if (p !== void 0) {
            this.updateState({
              searchSnapshot: {
                revision: u,
                query: t,
                options: e,
                status: "error",
                matchCount: 0,
                limitHit: !1,
                wasIndexed: n,
                results: [],
                errorMessage: p
              }
            });
            return;
          }
          const f = r.trim(),
            g = s.trim(),
            _ = Zog(f),
            b = Zog(g),
            y = {
              pattern: t,
              isCaseSensitive: e.isCaseSensitive,
              isWordMatch: e.isWholeWord,
              isRegExp: e.isRegExp
            };
          let S;
          if (d.length === 0) {
            const U = a === void 0 ? [] : this._getOpenFileUrisForAgent(a).filter(j => j.scheme === "file");
            if (U.length === 0) {
              this.updateState({
                searchSnapshot: {
                  ...a3i,
                  revision: u
                }
              });
              return;
            }
            S = this._queryBuilder.textFromFileList(y, U, {
              previewOptions: {
                matchLines: 1,
                charsPerLine: e.isRegExp ? 1e4 : 1e3
              },
              maxResults: i,
              includePattern: _ || void 0,
              excludePattern: b ? [{
                pattern: b
              }] : void 0,
              expandPatterns: !0
            });
          } else S = this._queryBuilder.text(y, d, {
            previewOptions: {
              matchLines: 1,
              charsPerLine: e.isRegExp ? 1e4 : 1e3
            },
            maxResults: i,
            useIndex: n && d.every(U => U.scheme === Mt.file),
            includePattern: _ || void 0,
            excludePattern: b ? [{
              pattern: b
            }] : void 0,
            expandPatterns: !0
          });
          const k = () => {
              if (!this._isCurrentSearch(c, u) || !this._dirty) return;
              this._dirty = !1;
              const {
                  results: U,
                  matchCount: j
                } = this._snapshotFromFileMap(),
                $ = this._state.searchSnapshot ?? a3i;
              this.updateState({
                searchSnapshot: {
                  ...$,
                  revision: u,
                  results: U,
                  matchCount: j
                }
              });
            },
            w = () => {
              this._flushTimer === void 0 && (this._flushTimer = setTimeout(() => {
                this._flushTimer = void 0, k();
              }, tag));
            },
            T = U => {
              this._isCurrentSearch(c, u) && sdl(U) && (this._ingestFileMatch(U), this._dirty = !0, w());
            },
            I = new Al();
          this._searchCts = I;
          const {
            syncResults: A,
            asyncResults: P
          } = this._searchService.textSearchSplitSyncAsync(S, I.token, T);
          for (const U of A.results) this._ingestFileMatch(U);
          this._dirty = !1, this._flushTimer !== void 0 && (clearTimeout(this._flushTimer), this._flushTimer = void 0);
          const {
            results: M,
            matchCount: N
          } = this._snapshotFromFileMap();
          this.updateState({
            searchSnapshot: {
              revision: u,
              query: t,
              options: e,
              status: "searching",
              matchCount: N,
              limitHit: A.limitHit ?? !1,
              wasIndexed: S.useIndex ?? !1,
              results: M
            }
          }), (h === void 0 ? P : $x0(this._extensionService, h, I.token, P)).then(U => {
            if (!this._isCurrentSearch(c, u)) return;
            this._flushTimer !== void 0 && (clearTimeout(this._flushTimer), this._flushTimer = void 0);
            const {
              results: j,
              matchCount: $
            } = this._snapshotFromFileMap();
            this._fileMap.clear();
            const H = this._state.searchSnapshot ?? a3i;
            this.updateState({
              searchSnapshot: {
                ...H,
                revision: u,
                status: "done",
                results: j,
                matchCount: $,
                limitHit: U.limitHit || A.limitHit || !1,
                wasIndexed: S.useIndex ?? !1
              }
            });
          }, U => {
            if (!this._isCurrentSearch(c, u)) return;
            this._retireCurrentSearch(), this._clearPendingFlush();
            const j = U instanceof Error ? U.message : "Search failed";
            this.updateState({
              searchSnapshot: {
                revision: u,
                query: t,
                options: e,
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
        async replace(t, e, n, i, r = !1) {
          if (t.length === 0) return;
          const s = new l1s(i, {
              pattern: e,
              isRegExp: n.isRegExp,
              isCaseSensitive: n.isCaseSensitive,
              isWordMatch: n.isWholeWord
            }),
            o = [];
          for (const d of t) {
            var a = [];
            try {
              const p = Jog(a, await this._textModelService.createModelReference(d.fileTarget.uri)).object.textEditorModel,
                {
                  lineNumber: f,
                  startColumn: g,
                  endLineNumber: _,
                  endColumn: b
                } = d.match,
                y = new zt(f, g, _, b),
                S = p.getValueInRange(y),
                k = this._getReplaceString(s, S, r);
              k !== null && o.push(new bRe(d.fileTarget.uri, {
                range: y,
                text: k
              }));
            } catch (h) {
              var l = h,
                c = !0;
            } finally {
              eag(a, l, c);
            }
          }
          if (o.length === 0) return;
          await this._bulkEditService.apply(o, {
            quotableLabel: "Search and Replace"
          });
          const u = DDn.REPLACE_SAVE_SOURCE;
          await Promise.all(o.map(d => this._textFileService.files.get(d.resource)?.save({
            source: u
          })));
        }
        _getReplaceString(t, e, n = !1) {
          const i = t.getReplaceString(e, n);
          if (i !== null) return i;
          const r = e.replace(/\r\n/g, `
`);
          return r !== e ? t.getReplaceString(r, n) : null;
        }
        cancel() {
          this._triggerQueryDelayer.cancel(), this._searchVersion++, this._cancelCurrentSearch(), this._clearPendingFlush();
        }
        dispose() {
          this.cancel(), this._pendingStateQueryGeneration = void 0, this._state = {
            ...jxt
          }, this.scrollTop = 0, super.dispose();
        }
        _cancelCurrentSearch() {
          this._searchCts?.cancel(), this._searchCts?.dispose(), this._searchCts = void 0;
        }
        _retireCurrentSearch() {
          this._searchVersion++, this._cancelCurrentSearch();
        }
      }, DDn.REPLACE_SAVE_SOURCE = NW.registerSource("glassSearchReplace.source", "Search and Replace"), DDn = Ae([mye(0, _n), mye(1, J_), mye(2, WCe), mye(3, Bxt), mye(4, R6e), mye(5, lv), mye(6, a_), mye(7, Vu), mye(8, RDn), mye(9, Jp), mye(10, $Ve), mye(11, _ie), mye(12, nd)], DDn), Cn(Uxt, DDn, 1);
    }
  });
function Jx0(t) {
  if (Hxt !== void 0) throw new Error("[registerRootWorkspace] a Glass root workspace is already registered");
  return Hxt = t, On(() => {
    Hxt === t && (Hxt = void 0);
  });
}
function _1s(t, e) {
  try {
    return bV(t, e);
  } catch {
    return;
  }
}
function HO(t) {
  if (Hxt === void 0) throw new Error(`[getRequiredRootService] no Glass root workspace is registered while resolving '${String(t)}'; bootstrapRoot registers it, so this code ran before Glass mounted or in a non-Glass host.`);
  return bV(Hxt, t);
}
function YRl(t) {
  return Hxt === void 0 ? void 0 : _1s(Hxt, t);
}
function rag(t, e) {
  return bV(t, e);
}
function eA0(t, e) {
  return _1s(t, e);
}
function t9(t, e) {
  return bV(t, e);
}
function b1s(t, e) {
  return t === void 0 ? void 0 : _1s(t, e);
}
function dg(t, e) {
  return bV(t, e);
}
function tA0(t, e) {
  return t === void 0 ? void 0 : _1s(t, e);
}
var Hxt,
  XRl = L({
    "workspace-services.js"() {
      "use strict";

      E(), Ve(), zd();
    }
  }),
  WO = L({
    "workspace-services.js"() {
      "use strict";

      E(), XRl();
    }
  });
function sag(t) {
  try {
    const e = t.getEmptyStateDraft();
    if (_b(e.workspaceIdentifier) || e.workspaceFactory.workspace.value !== void 0) return;
    e.workspaceFactory.load(Oc.Unknown).catch(n => Sr(n));
  } catch (e) {
    if (e instanceof Oxt) return;
    Sr(e);
  }
}
async function nA0(t, e) {
  await fle(t.agentRepositoryService, e, async n => {
    if (_b(n.workspaceIdentifier)) return;
    n.workspaceFactory.workspace.value === void 0 && n.workspaceFactory.load(Oc.Composer).catch(r => Sr(r));
    const i = await AG(n.workspaceFactory, Oc.Composer, tme);
    i !== void 0 && t.glassActiveAgentService.getActiveAgentId() === e && dg(i, s5).prewarmAgentHostSession(e);
  });
}
function oag(t, e) {
  const n = e ?? t.glassActiveAgentService.getActiveAgentId();
  if (!(n === void 0 || n === uh)) try {
    if (!t.agentRepositoryService.isAgentLoaded(n)) return;
    const i = c3i.get(n);
    if (i !== void 0) {
      i.catch(s => Sr(s));
      return;
    }
    const r = nA0(t, n).finally(() => {
      c3i.get(n) === r && c3i.delete(n);
    });
    c3i.set(n, r), r.catch(s => Sr(s));
  } catch (i) {
    Sr(i);
  }
}
async function iA0(t, e) {
  e.setEditorPanelVisibility({
    source: "local-user-intent",
    visible: !0
  });
  const n = await AG(t.workspaceFactory, Oc.Files, tme);
  dg(n, $Ve).activateApp("file", {
    agentId: uh
  }), dg(n, Uxt).updateState({
    sidebarMode: "files"
  });
  const i = dg(n, Vu),
    r = Ict(i.get(Uh.EDITOR_PREFERENCES, qo.APPLICATION), jle, pye);
  r.fileTreeSidebarExpanded && r.fileTreeSidebarExpandedExplicitlySet || i.store(Uh.EDITOR_PREFERENCES, JSON.stringify(xDn(r, !0)), qo.APPLICATION, qg.USER);
}
async function rA0(t, e, n) {
  const i = t.glassActiveAgentService.getActiveAgentId();
  if (i) return fle(t.agentRepositoryService, i, r => AG(r.workspaceFactory, e, n));
}
async function sA0(t, e, n, i) {
  const r = await rA0(t, n, i);
  if (r) return r;
  let s;
  try {
    s = t.agentRepositoryService.getEmptyStateDraft();
  } catch (o) {
    return Sr(o), null;
  }
  return _b(s.workspaceIdentifier) ? s.workspaceFactory.workspace.value : (s.workspaceFactory.workspace.value === void 0 && e.setEditorPanelVisibility({
    source: "local-user-intent",
    visible: !0
  }), AG(s.workspaceFactory, n, i));
}
async function oA0(t, e, n, i, r, s = tme) {
  const o = e.get(_n),
    a = e.get(Mw),
    l = await sA0(t, a, r, s);
  return l === null ? void 0 : (l === void 0 ? o : dg(l, _n)).invokeFunction(u => n(u, ...i));
}
var c3i,
  QRl = L({
    "glassAgentWorkspaceRouting.js"() {
      "use strict";

      E(), bi(), kt(), xct(), Act(), OM(), ARl(), Eie(), $ze(), i1(), zd(), F_(), fme(), Oie(), fu(), $xt(), C$(), oS(), WO(), c3i = new Map();
    }
  });
function u3i(t, e, n) {
  return t === e ? !0 : t === void 0 || e === void 0 || t.length !== e.length ? !1 : t.every((i, r) => n(i, e[r]));
}
function y1s(t, e) {
  return t === e ? !0 : t == null || e === null || e === void 0 ? !1 : t.equals(e);
}
function ZRl(t, e) {
  return t === e ? !0 : t === void 0 || e === void 0 ? !1 : t.primary === e.primary && u3i(t.secondary, e.secondary, Object.is);
}
function aA0(t, e) {
  return t.primary === e.primary && u3i(t.secondary, e.secondary, Object.is) && ZRl(t.win, e.win) && ZRl(t.linux, e.linux) && ZRl(t.mac, e.mac) && t.weight === e.weight && Object.is(t.args, e.args) && y1s(t.when, e.when) && y1s(t.availableWhen, e.availableWhen);
}
function lA0(t, e) {
  if (t === e) return !0;
  if (t === void 0 || e === void 0 || t.size !== e.size) return !1;
  for (const [n, i] of t) if (!e.has(n) || !Object.is(i, e.get(n))) return !1;
  return !0;
}
function cA0(t, e) {
  return t.commandId === e.commandId && t.title === e.title && u3i(t.dynamicTitle, e.dynamicTitle, (n, i) => n.title === i.title && y1s(n.when, i.when)) && t.icon === e.icon && t.glassCategory === e.glassCategory && u3i(t.keywords, e.keywords, Object.is) && t.opensNestedPalette === e.opensNestedPalette && t.themePreviewSettingsId === e.themePreviewSettingsId && t.f1 === e.f1 && y1s(t.f1When, e.f1When) && t.scope === e.scope && t.keybindingCategory === e.keybindingCategory && t.hidden === e.hidden && t.keybindingDescription === e.keybindingDescription && t.activeInAuxiliaryWindow === e.activeInAuxiliaryWindow && t.menuKeybindingCommandId === e.menuKeybindingCommandId && lA0(t.menuAcceleratorOverrides, e.menuAcceleratorOverrides) && u3i(t.glassKeybindingRules, e.glassKeybindingRules, aA0) && t.keybindingCommandId === e.keybindingCommandId;
}
function uA0(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function dA0(t, e, n) {
  let i;
  switch (n === !0 ? i = void 0 : typeof n == "string" ? i = ft.or(jVe, qXt.isEqualTo(n)) : i = jVe, t) {
    case 1:
      return ft.and(CDn, i, e);
    case 2:
      return ft.and(zDi, e);
    default:
      {
        const r = t;
        throw new Error(`Unknown GlassCommandScope: ${r}`);
      }
  }
}
function hA0(t) {
  if (vr) return t.mac;
  if (La) return t.windows;
  if (n_) return t.linux;
}
async function pA0(t, e, n, i) {
  return e !== 2 ? n(t, ...i) : oA0({
    agentRepositoryService: t.get(oa),
    glassActiveAgentService: t.get(Jp)
  }, t, n, i, Oc.Commands);
}
function Ir(t) {
  const e = new Pt(),
    n = t.enabled ?? !0,
    i = typeof t.f1 == "object" && t.f1 !== null,
    r = n && (t.f1 === !0 || i),
    s = i ? t.f1.when : void 0,
    o = `glass.${t.id}`,
    a = t.scope ?? 1,
    l = t.menu ? Array.isArray(t.menu) ? t.menu : [t.menu] : [],
    c = l[0],
    u = new Map();
  for (const p of l) {
    if (p.acceleratorOverride === void 0) continue;
    const f = hA0(p.acceleratorOverride);
    f !== void 0 && (u.has(p.column) || u.set(p.column, f));
  }
  const {
      keybinding: d
    } = t,
    h = n && d ? Array.isArray(d) ? d : [d] : void 0;
  if (e.add(DTe.register({
    commandId: o,
    title: t.title,
    dynamicTitle: t.dynamicTitle ?? [],
    icon: t.icon,
    glassCategory: t.glassCategory,
    keywords: t.keywords ?? [],
    opensNestedPalette: t.opensNestedPalette,
    themePreviewSettingsId: t.themePreviewSettingsId,
    f1: r,
    f1When: s,
    scope: a,
    keybindingCategory: t.keybindingCategory,
    hidden: t.hidden,
    keybindingDescription: t.keybindingDescription,
    activeInAuxiliaryWindow: t.activeInAuxiliaryWindow,
    menuKeybindingCommandId: l.find(p => p.keybindingCommandId !== void 0)?.keybindingCommandId ?? c?.keybindingCommandId,
    menuAcceleratorOverrides: u,
    glassKeybindingRules: h,
    keybindingCommandId: t.keybindingCommandId
  })), e.add(us.registerCommand({
    id: o,
    handler: (p, ...f) => pA0(p, a, t.run, f)
  })), h) for (const p of h) {
    const {
      availableWhen: f,
      ...g
    } = p;
    e.add(Ga.registerKeybindingRule({
      ...g,
      id: o,
      when: dA0(a, g.when, t.activeInModal)
    }));
  }
  if (n && l.length > 0) for (const p of l) {
    const f = p.when ? ft.and(BA, p.when) : BA;
    e.add(Gi.appendMenuItem(p.column, {
      group: p.group,
      order: p.order,
      when: f,
      command: {
        id: o,
        title: p.title,
        source: cag,
        toggled: p.toggled
      }
    }));
  }
  return e;
}