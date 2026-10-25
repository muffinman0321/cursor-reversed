!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c55dc9dc-5b92-5471-a70c-47f84f2a831f");
  } catch (e) {}
}();
var gd = Object.create,
  Fl = Object.defineProperty,
  md = Object.getOwnPropertyDescriptor,
  zn = Object.getOwnPropertyNames,
  vd = Object.getPrototypeOf,
  yd = Object.prototype.hasOwnProperty,
  wd = (e, t) => function () {
    return e && (t = (0, e[zn(e)[0]])(e = 0)), t;
  },
  _d = (e, t) => function () {
    return t || (0, e[zn(e)[0]])((t = {
      exports: {}
    }).exports, t), t.exports;
  },
  Ed = (e, t, i, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let s of zn(t)) !yd.call(e, s) && s !== i && Fl(e, s, {
      get: () => t[s],
      enumerable: !(r = md(t, s)) || r.enumerable
    });
    return e;
  },
  Sd = (e, t, i) => (i = e != null ? gd(vd(e)) : {}, Ed(t || !e || !e.__esModule ? Fl(i, "default", {
    value: e,
    enumerable: !0
  }) : i, e));
function N(e, t, i, r) {
  var s = arguments.length,
    n = s < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, i) : r,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") n = Reflect.decorate(e, t, i, r);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (n = (s < 3 ? o(n) : s > 3 ? o(t, i, n) : o(t, i)) || n);
  return s > 3 && n && Object.defineProperty(t, i, n), n;
}
function x(e, t) {
  return function (i, r) {
    t(i, r, e);
  };
}
var b = wd({
    "tslib.es6.js"() {}
  }),
  bd = _d({
    "index.js"(e, t) {
      "use strict";

      b();
      function i(n, o) {
        var a = n;
        o.slice(0, -1).forEach(function (c) {
          a = a[c] || {};
        });
        var l = o[o.length - 1];
        return l in a;
      }
      function r(n) {
        return typeof n == "number" || /^0x[0-9a-f]+$/i.test(n) ? !0 : /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?$/.test(n);
      }
      function s(n, o) {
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
          return l[T].some(function (ie) {
            return a.bools[ie];
          });
        }
        Object.keys(o.alias || {}).forEach(function (T) {
          l[T] = [].concat(o.alias[T]), l[T].forEach(function (ie) {
            l[ie] = [T].concat(l[T].filter(function (Me) {
              return ie !== Me;
            }));
          });
        }), [].concat(o.string).filter(Boolean).forEach(function (T) {
          a.strings[T] = !0, l[T] && [].concat(l[T]).forEach(function (ie) {
            a.strings[ie] = !0;
          });
        });
        var h = o.default || {},
          f = {
            _: []
          };
        function d(T, ie) {
          return a.allBools && /^--[^=]+$/.test(ie) || a.strings[T] || a.bools[T] || l[T];
        }
        function p(T, ie, Me) {
          for (var B = T, at = 0; at < ie.length - 1; at++) {
            var re = ie[at];
            if (s(B, re)) return;
            B[re] === void 0 && (B[re] = {}), (B[re] === Object.prototype || B[re] === Number.prototype || B[re] === String.prototype) && (B[re] = {}), B[re] === Array.prototype && (B[re] = []), B = B[re];
          }
          var L = ie[ie.length - 1];
          s(B, L) || ((B === Object.prototype || B === Number.prototype || B === String.prototype) && (B = {}), B === Array.prototype && (B = []), B[L] === void 0 || a.bools[L] || typeof B[L] == "boolean" ? B[L] = Me : Array.isArray(B[L]) ? B[L].push(Me) : B[L] = [B[L], Me]);
        }
        function v(T, ie, Me) {
          if (!(Me && a.unknownFn && !d(T, Me) && a.unknownFn(Me) === !1)) {
            var B = !a.strings[T] && r(ie) ? Number(ie) : ie;
            p(f, T.split("."), B), (l[T] || []).forEach(function (at) {
              p(f, at.split("."), B);
            });
          }
        }
        Object.keys(a.bools).forEach(function (T) {
          v(T, h[T] === void 0 ? !1 : h[T]);
        });
        var y = [];
        n.indexOf("--") !== -1 && (y = n.slice(n.indexOf("--") + 1), n = n.slice(0, n.indexOf("--")));
        for (var E = 0; E < n.length; E++) {
          var w = n[E],
            I,
            D;
          if (/^--.+=/.test(w)) {
            var W = w.match(/^--([^=]+)=([\s\S]*)$/);
            I = W[1];
            var R = W[2];
            a.bools[I] && (R = R !== "false"), v(I, R, w);
          } else if (/^--no-.+/.test(w)) I = w.match(/^--no-(.+)/)[1], v(I, !1, w);else if (/^--.+/.test(w)) I = w.match(/^--(.+)/)[1], D = n[E + 1], D !== void 0 && !/^(-|--)[^-]/.test(D) && !a.bools[I] && !a.allBools && (!l[I] || !c(I)) ? (v(I, D, w), E += 1) : /^(true|false)$/.test(D) ? (v(I, D === "true", w), E += 1) : v(I, a.strings[I] ? "" : !0, w);else if (/^-[^-]+/.test(w)) {
            for (var C = w.slice(1, -1).split(""), F = !1, Z = 0; Z < C.length; Z++) {
              if (D = w.slice(Z + 2), D === "-") {
                v(C[Z], D, w);
                continue;
              }
              if (/[A-Za-z]/.test(C[Z]) && D[0] === "=") {
                v(C[Z], D.slice(1), w), F = !0;
                break;
              }
              if (/[A-Za-z]/.test(C[Z]) && /-?\d+(\.\d*)?(e-?\d+)?$/.test(D)) {
                v(C[Z], D, w), F = !0;
                break;
              }
              if (C[Z + 1] && C[Z + 1].match(/\W/)) {
                v(C[Z], w.slice(Z + 2), w), F = !0;
                break;
              } else v(C[Z], a.strings[C[Z]] ? "" : !0, w);
            }
            I = w.slice(-1)[0], !F && I !== "-" && (n[E + 1] && !/^(-|--)[^-]/.test(n[E + 1]) && !a.bools[I] && (!l[I] || !c(I)) ? (v(I, n[E + 1], w), E += 1) : n[E + 1] && /^(true|false)$/.test(n[E + 1]) ? (v(I, n[E + 1] === "true", w), E += 1) : v(I, a.strings[I] ? "" : !0, w));
          } else if ((!a.unknownFn || a.unknownFn(w) !== !1) && f._.push(a.strings._ || !r(w) ? w : Number(w)), o.stopEarly) {
            f._.push.apply(f._, n.slice(E + 1));
            break;
          }
        }
        return Object.keys(h).forEach(function (T) {
          i(f, T.split(".")) || (p(f, T.split("."), h[T]), (l[T] || []).forEach(function (ie) {
            p(f, ie.split("."), h[T]);
          }));
        }), o["--"] ? f["--"] = y.slice() : y.forEach(function (T) {
          f._.push(T);
        }), f;
      };
    }
  });
