var $1 = class {
    constructor(e, t, i = jr()) {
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
        r = this._stacks.get(s) || 0;
      if (this._stacks.set(s, r + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = i * .5;
        const [n, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(n);
        const l = o / t > .3 ? "dominated" : "popular",
          c = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          h = new Xr(l, a, n, t, c);
        this._errorHandler(h), Lt(h, "emitter_listener_leak");
      }
      return () => {
        const n = this._stacks.get(s) || 0;
        n <= 1 ? this._stacks.delete(s) : this._stacks.set(s, n - 1);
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
  cs = class qo {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new qo(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  Xr = class extends Error {
    constructor(e, t, i, s, r) {
      super(r ? `[${r}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = s, this.details = t, this.stack = i;
    }
  },
  H1 = class extends Xr {
    constructor(e, t, i, s, r) {
      super(e, t, i, s, r), this.name = "ListenerRefusalError";
    }
  },
  wi = class {
    constructor(e) {
      this.value = e;
    }
  },
  q1 = 2,
  Yr = (e, t) => {
    if (e instanceof wi) t(e);else for (let i = 0; i < e.length; i++) {
      const s = e[i];
      s && t(s);
    }
  },
  k = class {
    constructor(e) {
      this._size = 0, this._options = e, (Kr > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? Kr, this._leakWarningName = this._options?.leakWarningName ?? jr(), this._leakWarningErrorHandler = this._options?.onListenerError ?? di), this._perfMon = this._options?._profName ? new F1(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new $1(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (Vr) {
            const e = this._listeners;
            queueMicrotask(() => {
              Yr(e, t => t.stack?.print());
            });
          }
          Yr(this._listeners, e => {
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
              u = new H1(h, `${l}. HINT: Stack shows most frequent listener (${c[1]}-times)`, c[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || di)(u), Lt(u, "emitter_listener_refusal"), X.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return Lt(a, "emitter_use_after_dispose"), X.None;
        }
        t && (e = e.bind(t));
        const s = new wi(e);
        let r, n;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (s.stack = cs.create(), r = a.check(s.stack, this._size + 1));
        }
        Vr && (s.stack = n ?? cs.create()), this._listeners ? this._listeners instanceof wi ? (this._deliveryQueue ??= new W1(), this._listeners = [this._listeners, s]) : this._listeners.push(s) : (this._options?.onWillAddFirstListener?.(this), this._listeners = s, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = _e(() => {
          r?.(), this._removeListener(s);
        });
        return i instanceof Ee ? i.add(o) : Array.isArray(i) && i.push(o), o;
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
      if (this._size * q1 <= t.length) {
        let r = 0;
        for (let n = 0; n < t.length; n++) t[n] ? t[r++] = t[n] : s && r < this._deliveryQueue.end && (this._deliveryQueue.end--, r < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = r;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const i = this._options?.onListenerError || di;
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
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof wi) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  W1 = class {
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
  G1 = class {
    constructor(e) {
      this.event = e, this._listener = new Xe();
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
  z1 = class {
    constructor() {
      this.hasListeners = !1, this.sources = [], this.emitter = new k({
        onWillAddFirstListener: () => this.onFirstListenerAdd(),
        onDidRemoveLastListener: () => this.onLastListenerRemove()
      });
    }
    get event() {
      return this.emitter.event;
    }
    add(e) {
      const t = new G1(e);
      return this.sources.push(t), this.hasListeners && t.hook(this.emitter.fire, this.emitter), _e(Yi(() => {
        t.disposeListener();
        const s = this.sources.indexOf(t);
        s !== -1 && this.sources.splice(s, 1);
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
  V1 = class {
    constructor() {
      this.listening = !1, this.inputEvent = Z.None, this.emitter = new k({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new Xe(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new Xe(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = Z.None, this.emitter.dispose();
    }
  },
  Qr = Object.freeze(function (e, t) {
    const i = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(i);
      }
    };
  }),
  Nt;
(e => {
  function t(i) {
    return i === e.None || i === e.Cancelled || i instanceof bi ? !0 : !i || typeof i != "object" ? !1 : typeof i.isCancellationRequested == "boolean" && typeof i.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Z.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: Qr
  });
})(Nt || (Nt = {}));
var bi = class {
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
      return this._isCancelled ? Qr : (this._emitter || (this._emitter = new k()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  hs = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new bi()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof bi && this._token.cancel() : this._token = Nt.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof bi && this._token.dispose() : this._token = Nt.None;
    }
  };
function K1(e) {
  return e;
}
var j1 = class {
  constructor(e, t) {
    this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = K1) : (this._fn = t, this._computeKey = e.getCacheKey);
  }
  get(e) {
    const t = this._computeKey(e);
    return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
  }
};
p();
function X1(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
var Y1 = /{(\d+)}/g;
function mt(e, ...t) {
  return t.length === 0 ? e : e.replace(Y1, function (i, s) {
    const r = parseInt(s, 10);
    return isNaN(r) || r < 0 || r >= t.length ? i : t[r];
  });
}
function us(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function ds(e, t, i = 0, s = e.length, r = 0, n = t.length) {
  for (; i < s && r < n; i++, r++) {
    const l = e.charCodeAt(i),
      c = t.charCodeAt(r);
    if (l < c) return -1;
    if (l > c) return 1;
  }
  const o = s - i,
    a = n - r;
  return o < a ? -1 : o > a ? 1 : 0;
}
function Jr(e, t) {
  return Ft(e, t, 0, e.length, 0, t.length);
}
function Ft(e, t, i = 0, s = e.length, r = 0, n = t.length) {
  for (; i < s && r < n; i++, r++) {
    let l = e.charCodeAt(i),
      c = t.charCodeAt(r);
    if (l === c) continue;
    if (l >= 128 || c >= 128) return ds(e.toLowerCase(), t.toLowerCase(), i, s, r, n);
    Zr(l) && (l -= 32), Zr(c) && (c -= 32);
    const h = l - c;
    if (h !== 0) return h;
  }
  const o = s - i,
    a = n - r;
  return o < a ? -1 : o > a ? 1 : 0;
}
function Zr(e) {
  return e >= 97 && e <= 122;
}
function en(e) {
  return e >= 65 && e <= 90;
}
function Q1(e, t) {
  return e.length === t.length && Ft(e, t) === 0;
}
function J1(e) {
  return 55296 <= e && e <= 56319;
}
function tn(e) {
  return 56320 <= e && e <= 57343;
}
function Z1(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
var el = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  tl = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  il = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  sl = new RegExp("(?:" + [el.source, tl.source, il.source].join("|") + ")", "g");
function rl(e) {
  return e && (e = e.replace(sl, "")), e;
}
var nl = /\\\[.*?\\\]/g;
function ol(e) {
  return rl(e).replace(nl, "");
}
var Nu = "\uFEFF",
  al = class ni {
    static getInstance() {
      return ni._INSTANCE || (ni._INSTANCE = new ni()), ni._INSTANCE;
    }
    constructor() {
      this._data = ll();
    }
    getGraphemeBreakType(t) {
      if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
      if (t < 127) return 0;
      const i = this._data,
        s = i.length / 3;
      let r = 1;
      for (; r <= s;) if (t < i[3 * r]) r = 2 * r;else if (t > i[3 * r + 1]) r = 2 * r + 1;else return i[3 * r + 2];
      return 0;
    }
  };
al._INSTANCE = null;