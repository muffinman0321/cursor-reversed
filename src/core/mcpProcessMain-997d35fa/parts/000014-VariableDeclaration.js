var We = class He {
  static alloc(t) {
    let r;
    return Ss ? r = new He(Buffer.allocUnsafe(t)) : r = new He(new Uint8Array(t)), L0(r, "alloc"), r;
  }
  static wrap(t) {
    Ss && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength));
    const r = new He(t);
    return L0(r, "wrap"), r;
  }
  static fromString(t, r) {
    return !(r?.dontUseNodeBuffer || !1) && Ss ? new He(Buffer.from(t)) : (gn || (gn = new TextEncoder()), new He(gn.encode(t)));
  }
  static withPooledString(t, r) {
    if (Ss) return r(He.fromString(t));
    if (pu) return I0 || (I0 = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), r(He.fromString(t));
    const n = t.length * 3;
    if (n > W6) return r(He.fromString(t));
    if (gn || (gn = new TextEncoder()), !Er || Er.byteLength < n) {
      let i = Er ? Er.byteLength * 2 : 16384;
      for (; i < n;) i *= 2;
      Er = new Uint8Array(i);
    }
    const s = gn.encodeInto(t, Er).written;
    pu = !0;
    try {
      return r(new He(Er.subarray(0, s)));
    } finally {
      pu = !1;
    }
  }
  static fromByteArray(t) {
    const r = He.alloc(t.length);
    for (let n = 0, s = t.length; n < s; n++) r.buffer[n] = t[n];
    return r;
  }
  static concat(t, r) {
    if (typeof r > "u") {
      r = 0;
      for (let i = 0, o = t.length; i < o; i++) r += t[i].byteLength;
    }
    const n = He.alloc(r);
    let s = 0;
    for (let i = 0, o = t.length; i < o; i++) {
      const a = t[i];
      n.set(a, s), s += a.byteLength;
    }
    return n;
  }
  constructor(t) {
    this.buffer = t, this.byteLength = this.buffer.byteLength;
  }
  clone() {
    const t = He.alloc(this.byteLength);
    return t.set(this), t;
  }
  toString() {
    if (Ss) return this.buffer.toString();
    if (P0 && this.buffer.byteLength > G6) try {
      P0(this.buffer.byteLength);
    } catch {}
    return fu || (fu = new TextDecoder()), fu.decode(this.buffer);
  }
  slice(t, r) {
    return new He(this.buffer.subarray(t, r));
  }
  set(t, r) {
    if (t instanceof He) this.buffer.set(t.buffer, r);else if (t instanceof Uint8Array) this.buffer.set(t, r);else if (t instanceof ArrayBuffer) this.buffer.set(new Uint8Array(t), r);else if (ArrayBuffer.isView(t)) this.buffer.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), r);else throw new Error("Unknown argument 'array'");
  }
  readUInt32BE(t) {
    return j6(this.buffer, t);
  }
  writeUInt32BE(t, r) {
    V6(this.buffer, t, r);
  }
  readUInt32LE(t) {
    return Y6(this.buffer, t);
  }
  writeUInt32LE(t, r) {
    X6(this.buffer, t, r);
  }
  readUInt8(t) {
    return J6(this.buffer, t);
  }
  writeUInt8(t, r) {
    Z6(this.buffer, t, r);
  }
  indexOf(t, r = 0) {
    return q6(this.buffer, t instanceof He ? t.buffer : t, r);
  }
  equals(t) {
    return this === t ? !0 : this.byteLength !== t.byteLength ? !1 : this.buffer.every((r, n) => r === t.buffer[n]);
  }
};
function q6(e, t, r = 0) {
  const n = t.byteLength,
    s = e.byteLength;
  if (n === 0) return 0;
  if (n === 1) return e.indexOf(t[0]);
  if (n > s - r) return -1;
  const i = z6.value;
  i.fill(t.length);
  for (let l = 0; l < t.length; l++) i[t[l]] = t.length - l - 1;
  let o = r + t.length - 1,
    a = o,
    c = -1;
  for (; o < s;) if (e[o] === t[a]) {
    if (a === 0) {
      c = o;
      break;
    }
    o--, a--;
  } else o += Math.max(t.length - a, i[e[o]]), a = t.length - 1;
  return c;
}
function j6(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function V6(e, t, r) {
  e[r + 3] = t, t = t >>> 8, e[r + 2] = t, t = t >>> 8, e[r + 1] = t, t = t >>> 8, e[r] = t;
}
function Y6(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
}
function X6(e, t, r) {
  e[r + 0] = t & 255, t = t >>> 8, e[r + 1] = t & 255, t = t >>> 8, e[r + 2] = t & 255, t = t >>> 8, e[r + 3] = t & 255;
}
function J6(e, t) {
  return e[t];
}
function Z6(e, t, r) {
  e[r] = t;
}
var Q6 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  eA = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function tA({
  buffer: e
}, t = !0, r = !1) {
  const n = e.toBase64;
  if (typeof n == "function") return n.call(e, {
    alphabet: r ? "base64url" : "base64",
    omitPadding: !t
  });
  const s = r ? eA : Q6;
  let i = "";
  const o = e.byteLength % 3;
  let a = 0;
  for (; a < e.byteLength - o; a += 3) {
    const c = e[a + 0],
      l = e[a + 1],
      u = e[a + 2];
    i += s[c >>> 2], i += s[(c << 4 | l >>> 4) & 63], i += s[(l << 2 | u >>> 6) & 63], i += s[u & 63];
  }
  if (o === 1) {
    const c = e[a + 0];
    i += s[c >>> 2], i += s[c << 4 & 63], t && (i += "==");
  } else if (o === 2) {
    const c = e[a + 0],
      l = e[a + 1];
    i += s[c >>> 2], i += s[(c << 4 | l >>> 4) & 63], i += s[l << 2 & 63], t && (i += "=");
  }
  return i;
}
h(), h(), h(), h(), h();
var gu = class ch {
  constructor(t) {
    this.element = t, this.next = ch.Undefined, this.prev = ch.Undefined;
  }
};
gu.Undefined = new gu(void 0);
var ve = gu,
  rA = class {
    constructor() {
      this._first = ve.Undefined, this._last = ve.Undefined, this._size = 0;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._first;
    }
    isEmpty() {
      return this._first === ve.Undefined;
    }
    clear() {
      let e = this._first;
      for (; e !== ve.Undefined;) {
        const t = e.next;
        e.prev = ve.Undefined, e.next = ve.Undefined, e = t;
      }
      this._first = ve.Undefined, this._last = ve.Undefined, this._size = 0;
    }
    unshift(e) {
      return this._insert(e, !1);
    }
    push(e) {
      return this._insert(e, !0);
    }
    _insert(e, t) {
      const r = new ve(e);
      if (this._first === ve.Undefined) this._first = r, this._last = r;else if (t) {
        const s = this._last;
        this._last = r, r.prev = s, s.next = r;
      } else {
        const s = this._first;
        this._first = r, r.next = s, s.prev = r;
      }
      this._size += 1;
      let n = !1;
      return () => {
        n || (n = !0, this._remove(r));
      };
    }
    shift() {
      if (this._first !== ve.Undefined) {
        const e = this._first.element;
        return this._remove(this._first), e;
      }
    }
    pop() {
      if (this._last !== ve.Undefined) {
        const e = this._last.element;
        return this._remove(this._last), e;
      }
    }
    remove(e) {
      this._remove(e);
    }
    _remove(e) {
      if (e.prev !== ve.Undefined && e.next !== ve.Undefined) {
        const t = e.prev;
        t.next = e.next, e.next.prev = t;
      } else e.prev === ve.Undefined && e.next === ve.Undefined ? (this._first = ve.Undefined, this._last = ve.Undefined) : e.next === ve.Undefined ? (this._last = this._last.prev, this._last.next = ve.Undefined) : e.prev === ve.Undefined && (this._first = this._first.next, this._first.prev = ve.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let e = this._first;
      for (; e !== ve.Undefined;) yield e.element, e = e.next;
    }
  };
h();
var nA = globalThis.performance && typeof globalThis.performance.now == "function",
  sA = class A2 {
    static create(t) {
      return new A2(t);
    }
    constructor(t) {
      this._now = nA && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  C0 = !1,
  iA = !1,
  Pe;
(e => {
  e.None = () => xe.None;
  function t(R) {
    if (iA) {
      const {
          onDidAddListener: T
        } = R,
        O = mu.create();
      let L = 0;
      R.onDidAddListener = () => {
        ++L === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), O.print()), T?.();
      };
    }
  }
  function r(R, T) {
    return p(R, () => {}, 0, void 0, !0, void 0, T);
  }
  e.defer = r;
  function n(R) {
    return (T, O = null, L) => {
      let D = !1,
        N;
      return N = R(W => {
        if (!D) return N ? N.dispose() : D = !0, T.call(O, W);
      }, null, L), D && N.dispose(), N;
    };
  }
  e.once = n;
  function s(R, T) {
    return e.once(e.filter(R, T));
  }
  e.onceIf = s;
  function i(R, T, O) {
    return d((L, D = null, N) => R(W => L.call(D, T(W)), null, N), O);
  }
  e.map = i;
  function o(R, T, O) {
    return d((L, D = null, N) => R(W => {
      T(W), L.call(D, W);
    }, null, N), O);
  }
  e.forEach = o;
  function a(R, T, O) {
    return d((L, D = null, N) => R(W => T(W) && L.call(D, W), null, N), O);
  }
  e.filter = a;
  function c(R) {
    return R;
  }
  e.signal = c;
  function l(...R) {
    return (T, O = null, L) => {
      const D = H6(...R.map(N => N(W => T.call(O, W))));
      return f(D, L);
    };
  }
  e.any = l;
  function u(R, T, O, L) {
    let D = O;
    return i(R, N => (D = T(D, N), D), L);
  }
  e.reduce = u;
  function d(R, T) {
    let O;
    const L = {
      onWillAddFirstListener() {
        O = R(D.fire, D);
      },
      onDidRemoveLastListener() {
        O?.dispose();
      }
    };
    T || t(L);
    const D = new j(L);
    return T?.add(D), D.event;
  }
  function f(R, T) {
    return T instanceof Array ? T.push(R) : T && T.add(R), R;
  }
  function p(R, T, O = 100, L = !1, D = !1, N, W) {
    let he,
      q,
      me,
      se = 0,
      E;
    const x = {
      leakWarningThreshold: N,
      onWillAddFirstListener() {
        he = R(K => {
          se++, q = T(q, K), L && !me && (U.fire(q), q = void 0), E ??= () => {
            const ue = q;
            q = void 0, me = void 0, (!L || se > 1) && U.fire(ue), se = 0;
          }, typeof O == "number" ? (clearTimeout(me), me = setTimeout(E, O)) : me === void 0 && (me = 0, queueMicrotask(E));
        });
      },
      onWillRemoveListener() {
        D && se > 0 && E?.();
      },
      onDidRemoveLastListener() {
        E = void 0, he.dispose();
      }
    };
    W || t(x);
    const U = new j(x);
    return W?.add(U), U.event;
  }
  e.debounce = p;
  function g(R, T = 0, O) {
    return e.debounce(R, (L, D) => L ? (L.push(D), L) : [D], T, void 0, !0, void 0, O);
  }
  e.accumulate = g;
  function _(R, T = (L, D) => L === D, O) {
    let L = !0,
      D;
    return a(R, N => {
      const W = L || !T(N, D);
      return L = !1, D = N, W;
    }, O);
  }
  e.latch = _;
  function m(R, T, O) {
    return [e.filter(R, T, O), e.filter(R, L => !T(L), O)];
  }
  e.split = m;
  function v(R, T = !1, O = [], L) {
    let D = O.slice(),
      N = R(q => {
        D ? D.push(q) : he.fire(q);
      });
    L && L.add(N);
    const W = () => {
        D?.forEach(q => he.fire(q)), D = null;
      },
      he = new j({
        onWillAddFirstListener() {
          N || (N = R(q => he.fire(q)), L && L.add(N));
        },
        onDidAddFirstListener() {
          D && (T ? setTimeout(W) : W());
        },
        onDidRemoveLastListener() {
          N && N.dispose(), N = null;
        }
      });
    return L && L.add(he), he.event;
  }
  e.buffer = v;
  function A(R, T) {
    return (L, D, N) => {
      const W = T(new b());
      return R(function (he) {
        const q = W.evaluate(he);
        q !== y && L.call(D, q);
      }, void 0, N);
    };
  }
  e.chain = A;
  const y = Symbol("HaltChainable");
  class b {
    constructor() {
      this.steps = [];
    }
    map(T) {
      return this.steps.push(T), this;
    }
    forEach(T) {
      return this.steps.push(O => (T(O), O)), this;
    }
    filter(T) {
      return this.steps.push(O => T(O) ? O : y), this;
    }
    reduce(T, O) {
      let L = O;
      return this.steps.push(D => (L = T(L, D), L)), this;
    }
    latch(T = (O, L) => O === L) {
      let O = !0,
        L;
      return this.steps.push(D => {
        const N = O || !T(D, L);
        return O = !1, L = D, N ? D : y;
      }), this;
    }
    evaluate(T) {
      for (const O of this.steps) if (T = O(T), T === y) break;
      return T;
    }
  }
  function S(R, T, O = L => L) {
    const L = (...he) => W.fire(O(...he)),
      D = () => R.on(T, L),
      N = () => R.removeListener(T, L),
      W = new j({
        onWillAddFirstListener: D,
        onDidRemoveLastListener: N
      });
    return W.event;
  }
  e.fromNodeEventEmitter = S;
  function I(R) {
    let T;
    const O = () => {
        T = R.subscribe(N => D.fire(N));
      },
      L = () => {
        T?.unsubscribe(), T = void 0;
      },
      D = new j({
        onWillAddFirstListener: O,
        onDidRemoveLastListener: L
      });
    return D.event;
  }
  e.fromRxJS = I;
  function P(R, T, O = L => L) {
    const L = (...he) => W.fire(O(...he)),
      D = () => R.addEventListener(T, L),
      N = () => R.removeEventListener(T, L),
      W = new j({
        onWillAddFirstListener: D,
        onDidRemoveLastListener: N
      });
    return W.event;
  }
  e.fromDOMEventEmitter = P;
  function M(R, T) {
    return new Promise(O => n(R)(O, null, T));
  }
  e.toPromise = M;
  function F(R) {
    const T = new j();
    return R.then(O => {
      T.fire(O);
    }, () => {
      T.fire(void 0);
    }).finally(() => {
      T.dispose();
    }), T.event;
  }
  e.fromPromise = F;
  function H(R, T) {
    return R(O => T.fire(O));
  }
  e.forward = H;
  function z(R, T, O) {
    return T(O), R(L => T(L));
  }
  e.runAndSubscribe = z;
  class Z {
    constructor(T, O) {
      this._observable = T, this._counter = 0, this._hasChanged = !1;
      const L = {
        onWillAddFirstListener: () => {
          T.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          T.removeObserver(this);
        }
      };
      O || t(L), this.emitter = new j(L), O && O.add(this.emitter);
    }
    beginUpdate(T) {
      this._counter++;
    }
    handlePossibleChange(T) {}
    handleChange(T, O) {
      this._hasChanged = !0;
    }
    endUpdate(T) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function Q(R, T) {
    return new Z(R, T).emitter.event;
  }
  e.fromObservable = Q;
  function C(R) {
    return (T, O, L) => {
      let D = 0,
        N = !1;
      const W = {
        beginUpdate() {
          D++;
        },
        endUpdate() {
          D--, D === 0 && (R.reportChanges(), N && (N = !1, T.call(O)));
        },
        handlePossibleChange() {},
        handleChange() {
          N = !0;
        }
      };
      R.addObserver(W), R.reportChanges();
      const he = {
        dispose() {
          R.removeObserver(W);
        }
      };
      return L instanceof xt ? L.add(he) : Array.isArray(L) && L.push(he), he;
    };
  }
  e.fromObservableLight = C;
})(Pe || (Pe = {}));
var _u = class lh {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${lh._idPool++}`, lh.all.add(this);
  }
  start(t) {
    this._stopWatch = new sA(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
_u.all = new Set(), _u._idPool = 0;
var oA = _u,
  x0 = -1,
  aA = 1;
function M0() {
  return (aA++).toString(16).padStart(3, "0");
}
var cA = class {
    constructor(e, t, r = M0()) {
      this._errorHandler = e, this.threshold = t, this.name = r, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const r = this.threshold;
      if (r <= 0 || t < r) return;
      this._stacks || (this._stacks = new Map());
      const n = e.value,
        s = this._stacks.get(n) || 0;
      if (this._stacks.set(n, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = r * .5;
        const [i, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(i);
        const c = o / t > .3 ? "dominated" : "popular",
          l = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          u = new D0(c, a, i, t, l);
        this._errorHandler(u), ms(u, "emitter_listener_leak");
      }
      return () => {
        const i = this._stacks.get(n) || 0;
        i <= 1 ? this._stacks.delete(n) : this._stacks.set(n, i - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [r, n] of this._stacks) (!e || t < n) && (e = [r, n], t = n);
      return e;
    }
  },
  mu = class R2 {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new R2(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  D0 = class extends Error {
    constructor(e, t, r, n, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = n, this.details = t, this.stack = r;
    }
  },
  lA = class extends D0 {
    constructor(e, t, r, n, s) {
      super(e, t, r, n, s), this.name = "ListenerRefusalError";
    }
  },
  po = class {
    constructor(e) {
      this.value = e;
    }
  },
  uA = 2,
  N0 = (e, t) => {
    if (e instanceof po) t(e);else for (let r = 0; r < e.length; r++) {
      const n = e[r];
      n && t(n);
    }
  },
  j = class {
    constructor(e) {
      this._size = 0, this._options = e, (x0 > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? x0, this._leakWarningName = this._options?.leakWarningName ?? M0(), this._leakWarningErrorHandler = this._options?.onListenerError ?? Ct), this._perfMon = this._options?._profName ? new oA(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new cA(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (C0) {
            const e = this._listeners;
            queueMicrotask(() => {
              N0(e, t => t.stack?.print());
            });
          }
          N0(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, t, r) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const a = this._getLeakageMonitor();
          if (a) {
            const c = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(c);
            const l = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              u = l[1] / this._size > .3 ? "dominated" : "popular",
              d = new lA(u, `${c}. HINT: Stack shows most frequent listener (${l[1]}-times)`, l[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || Ct)(d), ms(d, "emitter_listener_refusal"), xe.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return ms(a, "emitter_use_after_dispose"), xe.None;
        }
        t && (e = e.bind(t));
        const n = new po(e);
        let s, i;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (n.stack = mu.create(), s = a.check(n.stack, this._size + 1));
        }
        C0 && (n.stack = i ?? mu.create()), this._listeners ? this._listeners instanceof po ? (this._deliveryQueue ??= new dA(), this._listeners = [this._listeners, n]) : this._listeners.push(n) : (this._options?.onWillAddFirstListener?.(this), this._listeners = n, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = nr(() => {
          s?.(), this._removeListener(n);
        });
        return r instanceof xt ? r.add(o) : Array.isArray(r) && r.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        r = t.indexOf(e);
      if (r === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[r] = void 0;
      const n = this._deliveryQueue.current === this;
      if (this._size * uA <= t.length) {
        let s = 0;
        for (let i = 0; i < t.length; i++) t[i] ? t[s++] = t[i] : n && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = s;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const r = this._options?.onListenerError || Ct;
      if (!r) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (n) {
        r(n);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof po) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  dA = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(e, t, r) {
      this.i = 0, this.end = r, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  hA = class {
    constructor(e) {
      this.event = e, this._listener = new ys();
    }
    hook(e, t) {
      this._listener.value = this.event(e, t);
    }
    unhook() {
      this._listener.clear();
    }
    disposeListener() {
      this._listener.dispose();
    }
  },
  fA = class {
    constructor() {
      this.hasListeners = !1, this.sources = [], this.emitter = new j({
        onWillAddFirstListener: () => this.onFirstListenerAdd(),
        onDidRemoveLastListener: () => this.onLastListenerRemove()
      });
    }
    get event() {
      return this.emitter.event;
    }
    add(e) {
      const t = new hA(e);
      return this.sources.push(t), this.hasListeners && t.hook(this.emitter.fire, this.emitter), nr(lu(() => {
        t.disposeListener();
        const n = this.sources.indexOf(t);
        n !== -1 && this.sources.splice(n, 1);
      }));
    }
    onFirstListenerAdd() {
      this.hasListeners = !0, this.sources.forEach(e => e.hook(this.emitter.fire, this.emitter));
    }
    onLastListenerRemove() {
      this.hasListeners = !1, this.sources.forEach(e => e.unhook());
    }
    dispose() {
      this.emitter.dispose();
      for (const e of this.sources) e.disposeListener();
      this.sources.length = 0;
    }
  },
  pA = class {
    constructor() {
      this.listening = !1, this.inputEvent = Pe.None, this.emitter = new j({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new ys(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new ys(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = Pe.None, this.emitter.dispose();
    }
  },
  U0 = Object.freeze(function (e, t) {
    const r = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(r);
      }
    };
  }),
  bs;
(e => {
  function t(r) {
    return r === e.None || r === e.Cancelled || r instanceof go ? !0 : !r || typeof r != "object" ? !1 : typeof r.isCancellationRequested == "boolean" && typeof r.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Pe.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: U0
  });
})(bs || (bs = {}));
var go = class {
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
      return this._isCancelled ? U0 : (this._emitter || (this._emitter = new j()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  $0 = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new go()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof go && this._token.cancel() : this._token = bs.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof go && this._token.dispose() : this._token = bs.None;
    }
  };
h(), h(), h(), h(), h();
var _n = "en",
  _o = !1,
  mo = !1,
  ws = !1,
  gA = !1,
  F0 = !1,
  vu = !1,
  _A = !1,
  mA = !1,
  vA = !1,
  yA = !1,
  vo = void 0,
  yo = _n,
  H0 = _n,
  SA = void 0,
  Mt = void 0,
  Dt = globalThis,
  $e = void 0;
typeof Dt.vscode < "u" && typeof Dt.vscode.process < "u" ? $e = Dt.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && ($e = process);
var B0 = typeof $e?.versions?.electron == "string",
  bA = B0 && $e?.type === "renderer";
if (typeof $e == "object") {
  _o = $e.platform === "win32", mo = $e.platform === "darwin", ws = $e.platform === "linux", gA = ws && !!$e.env.SNAP && !!$e.env.SNAP_REVISION, _A = B0, vA = !!$e.env.CI || !!$e.env.BUILD_ARTIFACTSTAGINGDIRECTORY, vo = _n, yo = _n;
  const e = $e.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    vo = t.userLocale, H0 = t.osLocale, yo = t.resolvedLanguage || _n, SA = t.languagePack?.translationsConfigFile;
  } catch {}
  F0 = !0;
} else typeof navigator == "object" && !bA ? (Mt = navigator.userAgent, _o = Mt.indexOf("Windows") >= 0, mo = Mt.indexOf("Macintosh") >= 0, mA = (Mt.indexOf("Macintosh") >= 0 || Mt.indexOf("iPad") >= 0 || Mt.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, ws = Mt.indexOf("Linux") >= 0, yA = Mt?.indexOf("Mobi") >= 0, vu = !0, yo = p0() || _n, vo = navigator.language.toLowerCase(), H0 = vo) : console.error("Unable to resolve platform.");
var yu = 0;
mo ? yu = 1 : _o ? yu = 3 : ws && (yu = 2);
var Ar = _o,
  Su = mo,
  bu = ws,
  wA = F0,
  wu = vu,
  EA = vu && typeof Dt.importScripts == "function",
  AA = EA ? Dt.origin : void 0,
  vt = Mt,
  sr = yo,
  z0;
(e => {
  function t() {
    return sr;
  }
  e.value = t;
  function r() {
    return sr.length === 2 ? sr === "en" : sr.length >= 3 ? sr[0] === "e" && sr[1] === "n" && sr[2] === "-" : !1;
  }
  e.isDefaultVariant = r;
  function n() {
    return sr === "en";
  }
  e.isDefault = n;
})(z0 || (z0 = {}));
var RA = typeof Dt.postMessage == "function" && !Dt.importScripts,
  TA = (() => {
    if (RA) {
      const e = [];
      Dt.addEventListener("message", r => {
        if (r.data && r.data.vscodeScheduleAsyncWork) for (let n = 0, s = e.length; n < s; n++) {
          const i = e[n];
          if (i.id === r.data.vscodeScheduleAsyncWork) {
            e.splice(n, 1), i.callback();
            return;
          }
        }
      });
      let t = 0;
      return r => {
        const n = ++t;
        e.push({
          id: n,
          callback: r
        }), Dt.postMessage({
          vscodeScheduleAsyncWork: n
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  W0 = !!(vt && vt.indexOf("Chrome") >= 0),
  kA = !!(vt && vt.indexOf("Firefox") >= 0),
  IA = !!(!W0 && vt && vt.indexOf("Safari") >= 0),
  PA = !!(vt && vt.indexOf("Edg/") >= 0),
  lx = !!(vt && vt.indexOf("Android") >= 0),
  ux = $e?.arch,
  dx = $e?.platform,
  hx = $e?.versions?.node,
  Rr,
  Eu = globalThis.vscode;
if (typeof Eu < "u" && typeof Eu.process < "u") {
  const e = Eu.process;
  Rr = {
    get platform() {
      return e.platform;
    },
    get arch() {
      return e.arch;
    },
    get env() {
      return e.env;
    },
    cwd() {
      return e.cwd();
    }
  };
} else typeof process < "u" && typeof process?.versions?.node == "string" ? Rr = {
  get platform() {
    return process.platform;
  },
  get arch() {
    return process.arch;
  },
  get env() {
    return process.env;
  },
  cwd() {
    return process.env.VSCODE_CWD || process.cwd();
  }
} : Rr = {
  get platform() {
    return Ar ? "win32" : Su ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var So = Rr.cwd,
  ir = Rr.env,
  OA = Rr.platform,
  fx = Rr.arch,
  LA = 65,
  CA = 97,
  xA = 90,
  MA = 122,
  Tr = 46,
  Me = 47,
  je = 92,
  Nt = 58,
  DA = 63,
  G0 = class extends Error {
    constructor(e, t, r) {
      let n;
      typeof t == "string" && t.indexOf("not ") === 0 ? (n = "must not be", t = t.replace(/^not /, "")) : n = "must be";
      const s = e.indexOf(".") !== -1 ? "property" : "argument";
      let i = `The "${e}" ${s} ${n} of type ${t}`;
      i += `. Received type ${typeof r}`, super(i), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function NA(e, t) {
  if (e === null || typeof e != "object") throw new G0(t, "Object", e);
}
function Se(e, t) {
  if (typeof e != "string") throw new G0(t, "string", e);
}
var Ve = OA === "win32";
function G(e) {
  return e === Me || e === je;
}
function Au(e) {
  return e === Me;
}
function Ut(e) {
  return e >= LA && e <= xA || e >= CA && e <= MA;
}
function bo(e, t, r, n) {
  let s = "",
    i = 0,
    o = -1,
    a = 0,
    c = 0;
  for (let l = 0; l <= e.length; ++l) {
    if (l < e.length) c = e.charCodeAt(l);else {
      if (n(c)) break;
      c = Me;
    }
    if (n(c)) {
      if (!(o === l - 1 || a === 1)) if (a === 2) {
        if (s.length < 2 || i !== 2 || s.charCodeAt(s.length - 1) !== Tr || s.charCodeAt(s.length - 2) !== Tr) {
          if (s.length > 2) {
            const u = s.lastIndexOf(r);
            u === -1 ? (s = "", i = 0) : (s = s.slice(0, u), i = s.length - 1 - s.lastIndexOf(r)), o = l, a = 0;
            continue;
          } else if (s.length !== 0) {
            s = "", i = 0, o = l, a = 0;
            continue;
          }
        }
        t && (s += s.length > 0 ? `${r}..` : "..", i = 2);
      } else s.length > 0 ? s += `${r}${e.slice(o + 1, l)}` : s = e.slice(o + 1, l), i = l - o - 1;
      o = l, a = 0;
    } else c === Tr && a !== -1 ? ++a : a = -1;
  }
  return s;
}
function UA(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function K0(e, t) {
  NA(t, "pathObject");
  const r = t.dir || t.root,
    n = t.base || `${t.name || ""}${UA(t.ext)}`;
  return r ? r === t.root ? `${r}${n}` : `${r}${e}${n}` : n;
}