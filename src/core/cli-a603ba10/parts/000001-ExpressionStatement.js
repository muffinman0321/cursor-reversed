!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "9219f6d0-c243-58fd-aad7-e33bf5f772f7");
  } catch (e) {}
}();
var To = Object.create,
  wr = Object.defineProperty,
  Oo = Object.getOwnPropertyDescriptor,
  br = Object.getOwnPropertyNames,
  Lo = Object.getPrototypeOf,
  Ro = Object.prototype.hasOwnProperty,
  E = (e, t) => function () {
    return e && (t = (0, e[br(e)[0]])(e = 0)), t;
  },
  xo = (e, t) => function () {
    return t || (0, e[br(e)[0]])((t = {
      exports: {}
    }).exports, t), t.exports;
  },
  Io = (e, t) => {
    for (var r in t) wr(e, r, {
      get: t[r],
      enumerable: !0
    });
  },
  No = (e, t, r, s) => {
    if (t && typeof t == "object" || typeof t == "function") for (let i of br(t)) !Ro.call(e, i) && i !== r && wr(e, i, {
      get: () => t[i],
      enumerable: !(s = Oo(t, i)) || s.enumerable
    });
    return e;
  },
  Mo = (e, t, r) => (r = e != null ? To(Lo(e)) : {}, No(t || !e || !e.__esModule ? wr(r, "default", {
    value: e,
    enumerable: !0
  }) : r, e)),
  w = E({
    "tslib.es6.js"() {}
  });
