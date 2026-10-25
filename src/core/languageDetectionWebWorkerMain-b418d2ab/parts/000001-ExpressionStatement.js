!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d8cd0afd-1b3d-5cee-95ce-36fc22c96077");
  } catch (e) {}
}();
var ErrorHandler = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? ErrorNoTelemetry.isErrorNoTelemetry(e) ? new ErrorNoTelemetry(e.message + `

` + e.stack) : new Error(e.message + `

` + e.stack) : e;
        }, 0);
      };
    }
    addListener(e) {
      return this.listeners.push(e), () => {
        this._removeListener(e);
      };
    }
    emit(e) {
      this.listeners.forEach(t => {
        t(e);
      });
    }
    _removeListener(e) {
      this.listeners.splice(this.listeners.indexOf(e), 1);
    }
    setUnexpectedErrorHandler(e) {
      this.unexpectedErrorHandler = e;
    }
    getUnexpectedErrorHandler() {
      return this.unexpectedErrorHandler;
    }
    onUnexpectedError(e) {
      this.unexpectedErrorHandler(e), this.emit(e);
    }
    onUnexpectedExternalError(e) {
      this.unexpectedErrorHandler(e);
    }
  },
  errorHandler = new ErrorHandler();
function onUnexpectedError(e) {
  isCancellationError(e) || errorHandler.onUnexpectedError(e);
}
function transformErrorForSerialization(e) {
  if (e instanceof Error) {
    const {
        name: t,
        message: r,
        cause: s
      } = e,
      i = e.stacktrace || e.stack;
    return {
      $isError: !0,
      name: t,
      message: r,
      stack: i,
      noTelemetry: ErrorNoTelemetry.isErrorNoTelemetry(e),
      cause: s ? transformErrorForSerialization(s) : void 0,
      code: e.code
    };
  }
  return e;
}
var canceledName = "Canceled";
function isCancellationError(e) {
  return e instanceof CancellationError ? !0 : e instanceof Error && e.name === canceledName && e.message === canceledName;
}
var CancellationError = class extends Error {
    constructor() {
      if (super(canceledName), this.name = this.message, _cancellationErrorLoggingEnabled && typeof console < "u" && shouldLogCancellationDebugTrace()) {
        const e = new Error().stack ?? "";
        ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
      }
    }
  },
  ErrorNoTelemetry = class Q extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof Q) return t;
      const r = new Q();
      return r.message = t.message, r.stack = t.stack, r;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  CANCELLATION_DEBUG_TRACE_THROTTLE_MS = 5e3,
  _nextCancellationDebugTraceTime = 0;
