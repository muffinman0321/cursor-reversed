!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "21d3a9a1-cbd4-5f1c-9484-3a8c08a68487");
  } catch (e) {}
}();
function __decorate(e, a, n, t) {
  var s = arguments.length,
    r = s < 3 ? a : t === null ? t = Object.getOwnPropertyDescriptor(a, n) : t,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(e, a, n, t);else for (var i = e.length - 1; i >= 0; i--) (o = e[i]) && (r = (s < 3 ? o(r) : s > 3 ? o(a, n, r) : o(a, n)) || r);
  return s > 3 && r && Object.defineProperty(a, n, r), r;
}
function __param(e, a) {
  return function (n, t) {
    a(n, t, e);
  };
}
var Lazy = class {
    constructor(e) {
      this.executor = e, this._didRun = !1;
    }
    get hasValue() {
      return this._didRun;
    }
    get value() {
      if (!this._didRun) try {
        this._value = this.executor();
      } catch (e) {
        this._error = e;
      } finally {
        this._didRun = !0;
      }
      if (this._error) throw this._error;
      return this._value;
    }
    get rawValue() {
      return this._value;
    }
  },
  ErrorHandler = class {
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
      this.listeners.forEach(a => {
        a(e);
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
function setUnexpectedErrorHandler(e) {
  errorHandler.setUnexpectedErrorHandler(e);
}
function onUnexpectedError(e) {
  isCancellationError(e) || errorHandler.onUnexpectedError(e);
}
function onUnexpectedExternalError(e) {
  isCancellationError(e) || errorHandler.onUnexpectedExternalError(e);
}
function transformErrorForSerialization(e) {
  if (e instanceof Error) {
    const {
        name: a,
        message: n,
        cause: t
      } = e,
      s = e.stacktrace || e.stack;
    return {
      $isError: !0,
      name: a,
      message: n,
      stack: s,
      noTelemetry: ErrorNoTelemetry.isErrorNoTelemetry(e),
      cause: t ? transformErrorForSerialization(t) : void 0,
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
      ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING.some(a => e.includes(a)) && console.trace("[DebugCancellation] CancellationError created");
    }
  }
};
function canceled() {
  const e = new Error(canceledName);
  return e.name = e.message, e;
}
function illegalArgument(e) {
  return e ? new Error(`Illegal argument: ${e}`) : new Error("Illegal argument");
}
function illegalState(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
var ReadonlyError = class extends TypeError {
    constructor(e) {
      super(e ? `${e} is read-only and cannot be changed` : "Cannot change read-only property");
    }
  },
  NotImplementedError = class extends Error {
    constructor(e) {
      super("NotImplemented"), e && (this.message = e);
    }
  },
  NotSupportedError = class extends Error {
    constructor(e) {
      super("NotSupported"), e && (this.message = e);
    }
  },
  ErrorNoTelemetry = class Xn extends Error {
    constructor(a) {
      super(a), this.name = "CodeExpectedError";
    }
    static fromError(a) {
      if (a instanceof Xn) return a;
      const n = new Xn();
      return n.message = a.message, n.stack = a.stack, n;
    }
    static isErrorNoTelemetry(a) {
      return a.name === "CodeExpectedError";
    }
  },
  BugIndicatingError = class Ut extends Error {
    constructor(a) {
      super(a || "An unexpected bug occurred."), Object.setPrototypeOf(this, Ut.prototype);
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
function isCancellationErrorLoggingEnabled() {
  return _cancellationErrorLoggingEnabled;
}
function findLastIdxMonotonous(e, a, n = 0, t = e.length) {
  let s = n,
    r = t;
  for (; s < r;) {
    const o = Math.floor((s + r) / 2);
    a(e[o]) ? s = o + 1 : r = o;
  }
  return s - 1;
}
var _MonotonousArray = class Lt {
  constructor(a) {
    this._array = a, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(a) {
    if (Lt.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const t of this._array) if (this._prevFindLastPredicate(t) && !a(t)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = a;
    }
    const n = findLastIdxMonotonous(this._array, a, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
  }
};
_MonotonousArray.assertInvariants = !1;
function equals(e, a, n = (t, s) => t === s) {
  if (e === a) return !0;
  if (!e || !a || e.length !== a.length) return !1;
  for (let t = 0, s = e.length; t < s; t++) if (!n(e[t], a[t])) return !1;
  return !0;
}
function groupBy(e, a) {
  const n = [];
  let t;
  for (const s of e.slice(0).sort(a)) !t || a(t[0], s) !== 0 ? (t = [s], n.push(t)) : t.push(s);
  return n;
}
function sortedDiff(e, a, n) {
  const t = [];
  function s(i, l, m) {
    if (l === 0 && m.length === 0) return;
    const d = t[t.length - 1];
    d && d.start + d.deleteCount === i ? (d.deleteCount += l, d.toInsert.push(...m)) : t.push({
      start: i,
      deleteCount: l,
      toInsert: m
    });
  }
  let r = 0,
    o = 0;
  for (;;) {
    if (r === e.length) {
      s(r, 0, a.slice(o));
      break;
    }
    if (o === a.length) {
      s(r, e.length - r, []);
      break;
    }
    const i = e[r],
      l = a[o],
      m = n(i, l);
    m === 0 ? (r += 1, o += 1) : m < 0 ? (s(r, 1, []), r += 1) : m > 0 && (s(r, 0, [l]), o += 1);
  }
  return t;
}
function delta(e, a, n) {
  const t = sortedDiff(e, a, n),
    s = [],
    r = [];
  for (const o of t) s.push(...e.slice(o.start, o.start + o.deleteCount)), r.push(...o.toInsert);
  return {
    removed: s,
    added: r
  };
}
function coalesce(e) {
  return e.filter(a => !!a);
}
function coalesceInPlace(e) {
  let a = 0;
  for (let n = 0; n < e.length; n++) e[n] && (e[a] = e[n], a += 1);
  e.length = a;
}
function isFalsyOrEmpty(e) {
  return !Array.isArray(e) || e.length === 0;
}
function isNonEmptyArray(e) {
  return Array.isArray(e) && e.length > 0;
}
function distinct(e, a = n => n) {
  const n = new Set();
  return e.filter(t => {
    const s = a(t);
    return n.has(s) ? !1 : (n.add(s), !0);
  });
}
function shuffle(e, a) {
  let n;
  if (typeof a == "number") {
    let t = a;
    n = () => {
      const s = Math.sin(t++) * 179426549;
      return s - Math.floor(s);
    };
  } else n = Math.random;
  for (let t = e.length - 1; t > 0; t -= 1) {
    const s = Math.floor(n() * (t + 1)),
      r = e[t];
    e[t] = e[s], e[s] = r;
  }
}
function mapArrayOrNot(e, a) {
  return Array.isArray(e) ? e.map(a) : a(e);
}
function asArray(e) {
  return Array.isArray(e) ? e : [e];
}
var CompareResult;
(e => {
  function a(r) {
    return r < 0;
  }
  e.isLessThan = a;
  function n(r) {
    return r <= 0;
  }
  e.isLessThanOrEqual = n;
  function t(r) {
    return r > 0;
  }
  e.isGreaterThan = t;
  function s(r) {
    return r === 0;
  }
  e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(CompareResult || (CompareResult = {}));
function compareBy(e, a) {
  return (n, t) => a(e(n), e(t));
}
var numberComparator = (e, a) => e - a,
  _CallbackIterable = class Jn {
    constructor(a) {
      this.iterate = a;
    }
    forEach(a) {
      this.iterate(n => (a(n), !0));
    }
    toArray() {
      const a = [];
      return this.iterate(n => (a.push(n), !0)), a;
    }
    filter(a) {
      return new Jn(n => this.iterate(t => a(t) ? n(t) : !0));
    }
    map(a) {
      return new Jn(n => this.iterate(t => n(a(t))));
    }
    some(a) {
      let n = !1;
      return this.iterate(t => (n = a(t), !n)), n;
    }
    findFirst(a) {
      let n;
      return this.iterate(t => a(t) ? (n = t, !1) : !0), n;
    }
    findLast(a) {
      let n;
      return this.iterate(t => (a(t) && (n = t), !0)), n;
    }
    findLastMaxBy(a) {
      let n,
        t = !0;
      return this.iterate(s => ((t || CompareResult.isGreaterThan(a(s, n))) && (t = !1, n = s), !0)), n;
    }
  };
_CallbackIterable.empty = new _CallbackIterable(e => {});
var _a, _b;
function groupBy2(e, a) {
  const n = Object.create(null);
  for (const t of e) {
    const s = a(t);
    let r = n[s];
    r || (r = n[s] = []), r.push(t);
  }
  return n;
}
function diffSets(e, a) {
  const n = [],
    t = [];
  for (const s of e) a.has(s) || n.push(s);
  for (const s of a) e.has(s) || t.push(s);
  return {
    removed: n,
    added: t
  };
}
var SetWithKey = class {
    constructor(e, a) {
      this.toKey = a, this._map = new Map(), this[_a] = "SetWithKey";
      for (const n of e) this.add(n);
    }
    get size() {
      return this._map.size;
    }
    add(e) {
      const a = this.toKey(e);
      return this._map.set(a, e), this;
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
    forEach(e, a) {
      this._map.forEach(n => e.call(a, n, n, this));
    }
    [(_b = Symbol.iterator, _a = Symbol.toStringTag, _b)]() {
      return this.values();
    }
  },
  _a2,
  _b2,
  _c;
function getOrSet(e, a, n) {
  let t = e.get(a);
  return t === void 0 && (t = n, e.set(a, t)), t;
}
var ResourceMapEntry = class {
  constructor(e, a) {
    this.uri = e, this.value = a;
  }
};
function isEntries(e) {
  return Array.isArray(e);
}
var _ResourceMap = class Ze {
  constructor(a, n) {
    if (this[_a2] = "ResourceMap", a instanceof Ze) this.map = new Map(a.map), this.toKey = n ?? Ze.defaultToKey;else if (isEntries(a)) {
      this.map = new Map(), this.toKey = n ?? Ze.defaultToKey;
      for (const [t, s] of a) this.set(t, s);
    } else this.map = new Map(), this.toKey = a ?? Ze.defaultToKey;
  }
  set(a, n) {
    return this.map.set(this.toKey(a), new ResourceMapEntry(a, n)), this;
  }
  get(a) {
    return this.map.get(this.toKey(a))?.value;
  }
  has(a) {
    return this.map.has(this.toKey(a));
  }
  get size() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  delete(a) {
    return this.map.delete(this.toKey(a));
  }
  forEach(a, n) {
    typeof n < "u" && (a = a.bind(n));
    for (const [t, s] of this.map) a(s.value, s.uri, this);
  }
  *values() {
    for (const a of this.map.values()) yield a.value;
  }
  *keys() {
    for (const a of this.map.values()) yield a.uri;
  }
  *entries() {
    for (const a of this.map.values()) yield [a.uri, a.value];
  }
  *[(_a2 = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, a] of this.map) yield [a.uri, a.value];
  }
};
_ResourceMap.defaultToKey = e => e.toString();
var ResourceMap = _ResourceMap,
  ResourceSet = class {
    constructor(e, a) {
      this[_b2] = "ResourceSet", !e || typeof e == "function" ? this._map = new ResourceMap(e) : (this._map = new ResourceMap(a), e.forEach(this.add, this));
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
    forEach(e, a) {
      this._map.forEach((n, t) => e.call(a, t, t, this));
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
    get(e, a = 0) {
      const n = this._map.get(e);
      if (n) return a !== 0 && this.touch(n, a), n.value;
    }
    set(e, a, n = 0) {
      let t = this._map.get(e);
      if (t) t.value = a, n !== 0 && this.touch(t, n);else {
        switch (t = {
          key: e,
          value: a,
          next: void 0,
          previous: void 0
        }, n) {
          case 0:
            this.addItemLast(t);
            break;
          case 1:
            this.addItemFirst(t);
            break;
          case 2:
            this.addItemLast(t);
            break;
          default:
            this.addItemLast(t);
            break;
        }
        this._map.set(e, t), this._size++;
      }
      return this;
    }
    delete(e) {
      return !!this.remove(e);
    }
    remove(e) {
      const a = this._map.get(e);
      if (a) return this._map.delete(e), this.removeItem(a), this._size--, a.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      const e = this._head;
      return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
    }
    forEach(e, a) {
      const n = this._state;
      let t = this._head;
      for (; t;) {
        if (a ? e.bind(a)(t.value, t.key, this) : e(t.value, t.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
        t = t.next;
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
    *iterateLinked(e, a, n) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!a) return;
        const t = n(a);
        a = a.next, yield t;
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
      let a = this._head,
        n = this.size;
      for (; a && n > e;) this._map.delete(a.key), a = a.next, n--;
      this._head = a, this._size = n, a && (a.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let a = this._tail,
        n = this.size;
      for (; a && n > e;) this._map.delete(a.key), a = a.previous, n--;
      this._tail = a, this._size = n, a && (a.next = void 0), this._state++;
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
        const a = e.next,
          n = e.previous;
        if (!a || !n) throw new Error("Invalid list");
        a.previous = n, n.next = a;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, a) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(a !== 1 && a !== 2)) {
        if (a === 1) {
          if (e === this._head) return;
          const n = e.next,
            t = e.previous;
          e === this._tail ? (t.next = void 0, this._tail = t) : (n.previous = t, t.next = n), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (a === 2) {
          if (e === this._tail) return;
          const n = e.next,
            t = e.previous;
          e === this._head ? (n.previous = void 0, this._head = n) : (n.previous = t, t.next = n), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      const e = [];
      return this.forEach((a, n) => {
        e.push([n, a]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (const [a, n] of e) this.set(a, n);
    }
  },
  Cache = class extends LinkedMap {
    constructor(e, a = 1) {
      super(), this._limit = e, this._ratio = Math.min(Math.max(0, a), 1);
    }
    get limit() {
      return this._limit;
    }
    set limit(e) {
      this._limit = e, this.checkTrim();
    }
    get ratio() {
      return this._ratio;
    }
    set ratio(e) {
      this._ratio = Math.min(Math.max(0, e), 1), this.checkTrim();
    }
    get(e, a = 2) {
      return super.get(e, a);
    }
    peek(e) {
      return super.get(e, 0);
    }
    set(e, a) {
      return super.set(e, a, 2), this;
    }
    checkTrim() {
      this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
    }
  },
  LRUCache = class extends Cache {
    constructor(e, a = 1) {
      super(e, a);
    }
    trim(e) {
      this.trimOld(e);
    }
    set(e, a) {
      return super.set(e, a), this.checkTrim(), this;
    }
  },
  SetMap = class {
    constructor() {
      this.map = new Map();
    }
    add(e, a) {
      let n = this.map.get(e);
      n || (n = new Set(), this.map.set(e, n)), n.add(a);
    }
    delete(e, a) {
      const n = this.map.get(e);
      n && (n.delete(a), n.size === 0 && this.map.delete(e));
    }
    forEach(e, a) {
      const n = this.map.get(e);
      n && n.forEach(a);
    }
    get(e) {
      const a = this.map.get(e);
      return a || new Set();
    }
  };
function createSingleCallFunction(e, a) {
  const n = this;
  let t = !1,
    s;
  return function () {
    if (t) return s;
    if (t = !0, a) try {
      s = e.apply(n, arguments);
    } finally {
      a();
    } else s = e.apply(n, arguments);
    return s;
  };
}
function ok(e, a) {
  if (!e) throw new Error(a ? `Assertion failed (${a})` : "Assertion Failed");
}
function assertNever(e, a = "Unreachable") {
  throw new Error(a);
}
function assert(e, a = "unexpected state") {
  if (!e) throw typeof a == "string" ? new BugIndicatingError(`Assertion Failed: ${a}`) : a;
}
function isString(e) {
  return typeof e == "string";
}
function isStringArray(e) {
  return Array.isArray(e) && e.every(a => isString(a));
}
function isObject(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function isTypedArray(e) {
  const a = Object.getPrototypeOf(Uint8Array);
  return typeof e == "object" && e instanceof a;
}
function isNumber(e) {
  return typeof e == "number" && !isNaN(e);
}
function isIterable(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function isUndefined(e) {
  return typeof e > "u";
}
function isDefined(e) {
  return !isUndefinedOrNull(e);
}
function isUndefinedOrNull(e) {
  return isUndefined(e) || e === null;
}
function assertType(e, a) {
  if (!e) throw new Error(a ? `Unexpected type, expected '${a}'` : "Unexpected type");
}
function assertIsDefined(e) {
  return assert(e != null, "Argument is `undefined` or `null`."), e;
}
var hasOwnProperty = Object.prototype.hasOwnProperty;
function isEmptyObject(e) {
  if (!isObject(e)) return !1;
  for (const a in e) if (hasOwnProperty.call(e, a)) return !1;
  return !0;
}
function isFunction(e) {
  return typeof e == "function";
}
function validateConstraint(e, a) {
  if (isString(a)) {
    if (typeof e !== a) throw new Error(`argument does not match constraint: typeof ${a}`);
  } else if (isFunction(a)) {
    try {
      if (e instanceof a) return;
    } catch {}
    if (!isUndefinedOrNull(e) && e.constructor === a || a.length === 1 && a.call(void 0, e) === !0) return;
    throw new Error("argument does not match one of these constraints: arg instanceof constraint, arg.constructor === constraint, nor constraint(arg) === true");
  }
}
var Iterable;
(e => {
  function a(C) {
    return C && typeof C == "object" && typeof C[Symbol.iterator] == "function";
  }
  e.is = a;
  const n = Object.freeze([]);
  function t() {
    return n;
  }
  e.empty = t;
  function* s(C) {
    yield C;
  }
  e.single = s;
  function r(C) {
    return a(C) ? C : s(C);
  }
  e.wrap = r;
  function o(C) {
    return C || n;
  }
  e.from = o;
  function* i(C) {
    for (let M = C.length - 1; M >= 0; M--) yield C[M];
  }
  e.reverse = i;
  function l(C) {
    return !C || C[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = l;
  function m(C) {
    return C[Symbol.iterator]().next().value;
  }
  e.first = m;
  function d(C, M) {
    let b = 0;
    for (const U of C) if (M(U, b++)) return !0;
    return !1;
  }
  e.some = d;
  function c(C, M) {
    for (const b of C) if (M(b)) return b;
  }
  e.find = c;
  function* u(C, M) {
    for (const b of C) M(b) && (yield b);
  }
  e.filter = u;
  function* _(C, M) {
    let b = 0;
    for (const U of C) yield M(U, b++);
  }
  e.map = _;
  function* T(C, M) {
    let b = 0;
    for (const U of C) yield* M(U, b++);
  }
  e.flatMap = T;
  function* v(...C) {
    for (const M of C) isIterable(M) ? yield* M : yield M;
  }
  e.concat = v;
  function g(C, M, b) {
    let U = b;
    for (const G of C) U = M(U, G);
    return U;
  }
  e.reduce = g;
  function h(C) {
    let M = 0;
    for (const b of C) M++;
    return M;
  }
  e.length = h;
  function* S(C, M, b = C.length) {
    for (M < -C.length && (M = 0), M < 0 && (M += C.length), b < 0 ? b += C.length : b > C.length && (b = C.length); M < b; M++) yield C[M];
  }
  e.slice = S;
  function y(C, M = Number.POSITIVE_INFINITY) {
    const b = [];
    if (M === 0) return [b, C];
    const U = C[Symbol.iterator]();
    for (let G = 0; G < M; G++) {
      const x = U.next();
      if (x.done) return [b, e.empty()];
      b.push(x.value);
    }
    return [b, {
      [Symbol.iterator]() {
        return U;
      }
    }];
  }
  e.consume = y;
  async function A(C) {
    const M = [];
    for await (const b of C) M.push(b);
    return Promise.resolve(M);
  }
  e.asyncToArray = A;
})(Iterable || (Iterable = {}));
var shouldReportLeaks = void 0,
  reportedLifecycleMisuses = new Set(),
  MAX_REPORTED_LIFECYCLE_MISUSES = 50;
function reportLifecycleMisuse(e, a) {
  if (disposableTracker?.onLifecycleMisuse?.(e, a), !shouldReportLeaks) return;
  const n = `${a}\0${e.stack ?? ""}`;
  reportedLifecycleMisuses.has(n) || reportedLifecycleMisuses.size >= MAX_REPORTED_LIFECYCLE_MISUSES || (reportedLifecycleMisuses.add(n), shouldReportLeaks(e, a));
}
function reportPostDisposeWrite(e) {
  reportLifecycleMisuse(e, "disposable_post_dispose_set");
}
var TRACK_DISPOSABLES = !1,
  disposableTracker = null,
  _DisposableTracker = class wt {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(a) {
      let n = this.livingDisposables.get(a);
      return n || (n = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: a,
        idx: wt.idx++
      }, this.livingDisposables.set(a, n)), n;
    }
    trackDisposable(a) {
      const n = this.getDisposableData(a);
      n.source || (n.source = new Error().stack);
    }
    setParent(a, n) {
      const t = this.getDisposableData(a);
      t.parent = n;
    }
    markAsDisposed(a) {
      this.livingDisposables.delete(a);
    }
    markAsSingleton(a) {
      this.getDisposableData(a).isSingleton = !0;
    }
    getRootParent(a, n) {
      const t = n.get(a);
      if (t) return t;
      const s = a.parent ? this.getRootParent(this.getDisposableData(a.parent), n) : a;
      return n.set(a, s), s;
    }
    getTrackedDisposables() {
      const a = new Map();
      return [...this.livingDisposables.entries()].filter(([, t]) => t.source !== null && !this.getRootParent(t, a).isSingleton).flatMap(([t]) => t);
    }
    computeLeakingDisposables(a = 10, n) {
      let t;
      if (n) t = n;else {
        const l = new Map(),
          m = [...this.livingDisposables.values()].filter(c => c.source !== null && !this.getRootParent(c, l).isSingleton);
        if (m.length === 0) return;
        const d = new Set(m.map(c => c.value));
        if (t = m.filter(c => !(c.parent && d.has(c.parent))), t.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!t) return;
      function s(l) {
        function m(c, u) {
          for (; c.length > 0 && u.some(_ => typeof _ == "string" ? _ === c[0] : c[0].match(_));) c.shift();
        }
        const d = l.source.split(`
`).map(c => c.trim().replace("at ", "")).filter(c => c !== "");
        return m(d, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), d.reverse();
      }
      const r = new SetMap();
      for (const l of t) {
        const m = s(l);
        for (let d = 0; d <= m.length; d++) r.add(m.slice(0, d).join(`
`), l);
      }
      t.sort(compareBy(l => l.idx, numberComparator));
      let o = "",
        i = 0;
      for (const l of t.slice(0, a)) {
        i++;
        const m = s(l),
          d = [];
        for (let c = 0; c < m.length; c++) {
          let u = m[c];
          u = `(shared with ${r.get(m.slice(0, c + 1).join(`
`)).size}/${t.length} leaks) at ${u}`;
          const T = r.get(m.slice(0, c).join(`
`)),
            v = groupBy2([...T].map(g => s(g)[c]), g => g);
          delete v[m[c]];
          for (const [g, h] of Object.entries(v)) d.unshift(`    - stacktraces of ${h.length} other leaks continue with ${g}`);
          d.unshift(u);
        }
        o += `


==================== Leaking disposable ${i}/${t.length}: ${l.value.constructor.name} ====================
${d.join(`
`)}
============================================================

`;
      }
      return t.length > a && (o += `


... and ${t.length - a} more leaking disposables

`), {
        leaks: t,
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
    trackDisposable(a) {
      const n = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        a[e] || console.log(n);
      }, 3e3);
    }
    setParent(a, n) {
      if (a && a !== Disposable.None) try {
        a[e] = !0;
      } catch {}
    }
    markAsDisposed(a) {
      if (a && a !== Disposable.None) try {
        a[e] = !0;
      } catch {}
    }
    markAsSingleton(a) {}
  }());
}
function trackDisposable(e) {
  return disposableTracker?.trackDisposable(e), e;
}
function markAsDisposed(e) {
  disposableTracker?.markAsDisposed(e);
}
function setParentOfDisposable(e, a) {
  disposableTracker?.setParent(e, a);
}
function setParentOfDisposables(e, a) {
  if (disposableTracker) for (const n of e) disposableTracker.setParent(n, a);
}
function markAsSingleton(e) {
  return disposableTracker?.markAsSingleton(e), e;
}
function isDisposable(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function dispose(e) {
  if (Iterable.is(e)) {
    let a;
    for (const n of e) if (n) try {
      n.dispose();
    } catch (t) {
      (a ??= []).push(t);
    }
    if (a !== void 0) throw a.length === 1 ? a[0] : new AggregateError(a, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function disposeAll(...e) {
  dispose(e);
}
function combinedDisposable(...e) {
  const a = toDisposable(() => dispose(e));
  return setParentOfDisposables(e, a), a;
}
function toDisposable(e) {
  const a = trackDisposable({
    dispose: createSingleCallFunction(() => {
      markAsDisposed(a), e();
    })
  });
  return a;
}
var _DisposableStore = class Qn {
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
  has(a) {
    return this._toDispose.has(a);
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
  add(a) {
    if (!a) return a;
    if (a === this) throw new Error("Cannot register a disposable on itself!");
    if (setParentOfDisposable(a, this), this._isDisposed) {
      const n = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      Qn.DISABLE_DISPOSED_WARNING || console.warn(n.stack), reportPostDisposeWrite(n);
    } else this._toDispose.add(a);
    return a;
  }
  delete(a) {
    if (a) {
      if (a === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(a), a.dispose();
    }
  }
  deleteAndLeak(a) {
    a && this._toDispose.has(a) && (this._toDispose.delete(a), setParentOfDisposable(a, null));
  }
  transferOut(a) {
    if (this._isDisposed) {
      const n = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      Qn.DISABLE_DISPOSED_WARNING || console.warn(n.stack), reportLifecycleMisuse(n, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(a), a;
  }
};
_DisposableStore.DISABLE_DISPOSED_WARNING = !1;
var DisposableStore = _DisposableStore,
  TransferableDisposable = class {
    constructor(e) {
      this._isDisposed = !1, this._value = e, trackDisposable(this), setParentOfDisposable(e, this);
    }
    get value() {
      if (this._value === void 0) {
        const e = new Error(this._isDisposed ? "TransferableDisposable: the held value has been disposed" : "TransferableDisposable: the held value was already transferred out");
        throw DisposableStore.DISABLE_DISPOSED_WARNING || console.warn(e.stack), reportLifecycleMisuse(e, this._isDisposed ? "disposable_use_after_dispose" : "disposable_use_after_transfer"), e;
      }
      return this._value;
    }
    get rawValue() {
      return this._value;
    }
    transferOut() {
      const e = this.value;
      return this._value = void 0, setParentOfDisposable(e, null), e;
    }
    dispose() {
      this._isDisposed || (this._isDisposed = !0, markAsDisposed(this), this._value?.dispose(), this._value = void 0);
    }
    [Symbol.dispose]() {
      this.dispose();
    }
  },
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
var MutableDisposable = class {
    constructor() {
      this._isDisposed = !1, trackDisposable(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const a = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          DisposableStore.DISABLE_DISPOSED_WARNING || console.warn(a.stack), reportPostDisposeWrite(a), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && setParentOfDisposable(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, markAsDisposed(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && setParentOfDisposable(e, null), e;
    }
  },
  DisposableMap = class {
    constructor(e = new Map()) {
      this._isDisposed = !1, this._store = e, trackDisposable(this);
    }
    dispose() {
      markAsDisposed(this), this._isDisposed = !0, this.clearAndDisposeAll();
    }
    clearAndDisposeAll() {
      if (this._store.size) try {
        dispose(this._store.values());
      } finally {
        this._store.clear();
      }
    }
    has(e) {
      return this._store.has(e);
    }
    get size() {
      return this._store.size;
    }
    get(e) {
      return this._store.get(e);
    }
    set(e, a, n = !1) {
      if (this._isDisposed) {
        const t = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
        console.warn(t.stack), reportPostDisposeWrite(t);
        return;
      }
      n || this._store.get(e)?.dispose(), this._store.set(e, a);
    }
    deleteAndDispose(e) {
      this._store.get(e)?.dispose(), this._store.delete(e);
    }
    deleteAndLeak(e) {
      const a = this._store.get(e);
      return this._store.delete(e), a;
    }
    keys() {
      return this._store.keys();
    }
    values() {
      return this._store.values();
    }
    [Symbol.iterator]() {
      return this._store[Symbol.iterator]();
    }
  };
function newWriteableStream(e, a) {
  return new WriteableStreamImpl(e, a);
}