var FR,
  pF,
  O,
  dT,
  hF,
  WR,
  gF,
  fF,
  uT,
  BR,
  _F,
  Jm,
  vF,
  GR,
  N,
  TF,
  mT,
  kF,
  SF,
  VR,
  re = g({
    "event.js"() {
      "use strict";

      p(), z5(), Ge(), sT(), j(), dF(), tc(), FR = !1, pF = !1, (e => {
        e.None = () => Y.None;
        function t(se) {
          if (pF) {
            const {
                onDidAddListener: K
              } = se,
              he = uT.create();
            let de = 0;
            se.onDidAddListener = () => {
              ++de === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), he.print()), K?.();
            };
          }
        }
        function n(se, K) {
          return v(se, () => {}, 0, void 0, !0, void 0, K);
        }
        e.defer = n;
        function r(se) {
          return (K, he = null, de) => {
            let ve = !1,
              ce;
            return ce = se(R => {
              if (!ve) return ce ? ce.dispose() : ve = !0, K.call(he, R);
            }, null, de), ve && ce.dispose(), ce;
          };
        }
        e.once = r;
        function s(se, K) {
          return e.once(e.filter(se, K));
        }
        e.onceIf = s;
        function i(se, K, he) {
          return m((de, ve = null, ce) => se(R => de.call(ve, K(R)), null, ce), he);
        }
        e.map = i;
        function a(se, K, he) {
          return m((de, ve = null, ce) => se(R => {
            K(R), de.call(ve, R);
          }, null, ce), he);
        }
        e.forEach = a;
        function o(se, K, he) {
          return m((de, ve = null, ce) => se(R => K(R) && de.call(ve, R), null, ce), he);
        }
        e.filter = o;
        function l(se) {
          return se;
        }
        e.signal = l;
        function d(...se) {
          return (K, he = null, de) => {
            const ve = e3e(...se.map(ce => ce(R => K.call(he, R))));
            return f(ve, de);
          };
        }
        e.any = d;
        function u(se, K, he, de) {
          let ve = he;
          return i(se, ce => (ve = K(ve, ce), ve), de);
        }
        e.reduce = u;
        function m(se, K) {
          let he;
          const de = {
            onWillAddFirstListener() {
              he = se(ve.fire, ve);
            },
            onDidRemoveLastListener() {
              he?.dispose();
            }
          };
          K || t(de);
          const ve = new N(de);
          return K?.add(ve), ve.event;
        }
        function f(se, K) {
          return K instanceof Array ? K.push(se) : K && K.add(se), se;
        }
        function v(se, K, he = 100, de = !1, ve = !1, ce, R) {
          let A,
            M,
            J,
            Pe = 0,
            et;
          const We = {
            leakWarningThreshold: ce,
            onWillAddFirstListener() {
              A = se(Qt => {
                Pe++, M = K(M, Qt), de && !J && (hn.fire(M), M = void 0), et ??= () => {
                  const wn = M;
                  M = void 0, J = void 0, (!de || Pe > 1) && hn.fire(wn), Pe = 0;
                }, typeof he == "number" ? (clearTimeout(J), J = setTimeout(et, he)) : J === void 0 && (J = 0, queueMicrotask(et));
              });
            },
            onWillRemoveListener() {
              ve && Pe > 0 && et?.();
            },
            onDidRemoveLastListener() {
              et = void 0, A.dispose();
            }
          };
          R || t(We);
          const hn = new N(We);
          return R?.add(hn), hn.event;
        }
        e.debounce = v;
        function T(se, K = 0, he) {
          return e.debounce(se, (de, ve) => de ? (de.push(ve), de) : [ve], K, void 0, !0, void 0, he);
        }
        e.accumulate = T;
        function S(se, K = (de, ve) => de === ve, he) {
          let de = !0,
            ve;
          return o(se, ce => {
            const R = de || !K(ce, ve);
            return de = !1, ve = ce, R;
          }, he);
        }
        e.latch = S;
        function k(se, K, he) {
          return [e.filter(se, K, he), e.filter(se, de => !K(de), he)];
        }
        e.split = k;
        function y(se, K = !1, he = [], de) {
          let ve = he.slice(),
            ce = se(M => {
              ve ? ve.push(M) : A.fire(M);
            });
          de && de.add(ce);
          const R = () => {
              ve?.forEach(M => A.fire(M)), ve = null;
            },
            A = new N({
              onWillAddFirstListener() {
                ce || (ce = se(M => A.fire(M)), de && de.add(ce));
              },
              onDidAddFirstListener() {
                ve && (K ? setTimeout(R) : R());
              },
              onDidRemoveLastListener() {
                ce && ce.dispose(), ce = null;
              }
            });
          return de && de.add(A), A.event;
        }
        e.buffer = y;
        function b(se, K) {
          return (de, ve, ce) => {
            const R = K(new B());
            return se(function (A) {
              const M = R.evaluate(A);
              M !== I && de.call(ve, M);
            }, void 0, ce);
          };
        }
        e.chain = b;
        const I = Symbol("HaltChainable");
        class B {
          constructor() {
            this.steps = [];
          }
          map(K) {
            return this.steps.push(K), this;
          }
          forEach(K) {
            return this.steps.push(he => (K(he), he)), this;
          }
          filter(K) {
            return this.steps.push(he => K(he) ? he : I), this;
          }
          reduce(K, he) {
            let de = he;
            return this.steps.push(ve => (de = K(de, ve), de)), this;
          }
          latch(K = (he, de) => he === de) {
            let he = !0,
              de;
            return this.steps.push(ve => {
              const ce = he || !K(ve, de);
              return he = !1, de = ve, ce ? ve : I;
            }), this;
          }
          evaluate(K) {
            for (const he of this.steps) if (K = he(K), K === I) break;
            return K;
          }
        }
        function x(se, K, he = de => de) {
          const de = (...A) => R.fire(he(...A)),
            ve = () => se.on(K, de),
            ce = () => se.removeListener(K, de),
            R = new N({
              onWillAddFirstListener: ve,
              onDidRemoveLastListener: ce
            });
          return R.event;
        }
        e.fromNodeEventEmitter = x;
        function X(se) {
          let K;
          const he = () => {
              K = se.subscribe(ce => ve.fire(ce));
            },
            de = () => {
              K?.unsubscribe(), K = void 0;
            },
            ve = new N({
              onWillAddFirstListener: he,
              onDidRemoveLastListener: de
            });
          return ve.event;
        }
        e.fromRxJS = X;
        function G(se, K, he = de => de) {
          const de = (...A) => R.fire(he(...A)),
            ve = () => se.addEventListener(K, de),
            ce = () => se.removeEventListener(K, de),
            R = new N({
              onWillAddFirstListener: ve,
              onDidRemoveLastListener: ce
            });
          return R.event;
        }
        e.fromDOMEventEmitter = G;
        function z(se, K) {
          return new Promise(he => r(se)(he, null, K));
        }
        e.toPromise = z;
        function H(se) {
          const K = new N();
          return se.then(he => {
            K.fire(he);
          }, () => {
            K.fire(void 0);
          }).finally(() => {
            K.dispose();
          }), K.event;
        }
        e.fromPromise = H;
        function ue(se, K) {
          return se(he => K.fire(he));
        }
        e.forward = ue;
        function Ce(se, K, he) {
          return K(he), se(de => K(de));
        }
        e.runAndSubscribe = Ce;
        class pe {
          constructor(K, he) {
            this._observable = K, this._counter = 0, this._hasChanged = !1;
            const de = {
              onWillAddFirstListener: () => {
                K.addObserver(this), this._observable.reportChanges();
              },
              onDidRemoveLastListener: () => {
                K.removeObserver(this);
              }
            };
            he || t(de), this.emitter = new N(de), he && he.add(this.emitter);
          }
          beginUpdate(K) {
            this._counter++;
          }
          handlePossibleChange(K) {}
          handleChange(K, he) {
            this._hasChanged = !0;
          }
          endUpdate(K) {
            this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
          }
        }
        function Ht(se, K) {
          return new pe(se, K).emitter.event;
        }
        e.fromObservable = Ht;
        function Me(se) {
          return (K, he, de) => {
            let ve = 0,
              ce = !1;
            const R = {
              beginUpdate() {
                ve++;
              },
              endUpdate() {
                ve--, ve === 0 && (se.reportChanges(), ce && (ce = !1, K.call(he)));
              },
              handlePossibleChange() {},
              handleChange() {
                ce = !0;
              }
            };
            se.addObserver(R), se.reportChanges();
            const A = {
              dispose() {
                se.removeObserver(R);
              }
            };
            return de instanceof Te ? de.add(A) : Array.isArray(de) && de.push(A), A;
          };
        }
        e.fromObservableLight = Me;
      })(O || (O = {})), dT = class B4 {
        constructor(t) {
          this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${B4._idPool++}`, B4.all.add(this);
        }
        start(t) {
          this._stopWatch = new Ri(), this.listenerCount = t;
        }
        stop() {
          if (this._stopWatch) {
            const t = this._stopWatch.elapsed();
            this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
          }
        }
      }, dT.all = new Set(), dT._idPool = 0, hF = dT, WR = -1, gF = 1, fF = class {
        constructor(e, t, n = mF()) {
          this._errorHandler = e, this.threshold = t, this.name = n, this._warnCountdown = 0;
        }
        dispose() {
          this._stacks?.clear();
        }
        check(e, t) {
          const n = this.threshold;
          if (n <= 0 || t < n) return;
          this._stacks || (this._stacks = new Map());
          const r = e.value,
            s = this._stacks.get(r) || 0;
          if (this._stacks.set(r, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
            this._warnCountdown = n * .5;
            const [i, a] = this.getMostFrequentStack(),
              o = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${a}):`;
            console.warn(o), console.warn(i);
            const l = a / t > .3 ? "dominated" : "popular",
              d = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
              u = new BR(l, o, i, t, d);
            this._errorHandler(u), qm(u, "emitter_listener_leak");
          }
          return () => {
            const i = this._stacks.get(r) || 0;
            i <= 1 ? this._stacks.delete(r) : this._stacks.set(r, i - 1);
          };
        }
        getMostFrequentStack() {
          if (!this._stacks) return;
          let e,
            t = 0;
          for (const [n, r] of this._stacks) (!e || t < r) && (e = [n, r], t = r);
          return e;
        }
      }, uT = class b5e {
        constructor(t) {
          this.value = t;
        }
        static create() {
          const t = new Error();
          return new b5e(t.stack ?? "");
        }
        print() {
          console.warn(this.value.split(`
`).slice(2).join(`
`));
        }
      }, BR = class extends Error {
        constructor(e, t, n, r, s) {
          super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = r, this.details = t, this.stack = n;
        }
      }, _F = class extends BR {
        constructor(e, t, n, r, s) {
          super(e, t, n, r, s), this.name = "ListenerRefusalError";
        }
      }, Jm = class {
        constructor(e) {
          this.value = e;
        }
      }, vF = 2, GR = (e, t) => {
        if (e instanceof Jm) t(e);else for (let n = 0; n < e.length; n++) {
          const r = e[n];
          r && t(r);
        }
      }, N = class {
        constructor(e) {
          this._size = 0, this._options = e, (WR > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? WR, this._leakWarningName = this._options?.leakWarningName ?? mF(), this._leakWarningErrorHandler = this._options?.onListenerError ?? En), this._perfMon = this._options?._profName ? new hF(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
        }
        _getLeakageMonitor() {
          if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new fF(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
        }
        dispose() {
          if (!this._disposed) {
            if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
              if (FR) {
                const e = this._listeners;
                queueMicrotask(() => {
                  GR(e, t => t.stack?.print());
                });
              }
              GR(this._listeners, e => {
                e.value = void 0;
              }), this._listeners = void 0, this._size = 0;
            }
            this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
          }
        }
        get event() {
          return this._event ??= (e, t, n) => {
            if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
              const o = this._getLeakageMonitor();
              if (o) {
                const l = `[${o.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${o.threshold})`;
                console.warn(l);
                const d = o.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
                  u = d[1] / this._size > .3 ? "dominated" : "popular",
                  m = new _F(u, `${l}. HINT: Stack shows most frequent listener (${d[1]}-times)`, d[0], this._size, this._options?.leakWarningName);
                return (this._options?.onListenerError || En)(m), qm(m, "emitter_listener_refusal"), Y.None;
              }
            }
            if (this._disposed) {
              const o = new Error("Trying to listen to an Emitter that has already been disposed of.");
              return qm(o, "emitter_use_after_dispose"), Y.None;
            }
            t && (e = e.bind(t));
            const r = new Jm(e);
            let s, i;
            if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
              const o = this._getLeakageMonitor();
              o && (r.stack = uT.create(), s = o.check(r.stack, this._size + 1));
            }
            FR && (r.stack = i ?? uT.create()), this._listeners ? this._listeners instanceof Jm ? (this._deliveryQueue ??= new TF(), this._listeners = [this._listeners, r]) : this._listeners.push(r) : (this._options?.onWillAddFirstListener?.(this), this._listeners = r, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
            const a = ge(() => {
              s?.(), this._removeListener(r);
            });
            return n instanceof Te ? n.add(a) : Array.isArray(n) && n.push(a), a;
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
          const r = this._deliveryQueue.current === this;
          if (this._size * vF <= t.length) {
            let s = 0;
            for (let i = 0; i < t.length; i++) t[i] ? t[s++] = t[i] : r && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
            t.length = s;
          }
        }
        _deliver(e, t) {
          if (!e) return;
          const n = this._options?.onListenerError || En;
          if (!n) {
            e.value(t);
            return;
          }
          try {
            e.value(t);
          } catch (r) {
            n(r);
          }
        }
        _deliverQueue(e) {
          const t = e.current._listeners;
          for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
          e.reset();
        }
        fire(e) {
          if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof Jm) this._deliver(this._listeners, e);else {
            const t = this._deliveryQueue;
            t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
          }
          this._perfMon?.stop();
        }
        hasListeners() {
          return this._size > 0;
        }
      }, TF = class {
        constructor() {
          this.i = -1, this.end = 0;
        }
        enqueue(e, t, n) {
          this.i = 0, this.end = n, this.current = e, this.value = t;
        }
        reset() {
          this.i = this.end, this.current = void 0, this.value = void 0;
        }
      }, mT = class extends N {
        constructor(e) {
          super(e), this._isPaused = 0, this._eventQueue = new xR(), this._mergeFn = e?.merge;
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
      }, kF = class {
        constructor(e) {
          this.event = e, this._listener = new Ot();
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
      }, SF = class {
        constructor() {
          this.hasListeners = !1, this.sources = [], this.emitter = new N({
            onWillAddFirstListener: () => this.onFirstListenerAdd(),
            onDidRemoveLastListener: () => this.onLastListenerRemove()
          });
        }
        get event() {
          return this.emitter.event;
        }
        add(e) {
          const t = new kF(e);
          return this.sources.push(t), this.hasListeners && t.hook(this.emitter.fire, this.emitter), ge(rT(() => {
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
      }, VR = class {
        constructor() {
          this.listening = !1, this.inputEvent = O.None, this.emitter = new N({
            onDidAddFirstListener: () => {
              this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new Ot(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
            },
            onDidRemoveLastListener: () => {
              this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
            }
          }), this.event = this.emitter.event;
        }
        set input(e) {
          this.inputEvent = e, this.listening && (this.inputEventListener ??= new Ot(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
        }
        dispose() {
          this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = O.None, this.emitter.dispose();
        }
      };
    }
  }),
  nc,
  pT,
  Ci,
  Ms,
  $R,
  yF,
  Ii = g({
    "process.js"() {
      "use strict";

      if (p(), oe(), pT = globalThis.vscode, typeof pT < "u" && typeof pT.process < "u") {
        const e = pT.process;
        nc = {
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
      } else typeof process < "u" && typeof process?.versions?.node == "string" ? nc = {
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
      } : nc = {
        get platform() {
          return ee ? "win32" : q ? "darwin" : "linux";
        },
        get arch() {},
        get env() {
          return {};
        },
        cwd() {
          return "/";
        }
      };
      Ci = nc.cwd, Ms = nc.env, $R = nc.platform, yF = nc.arch;
    }
  });
function t3e(e, t) {
  if (e === null || typeof e != "object") throw new HR(t, "Object", e);
}
function gn(e, t) {
  if (typeof e != "string") throw new HR(t, "string", e);
}
function qe(e) {
  return e === jn || e === xr;
}
function jR(e) {
  return e === jn;
}
function ga(e) {
  return e >= EF && e <= RF || e >= bF && e <= CF;
}
function hT(e, t, n, r) {
  let s = "",
    i = 0,
    a = -1,
    o = 0,
    l = 0;
  for (let d = 0; d <= e.length; ++d) {
    if (d < e.length) l = e.charCodeAt(d);else {
      if (r(l)) break;
      l = jn;
    }
    if (r(l)) {
      if (!(a === d - 1 || o === 1)) if (o === 2) {
        if (s.length < 2 || i !== 2 || s.charCodeAt(s.length - 1) !== Ka || s.charCodeAt(s.length - 2) !== Ka) {
          if (s.length > 2) {
            const u = s.lastIndexOf(n);
            u === -1 ? (s = "", i = 0) : (s = s.slice(0, u), i = s.length - 1 - s.lastIndexOf(n)), a = d, o = 0;
            continue;
          } else if (s.length !== 0) {
            s = "", i = 0, a = d, o = 0;
            continue;
          }
        }
        t && (s += s.length > 0 ? `${n}..` : "..", i = 2);
      } else s.length > 0 ? s += `${n}${e.slice(a + 1, d)}` : s = e.slice(a + 1, d), i = d - a - 1;
      a = d, o = 0;
    } else l === Ka && o !== -1 ? ++o : o = -1;
  }
  return s;
}
function n3e(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function wF(e, t) {
  t3e(t, "pathObject");
  const n = t.dir || t.root,
    r = t.base || `${t.name || ""}${n3e(t.ext)}`;
  return n ? n === t.root ? `${n}${r}` : `${n}${e}${r}` : r;
}