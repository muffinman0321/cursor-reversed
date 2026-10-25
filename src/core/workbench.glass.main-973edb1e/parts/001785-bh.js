function bh(t, e, n, i, r = 1) {
  const s = {
    "X-Request-ID": t,
    "X-Amzn-Trace-Id": `Root=${t}`
  };
  if (e != null && (n = e.spanContext()?.traceId ?? n, i = e.spanContext()?.spanId ?? i), n && i) {
    const o = `00-${n}-${i}-${r === 1 ? "01" : "00"}`;
    s.traceparent = o, s["backend-traceparent"] = o;
  }
  return s;
}
function Vat(t, e) {
  if (!t) return {};
  const n = {
    "X-Cursor-RetryInterceptor-Enabled": "true"
  };
  return typeof e?.maxRetries == "number" && (n["X-Cursor-RetryInterceptor-MaxRetries"] = String(e.maxRetries)), typeof e?.baseDelayMs == "number" && (n["X-Cursor-RetryInterceptor-BaseDelayMs"] = String(e.baseDelayMs)), typeof e?.maxDelayMs == "number" && (n["X-Cursor-RetryInterceptor-MaxDelayMs"] = String(e.maxDelayMs)), n;
}
function xdl(t) {
  return ![Mt.walkThrough, Mt.walkThroughSnippet, Mt.vscodeCustomEditor, Mt.vscodeNotebook, Mt.vscodeNotebookCell, Mt.vscodeNotebookCellMetadata, Mt.vscodeNotebookCellMetadataDiff, Mt.vscodeNotebookCellOutput, Mt.vscodeNotebookCellOutputDiff, Mt.vscodeNotebookMetadata, Mt.vscodeInteractiveInput, Mt.vscodeSettings, Mt.vscodeWorkspaceTrust, Mt.vscodeTerminal, Mt.vscodeChatCodeBlock, Mt.vscodeChatCodeCompareBlock, Mt.vscodeChatSesssion, Mt.webviewPanel, Mt.vscodeWebview, Mt.aiChat, Mt.contextObject, Mt.composer, Mt.aiSettings, Mt.tinderDiffEditor, Mt.bugbot, Mt.backgroundComposer, Mt.backgroundComposerPeek, Mt.mailto, Mt.commentsInput, Mt.outputChannel].includes(t);
}
function vzk(t) {
  const e = ZL(t.path).toLowerCase();
  return [".png", ".jpg", ".jpeg", ".gif", ".webp"].includes(e);
}
function bSf(t) {
  if (t[0] === 255 && t[1] === 216 && t[2] === 255) return "image/jpeg";
  if (t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71) return "image/png";
  if (t[0] === 71 && t[1] === 73 && t[2] === 70) return "image/gif";
  if (t.length >= 12 && t[0] === 82 && t[1] === 73 && t[2] === 70 && t[3] === 70 && t[8] === 87 && t[9] === 69 && t[10] === 66 && t[11] === 80) return "image/webp";
  throw new Error("Unsupported image type: supported formats are jpeg, png, gif, or webp.");
}
var Adl,
  fT = L({
    "utils.js"() {
      "use strict";

      E(), qu(), $Ce(), Yi(), Gl(), Adl = t => t.range ? new VN({
        relativeWorkspacePath: t.relativeWorkspacePath,
        contents: t.contents,
        range: {
          startPosition: {
            line: vg(t.range.startLineNumber),
            column: vg(t.range.startColumn)
          },
          endPosition: {
            line: vg(t.range.endLineNumber),
            column: vg(t.range.endColumn)
          }
        }
      }) : new VN({
        relativeWorkspacePath: t.relativeWorkspacePath,
        contents: t.contents
      });
    }
  });
