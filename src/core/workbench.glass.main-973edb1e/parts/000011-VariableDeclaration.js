var XPo,
  Rpd,
  sn,
  Wbr,
  Gbr,
  QPo,
  Ppd,
  Mpd,
  qbr,
  ZPo,
  Dpd,
  hei,
  Npd,
  zbr,
  Ze,
  Lpd,
  JPo,
  pei,
  Lse,
  eMo,
  tMo,
  Opd,
  Tke,
  Vbr,
  Ppn,
  hY,
  Fpd,
  Bpd,
  qt = L({
    "event.js"() {
      "use strict";

      E(), $4t(), bi(), Nse(), Ve(), v8(), GN(), XPo = !1, Rpd = !1, (t => {
        t.None = () => at.None;
        function e($) {
          if (Rpd) {
            const {
                onDidAddListener: H
              } = $,
              W = qbr.create();
            let z = 0;
            $.onDidAddListener = () => {
              ++z === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), W.print()), H?.();
            };
          }
        }
        function n($, H) {
          return p($, () => {}, 0, void 0, !0, void 0, H);
        }
        t.defer = n;
        function i($) {
          return (H, W = null, z) => {
            let K = !1,
              G;
            return G = $(Y => {
              if (!K) return G ? G.dispose() : K = !0, H.call(W, Y);
            }, null, z), K && G.dispose(), G;
          };
        }
        t.once = i;
        function r($, H) {
          return t.once(t.filter($, H));
        }
        t.onceIf = r;
        function s($, H, W) {
          return d((z, K = null, G) => $(Y => z.call(K, H(Y)), null, G), W);
        }
        t.map = s;
        function o($, H, W) {
          return d((z, K = null, G) => $(Y => {
            H(Y), z.call(K, Y);
          }, null, G), W);
        }
        t.forEach = o;
        function a($, H, W) {
          return d((z, K = null, G) => $(Y => H(Y) && z.call(K, Y), null, G), W);
        }
        t.filter = a;
        function l($) {
          return $;
        }
        t.signal = l;
        function c(...$) {
          return (H, W = null, z) => {
            const K = bS(...$.map(G => G(Y => H.call(W, Y))));
            return h(K, z);
          };
        }
        t.any = c;
        function u($, H, W, z) {
          let K = W;
          return s($, G => (K = H(K, G), K), z);
        }
        t.reduce = u;
        function d($, H) {
          let W;
          const z = {
            onWillAddFirstListener() {
              W = $(K.fire, K);
            },
            onDidRemoveLastListener() {
              W?.dispose();
            }
          };
          H || e(z);
          const K = new Ze(z);
          return H?.add(K), K.event;
        }
        function h($, H) {
          return H instanceof Array ? H.push($) : H && H.add($), $;
        }
        function p($, H, W = 100, z = !1, K = !1, G, Y) {
          let Q,
            X,
            ee,
            te = 0,
            ie;
          const re = {
            leakWarningThreshold: G,
            onWillAddFirstListener() {
              Q = $(oe => {
                te++, X = H(X, oe), z && !ee && (se.fire(X), X = void 0), ie ??= () => {
                  const le = X;
                  X = void 0, ee = void 0, (!z || te > 1) && se.fire(le), te = 0;
                }, typeof W == "number" ? (clearTimeout(ee), ee = setTimeout(ie, W)) : ee === void 0 && (ee = 0, queueMicrotask(ie));
              });
            },
            onWillRemoveListener() {
              K && te > 0 && ie?.();
            },
            onDidRemoveLastListener() {
              ie = void 0, Q.dispose();
            }
          };
          Y || e(re);
          const se = new Ze(re);
          return Y?.add(se), se.event;
        }
        t.debounce = p;
        function f($, H = 0, W) {
          return t.debounce($, (z, K) => z ? (z.push(K), z) : [K], H, void 0, !0, void 0, W);
        }
        t.accumulate = f;
        function g($, H = (z, K) => z === K, W) {
          let z = !0,
            K;
          return a($, G => {
            const Y = z || !H(G, K);
            return z = !1, K = G, Y;
          }, W);
        }
        t.latch = g;
        function _($, H, W) {
          return [t.filter($, H, W), t.filter($, z => !H(z), W)];
        }
        t.split = _;
        function b($, H = !1, W = [], z) {
          let K = W.slice(),
            G = $(X => {
              K ? K.push(X) : Q.fire(X);
            });
          z && z.add(G);
          const Y = () => {
              K?.forEach(X => Q.fire(X)), K = null;
            },
            Q = new Ze({
              onWillAddFirstListener() {
                G || (G = $(X => Q.fire(X)), z && z.add(G));
              },
              onDidAddFirstListener() {
                K && (H ? setTimeout(Y) : Y());
              },
              onDidRemoveLastListener() {
                G && G.dispose(), G = null;
              }
            });
          return z && z.add(Q), Q.event;
        }
        t.buffer = b;
        function y($, H) {
          return (z, K, G) => {
            const Y = H(new k());
            return $(function (Q) {
              const X = Y.evaluate(Q);
              X !== S && z.call(K, X);
            }, void 0, G);
          };
        }
        t.chain = y;
        const S = Symbol("HaltChainable");
        class k {
          constructor() {
            this.steps = [];
          }
          map(H) {
            return this.steps.push(H), this;
          }
          forEach(H) {
            return this.steps.push(W => (H(W), W)), this;
          }
          filter(H) {
            return this.steps.push(W => H(W) ? W : S), this;
          }
          reduce(H, W) {
            let z = W;
            return this.steps.push(K => (z = H(z, K), z)), this;
          }
          latch(H = (W, z) => W === z) {
            let W = !0,
              z;
            return this.steps.push(K => {
              const G = W || !H(K, z);
              return W = !1, z = K, G ? K : S;
            }), this;
          }
          evaluate(H) {
            for (const W of this.steps) if (H = W(H), H === S) break;
            return H;
          }
        }
        function w($, H, W = z => z) {
          const z = (...Q) => Y.fire(W(...Q)),
            K = () => $.on(H, z),
            G = () => $.removeListener(H, z),
            Y = new Ze({
              onWillAddFirstListener: K,
              onDidRemoveLastListener: G
            });
          return Y.event;
        }
        t.fromNodeEventEmitter = w;
        function T($) {
          let H;
          const W = () => {
              H = $.subscribe(G => K.fire(G));
            },
            z = () => {
              H?.unsubscribe(), H = void 0;
            },
            K = new Ze({
              onWillAddFirstListener: W,
              onDidRemoveLastListener: z
            });
          return K.event;
        }
        t.fromRxJS = T;
        function I($, H, W = z => z) {
          const z = (...Q) => Y.fire(W(...Q)),
            K = () => $.addEventListener(H, z),
            G = () => $.removeEventListener(H, z),
            Y = new Ze({
              onWillAddFirstListener: K,
              onDidRemoveLastListener: G
            });
          return Y.event;
        }
        t.fromDOMEventEmitter = I;
        function A($, H) {
          return new Promise(W => i($)(W, null, H));
        }
        t.toPromise = A;
        function P($) {
          const H = new Ze();
          return $.then(W => {
            H.fire(W);
          }, () => {
            H.fire(void 0);
          }).finally(() => {
            H.dispose();
          }), H.event;
        }
        t.fromPromise = P;
        function M($, H) {
          return $(W => H.fire(W));
        }
        t.forward = M;
        function N($, H, W) {
          return H(W), $(z => H(z));
        }
        t.runAndSubscribe = N;
        class O {
          constructor(H, W) {
            this._observable = H, this._counter = 0, this._hasChanged = !1;
            const z = {
              onWillAddFirstListener: () => {
                H.addObserver(this), this._observable.reportChanges();
              },
              onDidRemoveLastListener: () => {
                H.removeObserver(this);
              }
            };
            W || e(z), this.emitter = new Ze(z), W && W.add(this.emitter);
          }
          beginUpdate(H) {
            this._counter++;
          }
          handlePossibleChange(H) {}
          handleChange(H, W) {
            this._hasChanged = !0;
          }
          endUpdate(H) {
            this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
          }
        }
        function U($, H) {
          return new O($, H).emitter.event;
        }
        t.fromObservable = U;
        function j($) {
          return (H, W, z) => {
            let K = 0,
              G = !1;
            const Y = {
              beginUpdate() {
                K++;
              },
              endUpdate() {
                K--, K === 0 && ($.reportChanges(), G && (G = !1, H.call(W)));
              },
              handlePossibleChange() {},
              handleChange() {
                G = !0;
              }
            };
            $.addObserver(Y), $.reportChanges();
            const Q = {
              dispose() {
                $.removeObserver(Y);
              }
            };
            return z instanceof Pt ? z.add(Q) : Array.isArray(z) && z.push(Q), Q;
          };
        }
        t.fromObservableLight = j;
      })(sn || (sn = {})), Wbr = class pgu {
        constructor(e) {
          this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${e}_${pgu._idPool++}`, pgu.all.add(this);
        }
        start(e) {
          this._stopWatch = new eT(), this.listenerCount = e;
        }
        stop() {
          if (this._stopWatch) {
            const e = this._stopWatch.elapsed();
            this.durations.push(e), this.elapsedOverall += e, this.invocationCount += 1, this._stopWatch = void 0;
          }
        }
      }, Wbr.all = new Set(), Wbr._idPool = 0, Gbr = Wbr, QPo = -1, Ppd = 1, Mpd = class {
        constructor(t, e, n = Apd()) {
          this._errorHandler = t, this.threshold = e, this.name = n, this._warnCountdown = 0;
        }
        dispose() {
          this._stacks?.clear();
        }
        check(t, e) {
          const n = this.threshold;
          if (n <= 0 || e < n) return;
          this._stacks || (this._stacks = new Map());
          const i = t.value,
            r = this._stacks.get(i) || 0;
          if (this._stacks.set(i, r + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
            this._warnCountdown = n * .5;
            const [s, o] = this.getMostFrequentStack(),
              a = `[${this.name}] potential listener LEAK detected, having ${e} listeners already. MOST frequent listener (${o}):`;
            console.warn(a), console.warn(s);
            const l = o / e > .3 ? "dominated" : "popular",
              c = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
              u = new ZPo(l, a, s, e, c);
            this._errorHandler(u), xpn(u, "emitter_listener_leak");
          }
          return () => {
            const s = this._stacks.get(i) || 0;
            s <= 1 ? this._stacks.delete(i) : this._stacks.set(i, s - 1);
          };
        }
        getMostFrequentStack() {
          if (!this._stacks) return;
          let t,
            e = 0;
          for (const [n, i] of this._stacks) (!t || e < i) && (t = [n, i], e = i);
          return t;
        }
      }, qbr = class _ly {
        constructor(e) {
          this.value = e;
        }
        static create() {
          const e = new Error();
          return new _ly(e.stack ?? "");
        }
        print() {
          console.warn(this.value.split(`
`).slice(2).join(`
`));
        }
      }, ZPo = class extends Error {
        constructor(t, e, n, i, r) {
          super(r ? `[${r}] potential listener LEAK detected, ${t}` : `potential listener LEAK detected, ${t}`), this.name = "ListenerLeakError", this.kind = t, this.listenerCount = i, this.details = e, this.stack = n;
        }
      }, Dpd = class extends ZPo {
        constructor(t, e, n, i, r) {
          super(t, e, n, i, r), this.name = "ListenerRefusalError";
        }
      }, hei = class {
        constructor(t) {
          this.value = t;
        }
      }, Npd = 2, zbr = (t, e) => {
        if (t instanceof hei) e(t);else for (let n = 0; n < t.length; n++) {
          const i = t[n];
          i && e(i);
        }
      }, Ze = class {
        constructor(t) {
          this._size = 0, this._options = t, (QPo > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? QPo, this._leakWarningName = this._options?.leakWarningName ?? Apd(), this._leakWarningErrorHandler = this._options?.onListenerError ?? Sr), this._perfMon = this._options?._profName ? new Gbr(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
        }
        _getLeakageMonitor() {
          if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new Mpd(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
        }
        dispose() {
          if (!this._disposed) {
            if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
              if (XPo) {
                const t = this._listeners;
                queueMicrotask(() => {
                  zbr(t, e => e.stack?.print());
                });
              }
              zbr(this._listeners, t => {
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
                const l = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
                console.warn(l);
                const c = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
                  u = c[1] / this._size > .3 ? "dominated" : "popular",
                  d = new Dpd(u, `${l}. HINT: Stack shows most frequent listener (${c[1]}-times)`, c[0], this._size, this._options?.leakWarningName);
                return (this._options?.onListenerError || Sr)(d), xpn(d, "emitter_listener_refusal"), at.None;
              }
            }
            if (this._disposed) {
              const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
              return xpn(a, "emitter_use_after_dispose"), at.None;
            }
            e && (t = t.bind(e));
            const i = new hei(t);
            let r, s;
            if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
              const a = this._getLeakageMonitor();
              a && (i.stack = qbr.create(), r = a.check(i.stack, this._size + 1));
            }
            XPo && (i.stack = s ?? qbr.create()), this._listeners ? this._listeners instanceof hei ? (this._deliveryQueue ??= new JPo(), this._listeners = [this._listeners, i]) : this._listeners.push(i) : (this._options?.onWillAddFirstListener?.(this), this._listeners = i, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
            const o = On(() => {
              r?.(), this._removeListener(i);
            });
            return n instanceof Pt ? n.add(o) : Array.isArray(n) && n.push(o), o;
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
          const i = this._deliveryQueue.current === this;
          if (this._size * Npd <= e.length) {
            let r = 0;
            for (let s = 0; s < e.length; s++) e[s] ? e[r++] = e[s] : i && r < this._deliveryQueue.end && (this._deliveryQueue.end--, r < this._deliveryQueue.i && this._deliveryQueue.i--);
            e.length = r;
          }
        }
        _deliver(t, e) {
          if (!t) return;
          const n = this._options?.onListenerError || Sr;
          if (!n) {
            t.value(e);
            return;
          }
          try {
            t.value(e);
          } catch (i) {
            n(i);
          }
        }
        _deliverQueue(t) {
          const e = t.current._listeners;
          for (; t.i < t.end;) this._deliver(e[t.i++], t.value);
          t.reset();
        }
        fire(t) {
          if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof hei) this._deliver(this._listeners, t);else {
            const e = this._deliveryQueue;
            e.enqueue(this, t, this._listeners.length), this._deliverQueue(e);
          }
          this._perfMon?.stop();
        }
        hasListeners() {
          return this._size > 0;
        }
      }, Lpd = () => new JPo(), JPo = class {
        constructor() {
          this.i = -1, this.end = 0;
        }
        enqueue(t, e, n) {
          this.i = 0, this.end = n, this.current = t, this.value = e;
        }
        reset() {
          this.i = this.end, this.current = void 0, this.value = void 0;
        }
      }, pei = class extends Ze {
        async fireAsync(t, e, n) {
          if (this._listeners) for (this._asyncDeliveryQueue || (this._asyncDeliveryQueue = new WN()), zbr(this._listeners, i => this._asyncDeliveryQueue.push([i.value, t])); this._asyncDeliveryQueue.size > 0 && !e.isCancellationRequested;) {
            const [i, r] = this._asyncDeliveryQueue.shift(),
              s = [],
              o = {
                ...r,
                token: e,
                waitUntil: a => {
                  if (Object.isFrozen(s)) throw new Error("waitUntil can NOT be called asynchronous");
                  n && (a = n(a, i)), s.push(a);
                }
              };
            try {
              i(o);
            } catch (a) {
              Sr(a);
              continue;
            }
            Object.freeze(s), await Promise.allSettled(s).then(a => {
              for (const l of a) l.status === "rejected" && Sr(l.reason);
            });
          }
        }
      }, Lse = class extends Ze {
        constructor(t) {
          super(t), this._isPaused = 0, this._eventQueue = new WN(), this._mergeFn = t?.merge;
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
              const t = Array.from(this._eventQueue);
              this._eventQueue.clear(), super.fire(this._mergeFn(t));
            }
          } else for (; !this._isPaused && this._eventQueue.size !== 0;) super.fire(this._eventQueue.shift());
        }
        fire(t) {
          this._size && (this._isPaused !== 0 ? this._eventQueue.push(t) : super.fire(t));
        }
      }, eMo = class extends Lse {
        constructor(t) {
          super(t), this._delay = t.delay ?? 100;
        }
        fire(t) {
          this._handle || (this.pause(), this._handle = setTimeout(() => {
            this._handle = void 0, this.resume();
          }, this._delay)), super.fire(t);
        }
      }, tMo = class extends Ze {
        constructor(t) {
          super(t), this._queuedEvents = [], this._mergeFn = t?.merge;
        }
        fire(t) {
          this.hasListeners() && (this._queuedEvents.push(t), this._queuedEvents.length === 1 && queueMicrotask(() => {
            this._mergeFn ? super.fire(this._mergeFn(this._queuedEvents)) : this._queuedEvents.forEach(e => super.fire(e)), this._queuedEvents = [];
          }));
        }
      }, Opd = class {
        constructor(t) {
          this.event = t, this._listener = new ei();
        }
        hook(t, e) {
          this._listener.value = this.event(t, e);
        }
        unhook() {
          this._listener.clear();
        }
        disposeListener() {
          this._listener.dispose();
        }
      }, Tke = class {
        constructor() {
          this.hasListeners = !1, this.sources = [], this.emitter = new Ze({
            onWillAddFirstListener: () => this.onFirstListenerAdd(),
            onDidRemoveLastListener: () => this.onLastListenerRemove()
          });
        }
        get event() {
          return this.emitter.event;
        }
        add(t) {
          const e = new Opd(t);
          return this.sources.push(e), this.hasListeners && e.hook(this.emitter.fire, this.emitter), On(aZ(() => {
            e.disposeListener();
            const i = this.sources.indexOf(e);
            i !== -1 && this.sources.splice(i, 1);
          }));
        }
        onFirstListenerAdd() {
          this.hasListeners = !0, this.sources.forEach(t => t.hook(this.emitter.fire, this.emitter));
        }
        onLastListenerRemove() {
          this.hasListeners = !1, this.sources.forEach(t => t.unhook());
        }
        dispose() {
          this.emitter.dispose();
          for (const t of this.sources) t.disposeListener();
          this.sources.length = 0;
        }
      }, Vbr = class {
        constructor(t, e, n, i) {
          this._store = new Pt();
          const r = this._store.add(new Tke()),
            s = this._store.add(new ua());
          function o(a) {
            s.set(a, r.add(i(a)));
          }
          for (const a of t) o(a);
          this._store.add(e(a => {
            o(a);
          })), this._store.add(n(a => {
            s.deleteAndDispose(a);
          })), this.event = r.event;
        }
        dispose() {
          this._store.dispose();
        }
      }, Ppn = class {
        constructor() {
          this.data = [];
        }
        wrapEvent(t, e, n) {
          return (i, r, s) => t(o => {
            const a = this.data[this.data.length - 1];
            if (!e) {
              a ? a.buffers.push(() => i.call(r, o)) : i.call(r, o);
              return;
            }
            const l = a;
            if (!l) {
              i.call(r, e(n, o));
              return;
            }
            l.items ??= [], l.items.push(o), l.buffers.length === 0 && a.buffers.push(() => {
              l.reducedResult ??= n ? l.items.reduce(e, n) : l.items.reduce(e), i.call(r, l.reducedResult);
            });
          }, void 0, s);
        }
        bufferEvents(t) {
          const e = {
            buffers: new Array()
          };
          this.data.push(e);
          const n = t();
          return this.data.pop(), e.buffers.forEach(i => i()), n;
        }
      }, hY = class {
        constructor() {
          this.listening = !1, this.inputEvent = sn.None, this.emitter = new Ze({
            onDidAddFirstListener: () => {
              this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new ei(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
            },
            onDidRemoveLastListener: () => {
              this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
            }
          }), this.event = this.emitter.event;
        }
        set input(t) {
          this.inputEvent = t, this.listening && (this.inputEventListener ??= new ei(), this.inputEventListener.value = t(this.emitter.fire, this.emitter));
        }
        dispose() {
          this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = sn.None, this.emitter.dispose();
        }
      }, Fpd = class {
        constructor(t) {
          this._value = t, this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
        }
        static const(t) {
          return new Bpd(t);
        }
        get value() {
          return this._value;
        }
        set value(t) {
          t !== this._value && (this._value = t, this._onDidChange.fire(void 0));
        }
      }, Bpd = class {
        constructor(t) {
          this.value = t, this.onDidChange = sn.None;
        }
      };
    }
  });
function Pde(t) {
  const e = new Al();
  let n;
  t && (t.aborted ? e.cancel() : (n = () => e.cancel(), t.addEventListener("abort", n, {
    once: !0
  })));
  const i = () => {
    t && n && t.removeEventListener("abort", n), e.dispose();
  };
  return {
    get token() {
      return e.token;
    },
    dispose: i,
    [Symbol.dispose]: i
  };
}
function z4t(t) {
  const e = new Al();
  return t.add({
    dispose() {
      e.cancel();
    }
  }), e.token;
}
var nMo,
  Qs,
  mei,
  Al,
  fo = L({
    "cancellation.js"() {
      "use strict";

      E(), qt(), nMo = Object.freeze(function (t, e) {
        const n = setTimeout(t.bind(e), 0);
        return {
          dispose() {
            clearTimeout(n);
          }
        };
      }), (t => {
        function e(n) {
          return n === t.None || n === t.Cancelled || n instanceof mei ? !0 : !n || typeof n != "object" ? !1 : typeof n.isCancellationRequested == "boolean" && typeof n.onCancellationRequested == "function";
        }
        t.isCancellationToken = e, t.None = Object.freeze({
          isCancellationRequested: !1,
          onCancellationRequested: sn.None
        }), t.Cancelled = Object.freeze({
          isCancellationRequested: !0,
          onCancellationRequested: nMo
        });
      })(Qs || (Qs = {})), mei = class {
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
          return this._isCancelled ? nMo : (this._emitter || (this._emitter = new Ze()), this._emitter.event);
        }
        dispose() {
          this._emitter && (this._emitter.dispose(), this._emitter = null);
        }
      }, Al = class {
        constructor(t) {
          this._token = void 0, this._parentListener = void 0, this._parentListener = t && t.onCancellationRequested(this.cancel, this);
        }
        get token() {
          return this._token || (this._token = new mei()), this._token;
        }
        cancel() {
          this._token ? this._token instanceof mei && this._token.cancel() : this._token = Qs.Cancelled;
        }
        dispose(t = !1) {
          t && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof mei && this._token.dispose() : this._token = Qs.None;
        }
      };
    }
  });
function iMo() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function fei() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var Upd = L({
  "nls.messages.js"() {
    "use strict";

    E();
  }
});
function Kbr(t, e) {
  let n;
  return e.length === 0 ? n = t : n = t.replace(/\{(\d+)\}/g, (i, r) => {
    const s = parseInt(r, 10),
      o = e[s];
    let a = i;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), $pd && (n = "\uFF3B" + n.replace(/[aouei]/g, "$&$&") + "\uFF3D"), n;
}
function D(t, e, ...n) {
  return Kbr(typeof t == "number" ? jpd(t, e) : e, n);
}
function jpd(t, e) {
  const n = iMo()?.[t];
  if (typeof n != "string") {
    if (typeof e == "string") return e;
    throw new Error(`!!! NLS MISSING: ${t} !!!`);
  }
  return n;
}
function xt(t, e, ...n) {
  let i;
  typeof t == "number" ? i = jpd(t, e) : i = e;
  const r = Kbr(i, n);
  return {
    value: r,
    original: e === i ? r : Kbr(e, n)
  };
}
var $pd,
  Lt = L({
    "nls.js"() {
      "use strict";

      E(), Upd(), Upd(), $pd = fei() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
    }
  });
function Ybr(t) {
  switch (t) {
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
function rMo() {
  if (!vMo) {
    vMo = !0;
    const t = new Uint8Array(2);
    t[0] = 1, t[1] = 2, gMo = new Uint16Array(t.buffer)[0] === 513;
  }
  return gMo;
}
function sMo(t) {
  return parseFloat(t) >= 25;
}
function sXy(t) {
  bei = t;
}
function Hpd() {
  return bei ?? "unknown";
}
function Wpd() {
  return !V4t || bei === void 0 ? !1 : sMo(bei);
}
var Vet,
  Mpn,
  V4t,
  Dpn,
  oMo,
  aMo,
  Xbr,
  lMo,
  Qbr,
  cMo,
  uMo,
  Npn,
  gei,
  Zbr,
  dMo,
  a$e,
  l$e,
  Ete,
  hMo,
  Gpd,
  EC,
  vei,
  La,
  vr,
  n_,
  _ei,
  vw,
  Lpn,
  ih,
  qpd,
  zpd,
  pY,
  pMo,
  sW,
  ove,
  OOe,
  oM,
  Eke,
  mMo,
  Vpd,
  fMo,
  Kpd,
  Mde,
  Ju,
  Hf,
  gMo,
  vMo,
  Jbr,
  _Mo,
  Ypd,
  bMo,
  Xpd,
  bei,
  oAe,
  aAe,
  Qpd,
  Ri = L({
    "platform.js"() {
      "use strict";

      if (E(), Lt(), Vet = "en", Mpn = !1, V4t = !1, Dpn = !1, oMo = !1, aMo = !1, Xbr = !1, lMo = !1, Qbr = !1, cMo = !1, uMo = !1, Npn = void 0, gei = Vet, Zbr = Vet, dMo = void 0, a$e = void 0, l$e = globalThis, Ete = void 0, typeof l$e.vscode < "u" && typeof l$e.vscode.process < "u" ? Ete = l$e.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (Ete = process), hMo = typeof Ete?.versions?.electron == "string", Gpd = hMo && Ete?.type === "renderer", typeof Ete == "object") {
        Mpn = Ete.platform === "win32", V4t = Ete.platform === "darwin", Dpn = Ete.platform === "linux", oMo = Dpn && !!Ete.env.SNAP && !!Ete.env.SNAP_REVISION, lMo = hMo, cMo = !!Ete.env.CI || !!Ete.env.BUILD_ARTIFACTSTAGINGDIRECTORY, Npn = Vet, gei = Vet;
        const t = Ete.env.VSCODE_NLS_CONFIG;
        if (t) try {
          const e = JSON.parse(t);
          Npn = e.userLocale, Zbr = e.osLocale, gei = e.resolvedLanguage || Vet, dMo = e.languagePack?.translationsConfigFile;
        } catch {}
        aMo = !0;
      } else typeof navigator == "object" && !Gpd ? (a$e = navigator.userAgent, Mpn = a$e.indexOf("Windows") >= 0, V4t = a$e.indexOf("Macintosh") >= 0, Qbr = (a$e.indexOf("Macintosh") >= 0 || a$e.indexOf("iPad") >= 0 || a$e.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, Dpn = a$e.indexOf("Linux") >= 0, uMo = a$e?.indexOf("Mobi") >= 0, Xbr = !0, gei = fei() || Vet, Npn = navigator.language.toLowerCase(), Zbr = Npn) : console.error("Unable to resolve platform.");
      EC = (t => (t[t.Web = 0] = "Web", t[t.Mac = 1] = "Mac", t[t.Linux = 2] = "Linux", t[t.Windows = 3] = "Windows", t))(EC || {}), vei = 0, V4t ? vei = 1 : Mpn ? vei = 3 : Dpn && (vei = 2), La = Mpn, vr = V4t, n_ = Dpn, _ei = oMo, vw = aMo, Lpn = lMo, ih = Xbr, qpd = Xbr && typeof l$e.importScripts == "function", zpd = qpd ? l$e.origin : void 0, pY = Qbr, pMo = uMo, sW = cMo, ove = vei, OOe = a$e, oM = gei, (t => {
        function e() {
          return oM;
        }
        t.value = e;
        function n() {
          return oM.length === 2 ? oM === "en" : oM.length >= 3 ? oM[0] === "e" && oM[1] === "n" && oM[2] === "-" : !1;
        }
        t.isDefaultVariant = n;
        function i() {
          return oM === "en";
        }
        t.isDefault = i;
      })(Eke || (Eke = {})), mMo = Npn, Vpd = Zbr, fMo = dMo, Kpd = typeof l$e.postMessage == "function" && !l$e.importScripts, Mde = (() => {
        if (Kpd) {
          const t = [];
          l$e.addEventListener("message", n => {
            if (n.data && n.data.vscodeScheduleAsyncWork) for (let i = 0, r = t.length; i < r; i++) {
              const s = t[i];
              if (s.id === n.data.vscodeScheduleAsyncWork) {
                t.splice(i, 1), s.callback();
                return;
              }
            }
          });
          let e = 0;
          return n => {
            const i = ++e;
            t.push({
              id: i,
              callback: n
            }), l$e.postMessage({
              vscodeScheduleAsyncWork: i
            }, "*");
          };
        }
        return t => setTimeout(t);
      })(), Ju = (t => (t[t.Windows = 1] = "Windows", t[t.Macintosh = 2] = "Macintosh", t[t.Linux = 3] = "Linux", t))(Ju || {}), Hf = V4t || Qbr ? 2 : Mpn ? 1 : 3, gMo = !0, vMo = !1, Jbr = !!(OOe && OOe.indexOf("Chrome") >= 0), _Mo = !!(OOe && OOe.indexOf("Firefox") >= 0), Ypd = !!(!Jbr && OOe && OOe.indexOf("Safari") >= 0), bMo = !!(OOe && OOe.indexOf("Edg/") >= 0), Xpd = !!(OOe && OOe.indexOf("Android") >= 0), bei = void 0, oAe = Ete?.arch, aAe = Ete?.platform, Qpd = Ete?.versions?.node;
    }
  }),
  K4t,
  eyr,
  Opn,
  dD,
  V_t,
  tyr,
  mY = L({
    "process.js"() {
      "use strict";

      if (E(), Ri(), eyr = globalThis.vscode, typeof eyr < "u" && typeof eyr.process < "u") {
        const t = eyr.process;
        K4t = {
          get platform() {
            return t.platform;
          },
          get arch() {
            return t.arch;
          },
          get env() {
            return t.env;
          },
          cwd() {
            return t.cwd();
          }
        };
      } else typeof process < "u" && typeof process?.versions?.node == "string" ? K4t = {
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
      } : K4t = {
        get platform() {
          return La ? "win32" : vr ? "darwin" : "linux";
        },
        get arch() {},
        get env() {
          return {};
        },
        cwd() {
          return "/";
        }
      };
      Opn = K4t.cwd, dD = K4t.env, V_t = K4t.platform, tyr = K4t.arch;
    }
  });
function oXy(t, e) {
  if (t === null || typeof t != "object") throw new SMo(e, "Object", t);
}
function xj(t, e) {
  if (typeof t != "string") throw new SMo(e, "string", t);
}
function tT(t) {
  return t === fY || t === Dde;
}
function yMo(t) {
  return t === fY;
}
function Ket(t) {
  return t >= Jpd && t <= tmd || t >= emd && t <= nmd;
}
function nyr(t, e, n, i) {
  let r = "",
    s = 0,
    o = -1,
    a = 0,
    l = 0;
  for (let c = 0; c <= t.length; ++c) {
    if (c < t.length) l = t.charCodeAt(c);else {
      if (i(l)) break;
      l = fY;
    }
    if (i(l)) {
      if (!(o === c - 1 || a === 1)) if (a === 2) {
        if (r.length < 2 || s !== 2 || r.charCodeAt(r.length - 1) !== K_t || r.charCodeAt(r.length - 2) !== K_t) {
          if (r.length > 2) {
            const u = r.lastIndexOf(n);
            u === -1 ? (r = "", s = 0) : (r = r.slice(0, u), s = r.length - 1 - r.lastIndexOf(n)), o = c, a = 0;
            continue;
          } else if (r.length !== 0) {
            r = "", s = 0, o = c, a = 0;
            continue;
          }
        }
        e && (r += r.length > 0 ? `${n}..` : "..", s = 2);
      } else r.length > 0 ? r += `${n}${t.slice(o + 1, c)}` : r = t.slice(o + 1, c), s = c - o - 1;
      o = c, a = 0;
    } else l === K_t && a !== -1 ? ++a : a = -1;
  }
  return r;
}
function aXy(t) {
  return t ? `${t[0] === "." ? "" : "."}${t}` : "";
}
function Zpd(t, e) {
  oXy(e, "pathObject");
  const n = e.dir || e.root,
    i = e.base || `${e.name || ""}${aXy(e.ext)}`;
  return n ? n === e.root ? `${n}${i}` : `${n}${t}${i}` : i;
}