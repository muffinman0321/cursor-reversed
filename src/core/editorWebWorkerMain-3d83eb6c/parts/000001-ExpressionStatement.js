!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "19694ea3-1f01-5b87-92f4-aea337a0ef74");
  } catch (e) {}
}();
var ErrorHandler = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (t) {
        setTimeout(() => {
          throw t.stack ? ErrorNoTelemetry.isErrorNoTelemetry(t) ? new ErrorNoTelemetry(t.message + `

` + t.stack) : new Error(t.message + `

` + t.stack) : t;
        }, 0);
      };
    }
    addListener(t) {
      return this.listeners.push(t), () => {
        this._removeListener(t);
      };
    }
    emit(t) {
      this.listeners.forEach(e => {
        e(t);
      });
    }
    _removeListener(t) {
      this.listeners.splice(this.listeners.indexOf(t), 1);
    }
    setUnexpectedErrorHandler(t) {
      this.unexpectedErrorHandler = t;
    }
    getUnexpectedErrorHandler() {
      return this.unexpectedErrorHandler;
    }
    onUnexpectedError(t) {
      this.unexpectedErrorHandler(t), this.emit(t);
    }
    onUnexpectedExternalError(t) {
      this.unexpectedErrorHandler(t);
    }
  },
  errorHandler = new ErrorHandler();
function onUnexpectedError(t) {
  isCancellationError(t) || errorHandler.onUnexpectedError(t);
}
function transformErrorForSerialization(t) {
  if (t instanceof Error) {
    const {
        name: e,
        message: n,
        cause: r
      } = t,
      i = t.stacktrace || t.stack;
    return {
      $isError: !0,
      name: e,
      message: n,
      stack: i,
      noTelemetry: ErrorNoTelemetry.isErrorNoTelemetry(t),
      cause: r ? transformErrorForSerialization(r) : void 0,
      code: t.code
    };
  }
  return t;
}
var canceledName = "Canceled";
function isCancellationError(t) {
  return t instanceof CancellationError ? !0 : t instanceof Error && t.name === canceledName && t.message === canceledName;
}
var CancellationError = class extends Error {
    constructor() {
      if (super(canceledName), this.name = this.message, _cancellationErrorLoggingEnabled && typeof console < "u" && shouldLogCancellationDebugTrace()) {
        const t = new Error().stack ?? "";
        ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING.some(e => t.includes(e)) && console.trace("[DebugCancellation] CancellationError created");
      }
    }
  },
  ErrorNoTelemetry = class wt extends Error {
    constructor(e) {
      super(e), this.name = "CodeExpectedError";
    }
    static fromError(e) {
      if (e instanceof wt) return e;
      const n = new wt();
      return n.message = e.message, n.stack = e.stack, n;
    }
    static isErrorNoTelemetry(e) {
      return e.name === "CodeExpectedError";
    }
  },
  BugIndicatingError = class kt extends Error {
    constructor(e) {
      super(e || "An unexpected bug occurred."), Object.setPrototypeOf(this, kt.prototype);
    }
  },
  ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  CANCELLATION_DEBUG_TRACE_THROTTLE_MS = 5e3,
  _nextCancellationDebugTraceTime = 0;
function shouldLogCancellationDebugTrace() {
  const t = Date.now();
  return t < _nextCancellationDebugTraceTime ? !1 : (_nextCancellationDebugTraceTime = t + CANCELLATION_DEBUG_TRACE_THROTTLE_MS, !0);
}
var _cancellationErrorLoggingEnabled = !1,
  _a,
  _b;