function ySf(t) {
  return t.inspection.policyValue !== void 0 || t.inspection.memoryValue !== void 0 || t.inspection.workspaceFolderValue !== void 0 || t.inspection.workspaceValue !== void 0 || t.inspection.userRemoteValue !== void 0 || t.inspection.userLocalValue !== void 0 || t.inspection.userValue !== void 0 || t.inspection.applicationValue !== void 0 ? t.configuredValue ?? t.legacyValue : t.legacyValue;
}
var SSf = L({
  "indexingGrepConfiguration.js"() {
    "use strict";

    E();
  }
});
function _zk(t) {
  if (t.length === 0) return [];
  const e = [];
  let n = t[0];
  for (const i of t.slice(1)) n.endPosition?.line === i.startPosition?.line && n.endPosition?.column === i.startPosition?.column ? n = new Pte({
    startPosition: n.startPosition,
    endPosition: i.endPosition
  }) : (e.push(n), n = i);
  return e.push(n), e.map(i => new Pte({
    startPosition: {
      line: i.startPosition?.line ?? 1,
      column: 1
    },
    endPosition: i.endPosition
  }));
}
function bzk(t) {
  return t.provider.rootUri?.path;
}
async function yzk(t, e, n) {
  const i = Array.isArray(t) ? t : [t],
    r = [];
  for (const s of i) {
    if (s.startsWith("~") || kzk(s)) return;
    const o = hyr(s),
      a = n.resolveRelativePath(o);
    let l = !1,
      c = !1;
    try {
      const d = await e.stat(a);
      l = d.isFile, c = d.isDirectory;
    } catch {
      return;
    }
    const u = n.asRelativePath(a);
    if (l && c) r.push(Bls(u)), r.push(Bls(u) + yS + "**");else if (l) r.push(Bls(u));else if (c) r.push(Bls(u) + yS + "**");else return;
  }
  return r.length === 1 ? r[0] : `{${r.join(",")}}`;
}
function Szk(t) {
  return t.startsWith("{") && t.endsWith("}") ? t.substring(1, t.length - 1).split(",").map(e => e.trim()) : t;
}
function kzk(t) {
  return t.includes("*") || t.includes("?") || t.includes("[") || t.includes("{");
}
function Bls(t) {
  let e = t.replaceAll("/", yS);
  return e = hyr(e), e = "." + yS + e, e;
}
function wzk(t) {
  return typeof t == "string" ? t : `{${Object.keys(t).filter(n => t[n] === !0).join(",")}}`;
}
var bie,
  Uls,
  kSf,
  Gpe = L({
    "repositoryService.js"() {
      "use strict";

      E(), vdl(), Vse(), Cze(), qt(), Sn(), Un(), kt(), fs(), Hm(), s_(), Rs(), qu(), Ve(), ta(), Ep(), Pm(), ss(), wr(), cC(), fT(), w4e(), ba(), Lk(), ur(), Gl(), JR(), zv(), Xk(), wu(), jm(), er(), SSf(), bie = Qn("repositoryService"), Uls = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(), this._cursorAuthenticationService = t, this.cursorCredsService = e, this.fileService = n, this.telemetryService = i, this.textModelService = r, this.workspaceContextService = s, this.serverConfigService = o, this.instantiationService = a, this.modelService = l, this.configurationService = c, this.storageService = u, this.structuredLogService = d, this.clearPollingIntervalFunction = () => {}, this.clearRepositoryIntervalFunction = () => {}, this.diffProvider = null, this.indexingProvider = void 0, this.grepProvider = void 0, this._onDidRequestRepoIndex = this._register(new Ze()), this.onDidRequestRepoIndex = this._onDidRequestRepoIndex.event, this._onDidRequestRepoInterrupt = this._register(new Ze()), this.onDidRequestRepoInterrupt = this._onDidRequestRepoInterrupt.event, this._onDidChangeIndexingStatus = this._register(new Ze()), this.onDidChangeIndexingStatus = this._onDidChangeIndexingStatus.event, this._onDidChangeIndexingProvider = this._register(new Ze()), this.onDidChangeIndexingProvider = this._onDidChangeIndexingProvider.event, this.onDidChangeIndexingGrepEnabled = sn.None, this.isUriCursorIgnored = () => !1, this.repositoryIndexingError = this._register(new Pb(void 0)), this.repositoryIndexingStatus = this._register(new Pb({
            case: "loading"
          })), this.repositoryIndexingJobs = this._register(new Pb({})), this.repositoryIndexingProgress = this._register(new Pb(void 0)), this.indexingData = this._register(tp(this.storageService, "indexingData")), this._indexingGrepEnabled = ySf({
            configuredValue: this.configurationService.getValue(J9t),
            inspection: this.configurationService.inspect(J9t),
            legacyValue: Lh(this.storageService, "indexingGrepEnabled")
          }), this.queryBuilder = this.instantiationService.createInstance(GCe), this.repositoryClientPromise = this.instantiationService.createInstance(gb, {
            service: gdl
          }), this.aiServerClientPromise = this.instantiationService.createInstance(gb, {
            service: C4e
          }), this._register(sn.fromObservableLight(this.indexingData)(() => {
            this.indexMainLocalRepository();
          })), this._register(this.onDidChangeIndexingStatus(async h => {
            const p = h?.globalStatus ?? (await this.indexingProvider?.getGlobalStatus());
            if (p !== void 0) switch (p.case === "synced" && (this.repositoryLastSyncedTime = Date.now()), this.repositoryIndexingStatus.change(p), p.case) {
              case "not-indexed":
                break;
              case "not-auto-indexing":
                break;
              case "error":
                {
                  this.repositoryIndexingError.change(p.error);
                  break;
                }
              case "indexing-setup":
                {
                  if ((await this.getNewRepoInfo()) === void 0) {
                    this.repositoryIndexingError.change(void 0);
                    return;
                  }
                  break;
                }
              case "indexing-init-from-similar-codebase":
                {
                  if ((await this.getNewRepoInfo()) === void 0) {
                    this.repositoryIndexingError.change(void 0);
                    return;
                  }
                  break;
                }
              case "indexing":
                {
                  const f = await this.getNewRepoInfo();
                  if (f === void 0) {
                    this.repositoryIndexingError.change(void 0);
                    return;
                  }
                  const g = f.repoName,
                    _ = h?.codebases ?? (await this.indexingProvider?.getCodebases());
                  if (_ === void 0) return;
                  const b = {};
                  let y = 0;
                  for (const S of _) {
                    const k = h?.indexingProgressByCodebase?.[S] ?? (await this.indexingProvider?.getIndexingProgress(S));
                    if (k === void 0) continue;
                    const w = h?.jobsByCodebase?.[S] ?? (await this.indexingProvider?.getCurrentJobs(S));
                    w !== void 0 && (k > y && (y = k), b[S] = w);
                  }
                  this.repositoryIndexingProgress.change({
                    progress: y
                  }), this.repositoryIndexingJobs.change(b);
                  break;
                }
              case "synced":
                break;
              case "paused":
                break;
              case "loading":
                break;
              default:
                return p;
            }
          }));
        }
        get indexingGrepEnabled() {
          return this._indexingGrepEnabled;
        }
        get primaryQueryOnlyIndex() {
          return this._primaryQueryOnlyIndex;
        }
        setQueryOnlyIndex(t) {
          this._primaryQueryOnlyIndex = t;
        }
        get suppressFileExtensionRecommendations() {
          return Date.now() - (this._suppressFileExtensionRecommendationsStart ?? 0) < 2e3;
        }
        async getEmbeddableFilesPath() {
          const t = await this.indexingProvider?.getEmbeddableFilesPath();
          return t ? st.from(t) : void 0;
        }
        setIsUriCursorIgnored(t) {
          this.isUriCursorIgnored = t;
        }
        registerIndexingProvider(t) {
          this.indexingProvider = t, this._onDidChangeIndexingProvider.fire();
        }
        unregisterIndexingProvider() {
          this.indexingProvider = void 0, this._onDidChangeIndexingProvider.fire();
        }
        registerGrepProvider(t) {
          this.grepProvider = t;
        }
        unregisterGrepProvider() {
          this.grepProvider = void 0;
        }
        fireOnDidChangeIndexingStatus(t) {
          this._onDidChangeIndexingStatus.fire(t);
        }
        unregisterOnDidChangeIndexingStatus() {}
        async getNewRepoInfo() {
          const t = Date.now();
          for (; !this.indexingProvider && Date.now() - t < 500;) await new Promise(s => setTimeout(s, 100));
          if (!this.isIndexedMainLocalRepository()) {
            if (this.primaryQueryOnlyIndex) return this.primaryQueryOnlyIndex.repositoryInfo;
            const s = this.indexingProvider?.getQueryOnlyRepoInfo(),
              o = 5e3;
            let a;
            const l = s ? new Promise(c => {
              a = setTimeout(() => {
                this.structuredLogService.debug("composer", "IndexingProvider.getQueryOnlyRepoInfo timed out", {
                  operation: "IndexingProvider.getQueryOnlyRepoInfo",
                  timeoutMs: o,
                  indexingProviderRegistered: this.indexingProvider !== void 0
                }), c(void 0);
              }, o);
            }) : void 0;
            if (this.queryOnlyIndexFromIndexProvider = s ? await (async () => {
              try {
                return await Promise.race([s, l]);
              } finally {
                a !== void 0 && clearTimeout(a);
              }
            })() : void 0, this.queryOnlyIndexFromIndexProvider) return this.queryOnlyIndexFromIndexProvider.repositoryInfo;
          }
          const e = this.indexingProvider?.getRepoInfo(),
            n = 5e3;
          let i;
          const r = e ? new Promise(s => {
            i = setTimeout(() => {
              this.structuredLogService.debug("composer", "IndexingProvider.getRepoInfo timed out", {
                operation: "IndexingProvider.getRepoInfo",
                timeoutMs: n,
                indexingProviderRegistered: this.indexingProvider !== void 0
              }), s(void 0);
            }, n);
          }) : void 0;
          return e ? await (async () => {
            try {
              return await Promise.race([e, r]);
            } finally {
              i !== void 0 && clearTimeout(i);
            }
          })() : void 0;
        }
        async getPathEncryptionKey() {
          const t = Date.now();
          for (; !this.indexingProvider && Date.now() - t < 5e3;) await new Promise(e => setTimeout(e, 100));
          return await this.indexingProvider?.getPathEncryptionKey();
        }
        isIndexedRepository() {
          return this.isIndexedMainLocalRepository() || this.primaryQueryOnlyIndex !== void 0 || this.queryOnlyIndexFromIndexProvider !== void 0;
        }
        getQueryOnlyIndex() {
          let t = this.primaryQueryOnlyIndex;
          return t === void 0 && (t = this.queryOnlyIndexFromIndexProvider), t;
        }
        getOverridePathEncryptionKey(t) {
          const e = this.getQueryOnlyIndex();
          if (e !== void 0 && t.repoName === e.repositoryInfo.repoName && t.repoOwner === e.repositoryInfo.repoOwner) return e.pathEncryptionKey;
        }
        maybeGetQueryOnlyRepoAccess(t) {
          const e = this.getQueryOnlyIndex();
          if (!(e === void 0 || t === void 0) && t.repoName === e.repositoryInfo.repoName && t.repoOwner === e.repositoryInfo.repoOwner) return e.queryOnlyRepoAccess;
        }
        getIndexingProgress() {
          return this.repositoryIndexingStatus.value?.case === "synced" ? 1 : this.repositoryIndexingProgress.value?.progress ?? 0;
        }
        getIndexingPhase() {
          return this.repositoryIndexingStatus.value?.case;
        }
        getNumFilesInUnindexedRepo() {
          return this.repositoryIndexingStatus.value?.case === "not-auto-indexing" ? this.repositoryIndexingStatus.value?.numFiles : void 0;
        }
        isIndexedMainLocalRepository(t) {
          const e = t?.indexingProgressThreshold ?? .8;
          if (this.getIndexingProgress() >= e) return !0;
          {
            const n = this.repositoryIndexingStatus.value?.case;
            if (["indexing-setup", "indexing", "indexing-init-from-similar-codebase", "loading", "out-of-sync", "creating-index", "error"].includes(n)) {
              if (n === "indexing" && (this.repositoryIndexingProgress.value?.progress ?? 0) < .5) return !1;
              const r = this.repositoryLastSyncedTime;
              if (r !== void 0 && Date.now() - r < 1e3 * 60 * 60) return !0;
            }
            return !1;
          }
        }
        async deleteMainLocalRepository() {
          const t = await this.getNewRepoInfo();
          if (t === void 0) return;
          await (await this.repositoryClientPromise.get()).removeRepositoryV2(new cBo({
            repository: t
          }), {
            headers: bh(xi())
          }), this._onDidRequestRepoInterrupt.fire(!1), this.repositoryIndexingStatus.change({
            case: "not-indexed"
          }), this.repositoryIndexingProgress.change({
            progress: 0
          }), this.repositoryIndexingJobs.change({});
        }
        async pauseIndexingJob() {
          this._onDidRequestRepoInterrupt.fire(!0);
        }
        registerDiffProvider(t) {
          return this.diffProvider = t, On(() => {
            this.diffProvider === t && (this.diffProvider = null);
          });
        }
        dispose() {
          super.dispose(), this.clearPollingIntervalFunction(), this.clearRepositoryIntervalFunction();
        }
        repositoryToInfo(t) {
          const e = t.provider.remotes;
          if (e === void 0) return null;
          if (e.length === 0) throw new Error("No remotes found");
          const i = e[0].fetchUrl?.split(/\/|\:/);
          if (i === void 0) throw new Error("Could not parse origin url");
          const r = i[i.length - 2],
            s = i[i.length - 1].split(".")[0];
          if (r === void 0 || s === void 0) throw new Error("Could not parse repo owner and name");
          return {
            id: t.id,
            repoName: s,
            repoOwner: r,
            relativeWorkspacePath: bzk(t)
          };
        }
        async codeBlockFromRemote(t) {
          const e = t.relativeWorkspacePath,
            n = this.workspaceContextService.resolveRelativePath(e);
          let i,
            r = null;
          try {
            this._suppressFileExtensionRecommendationsStart = Date.now(), i = await this.textModelService.createModelReference(n, !0);
            const s = t.range;
            if (s === void 0 || s.startPosition === void 0 || s.endPosition === void 0) return console.log(`[Cpp] Skipping ${t.relativeWorkspacePath} because it has an invalid range`), null;
            let o,
              a = [],
              l;
            const c = [];
            l = i.object.textEditorModel.getValueInRange({
              startLineNumber: s.startPosition.line,
              startColumn: s.startPosition.column,
              endLineNumber: s.endPosition.line,
              endColumn: s.endPosition.column
            }), o = l;
            for (const [d, h] of l.split(`
`).entries()) c.push({
              lineNumber: d + (s.startPosition?.line - 1) + 1,
              text: h,
              isSignature: !1
            });
            const u = t.signatures?.ranges;
            if (u) {
              u.sort((h, p) => !h.startPosition || !p.startPosition ? 0 : h.startPosition.line !== p.startPosition.line ? h.startPosition.line - p.startPosition.line : (h.startPosition.column ?? 0) - (p.startPosition.column ?? 0));
              const d = _zk(u);
              for (const h of d) {
                if (h === void 0 || h.startPosition === void 0 || h.endPosition === void 0) {
                  a.push("");
                  continue;
                }
                if (h.endPosition.line >= s.startPosition.line) {
                  a.push("");
                  continue;
                }
                a.push(i.object.textEditorModel.getValueInRange({
                  startLineNumber: h.startPosition.line,
                  startColumn: h.startPosition.column,
                  endLineNumber: h.endPosition.line,
                  endColumn: Math.min(i.object.textEditorModel.getLineLength(h.endPosition.line) + 1, h.endPosition.column)
                }).trimEnd());
              }
              if (a.length !== 0) {
                let h = "",
                  p = 0;
                for (const [f, g] of [...a, o].entries()) {
                  if (f < a.length && g === "") continue;
                  let _;
                  if (f < a.length) {
                    for (const [S, k] of g.split(`
`).entries()) c.push({
                      lineNumber: S + (d[f]?.startPosition?.line ?? 1),
                      text: k,
                      isSignature: !0
                    });
                    _ = d[f]?.startPosition?.line ?? 1;
                  } else _ = s.startPosition?.line ?? 1;
                  if (f === 0) {
                    h += g;
                    continue;
                  }
                  const b = g.match(/^\s*/);
                  let y;
                  b ? y = b[0] : y = "", h += `
` + y + `...
` + g, c.push({
                    lineNumber: _ - .5,
                    text: y + "...",
                    isSignature: !0
                  });
                }
                o = h;
              }
            }
            c.sort((d, h) => d.lineNumber - h.lineNumber), r = {
              detailedLines: c,
              contents: o,
              originalContents: l,
              relativeWorkspacePath: this.workspaceContextService.asRelativePath(n),
              range: s
            };
          } catch (s) {
            console.error("Error in codeBlockFromRemote:", s);
          } finally {
            i && i.dispose();
          }
          return r;
        }
        async getRepoAuthId() {
          const t = await (async () => {
            if (this.cursorCredsService.getRepoBackendUrl().includes("cursor.sh") && !this.cursorCredsService.getBackendUrl().includes("cursor.sh")) {
              const n = this.serverConfigService.cachedServerConfig;
              if (n.indexingConfig?.repo42AuthToken) return n.indexingConfig.repo42AuthToken;
            }
            return await this._cursorAuthenticationService.getAccessToken();
          })();
          return t ? this._cursorAuthenticationService.getAuthIdFromToken(t) : void 0;
        }
        async compileGlobFilterFromPattern(t) {
          if (this.indexingProvider === void 0) throw new Error("Indexing provider not found");
          const e = {
            globFilter: t?.globFilter ?? (await this.compilePatternIntoGlobFilter(t?.includePattern)),
            notGlobFilter: await this.compilePatternIntoGlobFilter(t?.excludePattern),
            overridePathEncryptionKey: t.overridePathEncryptionKey ?? this.getOverridePathEncryptionKey(t.repoInfo)
          };
          return await this.indexingProvider.compileGlobFilter(e);
        }
        syncIndexWithGivenRepositoryInfo(t) {
          this._onDidRequestRepoInterrupt.fire(!0), this._onDidRequestRepoIndex.fire({
            forceOverrideRepoInfo: t
          });
        }
        indexMainLocalRepository() {
          this._cursorAuthenticationService.isAuthenticated() && (this._onDidRequestRepoInterrupt.fire(!0), this._onDidRequestRepoIndex.fire(void 0));
        }
        interruptLocalRepository(t) {
          t.id === eJa.id && this._onDidRequestRepoInterrupt.fire(!1);
        }
        async convertToLocalBlock(t) {
          try {
            const e = await this.codeBlockFromRemote(t);
            return e ? e.contents !== void 0 && e.contents.length > 2e4 ? (console.log(`[Cpp] Skipping ${t.relativeWorkspacePath} because it's too big`), null) : e : (console.log(`[Cpp] Skipping ${t.relativeWorkspacePath} because it couldn't be converted to a local block`), null);
          } catch (e) {
            return console.error("Failed to convert code block to local block:", e), null;
          }
        }
        async compilePatternIntoGlobFilter(t) {
          if (t === void 0) return;
          const e = Szk(t);
          this.telemetryService.publicLogCapture("SimpleGlobPattern.Attempted");
          const n = await this.generateSimpleGlobPattern(e);
          if (n !== void 0) return this.telemetryService.publicLogCapture("SimpleGlobPattern.Success"), n;
          this.telemetryService.publicLogCapture("SimpleGlobPattern.Fallback");
          const i = this.queryBuilder.parseSearchPaths(e);
          if (i.pattern !== void 0) return wzk(i.pattern);
        }
        async generateSimpleGlobPattern(t) {
          return yzk(t, this.fileService, this.workspaceContextService);
        }
      }, Uls = Ae([F(0, ts), F(1, Fv), F(2, Vr), F(3, Ov), F(4, zh), F(5, kr), F(6, Fy), F(7, _n), F(8, ld), F(9, fi), F(10, yi), F(11, qh)], Uls), Cn(bie, Uls, 1), kSf = class extends ln {
        constructor() {
          super({
            id: ITd,
            title: {
              value: "Set Query Only Index",
              original: "Set Query Only Index"
            },
            f1: !1
          });
        }
        run(t, {
          queryOnlyRepositoryInfo: e
        }) {
          t.get(bie).setQueryOnlyIndex(e);
        }
      }, Ht(kSf);
    }
  });
