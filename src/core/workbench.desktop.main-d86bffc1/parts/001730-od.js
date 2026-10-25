function od(e, t, n, i, r = 1) {
  const s = {
    "X-Request-ID": e,
    "X-Amzn-Trace-Id": `Root=${e}`
  };
  if (t != null && (n = t.spanContext()?.traceId ?? n, i = t.spanContext()?.spanId ?? i), n && i) {
    const o = `00-${n}-${i}-${r === 1 ? "01" : "00"}`;
    s.traceparent = o, s["backend-traceparent"] = o;
  }
  return s;
}
function git(e, t) {
  if (!e) return {};
  const n = {
    "X-Cursor-RetryInterceptor-Enabled": "true"
  };
  return typeof t?.maxRetries == "number" && (n["X-Cursor-RetryInterceptor-MaxRetries"] = String(t.maxRetries)), typeof t?.baseDelayMs == "number" && (n["X-Cursor-RetryInterceptor-BaseDelayMs"] = String(t.baseDelayMs)), typeof t?.maxDelayMs == "number" && (n["X-Cursor-RetryInterceptor-MaxDelayMs"] = String(t.maxDelayMs)), n;
}
function itr(e) {
  return ![ft.walkThrough, ft.walkThroughSnippet, ft.vscodeCustomEditor, ft.vscodeNotebook, ft.vscodeNotebookCell, ft.vscodeNotebookCellMetadata, ft.vscodeNotebookCellMetadataDiff, ft.vscodeNotebookCellOutput, ft.vscodeNotebookCellOutputDiff, ft.vscodeNotebookMetadata, ft.vscodeInteractiveInput, ft.vscodeSettings, ft.vscodeWorkspaceTrust, ft.vscodeTerminal, ft.vscodeChatCodeBlock, ft.vscodeChatCodeCompareBlock, ft.vscodeChatSesssion, ft.webviewPanel, ft.vscodeWebview, ft.aiChat, ft.contextObject, ft.composer, ft.aiSettings, ft.tinderDiffEditor, ft.bugbot, ft.backgroundComposer, ft.backgroundComposerPeek, ft.mailto, ft.commentsInput, ft.outputChannel].includes(e);
}
function Gk_(e) {
  const t = fD(e.path).toLowerCase();
  return [".png", ".jpg", ".jpeg", ".gif", ".webp"].includes(t);
}
function REh(e) {
  if (e[0] === 255 && e[1] === 216 && e[2] === 255) return "image/jpeg";
  if (e[0] === 137 && e[1] === 80 && e[2] === 78 && e[3] === 71) return "image/png";
  if (e[0] === 71 && e[1] === 73 && e[2] === 70) return "image/gif";
  if (e.length >= 12 && e[0] === 82 && e[1] === 73 && e[2] === 70 && e[3] === 70 && e[8] === 87 && e[9] === 69 && e[10] === 66 && e[11] === 80) return "image/webp";
  throw new Error("Unsupported image type: supported formats are jpeg, png, gif, or webp.");
}
var sIo,
  Cw = W({
    "utils.js"() {
      "use strict";

      I(), Su(), Qhe(), hi(), ga(), sIo = e => e.range ? new EM({
        relativeWorkspacePath: e.relativeWorkspacePath,
        contents: e.contents,
        range: {
          startPosition: {
            line: nm(e.range.startLineNumber),
            column: nm(e.range.startColumn)
          },
          endPosition: {
            line: nm(e.range.endLineNumber),
            column: nm(e.range.endColumn)
          }
        }
      }) : new EM({
        relativeWorkspacePath: e.relativeWorkspacePath,
        contents: e.contents
      });
    }
  });
