!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "cb0b1ac8-5770-57ce-9323-89c70c3507d9");
  } catch (e) {}
}();
function _r(e, t, r, s) {
  var i = arguments.length,
    n = i < 3 ? t : s === null ? s = Object.getOwnPropertyDescriptor(t, r) : s,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") n = Reflect.decorate(e, t, r, s);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (n = (i < 3 ? o(n) : i > 3 ? o(t, r, n) : o(t, r)) || n);
  return i > 3 && n && Object.defineProperty(t, r, n), n;
}
import "child_process";
var We, Be;
function yr(e, t) {
  const r = Object.create(null);
  for (const s of e) {
    const i = t(s);
    let n = r[i];
    n || (n = r[i] = []), n.push(s);
  }
  return r;
}
var p2 = class {
    constructor(e, t) {
      this.toKey = t, this._map = new Map(), this[We] = "SetWithKey";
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
    [(Be = Symbol.iterator, We = Symbol.toStringTag, Be)]() {
      return this.values();
    }
  },
  wr = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? k1.isErrorNoTelemetry(e) ? new k1(e.message + `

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
  br = new wr();
function K1(e) {
  Cr(e) || br.onUnexpectedError(e);
}
var de = "Canceled";
function Cr(e) {
  return e instanceof a1 ? !0 : e instanceof Error && e.name === de && e.message === de;
}
var a1 = class extends Error {
    constructor() {
      if (super(de), this.name = this.message, Dr && typeof console < "u" && Er()) {
        const e = new Error().stack ?? "";
        Ar.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
      }
    }
  },
  k1 = class Me extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof Me) return t;
      const r = new Me();
      return r.message = t.message, r.stack = t.stack, r;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  Ar = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  Lr = 5e3,
  je = 0;
function Er() {
  const e = Date.now();
  return e < je ? !1 : (je = e + Lr, !0);
}
var Dr = !1;
function He(e, t) {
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
function kr(e, t, r = 0, s = e.length) {
  let i = r,
    n = s;
  for (; i < n;) {
    const o = Math.floor((i + n) / 2);
    t(e[o]) ? i = o + 1 : n = o;
  }
  return i - 1;
}
var Sr = class ar {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (ar.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const s of this._array) if (this._prevFindLastPredicate(s) && !t(s)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const r = kr(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = r + 1, r === -1 ? void 0 : this._array[r];
  }
};
Sr.assertInvariants = !1;
var pe;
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
})(pe || (pe = {}));
function Pr(e, t) {
  return (r, s) => t(e(r), e(s));
}
var Rr = (e, t) => e - t,
  Ge = class Ne {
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
      return new Ne(r => this.iterate(s => t(s) ? r(s) : !0));
    }
    map(t) {
      return new Ne(r => this.iterate(s => r(t(s))));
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
      return this.iterate(i => ((s || pe.isGreaterThan(t(i, r))) && (s = !1, r = i), !0)), r;
    }
  };
Ge.empty = new Ge(e => {});
var Ve,
  Ke,
  Qe,
  Ir = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function Tr(e) {
  return Array.isArray(e);
}
var Je = class W1 {
  constructor(t, r) {
    if (this[Ve] = "ResourceMap", t instanceof W1) this.map = new Map(t.map), this.toKey = r ?? W1.defaultToKey;else if (Tr(t)) {
      this.map = new Map(), this.toKey = r ?? W1.defaultToKey;
      for (const [s, i] of t) this.set(s, i);
    } else this.map = new Map(), this.toKey = t ?? W1.defaultToKey;
  }
  set(t, r) {
    return this.map.set(this.toKey(t), new Ir(t, r)), this;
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
  *[(Ve = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
Je.defaultToKey = e => e.toString();
var Ye = Je,
  g2 = class {
    constructor(e, t) {
      this[Ke] = "ResourceSet", !e || typeof e == "function" ? this._map = new Ye(e) : (this._map = new Ye(t), e.forEach(this.add, this));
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
    [(Ke = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  xr = class {
    constructor() {
      this[Qe] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
    [(Qe = Symbol.toStringTag, Symbol.iterator)]() {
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
  Or = class extends xr {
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
  Ze = class extends Or {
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
  Mr = class {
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
function Nr(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function $r(e) {
  return typeof e > "u";
}
function Ur(e) {
  return $r(e) || e === null;
}
var ge;
(e => {
  function t(_) {
    return _ && typeof _ == "object" && typeof _[Symbol.iterator] == "function";
  }
  e.is = t;
  const r = Object.freeze([]);
  function s() {
    return r;
  }
  e.empty = s;
  function* i(_) {
    yield _;
  }
  e.single = i;
  function n(_) {
    return t(_) ? _ : i(_);
  }
  e.wrap = n;
  function o(_) {
    return _ || r;
  }
  e.from = o;
  function* a(_) {
    for (let C = _.length - 1; C >= 0; C--) yield _[C];
  }
  e.reverse = a;
  function c(_) {
    return !_ || _[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = c;
  function l(_) {
    return _[Symbol.iterator]().next().value;
  }
  e.first = l;
  function u(_, C) {
    let P = 0;
    for (const B of _) if (C(B, P++)) return !0;
    return !1;
  }
  e.some = u;
  function h(_, C) {
    for (const P of _) if (C(P)) return P;
  }
  e.find = h;
  function* p(_, C) {
    for (const P of _) C(P) && (yield P);
  }
  e.filter = p;
  function* b(_, C) {
    let P = 0;
    for (const B of _) yield C(B, P++);
  }
  e.map = b;
  function* A(_, C) {
    let P = 0;
    for (const B of _) yield* C(B, P++);
  }
  e.flatMap = A;
  function* I(..._) {
    for (const C of _) Nr(C) ? yield* C : yield C;
  }
  e.concat = I;
  function E(_, C, P) {
    let B = P;
    for (const _1 of _) B = C(B, _1);
    return B;
  }
  e.reduce = E;
  function x(_) {
    let C = 0;
    for (const P of _) C++;
    return C;
  }
  e.length = x;
  function* G(_, C, P = _.length) {
    for (C < -_.length && (C = 0), C < 0 && (C += _.length), P < 0 ? P += _.length : P > _.length && (P = _.length); C < P; C++) yield _[C];
  }
  e.slice = G;
  function M(_, C = Number.POSITIVE_INFINITY) {
    const P = [];
    if (C === 0) return [P, _];
    const B = _[Symbol.iterator]();
    for (let _1 = 0; _1 < C; _1++) {
      const H1 = B.next();
      if (H1.done) return [P, e.empty()];
      P.push(H1.value);
    }
    return [P, {
      [Symbol.iterator]() {
        return B;
      }
    }];
  }
  e.consume = M;
  async function fe(_) {
    const C = [];
    for await (const P of _) C.push(P);
    return Promise.resolve(C);
  }
  e.asyncToArray = fe;
})(ge || (ge = {}));
var Xe = void 0,
  me = new Set(),
  zr = 50;
function S1(e, t) {
  if (l1?.onLifecycleMisuse?.(e, t), !Xe) return;
  const r = `${t}\0${e.stack ?? ""}`;
  me.has(r) || me.size >= zr || (me.add(r), Xe(e, t));
}
function ve(e) {
  S1(e, "disposable_post_dispose_set");
}
var qr = !1,
  l1 = null,
  Fr = class lr {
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
        idx: lr.idx++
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
        const c = new Map(),
          l = [...this.livingDisposables.values()].filter(h => h.source !== null && !this.getRootParent(h, c).isSingleton);
        if (l.length === 0) return;
        const u = new Set(l.map(h => h.value));
        if (s = l.filter(h => !(h.parent && u.has(h.parent))), s.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!s) return;
      function i(c) {
        function l(h, p) {
          for (; h.length > 0 && p.some(b => typeof b == "string" ? b === h[0] : h[0].match(b));) h.shift();
        }
        const u = c.source.split(`
`).map(h => h.trim().replace("at ", "")).filter(h => h !== "");
        return l(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
      }
      const n = new Mr();
      for (const c of s) {
        const l = i(c);
        for (let u = 0; u <= l.length; u++) n.add(l.slice(0, u).join(`
`), c);
      }
      s.sort(Pr(c => c.idx, Rr));
      let o = "",
        a = 0;
      for (const c of s.slice(0, t)) {
        a++;
        const l = i(c),
          u = [];
        for (let h = 0; h < l.length; h++) {
          let p = l[h];
          p = `(shared with ${n.get(l.slice(0, h + 1).join(`
`)).size}/${s.length} leaks) at ${p}`;
          const A = n.get(l.slice(0, h).join(`
`)),
            I = yr([...A].map(E => i(E)[h]), E => E);
          delete I[l[h]];
          for (const [E, x] of Object.entries(I)) u.unshift(`    - stacktraces of ${x.length} other leaks continue with ${E}`);
          u.unshift(p);
        }
        o += `


==================== Leaking disposable ${a}/${s.length}: ${c.value.constructor.name} ====================
${u.join(`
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
Fr.idx = 0;
function Wr(e) {
  l1 = e;
}
if (qr) {
  const e = "__is_disposable_tracked__";
  Wr(new class {
    trackDisposable(t) {
      const r = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(r);
      }, 3e3);
    }
    setParent(t, r) {
      if (t && t !== b1.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== b1.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function P1(e) {
  return l1?.trackDisposable(e), e;
}
function R1(e) {
  l1?.markAsDisposed(e);
}
function I1(e, t) {
  l1?.setParent(e, t);
}
function Br(e, t) {
  if (l1) for (const r of e) l1.setParent(r, t);
}
function et(e) {
  return l1?.markAsSingleton(e), e;
}
function jr(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function T1(e) {
  if (ge.is(e)) {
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
function Hr(...e) {
  const t = Q1(() => T1(e));
  return Br(e, t), t;
}
function Q1(e) {
  const t = P1({
    dispose: He(() => {
      R1(t), e();
    })
  });
  return t;
}
var tt = class $e {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, P1(this);
  }
  dispose() {
    this._isDisposed || (R1(this), this._isDisposed = !0, this.clear());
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
      T1(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (I1(t, this), this._isDisposed) {
      const r = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      $e.DISABLE_DISPOSED_WARNING || console.warn(r.stack), ve(r);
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
    t && this._toDispose.has(t) && (this._toDispose.delete(t), I1(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const r = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      $e.DISABLE_DISPOSED_WARNING || console.warn(r.stack), S1(r, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
tt.DISABLE_DISPOSED_WARNING = !1;
var w1 = tt,
  b1 = class {
    constructor() {
      this._store = new w1(), P1(this), I1(this._store, this);
    }
    dispose() {
      R1(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
b1.None = Object.freeze({
  dispose() {}
});
var rt = class {
    constructor() {
      this._isDisposed = !1, P1(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          w1.DISABLE_DISPOSED_WARNING || console.warn(t.stack), ve(t), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && I1(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, R1(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && I1(e, null), e;
    }
  },
  Gr = class {
    constructor(e = new Map()) {
      this._isDisposed = !1, this._store = e, P1(this);
    }
    dispose() {
      R1(this), this._isDisposed = !0, this.clearAndDisposeAll();
    }
    clearAndDisposeAll() {
      if (this._store.size) try {
        T1(this._store.values());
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
    set(e, t, r = !1) {
      if (this._isDisposed) {
        const s = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
        console.warn(s.stack), ve(s);
        return;
      }
      r || this._store.get(e)?.dispose(), this._store.set(e, t);
    }
    deleteAndDispose(e) {
      this._store.get(e)?.dispose(), this._store.delete(e);
    }
    deleteAndLeak(e) {
      const t = this._store.get(e);
      return this._store.delete(e), t;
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
  },
  st = class Ue {
    constructor(t) {
      this.element = t, this.next = Ue.Undefined, this.prev = Ue.Undefined;
    }
  };
st.Undefined = new st(void 0);
var Vr = globalThis.performance && typeof globalThis.performance.now == "function",
  Kr = class cr {
    static create(t) {
      return new cr(t);
    }
    constructor(t) {
      this._now = Vr && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  it = !1,
  Qr = !1,
  X;
(e => {
  e.None = () => b1.None;
  function t(m) {
    if (Qr) {
      const {
          onDidAddListener: f
        } = m,
        g = ye.create();
      let d = 0;
      m.onDidAddListener = () => {
        ++d === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), g.print()), f?.();
      };
    }
  }
  function r(m, f) {
    return b(m, () => {}, 0, void 0, !0, void 0, f);
  }
  e.defer = r;
  function s(m) {
    return (f, g = null, d) => {
      let v = !1,
        y;
      return y = m(k => {
        if (!v) return y ? y.dispose() : v = !0, f.call(g, k);
      }, null, d), v && y.dispose(), y;
    };
  }
  e.once = s;
  function i(m, f) {
    return e.once(e.filter(m, f));
  }
  e.onceIf = i;
  function n(m, f, g) {
    return h((d, v = null, y) => m(k => d.call(v, f(k)), null, y), g);
  }
  e.map = n;
  function o(m, f, g) {
    return h((d, v = null, y) => m(k => {
      f(k), d.call(v, k);
    }, null, y), g);
  }
  e.forEach = o;
  function a(m, f, g) {
    return h((d, v = null, y) => m(k => f(k) && d.call(v, k), null, y), g);
  }
  e.filter = a;
  function c(m) {
    return m;
  }
  e.signal = c;
  function l(...m) {
    return (f, g = null, d) => {
      const v = Hr(...m.map(y => y(k => f.call(g, k))));
      return p(v, d);
    };
  }
  e.any = l;
  function u(m, f, g, d) {
    let v = g;
    return n(m, y => (v = f(v, y), v), d);
  }
  e.reduce = u;
  function h(m, f) {
    let g;
    const d = {
      onWillAddFirstListener() {
        g = m(v.fire, v);
      },
      onDidRemoveLastListener() {
        g?.dispose();
      }
    };
    f || t(d);
    const v = new V(d);
    return f?.add(v), v.event;
  }
  function p(m, f) {
    return f instanceof Array ? f.push(m) : f && f.add(m), m;
  }
  function b(m, f, g = 100, d = !1, v = !1, y, k) {
    let N,
      q,
      y1,
      G1 = 0,
      D1;
    const Fe = {
      leakWarningThreshold: y,
      onWillAddFirstListener() {
        N = m(mr => {
          G1++, q = f(q, mr), d && !y1 && (V1.fire(q), q = void 0), D1 ??= () => {
            const vr = q;
            q = void 0, y1 = void 0, (!d || G1 > 1) && V1.fire(vr), G1 = 0;
          }, typeof g == "number" ? (clearTimeout(y1), y1 = setTimeout(D1, g)) : y1 === void 0 && (y1 = 0, queueMicrotask(D1));
        });
      },
      onWillRemoveListener() {
        v && G1 > 0 && D1?.();
      },
      onDidRemoveLastListener() {
        D1 = void 0, N.dispose();
      }
    };
    k || t(Fe);
    const V1 = new V(Fe);
    return k?.add(V1), V1.event;
  }
  e.debounce = b;
  function A(m, f = 0, g) {
    return e.debounce(m, (d, v) => d ? (d.push(v), d) : [v], f, void 0, !0, void 0, g);
  }
  e.accumulate = A;
  function I(m, f = (d, v) => d === v, g) {
    let d = !0,
      v;
    return a(m, y => {
      const k = d || !f(y, v);
      return d = !1, v = y, k;
    }, g);
  }
  e.latch = I;
  function E(m, f, g) {
    return [e.filter(m, f, g), e.filter(m, d => !f(d), g)];
  }
  e.split = E;
  function x(m, f = !1, g = [], d) {
    let v = g.slice(),
      y = m(q => {
        v ? v.push(q) : N.fire(q);
      });
    d && d.add(y);
    const k = () => {
        v?.forEach(q => N.fire(q)), v = null;
      },
      N = new V({
        onWillAddFirstListener() {
          y || (y = m(q => N.fire(q)), d && d.add(y));
        },
        onDidAddFirstListener() {
          v && (f ? setTimeout(k) : k());
        },
        onDidRemoveLastListener() {
          y && y.dispose(), y = null;
        }
      });
    return d && d.add(N), N.event;
  }
  e.buffer = x;
  function G(m, f) {
    return (d, v, y) => {
      const k = f(new fe());
      return m(function (N) {
        const q = k.evaluate(N);
        q !== M && d.call(v, q);
      }, void 0, y);
    };
  }
  e.chain = G;
  const M = Symbol("HaltChainable");
  class fe {
    constructor() {
      this.steps = [];
    }
    map(f) {
      return this.steps.push(f), this;
    }
    forEach(f) {
      return this.steps.push(g => (f(g), g)), this;
    }
    filter(f) {
      return this.steps.push(g => f(g) ? g : M), this;
    }
    reduce(f, g) {
      let d = g;
      return this.steps.push(v => (d = f(d, v), d)), this;
    }
    latch(f = (g, d) => g === d) {
      let g = !0,
        d;
      return this.steps.push(v => {
        const y = g || !f(v, d);
        return g = !1, d = v, y ? v : M;
      }), this;
    }
    evaluate(f) {
      for (const g of this.steps) if (f = g(f), f === M) break;
      return f;
    }
  }
  function _(m, f, g = d => d) {
    const d = (...N) => k.fire(g(...N)),
      v = () => m.on(f, d),
      y = () => m.removeListener(f, d),
      k = new V({
        onWillAddFirstListener: v,
        onDidRemoveLastListener: y
      });
    return k.event;
  }
  e.fromNodeEventEmitter = _;
  function C(m) {
    let f;
    const g = () => {
        f = m.subscribe(y => v.fire(y));
      },
      d = () => {
        f?.unsubscribe(), f = void 0;
      },
      v = new V({
        onWillAddFirstListener: g,
        onDidRemoveLastListener: d
      });
    return v.event;
  }
  e.fromRxJS = C;
  function P(m, f, g = d => d) {
    const d = (...N) => k.fire(g(...N)),
      v = () => m.addEventListener(f, d),
      y = () => m.removeEventListener(f, d),
      k = new V({
        onWillAddFirstListener: v,
        onDidRemoveLastListener: y
      });
    return k.event;
  }
  e.fromDOMEventEmitter = P;
  function B(m, f) {
    return new Promise(g => s(m)(g, null, f));
  }
  e.toPromise = B;
  function _1(m) {
    const f = new V();
    return m.then(g => {
      f.fire(g);
    }, () => {
      f.fire(void 0);
    }).finally(() => {
      f.dispose();
    }), f.event;
  }
  e.fromPromise = _1;
  function H1(m, f) {
    return m(g => f.fire(g));
  }
  e.forward = H1;
  function fr(m, f, g) {
    return f(g), m(d => f(d));
  }
  e.runAndSubscribe = fr;
  class dr {
    constructor(f, g) {
      this._observable = f, this._counter = 0, this._hasChanged = !1;
      const d = {
        onWillAddFirstListener: () => {
          f.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          f.removeObserver(this);
        }
      };
      g || t(d), this.emitter = new V(d), g && g.add(this.emitter);
    }
    beginUpdate(f) {
      this._counter++;
    }
    handlePossibleChange(f) {}
    handleChange(f, g) {
      this._hasChanged = !0;
    }
    endUpdate(f) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function pr(m, f) {
    return new dr(m, f).emitter.event;
  }
  e.fromObservable = pr;
  function gr(m) {
    return (f, g, d) => {
      let v = 0,
        y = !1;
      const k = {
        beginUpdate() {
          v++;
        },
        endUpdate() {
          v--, v === 0 && (m.reportChanges(), y && (y = !1, f.call(g)));
        },
        handlePossibleChange() {},
        handleChange() {
          y = !0;
        }
      };
      m.addObserver(k), m.reportChanges();
      const N = {
        dispose() {
          m.removeObserver(k);
        }
      };
      return d instanceof w1 ? d.add(N) : Array.isArray(d) && d.push(N), N;
    };
  }
  e.fromObservableLight = gr;
})(X || (X = {}));
var _e = class ze {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${ze._idPool++}`, ze.all.add(this);
  }
  start(t) {
    this._stopWatch = new Kr(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
_e.all = new Set(), _e._idPool = 0;
var Jr = _e,
  nt = -1,
  Yr = 1;
function ot() {
  return (Yr++).toString(16).padStart(3, "0");
}