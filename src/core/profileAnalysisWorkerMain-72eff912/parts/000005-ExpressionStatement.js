(e => {
  e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
})(Schemas || (Schemas = {}));
var connectionTokenQueryName = "tkn",
  RemoteAuthoritiesImpl = class {
    constructor() {
      this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
    }
    setPreferredWebSchema(e) {
      this._preferredWebSchema = e;
    }
    setDelegate(e) {
      this._delegate = e;
    }
    setServerRootPath(e, t) {
      this._serverRootPath = posix.join(t ?? "/", getServerProductSegment(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return posix.join(this._serverRootPath, Schemas.vscodeRemoteResource);
    }
    set(e, t, s) {
      this._hosts[e] = t, this._ports[e] = s;
    }
    setConnectionToken(e, t) {
      this._connectionTokens[e] = t;
    }
    getPreferredWebSchema() {
      return this._preferredWebSchema;
    }
    rewrite(e) {
      if (this._delegate) try {
        return this._delegate(e);
      } catch (a) {
        return onUnexpectedError(a), e;
      }
      const t = e.authority;
      let s = this._hosts[t];
      s && s.indexOf(":") !== -1 && s.indexOf("[") === -1 && (s = `[${s}]`);
      const r = this._ports[t],
        i = this._connectionTokens[t];
      let n = `path=${encodeURIComponent(e.path)}`;
      return typeof i == "string" && (n += `&${connectionTokenQueryName}=${encodeURIComponent(i)}`), URI.from({
        scheme: isWeb ? this._preferredWebSchema : Schemas.vscodeRemoteResource,
        authority: `${s}:${r}`,
        path: this._remoteResourcesPath,
        query: n
      });
    }
  },
  RemoteAuthorities = new RemoteAuthoritiesImpl();
function getServerProductSegment(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var VSCODE_AUTHORITY = "vscode-app",
  _FileAccessImpl = class j {
    asBrowserUri(t) {
      const s = this.toUri(t);
      return this.uriToBrowserUri(s);
    }
    uriToBrowserUri(t) {
      return t.scheme === Schemas.vscodeRemote ? RemoteAuthorities.rewrite(t) : t.scheme === Schemas.file && (isNative || webWorkerOrigin === `${Schemas.vscodeFileResource}://${j.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: Schemas.vscodeFileResource,
        authority: t.authority || j.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const s = this.toUri(t);
      return this.uriToFileUri(s);
    }
    uriToFileUri(t) {
      return t.scheme === Schemas.vscodeFileResource ? t.with({
        scheme: Schemas.file,
        authority: t.authority !== j.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (URI.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const s = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(s)) return URI.joinPath(URI.parse(s, !0), t);
        const r = join(s, t);
        return URI.file(r);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
_FileAccessImpl.FALLBACK_AUTHORITY = VSCODE_AUTHORITY;
var FileAccessImpl = _FileAccessImpl,
  FileAccess = new FileAccessImpl(),
  CacheControlheaders = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  DocumentPolicyheaders = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  COI;
(e => {
  const t = new Map([["1", {
    "Cross-Origin-Opener-Policy": "same-origin"
  }], ["2", {
    "Cross-Origin-Embedder-Policy": "require-corp"
  }], ["3", {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp"
  }]]);
  e.CoopAndCoep = Object.freeze(t.get("3"));
  const s = "vscode-coi";
  function r(n) {
    let a;
    typeof n == "string" ? a = new URL(n).searchParams : n instanceof URL ? a = n.searchParams : URI.isUri(n) && (a = new URL(n.toString(!0)).searchParams);
    const o = a?.get(s);
    if (o) return t.get(o);
  }
  e.getHeadersFromQuery = r;
  function i(n, a, o) {
    if (!globalThis.crossOriginIsolated) return;
    const l = a && o ? "3" : o ? "2" : "1";
    n instanceof URLSearchParams ? n.set(s, l) : n[s] = l;
  }
  e.addSearchParam = i;
})(COI || (COI = {}));
var indexOfTable = new Lazy(() => new Uint8Array(256)),
  MAX_POOLED_ENCODE_SCRATCH_BYTES = 512 * 1024,
  _schemePattern = /^\w[\w\d+.-]*$/,
  _singleSlashStart = /^\//,
  _doubleSlashStart = /^\/\//;
function _validateUri(e, t) {
  if (!e.scheme && t) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
  if (e.scheme && !_schemePattern.test(e.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (e.path) {
    if (e.authority) {
      if (!_singleSlashStart.test(e.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (_doubleSlashStart.test(e.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function _schemeFix(e, t) {
  return !e && !t ? "file" : e;
}
function _referenceResolution(e, t) {
  switch (e) {
    case "https":
    case "http":
    case "file":
      t ? t[0] !== _slash && (t = _slash + t) : t = _slash;
      break;
  }
  return t;
}
var _empty = "",
  _slash = "/",
  _regexp = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  URI = class H {
    static isUri(t) {
      return t instanceof H ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
    }
    constructor(t, s, r, i, n, a = !1) {
      typeof t == "object" ? (this.scheme = t.scheme || _empty, this.authority = t.authority || _empty, this.path = t.path || _empty, this.query = t.query || _empty, this.fragment = t.fragment || _empty) : (this.scheme = _schemeFix(t, a), this.authority = s || _empty, this.path = _referenceResolution(this.scheme, r || _empty), this.query = i || _empty, this.fragment = n || _empty, _validateUri(this, a));
    }
    get fsPath() {
      return uriToFsPath(this, !1);
    }
    with(t) {
      if (!t) return this;
      let {
        scheme: s,
        authority: r,
        path: i,
        query: n,
        fragment: a
      } = t;
      return s === void 0 ? s = this.scheme : s === null && (s = _empty), r === void 0 ? r = this.authority : r === null && (r = _empty), i === void 0 ? i = this.path : i === null && (i = _empty), n === void 0 ? n = this.query : n === null && (n = _empty), a === void 0 ? a = this.fragment : a === null && (a = _empty), s === this.scheme && r === this.authority && i === this.path && n === this.query && a === this.fragment ? this : new Uri(s, r, i, n, a);
    }
    static parse(t, s = !1) {
      const r = _regexp.exec(t);
      return r ? new Uri(r[2] || _empty, percentDecode(r[4] || _empty), percentDecode(r[5] || _empty), percentDecode(r[7] || _empty), percentDecode(r[9] || _empty), s) : new Uri(_empty, _empty, _empty, _empty, _empty);
    }
    static file(t) {
      let s = _empty;
      if (isWindows && (t = t.replace(/\\/g, _slash)), t[0] === _slash && t[1] === _slash) {
        const r = t.indexOf(_slash, 2);
        r === -1 ? (s = t.substring(2), t = _slash) : (s = t.substring(2, r), t = t.substring(r) || _slash);
      }
      return new Uri("file", s, t, _empty, _empty);
    }
    static from(t, s) {
      return new Uri(t.scheme, t.authority, t.path, t.query, t.fragment, s);
    }
    static joinPath(t, ...s) {
      if (!t.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
      let r;
      return isWindows && t.scheme === "file" ? r = H.file(win32.join(uriToFsPath(t, !0), ...s)).path : r = posix.join(t.path, ...s), t.with({
        path: r
      });
    }
    toString(t = !1) {
      return _asFormatted(this, t);
    }
    toJSON() {
      return this;
    }
    static revive(t) {
      if (t) {
        if (t instanceof H) return t;
        {
          const s = new Uri(t);
          return s._formatted = t.external ?? null, s._fsPath = t._sep === _pathSepMarker ? t.fsPath ?? null : null, s;
        }
      } else return t;
    }
    [Symbol.for("debug.description")]() {
      return `URI(${this.toString()})`;
    }
  },
  _pathSepMarker = isWindows ? 1 : void 0,
  Uri = class extends URI {
    constructor() {
      super(...arguments), this._formatted = null, this._fsPath = null;
    }
    get fsPath() {
      return this._fsPath || (this._fsPath = uriToFsPath(this, !1)), this._fsPath;
    }
    toString(e = !1) {
      return e ? _asFormatted(this, !0) : (this._formatted || (this._formatted = _asFormatted(this, !1)), this._formatted);
    }
    toJSON() {
      const e = {
        $mid: 1
      };
      return this._fsPath && (e.fsPath = this._fsPath, e._sep = _pathSepMarker), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
    }
  },
  encodeTable = {
    58: "%3A",
    47: "%2F",
    63: "%3F",
    35: "%23",
    91: "%5B",
    93: "%5D",
    64: "%40",
    33: "%21",
    36: "%24",
    38: "%26",
    39: "%27",
    40: "%28",
    41: "%29",
    42: "%2A",
    43: "%2B",
    44: "%2C",
    59: "%3B",
    61: "%3D",
    32: "%20"
  };
function encodeURIComponentFast(e, t, s) {
  let r,
    i = -1;
  for (let n = 0; n < e.length; n++) {
    const a = e.charCodeAt(n);
    if (a >= 97 && a <= 122 || a >= 65 && a <= 90 || a >= 48 && a <= 57 || a === 45 || a === 46 || a === 95 || a === 126 || t && a === 47 || s && a === 91 || s && a === 93 || s && a === 58) i !== -1 && (r += encodeURIComponent(e.substring(i, n)), i = -1), r !== void 0 && (r += e.charAt(n));else {
      r === void 0 && (r = e.substr(0, n));
      const o = encodeTable[a];
      o !== void 0 ? (i !== -1 && (r += encodeURIComponent(e.substring(i, n)), i = -1), r += o) : i === -1 && (i = n);
    }
  }
  return i !== -1 && (r += encodeURIComponent(e.substring(i))), r !== void 0 ? r : e;
}
function encodeURIComponentMinimal(e) {
  let t;
  for (let s = 0; s < e.length; s++) {
    const r = e.charCodeAt(s);
    r === 35 || r === 63 ? (t === void 0 && (t = e.substr(0, s)), t += encodeTable[r]) : t !== void 0 && (t += e[s]);
  }
  return t !== void 0 ? t : e;
}
function uriToFsPath(e, t) {
  let s;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? s = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? s = e.path.substr(1) : s = e.path[1].toLowerCase() + e.path.substr(2) : s = e.path, isWindows && (s = s.replace(/\//g, "\\")), s;
}
function _asFormatted(e, t) {
  const s = t ? encodeURIComponentMinimal : encodeURIComponentFast;
  let r = "",
    {
      scheme: i,
      authority: n,
      path: a,
      query: o,
      fragment: l
    } = e;
  if (i && (r += i, r += ":"), (n || i === "file") && (r += _slash, r += _slash), n) {
    let h = n.indexOf("@");
    if (h !== -1) {
      const u = n.substr(0, h);
      n = n.substr(h + 1), h = u.lastIndexOf(":"), h === -1 ? r += s(u, !1, !1) : (r += s(u.substr(0, h), !1, !1), r += ":", r += s(u.substr(h + 1), !1, !0)), r += "@";
    }
    n = n.toLowerCase(), h = n.lastIndexOf(":"), h === -1 ? r += s(n, !1, !0) : (r += s(n.substr(0, h), !1, !0), r += n.substr(h));
  }
  if (a) {
    if (a.length >= 3 && a.charCodeAt(0) === 47 && a.charCodeAt(2) === 58) {
      const h = a.charCodeAt(1);
      h >= 65 && h <= 90 && (a = `/${String.fromCharCode(h + 32)}:${a.substr(3)}`);
    } else if (a.length >= 2 && a.charCodeAt(1) === 58) {
      const h = a.charCodeAt(0);
      h >= 65 && h <= 90 && (a = `${String.fromCharCode(h + 32)}:${a.substr(2)}`);
    }
    r += s(a, !0, !1);
  }
  return o && (r += "?", r += s(o, !1, !1)), l && (r += "#", r += t ? l : encodeURIComponentFast(l, !1, !1)), r;
}
function decodeURIComponentGraceful(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + decodeURIComponentGraceful(e.substr(3)) : e;
  }
}
var _rEncodedAsHex = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function percentDecode(e) {
  return e.match(_rEncodedAsHex) ? e.replace(_rEncodedAsHex, t => decodeURIComponentGraceful(t)) : e;
}
var _util;
(e => {
  e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
  function t(s) {
    return s[e.DI_DEPENDENCIES] || [];
  }
  e.getServiceDependencies = t;
})(_util || (_util = {}));
var IInstantiationService = createDecorator("instantiationService");
function storeServiceDependency(e, t, s) {
  t[_util.DI_TARGET] === t ? t[_util.DI_DEPENDENCIES].push({
    id: e,
    index: s
  }) : (t[_util.DI_DEPENDENCIES] = [{
    id: e,
    index: s
  }], t[_util.DI_TARGET] = t);
}
function createDecorator(e) {
  if (_util.serviceIds.has(e)) return _util.serviceIds.get(e);
  const t = function (s, r, i) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    storeServiceDependency(t, s, i);
  };
  return t.toString = () => e, _util.serviceIds.set(e, t), t;
}
var IV8InspectProfilingService = createDecorator("IV8InspectProfilingService"),
  Utils;
(e => {
  function t(i) {
    return !!(i.samples && i.timeDeltas);
  }
  e.isValidProfile = t;
  function s(i, n = "noAbsolutePaths") {
    for (const a of i.nodes) a.callFrame && a.callFrame.url && (isAbsolute(a.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(a.callFrame.url)) && (a.callFrame.url = join(n, basename(a.callFrame.url)));
    return i;
  }
  e.rewriteAbsolutePaths = s;
  function r(i, n = "noAbsolutePaths") {
    const a = o => {
      o.callFrame.url && (isAbsolute(o.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(o.callFrame.url)) && (o.callFrame.url = join(n, basename(o.callFrame.url)));
      for (const l of o.children) a(l);
    };
    return a(i.head), i;
  }
  e.rewriteAbsolutePathsInHeapProfile = r;
})(Utils || (Utils = {}));
var computeAggregateTime = (e, t) => {
    const s = t[e];
    if (s.aggregateTime) return s.aggregateTime;
    let r = s.selfTime;
    for (const i of s.children) r += computeAggregateTime(i, t);
    return s.aggregateTime = r;
  },
  ensureSourceLocations = e => {
    let t = 0;
    const s = new Map(),
      r = i => {
        const n = [i.functionName, i.url, i.scriptId, i.lineNumber, i.columnNumber].join(":"),
          a = s.get(n);
        if (a) return a.id;
        const o = t++;
        return s.set(n, {
          id: o,
          callFrame: i,
          location: {
            lineNumber: i.lineNumber + 1,
            columnNumber: i.columnNumber + 1
          }
        }), o;
      };
    for (const i of e.nodes) i.locationId = r(i.callFrame), i.positionTicks = i.positionTicks?.map(n => ({
      ...n,
      startLocationId: r({
        ...i.callFrame,
        lineNumber: n.line - 1,
        columnNumber: 0
      }),
      endLocationId: r({
        ...i.callFrame,
        lineNumber: n.line,
        columnNumber: 0
      })
    }));
    return [...s.values()].sort((i, n) => i.id - n.id).map(i => ({
      locations: [i.location],
      callFrame: i.callFrame
    }));
  },
  buildModel = e => {
    if (!e.timeDeltas || !e.samples) return {
      nodes: [],
      locations: [],
      samples: e.samples || [],
      timeDeltas: e.timeDeltas || [],
      duration: e.endTime - e.startTime
    };
    const {
        samples: t,
        timeDeltas: s
      } = e,
      i = ensureSourceLocations(e).map((u, c) => {
        const p = u.locations[0];
        return {
          id: c,
          selfTime: 0,
          aggregateTime: 0,
          ticks: 0,
          callFrame: u.callFrame,
          src: p
        };
      }),
      n = new Map(),
      a = u => {
        let c = n.get(u);
        return c === void 0 && (c = n.size, n.set(u, c)), c;
      },
      o = new Array(e.nodes.length);
    for (let u = 0; u < e.nodes.length; u++) {
      const c = e.nodes[u],
        p = a(c.id);
      o[p] = {
        id: p,
        selfTime: 0,
        aggregateTime: 0,
        locationId: c.locationId,
        children: c.children?.map(a) || []
      };
      for (const A of c.positionTicks || []) A.startLocationId && (i[A.startLocationId].ticks += A.ticks);
    }
    for (const u of o) for (const c of u.children) o[c].parent = u.id;
    const l = e.endTime - e.startTime;
    let h = l - s[0];
    for (let u = 0; u < s.length - 1; u++) {
      const c = s[u + 1];
      o[a(t[u])].selfTime += c, h -= c;
    }
    o.length && (o[a(t[s.length - 1])].selfTime += h, s.push(h));
    for (let u = 0; u < o.length; u++) {
      const c = o[u],
        p = i[c.locationId];
      p.aggregateTime += computeAggregateTime(u, o), p.selfTime += c.selfTime;
    }
    return {
      nodes: o,
      locations: i,
      samples: t.map(a),
      timeDeltas: s,
      duration: l
    };
  },
  BottomUpNode = class i1 {
    constructor(t, s) {
      this.location = t, this.parent = s, this.children = {}, this.aggregateTime = 0, this.selfTime = 0, this.ticks = 0, this.childrenSize = 0;
    }
    static root() {
      return new i1({
        id: -1,
        selfTime: 0,
        aggregateTime: 0,
        ticks: 0,
        callFrame: {
          functionName: "(root)",
          lineNumber: -1,
          columnNumber: -1,
          scriptId: "0",
          url: ""
        }
      });
    }
    get id() {
      return this.location.id;
    }
    get callFrame() {
      return this.location.callFrame;
    }
    get src() {
      return this.location.src;
    }
    addNode(t) {
      this.selfTime += t.selfTime, this.aggregateTime += t.aggregateTime;
    }
  },
  processNode = (e, t, s, r = t) => {
    let i = e.children[t.locationId];
    i || (i = new BottomUpNode(s.locations[t.locationId], e), e.childrenSize++, e.children[t.locationId] = i), i.addNode(r), t.parent && processNode(i, s.nodes[t.parent], s, r);
  };
function create() {
  return new ProfileAnalysisWorker();
}
var ProfileAnalysisWorker = class {
  $analyseBottomUp(e) {
    if (!Utils.isValidProfile(e)) return {
      kind: 1,
      samples: []
    };
    const t = buildModel(e),
      s = bottomUp(t, 5).filter(r => !r.isSpecial);
    return s.length === 0 || s[0].percentage < 10 ? {
      kind: 1,
      samples: []
    } : {
      kind: 2,
      samples: s
    };
  }
  $analyseByUrlCategory(e, t) {
    const s = TernarySearchTree.forUris();
    s.fill(t);
    const r = buildModel(e),
      i = new Map();
    for (const a of r.nodes) {
      const o = r.locations[a.locationId];
      let l;
      try {
        l = s.findSubstr(URI.parse(o.callFrame.url));
      } catch {}
      l || (l = printCallFrameShort(o.callFrame));
      const u = (i.get(l) ?? 0) + a.selfTime;
      i.set(l, u);
    }
    const n = [];
    for (const [a, o] of i) n.push([a, o]);
    return n;
  }
};
function isSpecial(e) {
  return e.functionName.startsWith("(") && e.functionName.endsWith(")");
}
function printCallFrameShort(e) {
  let t = e.functionName || "(anonymous)";
  return e.url && (t += "#", t += basename(e.url), e.lineNumber >= 0 && (t += ":", t += e.lineNumber + 1), e.columnNumber >= 0 && (t += ":", t += e.columnNumber + 1)), t;
}
function printCallFrameStackLike(e) {
  let t = e.functionName || "(anonymous)";
  return e.url && (t += " (", t += e.url, e.lineNumber >= 0 && (t += ":", t += e.lineNumber + 1), e.columnNumber >= 0 && (t += ":", t += e.columnNumber + 1), t += ")"), t;
}
function getHeaviestLocationIds(e, t) {
  const s = {};
  for (const i of e.nodes) s[i.locationId] = (s[i.locationId] || 0) + i.selfTime;
  const r = Object.entries(s).sort(([, i], [, n]) => n - i).slice(0, t).map(([i]) => Number(i));
  return new Set(r);
}
function bottomUp(e, t) {
  const s = BottomUpNode.root(),
    r = getHeaviestLocationIds(e, t);
  for (const a of e.nodes) r.has(a.locationId) && (processNode(s, a, e), s.addNode(a));
  const i = Object.values(s.children).sort((a, o) => o.selfTime - a.selfTime).slice(0, t),
    n = [];
  for (const a of i) {
    const o = {
        selfTime: Math.round(a.selfTime / 1e3),
        totalTime: Math.round(a.aggregateTime / 1e3),
        location: printCallFrameShort(a.callFrame),
        absLocation: printCallFrameStackLike(a.callFrame),
        url: a.callFrame.url,
        caller: [],
        percentage: Math.round(a.selfTime / (e.duration / 100)),
        isSpecial: isSpecial(a.callFrame)
      },
      l = [a];
    for (; l.length;) {
      const h = l.pop();
      let u;
      for (const c of Object.values(h.children)) (!u || u.selfTime < c.selfTime) && (u = c);
      if (u) {
        const c = Math.round(u.selfTime / (h.selfTime / 100));
        o.caller.push({
          percentage: c,
          location: printCallFrameShort(u.callFrame),
          absLocation: printCallFrameStackLike(u.callFrame)
        }), l.push(u);
      }
    }
    n.push(o);
  }
  return n;
}
var DEFAULT_CHANNEL = "default",
  INITIALIZE = "$initialize",
  RequestMessage = class {
    constructor(e, t, s, r, i) {
      this.vsWorker = e, this.req = t, this.channel = s, this.method = r, this.args = i, this.type = 0;
    }
  },
  ReplyMessage = class {
    constructor(e, t, s, r) {
      this.vsWorker = e, this.seq = t, this.res = s, this.err = r, this.type = 1;
    }
  },
  SubscribeEventMessage = class {
    constructor(e, t, s, r, i) {
      this.vsWorker = e, this.req = t, this.channel = s, this.eventName = r, this.arg = i, this.type = 2;
    }
  },
  EventMessage = class {
    constructor(e, t, s) {
      this.vsWorker = e, this.req = t, this.event = s, this.type = 3;
    }
  },
  UnsubscribeEventMessage = class {
    constructor(e, t) {
      this.vsWorker = e, this.req = t, this.type = 4;
    }
  },
  WebWorkerProtocol = class {
    constructor(e) {
      this._workerId = -1, this._handler = e, this._lastSentReq = 0, this._pendingReplies = Object.create(null), this._pendingEmitters = new Map(), this._pendingEvents = new Map();
    }
    setWorkerId(e) {
      this._workerId = e;
    }
    sendMessage(e, t, s) {
      const r = String(++this._lastSentReq);
      return new Promise((i, n) => {
        this._pendingReplies[r] = {
          resolve: i,
          reject: n
        }, this._send(new RequestMessage(this._workerId, r, e, t, s));
      });
    }
    listen(e, t, s) {
      let r = null;
      const i = new Emitter({
        onWillAddFirstListener: () => {
          r = String(++this._lastSentReq), this._pendingEmitters.set(r, i), this._send(new SubscribeEventMessage(this._workerId, r, e, t, s));
        },
        onDidRemoveLastListener: () => {
          this._pendingEmitters.delete(r), this._send(new UnsubscribeEventMessage(this._workerId, r)), r = null;
        }
      });
      return i.event;
    }
    handleMessage(e) {
      !e || !e.vsWorker || this._workerId !== -1 && e.vsWorker !== this._workerId || this._handleMessage(e);
    }
    createProxyToRemoteChannel(e, t) {
      const s = {
        get: (r, i) => (typeof i == "string" && !r[i] && (propertyIsDynamicEvent(i) ? r[i] = n => this.listen(e, i, n) : propertyIsEvent(i) ? r[i] = this.listen(e, i, void 0) : i.charCodeAt(0) === 36 && (r[i] = async (...n) => (await t?.(), this.sendMessage(e, i, n)))), r[i])
      };
      return new Proxy(Object.create(null), s);
    }
    _handleMessage(e) {
      switch (e.type) {
        case 1:
          return this._handleReplyMessage(e);
        case 0:
          return this._handleRequestMessage(e);
        case 2:
          return this._handleSubscribeEventMessage(e);
        case 3:
          return this._handleEventMessage(e);
        case 4:
          return this._handleUnsubscribeEventMessage(e);
      }
    }
    _handleReplyMessage(e) {
      if (!this._pendingReplies[e.seq]) {
        console.warn("Got reply to unknown seq");
        return;
      }
      const t = this._pendingReplies[e.seq];
      if (delete this._pendingReplies[e.seq], e.err) {
        let s = e.err;
        e.err.$isError && (s = new Error(), s.name = e.err.name, s.message = e.err.message, s.stack = e.err.stack), t.reject(s);
        return;
      }
      t.resolve(e.res);
    }
    _handleRequestMessage(e) {
      const t = e.req;
      this._handler.handleMessage(e.channel, e.method, e.args).then(r => {
        this._send(new ReplyMessage(this._workerId, t, r, void 0));
      }, r => {
        r.detail instanceof Error && (r.detail = transformErrorForSerialization(r.detail)), this._send(new ReplyMessage(this._workerId, t, void 0, transformErrorForSerialization(r)));
      });
    }
    _handleSubscribeEventMessage(e) {
      const t = e.req,
        s = this._handler.handleEvent(e.channel, e.eventName, e.arg)(r => {
          this._send(new EventMessage(this._workerId, t, r));
        });
      this._pendingEvents.set(t, s);
    }
    _handleEventMessage(e) {
      if (!this._pendingEmitters.has(e.req)) {
        console.warn("Got event for unknown req");
        return;
      }
      this._pendingEmitters.get(e.req).fire(e.event);
    }
    _handleUnsubscribeEventMessage(e) {
      if (!this._pendingEvents.has(e.req)) {
        console.warn("Got unsubscribe for unknown req");
        return;
      }
      this._pendingEvents.get(e.req).dispose(), this._pendingEvents.delete(e.req);
    }
    _send(e) {
      const t = [];
      if (e.type === 0) for (let s = 0; s < e.args.length; s++) {
        const r = e.args[s];
        (r instanceof ArrayBuffer || typeof MessagePort < "u" && r instanceof MessagePort) && t.push(r);
      } else e.type === 1 && e.res instanceof ArrayBuffer && t.push(e.res);
      this._handler.sendMessage(e, t);
    }
  };
function propertyIsEvent(e) {
  return e[0] === "o" && e[1] === "n" && isUpperAsciiLetter(e.charCodeAt(2));
}
function propertyIsDynamicEvent(e) {
  return /^onDynamic/.test(e) && isUpperAsciiLetter(e.charCodeAt(9));
}
var WebWorkerServer = class {
    constructor(e, t) {
      this._localChannels = new Map(), this._remoteChannels = new Map(), this._protocol = new WebWorkerProtocol({
        sendMessage: (s, r) => {
          e(s, r);
        },
        handleMessage: (s, r, i) => this._handleMessage(s, r, i),
        handleEvent: (s, r, i) => this._handleEvent(s, r, i)
      }), this.requestHandler = t(this);
    }
    onmessage(e) {
      this._protocol.handleMessage(e);
    }
    _handleMessage(e, t, s) {
      if (e === DEFAULT_CHANNEL && t === INITIALIZE) return this.initialize(s[0]);
      const r = e === DEFAULT_CHANNEL ? this.requestHandler : this._localChannels.get(e);
      if (!r) return Promise.reject(new Error(`Missing channel ${e} on worker thread`));
      if (typeof r[t] != "function") return Promise.reject(new Error(`Missing method ${t} on worker thread channel ${e}`));
      try {
        return Promise.resolve(r[t].apply(r, s));
      } catch (i) {
        return Promise.reject(i);
      }
    }
    _handleEvent(e, t, s) {
      const r = e === DEFAULT_CHANNEL ? this.requestHandler : this._localChannels.get(e);
      if (!r) throw new Error(`Missing channel ${e} on worker thread`);
      if (propertyIsDynamicEvent(t)) {
        const i = r[t].call(r, s);
        if (typeof i != "function") throw new Error(`Missing dynamic event ${t} on request handler.`);
        return i;
      }
      if (propertyIsEvent(t)) {
        const i = r[t];
        if (typeof i != "function") throw new Error(`Missing event ${t} on request handler.`);
        return i;
      }
      throw new Error(`Malformed event name ${t}`);
    }
    setChannel(e, t) {
      this._localChannels.set(e, t);
    }
    getChannel(e) {
      if (!this._remoteChannels.has(e)) {
        const t = this._protocol.createProxyToRemoteChannel(e);
        this._remoteChannels.set(e, t);
      }
      return this._remoteChannels.get(e);
    }
    async initialize(e) {
      this._protocol.setWorkerId(e);
    }
  },
  initialized = !1;
function initialize(e) {
  if (initialized) throw new Error("WebWorker already initialized!");
  initialized = !0;
  const t = new WebWorkerServer((s, r) => globalThis.postMessage(s, r), s => e(s));
  return globalThis.onmessage = s => {
    t.onmessage(s.data);
  }, t;
}
function bootstrapWebWorker(e) {
  globalThis.onmessage = t => {
    initialized || initialize(e);
  };
}
bootstrapWebWorker(create);