function groupBy(t, e) {
  const n = Object.create(null);
  for (const r of t) {
    const i = e(r);
    let s = n[i];
    s || (s = n[i] = []), s.push(r);
  }
  return n;
}
var SetWithKey = class {
  constructor(t, e) {
    this.toKey = e, this._map = new Map(), this[_a] = "SetWithKey";
    for (const n of t) this.add(n);
  }
  get size() {
    return this._map.size;
  }
  add(t) {
    const e = this.toKey(t);
    return this._map.set(e, t), this;
  }
  delete(t) {
    return this._map.delete(this.toKey(t));
  }
  has(t) {
    return this._map.has(this.toKey(t));
  }
  *entries() {
    for (const t of this._map.values()) yield [t, t];
  }
  keys() {
    return this.values();
  }
  *values() {
    for (const t of this._map.values()) yield t;
  }
  clear() {
    this._map.clear();
  }
  forEach(t, e) {
    this._map.forEach(n => t.call(e, n, n, this));
  }
  [(_b = Symbol.iterator, _a = Symbol.toStringTag, _b)]() {
    return this.values();
  }
};
function createSingleCallFunction(t, e) {
  const n = this;
  let r = !1,
    i;
  return function () {
    if (r) return i;
    if (r = !0, e) try {
      i = t.apply(n, arguments);
    } finally {
      e();
    } else i = t.apply(n, arguments);
    return i;
  };
}
function findLastMonotonous(t, e) {
  const n = findLastIdxMonotonous(t, e);
  return n === -1 ? void 0 : t[n];
}
function findLastIdxMonotonous(t, e, n = 0, r = t.length) {
  let i = n,
    s = r;
  for (; i < s;) {
    const o = Math.floor((i + s) / 2);
    e(t[o]) ? i = o + 1 : s = o;
  }
  return i - 1;
}
function findFirstMonotonous(t, e) {
  const n = findFirstIdxMonotonousOrArrLen(t, e);
  return n === t.length ? void 0 : t[n];
}
function findFirstIdxMonotonousOrArrLen(t, e, n = 0, r = t.length) {
  let i = n,
    s = r;
  for (; i < s;) {
    const o = Math.floor((i + s) / 2);
    e(t[o]) ? s = o : i = o + 1;
  }
  return i;
}
var _MonotonousArray = class Ot {
  constructor(e) {
    this._array = e, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(e) {
    if (Ot.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const r of this._array) if (this._prevFindLastPredicate(r) && !e(r)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = e;
    }
    const n = findLastIdxMonotonous(this._array, e, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
  }
};
_MonotonousArray.assertInvariants = !1;
var MonotonousArray = _MonotonousArray;
function equals(t, e, n = (r, i) => r === i) {
  if (t === e) return !0;
  if (!t || !e || t.length !== e.length) return !1;
  for (let r = 0, i = t.length; r < i; r++) if (!n(t[r], e[r])) return !1;
  return !0;
}
function* groupAdjacentBy(t, e) {
  let n, r;
  for (const i of t) r !== void 0 && e(r, i) ? n.push(i) : (n && (yield n), n = [i]), r = i;
  n && (yield n);
}
function forEachAdjacent(t, e) {
  for (let n = 0; n <= t.length; n++) e(n === 0 ? void 0 : t[n - 1], n === t.length ? void 0 : t[n]);
}
function forEachWithNeighbors(t, e) {
  for (let n = 0; n < t.length; n++) e(n === 0 ? void 0 : t[n - 1], t[n], n + 1 === t.length ? void 0 : t[n + 1]);
}
function pushMany(t, e) {
  for (const n of e) t.push(n);
}
var CompareResult;
(t => {
  function e(s) {
    return s < 0;
  }
  t.isLessThan = e;
  function n(s) {
    return s <= 0;
  }
  t.isLessThanOrEqual = n;
  function r(s) {
    return s > 0;
  }
  t.isGreaterThan = r;
  function i(s) {
    return s === 0;
  }
  t.isNeitherLessOrGreaterThan = i, t.greaterThan = 1, t.lessThan = -1, t.neitherLessOrGreaterThan = 0;
})(CompareResult || (CompareResult = {}));
function compareBy(t, e) {
  return (n, r) => e(t(n), t(r));
}
var numberComparator = (t, e) => t - e;
function reverseOrder(t) {
  return (e, n) => -t(e, n);
}
var _CallbackIterable = class vt {
  constructor(e) {
    this.iterate = e;
  }
  forEach(e) {
    this.iterate(n => (e(n), !0));
  }
  toArray() {
    const e = [];
    return this.iterate(n => (e.push(n), !0)), e;
  }
  filter(e) {
    return new vt(n => this.iterate(r => e(r) ? n(r) : !0));
  }
  map(e) {
    return new vt(n => this.iterate(r => n(e(r))));
  }
  some(e) {
    let n = !1;
    return this.iterate(r => (n = e(r), !n)), n;
  }
  findFirst(e) {
    let n;
    return this.iterate(r => e(r) ? (n = r, !1) : !0), n;
  }
  findLast(e) {
    let n;
    return this.iterate(r => (e(r) && (n = r), !0)), n;
  }
  findLastMaxBy(e) {
    let n,
      r = !0;
    return this.iterate(i => ((r || CompareResult.isGreaterThan(e(i, n))) && (r = !1, n = i), !0)), n;
  }
};
_CallbackIterable.empty = new _CallbackIterable(t => {});
var _a2,
  _b2,
  _c,
  ResourceMapEntry = class {
    constructor(t, e) {
      this.uri = t, this.value = e;
    }
  };
function isEntries(t) {
  return Array.isArray(t);
}
var _ResourceMap = class ne {
  constructor(e, n) {
    if (this[_a2] = "ResourceMap", e instanceof ne) this.map = new Map(e.map), this.toKey = n ?? ne.defaultToKey;else if (isEntries(e)) {
      this.map = new Map(), this.toKey = n ?? ne.defaultToKey;
      for (const [r, i] of e) this.set(r, i);
    } else this.map = new Map(), this.toKey = e ?? ne.defaultToKey;
  }
  set(e, n) {
    return this.map.set(this.toKey(e), new ResourceMapEntry(e, n)), this;
  }
  get(e) {
    return this.map.get(this.toKey(e))?.value;
  }
  has(e) {
    return this.map.has(this.toKey(e));
  }
  get size() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  delete(e) {
    return this.map.delete(this.toKey(e));
  }
  forEach(e, n) {
    typeof n < "u" && (e = e.bind(n));
    for (const [r, i] of this.map) e(i.value, i.uri, this);
  }
  *values() {
    for (const e of this.map.values()) yield e.value;
  }
  *keys() {
    for (const e of this.map.values()) yield e.uri;
  }
  *entries() {
    for (const e of this.map.values()) yield [e.uri, e.value];
  }
  *[(_a2 = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, e] of this.map) yield [e.uri, e.value];
  }
};
_ResourceMap.defaultToKey = t => t.toString();
var ResourceMap = _ResourceMap,
  ResourceSet = class {
    constructor(t, e) {
      this[_b2] = "ResourceSet", !t || typeof t == "function" ? this._map = new ResourceMap(t) : (this._map = new ResourceMap(e), t.forEach(this.add, this));
    }
    get size() {
      return this._map.size;
    }
    add(t) {
      return this._map.set(t, t), this;
    }
    clear() {
      this._map.clear();
    }
    delete(t) {
      return this._map.delete(t);
    }
    forEach(t, e) {
      this._map.forEach((n, r) => t.call(e, r, r, this));
    }
    has(t) {
      return this._map.has(t);
    }
    *entries() {
      for (const t of this._map.entries()) yield t;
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
    has(t) {
      return this._map.has(t);
    }
    get(t, e = 0) {
      const n = this._map.get(t);
      if (n) return e !== 0 && this.touch(n, e), n.value;
    }
    set(t, e, n = 0) {
      let r = this._map.get(t);
      if (r) r.value = e, n !== 0 && this.touch(r, n);else {
        switch (r = {
          key: t,
          value: e,
          next: void 0,
          previous: void 0
        }, n) {
          case 0:
            this.addItemLast(r);
            break;
          case 1:
            this.addItemFirst(r);
            break;
          case 2:
            this.addItemLast(r);
            break;
          default:
            this.addItemLast(r);
            break;
        }
        this._map.set(t, r), this._size++;
      }
      return this;
    }
    delete(t) {
      return !!this.remove(t);
    }
    remove(t) {
      const e = this._map.get(t);
      if (e) return this._map.delete(t), this.removeItem(e), this._size--, e.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      const t = this._head;
      return this._map.delete(t.key), this.removeItem(t), this._size--, t.value;
    }
    forEach(t, e) {
      const n = this._state;
      let r = this._head;
      for (; r;) {
        if (e ? t.bind(e)(r.value, r.key, this) : t(r.value, r.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
        r = r.next;
      }
    }
    keys() {
      return this.iterateLinked(this._state, this._head, t => t.key);
    }
    values() {
      return this.iterateLinked(this._state, this._head, t => t.value);
    }
    entries() {
      return this.iterateLinked(this._state, this._head, t => [t.key, t.value]);
    }
    *iterateLinked(t, e, n) {
      for (;;) {
        if (this._state !== t) throw new Error("LinkedMap got modified during iteration.");
        if (!e) return;
        const r = n(e);
        e = e.next, yield r;
      }
    }
    [(_c = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(t) {
      if (t >= this.size) return;
      if (t === 0) {
        this.clear();
        return;
      }
      let e = this._head,
        n = this.size;
      for (; e && n > t;) this._map.delete(e.key), e = e.next, n--;
      this._head = e, this._size = n, e && (e.previous = void 0), this._state++;
    }
    trimNew(t) {
      if (t >= this.size) return;
      if (t === 0) {
        this.clear();
        return;
      }
      let e = this._tail,
        n = this.size;
      for (; e && n > t;) this._map.delete(e.key), e = e.previous, n--;
      this._tail = e, this._size = n, e && (e.next = void 0), this._state++;
    }
    addItemFirst(t) {
      if (!this._head && !this._tail) this._tail = t;else if (this._head) t.next = this._head, this._head.previous = t;else throw new Error("Invalid list");
      this._head = t, this._state++;
    }
    addItemLast(t) {
      if (!this._head && !this._tail) this._head = t;else if (this._tail) t.previous = this._tail, this._tail.next = t;else throw new Error("Invalid list");
      this._tail = t, this._state++;
    }
    removeItem(t) {
      if (t === this._head && t === this._tail) this._head = void 0, this._tail = void 0;else if (t === this._head) {
        if (!t.next) throw new Error("Invalid list");
        t.next.previous = void 0, this._head = t.next;
      } else if (t === this._tail) {
        if (!t.previous) throw new Error("Invalid list");
        t.previous.next = void 0, this._tail = t.previous;
      } else {
        const e = t.next,
          n = t.previous;
        if (!e || !n) throw new Error("Invalid list");
        e.previous = n, n.next = e;
      }
      t.next = void 0, t.previous = void 0, this._state++;
    }
    touch(t, e) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(e !== 1 && e !== 2)) {
        if (e === 1) {
          if (t === this._head) return;
          const n = t.next,
            r = t.previous;
          t === this._tail ? (r.next = void 0, this._tail = r) : (n.previous = r, r.next = n), t.previous = void 0, t.next = this._head, this._head.previous = t, this._head = t, this._state++;
        } else if (e === 2) {
          if (t === this._tail) return;
          const n = t.next,
            r = t.previous;
          t === this._head ? (n.previous = void 0, this._head = n) : (n.previous = r, r.next = n), t.next = void 0, t.previous = this._tail, this._tail.next = t, this._tail = t, this._state++;
        }
      }
    }
    toJSON() {
      const t = [];
      return this.forEach((e, n) => {
        t.push([n, e]);
      }), t;
    }
    fromJSON(t) {
      this.clear();
      for (const [e, n] of t) this.set(e, n);
    }
  },
  Cache = class extends LinkedMap {
    constructor(t, e = 1) {
      super(), this._limit = t, this._ratio = Math.min(Math.max(0, e), 1);
    }
    get limit() {
      return this._limit;
    }
    set limit(t) {
      this._limit = t, this.checkTrim();
    }
    get ratio() {
      return this._ratio;
    }
    set ratio(t) {
      this._ratio = Math.min(Math.max(0, t), 1), this.checkTrim();
    }
    get(t, e = 2) {
      return super.get(t, e);
    }
    peek(t) {
      return super.get(t, 0);
    }
    set(t, e) {
      return super.set(t, e, 2), this;
    }
    checkTrim() {
      this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
    }
  },
  LRUCache = class extends Cache {
    constructor(t, e = 1) {
      super(t, e);
    }
    trim(t) {
      this.trimOld(t);
    }
    set(t, e) {
      return super.set(t, e), this.checkTrim(), this;
    }
  },
  SetMap = class {
    constructor() {
      this.map = new Map();
    }
    add(t, e) {
      let n = this.map.get(t);
      n || (n = new Set(), this.map.set(t, n)), n.add(e);
    }
    delete(t, e) {
      const n = this.map.get(t);
      n && (n.delete(e), n.size === 0 && this.map.delete(t));
    }
    forEach(t, e) {
      const n = this.map.get(t);
      n && n.forEach(e);
    }
    get(t) {
      const e = this.map.get(t);
      return e || new Set();
    }
  };
function assertNever(t, e = "Unreachable") {
  throw new Error(e);
}
function assert(t, e = "unexpected state") {
  if (!t) throw typeof e == "string" ? new BugIndicatingError(`Assertion Failed: ${e}`) : e;
}
function assertFn(t) {
  if (!t()) {
    debugger;
    t(), onUnexpectedError(new BugIndicatingError("Assertion Failed"));
  }
}
function checkAdjacentItems(t, e) {
  let n = 0;
  for (; n < t.length - 1;) {
    const r = t[n],
      i = t[n + 1];
    if (!e(r, i)) return !1;
    n++;
  }
  return !0;
}
function isIterable(t) {
  return !!t && typeof t[Symbol.iterator] == "function";
}
var Iterable;
(t => {
  function e(_) {
    return _ && typeof _ == "object" && typeof _[Symbol.iterator] == "function";
  }
  t.is = e;
  const n = Object.freeze([]);
  function r() {
    return n;
  }
  t.empty = r;
  function* i(_) {
    yield _;
  }
  t.single = i;
  function s(_) {
    return e(_) ? _ : i(_);
  }
  t.wrap = s;
  function o(_) {
    return _ || n;
  }
  t.from = o;
  function* a(_) {
    for (let v = _.length - 1; v >= 0; v--) yield _[v];
  }
  t.reverse = a;
  function u(_) {
    return !_ || _[Symbol.iterator]().next().done === !0;
  }
  t.isEmpty = u;
  function l(_) {
    return _[Symbol.iterator]().next().value;
  }
  t.first = l;
  function f(_, v) {
    let S = 0;
    for (const L of _) if (v(L, S++)) return !0;
    return !1;
  }
  t.some = f;
  function c(_, v) {
    for (const S of _) if (v(S)) return S;
  }
  t.find = c;
  function* m(_, v) {
    for (const S of _) v(S) && (yield S);
  }
  t.filter = m;
  function* h(_, v) {
    let S = 0;
    for (const L of _) yield v(L, S++);
  }
  t.map = h;
  function* g(_, v) {
    let S = 0;
    for (const L of _) yield* v(L, S++);
  }
  t.flatMap = g;
  function* p(..._) {
    for (const v of _) isIterable(v) ? yield* v : yield v;
  }
  t.concat = p;
  function E(_, v, S) {
    let L = S;
    for (const y of _) L = v(L, y);
    return L;
  }
  t.reduce = E;
  function d(_) {
    let v = 0;
    for (const S of _) v++;
    return v;
  }
  t.length = d;
  function* w(_, v, S = _.length) {
    for (v < -_.length && (v = 0), v < 0 && (v += _.length), S < 0 ? S += _.length : S > _.length && (S = _.length); v < S; v++) yield _[v];
  }
  t.slice = w;
  function b(_, v = Number.POSITIVE_INFINITY) {
    const S = [];
    if (v === 0) return [S, _];
    const L = _[Symbol.iterator]();
    for (let y = 0; y < v; y++) {
      const D = L.next();
      if (D.done) return [S, t.empty()];
      S.push(D.value);
    }
    return [S, {
      [Symbol.iterator]() {
        return L;
      }
    }];
  }
  t.consume = b;
  async function N(_) {
    const v = [];
    for await (const S of _) v.push(S);
    return Promise.resolve(v);
  }
  t.asyncToArray = N;
})(Iterable || (Iterable = {}));
var shouldReportLeaks = void 0,
  reportedLifecycleMisuses = new Set(),
  MAX_REPORTED_LIFECYCLE_MISUSES = 50;
function reportLifecycleMisuse(t, e) {
  if (disposableTracker?.onLifecycleMisuse?.(t, e), !shouldReportLeaks) return;
  const n = `${e}\0${t.stack ?? ""}`;
  reportedLifecycleMisuses.has(n) || reportedLifecycleMisuses.size >= MAX_REPORTED_LIFECYCLE_MISUSES || (reportedLifecycleMisuses.add(n), shouldReportLeaks(t, e));
}
function reportPostDisposeWrite(t) {
  reportLifecycleMisuse(t, "disposable_post_dispose_set");
}
var TRACK_DISPOSABLES = !1,
  disposableTracker = null,
  _DisposableTracker = class xt {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(e) {
      let n = this.livingDisposables.get(e);
      return n || (n = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: e,
        idx: xt.idx++
      }, this.livingDisposables.set(e, n)), n;
    }
    trackDisposable(e) {
      const n = this.getDisposableData(e);
      n.source || (n.source = new Error().stack);
    }
    setParent(e, n) {
      const r = this.getDisposableData(e);
      r.parent = n;
    }
    markAsDisposed(e) {
      this.livingDisposables.delete(e);
    }
    markAsSingleton(e) {
      this.getDisposableData(e).isSingleton = !0;
    }
    getRootParent(e, n) {
      const r = n.get(e);
      if (r) return r;
      const i = e.parent ? this.getRootParent(this.getDisposableData(e.parent), n) : e;
      return n.set(e, i), i;
    }
    getTrackedDisposables() {
      const e = new Map();
      return [...this.livingDisposables.entries()].filter(([, r]) => r.source !== null && !this.getRootParent(r, e).isSingleton).flatMap(([r]) => r);
    }
    computeLeakingDisposables(e = 10, n) {
      let r;
      if (n) r = n;else {
        const u = new Map(),
          l = [...this.livingDisposables.values()].filter(c => c.source !== null && !this.getRootParent(c, u).isSingleton);
        if (l.length === 0) return;
        const f = new Set(l.map(c => c.value));
        if (r = l.filter(c => !(c.parent && f.has(c.parent))), r.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!r) return;
      function i(u) {
        function l(c, m) {
          for (; c.length > 0 && m.some(h => typeof h == "string" ? h === c[0] : c[0].match(h));) c.shift();
        }
        const f = u.source.split(`
`).map(c => c.trim().replace("at ", "")).filter(c => c !== "");
        return l(f, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), f.reverse();
      }
      const s = new SetMap();
      for (const u of r) {
        const l = i(u);
        for (let f = 0; f <= l.length; f++) s.add(l.slice(0, f).join(`
`), u);
      }
      r.sort(compareBy(u => u.idx, numberComparator));
      let o = "",
        a = 0;
      for (const u of r.slice(0, e)) {
        a++;
        const l = i(u),
          f = [];
        for (let c = 0; c < l.length; c++) {
          let m = l[c];
          m = `(shared with ${s.get(l.slice(0, c + 1).join(`
`)).size}/${r.length} leaks) at ${m}`;
          const g = s.get(l.slice(0, c).join(`
`)),
            p = groupBy([...g].map(E => i(E)[c]), E => E);
          delete p[l[c]];
          for (const [E, d] of Object.entries(p)) f.unshift(`    - stacktraces of ${d.length} other leaks continue with ${E}`);
          f.unshift(m);
        }
        o += `


==================== Leaking disposable ${a}/${r.length}: ${u.value.constructor.name} ====================
${f.join(`
`)}
============================================================

`;
      }
      return r.length > e && (o += `


... and ${r.length - e} more leaking disposables

`), {
        leaks: r,
        details: o
      };
    }
  };
_DisposableTracker.idx = 0;
function setDisposableTracker(t) {
  disposableTracker = t;
}
if (TRACK_DISPOSABLES) {
  const t = "__is_disposable_tracked__";
  setDisposableTracker(new class {
    trackDisposable(e) {
      const n = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        e[t] || console.log(n);
      }, 3e3);
    }
    setParent(e, n) {
      if (e && e !== Disposable.None) try {
        e[t] = !0;
      } catch {}
    }
    markAsDisposed(e) {
      if (e && e !== Disposable.None) try {
        e[t] = !0;
      } catch {}
    }
    markAsSingleton(e) {}
  }());
}
function trackDisposable(t) {
  return disposableTracker?.trackDisposable(t), t;
}
function markAsDisposed(t) {
  disposableTracker?.markAsDisposed(t);
}
function setParentOfDisposable(t, e) {
  disposableTracker?.setParent(t, e);
}
function setParentOfDisposables(t, e) {
  if (disposableTracker) for (const n of t) disposableTracker.setParent(n, e);
}
function dispose(t) {
  if (Iterable.is(t)) {
    let e;
    for (const n of t) if (n) try {
      n.dispose();
    } catch (r) {
      (e ??= []).push(r);
    }
    if (e !== void 0) throw e.length === 1 ? e[0] : new AggregateError(e, "Encountered errors while disposing of store");
    return Array.isArray(t) ? [] : t;
  } else if (t) return t.dispose(), t;
}
function combinedDisposable(...t) {
  const e = toDisposable(() => dispose(t));
  return setParentOfDisposables(t, e), e;
}
function toDisposable(t) {
  const e = trackDisposable({
    dispose: createSingleCallFunction(() => {
      markAsDisposed(e), t();
    })
  });
  return e;
}
var _DisposableStore = class Nt {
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
  has(e) {
    return this._toDispose.has(e);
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
  add(e) {
    if (!e) return e;
    if (e === this) throw new Error("Cannot register a disposable on itself!");
    if (setParentOfDisposable(e, this), this._isDisposed) {
      const n = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      Nt.DISABLE_DISPOSED_WARNING || console.warn(n.stack), reportPostDisposeWrite(n);
    } else this._toDispose.add(e);
    return e;
  }
  delete(e) {
    if (e) {
      if (e === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(e), e.dispose();
    }
  }
  deleteAndLeak(e) {
    e && this._toDispose.has(e) && (this._toDispose.delete(e), setParentOfDisposable(e, null));
  }
  transferOut(e) {
    if (this._isDisposed) {
      const n = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      Nt.DISABLE_DISPOSED_WARNING || console.warn(n.stack), reportLifecycleMisuse(n, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(e), e;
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
    _register(t) {
      if (t === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(t);
    }
  };
Disposable.None = Object.freeze({
  dispose() {}
});
var _Node = class Lt {
  constructor(e) {
    this.element = e, this.next = Lt.Undefined, this.prev = Lt.Undefined;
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
      let t = this._first;
      for (; t !== Node.Undefined;) {
        const e = t.next;
        t.prev = Node.Undefined, t.next = Node.Undefined, t = e;
      }
      this._first = Node.Undefined, this._last = Node.Undefined, this._size = 0;
    }
    unshift(t) {
      return this._insert(t, !1);
    }
    push(t) {
      return this._insert(t, !0);
    }
    _insert(t, e) {
      const n = new Node(t);
      if (this._first === Node.Undefined) this._first = n, this._last = n;else if (e) {
        const i = this._last;
        this._last = n, n.prev = i, i.next = n;
      } else {
        const i = this._first;
        this._first = n, n.next = i, i.prev = n;
      }
      this._size += 1;
      let r = !1;
      return () => {
        r || (r = !0, this._remove(n));
      };
    }
    shift() {
      if (this._first !== Node.Undefined) {
        const t = this._first.element;
        return this._remove(this._first), t;
      }
    }
    pop() {
      if (this._last !== Node.Undefined) {
        const t = this._last.element;
        return this._remove(this._last), t;
      }
    }
    remove(t) {
      this._remove(t);
    }
    _remove(t) {
      if (t.prev !== Node.Undefined && t.next !== Node.Undefined) {
        const e = t.prev;
        e.next = t.next, t.next.prev = e;
      } else t.prev === Node.Undefined && t.next === Node.Undefined ? (this._first = Node.Undefined, this._last = Node.Undefined) : t.next === Node.Undefined ? (this._last = this._last.prev, this._last.next = Node.Undefined) : t.prev === Node.Undefined && (this._first = this._first.next, this._first.prev = Node.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let t = this._first;
      for (; t !== Node.Undefined;) yield t.element, t = t.next;
    }
  },
  hasPerformanceNow = globalThis.performance && typeof globalThis.performance.now == "function",
  StopWatch = class Dt {
    static create(e) {
      return new Dt(e);
    }
    constructor(e) {
      this._now = hasPerformanceNow && e === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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