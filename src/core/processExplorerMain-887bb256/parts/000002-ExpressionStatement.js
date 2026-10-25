(e => {
  e.None = () => ee.None;
  function t(M) {
    if (P1) {
      const {
          onDidAddListener: k
        } = M,
        R = zr.create();
      let N = 0;
      M.onDidAddListener = () => {
        ++N === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), R.print()), k?.();
      };
    }
  }
  function i(M, k) {
    return p(M, () => {}, 0, void 0, !0, void 0, k);
  }
  e.defer = i;
  function s(M) {
    return (k, R = null, N) => {
      let B = !1,
        V;
      return V = M(z => {
        if (!B) return V ? V.dispose() : B = !0, k.call(R, z);
      }, null, N), B && V.dispose(), V;
    };
  }
  e.once = s;
  function n(M, k) {
    return e.once(e.filter(M, k));
  }
  e.onceIf = n;
  function r(M, k, R) {
    return u((N, B = null, V) => M(z => N.call(B, k(z)), null, V), R);
  }
  e.map = r;
  function o(M, k, R) {
    return u((N, B = null, V) => M(z => {
      k(z), N.call(B, z);
    }, null, V), R);
  }
  e.forEach = o;
  function a(M, k, R) {
    return u((N, B = null, V) => M(z => k(z) && N.call(B, z), null, V), R);
  }
  e.filter = a;
  function c(M) {
    return M;
  }
  e.signal = c;
  function h(...M) {
    return (k, R = null, N) => {
      const B = N1(...M.map(V => V(z => k.call(R, z))));
      return f(B, N);
    };
  }
  e.any = h;
  function d(M, k, R, N) {
    let B = R;
    return r(M, V => (B = k(B, V), B), N);
  }
  e.reduce = d;
  function u(M, k) {
    let R;
    const N = {
      onWillAddFirstListener() {
        R = M(B.fire, B);
      },
      onDidRemoveLastListener() {
        R?.dispose();
      }
    };
    k || t(N);
    const B = new L(N);
    return k?.add(B), B.event;
  }
  function f(M, k) {
    return k instanceof Array ? k.push(M) : k && k.add(M), M;
  }
  function p(M, k, R = 100, N = !1, B = !1, V, z) {
    let _e,
      Q,
      St,
      he = 0,
      dt;
    const Ii = {
      leakWarningThreshold: V,
      onWillAddFirstListener() {
        _e = M(us => {
          he++, Q = k(Q, us), N && !St && (ti.fire(Q), Q = void 0), dt ??= () => {
            const cn = Q;
            Q = void 0, St = void 0, (!N || he > 1) && ti.fire(cn), he = 0;
          }, typeof R == "number" ? (clearTimeout(St), St = setTimeout(dt, R)) : St === void 0 && (St = 0, queueMicrotask(dt));
        });
      },
      onWillRemoveListener() {
        B && he > 0 && dt?.();
      },
      onDidRemoveLastListener() {
        dt = void 0, _e.dispose();
      }
    };
    z || t(Ii);
    const ti = new L(Ii);
    return z?.add(ti), ti.event;
  }
  e.debounce = p;
  function m(M, k = 0, R) {
    return e.debounce(M, (N, B) => N ? (N.push(B), N) : [B], k, void 0, !0, void 0, R);
  }
  e.accumulate = m;
  function _(M, k = (N, B) => N === B, R) {
    let N = !0,
      B;
    return a(M, V => {
      const z = N || !k(V, B);
      return N = !1, B = V, z;
    }, R);
  }
  e.latch = _;
  function v(M, k, R) {
    return [e.filter(M, k, R), e.filter(M, N => !k(N), R)];
  }
  e.split = v;
  function y(M, k = !1, R = [], N) {
    let B = R.slice(),
      V = M(Q => {
        B ? B.push(Q) : _e.fire(Q);
      });
    N && N.add(V);
    const z = () => {
        B?.forEach(Q => _e.fire(Q)), B = null;
      },
      _e = new L({
        onWillAddFirstListener() {
          V || (V = M(Q => _e.fire(Q)), N && N.add(V));
        },
        onDidAddFirstListener() {
          B && (k ? setTimeout(z) : z());
        },
        onDidRemoveLastListener() {
          V && V.dispose(), V = null;
        }
      });
    return N && N.add(_e), _e.event;
  }
  e.buffer = y;
  function C(M, k) {
    return (N, B, V) => {
      const z = k(new E());
      return M(function (_e) {
        const Q = z.evaluate(_e);
        Q !== D && N.call(B, Q);
      }, void 0, V);
    };
  }
  e.chain = C;
  const D = Symbol("HaltChainable");
  class E {
    constructor() {
      this.steps = [];
    }
    map(k) {
      return this.steps.push(k), this;
    }
    forEach(k) {
      return this.steps.push(R => (k(R), R)), this;
    }
    filter(k) {
      return this.steps.push(R => k(R) ? R : D), this;
    }
    reduce(k, R) {
      let N = R;
      return this.steps.push(B => (N = k(N, B), N)), this;
    }
    latch(k = (R, N) => R === N) {
      let R = !0,
        N;
      return this.steps.push(B => {
        const V = R || !k(B, N);
        return R = !1, N = B, V ? B : D;
      }), this;
    }
    evaluate(k) {
      for (const R of this.steps) if (k = R(k), k === D) break;
      return k;
    }
  }
  function w(M, k, R = N => N) {
    const N = (..._e) => z.fire(R(..._e)),
      B = () => M.on(k, N),
      V = () => M.removeListener(k, N),
      z = new L({
        onWillAddFirstListener: B,
        onDidRemoveLastListener: V
      });
    return z.event;
  }
  e.fromNodeEventEmitter = w;
  function S(M) {
    let k;
    const R = () => {
        k = M.subscribe(V => B.fire(V));
      },
      N = () => {
        k?.unsubscribe(), k = void 0;
      },
      B = new L({
        onWillAddFirstListener: R,
        onDidRemoveLastListener: N
      });
    return B.event;
  }
  e.fromRxJS = S;
  function I(M, k, R = N => N) {
    const N = (..._e) => z.fire(R(..._e)),
      B = () => M.addEventListener(k, N),
      V = () => M.removeEventListener(k, N),
      z = new L({
        onWillAddFirstListener: B,
        onDidRemoveLastListener: V
      });
    return z.event;
  }
  e.fromDOMEventEmitter = I;
  function P(M, k) {
    return new Promise(R => s(M)(R, null, k));
  }
  e.toPromise = P;
  function j(M) {
    const k = new L();
    return M.then(R => {
      k.fire(R);
    }, () => {
      k.fire(void 0);
    }).finally(() => {
      k.dispose();
    }), k.event;
  }
  e.fromPromise = j;
  function ue(M, k) {
    return M(R => k.fire(R));
  }
  e.forward = ue;
  function G(M, k, R) {
    return k(R), M(N => k(N));
  }
  e.runAndSubscribe = G;
  class $ {
    constructor(k, R) {
      this._observable = k, this._counter = 0, this._hasChanged = !1;
      const N = {
        onWillAddFirstListener: () => {
          k.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          k.removeObserver(this);
        }
      };
      R || t(N), this.emitter = new L(N), R && R.add(this.emitter);
    }
    beginUpdate(k) {
      this._counter++;
    }
    handlePossibleChange(k) {}
    handleChange(k, R) {
      this._hasChanged = !0;
    }
    endUpdate(k) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function He(M, k) {
    return new $(M, k).emitter.event;
  }
  e.fromObservable = He;
  function ei(M) {
    return (k, R, N) => {
      let B = 0,
        V = !1;
      const z = {
        beginUpdate() {
          B++;
        },
        endUpdate() {
          B--, B === 0 && (M.reportChanges(), V && (V = !1, k.call(R)));
        },
        handlePossibleChange() {},
        handleChange() {
          V = !0;
        }
      };
      M.addObserver(z), M.reportChanges();
      const _e = {
        dispose() {
          M.removeObserver(z);
        }
      };
      return N instanceof q ? N.add(_e) : Array.isArray(N) && N.push(_e), _e;
    };
  }
  e.fromObservableLight = ei;
})(x || (x = {}));
var $r = class Va {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${Va._idPool++}`, Va.all.add(this);
  }
  start(t) {
    this._stopWatch = new M1(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
$r.all = new Set(), $r._idPool = 0;
var O1 = $r,
  Kl = -1,
  F1 = 1;
function Yl() {
  return (F1++).toString(16).padStart(3, "0");
}
var B1 = class {
    constructor(e, t, i = Yl()) {
      this._errorHandler = e, this.threshold = t, this.name = i, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const i = this.threshold;
      if (i <= 0 || t < i) return;
      this._stacks || (this._stacks = new Map());
      const s = e.value,
        n = this._stacks.get(s) || 0;
      if (this._stacks.set(s, n + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = i * .5;
        const [r, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(r);
        const c = o / t > .3 ? "dominated" : "popular",
          h = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          d = new jl(c, a, r, t, h);
        this._errorHandler(d), Bi(d, "emitter_listener_leak");
      }
      return () => {
        const r = this._stacks.get(s) || 0;
        r <= 1 ? this._stacks.delete(s) : this._stacks.set(s, r - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [i, s] of this._stacks) (!e || t < s) && (e = [i, s], t = s);
      return e;
    }
  },
  zr = class Ru {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new Ru(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  jl = class extends Error {
    constructor(e, t, i, s, n) {
      super(n ? `[${n}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = s, this.details = t, this.stack = i;
    }
  },
  H1 = class extends jl {
    constructor(e, t, i, s, n) {
      super(e, t, i, s, n), this.name = "ListenerRefusalError";
    }
  },
  bn = class {
    constructor(e) {
      this.value = e;
    }
  },
  U1 = 2,
  Xl = (e, t) => {
    if (e instanceof bn) t(e);else for (let i = 0; i < e.length; i++) {
      const s = e[i];
      s && t(s);
    }
  },
  L = class {
    constructor(e) {
      this._size = 0, this._options = e, (Kl > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? Kl, this._leakWarningName = this._options?.leakWarningName ?? Yl(), this._leakWarningErrorHandler = this._options?.onListenerError ?? vt), this._perfMon = this._options?._profName ? new O1(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new B1(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (ql) {
            const e = this._listeners;
            queueMicrotask(() => {
              Xl(e, t => t.stack?.print());
            });
          }
          Xl(this._listeners, e => {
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
            const h = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              d = h[1] / this._size > .3 ? "dominated" : "popular",
              u = new H1(d, `${c}. HINT: Stack shows most frequent listener (${h[1]}-times)`, h[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || vt)(u), Bi(u, "emitter_listener_refusal"), ee.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return Bi(a, "emitter_use_after_dispose"), ee.None;
        }
        t && (e = e.bind(t));
        const s = new bn(e);
        let n, r;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (s.stack = zr.create(), n = a.check(s.stack, this._size + 1));
        }
        ql && (s.stack = r ?? zr.create()), this._listeners ? this._listeners instanceof bn ? (this._deliveryQueue ??= new $1(), this._listeners = [this._listeners, s]) : this._listeners.push(s) : (this._options?.onWillAddFirstListener?.(this), this._listeners = s, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = re(() => {
          n?.(), this._removeListener(s);
        });
        return i instanceof q ? i.add(o) : Array.isArray(i) && i.push(o), o;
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
      const s = this._deliveryQueue.current === this;
      if (this._size * U1 <= t.length) {
        let n = 0;
        for (let r = 0; r < t.length; r++) t[r] ? t[n++] = t[r] : s && n < this._deliveryQueue.end && (this._deliveryQueue.end--, n < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = n;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const i = this._options?.onListenerError || vt;
      if (!i) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (s) {
        i(s);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof bn) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  $1 = class {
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
  Wr = class {
    constructor() {
      this.data = [];
    }
    wrapEvent(e, t, i) {
      return (s, n, r) => e(o => {
        const a = this.data[this.data.length - 1];
        if (!t) {
          a ? a.buffers.push(() => s.call(n, o)) : s.call(n, o);
          return;
        }
        const c = a;
        if (!c) {
          s.call(n, t(i, o));
          return;
        }
        c.items ??= [], c.items.push(o), c.buffers.length === 0 && a.buffers.push(() => {
          c.reducedResult ??= i ? c.items.reduce(t, i) : c.items.reduce(t), s.call(n, c.reducedResult);
        });
      }, void 0, r);
    }
    bufferEvents(e) {
      const t = {
        buffers: new Array()
      };
      this.data.push(t);
      const i = e();
      return this.data.pop(), t.buffers.forEach(s => s()), i;
    }
  },
  ws = class {
    constructor() {
      this.listening = !1, this.inputEvent = x.None, this.emitter = new L({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new De(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new De(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = x.None, this.emitter.dispose();
    }
  },
  Vr = class {
    constructor() {
      this.mapWindowIdToZoomLevel = new Map(), this._onDidChangeZoomLevel = new L(), this.onDidChangeZoomLevel = this._onDidChangeZoomLevel.event, this.mapWindowIdToZoomFactor = new Map(), this._onDidChangeFullscreen = new L(), this.onDidChangeFullscreen = this._onDidChangeFullscreen.event, this.mapWindowIdToFullScreen = new Map();
    }
    getZoomLevel(t) {
      return this.mapWindowIdToZoomLevel.get(this.getWindowId(t)) ?? 0;
    }
    setZoomLevel(t, i) {
      if (this.getZoomLevel(i) === t) return;
      const s = this.getWindowId(i);
      this.mapWindowIdToZoomLevel.set(s, t), this._onDidChangeZoomLevel.fire(s);
    }
    getZoomFactor(t) {
      return this.mapWindowIdToZoomFactor.get(this.getWindowId(t)) ?? 1;
    }
    setZoomFactor(t, i) {
      this.mapWindowIdToZoomFactor.set(this.getWindowId(i), t);
    }
    setFullscreen(t, i) {
      if (this.isFullscreen(i) === t) return;
      const s = this.getWindowId(i);
      this.mapWindowIdToFullScreen.set(s, t), this._onDidChangeFullscreen.fire(s);
    }
    isFullscreen(t) {
      return !!this.mapWindowIdToFullScreen.get(this.getWindowId(t));
    }
    getWindowId(t) {
      return t.vscodeWindowId;
    }
  };
Vr.INSTANCE = new Vr();
var Hi = Vr;
function z1(e, t, i) {
  typeof t == "string" && (t = e.matchMedia(t)), t.addEventListener("change", i);
}
function W1(e, t) {
  Hi.INSTANCE.setZoomLevel(e, t);
}
function Zl(e) {
  return Hi.INSTANCE.getZoomLevel(e);
}
var K5 = Hi.INSTANCE.onDidChangeZoomLevel;
function V1(e) {
  return Hi.INSTANCE.getZoomFactor(e);
}
function G1(e, t) {
  Hi.INSTANCE.setZoomFactor(e, t);
}
var Y5 = Hi.INSTANCE.onDidChangeFullscreen,
  Ui = navigator.userAgent,
  yn = Ui.indexOf("Firefox") >= 0,
  wn = Ui.indexOf("AppleWebKit") >= 0,
  Gr = Ui.indexOf("Chrome") >= 0,
  Ql = !Gr && Ui.indexOf("Safari") >= 0,
  j5 = Ui.indexOf("Electron/") >= 0,
  X5 = Ui.indexOf("Android") >= 0,
  _n = !1;
if (typeof A.matchMedia == "function") {
  const e = A.matchMedia("(display-mode: standalone) or (display-mode: window-controls-overlay)"),
    t = A.matchMedia("(display-mode: fullscreen)");
  _n = e.matches, z1(A, e, ({
    matches: i
  }) => {
    _n && t.matches || (_n = i);
  });
}
function q1() {
  return _n;
}
var $i = "en",
  Sn = !1,
  Cn = !1,
  _s = !1,
  K1 = !1,
  Jl = !1,
  qr = !1,
  Y1 = !1,
  j1 = !1,
  X1 = !1,
  Z1 = !1,
  Dn = void 0,
  En = $i,
  ec = $i,
  Q1 = void 0,
  kt = void 0,
  Tt = globalThis,
  Me = void 0;
typeof Tt.vscode < "u" && typeof Tt.vscode.process < "u" ? Me = Tt.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (Me = process);
var tc = typeof Me?.versions?.electron == "string",
  J1 = tc && Me?.type === "renderer";
if (typeof Me == "object") {
  Sn = Me.platform === "win32", Cn = Me.platform === "darwin", _s = Me.platform === "linux", K1 = _s && !!Me.env.SNAP && !!Me.env.SNAP_REVISION, Y1 = tc, X1 = !!Me.env.CI || !!Me.env.BUILD_ARTIFACTSTAGINGDIRECTORY, Dn = $i, En = $i;
  const e = Me.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    Dn = t.userLocale, ec = t.osLocale, En = t.resolvedLanguage || $i, Q1 = t.languagePack?.translationsConfigFile;
  } catch {}
  Jl = !0;
} else typeof navigator == "object" && !J1 ? (kt = navigator.userAgent, Sn = kt.indexOf("Windows") >= 0, Cn = kt.indexOf("Macintosh") >= 0, j1 = (kt.indexOf("Macintosh") >= 0 || kt.indexOf("iPad") >= 0 || kt.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, _s = kt.indexOf("Linux") >= 0, Z1 = kt?.indexOf("Mobi") >= 0, qr = !0, En = Dl() || $i, Dn = navigator.language.toLowerCase(), ec = Dn) : console.error("Unable to resolve platform.");
var Kr = 0;
Cn ? Kr = 1 : Sn ? Kr = 3 : _s && (Kr = 2);
var At = Sn,
  Pe = Cn,
  ic = _s,
  kn = Jl,
  ef = qr,
  tf = qr && typeof Tt.importScripts == "function",
  sf = tf ? Tt.origin : void 0,
  bt = kt,
  $t = En,
  sc;
(e => {
  function t() {
    return $t;
  }
  e.value = t;
  function i() {
    return $t.length === 2 ? $t === "en" : $t.length >= 3 ? $t[0] === "e" && $t[1] === "n" && $t[2] === "-" : !1;
  }
  e.isDefaultVariant = i;
  function s() {
    return $t === "en";
  }
  e.isDefault = s;
})(sc || (sc = {}));
var nf = typeof Tt.postMessage == "function" && !Tt.importScripts,
  rf = (() => {
    if (nf) {
      const e = [];
      Tt.addEventListener("message", i => {
        if (i.data && i.data.vscodeScheduleAsyncWork) for (let s = 0, n = e.length; s < n; s++) {
          const r = e[s];
          if (r.id === i.data.vscodeScheduleAsyncWork) {
            e.splice(s, 1), r.callback();
            return;
          }
        }
      });
      let t = 0;
      return i => {
        const s = ++t;
        e.push({
          id: s,
          callback: i
        }), Tt.postMessage({
          vscodeScheduleAsyncWork: s
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  of = !!(bt && bt.indexOf("Chrome") >= 0),
  Z5 = !!(bt && bt.indexOf("Firefox") >= 0),
  Q5 = !!(!of && bt && bt.indexOf("Safari") >= 0),
  J5 = !!(bt && bt.indexOf("Edg/") >= 0),
  ev = !!(bt && bt.indexOf("Android") >= 0),
  tv = Me?.arch,
  iv = Me?.platform,
  sv = Me?.versions?.node,
  nv = {
    clipboard: {
      writeText: kn || document.queryCommandSupported && document.queryCommandSupported("copy") || !!(navigator && navigator.clipboard && navigator.clipboard.writeText),
      readText: kn || !!(navigator && navigator.clipboard && navigator.clipboard.readText)
    },
    keyboard: kn || q1() ? 0 : navigator.keyboard || Ql ? 1 : 2,
    touch: "ontouchstart" in A || navigator.maxTouchPoints > 0,
    pointerEvents: A.PointerEvent && ("ontouchstart" in A || navigator.maxTouchPoints > 0)
  },
  nc = (e => (e[e.DependsOnKbLayout = -1] = "DependsOnKbLayout", e[e.Unknown = 0] = "Unknown", e[e.Backspace = 1] = "Backspace", e[e.Tab = 2] = "Tab", e[e.Enter = 3] = "Enter", e[e.Shift = 4] = "Shift", e[e.Ctrl = 5] = "Ctrl", e[e.Alt = 6] = "Alt", e[e.PauseBreak = 7] = "PauseBreak", e[e.CapsLock = 8] = "CapsLock", e[e.Escape = 9] = "Escape", e[e.Space = 10] = "Space", e[e.PageUp = 11] = "PageUp", e[e.PageDown = 12] = "PageDown", e[e.End = 13] = "End", e[e.Home = 14] = "Home", e[e.LeftArrow = 15] = "LeftArrow", e[e.UpArrow = 16] = "UpArrow", e[e.RightArrow = 17] = "RightArrow", e[e.DownArrow = 18] = "DownArrow", e[e.Insert = 19] = "Insert", e[e.Delete = 20] = "Delete", e[e.Digit0 = 21] = "Digit0", e[e.Digit1 = 22] = "Digit1", e[e.Digit2 = 23] = "Digit2", e[e.Digit3 = 24] = "Digit3", e[e.Digit4 = 25] = "Digit4", e[e.Digit5 = 26] = "Digit5", e[e.Digit6 = 27] = "Digit6", e[e.Digit7 = 28] = "Digit7", e[e.Digit8 = 29] = "Digit8", e[e.Digit9 = 30] = "Digit9", e[e.KeyA = 31] = "KeyA", e[e.KeyB = 32] = "KeyB", e[e.KeyC = 33] = "KeyC", e[e.KeyD = 34] = "KeyD", e[e.KeyE = 35] = "KeyE", e[e.KeyF = 36] = "KeyF", e[e.KeyG = 37] = "KeyG", e[e.KeyH = 38] = "KeyH", e[e.KeyI = 39] = "KeyI", e[e.KeyJ = 40] = "KeyJ", e[e.KeyK = 41] = "KeyK", e[e.KeyL = 42] = "KeyL", e[e.KeyM = 43] = "KeyM", e[e.KeyN = 44] = "KeyN", e[e.KeyO = 45] = "KeyO", e[e.KeyP = 46] = "KeyP", e[e.KeyQ = 47] = "KeyQ", e[e.KeyR = 48] = "KeyR", e[e.KeyS = 49] = "KeyS", e[e.KeyT = 50] = "KeyT", e[e.KeyU = 51] = "KeyU", e[e.KeyV = 52] = "KeyV", e[e.KeyW = 53] = "KeyW", e[e.KeyX = 54] = "KeyX", e[e.KeyY = 55] = "KeyY", e[e.KeyZ = 56] = "KeyZ", e[e.Meta = 57] = "Meta", e[e.ContextMenu = 58] = "ContextMenu", e[e.F1 = 59] = "F1", e[e.F2 = 60] = "F2", e[e.F3 = 61] = "F3", e[e.F4 = 62] = "F4", e[e.F5 = 63] = "F5", e[e.F6 = 64] = "F6", e[e.F7 = 65] = "F7", e[e.F8 = 66] = "F8", e[e.F9 = 67] = "F9", e[e.F10 = 68] = "F10", e[e.F11 = 69] = "F11", e[e.F12 = 70] = "F12", e[e.F13 = 71] = "F13", e[e.F14 = 72] = "F14", e[e.F15 = 73] = "F15", e[e.F16 = 74] = "F16", e[e.F17 = 75] = "F17", e[e.F18 = 76] = "F18", e[e.F19 = 77] = "F19", e[e.F20 = 78] = "F20", e[e.F21 = 79] = "F21", e[e.F22 = 80] = "F22", e[e.F23 = 81] = "F23", e[e.F24 = 82] = "F24", e[e.NumLock = 83] = "NumLock", e[e.ScrollLock = 84] = "ScrollLock", e[e.Semicolon = 85] = "Semicolon", e[e.Equal = 86] = "Equal", e[e.Comma = 87] = "Comma", e[e.Minus = 88] = "Minus", e[e.Period = 89] = "Period", e[e.Slash = 90] = "Slash", e[e.Backquote = 91] = "Backquote", e[e.BracketLeft = 92] = "BracketLeft", e[e.Backslash = 93] = "Backslash", e[e.BracketRight = 94] = "BracketRight", e[e.Quote = 95] = "Quote", e[e.OEM_8 = 96] = "OEM_8", e[e.IntlBackslash = 97] = "IntlBackslash", e[e.Numpad0 = 98] = "Numpad0", e[e.Numpad1 = 99] = "Numpad1", e[e.Numpad2 = 100] = "Numpad2", e[e.Numpad3 = 101] = "Numpad3", e[e.Numpad4 = 102] = "Numpad4", e[e.Numpad5 = 103] = "Numpad5", e[e.Numpad6 = 104] = "Numpad6", e[e.Numpad7 = 105] = "Numpad7", e[e.Numpad8 = 106] = "Numpad8", e[e.Numpad9 = 107] = "Numpad9", e[e.NumpadMultiply = 108] = "NumpadMultiply", e[e.NumpadAdd = 109] = "NumpadAdd", e[e.NUMPAD_SEPARATOR = 110] = "NUMPAD_SEPARATOR", e[e.NumpadSubtract = 111] = "NumpadSubtract", e[e.NumpadDecimal = 112] = "NumpadDecimal", e[e.NumpadDivide = 113] = "NumpadDivide", e[e.KEY_IN_COMPOSITION = 114] = "KEY_IN_COMPOSITION", e[e.ABNT_C1 = 115] = "ABNT_C1", e[e.ABNT_C2 = 116] = "ABNT_C2", e[e.AudioVolumeMute = 117] = "AudioVolumeMute", e[e.AudioVolumeUp = 118] = "AudioVolumeUp", e[e.AudioVolumeDown = 119] = "AudioVolumeDown", e[e.BrowserSearch = 120] = "BrowserSearch", e[e.BrowserHome = 121] = "BrowserHome", e[e.BrowserBack = 122] = "BrowserBack", e[e.BrowserForward = 123] = "BrowserForward", e[e.MediaTrackNext = 124] = "MediaTrackNext", e[e.MediaTrackPrevious = 125] = "MediaTrackPrevious", e[e.MediaStop = 126] = "MediaStop", e[e.MediaPlayPause = 127] = "MediaPlayPause", e[e.LaunchMediaPlayer = 128] = "LaunchMediaPlayer", e[e.LaunchMail = 129] = "LaunchMail", e[e.LaunchApp2 = 130] = "LaunchApp2", e[e.Clear = 131] = "Clear", e[e.MAX_VALUE = 132] = "MAX_VALUE", e))(nc || {}),
  Yr = class {
    constructor() {
      this._keyCodeToStr = [], this._strToKeyCode = Object.create(null);
    }
    define(e, t) {
      this._keyCodeToStr[e] = t, this._strToKeyCode[t.toLowerCase()] = e;
    }
    keyCodeToStr(e) {
      return this._keyCodeToStr[e];
    }
    strToKeyCode(e) {
      return this._strToKeyCode[e.toLowerCase()] || 0;
    }
  },
  Tn = new Yr(),
  jr = new Yr(),
  Xr = new Yr(),
  rc = new Array(230),
  af = {},
  lf = [],
  cf = Object.create(null),
  hf = Object.create(null),
  oc = [],
  Zr = [];
for (let e = 0; e <= 193; e++) oc[e] = -1;
for (let e = 0; e <= 132; e++) Zr[e] = -1;