(n => {
  n.inMemory = "inmemory", n.vscode = "vscode", n.internal = "private", n.walkThrough = "walkThrough", n.walkThroughSnippet = "walkThroughSnippet", n.http = "http", n.https = "https", n.file = "file", n.git = "git", n.mailto = "mailto", n.untitled = "untitled", n.data = "data", n.command = "command", n.vscodeRemote = "vscode-remote", n.vscodeRemoteResource = "vscode-remote-resource", n.vscodeManagedRemoteResource = "vscode-managed-remote-resource", n.vscodeUserData = "vscode-userdata", n.vscodeCustomEditor = "vscode-custom-editor", n.vscodeNotebook = "vscode-notebook", n.vscodeNotebookCell = "vscode-notebook-cell", n.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", n.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", n.vscodeNotebookCellOutput = "vscode-notebook-cell-output", n.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", n.vscodeNotebookMetadata = "vscode-notebook-metadata", n.vscodeInteractiveInput = "vscode-interactive-input", n.vscodeSettings = "vscode-settings", n.vscodeWorkspaceTrust = "vscode-workspace-trust", n.vscodeTerminal = "vscode-terminal", n.terminal = "terminal", n.vscodeChatCodeBlock = "vscode-chat-code-block", n.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", n.vscodeChatSesssion = "vscode-chat-editor", n.webviewPanel = "webview-panel", n.vscodeWebview = "vscode-webview", n.extension = "extension", n.aiChat = "cursor.aichat", n.contextObject = "cursor.context-object", n.composer = "cursor.composer", n.aiSettings = "cursor.aisettings", n.tinderDiffEditor = "cursor.tinderdiffeditor", n.vscodeFileResource = "vscode-file", n.cursorRpcDevtools = "cursor-rpc-devtools", n.tmp = "tmp", n.vsls = "vsls", n.vscodeSourceControl = "vscode-scm", n.commentsInput = "comment", n.codeSetting = "code-setting", n.cursorDev = "cursor-dev-utils", n.outputChannel = "output", n.accessibleView = "accessible-view", n.backgroundComposer = "cursor.backgroundcomposer", n.cursorAgent = "cursor.agent", n.bugbot = "cursor.bugbot", n.backgroundComposerPeek = "background-composer-peek", n.cursorPlan = "cursor-plan", n.cursorWorker = "cursor-worker", n.reviewChanges = "cursor.reviewchanges", n.cursorBlame = "cursor.blame", n.cursorFileBlame = "cursor.fileblame";
})(Schemas || (Schemas = {}));
var connectionTokenQueryName = "tkn",
  RemoteAuthoritiesImpl = class {
    constructor() {
      this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
    }
    setPreferredWebSchema(n) {
      this._preferredWebSchema = n;
    }
    setDelegate(n) {
      this._delegate = n;
    }
    setServerRootPath(n, e) {
      this._serverRootPath = posix.join(e ?? "/", getServerProductSegment(n));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return posix.join(this._serverRootPath, Schemas.vscodeRemoteResource);
    }
    set(n, e, t) {
      this._hosts[n] = e, this._ports[n] = t;
    }
    setConnectionToken(n, e) {
      this._connectionTokens[n] = e;
    }
    getPreferredWebSchema() {
      return this._preferredWebSchema;
    }
    rewrite(n) {
      if (this._delegate) try {
        return this._delegate(n);
      } catch (o) {
        return onUnexpectedError(o), n;
      }
      const e = n.authority;
      let t = this._hosts[e];
      t && t.indexOf(":") !== -1 && t.indexOf("[") === -1 && (t = `[${t}]`);
      const a = this._ports[e],
        s = this._connectionTokens[e];
      let r = `path=${encodeURIComponent(n.path)}`;
      return typeof s == "string" && (r += `&${connectionTokenQueryName}=${encodeURIComponent(s)}`), URI.from({
        scheme: isWeb ? this._preferredWebSchema : Schemas.vscodeRemoteResource,
        authority: `${t}:${a}`,
        path: this._remoteResourcesPath,
        query: r
      });
    }
  },
  RemoteAuthorities = new RemoteAuthoritiesImpl();
