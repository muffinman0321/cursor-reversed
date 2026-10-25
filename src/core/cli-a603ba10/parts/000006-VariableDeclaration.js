var Pi,
  Di,
  Ti,
  W,
  ce,
  Oi,
  Y,
  r1,
  Qe,
  s1,
  i1,
  Ye = E({
    "uri.js"() {
      "use strict";

      w(), le(), X(), tr(), ja(), Pi = /^\w[\w\d+.-]*$/, Di = /^\//, Ti = /^\/\//, W = "", ce = "/", Oi = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/, Y = class gr {
        static isUri(t) {
          return t instanceof gr ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
        }
        constructor(t, r, s, i, n, a = !1) {
          typeof t == "object" ? (this.scheme = t.scheme || W, this.authority = t.authority || W, this.path = t.path || W, this.query = t.query || W, this.fragment = t.fragment || W) : (this.scheme = Ua(t, a), this.authority = r || W, this.path = Ba(this.scheme, s || W), this.query = i || W, this.fragment = n || W, Wa(this, a));
        }
        get fsPath() {
          return Xt(this, !1);
        }
        with(t) {
          if (!t) return this;
          let {
            scheme: r,
            authority: s,
            path: i,
            query: n,
            fragment: a
          } = t;
          return r === void 0 ? r = this.scheme : r === null && (r = W), s === void 0 ? s = this.authority : s === null && (s = W), i === void 0 ? i = this.path : i === null && (i = W), n === void 0 ? n = this.query : n === null && (n = W), a === void 0 ? a = this.fragment : a === null && (a = W), r === this.scheme && s === this.authority && i === this.path && n === this.query && a === this.fragment ? this : new Qe(r, s, i, n, a);
        }
        static parse(t, r = !1) {
          const s = Oi.exec(t);
          return s ? new Qe(s[2] || W, er(s[4] || W), er(s[5] || W), er(s[7] || W), er(s[9] || W), r) : new Qe(W, W, W, W, W);
        }
        static file(t) {
          let r = W;
          if (V && (t = t.replace(/\\/g, ce)), t[0] === ce && t[1] === ce) {
            const s = t.indexOf(ce, 2);
            s === -1 ? (r = t.substring(2), t = ce) : (r = t.substring(2, s), t = t.substring(s) || ce);
          }
          return new Qe("file", r, t, W, W);
        }
        static from(t, r) {
          return new Qe(t.scheme, t.authority, t.path, t.query, t.fragment, r);
        }
        static joinPath(t, ...r) {
          if (!t.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
          let s;
          return V && t.scheme === "file" ? s = gr.file(q.join(Xt(t, !0), ...r)).path : s = F.join(t.path, ...r), t.with({
            path: s
          });
        }
        toString(t = !1) {
          return t1(this, t);
        }
        toJSON() {
          return this;
        }
        static revive(t) {
          if (t) {
            if (t instanceof gr) return t;
            {
              const r = new Qe(t);
              return r._formatted = t.external ?? null, r._fsPath = t._sep === r1 ? t.fsPath ?? null : null, r;
            }
          } else return t;
        }
        [Symbol.for("debug.description")]() {
          return `URI(${this.toString()})`;
        }
      }, r1 = V ? 1 : void 0, Qe = class extends Y {
        constructor() {
          super(...arguments), this._formatted = null, this._fsPath = null;
        }
        get fsPath() {
          return this._fsPath || (this._fsPath = Xt(this, !1)), this._fsPath;
        }
        toString(e = !1) {
          return e ? t1(this, !0) : (this._formatted || (this._formatted = t1(this, !1)), this._formatted);
        }
        toJSON() {
          const e = {
            $mid: 1
          };
          return this._fsPath && (e.fsPath = this._fsPath, e._sep = r1), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
        }
      }, s1 = {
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
      }, i1 = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
    }
  });
