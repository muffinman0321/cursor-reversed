var opd,
  apd,
  lpd,
  cpd,
  $Po,
  od,
  lZ,
  r$e,
  Obr,
  HPo,
  Mv,
  upd,
  WPo,
  dpd,
  Epn,
  dei,
  hu = L({
    "map.js"() {
      "use strict";

      E(), cpd = class {
        constructor(t, e) {
          this.uri = t, this.value = e;
        }
      }, $Po = class Qtr {
        constructor(e, n) {
          if (this[opd] = "ResourceMap", e instanceof Qtr) this.map = new Map(e.map), this.toKey = n ?? Qtr.defaultToKey;else if (JYy(e)) {
            this.map = new Map(), this.toKey = n ?? Qtr.defaultToKey;
            for (const [i, r] of e) this.set(i, r);
          } else this.map = new Map(), this.toKey = e ?? Qtr.defaultToKey;
        }
        set(e, n) {
          return this.map.set(this.toKey(e), new cpd(e, n)), this;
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
        forEach(e, n) {
          typeof n < "u" && (e = e.bind(n));
          for (const [i, r] of this.map) e(r.value, r.uri, this);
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
        *[(opd = Symbol.toStringTag, Symbol.iterator)]() {
          for (const [, e] of this.map) yield [e.uri, e.value];
        }
      }, $Po.defaultToKey = t => t.toString(), od = $Po, lZ = class {
        constructor(t, e) {
          this[apd] = "ResourceSet", !t || typeof t == "function" ? this._map = new od(t) : (this._map = new od(e), t.forEach(this.add, this));
        }
        get size() {
          return this._map.size;
        }
        add(t) {
          return this._map.set(t, t), this;
        }
        clear() {
          this._map.clear();
        }
        delete(t) {
          return this._map.delete(t);
        }
        forEach(t, e) {
          this._map.forEach((n, i) => t.call(e, i, i, this));
        }
        has(t) {
          return this._map.has(t);
        }
        *entries() {
          for (const t of this._map.entries()) yield t;
        }
        *keys() {
          yield* this._map.keys();
        }
        *values() {
          yield* this._map.keys();
        }
        [(apd = Symbol.toStringTag, Symbol.iterator)]() {
          return this.keys();
        }
      }, r$e = (t => (t[t.None = 0] = "None", t[t.AsOld = 1] = "AsOld", t[t.AsNew = 2] = "AsNew", t))(r$e || {}), Obr = class {
        constructor() {
          this[lpd] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
        has(t) {
          return this._map.has(t);
        }
        get(t, e = 0) {
          const n = this._map.get(t);
          if (n) return e !== 0 && this.touch(n, e), n.value;
        }
        set(t, e, n = 0) {
          let i = this._map.get(t);
          if (i) i.value = e, n !== 0 && this.touch(i, n);else {
            switch (i = {
              key: t,
              value: e,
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
            this._map.set(t, i), this._size++;
          }
          return this;
        }
        delete(t) {
          return !!this.remove(t);
        }
        remove(t) {
          const e = this._map.get(t);
          if (e) return this._map.delete(t), this.removeItem(e), this._size--, e.value;
        }
        shift() {
          if (!this._head && !this._tail) return;
          if (!this._head || !this._tail) throw new Error("Invalid list");
          const t = this._head;
          return this._map.delete(t.key), this.removeItem(t), this._size--, t.value;
        }
        forEach(t, e) {
          const n = this._state;
          let i = this._head;
          for (; i;) {
            if (e ? t.bind(e)(i.value, i.key, this) : t(i.value, i.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
            i = i.next;
          }
        }
        keys() {
          return this.iterateLinked(this._state, this._head, t => t.key);
        }
        values() {
          return this.iterateLinked(this._state, this._head, t => t.value);
        }
        entries() {
          return this.iterateLinked(this._state, this._head, t => [t.key, t.value]);
        }
        *iterateLinked(t, e, n) {
          for (;;) {
            if (this._state !== t) throw new Error("LinkedMap got modified during iteration.");
            if (!e) return;
            const i = n(e);
            e = e.next, yield i;
          }
        }
        [(lpd = Symbol.toStringTag, Symbol.iterator)]() {
          return this.entries();
        }
        trimOld(t) {
          if (t >= this.size) return;
          if (t === 0) {
            this.clear();
            return;
          }
          let e = this._head,
            n = this.size;
          for (; e && n > t;) this._map.delete(e.key), e = e.next, n--;
          this._head = e, this._size = n, e && (e.previous = void 0), this._state++;
        }
        trimNew(t) {
          if (t >= this.size) return;
          if (t === 0) {
            this.clear();
            return;
          }
          let e = this._tail,
            n = this.size;
          for (; e && n > t;) this._map.delete(e.key), e = e.previous, n--;
          this._tail = e, this._size = n, e && (e.next = void 0), this._state++;
        }
        addItemFirst(t) {
          if (!this._head && !this._tail) this._tail = t;else if (this._head) t.next = this._head, this._head.previous = t;else throw new Error("Invalid list");
          this._head = t, this._state++;
        }
        addItemLast(t) {
          if (!this._head && !this._tail) this._head = t;else if (this._tail) t.previous = this._tail, this._tail.next = t;else throw new Error("Invalid list");
          this._tail = t, this._state++;
        }
        removeItem(t) {
          if (t === this._head && t === this._tail) this._head = void 0, this._tail = void 0;else if (t === this._head) {
            if (!t.next) throw new Error("Invalid list");
            t.next.previous = void 0, this._head = t.next;
          } else if (t === this._tail) {
            if (!t.previous) throw new Error("Invalid list");
            t.previous.next = void 0, this._tail = t.previous;
          } else {
            const e = t.next,
              n = t.previous;
            if (!e || !n) throw new Error("Invalid list");
            e.previous = n, n.next = e;
          }
          t.next = void 0, t.previous = void 0, this._state++;
        }
        touch(t, e) {
          if (!this._head || !this._tail) throw new Error("Invalid list");
          if (!(e !== 1 && e !== 2)) {
            if (e === 1) {
              if (t === this._head) return;
              const n = t.next,
                i = t.previous;
              t === this._tail ? (i.next = void 0, this._tail = i) : (n.previous = i, i.next = n), t.previous = void 0, t.next = this._head, this._head.previous = t, this._head = t, this._state++;
            } else if (e === 2) {
              if (t === this._tail) return;
              const n = t.next,
                i = t.previous;
              t === this._head ? (n.previous = void 0, this._head = n) : (n.previous = i, i.next = n), t.next = void 0, t.previous = this._tail, this._tail.next = t, this._tail = t, this._state++;
            }
          }
        }
        toJSON() {
          const t = [];
          return this.forEach((e, n) => {
            t.push([n, e]);
          }), t;
        }
        fromJSON(t) {
          this.clear();
          for (const [e, n] of t) this.set(e, n);
        }
      }, HPo = class extends Obr {
        constructor(t, e = 1) {
          super(), this._limit = t, this._ratio = Math.min(Math.max(0, e), 1);
        }
        get limit() {
          return this._limit;
        }
        set limit(t) {
          this._limit = t, this.checkTrim();
        }
        get ratio() {
          return this._ratio;
        }
        set ratio(t) {
          this._ratio = Math.min(Math.max(0, t), 1), this.checkTrim();
        }
        get(t, e = 2) {
          return super.get(t, e);
        }
        peek(t) {
          return super.get(t, 0);
        }
        set(t, e) {
          return super.set(t, e, 2), this;
        }
        checkTrim() {
          this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
        }
      }, Mv = class extends HPo {
        constructor(t, e = 1) {
          super(t, e);
        }
        trim(t) {
          this.trimOld(t);
        }
        set(t, e) {
          return super.set(t, e), this.checkTrim(), this;
        }
      }, upd = class extends HPo {
        constructor(t, e = 1) {
          super(t, e);
        }
        trim(t) {
          this.trimNew(t);
        }
        set(t, e) {
          return this._limit <= this.size && !this.has(t) && this.trim(Math.round(this._limit * this._ratio) - 1), super.set(t, e), this;
        }
      }, WPo = class {
        constructor() {
          this.map = new Map();
        }
        add(t) {
          return this.map.set(t, (this.map.get(t) || 0) + 1), this;
        }
        delete(t) {
          let e = this.map.get(t) || 0;
          return e === 0 ? !1 : (e--, e === 0 ? this.map.delete(t) : this.map.set(t, e), !0);
        }
        has(t) {
          return this.map.has(t);
        }
      }, dpd = class {
        constructor(t) {
          if (this._m1 = new Map(), this._m2 = new Map(), t) for (const [e, n] of t) this.set(e, n);
        }
        clear() {
          this._m1.clear(), this._m2.clear();
        }
        set(t, e) {
          this._m1.set(t, e), this._m2.set(e, t);
        }
        get(t) {
          return this._m1.get(t);
        }
        getKey(t) {
          return this._m2.get(t);
        }
        delete(t) {
          const e = this._m1.get(t);
          return e === void 0 ? !1 : (this._m1.delete(t), this._m2.delete(e), !0);
        }
        forEach(t, e) {
          this._m1.forEach((n, i) => {
            t.call(e, n, i, this);
          });
        }
        keys() {
          return this._m1.keys();
        }
        values() {
          return this._m1.values();
        }
      }, Epn = class {
        constructor() {
          this.map = new Map();
        }
        add(t, e) {
          let n = this.map.get(t);
          n || (n = new Set(), this.map.set(t, n)), n.add(e);
        }
        delete(t, e) {
          const n = this.map.get(t);
          n && (n.delete(e), n.size === 0 && this.map.delete(t));
        }
        forEach(t, e) {
          const n = this.map.get(t);
          n && n.forEach(e);
        }
        get(t) {
          const e = this.map.get(t);
          return e || new Set();
        }
      }, dei = class {
        constructor() {
          this._data = new Map();
        }
        set(t, ...e) {
          let n = this._data;
          for (let i = 0; i < e.length - 1; i++) n.has(e[i]) || n.set(e[i], new Map()), n = n.get(e[i]);
          n.set(e[e.length - 1], t);
        }
        get(...t) {
          let e = this._data;
          for (let n = 0; n < t.length - 1; n++) {
            if (!e.has(t[n])) return;
            e = e.get(t[n]);
          }
          return e.get(t[t.length - 1]);
        }
        clear() {
          this._data.clear();
        }
        *values() {
          function* t(e) {
            for (const n of e.values()) n instanceof Map ? yield* t(n) : yield n;
          }
          yield* t(this._data);
        }
        toString() {
          const t = (e, n) => {
            let i = "";
            for (const [r, s] of e) i += `${"  ".repeat(n)}${r}: `, s instanceof Map ? i += `
` + t(s, n + 1) : i += `${s}
`;
            return i;
          };
          return t(this._data, 0);
        }
      };
    }
  });
function Ipn(t, e) {
  if (!t) throw new Error(e ? `Assertion failed (${e})` : "Assertion Failed");
}
function QL(t, e = "Unreachable") {
  throw new Error(e);
}
function GPo(t, e = "unexpected state") {
  if (!t) throw typeof e == "string" ? new Ph(`Assertion Failed: ${e}`) : e;
}
function hpd(t, e = "Soft Assertion Failed") {
  t || Sr(new Ph(e));
}
function Rde(t) {
  if (!t()) {
    debugger;
    t(), Sr(new Ph("Assertion Failed"));
  }
}
function s$e(t, e) {
  let n = 0;
  for (; n < t.length - 1;) {
    const i = t[n],
      r = t[n + 1];
    if (!e(i, r)) return !1;
    n++;
  }
  return !0;
}
var gE = L({
  "assert.js"() {
    "use strict";

    E(), bi();
  }
});
function Zo(t) {
  return typeof t == "string";
}
function o$e(t) {
  return Array.isArray(t) && t.every(e => Zo(e));
}
function Sg(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) && !(t instanceof RegExp) && !(t instanceof Date);
}
function eXy(t) {
  const e = Object.getPrototypeOf(Uint8Array);
  return typeof t == "object" && t instanceof e;
}
function ZR(t) {
  return typeof t == "number" && !isNaN(t);
}
function qPo(t) {
  return !!t && typeof t[Symbol.iterator] == "function";
}
function lP(t) {
  return t === !0 || t === !1;
}
function Dv(t) {
  return typeof t > "u";
}
function Ym(t) {
  return !G0(t);
}
function G0(t) {
  return Dv(t) || t === null;
}
function Gv(t, e) {
  if (!t) throw new Error(e ? `Unexpected type, expected '${e}'` : "Unexpected type");
}
function Pd(t) {
  return GPo(t != null, "Argument is `undefined` or `null`."), t;
}
function wke(...t) {
  const e = [];
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    if (G0(i)) throw new Error(`Assertion Failed: argument at index ${n} is undefined or null`);
    e.push(i);
  }
  return e;
}
function NOe(t) {
  if (!Sg(t)) return !1;
  for (const e in t) if (fpd.call(t, e)) return !1;
  return !0;
}
function z_t(t) {
  return typeof t == "function";
}
function ppd(...t) {
  return t.length > 0 && t.every(z_t);
}
function mpd(t, e) {
  const n = Math.min(t.length, e.length);
  for (let i = 0; i < n; i++) tXy(t[i], e[i]);
}
function tXy(t, e) {
  if (Zo(e)) {
    if (typeof t !== e) throw new Error(`argument does not match constraint: typeof ${e}`);
  } else if (z_t(e)) {
    try {
      if (t instanceof e) return;
    } catch {}
    if (!G0(t) && t.constructor === e || e.length === 1 && e.call(void 0, t) === !0) return;
    throw new Error("argument does not match one of these constraints: arg instanceof constraint, arg.constructor === constraint, nor constraint(arg) === true");
  }
}
function oIA(t) {
  return t;
}
var fpd,
  Eo = L({
    "types.js"() {
      "use strict";

      E(), gE(), fpd = Object.prototype.hasOwnProperty;
    }
  }),
  ip,
  PT = L({
    "iterator.js"() {
      "use strict";

      E(), Eo(), (t => {
        function e(w) {
          return w && typeof w == "object" && typeof w[Symbol.iterator] == "function";
        }
        t.is = e;
        const n = Object.freeze([]);
        function i() {
          return n;
        }
        t.empty = i;
        function* r(w) {
          yield w;
        }
        t.single = r;
        function s(w) {
          return e(w) ? w : r(w);
        }
        t.wrap = s;
        function o(w) {
          return w || n;
        }
        t.from = o;
        function* a(w) {
          for (let T = w.length - 1; T >= 0; T--) yield w[T];
        }
        t.reverse = a;
        function l(w) {
          return !w || w[Symbol.iterator]().next().done === !0;
        }
        t.isEmpty = l;
        function c(w) {
          return w[Symbol.iterator]().next().value;
        }
        t.first = c;
        function u(w, T) {
          let I = 0;
          for (const A of w) if (T(A, I++)) return !0;
          return !1;
        }
        t.some = u;
        function d(w, T) {
          for (const I of w) if (T(I)) return I;
        }
        t.find = d;
        function* h(w, T) {
          for (const I of w) T(I) && (yield I);
        }
        t.filter = h;
        function* p(w, T) {
          let I = 0;
          for (const A of w) yield T(A, I++);
        }
        t.map = p;
        function* f(w, T) {
          let I = 0;
          for (const A of w) yield* T(A, I++);
        }
        t.flatMap = f;
        function* g(...w) {
          for (const T of w) qPo(T) ? yield* T : yield T;
        }
        t.concat = g;
        function _(w, T, I) {
          let A = I;
          for (const P of w) A = T(A, P);
          return A;
        }
        t.reduce = _;
        function b(w) {
          let T = 0;
          for (const I of w) T++;
          return T;
        }
        t.length = b;
        function* y(w, T, I = w.length) {
          for (T < -w.length && (T = 0), T < 0 && (T += w.length), I < 0 ? I += w.length : I > w.length && (I = w.length); T < I; T++) yield w[T];
        }
        t.slice = y;
        function S(w, T = Number.POSITIVE_INFINITY) {
          const I = [];
          if (T === 0) return [I, w];
          const A = w[Symbol.iterator]();
          for (let P = 0; P < T; P++) {
            const M = A.next();
            if (M.done) return [I, t.empty()];
            I.push(M.value);
          }
          return [I, {
            [Symbol.iterator]() {
              return A;
            }
          }];
        }
        t.consume = S;
        async function k(w) {
          const T = [];
          for await (const I of w) T.push(I);
          return Promise.resolve(T);
        }
        t.asyncToArray = k;
      })(ip || (ip = {}));
    }
  });
function xpn(t, e) {
  if (zet?.onLifecycleMisuse?.(t, e), !Apn) return;
  const n = `${e}\0${t.stack ?? ""}`;
  Bbr.has(n) || Bbr.size >= bpd || (Bbr.add(n), Apn(t, e));
}
function zPo(t) {
  xpn(t, "disposable_post_dispose_set");
}
function nXy(t) {
  if (globalThis.Object !== Object || (vpd() && console.warn(`[LEAKED DISPOSABLE] ${t}`), !Apn || Ubr.has(t) || Ubr.size >= ypd)) return;
  Ubr.add(t);
  const e = t.split(`
`).slice(1).find(i => !i.match(/common\/(lifecycle|event)/)),
    n = new Error(`[LEAKED DISPOSABLE] ${e}`);
  n.stack = t, Apn(n, "disposable_leak");
}
function Fbr(t) {
  zet = t;
}
function qet(t) {
  return zet?.trackDisposable(t), t;
}
function LOe(t) {
  zet?.markAsDisposed(t);
}
function q4t(t, e) {
  zet?.setParent(t, e);
}
function iXy(t, e) {
  if (zet) for (const n of t) zet.setParent(n, e);
}
function nF(t) {
  return zet?.markAsSingleton(t), t;
}
function Cke(t) {
  return typeof t == "object" && t !== null && typeof t.dispose == "function" && t.dispose.length === 0;
}
function Bc(t) {
  if (ip.is(t)) {
    let e;
    for (const n of t) if (n) try {
      n.dispose();
    } catch (i) {
      (e ??= []).push(i);
    }
    if (e !== void 0) throw e.length === 1 ? e[0] : new AggregateError(e, "Encountered errors while disposing of store");
    return Array.isArray(t) ? [] : t;
  } else if (t) return t.dispose(), t;
}
function x1(...t) {
  Bc(t);
}
function bS(...t) {
  const e = On(() => Bc(t));
  return iXy(t, e), e;
}
function On(t) {
  const e = qet({
    dispose: aZ(() => {
      LOe(e), t();
    })
  });
  return e;
}
function rXy(t, e) {
  let n = !1;
  return t.then(i => {
    n || e(i);
  }), On(() => {
    n = !0;
  });
}
function sve(t, e) {
  return t.then(n => (e.isDisposed ? n.dispose() : e.add(n), n));
}
var VPo,
  Apn,
  gpd,
  vpd,
  _pd,
  Bbr,
  bpd,
  Ubr,
  ypd,
  Spd,
  kpd,
  zet,
  wpd,
  KPo,
  Cpd,
  YPo,
  Pt,
  jbr,
  at,
  ei,
  Tpd,
  $br,
  Rpn,
  Epd,
  Ipd,
  ua,
  Ve = L({
    "lifecycle.js"() {
      "use strict";

      if (E(), ho(), $4t(), hu(), Nse(), PT(), VPo = !1, Apn = void 0, gpd = t => {
        VPo = t;
      }, vpd = () => VPo, _pd = t => {
        Apn = t;
      }, Bbr = new Set(), bpd = 50, Ubr = new Set(), ypd = 50, Spd = 16, kpd = !1, zet = null, wpd = class {
        constructor() {
          this._registry = new FinalizationRegistry(nXy);
        }
        trackDisposable(t) {
          const e = Error,
            n = e.stackTraceLimit;
          e.stackTraceLimit = Spd;
          const i = new Error("CREATED via:").stack;
          e.stackTraceLimit = n, this._registry.register(t, i, t);
        }
        setParent(t, e) {
          e ? this._registry.unregister(t) : this.trackDisposable(t);
        }
        markAsDisposed(t) {
          this._registry.unregister(t);
        }
        markAsSingleton(t) {
          this._registry.unregister(t);
        }
      }, KPo = class gly {
        constructor() {
          this.livingDisposables = new Map();
        }
        getDisposableData(e) {
          let n = this.livingDisposables.get(e);
          return n || (n = {
            parent: null,
            source: null,
            isSingleton: !1,
            value: e,
            idx: gly.idx++
          }, this.livingDisposables.set(e, n)), n;
        }
        trackDisposable(e) {
          const n = this.getDisposableData(e);
          n.source || (n.source = new Error().stack);
        }
        setParent(e, n) {
          const i = this.getDisposableData(e);
          i.parent = n;
        }
        markAsDisposed(e) {
          this.livingDisposables.delete(e);
        }
        markAsSingleton(e) {
          this.getDisposableData(e).isSingleton = !0;
        }
        getRootParent(e, n) {
          const i = n.get(e);
          if (i) return i;
          const r = e.parent ? this.getRootParent(this.getDisposableData(e.parent), n) : e;
          return n.set(e, r), r;
        }
        getTrackedDisposables() {
          const e = new Map();
          return [...this.livingDisposables.entries()].filter(([, i]) => i.source !== null && !this.getRootParent(i, e).isSingleton).flatMap(([i]) => i);
        }
        computeLeakingDisposables(e = 10, n) {
          let i;
          if (n) i = n;else {
            const l = new Map(),
              c = [...this.livingDisposables.values()].filter(d => d.source !== null && !this.getRootParent(d, l).isSingleton);
            if (c.length === 0) return;
            const u = new Set(c.map(d => d.value));
            if (i = c.filter(d => !(d.parent && u.has(d.parent))), i.length === 0) throw new Error("There are cyclic diposable chains!");
          }
          if (!i) return;
          function r(l) {
            function c(d, h) {
              for (; d.length > 0 && h.some(p => typeof p == "string" ? p === d[0] : d[0].match(p));) d.shift();
            }
            const u = l.source.split(`
`).map(d => d.trim().replace("at ", "")).filter(d => d !== "");
            return c(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
          }
          const s = new Epn();
          for (const l of i) {
            const c = r(l);
            for (let u = 0; u <= c.length; u++) s.add(c.slice(0, u).join(`
`), l);
          }
          i.sort(x6(l => l.idx, Ij));
          let o = "",
            a = 0;
          for (const l of i.slice(0, e)) {
            a++;
            const c = r(l),
              u = [];
            for (let d = 0; d < c.length; d++) {
              let h = c[d];
              h = `(shared with ${s.get(c.slice(0, d + 1).join(`
`)).size}/${i.length} leaks) at ${h}`;
              const f = s.get(c.slice(0, d).join(`
`)),
                g = Hhd([...f].map(_ => r(_)[d]), _ => _);
              delete g[c[d]];
              for (const [_, b] of Object.entries(g)) u.unshift(`    - stacktraces of ${b.length} other leaks continue with ${_}`);
              u.unshift(h);
            }
            o += `


==================== Leaking disposable ${a}/${i.length}: ${l.value.constructor.name} ====================
${u.join(`
`)}
============================================================

`;
          }
          return i.length > e && (o += `


... and ${i.length - e} more leaking disposables

`), {
            leaks: i,
            details: o
          };
        }
      }, KPo.idx = 0, Cpd = KPo, kpd) {
        const t = "__is_disposable_tracked__";
        Fbr(new class {
          trackDisposable(e) {
            const n = new Error("Potentially leaked disposable").stack;
            setTimeout(() => {
              e[t] || console.log(n);
            }, 3e3);
          }
          setParent(e, n) {
            if (e && e !== at.None) try {
              e[t] = !0;
            } catch {}
          }
          markAsDisposed(e) {
            if (e && e !== at.None) try {
              e[t] = !0;
            } catch {}
          }
          markAsSingleton(e) {}
        }());
      }
      YPo = class dgu {
        constructor() {
          this._toDispose = new Set(), this._isDisposed = !1, qet(this);
        }
        dispose() {
          this._isDisposed || (LOe(this), this._isDisposed = !0, this.clear());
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
            Bc(this._toDispose);
          } finally {
            this._toDispose.clear();
          }
        }
        add(e) {
          if (!e) return e;
          if (e === this) throw new Error("Cannot register a disposable on itself!");
          if (q4t(e, this), this._isDisposed) {
            const n = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
            dgu.DISABLE_DISPOSED_WARNING || console.warn(n.stack), zPo(n);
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
          e && this._toDispose.has(e) && (this._toDispose.delete(e), q4t(e, null));
        }
        transferOut(e) {
          if (this._isDisposed) {
            const n = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
            dgu.DISABLE_DISPOSED_WARNING || console.warn(n.stack), xpn(n, "disposable_use_after_dispose");
          }
          return this.deleteAndLeak(e), e;
        }
      }, YPo.DISABLE_DISPOSED_WARNING = !1, Pt = YPo, jbr = class {
        constructor(t) {
          this._isDisposed = !1, this._value = t, qet(this), q4t(t, this);
        }
        get value() {
          if (this._value === void 0) {
            const t = new Error(this._isDisposed ? "TransferableDisposable: the held value has been disposed" : "TransferableDisposable: the held value was already transferred out");
            throw Pt.DISABLE_DISPOSED_WARNING || console.warn(t.stack), xpn(t, this._isDisposed ? "disposable_use_after_dispose" : "disposable_use_after_transfer"), t;
          }
          return this._value;
        }
        get rawValue() {
          return this._value;
        }
        transferOut() {
          const t = this.value;
          return this._value = void 0, q4t(t, null), t;
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, LOe(this), this._value?.dispose(), this._value = void 0);
        }
        [Symbol.dispose]() {
          this.dispose();
        }
      }, at = class {
        constructor() {
          this._store = new Pt(), qet(this), q4t(this._store, this);
        }
        dispose() {
          LOe(this), this._store.dispose();
        }
        _register(t) {
          if (t === this) throw new Error("Cannot register a disposable on itself!");
          return this._store.add(t);
        }
      }, at.None = Object.freeze({
        dispose() {}
      }), ei = class {
        constructor() {
          this._isDisposed = !1, qet(this);
        }
        get value() {
          return this._isDisposed ? void 0 : this._value;
        }
        set value(t) {
          if (this._isDisposed) {
            if (t) {
              const e = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
              Pt.DISABLE_DISPOSED_WARNING || console.warn(e.stack), zPo(e), t.dispose();
            }
            return;
          }
          t !== this._value && (this._value?.dispose(), t && q4t(t, this), this._value = t);
        }
        clear() {
          this.value = void 0;
        }
        dispose() {
          this._isDisposed = !0, LOe(this), this._value?.dispose(), this._value = void 0;
        }
        clearAndLeak() {
          const t = this._value;
          return this._value = void 0, t && q4t(t, null), t;
        }
      }, Tpd = class {
        constructor(t) {
          this._disposable = new ei(), this._isDisposed = !1, this._disposable.value = t;
        }
        get value() {
          return this._disposable.value;
        }
        set value(t) {
          !this._isDisposed && t === this._disposable.value || (this._disposable.value = t);
        }
        dispose() {
          this._isDisposed = !0, this._disposable.dispose();
        }
      }, $br = class {
        constructor(t) {
          this._disposable = t, this._counter = 1;
        }
        acquire() {
          return this._counter++, this;
        }
        release() {
          return --this._counter === 0 && this._disposable.dispose(), this;
        }
      }, Rpn = class {
        constructor() {
          this.references = new Map();
        }
        acquire(t, ...e) {
          let n = this.references.get(t);
          n || (n = {
            counter: 0,
            object: this.createReferencedObject(t, ...e)
          }, this.references.set(t, n));
          const {
              object: i
            } = n,
            r = aZ(() => {
              --n.counter === 0 && (this.destroyReferencedObject(t, n.object), this.references.delete(t));
            });
          return n.counter++, {
            object: i,
            dispose: r,
            [Symbol.dispose]: r
          };
        }
      }, Epd = class {
        constructor(t) {
          this.referenceCollection = t;
        }
        async acquire(t, ...e) {
          const n = this.referenceCollection.acquire(t, ...e);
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
      }, Ipd = class {
        constructor(t) {
          this.object = t;
        }
        dispose() {}
        [Symbol.dispose]() {}
      }, ua = class {
        constructor(t = new Map()) {
          this._isDisposed = !1, this._store = t, qet(this);
        }
        dispose() {
          LOe(this), this._isDisposed = !0, this.clearAndDisposeAll();
        }
        clearAndDisposeAll() {
          if (this._store.size) try {
            Bc(this._store.values());
          } finally {
            this._store.clear();
          }
        }
        has(t) {
          return this._store.has(t);
        }
        get size() {
          return this._store.size;
        }
        get(t) {
          return this._store.get(t);
        }
        set(t, e, n = !1) {
          if (this._isDisposed) {
            const i = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
            console.warn(i.stack), zPo(i);
            return;
          }
          n || this._store.get(t)?.dispose(), this._store.set(t, e);
        }
        deleteAndDispose(t) {
          this._store.get(t)?.dispose(), this._store.delete(t);
        }
        deleteAndLeak(t) {
          const e = this._store.get(t);
          return this._store.delete(t), e;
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
  Hbr,
  V9,
  WN,
  v8 = L({
    "linkedList.js"() {
      "use strict";

      E(), Hbr = class hgu {
        constructor(e) {
          this.element = e, this.next = hgu.Undefined, this.prev = hgu.Undefined;
        }
      }, Hbr.Undefined = new Hbr(void 0), V9 = Hbr, WN = class {
        constructor() {
          this._first = V9.Undefined, this._last = V9.Undefined, this._size = 0;
        }
        get size() {
          return this._size;
        }
        get first() {
          return this._first;
        }
        isEmpty() {
          return this._first === V9.Undefined;
        }
        clear() {
          let t = this._first;
          for (; t !== V9.Undefined;) {
            const e = t.next;
            t.prev = V9.Undefined, t.next = V9.Undefined, t = e;
          }
          this._first = V9.Undefined, this._last = V9.Undefined, this._size = 0;
        }
        unshift(t) {
          return this._insert(t, !1);
        }
        push(t) {
          return this._insert(t, !0);
        }
        _insert(t, e) {
          const n = new V9(t);
          if (this._first === V9.Undefined) this._first = n, this._last = n;else if (e) {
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
          if (this._first !== V9.Undefined) {
            const t = this._first.element;
            return this._remove(this._first), t;
          }
        }
        pop() {
          if (this._last !== V9.Undefined) {
            const t = this._last.element;
            return this._remove(this._last), t;
          }
        }
        remove(t) {
          this._remove(t);
        }
        _remove(t) {
          if (t.prev !== V9.Undefined && t.next !== V9.Undefined) {
            const e = t.prev;
            e.next = t.next, t.next.prev = e;
          } else t.prev === V9.Undefined && t.next === V9.Undefined ? (this._first = V9.Undefined, this._last = V9.Undefined) : t.next === V9.Undefined ? (this._last = this._last.prev, this._last.next = V9.Undefined) : t.prev === V9.Undefined && (this._first = this._first.next, this._first.prev = V9.Undefined);
          this._size -= 1;
        }
        *[Symbol.iterator]() {
          let t = this._first;
          for (; t !== V9.Undefined;) yield t.element, t = t.next;
        }
      };
    }
  }),
  xpd,
  eT,
  GN = L({
    "stopwatch.js"() {
      "use strict";

      E(), xpd = globalThis.performance && typeof globalThis.performance.now == "function", eT = class vly {
        static create(e) {
          return new vly(e);
        }
        constructor(e) {
          this._now = xpd && e === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
function Apd() {
  return (Ppd++).toString(16).padStart(3, "0");
}