!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a171cfd0-3800-5f1b-8592-cba120a1c55c");
  } catch (e) {}
}();
var oa = Object.create,
  dr = Object.defineProperty,
  aa = Object.getOwnPropertyDescriptor,
  Vi = Object.getOwnPropertyNames,
  la = Object.getPrototypeOf,
  ca = Object.prototype.hasOwnProperty,
  ha = (e, t) => function () {
    return e && (t = (0, e[Vi(e)[0]])(e = 0)), t;
  },
  ua = (e, t) => function () {
    return t || (0, e[Vi(e)[0]])((t = {
      exports: {}
    }).exports, t), t.exports;
  },
  da = (e, t, i, s) => {
    if (t && typeof t == "object" || typeof t == "function") for (let r of Vi(t)) !ca.call(e, r) && r !== i && dr(e, r, {
      get: () => t[r],
      enumerable: !(s = aa(t, r)) || s.enumerable
    });
    return e;
  },
  fa = (e, t, i) => (i = e != null ? oa(la(e)) : {}, da(t || !e || !e.__esModule ? dr(i, "default", {
    value: e,
    enumerable: !0
  }) : i, e));
function v(e, t, i, s) {
  var r = arguments.length,
    n = r < 3 ? t : s === null ? s = Object.getOwnPropertyDescriptor(t, i) : s,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") n = Reflect.decorate(e, t, i, s);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (n = (r < 3 ? o(n) : r > 3 ? o(t, i, n) : o(t, i)) || n);
  return r > 3 && n && Object.defineProperty(t, i, n), n;
}
function Be(e, t) {
  return function (i, s) {
    t(i, s, e);
  };
}
var p = ha({
    "tslib.es6.js"() {}
  }),
  _a = ua({
    "index.js"(e, t) {
      "use strict";

      p();
      function i(n, o) {
        var a = n;
        o.slice(0, -1).forEach(function (c) {
          a = a[c] || {};
        });
        var l = o[o.length - 1];
        return l in a;
      }
      function s(n) {
        return typeof n == "number" || /^0x[0-9a-f]+$/i.test(n) ? !0 : /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?$/.test(n);
      }
      function r(n, o) {
        return o === "constructor" && typeof n[o] == "function" || o === "__proto__";
      }
      t.exports = function (n, o) {
        o || (o = {});
        var a = {
          bools: {},
          strings: {},
          unknownFn: null
        };
        typeof o.unknown == "function" && (a.unknownFn = o.unknown), typeof o.boolean == "boolean" && o.boolean ? a.allBools = !0 : [].concat(o.boolean).filter(Boolean).forEach(function (T) {
          a.bools[T] = !0;
        });
        var l = {};
        function c(T) {
          return l[T].some(function (J) {
            return a.bools[J];
          });
        }
        Object.keys(o.alias || {}).forEach(function (T) {
          l[T] = [].concat(o.alias[T]), l[T].forEach(function (J) {
            l[J] = [T].concat(l[T].filter(function (be) {
              return J !== be;
            }));
          });
        }), [].concat(o.string).filter(Boolean).forEach(function (T) {
          a.strings[T] = !0, l[T] && [].concat(l[T]).forEach(function (J) {
            a.strings[J] = !0;
          });
        });
        var h = o.default || {},
          u = {
            _: []
          };
        function d(T, J) {
          return a.allBools && /^--[^=]+$/.test(J) || a.strings[T] || a.bools[T] || l[T];
        }
        function f(T, J, be) {
          for (var z = T, Ke = 0; Ke < J.length - 1; Ke++) {
            var ye = J[Ke];
            if (r(z, ye)) return;
            z[ye] === void 0 && (z[ye] = {}), (z[ye] === Object.prototype || z[ye] === Number.prototype || z[ye] === String.prototype) && (z[ye] = {}), z[ye] === Array.prototype && (z[ye] = []), z = z[ye];
          }
          var b = J[J.length - 1];
          r(z, b) || ((z === Object.prototype || z === Number.prototype || z === String.prototype) && (z = {}), z === Array.prototype && (z = []), z[b] === void 0 || a.bools[b] || typeof z[b] == "boolean" ? z[b] = be : Array.isArray(z[b]) ? z[b].push(be) : z[b] = [z[b], be]);
        }
        function _(T, J, be) {
          if (!(be && a.unknownFn && !d(T, be) && a.unknownFn(be) === !1)) {
            var z = !a.strings[T] && s(J) ? Number(J) : J;
            f(u, T.split("."), z), (l[T] || []).forEach(function (Ke) {
              f(u, Ke.split("."), z);
            });
          }
        }
        Object.keys(a.bools).forEach(function (T) {
          _(T, h[T] === void 0 ? !1 : h[T]);
        });
        var E = [];
        n.indexOf("--") !== -1 && (E = n.slice(n.indexOf("--") + 1), n = n.slice(0, n.indexOf("--")));
        for (var g = 0; g < n.length; g++) {
          var y = n[g],
            R,
            U;
          if (/^--.+=/.test(y)) {
            var lt = y.match(/^--([^=]+)=([\s\S]*)$/);
            R = lt[1];
            var I = lt[2];
            a.bools[R] && (I = I !== "false"), _(R, I, y);
          } else if (/^--no-.+/.test(y)) R = y.match(/^--no-(.+)/)[1], _(R, !1, y);else if (/^--.+/.test(y)) R = y.match(/^--(.+)/)[1], U = n[g + 1], U !== void 0 && !/^(-|--)[^-]/.test(U) && !a.bools[R] && !a.allBools && (!l[R] || !c(R)) ? (_(R, U, y), g += 1) : /^(true|false)$/.test(U) ? (_(R, U === "true", y), g += 1) : _(R, a.strings[R] ? "" : !0, y);else if (/^-[^-]+/.test(y)) {
            for (var D = y.slice(1, -1).split(""), B = !1, j = 0; j < D.length; j++) {
              if (U = y.slice(j + 2), U === "-") {
                _(D[j], U, y);
                continue;
              }
              if (/[A-Za-z]/.test(D[j]) && U[0] === "=") {
                _(D[j], U.slice(1), y), B = !0;
                break;
              }
              if (/[A-Za-z]/.test(D[j]) && /-?\d+(\.\d*)?(e-?\d+)?$/.test(U)) {
                _(D[j], U, y), B = !0;
                break;
              }
              if (D[j + 1] && D[j + 1].match(/\W/)) {
                _(D[j], y.slice(j + 2), y), B = !0;
                break;
              } else _(D[j], a.strings[D[j]] ? "" : !0, y);
            }
            R = y.slice(-1)[0], !B && R !== "-" && (n[g + 1] && !/^(-|--)[^-]/.test(n[g + 1]) && !a.bools[R] && (!l[R] || !c(R)) ? (_(R, n[g + 1], y), g += 1) : n[g + 1] && /^(true|false)$/.test(n[g + 1]) ? (_(R, n[g + 1] === "true", y), g += 1) : _(R, a.strings[R] ? "" : !0, y));
          } else if ((!a.unknownFn || a.unknownFn(y) !== !1) && u._.push(a.strings._ || !s(y) ? y : Number(y)), o.stopEarly) {
            u._.push.apply(u._, n.slice(g + 1));
            break;
          }
        }
        return Object.keys(h).forEach(function (T) {
          i(u, T.split(".")) || (f(u, T.split("."), h[T]), (l[T] || []).forEach(function (J) {
            f(u, J.split("."), h[T]);
          }));
        }), o["--"] ? u["--"] = E.slice() : E.forEach(function (T) {
          u._.push(T);
        }), u;
      };
    }
  });
