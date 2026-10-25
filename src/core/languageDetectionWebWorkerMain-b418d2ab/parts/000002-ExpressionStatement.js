(e => {
  e.None = () => Disposable.None;
  function t(_) {
    if (_enableSnapshotPotentialLeakWarning) {
      const {
          onDidAddListener: h
        } = _,
        v = Stacktrace.create();
      let f = 0;
      _.onDidAddListener = () => {
        ++f === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), v.print()), h?.();
      };
    }
  }
  function r(_, h) {
    return A(_, () => {}, 0, void 0, !0, void 0, h);
  }
  e.defer = r;
  function s(_) {
    return (h, v = null, f) => {
      let p = !1,
        b;
      return b = _(w => {
        if (!p) return b ? b.dispose() : p = !0, h.call(v, w);
      }, null, f), p && b.dispose(), b;
    };
  }
  e.once = s;
  function i(_, h) {
    return e.once(e.filter(_, h));
  }
  e.onceIf = i;
  function n(_, h, v) {
    return c((f, p = null, b) => _(w => f.call(p, h(w)), null, b), v);
  }
  e.map = n;
  function o(_, h, v) {
    return c((f, p = null, b) => _(w => {
      h(w), f.call(p, w);
    }, null, b), v);
  }
  e.forEach = o;
  function a(_, h, v) {
    return c((f, p = null, b) => _(w => h(w) && f.call(p, w), null, b), v);
  }
  e.filter = a;
  function l(_) {
    return _;
  }
  e.signal = l;
  function u(..._) {
    return (h, v = null, f) => {
      const p = combinedDisposable(..._.map(b => b(w => h.call(v, w))));
      return m(p, f);
    };
  }
  e.any = u;
  function d(_, h, v, f) {
    let p = v;
    return n(_, b => (p = h(p, b), p), f);
  }
  e.reduce = d;
  function c(_, h) {
    let v;
    const f = {
      onWillAddFirstListener() {
        v = _(p.fire, p);
      },
      onDidRemoveLastListener() {
        v?.dispose();
      }
    };
    h || t(f);
    const p = new Emitter(f);
    return h?.add(p), p.event;
  }
  function m(_, h) {
    return h instanceof Array ? h.push(_) : h && h.add(_), _;
  }
  function A(_, h, v = 100, f = !1, p = !1, b, w) {
    let S,
      x,
      U,
      H = 0,
      W;
    const r1 = {
      leakWarningThreshold: b,
      onWillAddFirstListener() {
        S = _(h1 => {
          H++, x = h(x, h1), f && !U && (B.fire(x), x = void 0), W ??= () => {
            const d1 = x;
            x = void 0, U = void 0, (!f || H > 1) && B.fire(d1), H = 0;
          }, typeof v == "number" ? (clearTimeout(U), U = setTimeout(W, v)) : U === void 0 && (U = 0, queueMicrotask(W));
        });
      },
      onWillRemoveListener() {
        p && H > 0 && W?.();
      },
      onDidRemoveLastListener() {
        W = void 0, S.dispose();
      }
    };
    w || t(r1);
    const B = new Emitter(r1);
    return w?.add(B), B.event;
  }
  e.debounce = A;
  function N(_, h = 0, v) {
    return e.debounce(_, (f, p) => f ? (f.push(p), f) : [p], h, void 0, !0, void 0, v);
  }
  e.accumulate = N;
  function T(_, h = (f, p) => f === p, v) {
    let f = !0,
      p;
    return a(_, b => {
      const w = f || !h(b, p);
      return f = !1, p = b, w;
    }, v);
  }
  e.latch = T;
  function k(_, h, v) {
    return [e.filter(_, h, v), e.filter(_, f => !h(f), v)];
  }
  e.split = k;
  function R(_, h = !1, v = [], f) {
    let p = v.slice(),
      b = _(x => {
        p ? p.push(x) : S.fire(x);
      });
    f && f.add(b);
    const w = () => {
        p?.forEach(x => S.fire(x)), p = null;
      },
      S = new Emitter({
        onWillAddFirstListener() {
          b || (b = _(x => S.fire(x)), f && f.add(b));
        },
        onDidAddFirstListener() {
          p && (h ? setTimeout(w) : w());
        },
        onDidRemoveLastListener() {
          b && b.dispose(), b = null;
        }
      });
    return f && f.add(S), S.event;
  }
  e.buffer = R;
  function D(_, h) {
    return (f, p, b) => {
      const w = h(new G());
      return _(function (S) {
        const x = w.evaluate(S);
        x !== E && f.call(p, x);
      }, void 0, b);
    };
  }
  e.chain = D;
  const E = Symbol("HaltChainable");
  class G {
    constructor() {
      this.steps = [];
    }
    map(h) {
      return this.steps.push(h), this;
    }
    forEach(h) {
      return this.steps.push(v => (h(v), v)), this;
    }
    filter(h) {
      return this.steps.push(v => h(v) ? v : E), this;
    }
    reduce(h, v) {
      let f = v;
      return this.steps.push(p => (f = h(f, p), f)), this;
    }
    latch(h = (v, f) => v === f) {
      let v = !0,
        f;
      return this.steps.push(p => {
        const b = v || !h(p, f);
        return v = !1, f = p, b ? p : E;
      }), this;
    }
    evaluate(h) {
      for (const v of this.steps) if (h = v(h), h === E) break;
      return h;
    }
  }
  function g(_, h, v = f => f) {
    const f = (...S) => w.fire(v(...S)),
      p = () => _.on(h, f),
      b = () => _.removeListener(h, f),
      w = new Emitter({
        onWillAddFirstListener: p,
        onDidRemoveLastListener: b
      });
    return w.event;
  }
  e.fromNodeEventEmitter = g;
  function C(_) {
    let h;
    const v = () => {
        h = _.subscribe(b => p.fire(b));
      },
      f = () => {
        h?.unsubscribe(), h = void 0;
      },
      p = new Emitter({
        onWillAddFirstListener: v,
        onDidRemoveLastListener: f
      });
    return p.event;
  }
  e.fromRxJS = C;
  function L(_, h, v = f => f) {
    const f = (...S) => w.fire(v(...S)),
      p = () => _.addEventListener(h, f),
      b = () => _.removeEventListener(h, f),
      w = new Emitter({
        onWillAddFirstListener: p,
        onDidRemoveLastListener: b
      });
    return w.event;
  }
  e.fromDOMEventEmitter = L;
  function P(_, h) {
    return new Promise(v => s(_)(v, null, h));
  }
  e.toPromise = P;
  function $(_) {
    const h = new Emitter();
    return _.then(v => {
      h.fire(v);
    }, () => {
      h.fire(void 0);
    }).finally(() => {
      h.dispose();
    }), h.event;
  }
  e.fromPromise = $;
  function j(_, h) {
    return _(v => h.fire(v));
  }
  e.forward = j;
  function a1(_, h, v) {
    return h(v), _(f => h(f));
  }
  e.runAndSubscribe = a1;
  class l1 {
    constructor(h, v) {
      this._observable = h, this._counter = 0, this._hasChanged = !1;
      const f = {
        onWillAddFirstListener: () => {
          h.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          h.removeObserver(this);
        }
      };
      v || t(f), this.emitter = new Emitter(f), v && v.add(this.emitter);
    }
    beginUpdate(h) {
      this._counter++;
    }
    handlePossibleChange(h) {}
    handleChange(h, v) {
      this._hasChanged = !0;
    }
    endUpdate(h) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function u1(_, h) {
    return new l1(_, h).emitter.event;
  }
  e.fromObservable = u1;
  function c1(_) {
    return (h, v, f) => {
      let p = 0,
        b = !1;
      const w = {
        beginUpdate() {
          p++;
        },
        endUpdate() {
          p--, p === 0 && (_.reportChanges(), b && (b = !1, h.call(v)));
        },
        handlePossibleChange() {},
        handleChange() {
          b = !0;
        }
      };
      _.addObserver(w), _.reportChanges();
      const S = {
        dispose() {
          _.removeObserver(w);
        }
      };
      return f instanceof DisposableStore ? f.add(S) : Array.isArray(f) && f.push(S), S;
    };
  }
  e.fromObservableLight = c1;
})(Event || (Event = {}));
var _EventProfiling = class X {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${X._idPool++}`, X.all.add(this);
  }
  start(t) {
    this._stopWatch = new StopWatch(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
_EventProfiling.all = new Set(), _EventProfiling._idPool = 0;
var EventProfiling = _EventProfiling,
  _globalLeakWarningThreshold = -1,
  leakageMonitorId = 1;
function nextLeakageMonitorName() {
  return (leakageMonitorId++).toString(16).padStart(3, "0");
}
var LeakageMonitor = class {
    constructor(e, t, r = nextLeakageMonitorName()) {
      this._errorHandler = e, this.threshold = t, this.name = r, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const r = this.threshold;
      if (r <= 0 || t < r) return;
      this._stacks || (this._stacks = new Map());
      const s = e.value,
        i = this._stacks.get(s) || 0;
      if (this._stacks.set(s, i + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = r * .5;
        const [n, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(n);
        const l = o / t > .3 ? "dominated" : "popular",
          u = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          d = new ListenerLeakError(l, a, n, t, u);
        this._errorHandler(d), reportLifecycleMisuse(d, "emitter_listener_leak");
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
      for (const [r, s] of this._stacks) (!e || t < s) && (e = [r, s], t = s);
      return e;
    }
  },
  Stacktrace = class o1 {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new o1(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  ListenerLeakError = class extends Error {
    constructor(e, t, r, s, i) {
      super(i ? `[${i}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = s, this.details = t, this.stack = r;
    }
  },
  ListenerRefusalError = class extends ListenerLeakError {
    constructor(e, t, r, s, i) {
      super(e, t, r, s, i), this.name = "ListenerRefusalError";
    }
  },
  UniqueContainer = class {
    constructor(e) {
      this.value = e;
    }
  },
  compactionThreshold = 2,
  forEachListener = (e, t) => {
    if (e instanceof UniqueContainer) t(e);else for (let r = 0; r < e.length; r++) {
      const s = e[r];
      s && t(s);
    }
  },
  Emitter = class {
    constructor(e) {
      this._size = 0, this._options = e, (_globalLeakWarningThreshold > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? _globalLeakWarningThreshold, this._leakWarningName = this._options?.leakWarningName ?? nextLeakageMonitorName(), this._leakWarningErrorHandler = this._options?.onListenerError ?? onUnexpectedError), this._perfMon = this._options?._profName ? new EventProfiling(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new LeakageMonitor(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (_enableDisposeWithListenerWarning) {
            const e = this._listeners;
            queueMicrotask(() => {
              forEachListener(e, t => t.stack?.print());
            });
          }
          forEachListener(this._listeners, e => {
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
            const l = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(l);
            const u = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              d = u[1] / this._size > .3 ? "dominated" : "popular",
              c = new ListenerRefusalError(d, `${l}. HINT: Stack shows most frequent listener (${u[1]}-times)`, u[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || onUnexpectedError)(c), reportLifecycleMisuse(c, "emitter_listener_refusal"), Disposable.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return reportLifecycleMisuse(a, "emitter_use_after_dispose"), Disposable.None;
        }
        t && (e = e.bind(t));
        const s = new UniqueContainer(e);
        let i, n;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (s.stack = Stacktrace.create(), i = a.check(s.stack, this._size + 1));
        }
        _enableDisposeWithListenerWarning && (s.stack = n ?? Stacktrace.create()), this._listeners ? this._listeners instanceof UniqueContainer ? (this._deliveryQueue ??= new EventDeliveryQueuePrivate(), this._listeners = [this._listeners, s]) : this._listeners.push(s) : (this._options?.onWillAddFirstListener?.(this), this._listeners = s, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = toDisposable(() => {
          i?.(), this._removeListener(s);
        });
        return r instanceof DisposableStore ? r.add(o) : Array.isArray(r) && r.push(o), o;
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
      const s = this._deliveryQueue.current === this;
      if (this._size * compactionThreshold <= t.length) {
        let i = 0;
        for (let n = 0; n < t.length; n++) t[n] ? t[i++] = t[n] : s && i < this._deliveryQueue.end && (this._deliveryQueue.end--, i < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = i;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const r = this._options?.onListenerError || onUnexpectedError;
      if (!r) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (s) {
        r(s);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof UniqueContainer) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  EventDeliveryQueuePrivate = class {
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
  shortcutEvent = Object.freeze(function (e, t) {
    const r = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(r);
      }
    };
  }),
  CancellationToken;
(e => {
  function t(r) {
    return r === e.None || r === e.Cancelled || r instanceof MutableToken ? !0 : !r || typeof r != "object" ? !1 : typeof r.isCancellationRequested == "boolean" && typeof r.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Event.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: shortcutEvent
  });
})(CancellationToken || (CancellationToken = {}));
var MutableToken = class {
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
    return this._isCancelled ? shortcutEvent : (this._emitter || (this._emitter = new Emitter()), this._emitter.event);
  }
  dispose() {
    this._emitter && (this._emitter.dispose(), this._emitter = null);
  }
};
function identity(e) {
  return e;
}
var LRUCachedFunction = class {
    constructor(e, t) {
      this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = identity) : (this._fn = t, this._computeKey = e.getCacheKey);
    }
    get(e) {
      const t = this._computeKey(e);
      return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
    }
  },
  Lazy = class {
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
function splitLines(e) {
  return e.split(/\r\n|\r|\n/);
}
function compare(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function compareSubstring(e, t, r = 0, s = e.length, i = 0, n = t.length) {
  for (; r < s && i < n; r++, i++) {
    const l = e.charCodeAt(r),
      u = t.charCodeAt(i);
    if (l < u) return -1;
    if (l > u) return 1;
  }
  const o = s - r,
    a = n - i;
  return o < a ? -1 : o > a ? 1 : 0;
}
function compareSubstringIgnoreCase(e, t, r = 0, s = e.length, i = 0, n = t.length) {
  for (; r < s && i < n; r++, i++) {
    let l = e.charCodeAt(r),
      u = t.charCodeAt(i);
    if (l === u) continue;
    if (l >= 128 || u >= 128) return compareSubstring(e.toLowerCase(), t.toLowerCase(), r, s, i, n);
    isLowerAsciiLetter(l) && (l -= 32), isLowerAsciiLetter(u) && (u -= 32);
    const d = l - u;
    if (d !== 0) return d;
  }
  const o = s - r,
    a = n - i;
  return o < a ? -1 : o > a ? 1 : 0;
}
function isLowerAsciiLetter(e) {
  return e >= 97 && e <= 122;
}
function isUpperAsciiLetter(e) {
  return e >= 65 && e <= 90;
}
function equalsIgnoreCase(e, t) {
  return e.length === t.length && compareSubstringIgnoreCase(e, t) === 0;
}
var CSI_SEQUENCE = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  OSC_SEQUENCE = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  ESC_SEQUENCE = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  CONTROL_SEQUENCES = new RegExp("(?:" + [CSI_SEQUENCE.source, OSC_SEQUENCE.source, ESC_SEQUENCE.source].join("|") + ")", "g"),
  UTF8_BOM_CHARACTER = "\uFEFF",
  _GraphemeBreakTree = class z {
    static getInstance() {
      return z._INSTANCE || (z._INSTANCE = new z()), z._INSTANCE;
    }
    constructor() {
      this._data = getGraphemeBreakRawData();
    }
    getGraphemeBreakType(t) {
      if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
      if (t < 127) return 0;
      const r = this._data,
        s = r.length / 3;
      let i = 1;
      for (; i <= s;) if (t < r[3 * i]) i = 2 * i;else if (t > r[3 * i + 1]) i = 2 * i + 1;else return r[3 * i + 2];
      return 0;
    }
  };
_GraphemeBreakTree._INSTANCE = null;