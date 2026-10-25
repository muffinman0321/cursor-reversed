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
      this._map.forEach((s, r) => e.call(t, r, r, this));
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
      const s = this._map.get(e);
      if (s) return t !== 0 && this.touch(s, t), s.value;
    }
    set(e, t, s = 0) {
      let r = this._map.get(e);
      if (r) r.value = t, s !== 0 && this.touch(r, s);else {
        switch (r = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, s) {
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
        this._map.set(e, r), this._size++;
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
      let r = this._head;
      for (; r;) {
        if (t ? e.bind(t)(r.value, r.key, this) : e(r.value, r.key, this), this._state !== s) throw new Error("LinkedMap got modified during iteration.");
        r = r.next;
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
        const r = s(t);
        t = t.next, yield r;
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
            r = e.previous;
          e === this._tail ? (r.next = void 0, this._tail = r) : (s.previous = r, r.next = s), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const s = e.next,
            r = e.previous;
          e === this._head ? (s.previous = void 0, this._head = s) : (s.previous = r, r.next = s), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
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
  SetMap = class {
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
function isIterable(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
var Iterable;
(e => {
  function t(m) {
    return m && typeof m == "object" && typeof m[Symbol.iterator] == "function";
  }
  e.is = t;
  const s = Object.freeze([]);
  function r() {
    return s;
  }
  e.empty = r;
  function* i(m) {
    yield m;
  }
  e.single = i;
  function n(m) {
    return t(m) ? m : i(m);
  }
  e.wrap = n;
  function a(m) {
    return m || s;
  }
  e.from = a;
  function* o(m) {
    for (let b = m.length - 1; b >= 0; b--) yield m[b];
  }
  e.reverse = o;
  function l(m) {
    return !m || m[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = l;
  function h(m) {
    return m[Symbol.iterator]().next().value;
  }
  e.first = h;
  function u(m, b) {
    let C = 0;
    for (const x of m) if (b(x, C++)) return !0;
    return !1;
  }
  e.some = u;
  function c(m, b) {
    for (const C of m) if (b(C)) return C;
  }
  e.find = c;
  function* p(m, b) {
    for (const C of m) b(C) && (yield C);
  }
  e.filter = p;
  function* A(m, b) {
    let C = 0;
    for (const x of m) yield b(x, C++);
  }
  e.map = A;
  function* k(m, b) {
    let C = 0;
    for (const x of m) yield* b(x, C++);
  }
  e.flatMap = k;
  function* I(...m) {
    for (const b of m) isIterable(b) ? yield* b : yield b;
  }
  e.concat = I;
  function S(m, b, C) {
    let x = C;
    for (const N of m) x = b(x, N);
    return x;
  }
  e.reduce = S;
  function D(m) {
    let b = 0;
    for (const C of m) b++;
    return b;
  }
  e.length = D;
  function* R(m, b, C = m.length) {
    for (b < -m.length && (b = 0), b < 0 && (b += m.length), C < 0 ? C += m.length : C > m.length && (C = m.length); b < C; b++) yield m[b];
  }
  e.slice = R;
  function E(m, b = Number.POSITIVE_INFINITY) {
    const C = [];
    if (b === 0) return [C, m];
    const x = m[Symbol.iterator]();
    for (let N = 0; N < b; N++) {
      const W = x.next();
      if (W.done) return [C, e.empty()];
      C.push(W.value);
    }
    return [C, {
      [Symbol.iterator]() {
        return x;
      }
    }];
  }
  e.consume = E;
  async function B(m) {
    const b = [];
    for await (const C of m) b.push(C);
    return Promise.resolve(b);
  }
  e.asyncToArray = B;
})(Iterable || (Iterable = {}));
var shouldReportLeaks = void 0,
  reportedLifecycleMisuses = new Set(),
  MAX_REPORTED_LIFECYCLE_MISUSES = 50;
function reportLifecycleMisuse(e, t) {
  if (disposableTracker?.onLifecycleMisuse?.(e, t), !shouldReportLeaks) return;
  const s = `${t}\0${e.stack ?? ""}`;
  reportedLifecycleMisuses.has(s) || reportedLifecycleMisuses.size >= MAX_REPORTED_LIFECYCLE_MISUSES || (reportedLifecycleMisuses.add(s), shouldReportLeaks(e, t));
}
function reportPostDisposeWrite(e) {
  reportLifecycleMisuse(e, "disposable_post_dispose_set");
}
var TRACK_DISPOSABLES = !1,
  disposableTracker = null,
  _DisposableTracker = class t1 {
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
        idx: t1.idx++
      }, this.livingDisposables.set(t, s)), s;
    }
    trackDisposable(t) {
      const s = this.getDisposableData(t);
      s.source || (s.source = new Error().stack);
    }
    setParent(t, s) {
      const r = this.getDisposableData(t);
      r.parent = s;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, s) {
      const r = s.get(t);
      if (r) return r;
      const i = t.parent ? this.getRootParent(this.getDisposableData(t.parent), s) : t;
      return s.set(t, i), i;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, r]) => r.source !== null && !this.getRootParent(r, t).isSingleton).flatMap(([r]) => r);
    }
    computeLeakingDisposables(t = 10, s) {
      let r;
      if (s) r = s;else {
        const l = new Map(),
          h = [...this.livingDisposables.values()].filter(c => c.source !== null && !this.getRootParent(c, l).isSingleton);
        if (h.length === 0) return;
        const u = new Set(h.map(c => c.value));
        if (r = h.filter(c => !(c.parent && u.has(c.parent))), r.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!r) return;
      function i(l) {
        function h(c, p) {
          for (; c.length > 0 && p.some(A => typeof A == "string" ? A === c[0] : c[0].match(A));) c.shift();
        }
        const u = l.source.split(`
`).map(c => c.trim().replace("at ", "")).filter(c => c !== "");
        return h(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
      }
      const n = new SetMap();
      for (const l of r) {
        const h = i(l);
        for (let u = 0; u <= h.length; u++) n.add(h.slice(0, u).join(`
`), l);
      }
      r.sort(compareBy(l => l.idx, numberComparator));
      let a = "",
        o = 0;
      for (const l of r.slice(0, t)) {
        o++;
        const h = i(l),
          u = [];
        for (let c = 0; c < h.length; c++) {
          let p = h[c];
          p = `(shared with ${n.get(h.slice(0, c + 1).join(`
`)).size}/${r.length} leaks) at ${p}`;
          const k = n.get(h.slice(0, c).join(`
`)),
            I = groupBy([...k].map(S => i(S)[c]), S => S);
          delete I[h[c]];
          for (const [S, D] of Object.entries(I)) u.unshift(`    - stacktraces of ${D.length} other leaks continue with ${S}`);
          u.unshift(p);
        }
        a += `


==================== Leaking disposable ${o}/${r.length}: ${l.value.constructor.name} ====================
${u.join(`
`)}
============================================================

`;
      }
      return r.length > t && (a += `


... and ${r.length - t} more leaking disposables

`), {
        leaks: r,
        details: a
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
      const s = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(s);
      }, 3e3);
    }
    setParent(t, s) {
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
  if (disposableTracker) for (const s of e) disposableTracker.setParent(s, t);
}
function dispose(e) {
  if (Iterable.is(e)) {
    let t;
    for (const s of e) if (s) try {
      s.dispose();
    } catch (r) {
      (t ??= []).push(r);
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
var _DisposableStore = class Q {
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
      const s = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      Q.DISABLE_DISPOSED_WARNING || console.warn(s.stack), reportPostDisposeWrite(s);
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
      const s = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      Q.DISABLE_DISPOSED_WARNING || console.warn(s.stack), reportLifecycleMisuse(s, "disposable_use_after_dispose");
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
var _Node = class V {
  constructor(t) {
    this.element = t, this.next = V.Undefined, this.prev = V.Undefined;
  }
};
_Node.Undefined = new _Node(void 0);
var hasPerformanceNow = globalThis.performance && typeof globalThis.performance.now == "function",
  StopWatch = class s1 {
    static create(t) {
      return new s1(t);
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
  function t(_) {
    if (_enableSnapshotPotentialLeakWarning) {
      const {
          onDidAddListener: f
        } = _,
        v = Stacktrace.create();
      let d = 0;
      _.onDidAddListener = () => {
        ++d === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), v.print()), f?.();
      };
    }
  }
  function s(_, f) {
    return A(_, () => {}, 0, void 0, !0, void 0, f);
  }
  e.defer = s;
  function r(_) {
    return (f, v = null, d) => {
      let g = !1,
        w;
      return w = _(y => {
        if (!g) return w ? w.dispose() : g = !0, f.call(v, y);
      }, null, d), g && w.dispose(), w;
    };
  }
  e.once = r;
  function i(_, f) {
    return e.once(e.filter(_, f));
  }
  e.onceIf = i;
  function n(_, f, v) {
    return c((d, g = null, w) => _(y => d.call(g, f(y)), null, w), v);
  }
  e.map = n;
  function a(_, f, v) {
    return c((d, g = null, w) => _(y => {
      f(y), d.call(g, y);
    }, null, w), v);
  }
  e.forEach = a;
  function o(_, f, v) {
    return c((d, g = null, w) => _(y => f(y) && d.call(g, y), null, w), v);
  }
  e.filter = o;
  function l(_) {
    return _;
  }
  e.signal = l;
  function h(..._) {
    return (f, v = null, d) => {
      const g = combinedDisposable(..._.map(w => w(y => f.call(v, y))));
      return p(g, d);
    };
  }
  e.any = h;
  function u(_, f, v, d) {
    let g = v;
    return n(_, w => (g = f(g, w), g), d);
  }
  e.reduce = u;
  function c(_, f) {
    let v;
    const d = {
      onWillAddFirstListener() {
        v = _(g.fire, g);
      },
      onDidRemoveLastListener() {
        v?.dispose();
      }
    };
    f || t(d);
    const g = new Emitter(d);
    return f?.add(g), g.event;
  }
  function p(_, f) {
    return f instanceof Array ? f.push(_) : f && f.add(_), _;
  }
  function A(_, f, v = 100, d = !1, g = !1, w, y) {
    let L,
      T,
      P,
      z = 0,
      O;
    const X = {
      leakWarningThreshold: w,
      onWillAddFirstListener() {
        L = _(c1 => {
          z++, T = f(T, c1), d && !P && (q.fire(T), T = void 0), O ??= () => {
            const h1 = T;
            T = void 0, P = void 0, (!d || z > 1) && q.fire(h1), z = 0;
          }, typeof v == "number" ? (clearTimeout(P), P = setTimeout(O, v)) : P === void 0 && (P = 0, queueMicrotask(O));
        });
      },
      onWillRemoveListener() {
        g && z > 0 && O?.();
      },
      onDidRemoveLastListener() {
        O = void 0, L.dispose();
      }
    };
    y || t(X);
    const q = new Emitter(X);
    return y?.add(q), q.event;
  }
  e.debounce = A;
  function k(_, f = 0, v) {
    return e.debounce(_, (d, g) => d ? (d.push(g), d) : [g], f, void 0, !0, void 0, v);
  }
  e.accumulate = k;
  function I(_, f = (d, g) => d === g, v) {
    let d = !0,
      g;
    return o(_, w => {
      const y = d || !f(w, g);
      return d = !1, g = w, y;
    }, v);
  }
  e.latch = I;
  function S(_, f, v) {
    return [e.filter(_, f, v), e.filter(_, d => !f(d), v)];
  }
  e.split = S;
  function D(_, f = !1, v = [], d) {
    let g = v.slice(),
      w = _(T => {
        g ? g.push(T) : L.fire(T);
      });
    d && d.add(w);
    const y = () => {
        g?.forEach(T => L.fire(T)), g = null;
      },
      L = new Emitter({
        onWillAddFirstListener() {
          w || (w = _(T => L.fire(T)), d && d.add(w));
        },
        onDidAddFirstListener() {
          g && (f ? setTimeout(y) : y());
        },
        onDidRemoveLastListener() {
          w && w.dispose(), w = null;
        }
      });
    return d && d.add(L), L.event;
  }
  e.buffer = D;
  function R(_, f) {
    return (d, g, w) => {
      const y = f(new B());
      return _(function (L) {
        const T = y.evaluate(L);
        T !== E && d.call(g, T);
      }, void 0, w);
    };
  }
  e.chain = R;
  const E = Symbol("HaltChainable");
  class B {
    constructor() {
      this.steps = [];
    }
    map(f) {
      return this.steps.push(f), this;
    }
    forEach(f) {
      return this.steps.push(v => (f(v), v)), this;
    }
    filter(f) {
      return this.steps.push(v => f(v) ? v : E), this;
    }
    reduce(f, v) {
      let d = v;
      return this.steps.push(g => (d = f(d, g), d)), this;
    }
    latch(f = (v, d) => v === d) {
      let v = !0,
        d;
      return this.steps.push(g => {
        const w = v || !f(g, d);
        return v = !1, d = g, w ? g : E;
      }), this;
    }
    evaluate(f) {
      for (const v of this.steps) if (f = v(f), f === E) break;
      return f;
    }
  }
  function m(_, f, v = d => d) {
    const d = (...L) => y.fire(v(...L)),
      g = () => _.on(f, d),
      w = () => _.removeListener(f, d),
      y = new Emitter({
        onWillAddFirstListener: g,
        onDidRemoveLastListener: w
      });
    return y.event;
  }
  e.fromNodeEventEmitter = m;
  function b(_) {
    let f;
    const v = () => {
        f = _.subscribe(w => g.fire(w));
      },
      d = () => {
        f?.unsubscribe(), f = void 0;
      },
      g = new Emitter({
        onWillAddFirstListener: v,
        onDidRemoveLastListener: d
      });
    return g.event;
  }
  e.fromRxJS = b;
  function C(_, f, v = d => d) {
    const d = (...L) => y.fire(v(...L)),
      g = () => _.addEventListener(f, d),
      w = () => _.removeEventListener(f, d),
      y = new Emitter({
        onWillAddFirstListener: g,
        onDidRemoveLastListener: w
      });
    return y.event;
  }
  e.fromDOMEventEmitter = C;
  function x(_, f) {
    return new Promise(v => r(_)(v, null, f));
  }
  e.toPromise = x;
  function N(_) {
    const f = new Emitter();
    return _.then(v => {
      f.fire(v);
    }, () => {
      f.fire(void 0);
    }).finally(() => {
      f.dispose();
    }), f.event;
  }
  e.fromPromise = N;
  function W(_, f) {
    return _(v => f.fire(v));
  }
  e.forward = W;
  function n1(_, f, v) {
    return f(v), _(d => f(d));
  }
  e.runAndSubscribe = n1;
  class o1 {
    constructor(f, v) {
      this._observable = f, this._counter = 0, this._hasChanged = !1;
      const d = {
        onWillAddFirstListener: () => {
          f.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          f.removeObserver(this);
        }
      };
      v || t(d), this.emitter = new Emitter(d), v && v.add(this.emitter);
    }
    beginUpdate(f) {
      this._counter++;
    }
    handlePossibleChange(f) {}
    handleChange(f, v) {
      this._hasChanged = !0;
    }
    endUpdate(f) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function a1(_, f) {
    return new o1(_, f).emitter.event;
  }
  e.fromObservable = a1;
  function l1(_) {
    return (f, v, d) => {
      let g = 0,
        w = !1;
      const y = {
        beginUpdate() {
          g++;
        },
        endUpdate() {
          g--, g === 0 && (_.reportChanges(), w && (w = !1, f.call(v)));
        },
        handlePossibleChange() {},
        handleChange() {
          w = !0;
        }
      };
      _.addObserver(y), _.reportChanges();
      const L = {
        dispose() {
          _.removeObserver(y);
        }
      };
      return d instanceof DisposableStore ? d.add(L) : Array.isArray(d) && d.push(L), L;
    };
  }
  e.fromObservableLight = l1;
})(Event || (Event = {}));
var _EventProfiling = class J {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${J._idPool++}`, J.all.add(this);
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
    constructor(e, t, s = nextLeakageMonitorName()) {
      this._errorHandler = e, this.threshold = t, this.name = s, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const s = this.threshold;
      if (s <= 0 || t < s) return;
      this._stacks || (this._stacks = new Map());
      const r = e.value,
        i = this._stacks.get(r) || 0;
      if (this._stacks.set(r, i + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = s * .5;
        const [n, a] = this.getMostFrequentStack(),
          o = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${a}):`;
        console.warn(o), console.warn(n);
        const l = a / t > .3 ? "dominated" : "popular",
          h = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          u = new ListenerLeakError(l, o, n, t, h);
        this._errorHandler(u), reportLifecycleMisuse(u, "emitter_listener_leak");
      }
      return () => {
        const n = this._stacks.get(r) || 0;
        n <= 1 ? this._stacks.delete(r) : this._stacks.set(r, n - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [s, r] of this._stacks) (!e || t < r) && (e = [s, r], t = r);
      return e;
    }
  },
  Stacktrace = class r1 {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new r1(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  ListenerLeakError = class extends Error {
    constructor(e, t, s, r, i) {
      super(i ? `[${i}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = r, this.details = t, this.stack = s;
    }
  },
  ListenerRefusalError = class extends ListenerLeakError {
    constructor(e, t, s, r, i) {
      super(e, t, s, r, i), this.name = "ListenerRefusalError";
    }
  },
  UniqueContainer = class {
    constructor(e) {
      this.value = e;
    }
  },
  compactionThreshold = 2,
  forEachListener = (e, t) => {
    if (e instanceof UniqueContainer) t(e);else for (let s = 0; s < e.length; s++) {
      const r = e[s];
      r && t(r);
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
      return this._event ??= (e, t, s) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const o = this._getLeakageMonitor();
          if (o) {
            const l = `[${o.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${o.threshold})`;
            console.warn(l);
            const h = o.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              u = h[1] / this._size > .3 ? "dominated" : "popular",
              c = new ListenerRefusalError(u, `${l}. HINT: Stack shows most frequent listener (${h[1]}-times)`, h[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || onUnexpectedError)(c), reportLifecycleMisuse(c, "emitter_listener_refusal"), Disposable.None;
          }
        }
        if (this._disposed) {
          const o = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return reportLifecycleMisuse(o, "emitter_use_after_dispose"), Disposable.None;
        }
        t && (e = e.bind(t));
        const r = new UniqueContainer(e);
        let i, n;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const o = this._getLeakageMonitor();
          o && (r.stack = Stacktrace.create(), i = o.check(r.stack, this._size + 1));
        }
        _enableDisposeWithListenerWarning && (r.stack = n ?? Stacktrace.create()), this._listeners ? this._listeners instanceof UniqueContainer ? (this._deliveryQueue ??= new EventDeliveryQueuePrivate(), this._listeners = [this._listeners, r]) : this._listeners.push(r) : (this._options?.onWillAddFirstListener?.(this), this._listeners = r, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const a = toDisposable(() => {
          i?.(), this._removeListener(r);
        });
        return s instanceof DisposableStore ? s.add(a) : Array.isArray(s) && s.push(a), a;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        s = t.indexOf(e);
      if (s === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[s] = void 0;
      const r = this._deliveryQueue.current === this;
      if (this._size * compactionThreshold <= t.length) {
        let i = 0;
        for (let n = 0; n < t.length; n++) t[n] ? t[i++] = t[n] : r && i < this._deliveryQueue.end && (this._deliveryQueue.end--, i < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = i;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const s = this._options?.onListenerError || onUnexpectedError;
      if (!s) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (r) {
        s(r);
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
    enqueue(e, t, s) {
      this.i = 0, this.end = s, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  shortcutEvent = Object.freeze(function (e, t) {
    const s = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(s);
      }
    };
  }),
  CancellationToken;
(e => {
  function t(s) {
    return s === e.None || s === e.Cancelled || s instanceof MutableToken ? !0 : !s || typeof s != "object" ? !1 : typeof s.isCancellationRequested == "boolean" && typeof s.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Event.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: shortcutEvent
  });
})(CancellationToken || (CancellationToken = {}));
var MutableToken = class {
  constructor() {
    this._isCancelled = !1, this._emitter = null;
  }
  cancel() {
    this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
  }
  get isCancellationRequested() {
    return this._isCancelled;
  }
  get onCancellationRequested() {
    return this._isCancelled ? shortcutEvent : (this._emitter || (this._emitter = new Emitter()), this._emitter.event);
  }
  dispose() {
    this._emitter && (this._emitter.dispose(), this._emitter = null);
  }
};
function identity(e) {
  return e;
}
var LRUCachedFunction = class {
    constructor(e, t) {
      this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = identity) : (this._fn = t, this._computeKey = e.getCacheKey);
    }
    get(e) {
      const t = this._computeKey(e);
      return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
    }
  },
  Lazy = class {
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
  };
function compare(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function compareSubstring(e, t, s = 0, r = e.length, i = 0, n = t.length) {
  for (; s < r && i < n; s++, i++) {
    const l = e.charCodeAt(s),
      h = t.charCodeAt(i);
    if (l < h) return -1;
    if (l > h) return 1;
  }
  const a = r - s,
    o = n - i;
  return a < o ? -1 : a > o ? 1 : 0;
}
function compareIgnoreCase(e, t) {
  return compareSubstringIgnoreCase(e, t, 0, e.length, 0, t.length);
}