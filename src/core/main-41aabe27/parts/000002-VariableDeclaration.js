var B5,
  Gm,
  Vm,
  ct,
  nT,
  bi,
  $m,
  G5,
  V5,
  bR,
  $5,
  Ge = g({
    "errors.js"() {
      "use strict";

      p(), B5 = class {
        constructor() {
          this.listeners = [], this.unexpectedErrorHandler = function (e) {
            setTimeout(() => {
              throw e.stack ? bi.isErrorNoTelemetry(e) ? new bi(e.message + `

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
      }, Gm = new B5(), Vm = "Canceled", ct = class extends Error {
        constructor() {
          if (super(Vm), this.name = this.message, $5 && typeof console < "u" && UFe()) {
            const e = new Error().stack ?? "";
            G5.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
          }
        }
      }, nT = class extends Error {
        constructor() {
          super(...arguments), this.isExpected = !0;
        }
      }, bi = class U4 extends Error {
        constructor(t) {
          super(t), this.name = "CodeExpectedError";
        }
        static fromError(t) {
          if (t instanceof U4) return t;
          const n = new U4();
          return n.message = t.message, n.stack = t.stack, n;
        }
        static isErrorNoTelemetry(t) {
          return t.name === "CodeExpectedError";
        }
      }, $m = class y5e extends Error {
        constructor(t) {
          super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, y5e.prototype);
        }
      }, G5 = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"], V5 = 5e3, bR = 0, $5 = !1;
    }
  });
function jm(e, t, n = (r, s) => r === s) {
  if (e === t) return !0;
  if (!e || !t || e.length !== t.length) return !1;
  for (let r = 0, s = e.length; r < s; r++) if (!n(e[r], t[r])) return !1;
  return !0;
}
function xFe(e, t, n) {
  return FFe(e.length, r => n(e[r], t));
}
function FFe(e, t) {
  let n = 0,
    r = e - 1;
  for (; n <= r;) {
    const s = (n + r) / 2 | 0,
      i = t(s);
    if (i < 0) n = s + 1;else if (i > 0) r = s - 1;else return s;
  }
  return -(n + 1);
}
function WFe(e, t, n) {
  if (n === 0) return [];
  const r = e.slice(0, n).sort(t);
  return BFe(e, t, r, n, e.length), r;
}
function BFe(e, t, n, r, s) {
  for (const i = n.length; r < s; r++) {
    const a = e[r];
    if (t(a, n[i - 1]) < 0) {
      n.pop();
      const o = DFe(n, l => t(a, l) < 0);
      n.splice(o, 0, a);
    }
  }
}
function bn(e) {
  return e.filter(t => !!t);
}
function si(e, t = n => n) {
  const n = new Set();
  return e.filter(r => {
    const s = t(r);
    return n.has(s) ? !1 : (n.add(s), !0);
  });
}
function j5(e, t) {
  let n;
  if (typeof t == "number") {
    let r = t;
    n = () => {
      const s = Math.sin(r++) * 179426549;
      return s - Math.floor(s);
    };
  } else n = Math.random;
  for (let r = e.length - 1; r > 0; r -= 1) {
    const s = Math.floor(n() * (r + 1)),
      i = e[r];
    e[r] = e[s], e[s] = i;
  }
}
function GFe(e) {
  return e[Math.floor(Math.random() * e.length)];
}
function VFe(e, t) {
  return (n, r) => t(e(n), e(r));
}
var RR,
  H5,
  CR,
  $n = g({
    "arrays.js"() {
      "use strict";

      p(), OFe(), Ge(), (e => {
        function t(i) {
          return i < 0;
        }
        e.isLessThan = t;
        function n(i) {
          return i <= 0;
        }
        e.isLessThanOrEqual = n;
        function r(i) {
          return i > 0;
        }
        e.isGreaterThan = r;
        function s(i) {
          return i === 0;
        }
        e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
      })(RR || (RR = {})), H5 = (e, t) => e - t, CR = class x4 {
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
          return new x4(n => this.iterate(r => t(r) ? n(r) : !0));
        }
        map(t) {
          return new x4(n => this.iterate(r => n(t(r))));
        }
        some(t) {
          let n = !1;
          return this.iterate(r => (n = t(r), !n)), n;
        }
        findFirst(t) {
          let n;
          return this.iterate(r => t(r) ? (n = r, !1) : !0), n;
        }
        findLast(t) {
          let n;
          return this.iterate(r => (t(r) && (n = r), !0)), n;
        }
        findLastMaxBy(t) {
          let n,
            r = !0;
          return this.iterate(s => ((r || RR.isGreaterThan(t(s, n))) && (r = !1, n = s), !0)), n;
        }
      }, CR.empty = new CR(e => {});
    }
  });
function $Fe(e, t) {
  const n = Object.create(null);
  for (const r of e) {
    const s = t(r);
    let i = n[s];
    i || (i = n[s] = []), i.push(r);
  }
  return n;
}
var q5,
  K5,
  jFe,
  z5 = g({
    "collections.js"() {
      "use strict";

      p(), jFe = class {
        constructor(e, t) {
          this.toKey = t, this._map = new Map(), this[q5] = "SetWithKey";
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
        [(K5 = Symbol.iterator, q5 = Symbol.toStringTag, K5)]() {
          return this.values();
        }
      };
    }
  });
function rT(e, t) {
  const n = this;
  let r = !1,
    s;
  return function () {
    if (r) return s;
    if (r = !0, t) try {
      s = e.apply(n, arguments);
    } finally {
      t();
    } else s = e.apply(n, arguments);
    return s;
  };
}
var sT = g({
  "functional.js"() {
    "use strict";

    p();
  }
});
function HFe(e) {
  const t = [];
  return e.forEach((n, r) => {
    t.push(`${r} => ${n}`);
  }), `Map(${e.size}) {${t.join(", ")}}`;
}
function qFe(e) {
  const t = [];
  return e.forEach(n => {
    t.push(n);
  }), `Set(${e.size}) {${t.join(", ")}}`;
}
function KFe(e) {
  return Array.isArray(e);
}
var Y5,
  J5,
  X5,
  Q5,
  IR,
  Xn,
  AR,
  Z5,
  eF,
  jl,
  tF,
  nF,
  mr = g({
    "map.js"() {
      "use strict";

      p(), Q5 = class {
        constructor(e, t) {
          this.uri = e, this.value = t;
        }
      }, IR = class I_ {
        constructor(t, n) {
          if (this[Y5] = "ResourceMap", t instanceof I_) this.map = new Map(t.map), this.toKey = n ?? I_.defaultToKey;else if (KFe(t)) {
            this.map = new Map(), this.toKey = n ?? I_.defaultToKey;
            for (const [r, s] of t) this.set(r, s);
          } else this.map = new Map(), this.toKey = t ?? I_.defaultToKey;
        }
        set(t, n) {
          return this.map.set(this.toKey(t), new Q5(t, n)), this;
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
          for (const [r, s] of this.map) t(s.value, s.uri, this);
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
        *[(Y5 = Symbol.toStringTag, Symbol.iterator)]() {
          for (const [, t] of this.map) yield [t.uri, t.value];
        }
      }, IR.defaultToKey = e => e.toString(), Xn = IR, AR = class {
        constructor(e, t) {
          this[J5] = "ResourceSet", !e || typeof e == "function" ? this._map = new Xn(e) : (this._map = new Xn(t), e.forEach(this.add, this));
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
          this._map.forEach((n, r) => e.call(t, r, r, this));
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
        [(J5 = Symbol.toStringTag, Symbol.iterator)]() {
          return this.keys();
        }
      }, Z5 = class {
        constructor() {
          this[X5] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
          let r = this._map.get(e);
          if (r) r.value = t, n !== 0 && this.touch(r, n);else {
            switch (r = {
              key: e,
              value: t,
              next: void 0,
              previous: void 0
            }, n) {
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
          const n = this._state;
          let r = this._head;
          for (; r;) {
            if (t ? e.bind(t)(r.value, r.key, this) : e(r.value, r.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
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
        *iterateLinked(e, t, n) {
          for (;;) {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (!t) return;
            const r = n(t);
            t = t.next, yield r;
          }
        }
        [(X5 = Symbol.toStringTag, Symbol.iterator)]() {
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
                r = e.previous;
              e === this._tail ? (r.next = void 0, this._tail = r) : (n.previous = r, r.next = n), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
            } else if (t === 2) {
              if (e === this._tail) return;
              const n = e.next,
                r = e.previous;
              e === this._head ? (n.previous = void 0, this._head = n) : (n.previous = r, r.next = n), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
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
      }, eF = class extends Z5 {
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
      }, jl = class extends eF {
        constructor(e, t = 1) {
          super(e, t);
        }
        trim(e) {
          this.trimOld(e);
        }
        set(e, t) {
          return super.set(e, t), this.checkTrim(), this;
        }
      }, tF = class {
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
          this._m1.forEach((n, r) => {
            e.call(t, n, r, this);
          });
        }
        keys() {
          return this._m1.keys();
        }
        values() {
          return this._m1.values();
        }
      }, nF = class {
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
    }
  });
function MR(e, t) {
  if (!e) throw new Error(t ? `Assertion failed (${t})` : "Assertion Failed");
}
function zFe(e, t = "unexpected state") {
  if (!e) throw typeof t == "string" ? new $m(`Assertion Failed: ${t}`) : t;
}
var iT = g({
  "assert.js"() {
    "use strict";

    p(), Ge();
  }
});
function Ln(e) {
  return typeof e == "string";
}
function Un(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function YFe(e) {
  const t = Object.getPrototypeOf(Uint8Array);
  return typeof e == "object" && e instanceof t;
}
function aT(e) {
  return typeof e == "number" && !isNaN(e);
}
function JFe(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function rF(e) {
  return e === !0 || e === !1;
}
function pa(e) {
  return typeof e > "u";
}
function Hm(e) {
  return !yr(e);
}
function yr(e) {
  return pa(e) || e === null;
}
function XFe(e, t) {
  if (!e) throw new Error(t ? `Unexpected type, expected '${t}'` : "Unexpected type");
}
function Hl(e) {
  return zFe(e != null, "Argument is `undefined` or `null`."), e;
}
function sF(e) {
  if (!Un(e)) return !1;
  for (const t in e) if (iF.call(e, t)) return !1;
  return !0;
}
function PR(e) {
  return typeof e == "function";
}
function J_t(e) {
  return e;
}
var iF,
  tt = g({
    "types.js"() {
      "use strict";

      p(), iT(), iF = Object.prototype.hasOwnProperty;
    }
  }),
  ec,
  oT = g({
    "iterator.js"() {
      "use strict";

      p(), tt(), (e => {
        function t(x) {
          return x && typeof x == "object" && typeof x[Symbol.iterator] == "function";
        }
        e.is = t;
        const n = Object.freeze([]);
        function r() {
          return n;
        }
        e.empty = r;
        function* s(x) {
          yield x;
        }
        e.single = s;
        function i(x) {
          return t(x) ? x : s(x);
        }
        e.wrap = i;
        function a(x) {
          return x || n;
        }
        e.from = a;
        function* o(x) {
          for (let X = x.length - 1; X >= 0; X--) yield x[X];
        }
        e.reverse = o;
        function l(x) {
          return !x || x[Symbol.iterator]().next().done === !0;
        }
        e.isEmpty = l;
        function d(x) {
          return x[Symbol.iterator]().next().value;
        }
        e.first = d;
        function u(x, X) {
          let G = 0;
          for (const z of x) if (X(z, G++)) return !0;
          return !1;
        }
        e.some = u;
        function m(x, X) {
          for (const G of x) if (X(G)) return G;
        }
        e.find = m;
        function* f(x, X) {
          for (const G of x) X(G) && (yield G);
        }
        e.filter = f;
        function* v(x, X) {
          let G = 0;
          for (const z of x) yield X(z, G++);
        }
        e.map = v;
        function* T(x, X) {
          let G = 0;
          for (const z of x) yield* X(z, G++);
        }
        e.flatMap = T;
        function* S(...x) {
          for (const X of x) JFe(X) ? yield* X : yield X;
        }
        e.concat = S;
        function k(x, X, G) {
          let z = G;
          for (const H of x) z = X(z, H);
          return z;
        }
        e.reduce = k;
        function y(x) {
          let X = 0;
          for (const G of x) X++;
          return X;
        }
        e.length = y;
        function* b(x, X, G = x.length) {
          for (X < -x.length && (X = 0), X < 0 && (X += x.length), G < 0 ? G += x.length : G > x.length && (G = x.length); X < G; X++) yield x[X];
        }
        e.slice = b;
        function I(x, X = Number.POSITIVE_INFINITY) {
          const G = [];
          if (X === 0) return [G, x];
          const z = x[Symbol.iterator]();
          for (let H = 0; H < X; H++) {
            const ue = z.next();
            if (ue.done) return [G, e.empty()];
            G.push(ue.value);
          }
          return [G, {
            [Symbol.iterator]() {
              return z;
            }
          }];
        }
        e.consume = I;
        async function B(x) {
          const X = [];
          for await (const G of x) X.push(G);
          return Promise.resolve(X);
        }
        e.asyncToArray = B;
      })(ec || (ec = {}));
    }
  });
function qm(e, t) {
  if (ha?.onLifecycleMisuse?.(e, t), !LR) return;
  const n = `${t}\0${e.stack ?? ""}`;
  cT.has(n) || cT.size >= oF || (cT.add(n), LR(e, t));
}
function NR(e) {
  qm(e, "disposable_post_dispose_set");
}
function QFe(e) {
  ha = e;
}
function Km(e) {
  return ha?.trackDisposable(e), e;
}
function zm(e) {
  ha?.markAsDisposed(e);
}
function Ym(e, t) {
  ha?.setParent(e, t);
}
function ZFe(e, t) {
  if (ha) for (const n of e) ha.setParent(n, t);
}
function aF(e) {
  return ha?.markAsSingleton(e), e;
}
function DR(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function wr(e) {
  if (ec.is(e)) {
    let t;
    for (const n of e) if (n) try {
      n.dispose();
    } catch (r) {
      (t ??= []).push(r);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function e3e(...e) {
  const t = ge(() => wr(e));
  return ZFe(e, t), t;
}
function ge(e) {
  const t = Km({
    dispose: rT(() => {
      zm(t), e();
    })
  });
  return t;
}
function OR(e, t) {
  return e.then(n => (t.isDisposed ? n.dispose() : t.add(n), n));
}
var LR,
  cT,
  oF,
  cF,
  ha,
  lF,
  UR,
  Te,
  Y,
  Ot,
  ii,
  j = g({
    "lifecycle.js"() {
      "use strict";

      if (p(), $n(), z5(), mr(), sT(), oT(), LR = void 0, cT = new Set(), oF = 50, cF = !1, ha = null, lF = class w5e {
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
            idx: w5e.idx++
          }, this.livingDisposables.set(t, n)), n;
        }
        trackDisposable(t) {
          const n = this.getDisposableData(t);
          n.source || (n.source = new Error().stack);
        }
        setParent(t, n) {
          const r = this.getDisposableData(t);
          r.parent = n;
        }
        markAsDisposed(t) {
          this.livingDisposables.delete(t);
        }
        markAsSingleton(t) {
          this.getDisposableData(t).isSingleton = !0;
        }
        getRootParent(t, n) {
          const r = n.get(t);
          if (r) return r;
          const s = t.parent ? this.getRootParent(this.getDisposableData(t.parent), n) : t;
          return n.set(t, s), s;
        }
        getTrackedDisposables() {
          const t = new Map();
          return [...this.livingDisposables.entries()].filter(([, r]) => r.source !== null && !this.getRootParent(r, t).isSingleton).flatMap(([r]) => r);
        }
        computeLeakingDisposables(t = 10, n) {
          let r;
          if (n) r = n;else {
            const l = new Map(),
              d = [...this.livingDisposables.values()].filter(m => m.source !== null && !this.getRootParent(m, l).isSingleton);
            if (d.length === 0) return;
            const u = new Set(d.map(m => m.value));
            if (r = d.filter(m => !(m.parent && u.has(m.parent))), r.length === 0) throw new Error("There are cyclic diposable chains!");
          }
          if (!r) return;
          function s(l) {
            function d(m, f) {
              for (; m.length > 0 && f.some(v => typeof v == "string" ? v === m[0] : m[0].match(v));) m.shift();
            }
            const u = l.source.split(`
`).map(m => m.trim().replace("at ", "")).filter(m => m !== "");
            return d(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
          }
          const i = new nF();
          for (const l of r) {
            const d = s(l);
            for (let u = 0; u <= d.length; u++) i.add(d.slice(0, u).join(`
`), l);
          }
          r.sort(VFe(l => l.idx, H5));
          let a = "",
            o = 0;
          for (const l of r.slice(0, t)) {
            o++;
            const d = s(l),
              u = [];
            for (let m = 0; m < d.length; m++) {
              let f = d[m];
              f = `(shared with ${i.get(d.slice(0, m + 1).join(`
`)).size}/${r.length} leaks) at ${f}`;
              const T = i.get(d.slice(0, m).join(`
`)),
                S = $Fe([...T].map(k => s(k)[m]), k => k);
              delete S[d[m]];
              for (const [k, y] of Object.entries(S)) u.unshift(`    - stacktraces of ${y.length} other leaks continue with ${k}`);
              u.unshift(f);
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
      }, lF.idx = 0, cF) {
        const e = "__is_disposable_tracked__";
        QFe(new class {
          trackDisposable(t) {
            const n = new Error("Potentially leaked disposable").stack;
            setTimeout(() => {
              t[e] || console.log(n);
            }, 3e3);
          }
          setParent(t, n) {
            if (t && t !== Y.None) try {
              t[e] = !0;
            } catch {}
          }
          markAsDisposed(t) {
            if (t && t !== Y.None) try {
              t[e] = !0;
            } catch {}
          }
          markAsSingleton(t) {}
        }());
      }
      UR = class F4 {
        constructor() {
          this._toDispose = new Set(), this._isDisposed = !1, Km(this);
        }
        dispose() {
          this._isDisposed || (zm(this), this._isDisposed = !0, this.clear());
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
            wr(this._toDispose);
          } finally {
            this._toDispose.clear();
          }
        }
        add(t) {
          if (!t) return t;
          if (t === this) throw new Error("Cannot register a disposable on itself!");
          if (Ym(t, this), this._isDisposed) {
            const n = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
            F4.DISABLE_DISPOSED_WARNING || console.warn(n.stack), NR(n);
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
          t && this._toDispose.has(t) && (this._toDispose.delete(t), Ym(t, null));
        }
        transferOut(t) {
          if (this._isDisposed) {
            const n = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
            F4.DISABLE_DISPOSED_WARNING || console.warn(n.stack), qm(n, "disposable_use_after_dispose");
          }
          return this.deleteAndLeak(t), t;
        }
      }, UR.DISABLE_DISPOSED_WARNING = !1, Te = UR, Y = class {
        constructor() {
          this._store = new Te(), Km(this), Ym(this._store, this);
        }
        dispose() {
          zm(this), this._store.dispose();
        }
        _register(e) {
          if (e === this) throw new Error("Cannot register a disposable on itself!");
          return this._store.add(e);
        }
      }, Y.None = Object.freeze({
        dispose() {}
      }), Ot = class {
        constructor() {
          this._isDisposed = !1, Km(this);
        }
        get value() {
          return this._isDisposed ? void 0 : this._value;
        }
        set value(e) {
          if (this._isDisposed) {
            if (e) {
              const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
              Te.DISABLE_DISPOSED_WARNING || console.warn(t.stack), NR(t), e.dispose();
            }
            return;
          }
          e !== this._value && (this._value?.dispose(), e && Ym(e, this), this._value = e);
        }
        clear() {
          this.value = void 0;
        }
        dispose() {
          this._isDisposed = !0, zm(this), this._value?.dispose(), this._value = void 0;
        }
        clearAndLeak() {
          const e = this._value;
          return this._value = void 0, e && Ym(e, null), e;
        }
      }, ii = class {
        constructor(e = new Map()) {
          this._isDisposed = !1, this._store = e, Km(this);
        }
        dispose() {
          zm(this), this._isDisposed = !0, this.clearAndDisposeAll();
        }
        clearAndDisposeAll() {
          if (this._store.size) try {
            wr(this._store.values());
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
            const r = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
            console.warn(r.stack), NR(r);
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
  lT,
  sn,
  xR,
  dF = g({
    "linkedList.js"() {
      "use strict";

      p(), lT = class W4 {
        constructor(t) {
          this.element = t, this.next = W4.Undefined, this.prev = W4.Undefined;
        }
      }, lT.Undefined = new lT(void 0), sn = lT, xR = class {
        constructor() {
          this._first = sn.Undefined, this._last = sn.Undefined, this._size = 0;
        }
        get size() {
          return this._size;
        }
        get first() {
          return this._first;
        }
        isEmpty() {
          return this._first === sn.Undefined;
        }
        clear() {
          let e = this._first;
          for (; e !== sn.Undefined;) {
            const t = e.next;
            e.prev = sn.Undefined, e.next = sn.Undefined, e = t;
          }
          this._first = sn.Undefined, this._last = sn.Undefined, this._size = 0;
        }
        unshift(e) {
          return this._insert(e, !1);
        }
        push(e) {
          return this._insert(e, !0);
        }
        _insert(e, t) {
          const n = new sn(e);
          if (this._first === sn.Undefined) this._first = n, this._last = n;else if (t) {
            const s = this._last;
            this._last = n, n.prev = s, s.next = n;
          } else {
            const s = this._first;
            this._first = n, n.next = s, s.prev = n;
          }
          this._size += 1;
          let r = !1;
          return () => {
            r || (r = !0, this._remove(n));
          };
        }
        shift() {
          if (this._first !== sn.Undefined) {
            const e = this._first.element;
            return this._remove(this._first), e;
          }
        }
        pop() {
          if (this._last !== sn.Undefined) {
            const e = this._last.element;
            return this._remove(this._last), e;
          }
        }
        remove(e) {
          this._remove(e);
        }
        _remove(e) {
          if (e.prev !== sn.Undefined && e.next !== sn.Undefined) {
            const t = e.prev;
            t.next = e.next, e.next.prev = t;
          } else e.prev === sn.Undefined && e.next === sn.Undefined ? (this._first = sn.Undefined, this._last = sn.Undefined) : e.next === sn.Undefined ? (this._last = this._last.prev, this._last.next = sn.Undefined) : e.prev === sn.Undefined && (this._first = this._first.next, this._first.prev = sn.Undefined);
          this._size -= 1;
        }
        *[Symbol.iterator]() {
          let e = this._first;
          for (; e !== sn.Undefined;) yield e.element, e = e.next;
        }
      };
    }
  }),
  uF,
  Ri,
  tc = g({
    "stopwatch.js"() {
      "use strict";

      p(), uF = globalThis.performance && typeof globalThis.performance.now == "function", Ri = class E5e {
        static create(t) {
          return new E5e(t);
        }
        constructor(t) {
          this._now = uF && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
function mF() {
  return (gF++).toString(16).padStart(3, "0");
}