function wSf(t) {
  return t.scheme === Mt.vscodeRemote ? t.path : t.fsPath;
}
async function CSf(t, e, n, i, r, s) {
  const {
    depth: o = 0,
    maxDepth: a,
    dirsToSkip: l,
    pathsToSkip: c,
    maxConcurrent: u
  } = s;
  if (n.length === 0 || o > a) return;
  const d = n.filter(h => {
    const p = Ta(h);
    return !l.has(p);
  });
  for (let h = 0; h < d.length; h += u) {
    const p = d.slice(h, h + u);
    await Promise.all(p.map(async f => {
      const g = wSf(f);
      if (i.has(g)) return;
      i.add(g);
      let _ = !1;
      try {
        if (_ = (await t.stat(f)).isSymbolicLink, _) return;
      } catch {}
      const b = st.joinPath(f, ".git");
      try {
        (await t.stat(b)) && (r.includes(g) || r.push(g));
      } catch {}
      try {
        const y = await t.resolve(f, {
            resolveMetadata: !1
          }),
          S = [];
        if (y && y.children) for (const k of y.children) k.isDirectory && (k.name === ".git" || l.has(k.name) || c?.has(wSf(k.resource)) || S.push(k.resource));
        S.length > 0 && (await CSf(t, e, S, i, r, {
          ...s,
          depth: o + 1
        }));
      } catch (y) {
        y?.code !== "EACCES" && e.warn(`Error reading directory ${g}:`, y);
      }
    }));
  }
}
var Czk = L({
    "searchGitRepos.js"() {
      "use strict";

      E(), Sn(), Rr(), Yi();
    }
  }),
  Rdl = {};
