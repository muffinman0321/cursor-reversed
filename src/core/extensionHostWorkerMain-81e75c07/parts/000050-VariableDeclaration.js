var QueryBuilder = class {
  constructor(e, a, n, t, s, r) {
    this.configurationService = e, this.workspaceContextService = a, this.editorGroupsService = n, this.logService = t, this.pathService = s, this.uriIdentityService = r;
  }
  text(e, a, n = {}) {
    e = this.getContentPattern(e, n);
    const t = this.configurationService.getValue(),
      s = a && a.some(o => !this.configurationService.getValue({
        resource: o
      }).search.useRipgrep);
    return {
      ...this.commonQuery(a?.map(toWorkspaceFolder), n),
      type: 2,
      contentPattern: e,
      previewOptions: n.previewOptions,
      maxFileSize: n.maxFileSize,
      usePCRE2: t.search.usePCRE2 || s || !1,
      surroundingContext: n.surroundingContext,
      userDisabledExcludesAndIgnoreFiles: n.disregardExcludeSettings && n.disregardIgnoreFiles,
      useIndex: n.useIndex
    };
  }
  textFromFileList(e, a, n = {}) {
    e = this.getContentPattern(e, n);
    const t = this.configurationService.getValue(),
      s = this.commonQuery([], n),
      r = a.filter(i => pathIncludedInQuery(s, i.fsPath));
    return {
      ...this.commonQueryFromFileList(r),
      _reason: n._reason,
      type: 2,
      contentPattern: e,
      previewOptions: n.previewOptions,
      maxFileSize: n.maxFileSize,
      maxResults: n.maxResults,
      usePCRE2: t.search.usePCRE2 || !1,
      surroundingContext: n.surroundingContext,
      useIndex: n.useIndex
    };
  }
  getContentPattern(e, a) {
    const n = this.configurationService.getValue();
    e.isRegExp && (e.pattern = e.pattern.replace(/\r?\n/g, "\\n"));
    const t = {
      ...e,
      wordSeparators: n.editor.wordSeparators
    };
    return this.isCaseSensitive(e, a) && (t.isCaseSensitive = !0), this.isMultiline(e) && (t.isMultiline = !0), a.notebookSearchConfig?.includeMarkupInput && (t.notebookInfo || (t.notebookInfo = {}), t.notebookInfo.isInNotebookMarkdownInput = a.notebookSearchConfig.includeMarkupInput), a.notebookSearchConfig?.includeMarkupPreview && (t.notebookInfo || (t.notebookInfo = {}), t.notebookInfo.isInNotebookMarkdownPreview = a.notebookSearchConfig.includeMarkupPreview), a.notebookSearchConfig?.includeCodeInput && (t.notebookInfo || (t.notebookInfo = {}), t.notebookInfo.isInNotebookCellInput = a.notebookSearchConfig.includeCodeInput), a.notebookSearchConfig?.includeOutput && (t.notebookInfo || (t.notebookInfo = {}), t.notebookInfo.isInNotebookCellOutput = a.notebookSearchConfig.includeOutput), t;
  }
  file(e, a = {}) {
    return {
      ...this.commonQuery(e, a),
      type: 1,
      filePattern: a.filePattern ? a.filePattern.trim() : a.filePattern,
      exists: a.exists,
      sortByScore: a.sortByScore,
      cacheKey: a.cacheKey,
      shouldGlobMatchFilePattern: a.shouldGlobSearch,
      maxDepth: a.maxDepth
    };
  }
  handleIncludeExclude(e, a) {
    if (!e) return {};
    if (Array.isArray(e)) {
      if (e = e.filter(n => n.length > 0).map(normalizeSlashes), !e.length) return {};
    } else e = normalizeSlashes(e);
    return a ? this.parseSearchPaths(e) : {
      pattern: patternListToIExpression(...(Array.isArray(e) ? e : [e]))
    };
  }
  commonQuery(e = [], a = {}) {
    let n = Array.isArray(a.excludePattern) ? a.excludePattern.map(m => m.pattern).flat() : a.excludePattern;
    n = n?.length === 1 ? n[0] : n;
    const t = this.handleIncludeExclude(a.includePattern, a.expandPatterns),
      s = this.handleIncludeExclude(n, a.expandPatterns),
      r = e.length > 1,
      o = (t.searchPaths && t.searchPaths.length ? t.searchPaths.map(m => this.getFolderQueryForSearchPath(m, a, s)) : e.map(m => this.getFolderQueryForRoot(m, a, s, r))).filter(m => !!m),
      i = {
        _reason: a._reason,
        folderQueries: o,
        usingSearchPaths: !!(t.searchPaths && t.searchPaths.length),
        extraFileResources: a.extraFileResources,
        excludePattern: s.pattern,
        includePattern: t.pattern,
        onlyOpenEditors: a.onlyOpenEditors,
        maxResults: a.maxResults,
        onlyFileScheme: a.onlyFileScheme
      };
    if (a.onlyOpenEditors) {
      const m = coalesce(this.editorGroupsService.groups.flatMap(u => u.editors.map(_ => _.resource)));
      this.logService.trace("QueryBuilder#commonQuery - openEditor URIs", JSON.stringify(m));
      const d = m.filter(u => pathIncludedInQuery(i, u.fsPath)),
        c = this.commonQueryFromFileList(d);
      return this.logService.trace("QueryBuilder#commonQuery - openEditor Query", JSON.stringify(c)), {
        ...i,
        ...c
      };
    }
    const l = a.extraFileResources && a.extraFileResources.filter(m => pathIncludedInQuery(i, m.fsPath));
    return i.extraFileResources = l && l.length ? l : void 0, i;
  }
  commonQueryFromFileList(e) {
    const a = [],
      n = new ResourceMap(),
      t = {};
    let s = !1;
    return e.forEach(r => {
      if (r.scheme === Schemas.walkThrough) return;
      if (isAbsolutePath(r)) {
        const i = this.workspaceContextService.getWorkspaceFolder(r)?.uri ?? this.uriIdentityService.extUri.dirname(r);
        let l = n.get(i);
        l || (s = !0, l = {
          folder: i,
          includePattern: {}
        }, a.push(l), n.set(i, l));
        const m = relative(i.fsPath, r.fsPath);
        assertIsDefined(l.includePattern)[m.replace(/\\/g, "/")] = !0;
      } else r.fsPath && (s = !0, t[r.fsPath] = !0);
    }), {
      folderQueries: a,
      includePattern: t,
      usingSearchPaths: !0,
      excludePattern: s ? void 0 : {
        "**/*": !0
      }
    };
  }
  isCaseSensitive(e, a) {
    if (a.isSmartCase) {
      if (e.isRegExp) {
        if (containsUppercaseCharacter(e.pattern, !0)) return !0;
      } else if (containsUppercaseCharacter(e.pattern)) return !0;
    }
    return !!e.isCaseSensitive;
  }
  isMultiline(e) {
    return e.isMultiline || e.isRegExp && isMultilineRegexSource(e.pattern) || e.pattern.indexOf(`
`) >= 0 ? !0 : !!e.isMultiline;
  }
  parseSearchPaths(e) {
    const a = d => isAbsolute(d) || /^\.\.?([\/\\]|$)/.test(d),
      t = (Array.isArray(e) ? e : splitGlobPattern(e)).map(d => {
        const c = this.pathService.resolvedUserHome;
        return c ? untildify(d, c.scheme === Schemas.file ? c.fsPath : c.path) : d;
      }),
      s = groupBy2(t, d => a(d) ? "searchPaths" : "exprSegments"),
      r = (s.exprSegments || []).map(d => rtrim(d, "/")).map(d => rtrim(d, "\\")).map(d => (d[0] === "." && (d = "*" + d), expandGlobalGlob(d))),
      o = {},
      i = this.expandSearchPathPatterns(s.searchPaths || []);
    i && i.length && (o.searchPaths = i);
    const l = r.flat(),
      m = patternListToIExpression(...l);
    return m && (o.pattern = m), o;
  }
  getExcludesForFolder(e, a) {
    return a.disregardExcludeSettings ? void 0 : getExcludes(e, !a.disregardSearchExcludeSettings);
  }
  expandSearchPathPatterns(e) {
    if (!e || !e.length) return [];
    const a = e.flatMap(t => {
        let {
          pathPortion: s,
          globPortion: r
        } = splitGlobFromPath(t);
        return r && (r = normalizeGlobPattern(r)), this.expandOneSearchPath(s).flatMap(i => this.resolveOneSearchPathPattern(i, r));
      }),
      n = new Map();
    return a.forEach(t => {
      const s = t.searchPath.toString(),
        r = n.get(s);
      r ? t.pattern && (r.pattern = r.pattern || {}, r.pattern[t.pattern] = !0) : n.set(s, {
        searchPath: t.searchPath,
        pattern: t.pattern ? patternListToIExpression(t.pattern) : void 0
      });
    }), Array.from(n.values());
  }
  expandOneSearchPath(e) {
    if (isAbsolute(e)) {
      const a = this.workspaceContextService.getWorkspace().folders;
      return a[0] && a[0].uri.scheme !== Schemas.file ? [{
        searchPath: a[0].uri.with({
          path: e
        })
      }] : [{
        searchPath: URI.file(normalize(e))
      }];
    }
    if (this.workspaceContextService.getWorkbenchState() === 2) {
      const a = this.workspaceContextService.getWorkspace().folders[0].uri;
      if (e = normalizeSlashes(e), e.startsWith("../") || e === "..") {
        const t = posix.resolve(a.path, e);
        return [{
          searchPath: a.with({
            path: t
          })
        }];
      }
      const n = normalizeGlobPattern(e);
      return [{
        searchPath: a,
        pattern: n
      }];
    } else {
      if (e === "./" || e === ".\\") return [];
      {
        const a = e.replace(/^\.[\/\\]/, ""),
          t = this.workspaceContextService.getWorkspace().folders.map(s => {
            const r = a.match(new RegExp(`^${escapeRegExpCharacters(s.name)}(?:/(.*)|$)`));
            return r ? {
              match: r,
              folder: s
            } : null;
          }).filter(isDefined);
        if (t.length) return t.map(s => {
          const r = s.match[1];
          return {
            searchPath: s.folder.uri,
            pattern: r && normalizeGlobPattern(r)
          };
        });
        {
          const s = e.match(/\.[\/\\](.+)[\/\\]?/),
            r = s ? s[1] : e,
            o = localize(13002, null, r);
          throw new Error(o);
        }
      }
    }
  }
  resolveOneSearchPathPattern(e, a) {
    const n = e.pattern && a ? `${e.pattern}/${a}` : e.pattern || a,
      t = [{
        searchPath: e.searchPath,
        pattern: n
      }];
    return n && !n.endsWith("**") && t.push({
      searchPath: e.searchPath,
      pattern: n + "/**"
    }), t;
  }
  getFolderQueryForSearchPath(e, a, n) {
    const t = this.getFolderQueryForRoot(toWorkspaceFolder(e.searchPath), a, n, !1);
    return t ? {
      ...t,
      includePattern: e.pattern
    } : null;
  }
  getFolderQueryForRoot(e, a, n, t) {
    let s;
    const r = URI.isUri(e) ? e : e.uri;
    let o = a.excludePattern?.map(u => {
      const _ = a.excludePattern && isISearchPatternBuilder(u) ? u.uri : void 0;
      return !_ || !(URI.isUri(e) && this.uriIdentityService.extUri.isEqual(e, _)) ? _ : void 0;
    });
    if (o?.length || (o = [void 0]), n.searchPaths) {
      const u = n.searchPaths.filter(_ => isEqual(_.searchPath, r))[0];
      if (u && !u.pattern) return null;
      u && (s = u.pattern);
    }
    const i = this.configurationService.getValue({
        resource: r
      }),
      m = {
        ...(this.getExcludesForFolder(i, a) || {}),
        ...(s || {})
      },
      d = URI.isUri(e) ? basename2(e) : e.name,
      c = o.map(u => Object.keys(m).length > 0 ? {
        folder: u,
        pattern: m
      } : void 0).filter(u => u);
    return {
      folder: r,
      folderName: t ? d : void 0,
      excludePattern: c,
      fileEncoding: i.files && i.files.encoding,
      disregardIgnoreFiles: typeof a.disregardIgnoreFiles == "boolean" ? a.disregardIgnoreFiles : !i.search.useIgnoreFiles,
      disregardGlobalIgnoreFiles: typeof a.disregardGlobalIgnoreFiles == "boolean" ? a.disregardGlobalIgnoreFiles : !i.search.useGlobalIgnoreFiles,
      disregardParentIgnoreFiles: typeof a.disregardParentIgnoreFiles == "boolean" ? a.disregardParentIgnoreFiles : !i.search.useParentIgnoreFiles,
      ignoreSymlinks: typeof a.ignoreSymlinks == "boolean" ? a.ignoreSymlinks : !i.search.followSymlinks
    };
  }
};
QueryBuilder = __decorate([__param(0, IConfigurationService), __param(1, IWorkspaceContextService), __param(2, IEditorGroupsService), __param(3, ILogService), __param(4, IPathService), __param(5, IUriIdentityService)], QueryBuilder);
function splitGlobFromPath(e) {
  const a = e.match(/[\*\{\}\(\)\[\]\?]/);
  if (a) {
    const n = a.index,
      t = e.substr(0, n).match(/[/|\\][^/\\]*$/);
    if (t) {
      let s = e.substr(0, t.index);
      return s.match(/[/\\]/) || (s += "/"), {
        pathPortion: s,
        globPortion: e.substr((t.index || 0) + 1)
      };
    }
  }
  return {
    pathPortion: e
  };
}
function patternListToIExpression(...e) {
  return e.length ? e.reduce((a, n) => (a[n] = !0, a), Object.create(null)) : void 0;
}
function splitGlobPattern(e) {
  return splitGlobAware(e, ",").map(a => a.trim()).filter(a => !!a.length);
}
function expandGlobalGlob(e) {
  return [`**/${e}/**`, `**/${e}`].map(n => n.replace(/\*\*\/\*\*/g, "**"));
}
function normalizeSlashes(e) {
  return e.replace(/\\/g, "/");
}
function normalizeGlobPattern(e) {
  return normalizeSlashes(e).replace(/^\.\//, "").replace(/\/+$/g, "");
}
var WORKSPACE_CONTAINS_TIMEOUT = 7e3;
function checkActivateWorkspaceContainsExtension(e, a) {
  const n = a.activationEvents;
  if (!n) return Promise.resolve(void 0);
  const t = [],
    s = [];
  for (const d of n) if (/^workspaceContains:/.test(d)) {
    const c = d.substr(18);
    c.indexOf("*") >= 0 || c.indexOf("?") >= 0 || e.forceUsingSearch ? s.push(c) : t.push(c);
  }
  if (t.length === 0 && s.length === 0) return Promise.resolve(void 0);
  const {
      promise: r,
      resolve: o
    } = promiseWithResolvers(),
    i = d => o({
      activationEvent: d
    }),
    l = Promise.all(t.map(d => _activateIfFileName(e, d, i))).then(() => {}),
    m = _activateIfGlobPatterns(e, a.identifier, s, i);
  return Promise.all([l, m]).then(() => {
    o(void 0);
  }), r;
}
async function _activateIfFileName(e, a, n) {
  for (const t of e.folders) if (await e.exists(joinPath(URI.revive(t), a))) {
    n(`workspaceContains:${a}`);
    return;
  }
}
async function _activateIfGlobPatterns(e, a, n, t) {
  if (n.length === 0) return Promise.resolve(void 0);
  const s = new CancellationTokenSource(),
    r = e.checkExists(e.folders, n, s.token),
    o = setTimeout(async () => {
      s.cancel(), e.logService.info(`Not activating extension '${a.value}': Timed out while searching for 'workspaceContains' pattern ${n.join(",")}`);
    }, WORKSPACE_CONTAINS_TIMEOUT);
  let i = !1;
  try {
    i = await r;
  } catch (l) {
    isCancellationError(l) || onUnexpectedError(l);
  }
  s.dispose(), clearTimeout(o), i && t(`workspaceContains:${n.join(",")}`);
}
var ExtHostSecretState = class {
    constructor(e) {
      this._onDidChangePassword = new Emitter(), this.onDidChangePassword = this._onDidChangePassword.event, this._proxy = e.getProxy(MainContext.MainThreadSecretState);
    }
    async $onDidChangePassword(e) {
      this._onDidChangePassword.fire(e);
    }
    get(e, a) {
      return this._proxy.$getPassword(e, a);
    }
    store(e, a, n) {
      return this._proxy.$setPassword(e, a, n);
    }
    delete(e, a) {
      return this._proxy.$deletePassword(e, a);
    }
    keys(e) {
      return this._proxy.$getKeys(e);
    }
  },
  IExtHostSecretState = createDecorator("IExtHostSecretState"),
  ExtensionSecrets = class {
    constructor(e, a) {
      this.disposables = new DisposableStore(), this._id = ExtensionIdentifier.toKey(e.identifier), this.#e = a, this.onDidChange = Event2.map(Event2.filter(this.#e.onDidChangePassword, n => n.extensionId === this._id), n => ({
        key: n.key
      }), this.disposables);
    }
    #e;
    dispose() {
      this.disposables.dispose();
    }
    get(e) {
      return this.#e.get(this._id, e);
    }
    store(e, a) {
      return this.#e.store(this._id, e, a);
    }
    delete(e) {
      return this.#e.delete(this._id, e);
    }
    keys() {
      return this.#e.keys(this._id) || [];
    }
  },
  EXT_HOST_RESOURCE_COUNTER_HISTORY_SIZE = 10,
  MAX_HANDLE_TYPE_AND_FD_COUNTS = 64,
  MAX_CHILD_PROCESS_INVENTORY = 64,
  MAX_HANDLE_TYPE_AND_FD_INSPECTED_HANDLES = 1024,
  KNOWN_NODE_ACTIVE_RESOURCE_NAMES = new Set(["Blob", "ChildProcess", "Cipher", "CloseReq", "Decipher", "FileHandle", "FSReqCallback", "FSReqWrap", "FSEventWrap", "GetAddrInfoReqWrap", "GetNameInfoReqWrap", "Hash", "Hmac", "Immediate", "KeyObject", "MessagePort", "Pipe", "PipeWrap", "Process", "QueryReqWrap", "Server", "ShutdownWrap", "SignalWrap", "Sign", "Socket", "StatWatcher", "TCP", "TCPServerWrap", "TCPSocketWrap", "TCPWrap", "Timeout", "Timer", "TimerWrap", "TLSWrap", "TTYWrap", "UDP", "UDPWrap", "Verify", "Worker", "WriteWrap"]);