function Va(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var H,
  Li,
  Ri,
  xi,
  Ii,
  n1,
  Ni,
  Mi,
  za,
  Ga,
  Fi,
  tr = E({
    "network.js"() {
      "use strict";

      w(), Ue(), X(), Ke(), Ye(), le(), (e => {
        e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
      })(H || (H = {})), Li = "tkn", Ri = class {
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
          this._serverRootPath = F.join(t ?? "/", Va(e));
        }
        getServerRootPath() {
          return this._serverRootPath;
        }
        get _remoteResourcesPath() {
          return F.join(this._serverRootPath, H.vscodeRemoteResource);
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
          } catch (a) {
            return $t(a), e;
          }
          const t = e.authority;
          let r = this._hosts[t];
          r && r.indexOf(":") !== -1 && r.indexOf("[") === -1 && (r = `[${r}]`);
          const s = this._ports[t],
            i = this._connectionTokens[t];
          let n = `path=${encodeURIComponent(e.path)}`;
          return typeof i == "string" && (n += `&${Li}=${encodeURIComponent(i)}`), Y.from({
            scheme: Hs ? this._preferredWebSchema : H.vscodeRemoteResource,
            authority: `${r}:${s}`,
            path: this._remoteResourcesPath,
            query: n
          });
        }
      }, xi = new Ri(), Ii = "vscode-app", n1 = class _r {
        asBrowserUri(t) {
          const r = this.toUri(t);
          return this.uriToBrowserUri(r);
        }
        uriToBrowserUri(t) {
          return t.scheme === H.vscodeRemote ? xi.rewrite(t) : t.scheme === H.file && (Gs || Js === `${H.vscodeFileResource}://${_r.FALLBACK_AUTHORITY}`) ? t.with({
            scheme: H.vscodeFileResource,
            authority: t.authority || _r.FALLBACK_AUTHORITY,
            query: null,
            fragment: null
          }) : t;
        }
        asFileUri(t) {
          const r = this.toUri(t);
          return this.uriToFileUri(r);
        }
        uriToFileUri(t) {
          return t.scheme === H.vscodeFileResource ? t.with({
            scheme: H.file,
            authority: t.authority !== _r.FALLBACK_AUTHORITY ? t.authority : null,
            query: null,
            fragment: null
          }) : t;
        }
        toUri(t) {
          if (Y.isUri(t)) return t;
          if (globalThis._VSCODE_FILE_ROOT) {
            const r = globalThis._VSCODE_FILE_ROOT;
            if (/^\w[\w\d+.-]*:\/\//.test(r)) return Y.joinPath(Y.parse(r, !0), t);
            const s = Q(r, t);
            return Y.file(s);
          }
          throw new Error("Cannot determine URI for module id!");
        }
      }, n1.FALLBACK_AUTHORITY = Ii, Ni = n1, Mi = new Ni(), za = Object.freeze({
        "Cache-Control": "no-cache, no-store"
      }), Ga = Object.freeze({
        "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
      }), (e => {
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
          let a;
          typeof n == "string" ? a = new URL(n).searchParams : n instanceof URL ? a = n.searchParams : Y.isUri(n) && (a = new URL(n.toString(!0)).searchParams);
          const o = a?.get(r);
          if (o) return t.get(o);
        }
        e.getHeadersFromQuery = s;
        function i(n, a, o) {
          if (!globalThis.crossOriginIsolated) return;
          const l = a && o ? "3" : o ? "2" : "1";
          n instanceof URLSearchParams ? n.set(r, l) : n[r] = l;
        }
        e.addSearchParam = i;
      })(Fi || (Fi = {}));
    }
  });