function MEh(e) {
  return e.inspection.policyValue !== void 0 || e.inspection.memoryValue !== void 0 || e.inspection.workspaceFolderValue !== void 0 || e.inspection.workspaceValue !== void 0 || e.inspection.userRemoteValue !== void 0 || e.inspection.userLocalValue !== void 0 || e.inspection.userValue !== void 0 || e.inspection.applicationValue !== void 0 ? e.configuredValue ?? e.legacyValue : e.legacyValue;
}
var DEh = W({
  "indexingGrepConfiguration.js"() {
    "use strict";

    I();
  }
});
function jk_(e) {
  if (e.length === 0) return [];
  const t = [];
  let n = e[0];
  for (const i of e.slice(1)) n.endPosition?.line === i.startPosition?.line && n.endPosition?.column === i.startPosition?.column ? n = new GV({
    startPosition: n.startPosition,
    endPosition: i.endPosition
  }) : (t.push(n), n = i);
  return t.push(n), t.map(i => new GV({
    startPosition: {
      line: i.startPosition?.line ?? 1,
      column: 1
    },
    endPosition: i.endPosition
  }));
}
function Vk_(e) {
  return e.provider.rootUri?.path;
}
async function qk_(e, t, n) {
  const i = Array.isArray(e) ? e : [e],
    r = [];
  for (const s of i) {
    if (s.startsWith("~") || Kk_(s)) return;
    const o = Cyi(s),
      a = n.resolveRelativePath(o);
    let c = !1,
      l = !1;
    try {
      const h = await t.stat(a);
      c = h.isFile, l = h.isDirectory;
    } catch {
      return;
    }
    const u = n.asRelativePath(a);
    if (c && l) r.push(rtr(u)), r.push(rtr(u) + hS + "**");else if (c) r.push(rtr(u));else if (l) r.push(rtr(u) + hS + "**");else return;
  }
  return r.length === 1 ? r[0] : `{${r.join(",")}}`;
}
function zk_(e) {
  return e.startsWith("{") && e.endsWith("}") ? e.substring(1, e.length - 1).split(",").map(t => t.trim()) : e;
}
function Kk_(e) {
  return e.includes("*") || e.includes("?") || e.includes("[") || e.includes("{");
}
function rtr(e) {
  let t = e.replaceAll("/", hS);
  return t = Cyi(t), t = "." + hS + t, t;
}
function Yk_(e) {
  return typeof e == "string" ? e : `{${Object.keys(e).filter(n => e[n] === !0).join(",")}}`;
}
var hH,
  str,
  PEh,
  sz = W({
    "repositoryService.js"() {
      "use strict";

      I(), KEo(), QX(), ENe(), Ct(), Qt(), Mn(), nt(), Wi(), qp(), sE(), wo(), Su(), we(), eo(), Gl(), jl(), ni(), di(), lT(), Cw(), Xte(), xo(), O0(), Sn(), ga(), wI(), ap(), Yy(), sd(), em(), Vn(), DEh(), hH = vn("repositoryService"), str = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
          super(), this._cursorAuthenticationService = e, this.cursorCredsService = t, this.fileService = n, this.telemetryService = i, this.textModelService = r, this.workspaceContextService = s, this.serverConfigService = o, this.instantiationService = a, this.modelService = c, this.configurationService = l, this.storageService = u, this.structuredLogService = h, this.clearPollingIntervalFunction = () => {}, this.clearRepositoryIntervalFunction = () => {}, this.diffProvider = null, this.indexingProvider = void 0, this.grepProvider = void 0, this._onDidRequestRepoIndex = this._register(new be()), this.onDidRequestRepoIndex = this._onDidRequestRepoIndex.event, this._onDidRequestRepoInterrupt = this._register(new be()), this.onDidRequestRepoInterrupt = this._onDidRequestRepoInterrupt.event, this._onDidChangeIndexingStatus = this._register(new be()), this.onDidChangeIndexingStatus = this._onDidChangeIndexingStatus.event, this._onDidChangeIndexingProvider = this._register(new be()), this.onDidChangeIndexingProvider = this._onDidChangeIndexingProvider.event, this.onDidChangeIndexingGrepEnabled = It.None, this.isUriCursorIgnored = () => !1, this.repositoryIndexingError = this._register(new vv(void 0)), this.repositoryIndexingStatus = this._register(new vv({
            case: "loading"
          })), this.repositoryIndexingJobs = this._register(new vv({})), this.repositoryIndexingProgress = this._register(new vv(void 0)), this.indexingData = this._register(Rh(this.storageService, "indexingData")), this._indexingGrepEnabled = MEh({
            configuredValue: this.configurationService.getValue(wgt),
            inspection: this.configurationService.inspect(wgt),
            legacyValue: ph(this.storageService, "indexingGrepEnabled")
          }), this.queryBuilder = this.instantiationService.createInstance(rz), this.repositoryClientPromise = this.instantiationService.createInstance(fb, {
            service: zEo
          }), this.aiServerClientPromise = this.instantiationService.createInstance(fb, {
            service: tEe
          }), this._register(It.fromObservableLight(this.indexingData)(() => {
            this.indexMainLocalRepository();
          })), this._register(this.onDidChangeIndexingStatus(async p => {
            const g = p?.globalStatus ?? (await this.indexingProvider?.getGlobalStatus());
            if (g !== void 0) switch (g.case === "synced" && (this.repositoryLastSyncedTime = Date.now()), this.repositoryIndexingStatus.change(g), g.case) {
              case "not-indexed":
                break;
              case "not-auto-indexing":
                break;
              case "error":
                {
                  this.repositoryIndexingError.change(g.error);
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
                  const v = f.repoName,
                    b = p?.codebases ?? (await this.indexingProvider?.getCodebases());
                  if (b === void 0) return;
                  const y = {};
                  let w = 0;
                  for (const E of b) {
                    const x = p?.indexingProgressByCodebase?.[E] ?? (await this.indexingProvider?.getIndexingProgress(E));
                    if (x === void 0) continue;
                    const A = p?.jobsByCodebase?.[E] ?? (await this.indexingProvider?.getCurrentJobs(E));
                    A !== void 0 && (x > w && (w = x), y[E] = A);
                  }
                  this.repositoryIndexingProgress.change({
                    progress: w
                  }), this.repositoryIndexingJobs.change(y);
                  break;
                }
              case "synced":
                break;
              case "paused":
                break;
              case "loading":
                break;
              default:
                return g;
            }
          }));
        }
        get indexingGrepEnabled() {
          return this._indexingGrepEnabled;
        }
        get primaryQueryOnlyIndex() {
          return this._primaryQueryOnlyIndex;
        }
        setQueryOnlyIndex(e) {
          this._primaryQueryOnlyIndex = e;
        }
        get suppressFileExtensionRecommendations() {
          return Date.now() - (this._suppressFileExtensionRecommendationsStart ?? 0) < 2e3;
        }
        async getEmbeddableFilesPath() {
          const e = await this.indexingProvider?.getEmbeddableFilesPath();
          return e ? Ae.from(e) : void 0;
        }
        setIsUriCursorIgnored(e) {
          this.isUriCursorIgnored = e;
        }
        registerIndexingProvider(e) {
          this.indexingProvider = e, this._onDidChangeIndexingProvider.fire();
        }
        unregisterIndexingProvider() {
          this.indexingProvider = void 0, this._onDidChangeIndexingProvider.fire();
        }
        registerGrepProvider(e) {
          this.grepProvider = e;
        }
        unregisterGrepProvider() {
          this.grepProvider = void 0;
        }
        fireOnDidChangeIndexingStatus(e) {
          this._onDidChangeIndexingStatus.fire(e);
        }
        unregisterOnDidChangeIndexingStatus() {}
        async getNewRepoInfo() {
          const e = Date.now();
          for (; !this.indexingProvider && Date.now() - e < 500;) await new Promise(s => setTimeout(s, 100));
          if (!this.isIndexedMainLocalRepository()) {
            if (this.primaryQueryOnlyIndex) return this.primaryQueryOnlyIndex.repositoryInfo;
            const s = this.indexingProvider?.getQueryOnlyRepoInfo(),
              o = 5e3;
            let a;
            const c = s ? new Promise(l => {
              a = setTimeout(() => {
                this.structuredLogService.debug("composer", "IndexingProvider.getQueryOnlyRepoInfo timed out", {
                  operation: "IndexingProvider.getQueryOnlyRepoInfo",
                  timeoutMs: o,
                  indexingProviderRegistered: this.indexingProvider !== void 0
                }), l(void 0);
              }, o);
            }) : void 0;
            if (this.queryOnlyIndexFromIndexProvider = s ? await (async () => {
              try {
                return await Promise.race([s, c]);
              } finally {
                a !== void 0 && clearTimeout(a);
              }
            })() : void 0, this.queryOnlyIndexFromIndexProvider) return this.queryOnlyIndexFromIndexProvider.repositoryInfo;
          }
          const t = this.indexingProvider?.getRepoInfo(),
            n = 5e3;
          let i;
          const r = t ? new Promise(s => {
            i = setTimeout(() => {
              this.structuredLogService.debug("composer", "IndexingProvider.getRepoInfo timed out", {
                operation: "IndexingProvider.getRepoInfo",
                timeoutMs: n,
                indexingProviderRegistered: this.indexingProvider !== void 0
              }), s(void 0);
            }, n);
          }) : void 0;
          return t ? await (async () => {
            try {
              return await Promise.race([t, r]);
            } finally {
              i !== void 0 && clearTimeout(i);
            }
          })() : void 0;
        }
        async getPathEncryptionKey() {
          const e = Date.now();
          for (; !this.indexingProvider && Date.now() - e < 5e3;) await new Promise(t => setTimeout(t, 100));
          return await this.indexingProvider?.getPathEncryptionKey();
        }
        isIndexedRepository() {
          return this.isIndexedMainLocalRepository() || this.primaryQueryOnlyIndex !== void 0 || this.queryOnlyIndexFromIndexProvider !== void 0;
        }
        getQueryOnlyIndex() {
          let e = this.primaryQueryOnlyIndex;
          return e === void 0 && (e = this.queryOnlyIndexFromIndexProvider), e;
        }
        getOverridePathEncryptionKey(e) {
          const t = this.getQueryOnlyIndex();
          if (t !== void 0 && e.repoName === t.repositoryInfo.repoName && e.repoOwner === t.repositoryInfo.repoOwner) return t.pathEncryptionKey;
        }
        maybeGetQueryOnlyRepoAccess(e) {
          const t = this.getQueryOnlyIndex();
          if (!(t === void 0 || e === void 0) && e.repoName === t.repositoryInfo.repoName && e.repoOwner === t.repositoryInfo.repoOwner) return t.queryOnlyRepoAccess;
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
        isIndexedMainLocalRepository(e) {
          const t = e?.indexingProgressThreshold ?? .8;
          if (this.getIndexingProgress() >= t) return !0;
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
          const e = await this.getNewRepoInfo();
          if (e === void 0) return;
          await (await this.repositoryClientPromise.get()).removeRepositoryV2(new VHs({
            repository: e
          }), {
            headers: od(zn())
          }), this._onDidRequestRepoInterrupt.fire(!1), this.repositoryIndexingStatus.change({
            case: "not-indexed"
          }), this.repositoryIndexingProgress.change({
            progress: 0
          }), this.repositoryIndexingJobs.change({});
        }
        async pauseIndexingJob() {
          this._onDidRequestRepoInterrupt.fire(!0);
        }
        registerDiffProvider(e) {
          return this.diffProvider = e, en(() => {
            this.diffProvider === e && (this.diffProvider = null);
          });
        }
        dispose() {
          super.dispose(), this.clearPollingIntervalFunction(), this.clearRepositoryIntervalFunction();
        }
        repositoryToInfo(e) {
          const t = e.provider.remotes;
          if (t === void 0) return null;
          if (t.length === 0) throw new Error("No remotes found");
          const i = t[0].fetchUrl?.split(/\/|\:/);
          if (i === void 0) throw new Error("Could not parse origin url");
          const r = i[i.length - 2],
            s = i[i.length - 1].split(".")[0];
          if (r === void 0 || s === void 0) throw new Error("Could not parse repo owner and name");
          return {
            id: e.id,
            repoName: s,
            repoOwner: r,
            relativeWorkspacePath: Vk_(e)
          };
        }
        async codeBlockFromRemote(e) {
          const t = e.relativeWorkspacePath,
            n = this.workspaceContextService.resolveRelativePath(t);
          let i,
            r = null;
          try {
            this._suppressFileExtensionRecommendationsStart = Date.now(), i = await this.textModelService.createModelReference(n, !0);
            const s = e.range;
            if (s === void 0 || s.startPosition === void 0 || s.endPosition === void 0) return console.log(`[Cpp] Skipping ${e.relativeWorkspacePath} because it has an invalid range`), null;
            let o,
              a = [],
              c;
            const l = [];
            c = i.object.textEditorModel.getValueInRange({
              startLineNumber: s.startPosition.line,
              startColumn: s.startPosition.column,
              endLineNumber: s.endPosition.line,
              endColumn: s.endPosition.column
            }), o = c;
            for (const [h, p] of c.split(`
`).entries()) l.push({
              lineNumber: h + (s.startPosition?.line - 1) + 1,
              text: p,
              isSignature: !1
            });
            const u = e.signatures?.ranges;
            if (u) {
              u.sort((p, g) => !p.startPosition || !g.startPosition ? 0 : p.startPosition.line !== g.startPosition.line ? p.startPosition.line - g.startPosition.line : (p.startPosition.column ?? 0) - (g.startPosition.column ?? 0));
              const h = jk_(u);
              for (const p of h) {
                if (p === void 0 || p.startPosition === void 0 || p.endPosition === void 0) {
                  a.push("");
                  continue;
                }
                if (p.endPosition.line >= s.startPosition.line) {
                  a.push("");
                  continue;
                }
                a.push(i.object.textEditorModel.getValueInRange({
                  startLineNumber: p.startPosition.line,
                  startColumn: p.startPosition.column,
                  endLineNumber: p.endPosition.line,
                  endColumn: Math.min(i.object.textEditorModel.getLineLength(p.endPosition.line) + 1, p.endPosition.column)
                }).trimEnd());
              }
              if (a.length !== 0) {
                let p = "",
                  g = 0;
                for (const [f, v] of [...a, o].entries()) {
                  if (f < a.length && v === "") continue;
                  let b;
                  if (f < a.length) {
                    for (const [E, x] of v.split(`
`).entries()) l.push({
                      lineNumber: E + (h[f]?.startPosition?.line ?? 1),
                      text: x,
                      isSignature: !0
                    });
                    b = h[f]?.startPosition?.line ?? 1;
                  } else b = s.startPosition?.line ?? 1;
                  if (f === 0) {
                    p += v;
                    continue;
                  }
                  const y = v.match(/^\s*/);
                  let w;
                  y ? w = y[0] : w = "", p += `
` + w + `...
` + v, l.push({
                    lineNumber: b - .5,
                    text: w + "...",
                    isSignature: !0
                  });
                }
                o = p;
              }
            }
            l.sort((h, p) => h.lineNumber - p.lineNumber), r = {
              detailedLines: l,
              contents: o,
              originalContents: c,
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
          const e = await (async () => {
            if (this.cursorCredsService.getRepoBackendUrl().includes("cursor.sh") && !this.cursorCredsService.getBackendUrl().includes("cursor.sh")) {
              const n = this.serverConfigService.cachedServerConfig;
              if (n.indexingConfig?.repo42AuthToken) return n.indexingConfig.repo42AuthToken;
            }
            return await this._cursorAuthenticationService.getAccessToken();
          })();
          return e ? this._cursorAuthenticationService.getAuthIdFromToken(e) : void 0;
        }
        async compileGlobFilterFromPattern(e) {
          if (this.indexingProvider === void 0) throw new Error("Indexing provider not found");
          const t = {
            globFilter: e?.globFilter ?? (await this.compilePatternIntoGlobFilter(e?.includePattern)),
            notGlobFilter: await this.compilePatternIntoGlobFilter(e?.excludePattern),
            overridePathEncryptionKey: e.overridePathEncryptionKey ?? this.getOverridePathEncryptionKey(e.repoInfo)
          };
          return await this.indexingProvider.compileGlobFilter(t);
        }
        syncIndexWithGivenRepositoryInfo(e) {
          this._onDidRequestRepoInterrupt.fire(!0), this._onDidRequestRepoIndex.fire({
            forceOverrideRepoInfo: e
          });
        }
        indexMainLocalRepository() {
          this._cursorAuthenticationService.isAuthenticated() && (this._onDidRequestRepoInterrupt.fire(!0), this._onDidRequestRepoIndex.fire(void 0));
        }
        interruptLocalRepository(e) {
          e.id === Zgo.id && this._onDidRequestRepoInterrupt.fire(!1);
        }
        async convertToLocalBlock(e) {
          try {
            const t = await this.codeBlockFromRemote(e);
            return t ? t.contents !== void 0 && t.contents.length > 2e4 ? (console.log(`[Cpp] Skipping ${e.relativeWorkspacePath} because it's too big`), null) : t : (console.log(`[Cpp] Skipping ${e.relativeWorkspacePath} because it couldn't be converted to a local block`), null);
          } catch (t) {
            return console.error("Failed to convert code block to local block:", t), null;
          }
        }
        async compilePatternIntoGlobFilter(e) {
          if (e === void 0) return;
          const t = zk_(e);
          this.telemetryService.publicLogCapture("SimpleGlobPattern.Attempted");
          const n = await this.generateSimpleGlobPattern(t);
          if (n !== void 0) return this.telemetryService.publicLogCapture("SimpleGlobPattern.Success"), n;
          this.telemetryService.publicLogCapture("SimpleGlobPattern.Fallback");
          const i = this.queryBuilder.parseSearchPaths(t);
          if (i.pattern !== void 0) return Yk_(i.pattern);
        }
        async generateSimpleGlobPattern(e) {
          return qk_(e, this.fileService, this.workspaceContextService);
        }
      }, str = re([C(0, Xs), C(1, D1), C(2, Mi), C(3, jh), C(4, wc), C(5, ei), C(6, KS), C(7, wt), C(8, yc), C(9, qt), C(10, _n), C(11, Yh)], str), un(hH, str, 1), PEh = class extends vt {
        constructor() {
          super({
            id: m8c,
            title: {
              value: "Set Query Only Index",
              original: "Set Query Only Index"
            },
            f1: !1
          });
        }
        run(e, {
          queryOnlyRepositoryInfo: t
        }) {
          e.get(hH).setQueryOnlyIndex(t);
        }
      }, Ye(PEh);
    }
  });
function LEh(e) {
  return e.scheme === ft.vscodeRemote ? e.path : e.fsPath;
}
async function NEh(e, t, n, i, r, s) {
  const {
    depth: o = 0,
    maxDepth: a,
    dirsToSkip: c,
    pathsToSkip: l,
    maxConcurrent: u
  } = s;
  if (n.length === 0 || o > a) return;
  const h = n.filter(p => {
    const g = _o(p);
    return !c.has(g);
  });
  for (let p = 0; p < h.length; p += u) {
    const g = h.slice(p, p + u);
    await Promise.all(g.map(async f => {
      const v = LEh(f);
      if (i.has(v)) return;
      i.add(v);
      let b = !1;
      try {
        if (b = (await e.stat(f)).isSymbolicLink, b) return;
      } catch {}
      const y = Ae.joinPath(f, ".git");
      try {
        (await e.stat(y)) && (r.includes(v) || r.push(v));
      } catch {}
      try {
        const w = await e.resolve(f, {
            resolveMetadata: !1
          }),
          E = [];
        if (w && w.children) for (const x of w.children) x.isDirectory && (x.name === ".git" || c.has(x.name) || l?.has(LEh(x.resource)) || E.push(x.resource));
        E.length > 0 && (await NEh(e, t, E, i, r, {
          ...s,
          depth: o + 1
        }));
      } catch (w) {
        w?.code !== "EACCES" && t.warn(`Error reading directory ${v}:`, w);
      }
    }));
  }
}
var Xk_ = W({
    "searchGitRepos.js"() {
      "use strict";

      I(), Qt(), Ui(), hi();
    }
  }),
  oIo = {};
rc(oIo, {
  IWorktreeManagerService: () => Xoe,
  NoChangesToApplyError: () => FEh,
  WORKTREE_CLEANUP_BUFFER: () => ctr,
  WorktreeBranchAlreadyCheckedOutError: () => ltr,
  WorktreeLockLease: () => aIo,
  WorktreeOperationCanceledError: () => cIo,
  hasBlockingPorcelainStatus: () => OEh,
  isCleanupEligibleWorktree: () => atr,
  normalizeGitCommitSha: () => k0e,
  toWorktreeBranchAlreadyCheckedOutError: () => otr
});
function OEh(e) {
  for (const t of e.split(`
`)) {
    if (!t.trim()) continue;
    const n = t.slice(0, 2);
    if (!(n === "??" || n === "!!") && n.trim().length > 0) return !0;
  }
  return !1;
}
function otr(e, t) {
  if (e instanceof ltr) return e;
  const n = e instanceof Error ? e.message : String(e),
    i = n.match(/'([^']+)'\s+is already checked out at\s+'([^']+)'/);
  if (!(!i && !n.includes("is already checked out"))) return new ltr(t ?? i?.[1] ?? "the selected branch", i?.[2]);
}
function atr(e) {
  return e.ownership === "cursor-managed" && (e.retentionPolicy ?? "taskScoped") === "taskScoped";
}
var ctr,
  FEh,
  aIo,
  cIo,
  ltr,
  Xoe,
  pH = W({
    "worktree.js"() {
      "use strict";

      I(), nt(), Sc(), ctr = 4, FEh = class extends Error {
        constructor(e = "No changes to apply") {
          super(e), this.name = "NoChangesToApplyError";
        }
      }, aIo = class {
        constructor(e, t) {
          this.currentLock = e, this.releaseLock = t, this._isDisposed = !1;
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, this.releaseLock());
        }
        [Symbol.dispose]() {
          this.dispose();
        }
      }, cIo = class extends Error {
        constructor(e = "Worktree operation canceled") {
          super(e), this.name = "WorktreeOperationCanceledError";
        }
      }, ltr = class extends Error {
        constructor(e, t) {
          const n = t ? ` at ${t}` : " in another checkout";
          super(`Branch "${e}" is already checked out${n}.`), this.branchName = e, this.checkoutPath = t, this.name = "WorktreeBranchAlreadyCheckedOutError";
        }
      }, Xoe = vn("worktreeManagerService");
    }
  });
