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
function assertFn(e) {
  if (!e()) {
    debugger;
    e(), onUnexpectedError(new BugIndicatingError("Assertion Failed"));
  }
}
function isString(e) {
  return typeof e == "string";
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
var Iterable;
(e => {
  function t(p) {
    return p && typeof p == "object" && typeof p[Symbol.iterator] == "function";
  }
  e.is = t;
  const n = Object.freeze([]);
  function i() {
    return n;
  }
  e.empty = i;
  function* s(p) {
    yield p;
  }
  e.single = s;
  function r(p) {
    return t(p) ? p : s(p);
  }
  e.wrap = r;
  function o(p) {
    return p || n;
  }
  e.from = o;
  function* a(p) {
    for (let E = p.length - 1; E >= 0; E--) yield p[E];
  }
  e.reverse = a;
  function l(p) {
    return !p || p[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = l;
  function u(p) {
    return p[Symbol.iterator]().next().value;
  }
  e.first = u;
  function d(p, E) {
    let L = 0;
    for (const U of p) if (E(U, L++)) return !0;
    return !1;
  }
  e.some = d;
  function c(p, E) {
    for (const L of p) if (E(L)) return L;
  }
  e.find = c;
  function* g(p, E) {
    for (const L of p) E(L) && (yield L);
  }
  e.filter = g;
  function* w(p, E) {
    let L = 0;
    for (const U of p) yield E(U, L++);
  }
  e.map = w;
  function* T(p, E) {
    let L = 0;
    for (const U of p) yield* E(U, L++);
  }
  e.flatMap = T;
  function* O(...p) {
    for (const E of p) isIterable(E) ? yield* E : yield E;
  }
  e.concat = O;
  function R(p, E, L) {
    let U = L;
    for (const z of p) U = E(U, z);
    return U;
  }
  e.reduce = R;
  function M(p) {
    let E = 0;
    for (const L of p) E++;
    return E;
  }
  e.length = M;
  function* P(p, E, L = p.length) {
    for (E < -p.length && (E = 0), E < 0 && (E += p.length), L < 0 ? L += p.length : L > p.length && (L = p.length); E < L; E++) yield p[E];
  }
  e.slice = P;
  function A(p, E = Number.POSITIVE_INFINITY) {
    const L = [];
    if (E === 0) return [L, p];
    const U = p[Symbol.iterator]();
    for (let z = 0; z < E; z++) {
      const C = U.next();
      if (C.done) return [L, e.empty()];
      L.push(C.value);
    }
    return [L, {
      [Symbol.iterator]() {
        return U;
      }
    }];
  }
  e.consume = A;
  async function ee(p) {
    const E = [];
    for await (const L of p) E.push(L);
    return Promise.resolve(E);
  }
  e.asyncToArray = ee;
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
  _DisposableTracker = class fe {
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
        idx: fe.idx++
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
      const s = t.parent ? this.getRootParent(this.getDisposableData(t.parent), n) : t;
      return n.set(t, s), s;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, i]) => i.source !== null && !this.getRootParent(i, t).isSingleton).flatMap(([i]) => i);
    }
    computeLeakingDisposables(t = 10, n) {
      let i;
      if (n) i = n;else {
        const l = new Map(),
          u = [...this.livingDisposables.values()].filter(c => c.source !== null && !this.getRootParent(c, l).isSingleton);
        if (u.length === 0) return;
        const d = new Set(u.map(c => c.value));
        if (i = u.filter(c => !(c.parent && d.has(c.parent))), i.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!i) return;
      function s(l) {
        function u(c, g) {
          for (; c.length > 0 && g.some(w => typeof w == "string" ? w === c[0] : c[0].match(w));) c.shift();
        }
        const d = l.source.split(`
`).map(c => c.trim().replace("at ", "")).filter(c => c !== "");
        return u(d, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), d.reverse();
      }
      const r = new SetMap();
      for (const l of i) {
        const u = s(l);
        for (let d = 0; d <= u.length; d++) r.add(u.slice(0, d).join(`
`), l);
      }
      i.sort(compareBy(l => l.idx, numberComparator));
      let o = "",
        a = 0;
      for (const l of i.slice(0, t)) {
        a++;
        const u = s(l),
          d = [];
        for (let c = 0; c < u.length; c++) {
          let g = u[c];
          g = `(shared with ${r.get(u.slice(0, c + 1).join(`
`)).size}/${i.length} leaks) at ${g}`;
          const T = r.get(u.slice(0, c).join(`
`)),
            O = groupBy([...T].map(R => s(R)[c]), R => R);
          delete O[u[c]];
          for (const [R, M] of Object.entries(O)) d.unshift(`    - stacktraces of ${M.length} other leaks continue with ${R}`);
          d.unshift(g);
        }
        o += `


==================== Leaking disposable ${a}/${i.length}: ${l.value.constructor.name} ====================
${d.join(`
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
var _DisposableStore = class ie {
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
      ie.DISABLE_DISPOSED_WARNING || console.warn(n.stack), reportPostDisposeWrite(n);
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
      ie.DISABLE_DISPOSED_WARNING || console.warn(n.stack), reportLifecycleMisuse(n, "disposable_use_after_dispose");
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
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          DisposableStore.DISABLE_DISPOSED_WARNING || console.warn(t.stack), reportPostDisposeWrite(t), e.dispose();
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
  _Node = class se {
    constructor(t) {
      this.element = t, this.next = se.Undefined, this.prev = se.Undefined;
    }
  };
_Node.Undefined = new _Node(void 0);
var hasPerformanceNow = globalThis.performance && typeof globalThis.performance.now == "function",
  StopWatch = class _e {
    static create(t) {
      return new _e(t);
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
  function t(m) {
    if (_enableSnapshotPotentialLeakWarning) {
      const {
          onDidAddListener: h
        } = m,
        _ = Stacktrace.create();
      let f = 0;
      m.onDidAddListener = () => {
        ++f === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), _.print()), h?.();
      };
    }
  }
  function n(m, h) {
    return w(m, () => {}, 0, void 0, !0, void 0, h);
  }
  e.defer = n;
  function i(m) {
    return (h, _ = null, f) => {
      let b = !1,
        v;
      return v = m(y => {
        if (!b) return v ? v.dispose() : b = !0, h.call(_, y);
      }, null, f), b && v.dispose(), v;
    };
  }
  e.once = i;
  function s(m, h) {
    return e.once(e.filter(m, h));
  }
  e.onceIf = s;
  function r(m, h, _) {
    return c((f, b = null, v) => m(y => f.call(b, h(y)), null, v), _);
  }
  e.map = r;
  function o(m, h, _) {
    return c((f, b = null, v) => m(y => {
      h(y), f.call(b, y);
    }, null, v), _);
  }
  e.forEach = o;
  function a(m, h, _) {
    return c((f, b = null, v) => m(y => h(y) && f.call(b, y), null, v), _);
  }
  e.filter = a;
  function l(m) {
    return m;
  }
  e.signal = l;
  function u(...m) {
    return (h, _ = null, f) => {
      const b = combinedDisposable(...m.map(v => v(y => h.call(_, y))));
      return g(b, f);
    };
  }
  e.any = u;
  function d(m, h, _, f) {
    let b = _;
    return r(m, v => (b = h(b, v), b), f);
  }
  e.reduce = d;
  function c(m, h) {
    let _;
    const f = {
      onWillAddFirstListener() {
        _ = m(b.fire, b);
      },
      onDidRemoveLastListener() {
        _?.dispose();
      }
    };
    h || t(f);
    const b = new Emitter(f);
    return h?.add(b), b.event;
  }
  function g(m, h) {
    return h instanceof Array ? h.push(m) : h && h.add(m), m;
  }
  function w(m, h, _ = 100, f = !1, b = !1, v, y) {
    let S,
      N,
      W,
      Q = 0,
      G;
    const ce = {
      leakWarningThreshold: v,
      onWillAddFirstListener() {
        S = m(ye => {
          Q++, N = h(N, ye), f && !W && (Y.fire(N), N = void 0), G ??= () => {
            const Le = N;
            N = void 0, W = void 0, (!f || Q > 1) && Y.fire(Le), Q = 0;
          }, typeof _ == "number" ? (clearTimeout(W), W = setTimeout(G, _)) : W === void 0 && (W = 0, queueMicrotask(G));
        });
      },
      onWillRemoveListener() {
        b && Q > 0 && G?.();
      },
      onDidRemoveLastListener() {
        G = void 0, S.dispose();
      }
    };
    y || t(ce);
    const Y = new Emitter(ce);
    return y?.add(Y), Y.event;
  }
  e.debounce = w;
  function T(m, h = 0, _) {
    return e.debounce(m, (f, b) => f ? (f.push(b), f) : [b], h, void 0, !0, void 0, _);
  }
  e.accumulate = T;
  function O(m, h = (f, b) => f === b, _) {
    let f = !0,
      b;
    return a(m, v => {
      const y = f || !h(v, b);
      return f = !1, b = v, y;
    }, _);
  }
  e.latch = O;
  function R(m, h, _) {
    return [e.filter(m, h, _), e.filter(m, f => !h(f), _)];
  }
  e.split = R;
  function M(m, h = !1, _ = [], f) {
    let b = _.slice(),
      v = m(N => {
        b ? b.push(N) : S.fire(N);
      });
    f && f.add(v);
    const y = () => {
        b?.forEach(N => S.fire(N)), b = null;
      },
      S = new Emitter({
        onWillAddFirstListener() {
          v || (v = m(N => S.fire(N)), f && f.add(v));
        },
        onDidAddFirstListener() {
          b && (h ? setTimeout(y) : y());
        },
        onDidRemoveLastListener() {
          v && v.dispose(), v = null;
        }
      });
    return f && f.add(S), S.event;
  }
  e.buffer = M;
  function P(m, h) {
    return (f, b, v) => {
      const y = h(new ee());
      return m(function (S) {
        const N = y.evaluate(S);
        N !== A && f.call(b, N);
      }, void 0, v);
    };
  }
  e.chain = P;
  const A = Symbol("HaltChainable");
  class ee {
    constructor() {
      this.steps = [];
    }
    map(h) {
      return this.steps.push(h), this;
    }
    forEach(h) {
      return this.steps.push(_ => (h(_), _)), this;
    }
    filter(h) {
      return this.steps.push(_ => h(_) ? _ : A), this;
    }
    reduce(h, _) {
      let f = _;
      return this.steps.push(b => (f = h(f, b), f)), this;
    }
    latch(h = (_, f) => _ === f) {
      let _ = !0,
        f;
      return this.steps.push(b => {
        const v = _ || !h(b, f);
        return _ = !1, f = b, v ? b : A;
      }), this;
    }
    evaluate(h) {
      for (const _ of this.steps) if (h = _(h), h === A) break;
      return h;
    }
  }
  function p(m, h, _ = f => f) {
    const f = (...S) => y.fire(_(...S)),
      b = () => m.on(h, f),
      v = () => m.removeListener(h, f),
      y = new Emitter({
        onWillAddFirstListener: b,
        onDidRemoveLastListener: v
      });
    return y.event;
  }
  e.fromNodeEventEmitter = p;
  function E(m) {
    let h;
    const _ = () => {
        h = m.subscribe(v => b.fire(v));
      },
      f = () => {
        h?.unsubscribe(), h = void 0;
      },
      b = new Emitter({
        onWillAddFirstListener: _,
        onDidRemoveLastListener: f
      });
    return b.event;
  }
  e.fromRxJS = E;
  function L(m, h, _ = f => f) {
    const f = (...S) => y.fire(_(...S)),
      b = () => m.addEventListener(h, f),
      v = () => m.removeEventListener(h, f),
      y = new Emitter({
        onWillAddFirstListener: b,
        onDidRemoveLastListener: v
      });
    return y.event;
  }
  e.fromDOMEventEmitter = L;
  function U(m, h) {
    return new Promise(_ => i(m)(_, null, h));
  }
  e.toPromise = U;
  function z(m) {
    const h = new Emitter();
    return m.then(_ => {
      h.fire(_);
    }, () => {
      h.fire(void 0);
    }).finally(() => {
      h.dispose();
    }), h.event;
  }
  e.fromPromise = z;
  function C(m, h) {
    return m(_ => h.fire(_));
  }
  e.forward = C;
  function pe(m, h, _) {
    return h(_), m(f => h(f));
  }
  e.runAndSubscribe = pe;
  class ve {
    constructor(h, _) {
      this._observable = h, this._counter = 0, this._hasChanged = !1;
      const f = {
        onWillAddFirstListener: () => {
          h.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          h.removeObserver(this);
        }
      };
      _ || t(f), this.emitter = new Emitter(f), _ && _.add(this.emitter);
    }
    beginUpdate(h) {
      this._counter++;
    }
    handlePossibleChange(h) {}
    handleChange(h, _) {
      this._hasChanged = !0;
    }
    endUpdate(h) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function Ee(m, h) {
    return new ve(m, h).emitter.event;
  }
  e.fromObservable = Ee;
  function we(m) {
    return (h, _, f) => {
      let b = 0,
        v = !1;
      const y = {
        beginUpdate() {
          b++;
        },
        endUpdate() {
          b--, b === 0 && (m.reportChanges(), v && (v = !1, h.call(_)));
        },
        handlePossibleChange() {},
        handleChange() {
          v = !0;
        }
      };
      m.addObserver(y), m.reportChanges();
      const S = {
        dispose() {
          m.removeObserver(y);
        }
      };
      return f instanceof DisposableStore ? f.add(S) : Array.isArray(f) && f.push(S), S;
    };
  }
  e.fromObservableLight = we;
})(Event || (Event = {}));
var _EventProfiling = class re {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${re._idPool++}`, re.all.add(this);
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
    constructor(e, t, n = nextLeakageMonitorName()) {
      this._errorHandler = e, this.threshold = t, this.name = n, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const n = this.threshold;
      if (n <= 0 || t < n) return;
      this._stacks || (this._stacks = new Map());
      const i = e.value,
        s = this._stacks.get(i) || 0;
      if (this._stacks.set(i, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = n * .5;
        const [r, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(r);
        const l = o / t > .3 ? "dominated" : "popular",
          u = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          d = new ListenerLeakError(l, a, r, t, u);
        this._errorHandler(d), reportLifecycleMisuse(d, "emitter_listener_leak");
      }
      return () => {
        const r = this._stacks.get(i) || 0;
        r <= 1 ? this._stacks.delete(i) : this._stacks.set(i, r - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [n, i] of this._stacks) (!e || t < i) && (e = [n, i], t = i);
      return e;
    }
  },
  Stacktrace = class me {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new me(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  ListenerLeakError = class extends Error {
    constructor(e, t, n, i, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = i, this.details = t, this.stack = n;
    }
  },
  ListenerRefusalError = class extends ListenerLeakError {
    constructor(e, t, n, i, s) {
      super(e, t, n, i, s), this.name = "ListenerRefusalError";
    }
  },
  UniqueContainer = class {
    constructor(e) {
      this.value = e;
    }
  },
  compactionThreshold = 2,
  forEachListener = (e, t) => {
    if (e instanceof UniqueContainer) t(e);else for (let n = 0; n < e.length; n++) {
      const i = e[n];
      i && t(i);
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
      return this._event ??= (e, t, n) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const a = this._getLeakageMonitor();
          if (a) {
            const l = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(l);
            const u = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              d = u[1] / this._size > .3 ? "dominated" : "popular",
              c = new ListenerRefusalError(d, `${l}. HINT: Stack shows most frequent listener (${u[1]}-times)`, u[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || onUnexpectedError)(c), reportLifecycleMisuse(c, "emitter_listener_refusal"), Disposable.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return reportLifecycleMisuse(a, "emitter_use_after_dispose"), Disposable.None;
        }
        t && (e = e.bind(t));
        const i = new UniqueContainer(e);
        let s, r;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (i.stack = Stacktrace.create(), s = a.check(i.stack, this._size + 1));
        }
        _enableDisposeWithListenerWarning && (i.stack = r ?? Stacktrace.create()), this._listeners ? this._listeners instanceof UniqueContainer ? (this._deliveryQueue ??= new EventDeliveryQueuePrivate(), this._listeners = [this._listeners, i]) : this._listeners.push(i) : (this._options?.onWillAddFirstListener?.(this), this._listeners = i, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = toDisposable(() => {
          s?.(), this._removeListener(i);
        });
        return n instanceof DisposableStore ? n.add(o) : Array.isArray(n) && n.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        n = t.indexOf(e);
      if (n === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[n] = void 0;
      const i = this._deliveryQueue.current === this;
      if (this._size * compactionThreshold <= t.length) {
        let s = 0;
        for (let r = 0; r < t.length; r++) t[r] ? t[s++] = t[r] : i && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = s;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const n = this._options?.onListenerError || onUnexpectedError;
      if (!n) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (i) {
        n(i);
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
    enqueue(e, t, n) {
      this.i = 0, this.end = n, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  shortcutEvent = Object.freeze(function (e, t) {
    const n = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(n);
      }
    };
  }),
  CancellationToken;
(e => {
  function t(n) {
    return n === e.None || n === e.Cancelled || n instanceof MutableToken ? !0 : !n || typeof n != "object" ? !1 : typeof n.isCancellationRequested == "boolean" && typeof n.onCancellationRequested == "function";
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