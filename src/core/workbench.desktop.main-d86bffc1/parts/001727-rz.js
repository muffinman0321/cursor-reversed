rz,
  Xte = W({
    "queryBuilder.js"() {
      "use strict";

      I(), br(), Dfe(), ZD(), aT(), lc(), hi(), ga(), Ui(), Ls(), Ir(), Qt(), Y9e(), ut(), Sn(), Xn(), ul(), di(), Gc(), Tu(), pT(), rz = class {
        constructor(e, t, n, i, r, s) {
          this.configurationService = e, this.workspaceContextService = t, this.editorGroupsService = n, this.logService = i, this.pathService = r, this.uriIdentityService = s;
        }
        text(e, t, n = {}) {
          e = this.getContentPattern(e, n);
          const i = this.configurationService.getValue(),
            r = t && t.some(o => !this.configurationService.getValue({
              resource: o
            }).search.useRipgrep);
          return {
            ...this.commonQuery(t?.map(awi), n),
            type: 2,
            contentPattern: e,
            previewOptions: n.previewOptions,
            maxFileSize: n.maxFileSize,
            usePCRE2: i.search.usePCRE2 || r || !1,
            surroundingContext: n.surroundingContext,
            userDisabledExcludesAndIgnoreFiles: n.disregardExcludeSettings && n.disregardIgnoreFiles,
            useIndex: n.useIndex
          };
        }
        textFromFileList(e, t, n = {}) {
          e = this.getContentPattern(e, n);
          const i = this.configurationService.getValue(),
            r = this.commonQuery([], n),
            s = t.filter(a => Y5n(r, a.fsPath));
          return {
            ...this.commonQueryFromFileList(s),
            _reason: n._reason,
            type: 2,
            contentPattern: e,
            previewOptions: n.previewOptions,
            maxFileSize: n.maxFileSize,
            maxResults: n.maxResults,
            usePCRE2: i.search.usePCRE2 || !1,
            surroundingContext: n.surroundingContext,
            useIndex: n.useIndex
          };
        }
        getContentPattern(e, t) {
          const n = this.configurationService.getValue();
          e.isRegExp && (e.pattern = e.pattern.replace(/\r?\n/g, "\\n"));
          const i = {
            ...e,
            wordSeparators: n.editor.wordSeparators
          };
          return this.isCaseSensitive(e, t) && (i.isCaseSensitive = !0), this.isMultiline(e) && (i.isMultiline = !0), t.notebookSearchConfig?.includeMarkupInput && (i.notebookInfo || (i.notebookInfo = {}), i.notebookInfo.isInNotebookMarkdownInput = t.notebookSearchConfig.includeMarkupInput), t.notebookSearchConfig?.includeMarkupPreview && (i.notebookInfo || (i.notebookInfo = {}), i.notebookInfo.isInNotebookMarkdownPreview = t.notebookSearchConfig.includeMarkupPreview), t.notebookSearchConfig?.includeCodeInput && (i.notebookInfo || (i.notebookInfo = {}), i.notebookInfo.isInNotebookCellInput = t.notebookSearchConfig.includeCodeInput), t.notebookSearchConfig?.includeOutput && (i.notebookInfo || (i.notebookInfo = {}), i.notebookInfo.isInNotebookCellOutput = t.notebookSearchConfig.includeOutput), i;
        }
        file(e, t = {}) {
          return {
            ...this.commonQuery(e, t),
            type: 1,
            filePattern: t.filePattern ? t.filePattern.trim() : t.filePattern,
            exists: t.exists,
            sortByScore: t.sortByScore,
            cacheKey: t.cacheKey,
            shouldGlobMatchFilePattern: t.shouldGlobSearch,
            maxDepth: t.maxDepth
          };
        }
        handleIncludeExclude(e, t) {
          if (!e) return {};
          if (Array.isArray(e)) {
            if (e = e.filter(n => n.length > 0).map(ntr), !e.length) return {};
          } else e = ntr(e);
          return t ? this.parseSearchPaths(e) : {
            pattern: VEo(...(Array.isArray(e) ? e : [e]))
          };
        }
        commonQuery(e = [], t = {}) {
          let n = Array.isArray(t.excludePattern) ? t.excludePattern.map(l => l.pattern).flat() : t.excludePattern;
          n = n?.length === 1 ? n[0] : n;
          const i = this.handleIncludeExclude(t.includePattern, t.expandPatterns),
            r = this.handleIncludeExclude(n, t.expandPatterns),
            s = e.length > 1,
            o = (i.searchPaths && i.searchPaths.length ? i.searchPaths.map(l => this.getFolderQueryForSearchPath(l, t, r)) : e.map(l => this.getFolderQueryForRoot(l, t, r, s))).filter(l => !!l),
            a = {
              _reason: t._reason,
              folderQueries: o,
              usingSearchPaths: !!(i.searchPaths && i.searchPaths.length),
              extraFileResources: t.extraFileResources,
              excludePattern: r.pattern,
              includePattern: i.pattern,
              onlyOpenEditors: t.onlyOpenEditors,
              maxResults: t.maxResults,
              onlyFileScheme: t.onlyFileScheme
            };
          if (t.onlyOpenEditors) {
            const l = id(this.editorGroupsService.groups.flatMap(p => p.editors.map(g => g.resource)));
            this.logService.trace("QueryBuilder#commonQuery - openEditor URIs", JSON.stringify(l));
            const u = l.filter(p => Y5n(a, p.fsPath)),
              h = this.commonQueryFromFileList(u);
            return this.logService.trace("QueryBuilder#commonQuery - openEditor Query", JSON.stringify(h)), {
              ...a,
              ...h
            };
          }
          const c = t.extraFileResources && t.extraFileResources.filter(l => Y5n(a, l.fsPath));
          return a.extraFileResources = c && c.length ? c : void 0, a;
        }
        commonQueryFromFileList(e) {
          const t = [],
            n = new $c(),
            i = {};
          let r = !1;
          return e.forEach(s => {
            if (s.scheme === ft.walkThrough) return;
            if (dns(s)) {
              const a = this.workspaceContextService.getWorkspaceFolder(s)?.uri ?? this.uriIdentityService.extUri.dirname(s);
              let c = n.get(a);
              c || (r = !0, c = {
                folder: a,
                includePattern: {}
              }, t.push(c), n.set(a, c));
              const l = Z5e(a.fsPath, s.fsPath);
              al(c.includePattern)[l.replace(/\\/g, "/")] = !0;
            } else s.fsPath && (r = !0, i[s.fsPath] = !0);
          }), {
            folderQueries: t,
            includePattern: i,
            usingSearchPaths: !0,
            excludePattern: r ? void 0 : {
              "**/*": !0
            }
          };
        }
        isCaseSensitive(e, t) {
          if (t.isSmartCase) {
            if (e.isRegExp) {
              if (Nts(e.pattern, !0)) return !0;
            } else if (Nts(e.pattern)) return !0;
          }
          return !!e.isCaseSensitive;
        }
        isMultiline(e) {
          return e.isMultiline || e.isRegExp && Pas(e.pattern) || e.pattern.indexOf(`
`) >= 0 ? !0 : !!e.isMultiline;
        }
        parseSearchPaths(e) {
          const t = u => nN(u) || /^\.\.?([\/\\]|$)/.test(u),
            i = (Array.isArray(e) ? e : Fk_(e)).map(u => {
              const h = this.pathService.resolvedUserHome;
              return h ? OXs(u, h.scheme === ft.file ? h.fsPath : h.path) : u;
            }),
            r = dFt(i, u => t(u) ? "searchPaths" : "exprSegments"),
            s = (r.exprSegments || []).map(u => jre(u, "/")).map(u => jre(u, "\\")).map(u => (u[0] === "." && (u = "*" + u), Bk_(u))),
            o = {},
            a = this.expandSearchPathPatterns(r.searchPaths || []);
          a && a.length && (o.searchPaths = a);
          const c = s.flat(),
            l = VEo(...c);
          return l && (o.pattern = l), o;
        }
        getExcludesForFolder(e, t) {
          return t.disregardExcludeSettings ? void 0 : Jer(e, !t.disregardSearchExcludeSettings);
        }
        expandSearchPathPatterns(e) {
          if (!e || !e.length) return [];
          const t = e.flatMap(i => {
              let {
                pathPortion: r,
                globPortion: s
              } = Ok_(i);
              return s && (s = qEo(s)), this.expandOneSearchPath(r).flatMap(a => this.resolveOneSearchPathPattern(a, s));
            }),
            n = new Map();
          return t.forEach(i => {
            const r = i.searchPath.toString(),
              s = n.get(r);
            s ? i.pattern && (s.pattern = s.pattern || {}, s.pattern[i.pattern] = !0) : n.set(r, {
              searchPath: i.searchPath,
              pattern: i.pattern ? VEo(i.pattern) : void 0
            });
          }), Array.from(n.values());
        }
        expandOneSearchPath(e) {
          if (nN(e)) {
            const t = this.workspaceContextService.getWorkspace().folders;
            return t[0] && t[0].uri.scheme !== ft.file ? [{
              searchPath: t[0].uri.with({
                path: e
              })
            }] : [{
              searchPath: Ae.file(yM(e))
            }];
          }
          if (this.workspaceContextService.getWorkbenchState() === 2) {
            const t = this.workspaceContextService.getWorkspace().folders[0].uri;
            if (e = ntr(e), e.startsWith("../") || e === "..") {
              const i = su.resolve(t.path, e);
              return [{
                searchPath: t.with({
                  path: i
                })
              }];
            }
            const n = qEo(e);
            return [{
              searchPath: t,
              pattern: n
            }];
          } else {
            if (e === "./" || e === ".\\") return [];
            {
              const t = e.replace(/^\.[\/\\]/, ""),
                i = this.workspaceContextService.getWorkspace().folders.map(r => {
                  const s = t.match(new RegExp(`^${KC(r.name)}(?:/(.*)|$)`));
                  return s ? {
                    match: s,
                    folder: r
                  } : null;
                }).filter(Pl);
              if (i.length) return i.map(r => {
                const s = r.match[1];
                return {
                  searchPath: r.folder.uri,
                  pattern: s && qEo(s)
                };
              });
              {
                const r = e.match(/\.[\/\\](.+)[\/\\]?/),
                  s = r ? r[1] : e,
                  o = k(13002, null, s);
                throw new Error(o);
              }
            }
          }
        }
        resolveOneSearchPathPattern(e, t) {
          const n = e.pattern && t ? `${e.pattern}/${t}` : e.pattern || t,
            i = [{
              searchPath: e.searchPath,
              pattern: n
            }];
          return n && !n.endsWith("**") && i.push({
            searchPath: e.searchPath,
            pattern: n + "/**"
          }), i;
        }
        getFolderQueryForSearchPath(e, t, n) {
          const i = this.getFolderQueryForRoot(awi(e.searchPath), t, n, !1);
          return i ? {
            ...i,
            includePattern: e.pattern
          } : null;
        }
        getFolderQueryForRoot(e, t, n, i) {
          let r;
          const s = Ae.isUri(e) ? e : e.uri;
          let o = t.excludePattern?.map(p => {
            const g = t.excludePattern && Nk_(p) ? p.uri : void 0;
            return !g || !(Ae.isUri(e) && this.uriIdentityService.extUri.isEqual(e, g)) ? g : void 0;
          });
          if (o?.length || (o = [void 0]), n.searchPaths) {
            const p = n.searchPaths.filter(g => xc(g.searchPath, s))[0];
            if (p && !p.pattern) return null;
            p && (r = p.pattern);
          }
          const a = this.configurationService.getValue({
              resource: s
            }),
            l = {
              ...(this.getExcludesForFolder(a, t) || {}),
              ...(r || {})
            },
            u = Ae.isUri(e) ? _o(e) : e.name,
            h = o.map(p => Object.keys(l).length > 0 ? {
              folder: p,
              pattern: l
            } : void 0).filter(p => p);
          return {
            folder: s,
            folderName: i ? u : void 0,
            excludePattern: h,
            fileEncoding: a.files && a.files.encoding,
            disregardIgnoreFiles: typeof t.disregardIgnoreFiles == "boolean" ? t.disregardIgnoreFiles : !a.search.useIgnoreFiles,
            disregardGlobalIgnoreFiles: typeof t.disregardGlobalIgnoreFiles == "boolean" ? t.disregardGlobalIgnoreFiles : !a.search.useGlobalIgnoreFiles,
            disregardParentIgnoreFiles: typeof t.disregardParentIgnoreFiles == "boolean" ? t.disregardParentIgnoreFiles : !a.search.useParentIgnoreFiles,
            ignoreSymlinks: typeof t.ignoreSymlinks == "boolean" ? t.ignoreSymlinks : !a.search.followSymlinks
          };
        }
      }, rz = re([C(0, qt), C(1, ei), C(2, ys), C(3, Gn), C(4, ql), C(5, xa)], rz);
    }
  }),
  zEo,
  tEh,
  KEo = W({
    "repository_connectweb.js"() {
      "use strict";

      I(), QX(), yi(), zEo = {
        typeName: "aiserver.v1.RepositoryService",
        methods: {
          fastRepoInitHandshake: {
            name: "FastRepoInitHandshake",
            I: UPu,
            O: $Pu,
            kind: se.Unary
          },
          syncMerkleSubtree: {
            name: "SyncMerkleSubtree",
            I: QPu,
            O: JPu,
            kind: se.Unary
          },
          fastUpdateFile: {
            name: "FastUpdateFile",
            I: rLu,
            O: aLu,
            kind: se.Unary
          },
          searchRepositoryV2: {
            name: "SearchRepositoryV2",
            I: qHs,
            O: zHs,
            kind: se.Unary
          },
          removeRepositoryV2: {
            name: "RemoveRepositoryV2",
            I: VHs,
            O: kLu,
            kind: se.Unary
          },
          fastRepoInitHandshakeV2: {
            name: "FastRepoInitHandshakeV2",
            I: WPu,
            O: qPu,
            kind: se.Unary
          },
          syncMerkleSubtreeV2: {
            name: "SyncMerkleSubtreeV2",
            I: tLu,
            O: nLu,
            kind: se.Unary
          },
          fastUpdateFileV2: {
            name: "FastUpdateFileV2",
            I: lLu,
            O: dLu,
            kind: se.Unary
          },
          fastRepoSyncComplete: {
            name: "FastRepoSyncComplete",
            I: XPu,
            O: ZPu,
            kind: se.Unary
          },
          semSearchFast: {
            name: "SemSearchFast",
            I: KHs,
            O: XHs,
            kind: se.ServerStreaming
          },
          semSearch: {
            name: "SemSearch",
            I: KHs,
            O: XHs,
            kind: se.ServerStreaming
          },
          ensureIndexCreated: {
            name: "EnsureIndexCreated",
            I: FPu,
            O: BPu,
            kind: se.Unary
          },
          getHighLevelFolderDescription: {
            name: "GetHighLevelFolderDescription",
            I: LPu,
            O: OPu,
            kind: se.Unary
          },
          getEmbeddings: {
            name: "GetEmbeddings",
            I: bLu,
            O: yLu,
            kind: se.Unary
          },
          getUploadLimits: {
            name: "GetUploadLimits",
            I: pLu,
            O: mLu,
            kind: se.Unary
          },
          getNumFilesToSend: {
            name: "GetNumFilesToSend",
            I: gLu,
            O: fLu,
            kind: se.Unary
          },
          getAvailableChunkingStrategies: {
            name: "GetAvailableChunkingStrategies",
            I: vLu,
            O: _Lu,
            kind: se.Unary
          },
          getLineNumberClassifications: {
            name: "GetLineNumberClassifications",
            I: RLu,
            O: MLu,
            kind: se.ServerStreaming
          },
          getCopyStatus: {
            name: "GetCopyStatus",
            I: DLu,
            O: PLu,
            kind: se.Unary
          }
        }
      }, tEh = {
        typeName: "aiserver.v1.GitIndexService",
        methods: {
          repoHistoryInitHandshake: {
            name: "RepoHistoryInitHandshake",
            I: BLu,
            O: $Lu,
            kind: se.Unary
          },
          repoHistorySyncOne: {
            name: "RepoHistorySyncOne",
            I: WLu,
            O: GLu,
            kind: se.Unary
          },
          repoHistorySyncComplete: {
            name: "RepoHistorySyncComplete",
            I: VLu,
            O: KLu,
            kind: se.Unary
          },
          removeRepoHistory: {
            name: "RemoveRepoHistory",
            I: JLu,
            O: eNu,
            kind: se.Unary
          },
          searchPRHistory: {
            name: "SearchPRHistory",
            I: YLu,
            O: ZLu,
            kind: se.Unary
          },
          getPRIndexingStatus: {
            name: "GetPRIndexingStatus",
            I: nNu,
            O: iNu,
            kind: se.Unary
          }
        }
      };
    }
  }),
  nEh,
  iEh,
  rEh,
  Hk_ = W({
    "inline_gpt4_pb.js"() {
      "use strict";

      I(), yi(), Su(), QX(), nEh = S.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: JC
      }, {
        no: 6,
        name: "repositories",
        kind: "message",
        T: S1,
        repeated: !0
      }, {
        no: 7,
        name: "context_blocks",
        kind: "message",
        T: iEh,
        repeated: !0
      }, {
        no: 13,
        name: "explicit_context",
        kind: "message",
        T: sF
      }, {
        no: 14,
        name: "model_details",
        kind: "message",
        T: Cf
      }, {
        no: 15,
        name: "linter_errors",
        kind: "message",
        T: mN
      }]), iEh = S.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock", () => [{
        no: 1,
        name: "context_type",
        kind: "enum",
        T: S.getEnumType(rEh)
      }, {
        no: 2,
        name: "blocks",
        kind: "message",
        T: EM,
        repeated: !0
      }], {
        localName: "StreamInlineLongCompletionRequest_ContextBlock"
      }), rEh = S.makeEnum("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock.ContextType", [{
        no: 0,
        name: "CONTEXT_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CONTEXT_TYPE_RECENT_LOCATIONS",
        localName: "RECENT_LOCATIONS"
      }]);
    }
  }),
  sEh,
  oEh,
  aEh,
  Wk_ = W({
    "fastpreviews_pb.js"() {
      "use strict";

      I(), yi(), Su(), sEh = S.makeMessageType("aiserver.v1.StreamAiPreviewsIntent", () => [{
        no: 1,
        name: "main_symbols_to_analyze_from_go_to_def",
        kind: "message",
        T: Nwn,
        repeated: !0
      }, {
        no: 4,
        name: "main_symbol_hover_details",
        kind: "message",
        T: kms
      }, {
        no: 3,
        name: "related_symbols",
        kind: "message",
        T: Nwn,
        repeated: !0
      }, {
        no: 6,
        name: "main_symbols_to_analyze_from_implementations",
        kind: "message",
        T: Nwn,
        repeated: !0
      }]), oEh = S.makeMessageType("aiserver.v1.StreamAiPreviewsRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: JC
      }, {
        no: 2,
        name: "intent",
        kind: "message",
        T: sEh
      }, {
        no: 14,
        name: "model_details",
        kind: "message",
        T: Cf
      }, {
        no: 15,
        name: "is_detailed",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), aEh = S.makeMessageType("aiserver.v1.StreamAiPreviewsResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  cEh,
  mit,
  Q5n,
  lEh,
  uEh,
  dEh,
  J5n,
  hEh,
  pEh,
  e9n,
  mEh,
  YEo,
  XEo,
  ZEo,
  gEh,
  QEo,
  JEo,
  eIo,
  tIo,
  fEh,
  nIo,
  vEh,
  iIo,
  rIo,
  _Eh,
  bEh,
  yEh,
  t9n,
  SEh,
  kEh,
  wEh,
  CEh,
  TEh,
  EEh,
  IEh