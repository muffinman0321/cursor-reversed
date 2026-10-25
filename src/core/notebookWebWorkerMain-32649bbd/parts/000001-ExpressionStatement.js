!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "9b08dfb0-fd37-5d22-8607-db3ee16f2a8c");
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
        message: n,
        cause: i
      } = e,
      r = e.stacktrace || e.stack;
    return {
      $isError: !0,
      name: t,
      message: n,
      stack: r,
      noTelemetry: ErrorNoTelemetry.isErrorNoTelemetry(e),
      cause: i ? transformErrorForSerialization(i) : void 0,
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
};
function illegalState(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
var ErrorNoTelemetry = class le extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof le) return t;
      const n = new le();
      return n.message = t.message, n.stack = t.stack, n;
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
var _cancellationErrorLoggingEnabled = !1,
  _a,
  _b;
function groupBy(e, t) {
  const n = Object.create(null);
  for (const i of e) {
    const r = t(i);
    let s = n[r];
    s || (s = n[r] = []), s.push(i);
  }
  return n;
}
var SetWithKey = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[_a] = "SetWithKey";
    for (const n of e) this.add(n);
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
    this._map.forEach(n => e.call(t, n, n, this));
  }
  [(_b = Symbol.iterator, _a = Symbol.toStringTag, _b)]() {
    return this.values();
  }
};
function createSingleCallFunction(e, t) {
  const n = this;
  let i = !1,
    r;
  return function () {
    if (i) return r;
    if (i = !0, t) try {
      r = e.apply(n, arguments);
    } finally {
      t();
    } else r = e.apply(n, arguments);
    return r;
  };
}
function findLast(e, t, n = e.length - 1) {
  const i = findLastIdx(e, t, n);
  if (i !== -1) return e[i];
}
function findLastIdx(e, t, n = e.length - 1) {
  for (let i = n; i >= 0; i--) {
    const r = e[i];
    if (t(r)) return i;
  }
  return -1;
}
function findLastIdxMonotonous(e, t, n = 0, i = e.length) {
  let r = n,
    s = i;
  for (; r < s;) {
    const o = Math.floor((r + s) / 2);
    t(e[o]) ? r = o + 1 : s = o;
  }
  return r - 1;
}
var _MonotonousArray = class pe {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (pe.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const i of this._array) if (this._prevFindLastPredicate(i) && !t(i)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const n = findLastIdxMonotonous(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
  }
};
_MonotonousArray.assertInvariants = !1;
var CompareResult;
(e => {
  function t(s) {
    return s < 0;
  }
  e.isLessThan = t;
  function n(s) {
    return s <= 0;
  }
  e.isLessThanOrEqual = n;
  function i(s) {
    return s > 0;
  }
  e.isGreaterThan = i;
  function r(s) {
    return s === 0;
  }
  e.isNeitherLessOrGreaterThan = r, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(CompareResult || (CompareResult = {}));
function compareBy(e, t) {
  return (n, i) => t(e(n), e(i));
}
var numberComparator = (e, t) => e - t,
  _CallbackIterable = class ae {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(n => (t(n), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(n => (t.push(n), !0)), t;
    }
    filter(t) {
      return new ae(n => this.iterate(i => t(i) ? n(i) : !0));
    }
    map(t) {
      return new ae(n => this.iterate(i => n(t(i))));
    }
    some(t) {
      let n = !1;
      return this.iterate(i => (n = t(i), !n)), n;
    }
    findFirst(t) {
      let n;
      return this.iterate(i => t(i) ? (n = i, !1) : !0), n;
    }
    findLast(t) {
      let n;
      return this.iterate(i => (t(i) && (n = i), !0)), n;
    }
    findLastMaxBy(t) {
      let n,
        i = !0;
      return this.iterate(r => ((i || CompareResult.isGreaterThan(t(r, n))) && (i = !1, n = r), !0)), n;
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
var _ResourceMap = class Y {
  constructor(t, n) {
    if (this[_a2] = "ResourceMap", t instanceof Y) this.map = new Map(t.map), this.toKey = n ?? Y.defaultToKey;else if (isEntries(t)) {
      this.map = new Map(), this.toKey = n ?? Y.defaultToKey;
      for (const [i, r] of t) this.set(i, r);
    } else this.map = new Map(), this.toKey = t ?? Y.defaultToKey;
  }
  set(t, n) {
    return this.map.set(this.toKey(t), new ResourceMapEntry(t, n)), this;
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
  forEach(t, n) {
    typeof n < "u" && (t = t.bind(n));
    for (const [i, r] of this.map) t(r.value, r.uri, this);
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
      this._map.forEach((n, i) => e.call(t, i, i, this));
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
      const n = this._map.get(e);
      if (n) return t !== 0 && this.touch(n, t), n.value;
    }
    set(e, t, n = 0) {
      let i = this._map.get(e);
      if (i) i.value = t, n !== 0 && this.touch(i, n);else {
        switch (i = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, n) {
          case 0:
            this.addItemLast(i);
            break;
          case 1:
            this.addItemFirst(i);
            break;
          case 2:
            this.addItemLast(i);
            break;
          default:
            this.addItemLast(i);
            break;
        }
        this._map.set(e, i), this._size++;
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
      const n = this._state;
      let i = this._head;
      for (; i;) {
        if (t ? e.bind(t)(i.value, i.key, this) : e(i.value, i.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
        i = i.next;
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
    *iterateLinked(e, t, n) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!t) return;
        const i = n(t);
        t = t.next, yield i;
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
        n = this.size;
      for (; t && n > e;) this._map.delete(t.key), t = t.next, n--;
      this._head = t, this._size = n, t && (t.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._tail,
        n = this.size;
      for (; t && n > e;) this._map.delete(t.key), t = t.previous, n--;
      this._tail = t, this._size = n, t && (t.next = void 0), this._state++;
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
          n = e.previous;
        if (!t || !n) throw new Error("Invalid list");
        t.previous = n, n.next = t;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, t) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(t !== 1 && t !== 2)) {
        if (t === 1) {
          if (e === this._head) return;
          const n = e.next,
            i = e.previous;
          e === this._tail ? (i.next = void 0, this._tail = i) : (n.previous = i, i.next = n), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const n = e.next,
            i = e.previous;
          e === this._head ? (n.previous = void 0, this._head = n) : (n.previous = i, i.next = n), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      const e = [];
      return this.forEach((t, n) => {
        e.push([n, t]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (const [t, n] of e) this.set(t, n);
    }
  },
  Cache = class extends LinkedMap {
    constructor(e, t = 1) {
      super(), this._limit = e, this._ratio = Math.min(Math.max(0, t), 1);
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
    get(e, t = 2) {
      return super.get(e, t);
    }
    peek(e) {
      return super.get(e, 0);
    }
    set(e, t) {
      return super.set(e, t, 2), this;
    }
    checkTrim() {
      this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
    }
  },
  LRUCache = class extends Cache {
    constructor(e, t = 1) {
      super(e, t);
    }
    trim(e) {
      this.trimOld(e);
    }
    set(e, t) {
      return super.set(e, t), this.checkTrim(), this;
    }
  },
  SetMap = class {
    constructor() {
      this.map = new Map();
    }
    add(e, t) {
      let n = this.map.get(e);
      n || (n = new Set(), this.map.set(e, n)), n.add(t);
    }
    delete(e, t) {
      const n = this.map.get(e);
      n && (n.delete(t), n.size === 0 && this.map.delete(e));
    }
    forEach(e, t) {
      const n = this.map.get(e);
      n && n.forEach(t);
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
  function t(b) {
    return b && typeof b == "object" && typeof b[Symbol.iterator] == "function";
  }
  e.is = t;
  const n = Object.freeze([]);
  function i() {
    return n;
  }
  e.empty = i;
  function* r(b) {
    yield b;
  }
  e.single = r;
  function s(b) {
    return t(b) ? b : r(b);
  }
  e.wrap = s;
  function o(b) {
    return b || n;
  }
  e.from = o;
  function* l(b) {
    for (let x = b.length - 1; x >= 0; x--) yield b[x];
  }
  e.reverse = l;
  function a(b) {
    return !b || b[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = a;
  function u(b) {
    return b[Symbol.iterator]().next().value;
  }
  e.first = u;
  function f(b, x) {
    let S = 0;
    for (const y of b) if (x(y, S++)) return !0;
    return !1;
  }
  e.some = f;
  function c(b, x) {
    for (const S of b) if (x(S)) return S;
  }
  e.find = c;
  function* h(b, x) {
    for (const S of b) x(S) && (yield S);
  }
  e.filter = h;
  function* p(b, x) {
    let S = 0;
    for (const y of b) yield x(y, S++);
  }
  e.map = p;
  function* m(b, x) {
    let S = 0;
    for (const y of b) yield* x(y, S++);
  }
  e.flatMap = m;
  function* g(...b) {
    for (const x of b) isIterable(x) ? yield* x : yield x;
  }
  e.concat = g;
  function _(b, x, S) {
    let y = S;
    for (const U of b) y = x(y, U);
    return y;
  }
  e.reduce = _;
  function E(b) {
    let x = 0;
    for (const S of b) x++;
    return x;
  }
  e.length = E;
  function* d(b, x, S = b.length) {
    for (x < -b.length && (x = 0), x < 0 && (x += b.length), S < 0 ? S += b.length : S > b.length && (S = b.length); x < S; x++) yield b[x];
  }
  e.slice = d;
  function L(b, x = Number.POSITIVE_INFINITY) {
    const S = [];
    if (x === 0) return [S, b];
    const y = b[Symbol.iterator]();
    for (let U = 0; U < x; U++) {
      const C = y.next();
      if (C.done) return [S, e.empty()];
      S.push(C.value);
    }
    return [S, {
      [Symbol.iterator]() {
        return y;
      }
    }];
  }
  e.consume = L;
  async function O(b) {
    const x = [];
    for await (const S of b) x.push(S);
    return Promise.resolve(x);
  }
  e.asyncToArray = O;
})(Iterable || (Iterable = {}));
var shouldReportLeaks = void 0,
  reportedLifecycleMisuses = new Set(),
  MAX_REPORTED_LIFECYCLE_MISUSES = 50;
function reportLifecycleMisuse(e, t) {
  if (disposableTracker?.onLifecycleMisuse?.(e, t), !shouldReportLeaks) return;
  const n = `${t}\0${e.stack ?? ""}`;
  reportedLifecycleMisuses.has(n) || reportedLifecycleMisuses.size >= MAX_REPORTED_LIFECYCLE_MISUSES || (reportedLifecycleMisuses.add(n), shouldReportLeaks(e, t));
}
function reportPostDisposeWrite(e) {
  reportLifecycleMisuse(e, "disposable_post_dispose_set");
}
var TRACK_DISPOSABLES = !1,
  disposableTracker = null,
  _DisposableTracker = class be {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(t) {
      let n = this.livingDisposables.get(t);
      return n || (n = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: t,
        idx: be.idx++
      }, this.livingDisposables.set(t, n)), n;
    }
    trackDisposable(t) {
      const n = this.getDisposableData(t);
      n.source || (n.source = new Error().stack);
    }
    setParent(t, n) {
      const i = this.getDisposableData(t);
      i.parent = n;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, n) {
      const i = n.get(t);
      if (i) return i;
      const r = t.parent ? this.getRootParent(this.getDisposableData(t.parent), n) : t;
      return n.set(t, r), r;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, i]) => i.source !== null && !this.getRootParent(i, t).isSingleton).flatMap(([i]) => i);
    }
    computeLeakingDisposables(t = 10, n) {
      let i;
      if (n) i = n;else {
        const a = new Map(),
          u = [...this.livingDisposables.values()].filter(c => c.source !== null && !this.getRootParent(c, a).isSingleton);
        if (u.length === 0) return;
        const f = new Set(u.map(c => c.value));
        if (i = u.filter(c => !(c.parent && f.has(c.parent))), i.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!i) return;
      function r(a) {
        function u(c, h) {
          for (; c.length > 0 && h.some(p => typeof p == "string" ? p === c[0] : c[0].match(p));) c.shift();
        }
        const f = a.source.split(`
`).map(c => c.trim().replace("at ", "")).filter(c => c !== "");
        return u(f, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), f.reverse();
      }
      const s = new SetMap();
      for (const a of i) {
        const u = r(a);
        for (let f = 0; f <= u.length; f++) s.add(u.slice(0, f).join(`
`), a);
      }
      i.sort(compareBy(a => a.idx, numberComparator));
      let o = "",
        l = 0;
      for (const a of i.slice(0, t)) {
        l++;
        const u = r(a),
          f = [];
        for (let c = 0; c < u.length; c++) {
          let h = u[c];
          h = `(shared with ${s.get(u.slice(0, c + 1).join(`
`)).size}/${i.length} leaks) at ${h}`;
          const m = s.get(u.slice(0, c).join(`
`)),
            g = groupBy([...m].map(_ => r(_)[c]), _ => _);
          delete g[u[c]];
          for (const [_, E] of Object.entries(g)) f.unshift(`    - stacktraces of ${E.length} other leaks continue with ${_}`);
          f.unshift(h);
        }
        o += `


==================== Leaking disposable ${l}/${i.length}: ${a.value.constructor.name} ====================
${f.join(`
`)}
============================================================

`;
      }
      return i.length > t && (o += `


... and ${i.length - t} more leaking disposables

`), {
        leaks: i,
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
      const n = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(n);
      }, 3e3);
    }
    setParent(t, n) {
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
  if (disposableTracker) for (const n of e) disposableTracker.setParent(n, t);
}
function dispose(e) {
  if (Iterable.is(e)) {
    let t;
    for (const n of e) if (n) try {
      n.dispose();
    } catch (i) {
      (t ??= []).push(i);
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
var _DisposableStore = class ue {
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
      const n = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      ue.DISABLE_DISPOSED_WARNING || console.warn(n.stack), reportPostDisposeWrite(n);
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
      const n = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      ue.DISABLE_DISPOSED_WARNING || console.warn(n.stack), reportLifecycleMisuse(n, "disposable_use_after_dispose");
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
var _Node = class ce {
  constructor(t) {
    this.element = t, this.next = ce.Undefined, this.prev = ce.Undefined;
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
      const n = new Node(e);
      if (this._first === Node.Undefined) this._first = n, this._last = n;else if (t) {
        const r = this._last;
        this._last = n, n.prev = r, r.next = n;
      } else {
        const r = this._first;
        this._first = n, n.next = r, r.prev = n;
      }
      this._size += 1;
      let i = !1;
      return () => {
        i || (i = !0, this._remove(n));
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
  StopWatch = class ve {
    static create(t) {
      return new ve(t);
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