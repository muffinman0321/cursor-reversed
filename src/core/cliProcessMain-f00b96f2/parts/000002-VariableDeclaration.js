var Pe = Zn,
  sc = class {
    constructor() {
      this._first = Pe.Undefined, this._last = Pe.Undefined, this._size = 0;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._first;
    }
    isEmpty() {
      return this._first === Pe.Undefined;
    }
    clear() {
      let e = this._first;
      for (; e !== Pe.Undefined;) {
        const t = e.next;
        e.prev = Pe.Undefined, e.next = Pe.Undefined, e = t;
      }
      this._first = Pe.Undefined, this._last = Pe.Undefined, this._size = 0;
    }
    unshift(e) {
      return this._insert(e, !1);
    }
    push(e) {
      return this._insert(e, !0);
    }
    _insert(e, t) {
      const i = new Pe(e);
      if (this._first === Pe.Undefined) this._first = i, this._last = i;else if (t) {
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
      if (this._first !== Pe.Undefined) {
        const e = this._first.element;
        return this._remove(this._first), e;
      }
    }
    pop() {
      if (this._last !== Pe.Undefined) {
        const e = this._last.element;
        return this._remove(this._last), e;
      }
    }
    remove(e) {
      this._remove(e);
    }
    _remove(e) {
      if (e.prev !== Pe.Undefined && e.next !== Pe.Undefined) {
        const t = e.prev;
        t.next = e.next, e.next.prev = t;
      } else e.prev === Pe.Undefined && e.next === Pe.Undefined ? (this._first = Pe.Undefined, this._last = Pe.Undefined) : e.next === Pe.Undefined ? (this._last = this._last.prev, this._last.next = Pe.Undefined) : e.prev === Pe.Undefined && (this._first = this._first.next, this._first.prev = Pe.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let e = this._first;
      for (; e !== Pe.Undefined;) yield e.element, e = e.next;
    }
  };
b();
var r1 = globalThis.performance && typeof globalThis.performance.now == "function",
  s1 = class Hf {
    static create(t) {
      return new Hf(t);
    }
    constructor(t) {
      this._now = r1 && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  nc = !1,
  n1 = !1,
  ne;
(e => {
  e.None = () => Q.None;
  function t(L) {
    if (n1) {
      const {
          onDidAddListener: A
        } = L,
        U = to.create();
      let O = 0;
      L.onDidAddListener = () => {
        ++O === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), U.print()), A?.();
      };
    }
  }
  function i(L, A) {
    return p(L, () => {}, 0, void 0, !0, void 0, A);
  }
  e.defer = i;
  function r(L) {
    return (A, U = null, O) => {
      let V = !1,
        G;
      return G = L(g => {
        if (!V) return G ? G.dispose() : V = !0, A.call(U, g);
      }, null, O), V && G.dispose(), G;
    };
  }
  e.once = r;
  function s(L, A) {
    return e.once(e.filter(L, A));
  }
  e.onceIf = s;
  function n(L, A, U) {
    return f((O, V = null, G) => L(g => O.call(V, A(g)), null, G), U);
  }
  e.map = n;
  function o(L, A, U) {
    return f((O, V = null, G) => L(g => {
      A(g), O.call(V, g);
    }, null, G), U);
  }
  e.forEach = o;
  function a(L, A, U) {
    return f((O, V = null, G) => L(g => A(g) && O.call(V, g), null, G), U);
  }
  e.filter = a;
  function l(L) {
    return L;
  }
  e.signal = l;
  function c(...L) {
    return (A, U = null, O) => {
      const V = ic(...L.map(G => G(g => A.call(U, g))));
      return d(V, O);
    };
  }
  e.any = c;
  function h(L, A, U, O) {
    let V = U;
    return n(L, G => (V = A(V, G), V), O);
  }
  e.reduce = h;
  function f(L, A) {
    let U;
    const O = {
      onWillAddFirstListener() {
        U = L(V.fire, V);
      },
      onDidRemoveLastListener() {
        U?.dispose();
      }
    };
    A || t(O);
    const V = new M(O);
    return A?.add(V), V.event;
  }
  function d(L, A) {
    return A instanceof Array ? A.push(L) : A && A.add(L), L;
  }
  function p(L, A, U = 100, O = !1, V = !1, G, g) {
    let _,
      S,
      P,
      K = 0,
      se;
    const J = {
      leakWarningThreshold: G,
      onWillAddFirstListener() {
        _ = L(xe => {
          K++, S = A(S, xe), O && !P && (Ue.fire(S), S = void 0), se ??= () => {
            const $e = S;
            S = void 0, P = void 0, (!O || K > 1) && Ue.fire($e), K = 0;
          }, typeof U == "number" ? (clearTimeout(P), P = setTimeout(se, U)) : P === void 0 && (P = 0, queueMicrotask(se));
        });
      },
      onWillRemoveListener() {
        V && K > 0 && se?.();
      },
      onDidRemoveLastListener() {
        se = void 0, _.dispose();
      }
    };
    g || t(J);
    const Ue = new M(J);
    return g?.add(Ue), Ue.event;
  }
  e.debounce = p;
  function v(L, A = 0, U) {
    return e.debounce(L, (O, V) => O ? (O.push(V), O) : [V], A, void 0, !0, void 0, U);
  }
  e.accumulate = v;
  function y(L, A = (O, V) => O === V, U) {
    let O = !0,
      V;
    return a(L, G => {
      const g = O || !A(G, V);
      return O = !1, V = G, g;
    }, U);
  }
  e.latch = y;
  function E(L, A, U) {
    return [e.filter(L, A, U), e.filter(L, O => !A(O), U)];
  }
  e.split = E;
  function w(L, A = !1, U = [], O) {
    let V = U.slice(),
      G = L(S => {
        V ? V.push(S) : _.fire(S);
      });
    O && O.add(G);
    const g = () => {
        V?.forEach(S => _.fire(S)), V = null;
      },
      _ = new M({
        onWillAddFirstListener() {
          G || (G = L(S => _.fire(S)), O && O.add(G));
        },
        onDidAddFirstListener() {
          V && (A ? setTimeout(g) : g());
        },
        onDidRemoveLastListener() {
          G && G.dispose(), G = null;
        }
      });
    return O && O.add(_), _.event;
  }
  e.buffer = w;
  function I(L, A) {
    return (O, V, G) => {
      const g = A(new W());
      return L(function (_) {
        const S = g.evaluate(_);
        S !== D && O.call(V, S);
      }, void 0, G);
    };
  }
  e.chain = I;
  const D = Symbol("HaltChainable");
  class W {
    constructor() {
      this.steps = [];
    }
    map(A) {
      return this.steps.push(A), this;
    }
    forEach(A) {
      return this.steps.push(U => (A(U), U)), this;
    }
    filter(A) {
      return this.steps.push(U => A(U) ? U : D), this;
    }
    reduce(A, U) {
      let O = U;
      return this.steps.push(V => (O = A(O, V), O)), this;
    }
    latch(A = (U, O) => U === O) {
      let U = !0,
        O;
      return this.steps.push(V => {
        const G = U || !A(V, O);
        return U = !1, O = V, G ? V : D;
      }), this;
    }
    evaluate(A) {
      for (const U of this.steps) if (A = U(A), A === D) break;
      return A;
    }
  }
  function R(L, A, U = O => O) {
    const O = (..._) => g.fire(U(..._)),
      V = () => L.on(A, O),
      G = () => L.removeListener(A, O),
      g = new M({
        onWillAddFirstListener: V,
        onDidRemoveLastListener: G
      });
    return g.event;
  }
  e.fromNodeEventEmitter = R;
  function C(L) {
    let A;
    const U = () => {
        A = L.subscribe(G => V.fire(G));
      },
      O = () => {
        A?.unsubscribe(), A = void 0;
      },
      V = new M({
        onWillAddFirstListener: U,
        onDidRemoveLastListener: O
      });
    return V.event;
  }
  e.fromRxJS = C;
  function F(L, A, U = O => O) {
    const O = (..._) => g.fire(U(..._)),
      V = () => L.addEventListener(A, O),
      G = () => L.removeEventListener(A, O),
      g = new M({
        onWillAddFirstListener: V,
        onDidRemoveLastListener: G
      });
    return g.event;
  }
  e.fromDOMEventEmitter = F;
  function Z(L, A) {
    return new Promise(U => r(L)(U, null, A));
  }
  e.toPromise = Z;
  function T(L) {
    const A = new M();
    return L.then(U => {
      A.fire(U);
    }, () => {
      A.fire(void 0);
    }).finally(() => {
      A.dispose();
    }), A.event;
  }
  e.fromPromise = T;
  function ie(L, A) {
    return L(U => A.fire(U));
  }
  e.forward = ie;
  function Me(L, A, U) {
    return A(U), L(O => A(O));
  }
  e.runAndSubscribe = Me;
  class B {
    constructor(A, U) {
      this._observable = A, this._counter = 0, this._hasChanged = !1;
      const O = {
        onWillAddFirstListener: () => {
          A.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          A.removeObserver(this);
        }
      };
      U || t(O), this.emitter = new M(O), U && U.add(this.emitter);
    }
    beginUpdate(A) {
      this._counter++;
    }
    handlePossibleChange(A) {}
    handleChange(A, U) {
      this._hasChanged = !0;
    }
    endUpdate(A) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function at(L, A) {
    return new B(L, A).emitter.event;
  }
  e.fromObservable = at;
  function re(L) {
    return (A, U, O) => {
      let V = 0,
        G = !1;
      const g = {
        beginUpdate() {
          V++;
        },
        endUpdate() {
          V--, V === 0 && (L.reportChanges(), G && (G = !1, A.call(U)));
        },
        handlePossibleChange() {},
        handleChange() {
          G = !0;
        }
      };
      L.addObserver(g), L.reportChanges();
      const _ = {
        dispose() {
          L.removeObserver(g);
        }
      };
      return O instanceof Ve ? O.add(_) : Array.isArray(O) && O.push(_), _;
    };
  }
  e.fromObservableLight = re;
})(ne || (ne = {}));
var eo = class Rl {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${Rl._idPool++}`, Rl.all.add(this);
  }
  start(t) {
    this._stopWatch = new s1(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
eo.all = new Set(), eo._idPool = 0;
var o1 = eo,
  oc = -1,
  a1 = 1;
function ac() {
  return (a1++).toString(16).padStart(3, "0");
}
var l1 = class {
    constructor(e, t, i = ac()) {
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
        const l = o / t > .3 ? "dominated" : "popular",
          c = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          h = new lc(l, a, n, t, c);
        this._errorHandler(h), Rr(h, "emitter_listener_leak");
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
  to = class Xf {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new Xf(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  lc = class extends Error {
    constructor(e, t, i, r, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = r, this.details = t, this.stack = i;
    }
  },
  c1 = class extends lc {
    constructor(e, t, i, r, s) {
      super(e, t, i, r, s), this.name = "ListenerRefusalError";
    }
  },
  ks = class {
    constructor(e) {
      this.value = e;
    }
  },
  u1 = 2,
  cc = (e, t) => {
    if (e instanceof ks) t(e);else for (let i = 0; i < e.length; i++) {
      const r = e[i];
      r && t(r);
    }
  },
  M = class {
    constructor(e) {
      this._size = 0, this._options = e, (oc > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? oc, this._leakWarningName = this._options?.leakWarningName ?? ac(), this._leakWarningErrorHandler = this._options?.onListenerError ?? yt), this._perfMon = this._options?._profName ? new o1(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new l1(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (nc) {
            const e = this._listeners;
            queueMicrotask(() => {
              cc(e, t => t.stack?.print());
            });
          }
          cc(this._listeners, e => {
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
            const l = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(l);
            const c = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              h = c[1] / this._size > .3 ? "dominated" : "popular",
              f = new c1(h, `${l}. HINT: Stack shows most frequent listener (${c[1]}-times)`, c[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || yt)(f), Rr(f, "emitter_listener_refusal"), Q.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return Rr(a, "emitter_use_after_dispose"), Q.None;
        }
        t && (e = e.bind(t));
        const r = new ks(e);
        let s, n;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (r.stack = to.create(), s = a.check(r.stack, this._size + 1));
        }
        nc && (r.stack = n ?? to.create()), this._listeners ? this._listeners instanceof ks ? (this._deliveryQueue ??= new h1(), this._listeners = [this._listeners, r]) : this._listeners.push(r) : (this._options?.onWillAddFirstListener?.(this), this._listeners = r, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = Ee(() => {
          s?.(), this._removeListener(r);
        });
        return i instanceof Ve ? i.add(o) : Array.isArray(i) && i.push(o), o;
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
      if (this._size * u1 <= t.length) {
        let s = 0;
        for (let n = 0; n < t.length; n++) t[n] ? t[s++] = t[n] : r && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = s;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const i = this._options?.onListenerError || yt;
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
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof ks) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  h1 = class {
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
  io = class extends M {
    constructor(e) {
      super(e), this._isPaused = 0, this._eventQueue = new sc(), this._mergeFn = e?.merge;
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
  f1 = class {
    constructor() {
      this.listening = !1, this.inputEvent = ne.None, this.emitter = new M({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new li(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new li(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = ne.None, this.emitter.dispose();
    }
  },
  uc = Object.freeze(function (e, t) {
    const i = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(i);
      }
    };
  }),
  ve;
(e => {
  function t(i) {
    return i === e.None || i === e.Cancelled || i instanceof Ds ? !0 : !i || typeof i != "object" ? !1 : typeof i.isCancellationRequested == "boolean" && typeof i.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: ne.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: uc
  });
})(ve || (ve = {}));
var Ds = class {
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
      return this._isCancelled ? uc : (this._emitter || (this._emitter = new M()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  Pi = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new Ds()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof Ds && this._token.cancel() : this._token = ve.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof Ds && this._token.dispose() : this._token = ve.None;
    }
  };
b(), b(), b(), b(), b(), b(), b();
function d1() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function hc() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var p1 = hc() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function Ls(e, t) {
  let i;
  return t.length === 0 ? i = e : i = e.replace(/\{(\d+)\}/g, (r, s) => {
    const n = parseInt(s, 10),
      o = t[n];
    let a = r;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), p1 && (i = "\uFF3B" + i.replace(/[aouei]/g, "$&$&") + "\uFF3D"), i;
}
function m(e, t, ...i) {
  return Ls(typeof e == "number" ? fc(e, t) : t, i);
}
function fc(e, t) {
  const i = d1()?.[e];
  if (typeof i != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return i;
}
function dc(e, t, ...i) {
  let r;
  typeof e == "number" ? r = fc(e, t) : r = t;
  const s = Ls(r, i);
  return {
    value: s,
    original: t === r ? s : Ls(t, i)
  };
}
var Qi = "en",
  Lr = !1,
  Tr = !1,
  Cr = !1,
  pc = !1,
  gc = !1,
  ro = !1,
  g1 = !1,
  mc = !1,
  m1 = !1,
  v1 = !1,
  Ts = void 0,
  Cs = Qi,
  vc = Qi,
  yc = void 0,
  Bt = void 0,
  qt = globalThis,
  et = void 0;
typeof qt.vscode < "u" && typeof qt.vscode.process < "u" ? et = qt.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (et = process);
var wc = typeof et?.versions?.electron == "string",
  y1 = wc && et?.type === "renderer";
if (typeof et == "object") {
  Lr = et.platform === "win32", Tr = et.platform === "darwin", Cr = et.platform === "linux", pc = Cr && !!et.env.SNAP && !!et.env.SNAP_REVISION, g1 = wc, m1 = !!et.env.CI || !!et.env.BUILD_ARTIFACTSTAGINGDIRECTORY, Ts = Qi, Cs = Qi;
  const e = et.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    Ts = t.userLocale, vc = t.osLocale, Cs = t.resolvedLanguage || Qi, yc = t.languagePack?.translationsConfigFile;
  } catch {}
  gc = !0;
} else typeof navigator == "object" && !y1 ? (Bt = navigator.userAgent, Lr = Bt.indexOf("Windows") >= 0, Tr = Bt.indexOf("Macintosh") >= 0, mc = (Bt.indexOf("Macintosh") >= 0 || Bt.indexOf("iPad") >= 0 || Bt.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, Cr = Bt.indexOf("Linux") >= 0, v1 = Bt?.indexOf("Mobi") >= 0, ro = !0, Cs = hc() || Qi, Ts = navigator.language.toLowerCase(), vc = Ts) : console.error("Unable to resolve platform.");
var Ji = (e => (e[e.Web = 0] = "Web", e[e.Mac = 1] = "Mac", e[e.Linux = 2] = "Linux", e[e.Windows = 3] = "Windows", e))(Ji || {});
function w1(e) {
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
var Os = 0;
Tr ? Os = 1 : Lr ? Os = 3 : Cr && (Os = 2);
var Re = Lr,
  Tt = Tr,
  tt = Cr,
  _1 = pc,
  E1 = gc,
  zt = ro,
  S1 = ro && typeof qt.importScripts == "function",
  b1 = S1 ? qt.origin : void 0,
  Us = Os,
  Ct = Bt,
  Ot = Cs,
  _c;
(e => {
  function t() {
    return Ot;
  }
  e.value = t;
  function i() {
    return Ot.length === 2 ? Ot === "en" : Ot.length >= 3 ? Ot[0] === "e" && Ot[1] === "n" && Ot[2] === "-" : !1;
  }
  e.isDefaultVariant = i;
  function r() {
    return Ot === "en";
  }
  e.isDefault = r;
})(_c || (_c = {}));
var Ec = yc,
  x1 = typeof qt.postMessage == "function" && !qt.importScripts,
  I1 = (() => {
    if (x1) {
      const e = [];
      qt.addEventListener("message", i => {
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
        }), qt.postMessage({
          vscodeScheduleAsyncWork: r
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  Yi = (e => (e[e.Windows = 1] = "Windows", e[e.Macintosh = 2] = "Macintosh", e[e.Linux = 3] = "Linux", e))(Yi || {}),
  so = Tr || mc ? 2 : Lr ? 1 : 3,
  Sc = !!(Ct && Ct.indexOf("Chrome") >= 0),
  P1 = !!(Ct && Ct.indexOf("Firefox") >= 0),
  R1 = !!(!Sc && Ct && Ct.indexOf("Safari") >= 0),
  A1 = !!(Ct && Ct.indexOf("Edg/") >= 0),
  tw = !!(Ct && Ct.indexOf("Android") >= 0),
  iw = et?.arch,
  rw = et?.platform,
  sw = et?.versions?.node,
  Ri,
  no = globalThis.vscode;
if (typeof no < "u" && typeof no.process < "u") {
  const e = no.process;
  Ri = {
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
} else typeof process < "u" && typeof process?.versions?.node == "string" ? Ri = {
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
} : Ri = {
  get platform() {
    return Re ? "win32" : Tt ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var Or = Ri.cwd,
  Ut = Ri.env,
  bc = Ri.platform,
  xc = Ri.arch,
  k1 = 65,
  D1 = 97,
  L1 = 90,
  T1 = 122,
  Ai = 46,
  ze = 47,
  ct = 92,
  Gt = 58,
  C1 = 63,
  Ic = class extends Error {
    constructor(e, t, i) {
      let r;
      typeof t == "string" && t.indexOf("not ") === 0 ? (r = "must not be", t = t.replace(/^not /, "")) : r = "must be";
      const s = e.indexOf(".") !== -1 ? "property" : "argument";
      let n = `The "${e}" ${s} ${r} of type ${t}`;
      n += `. Received type ${typeof i}`, super(n), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function O1(e, t) {
  if (e === null || typeof e != "object") throw new Ic(t, "Object", e);
}
function Ae(e, t) {
  if (typeof e != "string") throw new Ic(t, "string", e);
}
var ut = bc === "win32";
function Y(e) {
  return e === ze || e === ct;
}
function oo(e) {
  return e === ze;
}
function Kt(e) {
  return e >= k1 && e <= L1 || e >= D1 && e <= T1;
}
function Ns(e, t, i, r) {
  let s = "",
    n = 0,
    o = -1,
    a = 0,
    l = 0;
  for (let c = 0; c <= e.length; ++c) {
    if (c < e.length) l = e.charCodeAt(c);else {
      if (r(l)) break;
      l = ze;
    }
    if (r(l)) {
      if (!(o === c - 1 || a === 1)) if (a === 2) {
        if (s.length < 2 || n !== 2 || s.charCodeAt(s.length - 1) !== Ai || s.charCodeAt(s.length - 2) !== Ai) {
          if (s.length > 2) {
            const h = s.lastIndexOf(i);
            h === -1 ? (s = "", n = 0) : (s = s.slice(0, h), n = s.length - 1 - s.lastIndexOf(i)), o = c, a = 0;
            continue;
          } else if (s.length !== 0) {
            s = "", n = 0, o = c, a = 0;
            continue;
          }
        }
        t && (s += s.length > 0 ? `${i}..` : "..", n = 2);
      } else s.length > 0 ? s += `${i}${e.slice(o + 1, c)}` : s = e.slice(o + 1, c), n = c - o - 1;
      o = c, a = 0;
    } else l === Ai && a !== -1 ? ++a : a = -1;
  }
  return s;
}
function U1(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function Pc(e, t) {
  O1(t, "pathObject");
  const i = t.dir || t.root,
    r = t.base || `${t.name || ""}${U1(t.ext)}`;
  return i ? i === t.root ? `${i}${r}` : `${i}${e}${r}` : r;
}