fa(Rdl, {
  IWorktreeManagerService: () => JB,
  NoChangesToApplyError: () => ESf,
  WORKTREE_CLEANUP_BUFFER: () => $ls,
  WorktreeBranchAlreadyCheckedOutError: () => Hls,
  WorktreeLockLease: () => Pdl,
  WorktreeOperationCanceledError: () => Mdl,
  hasBlockingPorcelainStatus: () => TSf,
  isCleanupEligibleWorktree: () => jls,
  normalizeGitCommitSha: () => $de,
  toWorktreeBranchAlreadyCheckedOutError: () => Oxi
});
function TSf(t) {
  for (const e of t.split(`
`)) {
    if (!e.trim()) continue;
    const n = e.slice(0, 2);
    if (!(n === "??" || n === "!!") && n.trim().length > 0) return !0;
  }
  return !1;
}
function Oxi(t, e) {
  if (t instanceof Hls) return t;
  const n = t instanceof Error ? t.message : String(t),
    i = n.match(/'([^']+)'\s+is already checked out at\s+'([^']+)'/);
  if (!(!i && !n.includes("is already checked out"))) return new Hls(e ?? i?.[1] ?? "the selected branch", i?.[2]);
}
function jls(t) {
  return t.ownership === "cursor-managed" && (t.retentionPolicy ?? "taskScoped") === "taskScoped";
}
var $ls,
  ESf,
  Pdl,
  Mdl,
  Hls,
  JB,
  FO = L({
    "worktree.js"() {
      "use strict";

      E(), kt(), _a(), $ls = 4, ESf = class extends Error {
        constructor(t = "No changes to apply") {
          super(t), this.name = "NoChangesToApplyError";
        }
      }, Pdl = class {
        constructor(t, e) {
          this.currentLock = t, this.releaseLock = e, this._isDisposed = !1;
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, this.releaseLock());
        }
        [Symbol.dispose]() {
          this.dispose();
        }
      }, Mdl = class extends Error {
        constructor(t = "Worktree operation canceled") {
          super(t), this.name = "WorktreeOperationCanceledError";
        }
      }, Hls = class extends Error {
        constructor(t, e) {
          const n = e ? ` at ${e}` : " in another checkout";
          super(`Branch "${t}" is already checked out${n}.`), this.branchName = t, this.checkoutPath = e, this.name = "WorktreeBranchAlreadyCheckedOutError";
        }
      }, JB = Qn("worktreeManagerService");
    }
  });