b();
import * as xd from "fs";
import { hostname as Id, release as Pd } from "os";
b(), b(), b(), b();
var Ml, Vl;
function Rd(e, t) {
  const i = Object.create(null);
  for (const r of e) {
    const s = t(r);
    let n = i[s];
    n || (n = i[s] = []), n.push(r);
  }
  return i;
}
var ew = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[Ml] = "SetWithKey";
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
  [(Vl = Symbol.iterator, Ml = Symbol.toStringTag, Vl)]() {
    return this.values();
  }
};
b();
var Ad = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? ji.isErrorNoTelemetry(e) ? new ji(e.message + `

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
  Wl = new Ad();
function kd(e) {
  Wl.setUnexpectedErrorHandler(e);
}
function Dd(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.code === "EPIPE" && t.syscall?.toUpperCase() === "WRITE";
}
function yt(e) {
  xi(e) || Wl.onUnexpectedError(e);
}
var Ps = "Canceled";
function xi(e) {
  return e instanceof Le ? !0 : e instanceof Error && e.name === Ps && e.message === Ps;
}
var Le = class extends Error {
  constructor() {
    if (super(Ps), this.name = this.message, Nd && typeof console < "u" && Ud()) {
      const e = new Error().stack ?? "";
      Cd.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
    }
  }
};
function $l() {
  const e = new Error(Ps);
  return e.name = e.message, e;
}
function Ld(e) {
  return e ? new Error(`Illegal argument: ${e}`) : new Error("Illegal argument");
}
function Bl(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
function q(e) {
  return e ? e.message ? e.message : e.stack ? e.stack.split(`
`)[0] : String(e) : "Error";
}
var ji = class bl extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof bl) return t;
      const i = new bl();
      return i.message = t.message, i.stack = t.stack, i;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  Td = class Gf extends Error {
    constructor(t) {
      super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, Gf.prototype);
    }
  },
  Cd = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  Od = 5e3,
  ql = 0;
function Ud() {
  const e = Date.now();
  return e < ql ? !1 : (ql = e + Od, !0);
}
var Nd = !1;
b();
function zl(e, t) {
  const i = this;
  let r = !1,
    s;
  return function () {
    if (r) return s;
    if (r = !0, t) try {
      s = e.apply(i, arguments);
    } finally {
      t();
    } else s = e.apply(i, arguments);
    return s;
  };
}
b(), b(), b();
function Fd(e, t, i = 0, r = e.length) {
  let s = i,
    n = r;
  for (; s < n;) {
    const o = Math.floor((s + n) / 2);
    t(e[o]) ? s = o + 1 : n = o;
  }
  return s - 1;
}
var Md = class Kf {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (Kf.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const r of this._array) if (this._prevFindLastPredicate(r) && !t(r)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const i = Fd(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = i + 1, i === -1 ? void 0 : this._array[i];
  }
};
Md.assertInvariants = !1;
function Hi(e, t, i = (r, s) => r === s) {
  if (e === t) return !0;
  if (!e || !t || e.length !== t.length) return !1;
  for (let r = 0, s = e.length; r < s; r++) if (!i(e[r], t[r])) return !1;
  return !0;
}
function Xi(e) {
  return e.filter(t => !!t);
}
function Gl(e) {
  return Array.isArray(e) && e.length > 0;
}
function $t(e, t = i => i) {
  const i = new Set();
  return e.filter(r => {
    const s = t(r);
    return i.has(s) ? !1 : (i.add(s), !0);
  });
}
function Kl(e, t) {
  let i;
  if (typeof t == "number") {
    let r = t;
    i = () => {
      const s = Math.sin(r++) * 179426549;
      return s - Math.floor(s);
    };
  } else i = Math.random;
  for (let r = e.length - 1; r > 0; r -= 1) {
    const s = Math.floor(i() * (r + 1)),
      n = e[r];
    e[r] = e[s], e[s] = n;
  }
}
var Gn;
(e => {
  function t(n) {
    return n < 0;
  }
  e.isLessThan = t;
  function i(n) {
    return n <= 0;
  }
  e.isLessThanOrEqual = i;
  function r(n) {
    return n > 0;
  }
  e.isGreaterThan = r;
  function s(n) {
    return n === 0;
  }
  e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(Gn || (Gn = {}));
function Vd(e, t) {
  return (i, r) => t(e(i), e(r));
}
var Wd = (e, t) => e - t,
  jl = class xl {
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
      return new xl(i => this.iterate(r => t(r) ? i(r) : !0));
    }
    map(t) {
      return new xl(i => this.iterate(r => i(t(r))));
    }
    some(t) {
      let i = !1;
      return this.iterate(r => (i = t(r), !i)), i;
    }
    findFirst(t) {
      let i;
      return this.iterate(r => t(r) ? (i = r, !1) : !0), i;
    }
    findLast(t) {
      let i;
      return this.iterate(r => (t(r) && (i = r), !0)), i;
    }
    findLastMaxBy(t) {
      let i,
        r = !0;
      return this.iterate(s => ((r || Gn.isGreaterThan(t(s, i))) && (r = !1, i = s), !0)), i;
    }
  };
jl.empty = new jl(e => {}), b();
var Hl,
  Xl,
  Ql,
  $d = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function Bd(e) {
  return Array.isArray(e);
}
var Jl = class _s {
  constructor(t, i) {
    if (this[Hl] = "ResourceMap", t instanceof _s) this.map = new Map(t.map), this.toKey = i ?? _s.defaultToKey;else if (Bd(t)) {
      this.map = new Map(), this.toKey = i ?? _s.defaultToKey;
      for (const [r, s] of t) this.set(r, s);
    } else this.map = new Map(), this.toKey = t ?? _s.defaultToKey;
  }
  set(t, i) {
    return this.map.set(this.toKey(t), new $d(t, i)), this;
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
  *[(Hl = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
Jl.defaultToKey = e => e.toString();
var Ye = Jl,
  Kn = class {
    constructor(e, t) {
      this[Xl] = "ResourceSet", !e || typeof e == "function" ? this._map = new Ye(e) : (this._map = new Ye(t), e.forEach(this.add, this));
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
      this._map.forEach((i, r) => e.call(t, r, r, this));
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
    [(Xl = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  qd = class {
    constructor() {
      this[Ql] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
      let r = this._map.get(e);
      if (r) r.value = t, i !== 0 && this.touch(r, i);else {
        switch (r = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, i) {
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
      const i = this._state;
      let r = this._head;
      for (; r;) {
        if (t ? e.bind(t)(r.value, r.key, this) : e(r.value, r.key, this), this._state !== i) throw new Error("LinkedMap got modified during iteration.");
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
    *iterateLinked(e, t, i) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!t) return;
        const r = i(t);
        t = t.next, yield r;
      }
    }
    [(Ql = Symbol.toStringTag, Symbol.iterator)]() {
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
            r = e.previous;
          e === this._tail ? (r.next = void 0, this._tail = r) : (i.previous = r, r.next = i), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const i = e.next,
            r = e.previous;
          e === this._head ? (i.previous = void 0, this._head = i) : (i.previous = r, r.next = i), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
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
  zd = class extends qd {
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
  Rs = class extends zd {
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
  Gd = class {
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
b(), b(), b();
function jn(e, t) {
  if (!e) throw new Error(t ? `Assertion failed (${t})` : "Assertion Failed");
}
function Kd(e, t = "unexpected state") {
  if (!e) throw typeof t == "string" ? new Td(`Assertion Failed: ${t}`) : t;
}
function Te(e) {
  return typeof e == "string";
}
function Ne(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function jd(e) {
  const t = Object.getPrototypeOf(Uint8Array);
  return typeof e == "object" && e instanceof t;
}
function Hn(e) {
  return typeof e == "number" && !isNaN(e);
}
function Hd(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function It(e) {
  return e === !0 || e === !1;
}
function _t(e) {
  return typeof e > "u";
}
function Xd(e) {
  return !Ze(e);
}
function Ze(e) {
  return _t(e) || e === null;
}
function Yl(e) {
  return Kd(e != null, "Argument is `undefined` or `null`."), e;
}
var Qd = Object.prototype.hasOwnProperty;
function Zl(e) {
  if (!Ne(e)) return !1;
  for (const t in e) if (Qd.call(e, t)) return !1;
  return !0;
}
function Jd(e) {
  return typeof e == "function";
}
var Ii;
(e => {
  function t(R) {
    return R && typeof R == "object" && typeof R[Symbol.iterator] == "function";
  }
  e.is = t;
  const i = Object.freeze([]);
  function r() {
    return i;
  }
  e.empty = r;
  function* s(R) {
    yield R;
  }
  e.single = s;
  function n(R) {
    return t(R) ? R : s(R);
  }
  e.wrap = n;
  function o(R) {
    return R || i;
  }
  e.from = o;
  function* a(R) {
    for (let C = R.length - 1; C >= 0; C--) yield R[C];
  }
  e.reverse = a;
  function l(R) {
    return !R || R[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = l;
  function c(R) {
    return R[Symbol.iterator]().next().value;
  }
  e.first = c;
  function h(R, C) {
    let F = 0;
    for (const Z of R) if (C(Z, F++)) return !0;
    return !1;
  }
  e.some = h;
  function f(R, C) {
    for (const F of R) if (C(F)) return F;
  }
  e.find = f;
  function* d(R, C) {
    for (const F of R) C(F) && (yield F);
  }
  e.filter = d;
  function* p(R, C) {
    let F = 0;
    for (const Z of R) yield C(Z, F++);
  }
  e.map = p;
  function* v(R, C) {
    let F = 0;
    for (const Z of R) yield* C(Z, F++);
  }
  e.flatMap = v;
  function* y(...R) {
    for (const C of R) Hd(C) ? yield* C : yield C;
  }
  e.concat = y;
  function E(R, C, F) {
    let Z = F;
    for (const T of R) Z = C(Z, T);
    return Z;
  }
  e.reduce = E;
  function w(R) {
    let C = 0;
    for (const F of R) C++;
    return C;
  }
  e.length = w;
  function* I(R, C, F = R.length) {
    for (C < -R.length && (C = 0), C < 0 && (C += R.length), F < 0 ? F += R.length : F > R.length && (F = R.length); C < F; C++) yield R[C];
  }
  e.slice = I;
  function D(R, C = Number.POSITIVE_INFINITY) {
    const F = [];
    if (C === 0) return [F, R];
    const Z = R[Symbol.iterator]();
    for (let T = 0; T < C; T++) {
      const ie = Z.next();
      if (ie.done) return [F, e.empty()];
      F.push(ie.value);
    }
    return [F, {
      [Symbol.iterator]() {
        return Z;
      }
    }];
  }
  e.consume = D;
  async function W(R) {
    const C = [];
    for await (const F of R) C.push(F);
    return Promise.resolve(C);
  }
  e.asyncToArray = W;
})(Ii || (Ii = {}));
var ec = void 0,
  Xn = new Set(),
  Yd = 50;
function Rr(e, t) {
  if (oi?.onLifecycleMisuse?.(e, t), !ec) return;
  const i = `${t}\0${e.stack ?? ""}`;
  Xn.has(i) || Xn.size >= Yd || (Xn.add(i), ec(e, t));
}
function Qn(e) {
  Rr(e, "disposable_post_dispose_set");
}
var Zd = !1,
  oi = null,
  e1 = class jf {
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
        idx: jf.idx++
      }, this.livingDisposables.set(t, i)), i;
    }
    trackDisposable(t) {
      const i = this.getDisposableData(t);
      i.source || (i.source = new Error().stack);
    }
    setParent(t, i) {
      const r = this.getDisposableData(t);
      r.parent = i;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, i) {
      const r = i.get(t);
      if (r) return r;
      const s = t.parent ? this.getRootParent(this.getDisposableData(t.parent), i) : t;
      return i.set(t, s), s;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, r]) => r.source !== null && !this.getRootParent(r, t).isSingleton).flatMap(([r]) => r);
    }
    computeLeakingDisposables(t = 10, i) {
      let r;
      if (i) r = i;else {
        const l = new Map(),
          c = [...this.livingDisposables.values()].filter(f => f.source !== null && !this.getRootParent(f, l).isSingleton);
        if (c.length === 0) return;
        const h = new Set(c.map(f => f.value));
        if (r = c.filter(f => !(f.parent && h.has(f.parent))), r.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!r) return;
      function s(l) {
        function c(f, d) {
          for (; f.length > 0 && d.some(p => typeof p == "string" ? p === f[0] : f[0].match(p));) f.shift();
        }
        const h = l.source.split(`
`).map(f => f.trim().replace("at ", "")).filter(f => f !== "");
        return c(h, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), h.reverse();
      }
      const n = new Gd();
      for (const l of r) {
        const c = s(l);
        for (let h = 0; h <= c.length; h++) n.add(c.slice(0, h).join(`
`), l);
      }
      r.sort(Vd(l => l.idx, Wd));
      let o = "",
        a = 0;
      for (const l of r.slice(0, t)) {
        a++;
        const c = s(l),
          h = [];
        for (let f = 0; f < c.length; f++) {
          let d = c[f];
          d = `(shared with ${n.get(c.slice(0, f + 1).join(`
`)).size}/${r.length} leaks) at ${d}`;
          const v = n.get(c.slice(0, f).join(`
`)),
            y = Rd([...v].map(E => s(E)[f]), E => E);
          delete y[c[f]];
          for (const [E, w] of Object.entries(y)) h.unshift(`    - stacktraces of ${w.length} other leaks continue with ${E}`);
          h.unshift(d);
        }
        o += `


==================== Leaking disposable ${a}/${r.length}: ${l.value.constructor.name} ====================
${h.join(`
`)}
============================================================

`;
      }
      return r.length > t && (o += `


... and ${r.length - t} more leaking disposables

`), {
        leaks: r,
        details: o
      };
    }
  };
e1.idx = 0;
function t1(e) {
  oi = e;
}
if (Zd) {
  const e = "__is_disposable_tracked__";
  t1(new class {
    trackDisposable(t) {
      const i = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(i);
      }, 3e3);
    }
    setParent(t, i) {
      if (t && t !== Q.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== Q.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function Ar(e) {
  return oi?.trackDisposable(e), e;
}
function kr(e) {
  oi?.markAsDisposed(e);
}
function Dr(e, t) {
  oi?.setParent(e, t);
}
function i1(e, t) {
  if (oi) for (const i of e) oi.setParent(i, t);
}
function tc(e) {
  return oi?.markAsSingleton(e), e;
}
function Jn(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function ai(e) {
  if (Ii.is(e)) {
    let t;
    for (const i of e) if (i) try {
      i.dispose();
    } catch (r) {
      (t ??= []).push(r);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function ic(...e) {
  const t = Ee(() => ai(e));
  return i1(e, t), t;
}
function Ee(e) {
  const t = Ar({
    dispose: zl(() => {
      kr(t), e();
    })
  });
  return t;
}
var rc = class Il {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, Ar(this);
  }
  dispose() {
    this._isDisposed || (kr(this), this._isDisposed = !0, this.clear());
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
      ai(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (Dr(t, this), this._isDisposed) {
      const i = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      Il.DISABLE_DISPOSED_WARNING || console.warn(i.stack), Qn(i);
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
    t && this._toDispose.has(t) && (this._toDispose.delete(t), Dr(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const i = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      Il.DISABLE_DISPOSED_WARNING || console.warn(i.stack), Rr(i, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
rc.DISABLE_DISPOSED_WARNING = !1;
var Ve = rc,
  Q = class {
    constructor() {
      this._store = new Ve(), Ar(this), Dr(this._store, this);
    }
    dispose() {
      kr(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
Q.None = Object.freeze({
  dispose() {}
});
var li = class {
    constructor() {
      this._isDisposed = !1, Ar(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          Ve.DISABLE_DISPOSED_WARNING || console.warn(t.stack), Qn(t), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && Dr(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, kr(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && Dr(e, null), e;
    }
  },
  As = class {
    constructor(e = new Map()) {
      this._isDisposed = !1, this._store = e, Ar(this);
    }
    dispose() {
      kr(this), this._isDisposed = !0, this.clearAndDisposeAll();
    }
    clearAndDisposeAll() {
      if (this._store.size) try {
        ai(this._store.values());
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
        const r = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
        console.warn(r.stack), Qn(r);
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
  };
function Yn(e, t) {
  return e.then(i => (t.isDisposed ? i.dispose() : t.add(i), i));
}
b();
var Zn = class Pl {
  constructor(t) {
    this.element = t, this.next = Pl.Undefined, this.prev = Pl.Undefined;
  }
};
Zn.Undefined = new Zn(void 0);