function Fo(e, t) {
  const r = Object.create(null);
  for (const s of e) {
    const i = t(s);
    let n = r[i];
    n || (n = r[i] = []), n.push(s);
  }
  return r;
}
var rs,
  ss,
  $o,
  is = E({
    "collections.js"() {
      "use strict";

      w(), $o = class {
        constructor(e, t) {
          this.toKey = t, this._map = new Map(), this[rs] = "SetWithKey";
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
        [(ss = Symbol.iterator, rs = Symbol.toStringTag, ss)]() {
          return this.values();
        }
      };
    }
  });
function $t(e) {
  jo(e) || os.onUnexpectedError(e);
}
function jo(e) {
  return e instanceof ht ? !0 : e instanceof Error && e.name === jt && e.message === jt;
}
function Wo() {
  const e = Date.now();
  return e < Er ? !1 : (Er = e + ls, !0);
}
var ns,
  os,
  jt,
  ht,
  Cr,
  as,
  ls,
  Er,
  cs,
  Ue = E({
    "errors.js"() {
      "use strict";

      w(), ns = class {
        constructor() {
          this.listeners = [], this.unexpectedErrorHandler = function (e) {
            setTimeout(() => {
              throw e.stack ? Cr.isErrorNoTelemetry(e) ? new Cr(e.message + `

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
      }, os = new ns(), jt = "Canceled", ht = class extends Error {
        constructor() {
          if (super(jt), this.name = this.message, cs && typeof console < "u" && Wo()) {
            const e = new Error().stack ?? "";
            as.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
          }
        }
      }, Cr = class K1 extends Error {
        constructor(t) {
          super(t), this.name = "CodeExpectedError";
        }
        static fromError(t) {
          if (t instanceof K1) return t;
          const r = new K1();
          return r.message = t.message, r.stack = t.stack, r;
        }
        static isErrorNoTelemetry(t) {
          return t.name === "CodeExpectedError";
        }
      }, as = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"], ls = 5e3, Er = 0, cs = !1;
    }
  });
function Uo(e, t) {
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
var us = E({
  "functional.js"() {
    "use strict";

    w();
  }
});
function Bo(e, t, r = 0, s = e.length) {
  let i = r,
    n = s;
  for (; i < n;) {
    const a = Math.floor((i + n) / 2);
    t(e[a]) ? i = a + 1 : n = a;
  }
  return i - 1;
}
var hs,
  qo = E({
    "arraysFind.js"() {
      "use strict";

      w(), hs = class bo {
        constructor(t) {
          this._array = t, this._findLastMonotonousLastIdx = 0;
        }
        findLastMonotonous(t) {
          if (bo.assertInvariants) {
            if (this._prevFindLastPredicate) {
              for (const s of this._array) if (this._prevFindLastPredicate(s) && !t(s)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
            }
            this._prevFindLastPredicate = t;
          }
          const r = Bo(this._array, t, this._findLastMonotonousLastIdx);
          return this._findLastMonotonousLastIdx = r + 1, r === -1 ? void 0 : this._array[r];
        }
      }, hs.assertInvariants = !1;
    }
  });
function fs(e, t) {
  let r;
  if (typeof t == "number") {
    let s = t;
    r = () => {
      const i = Math.sin(s++) * 179426549;
      return i - Math.floor(i);
    };
  } else r = Math.random;
  for (let s = e.length - 1; s > 0; s -= 1) {
    const i = Math.floor(r() * (s + 1)),
      n = e[s];
    e[s] = e[i], e[i] = n;
  }
}
function Vo(e, t) {
  return (r, s) => t(e(r), e(s));
}
var Sr,
  ds,
  Ar,
  kr = E({
    "arrays.js"() {
      "use strict";

      w(), qo(), Ue(), (e => {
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
      })(Sr || (Sr = {})), ds = (e, t) => e - t, Ar = class J1 {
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
          return new J1(r => this.iterate(s => t(s) ? r(s) : !0));
        }
        map(t) {
          return new J1(r => this.iterate(s => r(t(s))));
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
          return this.iterate(i => ((s || Sr.isGreaterThan(t(i, r))) && (s = !1, r = i), !0)), r;
        }
      }, Ar.empty = new Ar(e => {});
    }
  });
function zo(e) {
  return Array.isArray(e);
}
var ps,
  ms,
  gs,
  _s,
  Pr,
  Dr,
  Go,
  ys,
  vs,
  Wt,
  ws,
  Tr = E({
    "map.js"() {
      "use strict";

      w(), _s = class {
        constructor(e, t) {
          this.uri = e, this.value = t;
        }
      }, Pr = class Rt {
        constructor(t, r) {
          if (this[ps] = "ResourceMap", t instanceof Rt) this.map = new Map(t.map), this.toKey = r ?? Rt.defaultToKey;else if (zo(t)) {
            this.map = new Map(), this.toKey = r ?? Rt.defaultToKey;
            for (const [s, i] of t) this.set(s, i);
          } else this.map = new Map(), this.toKey = t ?? Rt.defaultToKey;
        }
        set(t, r) {
          return this.map.set(this.toKey(t), new _s(t, r)), this;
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
        *[(ps = Symbol.toStringTag, Symbol.iterator)]() {
          for (const [, t] of this.map) yield [t.uri, t.value];
        }
      }, Pr.defaultToKey = e => e.toString(), Dr = Pr, Go = class {
        constructor(e, t) {
          this[ms] = "ResourceSet", !e || typeof e == "function" ? this._map = new Dr(e) : (this._map = new Dr(t), e.forEach(this.add, this));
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
        [(ms = Symbol.toStringTag, Symbol.iterator)]() {
          return this.keys();
        }
      }, ys = class {
        constructor() {
          this[gs] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
        [(gs = Symbol.toStringTag, Symbol.iterator)]() {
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
      }, vs = class extends ys {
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
      }, Wt = class extends vs {
        constructor(e, t = 1) {
          super(e, t);
        }
        trim(e) {
          this.trimOld(e);
        }
        set(e, t) {
          return super.set(e, t), this.checkTrim(), this;
        }
      }, ws = class {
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
    }
  }),
  Ho = E({
    "assert.js"() {
      "use strict";

      w(), Ue();
    }
  });
function Ko(e) {
  return typeof e == "number" && !isNaN(e);
}
function Jo(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
var Or = E({
    "types.js"() {
      "use strict";

      w(), Ho();
    }
  }),
  Lr,
  Qo = E({
    "iterator.js"() {
      "use strict";

      w(), Or(), (e => {
        function t(C) {
          return C && typeof C == "object" && typeof C[Symbol.iterator] == "function";
        }
        e.is = t;
        const r = Object.freeze([]);
        function s() {
          return r;
        }
        e.empty = s;
        function* i(C) {
          yield C;
        }
        e.single = i;
        function n(C) {
          return t(C) ? C : i(C);
        }
        e.wrap = n;
        function a(C) {
          return C || r;
        }
        e.from = a;
        function* o(C) {
          for (let _ = C.length - 1; _ >= 0; _--) yield C[_];
        }
        e.reverse = o;
        function l(C) {
          return !C || C[Symbol.iterator]().next().done === !0;
        }
        e.isEmpty = l;
        function c(C) {
          return C[Symbol.iterator]().next().value;
        }
        e.first = c;
        function h(C, _) {
          let T = 0;
          for (const I of C) if (_(I, T++)) return !0;
          return !1;
        }
        e.some = h;
        function u(C, _) {
          for (const T of C) if (_(T)) return T;
        }
        e.find = u;
        function* f(C, _) {
          for (const T of C) _(T) && (yield T);
        }
        e.filter = f;
        function* d(C, _) {
          let T = 0;
          for (const I of C) yield _(I, T++);
        }
        e.map = d;
        function* m(C, _) {
          let T = 0;
          for (const I of C) yield* _(I, T++);
        }
        e.flatMap = m;
        function* k(...C) {
          for (const _ of C) Jo(_) ? yield* _ : yield _;
        }
        e.concat = k;
        function D(C, _, T) {
          let I = T;
          for (const A of C) I = _(I, A);
          return I;
        }
        e.reduce = D;
        function P(C) {
          let _ = 0;
          for (const T of C) _++;
          return _;
        }
        e.length = P;
        function* x(C, _, T = C.length) {
          for (_ < -C.length && (_ = 0), _ < 0 && (_ += C.length), T < 0 ? T += C.length : T > C.length && (T = C.length); _ < T; _++) yield C[_];
        }
        e.slice = x;
        function O(C, _ = Number.POSITIVE_INFINITY) {
          const T = [];
          if (_ === 0) return [T, C];
          const I = C[Symbol.iterator]();
          for (let A = 0; A < _; A++) {
            const U = I.next();
            if (U.done) return [T, e.empty()];
            T.push(U.value);
          }
          return [T, {
            [Symbol.iterator]() {
              return I;
            }
          }];
        }
        e.consume = O;
        async function Z(C) {
          const _ = [];
          for await (const T of C) _.push(T);
          return Promise.resolve(_);
        }
        e.asyncToArray = Z;
      })(Lr || (Lr = {}));
    }
  });
function ft(e, t) {
  if (Le?.onLifecycleMisuse?.(e, t), !Nr) return;
  const r = `${t}\0${e.stack ?? ""}`;
  Ut.has(r) || Ut.size >= bs || (Ut.add(r), Nr(e, t));
}
function Rr(e) {
  ft(e, "disposable_post_dispose_set");
}
function Yo(e) {
  Le = e;
}
function dt(e) {
  return Le?.trackDisposable(e), e;
}
function pt(e) {
  Le?.markAsDisposed(e);
}
function mt(e, t) {
  Le?.setParent(e, t);
}
function Zo(e, t) {
  if (Le) for (const r of e) Le.setParent(r, t);
}
function Xo(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function xr(e) {
  if (Lr.is(e)) {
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
function ea(...e) {
  const t = Be(() => xr(e));
  return Zo(e, t), t;
}
function Be(e) {
  const t = dt({
    dispose: Uo(() => {
      pt(t), e();
    })
  });
  return t;
}
function Ir(e, t) {
  return e.then(r => (t.isDisposed ? r.dispose() : t.add(r), r));
}
var Nr,
  Ut,
  bs,
  Cs,
  Le,
  Es,
  Mr,
  Re,
  _e,
  Fr,
  Ss,
  et = E({
    "lifecycle.js"() {
      "use strict";

      if (w(), kr(), is(), Tr(), us(), Qo(), Nr = void 0, Ut = new Set(), bs = 50, Cs = !1, Le = null, Es = class Co {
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
            idx: Co.idx++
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
              c = [...this.livingDisposables.values()].filter(u => u.source !== null && !this.getRootParent(u, l).isSingleton);
            if (c.length === 0) return;
            const h = new Set(c.map(u => u.value));
            if (s = c.filter(u => !(u.parent && h.has(u.parent))), s.length === 0) throw new Error("There are cyclic diposable chains!");
          }
          if (!s) return;
          function i(l) {
            function c(u, f) {
              for (; u.length > 0 && f.some(d => typeof d == "string" ? d === u[0] : u[0].match(d));) u.shift();
            }
            const h = l.source.split(`
`).map(u => u.trim().replace("at ", "")).filter(u => u !== "");
            return c(h, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), h.reverse();
          }
          const n = new ws();
          for (const l of s) {
            const c = i(l);
            for (let h = 0; h <= c.length; h++) n.add(c.slice(0, h).join(`
`), l);
          }
          s.sort(Vo(l => l.idx, ds));
          let a = "",
            o = 0;
          for (const l of s.slice(0, t)) {
            o++;
            const c = i(l),
              h = [];
            for (let u = 0; u < c.length; u++) {
              let f = c[u];
              f = `(shared with ${n.get(c.slice(0, u + 1).join(`
`)).size}/${s.length} leaks) at ${f}`;
              const m = n.get(c.slice(0, u).join(`
`)),
                k = Fo([...m].map(D => i(D)[u]), D => D);
              delete k[c[u]];
              for (const [D, P] of Object.entries(k)) h.unshift(`    - stacktraces of ${P.length} other leaks continue with ${D}`);
              h.unshift(f);
            }
            a += `


==================== Leaking disposable ${o}/${s.length}: ${l.value.constructor.name} ====================
${h.join(`
`)}
============================================================

`;
          }
          return s.length > t && (a += `


... and ${s.length - t} more leaking disposables

`), {
            leaks: s,
            details: a
          };
        }
      }, Es.idx = 0, Cs) {
        const e = "__is_disposable_tracked__";
        Yo(new class {
          trackDisposable(t) {
            const r = new Error("Potentially leaked disposable").stack;
            setTimeout(() => {
              t[e] || console.log(r);
            }, 3e3);
          }
          setParent(t, r) {
            if (t && t !== _e.None) try {
              t[e] = !0;
            } catch {}
          }
          markAsDisposed(t) {
            if (t && t !== _e.None) try {
              t[e] = !0;
            } catch {}
          }
          markAsSingleton(t) {}
        }());
      }
      Mr = class Q1 {
        constructor() {
          this._toDispose = new Set(), this._isDisposed = !1, dt(this);
        }
        dispose() {
          this._isDisposed || (pt(this), this._isDisposed = !0, this.clear());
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
            xr(this._toDispose);
          } finally {
            this._toDispose.clear();
          }
        }
        add(t) {
          if (!t) return t;
          if (t === this) throw new Error("Cannot register a disposable on itself!");
          if (mt(t, this), this._isDisposed) {
            const r = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
            Q1.DISABLE_DISPOSED_WARNING || console.warn(r.stack), Rr(r);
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
          t && this._toDispose.has(t) && (this._toDispose.delete(t), mt(t, null));
        }
        transferOut(t) {
          if (this._isDisposed) {
            const r = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
            Q1.DISABLE_DISPOSED_WARNING || console.warn(r.stack), ft(r, "disposable_use_after_dispose");
          }
          return this.deleteAndLeak(t), t;
        }
      }, Mr.DISABLE_DISPOSED_WARNING = !1, Re = Mr, _e = class {
        constructor() {
          this._store = new Re(), dt(this), mt(this._store, this);
        }
        dispose() {
          pt(this), this._store.dispose();
        }
        _register(e) {
          if (e === this) throw new Error("Cannot register a disposable on itself!");
          return this._store.add(e);
        }
      }, _e.None = Object.freeze({
        dispose() {}
      }), Fr = class {
        constructor() {
          this._isDisposed = !1, dt(this);
        }
        get value() {
          return this._isDisposed ? void 0 : this._value;
        }
        set value(e) {
          if (this._isDisposed) {
            if (e) {
              const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
              Re.DISABLE_DISPOSED_WARNING || console.warn(t.stack), Rr(t), e.dispose();
            }
            return;
          }
          e !== this._value && (this._value?.dispose(), e && mt(e, this), this._value = e);
        }
        clear() {
          this.value = void 0;
        }
        dispose() {
          this._isDisposed = !0, pt(this), this._value?.dispose(), this._value = void 0;
        }
        clearAndLeak() {
          const e = this._value;
          return this._value = void 0, e && mt(e, null), e;
        }
      }, Ss = class {
        constructor(e = new Map()) {
          this._isDisposed = !1, this._store = e, dt(this);
        }
        dispose() {
          pt(this), this._isDisposed = !0, this.clearAndDisposeAll();
        }
        clearAndDisposeAll() {
          if (this._store.size) try {
            xr(this._store.values());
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
            console.warn(s.stack), Rr(s);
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
      };
    }
  }),
  $r,
  ta = E({
    "linkedList.js"() {
      "use strict";

      w(), $r = class Y1 {
        constructor(t) {
          this.element = t, this.next = Y1.Undefined, this.prev = Y1.Undefined;
        }
      }, $r.Undefined = new $r(void 0);
    }
  }),
  As,
  ks,
  ra = E({
    "stopwatch.js"() {
      "use strict";

      w(), As = globalThis.performance && typeof globalThis.performance.now == "function", ks = class Eo {
        static create(t) {
          return new Eo(t);
        }
        constructor(t) {
          this._now = As && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
function Ps() {
  return (Os++).toString(16).padStart(3, "0");
}