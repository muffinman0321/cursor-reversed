var d6c,
  h6c,
  p6c,
  m6c,
  Kes,
  $c,
  UO,
  MCe,
  vFt,
  Yes,
  ug,
  g6c,
  Xes,
  f6c,
  _Ft,
  Bvn,
  lc = W({
    "map.js"() {
      "use strict";

      I(), m6c = class {
        constructor(e, t) {
          this.uri = e, this.value = t;
        }
      }, Kes = class Pni {
        constructor(t, n) {
          if (this[d6c] = "ResourceMap", t instanceof Pni) this.map = new Map(t.map), this.toKey = n ?? Pni.defaultToKey;else if (w4g(t)) {
            this.map = new Map(), this.toKey = n ?? Pni.defaultToKey;
            for (const [i, r] of t) this.set(i, r);
          } else this.map = new Map(), this.toKey = t ?? Pni.defaultToKey;
        }
        set(t, n) {
          return this.map.set(this.toKey(t), new m6c(t, n)), this;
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
        *[(d6c = Symbol.toStringTag, Symbol.iterator)]() {
          for (const [, t] of this.map) yield [t.uri, t.value];
        }
      }, Kes.defaultToKey = e => e.toString(), $c = Kes, UO = class {
        constructor(e, t) {
          this[h6c] = "ResourceSet", !e || typeof e == "function" ? this._map = new $c(e) : (this._map = new $c(t), e.forEach(this.add, this));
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
        [(h6c = Symbol.toStringTag, Symbol.iterator)]() {
          return this.keys();
        }
      }, MCe = (e => (e[e.None = 0] = "None", e[e.AsOld = 1] = "AsOld", e[e.AsNew = 2] = "AsNew", e))(MCe || {}), vFt = class {
        constructor() {
          this[p6c] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
        [(p6c = Symbol.toStringTag, Symbol.iterator)]() {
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
      }, Yes = class extends vFt {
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
      }, ug = class extends Yes {
        constructor(e, t = 1) {
          super(e, t);
        }
        trim(e) {
          this.trimOld(e);
        }
        set(e, t) {
          return super.set(e, t), this.checkTrim(), this;
        }
      }, g6c = class extends Yes {
        constructor(e, t = 1) {
          super(e, t);
        }
        trim(e) {
          this.trimNew(e);
        }
        set(e, t) {
          return this._limit <= this.size && !this.has(e) && this.trim(Math.round(this._limit * this._ratio) - 1), super.set(e, t), this;
        }
      }, Xes = class {
        constructor() {
          this.map = new Map();
        }
        add(e) {
          return this.map.set(e, (this.map.get(e) || 0) + 1), this;
        }
        delete(e) {
          let t = this.map.get(e) || 0;
          return t === 0 ? !1 : (t--, t === 0 ? this.map.delete(e) : this.map.set(e, t), !0);
        }
        has(e) {
          return this.map.has(e);
        }
      }, f6c = class {
        constructor(e) {
          if (this._m1 = new Map(), this._m2 = new Map(), e) for (const [t, n] of e) this.set(t, n);
        }
        clear() {
          this._m1.clear(), this._m2.clear();
        }
        set(e, t) {
          this._m1.set(e, t), this._m2.set(t, e);
        }
        get(e) {
          return this._m1.get(e);
        }
        getKey(e) {
          return this._m2.get(e);
        }
        delete(e) {
          const t = this._m1.get(e);
          return t === void 0 ? !1 : (this._m1.delete(e), this._m2.delete(t), !0);
        }
        forEach(e, t) {
          this._m1.forEach((n, i) => {
            e.call(t, n, i, this);
          });
        }
        keys() {
          return this._m1.keys();
        }
        values() {
          return this._m1.values();
        }
      }, _Ft = class {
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
      }, Bvn = class {
        constructor() {
          this._data = new Map();
        }
        set(e, ...t) {
          let n = this._data;
          for (let i = 0; i < t.length - 1; i++) n.has(t[i]) || n.set(t[i], new Map()), n = n.get(t[i]);
          n.set(t[t.length - 1], e);
        }
        get(...e) {
          let t = this._data;
          for (let n = 0; n < e.length - 1; n++) {
            if (!t.has(e[n])) return;
            t = t.get(e[n]);
          }
          return t.get(e[e.length - 1]);
        }
        clear() {
          this._data.clear();
        }
        *values() {
          function* e(t) {
            for (const n of t.values()) n instanceof Map ? yield* e(n) : yield n;
          }
          yield* e(this._data);
        }
        toString() {
          const e = (t, n) => {
            let i = "";
            for (const [r, s] of t) i += `${"  ".repeat(n)}${r}: `, s instanceof Map ? i += `
` + e(s, n + 1) : i += `${s}
`;
            return i;
          };
          return e(this._data, 0);
        }
      };
    }
  });
function bFt(e, t) {
  if (!e) throw new Error(t ? `Assertion failed (${t})` : "Assertion Failed");
}
function eN(e, t = "Unreachable") {
  throw new Error(t);
}
function Uvn(e, t = "unexpected state") {
  if (!e) throw typeof t == "string" ? new ld(`Assertion Failed: ${t}`) : t;
}
function v6c(e, t = "Soft Assertion Failed") {
  e || Vr(new ld(t));
}
function nee(e) {
  if (!e()) {
    debugger;
    e(), Vr(new ld("Assertion Failed"));
  }
}
function YRe(e, t) {
  let n = 0;
  for (; n < e.length - 1;) {
    const i = e[n],
      r = e[n + 1];
    if (!t(i, r)) return !1;
    n++;
  }
  return !0;
}
var qC = W({
  "assert.js"() {
    "use strict";

    I(), ii();
  }
});
function ns(e) {
  return typeof e == "string";
}
function XRe(e) {
  return Array.isArray(e) && e.every(t => ns(t));
}
function up(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function C4g(e) {
  const t = Object.getPrototypeOf(Uint8Array);
  return typeof e == "object" && e instanceof t;
}
function R0(e) {
  return typeof e == "number" && !isNaN(e);
}
function Zes(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function kI(e) {
  return e === !0 || e === !1;
}
function dm(e) {
  return typeof e > "u";
}
function Pl(e) {
  return !wf(e);
}
function wf(e) {
  return dm(e) || e === null;
}
function Pm(e, t) {
  if (!e) throw new Error(t ? `Unexpected type, expected '${t}'` : "Unexpected type");
}
function al(e) {
  return Uvn(e != null, "Argument is `undefined` or `null`."), e;
}
function Qle(...e) {
  const t = [];
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (wf(i)) throw new Error(`Assertion Failed: argument at index ${n} is undefined or null`);
    t.push(i);
  }
  return t;
}
function Ofe(e) {
  if (!up(e)) return !1;
  for (const t in e) if (y6c.call(e, t)) return !1;
  return !0;
}
function FKe(e) {
  return typeof e == "function";
}
function _6c(...e) {
  return e.length > 0 && e.every(FKe);
}
function b6c(e, t) {
  const n = Math.min(e.length, t.length);
  for (let i = 0; i < n; i++) T4g(e[i], t[i]);
}
function T4g(e, t) {
  if (ns(t)) {
    if (typeof e !== t) throw new Error(`argument does not match constraint: typeof ${t}`);
  } else if (FKe(t)) {
    try {
      if (e instanceof t) return;
    } catch {}
    if (!wf(e) && e.constructor === t || t.length === 1 && t.call(void 0, e) === !0) return;
    throw new Error("argument does not match one of these constraints: arg instanceof constraint, arg.constructor === constraint, nor constraint(arg) === true");
  }
}
function v8w(e) {
  return e;
}
var y6c,
  Ir = W({
    "types.js"() {
      "use strict";

      I(), qC(), y6c = Object.prototype.hasOwnProperty;
    }
  }),
  ba,
  Ag = W({
    "iterator.js"() {
      "use strict";

      I(), Ir(), (e => {
        function t(A) {
          return A && typeof A == "object" && typeof A[Symbol.iterator] == "function";
        }
        e.is = t;
        const n = Object.freeze([]);
        function i() {
          return n;
        }
        e.empty = i;
        function* r(A) {
          yield A;
        }
        e.single = r;
        function s(A) {
          return t(A) ? A : r(A);
        }
        e.wrap = s;
        function o(A) {
          return A || n;
        }
        e.from = o;
        function* a(A) {
          for (let M = A.length - 1; M >= 0; M--) yield A[M];
        }
        e.reverse = a;
        function c(A) {
          return !A || A[Symbol.iterator]().next().done === !0;
        }
        e.isEmpty = c;
        function l(A) {
          return A[Symbol.iterator]().next().value;
        }
        e.first = l;
        function u(A, M) {
          let D = 0;
          for (const L of A) if (M(L, D++)) return !0;
          return !1;
        }
        e.some = u;
        function h(A, M) {
          for (const D of A) if (M(D)) return D;
        }
        e.find = h;
        function* p(A, M) {
          for (const D of A) M(D) && (yield D);
        }
        e.filter = p;
        function* g(A, M) {
          let D = 0;
          for (const L of A) yield M(L, D++);
        }
        e.map = g;
        function* f(A, M) {
          let D = 0;
          for (const L of A) yield* M(L, D++);
        }
        e.flatMap = f;
        function* v(...A) {
          for (const M of A) Zes(M) ? yield* M : yield M;
        }
        e.concat = v;
        function b(A, M, D) {
          let L = D;
          for (const O of A) L = M(L, O);
          return L;
        }
        e.reduce = b;
        function y(A) {
          let M = 0;
          for (const D of A) M++;
          return M;
        }
        e.length = y;
        function* w(A, M, D = A.length) {
          for (M < -A.length && (M = 0), M < 0 && (M += A.length), D < 0 ? D += A.length : D > A.length && (D = A.length); M < D; M++) yield A[M];
        }
        e.slice = w;
        function E(A, M = Number.POSITIVE_INFINITY) {
          const D = [];
          if (M === 0) return [D, A];
          const L = A[Symbol.iterator]();
          for (let O = 0; O < M; O++) {
            const F = L.next();
            if (F.done) return [D, e.empty()];
            D.push(F.value);
          }
          return [D, {
            [Symbol.iterator]() {
              return L;
            }
          }];
        }
        e.consume = E;
        async function x(A) {
          const M = [];
          for await (const D of A) M.push(D);
          return Promise.resolve(M);
        }
        e.asyncToArray = x;
      })(ba || (ba = {}));
    }
  });
function yFt(e, t) {
  if (z5e?.onLifecycleMisuse?.(e, t), !SFt) return;
  const n = `${t}\0${e.stack ?? ""}`;
  Jbi.has(n) || Jbi.size >= C6c || (Jbi.add(n), SFt(e, t));
}
function Qes(e) {
  yFt(e, "disposable_post_dispose_set");
}
function E4g(e) {
  if (globalThis.Object !== Object || (k6c() && console.warn(`[LEAKED DISPOSABLE] ${e}`), !SFt || eyi.has(e) || eyi.size >= T6c)) return;
  eyi.add(e);
  const t = e.split(`
`).slice(1).find(i => !i.match(/common\/(lifecycle|event)/)),
    n = new Error(`[LEAKED DISPOSABLE] ${t}`);
  n.stack = e, SFt(n, "disposable_leak");
}
function Qbi(e) {
  z5e = e;
}
function q5e(e) {
  return z5e?.trackDisposable(e), e;
}
function DCe(e) {
  z5e?.markAsDisposed(e);
}
function zmt(e, t) {
  z5e?.setParent(e, t);
}
function I4g(e, t) {
  if (z5e) for (const n of e) z5e.setParent(n, t);
}
function $O(e) {
  return z5e?.markAsSingleton(e), e;
}
function o$(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function Oo(e) {
  if (ba.is(e)) {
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
function Mk(...e) {
  Oo(e);
}
function Jes(e) {
  for (const t of e) o$(t) && t.dispose();
  return [];
}
function T_(...e) {
  const t = en(() => Oo(e));
  return I4g(e, t), t;
}
function en(e) {
  const t = q5e({
    dispose: f6(() => {
      DCe(t), e();
    })
  });
  return t;
}
function x4g(e, t) {
  let n = !1;
  return e.then(i => {
    n || t(i);
  }), en(() => {
    n = !0;
  });
}
function vV(e, t) {
  return e.then(n => (t.isDisposed ? n.dispose() : t.add(n), n));
}
var ets,
  SFt,
  S6c,
  k6c,
  w6c,
  Jbi,
  C6c,
  eyi,
  T6c,
  E6c,
  I6c,
  z5e,
  x6c,
  tts,
  A6c,
  nts,
  We,
  kFt,
  Ee,
  on,
  R6c,
  tyi,
  K5e,
  its,
  M6c,
  fo,
  we = W({
    "lifecycle.js"() {
      "use strict";

      if (I(), br(), Dfe(), lc(), r$(), Ag(), ets = !1, SFt = void 0, S6c = e => {
        ets = e;
      }, k6c = () => ets, w6c = e => {
        SFt = e;
      }, Jbi = new Set(), C6c = 50, eyi = new Set(), T6c = 50, E6c = 16, I6c = !1, z5e = null, x6c = class {
        constructor() {
          this._registry = new FinalizationRegistry(E4g);
        }
        trackDisposable(e) {
          const t = Error,
            n = t.stackTraceLimit;
          t.stackTraceLimit = E6c;
          const i = new Error("CREATED via:").stack;
          t.stackTraceLimit = n, this._registry.register(e, i, e);
        }
        setParent(e, t) {
          t ? this._registry.unregister(e) : this.trackDisposable(e);
        }
        markAsDisposed(e) {
          this._registry.unregister(e);
        }
        markAsSingleton(e) {
          this._registry.unregister(e);
        }
      }, tts = class tKm {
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
            idx: tKm.idx++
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
            const c = new Map(),
              l = [...this.livingDisposables.values()].filter(h => h.source !== null && !this.getRootParent(h, c).isSingleton);
            if (l.length === 0) return;
            const u = new Set(l.map(h => h.value));
            if (i = l.filter(h => !(h.parent && u.has(h.parent))), i.length === 0) throw new Error("There are cyclic diposable chains!");
          }
          if (!i) return;
          function r(c) {
            function l(h, p) {
              for (; h.length > 0 && p.some(g => typeof g == "string" ? g === h[0] : h[0].match(g));) h.shift();
            }
            const u = c.source.split(`
`).map(h => h.trim().replace("at ", "")).filter(h => h !== "");
            return l(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
          }
          const s = new _Ft();
          for (const c of i) {
            const l = r(c);
            for (let u = 0; u <= l.length; u++) s.add(l.slice(0, u).join(`
`), c);
          }
          i.sort(OP(c => c.idx, b5));
          let o = "",
            a = 0;
          for (const c of i.slice(0, t)) {
            a++;
            const l = r(c),
              u = [];
            for (let h = 0; h < l.length; h++) {
              let p = l[h];
              p = `(shared with ${s.get(l.slice(0, h + 1).join(`
`)).size}/${i.length} leaks) at ${p}`;
              const f = s.get(l.slice(0, h).join(`
`)),
                v = dFt([...f].map(b => r(b)[h]), b => b);
              delete v[l[h]];
              for (const [b, y] of Object.entries(v)) u.unshift(`    - stacktraces of ${y.length} other leaks continue with ${b}`);
              u.unshift(p);
            }
            o += `


==================== Leaking disposable ${a}/${i.length}: ${c.value.constructor.name} ====================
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
      }, tts.idx = 0, A6c = tts, I6c) {
        const e = "__is_disposable_tracked__";
        Qbi(new class {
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
      nts = class T4a {
        constructor() {
          this._toDispose = new Set(), this._isDisposed = !1, q5e(this);
        }
        dispose() {
          this._isDisposed || (DCe(this), this._isDisposed = !0, this.clear());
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
            Oo(this._toDispose);
          } finally {
            this._toDispose.clear();
          }
        }
        add(t) {
          if (!t) return t;
          if (t === this) throw new Error("Cannot register a disposable on itself!");
          if (zmt(t, this), this._isDisposed) {
            const n = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
            T4a.DISABLE_DISPOSED_WARNING || console.warn(n.stack), Qes(n);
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
          t && this._toDispose.has(t) && (this._toDispose.delete(t), zmt(t, null));
        }
        transferOut(t) {
          if (this._isDisposed) {
            const n = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
            T4a.DISABLE_DISPOSED_WARNING || console.warn(n.stack), yFt(n, "disposable_use_after_dispose");
          }
          return this.deleteAndLeak(t), t;
        }
      }, nts.DISABLE_DISPOSED_WARNING = !1, We = nts, kFt = class {
        constructor(e) {
          this._isDisposed = !1, this._value = e, q5e(this), zmt(e, this);
        }
        get value() {
          if (this._value === void 0) {
            const e = new Error(this._isDisposed ? "TransferableDisposable: the held value has been disposed" : "TransferableDisposable: the held value was already transferred out");
            throw We.DISABLE_DISPOSED_WARNING || console.warn(e.stack), yFt(e, this._isDisposed ? "disposable_use_after_dispose" : "disposable_use_after_transfer"), e;
          }
          return this._value;
        }
        get rawValue() {
          return this._value;
        }
        transferOut() {
          const e = this.value;
          return this._value = void 0, zmt(e, null), e;
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, DCe(this), this._value?.dispose(), this._value = void 0);
        }
        [Symbol.dispose]() {
          this.dispose();
        }
      }, Ee = class {
        constructor() {
          this._store = new We(), q5e(this), zmt(this._store, this);
        }
        dispose() {
          DCe(this), this._store.dispose();
        }
        _register(e) {
          if (e === this) throw new Error("Cannot register a disposable on itself!");
          return this._store.add(e);
        }
      }, Ee.None = Object.freeze({
        dispose() {}
      }), on = class {
        constructor() {
          this._isDisposed = !1, q5e(this);
        }
        get value() {
          return this._isDisposed ? void 0 : this._value;
        }
        set value(e) {
          if (this._isDisposed) {
            if (e) {
              const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
              We.DISABLE_DISPOSED_WARNING || console.warn(t.stack), Qes(t), e.dispose();
            }
            return;
          }
          e !== this._value && (this._value?.dispose(), e && zmt(e, this), this._value = e);
        }
        clear() {
          this.value = void 0;
        }
        dispose() {
          this._isDisposed = !0, DCe(this), this._value?.dispose(), this._value = void 0;
        }
        clearAndLeak() {
          const e = this._value;
          return this._value = void 0, e && zmt(e, null), e;
        }
      }, R6c = class {
        constructor(e) {
          this._disposable = new on(), this._isDisposed = !1, this._disposable.value = e;
        }
        get value() {
          return this._disposable.value;
        }
        set value(e) {
          !this._isDisposed && e === this._disposable.value || (this._disposable.value = e);
        }
        dispose() {
          this._isDisposed = !0, this._disposable.dispose();
        }
      }, tyi = class {
        constructor(e) {
          this._disposable = e, this._counter = 1;
        }
        acquire() {
          return this._counter++, this;
        }
        release() {
          return --this._counter === 0 && this._disposable.dispose(), this;
        }
      }, K5e = class {
        constructor() {
          this.references = new Map();
        }
        acquire(e, ...t) {
          let n = this.references.get(e);
          n || (n = {
            counter: 0,
            object: this.createReferencedObject(e, ...t)
          }, this.references.set(e, n));
          const {
              object: i
            } = n,
            r = f6(() => {
              --n.counter === 0 && (this.destroyReferencedObject(e, n.object), this.references.delete(e));
            });
          return n.counter++, {
            object: i,
            dispose: r,
            [Symbol.dispose]: r
          };
        }
      }, its = class {
        constructor(e) {
          this.referenceCollection = e;
        }
        async acquire(e, ...t) {
          const n = this.referenceCollection.acquire(e, ...t);
          try {
            const i = await n.object,
              r = () => n.dispose();
            return {
              object: i,
              dispose: r,
              [Symbol.dispose]: r
            };
          } catch (i) {
            throw n.dispose(), i;
          }
        }
      }, M6c = class {
        constructor(e) {
          this.object = e;
        }
        dispose() {}
        [Symbol.dispose]() {}
      }, fo = class {
        constructor(e = new Map()) {
          this._isDisposed = !1, this._store = e, q5e(this);
        }
        dispose() {
          DCe(this), this._isDisposed = !0, this.clearAndDisposeAll();
        }
        clearAndDisposeAll() {
          if (this._store.size) try {
            Oo(this._store.values());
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
        set(e, t, n = !1) {
          if (this._isDisposed) {
            const i = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
            console.warn(i.stack), Qes(i);
            return;
          }
          n || this._store.get(e)?.dispose(), this._store.set(e, t);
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
    }
  }),
  nyi,
  HO,
  hA,
  l2 = W({
    "linkedList.js"() {
      "use strict";

      I(), nyi = class E4a {
        constructor(t) {
          this.element = t, this.next = E4a.Undefined, this.prev = E4a.Undefined;
        }
      }, nyi.Undefined = new nyi(void 0), HO = nyi, hA = class {
        constructor() {
          this._first = HO.Undefined, this._last = HO.Undefined, this._size = 0;
        }
        get size() {
          return this._size;
        }
        get first() {
          return this._first;
        }
        isEmpty() {
          return this._first === HO.Undefined;
        }
        clear() {
          let e = this._first;
          for (; e !== HO.Undefined;) {
            const t = e.next;
            e.prev = HO.Undefined, e.next = HO.Undefined, e = t;
          }
          this._first = HO.Undefined, this._last = HO.Undefined, this._size = 0;
        }
        unshift(e) {
          return this._insert(e, !1);
        }
        push(e) {
          return this._insert(e, !0);
        }
        _insert(e, t) {
          const n = new HO(e);
          if (this._first === HO.Undefined) this._first = n, this._last = n;else if (t) {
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
          if (this._first !== HO.Undefined) {
            const e = this._first.element;
            return this._remove(this._first), e;
          }
        }
        pop() {
          if (this._last !== HO.Undefined) {
            const e = this._last.element;
            return this._remove(this._last), e;
          }
        }
        remove(e) {
          this._remove(e);
        }
        _remove(e) {
          if (e.prev !== HO.Undefined && e.next !== HO.Undefined) {
            const t = e.prev;
            t.next = e.next, e.next.prev = t;
          } else e.prev === HO.Undefined && e.next === HO.Undefined ? (this._first = HO.Undefined, this._last = HO.Undefined) : e.next === HO.Undefined ? (this._last = this._last.prev, this._last.next = HO.Undefined) : e.prev === HO.Undefined && (this._first = this._first.next, this._first.prev = HO.Undefined);
          this._size -= 1;
        }
        *[Symbol.iterator]() {
          let e = this._first;
          for (; e !== HO.Undefined;) yield e.element, e = e.next;
        }
      };
    }
  }),
  D6c,
  Dk,
  sR = W({
    "stopwatch.js"() {
      "use strict";

      I(), D6c = globalThis.performance && typeof globalThis.performance.now == "function", Dk = class nKm {
        static create(t) {
          return new nKm(t);
        }
        constructor(t) {
          this._now = D6c && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
      };
    }
  });
function P6c() {
  return (N6c++).toString(16).padStart(3, "0");
}