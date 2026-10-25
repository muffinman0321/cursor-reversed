function q1(e, t, s) {
  let i,
    r = -1;
  for (let n = 0; n < e.length; n++) {
    const o = e.charCodeAt(n);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || s && o === 91 || s && o === 93 || s && o === 58) r !== -1 && (i += encodeURIComponent(e.substring(r, n)), r = -1), i !== void 0 && (i += e.charAt(n));else {
      i === void 0 && (i = e.substr(0, n));
      const a = $1[o];
      a !== void 0 ? (r !== -1 && (i += encodeURIComponent(e.substring(r, n)), r = -1), i += a) : r === -1 && (r = n);
    }
  }
  return r !== -1 && (i += encodeURIComponent(e.substring(r))), i !== void 0 ? i : e;
}
function uo(e) {
  let t;
  for (let s = 0; s < e.length; s++) {
    const i = e.charCodeAt(s);
    i === 35 || i === 63 ? (t === void 0 && (t = e.substr(0, s)), t += $1[i]) : t !== void 0 && (t += e[s]);
  }
  return t !== void 0 ? t : e;
}
function Pt(e, t) {
  let s;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? s = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? s = e.path.substr(1) : s = e.path[1].toLowerCase() + e.path.substr(2) : s = e.path, Y && (s = s.replace(/\//g, "\\")), s;
}
function ps(e, t) {
  const s = t ? uo : q1;
  let i = "",
    {
      scheme: r,
      authority: n,
      path: o,
      query: a,
      fragment: l
    } = e;
  if (r && (i += r, i += ":"), (n || r === "file") && (i += oe, i += oe), n) {
    let h = n.indexOf("@");
    if (h !== -1) {
      const u = n.substr(0, h);
      n = n.substr(h + 1), h = u.lastIndexOf(":"), h === -1 ? i += s(u, !1, !1) : (i += s(u.substr(0, h), !1, !1), i += ":", i += s(u.substr(h + 1), !1, !0)), i += "@";
    }
    n = n.toLowerCase(), h = n.lastIndexOf(":"), h === -1 ? i += s(n, !1, !0) : (i += s(n.substr(0, h), !1, !0), i += n.substr(h));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const h = o.charCodeAt(1);
      h >= 65 && h <= 90 && (o = `/${String.fromCharCode(h + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const h = o.charCodeAt(0);
      h >= 65 && h <= 90 && (o = `${String.fromCharCode(h + 32)}:${o.substr(2)}`);
    }
    i += s(o, !0, !1);
  }
  return a && (i += "?", i += s(a, !1, !1)), l && (i += "#", i += t ? l : q1(l, !1, !1)), i;
}
function M1(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + M1(e.substr(3)) : e;
  }
}
var N1 = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function St(e) {
  return e.match(N1) ? e.replace(N1, t => M1(t)) : e;
}
var B;
(e => {
  e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
})(B || (B = {}));
var fo = "tkn",
  go = class {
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
      this._serverRootPath = D.join(t ?? "/", mo(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return D.join(this._serverRootPath, B.vscodeRemoteResource);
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
      } catch (o) {
        return Qe(o), e;
      }
      const t = e.authority;
      let s = this._hosts[t];
      s && s.indexOf(":") !== -1 && s.indexOf("[") === -1 && (s = `[${s}]`);
      const i = this._ports[t],
        r = this._connectionTokens[t];
      let n = `path=${encodeURIComponent(e.path)}`;
      return typeof r == "string" && (n += `&${fo}=${encodeURIComponent(r)}`), U.from({
        scheme: ln ? this._preferredWebSchema : B.vscodeRemoteResource,
        authority: `${s}:${i}`,
        path: this._remoteResourcesPath,
        query: n
      });
    }
  },
  po = new go();
function mo(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var vo = "vscode-app",
  F1 = class jt {
    asBrowserUri(t) {
      const s = this.toUri(t);
      return this.uriToBrowserUri(s);
    }
    uriToBrowserUri(t) {
      return t.scheme === B.vscodeRemote ? po.rewrite(t) : t.scheme === B.file && (an || cn === `${B.vscodeFileResource}://${jt.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: B.vscodeFileResource,
        authority: t.authority || jt.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const s = this.toUri(t);
      return this.uriToFileUri(s);
    }
    uriToFileUri(t) {
      return t.scheme === B.vscodeFileResource ? t.with({
        scheme: B.file,
        authority: t.authority !== jt.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (U.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const s = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(s)) return U.joinPath(U.parse(s, !0), t);
        const i = te(s, t);
        return U.file(i);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
F1.FALLBACK_AUTHORITY = vo;
var _o = F1,
  y2 = new _o(),
  C2 = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  b2 = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  O1;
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
  function i(n) {
    let o;
    typeof n == "string" ? o = new URL(n).searchParams : n instanceof URL ? o = n.searchParams : U.isUri(n) && (o = new URL(n.toString(!0)).searchParams);
    const a = o?.get(s);
    if (a) return t.get(a);
  }
  e.getHeadersFromQuery = i;
  function r(n, o, a) {
    if (!globalThis.crossOriginIsolated) return;
    const l = o && a ? "3" : a ? "2" : "1";
    n instanceof URLSearchParams ? n.set(s, l) : n[s] = l;
  }
  e.addSearchParam = r;
})(O1 || (O1 = {}));
function me(e) {
  return Pt(e, !0);
}
var ms = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, s = !1) {
      return e === t ? 0 : hs(this.getComparisonKey(e, s), this.getComparisonKey(t, s));
    }
    isEqual(e, t, s = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, s) === this.getComparisonKey(t, s);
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
    isEqualOrParent(e, t, s = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === B.file) return ie(me(e), me(t), this._ignorePathCasing(e)) && e.query === t.query && (s || e.fragment === t.fragment);
        if (B1(e.authority, t.authority)) return ie(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (s || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return U.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return yo(e) || e.authority;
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
      return e.scheme === B.file ? t = U.file(ls(me(e))).path : (t = D.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === B.file ? t = U.file(Dt(me(e))).path : t = D.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !B1(e.authority, t.authority)) return;
      if (e.scheme === B.file) {
        const r = Ln(me(e), me(t));
        return Y ? D1(r) : r;
      }
      let s = e.path || "/";
      const i = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let r = 0;
        for (const n = Math.min(s.length, i.length); r < n && !(s.charCodeAt(r) !== i.charCodeAt(r) && s.charAt(r).toLowerCase() !== i.charAt(r).toLowerCase()); r++);
        s = i.substr(0, r) + s.substr(r);
      }
      return D.relative(s, i);
    }
    resolvePath(e, t) {
      if (e.scheme === B.file) {
        const s = U.file(An(me(e), t));
        return e.with({
          authority: s.authority,
          path: s.path
        });
      }
      return t = On(t), e.with({
        path: D.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && us(e, t);
    }
    hasTrailingPathSeparator(e, t = se) {
      if (e.scheme === B.file) {
        const s = me(e);
        return s.length > R1(s).length && s[s.length - 1] === t;
      } else {
        const s = e.path;
        return s.length > 1 && s.charCodeAt(s.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = se) {
      return z1(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = se) {
      let s = !1;
      if (e.scheme === B.file) {
        const i = me(e);
        s = i !== void 0 && i.length === R1(i).length && i[i.length - 1] === t;
      } else {
        t = "/";
        const i = e.path;
        s = i.length === 1 && i.charCodeAt(i.length - 1) === 47;
      }
      return !s && !z1(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  R = new ms(() => !1),
  wo = new ms(e => e.scheme === B.file ? !F : !0),
  E2 = new ms(e => !0),
  A2 = R.isEqual.bind(R),
  L2 = R.isEqualOrParent.bind(R),
  D2 = R.getComparisonKey.bind(R),
  R2 = R.basenameOrAuthority.bind(R),
  yo = R.basename.bind(R),
  P2 = R.extname.bind(R),
  S2 = R.dirname.bind(R),
  U1 = R.joinPath.bind(R),
  k2 = R.normalizePath.bind(R),
  I2 = R.relativePath.bind(R),
  T2 = R.resolvePath.bind(R),
  W2 = R.isAbsolutePath.bind(R),
  B1 = R.isEqualAuthority.bind(R),
  z1 = R.hasTrailingPathSeparator.bind(R),
  x2 = R.removeTrailingPathSeparator.bind(R),
  $2 = R.addTrailingPathSeparator.bind(R),
  H1;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(s) {
    const i = new Map();
    s.path.substring(s.path.indexOf(";") + 1, s.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, l] = o.split(":");
      a && l && i.set(a, l);
    });
    const n = s.path.substring(0, s.path.indexOf(";"));
    return n && i.set(e.META_DATA_MIME, n), i;
  }
  e.parseMetaData = t;
})(H1 || (H1 = {}));
var Co = Symbol("MicrotaskDelay");
function j1(e) {
  return !!e && typeof e.then == "function";
}
function vs(e) {
  const t = new Ne(),
    s = e(t.token);
  let i = !1;
  const r = new Promise((n, o) => {
    const a = t.token.onCancellationRequested(() => {
      i = !0, a.dispose(), o(new ae());
    });
    Promise.resolve(s).then(l => {
      a.dispose(), t.dispose(), i ? qr(l) && l.dispose() : n(l);
    }, l => {
      a.dispose(), t.dispose(), o(l);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(n, o) {
      return r.then(n, o);
    }
    catch(n) {
      return this.then(void 0, n);
    }
    finally(n) {
      return r.finally(n);
    }
  }();
}
var bo = class {
    constructor() {
      this.isDisposed = !1, this.activePromise = null, this.queuedPromise = null, this.queuedPromiseFactory = null;
    }
    queue(e) {
      if (this.isDisposed) return Promise.reject(new Error("Throttler is disposed"));
      if (this.activePromise) {
        if (this.queuedPromiseFactory = e, !this.queuedPromise) {
          const t = () => {
            if (this.queuedPromise = null, this.isDisposed) return;
            const s = this.queue(this.queuedPromiseFactory);
            return this.queuedPromiseFactory = null, s;
          };
          this.queuedPromise = new Promise(s => {
            this.activePromise.then(t, t).then(s);
          });
        }
        return new Promise((t, s) => {
          this.queuedPromise.then(t, s);
        });
      }
      return this.activePromise = e(), new Promise((t, s) => {
        this.activePromise.then(i => {
          this.activePromise = null, t(i);
        }, i => {
          this.activePromise = null, s(i);
        });
      });
    }
    dispose() {
      this.isDisposed = !0;
    }
  },
  Eo = (e, t) => {
    let s = !0;
    const i = setTimeout(() => {
      s = !1, t();
    }, e);
    return {
      isTriggered: () => s,
      dispose: () => {
        clearTimeout(i), s = !1;
      }
    };
  },
  Ao = e => {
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
  Lo = class {
    constructor(e) {
      this.defaultDelay = e, this._isDisposed = !1, this.deferred = null, this.completionPromise = null, this.doResolve = null, this.doReject = null, this.task = null;
    }
    trigger(e, t = this.defaultDelay) {
      if (this._isDisposed) return Promise.reject(new ae());
      this.task = e, this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise((i, r) => {
        this.doResolve = i, this.doReject = r;
      }).then(() => {
        if (this.completionPromise = null, this.doResolve = null, this.task) {
          const i = this.task;
          return this.task = null, i();
        }
      }));
      const s = () => {
        this.deferred = null, this.doResolve?.(null);
      };
      return this.deferred = t === Co ? Ao(s) : Eo(t, s), this.completionPromise;
    }
    isTriggered() {
      return !!this.deferred?.isTriggered();
    }
    cancel() {
      this.cancelTimeout(), this.completionPromise && (this.doReject?.(new ae()), this.completionPromise = null);
    }
    cancelTimeout() {
      this.deferred?.dispose(), this.deferred = null;
    }
    dispose() {
      this._isDisposed = !0, this.cancel();
    }
  },
  Do = class {
    constructor(e) {
      this.delayer = new Lo(e), this.throttler = new bo();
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
  };
function K1(e, t) {
  return t ? new Promise((s, i) => {
    const r = setTimeout(() => {
        n.dispose(), s();
      }, e),
      n = t.onCancellationRequested(() => {
        clearTimeout(r), n.dispose(), i(new ae());
      });
  }) : vs(s => K1(e, s));
}
function Ro(e, t = 0, s) {
  const i = setTimeout(() => {
      e(), s && r.dispose();
    }, t),
    r = G(() => {
      clearTimeout(i), s?.delete(r);
    });
  return s?.add(r), r;
}
var Po = class {
    constructor(e) {
      this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new W();
    }
    whenIdle() {
      return this.size > 0 ? x.toPromise(this.onDrained) : Promise.resolve();
    }
    get onDrained() {
      return this._onDrained.event;
    }
    get size() {
      return this._size;
    }
    queue(e) {
      if (this._isDisposed) throw new Error("Object has been disposed");
      return this._size++, new Promise((t, s) => {
        this.outstandingPromises.push({
          factory: e,
          c: t,
          e: s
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
  So = class extends Po {
    constructor() {
      super(1);
    }
  },
  ko = class {
    constructor() {
      this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
    }
    async whenDrained() {
      if (this.isDrained()) return;
      const e = new He();
      return this.drainers.add(e), e.p;
    }
    isDrained() {
      for (const [, e] of this.queues) if (e.size > 0) return !1;
      return !0;
    }
    queueSize(e, t = R) {
      const s = t.getComparisonKey(e);
      return this.queues.get(s)?.size ?? 0;
    }
    queueFor(e, t, s = R) {
      if (this._isDisposed) return t();
      const i = s.getComparisonKey(e);
      let r = this.queues.get(i);
      if (!r) {
        r = new So();
        const n = this.drainListenerCount++,
          o = x.once(r.onDrained)(() => {
            r?.dispose(), this.queues.delete(i), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(n), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
          });
        this.drainListeners || (this.drainListeners = new r1()), this.drainListeners.set(n, o), this.queues.set(i, r);
      }
      return r.queue(t);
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
  kt = class {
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
  _s = class extends kt {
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
  ws = class extends ee {
    constructor(e, t) {
      super(), this.options = e, this.handler = t, this.pendingWork = [], this.throttler = this._register(new Ce()), this.disposed = !1, this.lastExecutionTime = 0;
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
      for (const s of e) this.pendingWork.push(s);
      const t = Date.now() - this.lastExecutionTime;
      return !this.throttler.value && (!this.options.waitThrottleDelayBetweenWorkUnits || t >= this.options.throttleDelay) ? this.doWork() : !this.throttler.value && this.options.waitThrottleDelayBetweenWorkUnits && this.scheduleThrottler(Math.max(this.options.throttleDelay - t, 0)), !0;
    }
    doWork() {
      this.lastExecutionTime = Date.now(), this.handler(this.pendingWork.splice(0, this.options.maxWorkChunkSize)), this.pendingWork.length > 0 && this.scheduleThrottler();
    }
    scheduleThrottler(e = this.options.throttleDelay) {
      this.throttler.value = new kt(() => {
        this.throttler.clear(), this.doWork();
      }, e), this.throttler.value.schedule();
    }
    dispose() {
      super.dispose(), this.pendingWork.length = 0, this.disposed = !0;
    }
  },
  Io,
  ys;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? ys = (e, t, s) => {
    fn(() => {
      if (i) return;
      const r = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, r - Date.now());
        }
      }));
    });
    let i = !1;
    return {
      dispose() {
        i || (i = !0);
      }
    };
  } : ys = (e, t, s) => {
    const i = e.requestIdleCallback(t, typeof s == "number" ? {
      timeout: s
    } : void 0);
    let r = !1;
    return {
      dispose() {
        r || (r = !0, e.cancelIdleCallback(i));
      }
    };
  }, Io = (e, t) => ys(globalThis, e, t);
})();
var He = class Vi {
    static fromPromise(t) {
      const s = new Vi();
      return s.settleWith(t), s;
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
      this.p = new Promise((t, s) => {
        this.completeCallback = t, this.errorCallback = s;
      });
    }
    complete(t) {
      return new Promise(s => {
        this.completeCallback(t), this.outcome = {
          outcome: 0,
          value: t
        }, s();
      });
    }
    error(t) {
      return new Promise(s => {
        this.errorCallback(t), this.outcome = {
          outcome: 1,
          value: t
        }, s();
      });
    }
    settleWith(t) {
      return t.then(s => this.complete(s), s => this.error(s));
    }
    cancel() {
      return this.error(new ae());
    }
  },
  It;
(e => {
  async function t(i) {
    let r;
    const n = await Promise.all(i.map(o => o.then(a => a, a => {
      r || (r = a);
    })));
    if (typeof r < "u") throw r;
    return n;
  }
  e.settled = t;
  function s(i) {
    return new Promise(async (r, n) => {
      try {
        await i(r, n);
      } catch (o) {
        n(o);
      }
    });
  }
  e.withAsyncBody = s;
})(It || (It = {}));
var G1 = class re {
  static fromArray(t) {
    return new re(s => {
      s.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new re(async s => {
      s.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new re(async s => {
      await Promise.all(t.map(async i => s.emitOne(await i)));
    });
  }
  static merge(t) {
    return new re(async s => {
      await Promise.all(t.map(async i => {
        for await (const r of i) s.emitOne(r);
      }));
    });
  }
  constructor(t, s) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = s, this._onStateChanged = new W(), queueMicrotask(async () => {
      const i = {
        emitOne: r => this.emitOne(r),
        emitMany: r => this.emitMany(r),
        reject: r => this.reject(r)
      };
      try {
        await Promise.resolve(t(i)), this.resolve();
      } catch (r) {
        this.reject(r);
      } finally {
        i.emitOne = void 0, i.emitMany = void 0, i.reject = void 0;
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
  static map(t, s) {
    return new re(async i => {
      for await (const r of t) i.emitOne(s(r));
    });
  }
  map(t) {
    return re.map(this, t);
  }
  static filter(t, s) {
    return new re(async i => {
      for await (const r of t) s(r) && i.emitOne(r);
    });
  }
  filter(t) {
    return re.filter(this, t);
  }
  static coalesce(t) {
    return re.filter(t, s => !!s);
  }
  coalesce() {
    return re.coalesce(this);
  }
  static async toPromise(t) {
    const s = [];
    for await (const i of t) s.push(i);
    return s;
  }
  toPromise() {
    return re.toPromise(this);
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
G1.EMPTY = G1.fromArray([]);
function To(e, t, s) {
  let i = null,
    r = null;
  if (typeof s.value == "function" ? (i = "value", r = s.value, r.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof s.get == "function" && (i = "get", r = s.get), !r) throw new Error("not supported");
  const n = `$memoize$${t}`;
  s[i] = function (...o) {
    return this.hasOwnProperty(n) || Object.defineProperty(this, n, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: r.apply(this, o)
    }), this[n];
  };
}
var Wo = Object.prototype.hasOwnProperty;
function Tt(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return U.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let s = 0; s < e.length; ++s) {
    const i = e[s];
    if (i !== null && typeof i == "object") {
      const r = Tt(i, t + 1);
      r !== i && (e[s] = r);
    }
  } else {
    if (e instanceof Q || e instanceof Uint8Array) return e;
    for (const s in e) if (Wo.call(e, s)) {
      const i = e[s];
      if (i !== null && typeof i == "object") {
        const r = Tt(i, t + 1);
        r !== i && (e[s] = r);
      }
    }
  }
  return e;
}
var V1 = 50,
  Q1 = !1,
  J1;
function ke(e) {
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
function nt(e) {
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
function Ie(e) {
  let t = 0;
  for (let s = 0;; s += 7) {
    const i = e.readUInt8();
    if (t |= (i & 127) << s, !(i & 128)) return t;
  }
}
function Te(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let s = t & 127;
    t = t >>> 7, t > 0 && (s |= 128), e.writeUInt8(s);
  } while (t !== 0);
}
var Cs = class {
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
  Y1 = 4 * 1024,
  xo = 512 * 1024,
  $o = 64 * 1024,
  ot,
  X1 = Q.alloc(0),
  Z1 = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, ot ? (this.data = ot, ot = void 0) : this.data = Q.alloc(Y1);
    }
    get buffer() {
      if (!this.fragments) {
        const e = Q.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), Q.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const t = this.length + e;
      if (t <= this.data.byteLength) return;
      let s = Math.max(this.data.byteLength * 2, Y1);
      for (; s < t;) s *= 2;
      const i = Q.alloc(s);
      this.length > 0 && i.set(this.data.slice(0, this.length), 0), this.data = i;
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
      if (e.byteLength < $o) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !ot && this.data.byteLength <= xo && this.data !== X1 && (ot = this.data), this.data = X1, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  ei = typeof Buffer < "u",
  qo = 64 * 1024,
  Mo = 8;
function No(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof Q || e instanceof Uint8Array || ei && Buffer.isBuffer(e));
}
function Fo(e) {
  if (e.length < Mo) return !1;
  for (let t = 0; t < e.length; t++) if (!No(e[t])) return !1;
  return !0;
}
function bs(e, t) {
  if (t.length >= qo) {
    const s = Q.fromString(t);
    Te(e, s.byteLength), e.writeReference(s);
    return;
  }
  Q.withPooledString(t, s => {
    Te(e, s.byteLength), e.write(s);
  });
}
function at(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), bs(e, t);else if (ei && Buffer.isBuffer(t)) e.writeUInt8(2), Te(e, t.byteLength), e.writeReference(Q.wrap(t));else if (t instanceof Q) e.writeUInt8(3), Te(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (Fo(t)) {
      const s = JSON.stringify(t);
      e.writeUInt8(5), bs(e, s);
      return;
    }
    e.writeUInt8(4), Te(e, t.length);
    for (const s of t) at(e, s);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), Te(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), Te(e, t.length), e.writeReference(Q.wrap(t));else {
    const s = JSON.stringify(t);
    e.writeUInt8(5), bs(e, s);
  }
}
function je(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(Ie(e)).toString();
    case 2:
      return e.read(Ie(e)).buffer;
    case 3:
      return e.read(Ie(e));
    case 7:
      return e.read(Ie(e)).buffer;
    case 4:
      {
        const s = Ie(e),
          i = [];
        for (let r = 0; r < s; r++) i.push(je(e));
        return i;
      }
    case 5:
      return JSON.parse(e.read(Ie(e)).toString());
    case 6:
      return Ie(e);
  }
}