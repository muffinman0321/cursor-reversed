!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "2e8e7d10-13cb-532e-8b33-c5c586c1342d");
  } catch (e) {}
}();
function $1(e, t, n, a) {
  var s = arguments.length,
    r = s < 3 ? t : a === null ? a = Object.getOwnPropertyDescriptor(t, n) : a,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(e, t, n, a);else for (var l = e.length - 1; l >= 0; l--) (o = e[l]) && (r = (s < 3 ? o(r) : s > 3 ? o(t, n, r) : o(t, n)) || r);
  return s > 3 && r && Object.defineProperty(t, n, r), r;
}
function J1(e, t, n = 0, a = e.length) {
  let s = n,
    r = a;
  for (; s < r;) {
    const o = Math.floor((s + r) / 2);
    t(e[o]) ? s = o + 1 : r = o;
  }
  return s - 1;
}
var V1 = class k1 {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (k1.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const a of this._array) if (this._prevFindLastPredicate(a) && !t(a)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const n = J1(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
  }
};
V1.assertInvariants = !1;
var H1 = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? Et.isErrorNoTelemetry(e) ? new Et(e.message + `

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
  so = new H1();
function Y1(e) {
  so.setUnexpectedErrorHandler(e);
}
function at(e) {
  K1(e) || so.onUnexpectedError(e);
}
var ar = "Canceled";
function K1(e) {
  return e instanceof De ? !0 : e instanceof Error && e.name === ar && e.message === ar;
}
var De = class extends Error {
  constructor() {
    if (super(ar), this.name = this.message, Z1 && typeof console < "u" && Q1()) {
      const e = new Error().stack ?? "";
      X1.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
    }
  }
};
function z1(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
var Et = class Hi extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof Hi) return t;
      const n = new Hi();
      return n.message = t.message, n.stack = t.stack, n;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  X1 = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  j1 = 5e3,
  ro = 0;
function Q1() {
  const e = Date.now();
  return e < ro ? !1 : (ro = e + j1, !0);
}
var Z1 = !1;
function eu(e) {
  return e.filter(t => !!t);
}
function tu(e) {
  return e[Math.floor(Math.random() * e.length)];
}
var sr;
(e => {
  function t(r) {
    return r < 0;
  }
  e.isLessThan = t;
  function n(r) {
    return r <= 0;
  }
  e.isLessThanOrEqual = n;
  function a(r) {
    return r > 0;
  }
  e.isGreaterThan = a;
  function s(r) {
    return r === 0;
  }
  e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(sr || (sr = {}));
function nu(e, t) {
  return (n, a) => t(e(n), e(a));
}
var au = (e, t) => e - t,
  io = class Yi {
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
      return new Yi(n => this.iterate(a => t(a) ? n(a) : !0));
    }
    map(t) {
      return new Yi(n => this.iterate(a => n(t(a))));
    }
    some(t) {
      let n = !1;
      return this.iterate(a => (n = t(a), !n)), n;
    }
    findFirst(t) {
      let n;
      return this.iterate(a => t(a) ? (n = a, !1) : !0), n;
    }
    findLast(t) {
      let n;
      return this.iterate(a => (t(a) && (n = a), !0)), n;
    }
    findLastMaxBy(t) {
      let n,
        a = !0;
      return this.iterate(s => ((a || sr.isGreaterThan(t(s, n))) && (a = !1, n = s), !0)), n;
    }
  };
io.empty = new io(e => {});
function su(e) {
  return typeof e == "string";
}
function ru(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function iu(e) {
  return typeof e > "u";
}
function ou(e) {
  return iu(e) || e === null;
}
function lu(e, t) {
  if (!e) throw new Error(t ? `Unexpected type, expected '${t}'` : "Unexpected type");
}
function oo(e) {
  return typeof e == "function";
}
function cu() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function lo() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var uu = lo() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function co(e, t) {
  let n;
  return t.length === 0 ? n = e : n = e.replace(/\{(\d+)\}/g, (a, s) => {
    const r = parseInt(s, 10),
      o = t[r];
    let l = a;
    return typeof o == "string" ? l = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (l = String(o)), l;
  }), uu && (n = "\uFF3B" + n.replace(/[aouei]/g, "$&$&") + "\uFF3D"), n;
}
function J(e, t, ...n) {
  return co(typeof e == "number" ? du(e, t) : t, n);
}
function du(e, t) {
  const n = cu()?.[e];
  if (typeof n != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return n;
}
function rr(e, t) {
  return t && (e.stack || e.stacktrace) ? J(108, null, mo(e), uo(e.stack) || uo(e.stacktrace)) : mo(e);
}
function uo(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function mo(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? J(109, null, e.message) : e.message || J(110, null);
}
function go(e = null, t = !1) {
  if (!e) return J(111, null);
  if (Array.isArray(e)) {
    const n = eu(e),
      a = go(n[0], t);
    return n.length > 1 ? J(112, null, a, n.length) : a;
  }
  if (su(e)) return e;
  if (e.detail) {
    const n = e.detail;
    if (n.error) return rr(n.error, t);
    if (n.exception) return rr(n.exception, t);
  }
  return e.stack ? rr(e, t) : e.message ? e.message : J(113, null);
}
var ho, po;
function mu(e, t) {
  const n = Object.create(null);
  for (const a of e) {
    const s = t(a);
    let r = n[s];
    r || (r = n[s] = []), r.push(a);
  }
  return n;
}
var Ev = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[ho] = "SetWithKey";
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
  [(po = Symbol.iterator, ho = Symbol.toStringTag, po)]() {
    return this.values();
  }
};
function ir(e, t) {
  const n = this;
  let a = !1,
    s;
  return function () {
    if (a) return s;
    if (a = !0, t) try {
      s = e.apply(n, arguments);
    } finally {
      t();
    } else s = e.apply(n, arguments);
    return s;
  };
}
var fo,
  To,
  _o,
  gu = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function hu(e) {
  return Array.isArray(e);
}
var ko = class pn {
  constructor(t, n) {
    if (this[fo] = "ResourceMap", t instanceof pn) this.map = new Map(t.map), this.toKey = n ?? pn.defaultToKey;else if (hu(t)) {
      this.map = new Map(), this.toKey = n ?? pn.defaultToKey;
      for (const [a, s] of t) this.set(a, s);
    } else this.map = new Map(), this.toKey = t ?? pn.defaultToKey;
  }
  set(t, n) {
    return this.map.set(this.toKey(t), new gu(t, n)), this;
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
    for (const [a, s] of this.map) t(s.value, s.uri, this);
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
  *[(fo = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
ko.defaultToKey = e => e.toString();
var vo = ko,
  yv = class {
    constructor(e, t) {
      this[To] = "ResourceSet", !e || typeof e == "function" ? this._map = new vo(e) : (this._map = new vo(t), e.forEach(this.add, this));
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
      this._map.forEach((n, a) => e.call(t, a, a, this));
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
    [(To = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  Sv = class {
    constructor() {
      this[_o] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
      let a = this._map.get(e);
      if (a) a.value = t, n !== 0 && this.touch(a, n);else {
        switch (a = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, n) {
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
        this._map.set(e, a), this._size++;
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
      let a = this._head;
      for (; a;) {
        if (t ? e.bind(t)(a.value, a.key, this) : e(a.value, a.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
        a = a.next;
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
        const a = n(t);
        t = t.next, yield a;
      }
    }
    [(_o = Symbol.toStringTag, Symbol.iterator)]() {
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
            a = e.previous;
          e === this._tail ? (a.next = void 0, this._tail = a) : (n.previous = a, a.next = n), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const n = e.next,
            a = e.previous;
          e === this._head ? (n.previous = void 0, this._head = n) : (n.previous = a, a.next = n), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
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
  pu = class {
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
  },
  or;
(e => {
  function t(A) {
    return A && typeof A == "object" && typeof A[Symbol.iterator] == "function";
  }
  e.is = t;
  const n = Object.freeze([]);
  function a() {
    return n;
  }
  e.empty = a;
  function* s(A) {
    yield A;
  }
  e.single = s;
  function r(A) {
    return t(A) ? A : s(A);
  }
  e.wrap = r;
  function o(A) {
    return A || n;
  }
  e.from = o;
  function* l(A) {
    for (let N = A.length - 1; N >= 0; N--) yield A[N];
  }
  e.reverse = l;
  function c(A) {
    return !A || A[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = c;
  function u(A) {
    return A[Symbol.iterator]().next().value;
  }
  e.first = u;
  function d(A, N) {
    let U = 0;
    for (const ie of A) if (N(ie, U++)) return !0;
    return !1;
  }
  e.some = d;
  function m(A, N) {
    for (const U of A) if (N(U)) return U;
  }
  e.find = m;
  function* h(A, N) {
    for (const U of A) N(U) && (yield U);
  }
  e.filter = h;
  function* f(A, N) {
    let U = 0;
    for (const ie of A) yield N(ie, U++);
  }
  e.map = f;
  function* _(A, N) {
    let U = 0;
    for (const ie of A) yield* N(ie, U++);
  }
  e.flatMap = _;
  function* R(...A) {
    for (const N of A) ru(N) ? yield* N : yield N;
  }
  e.concat = R;
  function I(A, N, U) {
    let ie = U;
    for (const tt of A) ie = N(ie, tt);
    return ie;
  }
  e.reduce = I;
  function F(A) {
    let N = 0;
    for (const U of A) N++;
    return N;
  }
  e.length = F;
  function* $(A, N, U = A.length) {
    for (N < -A.length && (N = 0), N < 0 && (N += A.length), U < 0 ? U += A.length : U > A.length && (U = A.length); N < U; N++) yield A[N];
  }
  e.slice = $;
  function G(A, N = Number.POSITIVE_INFINITY) {
    const U = [];
    if (N === 0) return [U, A];
    const ie = A[Symbol.iterator]();
    for (let tt = 0; tt < N; tt++) {
      const wa = ie.next();
      if (wa.done) return [U, e.empty()];
      U.push(wa.value);
    }
    return [U, {
      [Symbol.iterator]() {
        return ie;
      }
    }];
  }
  e.consume = G;
  async function Pe(A) {
    const N = [];
    for await (const U of A) N.push(U);
    return Promise.resolve(N);
  }
  e.asyncToArray = Pe;
})(or || (or = {}));
var Eo = void 0,
  lr = new Set(),
  fu = 50;
function yt(e, t) {
  if (Oe?.onLifecycleMisuse?.(e, t), !Eo) return;
  const n = `${t}\0${e.stack ?? ""}`;
  lr.has(n) || lr.size >= fu || (lr.add(n), Eo(e, t));
}
function yo(e) {
  yt(e, "disposable_post_dispose_set");
}
var Tu = !1,
  Oe = null,
  _u = class v1 {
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
        idx: v1.idx++
      }, this.livingDisposables.set(t, n)), n;
    }
    trackDisposable(t) {
      const n = this.getDisposableData(t);
      n.source || (n.source = new Error().stack);
    }
    setParent(t, n) {
      const a = this.getDisposableData(t);
      a.parent = n;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, n) {
      const a = n.get(t);
      if (a) return a;
      const s = t.parent ? this.getRootParent(this.getDisposableData(t.parent), n) : t;
      return n.set(t, s), s;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, a]) => a.source !== null && !this.getRootParent(a, t).isSingleton).flatMap(([a]) => a);
    }
    computeLeakingDisposables(t = 10, n) {
      let a;
      if (n) a = n;else {
        const c = new Map(),
          u = [...this.livingDisposables.values()].filter(m => m.source !== null && !this.getRootParent(m, c).isSingleton);
        if (u.length === 0) return;
        const d = new Set(u.map(m => m.value));
        if (a = u.filter(m => !(m.parent && d.has(m.parent))), a.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!a) return;
      function s(c) {
        function u(m, h) {
          for (; m.length > 0 && h.some(f => typeof f == "string" ? f === m[0] : m[0].match(f));) m.shift();
        }
        const d = c.source.split(`
`).map(m => m.trim().replace("at ", "")).filter(m => m !== "");
        return u(d, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), d.reverse();
      }
      const r = new pu();
      for (const c of a) {
        const u = s(c);
        for (let d = 0; d <= u.length; d++) r.add(u.slice(0, d).join(`
`), c);
      }
      a.sort(nu(c => c.idx, au));
      let o = "",
        l = 0;
      for (const c of a.slice(0, t)) {
        l++;
        const u = s(c),
          d = [];
        for (let m = 0; m < u.length; m++) {
          let h = u[m];
          h = `(shared with ${r.get(u.slice(0, m + 1).join(`
`)).size}/${a.length} leaks) at ${h}`;
          const _ = r.get(u.slice(0, m).join(`
`)),
            R = mu([..._].map(I => s(I)[m]), I => I);
          delete R[u[m]];
          for (const [I, F] of Object.entries(R)) d.unshift(`    - stacktraces of ${F.length} other leaks continue with ${I}`);
          d.unshift(h);
        }
        o += `


==================== Leaking disposable ${l}/${a.length}: ${c.value.constructor.name} ====================
${d.join(`
`)}
============================================================

`;
      }
      return a.length > t && (o += `


... and ${a.length - t} more leaking disposables

`), {
        leaks: a,
        details: o
      };
    }
  };
_u.idx = 0;
function ku(e) {
  Oe = e;
}
if (Tu) {
  const e = "__is_disposable_tracked__";
  ku(new class {
    trackDisposable(t) {
      const n = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(n);
      }, 3e3);
    }
    setParent(t, n) {
      if (t && t !== Ee.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== Ee.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function Na(e) {
  return Oe?.trackDisposable(e), e;
}
function Da(e) {
  Oe?.markAsDisposed(e);
}
function St(e, t) {
  Oe?.setParent(e, t);
}
function vu(e, t) {
  if (Oe) for (const n of e) Oe.setParent(n, t);
}
function So(e) {
  return Oe?.markAsSingleton(e), e;
}
function Eu(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function Oa(e) {
  if (or.is(e)) {
    let t;
    for (const n of e) if (n) try {
      n.dispose();
    } catch (a) {
      (t ??= []).push(a);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function yu(...e) {
  const t = Rt(() => Oa(e));
  return vu(e, t), t;
}
function Rt(e) {
  const t = Na({
    dispose: ir(() => {
      Da(t), e();
    })
  });
  return t;
}
var Ro = class Ki {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, Na(this);
  }
  dispose() {
    this._isDisposed || (Da(this), this._isDisposed = !0, this.clear());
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
      Oa(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (St(t, this), this._isDisposed) {
      const n = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      Ki.DISABLE_DISPOSED_WARNING || console.warn(n.stack), yo(n);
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
    t && this._toDispose.has(t) && (this._toDispose.delete(t), St(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const n = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      Ki.DISABLE_DISPOSED_WARNING || console.warn(n.stack), yt(n, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
Ro.DISABLE_DISPOSED_WARNING = !1;
var ve = Ro,
  Ee = class {
    constructor() {
      this._store = new ve(), Na(this), St(this._store, this);
    }
    dispose() {
      Da(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
Ee.None = Object.freeze({
  dispose() {}
});
var At = class {
    constructor() {
      this._isDisposed = !1, Na(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          ve.DISABLE_DISPOSED_WARNING || console.warn(t.stack), yo(t), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && St(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, Da(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && St(e, null), e;
    }
  },
  Ao = class zi {
    constructor(t) {
      this.element = t, this.next = zi.Undefined, this.prev = zi.Undefined;
    }
  };
Ao.Undefined = new Ao(void 0);
var Su = globalThis.performance && typeof globalThis.performance.now == "function",
  Ru = class E1 {
    static create(t) {
      return new E1(t);
    }
    constructor(t) {
      this._now = Su && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  wo = !1,
  Au = !1,
  ee;
(e => {
  e.None = () => Ee.None;
  function t(E) {
    if (Au) {
      const {
          onDidAddListener: T
        } = E,
        v = ur.create();
      let k = 0;
      E.onDidAddListener = () => {
        ++k === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), v.print()), T?.();
      };
    }
  }
  function n(E, T) {
    return f(E, () => {}, 0, void 0, !0, void 0, T);
  }
  e.defer = n;
  function a(E) {
    return (T, v = null, k) => {
      let S = !1,
        w;
      return w = E(M => {
        if (!S) return w ? w.dispose() : S = !0, T.call(v, M);
      }, null, k), S && w.dispose(), w;
    };
  }
  e.once = a;
  function s(E, T) {
    return e.once(e.filter(E, T));
  }
  e.onceIf = s;
  function r(E, T, v) {
    return m((k, S = null, w) => E(M => k.call(S, T(M)), null, w), v);
  }
  e.map = r;
  function o(E, T, v) {
    return m((k, S = null, w) => E(M => {
      T(M), k.call(S, M);
    }, null, w), v);
  }
  e.forEach = o;
  function l(E, T, v) {
    return m((k, S = null, w) => E(M => T(M) && k.call(S, M), null, w), v);
  }
  e.filter = l;
  function c(E) {
    return E;
  }
  e.signal = c;
  function u(...E) {
    return (T, v = null, k) => {
      const S = yu(...E.map(w => w(M => T.call(v, M))));
      return h(S, k);
    };
  }
  e.any = u;
  function d(E, T, v, k) {
    let S = v;
    return r(E, w => (S = T(S, w), S), k);
  }
  e.reduce = d;
  function m(E, T) {
    let v;
    const k = {
      onWillAddFirstListener() {
        v = E(S.fire, S);
      },
      onDidRemoveLastListener() {
        v?.dispose();
      }
    };
    T || t(k);
    const S = new V(k);
    return T?.add(S), S.event;
  }
  function h(E, T) {
    return T instanceof Array ? T.push(E) : T && T.add(E), E;
  }
  function f(E, T, v = 100, k = !1, S = !1, w, M) {
    let j,
      ne,
      nt,
      ba = 0,
      vt;
    const ao = {
      leakWarningThreshold: w,
      onWillAddFirstListener() {
        j = E(q1 => {
          ba++, ne = T(ne, q1), k && !nt && (Ia.fire(ne), ne = void 0), vt ??= () => {
            const W1 = ne;
            ne = void 0, nt = void 0, (!k || ba > 1) && Ia.fire(W1), ba = 0;
          }, typeof v == "number" ? (clearTimeout(nt), nt = setTimeout(vt, v)) : nt === void 0 && (nt = 0, queueMicrotask(vt));
        });
      },
      onWillRemoveListener() {
        S && ba > 0 && vt?.();
      },
      onDidRemoveLastListener() {
        vt = void 0, j.dispose();
      }
    };
    M || t(ao);
    const Ia = new V(ao);
    return M?.add(Ia), Ia.event;
  }
  e.debounce = f;
  function _(E, T = 0, v) {
    return e.debounce(E, (k, S) => k ? (k.push(S), k) : [S], T, void 0, !0, void 0, v);
  }
  e.accumulate = _;
  function R(E, T = (k, S) => k === S, v) {
    let k = !0,
      S;
    return l(E, w => {
      const M = k || !T(w, S);
      return k = !1, S = w, M;
    }, v);
  }
  e.latch = R;
  function I(E, T, v) {
    return [e.filter(E, T, v), e.filter(E, k => !T(k), v)];
  }
  e.split = I;
  function F(E, T = !1, v = [], k) {
    let S = v.slice(),
      w = E(ne => {
        S ? S.push(ne) : j.fire(ne);
      });
    k && k.add(w);
    const M = () => {
        S?.forEach(ne => j.fire(ne)), S = null;
      },
      j = new V({
        onWillAddFirstListener() {
          w || (w = E(ne => j.fire(ne)), k && k.add(w));
        },
        onDidAddFirstListener() {
          S && (T ? setTimeout(M) : M());
        },
        onDidRemoveLastListener() {
          w && w.dispose(), w = null;
        }
      });
    return k && k.add(j), j.event;
  }
  e.buffer = F;
  function $(E, T) {
    return (k, S, w) => {
      const M = T(new Pe());
      return E(function (j) {
        const ne = M.evaluate(j);
        ne !== G && k.call(S, ne);
      }, void 0, w);
    };
  }
  e.chain = $;
  const G = Symbol("HaltChainable");
  class Pe {
    constructor() {
      this.steps = [];
    }
    map(T) {
      return this.steps.push(T), this;
    }
    forEach(T) {
      return this.steps.push(v => (T(v), v)), this;
    }
    filter(T) {
      return this.steps.push(v => T(v) ? v : G), this;
    }
    reduce(T, v) {
      let k = v;
      return this.steps.push(S => (k = T(k, S), k)), this;
    }
    latch(T = (v, k) => v === k) {
      let v = !0,
        k;
      return this.steps.push(S => {
        const w = v || !T(S, k);
        return v = !1, k = S, w ? S : G;
      }), this;
    }
    evaluate(T) {
      for (const v of this.steps) if (T = v(T), T === G) break;
      return T;
    }
  }
  function A(E, T, v = k => k) {
    const k = (...j) => M.fire(v(...j)),
      S = () => E.on(T, k),
      w = () => E.removeListener(T, k),
      M = new V({
        onWillAddFirstListener: S,
        onDidRemoveLastListener: w
      });
    return M.event;
  }
  e.fromNodeEventEmitter = A;
  function N(E) {
    let T;
    const v = () => {
        T = E.subscribe(w => S.fire(w));
      },
      k = () => {
        T?.unsubscribe(), T = void 0;
      },
      S = new V({
        onWillAddFirstListener: v,
        onDidRemoveLastListener: k
      });
    return S.event;
  }
  e.fromRxJS = N;
  function U(E, T, v = k => k) {
    const k = (...j) => M.fire(v(...j)),
      S = () => E.addEventListener(T, k),
      w = () => E.removeEventListener(T, k),
      M = new V({
        onWillAddFirstListener: S,
        onDidRemoveLastListener: w
      });
    return M.event;
  }
  e.fromDOMEventEmitter = U;
  function ie(E, T) {
    return new Promise(v => a(E)(v, null, T));
  }
  e.toPromise = ie;
  function tt(E) {
    const T = new V();
    return E.then(v => {
      T.fire(v);
    }, () => {
      T.fire(void 0);
    }).finally(() => {
      T.dispose();
    }), T.event;
  }
  e.fromPromise = tt;
  function wa(E, T) {
    return E(v => T.fire(v));
  }
  e.forward = wa;
  function C1(E, T, v) {
    return T(v), E(k => T(k));
  }
  e.runAndSubscribe = C1;
  class F1 {
    constructor(T, v) {
      this._observable = T, this._counter = 0, this._hasChanged = !1;
      const k = {
        onWillAddFirstListener: () => {
          T.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          T.removeObserver(this);
        }
      };
      v || t(k), this.emitter = new V(k), v && v.add(this.emitter);
    }
    beginUpdate(T) {
      this._counter++;
    }
    handlePossibleChange(T) {}
    handleChange(T, v) {
      this._hasChanged = !0;
    }
    endUpdate(T) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function B1(E, T) {
    return new F1(E, T).emitter.event;
  }
  e.fromObservable = B1;
  function G1(E) {
    return (T, v, k) => {
      let S = 0,
        w = !1;
      const M = {
        beginUpdate() {
          S++;
        },
        endUpdate() {
          S--, S === 0 && (E.reportChanges(), w && (w = !1, T.call(v)));
        },
        handlePossibleChange() {},
        handleChange() {
          w = !0;
        }
      };
      E.addObserver(M), E.reportChanges();
      const j = {
        dispose() {
          E.removeObserver(M);
        }
      };
      return k instanceof ve ? k.add(j) : Array.isArray(k) && k.push(j), j;
    };
  }
  e.fromObservableLight = G1;
})(ee || (ee = {}));
var cr = class Xi {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${Xi._idPool++}`, Xi.all.add(this);
  }
  start(t) {
    this._stopWatch = new Ru(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
cr.all = new Set(), cr._idPool = 0;
var wu = cr,
  bo = -1,
  bu = 1;
function Io() {
  return (bu++).toString(16).padStart(3, "0");
}