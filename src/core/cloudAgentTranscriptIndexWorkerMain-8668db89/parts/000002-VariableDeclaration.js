var LeakageMonitor = class {
    constructor(n, e, t = nextLeakageMonitorName()) {
      this._errorHandler = n, this.threshold = e, this.name = t, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(n, e) {
      const t = this.threshold;
      if (t <= 0 || e < t) return;
      this._stacks || (this._stacks = new Map());
      const a = n.value,
        s = this._stacks.get(a) || 0;
      if (this._stacks.set(a, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = t * .5;
        const [r, o] = this.getMostFrequentStack(),
          i = `[${this.name}] potential listener LEAK detected, having ${e} listeners already. MOST frequent listener (${o}):`;
        console.warn(i), console.warn(r);
        const l = o / e > .3 ? "dominated" : "popular",
          c = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          u = new ListenerLeakError(l, i, r, e, c);
        this._errorHandler(u), reportLifecycleMisuse(u, "emitter_listener_leak");
      }
      return () => {
        const r = this._stacks.get(a) || 0;
        r <= 1 ? this._stacks.delete(a) : this._stacks.set(a, r - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let n,
        e = 0;
      for (const [t, a] of this._stacks) (!n || e < a) && (n = [t, a], e = a);
      return n;
    }
  },
  Stacktrace = class Tn {
    constructor(e) {
      this.value = e;
    }
    static create() {
      const e = new Error();
      return new Tn(e.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  ListenerLeakError = class extends Error {
    constructor(n, e, t, a, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${n}` : `potential listener LEAK detected, ${n}`), this.name = "ListenerLeakError", this.kind = n, this.listenerCount = a, this.details = e, this.stack = t;
    }
  },
  ListenerRefusalError = class extends ListenerLeakError {
    constructor(n, e, t, a, s) {
      super(n, e, t, a, s), this.name = "ListenerRefusalError";
    }
  },
  UniqueContainer = class {
    constructor(n) {
      this.value = n;
    }
  },
  compactionThreshold = 2,
  forEachListener = (n, e) => {
    if (n instanceof UniqueContainer) e(n);else for (let t = 0; t < n.length; t++) {
      const a = n[t];
      a && e(a);
    }
  },
  Emitter = class {
    constructor(n) {
      this._size = 0, this._options = n, (_globalLeakWarningThreshold > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? _globalLeakWarningThreshold, this._leakWarningName = this._options?.leakWarningName ?? nextLeakageMonitorName(), this._leakWarningErrorHandler = this._options?.onListenerError ?? onUnexpectedError), this._perfMon = this._options?._profName ? new EventProfiling(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new LeakageMonitor(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (_enableDisposeWithListenerWarning) {
            const n = this._listeners;
            queueMicrotask(() => {
              forEachListener(n, e => e.stack?.print());
            });
          }
          forEachListener(this._listeners, n => {
            n.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (n, e, t) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const i = this._getLeakageMonitor();
          if (i) {
            const l = `[${i.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${i.threshold})`;
            console.warn(l);
            const c = i.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              u = c[1] / this._size > .3 ? "dominated" : "popular",
              m = new ListenerRefusalError(u, `${l}. HINT: Stack shows most frequent listener (${c[1]}-times)`, c[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || onUnexpectedError)(m), reportLifecycleMisuse(m, "emitter_listener_refusal"), Disposable.None;
          }
        }
        if (this._disposed) {
          const i = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return reportLifecycleMisuse(i, "emitter_use_after_dispose"), Disposable.None;
        }
        e && (n = n.bind(e));
        const a = new UniqueContainer(n);
        let s, r;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const i = this._getLeakageMonitor();
          i && (a.stack = Stacktrace.create(), s = i.check(a.stack, this._size + 1));
        }
        _enableDisposeWithListenerWarning && (a.stack = r ?? Stacktrace.create()), this._listeners ? this._listeners instanceof UniqueContainer ? (this._deliveryQueue ??= new EventDeliveryQueuePrivate(), this._listeners = [this._listeners, a]) : this._listeners.push(a) : (this._options?.onWillAddFirstListener?.(this), this._listeners = a, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = toDisposable(() => {
          s?.(), this._removeListener(a);
        });
        return t instanceof DisposableStore ? t.add(o) : Array.isArray(t) && t.push(o), o;
      }, this._event;
    }
    _removeListener(n) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const e = this._listeners,
        t = e.indexOf(n);
      if (t === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, e[t] = void 0;
      const a = this._deliveryQueue.current === this;
      if (this._size * compactionThreshold <= e.length) {
        let s = 0;
        for (let r = 0; r < e.length; r++) e[r] ? e[s++] = e[r] : a && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        e.length = s;
      }
    }
    _deliver(n, e) {
      if (!n) return;
      const t = this._options?.onListenerError || onUnexpectedError;
      if (!t) {
        n.value(e);
        return;
      }
      try {
        n.value(e);
      } catch (a) {
        t(a);
      }
    }
    _deliverQueue(n) {
      const e = n.current._listeners;
      for (; n.i < n.end;) this._deliver(e[n.i++], n.value);
      n.reset();
    }
    fire(n) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof UniqueContainer) this._deliver(this._listeners, n);else {
        const e = this._deliveryQueue;
        e.enqueue(this, n, this._listeners.length), this._deliverQueue(e);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  EventDeliveryQueuePrivate = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(n, e, t) {
      this.i = 0, this.end = t, this.current = n, this.value = e;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  };
function getNLSLanguage() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var isPseudo = getNLSLanguage() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0,
  LANGUAGE_DEFAULT = "en",
  _isWindows = !1,
  _isMacintosh = !1,
  _isLinux = !1,
  _isLinuxSnap = !1,
  _isNative = !1,
  _isWeb = !1,
  _isElectron = !1,
  _isIOS = !1,
  _isCI = !1,
  _isMobile = !1,
  _locale = void 0,
  _language = LANGUAGE_DEFAULT,
  _platformLocale = LANGUAGE_DEFAULT,
  _translationsConfigFile = void 0,
  _userAgent = void 0,
  $globalThis = globalThis,
  nodeProcess = void 0;
typeof $globalThis.vscode < "u" && typeof $globalThis.vscode.process < "u" ? nodeProcess = $globalThis.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (nodeProcess = process);
var isElectronProcess = typeof nodeProcess?.versions?.electron == "string",
  isElectronRenderer = isElectronProcess && nodeProcess?.type === "renderer";
if (typeof nodeProcess == "object") {
  _isWindows = nodeProcess.platform === "win32", _isMacintosh = nodeProcess.platform === "darwin", _isLinux = nodeProcess.platform === "linux", _isLinuxSnap = _isLinux && !!nodeProcess.env.SNAP && !!nodeProcess.env.SNAP_REVISION, _isElectron = isElectronProcess, _isCI = !!nodeProcess.env.CI || !!nodeProcess.env.BUILD_ARTIFACTSTAGINGDIRECTORY, _locale = LANGUAGE_DEFAULT, _language = LANGUAGE_DEFAULT;
  const n = nodeProcess.env.VSCODE_NLS_CONFIG;
  if (n) try {
    const e = JSON.parse(n);
    _locale = e.userLocale, _platformLocale = e.osLocale, _language = e.resolvedLanguage || LANGUAGE_DEFAULT, _translationsConfigFile = e.languagePack?.translationsConfigFile;
  } catch {}
  _isNative = !0;
} else typeof navigator == "object" && !isElectronRenderer ? (_userAgent = navigator.userAgent, _isWindows = _userAgent.indexOf("Windows") >= 0, _isMacintosh = _userAgent.indexOf("Macintosh") >= 0, _isIOS = (_userAgent.indexOf("Macintosh") >= 0 || _userAgent.indexOf("iPad") >= 0 || _userAgent.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, _isLinux = _userAgent.indexOf("Linux") >= 0, _isMobile = _userAgent?.indexOf("Mobi") >= 0, _isWeb = !0, _language = getNLSLanguage() || LANGUAGE_DEFAULT, _locale = navigator.language.toLowerCase(), _platformLocale = _locale) : console.error("Unable to resolve platform.");
var _platform = 0;
_isMacintosh ? _platform = 1 : _isWindows ? _platform = 3 : _isLinux && (_platform = 2);
var isWindows = _isWindows,
  isMacintosh = _isMacintosh,
  isLinux = _isLinux,
  isNative = _isNative,
  isWeb = _isWeb,
  isWebWorker = _isWeb && typeof $globalThis.importScripts == "function",
  webWorkerOrigin = isWebWorker ? $globalThis.origin : void 0,
  userAgent = _userAgent,
  language = _language,
  Language;
(n => {
  function e() {
    return language;
  }
  n.value = e;
  function t() {
    return language.length === 2 ? language === "en" : language.length >= 3 ? language[0] === "e" && language[1] === "n" && language[2] === "-" : !1;
  }
  n.isDefaultVariant = t;
  function a() {
    return language === "en";
  }
  n.isDefault = a;
})(Language || (Language = {}));
var setTimeout0IsFaster = typeof $globalThis.postMessage == "function" && !$globalThis.importScripts,
  setTimeout0 = (() => {
    if (setTimeout0IsFaster) {
      const n = [];
      $globalThis.addEventListener("message", t => {
        if (t.data && t.data.vscodeScheduleAsyncWork) for (let a = 0, s = n.length; a < s; a++) {
          const r = n[a];
          if (r.id === t.data.vscodeScheduleAsyncWork) {
            n.splice(a, 1), r.callback();
            return;
          }
        }
      });
      let e = 0;
      return t => {
        const a = ++e;
        n.push({
          id: a,
          callback: t
        }), $globalThis.postMessage({
          vscodeScheduleAsyncWork: a
        }, "*");
      };
    }
    return n => setTimeout(n);
  })(),
  isChrome = !!(userAgent && userAgent.indexOf("Chrome") >= 0),
  isFirefox = !!(userAgent && userAgent.indexOf("Firefox") >= 0),
  isSafari = !!(!isChrome && userAgent && userAgent.indexOf("Safari") >= 0),
  isEdge = !!(userAgent && userAgent.indexOf("Edg/") >= 0),
  isAndroid = !!(userAgent && userAgent.indexOf("Android") >= 0),
  arch = nodeProcess?.arch,
  platformString = nodeProcess?.platform,
  nodeVersion = nodeProcess?.versions?.node,
  shortcutEvent = Object.freeze(function (n, e) {
    const t = setTimeout(n.bind(e), 0);
    return {
      dispose() {
        clearTimeout(t);
      }
    };
  }),
  CancellationToken;
(n => {
  function e(t) {
    return t === n.None || t === n.Cancelled || t instanceof MutableToken ? !0 : !t || typeof t != "object" ? !1 : typeof t.isCancellationRequested == "boolean" && typeof t.onCancellationRequested == "function";
  }
  n.isCancellationToken = e, n.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Event.None
  }), n.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: shortcutEvent
  });
})(CancellationToken || (CancellationToken = {}));
var MutableToken = class {
    constructor() {
      this._isCancelled = !1, this._emitter = null;
    }
    cancel() {
      this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
    }
    get isCancellationRequested() {
      return this._isCancelled;
    }
    get onCancellationRequested() {
      return this._isCancelled ? shortcutEvent : (this._emitter || (this._emitter = new Emitter()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  CancellationTokenSource = class {
    constructor(n) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = n && n.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new MutableToken()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof MutableToken && this._token.cancel() : this._token = CancellationToken.Cancelled;
    }
    dispose(n = !1) {
      n && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof MutableToken && this._token.dispose() : this._token = CancellationToken.None;
    }
  };
function identity(n) {
  return n;
}
var LRUCachedFunction = class {
    constructor(n, e) {
      this.lastCache = void 0, this.lastArgKey = void 0, typeof n == "function" ? (this._fn = n, this._computeKey = identity) : (this._fn = e, this._computeKey = n.getCacheKey);
    }
    get(n) {
      const e = this._computeKey(n);
      return this.lastArgKey !== e && (this.lastArgKey = e, this.lastCache = this._fn(n)), this.lastCache;
    }
  },
  Lazy = class {
    constructor(n) {
      this.executor = n, this._didRun = !1;
    }
    get hasValue() {
      return this._didRun;
    }
    get value() {
      if (!this._didRun) try {
        this._value = this.executor();
      } catch (n) {
        this._error = n;
      } finally {
        this._didRun = !0;
      }
      if (this._error) throw this._error;
      return this._value;
    }
    get rawValue() {
      return this._value;
    }
  };
function escape(n) {
  return n.replace(/[<>&]/g, function (e) {
    switch (e) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      default:
        return e;
    }
  });
}
function compare(n, e) {
  return n < e ? -1 : n > e ? 1 : 0;
}
function compareSubstring(n, e, t = 0, a = n.length, s = 0, r = e.length) {
  for (; t < a && s < r; t++, s++) {
    const l = n.charCodeAt(t),
      c = e.charCodeAt(s);
    if (l < c) return -1;
    if (l > c) return 1;
  }
  const o = a - t,
    i = r - s;
  return o < i ? -1 : o > i ? 1 : 0;
}
function compareSubstringIgnoreCase(n, e, t = 0, a = n.length, s = 0, r = e.length) {
  for (; t < a && s < r; t++, s++) {
    let l = n.charCodeAt(t),
      c = e.charCodeAt(s);
    if (l === c) continue;
    if (l >= 128 || c >= 128) return compareSubstring(n.toLowerCase(), e.toLowerCase(), t, a, s, r);
    isLowerAsciiLetter(l) && (l -= 32), isLowerAsciiLetter(c) && (c -= 32);
    const u = l - c;
    if (u !== 0) return u;
  }
  const o = a - t,
    i = r - s;
  return o < i ? -1 : o > i ? 1 : 0;
}
function isLowerAsciiLetter(n) {
  return n >= 97 && n <= 122;
}
function isUpperAsciiLetter(n) {
  return n >= 65 && n <= 90;
}
function equalsIgnoreCase(n, e) {
  return n.length === e.length && compareSubstringIgnoreCase(n, e) === 0;
}
function isHighSurrogate(n) {
  return 55296 <= n && n <= 56319;
}
function isLowSurrogate(n) {
  return 56320 <= n && n <= 57343;
}
function computeCodePoint(n, e) {
  return (n - 55296 << 10) + (e - 56320) + 65536;
}
var CSI_SEQUENCE = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  OSC_SEQUENCE = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  ESC_SEQUENCE = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  CONTROL_SEQUENCES = new RegExp("(?:" + [CSI_SEQUENCE.source, OSC_SEQUENCE.source, ESC_SEQUENCE.source].join("|") + ")", "g"),
  UTF8_BOM_CHARACTER = "\uFEFF",
  _GraphemeBreakTree = class J {
    static getInstance() {
      return J._INSTANCE || (J._INSTANCE = new J()), J._INSTANCE;
    }
    constructor() {
      this._data = getGraphemeBreakRawData();
    }
    getGraphemeBreakType(e) {
      if (e < 32) return e === 10 ? 3 : e === 13 ? 2 : 4;
      if (e < 127) return 0;
      const t = this._data,
        a = t.length / 3;
      let s = 1;
      for (; s <= a;) if (e < t[3 * s]) s = 2 * s;else if (e > t[3 * s + 1]) s = 2 * s + 1;else return t[3 * s + 2];
      return 0;
    }
  };
_GraphemeBreakTree._INSTANCE = null;