function shouldLogCancellationDebugTrace() {
  const e = Date.now();
  return e < _nextCancellationDebugTraceTime ? !1 : (_nextCancellationDebugTraceTime = e + CANCELLATION_DEBUG_TRACE_THROTTLE_MS, !0);
}
var _cancellationErrorLoggingEnabled = !1;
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
  const e = nodeProcess.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    _locale = t.userLocale, _platformLocale = t.osLocale, _language = t.resolvedLanguage || LANGUAGE_DEFAULT, _translationsConfigFile = t.languagePack?.translationsConfigFile;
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
(e => {
  function t() {
    return language;
  }
  e.value = t;
  function r() {
    return language.length === 2 ? language === "en" : language.length >= 3 ? language[0] === "e" && language[1] === "n" && language[2] === "-" : !1;
  }
  e.isDefaultVariant = r;
  function s() {
    return language === "en";
  }
  e.isDefault = s;
})(Language || (Language = {}));
var setTimeout0IsFaster = typeof $globalThis.postMessage == "function" && !$globalThis.importScripts,
  setTimeout0 = (() => {
    if (setTimeout0IsFaster) {
      const e = [];
      $globalThis.addEventListener("message", r => {
        if (r.data && r.data.vscodeScheduleAsyncWork) for (let s = 0, i = e.length; s < i; s++) {
          const n = e[s];
          if (n.id === r.data.vscodeScheduleAsyncWork) {
            e.splice(s, 1), n.callback();
            return;
          }
        }
      });
      let t = 0;
      return r => {
        const s = ++t;
        e.push({
          id: s,
          callback: r
        }), $globalThis.postMessage({
          vscodeScheduleAsyncWork: s
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  isChrome = !!(userAgent && userAgent.indexOf("Chrome") >= 0),
  isFirefox = !!(userAgent && userAgent.indexOf("Firefox") >= 0),
  isSafari = !!(!isChrome && userAgent && userAgent.indexOf("Safari") >= 0),
  isEdge = !!(userAgent && userAgent.indexOf("Edg/") >= 0),
  isAndroid = !!(userAgent && userAgent.indexOf("Android") >= 0),
  arch = nodeProcess?.arch,
  platformString = nodeProcess?.platform,
  nodeVersion = nodeProcess?.versions?.node,
  _a,
  _b;
function groupBy(e, t) {
  const r = Object.create(null);
  for (const s of e) {
    const i = t(s);
    let n = r[i];
    n || (n = r[i] = []), n.push(s);
  }
  return r;
}
var SetWithKey = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[_a] = "SetWithKey";
    for (const r of e) this.add(r);
  }
  get size() {
    return this._map.size;
  }
  add(e) {
    const t = this.toKey(e);
    return this._map.set(t, e), this;
  }
  delete(e) {
    return this._map.delete(this.toKey(e));
  }
  has(e) {
    return this._map.has(this.toKey(e));
  }
  *entries() {
    for (const e of this._map.values()) yield [e, e];
  }
  keys() {
    return this.values();
  }
  *values() {
    for (const e of this._map.values()) yield e;
  }
  clear() {
    this._map.clear();
  }
  forEach(e, t) {
    this._map.forEach(r => e.call(t, r, r, this));
  }
  [(_b = Symbol.iterator, _a = Symbol.toStringTag, _b)]() {
    return this.values();
  }
};
function createSingleCallFunction(e, t) {
  const r = this;
  let s = !1,
    i;
  return function () {
    if (s) return i;
    if (s = !0, t) try {
      i = e.apply(r, arguments);
    } finally {
      t();
    } else i = e.apply(r, arguments);
    return i;
  };
}
function findLastIdxMonotonous(e, t, r = 0, s = e.length) {
  let i = r,
    n = s;
  for (; i < n;) {
    const o = Math.floor((i + n) / 2);
    t(e[o]) ? i = o + 1 : n = o;
  }
  return i - 1;
}
var _MonotonousArray = class s1 {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (s1.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const s of this._array) if (this._prevFindLastPredicate(s) && !t(s)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const r = findLastIdxMonotonous(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = r + 1, r === -1 ? void 0 : this._array[r];
  }
};
_MonotonousArray.assertInvariants = !1;
var CompareResult;
(e => {
  function t(n) {
    return n < 0;
  }
  e.isLessThan = t;
  function r(n) {
    return n <= 0;
  }
  e.isLessThanOrEqual = r;
  function s(n) {
    return n > 0;
  }
  e.isGreaterThan = s;
  function i(n) {
    return n === 0;
  }
  e.isNeitherLessOrGreaterThan = i, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(CompareResult || (CompareResult = {}));
function compareBy(e, t) {
  return (r, s) => t(e(r), e(s));
}
var numberComparator = (e, t) => e - t,
  _CallbackIterable = class J {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(r => (t(r), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(r => (t.push(r), !0)), t;
    }
    filter(t) {
      return new J(r => this.iterate(s => t(s) ? r(s) : !0));
    }
    map(t) {
      return new J(r => this.iterate(s => r(t(s))));
    }
    some(t) {
      let r = !1;
      return this.iterate(s => (r = t(s), !r)), r;
    }
    findFirst(t) {
      let r;
      return this.iterate(s => t(s) ? (r = s, !1) : !0), r;
    }
    findLast(t) {
      let r;
      return this.iterate(s => (t(s) && (r = s), !0)), r;
    }
    findLastMaxBy(t) {
      let r,
        s = !0;
      return this.iterate(i => ((s || CompareResult.isGreaterThan(t(i, r))) && (s = !1, r = i), !0)), r;
    }
  };
_CallbackIterable.empty = new _CallbackIterable(e => {});
var _a2,
  _b2,
  _c,
  ResourceMapEntry = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function isEntries(e) {
  return Array.isArray(e);
}
var _ResourceMap = class q {
  constructor(t, r) {
    if (this[_a2] = "ResourceMap", t instanceof q) this.map = new Map(t.map), this.toKey = r ?? q.defaultToKey;else if (isEntries(t)) {
      this.map = new Map(), this.toKey = r ?? q.defaultToKey;
      for (const [s, i] of t) this.set(s, i);
    } else this.map = new Map(), this.toKey = t ?? q.defaultToKey;
  }
  set(t, r) {
    return this.map.set(this.toKey(t), new ResourceMapEntry(t, r)), this;
  }
  get(t) {
    return this.map.get(this.toKey(t))?.value;
  }
  has(t) {
    return this.map.has(this.toKey(t));
  }
  get size() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  delete(t) {
    return this.map.delete(this.toKey(t));
  }
  forEach(t, r) {
    typeof r < "u" && (t = t.bind(r));
    for (const [s, i] of this.map) t(i.value, i.uri, this);
  }
  *values() {
    for (const t of this.map.values()) yield t.value;
  }
  *keys() {
    for (const t of this.map.values()) yield t.uri;
  }
  *entries() {
    for (const t of this.map.values()) yield [t.uri, t.value];
  }
  *[(_a2 = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
_ResourceMap.defaultToKey = e => e.toString();
var ResourceMap = _ResourceMap,
  ResourceSet = class {
    constructor(e, t) {
      this[_b2] = "ResourceSet", !e || typeof e == "function" ? this._map = new ResourceMap(e) : (this._map = new ResourceMap(t), e.forEach(this.add, this));
    }
    get size() {
      return this._map.size;
    }
    add(e) {
      return this._map.set(e, e), this;
    }
    clear() {
      this._map.clear();
    }
    delete(e) {
      return this._map.delete(e);
    }
    forEach(e, t) {
      this._map.forEach((r, s) => e.call(t, s, s, this));
    }
    has(e) {
      return this._map.has(e);
    }
    *entries() {
      for (const e of this._map.entries()) yield e;
    }
    *keys() {
      yield* this._map.keys();
    }
    *values() {
      yield* this._map.keys();
    }
    [(_b2 = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  LinkedMap = class {
    constructor() {
      this[_c] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
    }
    clear() {
      this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++;
    }
    isEmpty() {
      return !this._head && !this._tail;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._head?.value;
    }
    get last() {
      return this._tail?.value;
    }
    has(e) {
      return this._map.has(e);
    }
    get(e, t = 0) {
      const r = this._map.get(e);
      if (r) return t !== 0 && this.touch(r, t), r.value;
    }
    set(e, t, r = 0) {
      let s = this._map.get(e);
      if (s) s.value = t, r !== 0 && this.touch(s, r);else {
        switch (s = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, r) {
          case 0:
            this.addItemLast(s);
            break;
          case 1:
            this.addItemFirst(s);
            break;
          case 2:
            this.addItemLast(s);
            break;
          default:
            this.addItemLast(s);
            break;
        }
        this._map.set(e, s), this._size++;
      }
      return this;
    }
    delete(e) {
      return !!this.remove(e);
    }
    remove(e) {
      const t = this._map.get(e);
      if (t) return this._map.delete(e), this.removeItem(t), this._size--, t.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      const e = this._head;
      return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
    }
    forEach(e, t) {
      const r = this._state;
      let s = this._head;
      for (; s;) {
        if (t ? e.bind(t)(s.value, s.key, this) : e(s.value, s.key, this), this._state !== r) throw new Error("LinkedMap got modified during iteration.");
        s = s.next;
      }
    }
    keys() {
      return this.iterateLinked(this._state, this._head, e => e.key);
    }
    values() {
      return this.iterateLinked(this._state, this._head, e => e.value);
    }
    entries() {
      return this.iterateLinked(this._state, this._head, e => [e.key, e.value]);
    }
    *iterateLinked(e, t, r) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!t) return;
        const s = r(t);
        t = t.next, yield s;
      }
    }
    [(_c = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._head,
        r = this.size;
      for (; t && r > e;) this._map.delete(t.key), t = t.next, r--;
      this._head = t, this._size = r, t && (t.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._tail,
        r = this.size;
      for (; t && r > e;) this._map.delete(t.key), t = t.previous, r--;
      this._tail = t, this._size = r, t && (t.next = void 0), this._state++;
    }
    addItemFirst(e) {
      if (!this._head && !this._tail) this._tail = e;else if (this._head) e.next = this._head, this._head.previous = e;else throw new Error("Invalid list");
      this._head = e, this._state++;
    }
    addItemLast(e) {
      if (!this._head && !this._tail) this._head = e;else if (this._tail) e.previous = this._tail, this._tail.next = e;else throw new Error("Invalid list");
      this._tail = e, this._state++;
    }
    removeItem(e) {
      if (e === this._head && e === this._tail) this._head = void 0, this._tail = void 0;else if (e === this._head) {
        if (!e.next) throw new Error("Invalid list");
        e.next.previous = void 0, this._head = e.next;
      } else if (e === this._tail) {
        if (!e.previous) throw new Error("Invalid list");
        e.previous.next = void 0, this._tail = e.previous;
      } else {
        const t = e.next,
          r = e.previous;
        if (!t || !r) throw new Error("Invalid list");
        t.previous = r, r.next = t;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, t) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(t !== 1 && t !== 2)) {
        if (t === 1) {
          if (e === this._head) return;
          const r = e.next,
            s = e.previous;
          e === this._tail ? (s.next = void 0, this._tail = s) : (r.previous = s, s.next = r), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const r = e.next,
            s = e.previous;
          e === this._head ? (r.previous = void 0, this._head = r) : (r.previous = s, s.next = r), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      const e = [];
      return this.forEach((t, r) => {
        e.push([r, t]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (const [t, r] of e) this.set(t, r);
    }
  },
  SetMap = class {
    constructor() {
      this.map = new Map();
    }
    add(e, t) {
      let r = this.map.get(e);
      r || (r = new Set(), this.map.set(e, r)), r.add(t);
    }
    delete(e, t) {
      const r = this.map.get(e);
      r && (r.delete(t), r.size === 0 && this.map.delete(e));
    }
    forEach(e, t) {
      const r = this.map.get(e);
      r && r.forEach(t);
    }
    get(e) {
      const t = this.map.get(e);
      return t || new Set();
    }
  };
function isIterable(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
var Iterable;
(e => {
  function t(g) {
    return g && typeof g == "object" && typeof g[Symbol.iterator] == "function";
  }
  e.is = t;
  const r = Object.freeze([]);
  function s() {
    return r;
  }
  e.empty = s;
  function* i(g) {
    yield g;
  }
  e.single = i;
  function n(g) {
    return t(g) ? g : i(g);
  }
  e.wrap = n;
  function o(g) {
    return g || r;
  }
  e.from = o;
  function* a(g) {
    for (let C = g.length - 1; C >= 0; C--) yield g[C];
  }
  e.reverse = a;
  function l(g) {
    return !g || g[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = l;
  function u(g) {
    return g[Symbol.iterator]().next().value;
  }
  e.first = u;
  function d(g, C) {
    let L = 0;
    for (const P of g) if (C(P, L++)) return !0;
    return !1;
  }
  e.some = d;
  function c(g, C) {
    for (const L of g) if (C(L)) return L;
  }
  e.find = c;
  function* m(g, C) {
    for (const L of g) C(L) && (yield L);
  }
  e.filter = m;
  function* A(g, C) {
    let L = 0;
    for (const P of g) yield C(P, L++);
  }
  e.map = A;
  function* N(g, C) {
    let L = 0;
    for (const P of g) yield* C(P, L++);
  }
  e.flatMap = N;
  function* T(...g) {
    for (const C of g) isIterable(C) ? yield* C : yield C;
  }
  e.concat = T;
  function k(g, C, L) {
    let P = L;
    for (const $ of g) P = C(P, $);
    return P;
  }
  e.reduce = k;
  function R(g) {
    let C = 0;
    for (const L of g) C++;
    return C;
  }
  e.length = R;
  function* D(g, C, L = g.length) {
    for (C < -g.length && (C = 0), C < 0 && (C += g.length), L < 0 ? L += g.length : L > g.length && (L = g.length); C < L; C++) yield g[C];
  }
  e.slice = D;
  function E(g, C = Number.POSITIVE_INFINITY) {
    const L = [];
    if (C === 0) return [L, g];
    const P = g[Symbol.iterator]();
    for (let $ = 0; $ < C; $++) {
      const j = P.next();
      if (j.done) return [L, e.empty()];
      L.push(j.value);
    }
    return [L, {
      [Symbol.iterator]() {
        return P;
      }
    }];
  }
  e.consume = E;
  async function G(g) {
    const C = [];
    for await (const L of g) C.push(L);
    return Promise.resolve(C);
  }
  e.asyncToArray = G;
})(Iterable || (Iterable = {}));
var shouldReportLeaks = void 0,
  reportedLifecycleMisuses = new Set(),
  MAX_REPORTED_LIFECYCLE_MISUSES = 50;
function reportLifecycleMisuse(e, t) {
  if (disposableTracker?.onLifecycleMisuse?.(e, t), !shouldReportLeaks) return;
  const r = `${t}\0${e.stack ?? ""}`;
  reportedLifecycleMisuses.has(r) || reportedLifecycleMisuses.size >= MAX_REPORTED_LIFECYCLE_MISUSES || (reportedLifecycleMisuses.add(r), shouldReportLeaks(e, t));
}
function reportPostDisposeWrite(e) {
  reportLifecycleMisuse(e, "disposable_post_dispose_set");
}
var TRACK_DISPOSABLES = !1,
  disposableTracker = null,
  _DisposableTracker = class i1 {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(t) {
      let r = this.livingDisposables.get(t);
      return r || (r = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: t,
        idx: i1.idx++
      }, this.livingDisposables.set(t, r)), r;
    }
    trackDisposable(t) {
      const r = this.getDisposableData(t);
      r.source || (r.source = new Error().stack);
    }
    setParent(t, r) {
      const s = this.getDisposableData(t);
      s.parent = r;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, r) {
      const s = r.get(t);
      if (s) return s;
      const i = t.parent ? this.getRootParent(this.getDisposableData(t.parent), r) : t;
      return r.set(t, i), i;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, s]) => s.source !== null && !this.getRootParent(s, t).isSingleton).flatMap(([s]) => s);
    }
    computeLeakingDisposables(t = 10, r) {
      let s;
      if (r) s = r;else {
        const l = new Map(),
          u = [...this.livingDisposables.values()].filter(c => c.source !== null && !this.getRootParent(c, l).isSingleton);
        if (u.length === 0) return;
        const d = new Set(u.map(c => c.value));
        if (s = u.filter(c => !(c.parent && d.has(c.parent))), s.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!s) return;
      function i(l) {
        function u(c, m) {
          for (; c.length > 0 && m.some(A => typeof A == "string" ? A === c[0] : c[0].match(A));) c.shift();
        }
        const d = l.source.split(`
`).map(c => c.trim().replace("at ", "")).filter(c => c !== "");
        return u(d, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), d.reverse();
      }
      const n = new SetMap();
      for (const l of s) {
        const u = i(l);
        for (let d = 0; d <= u.length; d++) n.add(u.slice(0, d).join(`
`), l);
      }
      s.sort(compareBy(l => l.idx, numberComparator));
      let o = "",
        a = 0;
      for (const l of s.slice(0, t)) {
        a++;
        const u = i(l),
          d = [];
        for (let c = 0; c < u.length; c++) {
          let m = u[c];
          m = `(shared with ${n.get(u.slice(0, c + 1).join(`
`)).size}/${s.length} leaks) at ${m}`;
          const N = n.get(u.slice(0, c).join(`
`)),
            T = groupBy([...N].map(k => i(k)[c]), k => k);
          delete T[u[c]];
          for (const [k, R] of Object.entries(T)) d.unshift(`    - stacktraces of ${R.length} other leaks continue with ${k}`);
          d.unshift(m);
        }
        o += `


==================== Leaking disposable ${a}/${s.length}: ${l.value.constructor.name} ====================
${d.join(`
`)}
============================================================

`;
      }
      return s.length > t && (o += `


... and ${s.length - t} more leaking disposables

`), {
        leaks: s,
        details: o
      };
    }
  };
_DisposableTracker.idx = 0;
function setDisposableTracker(e) {
  disposableTracker = e;
}
if (TRACK_DISPOSABLES) {
  const e = "__is_disposable_tracked__";
  setDisposableTracker(new class {
    trackDisposable(t) {
      const r = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(r);
      }, 3e3);
    }
    setParent(t, r) {
      if (t && t !== Disposable.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== Disposable.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function trackDisposable(e) {
  return disposableTracker?.trackDisposable(e), e;
}
function markAsDisposed(e) {
  disposableTracker?.markAsDisposed(e);
}
function setParentOfDisposable(e, t) {
  disposableTracker?.setParent(e, t);
}
function setParentOfDisposables(e, t) {
  if (disposableTracker) for (const r of e) disposableTracker.setParent(r, t);
}
function dispose(e) {
  if (Iterable.is(e)) {
    let t;
    for (const r of e) if (r) try {
      r.dispose();
    } catch (s) {
      (t ??= []).push(s);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function combinedDisposable(...e) {
  const t = toDisposable(() => dispose(e));
  return setParentOfDisposables(e, t), t;
}
function toDisposable(e) {
  const t = trackDisposable({
    dispose: createSingleCallFunction(() => {
      markAsDisposed(t), e();
    })
  });
  return t;
}
var _DisposableStore = class Y {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, trackDisposable(this);
  }
  dispose() {
    this._isDisposed || (markAsDisposed(this), this._isDisposed = !0, this.clear());
  }
  [Symbol.dispose]() {
    this.dispose();
  }
  get isDisposed() {
    return this._isDisposed;
  }
  has(t) {
    return this._toDispose.has(t);
  }
  get size() {
    return this._toDispose.size;
  }
  clear() {
    if (this._toDispose.size !== 0) try {
      dispose(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (setParentOfDisposable(t, this), this._isDisposed) {
      const r = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      Y.DISABLE_DISPOSED_WARNING || console.warn(r.stack), reportPostDisposeWrite(r);
    } else this._toDispose.add(t);
    return t;
  }
  delete(t) {
    if (t) {
      if (t === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(t), t.dispose();
    }
  }
  deleteAndLeak(t) {
    t && this._toDispose.has(t) && (this._toDispose.delete(t), setParentOfDisposable(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const r = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      Y.DISABLE_DISPOSED_WARNING || console.warn(r.stack), reportLifecycleMisuse(r, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
_DisposableStore.DISABLE_DISPOSED_WARNING = !1;
var DisposableStore = _DisposableStore,
  Disposable = class {
    constructor() {
      this._store = new DisposableStore(), trackDisposable(this), setParentOfDisposable(this._store, this);
    }
    dispose() {
      markAsDisposed(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
Disposable.None = Object.freeze({
  dispose() {}
});
var _Node = class Z {
  constructor(t) {
    this.element = t, this.next = Z.Undefined, this.prev = Z.Undefined;
  }
};
_Node.Undefined = new _Node(void 0);
var Node = _Node,
  LinkedList = class {
    constructor() {
      this._first = Node.Undefined, this._last = Node.Undefined, this._size = 0;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._first;
    }
    isEmpty() {
      return this._first === Node.Undefined;
    }
    clear() {
      let e = this._first;
      for (; e !== Node.Undefined;) {
        const t = e.next;
        e.prev = Node.Undefined, e.next = Node.Undefined, e = t;
      }
      this._first = Node.Undefined, this._last = Node.Undefined, this._size = 0;
    }
    unshift(e) {
      return this._insert(e, !1);
    }
    push(e) {
      return this._insert(e, !0);
    }
    _insert(e, t) {
      const r = new Node(e);
      if (this._first === Node.Undefined) this._first = r, this._last = r;else if (t) {
        const i = this._last;
        this._last = r, r.prev = i, i.next = r;
      } else {
        const i = this._first;
        this._first = r, r.next = i, i.prev = r;
      }
      this._size += 1;
      let s = !1;
      return () => {
        s || (s = !0, this._remove(r));
      };
    }
    shift() {
      if (this._first !== Node.Undefined) {
        const e = this._first.element;
        return this._remove(this._first), e;
      }
    }
    pop() {
      if (this._last !== Node.Undefined) {
        const e = this._last.element;
        return this._remove(this._last), e;
      }
    }
    remove(e) {
      this._remove(e);
    }
    _remove(e) {
      if (e.prev !== Node.Undefined && e.next !== Node.Undefined) {
        const t = e.prev;
        t.next = e.next, e.next.prev = t;
      } else e.prev === Node.Undefined && e.next === Node.Undefined ? (this._first = Node.Undefined, this._last = Node.Undefined) : e.next === Node.Undefined ? (this._last = this._last.prev, this._last.next = Node.Undefined) : e.prev === Node.Undefined && (this._first = this._first.next, this._first.prev = Node.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let e = this._first;
      for (; e !== Node.Undefined;) yield e.element, e = e.next;
    }
  },
  hasPerformanceNow = globalThis.performance && typeof globalThis.performance.now == "function",
  StopWatch = class n1 {
    static create(t) {
      return new n1(t);
    }
    constructor(t) {
      this._now = hasPerformanceNow && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
    }
    stop() {
      this._stopTime = this._now();
    }
    reset() {
      this._startTime = this._now(), this._stopTime = -1;
    }
    elapsed() {
      return this._stopTime !== -1 ? this._stopTime - this._startTime : this._now() - this._startTime;
    }
  },
  _enableDisposeWithListenerWarning = !1,
  _enableSnapshotPotentialLeakWarning = !1,
  Event;