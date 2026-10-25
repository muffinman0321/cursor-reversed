(e => {
  e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
})(ne || (ne = {}));
var dw = "tkn",
  fw = class {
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
      this._serverRootPath = me.join(t ?? "/", pw(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return me.join(this._serverRootPath, ne.vscodeRemoteResource);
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
        return $e(o), e;
      }
      const t = e.authority;
      let i = this._hosts[t];
      i && i.indexOf(":") !== -1 && i.indexOf("[") === -1 && (i = `[${i}]`);
      const r = this._ports[t],
        s = this._connectionTokens[t];
      let n = `path=${encodeURIComponent(e.path)}`;
      return typeof s == "string" && (n += `&${dw}=${encodeURIComponent(s)}`), P.from({
        scheme: oi ? this._preferredWebSchema : ne.vscodeRemoteResource,
        authority: `${i}:${r}`,
        path: this._remoteResourcesPath,
        query: n
      });
    }
  },
  If = new fw();
function pw(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var gw = "vscode-app",
  xf = class Oa {
    asBrowserUri(t) {
      const i = this.toUri(t);
      return this.uriToBrowserUri(i);
    }
    uriToBrowserUri(t) {
      return t.scheme === ne.vscodeRemote ? If.rewrite(t) : t.scheme === ne.file && (X_ || J_ === `${ne.vscodeFileResource}://${Oa.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: ne.vscodeFileResource,
        authority: t.authority || Oa.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const i = this.toUri(t);
      return this.uriToFileUri(i);
    }
    uriToFileUri(t) {
      return t.scheme === ne.vscodeFileResource ? t.with({
        scheme: ne.file,
        authority: t.authority !== Oa.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (P.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const i = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(i)) return P.joinPath(P.parse(i, !0), t);
        const r = q(i, t);
        return P.file(r);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
xf.FALLBACK_AUTHORITY = gw;
var mw = xf,
  Bi = new mw(),
  Kx = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  jx = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  Pf;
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
    typeof n == "string" ? o = new URL(n).searchParams : n instanceof URL ? o = n.searchParams : P.isUri(n) && (o = new URL(n.toString(!0)).searchParams);
    const a = o?.get(i);
    if (a) return t.get(a);
  }
  e.getHeadersFromQuery = r;
  function s(n, o, a) {
    if (!globalThis.crossOriginIsolated) return;
    const c = o && a ? "3" : a ? "2" : "1";
    n instanceof URLSearchParams ? n.set(i, c) : n[i] = c;
  }
  e.addSearchParam = s;
})(Pf || (Pf = {})), g(), g(), g(), g();
function Gi(e) {
  return e === 47 || e === 92;
}
function Rf(e) {
  return e.replace(/[\\/]/g, me.sep);
}
function vw(e) {
  return e.indexOf("/") === -1 && (e = Rf(e)), /^[a-zA-Z]:(\/|$)/.test(e) && (e = "/" + e), e;
}
function kf(e, t = me.sep) {
  if (!e) return "";
  const i = e.length,
    r = e.charCodeAt(0);
  if (Gi(r)) {
    if (Gi(e.charCodeAt(1)) && !Gi(e.charCodeAt(2))) {
      let n = 3;
      const o = n;
      for (; n < i && !Gi(e.charCodeAt(n)); n++);
      if (o !== n && !Gi(e.charCodeAt(n + 1))) {
        for (n += 1; n < i; n++) if (Gi(e.charCodeAt(n))) return e.slice(0, n + 1).replace(/[\\/]/g, t);
      }
    }
    return t;
  } else if (Tf(r) && e.charCodeAt(1) === 58) return Gi(e.charCodeAt(2)) ? e.slice(0, 2) + t : e.slice(0, 2);
  let s = e.indexOf("://");
  if (s !== -1) {
    for (s += 3; s < i; s++) if (Gi(e.charCodeAt(s))) return e.slice(0, s + 1);
  }
  return "";
}
function oo(e, t, i) {
  const r = e === t;
  return !i || r ? r : !e || !t ? !1 : Ei(e, t);
}
function _w(e, t, i) {
  return i === 0 ? !0 : e.charCodeAt(0) !== t.charCodeAt(0) ? !1 : i === 1 ? !0 : e.charCodeAt(i - 1) !== t.charCodeAt(i - 1) ? !1 : e.startsWith(t);
}
function yw(e, t, i) {
  for (let r = 0; r < i; r++) {
    let s = e.charCodeAt(r),
      n = t.charCodeAt(r);
    if (s !== n) {
      if (s >= 128 || n >= 128) return ir(e, t, r, i, r, i) === 0;
      if (s >= 97 && s <= 122 && (s -= 32), n >= 97 && n <= 122 && (n -= 32), s !== n) return !1;
    }
  }
  return !0;
}
function xi(e, t, i, r = lt) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  const s = e.length,
    n = t.length;
  if (n > s) return !1;
  const o = r.charCodeAt(0),
    a = t.charCodeAt(n - 1) === o;
  if (n < s && !a && e.charCodeAt(n) !== o) return !1;
  if (i) {
    if (!yw(e, t, n)) return !1;
  } else if (!_w(e, t, n)) return !1;
  return n === s || a ? !0 : e.charCodeAt(n) === o;
}
function Tf(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function ww(e) {
  return Ae ? (e = nc(e, lt), e.endsWith(":") && (e += lt)) : (e = nc(e, lt), e || (e = lt)), e;
}
function Sw(e) {
  const t = Vi(e);
  return Ae ? e.length > 3 ? !1 : Ew(t) && (e.length === 2 || t.charCodeAt(2) === 92) : t === me.sep;
}
function Ew(e, t = Ae) {
  return t ? Tf(e.charCodeAt(0)) && e.charCodeAt(1) === 58 : !1;
}
var bw = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  Iw = "BDEFGHIJKMOQRSTUVWXYZbdefghijkmoqrstuvwxyz0123456789";
function xw(e, t, i = 8) {
  let r = "";
  for (let n = 0; n < i; n++) {
    let o;
    n === 0 && Ae && !t && (i === 3 || i === 4) ? o = Iw : o = bw, r += o.charAt(Math.floor(Math.random() * o.length));
  }
  let s;
  return t ? s = `${t}-${r}` : s = r, e ? q(e, s) : s;
}
function Pi(e) {
  return so(e, !0);
}
var ao = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, i = !1) {
      return e === t ? 0 : oc(this.getComparisonKey(e, i), this.getComparisonKey(t, i));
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
        if (e.scheme === ne.file) return xi(Pi(e), Pi(t), this._ignorePathCasing(e)) && e.query === t.query && (i || e.fragment === t.fragment);
        if (Lf(e.authority, t.authority)) return xi(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (i || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return P.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return Rs(e) || e.authority;
    }
    basename(e) {
      return me.basename(e.path);
    }
    extname(e) {
      return me.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === ne.file ? t = P.file(Kt(Pi(e))).path : (t = me.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === ne.file ? t = P.file(Vi(Pi(e))).path : t = me.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !Lf(e.authority, t.authority)) return;
      if (e.scheme === ne.file) {
        const s = uf(Pi(e), Pi(t));
        return Ae ? Rf(s) : s;
      }
      let i = e.path || "/";
      const r = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let s = 0;
        for (const n = Math.min(i.length, r.length); s < n && !(i.charCodeAt(s) !== r.charCodeAt(s) && i.charAt(s).toLowerCase() !== r.charAt(s).toLowerCase()); s++);
        i = r.substr(0, s) + i.substr(s);
      }
      return me.relative(i, r);
    }
    resolvePath(e, t) {
      if (e.scheme === ne.file) {
        const i = P.file(nr(Pi(e), t));
        return e.with({
          authority: i.authority,
          path: i.path
        });
      }
      return t = vw(t), e.with({
        path: me.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && Ei(e, t);
    }
    hasTrailingPathSeparator(e, t = lt) {
      if (e.scheme === ne.file) {
        const i = Pi(e);
        return i.length > kf(i).length && i[i.length - 1] === t;
      } else {
        const i = e.path;
        return i.length > 1 && i.charCodeAt(i.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = lt) {
      return Of(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = lt) {
      let i = !1;
      if (e.scheme === ne.file) {
        const r = Pi(e);
        i = r !== void 0 && r.length === kf(r).length && r[r.length - 1] === t;
      } else {
        t = "/";
        const r = e.path;
        i = r.length === 1 && r.charCodeAt(r.length - 1) === 47;
      }
      return !i && !Of(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  he = new ao(() => !1),
  mc = new ao(e => e.scheme === ne.file ? !Ze : !0),
  Pw = new ao(e => !0),
  Af = he.isEqual.bind(he),
  Df = he.isEqualOrParent.bind(he),
  Xx = he.getComparisonKey.bind(he),
  Yx = he.basenameOrAuthority.bind(he),
  Rs = he.basename.bind(he),
  Jx = he.extname.bind(he),
  Cf = he.dirname.bind(he),
  z = he.joinPath.bind(he),
  Rw = he.normalizePath.bind(he),
  Qx = he.relativePath.bind(he),
  Zx = he.resolvePath.bind(he),
  kw = he.isAbsolutePath.bind(he),
  Lf = he.isEqualAuthority.bind(he),
  Of = he.hasTrailingPathSeparator.bind(he),
  eP = he.removeTrailingPathSeparator.bind(he),
  tP = he.addTrailingPathSeparator.bind(he),
  Nf;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(i) {
    const r = new Map();
    i.path.substring(i.path.indexOf(";") + 1, i.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, c] = o.split(":");
      a && c && r.set(a, c);
    });
    const n = i.path.substring(0, i.path.indexOf(";"));
    return n && r.set(e.META_DATA_MIME, n), r;
  }
  e.parseMetaData = t;
})(Nf || (Nf = {})), g();
var Tw = Symbol("MicrotaskDelay");
function Ff(e) {
  return !!e && typeof e.then == "function";
}
function Ut(e) {
  const t = new Mt(),
    i = e(t.token);
  let r = !1;
  const s = new Promise((n, o) => {
    const a = t.token.onCancellationRequested(() => {
      r = !0, a.dispose(), o(new We());
    });
    Promise.resolve(i).then(c => {
      a.dispose(), t.dispose(), r ? zn(c) && c.dispose() : n(c);
    }, c => {
      a.dispose(), t.dispose(), o(c);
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
function vc(e, t) {
  return new Promise((i, r) => {
    const s = t.onCancellationRequested(() => {
      s.dispose(), r(new We());
    });
    e.then(i, r).finally(() => s.dispose());
  });
}
function _c() {
  let e, t;
  return {
    promise: new Promise((r, s) => {
      e = r, t = s;
    }),
    resolve: e,
    reject: t
  };
}
var Aw = class {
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
  Dw = class {
    constructor() {
      this.current = Promise.resolve(null);
    }
    queue(e) {
      return this.current = this.current.then(() => e(), () => e());
    }
  },
  Cw = (e, t) => {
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
  Lw = e => {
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
  yc = class {
    constructor(e) {
      this.defaultDelay = e, this._isDisposed = !1, this.deferred = null, this.completionPromise = null, this.doResolve = null, this.doReject = null, this.task = null;
    }
    trigger(e, t = this.defaultDelay) {
      if (this._isDisposed) return Promise.reject(new We());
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
      return this.deferred = t === Tw ? Lw(i) : Cw(t, i), this.completionPromise;
    }
    isTriggered() {
      return !!this.deferred?.isTriggered();
    }
    cancel() {
      this.cancelTimeout(), this.completionPromise && (this.doReject?.(new We()), this.completionPromise = null);
    }
    cancelTimeout() {
      this.deferred?.dispose(), this.deferred = null;
    }
    dispose() {
      this._isDisposed = !0, this.cancel();
    }
  },
  ks = class {
    constructor(e) {
      this.delayer = new yc(e), this.throttler = new Aw();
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
  co = class {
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
function Ts(e, t) {
  return t ? new Promise((i, r) => {
    const s = setTimeout(() => {
        n.dispose(), i();
      }, e),
      n = t.onCancellationRequested(() => {
        clearTimeout(s), n.dispose(), r(new We());
      });
  }) : Ut(i => Ts(e, i));
}
function Lr(e, t = 0, i) {
  const r = setTimeout(() => {
      e(), i && s.dispose();
    }, t),
    s = pe(() => {
      clearTimeout(r), i?.delete(s);
    });
  return i?.add(s), s;
}
var As = class {
    constructor(e) {
      this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new D();
    }
    whenIdle() {
      return this.size > 0 ? B.toPromise(this.onDrained) : Promise.resolve();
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
  Ds = class extends As {
    constructor() {
      super(1);
    }
  },
  Mf = class {
    constructor() {
      this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
    }
    async whenDrained() {
      if (this.isDrained()) return;
      const e = new uo();
      return this.drainers.add(e), e.p;
    }
    isDrained() {
      for (const [, e] of this.queues) if (e.size > 0) return !1;
      return !0;
    }
    queueSize(e, t = he) {
      const i = t.getComparisonKey(e);
      return this.queues.get(i)?.size ?? 0;
    }
    queueFor(e, t, i = he) {
      if (this._isDisposed) return t();
      const r = i.getComparisonKey(e);
      let s = this.queues.get(r);
      if (!s) {
        s = new Ds();
        const n = this.drainListenerCount++,
          o = B.once(s.onDrained)(() => {
            s?.dispose(), this.queues.delete(r), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(n), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
          });
        this.drainListeners || (this.drainListeners = new ws()), this.drainListeners.set(n, o), this.queues.set(r, s);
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
  Uf = class {
    constructor(e, t) {
      this._isDisposed = !1, this._token = -1, typeof e == "function" && typeof t == "number" && this.setIfNotSet(e, t);
    }
    dispose() {
      this.cancel(), this._isDisposed = !0;
    }
    cancel() {
      this._token !== -1 && (clearTimeout(this._token), this._token = -1);
    }
    cancelAndSet(e, t) {
      if (this._isDisposed) throw new Va("Calling 'cancelAndSet' on a disposed TimeoutTimer");
      this.cancel(), this._token = setTimeout(() => {
        this._token = -1, e();
      }, t);
    }
    setIfNotSet(e, t) {
      if (this._isDisposed) throw new Va("Calling 'setIfNotSet' on a disposed TimeoutTimer");
      this._token === -1 && (this._token = setTimeout(() => {
        this._token = -1, e();
      }, t));
    }
  },
  Ri = class {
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
  Ow = class extends Ri {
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
  $f = class extends $ {
    constructor(e, t) {
      super(), this.options = e, this.handler = t, this.pendingWork = [], this.throttler = this._register(new Ft()), this.disposed = !1, this.lastExecutionTime = 0;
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
      this.throttler.value = new Ri(() => {
        this.throttler.clear(), this.doWork();
      }, e), this.throttler.value.schedule();
    }
    dispose() {
      super.dispose(), this.pendingWork.length = 0, this.disposed = !0;
    }
  },
  Wf,
  lo;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? lo = (e, t, i) => {
    Z_(() => {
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
  } : lo = (e, t, i) => {
    const r = e.requestIdleCallback(t, typeof i == "number" ? {
      timeout: i
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, e.cancelIdleCallback(r));
      }
    };
  }, Wf = (e, t) => lo(globalThis, e, t);
})();
var Nw = class {
    constructor(e, t) {
      this._didRun = !1, this._executor = () => {
        try {
          this._value = t();
        } catch (i) {
          this._error = i;
        } finally {
          this._didRun = !0;
        }
      }, this._handle = lo(e, () => this._executor());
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
  Fw = class extends Nw {
    constructor(e) {
      super(globalThis, e);
    }
  };
async function Mw(e, t, i) {
  let r;
  for (let s = 0; s < i; s++) try {
    return await e();
  } catch (n) {
    r = n, await Ts(t);
  }
  throw r;
}
var uo = class Rv {
    static fromPromise(t) {
      const i = new Rv();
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
      return this.error(new We());
    }
  },
  tt;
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
})(tt || (tt = {}));
var Vf = class qt {
  static fromArray(t) {
    return new qt(i => {
      i.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new qt(async i => {
      i.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new qt(async i => {
      await Promise.all(t.map(async r => i.emitOne(await r)));
    });
  }
  static merge(t) {
    return new qt(async i => {
      await Promise.all(t.map(async r => {
        for await (const s of r) i.emitOne(s);
      }));
    });
  }
  constructor(t, i) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = i, this._onStateChanged = new D(), queueMicrotask(async () => {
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
          await B.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, i) {
    return new qt(async r => {
      for await (const s of t) r.emitOne(i(s));
    });
  }
  map(t) {
    return qt.map(this, t);
  }
  static filter(t, i) {
    return new qt(async r => {
      for await (const s of t) i(s) && r.emitOne(s);
    });
  }
  filter(t) {
    return qt.filter(this, t);
  }
  static coalesce(t) {
    return qt.filter(t, i => !!i);
  }
  coalesce() {
    return qt.coalesce(this);
  }
  static async toPromise(t) {
    const i = [];
    for await (const r of t) i.push(r);
    return i;
  }
  toPromise() {
    return qt.toPromise(this);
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
Vf.EMPTY = Vf.fromArray([]), g(), g();
function ve(e, t, i) {
  let r = null,
    s = null;
  if (typeof i.value == "function" ? (r = "value", s = i.value, s.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof i.get == "function" && (r = "get", s = i.get), !s) throw new Error("not supported");
  const n = `$memoize$${t}`;
  i[r] = function (...o) {
    return this.hasOwnProperty(n) || Object.defineProperty(this, n, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: s.apply(this, o)
    }), this[n];
  };
}
g();
function Uw(e) {
  return JSON.stringify(e, Ww);
}
function $w(e) {
  let t = JSON.parse(e);
  return t = Or(t), t;
}
function Ww(e, t) {
  return t instanceof RegExp ? {
    $mid: 2,
    source: t.source,
    flags: t.flags
  } : t;
}
var Vw = Object.prototype.hasOwnProperty;
function Or(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return P.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let i = 0; i < e.length; ++i) {
    const r = e[i];
    if (r !== null && typeof r == "object") {
      const s = Or(r, t + 1);
      s !== r && (e[i] = s);
    }
  } else {
    if (e instanceof F || e instanceof Uint8Array) return e;
    for (const i in e) if (Vw.call(e, i)) {
      const r = e[i];
      if (r !== null && typeof r == "object") {
        const s = Or(r, t + 1);
        s !== r && (e[i] = s);
      }
    }
  }
  return e;
}
var Bf = 50,
  Gf = !1,
  qf;
function ar(e) {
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
function Cs(e) {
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
function cr(e) {
  let t = 0;
  for (let i = 0;; i += 7) {
    const r = e.readUInt8();
    if (t |= (r & 127) << i, !(r & 128)) return t;
  }
}
function lr(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let i = t & 127;
    t = t >>> 7, t > 0 && (i |= 128), e.writeUInt8(i);
  } while (t !== 0);
}
var wc = class {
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
  Hf = 4 * 1024,
  Bw = 512 * 1024,
  Gw = 64 * 1024,
  Ls,
  zf = F.alloc(0),
  Kf = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, Ls ? (this.data = Ls, Ls = void 0) : this.data = F.alloc(Hf);
    }
    get buffer() {
      if (!this.fragments) {
        const e = F.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), F.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const t = this.length + e;
      if (t <= this.data.byteLength) return;
      let i = Math.max(this.data.byteLength * 2, Hf);
      for (; i < t;) i *= 2;
      const r = F.alloc(i);
      this.length > 0 && r.set(this.data.slice(0, this.length), 0), this.data = r;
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
      if (e.byteLength < Gw) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !Ls && this.data.byteLength <= Bw && this.data !== zf && (Ls = this.data), this.data = zf, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  jf = typeof Buffer < "u",
  qw = 64 * 1024,
  Hw = 8;
function zw(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof F || e instanceof Uint8Array || jf && Buffer.isBuffer(e));
}
function Kw(e) {
  if (e.length < Hw) return !1;
  for (let t = 0; t < e.length; t++) if (!zw(e[t])) return !1;
  return !0;
}
function Sc(e, t) {
  if (t.length >= qw) {
    const i = F.fromString(t);
    lr(e, i.byteLength), e.writeReference(i);
    return;
  }
  F.withPooledString(t, i => {
    lr(e, i.byteLength), e.write(i);
  });
}