var qV = class {
  constructor(e, n, a, r, s, o) {
    this.configurationService = e, this.workspaceContextService = n, this.editorGroupsService = a, this.logService = r, this.pathService = s, this.uriIdentityService = o;
  }
  text(e, n, a = {}) {
    e = this.getContentPattern(e, a);
    const r = this.configurationService.getValue(),
      s = n && n.some(i => !this.configurationService.getValue({
        resource: i
      }).search.useRipgrep);
    return {
      ...this.commonQuery(n?.map(a7), a),
      type: 2,
      contentPattern: e,
      previewOptions: a.previewOptions,
      maxFileSize: a.maxFileSize,
      usePCRE2: r.search.usePCRE2 || s || !1,
      surroundingContext: a.surroundingContext,
      userDisabledExcludesAndIgnoreFiles: a.disregardExcludeSettings && a.disregardIgnoreFiles,
      useIndex: a.useIndex
    };
  }
  textFromFileList(e, n, a = {}) {
    e = this.getContentPattern(e, a);
    const r = this.configurationService.getValue(),
      s = this.commonQuery([], a),
      o = n.filter(l => PP(s, l.fsPath));
    return {
      ...this.commonQueryFromFileList(o),
      _reason: a._reason,
      type: 2,
      contentPattern: e,
      previewOptions: a.previewOptions,
      maxFileSize: a.maxFileSize,
      maxResults: a.maxResults,
      usePCRE2: r.search.usePCRE2 || !1,
      surroundingContext: a.surroundingContext,
      useIndex: a.useIndex
    };
  }
  getContentPattern(e, n) {
    const a = this.configurationService.getValue();
    e.isRegExp && (e.pattern = e.pattern.replace(/\r?\n/g, "\\n"));
    const r = {
      ...e,
      wordSeparators: a.editor.wordSeparators
    };
    return this.isCaseSensitive(e, n) && (r.isCaseSensitive = !0), this.isMultiline(e) && (r.isMultiline = !0), n.notebookSearchConfig?.includeMarkupInput && (r.notebookInfo || (r.notebookInfo = {}), r.notebookInfo.isInNotebookMarkdownInput = n.notebookSearchConfig.includeMarkupInput), n.notebookSearchConfig?.includeMarkupPreview && (r.notebookInfo || (r.notebookInfo = {}), r.notebookInfo.isInNotebookMarkdownPreview = n.notebookSearchConfig.includeMarkupPreview), n.notebookSearchConfig?.includeCodeInput && (r.notebookInfo || (r.notebookInfo = {}), r.notebookInfo.isInNotebookCellInput = n.notebookSearchConfig.includeCodeInput), n.notebookSearchConfig?.includeOutput && (r.notebookInfo || (r.notebookInfo = {}), r.notebookInfo.isInNotebookCellOutput = n.notebookSearchConfig.includeOutput), r;
  }
  file(e, n = {}) {
    return {
      ...this.commonQuery(e, n),
      type: 1,
      filePattern: n.filePattern ? n.filePattern.trim() : n.filePattern,
      exists: n.exists,
      sortByScore: n.sortByScore,
      cacheKey: n.cacheKey,
      shouldGlobMatchFilePattern: n.shouldGlobSearch,
      maxDepth: n.maxDepth
    };
  }
  handleIncludeExclude(e, n) {
    if (!e) return {};
    if (Array.isArray(e)) {
      if (e = e.filter(a => a.length > 0).map(t1), !e.length) return {};
    } else e = t1(e);
    return n ? this.parseSearchPaths(e) : {
      pattern: RD(...(Array.isArray(e) ? e : [e]))
    };
  }
  commonQuery(e = [], n = {}) {
    let a = Array.isArray(n.excludePattern) ? n.excludePattern.map(d => d.pattern).flat() : n.excludePattern;
    a = a?.length === 1 ? a[0] : a;
    const r = this.handleIncludeExclude(n.includePattern, n.expandPatterns),
      s = this.handleIncludeExclude(a, n.expandPatterns),
      o = e.length > 1,
      i = (r.searchPaths && r.searchPaths.length ? r.searchPaths.map(d => this.getFolderQueryForSearchPath(d, n, s)) : e.map(d => this.getFolderQueryForRoot(d, n, s, o))).filter(d => !!d),
      l = {
        _reason: n._reason,
        folderQueries: i,
        usingSearchPaths: !!(r.searchPaths && r.searchPaths.length),
        extraFileResources: n.extraFileResources,
        excludePattern: s.pattern,
        includePattern: r.pattern,
        onlyOpenEditors: n.onlyOpenEditors,
        maxResults: n.maxResults,
        onlyFileScheme: n.onlyFileScheme
      };
    if (n.onlyOpenEditors) {
      const d = ka(this.editorGroupsService.groups.flatMap(_ => _.editors.map(g => g.resource)));
      this.logService.trace("QueryBuilder#commonQuery - openEditor URIs", JSON.stringify(d));
      const u = d.filter(_ => PP(l, _.fsPath)),
        p = this.commonQueryFromFileList(u);
      return this.logService.trace("QueryBuilder#commonQuery - openEditor Query", JSON.stringify(p)), {
        ...l,
        ...p
      };
    }
    const m = n.extraFileResources && n.extraFileResources.filter(d => PP(l, d.fsPath));
    return l.extraFileResources = m && m.length ? m : void 0, l;
  }
  commonQueryFromFileList(e) {
    const n = [],
      a = new Ua(),
      r = {};
    let s = !1;
    return e.forEach(o => {
      if (o.scheme === ue.walkThrough) return;
      if (cfe(o)) {
        const l = this.workspaceContextService.getWorkspaceFolder(o)?.uri ?? this.uriIdentityService.extUri.dirname(o);
        let m = a.get(l);
        m || (s = !0, m = {
          folder: l,
          includePattern: {}
        }, n.push(m), a.set(l, m));
        const d = Ul(l.fsPath, o.fsPath);
        Oc(m.includePattern)[d.replace(/\\/g, "/")] = !0;
      } else o.fsPath && (s = !0, r[o.fsPath] = !0);
    }), {
      folderQueries: n,
      includePattern: r,
      usingSearchPaths: !0,
      excludePattern: s ? void 0 : {
        "**/*": !0
      }
    };
  }
  isCaseSensitive(e, n) {
    if (n.isSmartCase) {
      if (e.isRegExp) {
        if (YB(e.pattern, !0)) return !0;
      } else if (YB(e.pattern)) return !0;
    }
    return !!e.isCaseSensitive;
  }
  isMultiline(e) {
    return e.isMultiline || e.isRegExp && SV(e.pattern) || e.pattern.indexOf(`
`) >= 0 ? !0 : !!e.isMultiline;
  }
  parseSearchPaths(e) {
    const n = u => Sr(u) || /^\.\.?([\/\\]|$)/.test(u),
      r = (Array.isArray(e) ? e : sxe(e)).map(u => {
        const p = this.pathService.resolvedUserHome;
        return p ? dGe(u, p.scheme === ue.file ? p.fsPath : p.path) : u;
      }),
      s = OA(r, u => n(u) ? "searchPaths" : "exprSegments"),
      o = (s.exprSegments || []).map(u => Ri(u, "/")).map(u => Ri(u, "\\")).map(u => (u[0] === "." && (u = "*" + u), oxe(u))),
      i = {},
      l = this.expandSearchPathPatterns(s.searchPaths || []);
    l && l.length && (i.searchPaths = l);
    const m = o.flat(),
      d = RD(...m);
    return d && (i.pattern = d), i;
  }
  getExcludesForFolder(e, n) {
    return n.disregardExcludeSettings ? void 0 : WMe(e, !n.disregardSearchExcludeSettings);
  }
  expandSearchPathPatterns(e) {
    if (!e || !e.length) return [];
    const n = e.flatMap(r => {
        let {
          pathPortion: s,
          globPortion: o
        } = rxe(r);
        return o && (o = SD(o)), this.expandOneSearchPath(s).flatMap(l => this.resolveOneSearchPathPattern(l, o));
      }),
      a = new Map();
    return n.forEach(r => {
      const s = r.searchPath.toString(),
        o = a.get(s);
      o ? r.pattern && (o.pattern = o.pattern || {}, o.pattern[r.pattern] = !0) : a.set(s, {
        searchPath: r.searchPath,
        pattern: r.pattern ? RD(r.pattern) : void 0
      });
    }), Array.from(a.values());
  }
  expandOneSearchPath(e) {
    if (Sr(e)) {
      const n = this.workspaceContextService.getWorkspace().folders;
      return n[0] && n[0].uri.scheme !== ue.file ? [{
        searchPath: n[0].uri.with({
          path: e
        })
      }] : [{
        searchPath: A.file(ho(e))
      }];
    }
    if (this.workspaceContextService.getWorkbenchState() === 2) {
      const n = this.workspaceContextService.getWorkspace().folders[0].uri;
      if (e = t1(e), e.startsWith("../") || e === "..") {
        const r = ln.resolve(n.path, e);
        return [{
          searchPath: n.with({
            path: r
          })
        }];
      }
      const a = SD(e);
      return [{
        searchPath: n,
        pattern: a
      }];
    } else {
      if (e === "./" || e === ".\\") return [];
      {
        const n = e.replace(/^\.[\/\\]/, ""),
          r = this.workspaceContextService.getWorkspace().folders.map(s => {
            const o = n.match(new RegExp(`^${Ei(s.name)}(?:/(.*)|$)`));
            return o ? {
              match: o,
              folder: s
            } : null;
          }).filter(Ol);
        if (r.length) return r.map(s => {
          const o = s.match[1];
          return {
            searchPath: s.folder.uri,
            pattern: o && SD(o)
          };
        });
        {
          const s = e.match(/\.[\/\\](.+)[\/\\]?/),
            o = s ? s[1] : e,
            i = h(13002, null, o);
          throw new Error(i);
        }
      }
    }
  }
  resolveOneSearchPathPattern(e, n) {
    const a = e.pattern && n ? `${e.pattern}/${n}` : e.pattern || n,
      r = [{
        searchPath: e.searchPath,
        pattern: a
      }];
    return a && !a.endsWith("**") && r.push({
      searchPath: e.searchPath,
      pattern: a + "/**"
    }), r;
  }
  getFolderQueryForSearchPath(e, n, a) {
    const r = this.getFolderQueryForRoot(a7(e.searchPath), n, a, !1);
    return r ? {
      ...r,
      includePattern: e.pattern
    } : null;
  }
  getFolderQueryForRoot(e, n, a, r) {
    let s;
    const o = A.isUri(e) ? e : e.uri;
    let i = n.excludePattern?.map(_ => {
      const g = n.excludePattern && txe(_) ? _.uri : void 0;
      return !g || !(A.isUri(e) && this.uriIdentityService.extUri.isEqual(e, g)) ? g : void 0;
    });
    if (i?.length || (i = [void 0]), a.searchPaths) {
      const _ = a.searchPaths.filter(g => TF(g.searchPath, o))[0];
      if (_ && !_.pattern) return null;
      _ && (s = _.pattern);
    }
    const l = this.configurationService.getValue({
        resource: o
      }),
      d = {
        ...(this.getExcludesForFolder(l, n) || {}),
        ...(s || {})
      },
      u = A.isUri(e) ? fo(e) : e.name,
      p = i.map(_ => Object.keys(d).length > 0 ? {
        folder: _,
        pattern: d
      } : void 0).filter(_ => _);
    return {
      folder: o,
      folderName: r ? u : void 0,
      excludePattern: p,
      fileEncoding: l.files && l.files.encoding,
      disregardIgnoreFiles: typeof n.disregardIgnoreFiles == "boolean" ? n.disregardIgnoreFiles : !l.search.useIgnoreFiles,
      disregardGlobalIgnoreFiles: typeof n.disregardGlobalIgnoreFiles == "boolean" ? n.disregardGlobalIgnoreFiles : !l.search.useGlobalIgnoreFiles,
      disregardParentIgnoreFiles: typeof n.disregardParentIgnoreFiles == "boolean" ? n.disregardParentIgnoreFiles : !l.search.useParentIgnoreFiles,
      ignoreSymlinks: typeof n.ignoreSymlinks == "boolean" ? n.ignoreSymlinks : !l.search.followSymlinks
    };
  }
};
qV = J([L(0, Fo), L(1, gR), L(2, GAe), L(3, en), L(4, axe), L(5, IV)], qV);
function rxe(e) {
  const n = e.match(/[\*\{\}\(\)\[\]\?]/);
  if (n) {
    const a = n.index,
      r = e.substr(0, a).match(/[/|\\][^/\\]*$/);
    if (r) {
      let s = e.substr(0, r.index);
      return s.match(/[/\\]/) || (s += "/"), {
        pathPortion: s,
        globPortion: e.substr((r.index || 0) + 1)
      };
    }
  }
  return {
    pathPortion: e
  };
}
function RD(...e) {
  return e.length ? e.reduce((n, a) => (n[a] = !0, n), Object.create(null)) : void 0;
}
function sxe(e) {
  return i_(e, ",").map(n => n.trim()).filter(n => !!n.length);
}
function oxe(e) {
  return [`**/${e}/**`, `**/${e}`].map(a => a.replace(/\*\*\/\*\*/g, "**"));
}
function t1(e) {
  return e.replace(/\\/g, "/");
}
function SD(e) {
  return t1(e).replace(/^\.\//, "").replace(/\/+$/g, "");
}
var ixe = 7e3;
function lxe(e, n) {
  const a = n.activationEvents;
  if (!a) return Promise.resolve(void 0);
  const r = [],
    s = [];
  for (const u of a) if (/^workspaceContains:/.test(u)) {
    const p = u.substr(18);
    p.indexOf("*") >= 0 || p.indexOf("?") >= 0 || e.forceUsingSearch ? s.push(p) : r.push(p);
  }
  if (r.length === 0 && s.length === 0) return Promise.resolve(void 0);
  const {
      promise: o,
      resolve: i
    } = Dh(),
    l = u => i({
      activationEvent: u
    }),
    m = Promise.all(r.map(u => mxe(e, u, l))).then(() => {}),
    d = cxe(e, n.identifier, s, l);
  return Promise.all([m, d]).then(() => {
    i(void 0);
  }), o;
}
async function mxe(e, n, a) {
  for (const r of e.folders) if (await e.exists(ea(A.revive(r), n))) {
    a(`workspaceContains:${n}`);
    return;
  }
}
async function cxe(e, n, a, r) {
  if (a.length === 0) return Promise.resolve(void 0);
  const s = new on(),
    o = e.checkExists(e.folders, a, s.token),
    i = setTimeout(async () => {
      s.cancel(), e.logService.info(`Not activating extension '${n.value}': Timed out while searching for 'workspaceContains' pattern ${a.join(",")}`);
    }, ixe);
  let l = !1;
  try {
    l = await o;
  } catch (m) {
    qt(m) || On(m);
  }
  s.dispose(), clearTimeout(i), l && r(`workspaceContains:${a.join(",")}`);
}
T();
var HV = class {
    constructor(e) {
      this._onDidChangePassword = new w(), this.onDidChangePassword = this._onDidChangePassword.event, this._proxy = e.getProxy(Te.MainThreadSecretState);
    }
    async $onDidChangePassword(e) {
      this._onDidChangePassword.fire(e);
    }
    get(e, n) {
      return this._proxy.$getPassword(e, n);
    }
    store(e, n, a) {
      return this._proxy.$setPassword(e, n, a);
    }
    delete(e, n) {
      return this._proxy.$deletePassword(e, n);
    }
    keys(e) {
      return this._proxy.$getKeys(e);
    }
  },
  yD = _e("IExtHostSecretState");
T();
var VV = class {
  constructor(e, n) {
    this.disposables = new ke(), this._id = Dn.toKey(e.identifier), this.#e = n, this.onDidChange = De.map(De.filter(this.#e.onDidChangePassword, a => a.extensionId === this._id), a => ({
      key: a.key
    }), this.disposables);
  }
  #e;
  dispose() {
    this.disposables.dispose();
  }
  get(e) {
    return this.#e.get(this._id, e);
  }
  store(e, n) {
    return this.#e.store(this._id, e, n);
  }
  delete(e) {
    return this.#e.delete(this._id, e);
  }
  keys() {
    return this.#e.keys(this._id) || [];
  }
};
T(), T();
var dxe = 10,
  WV = 64,
  uxe = 64,
  pxe = 1024,
  _xe = new Set(["Blob", "ChildProcess", "Cipher", "CloseReq", "Decipher", "FileHandle", "FSReqCallback", "FSReqWrap", "FSEventWrap", "GetAddrInfoReqWrap", "GetNameInfoReqWrap", "Hash", "Hmac", "Immediate", "KeyObject", "MessagePort", "Pipe", "PipeWrap", "Process", "QueryReqWrap", "Server", "ShutdownWrap", "SignalWrap", "Sign", "Socket", "StatWatcher", "TCP", "TCPServerWrap", "TCPSocketWrap", "TCPWrap", "Timeout", "Timer", "TimerWrap", "TLSWrap", "TTYWrap", "UDP", "UDPWrap", "Verify", "Worker", "WriteWrap"]);