function Jbe(e, t) {
  if (!t) return e;
  const n = `.workspaceId-${t}`;
  return e.endsWith(n) ? e : `${e}${n}`;
}
function INe(e) {
  return !!e.source && !Array.isArray(e.source);
}
function xNe(e) {
  return Array.isArray(e.source);
}
var lIo,
  utr,
  n9n,
  dtr,
  LC,
  uIo,
  BEh,
  dIo,
  hIo,
  pIo,
  mIo,
  gIo,
  fIo,
  vIo,
  _Io,
  bIo,
  yIo,
  SIo,
  kIo,
  wIo,
  Vk,
  RZ,
  o9,
  UEh,
  OA = W({
    "output.js"() {
      "use strict";

      I(), Ct(), pr(), Ui(), dn(), nt(), we(), lIo = "text/x-code-output", utr = "Log", n9n = "text/x-code-log-output", dtr = "log", LC = "workbench.panel.output", uIo = new Mt("inOutput", !1), BEh = new Mt("activeLogOutput", !1), dIo = new Mt("activeLogOutput.isLog", !1), hIo = new Mt("activeLogOutput.levelSettable", !1), pIo = new Mt("activeLogOutput.level", ""), mIo = new Mt("activeLogOutput.levelIsDefault", !1), gIo = new Mt("outputView.scrollLock", !1), fIo = new Mt("activeOutputChannel", ""), vIo = new Mt("output.filter.trace", !0), _Io = new Mt("output.filter.debug", !0), bIo = new Mt("output.filter.info", !0), yIo = new Mt("output.filter.warning", !0), SIo = new Mt("output.filter.error", !0), kIo = new Mt("outputFilterFocus", !1), wIo = new Mt("output.filter.categories", ""), Vk = vn("outputService"), RZ = (e => (e[e.Append = 1] = "Append", e[e.Replace = 2] = "Replace", e[e.Clear = 3] = "Clear", e))(RZ || {}), o9 = {
        OutputChannels: "workbench.contributions.outputChannels"
      }, UEh = class extends Ee {
        constructor() {
          super(...arguments), this.channels = new Map(), this._onDidRegisterChannel = this._register(new be()), this.onDidRegisterChannel = this._onDidRegisterChannel.event, this._onDidRemoveChannel = this._register(new be()), this.onDidRemoveChannel = this._onDidRemoveChannel.event, this._onDidUpdateChannelFiles = this._register(new be()), this.onDidUpdateChannelSources = this._onDidUpdateChannelFiles.event;
        }
        registerChannel(e) {
          this.channels.has(e.id) || (this.channels.set(e.id, e), this._onDidRegisterChannel.fire(e.id));
        }
        replaceOrRegisterChannel(e) {
          const t = this.channels.get(e.id);
          t && !xNe(t) && (this.channels.delete(e.id), this._onDidRemoveChannel.fire(t)), this.registerChannel(e);
        }
        getChannels() {
          const e = [];
          return this.channels.forEach(t => e.push(t)), e;
        }
        getChannel(e) {
          return this.channels.get(e);
        }
        updateChannelSources(e, t) {
          const n = this.channels.get(e);
          n && xNe(n) && (n.source = t, this._onDidUpdateChannelFiles.fire(n));
        }
        removeChannel(e) {
          const t = this.channels.get(e);
          t && (this.channels.delete(e), this._onDidRemoveChannel.fire(t));
        }
      }, yn.add(o9.OutputChannels, new UEh());
    }
  });
