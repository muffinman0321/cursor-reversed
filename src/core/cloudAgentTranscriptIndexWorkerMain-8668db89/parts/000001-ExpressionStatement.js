!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a66e6519-b458-5743-bf09-a4eabc1d793c");
  } catch (e) {}
}();
function __decorate(n, e, t, a) {
  var s = arguments.length,
    r = s < 3 ? e : a === null ? a = Object.getOwnPropertyDescriptor(e, t) : a,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, e, t, a);else for (var i = n.length - 1; i >= 0; i--) (o = n[i]) && (r = (s < 3 ? o(r) : s > 3 ? o(e, t, r) : o(e, t)) || r);
  return s > 3 && r && Object.defineProperty(e, t, r), r;
}
var ErrorHandler = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (n) {
        setTimeout(() => {
          throw n.stack ? ErrorNoTelemetry.isErrorNoTelemetry(n) ? new ErrorNoTelemetry(n.message + `

` + n.stack) : new Error(n.message + `

` + n.stack) : n;
        }, 0);
      };
    }
    addListener(n) {
      return this.listeners.push(n), () => {
        this._removeListener(n);
      };
    }
    emit(n) {
      this.listeners.forEach(e => {
        e(n);
      });
    }
    _removeListener(n) {
      this.listeners.splice(this.listeners.indexOf(n), 1);
    }
    setUnexpectedErrorHandler(n) {
      this.unexpectedErrorHandler = n;
    }
    getUnexpectedErrorHandler() {
      return this.unexpectedErrorHandler;
    }
    onUnexpectedError(n) {
      this.unexpectedErrorHandler(n), this.emit(n);
    }
    onUnexpectedExternalError(n) {
      this.unexpectedErrorHandler(n);
    }
  },
  errorHandler = new ErrorHandler();
function onUnexpectedError(n) {
  isCancellationError(n) || errorHandler.onUnexpectedError(n);
}
function transformErrorForSerialization(n) {
  if (n instanceof Error) {
    const {
        name: e,
        message: t,
        cause: a
      } = n,
      s = n.stacktrace || n.stack;
    return {
      $isError: !0,
      name: e,
      message: t,
      stack: s,
      noTelemetry: ErrorNoTelemetry.isErrorNoTelemetry(n),
      cause: a ? transformErrorForSerialization(a) : void 0,
      code: n.code
    };
  }
  return n;
}
var canceledName = "Canceled";
function isCancellationError(n) {
  return n instanceof CancellationError ? !0 : n instanceof Error && n.name === canceledName && n.message === canceledName;
}
var CancellationError = class extends Error {
    constructor() {
      if (super(canceledName), this.name = this.message, _cancellationErrorLoggingEnabled && typeof console < "u" && shouldLogCancellationDebugTrace()) {
        const n = new Error().stack ?? "";
        ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING.some(e => n.includes(e)) && console.trace("[DebugCancellation] CancellationError created");
      }
    }
  },
  ErrorNoTelemetry = class tn extends Error {
    constructor(e) {
      super(e), this.name = "CodeExpectedError";
    }
    static fromError(e) {
      if (e instanceof tn) return e;
      const t = new tn();
      return t.message = e.message, t.stack = e.stack, t;
    }
    static isErrorNoTelemetry(e) {
      return e.name === "CodeExpectedError";
    }
  },
  ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  CANCELLATION_DEBUG_TRACE_THROTTLE_MS = 5e3,
  _nextCancellationDebugTraceTime = 0;
function shouldLogCancellationDebugTrace() {
  const n = Date.now();
  return n < _nextCancellationDebugTraceTime ? !1 : (_nextCancellationDebugTraceTime = n + CANCELLATION_DEBUG_TRACE_THROTTLE_MS, !0);
}
var _cancellationErrorLoggingEnabled = !1,
  _a,
  _b;
