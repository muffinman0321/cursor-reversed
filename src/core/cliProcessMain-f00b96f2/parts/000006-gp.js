function gp(e, t, i = 0) {
  const r = t.byteLength,
    s = e.byteLength;
  if (r === 0) return 0;
  if (r === 1) return e.indexOf(t[0]);
  if (r > s - i) return -1;
  const n = hp.value;
  n.fill(t.length);
  for (let c = 0; c < t.length; c++) n[t[c]] = t.length - c - 1;
  let o = i + t.length - 1,
    a = o,
    l = -1;
  for (; o < s;) if (e[o] === t[a]) {
    if (a === 0) {
      l = o;
      break;
    }
    o--, a--;
  } else o += Math.max(t.length - a, n[e[o]]), a = t.length - 1;
  return l;
}
function mp(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function vp(e, t, i) {
  e[i + 3] = t, t = t >>> 8, e[i + 2] = t, t = t >>> 8, e[i + 1] = t, t = t >>> 8, e[i] = t;
}
function yp(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
}
function wp(e, t, i) {
  e[i + 0] = t & 255, t = t >>> 8, e[i + 1] = t & 255, t = t >>> 8, e[i + 2] = t & 255, t = t >>> 8, e[i + 3] = t & 255;
}
function _p(e, t) {
  return e[t];
}
function Ep(e, t, i) {
  e[i] = t;
}
function Sp(e) {
  return ap(e, t => $.concat(t));
}
function bp(e) {
  return up(e);
}
function rr(e) {
  return Nc(e, t => t.length === 1 ? t[0] : $.concat(t));
}
async function xp(e) {
  return e.ended ? $.concat(e.buffer) : $.concat([...e.buffer, await rr(e.stream)]);
}
function Ip(e) {
  return Fc(e, {
    data: t => typeof t == "string" ? $.fromString(t) : $.wrap(t)
  }, t => $.concat(t));
}
function Pp(e) {
  return Ws(t => $.concat(t), e);
}
var Rp = /^\w[\w\d+.-]*$/,
  Ap = /^\//,
  kp = /^\/\//;
function Dp(e, t) {
  if (!e.scheme && t) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
  if (e.scheme && !Rp.test(e.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (e.path) {
    if (e.authority) {
      if (!Ap.test(e.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (kp.test(e.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function Lp(e, t) {
  return !e && !t ? "file" : e;
}
function Tp(e, t) {
  switch (e) {
    case "https":
    case "http":
    case "file":
      t ? t[0] !== Rt && (t = Rt + t) : t = Rt;
      break;
  }
  return t;
}
var we = "",
  Rt = "/",
  Cp = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  k = class Fn {
    static isUri(t) {
      return t instanceof Fn ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
    }
    constructor(t, i, r, s, n, o = !1) {
      typeof t == "object" ? (this.scheme = t.scheme || we, this.authority = t.authority || we, this.path = t.path || we, this.query = t.query || we, this.fragment = t.fragment || we) : (this.scheme = Lp(t, o), this.authority = i || we, this.path = Tp(this.scheme, r || we), this.query = s || we, this.fragment = n || we, Dp(this, o));
    }
    get fsPath() {
      return $s(this, !1);
    }
    with(t) {
      if (!t) return this;
      let {
        scheme: i,
        authority: r,
        path: s,
        query: n,
        fragment: o
      } = t;
      return i === void 0 ? i = this.scheme : i === null && (i = we), r === void 0 ? r = this.authority : r === null && (r = we), s === void 0 ? s = this.path : s === null && (s = we), n === void 0 ? n = this.query : n === null && (n = we), o === void 0 ? o = this.fragment : o === null && (o = we), i === this.scheme && r === this.authority && s === this.path && n === this.query && o === this.fragment ? this : new sr(i, r, s, n, o);
    }
    static parse(t, i = !1) {
      const r = Cp.exec(t);
      return r ? new sr(r[2] || we, Bs(r[4] || we), Bs(r[5] || we), Bs(r[7] || we), Bs(r[9] || we), i) : new sr(we, we, we, we, we);
    }
    static file(t) {
      let i = we;
      if (Re && (t = t.replace(/\\/g, Rt)), t[0] === Rt && t[1] === Rt) {
        const r = t.indexOf(Rt, 2);
        r === -1 ? (i = t.substring(2), t = Rt) : (i = t.substring(2, r), t = t.substring(r) || Rt);
      }
      return new sr("file", i, t, we, we);
    }
    static from(t, i) {
      return new sr(t.scheme, t.authority, t.path, t.query, t.fragment, i);
    }
    static joinPath(t, ...i) {
      if (!t.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
      let r;
      return Re && t.scheme === "file" ? r = Fn.file(Ce.join($s(t, !0), ...i)).path : r = ce.join(t.path, ...i), t.with({
        path: r
      });
    }
    toString(t = !1) {
      return mo(this, t);
    }
    toJSON() {
      return this;
    }
    static revive(t) {
      if (t) {
        if (t instanceof Fn) return t;
        {
          const i = new sr(t);
          return i._formatted = t.external ?? null, i._fsPath = t._sep === qc ? t.fsPath ?? null : null, i;
        }
      } else return t;
    }
    [Symbol.for("debug.description")]() {
      return `URI(${this.toString()})`;
    }
  },
  qc = Re ? 1 : void 0,
  sr = class extends k {
    constructor() {
      super(...arguments), this._formatted = null, this._fsPath = null;
    }
    get fsPath() {
      return this._fsPath || (this._fsPath = $s(this, !1)), this._fsPath;
    }
    toString(e = !1) {
      return e ? mo(this, !0) : (this._formatted || (this._formatted = mo(this, !1)), this._formatted);
    }
    toJSON() {
      const e = {
        $mid: 1
      };
      return this._fsPath && (e.fsPath = this._fsPath, e._sep = qc), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
    }
  },
  zc = {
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
function Gc(e, t, i) {
  let r,
    s = -1;
  for (let n = 0; n < e.length; n++) {
    const o = e.charCodeAt(n);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || i && o === 91 || i && o === 93 || i && o === 58) s !== -1 && (r += encodeURIComponent(e.substring(s, n)), s = -1), r !== void 0 && (r += e.charAt(n));else {
      r === void 0 && (r = e.substr(0, n));
      const a = zc[o];
      a !== void 0 ? (s !== -1 && (r += encodeURIComponent(e.substring(s, n)), s = -1), r += a) : s === -1 && (s = n);
    }
  }
  return s !== -1 && (r += encodeURIComponent(e.substring(s))), r !== void 0 ? r : e;
}
function Op(e) {
  let t;
  for (let i = 0; i < e.length; i++) {
    const r = e.charCodeAt(i);
    r === 35 || r === 63 ? (t === void 0 && (t = e.substr(0, i)), t += zc[r]) : t !== void 0 && (t += e[i]);
  }
  return t !== void 0 ? t : e;
}
function $s(e, t) {
  let i;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? i = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? i = e.path.substr(1) : i = e.path[1].toLowerCase() + e.path.substr(2) : i = e.path, Re && (i = i.replace(/\//g, "\\")), i;
}
function mo(e, t) {
  const i = t ? Op : Gc;
  let r = "",
    {
      scheme: s,
      authority: n,
      path: o,
      query: a,
      fragment: l
    } = e;
  if (s && (r += s, r += ":"), (n || s === "file") && (r += Rt, r += Rt), n) {
    let c = n.indexOf("@");
    if (c !== -1) {
      const h = n.substr(0, c);
      n = n.substr(c + 1), c = h.lastIndexOf(":"), c === -1 ? r += i(h, !1, !1) : (r += i(h.substr(0, c), !1, !1), r += ":", r += i(h.substr(c + 1), !1, !0)), r += "@";
    }
    n = n.toLowerCase(), c = n.lastIndexOf(":"), c === -1 ? r += i(n, !1, !0) : (r += i(n.substr(0, c), !1, !0), r += n.substr(c));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const c = o.charCodeAt(1);
      c >= 65 && c <= 90 && (o = `/${String.fromCharCode(c + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const c = o.charCodeAt(0);
      c >= 65 && c <= 90 && (o = `${String.fromCharCode(c + 32)}:${o.substr(2)}`);
    }
    r += i(o, !0, !1);
  }
  return a && (r += "?", r += i(a, !1, !1)), l && (r += "#", r += t ? l : Gc(l, !1, !1)), r;
}
function Kc(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + Kc(e.substr(3)) : e;
  }
}
var jc = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function Bs(e) {
  return e.match(jc) ? e.replace(jc, t => Kc(t)) : e;
}
var le;
(e => {
  e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
})(le || (le = {}));
var Up = "tkn",
  Np = class {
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
      this._serverRootPath = ce.join(t ?? "/", Mp(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return ce.join(this._serverRootPath, le.vscodeRemoteResource);
    }
    set(e, t, i) {
      this._hosts[e] = t, this._ports[e] = i;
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
      } catch (o) {
        return yt(o), e;
      }
      const t = e.authority;
      let i = this._hosts[t];
      i && i.indexOf(":") !== -1 && i.indexOf("[") === -1 && (i = `[${i}]`);
      const r = this._ports[t],
        s = this._connectionTokens[t];
      let n = `path=${encodeURIComponent(e.path)}`;
      return typeof s == "string" && (n += `&${Up}=${encodeURIComponent(s)}`), k.from({
        scheme: zt ? this._preferredWebSchema : le.vscodeRemoteResource,
        authority: `${i}:${r}`,
        path: this._remoteResourcesPath,
        query: n
      });
    }
  },
  Fp = new Np();
function Mp(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var Vp = "vscode-app",
  Hc = class Mn {
    asBrowserUri(t) {
      const i = this.toUri(t);
      return this.uriToBrowserUri(i);
    }
    uriToBrowserUri(t) {
      return t.scheme === le.vscodeRemote ? Fp.rewrite(t) : t.scheme === le.file && (E1 || b1 === `${le.vscodeFileResource}://${Mn.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: le.vscodeFileResource,
        authority: t.authority || Mn.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const i = this.toUri(t);
      return this.uriToFileUri(i);
    }
    uriToFileUri(t) {
      return t.scheme === le.vscodeFileResource ? t.with({
        scheme: le.file,
        authority: t.authority !== Mn.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (k.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const i = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(i)) return k.joinPath(k.parse(i, !0), t);
        const r = H(i, t);
        return k.file(r);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
Hc.FALLBACK_AUTHORITY = Vp;
var Wp = Hc,
  qs = new Wp(),
  hw = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  fw = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  Xc;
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
  const i = "vscode-coi";
  function r(n) {
    let o;
    typeof n == "string" ? o = new URL(n).searchParams : n instanceof URL ? o = n.searchParams : k.isUri(n) && (o = new URL(n.toString(!0)).searchParams);
    const a = o?.get(i);
    if (a) return t.get(a);
  }
  e.getHeadersFromQuery = r;
  function s(n, o, a) {
    if (!globalThis.crossOriginIsolated) return;
    const l = o && a ? "3" : a ? "2" : "1";
    n instanceof URLSearchParams ? n.set(i, l) : n[i] = l;
  }
  e.addSearchParam = s;
})(Xc || (Xc = {}));
function Xt(e) {
  return $s(e, !0);
}
var zs = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, i = !1) {
      return e === t ? 0 : lo(this.getComparisonKey(e, i), this.getComparisonKey(t, i));
    }
    isEqual(e, t, i = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, i) === this.getComparisonKey(t, i);
    }
    getComparisonKey(e, t = !1) {
      return e.with({
        path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
        fragment: t ? null : void 0
      }).toString();
    }
    ignorePathCasing(e) {
      return this._ignorePathCasing(e);
    }
    isEqualOrParent(e, t, i = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === le.file) return Ht(Xt(e), Xt(t), this._ignorePathCasing(e)) && e.query === t.query && (i || e.fragment === t.fragment);
        if (Yc(e.authority, t.authority)) return Ht(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (i || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return k.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return nr(e) || e.authority;
    }
    basename(e) {
      return ce.basename(e.path);
    }
    extname(e) {
      return ce.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === le.file ? t = k.file(ui(Xt(e))).path : (t = ce.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === le.file ? t = k.file(ci(Xt(e))).path : t = ce.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !Yc(e.authority, t.authority)) return;
      if (e.scheme === le.file) {
        const s = Ac(Xt(e), Xt(t));
        return Re ? Cc(s) : s;
      }
      let i = e.path || "/";
      const r = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let s = 0;
        for (const n = Math.min(i.length, r.length); s < n && !(i.charCodeAt(s) !== r.charCodeAt(s) && i.charAt(s).toLowerCase() !== r.charAt(s).toLowerCase()); s++);
        i = r.substr(0, s) + i.substr(s);
      }
      return ce.relative(i, r);
    }
    resolvePath(e, t) {
      if (e.scheme === le.file) {
        const i = k.file(ki(Xt(e), t));
        return e.with({
          authority: i.authority,
          path: i.path
        });
      }
      return t = J1(t), e.with({
        path: ce.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && jt(e, t);
    }
    hasTrailingPathSeparator(e, t = it) {
      if (e.scheme === le.file) {
        const i = Xt(e);
        return i.length > Oc(i).length && i[i.length - 1] === t;
      } else {
        const i = e.path;
        return i.length > 1 && i.charCodeAt(i.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = it) {
      return Zc(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = it) {
      let i = !1;
      if (e.scheme === le.file) {
        const r = Xt(e);
        i = r !== void 0 && r.length === Oc(r).length && r[r.length - 1] === t;
      } else {
        t = "/";
        const r = e.path;
        i = r.length === 1 && r.charCodeAt(r.length - 1) === 47;
      }
      return !i && !Zc(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  oe = new zs(() => !1),
  vo = new zs(e => e.scheme === le.file ? !tt : !0),
  $p = new zs(e => !0),
  Qc = oe.isEqual.bind(oe),
  Jc = oe.isEqualOrParent.bind(oe),
  dw = oe.getComparisonKey.bind(oe),
  pw = oe.basenameOrAuthority.bind(oe),
  nr = oe.basename.bind(oe),
  gw = oe.extname.bind(oe),
  Bp = oe.dirname.bind(oe),
  z = oe.joinPath.bind(oe),
  qp = oe.normalizePath.bind(oe),
  mw = oe.relativePath.bind(oe),
  vw = oe.resolvePath.bind(oe),
  zp = oe.isAbsolutePath.bind(oe),
  Yc = oe.isEqualAuthority.bind(oe),
  Zc = oe.hasTrailingPathSeparator.bind(oe),
  yw = oe.removeTrailingPathSeparator.bind(oe),
  ww = oe.addTrailingPathSeparator.bind(oe),
  eu;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(i) {
    const r = new Map();
    i.path.substring(i.path.indexOf(";") + 1, i.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, l] = o.split(":");
      a && l && r.set(a, l);
    });
    const n = i.path.substring(0, i.path.indexOf(";"));
    return n && r.set(e.META_DATA_MIME, n), r;
  }
  e.parseMetaData = t;
})(eu || (eu = {})), b();
var Gp = Symbol("MicrotaskDelay");
function tu(e) {
  return !!e && typeof e.then == "function";
}
function Qt(e) {
  const t = new Pi(),
    i = e(t.token);
  let r = !1;
  const s = new Promise((n, o) => {
    const a = t.token.onCancellationRequested(() => {
      r = !0, a.dispose(), o(new Le());
    });
    Promise.resolve(i).then(l => {
      a.dispose(), t.dispose(), r ? Jn(l) && l.dispose() : n(l);
    }, l => {
      a.dispose(), t.dispose(), o(l);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(n, o) {
      return s.then(n, o);
    }
    catch(n) {
      return this.then(void 0, n);
    }
    finally(n) {
      return s.finally(n);
    }
  }();
}
function Kp(e, t) {
  return new Promise((i, r) => {
    const s = t.onCancellationRequested(() => {
      s.dispose(), r(new Le());
    });
    e.then(i, r).finally(() => s.dispose());
  });
}
function jp(e, t, i) {
  let r;
  const s = setTimeout(() => {
    r?.(void 0), i?.();
  }, t);
  return Promise.race([e.finally(() => clearTimeout(s)), new Promise(n => r = n)]);
}
var iu = class {
    constructor() {
      this.isDisposed = !1, this.activePromise = null, this.queuedPromise = null, this.queuedPromiseFactory = null;
    }
    queue(e) {
      if (this.isDisposed) return Promise.reject(new Error("Throttler is disposed"));
      if (this.activePromise) {
        if (this.queuedPromiseFactory = e, !this.queuedPromise) {
          const t = () => {
            if (this.queuedPromise = null, this.isDisposed) return;
            const i = this.queue(this.queuedPromiseFactory);
            return this.queuedPromiseFactory = null, i;
          };
          this.queuedPromise = new Promise(i => {
            this.activePromise.then(t, t).then(i);
          });
        }
        return new Promise((t, i) => {
          this.queuedPromise.then(t, i);
        });
      }
      return this.activePromise = e(), new Promise((t, i) => {
        this.activePromise.then(r => {
          this.activePromise = null, t(r);
        }, r => {
          this.activePromise = null, i(r);
        });
      });
    }
    dispose() {
      this.isDisposed = !0;
    }
  },
  Hp = class {
    constructor() {
      this.current = Promise.resolve(null);
    }
    queue(e) {
      return this.current = this.current.then(() => e(), () => e());
    }
  },
  Xp = (e, t) => {
    let i = !0;
    const r = setTimeout(() => {
      i = !1, t();
    }, e);
    return {
      isTriggered: () => i,
      dispose: () => {
        clearTimeout(r), i = !1;
      }
    };
  },
  Qp = e => {
    let t = !0;
    return queueMicrotask(() => {
      t && (t = !1, e());
    }), {
      isTriggered: () => t,
      dispose: () => {
        t = !1;
      }
    };
  },
  ru = class {
    constructor(e) {
      this.defaultDelay = e, this._isDisposed = !1, this.deferred = null, this.completionPromise = null, this.doResolve = null, this.doReject = null, this.task = null;
    }
    trigger(e, t = this.defaultDelay) {
      if (this._isDisposed) return Promise.reject(new Le());
      this.task = e, this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise((r, s) => {
        this.doResolve = r, this.doReject = s;
      }).then(() => {
        if (this.completionPromise = null, this.doResolve = null, this.task) {
          const r = this.task;
          return this.task = null, r();
        }
      }));
      const i = () => {
        this.deferred = null, this.doResolve?.(null);
      };
      return this.deferred = t === Gp ? Qp(i) : Xp(t, i), this.completionPromise;
    }
    isTriggered() {
      return !!this.deferred?.isTriggered();
    }
    cancel() {
      this.cancelTimeout(), this.completionPromise && (this.doReject?.(new Le()), this.completionPromise = null);
    }
    cancelTimeout() {
      this.deferred?.dispose(), this.deferred = null;
    }
    dispose() {
      this._isDisposed = !0, this.cancel();
    }
  },
  Ti = class {
    constructor(e) {
      this.delayer = new ru(e), this.throttler = new iu();
    }
    trigger(e, t) {
      return this.delayer.trigger(() => this.throttler.queue(e), t);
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
  su = class {
    constructor() {
      this._isOpen = !1, this._promise = new Promise((e, t) => {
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
function Nr(e, t) {
  return t ? new Promise((i, r) => {
    const s = setTimeout(() => {
        n.dispose(), i();
      }, e),
      n = t.onCancellationRequested(() => {
        clearTimeout(s), n.dispose(), r(new Le());
      });
  }) : Qt(i => Nr(e, i));
}
var Fr = class {
    constructor(e) {
      this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new M();
    }
    whenIdle() {
      return this.size > 0 ? ne.toPromise(this.onDrained) : Promise.resolve();
    }
    get onDrained() {
      return this._onDrained.event;
    }
    get size() {
      return this._size;
    }
    queue(e) {
      if (this._isDisposed) throw new Error("Object has been disposed");
      return this._size++, new Promise((t, i) => {
        this.outstandingPromises.push({
          factory: e,
          c: t,
          e: i
        }), this.consume();
      });
    }
    consume() {
      for (; this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism;) {
        const e = this.outstandingPromises.shift();
        this.runningPromises++;
        const t = e.factory();
        t.then(e.c, e.e), t.then(() => this.consumed(), () => this.consumed());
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
  Mr = class extends Fr {
    constructor() {
      super(1);
    }
  },
  nu = class {
    constructor() {
      this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
    }
    async whenDrained() {
      if (this.isDrained()) return;
      const e = new yo();
      return this.drainers.add(e), e.p;
    }
    isDrained() {
      for (const [, e] of this.queues) if (e.size > 0) return !1;
      return !0;
    }
    queueSize(e, t = oe) {
      const i = t.getComparisonKey(e);
      return this.queues.get(i)?.size ?? 0;
    }
    queueFor(e, t, i = oe) {
      if (this._isDisposed) return t();
      const r = i.getComparisonKey(e);
      let s = this.queues.get(r);
      if (!s) {
        s = new Mr();
        const n = this.drainListenerCount++,
          o = ne.once(s.onDrained)(() => {
            s?.dispose(), this.queues.delete(r), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(n), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
          });
        this.drainListeners || (this.drainListeners = new As()), this.drainListeners.set(n, o), this.queues.set(r, s);
      }
      return s.queue(t);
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
  Gs = class {
    constructor(e, t) {
      this.timeoutToken = -1, this.runner = e, this.timeout = t, this.timeoutHandler = this.onTimeout.bind(this);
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
  Jp = class extends Gs {
    constructor(e, t) {
      super(e, t), this.units = [];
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
  ou = class extends Q {
    constructor(e, t) {
      super(), this.options = e, this.handler = t, this.pendingWork = [], this.throttler = this._register(new li()), this.disposed = !1, this.lastExecutionTime = 0;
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
      for (const i of e) this.pendingWork.push(i);
      const t = Date.now() - this.lastExecutionTime;
      return !this.throttler.value && (!this.options.waitThrottleDelayBetweenWorkUnits || t >= this.options.throttleDelay) ? this.doWork() : !this.throttler.value && this.options.waitThrottleDelayBetweenWorkUnits && this.scheduleThrottler(Math.max(this.options.throttleDelay - t, 0)), !0;
    }
    doWork() {
      this.lastExecutionTime = Date.now(), this.handler(this.pendingWork.splice(0, this.options.maxWorkChunkSize)), this.pendingWork.length > 0 && this.scheduleThrottler();
    }
    scheduleThrottler(e = this.options.throttleDelay) {
      this.throttler.value = new Gs(() => {
        this.throttler.clear(), this.doWork();
      }, e), this.throttler.value.schedule();
    }
    dispose() {
      super.dispose(), this.pendingWork.length = 0, this.disposed = !0;
    }
  },
  au,
  Ks;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? Ks = (e, t, i) => {
    I1(() => {
      if (r) return;
      const s = Date.now() + 15;
      t(Object.freeze({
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
  } : Ks = (e, t, i) => {
    const r = e.requestIdleCallback(t, typeof i == "number" ? {
      timeout: i
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, e.cancelIdleCallback(r));
      }
    };
  }, au = (e, t) => Ks(globalThis, e, t);
})();
var Yp = class {
    constructor(e, t) {
      this._didRun = !1, this._executor = () => {
        try {
          this._value = t();
        } catch (i) {
          this._error = i;
        } finally {
          this._didRun = !0;
        }
      }, this._handle = Ks(e, () => this._executor());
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
  Zp = class extends Yp {
    constructor(e) {
      super(globalThis, e);
    }
  };
async function eg(e, t, i) {
  let r;
  for (let s = 0; s < i; s++) try {
    return await e();
  } catch (n) {
    r = n, await Nr(t);
  }
  throw r;
}
var yo = class Qf {
    static fromPromise(t) {
      const i = new Qf();
      return i.settleWith(t), i;
    }
    get isRejected() {
      return this.outcome?.outcome === 1;
    }
    get isResolved() {
      return this.outcome?.outcome === 0;
    }
    get isSettled() {
      return !!this.outcome;
    }
    get value() {
      return this.outcome?.outcome === 0 ? this.outcome?.value : void 0;
    }
    constructor() {
      this.p = new Promise((t, i) => {
        this.completeCallback = t, this.errorCallback = i;
      });
    }
    complete(t) {
      return new Promise(i => {
        this.completeCallback(t), this.outcome = {
          outcome: 0,
          value: t
        }, i();
      });
    }
    error(t) {
      return new Promise(i => {
        this.errorCallback(t), this.outcome = {
          outcome: 1,
          value: t
        }, i();
      });
    }
    settleWith(t) {
      return t.then(i => this.complete(i), i => this.error(i));
    }
    cancel() {
      return this.error(new Le());
    }
  },
  ht;
(e => {
  async function t(r) {
    let s;
    const n = await Promise.all(r.map(o => o.then(a => a, a => {
      s || (s = a);
    })));
    if (typeof s < "u") throw s;
    return n;
  }
  e.settled = t;
  function i(r) {
    return new Promise(async (s, n) => {
      try {
        await r(s, n);
      } catch (o) {
        n(o);
      }
    });
  }
  e.withAsyncBody = i;
})(ht || (ht = {}));
var lu = class bt {
  static fromArray(t) {
    return new bt(i => {
      i.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new bt(async i => {
      i.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new bt(async i => {
      await Promise.all(t.map(async r => i.emitOne(await r)));
    });
  }
  static merge(t) {
    return new bt(async i => {
      await Promise.all(t.map(async r => {
        for await (const s of r) i.emitOne(s);
      }));
    });
  }
  constructor(t, i) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = i, this._onStateChanged = new M(), queueMicrotask(async () => {
      const r = {
        emitOne: s => this.emitOne(s),
        emitMany: s => this.emitMany(s),
        reject: s => this.reject(s)
      };
      try {
        await Promise.resolve(t(r)), this.resolve();
      } catch (s) {
        this.reject(s);
      } finally {
        r.emitOne = void 0, r.emitMany = void 0, r.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let t = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (t < this._results.length) return {
            done: !1,
            value: this._results[t++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await ne.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, i) {
    return new bt(async r => {
      for await (const s of t) r.emitOne(i(s));
    });
  }
  map(t) {
    return bt.map(this, t);
  }
  static filter(t, i) {
    return new bt(async r => {
      for await (const s of t) i(s) && r.emitOne(s);
    });
  }
  filter(t) {
    return bt.filter(this, t);
  }
  static coalesce(t) {
    return bt.filter(t, i => !!i);
  }
  coalesce() {
    return bt.coalesce(this);
  }
  static async toPromise(t) {
    const i = [];
    for await (const r of t) i.push(r);
    return i;
  }
  toPromise() {
    return bt.toPromise(this);
  }
  emitOne(t) {
    this._state === 0 && (this._results.push(t), this._onStateChanged.fire());
  }
  emitMany(t) {
    this._state === 0 && (this._results = this._results.concat(t), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(t) {
    this._state === 0 && (this._state = 2, this._error = t, this._onStateChanged.fire());
  }
};
lu.EMPTY = lu.fromArray([]), b();