function De(e) {
  return Xt(e, !0);
}
var rr,
  M,
  $i,
  Ha,
  Ka,
  Ja,
  Qa,
  Ya,
  ji,
  Za,
  Xa,
  o1,
  e2,
  t2,
  r2,
  s2,
  a1,
  l1,
  i2,
  n2,
  Wi,
  c1 = E({
    "resources.js"() {
      "use strict";

      w(), Je(), tr(), le(), X(), Ke(), Ye(), rr = class {
        constructor(e) {
          this._ignorePathCasing = e;
        }
        compare(e, t, r = !1) {
          return e === t ? 0 : Zr(this.getComparisonKey(e, r), this.getComparisonKey(t, r));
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
            if (e.scheme === H.file) return Pe(De(e), De(t), this._ignorePathCasing(e)) && e.query === t.query && (r || e.fragment === t.fragment);
            if (a1(e.authority, t.authority)) return Pe(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (r || e.fragment === t.fragment);
          }
          return !1;
        }
        joinPath(e, ...t) {
          return Y.joinPath(e, ...t);
        }
        basenameOrAuthority(e) {
          return ji(e) || e.authority;
        }
        basename(e) {
          return F.basename(e.path);
        }
        extname(e) {
          return F.extname(e.path);
        }
        dirname(e) {
          if (e.path.length === 0) return e;
          let t;
          return e.scheme === H.file ? t = Y.file(Ne(De(e))).path : (t = F.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
            path: t
          });
        }
        normalizePath(e) {
          if (!e.path.length) return e;
          let t;
          return e.scheme === H.file ? t = Y.file(Qt(De(e))).path : t = F.normalize(e.path), e.with({
            path: t
          });
        }
        relativePath(e, t) {
          if (e.scheme !== t.scheme || !a1(e.authority, t.authority)) return;
          if (e.scheme === H.file) {
            const i = li(De(e), De(t));
            return V ? vi(i) : i;
          }
          let r = e.path || "/";
          const s = t.path || "/";
          if (this._ignorePathCasing(e)) {
            let i = 0;
            for (const n = Math.min(r.length, s.length); i < n && !(r.charCodeAt(i) !== s.charCodeAt(i) && r.charAt(i).toLowerCase() !== s.charAt(i).toLowerCase()); i++);
            r = s.substr(0, i) + r.substr(i);
          }
          return F.relative(r, s);
        }
        resolvePath(e, t) {
          if (e.scheme === H.file) {
            const r = Y.file(Qr(De(e), t));
            return e.with({
              authority: r.authority,
              path: r.path
            });
          }
          return t = Oa(t), e.with({
            path: F.resolve(e.path, t)
          });
        }
        isAbsolutePath(e) {
          return !!e.path && e.path[0] === "/";
        }
        isEqualAuthority(e, t) {
          return e === t || e !== void 0 && t !== void 0 && e1(e, t);
        }
        hasTrailingPathSeparator(e, t = ie) {
          if (e.scheme === H.file) {
            const r = De(e);
            return r.length > wi(r).length && r[r.length - 1] === t;
          } else {
            const r = e.path;
            return r.length > 1 && r.charCodeAt(r.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
          }
        }
        removeTrailingPathSeparator(e, t = ie) {
          return l1(e, t) ? e.with({
            path: e.path.substr(0, e.path.length - 1)
          }) : e;
        }
        addTrailingPathSeparator(e, t = ie) {
          let r = !1;
          if (e.scheme === H.file) {
            const s = De(e);
            r = s !== void 0 && s.length === wi(s).length && s[s.length - 1] === t;
          } else {
            t = "/";
            const s = e.path;
            r = s.length === 1 && s.charCodeAt(s.length - 1) === 47;
          }
          return !r && !l1(e, t) ? e.with({
            path: e.path + "/"
          }) : e;
        }
      }, M = new rr(() => !1), $i = new rr(e => e.scheme === H.file ? !we : !0), Ha = new rr(e => !0), Ka = M.isEqual.bind(M), Ja = M.isEqualOrParent.bind(M), Qa = M.getComparisonKey.bind(M), Ya = M.basenameOrAuthority.bind(M), ji = M.basename.bind(M), Za = M.extname.bind(M), Xa = M.dirname.bind(M), o1 = M.joinPath.bind(M), e2 = M.normalizePath.bind(M), t2 = M.relativePath.bind(M), r2 = M.resolvePath.bind(M), s2 = M.isAbsolutePath.bind(M), a1 = M.isEqualAuthority.bind(M), l1 = M.hasTrailingPathSeparator.bind(M), i2 = M.removeTrailingPathSeparator.bind(M), n2 = M.addTrailingPathSeparator.bind(M), (e => {
        e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
        function t(r) {
          const s = new Map();
          r.path.substring(r.path.indexOf(";") + 1, r.path.lastIndexOf(";")).split(";").forEach(a => {
            const [o, l] = a.split(":");
            o && l && s.set(o, l);
          });
          const n = r.path.substring(0, r.path.indexOf(";"));
          return n && s.set(e.META_DATA_MIME, n), s;
        }
        e.parseMetaData = t;
      })(Wi || (Wi = {}));
    }
  }),
  o2,
  a2 = E({
    "symbols.js"() {
      "use strict";

      w(), o2 = Symbol("MicrotaskDelay");
    }
  });
