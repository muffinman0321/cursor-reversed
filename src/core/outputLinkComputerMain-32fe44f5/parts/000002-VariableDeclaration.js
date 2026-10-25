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
  function h(g, C) {
    let w = 0;
    for (const T of g) if (C(T, w++)) return !0;
    return !1;
  }
  e.some = h;
  function c(g, C) {
    for (const w of g) if (C(w)) return w;
  }
  e.find = c;
  function* _(g, C) {
    for (const w of g) C(w) && (yield w);
  }
  e.filter = _;
  function* N(g, C) {
    let w = 0;
    for (const T of g) yield C(T, w++);
  }
  e.map = N;
  function* y(g, C) {
    let w = 0;
    for (const T of g) yield* C(T, w++);
  }
  e.flatMap = y;
  function* x(...g) {
    for (const C of g) isIterable(C) ? yield* C : yield C;
  }
  e.concat = x;
  function P(g, C, w) {
    let T = w;
    for (const D of g) T = C(T, D);
    return T;
  }
  e.reduce = P;
  function I(g) {
    let C = 0;
    for (const w of g) C++;
    return C;
  }
  e.length = I;
  function* M(g, C, w = g.length) {
    for (C < -g.length && (C = 0), C < 0 && (C += g.length), w < 0 ? w += g.length : w > g.length && (w = g.length); C < w; C++) yield g[C];
  }
  e.slice = M;
  function E(g, C = Number.POSITIVE_INFINITY) {
    const w = [];
    if (C === 0) return [w, g];
    const T = g[Symbol.iterator]();
    for (let D = 0; D < C; D++) {
      const F = T.next();
      if (F.done) return [w, e.empty()];
      w.push(F.value);
    }
    return [w, {
      [Symbol.iterator]() {
        return T;
      }
    }];
  }
  e.consume = E;
  async function K(g) {
    const C = [];
    for await (const w of g) C.push(w);
    return Promise.resolve(C);
  }
  e.asyncToArray = K;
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
  _DisposableTracker = class s1 {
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
        idx: s1.idx++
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
        const h = new Set(u.map(c => c.value));
        if (s = u.filter(c => !(c.parent && h.has(c.parent))), s.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!s) return;
      function i(l) {
        function u(c, _) {
          for (; c.length > 0 && _.some(N => typeof N == "string" ? N === c[0] : c[0].match(N));) c.shift();
        }
        const h = l.source.split(`
`).map(c => c.trim().replace("at ", "")).filter(c => c !== "");
        return u(h, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), h.reverse();
      }
      const n = new SetMap();
      for (const l of s) {
        const u = i(l);
        for (let h = 0; h <= u.length; h++) n.add(u.slice(0, h).join(`
`), l);
      }
      s.sort(compareBy(l => l.idx, numberComparator));
      let o = "",
        a = 0;
      for (const l of s.slice(0, t)) {
        a++;
        const u = i(l),
          h = [];
        for (let c = 0; c < u.length; c++) {
          let _ = u[c];
          _ = `(shared with ${n.get(u.slice(0, c + 1).join(`
`)).size}/${s.length} leaks) at ${_}`;
          const y = n.get(u.slice(0, c).join(`
`)),
            x = groupBy([...y].map(P => i(P)[c]), P => P);
          delete x[u[c]];
          for (const [P, I] of Object.entries(x)) h.unshift(`    - stacktraces of ${I.length} other leaks continue with ${P}`);
          h.unshift(_);
        }
        o += `


==================== Leaking disposable ${a}/${s.length}: ${l.value.constructor.name} ====================
${h.join(`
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
var _Node = class J {
  constructor(t) {
    this.element = t, this.next = J.Undefined, this.prev = J.Undefined;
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
  StopWatch = class i1 {
    static create(t) {
      return new i1(t);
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
(e => {
  e.None = () => Disposable.None;
  function t(v) {
    if (_enableSnapshotPotentialLeakWarning) {
      const {
          onDidAddListener: f
        } = v,
        m = Stacktrace.create();
      let d = 0;
      v.onDidAddListener = () => {
        ++d === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), m.print()), f?.();
      };
    }
  }
  function r(v, f) {
    return N(v, () => {}, 0, void 0, !0, void 0, f);
  }
  e.defer = r;
  function s(v) {
    return (f, m = null, d) => {
      let p = !1,
        b;
      return b = v(L => {
        if (!p) return b ? b.dispose() : p = !0, f.call(m, L);
      }, null, d), p && b.dispose(), b;
    };
  }
  e.once = s;
  function i(v, f) {
    return e.once(e.filter(v, f));
  }
  e.onceIf = i;
  function n(v, f, m) {
    return c((d, p = null, b) => v(L => d.call(p, f(L)), null, b), m);
  }
  e.map = n;
  function o(v, f, m) {
    return c((d, p = null, b) => v(L => {
      f(L), d.call(p, L);
    }, null, b), m);
  }
  e.forEach = o;
  function a(v, f, m) {
    return c((d, p = null, b) => v(L => f(L) && d.call(p, L), null, b), m);
  }
  e.filter = a;
  function l(v) {
    return v;
  }
  e.signal = l;
  function u(...v) {
    return (f, m = null, d) => {
      const p = combinedDisposable(...v.map(b => b(L => f.call(m, L))));
      return _(p, d);
    };
  }
  e.any = u;
  function h(v, f, m, d) {
    let p = m;
    return n(v, b => (p = f(p, b), p), d);
  }
  e.reduce = h;
  function c(v, f) {
    let m;
    const d = {
      onWillAddFirstListener() {
        m = v(p.fire, p);
      },
      onDidRemoveLastListener() {
        m?.dispose();
      }
    };
    f || t(d);
    const p = new Emitter(d);
    return f?.add(p), p.event;
  }
  function _(v, f) {
    return f instanceof Array ? f.push(v) : f && f.add(v), v;
  }
  function N(v, f, m = 100, d = !1, p = !1, b, L) {
    let S,
      k,
      $,
      j = 0,
      U;
    const t1 = {
      leakWarningThreshold: b,
      onWillAddFirstListener() {
        S = v(c1 => {
          j++, k = f(k, c1), d && !$ && (V.fire(k), k = void 0), U ??= () => {
            const h1 = k;
            k = void 0, $ = void 0, (!d || j > 1) && V.fire(h1), j = 0;
          }, typeof m == "number" ? (clearTimeout($), $ = setTimeout(U, m)) : $ === void 0 && ($ = 0, queueMicrotask(U));
        });
      },
      onWillRemoveListener() {
        p && j > 0 && U?.();
      },
      onDidRemoveLastListener() {
        U = void 0, S.dispose();
      }
    };
    L || t(t1);
    const V = new Emitter(t1);
    return L?.add(V), V.event;
  }
  e.debounce = N;
  function y(v, f = 0, m) {
    return e.debounce(v, (d, p) => d ? (d.push(p), d) : [p], f, void 0, !0, void 0, m);
  }
  e.accumulate = y;
  function x(v, f = (d, p) => d === p, m) {
    let d = !0,
      p;
    return a(v, b => {
      const L = d || !f(b, p);
      return d = !1, p = b, L;
    }, m);
  }
  e.latch = x;
  function P(v, f, m) {
    return [e.filter(v, f, m), e.filter(v, d => !f(d), m)];
  }
  e.split = P;
  function I(v, f = !1, m = [], d) {
    let p = m.slice(),
      b = v(k => {
        p ? p.push(k) : S.fire(k);
      });
    d && d.add(b);
    const L = () => {
        p?.forEach(k => S.fire(k)), p = null;
      },
      S = new Emitter({
        onWillAddFirstListener() {
          b || (b = v(k => S.fire(k)), d && d.add(b));
        },
        onDidAddFirstListener() {
          p && (f ? setTimeout(L) : L());
        },
        onDidRemoveLastListener() {
          b && b.dispose(), b = null;
        }
      });
    return d && d.add(S), S.event;
  }
  e.buffer = I;
  function M(v, f) {
    return (d, p, b) => {
      const L = f(new K());
      return v(function (S) {
        const k = L.evaluate(S);
        k !== E && d.call(p, k);
      }, void 0, b);
    };
  }
  e.chain = M;
  const E = Symbol("HaltChainable");
  class K {
    constructor() {
      this.steps = [];
    }
    map(f) {
      return this.steps.push(f), this;
    }
    forEach(f) {
      return this.steps.push(m => (f(m), m)), this;
    }
    filter(f) {
      return this.steps.push(m => f(m) ? m : E), this;
    }
    reduce(f, m) {
      let d = m;
      return this.steps.push(p => (d = f(d, p), d)), this;
    }
    latch(f = (m, d) => m === d) {
      let m = !0,
        d;
      return this.steps.push(p => {
        const b = m || !f(p, d);
        return m = !1, d = p, b ? p : E;
      }), this;
    }
    evaluate(f) {
      for (const m of this.steps) if (f = m(f), f === E) break;
      return f;
    }
  }
  function g(v, f, m = d => d) {
    const d = (...S) => L.fire(m(...S)),
      p = () => v.on(f, d),
      b = () => v.removeListener(f, d),
      L = new Emitter({
        onWillAddFirstListener: p,
        onDidRemoveLastListener: b
      });
    return L.event;
  }
  e.fromNodeEventEmitter = g;
  function C(v) {
    let f;
    const m = () => {
        f = v.subscribe(b => p.fire(b));
      },
      d = () => {
        f?.unsubscribe(), f = void 0;
      },
      p = new Emitter({
        onWillAddFirstListener: m,
        onDidRemoveLastListener: d
      });
    return p.event;
  }
  e.fromRxJS = C;
  function w(v, f, m = d => d) {
    const d = (...S) => L.fire(m(...S)),
      p = () => v.addEventListener(f, d),
      b = () => v.removeEventListener(f, d),
      L = new Emitter({
        onWillAddFirstListener: p,
        onDidRemoveLastListener: b
      });
    return L.event;
  }
  e.fromDOMEventEmitter = w;
  function T(v, f) {
    return new Promise(m => s(v)(m, null, f));
  }
  e.toPromise = T;
  function D(v) {
    const f = new Emitter();
    return v.then(m => {
      f.fire(m);
    }, () => {
      f.fire(void 0);
    }).finally(() => {
      f.dispose();
    }), f.event;
  }
  e.fromPromise = D;
  function F(v, f) {
    return v(m => f.fire(m));
  }
  e.forward = F;
  function o1(v, f, m) {
    return f(m), v(d => f(d));
  }
  e.runAndSubscribe = o1;
  class a1 {
    constructor(f, m) {
      this._observable = f, this._counter = 0, this._hasChanged = !1;
      const d = {
        onWillAddFirstListener: () => {
          f.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          f.removeObserver(this);
        }
      };
      m || t(d), this.emitter = new Emitter(d), m && m.add(this.emitter);
    }
    beginUpdate(f) {
      this._counter++;
    }
    handlePossibleChange(f) {}
    handleChange(f, m) {
      this._hasChanged = !0;
    }
    endUpdate(f) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function l1(v, f) {
    return new a1(v, f).emitter.event;
  }
  e.fromObservable = l1;
  function u1(v) {
    return (f, m, d) => {
      let p = 0,
        b = !1;
      const L = {
        beginUpdate() {
          p++;
        },
        endUpdate() {
          p--, p === 0 && (v.reportChanges(), b && (b = !1, f.call(m)));
        },
        handlePossibleChange() {},
        handleChange() {
          b = !0;
        }
      };
      v.addObserver(L), v.reportChanges();
      const S = {
        dispose() {
          v.removeObserver(L);
        }
      };
      return d instanceof DisposableStore ? d.add(S) : Array.isArray(d) && d.push(S), S;
    };
  }
  e.fromObservableLight = u1;
})(Event || (Event = {}));
var _EventProfiling = class Z {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${Z._idPool++}`, Z.all.add(this);
  }
  start(t) {
    this._stopWatch = new StopWatch(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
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
var LeakageMonitor = class {
    constructor(e, t, r = nextLeakageMonitorName()) {
      this._errorHandler = e, this.threshold = t, this.name = r, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const r = this.threshold;
      if (r <= 0 || t < r) return;
      this._stacks || (this._stacks = new Map());
      const s = e.value,
        i = this._stacks.get(s) || 0;
      if (this._stacks.set(s, i + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = r * .5;
        const [n, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(n);
        const l = o / t > .3 ? "dominated" : "popular",
          u = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          h = new ListenerLeakError(l, a, n, t, u);
        this._errorHandler(h), reportLifecycleMisuse(h, "emitter_listener_leak");
      }
      return () => {
        const n = this._stacks.get(s) || 0;
        n <= 1 ? this._stacks.delete(s) : this._stacks.set(s, n - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [r, s] of this._stacks) (!e || t < s) && (e = [r, s], t = s);
      return e;
    }
  },
  Stacktrace = class n1 {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new n1(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  ListenerLeakError = class extends Error {
    constructor(e, t, r, s, i) {
      super(i ? `[${i}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = s, this.details = t, this.stack = r;
    }
  },
  ListenerRefusalError = class extends ListenerLeakError {
    constructor(e, t, r, s, i) {
      super(e, t, r, s, i), this.name = "ListenerRefusalError";
    }
  },
  UniqueContainer = class {
    constructor(e) {
      this.value = e;
    }
  },
  compactionThreshold = 2,
  forEachListener = (e, t) => {
    if (e instanceof UniqueContainer) t(e);else for (let r = 0; r < e.length; r++) {
      const s = e[r];
      s && t(s);
    }
  },
  Emitter = class {
    constructor(e) {
      this._size = 0, this._options = e, (_globalLeakWarningThreshold > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? _globalLeakWarningThreshold, this._leakWarningName = this._options?.leakWarningName ?? nextLeakageMonitorName(), this._leakWarningErrorHandler = this._options?.onListenerError ?? onUnexpectedError), this._perfMon = this._options?._profName ? new EventProfiling(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new LeakageMonitor(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (_enableDisposeWithListenerWarning) {
            const e = this._listeners;
            queueMicrotask(() => {
              forEachListener(e, t => t.stack?.print());
            });
          }
          forEachListener(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, t, r) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const a = this._getLeakageMonitor();
          if (a) {
            const l = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(l);
            const u = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              h = u[1] / this._size > .3 ? "dominated" : "popular",
              c = new ListenerRefusalError(h, `${l}. HINT: Stack shows most frequent listener (${u[1]}-times)`, u[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || onUnexpectedError)(c), reportLifecycleMisuse(c, "emitter_listener_refusal"), Disposable.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return reportLifecycleMisuse(a, "emitter_use_after_dispose"), Disposable.None;
        }
        t && (e = e.bind(t));
        const s = new UniqueContainer(e);
        let i, n;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (s.stack = Stacktrace.create(), i = a.check(s.stack, this._size + 1));
        }
        _enableDisposeWithListenerWarning && (s.stack = n ?? Stacktrace.create()), this._listeners ? this._listeners instanceof UniqueContainer ? (this._deliveryQueue ??= new EventDeliveryQueuePrivate(), this._listeners = [this._listeners, s]) : this._listeners.push(s) : (this._options?.onWillAddFirstListener?.(this), this._listeners = s, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = toDisposable(() => {
          i?.(), this._removeListener(s);
        });
        return r instanceof DisposableStore ? r.add(o) : Array.isArray(r) && r.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        r = t.indexOf(e);
      if (r === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[r] = void 0;
      const s = this._deliveryQueue.current === this;
      if (this._size * compactionThreshold <= t.length) {
        let i = 0;
        for (let n = 0; n < t.length; n++) t[n] ? t[i++] = t[n] : s && i < this._deliveryQueue.end && (this._deliveryQueue.end--, i < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = i;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const r = this._options?.onListenerError || onUnexpectedError;
      if (!r) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (s) {
        r(s);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof UniqueContainer) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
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
    enqueue(e, t, r) {
      this.i = 0, this.end = r, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  shortcutEvent = Object.freeze(function (e, t) {
    const r = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(r);
      }
    };
  }),
  CancellationToken;
(e => {
  function t(r) {
    return r === e.None || r === e.Cancelled || r instanceof MutableToken ? !0 : !r || typeof r != "object" ? !1 : typeof r.isCancellationRequested == "boolean" && typeof r.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Event.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: shortcutEvent
  });
})(CancellationToken || (CancellationToken = {}));