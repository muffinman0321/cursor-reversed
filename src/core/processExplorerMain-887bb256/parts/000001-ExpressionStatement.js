!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b8f0f25f-9a77-529a-974c-d144181503ed");
  } catch (e) {}
}();
function pe(e, t, i, s) {
  var n = arguments.length,
    r = n < 3 ? t : s === null ? s = Object.getOwnPropertyDescriptor(t, i) : s,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(e, t, i, s);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (r = (n < 3 ? o(r) : n > 3 ? o(t, i, r) : o(t, i)) || r);
  return n > 3 && r && Object.defineProperty(t, i, r), r;
}
function Xu(e, t) {
  return function (i, s) {
    t(i, s, e);
  };
}
function Zu() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function Dl() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var Qu = Dl() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function El(e, t) {
  let i;
  return t.length === 0 ? i = e : i = e.replace(/\{(\d+)\}/g, (s, n) => {
    const r = parseInt(n, 10),
      o = t[r];
    let a = s;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), Qu && (i = "\uFF3B" + i.replace(/[aouei]/g, "$&$&") + "\uFF3D"), i;
}
function W(e, t, ...i) {
  return El(typeof e == "number" ? Ju(e, t) : t, i);
}
function Ju(e, t) {
  const i = Zu()?.[e];
  if (typeof i != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return i;
}
var A = window;
function e1(e, t) {
  const i = e;
  typeof i.vscodeWindowId != "number" && Object.defineProperty(i, "vscodeWindowId", {
    get: () => t
  });
}
var kl, Tl;
function t1(e, t) {
  const i = Object.create(null);
  for (const s of e) {
    const n = t(s);
    let r = i[n];
    r || (r = i[n] = []), r.push(s);
  }
  return i;
}
var V5 = class {
    constructor(e, t) {
      this.toKey = t, this._map = new Map(), this[kl] = "SetWithKey";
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
    [(Tl = Symbol.iterator, kl = Symbol.toStringTag, Tl)]() {
      return this.values();
    }
  },
  i1 = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? ms.isErrorNoTelemetry(e) ? new ms(e.message + `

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
  Al = new i1();
function gn(e) {
  Al.onUnexpectedError(e);
}
function vt(e) {
  s1(e) || Al.onUnexpectedError(e);
}
var Nr = "Canceled";
function s1(e) {
  return e instanceof Et ? !0 : e instanceof Error && e.name === Nr && e.message === Nr;
}
var Et = class extends Error {
  constructor() {
    if (super(Nr), this.name = this.message, l1 && typeof console < "u" && a1()) {
      const e = new Error().stack ?? "";
      r1.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
    }
  }
};
function n1(e) {
  return e ? new Error(`Illegal argument: ${e}`) : new Error("Illegal argument");
}
var ms = class Ua extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof Ua) return t;
      const i = new Ua();
      return i.message = t.message, i.stack = t.stack, i;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  st = class xu extends Error {
    constructor(t) {
      super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, xu.prototype);
    }
  },
  r1 = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  o1 = 5e3,
  xl = 0;
function a1() {
  const e = Date.now();
  return e < xl ? !1 : (xl = e + o1, !0);
}
var l1 = !1;
function Nl(e, t) {
  const i = this;
  let s = !1,
    n;
  return function () {
    if (s) return n;
    if (s = !0, t) try {
      n = e.apply(i, arguments);
    } finally {
      t();
    } else n = e.apply(i, arguments);
    return n;
  };
}
function c1(e, t, i = 0, s = e.length) {
  let n = i,
    r = s;
  for (; n < r;) {
    const o = Math.floor((n + r) / 2);
    t(e[o]) ? n = o + 1 : r = o;
  }
  return n - 1;
}
var h1 = class Nu {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (Nu.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const s of this._array) if (this._prevFindLastPredicate(s) && !t(s)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const i = c1(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = i + 1, i === -1 ? void 0 : this._array[i];
  }
};
h1.assertInvariants = !1;
function d1(e) {
  if (e.length === 0) throw new Error("Invalid tail call");
  return [e.slice(0, e.length - 1), e[e.length - 1]];
}
function vs(e, t, i = (s, n) => s === n) {
  if (e === t) return !0;
  if (!e || !t || e.length !== t.length) return !1;
  for (let s = 0, n = e.length; s < n; s++) if (!i(e[s], t[s])) return !1;
  return !0;
}
function u1(e, t, i) {
  return f1(e.length, s => i(e[s], t));
}
function f1(e, t) {
  let i = 0,
    s = e - 1;
  for (; i <= s;) {
    const n = (i + s) / 2 | 0,
      r = t(n);
    if (r < 0) i = n + 1;else if (r > 0) s = n - 1;else return n;
  }
  return -(i + 1);
}
function Ir(e, t = i => i) {
  const i = new Set();
  return e.filter(s => {
    const n = t(s);
    return i.has(n) ? !1 : (i.add(n), !0);
  });
}
function Lr(e, t) {
  let i = typeof t == "number" ? e : 0;
  typeof t == "number" ? i = e : (i = 0, t = e);
  const s = [];
  if (i <= t) for (let n = i; n < t; n++) s.push(n);else for (let n = i; n > t; n--) s.push(n);
  return s;
}
function Il(e, t) {
  let i;
  if (typeof t == "number") {
    let s = t;
    i = () => {
      const n = Math.sin(s++) * 179426549;
      return n - Math.floor(n);
    };
  } else i = Math.random;
  for (let s = e.length - 1; s > 0; s -= 1) {
    const n = Math.floor(i() * (s + 1)),
      r = e[s];
    e[s] = e[n], e[n] = r;
  }
}
function Ll(e, t, i) {
  const s = Rl(e, t),
    n = e.length,
    r = i.length;
  e.length = n + r;
  for (let o = n - 1; o >= s; o--) e[o + r] = e[o];
  for (let o = 0; o < r; o++) e[o + s] = i[o];
}
function Rr(e, t, i, s) {
  const n = Rl(e, t);
  let r = e.splice(n, i);
  return r === void 0 && (r = []), Ll(e, n, s), r;
}
function Rl(e, t) {
  return t < 0 ? Math.max(t + e.length, 0) : Math.min(t, e.length);
}
var Mr;
(e => {
  function t(r) {
    return r < 0;
  }
  e.isLessThan = t;
  function i(r) {
    return r <= 0;
  }
  e.isLessThanOrEqual = i;
  function s(r) {
    return r > 0;
  }
  e.isGreaterThan = s;
  function n(r) {
    return r === 0;
  }
  e.isNeitherLessOrGreaterThan = n, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(Mr || (Mr = {}));
function p1(e, t) {
  return (i, s) => t(e(i), e(s));
}
var g1 = (e, t) => e - t,
  Ml = class $a {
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
      return new $a(i => this.iterate(s => t(s) ? i(s) : !0));
    }
    map(t) {
      return new $a(i => this.iterate(s => i(t(s))));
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
      return this.iterate(n => ((s || Mr.isGreaterThan(t(n, i))) && (s = !1, i = n), !0)), i;
    }
  };
Ml.empty = new Ml(e => {});
var Pl,
  Ol,
  Fl,
  m1 = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function v1(e) {
  return Array.isArray(e);
}
var Bl = class tn {
  constructor(t, i) {
    if (this[Pl] = "ResourceMap", t instanceof tn) this.map = new Map(t.map), this.toKey = i ?? tn.defaultToKey;else if (v1(t)) {
      this.map = new Map(), this.toKey = i ?? tn.defaultToKey;
      for (const [s, n] of t) this.set(s, n);
    } else this.map = new Map(), this.toKey = t ?? tn.defaultToKey;
  }
  set(t, i) {
    return this.map.set(this.toKey(t), new m1(t, i)), this;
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
    for (const [s, n] of this.map) t(n.value, n.uri, this);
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
  *[(Pl = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
Bl.defaultToKey = e => e.toString();
var Hl = Bl,
  G5 = class {
    constructor(e, t) {
      this[Ol] = "ResourceSet", !e || typeof e == "function" ? this._map = new Hl(e) : (this._map = new Hl(t), e.forEach(this.add, this));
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
    [(Ol = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  b1 = class {
    constructor() {
      this[Fl] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
    [(Fl = Symbol.toStringTag, Symbol.iterator)]() {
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
  y1 = class extends b1 {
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
  w1 = class extends y1 {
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
  Ul = class {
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
function Pr(e, t) {
  if (!e) throw new Error(t ? `Assertion failed (${t})` : "Assertion Failed");
}
function $l(e) {
  if (!e()) {
    debugger;
    e(), vt(new st("Assertion Failed"));
  }
}
function bs(e) {
  return typeof e == "string";
}
function zl(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function Or(e) {
  return typeof e == "number" && !isNaN(e);
}
function _1(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function S1(e) {
  return typeof e > "u";
}
function ys(e) {
  return !mn(e);
}
function mn(e) {
  return S1(e) || e === null;
}
function C1(e, t) {
  if (!e) throw new Error(t ? `Unexpected type, expected '${t}'` : "Unexpected type");
}
function Fr(e) {
  return typeof e == "function";
}
var Re;
(e => {
  function t(w) {
    return w && typeof w == "object" && typeof w[Symbol.iterator] == "function";
  }
  e.is = t;
  const i = Object.freeze([]);
  function s() {
    return i;
  }
  e.empty = s;
  function* n(w) {
    yield w;
  }
  e.single = n;
  function r(w) {
    return t(w) ? w : n(w);
  }
  e.wrap = r;
  function o(w) {
    return w || i;
  }
  e.from = o;
  function* a(w) {
    for (let S = w.length - 1; S >= 0; S--) yield w[S];
  }
  e.reverse = a;
  function c(w) {
    return !w || w[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = c;
  function h(w) {
    return w[Symbol.iterator]().next().value;
  }
  e.first = h;
  function d(w, S) {
    let I = 0;
    for (const P of w) if (S(P, I++)) return !0;
    return !1;
  }
  e.some = d;
  function u(w, S) {
    for (const I of w) if (S(I)) return I;
  }
  e.find = u;
  function* f(w, S) {
    for (const I of w) S(I) && (yield I);
  }
  e.filter = f;
  function* p(w, S) {
    let I = 0;
    for (const P of w) yield S(P, I++);
  }
  e.map = p;
  function* m(w, S) {
    let I = 0;
    for (const P of w) yield* S(P, I++);
  }
  e.flatMap = m;
  function* _(...w) {
    for (const S of w) _1(S) ? yield* S : yield S;
  }
  e.concat = _;
  function v(w, S, I) {
    let P = I;
    for (const j of w) P = S(P, j);
    return P;
  }
  e.reduce = v;
  function y(w) {
    let S = 0;
    for (const I of w) S++;
    return S;
  }
  e.length = y;
  function* C(w, S, I = w.length) {
    for (S < -w.length && (S = 0), S < 0 && (S += w.length), I < 0 ? I += w.length : I > w.length && (I = w.length); S < I; S++) yield w[S];
  }
  e.slice = C;
  function D(w, S = Number.POSITIVE_INFINITY) {
    const I = [];
    if (S === 0) return [I, w];
    const P = w[Symbol.iterator]();
    for (let j = 0; j < S; j++) {
      const ue = P.next();
      if (ue.done) return [I, e.empty()];
      I.push(ue.value);
    }
    return [I, {
      [Symbol.iterator]() {
        return P;
      }
    }];
  }
  e.consume = D;
  async function E(w) {
    const S = [];
    for await (const I of w) S.push(I);
    return Promise.resolve(S);
  }
  e.asyncToArray = E;
})(Re || (Re = {}));
var Wl = void 0,
  Br = new Set(),
  D1 = 50;
function Bi(e, t) {
  if (Ht?.onLifecycleMisuse?.(e, t), !Wl) return;
  const i = `${t}\0${e.stack ?? ""}`;
  Br.has(i) || Br.size >= D1 || (Br.add(i), Wl(e, t));
}
function Hr(e) {
  Bi(e, "disposable_post_dispose_set");
}
var E1 = !1,
  Ht = null,
  k1 = class Iu {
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
        idx: Iu.idx++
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
      const n = t.parent ? this.getRootParent(this.getDisposableData(t.parent), i) : t;
      return i.set(t, n), n;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, s]) => s.source !== null && !this.getRootParent(s, t).isSingleton).flatMap(([s]) => s);
    }
    computeLeakingDisposables(t = 10, i) {
      let s;
      if (i) s = i;else {
        const c = new Map(),
          h = [...this.livingDisposables.values()].filter(u => u.source !== null && !this.getRootParent(u, c).isSingleton);
        if (h.length === 0) return;
        const d = new Set(h.map(u => u.value));
        if (s = h.filter(u => !(u.parent && d.has(u.parent))), s.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!s) return;
      function n(c) {
        function h(u, f) {
          for (; u.length > 0 && f.some(p => typeof p == "string" ? p === u[0] : u[0].match(p));) u.shift();
        }
        const d = c.source.split(`
`).map(u => u.trim().replace("at ", "")).filter(u => u !== "");
        return h(d, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), d.reverse();
      }
      const r = new Ul();
      for (const c of s) {
        const h = n(c);
        for (let d = 0; d <= h.length; d++) r.add(h.slice(0, d).join(`
`), c);
      }
      s.sort(p1(c => c.idx, g1));
      let o = "",
        a = 0;
      for (const c of s.slice(0, t)) {
        a++;
        const h = n(c),
          d = [];
        for (let u = 0; u < h.length; u++) {
          let f = h[u];
          f = `(shared with ${r.get(h.slice(0, u + 1).join(`
`)).size}/${s.length} leaks) at ${f}`;
          const m = r.get(h.slice(0, u).join(`
`)),
            _ = t1([...m].map(v => n(v)[u]), v => v);
          delete _[h[u]];
          for (const [v, y] of Object.entries(_)) d.unshift(`    - stacktraces of ${y.length} other leaks continue with ${v}`);
          d.unshift(f);
        }
        o += `


==================== Leaking disposable ${a}/${s.length}: ${c.value.constructor.name} ====================
${d.join(`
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
k1.idx = 0;
function T1(e) {
  Ht = e;
}
if (E1) {
  const e = "__is_disposable_tracked__";
  T1(new class {
    trackDisposable(t) {
      const i = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(i);
      }, 3e3);
    }
    setParent(t, i) {
      if (t && t !== ee.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== ee.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function si(e) {
  return Ht?.trackDisposable(e), e;
}
function Ut(e) {
  Ht?.markAsDisposed(e);
}
function ni(e, t) {
  Ht?.setParent(e, t);
}
function A1(e, t) {
  if (Ht) for (const i of e) Ht.setParent(i, t);
}
function vn(e) {
  return Ht?.markAsSingleton(e), e;
}
function x1(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function nt(e) {
  if (Re.is(e)) {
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
function N1(...e) {
  const t = re(() => nt(e));
  return A1(e, t), t;
}
function re(e) {
  const t = si({
    dispose: Nl(() => {
      Ut(t), e();
    })
  });
  return t;
}
var Vl = class za {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, si(this);
  }
  dispose() {
    this._isDisposed || (Ut(this), this._isDisposed = !0, this.clear());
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
      nt(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (ni(t, this), this._isDisposed) {
      const i = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      za.DISABLE_DISPOSED_WARNING || console.warn(i.stack), Hr(i);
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
    t && this._toDispose.has(t) && (this._toDispose.delete(t), ni(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const i = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      za.DISABLE_DISPOSED_WARNING || console.warn(i.stack), Bi(i, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
Vl.DISABLE_DISPOSED_WARNING = !1;
var q = Vl,
  I1 = class {
    constructor(e) {
      this._isDisposed = !1, this._value = e, si(this), ni(e, this);
    }
    get value() {
      if (this._value === void 0) {
        const e = new Error(this._isDisposed ? "TransferableDisposable: the held value has been disposed" : "TransferableDisposable: the held value was already transferred out");
        throw q.DISABLE_DISPOSED_WARNING || console.warn(e.stack), Bi(e, this._isDisposed ? "disposable_use_after_dispose" : "disposable_use_after_transfer"), e;
      }
      return this._value;
    }
    get rawValue() {
      return this._value;
    }
    transferOut() {
      const e = this.value;
      return this._value = void 0, ni(e, null), e;
    }
    dispose() {
      this._isDisposed || (this._isDisposed = !0, Ut(this), this._value?.dispose(), this._value = void 0);
    }
    [Symbol.dispose]() {
      this.dispose();
    }
  },
  ee = class {
    constructor() {
      this._store = new q(), si(this), ni(this._store, this);
    }
    dispose() {
      Ut(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
ee.None = Object.freeze({
  dispose() {}
});
var De = class {
    constructor() {
      this._isDisposed = !1, si(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          q.DISABLE_DISPOSED_WARNING || console.warn(t.stack), Hr(t), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && ni(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, Ut(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && ni(e, null), e;
    }
  },
  L1 = class {
    constructor(e = new Map()) {
      this._isDisposed = !1, this._store = e, si(this);
    }
    dispose() {
      Ut(this), this._isDisposed = !0, this.clearAndDisposeAll();
    }
    clearAndDisposeAll() {
      if (this._store.size) try {
        nt(this._store.values());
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
        console.warn(s.stack), Hr(s);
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
  Ur = class Wa {
    constructor(t) {
      this.element = t, this.next = Wa.Undefined, this.prev = Wa.Undefined;
    }
  };
Ur.Undefined = new Ur(void 0);
var ge = Ur,
  Gl = class {
    constructor() {
      this._first = ge.Undefined, this._last = ge.Undefined, this._size = 0;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._first;
    }
    isEmpty() {
      return this._first === ge.Undefined;
    }
    clear() {
      let e = this._first;
      for (; e !== ge.Undefined;) {
        const t = e.next;
        e.prev = ge.Undefined, e.next = ge.Undefined, e = t;
      }
      this._first = ge.Undefined, this._last = ge.Undefined, this._size = 0;
    }
    unshift(e) {
      return this._insert(e, !1);
    }
    push(e) {
      return this._insert(e, !0);
    }
    _insert(e, t) {
      const i = new ge(e);
      if (this._first === ge.Undefined) this._first = i, this._last = i;else if (t) {
        const n = this._last;
        this._last = i, i.prev = n, n.next = i;
      } else {
        const n = this._first;
        this._first = i, i.next = n, n.prev = i;
      }
      this._size += 1;
      let s = !1;
      return () => {
        s || (s = !0, this._remove(i));
      };
    }
    shift() {
      if (this._first !== ge.Undefined) {
        const e = this._first.element;
        return this._remove(this._first), e;
      }
    }
    pop() {
      if (this._last !== ge.Undefined) {
        const e = this._last.element;
        return this._remove(this._last), e;
      }
    }
    remove(e) {
      this._remove(e);
    }
    _remove(e) {
      if (e.prev !== ge.Undefined && e.next !== ge.Undefined) {
        const t = e.prev;
        t.next = e.next, e.next.prev = t;
      } else e.prev === ge.Undefined && e.next === ge.Undefined ? (this._first = ge.Undefined, this._last = ge.Undefined) : e.next === ge.Undefined ? (this._last = this._last.prev, this._last.next = ge.Undefined) : e.prev === ge.Undefined && (this._first = this._first.next, this._first.prev = ge.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let e = this._first;
      for (; e !== ge.Undefined;) yield e.element, e = e.next;
    }
  },
  R1 = globalThis.performance && typeof globalThis.performance.now == "function",
  M1 = class Lu {
    static create(t) {
      return new Lu(t);
    }
    constructor(t) {
      this._now = R1 && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  ql = !1,
  P1 = !1,
  x;