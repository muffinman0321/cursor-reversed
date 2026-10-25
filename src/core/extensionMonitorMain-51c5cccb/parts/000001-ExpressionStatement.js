!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "60539865-bb62-5182-a2b1-31a33773bab5");
  } catch (e) {}
}();
function Es(e, t, r = 0, n = e.length) {
  let s = r,
    o = n;
  for (; s < o;) {
    const a = Math.floor((s + o) / 2);
    t(e[a]) ? s = a + 1 : o = a;
  }
  return s - 1;
}
var Ss = class cs {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (cs.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const n of this._array) if (this._prevFindLastPredicate(n) && !t(n)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const r = Es(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = r + 1, r === -1 ? void 0 : this._array[r];
  }
};
Ss.assertInvariants = !1;
var Ts = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? ti.isErrorNoTelemetry(e) ? new ti(e.message + `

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
  ei = new Ts();
function Qt(e) {
  ei.onUnexpectedError(e);
}
function Re(e) {
  Os(e) || ei.onUnexpectedError(e);
}
var Dr = "Canceled";
function Os(e) {
  return e instanceof ks ? !0 : e instanceof Error && e.name === Dr && e.message === Dr;
}
var ks = class extends Error {
    constructor() {
      if (super(Dr), this.name = this.message, Ls && typeof console < "u" && Rs()) {
        const e = new Error().stack ?? "";
        Is.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
      }
    }
  },
  ti = class S1 extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof S1) return t;
      const r = new S1();
      return r.message = t.message, r.stack = t.stack, r;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  Be = class ds extends Error {
    constructor(t) {
      super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, ds.prototype);
    }
  },
  Is = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  Ds = 5e3,
  ri = 0;
function Rs() {
  const e = Date.now();
  return e < ri ? !1 : (ri = e + Ds, !0);
}
var Ls = !1,
  Rr;
(e => {
  function t(o) {
    return o < 0;
  }
  e.isLessThan = t;
  function r(o) {
    return o <= 0;
  }
  e.isLessThanOrEqual = r;
  function n(o) {
    return o > 0;
  }
  e.isGreaterThan = n;
  function s(o) {
    return o === 0;
  }
  e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(Rr || (Rr = {}));
function Ns(e, t) {
  return (r, n) => t(e(r), e(n));
}
var xs = (e, t) => e - t,
  ii = class T1 {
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
      return new T1(r => this.iterate(n => t(n) ? r(n) : !0));
    }
    map(t) {
      return new T1(r => this.iterate(n => r(t(n))));
    }
    some(t) {
      let r = !1;
      return this.iterate(n => (r = t(n), !r)), r;
    }
    findFirst(t) {
      let r;
      return this.iterate(n => t(n) ? (r = n, !1) : !0), r;
    }
    findLast(t) {
      let r;
      return this.iterate(n => (t(n) && (r = n), !0)), r;
    }
    findLastMaxBy(t) {
      let r,
        n = !0;
      return this.iterate(s => ((n || Rr.isGreaterThan(t(s, r))) && (n = !1, r = s), !0)), r;
    }
  };
ii.empty = new ii(e => {});
var ni, si;
function Ms(e, t) {
  const r = Object.create(null);
  for (const n of e) {
    const s = t(n);
    let o = r[s];
    o || (o = r[s] = []), o.push(n);
  }
  return r;
}
var Nl = class {
    constructor(e, t) {
      this.toKey = t, this._map = new Map(), this[ni] = "SetWithKey";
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
    [(si = Symbol.iterator, ni = Symbol.toStringTag, si)]() {
      return this.values();
    }
  },
  oi,
  ai,
  li,
  Ps = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function Us(e) {
  return Array.isArray(e);
}
var ci = class $t {
  constructor(t, r) {
    if (this[oi] = "ResourceMap", t instanceof $t) this.map = new Map(t.map), this.toKey = r ?? $t.defaultToKey;else if (Us(t)) {
      this.map = new Map(), this.toKey = r ?? $t.defaultToKey;
      for (const [n, s] of t) this.set(n, s);
    } else this.map = new Map(), this.toKey = t ?? $t.defaultToKey;
  }
  set(t, r) {
    return this.map.set(this.toKey(t), new Ps(t, r)), this;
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
    for (const [n, s] of this.map) t(s.value, s.uri, this);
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
  *[(oi = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
ci.defaultToKey = e => e.toString();
var di = ci,
  xl = class {
    constructor(e, t) {
      this[ai] = "ResourceSet", !e || typeof e == "function" ? this._map = new di(e) : (this._map = new di(t), e.forEach(this.add, this));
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
      this._map.forEach((r, n) => e.call(t, n, n, this));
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
    [(ai = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  Ml = class {
    constructor() {
      this[li] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
      let n = this._map.get(e);
      if (n) n.value = t, r !== 0 && this.touch(n, r);else {
        switch (n = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, r) {
          case 0:
            this.addItemLast(n);
            break;
          case 1:
            this.addItemFirst(n);
            break;
          case 2:
            this.addItemLast(n);
            break;
          default:
            this.addItemLast(n);
            break;
        }
        this._map.set(e, n), this._size++;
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
      let n = this._head;
      for (; n;) {
        if (t ? e.bind(t)(n.value, n.key, this) : e(n.value, n.key, this), this._state !== r) throw new Error("LinkedMap got modified during iteration.");
        n = n.next;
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
        const n = r(t);
        t = t.next, yield n;
      }
    }
    [(li = Symbol.toStringTag, Symbol.iterator)]() {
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
            n = e.previous;
          e === this._tail ? (n.next = void 0, this._tail = n) : (r.previous = n, n.next = r), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const r = e.next,
            n = e.previous;
          e === this._head ? (r.previous = void 0, this._head = r) : (r.previous = n, n.next = r), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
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
  Fs = class {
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
function Vs(e, t) {
  const r = this;
  let n = !1,
    s;
  return function () {
    if (n) return s;
    if (n = !0, t) try {
      s = e.apply(r, arguments);
    } finally {
      t();
    } else s = e.apply(r, arguments);
    return s;
  };
}
function Lr(e, t) {
  if (!e) throw new Error(t ? `Assertion failed (${t})` : "Assertion Failed");
}
function ui(e) {
  if (!e()) {
    debugger;
    e(), Re(new Be("Assertion Failed"));
  }
}
function Rt(e) {
  return typeof e == "string";
}
function Bs(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function Ks(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function $s(e) {
  return typeof e > "u";
}
function Lt(e) {
  return !Ws(e);
}
function Ws(e) {
  return $s(e) || e === null;
}
function Hs(e) {
  return typeof e == "function";
}
var Nr;
(e => {
  function t(C) {
    return C && typeof C == "object" && typeof C[Symbol.iterator] == "function";
  }
  e.is = t;
  const r = Object.freeze([]);
  function n() {
    return r;
  }
  e.empty = n;
  function* s(C) {
    yield C;
  }
  e.single = s;
  function o(C) {
    return t(C) ? C : s(C);
  }
  e.wrap = o;
  function a(C) {
    return C || r;
  }
  e.from = a;
  function* l(C) {
    for (let k = C.length - 1; k >= 0; k--) yield C[k];
  }
  e.reverse = l;
  function c(C) {
    return !C || C[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = c;
  function d(C) {
    return C[Symbol.iterator]().next().value;
  }
  e.first = d;
  function f(C, k) {
    let N = 0;
    for (const q of C) if (k(q, N++)) return !0;
    return !1;
  }
  e.some = f;
  function h(C, k) {
    for (const N of C) if (k(N)) return N;
  }
  e.find = h;
  function* p(C, k) {
    for (const N of C) k(N) && (yield N);
  }
  e.filter = p;
  function* y(C, k) {
    let N = 0;
    for (const q of C) yield k(q, N++);
  }
  e.map = y;
  function* O(C, k) {
    let N = 0;
    for (const q of C) yield* k(q, N++);
  }
  e.flatMap = O;
  function* M(...C) {
    for (const k of C) Ks(k) ? yield* k : yield k;
  }
  e.concat = M;
  function U(C, k, N) {
    let q = N;
    for (const he of C) q = k(q, he);
    return q;
  }
  e.reduce = U;
  function se(C) {
    let k = 0;
    for (const N of C) k++;
    return k;
  }
  e.length = se;
  function* ue(C, k, N = C.length) {
    for (k < -C.length && (k = 0), k < 0 && (k += C.length), N < 0 ? N += C.length : N > C.length && (N = C.length); k < N; k++) yield C[k];
  }
  e.slice = ue;
  function V(C, k = Number.POSITIVE_INFINITY) {
    const N = [];
    if (k === 0) return [N, C];
    const q = C[Symbol.iterator]();
    for (let he = 0; he < k; he++) {
      const it = q.next();
      if (it.done) return [N, e.empty()];
      N.push(it.value);
    }
    return [N, {
      [Symbol.iterator]() {
        return q;
      }
    }];
  }
  e.consume = V;
  async function W(C) {
    const k = [];
    for await (const N of C) k.push(N);
    return Promise.resolve(k);
  }
  e.asyncToArray = W;
})(Nr || (Nr = {}));
var hi = void 0,
  xr = new Set(),
  zs = 50;
function ut(e, t) {
  if (qe?.onLifecycleMisuse?.(e, t), !hi) return;
  const r = `${t}\0${e.stack ?? ""}`;
  xr.has(r) || xr.size >= zs || (xr.add(r), hi(e, t));
}
function fi(e) {
  ut(e, "disposable_post_dispose_set");
}
var Gs = !1,
  qe = null,
  qs = class us {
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
        idx: us.idx++
      }, this.livingDisposables.set(t, r)), r;
    }
    trackDisposable(t) {
      const r = this.getDisposableData(t);
      r.source || (r.source = new Error().stack);
    }
    setParent(t, r) {
      const n = this.getDisposableData(t);
      n.parent = r;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, r) {
      const n = r.get(t);
      if (n) return n;
      const s = t.parent ? this.getRootParent(this.getDisposableData(t.parent), r) : t;
      return r.set(t, s), s;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, n]) => n.source !== null && !this.getRootParent(n, t).isSingleton).flatMap(([n]) => n);
    }
    computeLeakingDisposables(t = 10, r) {
      let n;
      if (r) n = r;else {
        const c = new Map(),
          d = [...this.livingDisposables.values()].filter(h => h.source !== null && !this.getRootParent(h, c).isSingleton);
        if (d.length === 0) return;
        const f = new Set(d.map(h => h.value));
        if (n = d.filter(h => !(h.parent && f.has(h.parent))), n.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!n) return;
      function s(c) {
        function d(h, p) {
          for (; h.length > 0 && p.some(y => typeof y == "string" ? y === h[0] : h[0].match(y));) h.shift();
        }
        const f = c.source.split(`
`).map(h => h.trim().replace("at ", "")).filter(h => h !== "");
        return d(f, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), f.reverse();
      }
      const o = new Fs();
      for (const c of n) {
        const d = s(c);
        for (let f = 0; f <= d.length; f++) o.add(d.slice(0, f).join(`
`), c);
      }
      n.sort(Ns(c => c.idx, xs));
      let a = "",
        l = 0;
      for (const c of n.slice(0, t)) {
        l++;
        const d = s(c),
          f = [];
        for (let h = 0; h < d.length; h++) {
          let p = d[h];
          p = `(shared with ${o.get(d.slice(0, h + 1).join(`
`)).size}/${n.length} leaks) at ${p}`;
          const O = o.get(d.slice(0, h).join(`
`)),
            M = Ms([...O].map(U => s(U)[h]), U => U);
          delete M[d[h]];
          for (const [U, se] of Object.entries(M)) f.unshift(`    - stacktraces of ${se.length} other leaks continue with ${U}`);
          f.unshift(p);
        }
        a += `


==================== Leaking disposable ${l}/${n.length}: ${c.value.constructor.name} ====================
${f.join(`
`)}
============================================================

`;
      }
      return n.length > t && (a += `


... and ${n.length - t} more leaking disposables

`), {
        leaks: n,
        details: a
      };
    }
  };
qs.idx = 0;
function js(e) {
  qe = e;
}
if (Gs) {
  const e = "__is_disposable_tracked__";
  js(new class {
    trackDisposable(t) {
      const r = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(r);
      }, 3e3);
    }
    setParent(t, r) {
      if (t && t !== Le.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== Le.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function ht(e) {
  return qe?.trackDisposable(e), e;
}
function je(e) {
  qe?.markAsDisposed(e);
}
function Ye(e, t) {
  qe?.setParent(e, t);
}
function Ys(e, t) {
  if (qe) for (const r of e) qe.setParent(r, t);
}
function pi(e) {
  if (Nr.is(e)) {
    let t;
    for (const r of e) if (r) try {
      r.dispose();
    } catch (n) {
      (t ??= []).push(n);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function Zs(...e) {
  const t = pe(() => pi(e));
  return Ys(e, t), t;
}
function pe(e) {
  const t = ht({
    dispose: Vs(() => {
      je(t), e();
    })
  });
  return t;
}
var mi = class O1 {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, ht(this);
  }
  dispose() {
    this._isDisposed || (je(this), this._isDisposed = !0, this.clear());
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
      pi(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (Ye(t, this), this._isDisposed) {
      const r = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      O1.DISABLE_DISPOSED_WARNING || console.warn(r.stack), fi(r);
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
    t && this._toDispose.has(t) && (this._toDispose.delete(t), Ye(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const r = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      O1.DISABLE_DISPOSED_WARNING || console.warn(r.stack), ut(r, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
mi.DISABLE_DISPOSED_WARNING = !1;
var ce = mi,
  Xs = class {
    constructor(e) {
      this._isDisposed = !1, this._value = e, ht(this), Ye(e, this);
    }
    get value() {
      if (this._value === void 0) {
        const e = new Error(this._isDisposed ? "TransferableDisposable: the held value has been disposed" : "TransferableDisposable: the held value was already transferred out");
        throw ce.DISABLE_DISPOSED_WARNING || console.warn(e.stack), ut(e, this._isDisposed ? "disposable_use_after_dispose" : "disposable_use_after_transfer"), e;
      }
      return this._value;
    }
    get rawValue() {
      return this._value;
    }
    transferOut() {
      const e = this.value;
      return this._value = void 0, Ye(e, null), e;
    }
    dispose() {
      this._isDisposed || (this._isDisposed = !0, je(this), this._value?.dispose(), this._value = void 0);
    }
    [Symbol.dispose]() {
      this.dispose();
    }
  },
  Le = class {
    constructor() {
      this._store = new ce(), ht(this), Ye(this._store, this);
    }
    dispose() {
      je(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
Le.None = Object.freeze({
  dispose() {}
});
var Qs = class {
    constructor() {
      this._isDisposed = !1, ht(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          ce.DISABLE_DISPOSED_WARNING || console.warn(t.stack), fi(t), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && Ye(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, je(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && Ye(e, null), e;
    }
  },
  D = window;
function Js(e, t) {
  const r = e;
  typeof r.vscodeWindowId != "number" && Object.defineProperty(r, "vscodeWindowId", {
    get: () => t
  });
}
var gi = class k1 {
  constructor(t) {
    this.element = t, this.next = k1.Undefined, this.prev = k1.Undefined;
  }
};
gi.Undefined = new gi(void 0);
var eo = globalThis.performance && typeof globalThis.performance.now == "function",
  to = class hs {
    static create(t) {
      return new hs(t);
    }
    constructor(t) {
      this._now = eo && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  vi = !1,
  ro = !1,
  Jt;
(e => {
  e.None = () => Le.None;
  function t(b) {
    if (ro) {
      const {
          onDidAddListener: m
        } = b,
        _ = Pr.create();
      let v = 0;
      b.onDidAddListener = () => {
        ++v === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), _.print()), m?.();
      };
    }
  }
  function r(b, m) {
    return y(b, () => {}, 0, void 0, !0, void 0, m);
  }
  e.defer = r;
  function n(b) {
    return (m, _ = null, v) => {
      let A = !1,
        T;
      return T = b(S => {
        if (!A) return T ? T.dispose() : A = !0, m.call(_, S);
      }, null, v), A && T.dispose(), T;
    };
  }
  e.once = n;
  function s(b, m) {
    return e.once(e.filter(b, m));
  }
  e.onceIf = s;
  function o(b, m, _) {
    return h((v, A = null, T) => b(S => v.call(A, m(S)), null, T), _);
  }
  e.map = o;
  function a(b, m, _) {
    return h((v, A = null, T) => b(S => {
      m(S), v.call(A, S);
    }, null, T), _);
  }
  e.forEach = a;
  function l(b, m, _) {
    return h((v, A = null, T) => b(S => m(S) && v.call(A, S), null, T), _);
  }
  e.filter = l;
  function c(b) {
    return b;
  }
  e.signal = c;
  function d(...b) {
    return (m, _ = null, v) => {
      const A = Zs(...b.map(T => T(S => m.call(_, S))));
      return p(A, v);
    };
  }
  e.any = d;
  function f(b, m, _, v) {
    let A = _;
    return o(b, T => (A = m(A, T), A), v);
  }
  e.reduce = f;
  function h(b, m) {
    let _;
    const v = {
      onWillAddFirstListener() {
        _ = b(A.fire, A);
      },
      onDidRemoveLastListener() {
        _?.dispose();
      }
    };
    m || t(v);
    const A = new j(v);
    return m?.add(A), A.event;
  }
  function p(b, m) {
    return m instanceof Array ? m.push(b) : m && m.add(b), b;
  }
  function y(b, m, _ = 100, v = !1, A = !1, T, S) {
    let H,
      L,
      ke,
      B = 0,
      be;
    const nt = {
      leakWarningThreshold: T,
      onWillAddFirstListener() {
        H = b(Ot => {
          B++, L = m(L, Ot), v && !ke && (ze.fire(L), L = void 0), be ??= () => {
            const Gt = L;
            L = void 0, ke = void 0, (!v || B > 1) && ze.fire(Gt), B = 0;
          }, typeof _ == "number" ? (clearTimeout(ke), ke = setTimeout(be, _)) : ke === void 0 && (ke = 0, queueMicrotask(be));
        });
      },
      onWillRemoveListener() {
        A && B > 0 && be?.();
      },
      onDidRemoveLastListener() {
        be = void 0, H.dispose();
      }
    };
    S || t(nt);
    const ze = new j(nt);
    return S?.add(ze), ze.event;
  }
  e.debounce = y;
  function O(b, m = 0, _) {
    return e.debounce(b, (v, A) => v ? (v.push(A), v) : [A], m, void 0, !0, void 0, _);
  }
  e.accumulate = O;
  function M(b, m = (v, A) => v === A, _) {
    let v = !0,
      A;
    return l(b, T => {
      const S = v || !m(T, A);
      return v = !1, A = T, S;
    }, _);
  }
  e.latch = M;
  function U(b, m, _) {
    return [e.filter(b, m, _), e.filter(b, v => !m(v), _)];
  }
  e.split = U;
  function se(b, m = !1, _ = [], v) {
    let A = _.slice(),
      T = b(L => {
        A ? A.push(L) : H.fire(L);
      });
    v && v.add(T);
    const S = () => {
        A?.forEach(L => H.fire(L)), A = null;
      },
      H = new j({
        onWillAddFirstListener() {
          T || (T = b(L => H.fire(L)), v && v.add(T));
        },
        onDidAddFirstListener() {
          A && (m ? setTimeout(S) : S());
        },
        onDidRemoveLastListener() {
          T && T.dispose(), T = null;
        }
      });
    return v && v.add(H), H.event;
  }
  e.buffer = se;
  function ue(b, m) {
    return (v, A, T) => {
      const S = m(new W());
      return b(function (H) {
        const L = S.evaluate(H);
        L !== V && v.call(A, L);
      }, void 0, T);
    };
  }
  e.chain = ue;
  const V = Symbol("HaltChainable");
  class W {
    constructor() {
      this.steps = [];
    }
    map(m) {
      return this.steps.push(m), this;
    }
    forEach(m) {
      return this.steps.push(_ => (m(_), _)), this;
    }
    filter(m) {
      return this.steps.push(_ => m(_) ? _ : V), this;
    }
    reduce(m, _) {
      let v = _;
      return this.steps.push(A => (v = m(v, A), v)), this;
    }
    latch(m = (_, v) => _ === v) {
      let _ = !0,
        v;
      return this.steps.push(A => {
        const T = _ || !m(A, v);
        return _ = !1, v = A, T ? A : V;
      }), this;
    }
    evaluate(m) {
      for (const _ of this.steps) if (m = _(m), m === V) break;
      return m;
    }
  }
  function C(b, m, _ = v => v) {
    const v = (...H) => S.fire(_(...H)),
      A = () => b.on(m, v),
      T = () => b.removeListener(m, v),
      S = new j({
        onWillAddFirstListener: A,
        onDidRemoveLastListener: T
      });
    return S.event;
  }
  e.fromNodeEventEmitter = C;
  function k(b) {
    let m;
    const _ = () => {
        m = b.subscribe(T => A.fire(T));
      },
      v = () => {
        m?.unsubscribe(), m = void 0;
      },
      A = new j({
        onWillAddFirstListener: _,
        onDidRemoveLastListener: v
      });
    return A.event;
  }
  e.fromRxJS = k;
  function N(b, m, _ = v => v) {
    const v = (...H) => S.fire(_(...H)),
      A = () => b.addEventListener(m, v),
      T = () => b.removeEventListener(m, v),
      S = new j({
        onWillAddFirstListener: A,
        onDidRemoveLastListener: T
      });
    return S.event;
  }
  e.fromDOMEventEmitter = N;
  function q(b, m) {
    return new Promise(_ => n(b)(_, null, m));
  }
  e.toPromise = q;
  function he(b) {
    const m = new j();
    return b.then(_ => {
      m.fire(_);
    }, () => {
      m.fire(void 0);
    }).finally(() => {
      m.dispose();
    }), m.event;
  }
  e.fromPromise = he;
  function it(b, m) {
    return b(_ => m.fire(_));
  }
  e.forward = it;
  function fe(b, m, _) {
    return m(_), b(v => m(v));
  }
  e.runAndSubscribe = fe;
  class Et {
    constructor(m, _) {
      this._observable = m, this._counter = 0, this._hasChanged = !1;
      const v = {
        onWillAddFirstListener: () => {
          m.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          m.removeObserver(this);
        }
      };
      _ || t(v), this.emitter = new j(v), _ && _.add(this.emitter);
    }
    beginUpdate(m) {
      this._counter++;
    }
    handlePossibleChange(m) {}
    handleChange(m, _) {
      this._hasChanged = !0;
    }
    endUpdate(m) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function St(b, m) {
    return new Et(b, m).emitter.event;
  }
  e.fromObservable = St;
  function Tt(b) {
    return (m, _, v) => {
      let A = 0,
        T = !1;
      const S = {
        beginUpdate() {
          A++;
        },
        endUpdate() {
          A--, A === 0 && (b.reportChanges(), T && (T = !1, m.call(_)));
        },
        handlePossibleChange() {},
        handleChange() {
          T = !0;
        }
      };
      b.addObserver(S), b.reportChanges();
      const H = {
        dispose() {
          b.removeObserver(S);
        }
      };
      return v instanceof ce ? v.add(H) : Array.isArray(v) && v.push(H), H;
    };
  }
  e.fromObservableLight = Tt;
})(Jt || (Jt = {}));
var Mr = class I1 {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${I1._idPool++}`, I1.all.add(this);
  }
  start(t) {
    this._stopWatch = new to(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
Mr.all = new Set(), Mr._idPool = 0;
var io = Mr,
  yi = -1,
  no = 1;
function _i() {
  return (no++).toString(16).padStart(3, "0");
}