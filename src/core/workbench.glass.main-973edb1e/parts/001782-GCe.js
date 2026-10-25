GCe,
  w4e = L({
    "queryBuilder.js"() {
      "use strict";

      E(), ho(), $4t(), WB(), jx(), hu(), Yi(), Gl(), Rr(), Da(), Eo(), Sn(), m1t(), Lt(), ur(), Xi(), zp(), wr(), Nd(), sh(), oN(), GCe = class {
        constructor(t, e, n, i, r, s) {
          this.configurationService = t, this.workspaceContextService = e, this.editorGroupsService = n, this.logService = i, this.pathService = r, this.uriIdentityService = s;
        }
        text(t, e, n = {}) {
          t = this.getContentPattern(t, n);
          const i = this.configurationService.getValue(),
            r = e && e.some(o => !this.configurationService.getValue({
              resource: o
            }).search.useRipgrep);
          return {
            ...this.commonQuery(e?.map(I1r), n),
            type: 2,
            contentPattern: t,
            previewOptions: n.previewOptions,
            maxFileSize: n.maxFileSize,
            usePCRE2: i.search.usePCRE2 || r || !1,
            surroundingContext: n.surroundingContext,
            userDisabledExcludesAndIgnoreFiles: n.disregardExcludeSettings && n.disregardIgnoreFiles,
            useIndex: n.useIndex
          };
        }
        textFromFileList(t, e, n = {}) {
          t = this.getContentPattern(t, n);
          const i = this.configurationService.getValue(),
            r = this.commonQuery([], n),
            s = e.filter(a => Nls(r, a.fsPath));
          return {
            ...this.commonQueryFromFileList(s),
            _reason: n._reason,
            type: 2,
            contentPattern: t,
            previewOptions: n.previewOptions,
            maxFileSize: n.maxFileSize,
            maxResults: n.maxResults,
            usePCRE2: i.search.usePCRE2 || !1,
            surroundingContext: n.surroundingContext,
            useIndex: n.useIndex
          };
        }
        getContentPattern(t, e) {
          const n = this.configurationService.getValue();
          t.isRegExp && (t.pattern = t.pattern.replace(/\r?\n/g, "\\n"));
          const i = {
            ...t,
            wordSeparators: n.editor.wordSeparators
          };
          return this.isCaseSensitive(t, e) && (i.isCaseSensitive = !0), this.isMultiline(t) && (i.isMultiline = !0), e.notebookSearchConfig?.includeMarkupInput && (i.notebookInfo || (i.notebookInfo = {}), i.notebookInfo.isInNotebookMarkdownInput = e.notebookSearchConfig.includeMarkupInput), e.notebookSearchConfig?.includeMarkupPreview && (i.notebookInfo || (i.notebookInfo = {}), i.notebookInfo.isInNotebookMarkdownPreview = e.notebookSearchConfig.includeMarkupPreview), e.notebookSearchConfig?.includeCodeInput && (i.notebookInfo || (i.notebookInfo = {}), i.notebookInfo.isInNotebookCellInput = e.notebookSearchConfig.includeCodeInput), e.notebookSearchConfig?.includeOutput && (i.notebookInfo || (i.notebookInfo = {}), i.notebookInfo.isInNotebookCellOutput = e.notebookSearchConfig.includeOutput), i;
        }
        file(t, e = {}) {
          return {
            ...this.commonQuery(t, e),
            type: 1,
            filePattern: e.filePattern ? e.filePattern.trim() : e.filePattern,
            exists: e.exists,
            sortByScore: e.sortByScore,
            cacheKey: e.cacheKey,
            shouldGlobMatchFilePattern: e.shouldGlobSearch,
            maxDepth: e.maxDepth
          };
        }
        handleIncludeExclude(t, e) {
          if (!t) return {};
          if (Array.isArray(t)) {
            if (t = t.filter(n => n.length > 0).map(Fls), !t.length) return {};
          } else t = Fls(t);
          return e ? this.parseSearchPaths(t) : {
            pattern: mdl(...(Array.isArray(t) ? t : [t]))
          };
        }
        commonQuery(t = [], e = {}) {
          let n = Array.isArray(e.excludePattern) ? e.excludePattern.map(c => c.pattern).flat() : e.excludePattern;
          n = n?.length === 1 ? n[0] : n;
          const i = this.handleIncludeExclude(e.includePattern, e.expandPatterns),
            r = this.handleIncludeExclude(n, e.expandPatterns),
            s = t.length > 1,
            o = (i.searchPaths && i.searchPaths.length ? i.searchPaths.map(c => this.getFolderQueryForSearchPath(c, e, r)) : t.map(c => this.getFolderQueryForRoot(c, e, r, s))).filter(c => !!c),
            a = {
              _reason: e._reason,
              folderQueries: o,
              usingSearchPaths: !!(i.searchPaths && i.searchPaths.length),
              extraFileResources: e.extraFileResources,
              excludePattern: r.pattern,
              includePattern: i.pattern,
              onlyOpenEditors: e.onlyOpenEditors,
              maxResults: e.maxResults,
              onlyFileScheme: e.onlyFileScheme
            };
          if (e.onlyOpenEditors) {
            const c = xm(this.editorGroupsService.groups.flatMap(h => h.editors.map(p => p.resource)));
            this.logService.trace("QueryBuilder#commonQuery - openEditor URIs", JSON.stringify(c));
            const u = c.filter(h => Nls(a, h.fsPath)),
              d = this.commonQueryFromFileList(u);
            return this.logService.trace("QueryBuilder#commonQuery - openEditor Query", JSON.stringify(d)), {
              ...a,
              ...d
            };
          }
          const l = e.extraFileResources && e.extraFileResources.filter(c => Nls(a, c.fsPath));
          return a.extraFileResources = l && l.length ? l : void 0, a;
        }
        commonQueryFromFileList(t) {
          const e = [],
            n = new od(),
            i = {};
          let r = !1;
          return t.forEach(s => {
            if (s.scheme === Mt.walkThrough) return;
            if (nDo(s)) {
              const a = this.workspaceContextService.getWorkspaceFolder(s)?.uri ?? this.uriIdentityService.extUri.dirname(s);
              let l = n.get(a);
              l || (r = !0, l = {
                folder: a,
                includePattern: {}
              }, e.push(l), n.set(a, l));
              const c = lAe(a.fsPath, s.fsPath);
              Pd(l.includePattern)[c.replace(/\\/g, "/")] = !0;
            } else s.fsPath && (r = !0, i[s.fsPath] = !0);
          }), {
            folderQueries: e,
            includePattern: i,
            usingSearchPaths: !0,
            excludePattern: r ? void 0 : {
              "**/*": !0
            }
          };
        }
        isCaseSensitive(t, e) {
          if (e.isSmartCase) {
            if (t.isRegExp) {
              if (xMo(t.pattern, !0)) return !0;
            } else if (xMo(t.pattern)) return !0;
          }
          return !!t.isCaseSensitive;
        }
        isMultiline(t) {
          return t.isMultiline || t.isRegExp && hXo(t.pattern) || t.pattern.indexOf(`
`) >= 0 ? !0 : !!t.isMultiline;
        }
        parseSearchPaths(t) {
          const e = u => Aj(u) || /^\.\.?([\/\\]|$)/.test(u),
            i = (Array.isArray(t) ? t : dzk(t)).map(u => {
              const d = this.pathService.resolvedUserHome;
              return d ? S0i(u, d.scheme === Mt.file ? d.fsPath : d.path) : u;
            }),
            r = Hhd(i, u => e(u) ? "searchPaths" : "exprSegments"),
            s = (r.exprSegments || []).map(u => Ike(u, "/")).map(u => Ike(u, "\\")).map(u => (u[0] === "." && (u = "*" + u), hzk(u))),
            o = {},
            a = this.expandSearchPathPatterns(r.searchPaths || []);
          a && a.length && (o.searchPaths = a);
          const l = s.flat(),
            c = mdl(...l);
          return c && (o.pattern = c), o;
        }
        getExcludesForFolder(t, e) {
          return e.disregardExcludeSettings ? void 0 : odl(t, !e.disregardSearchExcludeSettings);
        }
        expandSearchPathPatterns(t) {
          if (!t || !t.length) return [];
          const e = t.flatMap(i => {
              let {
                pathPortion: r,
                globPortion: s
              } = uzk(i);
              return s && (s = fdl(s)), this.expandOneSearchPath(r).flatMap(a => this.resolveOneSearchPathPattern(a, s));
            }),
            n = new Map();
          return e.forEach(i => {
            const r = i.searchPath.toString(),
              s = n.get(r);
            s ? i.pattern && (s.pattern = s.pattern || {}, s.pattern[i.pattern] = !0) : n.set(r, {
              searchPath: i.searchPath,
              pattern: i.pattern ? mdl(i.pattern) : void 0
            });
          }), Array.from(n.values());
        }
        expandOneSearchPath(t) {
          if (Aj(t)) {
            const e = this.workspaceContextService.getWorkspace().folders;
            return e[0] && e[0].uri.scheme !== Mt.file ? [{
              searchPath: e[0].uri.with({
                path: t
              })
            }] : [{
              searchPath: st.file(qN(t))
            }];
          }
          if (this.workspaceContextService.getWorkbenchState() === 2) {
            const e = this.workspaceContextService.getWorkspace().folders[0].uri;
            if (t = Fls(t), t.startsWith("../") || t === "..") {
              const i = Cd.resolve(e.path, t);
              return [{
                searchPath: e.with({
                  path: i
                })
              }];
            }
            const n = fdl(t);
            return [{
              searchPath: e,
              pattern: n
            }];
          } else {
            if (t === "./" || t === ".\\") return [];
            {
              const e = t.replace(/^\.[\/\\]/, ""),
                i = this.workspaceContextService.getWorkspace().folders.map(r => {
                  const s = e.match(new RegExp(`^${NI(r.name)}(?:/(.*)|$)`));
                  return s ? {
                    match: s,
                    folder: r
                  } : null;
                }).filter(Ym);
              if (i.length) return i.map(r => {
                const s = r.match[1];
                return {
                  searchPath: r.folder.uri,
                  pattern: s && fdl(s)
                };
              });
              {
                const r = t.match(/\.[\/\\](.+)[\/\\]?/),
                  s = r ? r[1] : t,
                  o = D(13002, null, s);
                throw new Error(o);
              }
            }
          }
        }
        resolveOneSearchPathPattern(t, e) {
          const n = t.pattern && e ? `${t.pattern}/${e}` : t.pattern || e,
            i = [{
              searchPath: t.searchPath,
              pattern: n
            }];
          return n && !n.endsWith("**") && i.push({
            searchPath: t.searchPath,
            pattern: n + "/**"
          }), i;
        }
        getFolderQueryForSearchPath(t, e, n) {
          const i = this.getFolderQueryForRoot(I1r(t.searchPath), e, n, !1);
          return i ? {
            ...i,
            includePattern: t.pattern
          } : null;
        }
        getFolderQueryForRoot(t, e, n, i) {
          let r;
          const s = st.isUri(t) ? t : t.uri;
          let o = e.excludePattern?.map(h => {
            const p = e.excludePattern && czk(h) ? h.uri : void 0;
            return !p || !(st.isUri(t) && this.uriIdentityService.extUri.isEqual(t, p)) ? p : void 0;
          });
          if (o?.length || (o = [void 0]), n.searchPaths) {
            const h = n.searchPaths.filter(p => Xc(p.searchPath, s))[0];
            if (h && !h.pattern) return null;
            h && (r = h.pattern);
          }
          const a = this.configurationService.getValue({
              resource: s
            }),
            c = {
              ...(this.getExcludesForFolder(a, e) || {}),
              ...(r || {})
            },
            u = st.isUri(t) ? Ta(t) : t.name,
            d = o.map(h => Object.keys(c).length > 0 ? {
              folder: h,
              pattern: c
            } : void 0).filter(h => h);
          return {
            folder: s,
            folderName: i ? u : void 0,
            excludePattern: d,
            fileEncoding: a.files && a.files.encoding,
            disregardIgnoreFiles: typeof e.disregardIgnoreFiles == "boolean" ? e.disregardIgnoreFiles : !a.search.useIgnoreFiles,
            disregardGlobalIgnoreFiles: typeof e.disregardGlobalIgnoreFiles == "boolean" ? e.disregardGlobalIgnoreFiles : !a.search.useGlobalIgnoreFiles,
            disregardParentIgnoreFiles: typeof e.disregardParentIgnoreFiles == "boolean" ? e.disregardParentIgnoreFiles : !a.search.useParentIgnoreFiles,
            ignoreSymlinks: typeof e.ignoreSymlinks == "boolean" ? e.ignoreSymlinks : !a.search.followSymlinks
          };
        }
      }, GCe = Ae([F(0, fi), F(1, kr), F(2, wa), F(3, Ni), F(4, yd), F(5, rh)], GCe);
    }
  }),
  gdl,
  G1f,
  vdl = L({
    "repository_connectweb.js"() {
      "use strict";

      E(), Vse(), hr(), gdl = {
        typeName: "aiserver.v1.RepositoryService",
        methods: {
          fastRepoInitHandshake: {
            name: "FastRepoInitHandshake",
            I: TRd,
            O: ERd,
            kind: Se.Unary
          },
          syncMerkleSubtree: {
            name: "SyncMerkleSubtree",
            I: BRd,
            O: URd,
            kind: Se.Unary
          },
          fastUpdateFile: {
            name: "FastUpdateFile",
            I: GRd,
            O: VRd,
            kind: Se.Unary
          },
          searchRepositoryV2: {
            name: "SearchRepositoryV2",
            I: uBo,
            O: dBo,
            kind: Se.Unary
          },
          removeRepositoryV2: {
            name: "RemoveRepositoryV2",
            I: cBo,
            O: l2d,
            kind: Se.Unary
          },
          fastRepoInitHandshakeV2: {
            name: "FastRepoInitHandshakeV2",
            I: xRd,
            O: MRd,
            kind: Se.Unary
          },
          syncMerkleSubtreeV2: {
            name: "SyncMerkleSubtreeV2",
            I: $Rd,
            O: HRd,
            kind: Se.Unary
          },
          fastUpdateFileV2: {
            name: "FastUpdateFileV2",
            I: YRd,
            O: QRd,
            kind: Se.Unary
          },
          fastRepoSyncComplete: {
            name: "FastRepoSyncComplete",
            I: ORd,
            O: FRd,
            kind: Se.Unary
          },
          semSearchFast: {
            name: "SemSearchFast",
            I: hBo,
            O: mBo,
            kind: Se.ServerStreaming
          },
          semSearch: {
            name: "SemSearch",
            I: hBo,
            O: mBo,
            kind: Se.ServerStreaming
          },
          ensureIndexCreated: {
            name: "EnsureIndexCreated",
            I: wRd,
            O: CRd,
            kind: Se.Unary
          },
          getHighLevelFolderDescription: {
            name: "GetHighLevelFolderDescription",
            I: yRd,
            O: kRd,
            kind: Se.Unary
          },
          getEmbeddings: {
            name: "GetEmbeddings",
            I: s2d,
            O: o2d,
            kind: Se.Unary
          },
          getUploadLimits: {
            name: "GetUploadLimits",
            I: JRd,
            O: e2d,
            kind: Se.Unary
          },
          getNumFilesToSend: {
            name: "GetNumFilesToSend",
            I: t2d,
            O: n2d,
            kind: Se.Unary
          },
          getAvailableChunkingStrategies: {
            name: "GetAvailableChunkingStrategies",
            I: i2d,
            O: r2d,
            kind: Se.Unary
          },
          getLineNumberClassifications: {
            name: "GetLineNumberClassifications",
            I: g2d,
            O: v2d,
            kind: Se.ServerStreaming
          },
          getCopyStatus: {
            name: "GetCopyStatus",
            I: _2d,
            O: b2d,
            kind: Se.Unary
          }
        }
      }, G1f = {
        typeName: "aiserver.v1.GitIndexService",
        methods: {
          repoHistoryInitHandshake: {
            name: "RepoHistoryInitHandshake",
            I: C2d,
            O: E2d,
            kind: Se.Unary
          },
          repoHistorySyncOne: {
            name: "RepoHistorySyncOne",
            I: x2d,
            O: A2d,
            kind: Se.Unary
          },
          repoHistorySyncComplete: {
            name: "RepoHistorySyncComplete",
            I: P2d,
            O: N2d,
            kind: Se.Unary
          },
          removeRepoHistory: {
            name: "RemoveRepoHistory",
            I: U2d,
            O: j2d,
            kind: Se.Unary
          },
          searchPRHistory: {
            name: "SearchPRHistory",
            I: L2d,
            O: F2d,
            kind: Se.Unary
          },
          getPRIndexingStatus: {
            name: "GetPRIndexingStatus",
            I: H2d,
            O: W2d,
            kind: Se.Unary
          }
        }
      };
    }
  }),
  q1f,
  z1f,
  V1f,
  fzk = L({
    "inline_gpt4_pb.js"() {
      "use strict";

      E(), hr(), qu(), Vse(), q1f = x.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: nI
      }, {
        no: 6,
        name: "repositories",
        kind: "message",
        T: Nx,
        repeated: !0
      }, {
        no: 7,
        name: "context_blocks",
        kind: "message",
        T: z1f,
        repeated: !0
      }, {
        no: 13,
        name: "explicit_context",
        kind: "message",
        T: Q9
      }, {
        no: 14,
        name: "model_details",
        kind: "message",
        T: Ff
      }, {
        no: 15,
        name: "linter_errors",
        kind: "message",
        T: rF
      }]), z1f = x.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock", () => [{
        no: 1,
        name: "context_type",
        kind: "enum",
        T: x.getEnumType(V1f)
      }, {
        no: 2,
        name: "blocks",
        kind: "message",
        T: VN,
        repeated: !0
      }], {
        localName: "StreamInlineLongCompletionRequest_ContextBlock"
      }), V1f = x.makeEnum("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock.ContextType", [{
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
  K1f,
  Y1f,
  X1f,
  gzk = L({
    "fastpreviews_pb.js"() {
      "use strict";

      E(), hr(), qu(), K1f = x.makeMessageType("aiserver.v1.StreamAiPreviewsIntent", () => [{
        no: 1,
        name: "main_symbols_to_analyze_from_go_to_def",
        kind: "message",
        T: Zii,
        repeated: !0
      }, {
        no: 4,
        name: "main_symbol_hover_details",
        kind: "message",
        T: S9o
      }, {
        no: 3,
        name: "related_symbols",
        kind: "message",
        T: Zii,
        repeated: !0
      }, {
        no: 6,
        name: "main_symbols_to_analyze_from_implementations",
        kind: "message",
        T: Zii,
        repeated: !0
      }]), Y1f = x.makeMessageType("aiserver.v1.StreamAiPreviewsRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: nI
      }, {
        no: 2,
        name: "intent",
        kind: "message",
        T: K1f
      }, {
        no: 14,
        name: "model_details",
        kind: "message",
        T: Ff
      }, {
        no: 15,
        name: "is_detailed",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), X1f = x.makeMessageType("aiserver.v1.StreamAiPreviewsResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Q1f,
  vEt,
  Mxi,
  Z1f,
  J1f,
  eSf,
  Dxi,
  tSf,
  nSf,
  Nxi,
  iSf,
  _dl,
  bdl,
  ydl,
  rSf,
  Sdl,
  kdl,
  wdl,
  Cdl,
  sSf,
  Tdl,
  oSf,
  Edl,
  Idl,
  aSf,
  lSf,
  cSf,
  Lxi,
  uSf,
  dSf,
  hSf,
  pSf,
  mSf,
  fSf,
  gSf