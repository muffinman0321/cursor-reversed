1078(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.createNotification = a.nextNotification = a.errorNotification = a.COMPLETE_NOTIFICATION = a.isObservable = a.isArrayLike = a.isPromise = a.readableStreamLikeToAsyncGenerator = a.isFunction = a.getObservableInputType = a.ObservableInputType = a.subscribeToArray = a.fromPromise = a.fromArrayLike = a.from = a.reportUnhandledError = a.Observable = a.operate = a.config = a.Subscriber = a.Subscription = a.UnsubscriptionError = void 0;
      class n extends Error {
        errors;
        constructor(e) {
          super(e ? `${e.length} errors occurred during unsubscription:\n${e.map((e, a) => `${a + 1}) ${e.toString()}`).join("\n  ")}` : ""), this.errors = e, this.name = "UnsubscriptionError";
        }
      }
      a.UnsubscriptionError = n;
      class s {
        initialTeardown;
        static EMPTY = (() => {
          const e = new s();
          return e.closed = !0, e;
        })();
        closed = !1;
        _finalizers = null;
        constructor(e) {
          this.initialTeardown = e;
        }
        unsubscribe() {
          let e;
          if (!this.closed) {
            this.closed = !0;
            const {
              initialTeardown: a
            } = this;
            if (y(a)) try {
              a();
            } catch (a) {
              e = a instanceof n ? a.errors : [a];
            }
            const {
              _finalizers: s
            } = this;
            if (s) {
              this._finalizers = null;
              for (const a of s) try {
                o(a);
              } catch (a) {
                e = e ?? [], a instanceof n ? e.push(...a.errors) : e.push(a);
              }
            }
            if (e) throw new n(e);
          }
        }
        add(e) {
          e && e !== this && (this.closed ? o(e) : (e && "add" in e && e.add(() => {
            this.remove(e);
          }), this._finalizers ??= new Set(), this._finalizers.add(e)));
        }
        remove(e) {
          this._finalizers?.delete(e);
        }
      }
      function o(e) {
        y(e) ? e() : e.unsubscribe();
      }
      a.Subscription = s, "symbol" == typeof Symbol.dispose && (s.prototype[Symbol.dispose] = s.prototype.unsubscribe);
      class r extends s {
        isStopped = !1;
        destination;
        _nextOverride = null;
        _errorOverride = null;
        _completeOverride = null;
        _onFinalize = null;
        constructor(e, a) {
          var n, s;
          super(), this.destination = e instanceof r ? e : new l(!(n = e) || y(n) ? {
            next: n ?? void 0
          } : n), this._nextOverride = a?.next ?? null, this._errorOverride = a?.error ?? null, this._completeOverride = a?.complete ?? null, this._onFinalize = a?.finalize ?? null, this._next = this._nextOverride ? t : this._next, this._error = this._errorOverride ? i : this._error, this._complete = this._completeOverride ? m : this._complete, (s = e) && y(s.unsubscribe) && y(s.add) && e.add(this);
        }
        next(e) {
          this.isStopped ? d(f(e), this) : this._next(e);
        }
        error(e) {
          this.isStopped ? d(N(e), this) : (this.isStopped = !0, this._error(e));
        }
        complete() {
          this.isStopped ? d(a.COMPLETE_NOTIFICATION, this) : (this.isStopped = !0, this._complete());
        }
        unsubscribe() {
          this.closed || (this.isStopped = !0, super.unsubscribe(), this._onFinalize?.());
        }
        _next(e) {
          this.destination.next(e);
        }
        _error(e) {
          try {
            this.destination.error(e);
          } finally {
            this.unsubscribe();
          }
        }
        _complete() {
          try {
            this.destination.complete();
          } finally {
            this.unsubscribe();
          }
        }
      }
      function t(e) {
        try {
          this._nextOverride(e);
        } catch (e) {
          this.destination.error(e);
        }
      }
      function i(e) {
        try {
          this._errorOverride(e);
        } catch (e) {
          this.destination.error(e);
        } finally {
          this.unsubscribe();
        }
      }
      function m() {
        try {
          this._completeOverride();
        } catch (e) {
          this.destination.error(e);
        } finally {
          this.unsubscribe();
        }
      }
      a.Subscriber = r, a.config = {
        onUnhandledError: null,
        onStoppedNotification: null
      };
      class l {
        partialObserver;
        constructor(e) {
          this.partialObserver = e;
        }
        next(e) {
          const {
            partialObserver: a
          } = this;
          if (a.next) try {
            a.next(e);
          } catch (e) {
            p(e);
          }
        }
        error(e) {
          const {
            partialObserver: a
          } = this;
          if (a.error) try {
            a.error(e);
          } catch (e) {
            p(e);
          } else p(e);
        }
        complete() {
          const {
            partialObserver: e
          } = this;
          if (e.complete) try {
            e.complete();
          } catch (e) {
            p(e);
          }
        }
      }
      function d(e, n) {
        const {
          onStoppedNotification: s
        } = a.config;
        s && setTimeout(() => s(e, n));
      }
      a.operate = function ({
        destination: e,
        ...a
      }) {
        return new r(e, a);
      };
      class c {
        constructor(e) {
          e && (this._subscribe = e);
        }
        subscribe(e) {
          const a = e instanceof r ? e : new r(e);
          return a.add(this._trySubscribe(a)), a;
        }
        _trySubscribe(e) {
          try {
            return this._subscribe(e);
          } catch (a) {
            e.error(a);
          }
        }
        forEach(e) {
          return new Promise((a, n) => {
            const s = new r({
              next: a => {
                try {
                  e(a);
                } catch (e) {
                  n(e), s.unsubscribe();
                }
              },
              error: n,
              complete: a
            });
            this.subscribe(s);
          });
        }
        _subscribe(e) {}
        [Symbol.observable ?? "@@observable"]() {
          return this;
        }
        pipe(...e) {
          return e.reduce(T, this);
        }
        [Symbol.asyncIterator]() {
          let e,
            a,
            n = !1,
            s = !1;
          const o = [],
            r = [],
            t = e => {
              for (n = !0, a = e; r.length;) {
                const [a, n] = r.shift();
                n(e);
              }
            },
            i = () => {
              for (s = !0; r.length;) {
                const [e] = r.shift();
                e({
                  value: void 0,
                  done: !0
                });
              }
            };
          return {
            next: () => (e || (e = this.subscribe({
              next: e => {
                if (r.length) {
                  const [a] = r.shift();
                  a({
                    value: e,
                    done: !1
                  });
                } else o.push(e);
              },
              error: t,
              complete: i
            })), o.length ? Promise.resolve({
              value: o.shift(),
              done: !1
            }) : s ? Promise.resolve({
              value: void 0,
              done: !0
            }) : n ? Promise.reject(a) : new Promise((e, a) => {
              r.push([e, a]);
            })),
            throw: a => (e?.unsubscribe(), t(a), Promise.reject(a)),
            return: () => (e?.unsubscribe(), i(), Promise.resolve({
              value: void 0,
              done: !0
            })),
            [Symbol.asyncIterator]() {
              return this;
            }
          };
        }
      }
      function T(e, a) {
        return a(e);
      }
      function p(e) {
        setTimeout(() => {
          const {
            onUnhandledError: n
          } = a.config;
          if (!n) throw e;
          n(e);
        });
      }
      function _(e) {
        return new c(a => {
          g(e, a);
        });
      }
      function k(e) {
        return new c(a => {
          e.then(e => {
            a.closed || (a.next(e), a.complete());
          }, e => a.error(e)).then(null, p);
        });
      }
      function u(e) {
        return new c(a => {
          (async function (e, a) {
            for await (const n of e) if (a.next(n), a.closed) return;
            a.complete();
          })(e, a).catch(e => a.error(e));
        });
      }
      function g(e, a) {
        const n = e.length;
        for (let s = 0; s < n; s++) {
          if (a.closed) return;
          a.next(e[s]);
        }
        a.complete();
      }
      var E;
      function v(e) {
        if (e instanceof c) return E.Own;
        if (function (e) {
          return y(e[Symbol.observable ?? "@@observable"]);
        }(e)) return E.InteropObservable;
        if (I(e)) return E.ArrayLike;
        if (R(e)) return E.Promise;
        if (a = e, Symbol.asyncIterator && y(a?.[Symbol.asyncIterator])) return E.AsyncIterable;
        var a;
        if (function (e) {
          return y(e?.[Symbol.iterator]);
        }(e)) return E.Iterable;
        if (function (e) {
          return y(e?.getReader);
        }(e)) return E.ReadableStreamLike;
        throw new TypeError(`You provided ${null !== e && "object" == typeof e ? "an invalid object" : `'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
      }
      function y(e) {
        return "function" == typeof e;
      }
      async function* S(e) {
        const a = e.getReader();
        try {
          for (;;) {
            const {
              value: e,
              done: n
            } = await a.read();
            if (n) return;
            yield e;
          }
        } finally {
          a.releaseLock();
        }
      }
      function R(e) {
        return y(e?.then);
      }
      function I(e) {
        return e && "number" == typeof e.length && !y(e);
      }
      function N(e) {
        return O("E", void 0, e);
      }
      function f(e) {
        return O("N", e, void 0);
      }
      function O(e, a, n) {
        return {
          kind: e,
          value: a,
          error: n
        };
      }
      a.Observable = c, a.reportUnhandledError = p, a.from = function (e) {
        switch (v(e)) {
          case E.Own:
            return e;
          case E.InteropObservable:
            return n = e, new c(e => {
              const a = n[Symbol.observable ?? "@@observable"]();
              if (y(a.subscribe)) return a.subscribe(e);
              throw new TypeError("Provided object does not correctly implement Symbol.observable");
            });
          case E.ArrayLike:
            return _(e);
          case E.Promise:
            return k(e);
          case E.AsyncIterable:
            return u(e);
          case E.Iterable:
            return a = e, new c(e => {
              for (const n of a) if (e.next(n), e.closed) return;
              e.complete();
            });
          case E.ReadableStreamLike:
            return u(S(e));
        }
        var a, n;
      }, a.fromArrayLike = _, a.fromPromise = k, a.subscribeToArray = g, function (e) {
        e[e.Own = 0] = "Own", e[e.InteropObservable = 1] = "InteropObservable", e[e.ArrayLike = 2] = "ArrayLike", e[e.Promise = 3] = "Promise", e[e.AsyncIterable = 4] = "AsyncIterable", e[e.Iterable = 5] = "Iterable", e[e.ReadableStreamLike = 6] = "ReadableStreamLike";
      }(E = a.ObservableInputType || (a.ObservableInputType = {})), a.getObservableInputType = v, a.isFunction = y, a.readableStreamLikeToAsyncGenerator = S, a.isPromise = R, a.isArrayLike = I, a.isObservable = function (e) {
        return !!e && (e instanceof c || y(e.lift) && y(e.subscribe));
      }, a.COMPLETE_NOTIFICATION = O("C", void 0, void 0), a.errorNotification = N, a.nextNotification = f, a.createNotification = O;
    },
    9482(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.ReplaySubject = void 0;
      const s = n(3043),
        o = n(6256);
      class r extends s.Subject {
        _bufferSize;
        _windowTime;
        _timestampProvider;
        _buffer = [];
        _infiniteTimeWindow = !0;
        constructor(e = 1 / 0, a = 1 / 0, n = o.dateTimestampProvider) {
          super(), this._bufferSize = e, this._windowTime = a, this._timestampProvider = n, this._infiniteTimeWindow = a === 1 / 0, this._bufferSize = Math.max(1, e), this._windowTime = Math.max(1, a);
        }
        next(e) {
          const {
            _closed: a,
            _buffer: n,
            _infiniteTimeWindow: s,
            _timestampProvider: o,
            _windowTime: r
          } = this;
          a || (n.push(e), !s && n.push(o.now() + r)), this._trimBuffer(), super.next(e);
        }
        _subscribe(e) {
          this._trimBuffer();
          const a = this._innerSubscribe(e),
            {
              _infiniteTimeWindow: n,
              _buffer: s
            } = this,
            o = s.slice();
          for (let a = 0; a < o.length && !e.closed; a += n ? 1 : 2) e.next(o[a]);
          return this._checkFinalizedStatuses(e), a;
        }
        _trimBuffer() {
          const {
              _bufferSize: e,
              _timestampProvider: a,
              _buffer: n,
              _infiniteTimeWindow: s
            } = this,
            o = (s ? 1 : 2) * e;
          if (e < 1 / 0 && o < n.length && n.splice(0, n.length - o), !s) {
            const e = a.now();
            let s = 0;
            for (let a = 1; a < n.length && n[a] <= e; a += 2) s = a;
            s && n.splice(0, s + 1);
          }
        }
      }
      a.ReplaySubject = r;
    },
    4458(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Scheduler = void 0;
      const s = n(6256);
      class o {
        schedulerActionCtor;
        static now = s.dateTimestampProvider.now;
        constructor(e, a = o.now) {
          this.schedulerActionCtor = e, this.now = a;
        }
        now;
        schedule(e, a = 0, n) {
          return new this.schedulerActionCtor(this, e).schedule(n, a);
        }
      }
      a.Scheduler = o;
    },
    3043(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Subject = void 0;
      const s = n(1078);
      class o extends s.Observable {
        _closed = !1;
        get closed() {
          return this._closed;
        }
        _observerCounter = 0;
        currentObservers = new Map();
        observerSnapshot;
        get observers() {
          return this.observerSnapshot ??= Array.from(this.currentObservers.values());
        }
        hasError = !1;
        thrownError = null;
        constructor() {
          super();
        }
        _clearObservers() {
          this.currentObservers.clear(), this.observerSnapshot = void 0;
        }
        next(e) {
          if (!this._closed) {
            const {
                observers: a
              } = this,
              n = a.length;
            for (let s = 0; s < n; s++) a[s].next(e);
          }
        }
        error(e) {
          if (!this._closed) {
            this.hasError = this._closed = !0, this.thrownError = e;
            const {
                observers: a
              } = this,
              n = a.length;
            for (let s = 0; s < n; s++) a[s].error(e);
            this._clearObservers();
          }
        }
        complete() {
          if (!this._closed) {
            this._closed = !0;
            const {
                observers: e
              } = this,
              a = e.length;
            for (let n = 0; n < a; n++) e[n].complete();
            this._clearObservers();
          }
        }
        unsubscribe() {
          this._closed = !0, this._clearObservers();
        }
        get observed() {
          return this.currentObservers.size > 0;
        }
        _subscribe(e) {
          return this._checkFinalizedStatuses(e), this._innerSubscribe(e);
        }
        _innerSubscribe(e) {
          if (this.hasError || this._closed) return s.Subscription.EMPTY;
          const {
              currentObservers: a
            } = this,
            n = this._observerCounter++;
          return a.set(n, e), this.observerSnapshot = void 0, e.add(() => {
            a.delete(n), this.observerSnapshot = void 0;
          }), e;
        }
        _checkFinalizedStatuses(e) {
          const {
            hasError: a,
            thrownError: n,
            _closed: s
          } = this;
          a ? e.error(n) : s && e.complete();
        }
        asObservable() {
          return new s.Observable(e => this.subscribe(e));
        }
      }
      a.Subject = o;
    },
    852(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.firstValueFrom = void 0;
      const s = n(1078),
        o = n(231);
      a.firstValueFrom = function (e, a) {
        const n = "object" == typeof a;
        return new Promise((r, t) => {
          const i = new s.Subscriber({
            next: e => {
              r(e), i.unsubscribe();
            },
            error: t,
            complete: () => {
              n ? r(a.defaultValue) : t(new o.EmptyError());
            }
          });
          e.subscribe(i);
        });
      };
    },
    3678(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.lastValueFrom = void 0;
      const s = n(231);
      a.lastValueFrom = function (e, a) {
        const n = "object" == typeof a;
        return new Promise((o, r) => {
          let t,
            i = !1;
          e.subscribe({
            next: e => {
              t = e, i = !0;
            },
            error: r,
            complete: () => {
              i ? o(t) : n ? o(a.defaultValue) : r(new s.EmptyError());
            }
          });
        });
      };
    },
    665(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.bindCallback = void 0;
      const s = n(1343);
      a.bindCallback = function (e, a, n) {
        return (0, s.bindCallbackInternals)(!1, e, a, n);
      };
    },
    1343(e, a, n) {
      a.bindCallbackInternals = void 0;
      const s = n(2901),
        o = n(1078),
        r = n(5683),
        t = n(6895),
        i = n(9880);
      a.bindCallbackInternals = function e(a, n, m, l) {
        if (m) {
          if (!(0, s.isScheduler)(m)) return function (...s) {
            return (0, r.mapOneOrManyArgs)(m)(e(a, n, l).apply(this, s));
          };
          l = m;
        }
        return l ? function (...s) {
          return (0, i.scheduled)(e(a, n).apply(this, s), l);
        } : function (...e) {
          const s = new t.AsyncSubject();
          let r = !0;
          return new o.Observable(o => {
            const t = s.subscribe(o);
            if (r) {
              r = !1;
              let o = !1,
                t = !1;
              n.apply(this, [...e, (...e) => {
                if (a) {
                  const a = e.shift();
                  if (null != a) return void s.error(a);
                }
                s.next(1 < e.length ? e : e[0]), t = !0, o && s.complete();
              }]), t && s.complete(), o = !0;
            }
            return t;
          });
        };
      };
    },
    8209(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.bindNodeCallback = void 0;
      const s = n(1343);
      a.bindNodeCallback = function (e, a, n) {
        return (0, s.bindCallbackInternals)(!0, e, a, n);
      };
    },
    1503(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.combineLatestInit = a.combineLatest = void 0;
      const s = n(1078),
        o = n(6800),
        r = n(4896),
        t = n(845),
        i = n(744);
      function m(e, a = r.identity) {
        return n => {
          const {
              length: o
            } = e,
            r = new Array(o);
          let t = o,
            i = o;
          for (let m = 0; m < o; m++) {
            const o = (0, s.from)(e[m]);
            let l = !1;
            o.subscribe((0, s.operate)({
              destination: n,
              next: e => {
                r[m] = e, l || (l = !0, i--), i || n.next(a(Array.from(r)));
              },
              complete: () => {
                --t || n.complete();
              }
            }));
          }
        };
      }
      a.combineLatest = function (e, a) {
        const n = (0, o.arrayOrObject)(e);
        if (!n) throw new TypeError("sources must be an array or object");
        const {
          args: l,
          keys: d
        } = n;
        return 0 === l.length ? i.EMPTY : new s.Observable(m(l, d ? e => (0, t.createObject)(d, e) : a ? e => a(...e) : r.identity));
      }, a.combineLatestInit = m;
    },
    6409(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.concat = void 0;
      const s = n(1078),
        o = n(3006),
        r = n(5619),
        t = n(9880);
      a.concat = function (...e) {
        const a = (0, r.popScheduler)(e);
        return (0, o.concatAll)()(a ? (0, t.scheduled)(e, a) : (0, s.from)(e));
      };
    },
    6123(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.connectable = void 0;
      const s = n(3043),
        o = n(1078),
        r = n(3737),
        t = {
          connector: () => new s.Subject(),
          resetOnDisconnect: !0
        };
      a.connectable = function (e, a = t) {
        let n = null;
        const {
          connector: s,
          resetOnDisconnect: i = !0
        } = a;
        let m = s();
        const l = new o.Observable(e => m.subscribe(e));
        return l.connect = () => (n && !n.closed || (n = (0, r.defer)(() => e).subscribe(m), i && n.add(() => m = s())), n), l;
      };
    },
    3737(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.defer = void 0;
      const s = n(1078);
      a.defer = function (e) {
        return new s.Observable(a => {
          (0, s.from)(e()).subscribe(a);
        });
      };
    },
    6454(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.animationFrames = void 0;
      const s = n(1078),
        o = n(9034),
        r = n(8019);
      function t(e) {
        return new s.Observable(a => {
          const n = e || o.performanceTimestampProvider,
            s = n.now();
          let t = 0;
          const i = () => {
            a.closed || (t = r.animationFrameProvider.requestAnimationFrame(o => {
              t = 0;
              const r = n.now();
              a.next({
                timestamp: e ? r : o,
                elapsed: r - s
              }), i();
            }));
          };
          return i(), () => {
            t && r.animationFrameProvider.cancelAnimationFrame(t);
          };
        });
      }
      a.animationFrames = function (e) {
        return e ? t(e) : i;
      };
      const i = t();
    },
    744(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.EMPTY = void 0;
      const s = n(1078);
      a.EMPTY = new s.Observable(e => e.complete());
    },
    5665(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.forkJoin = void 0;
      const s = n(1078),
        o = n(6800),
        r = n(5619),
        t = n(5683),
        i = n(845),
        m = n(231);
      a.forkJoin = function (...e) {
        const a = (0, r.popResultSelector)(e),
          {
            args: n,
            keys: l
          } = (0, o.argsArgArrayOrObject)(e),
          d = new s.Observable(e => {
            const {
              length: a
            } = n;
            if (!a) return void e.complete();
            const o = new Array(a);
            let r = a,
              t = a;
            for (let d = 0; d < a; d++) {
              let a = !1;
              (0, s.from)(n[d]).subscribe((0, s.operate)({
                destination: e,
                next: e => {
                  a || (a = !0, t--), o[d] = e;
                },
                complete: () => r--,
                finalize: () => {
                  r && a || (0 === t ? (e.next(l ? (0, i.createObject)(l, o) : o), e.complete()) : e.error(new m.EmptyError()));
                }
              }));
            }
          });
        return a ? (0, t.mapOneOrManyArgs)(a)(d) : d;
      };
    },
    4537(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.fromEvent = void 0;
      const s = n(1078),
        o = n(5683),
        r = ["addListener", "removeListener"],
        t = ["addEventListener", "removeEventListener"],
        i = ["on", "off"];
      function m(e, a, n, s, o) {
        const [m, T] = c(p = n) ? t : l(p) ? r : d(p) ? i : [];
        var p;
        if (!m || !T) throw new TypeError("Invalid event target");
        n[m](s, e, o), a.add(() => n[T](s, e, o));
      }
      function l(e) {
        return (0, s.isFunction)(e.addListener) && (0, s.isFunction)(e.removeListener);
      }
      function d(e) {
        return (0, s.isFunction)(e.on) && (0, s.isFunction)(e.off);
      }
      function c(e) {
        return (0, s.isFunction)(e.addEventListener) && (0, s.isFunction)(e.removeEventListener);
      }
      a.fromEvent = function e(a, n, r, t) {
        if ((0, s.isFunction)(r) && (t = r, r = void 0), t) return (0, o.mapOneOrManyArgs)(t)(e(a, n, r));
        const i = l(a) || d(a) || c(a);
        if (!i && !(0, s.isArrayLike)(a)) throw new TypeError("Invalid event target");
        return new s.Observable(e => {
          const s = (...a) => e.next(1 < a.length ? a : a[0]);
          if (i) m(s, e, a, n, r);else for (let o = 0; o < a.length && !e.closed; o++) {
            const t = a[o];
            m(s, e, t, n, r);
          }
        });
      };
    },
    4011(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.fromEventPattern = void 0;
      const s = n(1078),
        o = n(5683);
      a.fromEventPattern = function e(a, n, r) {
        return r ? (0, o.mapOneOrManyArgs)(r)(e(a, n)) : new s.Observable(e => {
          const o = (...a) => e.next(1 === a.length ? a[0] : a),
            r = a(o);
          return (0, s.isFunction)(n) ? () => n(o, r) : void 0;
        });
      };
    },
    6824(e, a, n) {
      a.fromSubscribable = void 0;
      const s = n(1078);
      a.fromSubscribable = function (e) {
        return new s.Observable(a => e.subscribe(a));
      };
    },
    6410(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.generate = void 0;
      const s = n(4896),
        o = n(2901),
        r = n(3737),
        t = n(7096);
      a.generate = function (e, a, n, i, m) {
        let l, d;
        function* c() {
          for (let e = d; !a || a(e); e = n(e)) yield l(e);
        }
        return 1 === arguments.length ? {
          initialState: d,
          condition: a,
          iterate: n,
          resultSelector: l = s.identity,
          scheduler: m
        } = e : (d = e, !i || (0, o.isScheduler)(i) ? (l = s.identity, m = i) : l = i), (0, r.defer)(m ? () => (0, t.scheduleIterable)(c(), m) : c);
      };
    },
    6113(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.iif = void 0;
      const s = n(3737);
      a.iif = function (e, a, n) {
        return (0, s.defer)(() => e() ? a : n);
      };
    },
    4952(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.interval = void 0;
      const s = n(2665),
        o = n(444);
      a.interval = function (e = 0, a = s.asyncScheduler) {
        return e < 0 && (e = 0), (0, o.timer)(e, e, a);
      };
    },
    8897(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.merge = void 0;
      const s = n(1078),
        o = n(6102),
        r = n(744),
        t = n(5619),
        i = n(9880);
      a.merge = function (...e) {
        const a = (0, t.popScheduler)(e),
          n = (0, t.popNumber)(e, 1 / 0),
          m = e;
        return m.length ? 1 === m.length ? (0, s.from)(m[0]) : (0, o.mergeAll)(n)(a ? (0, i.scheduled)(m, a) : (0, s.from)(m)) : r.EMPTY;
      };
    },
    4143(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.NEVER = void 0;
      const s = n(1078),
        o = n(4462);
      a.NEVER = new s.Observable(o.noop);
    },
    6140(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.of = void 0;
      const s = n(1078);
      a.of = function (...e) {
        return (0, s.fromArrayLike)(e);
      };
    },
    5414(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.onErrorResumeNext = void 0;
      const s = n(1078),
        o = n(9031),
        r = n(4462);
      a.onErrorResumeNext = function (...e) {
        const a = (0, o.argsOrArgArray)(e);
        return new s.Observable(e => {
          let n = 0;
          const o = () => {
            if (n < a.length) {
              let t;
              try {
                t = (0, s.from)(a[n++]);
              } catch (e) {
                return void o();
              }
              const i = (0, s.operate)({
                destination: e,
                error: r.noop,
                complete: r.noop
              });
              t.subscribe(i), i.add(o);
            } else e.complete();
          };
          o();
        });
      };
    },
    7299(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.partition = void 0;
      const s = n(7029),
        o = n(4591),
        r = n(1078);
      a.partition = function (e, a, n) {
        return [(0, o.filter)(a, n)((0, r.from)(e)), (0, o.filter)((0, s.not)(a, n))((0, r.from)(e))];
      };
    },
    240(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.raceInit = a.race = void 0;
      const s = n(1078),
        o = n(9031);
      function r(e) {
        return a => {
          let n = [];
          for (let o = 0; n && !a.closed && o < e.length; o++) n.push((0, s.from)(e[o]).subscribe((0, s.operate)({
            destination: a,
            next: e => {
              if (n) {
                for (let e = 0; e < n.length; e++) e !== o && n[e].unsubscribe();
                n = null;
              }
              a.next(e);
            }
          })));
        };
      }
      a.race = function (...e) {
        return 1 === (e = (0, o.argsOrArgArray)(e)).length ? (0, s.from)(e[0]) : new s.Observable(r(e));
      }, a.raceInit = r;
    },
    6352(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.range = void 0;
      const s = n(1078),
        o = n(744),
        r = n(5830);
      a.range = function (e, a, n) {
        if (null == a && (a = e, e = 0), a <= 0) return o.EMPTY;
        const t = a + e;
        return new s.Observable(n ? a => {
          let s = e;
          const o = () => {
            s < t ? (a.next(s++), a.closed || (0, r.executeSchedule)(a, n, o)) : a.complete();
          };
          (0, r.executeSchedule)(a, n, o);
        } : a => {
          let n = e;
          for (; n < t && !a.closed;) a.next(n++);
          a.complete();
        });
      };
    },
    9887(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.throwError = void 0;
      const s = n(1078);
      a.throwError = function (e) {
        return new s.Observable(a => {
          a.error(e());
        });
      };
    },
    444(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.timer = void 0;
      const s = n(1078),
        o = n(2665),
        r = n(2901),
        t = n(7842),
        i = n(5830);
      a.timer = function (e = 0, a, n = o.asyncScheduler) {
        let m = -1;
        return null != a && ((0, r.isScheduler)(a) ? n = a : m = a), new s.Observable(a => {
          let s = (0, t.isValidDate)(e) ? +e - n.now() : e;
          s < 0 && (s = 0);
          let o = 0;
          return (0, i.executeSchedule)(a, n, () => {
            a.next(o++), 0 <= m ? (0, i.executeSchedule)(a, n, () => {
              a.next(o++);
            }, m, !0) : a.complete();
          }, s);
        });
      };
    },
    4589(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.using = void 0;
      const s = n(1078),
        o = n(744);
      a.using = function (e, a) {
        return new s.Observable(n => {
          const r = e(),
            t = a(r);
          return (t ? (0, s.from)(t) : o.EMPTY).subscribe(n), () => {
            r && r.unsubscribe();
          };
        });
      };
    },
    9190(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.zip = void 0;
      const s = n(1078),
        o = n(9031),
        r = n(744),
        t = n(5619);
      a.zip = function (...e) {
        const a = (0, t.popResultSelector)(e),
          n = (0, o.argsOrArgArray)(e);
        return n.length ? new s.Observable(e => {
          let o = n.map(() => []),
            r = n.map(() => !1);
          e.add(() => {
            o = r = null;
          });
          for (let t = 0; !e.closed && t < n.length; t++) (0, s.from)(n[t]).subscribe((0, s.operate)({
            destination: e,
            next: n => {
              if (o[t].push(n), o.every(e => e.length)) {
                const n = o.map(e => e.shift());
                e.next(a ? a(...n) : n), o.some((e, a) => !e.length && r[a]) && e.complete();
              }
            },
            complete: () => {
              r[t] = !0, !o[t].length && e.complete();
            }
          }));
          return () => {
            o = r = null;
          };
        }) : r.EMPTY;
      };
    },
    2698(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.audit = void 0;
      const s = n(1078);
      a.audit = function (e) {
        return a => new s.Observable(n => {
          let o = !1,
            r = null,
            t = null,
            i = !1;
          const m = () => {
              if (t?.unsubscribe(), t = null, o) {
                o = !1;
                const e = r;
                r = null, n.next(e);
              }
              i && n.complete();
            },
            l = () => {
              t = null, i && n.complete();
            };
          a.subscribe((0, s.operate)({
            destination: n,
            next: a => {
              o = !0, r = a, t || (0, s.from)(e(a)).subscribe(t = (0, s.operate)({
                destination: n,
                next: m,
                complete: l
              }));
            },
            complete: () => {
              i = !0, (!o || !t || t.closed) && n.complete();
            }
          }));
        });
      };
    },
    7199(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.auditTime = void 0;
      const s = n(2665),
        o = n(2698),
        r = n(444);
      a.auditTime = function (e, a = s.asyncScheduler) {
        return (0, o.audit)(() => (0, r.timer)(e, a));
      };
    },
    8607(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.buffer = void 0;
      const s = n(1078),
        o = n(4462);
      a.buffer = function (e) {
        return a => new s.Observable(n => {
          let r = [];
          return (0, s.from)(e).subscribe((0, s.operate)({
            destination: n,
            next: () => {
              const e = r;
              r = [], n.next(e);
            },
            complete: o.noop
          })), a.subscribe((0, s.operate)({
            destination: n,
            next: e => r.push(e),
            complete: () => {
              n.next(r), n.complete();
            }
          })), () => {
            r = null;
          };
        });
      };
    }