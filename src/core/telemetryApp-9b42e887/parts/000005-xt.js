function xt(e, t, r) {
  let s,
    i = -1;
  for (let n = 0; n < e.length; n++) {
    const o = e.charCodeAt(n);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || r && o === 91 || r && o === 93 || r && o === 58) i !== -1 && (s += encodeURIComponent(e.substring(i, n)), i = -1), s !== void 0 && (s += e.charAt(n));else {
      s === void 0 && (s = e.substr(0, n));
      const a = Tt[o];
      a !== void 0 ? (i !== -1 && (s += encodeURIComponent(e.substring(i, n)), i = -1), s += a) : i === -1 && (i = n);
    }
  }
  return i !== -1 && (s += encodeURIComponent(e.substring(i))), s !== void 0 ? s : e;
}
function mi(e) {
  let t;
  for (let r = 0; r < e.length; r++) {
    const s = e.charCodeAt(r);
    s === 35 || s === 63 ? (t === void 0 && (t = e.substr(0, r)), t += Tt[s]) : t !== void 0 && (t += e[r]);
  }
  return t !== void 0 ? t : e;
}
function ne(e, t) {
  let r;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? r = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? r = e.path.substr(1) : r = e.path[1].toLowerCase() + e.path.substr(2) : r = e.path, Y && (r = r.replace(/\//g, "\\")), r;
}
function Pe(e, t) {
  const r = t ? mi : xt;
  let s = "",
    {
      scheme: i,
      authority: n,
      path: o,
      query: a,
      fragment: c
    } = e;
  if (i && (s += i, s += ":"), (n || i === "file") && (s += Z, s += Z), n) {
    let l = n.indexOf("@");
    if (l !== -1) {
      const u = n.substr(0, l);
      n = n.substr(l + 1), l = u.lastIndexOf(":"), l === -1 ? s += r(u, !1, !1) : (s += r(u.substr(0, l), !1, !1), s += ":", s += r(u.substr(l + 1), !1, !0)), s += "@";
    }
    n = n.toLowerCase(), l = n.lastIndexOf(":"), l === -1 ? s += r(n, !1, !0) : (s += r(n.substr(0, l), !1, !0), s += n.substr(l));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const l = o.charCodeAt(1);
      l >= 65 && l <= 90 && (o = `/${String.fromCharCode(l + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const l = o.charCodeAt(0);
      l >= 65 && l <= 90 && (o = `${String.fromCharCode(l + 32)}:${o.substr(2)}`);
    }
    s += r(o, !0, !1);
  }
  return a && (s += "?", s += r(a, !1, !1)), c && (s += "#", s += t ? c : xt(c, !1, !1)), s;
}
function Ot(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + Ot(e.substr(3)) : e;
  }
}
var Mt = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function oe(e) {
  return e.match(Mt) ? e.replace(Mt, t => Ot(t)) : e;
}
var U;
(e => {
  e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
})(U || (U = {}));
var vi = "tkn",
  _i = class {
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
      this._serverRootPath = D.join(t ?? "/", wi(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return D.join(this._serverRootPath, U.vscodeRemoteResource);
    }
    set(e, t, r) {
      this._hosts[e] = t, this._ports[e] = r;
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
        return K1(o), e;
      }
      const t = e.authority;
      let r = this._hosts[t];
      r && r.indexOf(":") !== -1 && r.indexOf("[") === -1 && (r = `[${r}]`);
      const s = this._ports[t],
        i = this._connectionTokens[t];
      let n = `path=${encodeURIComponent(e.path)}`;
      return typeof i == "string" && (n += `&${vi}=${encodeURIComponent(i)}`), Q.from({
        scheme: ps ? this._preferredWebSchema : U.vscodeRemoteResource,
        authority: `${r}:${s}`,
        path: this._remoteResourcesPath,
        query: n
      });
    }
  },
  yi = new _i();
function wi(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var bi = "vscode-app",
  Nt = class ue {
    asBrowserUri(t) {
      const r = this.toUri(t);
      return this.uriToBrowserUri(r);
    }
    uriToBrowserUri(t) {
      return t.scheme === U.vscodeRemote ? yi.rewrite(t) : t.scheme === U.file && (ds || ms === `${U.vscodeFileResource}://${ue.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: U.vscodeFileResource,
        authority: t.authority || ue.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const r = this.toUri(t);
      return this.uriToFileUri(r);
    }
    uriToFileUri(t) {
      return t.scheme === U.vscodeFileResource ? t.with({
        scheme: U.file,
        authority: t.authority !== ue.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (Q.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const r = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(r)) return Q.joinPath(Q.parse(r, !0), t);
        const s = d1(r, t);
        return Q.file(s);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
Nt.FALLBACK_AUTHORITY = bi;
var Ci = Nt,
  x2 = new Ci(),
  O2 = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  M2 = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  $t;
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
  const r = "vscode-coi";
  function s(n) {
    let o;
    typeof n == "string" ? o = new URL(n).searchParams : n instanceof URL ? o = n.searchParams : Q.isUri(n) && (o = new URL(n.toString(!0)).searchParams);
    const a = o?.get(r);
    if (a) return t.get(a);
  }
  e.getHeadersFromQuery = s;
  function i(n, o, a) {
    if (!globalThis.crossOriginIsolated) return;
    const c = o && a ? "3" : a ? "2" : "1";
    n instanceof URLSearchParams ? n.set(r, c) : n[r] = c;
  }
  e.addSearchParam = i;
})($t || ($t = {}));
function n1(e) {
  return ne(e, !0);
}
var Re = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, r = !1) {
      return e === t ? 0 : Ms(this.getComparisonKey(e, r), this.getComparisonKey(t, r));
    }
    isEqual(e, t, r = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, r) === this.getComparisonKey(t, r);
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
    isEqualOrParent(e, t, r = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === U.file) return De(n1(e), n1(t), this._ignorePathCasing(e)) && e.query === t.query && (r || e.fragment === t.fragment);
        if (Ut(e.authority, t.authority)) return De(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (r || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return Q.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return Li(e) || e.authority;
    }
    basename(e) {
      return D.basename(e.path);
    }
    extname(e) {
      return D.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === U.file ? t = Q.file(Ts(n1(e))).path : (t = D.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === U.file ? t = Q.file(wt(n1(e))).path : t = D.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !Ut(e.authority, t.authority)) return;
      if (e.scheme === U.file) {
        const i = Is(n1(e), n1(t));
        return Y ? Lt(i) : i;
      }
      let r = e.path || "/";
      const s = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let i = 0;
        for (const n = Math.min(r.length, s.length); i < n && !(r.charCodeAt(i) !== s.charCodeAt(i) && r.charAt(i).toLowerCase() !== s.charAt(i).toLowerCase()); i++);
        r = s.substr(0, i) + r.substr(i);
      }
      return D.relative(r, s);
    }
    resolvePath(e, t) {
      if (e.scheme === U.file) {
        const r = Q.file(Rs(n1(e), t));
        return e.with({
          authority: r.authority,
          path: r.path
        });
      }
      return t = js(t), e.with({
        path: D.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && $s(e, t);
    }
    hasTrailingPathSeparator(e, t = ie) {
      if (e.scheme === U.file) {
        const r = n1(e);
        return r.length > Et(r).length && r[r.length - 1] === t;
      } else {
        const r = e.path;
        return r.length > 1 && r.charCodeAt(r.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = ie) {
      return zt(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = ie) {
      let r = !1;
      if (e.scheme === U.file) {
        const s = n1(e);
        r = s !== void 0 && s.length === Et(s).length && s[s.length - 1] === t;
      } else {
        t = "/";
        const s = e.path;
        r = s.length === 1 && s.charCodeAt(s.length - 1) === 47;
      }
      return !r && !zt(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  L = new Re(() => !1),
  Ai = new Re(e => e.scheme === U.file ? !mt : !0),
  N2 = new Re(e => !0),
  $2 = L.isEqual.bind(L),
  U2 = L.isEqualOrParent.bind(L),
  z2 = L.getComparisonKey.bind(L),
  q2 = L.basenameOrAuthority.bind(L),
  Li = L.basename.bind(L),
  F2 = L.extname.bind(L),
  W2 = L.dirname.bind(L),
  B2 = L.joinPath.bind(L),
  j2 = L.normalizePath.bind(L),
  H2 = L.relativePath.bind(L),
  G2 = L.resolvePath.bind(L),
  V2 = L.isAbsolutePath.bind(L),
  Ut = L.isEqualAuthority.bind(L),
  zt = L.hasTrailingPathSeparator.bind(L),
  K2 = L.removeTrailingPathSeparator.bind(L),
  Q2 = L.addTrailingPathSeparator.bind(L),
  qt;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(r) {
    const s = new Map();
    r.path.substring(r.path.indexOf(";") + 1, r.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, c] = o.split(":");
      a && c && s.set(a, c);
    });
    const n = r.path.substring(0, r.path.indexOf(";"));
    return n && s.set(e.META_DATA_MIME, n), s;
  }
  e.parseMetaData = t;
})(qt || (qt = {}));
var J2 = Symbol("MicrotaskDelay");
function Ie(e) {
  const t = new ht(),
    r = e(t.token);
  let s = !1;
  const i = new Promise((n, o) => {
    const a = t.token.onCancellationRequested(() => {
      s = !0, a.dispose(), o(new a1());
    });
    Promise.resolve(r).then(c => {
      a.dispose(), t.dispose(), s ? jr(c) && c.dispose() : n(c);
    }, c => {
      a.dispose(), t.dispose(), o(c);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(n, o) {
      return i.then(n, o);
    }
    catch(n) {
      return this.then(void 0, n);
    }
    finally(n) {
      return i.finally(n);
    }
  }();
}
function Ft(e, t) {
  return t ? new Promise((r, s) => {
    const i = setTimeout(() => {
        n.dispose(), r();
      }, e),
      n = t.onCancellationRequested(() => {
        clearTimeout(i), n.dispose(), s(new a1());
      });
  }) : Ie(r => Ft(e, r));
}
function Ei(e, t = 0, r) {
  const s = setTimeout(() => {
      e(), r && i.dispose();
    }, t),
    i = Q1(() => {
      clearTimeout(s), r?.delete(i);
    });
  return r?.add(i), i;
}
var Di = class {
    constructor(e) {
      this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new V();
    }
    whenIdle() {
      return this.size > 0 ? X.toPromise(this.onDrained) : Promise.resolve();
    }
    get onDrained() {
      return this._onDrained.event;
    }
    get size() {
      return this._size;
    }
    queue(e) {
      if (this._isDisposed) throw new Error("Object has been disposed");
      return this._size++, new Promise((t, r) => {
        this.outstandingPromises.push({
          factory: e,
          c: t,
          e: r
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
  ki = class extends Di {
    constructor() {
      super(1);
    }
  },
  Si = class {
    constructor() {
      this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
    }
    async whenDrained() {
      if (this.isDrained()) return;
      const e = new Ri();
      return this.drainers.add(e), e.p;
    }
    isDrained() {
      for (const [, e] of this.queues) if (e.size > 0) return !1;
      return !0;
    }
    queueSize(e, t = L) {
      const r = t.getComparisonKey(e);
      return this.queues.get(r)?.size ?? 0;
    }
    queueFor(e, t, r = L) {
      if (this._isDisposed) return t();
      const s = r.getComparisonKey(e);
      let i = this.queues.get(s);
      if (!i) {
        i = new ki();
        const n = this.drainListenerCount++,
          o = X.once(i.onDrained)(() => {
            i?.dispose(), this.queues.delete(s), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(n), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
          });
        this.drainListeners || (this.drainListeners = new Gr()), this.drainListeners.set(n, o), this.queues.set(s, i);
      }
      return i.queue(t);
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
  Pi,
  Te;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? Te = (e, t, r) => {
    _s(() => {
      if (s) return;
      const i = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, i - Date.now());
        }
      }));
    });
    let s = !1;
    return {
      dispose() {
        s || (s = !0);
      }
    };
  } : Te = (e, t, r) => {
    const s = e.requestIdleCallback(t, typeof r == "number" ? {
      timeout: r
    } : void 0);
    let i = !1;
    return {
      dispose() {
        i || (i = !0, e.cancelIdleCallback(s));
      }
    };
  }, Pi = (e, t) => Te(globalThis, e, t);
})();
var Ri = class ur {
    static fromPromise(t) {
      const r = new ur();
      return r.settleWith(t), r;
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
      this.p = new Promise((t, r) => {
        this.completeCallback = t, this.errorCallback = r;
      });
    }
    complete(t) {
      return new Promise(r => {
        this.completeCallback(t), this.outcome = {
          outcome: 0,
          value: t
        }, r();
      });
    }
    error(t) {
      return new Promise(r => {
        this.errorCallback(t), this.outcome = {
          outcome: 1,
          value: t
        }, r();
      });
    }
    settleWith(t) {
      return t.then(r => this.complete(r), r => this.error(r));
    }
    cancel() {
      return this.error(new a1());
    }
  },
  Wt;
(e => {
  async function t(s) {
    let i;
    const n = await Promise.all(s.map(o => o.then(a => a, a => {
      i || (i = a);
    })));
    if (typeof i < "u") throw i;
    return n;
  }
  e.settled = t;
  function r(s) {
    return new Promise(async (i, n) => {
      try {
        await s(i, n);
      } catch (o) {
        n(o);
      }
    });
  }
  e.withAsyncBody = r;
})(Wt || (Wt = {}));
var Bt = class J {
  static fromArray(t) {
    return new J(r => {
      r.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new J(async r => {
      r.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new J(async r => {
      await Promise.all(t.map(async s => r.emitOne(await s)));
    });
  }
  static merge(t) {
    return new J(async r => {
      await Promise.all(t.map(async s => {
        for await (const i of s) r.emitOne(i);
      }));
    });
  }
  constructor(t, r) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = r, this._onStateChanged = new V(), queueMicrotask(async () => {
      const s = {
        emitOne: i => this.emitOne(i),
        emitMany: i => this.emitMany(i),
        reject: i => this.reject(i)
      };
      try {
        await Promise.resolve(t(s)), this.resolve();
      } catch (i) {
        this.reject(i);
      } finally {
        s.emitOne = void 0, s.emitMany = void 0, s.reject = void 0;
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
          await X.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, r) {
    return new J(async s => {
      for await (const i of t) s.emitOne(r(i));
    });
  }
  map(t) {
    return J.map(this, t);
  }
  static filter(t, r) {
    return new J(async s => {
      for await (const i of t) r(i) && s.emitOne(i);
    });
  }
  filter(t) {
    return J.filter(this, t);
  }
  static coalesce(t) {
    return J.filter(t, r => !!r);
  }
  coalesce() {
    return J.coalesce(this);
  }
  static async toPromise(t) {
    const r = [];
    for await (const s of t) r.push(s);
    return r;
  }
  toPromise() {
    return J.toPromise(this);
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
Bt.EMPTY = Bt.fromArray([]);
import "fs";
import * as S from "fs";
import { tmpdir as Ii } from "os";
import { promisify as N1 } from "util";
var Ti = new Ze(1e4);
function jt(e) {
  return Oi(e, "NFC", Ti);
}
var tn = new Ze(1e4),
  xi = /[^\u0000-\u0080]/;
function Oi(e, t, r) {
  if (!e) return e;
  const s = r.get(e);
  if (s) return s;
  let i;
  return xi.test(e) ? i = e.normalize(t) : i = e, r.set(e, i), i;
}
async function Ht(e, t = 0, r) {
  if (Vs(e)) throw new Error("rimraf - will refuse to recursively delete root");
  return t === 0 ? xe(e) : Mi(e, r);
}
async function Mi(e, t = Ys(Ii())) {
  try {
    try {
      await S.promises.rename(e, t);
    } catch (r) {
      return r.code === "ENOENT" ? void 0 : xe(e);
    }
    xe(t).catch(r => {});
  } catch (r) {
    if (r.code !== "ENOENT") throw r;
  }
}
async function xe(e) {
  return S.promises.rm(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
async function ae(e, t) {
  return $i(await (t ? Ni(e) : S.promises.readdir(e)));
}
async function Ni(e) {
  try {
    return await S.promises.readdir(e, {
      withFileTypes: !0
    });
  } catch (s) {
    console.warn("[node.js fs] readdir with filetypes failed with error: ", s);
  }
  const t = [],
    r = await ae(e);
  for (const s of r) {
    let i = !1,
      n = !1,
      o = !1;
    try {
      const a = await S.promises.lstat(d1(e, s));
      i = a.isFile(), n = a.isDirectory(), o = a.isSymbolicLink();
    } catch (a) {
      console.warn("[node.js fs] unexpected error from lstat after readdir: ", a);
    }
    t.push({
      name: s,
      isFile: () => i,
      isDirectory: () => n,
      isSymbolicLink: () => o
    });
  }
  return t;
}
function $i(e) {
  return e.map(t => typeof t == "string" ? Ce ? jt(t) : t : (t.name = Ce ? jt(t.name) : t.name, t));
}
async function Ui(e) {
  const t = await ae(e),
    r = [];
  for (const s of t) (await $1.existsDirectory(d1(e, s))) && r.push(s);
  return r;
}
var $1;
(e => {
  async function t(i) {
    let n;
    try {
      if (n = await S.promises.lstat(i), !n.isSymbolicLink()) return {
        stat: n
      };
    } catch {}
    try {
      return {
        stat: await S.promises.stat(i),
        symbolicLink: n?.isSymbolicLink() ? {
          dangling: !1
        } : void 0
      };
    } catch (o) {
      if (o.code === "ENOENT" && n) return {
        stat: n,
        symbolicLink: {
          dangling: !0
        }
      };
      if (Y && o.code === "EACCES") try {
        return {
          stat: await S.promises.stat(await S.promises.readlink(i)),
          symbolicLink: {
            dangling: !1
          }
        };
      } catch (a) {
        if (a.code === "ENOENT" && n) return {
          stat: n,
          symbolicLink: {
            dangling: !0
          }
        };
        throw a;
      }
      throw o;
    }
  }
  e.stat = t;
  async function r(i) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(i);
      return n.isFile() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsFile = r;
  async function s(i) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(i);
      return n.isDirectory() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsDirectory = s;
})($1 || ($1 = {}));
var zi = new Si();
function qi(e, t, r) {
  return zi.queueFor(Q.file(e), () => {
    const s = Bi(r);
    return new Promise((i, n) => Wi(e, t, s, o => o ? n(o) : i()));
  }, Ai);
}
var Gt = !0;
function Fi(e) {
  Gt = e;
}
function Wi(e, t, r, s) {
  if (!Gt) return S.writeFile(e, t, {
    mode: r.mode,
    flag: r.flag
  }, s);
  S.open(e, r.flag, r.mode, (i, n) => {
    if (i) return s(i);
    S.writeFile(n, t, o => {
      if (o) return S.close(n, () => s(o));
      S.fdatasync(n, a => (a && (console.warn("[node.js fs] fdatasync is now disabled for this session because it failed: ", a), Fi(!1)), S.close(n, c => s(c))));
    });
  });
}
function Bi(e) {
  return e ? {
    mode: typeof e.mode == "number" ? e.mode : 438,
    flag: typeof e.flag == "string" ? e.flag : "w"
  } : {
    mode: 438,
    flag: "w"
  };
}
async function ji(e, t, r = 6e4) {
  if (e !== t) try {
    Y && typeof r == "number" ? await Vt(e, t, Date.now(), r) : await S.promises.rename(e, t);
  } catch (s) {
    if (e.toLowerCase() !== t.toLowerCase() && s.code === "EXDEV" || e.endsWith(".")) await Kt(e, t, {
      preserveSymlinks: !1
    }), await Ht(e, 1);else throw s;
  }
}
async function Vt(e, t, r, s, i = 0) {
  try {
    return await S.promises.rename(e, t);
  } catch (n) {
    if (n.code !== "EACCES" && n.code !== "EPERM" && n.code !== "EBUSY") throw n;
    if (Date.now() - r >= s) throw console.error(`[node.js fs] rename failed after ${i} retries with error: ${n}`), n;
    if (i === 0) {
      let o = !1;
      try {
        const {
          stat: a
        } = await $1.stat(t);
        a.isFile() || (o = !0);
      } catch {}
      if (o) throw n;
    }
    return await Ft(Math.min(100, i * 10)), Vt(e, t, r, s, i + 1);
  }
}
async function Kt(e, t, r) {
  return Jt(e, t, {
    root: {
      source: e,
      target: t
    },
    options: r,
    handledSourcePaths: new Set()
  });
}
var Qt = 511;
async function Jt(e, t, r) {
  if (r.handledSourcePaths.has(e)) return;
  r.handledSourcePaths.add(e);
  const {
    stat: s,
    symbolicLink: i
  } = await $1.stat(e);
  if (i) {
    if (r.options.preserveSymlinks) try {
      return await Vi(e, t, r);
    } catch {}
    if (i.dangling) return;
  }
  return s.isDirectory() ? Hi(e, t, s.mode & Qt, r) : Gi(e, t, s.mode & Qt);
}
async function Hi(e, t, r, s) {
  await S.promises.mkdir(t, {
    recursive: !0,
    mode: r
  });
  const i = await ae(e);
  for (const n of i) await Jt(d1(e, n), d1(t, n), s);
}
async function Gi(e, t, r) {
  await S.promises.copyFile(e, t), await S.promises.chmod(t, r);
}
async function Vi(e, t, r) {
  let s = await S.promises.readlink(e);
  De(s, r.root.source, !mt) && (s = d1(r.root.target, s.substr(r.root.source.length + 1))), await S.promises.symlink(s, t);
}
var rn = new class {
  get read() {
    return (e, t, r, s, i) => new Promise((n, o) => {
      S.read(e, t, r, s, i, (a, c, l) => a ? o(a) : n({
        bytesRead: c,
        buffer: l
      }));
    });
  }
  get write() {
    return (e, t, r, s, i) => new Promise((n, o) => {
      S.write(e, t, r, s, i, (a, c, l) => a ? o(a) : n({
        bytesWritten: c,
        buffer: l
      }));
    });
  }
  get fdatasync() {
    return N1(S.fdatasync);
  }
  get open() {
    return N1(S.open);
  }
  get close() {
    return N1(S.close);
  }
  get realpath() {
    return N1(S.realpath);
  }
  get ftruncate() {
    return N1(S.ftruncate);
  }
  async exists(e) {
    try {
      return await S.promises.access(e), !0;
    } catch {
      return !1;
    }
  }
  get readdir() {
    return ae;
  }
  get readDirsInDir() {
    return Ui;
  }
  get writeFile() {
    return qi;
  }
  get rm() {
    return Ht;
  }
  get rename() {
    return ji;
  }
  get copy() {
    return Kt;
  }
}();
function Ki(e, t, r) {
  let s = null,
    i = null;
  if (typeof r.value == "function" ? (s = "value", i = r.value, i.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof r.get == "function" && (s = "get", i = r.get), !i) throw new Error("not supported");
  const n = `$memoize$${t}`;
  r[s] = function (...o) {
    return this.hasOwnProperty(n) || Object.defineProperty(this, n, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: i.apply(this, o)
    }), this[n];
  };
}
var Qi = Object.prototype.hasOwnProperty;
function le(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return Q.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let r = 0; r < e.length; ++r) {
    const s = e[r];
    if (s !== null && typeof s == "object") {
      const i = le(s, t + 1);
      i !== s && (e[r] = i);
    }
  } else {
    if (e instanceof K || e instanceof Uint8Array) return e;
    for (const r in e) if (Qi.call(e, r)) {
      const s = e[r];
      if (s !== null && typeof s == "object") {
        const i = le(s, t + 1);
        i !== s && (e[r] = i);
      }
    }
  }
  return e;
}
var Yt = 50,
  Zt = !1,
  Xt;
function g1(e) {
  switch (e) {
    case 100:
      return "req";
    case 101:
      return "cancel";
    case 102:
      return "subscribe";
    case 103:
      return "unsubscribe";
  }
}
function U1(e) {
  switch (e) {
    case 200:
      return "init";
    case 201:
      return "reply:";
    case 202:
    case 203:
      return "replyErr:";
    case 204:
      return "event:";
  }
}
function m1(e) {
  let t = 0;
  for (let r = 0;; r += 7) {
    const s = e.readUInt8();
    if (t |= (s & 127) << r, !(s & 128)) return t;
  }
}
function v1(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let r = t & 127;
    t = t >>> 7, t > 0 && (r |= 128), e.writeUInt8(r);
  } while (t !== 0);
}
var er = class {
    constructor(e) {
      this.buffer = e, this.pos = 0;
    }
    read(e) {
      const t = this.buffer.slice(this.pos, this.pos + e);
      return this.pos += t.byteLength, t;
    }
    readUInt8() {
      return this.buffer.readUInt8(this.pos++);
    }
  },
  tr = 4 * 1024,
  Ji = 512 * 1024,
  Yi = 64 * 1024,
  z1,
  rr = K.alloc(0),
  sr = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, z1 ? (this.data = z1, z1 = void 0) : this.data = K.alloc(tr);
    }
    get buffer() {
      if (!this.fragments) {
        const e = K.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), K.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const t = this.length + e;
      if (t <= this.data.byteLength) return;
      let r = Math.max(this.data.byteLength * 2, tr);
      for (; r < t;) r *= 2;
      const s = K.alloc(r);
      this.length > 0 && s.set(this.data.slice(0, this.length), 0), this.data = s;
    }
    flushSegment() {
      this.length > this.segmentStart && (this.fragments.push(this.data.slice(this.segmentStart, this.length)), this.segmentStart = this.length);
    }
    write(e) {
      this.ensureCapacity(e.byteLength), this.data.set(e, this.length), this.length += e.byteLength, this.totalLength += e.byteLength;
    }
    writeUInt8(e) {
      this.ensureCapacity(1), this.data.buffer[this.length++] = e, this.totalLength++;
    }
    writeReference(e) {
      if (e.byteLength < Yi) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !z1 && this.data.byteLength <= Ji && this.data !== rr && (z1 = this.data), this.data = rr, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  ir = typeof Buffer < "u",
  Zi = 64 * 1024,
  Xi = 8;
function e2(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof K || e instanceof Uint8Array || ir && Buffer.isBuffer(e));
}
function t2(e) {
  if (e.length < Xi) return !1;
  for (let t = 0; t < e.length; t++) if (!e2(e[t])) return !1;
  return !0;
}
function Oe(e, t) {
  if (t.length >= Zi) {
    const r = K.fromString(t);
    v1(e, r.byteLength), e.writeReference(r);
    return;
  }
  K.withPooledString(t, r => {
    v1(e, r.byteLength), e.write(r);
  });
}
function q1(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), Oe(e, t);else if (ir && Buffer.isBuffer(t)) e.writeUInt8(2), v1(e, t.byteLength), e.writeReference(K.wrap(t));else if (t instanceof K) e.writeUInt8(3), v1(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (t2(t)) {
      const r = JSON.stringify(t);
      e.writeUInt8(5), Oe(e, r);
      return;
    }
    e.writeUInt8(4), v1(e, t.length);
    for (const r of t) q1(e, r);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), v1(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), v1(e, t.length), e.writeReference(K.wrap(t));else {
    const r = JSON.stringify(t);
    e.writeUInt8(5), Oe(e, r);
  }
}
function F1(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(m1(e)).toString();
    case 2:
      return e.read(m1(e)).buffer;
    case 3:
      return e.read(m1(e));
    case 7:
      return e.read(m1(e)).buffer;
    case 4:
      {
        const r = m1(e),
          s = [];
        for (let i = 0; i < r; i++) s.push(F1(e));
        return s;
      }
    case 5:
      return JSON.parse(e.read(m1(e)).toString());
    case 6:
      return m1(e);
  }
}