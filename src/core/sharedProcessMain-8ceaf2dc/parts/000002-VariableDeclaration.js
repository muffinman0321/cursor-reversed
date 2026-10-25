var ge = Md,
  $ = class {
    constructor() {
      this._store = new ge(), vs(this), ys(this._store, this);
    }
    dispose() {
      _s(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
$.None = Object.freeze({
  dispose() {}
});
var Ft = class {
    constructor() {
      this._isDisposed = !1, vs(this);
    }
    get value() {
      return this._isDisposed ? void 0 : this._value;
    }
    set value(e) {
      if (this._isDisposed) {
        if (e) {
          const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
          ge.DISABLE_DISPOSED_WARNING || console.warn(t.stack), Ya(t), e.dispose();
        }
        return;
      }
      e !== this._value && (this._value?.dispose(), e && ys(e, this), this._value = e);
    }
    clear() {
      this.value = void 0;
    }
    dispose() {
      this._isDisposed = !0, _s(this), this._value?.dispose(), this._value = void 0;
    }
    clearAndLeak() {
      const e = this._value;
      return this._value = void 0, e && ys(e, null), e;
    }
  },
  ws = class {
    constructor(e = new Map()) {
      this._isDisposed = !1, this._store = e, vs(this);
    }
    dispose() {
      _s(this), this._isDisposed = !0, this.clearAndDisposeAll();
    }
    clearAndDisposeAll() {
      if (this._store.size) try {
        ni(this._store.values());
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
        console.warn(r.stack), Ya(r);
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
function Qa(e, t) {
  return e.then(i => (t.isDisposed ? i.dispose() : t.add(i), i));
}
g(), g();
var Pr = "en",
  Ss = !1,
  Es = !1,
  bs = !1,
  Ud = !1,
  $d = !1,
  Za = !1,
  G_ = !1,
  Wd = !1,
  q_ = !1,
  H_ = !1,
  Kn = void 0,
  jn = Pr,
  Vd = Pr,
  Bd = void 0,
  yi = void 0,
  wi = globalThis,
  ct = void 0;
typeof wi.vscode < "u" && typeof wi.vscode.process < "u" ? ct = wi.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (ct = process);
var Gd = typeof ct?.versions?.electron == "string",
  z_ = Gd && ct?.type === "renderer";
if (typeof ct == "object") {
  Ss = ct.platform === "win32", Es = ct.platform === "darwin", bs = ct.platform === "linux", Ud = bs && !!ct.env.SNAP && !!ct.env.SNAP_REVISION, G_ = Gd, q_ = !!ct.env.CI || !!ct.env.BUILD_ARTIFACTSTAGINGDIRECTORY, Kn = Pr, jn = Pr;
  const e = ct.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    Kn = t.userLocale, Vd = t.osLocale, jn = t.resolvedLanguage || Pr, Bd = t.languagePack?.translationsConfigFile;
  } catch {}
  $d = !0;
} else typeof navigator == "object" && !z_ ? (yi = navigator.userAgent, Ss = yi.indexOf("Windows") >= 0, Es = yi.indexOf("Macintosh") >= 0, Wd = (yi.indexOf("Macintosh") >= 0 || yi.indexOf("iPad") >= 0 || yi.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, bs = yi.indexOf("Linux") >= 0, H_ = yi?.indexOf("Mobi") >= 0, Za = !0, jn = Id() || Pr, Kn = navigator.language.toLowerCase(), Vd = Kn) : console.error("Unable to resolve platform.");
var Ui = (e => (e[e.Web = 0] = "Web", e[e.Mac = 1] = "Mac", e[e.Linux = 2] = "Linux", e[e.Windows = 3] = "Windows", e))(Ui || {});
function K_(e) {
  switch (e) {
    case 0:
      return "Web";
    case 1:
      return "Mac";
    case 2:
      return "Linux";
    case 3:
      return "Windows";
  }
}
var Xn = 0;
Es ? Xn = 1 : Ss ? Xn = 3 : bs && (Xn = 2);
var Ae = Ss,
  Si = Es,
  Ze = bs,
  j_ = Ud,
  X_ = $d,
  oi = Za,
  Y_ = Za && typeof wi.importScripts == "function",
  J_ = Y_ ? wi.origin : void 0,
  Yn = Xn,
  ai = yi,
  ci = jn,
  qd;
(e => {
  function t() {
    return ci;
  }
  e.value = t;
  function i() {
    return ci.length === 2 ? ci === "en" : ci.length >= 3 ? ci[0] === "e" && ci[1] === "n" && ci[2] === "-" : !1;
  }
  e.isDefaultVariant = i;
  function r() {
    return ci === "en";
  }
  e.isDefault = r;
})(qd || (qd = {}));
var Hd = Bd,
  Q_ = typeof wi.postMessage == "function" && !wi.importScripts,
  Z_ = (() => {
    if (Q_) {
      const e = [];
      wi.addEventListener("message", i => {
        if (i.data && i.data.vscodeScheduleAsyncWork) for (let r = 0, s = e.length; r < s; r++) {
          const n = e[r];
          if (n.id === i.data.vscodeScheduleAsyncWork) {
            e.splice(r, 1), n.callback();
            return;
          }
        }
      });
      let t = 0;
      return i => {
        const r = ++t;
        e.push({
          id: r,
          callback: i
        }), wi.postMessage({
          vscodeScheduleAsyncWork: r
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  $i = (e => (e[e.Windows = 1] = "Windows", e[e.Macintosh = 2] = "Macintosh", e[e.Linux = 3] = "Linux", e))($i || {}),
  Jn = Es || Wd ? 2 : Ss ? 1 : 3,
  zd = !!(ai && ai.indexOf("Chrome") >= 0),
  ey = !!(ai && ai.indexOf("Firefox") >= 0),
  ty = !!(!zd && ai && ai.indexOf("Safari") >= 0),
  iy = !!(ai && ai.indexOf("Edg/") >= 0),
  Mx = !!(ai && ai.indexOf("Android") >= 0),
  Ux = ct?.arch,
  $x = ct?.platform,
  Wx = ct?.versions?.node;
g(), g(), g(), g(), g();
var ec = class id {
  constructor(t) {
    this.element = t, this.next = id.Undefined, this.prev = id.Undefined;
  }
};
ec.Undefined = new ec(void 0);
var Fe = ec,
  Kd = class {
    constructor() {
      this._first = Fe.Undefined, this._last = Fe.Undefined, this._size = 0;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._first;
    }
    isEmpty() {
      return this._first === Fe.Undefined;
    }
    clear() {
      let e = this._first;
      for (; e !== Fe.Undefined;) {
        const t = e.next;
        e.prev = Fe.Undefined, e.next = Fe.Undefined, e = t;
      }
      this._first = Fe.Undefined, this._last = Fe.Undefined, this._size = 0;
    }
    unshift(e) {
      return this._insert(e, !1);
    }
    push(e) {
      return this._insert(e, !0);
    }
    _insert(e, t) {
      const i = new Fe(e);
      if (this._first === Fe.Undefined) this._first = i, this._last = i;else if (t) {
        const s = this._last;
        this._last = i, i.prev = s, s.next = i;
      } else {
        const s = this._first;
        this._first = i, i.next = s, s.prev = i;
      }
      this._size += 1;
      let r = !1;
      return () => {
        r || (r = !0, this._remove(i));
      };
    }
    shift() {
      if (this._first !== Fe.Undefined) {
        const e = this._first.element;
        return this._remove(this._first), e;
      }
    }
    pop() {
      if (this._last !== Fe.Undefined) {
        const e = this._last.element;
        return this._remove(this._last), e;
      }
    }
    remove(e) {
      this._remove(e);
    }
    _remove(e) {
      if (e.prev !== Fe.Undefined && e.next !== Fe.Undefined) {
        const t = e.prev;
        t.next = e.next, e.next.prev = t;
      } else e.prev === Fe.Undefined && e.next === Fe.Undefined ? (this._first = Fe.Undefined, this._last = Fe.Undefined) : e.next === Fe.Undefined ? (this._last = this._last.prev, this._last.next = Fe.Undefined) : e.prev === Fe.Undefined && (this._first = this._first.next, this._first.prev = Fe.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let e = this._first;
      for (; e !== Fe.Undefined;) yield e.element, e = e.next;
    }
  };
g();
var ry = globalThis.performance && typeof globalThis.performance.now == "function",
  tc = class xv {
    static create(t) {
      return new xv(t);
    }
    constructor(t) {
      this._now = ry && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  jd = !1,
  sy = !1,
  B;
(e => {
  e.None = () => $.None;
  function t(N) {
    if (sy) {
      const {
          onDidAddListener: A
        } = N,
        V = rc.create();
      let M = 0;
      N.onDidAddListener = () => {
        ++M === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), V.print()), A?.();
      };
    }
  }
  function i(N, A) {
    return p(N, () => {}, 0, void 0, !0, void 0, A);
  }
  e.defer = i;
  function r(N) {
    return (A, V = null, M) => {
      let G = !1,
        Y;
      return Y = N(_ => {
        if (!G) return Y ? Y.dispose() : G = !0, A.call(V, _);
      }, null, M), G && Y.dispose(), Y;
    };
  }
  e.once = r;
  function s(N, A) {
    return e.once(e.filter(N, A));
  }
  e.onceIf = s;
  function n(N, A, V) {
    return d((M, G = null, Y) => N(_ => M.call(G, A(_)), null, Y), V);
  }
  e.map = n;
  function o(N, A, V) {
    return d((M, G = null, Y) => N(_ => {
      A(_), M.call(G, _);
    }, null, Y), V);
  }
  e.forEach = o;
  function a(N, A, V) {
    return d((M, G = null, Y) => N(_ => A(_) && M.call(G, _), null, Y), V);
  }
  e.filter = a;
  function c(N) {
    return N;
  }
  e.signal = c;
  function l(...N) {
    return (A, V = null, M) => {
      const G = Ja(...N.map(Y => Y(_ => A.call(V, _))));
      return f(G, M);
    };
  }
  e.any = l;
  function h(N, A, V, M) {
    let G = V;
    return n(N, Y => (G = A(G, Y), G), M);
  }
  e.reduce = h;
  function d(N, A) {
    let V;
    const M = {
      onWillAddFirstListener() {
        V = N(G.fire, G);
      },
      onDidRemoveLastListener() {
        V?.dispose();
      }
    };
    A || t(M);
    const G = new D(M);
    return A?.add(G), G.event;
  }
  function f(N, A) {
    return A instanceof Array ? A.push(N) : A && A.add(N), N;
  }
  function p(N, A, V = 100, M = !1, G = !1, Y, _) {
    let b,
      I,
      T,
      J = 0,
      ue;
    const te = {
      leakWarningThreshold: Y,
      onWillAddFirstListener() {
        b = N(Oe => {
          J++, I = A(I, Oe), M && !T && (He.fire(I), I = void 0), ue ??= () => {
            const Ye = I;
            I = void 0, T = void 0, (!M || J > 1) && He.fire(Ye), J = 0;
          }, typeof V == "number" ? (clearTimeout(T), T = setTimeout(ue, V)) : T === void 0 && (T = 0, queueMicrotask(ue));
        });
      },
      onWillRemoveListener() {
        G && J > 0 && ue?.();
      },
      onDidRemoveLastListener() {
        ue = void 0, b.dispose();
      }
    };
    _ || t(te);
    const He = new D(te);
    return _?.add(He), He.event;
  }
  e.debounce = p;
  function m(N, A = 0, V) {
    return e.debounce(N, (M, G) => M ? (M.push(G), M) : [G], A, void 0, !0, void 0, V);
  }
  e.accumulate = m;
  function v(N, A = (M, G) => M === G, V) {
    let M = !0,
      G;
    return a(N, Y => {
      const _ = M || !A(Y, G);
      return M = !1, G = Y, _;
    }, V);
  }
  e.latch = v;
  function w(N, A, V) {
    return [e.filter(N, A, V), e.filter(N, M => !A(M), V)];
  }
  e.split = w;
  function S(N, A = !1, V = [], M) {
    let G = V.slice(),
      Y = N(I => {
        G ? G.push(I) : b.fire(I);
      });
    M && M.add(Y);
    const _ = () => {
        G?.forEach(I => b.fire(I)), G = null;
      },
      b = new D({
        onWillAddFirstListener() {
          Y || (Y = N(I => b.fire(I)), M && M.add(Y));
        },
        onDidAddFirstListener() {
          G && (A ? setTimeout(_) : _());
        },
        onDidRemoveLastListener() {
          Y && Y.dispose(), Y = null;
        }
      });
    return M && M.add(b), b.event;
  }
  e.buffer = S;
  function x(N, A) {
    return (M, G, Y) => {
      const _ = A(new W());
      return N(function (b) {
        const I = _.evaluate(b);
        I !== k && M.call(G, I);
      }, void 0, Y);
    };
  }
  e.chain = x;
  const k = Symbol("HaltChainable");
  class W {
    constructor() {
      this.steps = [];
    }
    map(A) {
      return this.steps.push(A), this;
    }
    forEach(A) {
      return this.steps.push(V => (A(V), V)), this;
    }
    filter(A) {
      return this.steps.push(V => A(V) ? V : k), this;
    }
    reduce(A, V) {
      let M = V;
      return this.steps.push(G => (M = A(M, G), M)), this;
    }
    latch(A = (V, M) => V === M) {
      let V = !0,
        M;
      return this.steps.push(G => {
        const Y = V || !A(G, M);
        return V = !1, M = G, Y ? G : k;
      }), this;
    }
    evaluate(A) {
      for (const V of this.steps) if (A = V(A), A === k) break;
      return A;
    }
  }
  function R(N, A, V = M => M) {
    const M = (...b) => _.fire(V(...b)),
      G = () => N.on(A, M),
      Y = () => N.removeListener(A, M),
      _ = new D({
        onWillAddFirstListener: G,
        onDidRemoveLastListener: Y
      });
    return _.event;
  }
  e.fromNodeEventEmitter = R;
  function O(N) {
    let A;
    const V = () => {
        A = N.subscribe(Y => G.fire(Y));
      },
      M = () => {
        A?.unsubscribe(), A = void 0;
      },
      G = new D({
        onWillAddFirstListener: V,
        onDidRemoveLastListener: M
      });
    return G.event;
  }
  e.fromRxJS = O;
  function U(N, A, V = M => M) {
    const M = (...b) => _.fire(V(...b)),
      G = () => N.addEventListener(A, M),
      Y = () => N.removeEventListener(A, M),
      _ = new D({
        onWillAddFirstListener: G,
        onDidRemoveLastListener: Y
      });
    return _.event;
  }
  e.fromDOMEventEmitter = U;
  function X(N, A) {
    return new Promise(V => r(N)(V, null, A));
  }
  e.toPromise = X;
  function L(N) {
    const A = new D();
    return N.then(V => {
      A.fire(V);
    }, () => {
      A.fire(void 0);
    }).finally(() => {
      A.dispose();
    }), A.event;
  }
  e.fromPromise = L;
  function ee(N, A) {
    return N(V => A.fire(V));
  }
  e.forward = ee;
  function xe(N, A, V) {
    return A(V), N(M => A(M));
  }
  e.runAndSubscribe = xe;
  class H {
    constructor(A, V) {
      this._observable = A, this._counter = 0, this._hasChanged = !1;
      const M = {
        onWillAddFirstListener: () => {
          A.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          A.removeObserver(this);
        }
      };
      V || t(M), this.emitter = new D(M), V && V.add(this.emitter);
    }
    beginUpdate(A) {
      this._counter++;
    }
    handlePossibleChange(A) {}
    handleChange(A, V) {
      this._hasChanged = !0;
    }
    endUpdate(A) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function Pe(N, A) {
    return new H(N, A).emitter.event;
  }
  e.fromObservable = Pe;
  function ae(N) {
    return (A, V, M) => {
      let G = 0,
        Y = !1;
      const _ = {
        beginUpdate() {
          G++;
        },
        endUpdate() {
          G--, G === 0 && (N.reportChanges(), Y && (Y = !1, A.call(V)));
        },
        handlePossibleChange() {},
        handleChange() {
          Y = !0;
        }
      };
      N.addObserver(_), N.reportChanges();
      const b = {
        dispose() {
          N.removeObserver(_);
        }
      };
      return M instanceof ge ? M.add(b) : Array.isArray(M) && M.push(b), b;
    };
  }
  e.fromObservableLight = ae;
})(B || (B = {}));
var ic = class rd {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${rd._idPool++}`, rd.all.add(this);
  }
  start(t) {
    this._stopWatch = new tc(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
ic.all = new Set(), ic._idPool = 0;
var ny = ic,
  Xd = -1,
  oy = 1;
function Yd() {
  return (oy++).toString(16).padStart(3, "0");
}
var ay = class {
    constructor(e, t, i = Yd()) {
      this._errorHandler = e, this.threshold = t, this.name = i, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const i = this.threshold;
      if (i <= 0 || t < i) return;
      this._stacks || (this._stacks = new Map());
      const r = e.value,
        s = this._stacks.get(r) || 0;
      if (this._stacks.set(r, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = i * .5;
        const [n, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(n);
        const c = o / t > .3 ? "dominated" : "popular",
          l = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          h = new Jd(c, a, n, t, l);
        this._errorHandler(h), ms(h, "emitter_listener_leak");
      }
      return () => {
        const n = this._stacks.get(r) || 0;
        n <= 1 ? this._stacks.delete(r) : this._stacks.set(r, n - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [i, r] of this._stacks) (!e || t < r) && (e = [i, r], t = r);
      return e;
    }
  },
  rc = class Pv {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new Pv(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  Jd = class extends Error {
    constructor(e, t, i, r, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = r, this.details = t, this.stack = i;
    }
  },
  cy = class extends Jd {
    constructor(e, t, i, r, s) {
      super(e, t, i, r, s), this.name = "ListenerRefusalError";
    }
  },
  Qn = class {
    constructor(e) {
      this.value = e;
    }
  },
  ly = 2,
  Qd = (e, t) => {
    if (e instanceof Qn) t(e);else for (let i = 0; i < e.length; i++) {
      const r = e[i];
      r && t(r);
    }
  },
  D = class {
    constructor(e) {
      this._size = 0, this._options = e, (Xd > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? Xd, this._leakWarningName = this._options?.leakWarningName ?? Yd(), this._leakWarningErrorHandler = this._options?.onListenerError ?? $e), this._perfMon = this._options?._profName ? new ny(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new ay(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (jd) {
            const e = this._listeners;
            queueMicrotask(() => {
              Qd(e, t => t.stack?.print());
            });
          }
          Qd(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, t, i) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const a = this._getLeakageMonitor();
          if (a) {
            const c = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(c);
            const l = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              h = l[1] / this._size > .3 ? "dominated" : "popular",
              d = new cy(h, `${c}. HINT: Stack shows most frequent listener (${l[1]}-times)`, l[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || $e)(d), ms(d, "emitter_listener_refusal"), $.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return ms(a, "emitter_use_after_dispose"), $.None;
        }
        t && (e = e.bind(t));
        const r = new Qn(e);
        let s, n;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (r.stack = rc.create(), s = a.check(r.stack, this._size + 1));
        }
        jd && (r.stack = n ?? rc.create()), this._listeners ? this._listeners instanceof Qn ? (this._deliveryQueue ??= new uy(), this._listeners = [this._listeners, r]) : this._listeners.push(r) : (this._options?.onWillAddFirstListener?.(this), this._listeners = r, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = pe(() => {
          s?.(), this._removeListener(r);
        });
        return i instanceof ge ? i.add(o) : Array.isArray(i) && i.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        i = t.indexOf(e);
      if (i === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[i] = void 0;
      const r = this._deliveryQueue.current === this;
      if (this._size * ly <= t.length) {
        let s = 0;
        for (let n = 0; n < t.length; n++) t[n] ? t[s++] = t[n] : r && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = s;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const i = this._options?.onListenerError || $e;
      if (!i) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (r) {
        i(r);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof Qn) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  uy = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(e, t, i) {
      this.i = 0, this.end = i, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  sc = class extends D {
    constructor(e) {
      super(e), this._isPaused = 0, this._eventQueue = new Kd(), this._mergeFn = e?.merge;
    }
    get isPaused() {
      return this._isPaused !== 0;
    }
    pause() {
      this._isPaused++;
    }
    resume() {
      if (this._isPaused !== 0 && --this._isPaused === 0) if (this._mergeFn) {
        if (this._eventQueue.size > 0) {
          const e = Array.from(this._eventQueue);
          this._eventQueue.clear(), super.fire(this._mergeFn(e));
        }
      } else for (; !this._isPaused && this._eventQueue.size !== 0;) super.fire(this._eventQueue.shift());
    }
    fire(e) {
      this._size && (this._isPaused !== 0 ? this._eventQueue.push(e) : super.fire(e));
    }
  },
  hy = class {
    constructor(e) {
      this.event = e, this._listener = new Ft();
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
  dy = class {
    constructor() {
      this.hasListeners = !1, this.sources = [], this.emitter = new D({
        onWillAddFirstListener: () => this.onFirstListenerAdd(),
        onDidRemoveLastListener: () => this.onLastListenerRemove()
      });
    }
    get event() {
      return this.emitter.event;
    }
    add(e) {
      const t = new hy(e);
      return this.sources.push(t), this.hasListeners && t.hook(this.emitter.fire, this.emitter), pe(ja(() => {
        t.disposeListener();
        const r = this.sources.indexOf(t);
        r !== -1 && this.sources.splice(r, 1);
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
  Zd = class {
    constructor() {
      this.listening = !1, this.inputEvent = B.None, this.emitter = new D({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new Ft(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new Ft(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = B.None, this.emitter.dispose();
    }
  },
  ef = Object.freeze(function (e, t) {
    const i = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(i);
      }
    };
  }),
  we;
(e => {
  function t(i) {
    return i === e.None || i === e.Cancelled || i instanceof Zn ? !0 : !i || typeof i != "object" ? !1 : typeof i.isCancellationRequested == "boolean" && typeof i.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: B.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: ef
  });
})(we || (we = {}));
var Zn = class {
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
      return this._isCancelled ? ef : (this._emitter || (this._emitter = new D()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  Mt = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new Zn()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof Zn && this._token.cancel() : this._token = we.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof Zn && this._token.dispose() : this._token = we.None;
    }
  };
function fy(e) {
  return e;
}
var py = class {
  constructor(e, t) {
    this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = fy) : (this._fn = t, this._computeKey = e.getCacheKey);
  }
  get(e) {
    const t = this._computeKey(e);
    return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
  }
};
g();
var Wi = class {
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
g();
function gy(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
var my = /{([^}]+)}/g;
function Rr(e, t) {
  return Object.keys(t).length === 0 ? e : e.replace(my, (i, r) => t[r] ?? i);
}
function kr(e) {
  return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function nc(e, t) {
  if (!e || !t) return e;
  const i = t.length,
    r = e.length;
  if (i === 1) {
    let n = r;
    const o = t.charCodeAt(0);
    for (; n > 0 && e.charCodeAt(n - 1) === o;) n--;
    return e.substring(0, n);
  }
  let s = r;
  for (; s > 0 && e.endsWith(t, s);) s -= i;
  return e.substring(0, s);
}
function oc(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function ac(e, t, i = 0, r = e.length, s = 0, n = t.length) {
  for (; i < r && s < n; i++, s++) {
    const c = e.charCodeAt(i),
      l = t.charCodeAt(s);
    if (c < l) return -1;
    if (c > l) return 1;
  }
  const o = r - i,
    a = n - s;
  return o < a ? -1 : o > a ? 1 : 0;
}
function eo(e, t) {
  return ir(e, t, 0, e.length, 0, t.length);
}
function ir(e, t, i = 0, r = e.length, s = 0, n = t.length) {
  for (; i < r && s < n; i++, s++) {
    let c = e.charCodeAt(i),
      l = t.charCodeAt(s);
    if (c === l) continue;
    if (c >= 128 || l >= 128) return ac(e.toLowerCase(), t.toLowerCase(), i, r, s, n);
    tf(c) && (c -= 32), tf(l) && (l -= 32);
    const h = c - l;
    if (h !== 0) return h;
  }
  const o = r - i,
    a = n - s;
  return o < a ? -1 : o > a ? 1 : 0;
}
function tf(e) {
  return e >= 97 && e <= 122;
}
function rf(e) {
  return e >= 65 && e <= 90;
}
function Ei(e, t) {
  return e.length === t.length && ir(e, t) === 0;
}
function sf(e, t) {
  const i = t.length;
  return t.length > e.length ? !1 : ir(e, t, 0, i) === 0;
}
function vy(e, t) {
  const i = e.length,
    r = i - t.length;
  return r >= 0 && ir(e, t, r, i) === 0;
}
function _y(e) {
  return 55296 <= e && e <= 56319;
}
function nf(e) {
  return 56320 <= e && e <= 57343;
}
function yy(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
var wy = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  Sy = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  Ey = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  Vx = new RegExp("(?:" + [wy.source, Sy.source, Ey.source].join("|") + ")", "g"),
  Bx = "\uFEFF",
  by = class Nn {
    static getInstance() {
      return Nn._INSTANCE || (Nn._INSTANCE = new Nn()), Nn._INSTANCE;
    }
    constructor() {
      this._data = Iy();
    }
    getGraphemeBreakType(t) {
      if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
      if (t < 127) return 0;
      const i = this._data,
        r = i.length / 3;
      let s = 1;
      for (; s <= r;) if (t < i[3 * s]) s = 2 * s;else if (t > i[3 * s + 1]) s = 2 * s + 1;else return i[3 * s + 2];
      return 0;
    }
  };
by._INSTANCE = null;