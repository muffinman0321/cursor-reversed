function A4g(e, t, n) {
  const i = new fo();
  let r = new Set(e());
  for (const o of r) i.set(o, n(o));
  const s = new We();
  return s.add(t(() => {
    const o = e(),
      a = Rvn(r, o);
    for (const c of a.removed) i.deleteAndDispose(c);
    for (const c of a.added) i.set(c, n(c));
    r = new Set(o);
  })), s.add(i), s;
}
var rts,
  L6c,
  It,
  iyi,
  ryi,
  sts,
  N6c,
  O6c,
  syi,
  ots,
  F6c,
  $vn,
  B6c,
  oyi,
  be,
  U6c,
  ats,
  Hvn,
  _V,
  cts,
  lts,
  $6c,
  Hre,
  ayi,
  wFt,
  v6,
  H6c,
  W6c,
  Ct = W({
    "event.js"() {
      "use strict";

      I(), Dfe(), ii(), r$(), we(), l2(), sR(), rts = !1, L6c = !1, (e => {
        e.None = () => Ee.None;
        function t(q) {
          if (L6c) {
            const {
                onDidAddListener: z
              } = q,
              Y = syi.create();
            let Z = 0;
            q.onDidAddListener = () => {
              ++Z === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), Y.print()), z?.();
            };
          }
        }
        function n(q, z) {
          return g(q, () => {}, 0, void 0, !0, void 0, z);
        }
        e.defer = n;
        function i(q) {
          return (z, Y = null, Z) => {
            let X = !1,
              K;
            return K = q(Q => {
              if (!X) return K ? K.dispose() : X = !0, z.call(Y, Q);
            }, null, Z), X && K.dispose(), K;
          };
        }
        e.once = i;
        function r(q, z) {
          return e.once(e.filter(q, z));
        }
        e.onceIf = r;
        function s(q, z, Y) {
          return h((Z, X = null, K) => q(Q => Z.call(X, z(Q)), null, K), Y);
        }
        e.map = s;
        function o(q, z, Y) {
          return h((Z, X = null, K) => q(Q => {
            z(Q), Z.call(X, Q);
          }, null, K), Y);
        }
        e.forEach = o;
        function a(q, z, Y) {
          return h((Z, X = null, K) => q(Q => z(Q) && Z.call(X, Q), null, K), Y);
        }
        e.filter = a;
        function c(q) {
          return q;
        }
        e.signal = c;
        function l(...q) {
          return (z, Y = null, Z) => {
            const X = T_(...q.map(K => K(Q => z.call(Y, Q))));
            return p(X, Z);
          };
        }
        e.any = l;
        function u(q, z, Y, Z) {
          let X = Y;
          return s(q, K => (X = z(X, K), X), Z);
        }
        e.reduce = u;
        function h(q, z) {
          let Y;
          const Z = {
            onWillAddFirstListener() {
              Y = q(X.fire, X);
            },
            onDidRemoveLastListener() {
              Y?.dispose();
            }
          };
          z || t(Z);
          const X = new be(Z);
          return z?.add(X), X.event;
        }
        function p(q, z) {
          return z instanceof Array ? z.push(q) : z && z.add(q), q;
        }
        function g(q, z, Y = 100, Z = !1, X = !1, K, Q) {
          let te,
            ee,
            ne,
            oe = 0,
            ce;
          const le = {
            leakWarningThreshold: K,
            onWillAddFirstListener() {
              te = q(de => {
                oe++, ee = z(ee, de), Z && !ne && (ue.fire(ee), ee = void 0), ce ??= () => {
                  const pe = ee;
                  ee = void 0, ne = void 0, (!Z || oe > 1) && ue.fire(pe), oe = 0;
                }, typeof Y == "number" ? (clearTimeout(ne), ne = setTimeout(ce, Y)) : ne === void 0 && (ne = 0, queueMicrotask(ce));
              });
            },
            onWillRemoveListener() {
              X && oe > 0 && ce?.();
            },
            onDidRemoveLastListener() {
              ce = void 0, te.dispose();
            }
          };
          Q || t(le);
          const ue = new be(le);
          return Q?.add(ue), ue.event;
        }
        e.debounce = g;
        function f(q, z = 0, Y) {
          return e.debounce(q, (Z, X) => Z ? (Z.push(X), Z) : [X], z, void 0, !0, void 0, Y);
        }
        e.accumulate = f;
        function v(q, z = (Z, X) => Z === X, Y) {
          let Z = !0,
            X;
          return a(q, K => {
            const Q = Z || !z(K, X);
            return Z = !1, X = K, Q;
          }, Y);
        }
        e.latch = v;
        function b(q, z, Y) {
          return [e.filter(q, z, Y), e.filter(q, Z => !z(Z), Y)];
        }
        e.split = b;
        function y(q, z = !1, Y = [], Z) {
          let X = Y.slice(),
            K = q(ee => {
              X ? X.push(ee) : te.fire(ee);
            });
          Z && Z.add(K);
          const Q = () => {
              X?.forEach(ee => te.fire(ee)), X = null;
            },
            te = new be({
              onWillAddFirstListener() {
                K || (K = q(ee => te.fire(ee)), Z && Z.add(K));
              },
              onDidAddFirstListener() {
                X && (z ? setTimeout(Q) : Q());
              },
              onDidRemoveLastListener() {
                K && K.dispose(), K = null;
              }
            });
          return Z && Z.add(te), te.event;
        }
        e.buffer = y;
        function w(q, z) {
          return (Z, X, K) => {
            const Q = z(new x());
            return q(function (te) {
              const ee = Q.evaluate(te);
              ee !== E && Z.call(X, ee);
            }, void 0, K);
          };
        }
        e.chain = w;
        const E = Symbol("HaltChainable");
        class x {
          constructor() {
            this.steps = [];
          }
          map(z) {
            return this.steps.push(z), this;
          }
          forEach(z) {
            return this.steps.push(Y => (z(Y), Y)), this;
          }
          filter(z) {
            return this.steps.push(Y => z(Y) ? Y : E), this;
          }
          reduce(z, Y) {
            let Z = Y;
            return this.steps.push(X => (Z = z(Z, X), Z)), this;
          }
          latch(z = (Y, Z) => Y === Z) {
            let Y = !0,
              Z;
            return this.steps.push(X => {
              const K = Y || !z(X, Z);
              return Y = !1, Z = X, K ? X : E;
            }), this;
          }
          evaluate(z) {
            for (const Y of this.steps) if (z = Y(z), z === E) break;
            return z;
          }
        }
        function A(q, z, Y = Z => Z) {
          const Z = (...te) => Q.fire(Y(...te)),
            X = () => q.on(z, Z),
            K = () => q.removeListener(z, Z),
            Q = new be({
              onWillAddFirstListener: X,
              onDidRemoveLastListener: K
            });
          return Q.event;
        }
        e.fromNodeEventEmitter = A;
        function M(q) {
          let z;
          const Y = () => {
              z = q.subscribe(K => X.fire(K));
            },
            Z = () => {
              z?.unsubscribe(), z = void 0;
            },
            X = new be({
              onWillAddFirstListener: Y,
              onDidRemoveLastListener: Z
            });
          return X.event;
        }
        e.fromRxJS = M;
        function D(q, z, Y = Z => Z) {
          const Z = (...te) => Q.fire(Y(...te)),
            X = () => q.addEventListener(z, Z),
            K = () => q.removeEventListener(z, Z),
            Q = new be({
              onWillAddFirstListener: X,
              onDidRemoveLastListener: K
            });
          return Q.event;
        }
        e.fromDOMEventEmitter = D;
        function L(q, z) {
          return new Promise(Y => i(q)(Y, null, z));
        }
        e.toPromise = L;
        function O(q) {
          const z = new be();
          return q.then(Y => {
            z.fire(Y);
          }, () => {
            z.fire(void 0);
          }).finally(() => {
            z.dispose();
          }), z.event;
        }
        e.fromPromise = O;
        function F(q, z) {
          return q(Y => z.fire(Y));
        }
        e.forward = F;
        function H(q, z, Y) {
          return z(Y), q(Z => z(Z));
        }
        e.runAndSubscribe = H;
        class B {
          constructor(z, Y) {
            this._observable = z, this._counter = 0, this._hasChanged = !1;
            const Z = {
              onWillAddFirstListener: () => {
                z.addObserver(this), this._observable.reportChanges();
              },
              onDidRemoveLastListener: () => {
                z.removeObserver(this);
              }
            };
            Y || t(Z), this.emitter = new be(Z), Y && Y.add(this.emitter);
          }
          beginUpdate(z) {
            this._counter++;
          }
          handlePossibleChange(z) {}
          handleChange(z, Y) {
            this._hasChanged = !0;
          }
          endUpdate(z) {
            this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
          }
        }
        function G(q, z) {
          return new B(q, z).emitter.event;
        }
        e.fromObservable = G;
        function j(q) {
          return (z, Y, Z) => {
            let X = 0,
              K = !1;
            const Q = {
              beginUpdate() {
                X++;
              },
              endUpdate() {
                X--, X === 0 && (q.reportChanges(), K && (K = !1, z.call(Y)));
              },
              handlePossibleChange() {},
              handleChange() {
                K = !0;
              }
            };
            q.addObserver(Q), q.reportChanges();
            const te = {
              dispose() {
                q.removeObserver(Q);
              }
            };
            return Z instanceof We ? Z.add(te) : Array.isArray(Z) && Z.push(te), te;
          };
        }
        e.fromObservableLight = j;
      })(It || (It = {})), iyi = class I4a {
        constructor(t) {
          this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${I4a._idPool++}`, I4a.all.add(this);
        }
        start(t) {
          this._stopWatch = new Dk(), this.listenerCount = t;
        }
        stop() {
          if (this._stopWatch) {
            const t = this._stopWatch.elapsed();
            this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
          }
        }
      }, iyi.all = new Set(), iyi._idPool = 0, ryi = iyi, sts = -1, N6c = 1, O6c = class {
        constructor(e, t, n = P6c()) {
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
              a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
            console.warn(a), console.warn(s);
            const c = o / t > .3 ? "dominated" : "popular",
              l = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
              u = new ots(c, a, s, t, l);
            this._errorHandler(u), yFt(u, "emitter_listener_leak");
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
      }, syi = class iKm {
        constructor(t) {
          this.value = t;
        }
        static create() {
          const t = new Error();
          return new iKm(t.stack ?? "");
        }
        print() {
          console.warn(this.value.split(`
`).slice(2).join(`
`));
        }
      }, ots = class extends Error {
        constructor(e, t, n, i, r) {
          super(r ? `[${r}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = i, this.details = t, this.stack = n;
        }
      }, F6c = class extends ots {
        constructor(e, t, n, i, r) {
          super(e, t, n, i, r), this.name = "ListenerRefusalError";
        }
      }, $vn = class {
        constructor(e) {
          this.value = e;
        }
      }, B6c = 2, oyi = (e, t) => {
        if (e instanceof $vn) t(e);else for (let n = 0; n < e.length; n++) {
          const i = e[n];
          i && t(i);
        }
      }, be = class {
        constructor(e) {
          this._size = 0, this._options = e, (sts > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? sts, this._leakWarningName = this._options?.leakWarningName ?? P6c(), this._leakWarningErrorHandler = this._options?.onListenerError ?? Vr), this._perfMon = this._options?._profName ? new ryi(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
        }
        _getLeakageMonitor() {
          if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new O6c(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
        }
        dispose() {
          if (!this._disposed) {
            if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
              if (rts) {
                const e = this._listeners;
                queueMicrotask(() => {
                  oyi(e, t => t.stack?.print());
                });
              }
              oyi(this._listeners, e => {
                e.value = void 0;
              }), this._listeners = void 0, this._size = 0;
            }
            this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
          }
        }
        get event() {
          return this._event ??= (e, t, n) => {
            if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
              const a = this._getLeakageMonitor();
              if (a) {
                const c = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
                console.warn(c);
                const l = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
                  u = l[1] / this._size > .3 ? "dominated" : "popular",
                  h = new F6c(u, `${c}. HINT: Stack shows most frequent listener (${l[1]}-times)`, l[0], this._size, this._options?.leakWarningName);
                return (this._options?.onListenerError || Vr)(h), yFt(h, "emitter_listener_refusal"), Ee.None;
              }
            }
            if (this._disposed) {
              const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
              return yFt(a, "emitter_use_after_dispose"), Ee.None;
            }
            t && (e = e.bind(t));
            const i = new $vn(e);
            let r, s;
            if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
              const a = this._getLeakageMonitor();
              a && (i.stack = syi.create(), r = a.check(i.stack, this._size + 1));
            }
            rts && (i.stack = s ?? syi.create()), this._listeners ? this._listeners instanceof $vn ? (this._deliveryQueue ??= new ats(), this._listeners = [this._listeners, i]) : this._listeners.push(i) : (this._options?.onWillAddFirstListener?.(this), this._listeners = i, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
            const o = en(() => {
              r?.(), this._removeListener(i);
            });
            return n instanceof We ? n.add(o) : Array.isArray(n) && n.push(o), o;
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
          if (this._size * B6c <= t.length) {
            let r = 0;
            for (let s = 0; s < t.length; s++) t[s] ? t[r++] = t[s] : i && r < this._deliveryQueue.end && (this._deliveryQueue.end--, r < this._deliveryQueue.i && this._deliveryQueue.i--);
            t.length = r;
          }
        }
        _deliver(e, t) {
          if (!e) return;
          const n = this._options?.onListenerError || Vr;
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
          if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof $vn) this._deliver(this._listeners, e);else {
            const t = this._deliveryQueue;
            t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
          }
          this._perfMon?.stop();
        }
        hasListeners() {
          return this._size > 0;
        }
      }, U6c = () => new ats(), ats = class {
        constructor() {
          this.i = -1, this.end = 0;
        }
        enqueue(e, t, n) {
          this.i = 0, this.end = n, this.current = e, this.value = t;
        }
        reset() {
          this.i = this.end, this.current = void 0, this.value = void 0;
        }
      }, Hvn = class extends be {
        async fireAsync(e, t, n) {
          if (this._listeners) for (this._asyncDeliveryQueue || (this._asyncDeliveryQueue = new hA()), oyi(this._listeners, i => this._asyncDeliveryQueue.push([i.value, e])); this._asyncDeliveryQueue.size > 0 && !t.isCancellationRequested;) {
            const [i, r] = this._asyncDeliveryQueue.shift(),
              s = [],
              o = {
                ...r,
                token: t,
                waitUntil: a => {
                  if (Object.isFrozen(s)) throw new Error("waitUntil can NOT be called asynchronous");
                  n && (a = n(a, i)), s.push(a);
                }
              };
            try {
              i(o);
            } catch (a) {
              Vr(a);
              continue;
            }
            Object.freeze(s), await Promise.allSettled(s).then(a => {
              for (const c of a) c.status === "rejected" && Vr(c.reason);
            });
          }
        }
      }, _V = class extends be {
        constructor(e) {
          super(e), this._isPaused = 0, this._eventQueue = new hA(), this._mergeFn = e?.merge;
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
      }, cts = class extends _V {
        constructor(e) {
          super(e), this._delay = e.delay ?? 100;
        }
        fire(e) {
          this._handle || (this.pause(), this._handle = setTimeout(() => {
            this._handle = void 0, this.resume();
          }, this._delay)), super.fire(e);
        }
      }, lts = class extends be {
        constructor(e) {
          super(e), this._queuedEvents = [], this._mergeFn = e?.merge;
        }
        fire(e) {
          this.hasListeners() && (this._queuedEvents.push(e), this._queuedEvents.length === 1 && queueMicrotask(() => {
            this._mergeFn ? super.fire(this._mergeFn(this._queuedEvents)) : this._queuedEvents.forEach(t => super.fire(t)), this._queuedEvents = [];
          }));
        }
      }, $6c = class {
        constructor(e) {
          this.event = e, this._listener = new on();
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
      }, Hre = class {
        constructor() {
          this.hasListeners = !1, this.sources = [], this.emitter = new be({
            onWillAddFirstListener: () => this.onFirstListenerAdd(),
            onDidRemoveLastListener: () => this.onLastListenerRemove()
          });
        }
        get event() {
          return this.emitter.event;
        }
        add(e) {
          const t = new $6c(e);
          return this.sources.push(t), this.hasListeners && t.hook(this.emitter.fire, this.emitter), en(f6(() => {
            t.disposeListener();
            const i = this.sources.indexOf(t);
            i !== -1 && this.sources.splice(i, 1);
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
      }, ayi = class {
        constructor(e, t, n, i) {
          this._store = new We();
          const r = this._store.add(new Hre()),
            s = this._store.add(new fo());
          function o(a) {
            s.set(a, r.add(i(a)));
          }
          for (const a of e) o(a);
          this._store.add(t(a => {
            o(a);
          })), this._store.add(n(a => {
            s.deleteAndDispose(a);
          })), this.event = r.event;
        }
        dispose() {
          this._store.dispose();
        }
      }, wFt = class {
        constructor() {
          this.data = [];
        }
        wrapEvent(e, t, n) {
          return (i, r, s) => e(o => {
            const a = this.data[this.data.length - 1];
            if (!t) {
              a ? a.buffers.push(() => i.call(r, o)) : i.call(r, o);
              return;
            }
            const c = a;
            if (!c) {
              i.call(r, t(n, o));
              return;
            }
            c.items ??= [], c.items.push(o), c.buffers.length === 0 && a.buffers.push(() => {
              c.reducedResult ??= n ? c.items.reduce(t, n) : c.items.reduce(t), i.call(r, c.reducedResult);
            });
          }, void 0, s);
        }
        bufferEvents(e) {
          const t = {
            buffers: new Array()
          };
          this.data.push(t);
          const n = e();
          return this.data.pop(), t.buffers.forEach(i => i()), n;
        }
      }, v6 = class {
        constructor() {
          this.listening = !1, this.inputEvent = It.None, this.emitter = new be({
            onDidAddFirstListener: () => {
              this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new on(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
            },
            onDidRemoveLastListener: () => {
              this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
            }
          }), this.event = this.emitter.event;
        }
        set input(e) {
          this.inputEvent = e, this.listening && (this.inputEventListener ??= new on(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
        }
        dispose() {
          this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = It.None, this.emitter.dispose();
        }
      }, H6c = class {
        constructor(e) {
          this._value = e, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
        }
        static const(e) {
          return new W6c(e);
        }
        get value() {
          return this._value;
        }
        set value(e) {
          e !== this._value && (this._value = e, this._onDidChange.fire(void 0));
        }
      }, W6c = class {
        constructor(e) {
          this.value = e, this.onDidChange = It.None;
        }
      };
    }
  });
function Wre(e) {
  const t = new So();
  let n;
  e && (e.aborted ? t.cancel() : (n = () => t.cancel(), e.addEventListener("abort", n, {
    once: !0
  })));
  const i = () => {
    e && n && e.removeEventListener("abort", n), t.dispose();
  };
  return {
    get token() {
      return t.token;
    },
    dispose: i,
    [Symbol.dispose]: i
  };
}
function Kmt(e) {
  const t = new So();
  return e.add({
    dispose() {
      t.cancel();
    }
  }), t.token;
}
var uts,
  ur,
  Wvn,
  So,
  Lr = W({
    "cancellation.js"() {
      "use strict";

      I(), Ct(), uts = Object.freeze(function (e, t) {
        const n = setTimeout(e.bind(t), 0);
        return {
          dispose() {
            clearTimeout(n);
          }
        };
      }), (e => {
        function t(n) {
          return n === e.None || n === e.Cancelled || n instanceof Wvn ? !0 : !n || typeof n != "object" ? !1 : typeof n.isCancellationRequested == "boolean" && typeof n.onCancellationRequested == "function";
        }
        e.isCancellationToken = t, e.None = Object.freeze({
          isCancellationRequested: !1,
          onCancellationRequested: It.None
        }), e.Cancelled = Object.freeze({
          isCancellationRequested: !0,
          onCancellationRequested: uts
        });
      })(ur || (ur = {})), Wvn = class {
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
          return this._isCancelled ? uts : (this._emitter || (this._emitter = new be()), this._emitter.event);
        }
        dispose() {
          this._emitter && (this._emitter.dispose(), this._emitter = null);
        }
      }, So = class {
        constructor(e) {
          this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
        }
        get token() {
          return this._token || (this._token = new Wvn()), this._token;
        }
        cancel() {
          this._token ? this._token instanceof Wvn && this._token.cancel() : this._token = ur.Cancelled;
        }
        dispose(e = !1) {
          e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof Wvn && this._token.dispose() : this._token = ur.None;
        }
      };
    }
  });
function dts() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function cyi() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var G6c = W({
  "nls.messages.js"() {
    "use strict";

    I();
  }
});
function lyi(e, t) {
  let n;
  return t.length === 0 ? n = e : n = e.replace(/\{(\d+)\}/g, (i, r) => {
    const s = parseInt(r, 10),
      o = t[s];
    let a = i;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), V6c && (n = "\uFF3B" + n.replace(/[aouei]/g, "$&$&") + "\uFF3D"), n;
}
function k(e, t, ...n) {
  return lyi(typeof e == "number" ? j6c(e, t) : t, n);
}
function j6c(e, t) {
  const n = dts()?.[e];
  if (typeof n != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return n;
}
function De(e, t, ...n) {
  let i;
  typeof e == "number" ? i = j6c(e, t) : i = t;
  const r = lyi(i, n);
  return {
    value: r,
    original: t === i ? r : lyi(t, n)
  };
}
var V6c,
  ut = W({
    "nls.js"() {
      "use strict";

      I(), G6c(), G6c(), V6c = cyi() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
    }
  });
function Gvn(e) {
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
function hts() {
  if (!Tts) {
    Tts = !0;
    const e = new Uint8Array(2);
    e[0] = 1, e[1] = 2, Cts = new Uint16Array(e.buffer)[0] === 513;
  }
  return Cts;
}
function pts(e) {
  return parseFloat(e) >= 25;
}
function R4g(e) {
  zvn = e;
}
function q6c() {
  return zvn ?? "unknown";
}
function M4g() {
  return !Ymt || zvn === void 0 ? !1 : pts(zvn);
}
var Y5e,
  CFt,
  Ymt,
  TFt,
  mts,
  gts,
  uyi,
  fts,
  dyi,
  vts,
  _ts,
  EFt,
  jvn,
  hyi,
  bts,
  ZRe,
  QRe,
  bV,
  yts,
  z6c,
  dS,
  Vvn,
  Ho,
  Di,
  ff,
  qvn,
  rb,
  IFt,
  Fl,
  K6c,
  Y6c,
  tN,
  Sts,
  _6,
  DW,
  PCe,
  nw,
  Jle,
  kts,
  X6c,
  wts,
  Z6c,
  Gre,
  Wl,
  dp,
  Cts,
  Tts,
  xFt,
  Ets,
  Its,
  xts,
  Q6c,
  zvn,
  Ffe,
  Bfe,
  J6c,
  qn = W({
    "platform.js"() {
      "use strict";

      if (I(), ut(), Y5e = "en", CFt = !1, Ymt = !1, TFt = !1, mts = !1, gts = !1, uyi = !1, fts = !1, dyi = !1, vts = !1, _ts = !1, EFt = void 0, jvn = Y5e, hyi = Y5e, bts = void 0, ZRe = void 0, QRe = globalThis, bV = void 0, typeof QRe.vscode < "u" && typeof QRe.vscode.process < "u" ? bV = QRe.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (bV = process), yts = typeof bV?.versions?.electron == "string", z6c = yts && bV?.type === "renderer", typeof bV == "object") {
        CFt = bV.platform === "win32", Ymt = bV.platform === "darwin", TFt = bV.platform === "linux", mts = TFt && !!bV.env.SNAP && !!bV.env.SNAP_REVISION, fts = yts, vts = !!bV.env.CI || !!bV.env.BUILD_ARTIFACTSTAGINGDIRECTORY, EFt = Y5e, jvn = Y5e;
        const e = bV.env.VSCODE_NLS_CONFIG;
        if (e) try {
          const t = JSON.parse(e);
          EFt = t.userLocale, hyi = t.osLocale, jvn = t.resolvedLanguage || Y5e, bts = t.languagePack?.translationsConfigFile;
        } catch {}
        gts = !0;
      } else typeof navigator == "object" && !z6c ? (ZRe = navigator.userAgent, CFt = ZRe.indexOf("Windows") >= 0, Ymt = ZRe.indexOf("Macintosh") >= 0, dyi = (ZRe.indexOf("Macintosh") >= 0 || ZRe.indexOf("iPad") >= 0 || ZRe.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, TFt = ZRe.indexOf("Linux") >= 0, _ts = ZRe?.indexOf("Mobi") >= 0, uyi = !0, jvn = cyi() || Y5e, EFt = navigator.language.toLowerCase(), hyi = EFt) : console.error("Unable to resolve platform.");
      dS = (e => (e[e.Web = 0] = "Web", e[e.Mac = 1] = "Mac", e[e.Linux = 2] = "Linux", e[e.Windows = 3] = "Windows", e))(dS || {}), Vvn = 0, Ymt ? Vvn = 1 : CFt ? Vvn = 3 : TFt && (Vvn = 2), Ho = CFt, Di = Ymt, ff = TFt, qvn = mts, rb = gts, IFt = fts, Fl = uyi, K6c = uyi && typeof QRe.importScripts == "function", Y6c = K6c ? QRe.origin : void 0, tN = dyi, Sts = _ts, _6 = vts, DW = Vvn, PCe = ZRe, nw = jvn, (e => {
        function t() {
          return nw;
        }
        e.value = t;
        function n() {
          return nw.length === 2 ? nw === "en" : nw.length >= 3 ? nw[0] === "e" && nw[1] === "n" && nw[2] === "-" : !1;
        }
        e.isDefaultVariant = n;
        function i() {
          return nw === "en";
        }
        e.isDefault = i;
      })(Jle || (Jle = {})), kts = EFt, X6c = hyi, wts = bts, Z6c = typeof QRe.postMessage == "function" && !QRe.importScripts, Gre = (() => {
        if (Z6c) {
          const e = [];
          QRe.addEventListener("message", n => {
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
            }), QRe.postMessage({
              vscodeScheduleAsyncWork: i
            }, "*");
          };
        }
        return e => setTimeout(e);
      })(), Wl = (e => (e[e.Windows = 1] = "Windows", e[e.Macintosh = 2] = "Macintosh", e[e.Linux = 3] = "Linux", e))(Wl || {}), dp = Ymt || dyi ? 2 : CFt ? 1 : 3, Cts = !0, Tts = !1, xFt = !!(PCe && PCe.indexOf("Chrome") >= 0), Ets = !!(PCe && PCe.indexOf("Firefox") >= 0), Its = !!(!xFt && PCe && PCe.indexOf("Safari") >= 0), xts = !!(PCe && PCe.indexOf("Edg/") >= 0), Q6c = !!(PCe && PCe.indexOf("Android") >= 0), zvn = void 0, Ffe = bV?.arch, Bfe = bV?.platform, J6c = bV?.versions?.node;
    }
  }),
  Xmt,
  pyi,
  AFt,
  oR,
  BKe,
  myi,
  PW = W({
    "process.js"() {
      "use strict";

      if (I(), qn(), pyi = globalThis.vscode, typeof pyi < "u" && typeof pyi.process < "u") {
        const e = pyi.process;
        Xmt = {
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
      } else typeof process < "u" && typeof process?.versions?.node == "string" ? Xmt = {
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
      } : Xmt = {
        get platform() {
          return Ho ? "win32" : Di ? "darwin" : "linux";
        },
        get arch() {},
        get env() {
          return {};
        },
        cwd() {
          return "/";
        }
      };
      AFt = Xmt.cwd, oR = Xmt.env, BKe = Xmt.platform, myi = Xmt.arch;
    }
  });
function D4g(e, t) {
  if (e === null || typeof e != "object") throw new Rts(t, "Object", e);
}
function y5(e, t) {
  if (typeof e != "string") throw new Rts(t, "string", e);
}
function iw(e) {
  return e === a$ || e === iee;
}
function Ats(e) {
  return e === a$;
}
function X5e(e) {
  return e >= t4c && e <= i4c || e >= n4c && e <= r4c;
}
function gyi(e, t, n, i) {
  let r = "",
    s = 0,
    o = -1,
    a = 0,
    c = 0;
  for (let l = 0; l <= e.length; ++l) {
    if (l < e.length) c = e.charCodeAt(l);else {
      if (i(c)) break;
      c = a$;
    }
    if (i(c)) {
      if (!(o === l - 1 || a === 1)) if (a === 2) {
        if (r.length < 2 || s !== 2 || r.charCodeAt(r.length - 1) !== UKe || r.charCodeAt(r.length - 2) !== UKe) {
          if (r.length > 2) {
            const u = r.lastIndexOf(n);
            u === -1 ? (r = "", s = 0) : (r = r.slice(0, u), s = r.length - 1 - r.lastIndexOf(n)), o = l, a = 0;
            continue;
          } else if (r.length !== 0) {
            r = "", s = 0, o = l, a = 0;
            continue;
          }
        }
        t && (r += r.length > 0 ? `${n}..` : "..", s = 2);
      } else r.length > 0 ? r += `${n}${e.slice(o + 1, l)}` : r = e.slice(o + 1, l), s = l - o - 1;
      o = l, a = 0;
    } else c === UKe && a !== -1 ? ++a : a = -1;
  }
  return r;
}
function P4g(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function e4c(e, t) {
  D4g(t, "pathObject");
  const n = t.dir || t.root,
    i = t.base || `${t.name || ""}${P4g(t.ext)}`;
  return n ? n === t.root ? `${n}${i}` : `${n}${e}${i}` : i;
}