function HPe(t, e) {
  if (!e) return t;
  const n = `.workspaceId-${e}`;
  return t.endsWith(n) ? t : `${t}${n}`;
}
function Tzk(t) {
  return t.replace(/[\\/:\*\?"<>\|]/g, "");
}
function Ezk(t, e) {
  return e ? `${t}.workspaceId-${e}` : t;
}
function Izk(t, e, n, i) {
  const r = Ezk(Tzk(e), n),
    s = i ? `${r}.${i}` : r;
  return js(t, `${s}.log`);
}
function Ube(t) {
  return !!t.source && !Array.isArray(t.source);
}
function Tze(t) {
  return Array.isArray(t.source);
}
var Ddl,
  Wls,
  Fxi,
  Gls,
  DM,
  ISf,
  xSf,
  Ndl,
  Ldl,
  Odl,
  Fdl,
  ASf,
  Bdl,
  Udl,
  jdl,
  $dl,
  Hdl,
  Wdl,
  RSf,
  PSf,
  KT,
  sle,
  cU,
  MSf,
  aN = L({
    "output.js"() {
      "use strict";

      E(), qt(), To(), Rr(), Vi(), kt(), Ve(), Ddl = "text/x-code-output", Wls = "Log", Fxi = "text/x-code-log-output", Gls = "log", DM = "workbench.panel.output", ISf = new pn("inOutput", !1), xSf = new pn("activeLogOutput", !1), Ndl = new pn("activeLogOutput.isLog", !1), Ldl = new pn("activeLogOutput.levelSettable", !1), Odl = new pn("activeLogOutput.level", ""), Fdl = new pn("activeLogOutput.levelIsDefault", !1), ASf = new pn("outputView.scrollLock", !1), Bdl = new pn("activeOutputChannel", ""), Udl = new pn("output.filter.trace", !0), jdl = new pn("output.filter.debug", !0), $dl = new pn("output.filter.info", !0), Hdl = new pn("output.filter.warning", !0), Wdl = new pn("output.filter.error", !0), RSf = new pn("outputFilterFocus", !1), PSf = new pn("output.filter.categories", ""), KT = Qn("outputService"), sle = (t => (t[t.Append = 1] = "Append", t[t.Replace = 2] = "Replace", t[t.Clear = 3] = "Clear", t))(sle || {}), cU = {
        OutputChannels: "workbench.contributions.outputChannels"
      }, MSf = class extends at {
        constructor() {
          super(...arguments), this.channels = new Map(), this._onDidRegisterChannel = this._register(new Ze()), this.onDidRegisterChannel = this._onDidRegisterChannel.event, this._onDidRemoveChannel = this._register(new Ze()), this.onDidRemoveChannel = this._onDidRemoveChannel.event, this._onDidUpdateChannelFiles = this._register(new Ze()), this.onDidUpdateChannelSources = this._onDidUpdateChannelFiles.event;
        }
        registerChannel(t) {
          this.channels.has(t.id) || (this.channels.set(t.id, t), this._onDidRegisterChannel.fire(t.id));
        }
        replaceOrRegisterChannel(t) {
          const e = this.channels.get(t.id);
          e && !Tze(e) && (this.channels.delete(t.id), this._onDidRemoveChannel.fire(e)), this.registerChannel(t);
        }
        getChannels() {
          const t = [];
          return this.channels.forEach(e => t.push(e)), t;
        }
        getChannel(t) {
          return this.channels.get(t);
        }
        updateChannelSources(t, e) {
          const n = this.channels.get(t);
          n && Tze(n) && (n.source = e, this._onDidUpdateChannelFiles.fire(n));
        }
        removeChannel(t) {
          const e = this.channels.get(t);
          e && (this.channels.delete(t), this._onDidRemoveChannel.fire(e));
        }
      }, Ui.add(cU.OutputChannels, new MSf());
    }
  });
function qls(t) {
  const e = [];
  for (const [n, i] of Object.entries(Oc)) typeof i == "number" && (t & i) !== 0 && e.push(n);
  return e;
}
function bV(t, e) {
  return t.instantiationService.invokeFunction(n => n.get(e));
}
function DSf(t) {
  if (Kl(t)) return Ta(t.uri);
  if (Eh(t)) {
    const e = Ta(t.configPath);
    return e.endsWith(VOe) ? e.slice(0, -VOe.length) : e;
  }
  return "Empty";
}
var i0,
  Oc,
  zd = L({
    "workspaceCollectionService.js"() {
      "use strict";

      E(), Rr(), kt(), wr(), i0 = gl("workspaceCollectionService"), Oc = (t => (t[t.Unknown = 1] = "Unknown", t[t.Terminal = 2] = "Terminal", t[t.Files = 4] = "Files", t[t.Search = 8] = "Search", t[t.Git = 16] = "Git", t[t.Tasks = 32] = "Tasks", t[t.AgentExec = 64] = "AgentExec", t[t.Editor = 128] = "Editor", t[t.Mcp = 256] = "Mcp", t[t.Uri = 512] = "Uri", t[t.Customizations = 1024] = "Customizations", t[t.Composer = 2048] = "Composer", t[t.Commands = 4096] = "Commands", t))(Oc || {});
    }
  });
function xzk(t) {
  return t === void 0 ? "unknown" : t === 0 ? "0" : t === 1 ? "1" : t <= 5 ? "2_to_5" : t <= 20 ? "6_to_20" : t <= 100 ? "21_to_100" : "over_100";
}