function Ui(e) {
  return !!e && typeof e.then == "function";
}
function l2(e) {
  const t = new it(),
    r = e(t.token);
  let s = !1;
  const i = new Promise((n, a) => {
    const o = t.token.onCancellationRequested(() => {
      s = !0, o.dispose(), a(new ht());
    });
    Promise.resolve(r).then(l => {
      o.dispose(), t.dispose(), s ? Xo(l) && l.dispose() : n(l);
    }, l => {
      o.dispose(), t.dispose(), a(l);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(n, a) {
      return i.then(n, a);
    }
    catch(n) {
      return this.then(void 0, n);
    }
    finally(n) {
      return i.finally(n);
    }
  }();
}
function Bi(e, t) {
  return t ? new Promise((r, s) => {
    const i = setTimeout(() => {
        n.dispose(), r();
      }, e),
      n = t.onCancellationRequested(() => {
        clearTimeout(i), n.dispose(), s(new ht());
      });
  }) : l2(r => Bi(e, r));
}
var qi,
  u1,
  Vi,
  h1,
  zi,
  Gi,
  c2,
  f1,
  d1,
  Hi,
  p1,
  St = E({
    "async.js"() {
      "use strict";

      w(), Zt(), Ue(), qr(), et(), c1(), X(), a2(), Ct(), qi = class {
        constructor(e) {
          this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new ae();
        }
        whenIdle() {
          return this.size > 0 ? oe.toPromise(this.onDrained) : Promise.resolve();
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
      }, u1 = class extends qi {
        constructor() {
          super(1);
        }
      }, Vi = class {
        constructor() {
          this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
        }
        async whenDrained() {
          if (this.isDrained()) return;
          const e = new d1();
          return this.drainers.add(e), e.p;
        }
        isDrained() {
          for (const [, e] of this.queues) if (e.size > 0) return !1;
          return !0;
        }
        queueSize(e, t = M) {
          const r = t.getComparisonKey(e);
          return this.queues.get(r)?.size ?? 0;
        }
        queueFor(e, t, r = M) {
          if (this._isDisposed) return t();
          const s = r.getComparisonKey(e);
          let i = this.queues.get(s);
          if (!i) {
            i = new u1();
            const n = this.drainListenerCount++,
              a = oe.once(i.onDrained)(() => {
                i?.dispose(), this.queues.delete(s), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(n), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
              });
            this.drainListeners || (this.drainListeners = new Ss()), this.drainListeners.set(n, a), this.queues.set(s, i);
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
      }, h1 = class {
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
      }, zi = class extends h1 {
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
      }, Gi = class extends _e {
        constructor(e, t) {
          super(), this.options = e, this.handler = t, this.pendingWork = [], this.throttler = this._register(new Fr()), this.disposed = !1, this.lastExecutionTime = 0;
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
          for (const r of e) this.pendingWork.push(r);
          const t = Date.now() - this.lastExecutionTime;
          return !this.throttler.value && (!this.options.waitThrottleDelayBetweenWorkUnits || t >= this.options.throttleDelay) ? this.doWork() : !this.throttler.value && this.options.waitThrottleDelayBetweenWorkUnits && this.scheduleThrottler(Math.max(this.options.throttleDelay - t, 0)), !0;
        }
        doWork() {
          this.lastExecutionTime = Date.now(), this.handler(this.pendingWork.splice(0, this.options.maxWorkChunkSize)), this.pendingWork.length > 0 && this.scheduleThrottler();
        }
        scheduleThrottler(e = this.options.throttleDelay) {
          this.throttler.value = new h1(() => {
            this.throttler.clear(), this.doWork();
          }, e), this.throttler.value.schedule();
        }
        dispose() {
          super.dispose(), this.pendingWork.length = 0, this.disposed = !0;
        }
      }, (function () {
        typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? f1 = (e, t, r) => {
          Zs(() => {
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
        } : f1 = (e, t, r) => {
          const s = e.requestIdleCallback(t, typeof r == "number" ? {
            timeout: r
          } : void 0);
          let i = !1;
          return {
            dispose() {
              i || (i = !0, e.cancelIdleCallback(s));
            }
          };
        }, c2 = (e, t) => f1(globalThis, e, t);
      })(), d1 = class Ao {
        static fromPromise(t) {
          const r = new Ao();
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
          return this.error(new ht());
        }
      }, (e => {
        async function t(s) {
          let i;
          const n = await Promise.all(s.map(a => a.then(o => o, o => {
            i || (i = o);
          })));
          if (typeof i < "u") throw i;
          return n;
        }
        e.settled = t;
        function r(s) {
          return new Promise(async (i, n) => {
            try {
              await s(i, n);
            } catch (a) {
              n(a);
            }
          });
        }
        e.withAsyncBody = r;
      })(Hi || (Hi = {})), p1 = class he {
        static fromArray(t) {
          return new he(r => {
            r.emitMany(t);
          });
        }
        static fromPromise(t) {
          return new he(async r => {
            r.emitMany(await t);
          });
        }
        static fromPromisesResolveOrder(t) {
          return new he(async r => {
            await Promise.all(t.map(async s => r.emitOne(await s)));
          });
        }
        static merge(t) {
          return new he(async r => {
            await Promise.all(t.map(async s => {
              for await (const i of s) r.emitOne(i);
            }));
          });
        }
        constructor(t, r) {
          this._state = 0, this._results = [], this._error = null, this._onReturn = r, this._onStateChanged = new ae(), queueMicrotask(async () => {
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
                await oe.toPromise(this._onStateChanged.event);
              } while (!0);
            },
            return: async () => (this._onReturn?.(), {
              done: !0,
              value: void 0
            })
          };
        }
        static map(t, r) {
          return new he(async s => {
            for await (const i of t) s.emitOne(r(i));
          });
        }
        map(t) {
          return he.map(this, t);
        }
        static filter(t, r) {
          return new he(async s => {
            for await (const i of t) r(i) && s.emitOne(i);
          });
        }
        filter(t) {
          return he.filter(this, t);
        }
        static coalesce(t) {
          return he.filter(t, r => !!r);
        }
        coalesce() {
          return he.coalesce(this);
        }
        static async toPromise(t) {
          const r = [];
          for await (const s of t) r.push(s);
          return r;
        }
        toPromise() {
          return he.toPromise(this);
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
      }, p1.EMPTY = p1.fromArray([]);
    }
  });
function m1(e) {
  return u2(e, "NFC", Ki);
}
function u2(e, t, r) {
  if (!e) return e;
  const s = r.get(e);
  if (s) return s;
  let i;
  return Ji.test(e) ? i = e.normalize(t) : i = e, r.set(e, i), i;
}
var Ki,
  h2,
  Ji,
  Qi = E({
    "normalization.js"() {
      "use strict";

      w(), Tr(), Ki = new Wt(1e4), h2 = new Wt(1e4), Ji = /[^\u0000-\u0080]/;
    }
  });
import * as N from "fs";
import { tmpdir as f2 } from "os";
import { promisify as At } from "util";
async function Yi(e, t = 0, r) {
  if (Ia(e)) throw new Error("rimraf - will refuse to recursively delete root");
  return t === 0 ? g1(e) : d2(e, r);
}
async function d2(e, t = Et(f2())) {
  try {
    try {
      await N.promises.rename(e, t);
    } catch (r) {
      return r.code === "ENOENT" ? void 0 : g1(e);
    }
    g1(t).catch(r => {});
  } catch (r) {
    if (r.code !== "ENOENT") throw r;
  }
}
async function g1(e) {
  return N.promises.rm(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
async function sr(e, t) {
  return m2(await (t ? p2(e) : N.promises.readdir(e)));
}
async function p2(e) {
  try {
    return await N.promises.readdir(e, {
      withFileTypes: !0
    });
  } catch (s) {
    console.warn("[node.js fs] readdir with filetypes failed with error: ", s);
  }
  const t = [],
    r = await sr(e);
  for (const s of r) {
    let i = !1,
      n = !1,
      a = !1;
    try {
      const o = await N.promises.lstat(Q(e, s));
      i = o.isFile(), n = o.isDirectory(), a = o.isSymbolicLink();
    } catch (o) {
      console.warn("[node.js fs] unexpected error from lstat after readdir: ", o);
    }
    t.push({
      name: s,
      isFile: () => i,
      isDirectory: () => n,
      isSymbolicLink: () => a
    });
  }
  return t;
}
function m2(e) {
  return e.map(t => typeof t == "string" ? xe ? m1(t) : t : (t.name = xe ? m1(t.name) : t.name, t));
}
async function g2(e) {
  const t = await sr(e),
    r = [];
  for (const s of t) (await kt.existsDirectory(Q(e, s))) && r.push(s);
  return r;
}
function Zi(e, t = 1e3) {
  return new Promise(r => {
    let s = !1;
    const i = setInterval(() => {
      s || (s = !0, N.access(e, n => {
        s = !1, n && (clearInterval(i), r(void 0));
      }));
    }, t);
  });
}
function _2(e, t, r) {
  return nn.queueFor(Y.file(e), () => {
    const s = en(r);
    return new Promise((i, n) => y2(e, t, s, a => a ? n(a) : i()));
  }, $i);
}
function Xi(e) {
  ir = e;
}
function y2(e, t, r, s) {
  if (!ir) return N.writeFile(e, t, {
    mode: r.mode,
    flag: r.flag
  }, s);
  N.open(e, r.flag, r.mode, (i, n) => {
    if (i) return s(i);
    N.writeFile(n, t, a => {
      if (a) return N.close(n, () => s(a));
      N.fdatasync(n, o => (o && (console.warn("[node.js fs] fdatasync is now disabled for this session because it failed: ", o), Xi(!1)), N.close(n, l => s(l))));
    });
  });
}
function nt(e, t, r) {
  const s = en(r);
  if (!ir) return N.writeFileSync(e, t, {
    mode: s.mode,
    flag: s.flag
  });
  const i = N.openSync(e, s.flag, s.mode);
  try {
    N.writeFileSync(i, t);
    try {
      N.fdatasyncSync(i);
    } catch (n) {
      console.warn("[node.js fs] fdatasyncSync is now disabled for this session because it failed: ", n), Xi(!1);
    }
  } finally {
    N.closeSync(i);
  }
}
function en(e) {
  return e ? {
    mode: typeof e.mode == "number" ? e.mode : 438,
    flag: typeof e.flag == "string" ? e.flag : "w"
  } : {
    mode: 438,
    flag: "w"
  };
}
async function v2(e, t, r = 6e4) {
  if (e !== t) try {
    V && typeof r == "number" ? await tn(e, t, Date.now(), r) : await N.promises.rename(e, t);
  } catch (s) {
    if (e.toLowerCase() !== t.toLowerCase() && s.code === "EXDEV" || e.endsWith(".")) await rn(e, t, {
      preserveSymlinks: !1
    }), await Yi(e, 1);else throw s;
  }
}
async function tn(e, t, r, s, i = 0) {
  try {
    return await N.promises.rename(e, t);
  } catch (n) {
    if (n.code !== "EACCES" && n.code !== "EPERM" && n.code !== "EBUSY") throw n;
    if (Date.now() - r >= s) throw console.error(`[node.js fs] rename failed after ${i} retries with error: ${n}`), n;
    if (i === 0) {
      let a = !1;
      try {
        const {
          stat: o
        } = await kt.stat(t);
        o.isFile() || (a = !0);
      } catch {}
      if (a) throw n;
    }
    return await Bi(Math.min(100, i * 10)), tn(e, t, r, s, i + 1);
  }
}
async function rn(e, t, r) {
  return sn(e, t, {
    root: {
      source: e,
      target: t
    },
    options: r,
    handledSourcePaths: new Set()
  });
}
async function sn(e, t, r) {
  if (r.handledSourcePaths.has(e)) return;
  r.handledSourcePaths.add(e);
  const {
    stat: s,
    symbolicLink: i
  } = await kt.stat(e);
  if (i) {
    if (r.options.preserveSymlinks) try {
      return await C2(e, t, r);
    } catch {}
    if (i.dangling) return;
  }
  return s.isDirectory() ? w2(e, t, s.mode & _1, r) : b2(e, t, s.mode & _1);
}
async function w2(e, t, r, s) {
  await N.promises.mkdir(t, {
    recursive: !0,
    mode: r
  });
  const i = await sr(e);
  for (const n of i) await sn(Q(e, n), Q(t, n), s);
}
async function b2(e, t, r) {
  await N.promises.copyFile(e, t), await N.promises.chmod(t, r);
}
async function C2(e, t, r) {
  let s = await N.promises.readlink(e);
  Pe(s, r.root.source, !we) && (s = Q(r.root.target, s.substr(r.root.source.length + 1))), await N.promises.symlink(s, t);
}