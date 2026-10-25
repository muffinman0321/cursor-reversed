(e => {
  e.None = () => Disposable.None;
  function t(w) {
    if (_enableSnapshotPotentialLeakWarning) {
      const {
          onDidAddListener: v
        } = w,
        I = Stacktrace.create();
      let A = 0;
      w.onDidAddListener = () => {
        ++A === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), I.print()), v?.();
      };
    }
  }
  function n(w, v) {
    return p(w, () => {}, 0, void 0, !0, void 0, v);
  }
  e.defer = n;
  function i(w) {
    return (v, I = null, A) => {
      let N = !1,
        R;
      return R = w(D => {
        if (!N) return R ? R.dispose() : N = !0, v.call(I, D);
      }, null, A), N && R.dispose(), R;
    };
  }
  e.once = i;
  function r(w, v) {
    return e.once(e.filter(w, v));
  }
  e.onceIf = r;
  function s(w, v, I) {
    return c((A, N = null, R) => w(D => A.call(N, v(D)), null, R), I);
  }
  e.map = s;
  function o(w, v, I) {
    return c((A, N = null, R) => w(D => {
      v(D), A.call(N, D);
    }, null, R), I);
  }
  e.forEach = o;
  function l(w, v, I) {
    return c((A, N = null, R) => w(D => v(D) && A.call(N, D), null, R), I);
  }
  e.filter = l;
  function a(w) {
    return w;
  }
  e.signal = a;
  function u(...w) {
    return (v, I = null, A) => {
      const N = combinedDisposable(...w.map(R => R(D => v.call(I, D))));
      return h(N, A);
    };
  }
  e.any = u;
  function f(w, v, I, A) {
    let N = I;
    return s(w, R => (N = v(N, R), N), A);
  }
  e.reduce = f;
  function c(w, v) {
    let I;
    const A = {
      onWillAddFirstListener() {
        I = w(N.fire, N);
      },
      onDidRemoveLastListener() {
        I?.dispose();
      }
    };
    v || t(A);
    const N = new Emitter(A);
    return v?.add(N), N.event;
  }
  function h(w, v) {
    return v instanceof Array ? v.push(w) : v && v.add(w), w;
  }
  function p(w, v, I = 100, A = !1, N = !1, R, D) {
    let B,
      P,
      $,
      ee = 0,
      j;
    const me = {
      leakWarningThreshold: R,
      onWillAddFirstListener() {
        B = w(Me => {
          ee++, P = v(P, Me), A && !$ && (te.fire(P), P = void 0), j ??= () => {
            const Ce = P;
            P = void 0, $ = void 0, (!A || ee > 1) && te.fire(Ce), ee = 0;
          }, typeof I == "number" ? (clearTimeout($), $ = setTimeout(j, I)) : $ === void 0 && ($ = 0, queueMicrotask(j));
        });
      },
      onWillRemoveListener() {
        N && ee > 0 && j?.();
      },
      onDidRemoveLastListener() {
        j = void 0, B.dispose();
      }
    };
    D || t(me);
    const te = new Emitter(me);
    return D?.add(te), te.event;
  }
  e.debounce = p;
  function m(w, v = 0, I) {
    return e.debounce(w, (A, N) => A ? (A.push(N), A) : [N], v, void 0, !0, void 0, I);
  }
  e.accumulate = m;
  function g(w, v = (A, N) => A === N, I) {
    let A = !0,
      N;
    return l(w, R => {
      const D = A || !v(R, N);
      return A = !1, N = R, D;
    }, I);
  }
  e.latch = g;
  function _(w, v, I) {
    return [e.filter(w, v, I), e.filter(w, A => !v(A), I)];
  }
  e.split = _;
  function E(w, v = !1, I = [], A) {
    let N = I.slice(),
      R = w(P => {
        N ? N.push(P) : B.fire(P);
      });
    A && A.add(R);
    const D = () => {
        N?.forEach(P => B.fire(P)), N = null;
      },
      B = new Emitter({
        onWillAddFirstListener() {
          R || (R = w(P => B.fire(P)), A && A.add(R));
        },
        onDidAddFirstListener() {
          N && (v ? setTimeout(D) : D());
        },
        onDidRemoveLastListener() {
          R && R.dispose(), R = null;
        }
      });
    return A && A.add(B), B.event;
  }
  e.buffer = E;
  function d(w, v) {
    return (A, N, R) => {
      const D = v(new O());
      return w(function (B) {
        const P = D.evaluate(B);
        P !== L && A.call(N, P);
      }, void 0, R);
    };
  }
  e.chain = d;
  const L = Symbol("HaltChainable");
  class O {
    constructor() {
      this.steps = [];
    }
    map(v) {
      return this.steps.push(v), this;
    }
    forEach(v) {
      return this.steps.push(I => (v(I), I)), this;
    }
    filter(v) {
      return this.steps.push(I => v(I) ? I : L), this;
    }
    reduce(v, I) {
      let A = I;
      return this.steps.push(N => (A = v(A, N), A)), this;
    }
    latch(v = (I, A) => I === A) {
      let I = !0,
        A;
      return this.steps.push(N => {
        const R = I || !v(N, A);
        return I = !1, A = N, R ? N : L;
      }), this;
    }
    evaluate(v) {
      for (const I of this.steps) if (v = I(v), v === L) break;
      return v;
    }
  }
  function b(w, v, I = A => A) {
    const A = (...B) => D.fire(I(...B)),
      N = () => w.on(v, A),
      R = () => w.removeListener(v, A),
      D = new Emitter({
        onWillAddFirstListener: N,
        onDidRemoveLastListener: R
      });
    return D.event;
  }
  e.fromNodeEventEmitter = b;
  function x(w) {
    let v;
    const I = () => {
        v = w.subscribe(R => N.fire(R));
      },
      A = () => {
        v?.unsubscribe(), v = void 0;
      },
      N = new Emitter({
        onWillAddFirstListener: I,
        onDidRemoveLastListener: A
      });
    return N.event;
  }
  e.fromRxJS = x;
  function S(w, v, I = A => A) {
    const A = (...B) => D.fire(I(...B)),
      N = () => w.addEventListener(v, A),
      R = () => w.removeEventListener(v, A),
      D = new Emitter({
        onWillAddFirstListener: N,
        onDidRemoveLastListener: R
      });
    return D.event;
  }
  e.fromDOMEventEmitter = S;
  function y(w, v) {
    return new Promise(I => i(w)(I, null, v));
  }
  e.toPromise = y;
  function U(w) {
    const v = new Emitter();
    return w.then(I => {
      v.fire(I);
    }, () => {
      v.fire(void 0);
    }).finally(() => {
      v.dispose();
    }), v.event;
  }
  e.fromPromise = U;
  function C(w, v) {
    return w(I => v.fire(I));
  }
  e.forward = C;
  function k(w, v, I) {
    return v(I), w(A => v(A));
  }
  e.runAndSubscribe = k;
  class T {
    constructor(v, I) {
      this._observable = v, this._counter = 0, this._hasChanged = !1;
      const A = {
        onWillAddFirstListener: () => {
          v.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          v.removeObserver(this);
        }
      };
      I || t(A), this.emitter = new Emitter(A), I && I.add(this.emitter);
    }
    beginUpdate(v) {
      this._counter++;
    }
    handlePossibleChange(v) {}
    handleChange(v, I) {
      this._hasChanged = !0;
    }
    endUpdate(v) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function q(w, v) {
    return new T(w, v).emitter.event;
  }
  e.fromObservable = q;
  function De(w) {
    return (v, I, A) => {
      let N = 0,
        R = !1;
      const D = {
        beginUpdate() {
          N++;
        },
        endUpdate() {
          N--, N === 0 && (w.reportChanges(), R && (R = !1, v.call(I)));
        },
        handlePossibleChange() {},
        handleChange() {
          R = !0;
        }
      };
      w.addObserver(D), w.reportChanges();
      const B = {
        dispose() {
          w.removeObserver(D);
        }
      };
      return A instanceof DisposableStore ? A.add(B) : Array.isArray(A) && A.push(B), B;
    };
  }
  e.fromObservableLight = De;
})(Event || (Event = {}));
var _EventProfiling = class fe {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${fe._idPool++}`, fe.all.add(this);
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
    constructor(e, t, n = nextLeakageMonitorName()) {
      this._errorHandler = e, this.threshold = t, this.name = n, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const n = this.threshold;
      if (n <= 0 || t < n) return;
      this._stacks || (this._stacks = new Map());
      const i = e.value,
        r = this._stacks.get(i) || 0;
      if (this._stacks.set(i, r + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = n * .5;
        const [s, o] = this.getMostFrequentStack(),
          l = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(l), console.warn(s);
        const a = o / t > .3 ? "dominated" : "popular",
          u = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          f = new ListenerLeakError(a, l, s, t, u);
        this._errorHandler(f), reportLifecycleMisuse(f, "emitter_listener_leak");
      }
      return () => {
        const s = this._stacks.get(i) || 0;
        s <= 1 ? this._stacks.delete(i) : this._stacks.set(i, s - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [n, i] of this._stacks) (!e || t < i) && (e = [n, i], t = i);
      return e;
    }
  },
  Stacktrace = class Ee {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new Ee(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  ListenerLeakError = class extends Error {
    constructor(e, t, n, i, r) {
      super(r ? `[${r}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = i, this.details = t, this.stack = n;
    }
  },
  ListenerRefusalError = class extends ListenerLeakError {
    constructor(e, t, n, i, r) {
      super(e, t, n, i, r), this.name = "ListenerRefusalError";
    }
  },
  UniqueContainer = class {
    constructor(e) {
      this.value = e;
    }
  },
  compactionThreshold = 2,
  forEachListener = (e, t) => {
    if (e instanceof UniqueContainer) t(e);else for (let n = 0; n < e.length; n++) {
      const i = e[n];
      i && t(i);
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
      return this._event ??= (e, t, n) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const l = this._getLeakageMonitor();
          if (l) {
            const a = `[${l.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${l.threshold})`;
            console.warn(a);
            const u = l.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              f = u[1] / this._size > .3 ? "dominated" : "popular",
              c = new ListenerRefusalError(f, `${a}. HINT: Stack shows most frequent listener (${u[1]}-times)`, u[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || onUnexpectedError)(c), reportLifecycleMisuse(c, "emitter_listener_refusal"), Disposable.None;
          }
        }
        if (this._disposed) {
          const l = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return reportLifecycleMisuse(l, "emitter_use_after_dispose"), Disposable.None;
        }
        t && (e = e.bind(t));
        const i = new UniqueContainer(e);
        let r, s;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const l = this._getLeakageMonitor();
          l && (i.stack = Stacktrace.create(), r = l.check(i.stack, this._size + 1));
        }
        _enableDisposeWithListenerWarning && (i.stack = s ?? Stacktrace.create()), this._listeners ? this._listeners instanceof UniqueContainer ? (this._deliveryQueue ??= new EventDeliveryQueuePrivate(), this._listeners = [this._listeners, i]) : this._listeners.push(i) : (this._options?.onWillAddFirstListener?.(this), this._listeners = i, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = toDisposable(() => {
          r?.(), this._removeListener(i);
        });
        return n instanceof DisposableStore ? n.add(o) : Array.isArray(n) && n.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        n = t.indexOf(e);
      if (n === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[n] = void 0;
      const i = this._deliveryQueue.current === this;
      if (this._size * compactionThreshold <= t.length) {
        let r = 0;
        for (let s = 0; s < t.length; s++) t[s] ? t[r++] = t[s] : i && r < this._deliveryQueue.end && (this._deliveryQueue.end--, r < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = r;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const n = this._options?.onListenerError || onUnexpectedError;
      if (!n) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (i) {
        n(i);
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
    enqueue(e, t, n) {
      this.i = 0, this.end = n, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  };
function getNLSMessages() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function getNLSLanguage() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var isPseudo = getNLSLanguage() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function _format(e, t) {
  let n;
  return t.length === 0 ? n = e : n = e.replace(/\{(\d+)\}/g, (i, r) => {
    const s = parseInt(r, 10),
      o = t[s];
    let l = i;
    return typeof o == "string" ? l = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (l = String(o)), l;
  }), isPseudo && (n = "\uFF3B" + n.replace(/[aouei]/g, "$&$&") + "\uFF3D"), n;
}
function localize(e, t, ...n) {
  return _format(typeof e == "number" ? lookupMessage(e, t) : t, n);
}
function lookupMessage(e, t) {
  const n = getNLSMessages()?.[e];
  if (typeof n != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return n;
}
var LANGUAGE_DEFAULT = "en",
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
  const e = nodeProcess.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    _locale = t.userLocale, _platformLocale = t.osLocale, _language = t.resolvedLanguage || LANGUAGE_DEFAULT, _translationsConfigFile = t.languagePack?.translationsConfigFile;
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
(e => {
  function t() {
    return language;
  }
  e.value = t;
  function n() {
    return language.length === 2 ? language === "en" : language.length >= 3 ? language[0] === "e" && language[1] === "n" && language[2] === "-" : !1;
  }
  e.isDefaultVariant = n;
  function i() {
    return language === "en";
  }
  e.isDefault = i;
})(Language || (Language = {}));
var setTimeout0IsFaster = typeof $globalThis.postMessage == "function" && !$globalThis.importScripts,
  setTimeout0 = (() => {
    if (setTimeout0IsFaster) {
      const e = [];
      $globalThis.addEventListener("message", n => {
        if (n.data && n.data.vscodeScheduleAsyncWork) for (let i = 0, r = e.length; i < r; i++) {
          const s = e[i];
          if (s.id === n.data.vscodeScheduleAsyncWork) {
            e.splice(i, 1), s.callback();
            return;
          }
        }
      });
      let t = 0;
      return n => {
        const i = ++t;
        e.push({
          id: i,
          callback: n
        }), $globalThis.postMessage({
          vscodeScheduleAsyncWork: i
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  isChrome = !!(userAgent && userAgent.indexOf("Chrome") >= 0),
  isFirefox = !!(userAgent && userAgent.indexOf("Firefox") >= 0),
  isSafari = !!(!isChrome && userAgent && userAgent.indexOf("Safari") >= 0),
  isEdge = !!(userAgent && userAgent.indexOf("Edg/") >= 0),
  isAndroid = !!(userAgent && userAgent.indexOf("Android") >= 0),
  arch = nodeProcess?.arch,
  platformString = nodeProcess?.platform,
  nodeVersion = nodeProcess?.versions?.node,
  shortcutEvent = Object.freeze(function (e, t) {
    const n = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(n);
      }
    };
  }),
  CancellationToken;
(e => {
  function t(n) {
    return n === e.None || n === e.Cancelled || n instanceof MutableToken ? !0 : !n || typeof n != "object" ? !1 : typeof n.isCancellationRequested == "boolean" && typeof n.onCancellationRequested == "function";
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
function isFalsyOrWhitespace(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
function escapeRegExpCharacters(e) {
  return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function createRegExp(e, t, n = {}) {
  if (!e) throw new Error("Cannot create regex from empty string");
  t || (e = escapeRegExpCharacters(e)), n.wholeWord && (/\B/.test(e.charAt(0)) || (e = "\\b" + e), /\B/.test(e.charAt(e.length - 1)) || (e = e + "\\b"));
  let i = "";
  return n.global && (i += "g"), n.matchCase || (i += "i"), n.multiline && (i += "m"), n.unicode && (i += "u"), new RegExp(e, i);
}
function splitLines(e) {
  return e.split(/\r\n|\r|\n/);
}
function firstNonWhitespaceIndex(e) {
  for (let t = 0, n = e.length; t < n; t++) {
    const i = e.charCodeAt(t);
    if (i !== 32 && i !== 9) return t;
  }
  return -1;
}
function lastNonWhitespaceIndex(e, t = e.length - 1) {
  for (let n = t; n >= 0; n--) {
    const i = e.charCodeAt(n);
    if (i !== 32 && i !== 9) return n;
  }
  return -1;
}
function compare(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function compareSubstring(e, t, n = 0, i = e.length, r = 0, s = t.length) {
  for (; n < i && r < s; n++, r++) {
    const a = e.charCodeAt(n),
      u = t.charCodeAt(r);
    if (a < u) return -1;
    if (a > u) return 1;
  }
  const o = i - n,
    l = s - r;
  return o < l ? -1 : o > l ? 1 : 0;
}
function compareSubstringIgnoreCase(e, t, n = 0, i = e.length, r = 0, s = t.length) {
  for (; n < i && r < s; n++, r++) {
    let a = e.charCodeAt(n),
      u = t.charCodeAt(r);
    if (a === u) continue;
    if (a >= 128 || u >= 128) return compareSubstring(e.toLowerCase(), t.toLowerCase(), n, i, r, s);
    isLowerAsciiLetter(a) && (a -= 32), isLowerAsciiLetter(u) && (u -= 32);
    const f = a - u;
    if (f !== 0) return f;
  }
  const o = i - n,
    l = s - r;
  return o < l ? -1 : o > l ? 1 : 0;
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
function isHighSurrogate(e) {
  return 55296 <= e && e <= 56319;
}
function isLowSurrogate(e) {
  return 56320 <= e && e <= 57343;
}
function computeCodePoint(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
function getNextCodePoint(e, t, n) {
  const i = e.charCodeAt(n);
  if (isHighSurrogate(i) && n + 1 < t) {
    const r = e.charCodeAt(n + 1);
    if (isLowSurrogate(r)) return computeCodePoint(i, r);
  }
  return i;
}
var CONTAINS_RTL = void 0;
function makeContainsRtl() {
  return /(?:[\u05BE\u05C0\u05C3\u05C6\u05D0-\u05F4\u0608\u060B\u060D\u061B-\u064A\u066D-\u066F\u0671-\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u0710\u0712-\u072F\u074D-\u07A5\u07B1-\u07EA\u07F4\u07F5\u07FA\u07FE-\u0815\u081A\u0824\u0828\u0830-\u0858\u085E-\u088E\u08A0-\u08C9\u200F\uFB1D\uFB1F-\uFB28\uFB2A-\uFD3D\uFD50-\uFDC7\uFDF0-\uFDFC\uFE70-\uFEFC]|\uD802[\uDC00-\uDD1B\uDD20-\uDE00\uDE10-\uDE35\uDE40-\uDEE4\uDEEB-\uDF35\uDF40-\uDFFF]|\uD803[\uDC00-\uDD23\uDE80-\uDEA9\uDEAD-\uDF45\uDF51-\uDF81\uDF86-\uDFF6]|\uD83A[\uDC00-\uDCCF\uDD00-\uDD43\uDD4B-\uDFFF]|\uD83B[\uDC00-\uDEBB])/;
}
function containsRTL(e) {
  return CONTAINS_RTL || (CONTAINS_RTL = makeContainsRtl()), CONTAINS_RTL.test(e);
}
var IS_BASIC_ASCII = /^[\t\n\r\x20-\x7E]*$/;
function isBasicASCII(e) {
  return IS_BASIC_ASCII.test(e);
}
var UNUSUAL_LINE_TERMINATORS = /[\u2028\u2029]/;
function containsUnusualLineTerminators(e) {
  return UNUSUAL_LINE_TERMINATORS.test(e);
}
var CSI_SEQUENCE = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  OSC_SEQUENCE = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  ESC_SEQUENCE = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  CONTROL_SEQUENCES = new RegExp("(?:" + [CSI_SEQUENCE.source, OSC_SEQUENCE.source, ESC_SEQUENCE.source].join("|") + ")", "g"),
  UTF8_BOM_CHARACTER = "\uFEFF";
function startsWithUTF8BOM(e) {
  return !!(e && e.length > 0 && e.charCodeAt(0) === 65279);
}
var _GraphemeBreakTree = class X {
  static getInstance() {
    return X._INSTANCE || (X._INSTANCE = new X()), X._INSTANCE;
  }
  constructor() {
    this._data = getGraphemeBreakRawData();
  }
  getGraphemeBreakType(t) {
    if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
    if (t < 127) return 0;
    const n = this._data,
      i = n.length / 3;
    let r = 1;
    for (; r <= i;) if (t < n[3 * r]) r = 2 * r;else if (t > n[3 * r + 1]) r = 2 * r + 1;else return n[3 * r + 2];
    return 0;
  }
};
_GraphemeBreakTree._INSTANCE = null;