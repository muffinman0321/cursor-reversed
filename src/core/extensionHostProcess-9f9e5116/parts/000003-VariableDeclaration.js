var Ua = gB,
  kB = class {
    constructor(e, n) {
      this[_B] = "ResourceSet", !e || typeof e == "function" ? this._map = new Ua(e) : (this._map = new Ua(n), e.forEach(this.add, this));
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
    forEach(e, n) {
      this._map.forEach((a, r) => e.call(n, r, r, this));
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
    [(_B = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  dve = class {
    constructor() {
      this[TB] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
    get(e, n = 0) {
      const a = this._map.get(e);
      if (a) return n !== 0 && this.touch(a, n), a.value;
    }
    set(e, n, a = 0) {
      let r = this._map.get(e);
      if (r) r.value = n, a !== 0 && this.touch(r, a);else {
        switch (r = {
          key: e,
          value: n,
          next: void 0,
          previous: void 0
        }, a) {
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
      const n = this._map.get(e);
      if (n) return this._map.delete(e), this.removeItem(n), this._size--, n.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      const e = this._head;
      return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
    }
    forEach(e, n) {
      const a = this._state;
      let r = this._head;
      for (; r;) {
        if (n ? e.bind(n)(r.value, r.key, this) : e(r.value, r.key, this), this._state !== a) throw new Error("LinkedMap got modified during iteration.");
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
    *iterateLinked(e, n, a) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!n) return;
        const r = a(n);
        n = n.next, yield r;
      }
    }
    [(TB = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let n = this._head,
        a = this.size;
      for (; n && a > e;) this._map.delete(n.key), n = n.next, a--;
      this._head = n, this._size = a, n && (n.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let n = this._tail,
        a = this.size;
      for (; n && a > e;) this._map.delete(n.key), n = n.previous, a--;
      this._tail = n, this._size = a, n && (n.next = void 0), this._state++;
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
        const n = e.next,
          a = e.previous;
        if (!n || !a) throw new Error("Invalid list");
        n.previous = a, a.next = n;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, n) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(n !== 1 && n !== 2)) {
        if (n === 1) {
          if (e === this._head) return;
          const a = e.next,
            r = e.previous;
          e === this._tail ? (r.next = void 0, this._tail = r) : (a.previous = r, r.next = a), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (n === 2) {
          if (e === this._tail) return;
          const a = e.next,
            r = e.previous;
          e === this._head ? (a.previous = void 0, this._head = a) : (a.previous = r, r.next = a), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      const e = [];
      return this.forEach((n, a) => {
        e.push([a, n]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (const [n, a] of e) this.set(n, a);
    }
  },
  uve = class extends dve {
    constructor(e, n = 1) {
      super(), this._limit = e, this._ratio = Math.min(Math.max(0, n), 1);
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
    get(e, n = 2) {
      return super.get(e, n);
    }
    peek(e) {
      return super.get(e, 0);
    }
    set(e, n) {
      return super.set(e, n, 2), this;
    }
    checkTrim() {
      this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
    }
  },
  Rp = class extends uve {
    constructor(e, n = 1) {
      super(e, n);
    }
    trim(e) {
      this.trimOld(e);
    }
    set(e, n) {
      return super.set(e, n), this.checkTrim(), this;
    }
  },
  pve = class {
    constructor(e) {
      if (this._m1 = new Map(), this._m2 = new Map(), e) for (const [n, a] of e) this.set(n, a);
    }
    clear() {
      this._m1.clear(), this._m2.clear();
    }
    set(e, n) {
      this._m1.set(e, n), this._m2.set(n, e);
    }
    get(e) {
      return this._m1.get(e);
    }
    getKey(e) {
      return this._m2.get(e);
    }
    delete(e) {
      const n = this._m1.get(e);
      return n === void 0 ? !1 : (this._m1.delete(e), this._m2.delete(n), !0);
    }
    forEach(e, n) {
      this._m1.forEach((a, r) => {
        e.call(n, a, r, this);
      });
    }
    keys() {
      return this._m1.keys();
    }
    values() {
      return this._m1.values();
    }
  },
  vB = class {
    constructor() {
      this.map = new Map();
    }
    add(e, n) {
      let a = this.map.get(e);
      a || (a = new Set(), this.map.set(e, a)), a.add(n);
    }
    delete(e, n) {
      const a = this.map.get(e);
      a && (a.delete(n), a.size === 0 && this.map.delete(e));
    }
    forEach(e, n) {
      const a = this.map.get(e);
      a && a.forEach(n);
    }
    get(e) {
      const n = this.map.get(e);
      return n || new Set();
    }
  };
T(), T(), T();
function mt(e, n) {
  if (!e) throw new Error(n ? `Assertion failed (${n})` : "Assertion Failed");
}
function GA(e, n = "Unreachable") {
  throw new Error(n);
}
function _ve(e, n = "unexpected state") {
  if (!e) throw typeof n == "string" ? new sB(`Assertion Failed: ${n}`) : n;
}
function Ke(e) {
  return typeof e == "string";
}
function Tve(e) {
  return Array.isArray(e) && e.every(n => Ke(n));
}
function Hn(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function gve(e) {
  const n = Object.getPrototypeOf(Uint8Array);
  return typeof e == "object" && e instanceof n;
}
function Ht(e) {
  return typeof e == "number" && !isNaN(e);
}
function kve(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function hB(e) {
  return e === !0 || e === !1;
}
function Sp(e) {
  return typeof e > "u";
}
function Ol(e) {
  return !pa(e);
}
function pa(e) {
  return Sp(e) || e === null;
}
function fB(e, n) {
  if (!e) throw new Error(n ? `Unexpected type, expected '${n}'` : "Unexpected type");
}
function Oc(e) {
  return _ve(e != null, "Argument is `undefined` or `null`."), e;
}
var vve = Object.prototype.hasOwnProperty;
function EB(e) {
  if (!Hn(e)) return !1;
  for (const n in e) if (vve.call(e, n)) return !1;
  return !0;
}
function RB(e) {
  return typeof e == "function";
}
function hve(e, n) {
  if (Ke(n)) {
    if (typeof e !== n) throw new Error(`argument does not match constraint: typeof ${n}`);
  } else if (RB(n)) {
    try {
      if (e instanceof n) return;
    } catch {}
    if (!pa(e) && e.constructor === n || n.length === 1 && n.call(void 0, e) === !0) return;
    throw new Error("argument does not match one of these constraints: arg instanceof constraint, arg.constructor === constraint, nor constraint(arg) === true");
  }
}
var Yr;
(e => {
  function n(N) {
    return N && typeof N == "object" && typeof N[Symbol.iterator] == "function";
  }
  e.is = n;
  const a = Object.freeze([]);
  function r() {
    return a;
  }
  e.empty = r;
  function* s(N) {
    yield N;
  }
  e.single = s;
  function o(N) {
    return n(N) ? N : s(N);
  }
  e.wrap = o;
  function i(N) {
    return N || a;
  }
  e.from = i;
  function* l(N) {
    for (let U = N.length - 1; U >= 0; U--) yield N[U];
  }
  e.reverse = l;
  function m(N) {
    return !N || N[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = m;
  function d(N) {
    return N[Symbol.iterator]().next().value;
  }
  e.first = d;
  function u(N, U) {
    let B = 0;
    for (const q of N) if (U(q, B++)) return !0;
    return !1;
  }
  e.some = u;
  function p(N, U) {
    for (const B of N) if (U(B)) return B;
  }
  e.find = p;
  function* _(N, U) {
    for (const B of N) U(B) && (yield B);
  }
  e.filter = _;
  function* g(N, U) {
    let B = 0;
    for (const q of N) yield U(q, B++);
  }
  e.map = g;
  function* v(N, U) {
    let B = 0;
    for (const q of N) yield* U(q, B++);
  }
  e.flatMap = v;
  function* R(...N) {
    for (const U of N) kve(U) ? yield* U : yield U;
  }
  e.concat = R;
  function E(N, U, B) {
    let q = B;
    for (const H of N) q = U(q, H);
    return q;
  }
  e.reduce = E;
  function S(N) {
    let U = 0;
    for (const B of N) U++;
    return U;
  }
  e.length = S;
  function* C(N, U, B = N.length) {
    for (U < -N.length && (U = 0), U < 0 && (U += N.length), B < 0 ? B += N.length : B > N.length && (B = N.length); U < B; U++) yield N[U];
  }
  e.slice = C;
  function I(N, U = Number.POSITIVE_INFINITY) {
    const B = [];
    if (U === 0) return [B, N];
    const q = N[Symbol.iterator]();
    for (let H = 0; H < U; H++) {
      const W = q.next();
      if (W.done) return [B, e.empty()];
      B.push(W.value);
    }
    return [B, {
      [Symbol.iterator]() {
        return q;
      }
    }];
  }
  e.consume = I;
  async function M(N) {
    const U = [];
    for await (const B of N) U.push(B);
    return Promise.resolve(U);
  }
  e.asyncToArray = M;
})(Yr || (Yr = {}));
var SB = void 0,
  xA = new Set(),
  fve = 50;
function Pc(e, n) {
  if (hi?.onLifecycleMisuse?.(e, n), !SB) return;
  const a = `${n}\0${e.stack ?? ""}`;
  xA.has(a) || xA.size >= fve || (xA.add(a), SB(e, n));
}
function BA(e) {
  Pc(e, "disposable_post_dispose_set");
}
var Eve = !1,
  hi = null,
  Rve = class Zpe {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(n) {
      let a = this.livingDisposables.get(n);
      return a || (a = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: n,
        idx: Zpe.idx++
      }, this.livingDisposables.set(n, a)), a;
    }
    trackDisposable(n) {
      const a = this.getDisposableData(n);
      a.source || (a.source = new Error().stack);
    }
    setParent(n, a) {
      const r = this.getDisposableData(n);
      r.parent = a;
    }
    markAsDisposed(n) {
      this.livingDisposables.delete(n);
    }
    markAsSingleton(n) {
      this.getDisposableData(n).isSingleton = !0;
    }
    getRootParent(n, a) {
      const r = a.get(n);
      if (r) return r;
      const s = n.parent ? this.getRootParent(this.getDisposableData(n.parent), a) : n;
      return a.set(n, s), s;
    }
    getTrackedDisposables() {
      const n = new Map();
      return [...this.livingDisposables.entries()].filter(([, r]) => r.source !== null && !this.getRootParent(r, n).isSingleton).flatMap(([r]) => r);
    }
    computeLeakingDisposables(n = 10, a) {
      let r;
      if (a) r = a;else {
        const m = new Map(),
          d = [...this.livingDisposables.values()].filter(p => p.source !== null && !this.getRootParent(p, m).isSingleton);
        if (d.length === 0) return;
        const u = new Set(d.map(p => p.value));
        if (r = d.filter(p => !(p.parent && u.has(p.parent))), r.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!r) return;
      function s(m) {
        function d(p, _) {
          for (; p.length > 0 && _.some(g => typeof g == "string" ? g === p[0] : p[0].match(g));) p.shift();
        }
        const u = m.source.split(`
`).map(p => p.trim().replace("at ", "")).filter(p => p !== "");
        return d(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
      }
      const o = new vB();
      for (const m of r) {
        const d = s(m);
        for (let u = 0; u <= d.length; u++) o.add(d.slice(0, u).join(`
`), m);
      }
      r.sort(ove(m => m.idx, ive));
      let i = "",
        l = 0;
      for (const m of r.slice(0, n)) {
        l++;
        const d = s(m),
          u = [];
        for (let p = 0; p < d.length; p++) {
          let _ = d[p];
          _ = `(shared with ${o.get(d.slice(0, p + 1).join(`
`)).size}/${r.length} leaks) at ${_}`;
          const v = o.get(d.slice(0, p).join(`
`)),
            R = OA([...v].map(E => s(E)[p]), E => E);
          delete R[d[p]];
          for (const [E, S] of Object.entries(R)) u.unshift(`    - stacktraces of ${S.length} other leaks continue with ${E}`);
          u.unshift(_);
        }
        i += `


==================== Leaking disposable ${l}/${r.length}: ${m.value.constructor.name} ====================
${u.join(`
`)}
============================================================

`;
      }
      return r.length > n && (i += `


... and ${r.length - n} more leaking disposables

`), {
        leaks: r,
        details: i
      };
    }
  };
Rve.idx = 0;
function Sve(e) {
  hi = e;
}
if (Eve) {
  const e = "__is_disposable_tracked__";
  Sve(new class {
    trackDisposable(n) {
      const a = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        n[e] || console.log(a);
      }, 3e3);
    }
    setParent(n, a) {
      if (n && n !== pe.None) try {
        n[e] = !0;
      } catch {}
    }
    markAsDisposed(n) {
      if (n && n !== pe.None) try {
        n[e] = !0;
      } catch {}
    }
    markAsSingleton(n) {}
  }());
}
function bc(e) {
  return hi?.trackDisposable(e), e;
}
function Pl(e) {
  hi?.markAsDisposed(e);
}
function bl(e, n) {
  hi?.setParent(e, n);
}
function yve(e, n) {
  if (hi) for (const a of e) hi.setParent(a, n);
}
function yB(e) {
  return hi?.markAsSingleton(e), e;
}
function FA(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function fi(e) {
  if (Yr.is(e)) {
    let n;
    for (const a of e) if (a) try {
      a.dispose();
    } catch (r) {
      (n ??= []).push(r);
    }
    if (n !== void 0) throw n.length === 1 ? n[0] : new AggregateError(n, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function CB(...e) {
  fi(e);
}
function IB(...e) {
  const n = de(() => fi(e));
  return yve(e, n), n;
}
function de(e) {
  const n = bc({
    dispose: ph(() => {
      Pl(n), e();
    })
  });
  return n;
}
var AB = class p2 {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, bc(this);
  }
  dispose() {
    this._isDisposed || (Pl(this), this._isDisposed = !0, this.clear());
  }
  [Symbol.dispose]() {
    this.dispose();
  }
  get isDisposed() {
    return this._isDisposed;
  }
  has(n) {
    return this._toDispose.has(n);
  }
  get size() {
    return this._toDispose.size;
  }
  clear() {
    if (this._toDispose.size !== 0) try {
      fi(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(n) {
    if (!n) return n;
    if (n === this) throw new Error("Cannot register a disposable on itself!");
    if (bl(n, this), this._isDisposed) {
      const a = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      p2.DISABLE_DISPOSED_WARNING || console.warn(a.stack), BA(a);
    } else this._toDispose.add(n);
    return n;
  }
  delete(n) {
    if (n) {
      if (n === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(n), n.dispose();
    }
  }
  deleteAndLeak(n) {
    n && this._toDispose.has(n) && (this._toDispose.delete(n), bl(n, null));
  }
  transferOut(n) {
    if (this._isDisposed) {
      const a = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      p2.DISABLE_DISPOSED_WARNING || console.warn(a.stack), Pc(a, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(n), n;
  }
};
AB.DISABLE_DISPOSED_WARNING = !1;
var ke = AB,
  NB = class {
    constructor(e) {
      this._isDisposed = !1, this._value = e, bc(this), bl(e, this);
    }
    get value() {
      if (this._value === void 0) {
        const e = new Error(this._isDisposed ? "TransferableDisposable: the held value has been disposed" : "TransferableDisposable: the held value was already transferred out");
        throw ke.DISABLE_DISPOSED_WARNING || console.warn(e.stack), Pc(e, this._isDisposed ? "disposable_use_after_dispose" : "disposable_use_after_transfer"), e;
      }
      return this._value;
    }
    get rawValue() {
      return this._value;
    }
    transferOut() {
      const e = this.value;
      return this._value = void 0, bl(e, null), e;
    }
    dispose() {
      this._isDisposed || (this._isDisposed = !0, Pl(this), this._value?.dispose(), this._value = void 0);
    }
    [Symbol.dispose]() {
      this.dispose();
    }
  },
  pe = class {
    constructor() {
      this._store = new ke(), bc(this), bl(this._store, this);
    }
    dispose() {
      Pl(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
pe.None = Object.freeze({
  dispose() {}
});
var va = class {
    constructor() {
      this._isDisposed = !1, bc(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const n = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          ke.DISABLE_DISPOSED_WARNING || console.warn(n.stack), BA(n), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && bl(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, Pl(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && bl(e, null), e;
    }
  },
  Er = class {
    constructor(e = new Map()) {
      this._isDisposed = !1, this._store = e, bc(this);
    }
    dispose() {
      Pl(this), this._isDisposed = !0, this.clearAndDisposeAll();
    }
    clearAndDisposeAll() {
      if (this._store.size) try {
        fi(this._store.values());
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
    set(e, n, a = !1) {
      if (this._isDisposed) {
        const r = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
        console.warn(r.stack), BA(r);
        return;
      }
      a || this._store.get(e)?.dispose(), this._store.set(e, n);
    }
    deleteAndDispose(e) {
      this._store.get(e)?.dispose(), this._store.delete(e);
    }
    deleteAndLeak(e) {
      const n = this._store.get(e);
      return this._store.delete(e), n;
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
function qA(e, n) {
  return e.then(a => (n.isDisposed ? a.dispose() : n.add(a), a));
}
T();
var HA = class _2 {
  constructor(n) {
    this.element = n, this.next = _2.Undefined, this.prev = _2.Undefined;
  }
};
HA.Undefined = new HA(void 0);
var _a = HA,
  yp = class {
    constructor() {
      this._first = _a.Undefined, this._last = _a.Undefined, this._size = 0;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._first;
    }
    isEmpty() {
      return this._first === _a.Undefined;
    }
    clear() {
      let e = this._first;
      for (; e !== _a.Undefined;) {
        const n = e.next;
        e.prev = _a.Undefined, e.next = _a.Undefined, e = n;
      }
      this._first = _a.Undefined, this._last = _a.Undefined, this._size = 0;
    }
    unshift(e) {
      return this._insert(e, !1);
    }
    push(e) {
      return this._insert(e, !0);
    }
    _insert(e, n) {
      const a = new _a(e);
      if (this._first === _a.Undefined) this._first = a, this._last = a;else if (n) {
        const s = this._last;
        this._last = a, a.prev = s, s.next = a;
      } else {
        const s = this._first;
        this._first = a, a.next = s, s.prev = a;
      }
      this._size += 1;
      let r = !1;
      return () => {
        r || (r = !0, this._remove(a));
      };
    }
    shift() {
      if (this._first !== _a.Undefined) {
        const e = this._first.element;
        return this._remove(this._first), e;
      }
    }
    pop() {
      if (this._last !== _a.Undefined) {
        const e = this._last.element;
        return this._remove(this._last), e;
      }
    }
    remove(e) {
      this._remove(e);
    }
    _remove(e) {
      if (e.prev !== _a.Undefined && e.next !== _a.Undefined) {
        const n = e.prev;
        n.next = e.next, e.next.prev = n;
      } else e.prev === _a.Undefined && e.next === _a.Undefined ? (this._first = _a.Undefined, this._last = _a.Undefined) : e.next === _a.Undefined ? (this._last = this._last.prev, this._last.next = _a.Undefined) : e.prev === _a.Undefined && (this._first = this._first.next, this._first.prev = _a.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let e = this._first;
      for (; e !== _a.Undefined;) yield e.element, e = e.next;
    }
  };
T();
var Cve = globalThis.performance && typeof globalThis.performance.now == "function",
  Rr = class e_e {
    static create(n) {
      return new e_e(n);
    }
    constructor(n) {
      this._now = Cve && n === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  MB = !1,
  Ive = !1,
  De;
(e => {
  e.None = () => pe.None;
  function n(Y) {
    if (Ive) {
      const {
          onDidAddListener: j
        } = Y,
        ie = WA.create();
      let ce = 0;
      Y.onDidAddListener = () => {
        ++ce === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), ie.print()), j?.();
      };
    }
  }
  function a(Y, j) {
    return g(Y, () => {}, 0, void 0, !0, void 0, j);
  }
  e.defer = a;
  function r(Y) {
    return (j, ie = null, ce) => {
      let he = !1,
        Ce;
      return Ce = Y(O => {
        if (!he) return Ce ? Ce.dispose() : he = !0, j.call(ie, O);
      }, null, ce), he && Ce.dispose(), Ce;
    };
  }
  e.once = r;
  function s(Y, j) {
    return e.once(e.filter(Y, j));
  }
  e.onceIf = s;
  function o(Y, j, ie) {
    return p((ce, he = null, Ce) => Y(O => ce.call(he, j(O)), null, Ce), ie);
  }
  e.map = o;
  function i(Y, j, ie) {
    return p((ce, he = null, Ce) => Y(O => {
      j(O), ce.call(he, O);
    }, null, Ce), ie);
  }
  e.forEach = i;
  function l(Y, j, ie) {
    return p((ce, he = null, Ce) => Y(O => j(O) && ce.call(he, O), null, Ce), ie);
  }
  e.filter = l;
  function m(Y) {
    return Y;
  }
  e.signal = m;
  function d(...Y) {
    return (j, ie = null, ce) => {
      const he = IB(...Y.map(Ce => Ce(O => j.call(ie, O))));
      return _(he, ce);
    };
  }
  e.any = d;
  function u(Y, j, ie, ce) {
    let he = ie;
    return o(Y, Ce => (he = j(he, Ce), he), ce);
  }
  e.reduce = u;
  function p(Y, j) {
    let ie;
    const ce = {
      onWillAddFirstListener() {
        ie = Y(he.fire, he);
      },
      onDidRemoveLastListener() {
        ie?.dispose();
      }
    };
    j || n(ce);
    const he = new w(ce);
    return j?.add(he), he.event;
  }
  function _(Y, j) {
    return j instanceof Array ? j.push(Y) : j && j.add(Y), Y;
  }
  function g(Y, j, ie = 100, ce = !1, he = !1, Ce, O) {
    let G,
      x,
      X,
      Re = 0,
      V;
    const oe = {
      leakWarningThreshold: Ce,
      onWillAddFirstListener() {
        G = Y(Ue => {
          Re++, x = j(x, Ue), ce && !X && (Ee.fire(x), x = void 0), V ??= () => {
            const we = x;
            x = void 0, X = void 0, (!ce || Re > 1) && Ee.fire(we), Re = 0;
          }, typeof ie == "number" ? (clearTimeout(X), X = setTimeout(V, ie)) : X === void 0 && (X = 0, queueMicrotask(V));
        });
      },
      onWillRemoveListener() {
        he && Re > 0 && V?.();
      },
      onDidRemoveLastListener() {
        V = void 0, G.dispose();
      }
    };
    O || n(oe);
    const Ee = new w(oe);
    return O?.add(Ee), Ee.event;
  }
  e.debounce = g;
  function v(Y, j = 0, ie) {
    return e.debounce(Y, (ce, he) => ce ? (ce.push(he), ce) : [he], j, void 0, !0, void 0, ie);
  }
  e.accumulate = v;
  function R(Y, j = (ce, he) => ce === he, ie) {
    let ce = !0,
      he;
    return l(Y, Ce => {
      const O = ce || !j(Ce, he);
      return ce = !1, he = Ce, O;
    }, ie);
  }
  e.latch = R;
  function E(Y, j, ie) {
    return [e.filter(Y, j, ie), e.filter(Y, ce => !j(ce), ie)];
  }
  e.split = E;
  function S(Y, j = !1, ie = [], ce) {
    let he = ie.slice(),
      Ce = Y(x => {
        he ? he.push(x) : G.fire(x);
      });
    ce && ce.add(Ce);
    const O = () => {
        he?.forEach(x => G.fire(x)), he = null;
      },
      G = new w({
        onWillAddFirstListener() {
          Ce || (Ce = Y(x => G.fire(x)), ce && ce.add(Ce));
        },
        onDidAddFirstListener() {
          he && (j ? setTimeout(O) : O());
        },
        onDidRemoveLastListener() {
          Ce && Ce.dispose(), Ce = null;
        }
      });
    return ce && ce.add(G), G.event;
  }
  e.buffer = S;
  function C(Y, j) {
    return (ce, he, Ce) => {
      const O = j(new M());
      return Y(function (G) {
        const x = O.evaluate(G);
        x !== I && ce.call(he, x);
      }, void 0, Ce);
    };
  }
  e.chain = C;
  const I = Symbol("HaltChainable");
  class M {
    constructor() {
      this.steps = [];
    }
    map(j) {
      return this.steps.push(j), this;
    }
    forEach(j) {
      return this.steps.push(ie => (j(ie), ie)), this;
    }
    filter(j) {
      return this.steps.push(ie => j(ie) ? ie : I), this;
    }
    reduce(j, ie) {
      let ce = ie;
      return this.steps.push(he => (ce = j(ce, he), ce)), this;
    }
    latch(j = (ie, ce) => ie === ce) {
      let ie = !0,
        ce;
      return this.steps.push(he => {
        const Ce = ie || !j(he, ce);
        return ie = !1, ce = he, Ce ? he : I;
      }), this;
    }
    evaluate(j) {
      for (const ie of this.steps) if (j = ie(j), j === I) break;
      return j;
    }
  }
  function N(Y, j, ie = ce => ce) {
    const ce = (...G) => O.fire(ie(...G)),
      he = () => Y.on(j, ce),
      Ce = () => Y.removeListener(j, ce),
      O = new w({
        onWillAddFirstListener: he,
        onDidRemoveLastListener: Ce
      });
    return O.event;
  }
  e.fromNodeEventEmitter = N;
  function U(Y) {
    let j;
    const ie = () => {
        j = Y.subscribe(Ce => he.fire(Ce));
      },
      ce = () => {
        j?.unsubscribe(), j = void 0;
      },
      he = new w({
        onWillAddFirstListener: ie,
        onDidRemoveLastListener: ce
      });
    return he.event;
  }
  e.fromRxJS = U;
  function B(Y, j, ie = ce => ce) {
    const ce = (...G) => O.fire(ie(...G)),
      he = () => Y.addEventListener(j, ce),
      Ce = () => Y.removeEventListener(j, ce),
      O = new w({
        onWillAddFirstListener: he,
        onDidRemoveLastListener: Ce
      });
    return O.event;
  }
  e.fromDOMEventEmitter = B;
  function q(Y, j) {
    return new Promise(ie => r(Y)(ie, null, j));
  }
  e.toPromise = q;
  function H(Y) {
    const j = new w();
    return Y.then(ie => {
      j.fire(ie);
    }, () => {
      j.fire(void 0);
    }).finally(() => {
      j.dispose();
    }), j.event;
  }
  e.fromPromise = H;
  function W(Y, j) {
    return Y(ie => j.fire(ie));
  }
  e.forward = W;
  function ee(Y, j, ie) {
    return j(ie), Y(ce => j(ce));
  }
  e.runAndSubscribe = ee;
  class re {
    constructor(j, ie) {
      this._observable = j, this._counter = 0, this._hasChanged = !1;
      const ce = {
        onWillAddFirstListener: () => {
          j.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          j.removeObserver(this);
        }
      };
      ie || n(ce), this.emitter = new w(ce), ie && ie.add(this.emitter);
    }
    beginUpdate(j) {
      this._counter++;
    }
    handlePossibleChange(j) {}
    handleChange(j, ie) {
      this._hasChanged = !0;
    }
    endUpdate(j) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function Se(Y, j) {
    return new re(Y, j).emitter.event;
  }
  e.fromObservable = Se;
  function me(Y) {
    return (j, ie, ce) => {
      let he = 0,
        Ce = !1;
      const O = {
        beginUpdate() {
          he++;
        },
        endUpdate() {
          he--, he === 0 && (Y.reportChanges(), Ce && (Ce = !1, j.call(ie)));
        },
        handlePossibleChange() {},
        handleChange() {
          Ce = !0;
        }
      };
      Y.addObserver(O), Y.reportChanges();
      const G = {
        dispose() {
          Y.removeObserver(O);
        }
      };
      return ce instanceof ke ? ce.add(G) : Array.isArray(ce) && ce.push(G), G;
    };
  }
  e.fromObservableLight = me;
})(De || (De = {}));
var VA = class T2 {
  constructor(n) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${n}_${T2._idPool++}`, T2.all.add(this);
  }
  start(n) {
    this._stopWatch = new Rr(), this.listenerCount = n;
  }
  stop() {
    if (this._stopWatch) {
      const n = this._stopWatch.elapsed();
      this.durations.push(n), this.elapsedOverall += n, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
VA.all = new Set(), VA._idPool = 0;
var Ave = VA,
  OB = -1,
  Nve = 1;
function PB() {
  return (Nve++).toString(16).padStart(3, "0");
}