function collectExtHostResourceCountersHistorySnapshot() {
  const e = getProcessWithResourceCounterApis();
  if (e === void 0) return;
  const a = collectExtHostResourceCountersSample(e);
  if (a !== void 0) return {
    schemaVersion: 1,
    kind: "extHostResourceCounters",
    capturedAtTimeMs: a.capturedAtTimeMs,
    historySize: EXT_HOST_RESOURCE_COUNTER_HISTORY_SIZE,
    description: "Extension host process CPU, resource, and memory counters. CPU times are cumulative process counters in microseconds; memory values are bytes except resourceUsage.maxRSS, which follows Node.js process.resourceUsage().",
    samples: [a]
  };
}
function collectExtHostActiveHandlesSnapshot() {
  const e = getProcessWithActiveHandleApis();
  if (e !== void 0) return {
    activeHandles: typeof e._getActiveHandles == "function" ? safeInvokeDiagnosticApi(() => e._getActiveHandles?.()) : void 0
  };
}
function collectExtHostActiveResourcesSnapshot(e) {
  const a = getProcessWithActiveHandleApis();
  if (a === void 0) return;
  const n = typeof a.getActiveResourcesInfo == "function" ? safeInvokeDiagnosticApi(() => a.getActiveResourcesInfo?.()) : void 0,
    t = e !== void 0 ? e.activeHandles : typeof a._getActiveHandles == "function" ? safeInvokeDiagnosticApi(() => a._getActiveHandles?.()) : void 0,
    s = Array.isArray(n) ? n : [],
    r = Array.isArray(t) ? t : [],
    o = new Map();
  for (const c of s) incrementCount(o, getActiveResourceTypeName(c));
  const i = new Map(),
    l = new Map();
  let m = 0;
  for (const c of r) {
    const u = getHandleConstructorName(c);
    incrementCount(i, u), m < MAX_HANDLE_TYPE_AND_FD_INSPECTED_HANDLES && (incrementCount(l, `${u}:${getHandleFd(c)}`), m++);
  }
  const d = r.length > m || l.size > MAX_HANDLE_TYPE_AND_FD_COUNTS;
  return {
    schemaVersion: 1,
    kind: "extHostActiveResources",
    capturedAtTimeMs: Date.now(),
    description: "Sanitized Node.js active resource and handle inventory from the extension host. Counts intentionally omit paths, hosts, commands, and other identifying details. handleTypeAndFdCounts is capped to the top entries by count from a bounded handle sample.",
    resourceInfoAvailable: Array.isArray(n),
    activeHandlesAvailable: Array.isArray(t),
    resourceTypeCounts: toSortedCountEntries(o),
    handleTypeCounts: toSortedCountEntries(i),
    handleTypeAndFdCounts: toSortedCountEntries(l, MAX_HANDLE_TYPE_AND_FD_COUNTS),
    handleTypeAndFdCountsInspectedHandles: m,
    handleTypeAndFdCountsTruncated: d,
    totalResourceInfoEntries: s.length,
    totalActiveHandles: r.length
  };
}
function collectExtHostChildProcessesSnapshot(e) {
  const a = getProcessWithActiveHandleApis();
  if (a === void 0) return;
  const n = e !== void 0 ? e.activeHandles : typeof a._getActiveHandles == "function" ? safeInvokeDiagnosticApi(() => a._getActiveHandles?.()) : void 0;
  if (!Array.isArray(n)) return;
  const t = Date.now(),
    s = n.filter(o => getHandleConstructorName(o) === "ChildProcess").map(o => toChildProcessInfo(o, t)),
    r = s.slice(0, MAX_CHILD_PROCESS_INVENTORY);
  return {
    schemaVersion: 1,
    kind: "extHostChildProcesses",
    capturedAtTimeMs: t,
    description: "Sanitized inventory of active ChildProcess handles in the extension host. Executable names, paths, commands, and arguments are intentionally omitted. childProcesses is capped; totalChildProcesses reports the full count.",
    activeHandlesAvailable: !0,
    totalChildProcesses: s.length,
    childProcesses: r
  };
}
function getProcessWithActiveHandleApis() {
  return globalThis.process;
}
function incrementCount(e, a) {
  e.set(a, (e.get(a) ?? 0) + 1);
}
function safeInvokeDiagnosticApi(e) {
  try {
    return e();
  } catch {
    return;
  }
}
function toSortedCountEntries(e, a) {
  const n = Array.from(e, ([t, s]) => ({
    name: t,
    count: s
  })).sort((t, s) => s.count - t.count || t.name.localeCompare(s.name));
  return a === void 0 ? n : n.slice(0, a);
}
function getActiveResourceTypeName(e) {
  return typeof e == "string" && e.length > 0 ? sanitizeActiveResourceTypeName(e) : "Other";
}
function toChildProcessInfo(e, a) {
  const n = e,
    t = typeof n.__cursorSpawnedAtTimeMs == "number" ? n.__cursorSpawnedAtTimeMs : void 0;
  return {
    pid: typeof n.pid == "number" ? n.pid : null,
    elapsedSinceSpawnMs: t === void 0 ? null : Math.max(0, a - t)
  };
}
function getHandleConstructorName(e) {
  if (e !== null && typeof e == "object") {
    const a = safeGetProperty(e, "constructor"),
      n = a !== null && (typeof a == "object" || typeof a == "function") ? safeGetProperty(a, "name") : void 0;
    if (typeof n == "string" && n.length > 0) return sanitizeActiveResourceTypeName(n);
  }
  return "Unknown";
}
function sanitizeActiveResourceTypeName(e) {
  return KNOWN_NODE_ACTIVE_RESOURCE_NAMES.has(e) ? e : "Other";
}
function getHandleFd(e) {
  if (e !== null && typeof e == "object") {
    const a = safeGetProperty(e, "_handle"),
      n = a !== null && typeof a == "object" ? safeGetProperty(a, "fd") : void 0;
    if (typeof n == "number") return String(n);
  }
  return "?";
}
function getProcessWithResourceCounterApis() {
  return globalThis.process;
}
function collectExtHostResourceCountersSample(e) {
  if (typeof e.cpuUsage != "function" || typeof e.memoryUsage != "function") return;
  const a = e.cpuUsage(),
    n = e.memoryUsage(),
    t = typeof e.resourceUsage == "function" ? e.resourceUsage() : void 0;
  return {
    capturedAtTimeMs: Date.now(),
    cpuUsage: {
      units: "microseconds",
      user: a.user,
      system: a.system
    },
    resourceUsage: t === void 0 ? null : {
      userCPUTime: t.userCPUTime,
      systemCPUTime: t.systemCPUTime,
      maxRSS: t.maxRSS,
      voluntaryContextSwitches: t.voluntaryContextSwitches,
      involuntaryContextSwitches: t.involuntaryContextSwitches
    },
    memoryUsage: {
      units: "bytes",
      rss: n.rss,
      heapTotal: n.heapTotal,
      heapUsed: n.heapUsed,
      external: n.external,
      arrayBuffers: n.arrayBuffers ?? 0
    }
  };
}
function safeGetProperty(e, a) {
  try {
    return Reflect.get(e, a);
  } catch {
    return;
  }
}
var ExtHostLocalizationService = class {
  constructor(e, a, n) {
    this.logService = n, this.bundleCache = new Map(), this._proxy = a.getProxy(MainContext.MainThreadLocalization), this.currentLanguage = e.environment.appLanguage, this.isDefaultLanguage = this.currentLanguage === LANGUAGE_DEFAULT;
  }
  getMessage(e, a) {
    const {
      message: n,
      args: t,
      comment: s
    } = a;
    if (this.isDefaultLanguage) return format2(n, t ?? {});
    let r = n;
    s && s.length > 0 && (r += `/${Array.isArray(s) ? s.join("") : s}`);
    const o = this.bundleCache.get(e)?.contents[r];
    return o || this.logService.warn(`Using default string since no string found in i18n bundle that has the key: ${r}`), format2(o ?? n, t ?? {});
  }
  getBundle(e) {
    return this.bundleCache.get(e)?.contents;
  }
  getBundleUri(e) {
    return this.bundleCache.get(e)?.uri;
  }
  async initializeLocalizedMessages(e) {
    if (this.isDefaultLanguage || !e.l10n && !e.isBuiltin || this.bundleCache.has(e.identifier.value)) return;
    let a;
    const n = await this.getBundleLocation(e);
    if (!n) {
      this.logService.error(`No bundle location found for extension ${e.identifier.value}`);
      return;
    }
    try {
      const t = await this._proxy.$fetchBundleContents(n),
        s = JSON.parse(t);
      a = e.isBuiltin ? s.contents?.bundle : s;
    } catch (t) {
      this.logService.error(`Failed to load translations for ${e.identifier.value} from ${n}: ${t.message}`);
      return;
    }
    a && this.bundleCache.set(e.identifier.value, {
      contents: a,
      uri: n
    });
  }
  async getBundleLocation(e) {
    if (e.isBuiltin) {
      const a = await this._proxy.$fetchBuiltInBundleUri(e.identifier.value, this.currentLanguage);
      return URI.revive(a);
    }
    return e.l10n ? URI.joinPath(e.extensionLocation, e.l10n, `bundle.l10n.${this.currentLanguage}.json`) : void 0;
  }
};
ExtHostLocalizationService = __decorate([__param(0, IExtHostInitDataService), __param(1, IExtHostRpcService), __param(2, ILogService)], ExtHostLocalizationService);
var IExtHostLocalizationService = createDecorator("IExtHostLocalizationService"),
  IExtHostManagedSockets = createDecorator("IExtHostManagedSockets"),
  ExtHostManagedSockets = class {
    constructor(e) {
      this._remoteSocketIdCounter = 0, this._factories = new Map(), this._managedRemoteSockets = new Map(), this._proxy = e.getProxy(MainContext.MainThreadManagedSockets);
    }
    setFactory(e, a) {
      this.deleteFactory(e);
      const n = new ManagedSocketFactory(e, a);
      this._factories.set(e, n), this._proxy.$registerSocketFactory(n.socketFactoryId);
    }
    deleteFactory(e) {
      for (const n of this._managedRemoteSockets.values()) if (n.factoryId === e) {
        try {
          n.actual.end();
        } catch {}
        this._managedRemoteSockets.has(n.socketId) && (this._proxy.$onDidManagedSocketEnd(n.socketId), n.dispose());
      }
      const a = this._factories.get(e);
      a && (this._factories.delete(e), this._proxy.$unregisterSocketFactory(a.socketFactoryId));
    }
    async $openRemoteSocket(e) {
      const a = this._factories.get(e);
      if (!a) throw new Error(`No socket factory with id ${e}`);
      const n = ++this._remoteSocketIdCounter,
        t = await a.makeConnection();
      if (this._factories.get(e) !== a) throw t.end(), new CancellationError();
      const s = new DisposableStore();
      return this._managedRemoteSockets.set(n, new ManagedSocket(n, e, t, s)), s.add(toDisposable(() => this._managedRemoteSockets.delete(n))), s.add(t.onDidEnd(() => {
        this._proxy.$onDidManagedSocketEnd(n), s.dispose();
      })), s.add(t.onDidClose(r => {
        const o = r ? {
          message: r.message || String(r),
          code: typeof r.code == "string" ? r.code : void 0
        } : void 0;
        this._proxy.$onDidManagedSocketClose(n, o), s.dispose();
      })), s.add(t.onDidReceiveMessage(r => this._proxy.$onDidManagedSocketHaveData(n, VSBuffer.wrap(r)))), {
        socketId: n,
        connectionOptions: t.connectionOptions
      };
    }
    $remoteSocketWrite(e, a) {
      this._managedRemoteSockets.get(e)?.actual.send(a.buffer);
    }
    $remoteSocketEnd(e) {
      const a = this._managedRemoteSockets.get(e);
      a && (a.actual.end(), a.dispose());
    }
    async $remoteSocketDrain(e) {
      await this._managedRemoteSockets.get(e)?.actual.drain?.();
    }
  };
ExtHostManagedSockets = __decorate([__param(0, IExtHostRpcService)], ExtHostManagedSockets);
var ManagedSocketFactory = class {
    constructor(e, a) {
      this.socketFactoryId = e, this.makeConnection = a;
    }
  },
  ManagedSocket = class extends Disposable {
    constructor(e, a, n, t) {
      super(), this.socketId = e, this.factoryId = a, this.actual = n, this._register(t);
    }
  };
function canCancelRemoteAuthorityResolver(e) {
  return e[e.length - 1]?.capabilities?.structuredConnectionLifecycle === !0 && e.every(({
    capabilities: n
  }) => n?.resolveAttemptCancellation === !0);
}