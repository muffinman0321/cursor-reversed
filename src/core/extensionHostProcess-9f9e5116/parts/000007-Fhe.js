function Fhe(e, n, a) {
  e[a] = n;
}
function qhe(e) {
  return Ahe(e, n => $.concat(n));
}
function Hhe(e) {
  return Mhe(e, n => $.concat(n));
}
function Vhe(e) {
  return Ohe(e, {
    data: n => typeof n == "string" ? $.fromString(n) : $.wrap(n)
  }, n => $.concat(n));
}
function Ah(e) {
  let n = 0,
    a = 0,
    r = 0;
  const s = new Uint8Array(Math.floor(e.length / 4 * 3)),
    o = l => {
      switch (a) {
        case 3:
          s[r++] = n | l, a = 0;
          break;
        case 2:
          s[r++] = n | l >>> 2, n = l << 6, a = 3;
          break;
        case 1:
          s[r++] = n | l >>> 4, n = l << 4, a = 2;
          break;
        default:
          n = l << 2, a = 1;
      }
    };
  for (let l = 0; l < e.length; l++) {
    const m = e.charCodeAt(l);
    if (m >= 65 && m <= 90) o(m - 65);else if (m >= 97 && m <= 122) o(m - 97 + 26);else if (m >= 48 && m <= 57) o(m - 48 + 52);else if (m === 43 || m === 45) o(62);else if (m === 47 || m === 95) o(63);else {
      if (m === 61) break;
      throw new SyntaxError(`Unexpected base64 character ${e[l]}`);
    }
  }
  const i = r;
  for (; a > 0;) o(0);
  return $.wrap(s).slice(0, i);
}
var Whe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  Khe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function Ap({
  buffer: e
}, n = !0, a = !1) {
  const r = e.toBase64;
  if (typeof r == "function") return r.call(e, {
    alphabet: a ? "base64url" : "base64",
    omitPadding: !n
  });
  const s = a ? Khe : Whe;
  let o = "";
  const i = e.byteLength % 3;
  let l = 0;
  for (; l < e.byteLength - i; l += 3) {
    const m = e[l + 0],
      d = e[l + 1],
      u = e[l + 2];
    o += s[m >>> 2], o += s[(m << 4 | d >>> 4) & 63], o += s[(d << 2 | u >>> 6) & 63], o += s[u & 63];
  }
  if (i === 1) {
    const m = e[l + 0];
    o += s[m >>> 2], o += s[m << 4 & 63], n && (o += "==");
  } else if (i === 2) {
    const m = e[l + 0],
      d = e[l + 1];
    o += s[m >>> 2], o += s[(m << 4 | d >>> 4) & 63], o += s[d << 2 & 63], n && (o += "=");
  }
  return o;
}
var $he = /^\w[\w\d+.-]*$/,
  zhe = /^\//,
  Yhe = /^\/\//;
