66(e, t, n) {
      t.Emitter = t.Event = void 0;
      const i = n(347),
        r = n(59),
        s = n(953),
        o = n(250),
        a = n(605),
        u = n(341);
      var l;
      !function (e) {
        function t(e) {
          0;
        }
        function n(e) {
          return (t, n = null, i) => {
            let r,
              s = !1;
            return r = e(e => {
              if (!s) return r ? r.dispose() : s = !0, t.call(n, e);
            }, null, i), s && r.dispose(), r;
          };
        }
        function i(e, t, n) {
          return s((n, i = null, r) => e(e => n.call(i, t(e)), null, r), n);
        }
        function r(e, t, n) {
          return s((n, i = null, r) => e(e => t(e) && n.call(i, e), null, r), n);
        }
        function s(e, n) {
          let i;
          const r = {
            onWillAddFirstListener() {
              i = e(s.fire, s);
            },
            onDidRemoveLastListener() {
              i?.dispose();
            }
          };
          n || t();
          const s = new v(r);
          return n?.add(s), s.event;
        }
        function a(e, n, i = 100, r = !1, s = !1, o, a) {
          let u,
            l,
            h,
            c,
            f = 0;
          const d = {
            leakWarningThreshold: o,
            onWillAddFirstListener() {
              u = e(e => {
                f++, l = n(l, e), r && !h && (g.fire(l), l = void 0), c ??= () => {
                  const e = l;
                  l = void 0, h = void 0, (!r || f > 1) && g.fire(e), f = 0;
                }, "number" == typeof i ? (clearTimeout(h), h = setTimeout(c, i)) : void 0 === h && (h = 0, queueMicrotask(c));
              });
            },
            onWillRemoveListener() {
              s && f > 0 && c?.();
            },
            onDidRemoveLastListener() {
              c = void 0, u.dispose();
            }
          };
          a || t();
          const g = new v(d);
          return a?.add(g), g.event;
        }
        e.None = () => o.Disposable.None, e.defer = function (e, t) {
          return a(e, () => {}, 0, void 0, !0, void 0, t);
        }, e.once = n, e.onceIf = function (t, n) {
          return e.once(e.filter(t, n));
        }, e.map = i, e.forEach = function (e, t, n) {
          return s((n, i = null, r) => e(e => {
            t(e), n.call(i, e);
          }, null, r), n);
        }, e.filter = r, e.signal = function (e) {
          return e;
        }, e.any = function (...e) {
          return (t, n = null, i) => function (e, t) {
            t instanceof Array ? t.push(e) : t && t.add(e);
            return e;
          }((0, o.combinedDisposable)(...e.map(e => e(e => t.call(n, e)))), i);
        }, e.reduce = function (e, t, n, r) {
          let s = n;
          return i(e, e => (s = t(s, e), s), r);
        }, e.debounce = a, e.accumulate = function (t, n = 0, i) {
          return e.debounce(t, (e, t) => e ? (e.push(t), e) : [t], n, void 0, !0, void 0, i);
        }, e.latch = function (e, t = (e, t) => e === t, n) {
          let i,
            s = !0;
          return r(e, e => {
            const n = s || !t(e, i);
            return s = !1, i = e, n;
          }, n);
        }, e.split = function (t, n, i) {
          return [e.filter(t, n, i), e.filter(t, e => !n(e), i)];
        }, e.buffer = function (e, t = !1, n = [], i) {
          let r = n.slice(),
            s = e(e => {
              r ? r.push(e) : a.fire(e);
            });
          i && i.add(s);
          const o = () => {
              r?.forEach(e => a.fire(e)), r = null;
            },
            a = new v({
              onWillAddFirstListener() {
                s || (s = e(e => a.fire(e)), i && i.add(s));
              },
              onDidAddFirstListener() {
                r && (t ? setTimeout(o) : o());
              },
              onDidRemoveLastListener() {
                s && s.dispose(), s = null;
              }
            });
          return i && i.add(a), a.event;
        }, e.chain = function (e, t) {
          return (n, i, r) => {
            const s = t(new l());
            return e((function (e) {
              const t = s.evaluate(e);
              t !== u && n.call(i, t);
            }), void 0, r);
          };
        };
        const u = Symbol("HaltChainable");
        class l {
          constructor() {
            this.steps = [];
          }
          map(e) {
            return this.steps.push(e), this;
          }
          forEach(e) {
            return this.steps.push(t => (e(t), t)), this;
          }
          filter(e) {
            return this.steps.push(t => e(t) ? t : u), this;
          }
          reduce(e, t) {
            let n = t;
            return this.steps.push(t => (n = e(n, t), n)), this;
          }
          latch(e = (e, t) => e === t) {
            let t,
              n = !0;
            return this.steps.push(i => {
              const r = n || !e(i, t);
              return n = !1, t = i, r ? i : u;
            }), this;
          }
          evaluate(e) {
            for (const t of this.steps) if ((e = t(e)) === u) break;
            return e;
          }
        }
        e.fromNodeEventEmitter = function (e, t, n = e => e) {
          const i = (...e) => r.fire(n(...e)),
            r = new v({
              onWillAddFirstListener: () => e.on(t, i),
              onDidRemoveLastListener: () => e.removeListener(t, i)
            });
          return r.event;
        }, e.fromRxJS = function (e) {
          let t;
          const n = new v({
            onWillAddFirstListener: () => {
              t = e.subscribe(e => n.fire(e));
            },
            onDidRemoveLastListener: () => {
              t?.unsubscribe(), t = void 0;
            }
          });
          return n.event;
        }, e.fromDOMEventEmitter = function (e, t, n = e => e) {
          const i = (...e) => r.fire(n(...e)),
            r = new v({
              onWillAddFirstListener: () => e.addEventListener(t, i),
              onDidRemoveLastListener: () => e.removeEventListener(t, i)
            });
          return r.event;
        }, e.toPromise = function (e, t) {
          return new Promise(i => n(e)(i, null, t));
        }, e.fromPromise = function (e) {
          const t = new v();
          return e.then(e => {
            t.fire(e);
          }, () => {
            t.fire(void 0);
          }).finally(() => {
            t.dispose();
          }), t.event;
        }, e.forward = function (e, t) {
          return e(e => t.fire(e));
        }, e.runAndSubscribe = function (e, t, n) {
          return t(n), e(e => t(e));
        };
        class h {
          constructor(e, n) {
            this._observable = e, this._counter = 0, this._hasChanged = !1;
            const i = {
              onWillAddFirstListener: () => {
                e.addObserver(this), this._observable.reportChanges();
              },
              onDidRemoveLastListener: () => {
                e.removeObserver(this);
              }
            };
            n || t(), this.emitter = new v(i), n && n.add(this.emitter);
          }
          beginUpdate(e) {
            this._counter++;
          }
          handlePossibleChange(e) {}
          handleChange(e, t) {
            this._hasChanged = !0;
          }
          endUpdate(e) {
            this._counter--, 0 === this._counter && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
          }
        }
        e.fromObservable = function (e, t) {
          return new h(e, t).emitter.event;
        }, e.fromObservableLight = function (e) {
          return (t, n, i) => {
            let r = 0,
              s = !1;
            const a = {
              beginUpdate() {
                r++;
              },
              endUpdate() {
                r--, 0 === r && (e.reportChanges(), s && (s = !1, t.call(n)));
              },
              handlePossibleChange() {},
              handleChange() {
                s = !0;
              }
            };
            e.addObserver(a), e.reportChanges();
            const u = {
              dispose() {
                e.removeObserver(a);
              }
            };
            return i instanceof o.DisposableStore ? i.add(u) : Array.isArray(i) && i.push(u), u;
          };
        };
      }(l || (t.Event = l = {}));
      class h {
        static {
          this.all = new Set();
        }
        static {
          this._idPool = 0;
        }
        constructor(e) {
          this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${e}_${h._idPool++}`, h.all.add(this);
        }
        start(e) {
          this._stopWatch = new u.StopWatch(), this.listenerCount = e;
        }
        stop() {
          if (this._stopWatch) {
            const e = this._stopWatch.elapsed();
            this.durations.push(e), this.elapsedOverall += e, this.invocationCount += 1, this._stopWatch = void 0;
          }
        }
      }
      let c = -1;
      let f = 1;
      function d() {
        return (f++).toString(16).padStart(3, "0");
      }
      class g {
        constructor(e, t, n = d()) {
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
            this._warnCountdown = .5 * n;
            const [e, i] = this.getMostFrequentStack(),
              r = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${i}):`;
            console.warn(r), console.warn(e), console.warn(JSON.parse(JSON.stringify(Array.from(this._stacks))));
            const s = i / t > .3 ? "dominated" : "popular",
              a = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
              u = new p(s, r, e, t, a);
            this._errorHandler(u), (0, o.reportLifecycleMisuse)(u, "emitter_listener_leak");
          }
          return () => {
            const e = this._stacks.get(i) || 0;
            e <= 1 ? this._stacks.delete(i) : this._stacks.set(i, e - 1);
          };
        }
        getMostFrequentStack() {
          if (!this._stacks) return;
          let e,
            t = 0;
          for (const [n, i] of this._stacks) (!e || t < i) && (e = [n, i], t = i);
          return e;
        }
      }
      class m {
        static create() {
          const e = new Error();
          return new m(e.stack ?? "");
        }
        constructor(e) {
          this.value = e;
        }
        print() {
          console.warn(this.value.split("\n").slice(2).join("\n"));
        }
      }
      class p extends Error {
        constructor(e, t, n, i, r) {
          super(r ? `[${r}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = i, this.details = t, this.stack = n;
        }
      }
      class b extends p {
        constructor(e, t, n, i, r) {
          super(e, t, n, i, r), this.name = "ListenerRefusalError";
        }
      }
      class L {
        constructor(e) {
          this.value = e;
        }
      }
      const _ = (e, t) => {
        if (e instanceof L) t(e);else for (let n = 0; n < e.length; n++) {
          const i = e[n];
          i && t(i);
        }
      };
      class v {
        constructor(e) {
          this._size = 0, this._options = e, (c > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? c, this._leakWarningName = this._options?.leakWarningName ?? d(), this._leakWarningErrorHandler = this._options?.onListenerError ?? r.onUnexpectedError), this._perfMon = this._options?._profName ? new h(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
        }
        _getLeakageMonitor() {
          if (void 0 !== this._leakWarningThreshold && void 0 !== this._leakWarningName && void 0 !== this._leakWarningErrorHandler) return this._leakageMon ??= new g(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
        }
        dispose() {
          this._disposed || (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners && (_(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0), this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose());
        }
        get event() {
          return this._event ??= (e, t, n) => {
            if (void 0 !== this._leakWarningThreshold && this._size > this._leakWarningThreshold ** 2) {
              const e = this._getLeakageMonitor();
              if (e) {
                const t = `[${e.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${e.threshold})`;
                console.warn(t);
                const n = e.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
                  i = n[1] / this._size > .3 ? "dominated" : "popular",
                  s = new b(i, `${t}. HINT: Stack shows most frequent listener (${n[1]}-times)`, n[0], this._size, this._options?.leakWarningName);
                return (this._options?.onListenerError || r.onUnexpectedError)(s), (0, o.reportLifecycleMisuse)(s, "emitter_listener_refusal"), o.Disposable.None;
              }
            }
            if (this._disposed) {
              const e = new Error("Trying to listen to an Emitter that has already been disposed of.");
              return (0, o.reportLifecycleMisuse)(e, "emitter_use_after_dispose"), o.Disposable.None;
            }
            t && (e = e.bind(t));
            const i = new L(e);
            let s;
            if (void 0 !== this._leakWarningThreshold && this._size >= Math.ceil(.2 * this._leakWarningThreshold)) {
              const e = this._getLeakageMonitor();
              e && (i.stack = m.create(), s = e.check(i.stack, this._size + 1));
            }
            this._listeners ? this._listeners instanceof L ? (this._deliveryQueue ??= new E(), this._listeners = [this._listeners, i]) : this._listeners.push(i) : (this._options?.onWillAddFirstListener?.(this), this._listeners = i, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
            const a = (0, o.toDisposable)(() => {
              s?.(), this._removeListener(i);
            });
            return n instanceof o.DisposableStore ? n.add(a) : Array.isArray(n) && n.push(a), a;
          }, this._event;
        }
        _removeListener(e) {
          if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
          if (1 === this._size) return this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), void (this._size = 0);
          const t = this._listeners,
            n = t.indexOf(e);
          if (-1 === n) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
          this._size--, t[n] = void 0;
          const i = this._deliveryQueue.current === this;
          if (2 * this._size <= t.length) {
            let e = 0;
            for (let n = 0; n < t.length; n++) t[n] ? t[e++] = t[n] : i && e < this._deliveryQueue.end && (this._deliveryQueue.end--, e < this._deliveryQueue.i && this._deliveryQueue.i--);
            t.length = e;
          }
        }
        _deliver(e, t) {
          if (!e) return;
          const n = this._options?.onListenerError || r.onUnexpectedError;
          if (n) try {
            e.value(t);
          } catch (e) {
            n(e);
          } else e.value(t);
        }
        _deliverQueue(e) {
          const t = e.current._listeners;
          for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
          e.reset();
        }
        fire(e) {
          if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) {
            if (this._listeners instanceof L) this._deliver(this._listeners, e);else {
              const t = this._deliveryQueue;
              t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
            }
          } else ;
          this._perfMon?.stop();
        }
        hasListeners() {
          return this._size > 0;
        }
      }
      t.Emitter = v;
      class E {
        constructor() {
          this.i = -1, this.end = 0;
        }
        enqueue(e, t, n) {
          this.i = 0, this.end = n, this.current = e, this.value = t;
        }
        reset() {
          this.i = this.end, this.current = void 0, this.value = void 0;
        }
      }
      class w extends v {
        get isPaused() {
          return 0 !== this._isPaused;
        }
        constructor(e) {
          super(e), this._isPaused = 0, this._eventQueue = new a.LinkedList(), this._mergeFn = e?.merge;
        }
        pause() {
          this._isPaused++;
        }
        resume() {
          if (0 !== this._isPaused && 0 == --this._isPaused) if (this._mergeFn) {
            if (this._eventQueue.size > 0) {
              const e = Array.from(this._eventQueue);
              this._eventQueue.clear(), super.fire(this._mergeFn(e));
            }
          } else for (; !this._isPaused && 0 !== this._eventQueue.size;) super.fire(this._eventQueue.shift());
        }
        fire(e) {
          this._size && (0 !== this._isPaused ? this._eventQueue.push(e) : super.fire(e));
        }
      }
      class N {
        constructor(e) {
          this.event = e, this._listener = new o.MutableDisposable();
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
      }
      class R {
        constructor() {
          this.hasListeners = !1, this.sources = [], this.emitter = new v({
            onWillAddFirstListener: () => this.onFirstListenerAdd(),
            onDidRemoveLastListener: () => this.onLastListenerRemove()
          });
        }
        get event() {
          return this.emitter.event;
        }
        add(e) {
          const t = new N(e);
          this.sources.push(t), this.hasListeners && t.hook(this.emitter.fire, this.emitter);
          return (0, o.toDisposable)((0, s.createSingleCallFunction)(() => {
            t.disposeListener();
            const e = this.sources.indexOf(t);
            -1 !== e && this.sources.splice(e, 1);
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
      }
      class C {
        constructor(e) {
          this.value = e, this.onDidChange = l.None;
        }
      }
    },
    953(e, t) {
      t.createSingleCallFunction = function (e, t) {
        const n = this;
        let i,
          r = !1;
        return function () {
          if (r) return i;
          if (r = !0, t) try {
            i = e.apply(n, arguments);
          } finally {
            t();
          } else i = e.apply(n, arguments);
          return i;
        };
      };
    },
    708(e, t, n) {
      var i,
        r = this && this.__createBinding || (Object.create ? function (e, t, n, i) {
          void 0 === i && (i = n);
          var r = Object.getOwnPropertyDescriptor(t, n);
          r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          }), Object.defineProperty(e, i, r);
        } : function (e, t, n, i) {
          void 0 === i && (i = n), e[i] = t[n];
        }),
        s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
          Object.defineProperty(e, "default", {
            enumerable: !0,
            value: t
          });
        } : function (e, t) {
          e.default = t;
        }),
        o = this && this.__importStar || (i = function (e) {
          return i = Object.getOwnPropertyNames || function (e) {
            var t = [];
            for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[t.length] = n);
            return t;
          }, i(e);
        }, function (e) {
          if (e && e.__esModule) return e;
          var t = {};
          if (null != e) for (var n = i(e), o = 0; o < n.length; o++) "default" !== n[o] && r(t, e, n[o]);
          return s(t, e), t;
        });
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.StringSHA1 = t.hashAsync = void 0, t.hash = function (e) {
        return l(e, 0);
      }, t.doHash = l, t.numberHash = h, t.stringHash = c, t.sha1Hex = async function (e) {
        if (globalThis?.crypto?.subtle) {
          const t = a.VSBuffer.fromString(e, {
            dontUseNodeBuffer: !0
          }).buffer;
          return d(await globalThis.crypto.subtle.digest({
            name: "sha-1"
          }, t));
        }
        {
          const t = new g();
          return t.update(e), t.digest();
        }
      }, t.getSha256Hash = async function (e) {
        const t = new TextEncoder().encode(e),
          n = await crypto.subtle.digest("SHA-256", t);
        return d(n);
      };
      const a = n(270),
        u = o(n(452));
      function l(e, t) {
        switch (typeof e) {
          case "object":
            return null === e ? h(349, t) : Array.isArray(e) ? (n = e, i = h(104579, i = t), n.reduce((e, t) => l(t, e), i)) : function (e, t) {
              return t = h(181387, t), Object.keys(e).sort().reduce((t, n) => (t = c(n, t), l(e[n], t)), t);
            }(e, t);
          case "string":
            return c(e, t);
          case "boolean":
            return function (e, t) {
              return h(e ? 433 : 863, t);
            }(e, t);
          case "number":
            return h(e, t);
          case "undefined":
            return h(937, t);
          default:
            return h(617, t);
        }
        var n, i;
      }
      function h(e, t) {
        return (t << 5) - t + e | 0;
      }
      function c(e, t) {
        t = h(149417, t);
        for (let n = 0, i = e.length; n < i; n++) t = h(e.charCodeAt(n), t);
        return t;
      }
      function f(e, t, n = 32) {
        const i = n - t;
        return (e << t | (~((1 << i) - 1) & e) >>> i) >>> 0;
      }
      function d(e, t = 32) {
        return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(e => e.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
      }
      t.hashAsync = e => {
        if ("string" == typeof e && e.length < 250) {
          const t = new g();
          return t.update(e), Promise.resolve(t.digest());
        }
        let t;
        return t = "string" == typeof e ? new TextEncoder().encode(e) : e instanceof a.VSBuffer ? e.buffer : e, crypto.subtle.digest("sha-1", t).then(d);
      };
      class g {
        static {
          this._bigBlock32 = new DataView(new ArrayBuffer(320));
        }
        constructor() {
          this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
        }
        update(e) {
          const t = e.length;
          if (0 === t) return;
          const n = this._buff;
          let i,
            r,
            s = this._buffLen,
            o = this._leftoverHighSurrogate;
          for (0 !== o ? (i = o, r = -1, o = 0) : (i = e.charCodeAt(0), r = 0);;) {
            let a = i;
            if (u.isHighSurrogate(i)) {
              if (!(r + 1 < t)) {
                o = i;
                break;
              }
              {
                const t = e.charCodeAt(r + 1);
                u.isLowSurrogate(t) ? (r++, a = u.computeCodePoint(i, t)) : a = 65533;
              }
            } else u.isLowSurrogate(i) && (a = 65533);
            if (s = this._push(n, s, a), r++, !(r < t)) break;
            i = e.charCodeAt(r);
          }
          this._buffLen = s, this._leftoverHighSurrogate = o;
        }
        _push(e, t, n) {
          return n < 128 ? e[t++] = n : n < 2048 ? (e[t++] = 192 | (1984 & n) >>> 6, e[t++] = 128 | (63 & n) >>> 0) : n < 65536 ? (e[t++] = 224 | (61440 & n) >>> 12, e[t++] = 128 | (4032 & n) >>> 6, e[t++] = 128 | (63 & n) >>> 0) : (e[t++] = 240 | (1835008 & n) >>> 18, e[t++] = 128 | (258048 & n) >>> 12, e[t++] = 128 | (4032 & n) >>> 6, e[t++] = 128 | (63 & n) >>> 0), t >= 64 && (this._step(), t -= 64, this._totalLen += 64, e[0] = e[64], e[1] = e[65], e[2] = e[66]), t;
        }
        digest() {
          return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), d(this._h0) + d(this._h1) + d(this._h2) + d(this._h3) + d(this._h4);
        }
        _wrapUp() {
          this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
          const e = 8 * this._totalLen;
          this._buffDV.setUint32(56, Math.floor(e / 4294967296), !1), this._buffDV.setUint32(60, e % 4294967296, !1), this._step();
        }
        _step() {
          const e = g._bigBlock32,
            t = this._buffDV;
          for (let n = 0; n < 64; n += 4) e.setUint32(n, t.getUint32(n, !1), !1);
          for (let t = 64; t < 320; t += 4) e.setUint32(t, f(e.getUint32(t - 12, !1) ^ e.getUint32(t - 32, !1) ^ e.getUint32(t - 56, !1) ^ e.getUint32(t - 64, !1), 1), !1);
          let n,
            i,
            r,
            s = this._h0,
            o = this._h1,
            a = this._h2,
            u = this._h3,
            l = this._h4;
          for (let t = 0; t < 80; t++) t < 20 ? (n = o & a | ~o & u, i = 1518500249) : t < 40 ? (n = o ^ a ^ u, i = 1859775393) : t < 60 ? (n = o & a | o & u | a & u, i = 2400959708) : (n = o ^ a ^ u, i = 3395469782), r = f(s, 5) + n + l + i + e.getUint32(4 * t, !1) & 4294967295, l = u, u = a, a = f(o, 30), o = s, s = r;
          this._h0 = this._h0 + s & 4294967295, this._h1 = this._h1 + o & 4294967295, this._h2 = this._h2 + a & 4294967295, this._h3 = this._h3 + u & 4294967295, this._h4 = this._h4 + l & 4294967295;
        }
      }
      t.StringSHA1 = g;
    },
    346(e, t, n) {
      t.Iterable = void 0;
      const i = n(207);
      var r;
      !function (e) {
        function t(e) {
          return e && "object" == typeof e && "function" == typeof e[Symbol.iterator];
        }
        e.is = t;
        const n = Object.freeze([]);
        function* r(e) {
          yield e;
        }
        e.empty = function () {
          return n;
        }, e.single = r, e.wrap = function (e) {
          return t(e) ? e : r(e);
        }, e.from = function (e) {
          return e || n;
        }, e.reverse = function* (e) {
          for (let t = e.length - 1; t >= 0; t--) yield e[t];
        }, e.isEmpty = function (e) {
          return !e || !0 === e[Symbol.iterator]().next().done;
        }, e.first = function (e) {
          return e[Symbol.iterator]().next().value;
        }, e.some = function (e, t) {
          let n = 0;
          for (const i of e) if (t(i, n++)) return !0;
          return !1;
        }, e.find = function (e, t) {
          for (const n of e) if (t(n)) return n;
        }, e.filter = function* (e, t) {
          for (const n of e) t(n) && (yield n);
        }, e.map = function* (e, t) {
          let n = 0;
          for (const i of e) yield t(i, n++);
        }, e.flatMap = function* (e, t) {
          let n = 0;
          for (const i of e) yield* t(i, n++);
        }, e.concat = function* (...e) {
          for (const t of e) (0, i.isIterable)(t) ? yield* t : yield t;
        }, e.reduce = function (e, t, n) {
          let i = n;
          for (const n of e) i = t(i, n);
          return i;
        }, e.length = function (e) {
          let t = 0;
          for (const n of e) t++;
          return t;
        }, e.slice = function* (e, t, n = e.length) {
          for (t < -e.length && (t = 0), t < 0 && (t += e.length), n < 0 ? n += e.length : n > e.length && (n = e.length); t < n; t++) yield e[t];
        }, e.consume = function (t, n = Number.POSITIVE_INFINITY) {
          const i = [];
          if (0 === n) return [i, t];
          const r = t[Symbol.iterator]();
          for (let t = 0; t < n; t++) {
            const t = r.next();
            if (t.done) return [i, e.empty()];
            i.push(t.value);
          }
          return [i, {
            [Symbol.iterator]: () => r
          }];
        }, e.asyncToArray = async function (e) {
          const t = [];
          for await (const n of e) t.push(n);
          return Promise.resolve(t);
        };
      }(r || (t.Iterable = r = {}));
    },
    642(e, t) {
      t.Lazy = void 0;
      t.Lazy = class {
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
    }