function Txe() {
  const e = fxe();
  if (e === void 0) return;
  const n = Exe(e);
  if (n !== void 0) return {
    schemaVersion: 1,
    kind: "extHostResourceCounters",
    capturedAtTimeMs: n.capturedAtTimeMs,
    historySize: dxe,
    description: "Extension host process CPU, resource, and memory counters. CPU times are cumulative process counters in microseconds; memory values are bytes except resourceUsage.maxRSS, which follows Node.js process.resourceUsage().",
    samples: [n]
  };
}
function gxe() {
  const e = CD();
  if (e !== void 0) return {
    activeHandles: typeof e._getActiveHandles == "function" ? r1(() => e._getActiveHandles?.()) : void 0
  };
}
function KV(e) {
  const n = CD();
  if (n === void 0) return;
  const a = typeof n.getActiveResourcesInfo == "function" ? r1(() => n.getActiveResourcesInfo?.()) : void 0,
    r = e !== void 0 ? e.activeHandles : typeof n._getActiveHandles == "function" ? r1(() => n._getActiveHandles?.()) : void 0,
    s = Array.isArray(a) ? a : [],
    o = Array.isArray(r) ? r : [],
    i = new Map();
  for (const p of s) ID(i, kxe(p));
  const l = new Map(),
    m = new Map();
  let d = 0;
  for (const p of o) {
    const _ = zV(p);
    ID(l, _), d < pxe && (ID(m, `${_}:${hxe(p)}`), d++);
  }
  const u = o.length > d || m.size > WV;
  return {
    schemaVersion: 1,
    kind: "extHostActiveResources",
    capturedAtTimeMs: Date.now(),
    description: "Sanitized Node.js active resource and handle inventory from the extension host. Counts intentionally omit paths, hosts, commands, and other identifying details. handleTypeAndFdCounts is capped to the top entries by count from a bounded handle sample.",
    resourceInfoAvailable: Array.isArray(a),
    activeHandlesAvailable: Array.isArray(r),
    resourceTypeCounts: AD(i),
    handleTypeCounts: AD(l),
    handleTypeAndFdCounts: AD(m, WV),
    handleTypeAndFdCountsInspectedHandles: d,
    handleTypeAndFdCountsTruncated: u,
    totalResourceInfoEntries: s.length,
    totalActiveHandles: o.length
  };
}
function $V(e) {
  const n = CD();
  if (n === void 0) return;
  const a = e !== void 0 ? e.activeHandles : typeof n._getActiveHandles == "function" ? r1(() => n._getActiveHandles?.()) : void 0;
  if (!Array.isArray(a)) return;
  const r = Date.now(),
    s = a.filter(i => zV(i) === "ChildProcess").map(i => vxe(i, r)),
    o = s.slice(0, uxe);
  return {
    schemaVersion: 1,
    kind: "extHostChildProcesses",
    capturedAtTimeMs: r,
    description: "Sanitized inventory of active ChildProcess handles in the extension host. Executable names, paths, commands, and arguments are intentionally omitted. childProcesses is capped; totalChildProcesses reports the full count.",
    activeHandlesAvailable: !0,
    totalChildProcesses: s.length,
    childProcesses: o
  };
}
function CD() {
  return globalThis.process;
}
function ID(e, n) {
  e.set(n, (e.get(n) ?? 0) + 1);
}
function r1(e) {
  try {
    return e();
  } catch {
    return;
  }
}
function AD(e, n) {
  const a = Array.from(e, ([r, s]) => ({
    name: r,
    count: s
  })).sort((r, s) => s.count - r.count || r.name.localeCompare(s.name));
  return n === void 0 ? a : a.slice(0, n);
}
function kxe(e) {
  return typeof e == "string" && e.length > 0 ? YV(e) : "Other";
}
function vxe(e, n) {
  const a = e,
    r = typeof a.__cursorSpawnedAtTimeMs == "number" ? a.__cursorSpawnedAtTimeMs : void 0;
  return {
    pid: typeof a.pid == "number" ? a.pid : null,
    elapsedSinceSpawnMs: r === void 0 ? null : Math.max(0, n - r)
  };
}
function zV(e) {
  if (e !== null && typeof e == "object") {
    const n = s1(e, "constructor"),
      a = n !== null && (typeof n == "object" || typeof n == "function") ? s1(n, "name") : void 0;
    if (typeof a == "string" && a.length > 0) return YV(a);
  }
  return "Unknown";
}
function YV(e) {
  return _xe.has(e) ? e : "Other";
}
function hxe(e) {
  if (e !== null && typeof e == "object") {
    const n = s1(e, "_handle"),
      a = n !== null && typeof n == "object" ? s1(n, "fd") : void 0;
    if (typeof a == "number") return String(a);
  }
  return "?";
}
function fxe() {
  return globalThis.process;
}
function Exe(e) {
  if (typeof e.cpuUsage != "function" || typeof e.memoryUsage != "function") return;
  const n = e.cpuUsage(),
    a = e.memoryUsage(),
    r = typeof e.resourceUsage == "function" ? e.resourceUsage() : void 0;
  return {
    capturedAtTimeMs: Date.now(),
    cpuUsage: {
      units: "microseconds",
      user: n.user,
      system: n.system
    },
    resourceUsage: r === void 0 ? null : {
      userCPUTime: r.userCPUTime,
      systemCPUTime: r.systemCPUTime,
      maxRSS: r.maxRSS,
      voluntaryContextSwitches: r.voluntaryContextSwitches,
      involuntaryContextSwitches: r.involuntaryContextSwitches
    },
    memoryUsage: {
      units: "bytes",
      rss: a.rss,
      heapTotal: a.heapTotal,
      heapUsed: a.heapUsed,
      external: a.external,
      arrayBuffers: a.arrayBuffers ?? 0
    }
  };
}
function s1(e, n) {
  try {
    return Reflect.get(e, n);
  } catch {
    return;
  }
}
T();
var ND = class {
  constructor(e, n, a) {
    this.logService = a, this.bundleCache = new Map(), this._proxy = n.getProxy(Te.MainThreadLocalization), this.currentLanguage = e.environment.appLanguage, this.isDefaultLanguage = this.currentLanguage === gi;
  }
  getMessage(e, n) {
    const {
      message: a,
      args: r,
      comment: s
    } = n;
    if (this.isDefaultLanguage) return xB(a, r ?? {});
    let o = a;
    s && s.length > 0 && (o += `/${Array.isArray(s) ? s.join("") : s}`);
    const i = this.bundleCache.get(e)?.contents[o];
    return i || this.logService.warn(`Using default string since no string found in i18n bundle that has the key: ${o}`), xB(i ?? a, r ?? {});
  }
  getBundle(e) {
    return this.bundleCache.get(e)?.contents;
  }
  getBundleUri(e) {
    return this.bundleCache.get(e)?.uri;
  }
  async initializeLocalizedMessages(e) {
    if (this.isDefaultLanguage || !e.l10n && !e.isBuiltin || this.bundleCache.has(e.identifier.value)) return;
    let n;
    const a = await this.getBundleLocation(e);
    if (!a) {
      this.logService.error(`No bundle location found for extension ${e.identifier.value}`);
      return;
    }
    try {
      const r = await this._proxy.$fetchBundleContents(a),
        s = JSON.parse(r);
      n = e.isBuiltin ? s.contents?.bundle : s;
    } catch (r) {
      this.logService.error(`Failed to load translations for ${e.identifier.value} from ${a}: ${r.message}`);
      return;
    }
    n && this.bundleCache.set(e.identifier.value, {
      contents: n,
      uri: a
    });
  }
  async getBundleLocation(e) {
    if (e.isBuiltin) {
      const n = await this._proxy.$fetchBuiltInBundleUri(e.identifier.value, this.currentLanguage);
      return A.revive(n);
    }
    return e.l10n ? A.joinPath(e.extensionLocation, e.l10n, `bundle.l10n.${this.currentLanguage}.json`) : void 0;
  }
};
ND = J([L(0, Ea), L(1, ze), L(2, en)], ND);
var MD = _e("IExtHostLocalizationService");
T();
var OD = _e("IExtHostManagedSockets"),
  PD = class {
    constructor(e) {
      this._remoteSocketIdCounter = 0, this._factories = new Map(), this._managedRemoteSockets = new Map(), this._proxy = e.getProxy(Te.MainThreadManagedSockets);
    }
    setFactory(e, n) {
      this.deleteFactory(e);
      const a = new Rxe(e, n);
      this._factories.set(e, a), this._proxy.$registerSocketFactory(a.socketFactoryId);
    }
    deleteFactory(e) {
      for (const a of this._managedRemoteSockets.values()) if (a.factoryId === e) {
        try {
          a.actual.end();
        } catch {}
        this._managedRemoteSockets.has(a.socketId) && (this._proxy.$onDidManagedSocketEnd(a.socketId), a.dispose());
      }
      const n = this._factories.get(e);
      n && (this._factories.delete(e), this._proxy.$unregisterSocketFactory(n.socketFactoryId));
    }
    async $openRemoteSocket(e) {
      const n = this._factories.get(e);
      if (!n) throw new Error(`No socket factory with id ${e}`);
      const a = ++this._remoteSocketIdCounter,
        r = await n.makeConnection();
      if (this._factories.get(e) !== n) throw r.end(), new Fa();
      const s = new ke();
      return this._managedRemoteSockets.set(a, new Sxe(a, e, r, s)), s.add(de(() => this._managedRemoteSockets.delete(a))), s.add(r.onDidEnd(() => {
        this._proxy.$onDidManagedSocketEnd(a), s.dispose();
      })), s.add(r.onDidClose(o => {
        const i = o ? {
          message: o.message || String(o),
          code: typeof o.code == "string" ? o.code : void 0
        } : void 0;
        this._proxy.$onDidManagedSocketClose(a, i), s.dispose();
      })), s.add(r.onDidReceiveMessage(o => this._proxy.$onDidManagedSocketHaveData(a, $.wrap(o)))), {
        socketId: a,
        connectionOptions: r.connectionOptions
      };
    }
    $remoteSocketWrite(e, n) {
      this._managedRemoteSockets.get(e)?.actual.send(n.buffer);
    }
    $remoteSocketEnd(e) {
      const n = this._managedRemoteSockets.get(e);
      n && (n.actual.end(), n.dispose());
    }
    async $remoteSocketDrain(e) {
      await this._managedRemoteSockets.get(e)?.actual.drain?.();
    }
  };
PD = J([L(0, ze)], PD);
var Rxe = class {
    constructor(e, n) {
      this.socketFactoryId = e, this.makeConnection = n;
    }
  },
  Sxe = class extends pe {
    constructor(e, n, a, r) {
      super(), this.socketId = e, this.factoryId = n, this.actual = a, this._register(r);
    }
  };
function yxe(e) {
  return e[e.length - 1]?.capabilities?.structuredConnectionLifecycle === !0 && e.every(({
    capabilities: a
  }) => a?.resolveAttemptCancellation === !0);
}