function jhe(e, n) {
  if (!e.scheme && n) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
  if (e.scheme && !$he.test(e.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (e.path) {
    if (e.authority) {
      if (!zhe.test(e.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (Yhe.test(e.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function Xhe(e, n) {
  return !e && !n ? "file" : e;
}
function Jhe(e, n) {
  switch (e) {
    case "https":
    case "http":
    case "file":
      n ? n[0] !== Xr && (n = Xr + n) : n = Xr;
      break;
  }
  return n;
}
var jn = "",
  Xr = "/",
  Qhe = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  A = class BI {
    static isUri(n) {
      return n instanceof BI ? !0 : n ? typeof n.authority == "string" && typeof n.fragment == "string" && typeof n.path == "string" && typeof n.query == "string" && typeof n.scheme == "string" && typeof n.fsPath == "string" && typeof n.with == "function" && typeof n.toString == "function" : !1;
    }
    constructor(n, a, r, s, o, i = !1) {
      typeof n == "object" ? (this.scheme = n.scheme || jn, this.authority = n.authority || jn, this.path = n.path || jn, this.query = n.query || jn, this.fragment = n.fragment || jn) : (this.scheme = Xhe(n, i), this.authority = a || jn, this.path = Jhe(this.scheme, r || jn), this.query = s || jn, this.fragment = o || jn, jhe(this, i));
    }
    get fsPath() {
      return Nh(this, !1);
    }
    with(n) {
      if (!n) return this;
      let {
        scheme: a,
        authority: r,
        path: s,
        query: o,
        fragment: i
      } = n;
      return a === void 0 ? a = this.scheme : a === null && (a = jn), r === void 0 ? r = this.authority : r === null && (r = jn), s === void 0 ? s = this.path : s === null && (s = jn), o === void 0 ? o = this.query : o === null && (o = jn), i === void 0 ? i = this.fragment : i === null && (i = jn), a === this.scheme && r === this.authority && s === this.path && o === this.query && i === this.fragment ? this : new Lc(a, r, s, o, i);
    }
    static parse(n, a = !1) {
      const r = Qhe.exec(n);
      return r ? new Lc(r[2] || jn, Mh(r[4] || jn), Mh(r[5] || jn), Mh(r[7] || jn), Mh(r[9] || jn), a) : new Lc(jn, jn, jn, jn, jn);
    }
    static file(n) {
      let a = jn;
      if (_n && (n = n.replace(/\\/g, Xr)), n[0] === Xr && n[1] === Xr) {
        const r = n.indexOf(Xr, 2);
        r === -1 ? (a = n.substring(2), n = Xr) : (a = n.substring(2, r), n = n.substring(r) || Xr);
      }
      return new Lc("file", a, n, jn, jn);
    }
    static from(n, a) {
      return new Lc(n.scheme, n.authority, n.path, n.query, n.fragment, a);
    }
    static joinPath(n, ...a) {
      if (!n.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
      let r;
      return _n && n.scheme === "file" ? r = BI.file(fa.join(Nh(n, !0), ...a)).path : r = ln.join(n.path, ...a), n.with({
        path: r
      });
    }
    toString(n = !1) {
      return sN(this, n);
    }
    toJSON() {
      return this;
    }
    static revive(n) {
      if (n) {
        if (n instanceof BI) return n;
        {
          const a = new Lc(n);
          return a._formatted = n.external ?? null, a._fsPath = n._sep === iF ? n.fsPath ?? null : null, a;
        }
      } else return n;
    }
    [Symbol.for("debug.description")]() {
      return `URI(${this.toString()})`;
    }
  };
function Zhe(e) {
  return !e || typeof e != "object" ? !1 : typeof e.scheme == "string" && (typeof e.authority == "string" || typeof e.authority > "u") && (typeof e.path == "string" || typeof e.path > "u") && (typeof e.query == "string" || typeof e.query > "u") && (typeof e.fragment == "string" || typeof e.fragment > "u");
}
var iF = _n ? 1 : void 0,
  Lc = class extends A {
    constructor() {
      super(...arguments), this._formatted = null, this._fsPath = null;
    }
    get fsPath() {
      return this._fsPath || (this._fsPath = Nh(this, !1)), this._fsPath;
    }
    toString(e = !1) {
      return e ? sN(this, !0) : (this._formatted || (this._formatted = sN(this, !1)), this._formatted);
    }
    toJSON() {
      const e = {
        $mid: 1
      };
      return this._fsPath && (e.fsPath = this._fsPath, e._sep = iF), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
    }
  },
  lF = {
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
function mF(e, n, a) {
  let r,
    s = -1;
  for (let o = 0; o < e.length; o++) {
    const i = e.charCodeAt(o);
    if (i >= 97 && i <= 122 || i >= 65 && i <= 90 || i >= 48 && i <= 57 || i === 45 || i === 46 || i === 95 || i === 126 || n && i === 47 || a && i === 91 || a && i === 93 || a && i === 58) s !== -1 && (r += encodeURIComponent(e.substring(s, o)), s = -1), r !== void 0 && (r += e.charAt(o));else {
      r === void 0 && (r = e.substr(0, o));
      const l = lF[i];
      l !== void 0 ? (s !== -1 && (r += encodeURIComponent(e.substring(s, o)), s = -1), r += l) : s === -1 && (s = o);
    }
  }
  return s !== -1 && (r += encodeURIComponent(e.substring(s))), r !== void 0 ? r : e;
}
function efe(e) {
  let n;
  for (let a = 0; a < e.length; a++) {
    const r = e.charCodeAt(a);
    r === 35 || r === 63 ? (n === void 0 && (n = e.substr(0, a)), n += lF[r]) : n !== void 0 && (n += e[a]);
  }
  return n !== void 0 ? n : e;
}
function Nh(e, n) {
  let a;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? a = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? n ? a = e.path.substr(1) : a = e.path[1].toLowerCase() + e.path.substr(2) : a = e.path, _n && (a = a.replace(/\//g, "\\")), a;
}
function sN(e, n) {
  const a = n ? efe : mF;
  let r = "",
    {
      scheme: s,
      authority: o,
      path: i,
      query: l,
      fragment: m
    } = e;
  if (s && (r += s, r += ":"), (o || s === "file") && (r += Xr, r += Xr), o) {
    let d = o.indexOf("@");
    if (d !== -1) {
      const u = o.substr(0, d);
      o = o.substr(d + 1), d = u.lastIndexOf(":"), d === -1 ? r += a(u, !1, !1) : (r += a(u.substr(0, d), !1, !1), r += ":", r += a(u.substr(d + 1), !1, !0)), r += "@";
    }
    o = o.toLowerCase(), d = o.lastIndexOf(":"), d === -1 ? r += a(o, !1, !0) : (r += a(o.substr(0, d), !1, !0), r += o.substr(d));
  }
  if (i) {
    if (i.length >= 3 && i.charCodeAt(0) === 47 && i.charCodeAt(2) === 58) {
      const d = i.charCodeAt(1);
      d >= 65 && d <= 90 && (i = `/${String.fromCharCode(d + 32)}:${i.substr(3)}`);
    } else if (i.length >= 2 && i.charCodeAt(1) === 58) {
      const d = i.charCodeAt(0);
      d >= 65 && d <= 90 && (i = `${String.fromCharCode(d + 32)}:${i.substr(2)}`);
    }
    r += a(i, !0, !1);
  }
  return l && (r += "?", r += a(l, !1, !1)), m && (r += "#", r += n ? m : mF(m, !1, !1)), r;
}
function cF(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + cF(e.substr(3)) : e;
  }
}
var dF = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function Mh(e) {
  return e.match(dF) ? e.replace(dF, n => cF(n)) : e;
}
var ue;
(e => {
  e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
})(ue || (ue = {}));
function oN(e, n) {
  return A.isUri(e) ? yr(e.scheme, n) : XA(e, n + ":");
}
function nfe(e, ...n) {
  return n.some(a => oN(e, a));
}
var afe = "tkn",
  tfe = class {
    constructor() {
      this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
    }
    setPreferredWebSchema(e) {
      this._preferredWebSchema = e;
    }
    setDelegate(e) {
      this._delegate = e;
    }
    setServerRootPath(e, n) {
      this._serverRootPath = ln.join(n ?? "/", rfe(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return ln.join(this._serverRootPath, ue.vscodeRemoteResource);
    }
    set(e, n, a) {
      this._hosts[e] = n, this._ports[e] = a;
    }
    setConnectionToken(e, n) {
      this._connectionTokens[e] = n;
    }
    getPreferredWebSchema() {
      return this._preferredWebSchema;
    }
    rewrite(e) {
      if (this._delegate) try {
        return this._delegate(e);
      } catch (i) {
        return On(i), e;
      }
      const n = e.authority;
      let a = this._hosts[n];
      a && a.indexOf(":") !== -1 && a.indexOf("[") === -1 && (a = `[${a}]`);
      const r = this._ports[n],
        s = this._connectionTokens[n];
      let o = `path=${encodeURIComponent(e.path)}`;
      return typeof s == "string" && (o += `&${afe}=${encodeURIComponent(s)}`), A.from({
        scheme: ch ? this._preferredWebSchema : ue.vscodeRemoteResource,
        authority: `${a}:${r}`,
        path: this._remoteResourcesPath,
        query: o
      });
    }
  },
  Oh = new tfe();
function rfe(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var sfe = "vs/../../node_modules",
  ofe = "vs/../../node_modules.asar",
  uF = "vscode-app",
  pF = class FI {
    asBrowserUri(n) {
      const a = this.toUri(n);
      return this.uriToBrowserUri(a);
    }
    uriToBrowserUri(n) {
      return n.scheme === ue.vscodeRemote ? Oh.rewrite(n) : n.scheme === ue.file && (q3 || _ke === `${ue.vscodeFileResource}://${FI.FALLBACK_AUTHORITY}`) ? n.with({
        scheme: ue.vscodeFileResource,
        authority: n.authority || FI.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : n;
    }
    asFileUri(n) {
      const a = this.toUri(n);
      return this.uriToFileUri(a);
    }
    uriToFileUri(n) {
      return n.scheme === ue.vscodeFileResource ? n.with({
        scheme: ue.file,
        authority: n.authority !== FI.FALLBACK_AUTHORITY ? n.authority : null,
        query: null,
        fragment: null
      }) : n;
    }
    toUri(n) {
      if (A.isUri(n)) return n;
      if (globalThis._VSCODE_FILE_ROOT) {
        const a = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(a)) return A.joinPath(A.parse(a, !0), n);
        const r = dn(a, n);
        return A.file(r);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
pF.FALLBACK_AUTHORITY = uF;
var ife = pF,
  Ph = new ife(),
  UTt = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  wTt = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  _F;
(e => {
  const n = new Map([["1", {
    "Cross-Origin-Opener-Policy": "same-origin"
  }], ["2", {
    "Cross-Origin-Embedder-Policy": "require-corp"
  }], ["3", {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp"
  }]]);
  e.CoopAndCoep = Object.freeze(n.get("3"));
  const a = "vscode-coi";
  function r(o) {
    let i;
    typeof o == "string" ? i = new URL(o).searchParams : o instanceof URL ? i = o.searchParams : A.isUri(o) && (i = new URL(o.toString(!0)).searchParams);
    const l = i?.get(a);
    if (l) return n.get(l);
  }
  e.getHeadersFromQuery = r;
  function s(o, i, l) {
    if (!globalThis.crossOriginIsolated) return;
    const m = i && l ? "3" : l ? "2" : "1";
    o instanceof URLSearchParams ? o.set(a, m) : o[a] = m;
  }
  e.addSearchParam = s;
})(_F || (_F = {}));
function Jr(e) {
  return Nh(e, !0);
}
var Gc = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, n, a = !1) {
      return e === n ? 0 : wl(this.getComparisonKey(e, a), this.getComparisonKey(n, a));
    }
    isEqual(e, n, a = !1) {
      return e === n ? !0 : !e || !n ? !1 : this.getComparisonKey(e, a) === this.getComparisonKey(n, a);
    }
    getComparisonKey(e, n = !1) {
      return e.with({
        path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
        fragment: n ? null : void 0
      }).toString();
    }
    ignorePathCasing(e) {
      return this._ignorePathCasing(e);
    }
    isEqualOrParent(e, n, a = !1) {
      if (e.scheme === n.scheme) {
        if (e.scheme === ue.file) return jr(Jr(e), Jr(n), this._ignorePathCasing(e)) && e.query === n.query && (a || e.fragment === n.fragment);
        if (kF(e.authority, n.authority)) return jr(e.path, n.path, this._ignorePathCasing(e), "/") && e.query === n.query && (a || e.fragment === n.fragment);
      }
      return !1;
    }
    joinPath(e, ...n) {
      return A.joinPath(e, ...n);
    }
    basenameOrAuthority(e) {
      return fo(e) || e.authority;
    }
    basename(e) {
      return ln.basename(e.path);
    }
    extname(e) {
      return ln.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let n;
      return e.scheme === ue.file ? n = A.file(Et(Jr(e))).path : (n = ln.dirname(e.path), e.authority && n.length && n.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), n = "/")), e.with({
        path: n
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let n;
      return e.scheme === ue.file ? n = A.file(ho(Jr(e))).path : n = ln.normalize(e.path), e.with({
        path: n
      });
    }
    relativePath(e, n) {
      if (e.scheme !== n.scheme || !kF(e.authority, n.authority)) return;
      if (e.scheme === ue.file) {
        const s = Ul(Jr(e), Jr(n));
        return _n ? QB(s) : s;
      }
      let a = e.path || "/";
      const r = n.path || "/";
      if (this._ignorePathCasing(e)) {
        let s = 0;
        for (const o = Math.min(a.length, r.length); s < o && !(a.charCodeAt(s) !== r.charCodeAt(s) && a.charAt(s).toLowerCase() !== r.charAt(s).toLowerCase()); s++);
        a = r.substr(0, s) + a.substr(s);
      }
      return ln.relative(a, r);
    }
    resolvePath(e, n) {
      if (e.scheme === ue.file) {
        const a = A.file(Vve(Jr(e), n));
        return e.with({
          authority: a.authority,
          path: a.path
        });
      }
      return n = The(n), e.with({
        path: ln.resolve(e.path, n)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, n) {
      return e === n || e !== void 0 && n !== void 0 && yr(e, n);
    }
    hasTrailingPathSeparator(e, n = Yn) {
      if (e.scheme === ue.file) {
        const a = Jr(e);
        return a.length > ZA(a).length && a[a.length - 1] === n;
      } else {
        const a = e.path;
        return a.length > 1 && a.charCodeAt(a.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, n = Yn) {
      return vF(e, n) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, n = Yn) {
      let a = !1;
      if (e.scheme === ue.file) {
        const r = Jr(e);
        a = r !== void 0 && r.length === ZA(r).length && r[r.length - 1] === n;
      } else {
        n = "/";
        const r = e.path;
        a = r.length === 1 && r.charCodeAt(r.length - 1) === 47;
      }
      return !a && !vF(e, n) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  vn = new Gc(() => !1),
  iN = new Gc(e => e.scheme === ue.file ? !oa : !0),
  lfe = new Gc(e => !0),
  TF = vn.isEqual.bind(vn),
  LTt = vn.isEqualOrParent.bind(vn),
  GTt = vn.getComparisonKey.bind(vn),
  lN = vn.basenameOrAuthority.bind(vn),
  fo = vn.basename.bind(vn),
  mfe = vn.extname.bind(vn),
  bh = vn.dirname.bind(vn),
  ea = vn.joinPath.bind(vn),
  xTt = vn.normalizePath.bind(vn),
  gF = vn.relativePath.bind(vn),
  BTt = vn.resolvePath.bind(vn),
  cfe = vn.isAbsolutePath.bind(vn),
  kF = vn.isEqualAuthority.bind(vn),
  vF = vn.hasTrailingPathSeparator.bind(vn),
  FTt = vn.removeTrailingPathSeparator.bind(vn),
  qTt = vn.addTrailingPathSeparator.bind(vn),
  hF;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function n(a) {
    const r = new Map();
    a.path.substring(a.path.indexOf(";") + 1, a.path.lastIndexOf(";")).split(";").forEach(i => {
      const [l, m] = i.split(":");
      l && m && r.set(l, m);
    });
    const o = a.path.substring(0, a.path.indexOf(";"));
    return o && r.set(e.META_DATA_MIME, o), r;
  }
  e.parseMetaData = n;
})(hF || (hF = {})), T();
var dfe = Symbol("MicrotaskDelay");
function Eo(e) {
  return !!e && typeof e.then == "function";
}
function Ro(e) {
  const n = new on(),
    a = e(n.token);
  let r = !1;
  const s = new Promise((o, i) => {
    const l = n.token.onCancellationRequested(() => {
      r = !0, l.dispose(), i(new Fa());
    });
    Promise.resolve(a).then(m => {
      l.dispose(), n.dispose(), r ? FA(m) && m.dispose() : o(m);
    }, m => {
      l.dispose(), n.dispose(), i(m);
    });
  });
  return new class {
    cancel() {
      n.cancel(), n.dispose();
    }
    then(o, i) {
      return s.then(o, i);
    }
    catch(o) {
      return this.then(void 0, o);
    }
    finally(o) {
      return s.finally(o);
    }
  }();
}
function ufe(e, n, a) {
  return new Promise((r, s) => {
    const o = n.onCancellationRequested(() => {
      o.dispose(), r(a);
    });
    e.then(r, s).finally(() => o.dispose());
  });
}
function fF(e, n) {
  return new Promise((a, r) => {
    const s = n.onCancellationRequested(() => {
      s.dispose(), r(new Fa());
    });
    e.then(a, r).finally(() => s.dispose());
  });
}
function pfe(e, n, a) {
  let r;
  const s = setTimeout(() => {
    r?.(void 0), a?.();
  }, n);
  return Promise.race([e.finally(() => clearTimeout(s)), new Promise(o => r = o)]);
}
function at(e) {
  return new Promise((n, a) => {
    const r = e();
    Eo(r) ? r.then(n, a) : n(r);
  });
}
function Dh() {
  let e, n;
  return {
    promise: new Promise((r, s) => {
      e = r, n = s;
    }),
    resolve: e,
    reject: n
  };
}
var _fe = class {
    constructor() {
      this.isDisposed = !1, this.activePromise = null, this.queuedPromise = null, this.queuedPromiseFactory = null;
    }
    queue(e) {
      if (this.isDisposed) return Promise.reject(new Error("Throttler is disposed"));
      if (this.activePromise) {
        if (this.queuedPromiseFactory = e, !this.queuedPromise) {
          const n = () => {
            if (this.queuedPromise = null, this.isDisposed) return;
            const a = this.queue(this.queuedPromiseFactory);
            return this.queuedPromiseFactory = null, a;
          };
          this.queuedPromise = new Promise(a => {
            this.activePromise.then(n, n).then(a);
          });
        }
        return new Promise((n, a) => {
          this.queuedPromise.then(n, a);
        });
      }
      return this.activePromise = e(), new Promise((n, a) => {
        this.activePromise.then(r => {
          this.activePromise = null, n(r);
        }, r => {
          this.activePromise = null, a(r);
        });
      });
    }
    dispose() {
      this.isDisposed = !0;
    }
  },
  EF = class {
    constructor() {
      this.current = Promise.resolve(null);
    }
    queue(e) {
      return this.current = this.current.then(() => e(), () => e());
    }
  },
  Tfe = (e, n) => {
    let a = !0;
    const r = setTimeout(() => {
      a = !1, n();
    }, e);
    return {
      isTriggered: () => a,
      dispose: () => {
        clearTimeout(r), a = !1;
      }
    };
  },
  gfe = e => {
    let n = !0;
    return queueMicrotask(() => {
      n && (n = !1, e());
    }), {
      isTriggered: () => n,
      dispose: () => {
        n = !1;
      }
    };
  },
  RF = class {
    constructor(e) {
      this.defaultDelay = e, this._isDisposed = !1, this.deferred = null, this.completionPromise = null, this.doResolve = null, this.doReject = null, this.task = null;
    }
    trigger(e, n = this.defaultDelay) {
      if (this._isDisposed) return Promise.reject(new Fa());
      this.task = e, this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise((r, s) => {
        this.doResolve = r, this.doReject = s;
      }).then(() => {
        if (this.completionPromise = null, this.doResolve = null, this.task) {
          const r = this.task;
          return this.task = null, r();
        }
      }));
      const a = () => {
        this.deferred = null, this.doResolve?.(null);
      };
      return this.deferred = n === dfe ? gfe(a) : Tfe(n, a), this.completionPromise;
    }
    isTriggered() {
      return !!this.deferred?.isTriggered();
    }
    cancel() {
      this.cancelTimeout(), this.completionPromise && (this.doReject?.(new Fa()), this.completionPromise = null);
    }
    cancelTimeout() {
      this.deferred?.dispose(), this.deferred = null;
    }
    dispose() {
      this._isDisposed = !0, this.cancel();
    }
  },
  Uh = class {
    constructor(e) {
      this.delayer = new RF(e), this.throttler = new _fe();
    }
    trigger(e, n) {
      return this.delayer.trigger(() => this.throttler.queue(e), n);
    }
    isTriggered() {
      return this.delayer.isTriggered();
    }
    cancel() {
      this.delayer.cancel();
    }
    dispose() {
      this.delayer.dispose(), this.throttler.dispose();
    }
  },
  Cr = class {
    constructor() {
      this._isOpen = !1, this._promise = new Promise((e, n) => {
        this._completePromise = e;
      });
    }
    isOpen() {
      return this._isOpen;
    }
    open() {
      this._isOpen = !0, this._completePromise(!0);
    }
    wait() {
      return this._promise;
    }
  };
function qa(e, n) {
  return n ? new Promise((a, r) => {
    const s = setTimeout(() => {
        o.dispose(), a();
      }, e),
      o = n.onCancellationRequested(() => {
        clearTimeout(s), o.dispose(), r(new Fa());
      });
  }) : Ro(a => qa(e, a));
}
function So(e, n = 0, a) {
  const r = setTimeout(() => {
      e(), a && s.dispose();
    }, n),
    s = de(() => {
      clearTimeout(r), a?.delete(s);
    });
  return a?.add(s), s;
}
function kfe(e, n = r => !!r, a = null) {
  if (e.length === 0) return Promise.resolve(a);
  let r = e.length;
  const s = () => {
    r = -1;
    for (const o of e) o.cancel?.();
  };
  return new Promise((o, i) => {
    for (const l of e) l.then(m => {
      --r >= 0 && n(m) ? (s(), o(m)) : r === 0 && o(a);
    }).catch(m => {
      --r >= 0 && (s(), i(m));
    });
  });
}
var wh = class {
    constructor(e) {
      this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new w();
    }
    whenIdle() {
      return this.size > 0 ? De.toPromise(this.onDrained) : Promise.resolve();
    }
    get onDrained() {
      return this._onDrained.event;
    }
    get size() {
      return this._size;
    }
    queue(e) {
      if (this._isDisposed) throw new Error("Object has been disposed");
      return this._size++, new Promise((n, a) => {
        this.outstandingPromises.push({
          factory: e,
          c: n,
          e: a
        }), this.consume();
      });
    }
    consume() {
      for (; this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism;) {
        const e = this.outstandingPromises.shift();
        this.runningPromises++;
        const n = e.factory();
        n.then(e.c, e.e), n.then(() => this.consumed(), () => this.consumed());
      }
    }
    consumed() {
      this._isDisposed || (this.runningPromises--, --this._size === 0 && this._onDrained.fire(), this.outstandingPromises.length > 0 && this.consume());
    }
    clear() {
      if (this._isDisposed) throw new Error("Object has been disposed");
      this.outstandingPromises.length = 0, this._size = this.runningPromises;
    }
    dispose() {
      this._isDisposed = !0, this.outstandingPromises.length = 0, this._size = 0, this._onDrained.dispose();
    }
  },
  vfe = class extends wh {
    constructor() {
      super(1);
    }
  },
  SF = class {
    constructor() {
      this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
    }
    async whenDrained() {
      if (this.isDrained()) return;
      const e = new Co();
      return this.drainers.add(e), e.p;
    }
    isDrained() {
      for (const [, e] of this.queues) if (e.size > 0) return !1;
      return !0;
    }
    queueSize(e, n = vn) {
      const a = n.getComparisonKey(e);
      return this.queues.get(a)?.size ?? 0;
    }
    queueFor(e, n, a = vn) {
      if (this._isDisposed) return n();
      const r = a.getComparisonKey(e);
      let s = this.queues.get(r);
      if (!s) {
        s = new vfe();
        const o = this.drainListenerCount++,
          i = De.once(s.onDrained)(() => {
            s?.dispose(), this.queues.delete(r), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(o), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
          });
        this.drainListeners || (this.drainListeners = new Er()), this.drainListeners.set(o, i), this.queues.set(r, s);
      }
      return s.queue(n);
    }
    onDidQueueDrain() {
      this.isDrained() && this.releaseDrainers();
    }
    releaseDrainers() {
      for (const e of this.drainers) e.complete();
      this.drainers.clear();
    }
    dispose() {
      this._isDisposed = !0;
      for (const [, e] of this.queues) e.dispose();
      this.queues.clear(), this.releaseDrainers(), this.drainListeners?.dispose(), this.drainListeners = void 0;
    }
  },
  yF = class {
    constructor() {
      this.isDisposed = !1;
    }
    cancel() {
      this.disposable?.dispose(), this.disposable = void 0;
    }
    cancelAndSet(e, n, a = globalThis) {
      if (this.isDisposed) throw new sB("Calling 'cancelAndSet' on a disposed IntervalTimer");
      this.cancel();
      const r = a.setInterval(() => {
        e();
      }, n);
      this.disposable = new va(), this.disposable.value = de(() => {
        a.clearInterval(r);
      });
    }
    dispose() {
      this.cancel(), this.isDisposed = !0;
    }
  },
  yo = class {
    constructor(e, n) {
      this.timeoutToken = -1, this.runner = e, this.timeout = n, this.timeoutHandler = this.onTimeout.bind(this);
    }
    dispose() {
      this.cancel(), this.runner = null;
    }
    cancel() {
      this.isScheduled() && (clearTimeout(this.timeoutToken), this.timeoutToken = -1);
    }
    schedule(e = this.timeout) {
      this.cancel(), this.timeoutToken = setTimeout(this.timeoutHandler, e);
    }
    get delay() {
      return this.timeout;
    }
    set delay(e) {
      this.timeout = e;
    }
    isScheduled() {
      return this.timeoutToken !== -1;
    }
    flush() {
      this.isScheduled() && (this.cancel(), this.doRun());
    }
    onTimeout() {
      this.timeoutToken = -1, this.runner && this.doRun();
    }
    doRun() {
      this.runner?.();
    }
  },
  CF = class {
    constructor(e, n) {
      n % 1e3 !== 0 && console.warn(`ProcessTimeRunOnceScheduler resolution is 1s, ${n}ms is not a multiple of 1000ms.`), this.runner = e, this.timeout = n, this.counter = 0, this.intervalToken = -1, this.intervalHandler = this.onInterval.bind(this);
    }
    dispose() {
      this.cancel(), this.runner = null;
    }
    cancel() {
      this.isScheduled() && (clearInterval(this.intervalToken), this.intervalToken = -1);
    }
    schedule(e = this.timeout) {
      e % 1e3 !== 0 && console.warn(`ProcessTimeRunOnceScheduler resolution is 1s, ${e}ms is not a multiple of 1000ms.`), this.cancel(), this.counter = Math.ceil(e / 1e3), this.intervalToken = setInterval(this.intervalHandler, 1e3);
    }
    isScheduled() {
      return this.intervalToken !== -1;
    }
    onInterval() {
      this.counter--, !(this.counter > 0) && (clearInterval(this.intervalToken), this.intervalToken = -1, this.runner?.());
    }
  },
  hfe = class extends yo {
    constructor(e, n) {
      super(e, n), this.units = [];
    }
    work(e) {
      this.units.push(e), this.isScheduled() || this.schedule();
    }
    doRun() {
      const e = this.units;
      this.units = [], this.runner?.(e);
    }
    dispose() {
      this.units = [], super.dispose();
    }
  },
  IF = class extends pe {
    constructor(e, n) {
      super(), this.options = e, this.handler = n, this.pendingWork = [], this.throttler = this._register(new va()), this.disposed = !1, this.lastExecutionTime = 0;
    }
    get pending() {
      return this.pendingWork.length;
    }
    work(e) {
      if (this.disposed) return !1;
      if (typeof this.options.maxBufferedWork == "number") {
        if (this.throttler.value) {
          if (this.pending + e.length > this.options.maxBufferedWork) return !1;
        } else if (this.pending + e.length - this.options.maxWorkChunkSize > this.options.maxBufferedWork) return !1;
      }
      for (const a of e) this.pendingWork.push(a);
      const n = Date.now() - this.lastExecutionTime;
      return !this.throttler.value && (!this.options.waitThrottleDelayBetweenWorkUnits || n >= this.options.throttleDelay) ? this.doWork() : !this.throttler.value && this.options.waitThrottleDelayBetweenWorkUnits && this.scheduleThrottler(Math.max(this.options.throttleDelay - n, 0)), !0;
    }
    doWork() {
      this.lastExecutionTime = Date.now(), this.handler(this.pendingWork.splice(0, this.options.maxWorkChunkSize)), this.pendingWork.length > 0 && this.scheduleThrottler();
    }
    scheduleThrottler(e = this.options.throttleDelay) {
      this.throttler.value = new yo(() => {
        this.throttler.clear(), this.doWork();
      }, e), this.throttler.value.schedule();
    }
    dispose() {
      super.dispose(), this.pendingWork.length = 0, this.disposed = !0;
    }
  },
  AF,
  Lh;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? Lh = (e, n, a) => {
    SA(() => {
      if (r) return;
      const s = Date.now() + 15;
      n(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, s - Date.now());
        }
      }));
    });
    let r = !1;
    return {
      dispose() {
        r || (r = !0);
      }
    };
  } : Lh = (e, n, a) => {
    const r = e.requestIdleCallback(n, typeof a == "number" ? {
      timeout: a
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, e.cancelIdleCallback(r));
      }
    };
  }, AF = (e, n) => Lh(globalThis, e, n);
})();
var ffe = class {
    constructor(e, n) {
      this._didRun = !1, this._executor = () => {
        try {
          this._value = n();
        } catch (a) {
          this._error = a;
        } finally {
          this._didRun = !0;
        }
      }, this._handle = Lh(e, () => this._executor());
    }
    dispose() {
      this._handle.dispose();
    }
    get value() {
      if (this._didRun || (this._handle.dispose(), this._executor()), this._error) throw this._error;
      return this._value;
    }
    get isInitialized() {
      return this._didRun;
    }
  },
  Efe = class extends ffe {
    constructor(e) {
      super(globalThis, e);
    }
  };
async function Rfe(e, n, a) {
  let r;
  for (let s = 0; s < a; s++) try {
    return await e();
  } catch (o) {
    r = o, await qa(n);
  }
  throw r;
}