(t => {
  t.None = () => Disposable.None;
  function e(A) {
    if (_enableSnapshotPotentialLeakWarning) {
      const {
          onDidAddListener: T
        } = A,
        I = Stacktrace.create();
      let R = 0;
      A.onDidAddListener = () => {
        ++R === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), I.print()), T?.();
      };
    }
  }
  function n(A, T) {
    return h(A, () => {}, 0, void 0, !0, void 0, T);
  }
  t.defer = n;
  function r(A) {
    return (T, I = null, R) => {
      let O = !1,
        U;
      return U = A(P => {
        if (!O) return U ? U.dispose() : O = !0, T.call(I, P);
      }, null, R), O && U.dispose(), U;
    };
  }
  t.once = r;
  function i(A, T) {
    return t.once(t.filter(A, T));
  }
  t.onceIf = i;
  function s(A, T, I) {
    return c((R, O = null, U) => A(P => R.call(O, T(P)), null, U), I);
  }
  t.map = s;
  function o(A, T, I) {
    return c((R, O = null, U) => A(P => {
      T(P), R.call(O, P);
    }, null, U), I);
  }
  t.forEach = o;
  function a(A, T, I) {
    return c((R, O = null, U) => A(P => T(P) && R.call(O, P), null, U), I);
  }
  t.filter = a;
  function u(A) {
    return A;
  }
  t.signal = u;
  function l(...A) {
    return (T, I = null, R) => {
      const O = combinedDisposable(...A.map(U => U(P => T.call(I, P))));
      return m(O, R);
    };
  }
  t.any = l;
  function f(A, T, I, R) {
    let O = I;
    return s(A, U => (O = T(O, U), O), R);
  }
  t.reduce = f;
  function c(A, T) {
    let I;
    const R = {
      onWillAddFirstListener() {
        I = A(O.fire, O);
      },
      onDidRemoveLastListener() {
        I?.dispose();
      }
    };
    T || e(R);
    const O = new Emitter(R);
    return T?.add(O), O.event;
  }
  function m(A, T) {
    return T instanceof Array ? T.push(A) : T && T.add(A), A;
  }
  function h(A, T, I = 100, R = !1, O = !1, U, P) {
    let F,
      q,
      j,
      dt = 0,
      te;
    const At = {
      leakWarningThreshold: U,
      onWillAddFirstListener() {
        F = A($t => {
          dt++, q = T(q, $t), R && !j && (_t.fire(q), q = void 0), te ??= () => {
            const Ct = q;
            q = void 0, j = void 0, (!R || dt > 1) && _t.fire(Ct), dt = 0;
          }, typeof I == "number" ? (clearTimeout(j), j = setTimeout(te, I)) : j === void 0 && (j = 0, queueMicrotask(te));
        });
      },
      onWillRemoveListener() {
        O && dt > 0 && te?.();
      },
      onDidRemoveLastListener() {
        te = void 0, F.dispose();
      }
    };
    P || e(At);
    const _t = new Emitter(At);
    return P?.add(_t), _t.event;
  }
  t.debounce = h;
  function g(A, T = 0, I) {
    return t.debounce(A, (R, O) => R ? (R.push(O), R) : [O], T, void 0, !0, void 0, I);
  }
  t.accumulate = g;
  function p(A, T = (R, O) => R === O, I) {
    let R = !0,
      O;
    return a(A, U => {
      const P = R || !T(U, O);
      return R = !1, O = U, P;
    }, I);
  }
  t.latch = p;
  function E(A, T, I) {
    return [t.filter(A, T, I), t.filter(A, R => !T(R), I)];
  }
  t.split = E;
  function d(A, T = !1, I = [], R) {
    let O = I.slice(),
      U = A(q => {
        O ? O.push(q) : F.fire(q);
      });
    R && R.add(U);
    const P = () => {
        O?.forEach(q => F.fire(q)), O = null;
      },
      F = new Emitter({
        onWillAddFirstListener() {
          U || (U = A(q => F.fire(q)), R && R.add(U));
        },
        onDidAddFirstListener() {
          O && (T ? setTimeout(P) : P());
        },
        onDidRemoveLastListener() {
          U && U.dispose(), U = null;
        }
      });
    return R && R.add(F), F.event;
  }
  t.buffer = d;
  function w(A, T) {
    return (R, O, U) => {
      const P = T(new N());
      return A(function (F) {
        const q = P.evaluate(F);
        q !== b && R.call(O, q);
      }, void 0, U);
    };
  }
  t.chain = w;
  const b = Symbol("HaltChainable");
  class N {
    constructor() {
      this.steps = [];
    }
    map(T) {
      return this.steps.push(T), this;
    }
    forEach(T) {
      return this.steps.push(I => (T(I), I)), this;
    }
    filter(T) {
      return this.steps.push(I => T(I) ? I : b), this;
    }
    reduce(T, I) {
      let R = I;
      return this.steps.push(O => (R = T(R, O), R)), this;
    }
    latch(T = (I, R) => I === R) {
      let I = !0,
        R;
      return this.steps.push(O => {
        const U = I || !T(O, R);
        return I = !1, R = O, U ? O : b;
      }), this;
    }
    evaluate(T) {
      for (const I of this.steps) if (T = I(T), T === b) break;
      return T;
    }
  }
  function _(A, T, I = R => R) {
    const R = (...F) => P.fire(I(...F)),
      O = () => A.on(T, R),
      U = () => A.removeListener(T, R),
      P = new Emitter({
        onWillAddFirstListener: O,
        onDidRemoveLastListener: U
      });
    return P.event;
  }
  t.fromNodeEventEmitter = _;
  function v(A) {
    let T;
    const I = () => {
        T = A.subscribe(U => O.fire(U));
      },
      R = () => {
        T?.unsubscribe(), T = void 0;
      },
      O = new Emitter({
        onWillAddFirstListener: I,
        onDidRemoveLastListener: R
      });
    return O.event;
  }
  t.fromRxJS = v;
  function S(A, T, I = R => R) {
    const R = (...F) => P.fire(I(...F)),
      O = () => A.addEventListener(T, R),
      U = () => A.removeEventListener(T, R),
      P = new Emitter({
        onWillAddFirstListener: O,
        onDidRemoveLastListener: U
      });
    return P.event;
  }
  t.fromDOMEventEmitter = S;
  function L(A, T) {
    return new Promise(I => r(A)(I, null, T));
  }
  t.toPromise = L;
  function y(A) {
    const T = new Emitter();
    return A.then(I => {
      T.fire(I);
    }, () => {
      T.fire(void 0);
    }).finally(() => {
      T.dispose();
    }), T.event;
  }
  t.fromPromise = y;
  function D(A, T) {
    return A(I => T.fire(I));
  }
  t.forward = D;
  function x(A, T, I) {
    return T(I), A(R => T(R));
  }
  t.runAndSubscribe = x;
  class k {
    constructor(T, I) {
      this._observable = T, this._counter = 0, this._hasChanged = !1;
      const R = {
        onWillAddFirstListener: () => {
          T.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          T.removeObserver(this);
        }
      };
      I || e(R), this.emitter = new Emitter(R), I && I.add(this.emitter);
    }
    beginUpdate(T) {
      this._counter++;
    }
    handlePossibleChange(T) {}
    handleChange(T, I) {
      this._hasChanged = !0;
    }
    endUpdate(T) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function G(A, T) {
    return new k(A, T).emitter.event;
  }
  t.fromObservable = G;
  function Vt(A) {
    return (T, I, R) => {
      let O = 0,
        U = !1;
      const P = {
        beginUpdate() {
          O++;
        },
        endUpdate() {
          O--, O === 0 && (A.reportChanges(), U && (U = !1, T.call(I)));
        },
        handlePossibleChange() {},
        handleChange() {
          U = !0;
        }
      };
      A.addObserver(P), A.reportChanges();
      const F = {
        dispose() {
          A.removeObserver(P);
        }
      };
      return R instanceof DisposableStore ? R.add(F) : Array.isArray(R) && R.push(F), F;
    };
  }
  t.fromObservableLight = Vt;
})(Event || (Event = {}));
var _EventProfiling = class Tt {
  constructor(e) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${e}_${Tt._idPool++}`, Tt.all.add(this);
  }
  start(e) {
    this._stopWatch = new StopWatch(), this.listenerCount = e;
  }
  stop() {
    if (this._stopWatch) {
      const e = this._stopWatch.elapsed();
      this.durations.push(e), this.elapsedOverall += e, this.invocationCount += 1, this._stopWatch = void 0;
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
    constructor(t, e, n = nextLeakageMonitorName()) {
      this._errorHandler = t, this.threshold = e, this.name = n, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(t, e) {
      const n = this.threshold;
      if (n <= 0 || e < n) return;
      this._stacks || (this._stacks = new Map());
      const r = t.value,
        i = this._stacks.get(r) || 0;
      if (this._stacks.set(r, i + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = n * .5;
        const [s, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${e} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(s);
        const u = o / e > .3 ? "dominated" : "popular",
          l = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          f = new ListenerLeakError(u, a, s, e, l);
        this._errorHandler(f), reportLifecycleMisuse(f, "emitter_listener_leak");
      }
      return () => {
        const s = this._stacks.get(r) || 0;
        s <= 1 ? this._stacks.delete(r) : this._stacks.set(r, s - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let t,
        e = 0;
      for (const [n, r] of this._stacks) (!t || e < r) && (t = [n, r], e = r);
      return t;
    }
  },
  Stacktrace = class Ut {
    constructor(e) {
      this.value = e;
    }
    static create() {
      const e = new Error();
      return new Ut(e.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  ListenerLeakError = class extends Error {
    constructor(t, e, n, r, i) {
      super(i ? `[${i}] potential listener LEAK detected, ${t}` : `potential listener LEAK detected, ${t}`), this.name = "ListenerLeakError", this.kind = t, this.listenerCount = r, this.details = e, this.stack = n;
    }
  },
  ListenerRefusalError = class extends ListenerLeakError {
    constructor(t, e, n, r, i) {
      super(t, e, n, r, i), this.name = "ListenerRefusalError";
    }
  },
  UniqueContainer = class {
    constructor(t) {
      this.value = t;
    }
  },
  compactionThreshold = 2,
  forEachListener = (t, e) => {
    if (t instanceof UniqueContainer) e(t);else for (let n = 0; n < t.length; n++) {
      const r = t[n];
      r && e(r);
    }
  },
  Emitter = class {
    constructor(t) {
      this._size = 0, this._options = t, (_globalLeakWarningThreshold > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? _globalLeakWarningThreshold, this._leakWarningName = this._options?.leakWarningName ?? nextLeakageMonitorName(), this._leakWarningErrorHandler = this._options?.onListenerError ?? onUnexpectedError), this._perfMon = this._options?._profName ? new EventProfiling(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new LeakageMonitor(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (_enableDisposeWithListenerWarning) {
            const t = this._listeners;
            queueMicrotask(() => {
              forEachListener(t, e => e.stack?.print());
            });
          }
          forEachListener(this._listeners, t => {
            t.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (t, e, n) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const a = this._getLeakageMonitor();
          if (a) {
            const u = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(u);
            const l = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              f = l[1] / this._size > .3 ? "dominated" : "popular",
              c = new ListenerRefusalError(f, `${u}. HINT: Stack shows most frequent listener (${l[1]}-times)`, l[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || onUnexpectedError)(c), reportLifecycleMisuse(c, "emitter_listener_refusal"), Disposable.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return reportLifecycleMisuse(a, "emitter_use_after_dispose"), Disposable.None;
        }
        e && (t = t.bind(e));
        const r = new UniqueContainer(t);
        let i, s;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (r.stack = Stacktrace.create(), i = a.check(r.stack, this._size + 1));
        }
        _enableDisposeWithListenerWarning && (r.stack = s ?? Stacktrace.create()), this._listeners ? this._listeners instanceof UniqueContainer ? (this._deliveryQueue ??= new EventDeliveryQueuePrivate(), this._listeners = [this._listeners, r]) : this._listeners.push(r) : (this._options?.onWillAddFirstListener?.(this), this._listeners = r, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = toDisposable(() => {
          i?.(), this._removeListener(r);
        });
        return n instanceof DisposableStore ? n.add(o) : Array.isArray(n) && n.push(o), o;
      }, this._event;
    }
    _removeListener(t) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const e = this._listeners,
        n = e.indexOf(t);
      if (n === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, e[n] = void 0;
      const r = this._deliveryQueue.current === this;
      if (this._size * compactionThreshold <= e.length) {
        let i = 0;
        for (let s = 0; s < e.length; s++) e[s] ? e[i++] = e[s] : r && i < this._deliveryQueue.end && (this._deliveryQueue.end--, i < this._deliveryQueue.i && this._deliveryQueue.i--);
        e.length = i;
      }
    }
    _deliver(t, e) {
      if (!t) return;
      const n = this._options?.onListenerError || onUnexpectedError;
      if (!n) {
        t.value(e);
        return;
      }
      try {
        t.value(e);
      } catch (r) {
        n(r);
      }
    }
    _deliverQueue(t) {
      const e = t.current._listeners;
      for (; t.i < t.end;) this._deliver(e[t.i++], t.value);
      t.reset();
    }
    fire(t) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof UniqueContainer) this._deliver(this._listeners, t);else {
        const e = this._deliveryQueue;
        e.enqueue(this, t, this._listeners.length), this._deliverQueue(e);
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
    enqueue(t, e, n) {
      this.i = 0, this.end = n, this.current = t, this.value = e;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  };
function getNLSLanguage() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var isPseudo = getNLSLanguage() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0,
  LANGUAGE_DEFAULT = "en",
  _isWindows = !1,
  _isMacintosh = !1,
  _isLinux = !1,
  _isLinuxSnap = !1,
  _isNative = !1,
  _isWeb = !1,
  _isElectron = !1,
  _isIOS = !1,
  _isCI = !1,
  _isMobile = !1,
  _locale = void 0,
  _language = LANGUAGE_DEFAULT,
  _platformLocale = LANGUAGE_DEFAULT,
  _translationsConfigFile = void 0,
  _userAgent = void 0,
  $globalThis = globalThis,
  nodeProcess = void 0;
typeof $globalThis.vscode < "u" && typeof $globalThis.vscode.process < "u" ? nodeProcess = $globalThis.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (nodeProcess = process);
var isElectronProcess = typeof nodeProcess?.versions?.electron == "string",
  isElectronRenderer = isElectronProcess && nodeProcess?.type === "renderer";
if (typeof nodeProcess == "object") {
  _isWindows = nodeProcess.platform === "win32", _isMacintosh = nodeProcess.platform === "darwin", _isLinux = nodeProcess.platform === "linux", _isLinuxSnap = _isLinux && !!nodeProcess.env.SNAP && !!nodeProcess.env.SNAP_REVISION, _isElectron = isElectronProcess, _isCI = !!nodeProcess.env.CI || !!nodeProcess.env.BUILD_ARTIFACTSTAGINGDIRECTORY, _locale = LANGUAGE_DEFAULT, _language = LANGUAGE_DEFAULT;
  const t = nodeProcess.env.VSCODE_NLS_CONFIG;
  if (t) try {
    const e = JSON.parse(t);
    _locale = e.userLocale, _platformLocale = e.osLocale, _language = e.resolvedLanguage || LANGUAGE_DEFAULT, _translationsConfigFile = e.languagePack?.translationsConfigFile;
  } catch {}
  _isNative = !0;
} else typeof navigator == "object" && !isElectronRenderer ? (_userAgent = navigator.userAgent, _isWindows = _userAgent.indexOf("Windows") >= 0, _isMacintosh = _userAgent.indexOf("Macintosh") >= 0, _isIOS = (_userAgent.indexOf("Macintosh") >= 0 || _userAgent.indexOf("iPad") >= 0 || _userAgent.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, _isLinux = _userAgent.indexOf("Linux") >= 0, _isMobile = _userAgent?.indexOf("Mobi") >= 0, _isWeb = !0, _language = getNLSLanguage() || LANGUAGE_DEFAULT, _locale = navigator.language.toLowerCase(), _platformLocale = _locale) : console.error("Unable to resolve platform.");
var _platform = 0;
_isMacintosh ? _platform = 1 : _isWindows ? _platform = 3 : _isLinux && (_platform = 2);
var isWindows = _isWindows,
  isMacintosh = _isMacintosh,
  isLinux = _isLinux,
  isNative = _isNative,
  isWeb = _isWeb,
  isWebWorker = _isWeb && typeof $globalThis.importScripts == "function",
  webWorkerOrigin = isWebWorker ? $globalThis.origin : void 0,
  userAgent = _userAgent,
  language = _language,
  Language;
(t => {
  function e() {
    return language;
  }
  t.value = e;
  function n() {
    return language.length === 2 ? language === "en" : language.length >= 3 ? language[0] === "e" && language[1] === "n" && language[2] === "-" : !1;
  }
  t.isDefaultVariant = n;
  function r() {
    return language === "en";
  }
  t.isDefault = r;
})(Language || (Language = {}));
var setTimeout0IsFaster = typeof $globalThis.postMessage == "function" && !$globalThis.importScripts,
  setTimeout0 = (() => {
    if (setTimeout0IsFaster) {
      const t = [];
      $globalThis.addEventListener("message", n => {
        if (n.data && n.data.vscodeScheduleAsyncWork) for (let r = 0, i = t.length; r < i; r++) {
          const s = t[r];
          if (s.id === n.data.vscodeScheduleAsyncWork) {
            t.splice(r, 1), s.callback();
            return;
          }
        }
      });
      let e = 0;
      return n => {
        const r = ++e;
        t.push({
          id: r,
          callback: n
        }), $globalThis.postMessage({
          vscodeScheduleAsyncWork: r
        }, "*");
      };
    }
    return t => setTimeout(t);
  })(),
  isChrome = !!(userAgent && userAgent.indexOf("Chrome") >= 0),
  isFirefox = !!(userAgent && userAgent.indexOf("Firefox") >= 0),
  isSafari = !!(!isChrome && userAgent && userAgent.indexOf("Safari") >= 0),
  isEdge = !!(userAgent && userAgent.indexOf("Edg/") >= 0),
  isAndroid = !!(userAgent && userAgent.indexOf("Android") >= 0),
  arch = nodeProcess?.arch,
  platformString = nodeProcess?.platform,
  nodeVersion = nodeProcess?.versions?.node,
  shortcutEvent = Object.freeze(function (t, e) {
    const n = setTimeout(t.bind(e), 0);
    return {
      dispose() {
        clearTimeout(n);
      }
    };
  }),
  CancellationToken;
(t => {
  function e(n) {
    return n === t.None || n === t.Cancelled || n instanceof MutableToken ? !0 : !n || typeof n != "object" ? !1 : typeof n.isCancellationRequested == "boolean" && typeof n.onCancellationRequested == "function";
  }
  t.isCancellationToken = e, t.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Event.None
  }), t.Cancelled = Object.freeze({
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
function identity(t) {
  return t;
}
var LRUCachedFunction = class {
    constructor(t, e) {
      this.lastCache = void 0, this.lastArgKey = void 0, typeof t == "function" ? (this._fn = t, this._computeKey = identity) : (this._fn = e, this._computeKey = t.getCacheKey);
    }
    get(t) {
      const e = this._computeKey(t);
      return this.lastArgKey !== e && (this.lastArgKey = e, this.lastCache = this._fn(t)), this.lastCache;
    }
  },
  Lazy = class {
    constructor(t) {
      this.executor = t, this._didRun = !1;
    }
    get hasValue() {
      return this._didRun;
    }
    get value() {
      if (!this._didRun) try {
        this._value = this.executor();
      } catch (t) {
        this._error = t;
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
function escapeRegExpCharacters(t) {
  return t.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function splitLines(t) {
  return t.split(/\r\n|\r|\n/);
}
function firstNonWhitespaceIndex(t) {
  for (let e = 0, n = t.length; e < n; e++) {
    const r = t.charCodeAt(e);
    if (r !== 32 && r !== 9) return e;
  }
  return -1;
}
function lastNonWhitespaceIndex(t, e = t.length - 1) {
  for (let n = e; n >= 0; n--) {
    const r = t.charCodeAt(n);
    if (r !== 32 && r !== 9) return n;
  }
  return -1;
}
function compare(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
function compareSubstring(t, e, n = 0, r = t.length, i = 0, s = e.length) {
  for (; n < r && i < s; n++, i++) {
    const u = t.charCodeAt(n),
      l = e.charCodeAt(i);
    if (u < l) return -1;
    if (u > l) return 1;
  }
  const o = r - n,
    a = s - i;
  return o < a ? -1 : o > a ? 1 : 0;
}
function compareSubstringIgnoreCase(t, e, n = 0, r = t.length, i = 0, s = e.length) {
  for (; n < r && i < s; n++, i++) {
    let u = t.charCodeAt(n),
      l = e.charCodeAt(i);
    if (u === l) continue;
    if (u >= 128 || l >= 128) return compareSubstring(t.toLowerCase(), e.toLowerCase(), n, r, i, s);
    isLowerAsciiLetter(u) && (u -= 32), isLowerAsciiLetter(l) && (l -= 32);
    const f = u - l;
    if (f !== 0) return f;
  }
  const o = r - n,
    a = s - i;
  return o < a ? -1 : o > a ? 1 : 0;
}
function isLowerAsciiLetter(t) {
  return t >= 97 && t <= 122;
}
function isUpperAsciiLetter(t) {
  return t >= 65 && t <= 90;
}
function equalsIgnoreCase(t, e) {
  return t.length === e.length && compareSubstringIgnoreCase(t, e) === 0;
}
function commonPrefixLength(t, e) {
  const n = Math.min(t.length, e.length);
  let r;
  for (r = 0; r < n; r++) if (t.charCodeAt(r) !== e.charCodeAt(r)) return r;
  return n;
}
function commonSuffixLength(t, e) {
  const n = Math.min(t.length, e.length);
  let r;
  const i = t.length - 1,
    s = e.length - 1;
  for (r = 0; r < n; r++) if (t.charCodeAt(i - r) !== e.charCodeAt(s - r)) return r;
  return n;
}
function isHighSurrogate(t) {
  return 55296 <= t && t <= 56319;
}
function isLowSurrogate(t) {
  return 56320 <= t && t <= 57343;
}
function computeCodePoint(t, e) {
  return (t - 55296 << 10) + (e - 56320) + 65536;
}
function getNextCodePoint(t, e, n) {
  const r = t.charCodeAt(n);
  if (isHighSurrogate(r) && n + 1 < e) {
    const i = t.charCodeAt(n + 1);
    if (isLowSurrogate(i)) return computeCodePoint(r, i);
  }
  return r;
}
var IS_BASIC_ASCII = /^[\t\n\r\x20-\x7E]*$/;
function isBasicASCII(t) {
  return IS_BASIC_ASCII.test(t);
}
var CSI_SEQUENCE = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  OSC_SEQUENCE = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  ESC_SEQUENCE = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  CONTROL_SEQUENCES = new RegExp("(?:" + [CSI_SEQUENCE.source, OSC_SEQUENCE.source, ESC_SEQUENCE.source].join("|") + ")", "g"),
  UTF8_BOM_CHARACTER = "\uFEFF",
  _GraphemeBreakTree = class re {
    static getInstance() {
      return re._INSTANCE || (re._INSTANCE = new re()), re._INSTANCE;
    }
    constructor() {
      this._data = getGraphemeBreakRawData();
    }
    getGraphemeBreakType(e) {
      if (e < 32) return e === 10 ? 3 : e === 13 ? 2 : 4;
      if (e < 127) return 0;
      const n = this._data,
        r = n.length / 3;
      let i = 1;
      for (; i <= r;) if (e < n[3 * i]) i = 2 * i;else if (e > n[3 * i + 1]) i = 2 * i + 1;else return n[3 * i + 2];
      return 0;
    }
  };
_GraphemeBreakTree._INSTANCE = null;