function getServerProductSegment(n) {
  return `${n.quality ?? "oss"}-${n.commit ?? "dev"}`;
}
var VSCODE_AUTHORITY = "vscode-app",
  _FileAccessImpl = class nn {
    asBrowserUri(e) {
      const t = this.toUri(e);
      return this.uriToBrowserUri(t);
    }
    uriToBrowserUri(e) {
      return e.scheme === Schemas.vscodeRemote ? RemoteAuthorities.rewrite(e) : e.scheme === Schemas.file && (isNative || webWorkerOrigin === `${Schemas.vscodeFileResource}://${nn.FALLBACK_AUTHORITY}`) ? e.with({
        scheme: Schemas.vscodeFileResource,
        authority: e.authority || nn.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : e;
    }
    asFileUri(e) {
      const t = this.toUri(e);
      return this.uriToFileUri(t);
    }
    uriToFileUri(e) {
      return e.scheme === Schemas.vscodeFileResource ? e.with({
        scheme: Schemas.file,
        authority: e.authority !== nn.FALLBACK_AUTHORITY ? e.authority : null,
        query: null,
        fragment: null
      }) : e;
    }
    toUri(e) {
      if (URI.isUri(e)) return e;
      if (globalThis._VSCODE_FILE_ROOT) {
        const t = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(t)) return URI.joinPath(URI.parse(t, !0), e);
        const a = join(t, e);
        return URI.file(a);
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
(n => {
  const e = new Map([["1", {
    "Cross-Origin-Opener-Policy": "same-origin"
  }], ["2", {
    "Cross-Origin-Embedder-Policy": "require-corp"
  }], ["3", {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp"
  }]]);
  n.CoopAndCoep = Object.freeze(e.get("3"));
  const t = "vscode-coi";
  function a(r) {
    let o;
    typeof r == "string" ? o = new URL(r).searchParams : r instanceof URL ? o = r.searchParams : URI.isUri(r) && (o = new URL(r.toString(!0)).searchParams);
    const i = o?.get(t);
    if (i) return e.get(i);
  }
  n.getHeadersFromQuery = a;
  function s(r, o, i) {
    if (!globalThis.crossOriginIsolated) return;
    const l = o && i ? "3" : i ? "2" : "1";
    r instanceof URLSearchParams ? r.set(t, l) : r[t] = l;
  }
  n.addSearchParam = s;
})(COI || (COI = {}));
function originalFSPath(n) {
  return uriToFsPath(n, !0);
}
var ExtUri = class {
    constructor(n) {
      this._ignorePathCasing = n;
    }
    compare(n, e, t = !1) {
      return n === e ? 0 : compare(this.getComparisonKey(n, t), this.getComparisonKey(e, t));
    }
    isEqual(n, e, t = !1) {
      return n === e ? !0 : !n || !e ? !1 : this.getComparisonKey(n, t) === this.getComparisonKey(e, t);
    }
    getComparisonKey(n, e = !1) {
      return n.with({
        path: this._ignorePathCasing(n) ? n.path.toLowerCase() : void 0,
        fragment: e ? null : void 0
      }).toString();
    }
    ignorePathCasing(n) {
      return this._ignorePathCasing(n);
    }
    isEqualOrParent(n, e, t = !1) {
      if (n.scheme === e.scheme) {
        if (n.scheme === Schemas.file) return isEqualOrParent(originalFSPath(n), originalFSPath(e), this._ignorePathCasing(n)) && n.query === e.query && (t || n.fragment === e.fragment);
        if (isEqualAuthority(n.authority, e.authority)) return isEqualOrParent(n.path, e.path, this._ignorePathCasing(n), "/") && n.query === e.query && (t || n.fragment === e.fragment);
      }
      return !1;
    }
    joinPath(n, ...e) {
      return URI.joinPath(n, ...e);
    }
    basenameOrAuthority(n) {
      return basename2(n) || n.authority;
    }
    basename(n) {
      return posix.basename(n.path);
    }
    extname(n) {
      return posix.extname(n.path);
    }
    dirname(n) {
      if (n.path.length === 0) return n;
      let e;
      return n.scheme === Schemas.file ? e = URI.file(dirname(originalFSPath(n))).path : (e = posix.dirname(n.path), n.authority && e.length && e.charCodeAt(0) !== 47 && (console.error(`dirname("${n.toString})) resulted in a relative path`), e = "/")), n.with({
        path: e
      });
    }
    normalizePath(n) {
      if (!n.path.length) return n;
      let e;
      return n.scheme === Schemas.file ? e = URI.file(normalize(originalFSPath(n))).path : e = posix.normalize(n.path), n.with({
        path: e
      });
    }
    relativePath(n, e) {
      if (n.scheme !== e.scheme || !isEqualAuthority(n.authority, e.authority)) return;
      if (n.scheme === Schemas.file) {
        const s = relative(originalFSPath(n), originalFSPath(e));
        return isWindows ? toSlashes(s) : s;
      }
      let t = n.path || "/";
      const a = e.path || "/";
      if (this._ignorePathCasing(n)) {
        let s = 0;
        for (const r = Math.min(t.length, a.length); s < r && !(t.charCodeAt(s) !== a.charCodeAt(s) && t.charAt(s).toLowerCase() !== a.charAt(s).toLowerCase()); s++);
        t = a.substr(0, s) + t.substr(s);
      }
      return posix.relative(t, a);
    }
    resolvePath(n, e) {
      if (n.scheme === Schemas.file) {
        const t = URI.file(resolve(originalFSPath(n), e));
        return n.with({
          authority: t.authority,
          path: t.path
        });
      }
      return e = toPosixPath(e), n.with({
        path: posix.resolve(n.path, e)
      });
    }
    isAbsolutePath(n) {
      return !!n.path && n.path[0] === "/";
    }
    isEqualAuthority(n, e) {
      return n === e || n !== void 0 && e !== void 0 && equalsIgnoreCase(n, e);
    }
    hasTrailingPathSeparator(n, e = sep) {
      if (n.scheme === Schemas.file) {
        const t = originalFSPath(n);
        return t.length > getRoot(t).length && t[t.length - 1] === e;
      } else {
        const t = n.path;
        return t.length > 1 && t.charCodeAt(t.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(n.fsPath);
      }
    }
    removeTrailingPathSeparator(n, e = sep) {
      return hasTrailingPathSeparator(n, e) ? n.with({
        path: n.path.substr(0, n.path.length - 1)
      }) : n;
    }
    addTrailingPathSeparator(n, e = sep) {
      let t = !1;
      if (n.scheme === Schemas.file) {
        const a = originalFSPath(n);
        t = a !== void 0 && a.length === getRoot(a).length && a[a.length - 1] === e;
      } else {
        e = "/";
        const a = n.path;
        t = a.length === 1 && a.charCodeAt(a.length - 1) === 47;
      }
      return !t && !hasTrailingPathSeparator(n, e) ? n.with({
        path: n.path + "/"
      }) : n;
    }
  },
  extUri = new ExtUri(() => !1),
  extUriBiasedIgnorePathCase = new ExtUri(n => n.scheme === Schemas.file ? !isLinux : !0),
  extUriIgnorePathCase = new ExtUri(n => !0),
  isEqual = extUri.isEqual.bind(extUri),
  isEqualOrParent2 = extUri.isEqualOrParent.bind(extUri),
  getComparisonKey = extUri.getComparisonKey.bind(extUri),
  basenameOrAuthority = extUri.basenameOrAuthority.bind(extUri),
  basename2 = extUri.basename.bind(extUri),
  extname2 = extUri.extname.bind(extUri),
  dirname2 = extUri.dirname.bind(extUri),
  joinPath = extUri.joinPath.bind(extUri),
  normalizePath = extUri.normalizePath.bind(extUri),
  relativePath = extUri.relativePath.bind(extUri),
  resolvePath = extUri.resolvePath.bind(extUri),
  isAbsolutePath = extUri.isAbsolutePath.bind(extUri),
  isEqualAuthority = extUri.isEqualAuthority.bind(extUri),
  hasTrailingPathSeparator = extUri.hasTrailingPathSeparator.bind(extUri),
  removeTrailingPathSeparator = extUri.removeTrailingPathSeparator.bind(extUri),
  addTrailingPathSeparator = extUri.addTrailingPathSeparator.bind(extUri),
  DataUri;
(n => {
  n.META_DATA_LABEL = "label", n.META_DATA_DESCRIPTION = "description", n.META_DATA_SIZE = "size", n.META_DATA_MIME = "mime";
  function e(t) {
    const a = new Map();
    t.path.substring(t.path.indexOf(";") + 1, t.path.lastIndexOf(";")).split(";").forEach(o => {
      const [i, l] = o.split(":");
      i && l && a.set(i, l);
    });
    const r = t.path.substring(0, t.path.indexOf(";"));
    return r && a.set(n.META_DATA_MIME, r), a;
  }
  n.parseMetaData = e;
})(DataUri || (DataUri = {}));
var MicrotaskDelay = Symbol("MicrotaskDelay");
function createCancelablePromise(n) {
  const e = new CancellationTokenSource(),
    t = n(e.token);
  let a = !1;
  const s = new Promise((r, o) => {
    const i = e.token.onCancellationRequested(() => {
      a = !0, i.dispose(), o(new CancellationError());
    });
    Promise.resolve(t).then(l => {
      i.dispose(), e.dispose(), a ? isDisposable(l) && l.dispose() : r(l);
    }, l => {
      i.dispose(), e.dispose(), o(l);
    });
  });
  return new class {
    cancel() {
      e.cancel(), e.dispose();
    }
    then(r, o) {
      return s.then(r, o);
    }
    catch(r) {
      return this.then(void 0, r);
    }
    finally(r) {
      return s.finally(r);
    }
  }();
}
var Sequencer = class {
  constructor() {
    this.current = Promise.resolve(null);
  }
  queue(n) {
    return this.current = this.current.then(() => n(), () => n());
  }
};
function disposableTimeout(n, e = 0, t) {
  const a = setTimeout(() => {
      n(), t && s.dispose();
    }, e),
    s = toDisposable(() => {
      clearTimeout(a), t?.delete(s);
    });
  return t?.add(s), s;
}
var runWhenGlobalIdle, _runWhenIdle;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? _runWhenIdle = (n, e, t) => {
    setTimeout0(() => {
      if (a) return;
      const s = Date.now() + 15;
      e(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, s - Date.now());
        }
      }));
    });
    let a = !1;
    return {
      dispose() {
        a || (a = !0);
      }
    };
  } : _runWhenIdle = (n, e, t) => {
    const a = n.requestIdleCallback(e, typeof t == "number" ? {
      timeout: t
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, n.cancelIdleCallback(a));
      }
    };
  }, runWhenGlobalIdle = (n, e) => _runWhenIdle(globalThis, n, e);
})();
var Promises;
(n => {
  async function e(a) {
    let s;
    const r = await Promise.all(a.map(o => o.then(i => i, i => {
      s || (s = i);
    })));
    if (typeof s < "u") throw s;
    return r;
  }
  n.settled = e;
  function t(a) {
    return new Promise(async (s, r) => {
      try {
        await a(s, r);
      } catch (o) {
        r(o);
      }
    });
  }
  n.withAsyncBody = t;
})(Promises || (Promises = {}));
var _AsyncIterableObject = class P {
  static fromArray(e) {
    return new P(t => {
      t.emitMany(e);
    });
  }
  static fromPromise(e) {
    return new P(async t => {
      t.emitMany(await e);
    });
  }
  static fromPromisesResolveOrder(e) {
    return new P(async t => {
      await Promise.all(e.map(async a => t.emitOne(await a)));
    });
  }
  static merge(e) {
    return new P(async t => {
      await Promise.all(e.map(async a => {
        for await (const s of a) t.emitOne(s);
      }));
    });
  }
  constructor(e, t) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = t, this._onStateChanged = new Emitter(), queueMicrotask(async () => {
      const a = {
        emitOne: s => this.emitOne(s),
        emitMany: s => this.emitMany(s),
        reject: s => this.reject(s)
      };
      try {
        await Promise.resolve(e(a)), this.resolve();
      } catch (s) {
        this.reject(s);
      } finally {
        a.emitOne = void 0, a.emitMany = void 0, a.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let e = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (e < this._results.length) return {
            done: !1,
            value: this._results[e++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await Event.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(e, t) {
    return new P(async a => {
      for await (const s of e) a.emitOne(t(s));
    });
  }
  map(e) {
    return P.map(this, e);
  }
  static filter(e, t) {
    return new P(async a => {
      for await (const s of e) t(s) && a.emitOne(s);
    });
  }
  filter(e) {
    return P.filter(this, e);
  }
  static coalesce(e) {
    return P.filter(e, t => !!t);
  }
  coalesce() {
    return P.coalesce(this);
  }
  static async toPromise(e) {
    const t = [];
    for await (const a of e) t.push(a);
    return t;
  }
  toPromise() {
    return P.toPromise(this);
  }
  emitOne(e) {
    this._state === 0 && (this._results.push(e), this._onStateChanged.fire());
  }
  emitMany(e) {
    this._state === 0 && (this._results = this._results.concat(e), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(e) {
    this._state === 0 && (this._state = 2, this._error = e, this._onStateChanged.fire());
  }
};
_AsyncIterableObject.EMPTY = _AsyncIterableObject.fromArray([]);
function leftRotate(n, e, t = 32) {
  const a = t - e,
    s = ~((1 << a) - 1);
  return (n << e | (s & n) >>> a) >>> 0;
}
function toHexString(n, e = 32) {
  return n instanceof ArrayBuffer ? Array.from(new Uint8Array(n)).map(t => t.toString(16).padStart(2, "0")).join("") : (n >>> 0).toString(16).padStart(e / 4, "0");
}
var _StringSHA1 = class fn {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(e) {
    const t = e.length;
    if (t === 0) return;
    const a = this._buff;
    let s = this._buffLen,
      r = this._leftoverHighSurrogate,
      o,
      i;
    for (r !== 0 ? (o = r, i = -1, r = 0) : (o = e.charCodeAt(0), i = 0);;) {
      let l = o;
      if (isHighSurrogate(o)) {
        if (i + 1 < t) {
          const c = e.charCodeAt(i + 1);
          isLowSurrogate(c) ? (i++, l = computeCodePoint(o, c)) : l = 65533;
        } else {
          r = o;
          break;
        }
      } else isLowSurrogate(o) && (l = 65533);
      if (s = this._push(a, s, l), i++, i < t) o = e.charCodeAt(i);else break;
    }
    this._buffLen = s, this._leftoverHighSurrogate = r;
  }
  _push(e, t, a) {
    return a < 128 ? e[t++] = a : a < 2048 ? (e[t++] = 192 | (a & 1984) >>> 6, e[t++] = 128 | (a & 63) >>> 0) : a < 65536 ? (e[t++] = 224 | (a & 61440) >>> 12, e[t++] = 128 | (a & 4032) >>> 6, e[t++] = 128 | (a & 63) >>> 0) : (e[t++] = 240 | (a & 1835008) >>> 18, e[t++] = 128 | (a & 258048) >>> 12, e[t++] = 128 | (a & 4032) >>> 6, e[t++] = 128 | (a & 63) >>> 0), t >= 64 && (this._step(), t -= 64, this._totalLen += 64, e[0] = e[64], e[1] = e[65], e[2] = e[66]), t;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), toHexString(this._h0) + toHexString(this._h1) + toHexString(this._h2) + toHexString(this._h3) + toHexString(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const e = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(e / 4294967296), !1), this._buffDV.setUint32(60, e % 4294967296, !1), this._step();
  }
  _step() {
    const e = fn._bigBlock32,
      t = this._buffDV;
    for (let m = 0; m < 64; m += 4) e.setUint32(m, t.getUint32(m, !1), !1);
    for (let m = 64; m < 320; m += 4) e.setUint32(m, leftRotate(e.getUint32(m - 12, !1) ^ e.getUint32(m - 32, !1) ^ e.getUint32(m - 56, !1) ^ e.getUint32(m - 64, !1), 1), !1);
    let a = this._h0,
      s = this._h1,
      r = this._h2,
      o = this._h3,
      i = this._h4,
      l,
      c,
      u;
    for (let m = 0; m < 80; m++) m < 20 ? (l = s & r | ~s & o, c = 1518500249) : m < 40 ? (l = s ^ r ^ o, c = 1859775393) : m < 60 ? (l = s & r | s & o | r & o, c = 2400959708) : (l = s ^ r ^ o, c = 3395469782), u = leftRotate(a, 5) + l + i + c + e.getUint32(m * 4, !1) & 4294967295, i = o, o = r, r = leftRotate(s, 30), s = a, a = u;
    this._h0 = this._h0 + a & 4294967295, this._h1 = this._h1 + s & 4294967295, this._h2 = this._h2 + r & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + i & 4294967295;
  }
};
_StringSHA1._bigBlock32 = new DataView(new ArrayBuffer(320));
async function getSha256Hash(n) {
  const t = new TextEncoder().encode(n),
    a = await crypto.subtle.digest("SHA-256", t);
  return toHexString(a);
}
function memoize(n, e, t) {
  let a = null,
    s = null;
  if (typeof t.value == "function" ? (a = "value", s = t.value, s.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof t.get == "function" && (a = "get", s = t.get), !s) throw new Error("not supported");
  const r = `$memoize$${e}`;
  t[a] = function (...o) {
    return this.hasOwnProperty(r) || Object.defineProperty(this, r, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: s.apply(this, o)
    }), this[r];
  };
}
var hasOwnProperty = Object.prototype.hasOwnProperty;
function revive(n, e = 0) {
  if (typeof n != "object" || n === null || e > 200) return n;
  switch (n.$mid) {
    case 1:
      return URI.revive(n);
    case 2:
      return new RegExp(n.source, n.flags);
    case 17:
      return new Date(n.source);
  }
  if (Array.isArray(n)) for (let t = 0; t < n.length; ++t) {
    const a = n[t];
    if (a !== null && typeof a == "object") {
      const s = revive(a, e + 1);
      s !== a && (n[t] = s);
    }
  } else {
    if (n instanceof VSBuffer || n instanceof Uint8Array) return n;
    for (const t in n) if (hasOwnProperty.call(n, t)) {
      const a = n[t];
      if (a !== null && typeof a == "object") {
        const s = revive(a, e + 1);
        s !== a && (n[t] = s);
      }
    }
  }
  return n;
}
var IPC_SLOW_DESERIALIZE_THRESHOLD_MS = 50,
  _slowIPCDeserializeEnabled = !1,
  _slowIPCDeserializeHandler;
function requestTypeToStr(n) {
  switch (n) {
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
function responseTypeToStr(n) {
  switch (n) {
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
function readIntVQL(n) {
  let e = 0;
  for (let t = 0;; t += 7) {
    const a = n.readUInt8();
    if (e |= (a & 127) << t, !(a & 128)) return e;
  }
}
function writeInt32VQL(n, e) {
  if (e === 0) {
    n.writeUInt8(0);
    return;
  }
  do {
    let t = e & 127;
    e = e >>> 7, e > 0 && (t |= 128), n.writeUInt8(t);
  } while (e !== 0);
}
var BufferReader = class {
    constructor(n) {
      this.buffer = n, this.pos = 0;
    }
    read(n) {
      const e = this.buffer.slice(this.pos, this.pos + n);
      return this.pos += e.byteLength, e;
    }
    readUInt8() {
      return this.buffer.readUInt8(this.pos++);
    }
  },
  INITIAL_WRITE_SCRATCH_CAPACITY = 4 * 1024,
  MAX_RECYCLED_WRITE_SCRATCH_CAPACITY = 512 * 1024,
  WRITE_REFERENCE_THRESHOLD = 64 * 1024,
  recycledWriteScratch,
  disposedWriteScratch = VSBuffer.alloc(0),
  BufferWriter = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, recycledWriteScratch ? (this.data = recycledWriteScratch, recycledWriteScratch = void 0) : this.data = VSBuffer.alloc(INITIAL_WRITE_SCRATCH_CAPACITY);
    }
    get buffer() {
      if (!this.fragments) {
        const n = VSBuffer.alloc(this.length);
        return n.set(this.data.slice(0, this.length), 0), n;
      }
      return this.flushSegment(), VSBuffer.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(n) {
      const e = this.length + n;
      if (e <= this.data.byteLength) return;
      let t = Math.max(this.data.byteLength * 2, INITIAL_WRITE_SCRATCH_CAPACITY);
      for (; t < e;) t *= 2;
      const a = VSBuffer.alloc(t);
      this.length > 0 && a.set(this.data.slice(0, this.length), 0), this.data = a;
    }
    flushSegment() {
      this.length > this.segmentStart && (this.fragments.push(this.data.slice(this.segmentStart, this.length)), this.segmentStart = this.length);
    }
    write(n) {
      this.ensureCapacity(n.byteLength), this.data.set(n, this.length), this.length += n.byteLength, this.totalLength += n.byteLength;
    }
    writeUInt8(n) {
      this.ensureCapacity(1), this.data.buffer[this.length++] = n, this.totalLength++;
    }
    writeReference(n) {
      if (n.byteLength < WRITE_REFERENCE_THRESHOLD) {
        this.write(n);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(n), this.totalLength += n.byteLength;
    }
    dispose() {
      !recycledWriteScratch && this.data.byteLength <= MAX_RECYCLED_WRITE_SCRATCH_CAPACITY && this.data !== disposedWriteScratch && (recycledWriteScratch = this.data), this.data = disposedWriteScratch, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  hasBuffer2 = typeof Buffer < "u",
  LARGE_STRING_LENGTH = 64 * 1024,
  JSON_OBJECT_ARRAY_COLLAPSE_MIN_LENGTH = 8;
function isPlainJsonObject(n) {
  return !(n === null || typeof n != "object" || Array.isArray(n) || n instanceof VSBuffer || n instanceof Uint8Array || hasBuffer2 && Buffer.isBuffer(n));
}
function canCollapseArrayToJson(n) {
  if (n.length < JSON_OBJECT_ARRAY_COLLAPSE_MIN_LENGTH) return !1;
  for (let e = 0; e < n.length; e++) if (!isPlainJsonObject(n[e])) return !1;
  return !0;
}
function writeStringData(n, e) {
  if (e.length >= LARGE_STRING_LENGTH) {
    const t = VSBuffer.fromString(e);
    writeInt32VQL(n, t.byteLength), n.writeReference(t);
    return;
  }
  VSBuffer.withPooledString(e, t => {
    writeInt32VQL(n, t.byteLength), n.write(t);
  });
}
function serialize(n, e) {
  if (typeof e > "u") n.writeUInt8(0);else if (typeof e == "string") n.writeUInt8(1), writeStringData(n, e);else if (hasBuffer2 && Buffer.isBuffer(e)) n.writeUInt8(2), writeInt32VQL(n, e.byteLength), n.writeReference(VSBuffer.wrap(e));else if (e instanceof VSBuffer) n.writeUInt8(3), writeInt32VQL(n, e.byteLength), n.writeReference(e);else if (Array.isArray(e)) {
    if (canCollapseArrayToJson(e)) {
      const t = JSON.stringify(e);
      n.writeUInt8(5), writeStringData(n, t);
      return;
    }
    n.writeUInt8(4), writeInt32VQL(n, e.length);
    for (const t of e) serialize(n, t);
  } else if (typeof e == "number" && (e | 0) === e) n.writeUInt8(6), writeInt32VQL(n, e);else if (e instanceof Uint8Array) n.writeUInt8(7), writeInt32VQL(n, e.length), n.writeReference(VSBuffer.wrap(e));else {
    const t = JSON.stringify(e);
    n.writeUInt8(5), writeStringData(n, t);
  }
}
function deserialize(n) {
  switch (n.readUInt8()) {
    case 0:
      return;
    case 1:
      return n.read(readIntVQL(n)).toString();
    case 2:
      return n.read(readIntVQL(n)).buffer;
    case 3:
      return n.read(readIntVQL(n));
    case 7:
      return n.read(readIntVQL(n)).buffer;
    case 4:
      {
        const t = readIntVQL(n),
          a = [];
        for (let s = 0; s < t; s++) a.push(deserialize(n));
        return a;
      }
    case 5:
      return JSON.parse(n.read(readIntVQL(n)).toString());
    case 6:
      return readIntVQL(n);
  }
}