function groupBy(n, e) {
  const t = Object.create(null);
  for (const a of n) {
    const s = e(a);
    let r = t[s];
    r || (r = t[s] = []), r.push(a);
  }
  return t;
}
var SetWithKey = class {
  constructor(n, e) {
    this.toKey = e, this._map = new Map(), this[_a] = "SetWithKey";
    for (const t of n) this.add(t);
  }
  get size() {
    return this._map.size;
  }
  add(n) {
    const e = this.toKey(n);
    return this._map.set(e, n), this;
  }
  delete(n) {
    return this._map.delete(this.toKey(n));
  }
  has(n) {
    return this._map.has(this.toKey(n));
  }
  *entries() {
    for (const n of this._map.values()) yield [n, n];
  }
  keys() {
    return this.values();
  }
  *values() {
    for (const n of this._map.values()) yield n;
  }
  clear() {
    this._map.clear();
  }
  forEach(n, e) {
    this._map.forEach(t => n.call(e, t, t, this));
  }
  [(_b = Symbol.iterator, _a = Symbol.toStringTag, _b)]() {
    return this.values();
  }
};
function createSingleCallFunction(n, e) {
  const t = this;
  let a = !1,
    s;
  return function () {
    if (a) return s;
    if (a = !0, e) try {
      s = n.apply(t, arguments);
    } finally {
      e();
    } else s = n.apply(t, arguments);
    return s;
  };
}
function findLastIdxMonotonous(n, e, t = 0, a = n.length) {
  let s = t,
    r = a;
  for (; s < r;) {
    const o = Math.floor((s + r) / 2);
    e(n[o]) ? s = o + 1 : r = o;
  }
  return s - 1;
}
var _MonotonousArray = class dn {
  constructor(e) {
    this._array = e, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(e) {
    if (dn.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const a of this._array) if (this._prevFindLastPredicate(a) && !e(a)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = e;
    }
    const t = findLastIdxMonotonous(this._array, e, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = t + 1, t === -1 ? void 0 : this._array[t];
  }
};
_MonotonousArray.assertInvariants = !1;
var CompareResult;
(n => {
  function e(r) {
    return r < 0;
  }
  n.isLessThan = e;
  function t(r) {
    return r <= 0;
  }
  n.isLessThanOrEqual = t;
  function a(r) {
    return r > 0;
  }
  n.isGreaterThan = a;
  function s(r) {
    return r === 0;
  }
  n.isNeitherLessOrGreaterThan = s, n.greaterThan = 1, n.lessThan = -1, n.neitherLessOrGreaterThan = 0;
})(CompareResult || (CompareResult = {}));
function compareBy(n, e) {
  return (t, a) => e(n(t), n(a));
}
var numberComparator = (n, e) => n - e,
  _CallbackIterable = class an {
    constructor(e) {
      this.iterate = e;
    }
    forEach(e) {
      this.iterate(t => (e(t), !0));
    }
    toArray() {
      const e = [];
      return this.iterate(t => (e.push(t), !0)), e;
    }
    filter(e) {
      return new an(t => this.iterate(a => e(a) ? t(a) : !0));
    }
    map(e) {
      return new an(t => this.iterate(a => t(e(a))));
    }
    some(e) {
      let t = !1;
      return this.iterate(a => (t = e(a), !t)), t;
    }
    findFirst(e) {
      let t;
      return this.iterate(a => e(a) ? (t = a, !1) : !0), t;
    }
    findLast(e) {
      let t;
      return this.iterate(a => (e(a) && (t = a), !0)), t;
    }
    findLastMaxBy(e) {
      let t,
        a = !0;
      return this.iterate(s => ((a || CompareResult.isGreaterThan(e(s, t))) && (a = !1, t = s), !0)), t;
    }
  };
_CallbackIterable.empty = new _CallbackIterable(n => {});
var _a2,
  _b2,
  _c,
  ResourceMapEntry = class {
    constructor(n, e) {
      this.uri = n, this.value = e;
    }
  };
function isEntries(n) {
  return Array.isArray(n);
}
var _ResourceMap = class q {
  constructor(e, t) {
    if (this[_a2] = "ResourceMap", e instanceof q) this.map = new Map(e.map), this.toKey = t ?? q.defaultToKey;else if (isEntries(e)) {
      this.map = new Map(), this.toKey = t ?? q.defaultToKey;
      for (const [a, s] of e) this.set(a, s);
    } else this.map = new Map(), this.toKey = e ?? q.defaultToKey;
  }
  set(e, t) {
    return this.map.set(this.toKey(e), new ResourceMapEntry(e, t)), this;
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
  forEach(e, t) {
    typeof t < "u" && (e = e.bind(t));
    for (const [a, s] of this.map) e(s.value, s.uri, this);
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
_ResourceMap.defaultToKey = n => n.toString();
var ResourceMap = _ResourceMap,
  ResourceSet = class {
    constructor(n, e) {
      this[_b2] = "ResourceSet", !n || typeof n == "function" ? this._map = new ResourceMap(n) : (this._map = new ResourceMap(e), n.forEach(this.add, this));
    }
    get size() {
      return this._map.size;
    }
    add(n) {
      return this._map.set(n, n), this;
    }
    clear() {
      this._map.clear();
    }
    delete(n) {
      return this._map.delete(n);
    }
    forEach(n, e) {
      this._map.forEach((t, a) => n.call(e, a, a, this));
    }
    has(n) {
      return this._map.has(n);
    }
    *entries() {
      for (const n of this._map.entries()) yield n;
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
    has(n) {
      return this._map.has(n);
    }
    get(n, e = 0) {
      const t = this._map.get(n);
      if (t) return e !== 0 && this.touch(t, e), t.value;
    }
    set(n, e, t = 0) {
      let a = this._map.get(n);
      if (a) a.value = e, t !== 0 && this.touch(a, t);else {
        switch (a = {
          key: n,
          value: e,
          next: void 0,
          previous: void 0
        }, t) {
          case 0:
            this.addItemLast(a);
            break;
          case 1:
            this.addItemFirst(a);
            break;
          case 2:
            this.addItemLast(a);
            break;
          default:
            this.addItemLast(a);
            break;
        }
        this._map.set(n, a), this._size++;
      }
      return this;
    }
    delete(n) {
      return !!this.remove(n);
    }
    remove(n) {
      const e = this._map.get(n);
      if (e) return this._map.delete(n), this.removeItem(e), this._size--, e.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      const n = this._head;
      return this._map.delete(n.key), this.removeItem(n), this._size--, n.value;
    }
    forEach(n, e) {
      const t = this._state;
      let a = this._head;
      for (; a;) {
        if (e ? n.bind(e)(a.value, a.key, this) : n(a.value, a.key, this), this._state !== t) throw new Error("LinkedMap got modified during iteration.");
        a = a.next;
      }
    }
    keys() {
      return this.iterateLinked(this._state, this._head, n => n.key);
    }
    values() {
      return this.iterateLinked(this._state, this._head, n => n.value);
    }
    entries() {
      return this.iterateLinked(this._state, this._head, n => [n.key, n.value]);
    }
    *iterateLinked(n, e, t) {
      for (;;) {
        if (this._state !== n) throw new Error("LinkedMap got modified during iteration.");
        if (!e) return;
        const a = t(e);
        e = e.next, yield a;
      }
    }
    [(_c = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(n) {
      if (n >= this.size) return;
      if (n === 0) {
        this.clear();
        return;
      }
      let e = this._head,
        t = this.size;
      for (; e && t > n;) this._map.delete(e.key), e = e.next, t--;
      this._head = e, this._size = t, e && (e.previous = void 0), this._state++;
    }
    trimNew(n) {
      if (n >= this.size) return;
      if (n === 0) {
        this.clear();
        return;
      }
      let e = this._tail,
        t = this.size;
      for (; e && t > n;) this._map.delete(e.key), e = e.previous, t--;
      this._tail = e, this._size = t, e && (e.next = void 0), this._state++;
    }
    addItemFirst(n) {
      if (!this._head && !this._tail) this._tail = n;else if (this._head) n.next = this._head, this._head.previous = n;else throw new Error("Invalid list");
      this._head = n, this._state++;
    }
    addItemLast(n) {
      if (!this._head && !this._tail) this._head = n;else if (this._tail) n.previous = this._tail, this._tail.next = n;else throw new Error("Invalid list");
      this._tail = n, this._state++;
    }
    removeItem(n) {
      if (n === this._head && n === this._tail) this._head = void 0, this._tail = void 0;else if (n === this._head) {
        if (!n.next) throw new Error("Invalid list");
        n.next.previous = void 0, this._head = n.next;
      } else if (n === this._tail) {
        if (!n.previous) throw new Error("Invalid list");
        n.previous.next = void 0, this._tail = n.previous;
      } else {
        const e = n.next,
          t = n.previous;
        if (!e || !t) throw new Error("Invalid list");
        e.previous = t, t.next = e;
      }
      n.next = void 0, n.previous = void 0, this._state++;
    }
    touch(n, e) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(e !== 1 && e !== 2)) {
        if (e === 1) {
          if (n === this._head) return;
          const t = n.next,
            a = n.previous;
          n === this._tail ? (a.next = void 0, this._tail = a) : (t.previous = a, a.next = t), n.previous = void 0, n.next = this._head, this._head.previous = n, this._head = n, this._state++;
        } else if (e === 2) {
          if (n === this._tail) return;
          const t = n.next,
            a = n.previous;
          n === this._head ? (t.previous = void 0, this._head = t) : (t.previous = a, a.next = t), n.next = void 0, n.previous = this._tail, this._tail.next = n, this._tail = n, this._state++;
        }
      }
    }
    toJSON() {
      const n = [];
      return this.forEach((e, t) => {
        n.push([t, e]);
      }), n;
    }
    fromJSON(n) {
      this.clear();
      for (const [e, t] of n) this.set(e, t);
    }
  },
  SetMap = class {
    constructor() {
      this.map = new Map();
    }
    add(n, e) {
      let t = this.map.get(n);
      t || (t = new Set(), this.map.set(n, t)), t.add(e);
    }
    delete(n, e) {
      const t = this.map.get(n);
      t && (t.delete(e), t.size === 0 && this.map.delete(n));
    }
    forEach(n, e) {
      const t = this.map.get(n);
      t && t.forEach(e);
    }
    get(n) {
      const e = this.map.get(n);
      return e || new Set();
    }
  };
function isIterable(n) {
  return !!n && typeof n[Symbol.iterator] == "function";
}
function isUndefined(n) {
  return typeof n > "u";
}
function isUndefinedOrNull(n) {
  return isUndefined(n) || n === null;
}
var Iterable;
(n => {
  function e(v) {
    return v && typeof v == "object" && typeof v[Symbol.iterator] == "function";
  }
  n.is = e;
  const t = Object.freeze([]);
  function a() {
    return t;
  }
  n.empty = a;
  function* s(v) {
    yield v;
  }
  n.single = s;
  function r(v) {
    return e(v) ? v : s(v);
  }
  n.wrap = r;
  function o(v) {
    return v || t;
  }
  n.from = o;
  function* i(v) {
    for (let S = v.length - 1; S >= 0; S--) yield v[S];
  }
  n.reverse = i;
  function l(v) {
    return !v || v[Symbol.iterator]().next().done === !0;
  }
  n.isEmpty = l;
  function c(v) {
    return v[Symbol.iterator]().next().value;
  }
  n.first = c;
  function u(v, S) {
    let R = 0;
    for (const O of v) if (S(O, R++)) return !0;
    return !1;
  }
  n.some = u;
  function m(v, S) {
    for (const R of v) if (S(R)) return R;
  }
  n.find = m;
  function* d(v, S) {
    for (const R of v) S(R) && (yield R);
  }
  n.filter = d;
  function* g(v, S) {
    let R = 0;
    for (const O of v) yield S(O, R++);
  }
  n.map = g;
  function* k(v, S) {
    let R = 0;
    for (const O of v) yield* S(O, R++);
  }
  n.flatMap = k;
  function* y(...v) {
    for (const S of v) isIterable(S) ? yield* S : yield S;
  }
  n.concat = y;
  function b(v, S, R) {
    let O = R;
    for (const x of v) O = S(O, x);
    return O;
  }
  n.reduce = b;
  function N(v) {
    let S = 0;
    for (const R of v) S++;
    return S;
  }
  n.length = N;
  function* I(v, S, R = v.length) {
    for (S < -v.length && (S = 0), S < 0 && (S += v.length), R < 0 ? R += v.length : R > v.length && (R = v.length); S < R; S++) yield v[S];
  }
  n.slice = I;
  function w(v, S = Number.POSITIVE_INFINITY) {
    const R = [];
    if (S === 0) return [R, v];
    const O = v[Symbol.iterator]();
    for (let x = 0; x < S; x++) {
      const Xe = O.next();
      if (Xe.done) return [R, n.empty()];
      R.push(Xe.value);
    }
    return [R, {
      [Symbol.iterator]() {
        return O;
      }
    }];
  }
  n.consume = w;
  async function L(v) {
    const S = [];
    for await (const R of v) S.push(R);
    return Promise.resolve(S);
  }
  n.asyncToArray = L;
})(Iterable || (Iterable = {}));
var shouldReportLeaks = void 0,
  reportedLifecycleMisuses = new Set(),
  MAX_REPORTED_LIFECYCLE_MISUSES = 50;
function reportLifecycleMisuse(n, e) {
  if (disposableTracker?.onLifecycleMisuse?.(n, e), !shouldReportLeaks) return;
  const t = `${e}\0${n.stack ?? ""}`;
  reportedLifecycleMisuses.has(t) || reportedLifecycleMisuses.size >= MAX_REPORTED_LIFECYCLE_MISUSES || (reportedLifecycleMisuses.add(t), shouldReportLeaks(n, e));
}
function reportPostDisposeWrite(n) {
  reportLifecycleMisuse(n, "disposable_post_dispose_set");
}
var TRACK_DISPOSABLES = !1,
  disposableTracker = null,
  _DisposableTracker = class pn {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(e) {
      let t = this.livingDisposables.get(e);
      return t || (t = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: e,
        idx: pn.idx++
      }, this.livingDisposables.set(e, t)), t;
    }
    trackDisposable(e) {
      const t = this.getDisposableData(e);
      t.source || (t.source = new Error().stack);
    }
    setParent(e, t) {
      const a = this.getDisposableData(e);
      a.parent = t;
    }
    markAsDisposed(e) {
      this.livingDisposables.delete(e);
    }
    markAsSingleton(e) {
      this.getDisposableData(e).isSingleton = !0;
    }
    getRootParent(e, t) {
      const a = t.get(e);
      if (a) return a;
      const s = e.parent ? this.getRootParent(this.getDisposableData(e.parent), t) : e;
      return t.set(e, s), s;
    }
    getTrackedDisposables() {
      const e = new Map();
      return [...this.livingDisposables.entries()].filter(([, a]) => a.source !== null && !this.getRootParent(a, e).isSingleton).flatMap(([a]) => a);
    }
    computeLeakingDisposables(e = 10, t) {
      let a;
      if (t) a = t;else {
        const l = new Map(),
          c = [...this.livingDisposables.values()].filter(m => m.source !== null && !this.getRootParent(m, l).isSingleton);
        if (c.length === 0) return;
        const u = new Set(c.map(m => m.value));
        if (a = c.filter(m => !(m.parent && u.has(m.parent))), a.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!a) return;
      function s(l) {
        function c(m, d) {
          for (; m.length > 0 && d.some(g => typeof g == "string" ? g === m[0] : m[0].match(g));) m.shift();
        }
        const u = l.source.split(`
`).map(m => m.trim().replace("at ", "")).filter(m => m !== "");
        return c(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
      }
      const r = new SetMap();
      for (const l of a) {
        const c = s(l);
        for (let u = 0; u <= c.length; u++) r.add(c.slice(0, u).join(`
`), l);
      }
      a.sort(compareBy(l => l.idx, numberComparator));
      let o = "",
        i = 0;
      for (const l of a.slice(0, e)) {
        i++;
        const c = s(l),
          u = [];
        for (let m = 0; m < c.length; m++) {
          let d = c[m];
          d = `(shared with ${r.get(c.slice(0, m + 1).join(`
`)).size}/${a.length} leaks) at ${d}`;
          const k = r.get(c.slice(0, m).join(`
`)),
            y = groupBy([...k].map(b => s(b)[m]), b => b);
          delete y[c[m]];
          for (const [b, N] of Object.entries(y)) u.unshift(`    - stacktraces of ${N.length} other leaks continue with ${b}`);
          u.unshift(d);
        }
        o += `


==================== Leaking disposable ${i}/${a.length}: ${l.value.constructor.name} ====================
${u.join(`
`)}
============================================================

`;
      }
      return a.length > e && (o += `


... and ${a.length - e} more leaking disposables

`), {
        leaks: a,
        details: o
      };
    }
  };
_DisposableTracker.idx = 0;
function setDisposableTracker(n) {
  disposableTracker = n;
}
if (TRACK_DISPOSABLES) {
  const n = "__is_disposable_tracked__";
  setDisposableTracker(new class {
    trackDisposable(e) {
      const t = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        e[n] || console.log(t);
      }, 3e3);
    }
    setParent(e, t) {
      if (e && e !== Disposable.None) try {
        e[n] = !0;
      } catch {}
    }
    markAsDisposed(e) {
      if (e && e !== Disposable.None) try {
        e[n] = !0;
      } catch {}
    }
    markAsSingleton(e) {}
  }());
}
function trackDisposable(n) {
  return disposableTracker?.trackDisposable(n), n;
}
function markAsDisposed(n) {
  disposableTracker?.markAsDisposed(n);
}
function setParentOfDisposable(n, e) {
  disposableTracker?.setParent(n, e);
}
function setParentOfDisposables(n, e) {
  if (disposableTracker) for (const t of n) disposableTracker.setParent(t, e);
}
function markAsSingleton(n) {
  return disposableTracker?.markAsSingleton(n), n;
}
function isDisposable(n) {
  return typeof n == "object" && n !== null && typeof n.dispose == "function" && n.dispose.length === 0;
}
function dispose(n) {
  if (Iterable.is(n)) {
    let e;
    for (const t of n) if (t) try {
      t.dispose();
    } catch (a) {
      (e ??= []).push(a);
    }
    if (e !== void 0) throw e.length === 1 ? e[0] : new AggregateError(e, "Encountered errors while disposing of store");
    return Array.isArray(n) ? [] : n;
  } else if (n) return n.dispose(), n;
}
function combinedDisposable(...n) {
  const e = toDisposable(() => dispose(n));
  return setParentOfDisposables(n, e), e;
}
function toDisposable(n) {
  const e = trackDisposable({
    dispose: createSingleCallFunction(() => {
      markAsDisposed(e), n();
    })
  });
  return e;
}
var _DisposableStore = class sn {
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
      const t = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      sn.DISABLE_DISPOSED_WARNING || console.warn(t.stack), reportPostDisposeWrite(t);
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
      const t = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      sn.DISABLE_DISPOSED_WARNING || console.warn(t.stack), reportLifecycleMisuse(t, "disposable_use_after_dispose");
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
    _register(n) {
      if (n === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(n);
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
    set value(n) {
      if (this._isDisposed) {
        if (n) {
          const e = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          DisposableStore.DISABLE_DISPOSED_WARNING || console.warn(e.stack), reportPostDisposeWrite(e), n.dispose();
        }
        return;
      }
      n !== this._value && (this._value?.dispose(), n && setParentOfDisposable(n, this), this._value = n);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, markAsDisposed(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const n = this._value;
      return this._value = void 0, n && setParentOfDisposable(n, null), n;
    }
  },
  _Node = class rn {
    constructor(e) {
      this.element = e, this.next = rn.Undefined, this.prev = rn.Undefined;
    }
  };
_Node.Undefined = new _Node(void 0);
var hasPerformanceNow = globalThis.performance && typeof globalThis.performance.now == "function",
  StopWatch = class gn {
    static create(e) {
      return new gn(e);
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
(n => {
  n.None = () => Disposable.None;
  function e(h) {
    if (_enableSnapshotPotentialLeakWarning) {
      const {
          onDidAddListener: p
        } = h,
        f = Stacktrace.create();
      let T = 0;
      h.onDidAddListener = () => {
        ++T === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), f.print()), p?.();
      };
    }
  }
  function t(h, p) {
    return g(h, () => {}, 0, void 0, !0, void 0, p);
  }
  n.defer = t;
  function a(h) {
    return (p, f = null, T) => {
      let _ = !1,
        E;
      return E = h(A => {
        if (!_) return E ? E.dispose() : _ = !0, p.call(f, A);
      }, null, T), _ && E.dispose(), E;
    };
  }
  n.once = a;
  function s(h, p) {
    return n.once(n.filter(h, p));
  }
  n.onceIf = s;
  function r(h, p, f) {
    return m((T, _ = null, E) => h(A => T.call(_, p(A)), null, E), f);
  }
  n.map = r;
  function o(h, p, f) {
    return m((T, _ = null, E) => h(A => {
      p(A), T.call(_, A);
    }, null, E), f);
  }
  n.forEach = o;
  function i(h, p, f) {
    return m((T, _ = null, E) => h(A => p(A) && T.call(_, A), null, E), f);
  }
  n.filter = i;
  function l(h) {
    return h;
  }
  n.signal = l;
  function c(...h) {
    return (p, f = null, T) => {
      const _ = combinedDisposable(...h.map(E => E(A => p.call(f, A))));
      return d(_, T);
    };
  }
  n.any = c;
  function u(h, p, f, T) {
    let _ = f;
    return r(h, E => (_ = p(_, E), _), T);
  }
  n.reduce = u;
  function m(h, p) {
    let f;
    const T = {
      onWillAddFirstListener() {
        f = h(_.fire, _);
      },
      onDidRemoveLastListener() {
        f?.dispose();
      }
    };
    p || e(T);
    const _ = new Emitter(T);
    return p?.add(_), _.event;
  }
  function d(h, p) {
    return p instanceof Array ? p.push(h) : p && p.add(h), h;
  }
  function g(h, p, f = 100, T = !1, _ = !1, E, A) {
    let C,
      M,
      B,
      Qe = 0,
      G;
    const mn = {
      leakWarningThreshold: E,
      onWillAddFirstListener() {
        C = h(En => {
          Qe++, M = p(M, En), T && !B && (Ze.fire(M), M = void 0), G ??= () => {
            const yn = M;
            M = void 0, B = void 0, (!T || Qe > 1) && Ze.fire(yn), Qe = 0;
          }, typeof f == "number" ? (clearTimeout(B), B = setTimeout(G, f)) : B === void 0 && (B = 0, queueMicrotask(G));
        });
      },
      onWillRemoveListener() {
        _ && Qe > 0 && G?.();
      },
      onDidRemoveLastListener() {
        G = void 0, C.dispose();
      }
    };
    A || e(mn);
    const Ze = new Emitter(mn);
    return A?.add(Ze), Ze.event;
  }
  n.debounce = g;
  function k(h, p = 0, f) {
    return n.debounce(h, (T, _) => T ? (T.push(_), T) : [_], p, void 0, !0, void 0, f);
  }
  n.accumulate = k;
  function y(h, p = (T, _) => T === _, f) {
    let T = !0,
      _;
    return i(h, E => {
      const A = T || !p(E, _);
      return T = !1, _ = E, A;
    }, f);
  }
  n.latch = y;
  function b(h, p, f) {
    return [n.filter(h, p, f), n.filter(h, T => !p(T), f)];
  }
  n.split = b;
  function N(h, p = !1, f = [], T) {
    let _ = f.slice(),
      E = h(M => {
        _ ? _.push(M) : C.fire(M);
      });
    T && T.add(E);
    const A = () => {
        _?.forEach(M => C.fire(M)), _ = null;
      },
      C = new Emitter({
        onWillAddFirstListener() {
          E || (E = h(M => C.fire(M)), T && T.add(E));
        },
        onDidAddFirstListener() {
          _ && (p ? setTimeout(A) : A());
        },
        onDidRemoveLastListener() {
          E && E.dispose(), E = null;
        }
      });
    return T && T.add(C), C.event;
  }
  n.buffer = N;
  function I(h, p) {
    return (T, _, E) => {
      const A = p(new L());
      return h(function (C) {
        const M = A.evaluate(C);
        M !== w && T.call(_, M);
      }, void 0, E);
    };
  }
  n.chain = I;
  const w = Symbol("HaltChainable");
  class L {
    constructor() {
      this.steps = [];
    }
    map(p) {
      return this.steps.push(p), this;
    }
    forEach(p) {
      return this.steps.push(f => (p(f), f)), this;
    }
    filter(p) {
      return this.steps.push(f => p(f) ? f : w), this;
    }
    reduce(p, f) {
      let T = f;
      return this.steps.push(_ => (T = p(T, _), T)), this;
    }
    latch(p = (f, T) => f === T) {
      let f = !0,
        T;
      return this.steps.push(_ => {
        const E = f || !p(_, T);
        return f = !1, T = _, E ? _ : w;
      }), this;
    }
    evaluate(p) {
      for (const f of this.steps) if (p = f(p), p === w) break;
      return p;
    }
  }
  function v(h, p, f = T => T) {
    const T = (...C) => A.fire(f(...C)),
      _ = () => h.on(p, T),
      E = () => h.removeListener(p, T),
      A = new Emitter({
        onWillAddFirstListener: _,
        onDidRemoveLastListener: E
      });
    return A.event;
  }
  n.fromNodeEventEmitter = v;
  function S(h) {
    let p;
    const f = () => {
        p = h.subscribe(E => _.fire(E));
      },
      T = () => {
        p?.unsubscribe(), p = void 0;
      },
      _ = new Emitter({
        onWillAddFirstListener: f,
        onDidRemoveLastListener: T
      });
    return _.event;
  }
  n.fromRxJS = S;
  function R(h, p, f = T => T) {
    const T = (...C) => A.fire(f(...C)),
      _ = () => h.addEventListener(p, T),
      E = () => h.removeEventListener(p, T),
      A = new Emitter({
        onWillAddFirstListener: _,
        onDidRemoveLastListener: E
      });
    return A.event;
  }
  n.fromDOMEventEmitter = R;
  function O(h, p) {
    return new Promise(f => a(h)(f, null, p));
  }
  n.toPromise = O;
  function x(h) {
    const p = new Emitter();
    return h.then(f => {
      p.fire(f);
    }, () => {
      p.fire(void 0);
    }).finally(() => {
      p.dispose();
    }), p.event;
  }
  n.fromPromise = x;
  function Xe(h, p) {
    return h(f => p.fire(f));
  }
  n.forward = Xe;
  function hn(h, p, f) {
    return p(f), h(T => p(T));
  }
  n.runAndSubscribe = hn;
  class kn {
    constructor(p, f) {
      this._observable = p, this._counter = 0, this._hasChanged = !1;
      const T = {
        onWillAddFirstListener: () => {
          p.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          p.removeObserver(this);
        }
      };
      f || e(T), this.emitter = new Emitter(T), f && f.add(this.emitter);
    }
    beginUpdate(p) {
      this._counter++;
    }
    handlePossibleChange(p) {}
    handleChange(p, f) {
      this._hasChanged = !0;
    }
    endUpdate(p) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function _n(h, p) {
    return new kn(h, p).emitter.event;
  }
  n.fromObservable = _n;
  function vn(h) {
    return (p, f, T) => {
      let _ = 0,
        E = !1;
      const A = {
        beginUpdate() {
          _++;
        },
        endUpdate() {
          _--, _ === 0 && (h.reportChanges(), E && (E = !1, p.call(f)));
        },
        handlePossibleChange() {},
        handleChange() {
          E = !0;
        }
      };
      h.addObserver(A), h.reportChanges();
      const C = {
        dispose() {
          h.removeObserver(A);
        }
      };
      return T instanceof DisposableStore ? T.add(C) : Array.isArray(T) && T.push(C), C;
    };
  }
  n.fromObservableLight = vn;
})(Event || (Event = {}));
var _EventProfiling = class on {
  constructor(e) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${e}_${on._idPool++}`, on.all.add(this);
  }
  start(e) {
    this._stopWatch = new StopWatch(), this.listenerCount = e;
  }
  stop() {
    if (this._stopWatch) {
      const e = this._stopWatch.elapsed();
      this.durations.push(e), this.elapsedOverall += e, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
_EventProfiling.all = new Set(), _EventProfiling._idPool = 0;
var EventProfiling = _EventProfiling,
  _globalLeakWarningThreshold = -1,
  leakageMonitorId = 1;
function nextLeakageMonitorName() {
  return (leakageMonitorId++).toString(16).padStart(3, "0");
}