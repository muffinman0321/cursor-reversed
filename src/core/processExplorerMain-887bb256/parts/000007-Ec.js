function Ec(e, t, i) {
  let s,
    n = -1;
  for (let r = 0; r < e.length; r++) {
    const o = e.charCodeAt(r);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || i && o === 91 || i && o === 93 || i && o === 58) n !== -1 && (s += encodeURIComponent(e.substring(n, r)), n = -1), s !== void 0 && (s += e.charAt(r));else {
      s === void 0 && (s = e.substr(0, r));
      const a = Dc[o];
      a !== void 0 ? (n !== -1 && (s += encodeURIComponent(e.substring(n, r)), n = -1), s += a) : n === -1 && (n = r);
    }
  }
  return n !== -1 && (s += encodeURIComponent(e.substring(n))), s !== void 0 ? s : e;
}
function mp(e) {
  let t;
  for (let i = 0; i < e.length; i++) {
    const s = e.charCodeAt(i);
    s === 35 || s === 63 ? (t === void 0 && (t = e.substr(0, i)), t += Dc[s]) : t !== void 0 && (t += e[i]);
  }
  return t !== void 0 ? t : e;
}
function Rn(e, t) {
  let i;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? i = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? i = e.path.substr(1) : i = e.path[1].toLowerCase() + e.path.substr(2) : i = e.path, At && (i = i.replace(/\//g, "\\")), i;
}
function ro(e, t) {
  const i = t ? mp : Ec;
  let s = "",
    {
      scheme: n,
      authority: r,
      path: o,
      query: a,
      fragment: c
    } = e;
  if (n && (s += n, s += ":"), (r || n === "file") && (s += ut, s += ut), r) {
    let h = r.indexOf("@");
    if (h !== -1) {
      const d = r.substr(0, h);
      r = r.substr(h + 1), h = d.lastIndexOf(":"), h === -1 ? s += i(d, !1, !1) : (s += i(d.substr(0, h), !1, !1), s += ":", s += i(d.substr(h + 1), !1, !0)), s += "@";
    }
    r = r.toLowerCase(), h = r.lastIndexOf(":"), h === -1 ? s += i(r, !1, !0) : (s += i(r.substr(0, h), !1, !0), s += r.substr(h));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const h = o.charCodeAt(1);
      h >= 65 && h <= 90 && (o = `/${String.fromCharCode(h + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const h = o.charCodeAt(0);
      h >= 65 && h <= 90 && (o = `${String.fromCharCode(h + 32)}:${o.substr(2)}`);
    }
    s += i(o, !0, !1);
  }
  return a && (s += "?", s += i(a, !1, !1)), c && (s += "#", s += t ? c : Ec(c, !1, !1)), s;
}
function kc(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + kc(e.substr(3)) : e;
  }
}
var Tc = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function Mn(e) {
  return e.match(Tc) ? e.replace(Tc, t => kc(t)) : e;
}
var J;
(e => {
  e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
})(J || (J = {}));
var vp = "tkn",
  bp = class {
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
      this._serverRootPath = se.join(t ?? "/", yp(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return se.join(this._serverRootPath, J.vscodeRemoteResource);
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
        return vt(o), e;
      }
      const t = e.authority;
      let i = this._hosts[t];
      i && i.indexOf(":") !== -1 && i.indexOf("[") === -1 && (i = `[${i}]`);
      const s = this._ports[t],
        n = this._connectionTokens[t];
      let r = `path=${encodeURIComponent(e.path)}`;
      return typeof n == "string" && (r += `&${vp}=${encodeURIComponent(n)}`), me.from({
        scheme: ef ? this._preferredWebSchema : J.vscodeRemoteResource,
        authority: `${i}:${s}`,
        path: this._remoteResourcesPath,
        query: r
      });
    }
  },
  Ac = new bp();
function yp(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var xc = "vscode-app",
  Nc = class br {
    asBrowserUri(t) {
      const i = this.toUri(t);
      return this.uriToBrowserUri(i);
    }
    uriToBrowserUri(t) {
      return t.scheme === J.vscodeRemote ? Ac.rewrite(t) : t.scheme === J.file && (kn || sf === `${J.vscodeFileResource}://${br.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: J.vscodeFileResource,
        authority: t.authority || br.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const i = this.toUri(t);
      return this.uriToFileUri(i);
    }
    uriToFileUri(t) {
      return t.scheme === J.vscodeFileResource ? t.with({
        scheme: J.file,
        authority: t.authority !== br.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (me.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const i = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(i)) return me.joinPath(me.parse(i, !0), t);
        const s = Nf(i, t);
        return me.file(s);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
Nc.FALLBACK_AUTHORITY = xc;
var wp = Nc,
  oo = new wp(),
  vv = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  bv = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  Ic;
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
  function s(r) {
    let o;
    typeof r == "string" ? o = new URL(r).searchParams : r instanceof URL ? o = r.searchParams : me.isUri(r) && (o = new URL(r.toString(!0)).searchParams);
    const a = o?.get(i);
    if (a) return t.get(a);
  }
  e.getHeadersFromQuery = s;
  function n(r, o, a) {
    if (!globalThis.crossOriginIsolated) return;
    const c = o && a ? "3" : a ? "2" : "1";
    r instanceof URLSearchParams ? r.set(i, c) : r[i] = c;
  }
  e.addSearchParam = n;
})(Ic || (Ic = {}));
function It(e) {
  return Rn(e, !0);
}
var ao = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, i = !1) {
      return e === t ? 0 : to(this.getComparisonKey(e, i), this.getComparisonKey(t, i));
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
        if (e.scheme === J.file) return bc(It(e), It(t), this._ignorePathCasing(e)) && e.query === t.query && (i || e.fragment === t.fragment);
        if (Rc(e.authority, t.authority)) return bc(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (i || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return me.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return _p(e) || e.authority;
    }
    basename(e) {
      return se.basename(e.path);
    }
    extname(e) {
      return se.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === J.file ? t = me.file(Rf(It(e))).path : (t = se.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === J.file ? t = me.file(xf(It(e))).path : t = se.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !Rc(e.authority, t.authority)) return;
      if (e.scheme === J.file) {
        const n = Lf(It(e), It(t));
        return At ? mc(n) : n;
      }
      let i = e.path || "/";
      const s = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let n = 0;
        for (const r = Math.min(i.length, s.length); n < r && !(i.charCodeAt(n) !== s.charCodeAt(n) && i.charAt(n).toLowerCase() !== s.charAt(n).toLowerCase()); n++);
        i = s.substr(0, n) + i.substr(n);
      }
      return se.relative(i, s);
    }
    resolvePath(e, t) {
      if (e.scheme === J.file) {
        const i = me.file(If(It(e), t));
        return e.with({
          authority: i.authority,
          path: i.path
        });
      }
      return t = Kf(t), e.with({
        path: se.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && Of(e, t);
    }
    hasTrailingPathSeparator(e, t = Ln) {
      if (e.scheme === J.file) {
        const i = It(e);
        return i.length > vc(i).length && i[i.length - 1] === t;
      } else {
        const i = e.path;
        return i.length > 1 && i.charCodeAt(i.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = Ln) {
      return Mc(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = Ln) {
      let i = !1;
      if (e.scheme === J.file) {
        const s = It(e);
        i = s !== void 0 && s.length === vc(s).length && s[s.length - 1] === t;
      } else {
        t = "/";
        const s = e.path;
        i = s.length === 1 && s.charCodeAt(s.length - 1) === 47;
      }
      return !i && !Mc(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  te = new ao(() => !1),
  yv = new ao(e => e.scheme === J.file ? !ic : !0),
  wv = new ao(e => !0),
  _v = te.isEqual.bind(te),
  Sv = te.isEqualOrParent.bind(te),
  Cv = te.getComparisonKey.bind(te),
  Dv = te.basenameOrAuthority.bind(te),
  _p = te.basename.bind(te),
  Ev = te.extname.bind(te),
  Sp = te.dirname.bind(te),
  kv = te.joinPath.bind(te),
  Tv = te.normalizePath.bind(te),
  Av = te.relativePath.bind(te),
  Lc = te.resolvePath.bind(te),
  xv = te.isAbsolutePath.bind(te),
  Rc = te.isEqualAuthority.bind(te),
  Mc = te.hasTrailingPathSeparator.bind(te),
  Nv = te.removeTrailingPathSeparator.bind(te),
  Iv = te.addTrailingPathSeparator.bind(te),
  Pc;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(i) {
    const s = new Map();
    i.path.substring(i.path.indexOf(";") + 1, i.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, c] = o.split(":");
      a && c && s.set(a, c);
    });
    const r = i.path.substring(0, i.path.indexOf(";"));
    return r && s.set(e.META_DATA_MIME, r), s;
  }
  e.parseMetaData = t;
})(Pc || (Pc = {}));
var Oc = Symbol("MicrotaskDelay");
function lo(e) {
  const t = new cc(),
    i = e(t.token);
  let s = !1;
  const n = new Promise((r, o) => {
    const a = t.token.onCancellationRequested(() => {
      s = !0, a.dispose(), o(new Et());
    });
    Promise.resolve(i).then(c => {
      a.dispose(), t.dispose(), s ? x1(c) && c.dispose() : r(c);
    }, c => {
      a.dispose(), t.dispose(), o(c);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(r, o) {
      return n.then(r, o);
    }
    catch(r) {
      return this.then(void 0, r);
    }
    finally(r) {
      return n.finally(r);
    }
  }();
}
var Cp = (e, t) => {
    let i = !0;
    const s = setTimeout(() => {
      i = !1, t();
    }, e);
    return {
      isTriggered: () => i,
      dispose: () => {
        clearTimeout(s), i = !1;
      }
    };
  },
  Dp = e => {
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
  co = class {
    constructor(e) {
      this.defaultDelay = e, this._isDisposed = !1, this.deferred = null, this.completionPromise = null, this.doResolve = null, this.doReject = null, this.task = null;
    }
    trigger(e, t = this.defaultDelay) {
      if (this._isDisposed) return Promise.reject(new Et());
      this.task = e, this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise((s, n) => {
        this.doResolve = s, this.doReject = n;
      }).then(() => {
        if (this.completionPromise = null, this.doResolve = null, this.task) {
          const s = this.task;
          return this.task = null, s();
        }
      }));
      const i = () => {
        this.deferred = null, this.doResolve?.(null);
      };
      return this.deferred = t === Oc ? Dp(i) : Cp(t, i), this.completionPromise;
    }
    isTriggered() {
      return !!this.deferred?.isTriggered();
    }
    cancel() {
      this.cancelTimeout(), this.completionPromise && (this.doReject?.(new Et()), this.completionPromise = null);
    }
    cancelTimeout() {
      this.deferred?.dispose(), this.deferred = null;
    }
    dispose() {
      this._isDisposed = !0, this.cancel();
    }
  };
function Pn(e, t) {
  return t ? new Promise((i, s) => {
    const n = setTimeout(() => {
        r.dispose(), i();
      }, e),
      r = t.onCancellationRequested(() => {
        clearTimeout(n), r.dispose(), s(new Et());
      });
  }) : lo(i => Pn(e, i));
}
function On(e, t = 0, i) {
  const s = setTimeout(() => {
      e(), i && n.dispose();
    }, t),
    n = re(() => {
      clearTimeout(s), i?.delete(n);
    });
  return i?.add(n), n;
}
var ho = class {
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
      if (this._isDisposed) throw new st("Calling 'cancelAndSet' on a disposed TimeoutTimer");
      this.cancel(), this._token = setTimeout(() => {
        this._token = -1, e();
      }, t);
    }
    setIfNotSet(e, t) {
      if (this._isDisposed) throw new st("Calling 'setIfNotSet' on a disposed TimeoutTimer");
      this._token === -1 && (this._token = setTimeout(() => {
        this._token = -1, e();
      }, t));
    }
  },
  Ep = class {
    constructor() {
      this.isDisposed = !1;
    }
    cancel() {
      this.disposable?.dispose(), this.disposable = void 0;
    }
    cancelAndSet(e, t, i = globalThis) {
      if (this.isDisposed) throw new st("Calling 'cancelAndSet' on a disposed IntervalTimer");
      this.cancel();
      const s = i.setInterval(() => {
        e();
      }, t);
      this.disposable = new De(), this.disposable.value = re(() => {
        i.clearInterval(s);
      });
    }
    dispose() {
      this.cancel(), this.isDisposed = !0;
    }
  },
  Fc = class {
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
  kp,
  uo;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? uo = (e, t, i) => {
    rf(() => {
      if (s) return;
      const n = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, n - Date.now());
        }
      }));
    });
    let s = !1;
    return {
      dispose() {
        s || (s = !0);
      }
    };
  } : uo = (e, t, i) => {
    const s = e.requestIdleCallback(t, typeof i == "number" ? {
      timeout: i
    } : void 0);
    let n = !1;
    return {
      dispose() {
        n || (n = !0, e.cancelIdleCallback(s));
      }
    };
  }, kp = (e, t) => uo(globalThis, e, t);
})();
var Bc;
(e => {
  async function t(s) {
    let n;
    const r = await Promise.all(s.map(o => o.then(a => a, a => {
      n || (n = a);
    })));
    if (typeof n < "u") throw n;
    return r;
  }
  e.settled = t;
  function i(s) {
    return new Promise(async (n, r) => {
      try {
        await s(n, r);
      } catch (o) {
        r(o);
      }
    });
  }
  e.withAsyncBody = i;
})(Bc || (Bc = {}));
var Hc = class ht {
  static fromArray(t) {
    return new ht(i => {
      i.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new ht(async i => {
      i.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new ht(async i => {
      await Promise.all(t.map(async s => i.emitOne(await s)));
    });
  }
  static merge(t) {
    return new ht(async i => {
      await Promise.all(t.map(async s => {
        for await (const n of s) i.emitOne(n);
      }));
    });
  }
  constructor(t, i) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = i, this._onStateChanged = new L(), queueMicrotask(async () => {
      const s = {
        emitOne: n => this.emitOne(n),
        emitMany: n => this.emitMany(n),
        reject: n => this.reject(n)
      };
      try {
        await Promise.resolve(t(s)), this.resolve();
      } catch (n) {
        this.reject(n);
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
          await x.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, i) {
    return new ht(async s => {
      for await (const n of t) s.emitOne(i(n));
    });
  }
  map(t) {
    return ht.map(this, t);
  }
  static filter(t, i) {
    return new ht(async s => {
      for await (const n of t) i(n) && s.emitOne(n);
    });
  }
  filter(t) {
    return ht.filter(this, t);
  }
  static coalesce(t) {
    return ht.filter(t, i => !!i);
  }
  coalesce() {
    return ht.coalesce(this);
  }
  static async toPromise(t) {
    const i = [];
    for await (const s of t) i.push(s);
    return i;
  }
  toPromise() {
    return ht.toPromise(this);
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
Hc.EMPTY = Hc.fromArray([]);
var {
    entries: Uc,
    setPrototypeOf: $c,
    isFrozen: Tp,
    getPrototypeOf: Ap,
    getOwnPropertyDescriptor: xp
  } = Object,
  {
    freeze: $e,
    seal: ot,
    create: zc
  } = Object,
  {
    apply: fo,
    construct: po
  } = typeof Reflect < "u" && Reflect;
$e || ($e = function (t) {
  return t;
}), ot || (ot = function (t) {
  return t;
}), fo || (fo = function (t, i, s) {
  return t.apply(i, s);
}), po || (po = function (t, i) {
  return new t(...i);
});
var Fn = et(Array.prototype.forEach),
  Wc = et(Array.prototype.pop),
  Ds = et(Array.prototype.push),
  Bn = et(String.prototype.toLowerCase),
  go = et(String.prototype.toString),
  Vc = et(String.prototype.match),
  Es = et(String.prototype.replace),
  Np = et(String.prototype.indexOf),
  Ip = et(String.prototype.trim),
  ft = et(Object.prototype.hasOwnProperty),
  ze = et(RegExp.prototype.test),
  ks = Lp(TypeError);
function et(e) {
  return function (t) {
    for (var i = arguments.length, s = new Array(i > 1 ? i - 1 : 0), n = 1; n < i; n++) s[n - 1] = arguments[n];
    return fo(e, t, s);
  };
}
function Lp(e) {
  return function () {
    for (var t = arguments.length, i = new Array(t), s = 0; s < t; s++) i[s] = arguments[s];
    return po(e, i);
  };
}
function X(e, t) {
  let i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Bn;
  $c && $c(e, null);
  let s = t.length;
  for (; s--;) {
    let n = t[s];
    if (typeof n == "string") {
      const r = i(n);
      r !== n && (Tp(t) || (t[s] = r), n = r);
    }
    e[n] = !0;
  }
  return e;
}
function Rp(e) {
  for (let t = 0; t < e.length; t++) ft(e, t) || (e[t] = null);
  return e;
}
function ci(e) {
  const t = zc(null);
  for (const [i, s] of Uc(e)) ft(e, i) && (Array.isArray(s) ? t[i] = Rp(s) : s && typeof s == "object" && s.constructor === Object ? t[i] = ci(s) : t[i] = s);
  return t;
}
function Ts(e, t) {
  for (; e !== null;) {
    const s = xp(e, t);
    if (s) {
      if (s.get) return et(s.get);
      if (typeof s.value == "function") return et(s.value);
    }
    e = Ap(e);
  }
  function i() {
    return null;
  }
  return i;
}
var Gc = $e(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]),
  mo = $e(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
  vo = $e(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]),
  Mp = $e(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]),
  bo = $e(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]),
  Pp = $e(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]),
  qc = $e(["#text"]),
  Kc = $e(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]),
  yo = $e(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]),
  Yc = $e(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]),
  Hn = $e(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
  Op = ot(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
  Fp = ot(/<%[\w\W]*|[\w\W]*%>/gm),
  Bp = ot(/\${[\w\W]*}/gm),
  Hp = ot(/^data-[\-\w.\u00B7-\uFFFF]/),
  Up = ot(/^aria-[\-\w]+$/),
  jc = ot(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
  $p = ot(/^(?:\w+script|data):/i),
  zp = ot(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
  Xc = ot(/^html$/i),
  Wp = ot(/^[a-z][.\w]*(-[.\w]+)+$/i),
  Zc = Object.freeze({
    __proto__: null,
    MUSTACHE_EXPR: Op,
    ERB_EXPR: Fp,
    TMPLIT_EXPR: Bp,
    DATA_ATTR: Hp,
    ARIA_ATTR: Up,
    IS_ALLOWED_URI: jc,
    IS_SCRIPT_OR_DATA: $p,
    ATTR_WHITESPACE: zp,
    DOCTYPE_NAME: Xc,
    CUSTOM_ELEMENT: Wp
  }),
  As = {
    element: 1,
    attribute: 2,
    text: 3,
    cdataSection: 4,
    entityReference: 5,
    entityNode: 6,
    progressingInstruction: 7,
    comment: 8,
    document: 9,
    documentType: 10,
    documentFragment: 11,
    notation: 12
  },
  Vp = function () {
    return typeof window > "u" ? null : window;
  },
  Gp = function (t, i) {
    if (typeof t != "object" || typeof t.createPolicy != "function") return null;
    let s = null;
    const n = "data-tt-policy-suffix";
    i && i.hasAttribute(n) && (s = i.getAttribute(n));
    const r = "dompurify" + (s ? "#" + s : "");
    try {
      return t.createPolicy(r, {
        createHTML(o) {
          return o;
        },
        createScriptURL(o) {
          return o;
        }
      });
    } catch {
      return console.warn("TrustedTypes policy " + r + " could not be created."), null;
    }
  };