function fit(e, t) {
  return e.instantiationService.invokeFunction(n => n.get(t));
}
function Zk_(e) {
  if (hp(e)) return _o(e.uri);
  if (mk(e)) {
    const t = _o(e.configPath);
    return t.endsWith(ove) ? t.slice(0, -ove.length) : t;
  }
  return "Empty";
}
var oz,
  P1,
  Yw = W({
    "workspaceCollectionService.js"() {
      "use strict";

      I(), Ui(), nt(), di(), oz = Zu("workspaceCollectionService"), P1 = (e => (e[e.Unknown = 1] = "Unknown", e[e.Terminal = 2] = "Terminal", e[e.Files = 4] = "Files", e[e.Search = 8] = "Search", e[e.Git = 16] = "Git", e[e.Tasks = 32] = "Tasks", e[e.AgentExec = 64] = "AgentExec", e[e.Editor = 128] = "Editor", e[e.Mcp = 256] = "Mcp", e[e.Uri = 512] = "Uri", e[e.Customizations = 1024] = "Customizations", e[e.Composer = 2048] = "Composer", e[e.Commands = 4096] = "Commands", e))(P1 || {});
    }
  });
function Qk_(e) {
  return e === void 0 ? "unknown" : e === 0 ? "0" : e === 1 ? "1" : e <= 5 ? "2_to_5" : e <= 20 ? "6_to_20" : e <= 100 ? "21_to_100" : "over_100";
}