!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "45a217bb-fd4f-5ba5-af70-e7371cab0fc7");
  } catch (e) {}
}();
function rr(e, t, s, i) {
  var r = arguments.length,
    n = r < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") n = Reflect.decorate(e, t, s, i);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (n = (r < 3 ? o(n) : r > 3 ? o(t, s, n) : o(t, s)) || n);
  return r > 3 && n && Object.defineProperty(t, s, n), n;
}
function nr(e, t, s = 0, i = e.length) {
  let r = s,
    n = i;
  for (; r < n;) {
    const o = Math.floor((r + n) / 2);
    t(e[o]) ? r = o + 1 : n = o;
  }
  return r - 1;
}
var or = class Hi {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (Hi.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const i of this._array) if (this._prevFindLastPredicate(i) && !t(i)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const s = nr(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = s + 1, s === -1 ? void 0 : this._array[s];
  }
};
or.assertInvariants = !1;
var ar = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? Je.isErrorNoTelemetry(e) ? new Je(e.message + `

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
  lr = new ar();
function Qe(e) {
  hr(e) || lr.onUnexpectedError(e);
}
var Vt = "Canceled";
function hr(e) {
  return e instanceof ae ? !0 : e instanceof Error && e.name === Vt && e.message === Vt;
}
var ae = class extends Error {
    constructor() {
      if (super(Vt), this.name = this.message, dr && typeof console < "u" && fr()) {
        const e = new Error().stack ?? "";
        cr.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
      }
    }
  },
  Je = class qs extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof qs) return t;
      const s = new qs();
      return s.message = t.message, s.stack = t.stack, s;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  cr = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  ur = 5e3,
  Hs = 0;
function fr() {
  const e = Date.now();
  return e < Hs ? !1 : (Hs = e + ur, !0);
}
var dr = !1;
function gr(e, t, s = (i, r) => i === r) {
  if (e === t) return !0;
  if (!e || !t || e.length !== t.length) return !1;
  for (let i = 0, r = e.length; i < r; i++) if (!s(e[i], t[i])) return !1;
  return !0;
}
function pr(e) {
  return e.filter(t => !!t);
}
function js(e, t) {
  let s;
  if (typeof t == "number") {
    let i = t;
    s = () => {
      const r = Math.sin(i++) * 179426549;
      return r - Math.floor(r);
    };
  } else s = Math.random;
  for (let i = e.length - 1; i > 0; i -= 1) {
    const r = Math.floor(s() * (i + 1)),
      n = e[i];
    e[i] = e[r], e[r] = n;
  }
}
function mr(e) {
  return e[Math.floor(Math.random() * e.length)];
}
var Qt;
(e => {
  function t(n) {
    return n < 0;
  }
  e.isLessThan = t;
  function s(n) {
    return n <= 0;
  }
  e.isLessThanOrEqual = s;
  function i(n) {
    return n > 0;
  }
  e.isGreaterThan = i;
  function r(n) {
    return n === 0;
  }
  e.isNeitherLessOrGreaterThan = r, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(Qt || (Qt = {}));
function vr(e, t) {
  return (s, i) => t(e(s), e(i));
}
var _r = (e, t) => e - t,
  Ks = class Ms {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(s => (t(s), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(s => (t.push(s), !0)), t;
    }
    filter(t) {
      return new Ms(s => this.iterate(i => t(i) ? s(i) : !0));
    }
    map(t) {
      return new Ms(s => this.iterate(i => s(t(i))));
    }
    some(t) {
      let s = !1;
      return this.iterate(i => (s = t(i), !s)), s;
    }
    findFirst(t) {
      let s;
      return this.iterate(i => t(i) ? (s = i, !1) : !0), s;
    }
    findLast(t) {
      let s;
      return this.iterate(i => (t(i) && (s = i), !0)), s;
    }
    findLastMaxBy(t) {
      let s,
        i = !0;
      return this.iterate(r => ((i || Qt.isGreaterThan(t(r, s))) && (i = !1, s = r), !0)), s;
    }
  };
Ks.empty = new Ks(e => {});
var Gs, Vs;
function wr(e, t) {
  const s = Object.create(null);
  for (const i of e) {
    const r = t(i);
    let n = s[r];
    n || (n = s[r] = []), n.push(i);
  }
  return s;
}
var r2 = class {
    constructor(e, t) {
      this.toKey = t, this._map = new Map(), this[Gs] = "SetWithKey";
      for (const s of e) this.add(s);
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
      this._map.forEach(s => e.call(t, s, s, this));
    }
    [(Vs = Symbol.iterator, Gs = Symbol.toStringTag, Vs)]() {
      return this.values();
    }
  },
  Qs,
  Js,
  Ys,
  yr = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function Cr(e) {
  return Array.isArray(e);
}
var Xs = class ut {
  constructor(t, s) {
    if (this[Qs] = "ResourceMap", t instanceof ut) this.map = new Map(t.map), this.toKey = s ?? ut.defaultToKey;else if (Cr(t)) {
      this.map = new Map(), this.toKey = s ?? ut.defaultToKey;
      for (const [i, r] of t) this.set(i, r);
    } else this.map = new Map(), this.toKey = t ?? ut.defaultToKey;
  }
  set(t, s) {
    return this.map.set(this.toKey(t), new yr(t, s)), this;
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
  forEach(t, s) {
    typeof s < "u" && (t = t.bind(s));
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
  *[(Qs = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
Xs.defaultToKey = e => e.toString();
var Zs = Xs,
  n2 = class {
    constructor(e, t) {
      this[Js] = "ResourceSet", !e || typeof e == "function" ? this._map = new Zs(e) : (this._map = new Zs(t), e.forEach(this.add, this));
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
      this._map.forEach((s, i) => e.call(t, i, i, this));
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
    [(Js = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  br = class {
    constructor() {
      this[Ys] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
      const s = this._map.get(e);
      if (s) return t !== 0 && this.touch(s, t), s.value;
    }
    set(e, t, s = 0) {
      let i = this._map.get(e);
      if (i) i.value = t, s !== 0 && this.touch(i, s);else {
        switch (i = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, s) {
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
      const s = this._state;
      let i = this._head;
      for (; i;) {
        if (t ? e.bind(t)(i.value, i.key, this) : e(i.value, i.key, this), this._state !== s) throw new Error("LinkedMap got modified during iteration.");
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
    *iterateLinked(e, t, s) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!t) return;
        const i = s(t);
        t = t.next, yield i;
      }
    }
    [(Ys = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._head,
        s = this.size;
      for (; t && s > e;) this._map.delete(t.key), t = t.next, s--;
      this._head = t, this._size = s, t && (t.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._tail,
        s = this.size;
      for (; t && s > e;) this._map.delete(t.key), t = t.previous, s--;
      this._tail = t, this._size = s, t && (t.next = void 0), this._state++;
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
          s = e.previous;
        if (!t || !s) throw new Error("Invalid list");
        t.previous = s, s.next = t;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, t) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(t !== 1 && t !== 2)) {
        if (t === 1) {
          if (e === this._head) return;
          const s = e.next,
            i = e.previous;
          e === this._tail ? (i.next = void 0, this._tail = i) : (s.previous = i, i.next = s), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const s = e.next,
            i = e.previous;
          e === this._head ? (s.previous = void 0, this._head = s) : (s.previous = i, i.next = s), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      const e = [];
      return this.forEach((t, s) => {
        e.push([s, t]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (const [t, s] of e) this.set(t, s);
    }
  },
  Er = class extends br {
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
  Jt = class extends Er {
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
  Ar = class {
    constructor() {
      this.map = new Map();
    }
    add(e, t) {
      let s = this.map.get(e);
      s || (s = new Set(), this.map.set(e, s)), s.add(t);
    }
    delete(e, t) {
      const s = this.map.get(e);
      s && (s.delete(t), s.size === 0 && this.map.delete(e));
    }
    forEach(e, t) {
      const s = this.map.get(e);
      s && s.forEach(t);
    }
    get(e) {
      const t = this.map.get(e);
      return t || new Set();
    }
  };
function Yt(e, t) {
  const s = this;
  let i = !1,
    r;
  return function () {
    if (i) return r;
    if (i = !0, t) try {
      r = e.apply(s, arguments);
    } finally {
      t();
    } else r = e.apply(s, arguments);
    return r;
  };
}
function Lr(e) {
  return typeof e == "string";
}
function Dr(e) {
  return typeof e == "number" && !isNaN(e);
}
function Rr(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function Pr(e) {
  return typeof e > "u";
}
function Sr(e) {
  return Pr(e) || e === null;
}
function kr(e, t) {
  if (!e) throw new Error(t ? `Unexpected type, expected '${t}'` : "Unexpected type");
}
function e1(e) {
  return typeof e == "function";
}
var Xt;
(e => {
  function t(p) {
    return p && typeof p == "object" && typeof p[Symbol.iterator] == "function";
  }
  e.is = t;
  const s = Object.freeze([]);
  function i() {
    return s;
  }
  e.empty = i;
  function* r(p) {
    yield p;
  }
  e.single = r;
  function n(p) {
    return t(p) ? p : r(p);
  }
  e.wrap = n;
  function o(p) {
    return p || s;
  }
  e.from = o;
  function* a(p) {
    for (let L = p.length - 1; L >= 0; L--) yield p[L];
  }
  e.reverse = a;
  function l(p) {
    return !p || p[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = l;
  function h(p) {
    return p[Symbol.iterator]().next().value;
  }
  e.first = h;
  function u(p, L) {
    let I = 0;
    for (const J of p) if (L(J, I++)) return !0;
    return !1;
  }
  e.some = u;
  function c(p, L) {
    for (const I of p) if (L(I)) return I;
  }
  e.find = c;
  function* f(p, L) {
    for (const I of p) L(I) && (yield I);
  }
  e.filter = f;
  function* d(p, L) {
    let I = 0;
    for (const J of p) yield L(J, I++);
  }
  e.map = d;
  function* _(p, L) {
    let I = 0;
    for (const J of p) yield* L(J, I++);
  }
  e.flatMap = _;
  function* C(...p) {
    for (const L of p) Rr(L) ? yield* L : yield L;
  }
  e.concat = C;
  function b(p, L, I) {
    let J = I;
    for (const qe of p) J = L(J, qe);
    return J;
  }
  e.reduce = b;
  function k(p) {
    let L = 0;
    for (const I of p) L++;
    return L;
  }
  e.length = k;
  function* z(p, L, I = p.length) {
    for (L < -p.length && (L = 0), L < 0 && (L += p.length), I < 0 ? I += p.length : I > p.length && (I = p.length); L < I; L++) yield p[L];
  }
  e.slice = z;
  function M(p, L = Number.POSITIVE_INFINITY) {
    const I = [];
    if (L === 0) return [I, p];
    const J = p[Symbol.iterator]();
    for (let qe = 0; qe < L; qe++) {
      const pt = J.next();
      if (pt.done) return [I, e.empty()];
      I.push(pt.value);
    }
    return [I, {
      [Symbol.iterator]() {
        return J;
      }
    }];
  }
  e.consume = M;
  async function $e(p) {
    const L = [];
    for await (const I of p) L.push(I);
    return Promise.resolve(L);
  }
  e.asyncToArray = $e;
})(Xt || (Xt = {}));
var t1 = void 0,
  Zt = new Set(),
  Ir = 50;
function Ye(e, t) {
  if (ye?.onLifecycleMisuse?.(e, t), !t1) return;
  const s = `${t}\0${e.stack ?? ""}`;
  Zt.has(s) || Zt.size >= Ir || (Zt.add(s), t1(e, t));
}
function es(e) {
  Ye(e, "disposable_post_dispose_set");
}
var Tr = !1,
  ye = null,
  Wr = class ji {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(t) {
      let s = this.livingDisposables.get(t);
      return s || (s = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: t,
        idx: ji.idx++
      }, this.livingDisposables.set(t, s)), s;
    }
    trackDisposable(t) {
      const s = this.getDisposableData(t);
      s.source || (s.source = new Error().stack);
    }
    setParent(t, s) {
      const i = this.getDisposableData(t);
      i.parent = s;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, s) {
      const i = s.get(t);
      if (i) return i;
      const r = t.parent ? this.getRootParent(this.getDisposableData(t.parent), s) : t;
      return s.set(t, r), r;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, i]) => i.source !== null && !this.getRootParent(i, t).isSingleton).flatMap(([i]) => i);
    }
    computeLeakingDisposables(t = 10, s) {
      let i;
      if (s) i = s;else {
        const l = new Map(),
          h = [...this.livingDisposables.values()].filter(c => c.source !== null && !this.getRootParent(c, l).isSingleton);
        if (h.length === 0) return;
        const u = new Set(h.map(c => c.value));
        if (i = h.filter(c => !(c.parent && u.has(c.parent))), i.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!i) return;
      function r(l) {
        function h(c, f) {
          for (; c.length > 0 && f.some(d => typeof d == "string" ? d === c[0] : c[0].match(d));) c.shift();
        }
        const u = l.source.split(`
`).map(c => c.trim().replace("at ", "")).filter(c => c !== "");
        return h(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
      }
      const n = new Ar();
      for (const l of i) {
        const h = r(l);
        for (let u = 0; u <= h.length; u++) n.add(h.slice(0, u).join(`
`), l);
      }
      i.sort(vr(l => l.idx, _r));
      let o = "",
        a = 0;
      for (const l of i.slice(0, t)) {
        a++;
        const h = r(l),
          u = [];
        for (let c = 0; c < h.length; c++) {
          let f = h[c];
          f = `(shared with ${n.get(h.slice(0, c + 1).join(`
`)).size}/${i.length} leaks) at ${f}`;
          const _ = n.get(h.slice(0, c).join(`
`)),
            C = wr([..._].map(b => r(b)[c]), b => b);
          delete C[h[c]];
          for (const [b, k] of Object.entries(C)) u.unshift(`    - stacktraces of ${k.length} other leaks continue with ${b}`);
          u.unshift(f);
        }
        o += `


==================== Leaking disposable ${a}/${i.length}: ${l.value.constructor.name} ====================
${u.join(`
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
Wr.idx = 0;
function xr(e) {
  ye = e;
}
if (Tr) {
  const e = "__is_disposable_tracked__";
  xr(new class {
    trackDisposable(t) {
      const s = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(s);
      }, 3e3);
    }
    setParent(t, s) {
      if (t && t !== ee.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== ee.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function Xe(e) {
  return ye?.trackDisposable(e), e;
}
function Ze(e) {
  ye?.markAsDisposed(e);
}
function et(e, t) {
  ye?.setParent(e, t);
}
function $r(e, t) {
  if (ye) for (const s of e) ye.setParent(s, t);
}
function s1(e) {
  return ye?.markAsSingleton(e), e;
}
function qr(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function tt(e) {
  if (Xt.is(e)) {
    let t;
    for (const s of e) if (s) try {
      s.dispose();
    } catch (i) {
      (t ??= []).push(i);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function Mr(...e) {
  const t = G(() => tt(e));
  return $r(e, t), t;
}
function G(e) {
  const t = Xe({
    dispose: Yt(() => {
      Ze(t), e();
    })
  });
  return t;
}
var i1 = class Ns {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, Xe(this);
  }
  dispose() {
    this._isDisposed || (Ze(this), this._isDisposed = !0, this.clear());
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
      tt(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (et(t, this), this._isDisposed) {
      const s = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      Ns.DISABLE_DISPOSED_WARNING || console.warn(s.stack), es(s);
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
    t && this._toDispose.has(t) && (this._toDispose.delete(t), et(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const s = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      Ns.DISABLE_DISPOSED_WARNING || console.warn(s.stack), Ye(s, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
i1.DISABLE_DISPOSED_WARNING = !1;
var V = i1,
  ee = class {
    constructor() {
      this._store = new V(), Xe(this), et(this._store, this);
    }
    dispose() {
      Ze(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
ee.None = Object.freeze({
  dispose() {}
});
var Ce = class {
    constructor() {
      this._isDisposed = !1, Xe(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          V.DISABLE_DISPOSED_WARNING || console.warn(t.stack), es(t), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && et(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, Ze(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && et(e, null), e;
    }
  },
  r1 = class {
    constructor(e = new Map()) {
      this._isDisposed = !1, this._store = e, Xe(this);
    }
    dispose() {
      Ze(this), this._isDisposed = !0, this.clearAndDisposeAll();
    }
    clearAndDisposeAll() {
      if (this._store.size) try {
        tt(this._store.values());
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
    set(e, t, s = !1) {
      if (this._isDisposed) {
        const i = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
        console.warn(i.stack), es(i);
        return;
      }
      s || this._store.get(e)?.dispose(), this._store.set(e, t);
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
  };
function ts(e, t) {
  return e.then(s => (t.isDisposed ? s.dispose() : t.add(s), s));
}
var n1 = class Fs {
  constructor(t) {
    this.element = t, this.next = Fs.Undefined, this.prev = Fs.Undefined;
  }
};
n1.Undefined = new n1(void 0);
var Nr = globalThis.performance && typeof globalThis.performance.now == "function",
  Fr = class Ki {
    static create(t) {
      return new Ki(t);
    }
    constructor(t) {
      this._now = Nr && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  o1 = !1,
  Or = !1,
  x;
(e => {
  e.None = () => ee.None;
  function t(w) {
    if (Or) {
      const {
          onDidAddListener: g
        } = w,
        v = is.create();
      let m = 0;
      w.onDidAddListener = () => {
        ++m === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), v.print()), g?.();
      };
    }
  }
  function s(w, g) {
    return d(w, () => {}, 0, void 0, !0, void 0, g);
  }
  e.defer = s;
  function i(w) {
    return (g, v = null, m) => {
      let y = !1,
        E;
      return E = w(P => {
        if (!y) return E ? E.dispose() : y = !0, g.call(v, P);
      }, null, m), y && E.dispose(), E;
    };
  }
  e.once = i;
  function r(w, g) {
    return e.once(e.filter(w, g));
  }
  e.onceIf = r;
  function n(w, g, v) {
    return c((m, y = null, E) => w(P => m.call(y, g(P)), null, E), v);
  }
  e.map = n;
  function o(w, g, v) {
    return c((m, y = null, E) => w(P => {
      g(P), m.call(y, P);
    }, null, E), v);
  }
  e.forEach = o;
  function a(w, g, v) {
    return c((m, y = null, E) => w(P => g(P) && m.call(y, P), null, E), v);
  }
  e.filter = a;
  function l(w) {
    return w;
  }
  e.signal = l;
  function h(...w) {
    return (g, v = null, m) => {
      const y = Mr(...w.map(E => E(P => g.call(v, P))));
      return f(y, m);
    };
  }
  e.any = h;
  function u(w, g, v, m) {
    let y = v;
    return n(w, E => (y = g(y, E), y), m);
  }
  e.reduce = u;
  function c(w, g) {
    let v;
    const m = {
      onWillAddFirstListener() {
        v = w(y.fire, y);
      },
      onDidRemoveLastListener() {
        v?.dispose();
      }
    };
    g || t(m);
    const y = new W(m);
    return g?.add(y), y.event;
  }
  function f(w, g) {
    return g instanceof Array ? g.push(w) : g && g.add(w), w;
  }
  function d(w, g, v = 100, m = !1, y = !1, E, P) {
    let N,
      H,
      Me,
      mt = 0,
      Ve;
    const zs = {
      leakWarningThreshold: E,
      onWillAddFirstListener() {
        N = w(sr => {
          mt++, H = g(H, sr), m && !Me && (vt.fire(H), H = void 0), Ve ??= () => {
            const ir = H;
            H = void 0, Me = void 0, (!m || mt > 1) && vt.fire(ir), mt = 0;
          }, typeof v == "number" ? (clearTimeout(Me), Me = setTimeout(Ve, v)) : Me === void 0 && (Me = 0, queueMicrotask(Ve));
        });
      },
      onWillRemoveListener() {
        y && mt > 0 && Ve?.();
      },
      onDidRemoveLastListener() {
        Ve = void 0, N.dispose();
      }
    };
    P || t(zs);
    const vt = new W(zs);
    return P?.add(vt), vt.event;
  }
  e.debounce = d;
  function _(w, g = 0, v) {
    return e.debounce(w, (m, y) => m ? (m.push(y), m) : [y], g, void 0, !0, void 0, v);
  }
  e.accumulate = _;
  function C(w, g = (m, y) => m === y, v) {
    let m = !0,
      y;
    return a(w, E => {
      const P = m || !g(E, y);
      return m = !1, y = E, P;
    }, v);
  }
  e.latch = C;
  function b(w, g, v) {
    return [e.filter(w, g, v), e.filter(w, m => !g(m), v)];
  }
  e.split = b;
  function k(w, g = !1, v = [], m) {
    let y = v.slice(),
      E = w(H => {
        y ? y.push(H) : N.fire(H);
      });
    m && m.add(E);
    const P = () => {
        y?.forEach(H => N.fire(H)), y = null;
      },
      N = new W({
        onWillAddFirstListener() {
          E || (E = w(H => N.fire(H)), m && m.add(E));
        },
        onDidAddFirstListener() {
          y && (g ? setTimeout(P) : P());
        },
        onDidRemoveLastListener() {
          E && E.dispose(), E = null;
        }
      });
    return m && m.add(N), N.event;
  }
  e.buffer = k;
  function z(w, g) {
    return (m, y, E) => {
      const P = g(new $e());
      return w(function (N) {
        const H = P.evaluate(N);
        H !== M && m.call(y, H);
      }, void 0, E);
    };
  }
  e.chain = z;
  const M = Symbol("HaltChainable");
  class $e {
    constructor() {
      this.steps = [];
    }
    map(g) {
      return this.steps.push(g), this;
    }
    forEach(g) {
      return this.steps.push(v => (g(v), v)), this;
    }
    filter(g) {
      return this.steps.push(v => g(v) ? v : M), this;
    }
    reduce(g, v) {
      let m = v;
      return this.steps.push(y => (m = g(m, y), m)), this;
    }
    latch(g = (v, m) => v === m) {
      let v = !0,
        m;
      return this.steps.push(y => {
        const E = v || !g(y, m);
        return v = !1, m = y, E ? y : M;
      }), this;
    }
    evaluate(g) {
      for (const v of this.steps) if (g = v(g), g === M) break;
      return g;
    }
  }
  function p(w, g, v = m => m) {
    const m = (...N) => P.fire(v(...N)),
      y = () => w.on(g, m),
      E = () => w.removeListener(g, m),
      P = new W({
        onWillAddFirstListener: y,
        onDidRemoveLastListener: E
      });
    return P.event;
  }
  e.fromNodeEventEmitter = p;
  function L(w) {
    let g;
    const v = () => {
        g = w.subscribe(E => y.fire(E));
      },
      m = () => {
        g?.unsubscribe(), g = void 0;
      },
      y = new W({
        onWillAddFirstListener: v,
        onDidRemoveLastListener: m
      });
    return y.event;
  }
  e.fromRxJS = L;
  function I(w, g, v = m => m) {
    const m = (...N) => P.fire(v(...N)),
      y = () => w.addEventListener(g, m),
      E = () => w.removeEventListener(g, m),
      P = new W({
        onWillAddFirstListener: y,
        onDidRemoveLastListener: E
      });
    return P.event;
  }
  e.fromDOMEventEmitter = I;
  function J(w, g) {
    return new Promise(v => i(w)(v, null, g));
  }
  e.toPromise = J;
  function qe(w) {
    const g = new W();
    return w.then(v => {
      g.fire(v);
    }, () => {
      g.fire(void 0);
    }).finally(() => {
      g.dispose();
    }), g.event;
  }
  e.fromPromise = qe;
  function pt(w, g) {
    return w(v => g.fire(v));
  }
  e.forward = pt;
  function Xi(w, g, v) {
    return g(v), w(m => g(m));
  }
  e.runAndSubscribe = Xi;
  class Zi {
    constructor(g, v) {
      this._observable = g, this._counter = 0, this._hasChanged = !1;
      const m = {
        onWillAddFirstListener: () => {
          g.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          g.removeObserver(this);
        }
      };
      v || t(m), this.emitter = new W(m), v && v.add(this.emitter);
    }
    beginUpdate(g) {
      this._counter++;
    }
    handlePossibleChange(g) {}
    handleChange(g, v) {
      this._hasChanged = !0;
    }
    endUpdate(g) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function er(w, g) {
    return new Zi(w, g).emitter.event;
  }
  e.fromObservable = er;
  function tr(w) {
    return (g, v, m) => {
      let y = 0,
        E = !1;
      const P = {
        beginUpdate() {
          y++;
        },
        endUpdate() {
          y--, y === 0 && (w.reportChanges(), E && (E = !1, g.call(v)));
        },
        handlePossibleChange() {},
        handleChange() {
          E = !0;
        }
      };
      w.addObserver(P), w.reportChanges();
      const N = {
        dispose() {
          w.removeObserver(P);
        }
      };
      return m instanceof V ? m.add(N) : Array.isArray(m) && m.push(N), N;
    };
  }
  e.fromObservableLight = tr;
})(x || (x = {}));
var ss = class Os {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${Os._idPool++}`, Os.all.add(this);
  }
  start(t) {
    this._stopWatch = new Fr(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
ss.all = new Set(), ss._idPool = 0;
var Ur = ss,
  a1 = -1,
  Br = 1;
function l1() {
  return (Br++).toString(16).padStart(3, "0");
}