p(), p(), p(), p();
var ht = class {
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
p(), p();
var pa = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? ut.isErrorNoTelemetry(e) ? new ut(e.message + `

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
  ma = new pa();
function di(e) {
  ga(e) || ma.onUnexpectedError(e);
}
var Ki = "Canceled";
function ga(e) {
  return e instanceof $e ? !0 : e instanceof Error && e.name === Ki && e.message === Ki;
}
var $e = class extends Error {
  constructor() {
    if (super(Ki), this.name = this.message, Ea && typeof console < "u" && ba()) {
      const e = new Error().stack ?? "";
      ya.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
    }
  }
};
function va(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
var ut = class ir extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof ir) return t;
      const i = new ir();
      return i.message = t.message, i.stack = t.stack, i;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  ya = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  wa = 5e3,
  fr = 0;
function ba() {
  const e = Date.now();
  return e < fr ? !1 : (fr = e + wa, !0);
}
var Ea = !1;
p(), p(), p();
function Sa(e, t, i = 0, s = e.length) {
  let r = i,
    n = s;
  for (; r < n;) {
    const o = Math.floor((r + n) / 2);
    t(e[o]) ? r = o + 1 : n = o;
  }
  return r - 1;
}
var ka = class Bo {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (Bo.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const s of this._array) if (this._prevFindLastPredicate(s) && !t(s)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const i = Sa(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = i + 1, i === -1 ? void 0 : this._array[i];
  }
};
ka.assertInvariants = !1;
function La(e) {
  return e.filter(t => !!t);
}
function _r(e, t) {
  let i;
  if (typeof t == "number") {
    let s = t;
    i = () => {
      const r = Math.sin(s++) * 179426549;
      return r - Math.floor(r);
    };
  } else i = Math.random;
  for (let s = e.length - 1; s > 0; s -= 1) {
    const r = Math.floor(i() * (s + 1)),
      n = e[s];
    e[s] = e[r], e[r] = n;
  }
}
function xa(e) {
  return e[Math.floor(Math.random() * e.length)];
}
var ji;
(e => {
  function t(n) {
    return n < 0;
  }
  e.isLessThan = t;
  function i(n) {
    return n <= 0;
  }
  e.isLessThanOrEqual = i;
  function s(n) {
    return n > 0;
  }
  e.isGreaterThan = s;
  function r(n) {
    return n === 0;
  }
  e.isNeitherLessOrGreaterThan = r, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(ji || (ji = {}));
function Ia(e, t) {
  return (i, s) => t(e(i), e(s));
}
var Da = (e, t) => e - t,
  pr = class sr {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(i => (t(i), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(i => (t.push(i), !0)), t;
    }
    filter(t) {
      return new sr(i => this.iterate(s => t(s) ? i(s) : !0));
    }
    map(t) {
      return new sr(i => this.iterate(s => i(t(s))));
    }
    some(t) {
      let i = !1;
      return this.iterate(s => (i = t(s), !i)), i;
    }
    findFirst(t) {
      let i;
      return this.iterate(s => t(s) ? (i = s, !1) : !0), i;
    }
    findLast(t) {
      let i;
      return this.iterate(s => (t(s) && (i = s), !0)), i;
    }
    findLastMaxBy(t) {
      let i,
        s = !0;
      return this.iterate(r => ((s || ji.isGreaterThan(t(r, i))) && (s = !1, i = r), !0)), i;
    }
  };
pr.empty = new pr(e => {}), p();
var mr, gr;
function Ra(e, t) {
  const i = Object.create(null);
  for (const s of e) {
    const r = t(s);
    let n = i[r];
    n || (n = i[r] = []), n.push(s);
  }
  return i;
}
var Iu = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[mr] = "SetWithKey";
    for (const i of e) this.add(i);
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
    this._map.forEach(i => e.call(t, i, i, this));
  }
  [(gr = Symbol.iterator, mr = Symbol.toStringTag, gr)]() {
    return this.values();
  }
};
p();
var vr,
  yr,
  wr,
  Ta = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function Aa(e) {
  return Array.isArray(e);
}
var br = class ri {
  constructor(t, i) {
    if (this[vr] = "ResourceMap", t instanceof ri) this.map = new Map(t.map), this.toKey = i ?? ri.defaultToKey;else if (Aa(t)) {
      this.map = new Map(), this.toKey = i ?? ri.defaultToKey;
      for (const [s, r] of t) this.set(s, r);
    } else this.map = new Map(), this.toKey = t ?? ri.defaultToKey;
  }
  set(t, i) {
    return this.map.set(this.toKey(t), new Ta(t, i)), this;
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
  forEach(t, i) {
    typeof i < "u" && (t = t.bind(i));
    for (const [s, r] of this.map) t(r.value, r.uri, this);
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
  *[(vr = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
br.defaultToKey = e => e.toString();
var Xi = br,
  Du = class {
    constructor(e, t) {
      this[yr] = "ResourceSet", !e || typeof e == "function" ? this._map = new Xi(e) : (this._map = new Xi(t), e.forEach(this.add, this));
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
      this._map.forEach((i, s) => e.call(t, s, s, this));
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
    [(yr = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  Pa = class {
    constructor() {
      this[wr] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
      const i = this._map.get(e);
      if (i) return t !== 0 && this.touch(i, t), i.value;
    }
    set(e, t, i = 0) {
      let s = this._map.get(e);
      if (s) s.value = t, i !== 0 && this.touch(s, i);else {
        switch (s = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, i) {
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
      const i = this._state;
      let s = this._head;
      for (; s;) {
        if (t ? e.bind(t)(s.value, s.key, this) : e(s.value, s.key, this), this._state !== i) throw new Error("LinkedMap got modified during iteration.");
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
    *iterateLinked(e, t, i) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!t) return;
        const s = i(t);
        t = t.next, yield s;
      }
    }
    [(wr = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._head,
        i = this.size;
      for (; t && i > e;) this._map.delete(t.key), t = t.next, i--;
      this._head = t, this._size = i, t && (t.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._tail,
        i = this.size;
      for (; t && i > e;) this._map.delete(t.key), t = t.previous, i--;
      this._tail = t, this._size = i, t && (t.next = void 0), this._state++;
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
          i = e.previous;
        if (!t || !i) throw new Error("Invalid list");
        t.previous = i, i.next = t;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, t) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(t !== 1 && t !== 2)) {
        if (t === 1) {
          if (e === this._head) return;
          const i = e.next,
            s = e.previous;
          e === this._tail ? (s.next = void 0, this._tail = s) : (i.previous = s, s.next = i), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const i = e.next,
            s = e.previous;
          e === this._head ? (i.previous = void 0, this._head = i) : (i.previous = s, s.next = i), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      const e = [];
      return this.forEach((t, i) => {
        e.push([i, t]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (const [t, i] of e) this.set(t, i);
    }
  },
  Ca = class extends Pa {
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
  Er = class extends Ca {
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
  Ma = class {
    constructor() {
      this.map = new Map();
    }
    add(e, t) {
      let i = this.map.get(e);
      i || (i = new Set(), this.map.set(e, i)), i.add(t);
    }
    delete(e, t) {
      const i = this.map.get(e);
      i && (i.delete(t), i.size === 0 && this.map.delete(e));
    }
    forEach(e, t) {
      const i = this.map.get(e);
      i && i.forEach(t);
    }
    get(e) {
      const t = this.map.get(e);
      return t || new Set();
    }
  };
function Oa(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [i, s] of e) if (!t.has(i) || t.get(i) !== s) return !1;
  for (const [i] of t) if (!e.has(i)) return !1;
  return !0;
}
p();
function Yi(e, t) {
  const i = this;
  let s = !1,
    r;
  return function () {
    if (s) return r;
    if (s = !0, t) try {
      r = e.apply(i, arguments);
    } finally {
      t();
    } else r = e.apply(i, arguments);
    return r;
  };
}
p(), p(), p();
function Qi(e, t) {
  if (!e) throw new Error(t ? `Assertion failed (${t})` : "Assertion Failed");
}
function dt(e) {
  return typeof e == "string";
}
function Ua(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function Sr(e) {
  return typeof e == "number" && !isNaN(e);
}
function Na(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function Fa(e) {
  return typeof e > "u";
}
function Ba(e) {
  return Fa(e) || e === null;
}
function $a(e, t) {
  if (!e) throw new Error(t ? `Unexpected type, expected '${t}'` : "Unexpected type");
}
function Ji(e) {
  return typeof e == "function";
}
var Zi;
(e => {
  function t(I) {
    return I && typeof I == "object" && typeof I[Symbol.iterator] == "function";
  }
  e.is = t;
  const i = Object.freeze([]);
  function s() {
    return i;
  }
  e.empty = s;
  function* r(I) {
    yield I;
  }
  e.single = r;
  function n(I) {
    return t(I) ? I : r(I);
  }
  e.wrap = n;
  function o(I) {
    return I || i;
  }
  e.from = o;
  function* a(I) {
    for (let D = I.length - 1; D >= 0; D--) yield I[D];
  }
  e.reverse = a;
  function l(I) {
    return !I || I[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = l;
  function c(I) {
    return I[Symbol.iterator]().next().value;
  }
  e.first = c;
  function h(I, D) {
    let B = 0;
    for (const j of I) if (D(j, B++)) return !0;
    return !1;
  }
  e.some = h;
  function u(I, D) {
    for (const B of I) if (D(B)) return B;
  }
  e.find = u;
  function* d(I, D) {
    for (const B of I) D(B) && (yield B);
  }
  e.filter = d;
  function* f(I, D) {
    let B = 0;
    for (const j of I) yield D(j, B++);
  }
  e.map = f;
  function* _(I, D) {
    let B = 0;
    for (const j of I) yield* D(j, B++);
  }
  e.flatMap = _;
  function* E(...I) {
    for (const D of I) Na(D) ? yield* D : yield D;
  }
  e.concat = E;
  function g(I, D, B) {
    let j = B;
    for (const T of I) j = D(j, T);
    return j;
  }
  e.reduce = g;
  function y(I) {
    let D = 0;
    for (const B of I) D++;
    return D;
  }
  e.length = y;
  function* R(I, D, B = I.length) {
    for (D < -I.length && (D = 0), D < 0 && (D += I.length), B < 0 ? B += I.length : B > I.length && (B = I.length); D < B; D++) yield I[D];
  }
  e.slice = R;
  function U(I, D = Number.POSITIVE_INFINITY) {
    const B = [];
    if (D === 0) return [B, I];
    const j = I[Symbol.iterator]();
    for (let T = 0; T < D; T++) {
      const J = j.next();
      if (J.done) return [B, e.empty()];
      B.push(J.value);
    }
    return [B, {
      [Symbol.iterator]() {
        return j;
      }
    }];
  }
  e.consume = U;
  async function lt(I) {
    const D = [];
    for await (const B of I) D.push(B);
    return Promise.resolve(D);
  }
  e.asyncToArray = lt;
})(Zi || (Zi = {}));
var kr = void 0,
  es = new Set(),
  Ha = 50;
function Lt(e, t) {
  if (He?.onLifecycleMisuse?.(e, t), !kr) return;
  const i = `${t}\0${e.stack ?? ""}`;
  es.has(i) || es.size >= Ha || (es.add(i), kr(e, t));
}
function ts(e) {
  Lt(e, "disposable_post_dispose_set");
}
var qa = !1,
  He = null,
  Wa = class $o {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(t) {
      let i = this.livingDisposables.get(t);
      return i || (i = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: t,
        idx: $o.idx++
      }, this.livingDisposables.set(t, i)), i;
    }
    trackDisposable(t) {
      const i = this.getDisposableData(t);
      i.source || (i.source = new Error().stack);
    }
    setParent(t, i) {
      const s = this.getDisposableData(t);
      s.parent = i;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, i) {
      const s = i.get(t);
      if (s) return s;
      const r = t.parent ? this.getRootParent(this.getDisposableData(t.parent), i) : t;
      return i.set(t, r), r;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, s]) => s.source !== null && !this.getRootParent(s, t).isSingleton).flatMap(([s]) => s);
    }
    computeLeakingDisposables(t = 10, i) {
      let s;
      if (i) s = i;else {
        const l = new Map(),
          c = [...this.livingDisposables.values()].filter(u => u.source !== null && !this.getRootParent(u, l).isSingleton);
        if (c.length === 0) return;
        const h = new Set(c.map(u => u.value));
        if (s = c.filter(u => !(u.parent && h.has(u.parent))), s.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!s) return;
      function r(l) {
        function c(u, d) {
          for (; u.length > 0 && d.some(f => typeof f == "string" ? f === u[0] : u[0].match(f));) u.shift();
        }
        const h = l.source.split(`
`).map(u => u.trim().replace("at ", "")).filter(u => u !== "");
        return c(h, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), h.reverse();
      }
      const n = new Ma();
      for (const l of s) {
        const c = r(l);
        for (let h = 0; h <= c.length; h++) n.add(c.slice(0, h).join(`
`), l);
      }
      s.sort(Ia(l => l.idx, Da));
      let o = "",
        a = 0;
      for (const l of s.slice(0, t)) {
        a++;
        const c = r(l),
          h = [];
        for (let u = 0; u < c.length; u++) {
          let d = c[u];
          d = `(shared with ${n.get(c.slice(0, u + 1).join(`
`)).size}/${s.length} leaks) at ${d}`;
          const _ = n.get(c.slice(0, u).join(`
`)),
            E = Ra([..._].map(g => r(g)[u]), g => g);
          delete E[c[u]];
          for (const [g, y] of Object.entries(E)) h.unshift(`    - stacktraces of ${y.length} other leaks continue with ${g}`);
          h.unshift(d);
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
Wa.idx = 0;
function Ga(e) {
  He = e;
}
if (qa) {
  const e = "__is_disposable_tracked__";
  Ga(new class {
    trackDisposable(t) {
      const i = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(i);
      }, 3e3);
    }
    setParent(t, i) {
      if (t && t !== X.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== X.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function xt(e) {
  return He?.trackDisposable(e), e;
}
function It(e) {
  He?.markAsDisposed(e);
}
function Dt(e, t) {
  He?.setParent(e, t);
}
function za(e, t) {
  if (He) for (const i of e) He.setParent(i, t);
}
function Lr(e) {
  return He?.markAsSingleton(e), e;
}
function Va(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function je(e) {
  if (Zi.is(e)) {
    let t;
    for (const i of e) if (i) try {
      i.dispose();
    } catch (s) {
      (t ??= []).push(s);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function Ka(...e) {
  const t = _e(() => je(e));
  return za(e, t), t;
}
function _e(e) {
  const t = xt({
    dispose: Yi(() => {
      It(t), e();
    })
  });
  return t;
}
var xr = class rr {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, xt(this);
  }
  dispose() {
    this._isDisposed || (It(this), this._isDisposed = !0, this.clear());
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
      je(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (Dt(t, this), this._isDisposed) {
      const i = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      rr.DISABLE_DISPOSED_WARNING || console.warn(i.stack), ts(i);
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
    t && this._toDispose.has(t) && (this._toDispose.delete(t), Dt(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const i = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      rr.DISABLE_DISPOSED_WARNING || console.warn(i.stack), Lt(i, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
xr.DISABLE_DISPOSED_WARNING = !1;
var Ee = xr,
  X = class {
    constructor() {
      this._store = new Ee(), xt(this), Dt(this._store, this);
    }
    dispose() {
      It(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
X.None = Object.freeze({
  dispose() {}
});
var Xe = class {
    constructor() {
      this._isDisposed = !1, xt(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          Ee.DISABLE_DISPOSED_WARNING || console.warn(t.stack), ts(t), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && Dt(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, It(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && Dt(e, null), e;
    }
  },
  ja = class {
    constructor(e) {
      this._disposable = new Xe(), this._isDisposed = !1, this._disposable.value = e;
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
  },
  Xa = class {
    constructor(e = new Map()) {
      this._isDisposed = !1, this._store = e, xt(this);
    }
    dispose() {
      It(this), this._isDisposed = !0, this.clearAndDisposeAll();
    }
    clearAndDisposeAll() {
      if (this._store.size) try {
        je(this._store.values());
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
    set(e, t, i = !1) {
      if (this._isDisposed) {
        const s = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
        console.warn(s.stack), ts(s);
        return;
      }
      i || this._store.get(e)?.dispose(), this._store.set(e, t);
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
  },
  Rt = typeof Buffer < "u",
  Ya = new ht(() => new Uint8Array(256)),
  ft,
  is,
  Qa = 512 * 1024,
  Ye = null,
  ss = !1,
  Ir = !1,
  Ja = 1 / 0,
  Dr,
  Za = 1 / 0,
  Rr;
function Tr(e, t) {
  if (Rr && e.byteLength >= Za) try {
    Rr({
      buffer: e,
      byteLength: e.byteLength,
      source: t
    });
  } catch {}
}