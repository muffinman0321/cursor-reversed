51078(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createNotification = t.nextNotification = t.errorNotification = t.COMPLETE_NOTIFICATION = t.isObservable = t.isArrayLike = t.isPromise = t.readableStreamLikeToAsyncGenerator = t.isFunction = t.getObservableInputType = t.ObservableInputType = t.subscribeToArray = t.fromPromise = t.fromArrayLike = t.from = t.reportUnhandledError = t.Observable = t.operate = t.config = t.Subscriber = t.Subscription = t.UnsubscriptionError = void 0;
      class r extends Error {
        errors;
        constructor(e) {
          super(e ? `${e.length} errors occurred during unsubscription:\n${e.map((e, t) => `${t + 1}) ${e.toString()}`).join("\n  ")}` : ""), this.errors = e, this.name = "UnsubscriptionError";
        }
      }
      t.UnsubscriptionError = r;
      class n {
        initialTeardown;
        static EMPTY = (() => {
          const e = new n();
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
              initialTeardown: t
            } = this;
            if (b(t)) try {
              t();
            } catch (t) {
              e = t instanceof r ? t.errors : [t];
            }
            const {
              _finalizers: n
            } = this;
            if (n) {
              this._finalizers = null;
              for (const t of n) try {
                o(t);
              } catch (t) {
                e = e ?? [], t instanceof r ? e.push(...t.errors) : e.push(t);
              }
            }
            if (e) throw new r(e);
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
        b(e) ? e() : e.unsubscribe();
      }
      t.Subscription = n, "symbol" == typeof Symbol.dispose && (n.prototype[Symbol.dispose] = n.prototype.unsubscribe);
      class s extends n {
        isStopped = !1;
        destination;
        _nextOverride = null;
        _errorOverride = null;
        _completeOverride = null;
        _onFinalize = null;
        constructor(e, t) {
          var r, n;
          super(), this.destination = e instanceof s ? e : new c(!(r = e) || b(r) ? {
            next: r ?? void 0
          } : r), this._nextOverride = t?.next ?? null, this._errorOverride = t?.error ?? null, this._completeOverride = t?.complete ?? null, this._onFinalize = t?.finalize ?? null, this._next = this._nextOverride ? i : this._next, this._error = this._errorOverride ? a : this._error, this._complete = this._completeOverride ? l : this._complete, (n = e) && b(n.unsubscribe) && b(n.add) && e.add(this);
        }
        next(e) {
          this.isStopped ? u(T(e), this) : this._next(e);
        }
        error(e) {
          this.isStopped ? u(k(e), this) : (this.isStopped = !0, this._error(e));
        }
        complete() {
          this.isStopped ? u(t.COMPLETE_NOTIFICATION, this) : (this.isStopped = !0, this._complete());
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
      function i(e) {
        try {
          this._nextOverride(e);
        } catch (e) {
          this.destination.error(e);
        }
      }
      function a(e) {
        try {
          this._errorOverride(e);
        } catch (e) {
          this.destination.error(e);
        } finally {
          this.unsubscribe();
        }
      }
      function l() {
        try {
          this._completeOverride();
        } catch (e) {
          this.destination.error(e);
        } finally {
          this.unsubscribe();
        }
      }
      t.Subscriber = s, t.config = {
        onUnhandledError: null,
        onStoppedNotification: null
      };
      class c {
        partialObserver;
        constructor(e) {
          this.partialObserver = e;
        }
        next(e) {
          const {
            partialObserver: t
          } = this;
          if (t.next) try {
            t.next(e);
          } catch (e) {
            h(e);
          }
        }
        error(e) {
          const {
            partialObserver: t
          } = this;
          if (t.error) try {
            t.error(e);
          } catch (e) {
            h(e);
          } else h(e);
        }
        complete() {
          const {
            partialObserver: e
          } = this;
          if (e.complete) try {
            e.complete();
          } catch (e) {
            h(e);
          }
        }
      }
      function u(e, r) {
        const {
          onStoppedNotification: n
        } = t.config;
        n && setTimeout(() => n(e, r));
      }
      t.operate = function ({
        destination: e,
        ...t
      }) {
        return new s(e, t);
      };
      class d {
        constructor(e) {
          e && (this._subscribe = e);
        }
        subscribe(e) {
          const t = e instanceof s ? e : new s(e);
          return t.add(this._trySubscribe(t)), t;
        }
        _trySubscribe(e) {
          try {
            return this._subscribe(e);
          } catch (t) {
            e.error(t);
          }
        }
        forEach(e) {
          return new Promise((t, r) => {
            const n = new s({
              next: t => {
                try {
                  e(t);
                } catch (e) {
                  r(e), n.unsubscribe();
                }
              },
              error: r,
              complete: t
            });
            this.subscribe(n);
          });
        }
        _subscribe(e) {}
        [Symbol.observable ?? "@@observable"]() {
          return this;
        }
        pipe(...e) {
          return e.reduce(p, this);
        }
        [Symbol.asyncIterator]() {
          let e,
            t,
            r = !1,
            n = !1;
          const o = [],
            s = [],
            i = e => {
              for (r = !0, t = e; s.length;) {
                const [t, r] = s.shift();
                r(e);
              }
            },
            a = () => {
              for (n = !0; s.length;) {
                const [e] = s.shift();
                e({
                  value: void 0,
                  done: !0
                });
              }
            };
          return {
            next: () => (e || (e = this.subscribe({
              next: e => {
                if (s.length) {
                  const [t] = s.shift();
                  t({
                    value: e,
                    done: !1
                  });
                } else o.push(e);
              },
              error: i,
              complete: a
            })), o.length ? Promise.resolve({
              value: o.shift(),
              done: !1
            }) : n ? Promise.resolve({
              value: void 0,
              done: !0
            }) : r ? Promise.reject(t) : new Promise((e, t) => {
              s.push([e, t]);
            })),
            throw: t => (e?.unsubscribe(), i(t), Promise.reject(t)),
            return: () => (e?.unsubscribe(), a(), Promise.resolve({
              value: void 0,
              done: !0
            })),
            [Symbol.asyncIterator]() {
              return this;
            }
          };
        }
      }
      function p(e, t) {
        return t(e);
      }
      function h(e) {
        setTimeout(() => {
          const {
            onUnhandledError: r
          } = t.config;
          if (!r) throw e;
          r(e);
        });
      }
      function m(e) {
        return new d(t => {
          y(e, t);
        });
      }
      function f(e) {
        return new d(t => {
          e.then(e => {
            t.closed || (t.next(e), t.complete());
          }, e => t.error(e)).then(null, h);
        });
      }
      function g(e) {
        return new d(t => {
          (async function (e, t) {
            for await (const r of e) if (t.next(r), t.closed) return;
            t.complete();
          })(e, t).catch(e => t.error(e));
        });
      }
      function y(e, t) {
        const r = e.length;
        for (let n = 0; n < r; n++) {
          if (t.closed) return;
          t.next(e[n]);
        }
        t.complete();
      }
      var v;
      function w(e) {
        if (e instanceof d) return v.Own;
        if (function (e) {
          return b(e[Symbol.observable ?? "@@observable"]);
        }(e)) return v.InteropObservable;
        if (x(e)) return v.ArrayLike;
        if (S(e)) return v.Promise;
        if (t = e, Symbol.asyncIterator && b(t?.[Symbol.asyncIterator])) return v.AsyncIterable;
        var t;
        if (function (e) {
          return b(e?.[Symbol.iterator]);
        }(e)) return v.Iterable;
        if (function (e) {
          return b(e?.getReader);
        }(e)) return v.ReadableStreamLike;
        throw new TypeError(`You provided ${null !== e && "object" == typeof e ? "an invalid object" : `'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
      }
      function b(e) {
        return "function" == typeof e;
      }
      async function* _(e) {
        const t = e.getReader();
        try {
          for (;;) {
            const {
              value: e,
              done: r
            } = await t.read();
            if (r) return;
            yield e;
          }
        } finally {
          t.releaseLock();
        }
      }
      function S(e) {
        return b(e?.then);
      }
      function x(e) {
        return e && "number" == typeof e.length && !b(e);
      }
      function k(e) {
        return E("E", void 0, e);
      }
      function T(e) {
        return E("N", e, void 0);
      }
      function E(e, t, r) {
        return {
          kind: e,
          value: t,
          error: r
        };
      }
      t.Observable = d, t.reportUnhandledError = h, t.from = function (e) {
        switch (w(e)) {
          case v.Own:
            return e;
          case v.InteropObservable:
            return r = e, new d(e => {
              const t = r[Symbol.observable ?? "@@observable"]();
              if (b(t.subscribe)) return t.subscribe(e);
              throw new TypeError("Provided object does not correctly implement Symbol.observable");
            });
          case v.ArrayLike:
            return m(e);
          case v.Promise:
            return f(e);
          case v.AsyncIterable:
            return g(e);
          case v.Iterable:
            return t = e, new d(e => {
              for (const r of t) if (e.next(r), e.closed) return;
              e.complete();
            });
          case v.ReadableStreamLike:
            return g(_(e));
        }
        var t, r;
      }, t.fromArrayLike = m, t.fromPromise = f, t.subscribeToArray = y, function (e) {
        e[e.Own = 0] = "Own", e[e.InteropObservable = 1] = "InteropObservable", e[e.ArrayLike = 2] = "ArrayLike", e[e.Promise = 3] = "Promise", e[e.AsyncIterable = 4] = "AsyncIterable", e[e.Iterable = 5] = "Iterable", e[e.ReadableStreamLike = 6] = "ReadableStreamLike";
      }(v = t.ObservableInputType || (t.ObservableInputType = {})), t.getObservableInputType = w, t.isFunction = b, t.readableStreamLikeToAsyncGenerator = _, t.isPromise = S, t.isArrayLike = x, t.isObservable = function (e) {
        return !!e && (e instanceof d || b(e.lift) && b(e.subscribe));
      }, t.COMPLETE_NOTIFICATION = E("C", void 0, void 0), t.errorNotification = k, t.nextNotification = T, t.createNotification = E;
    },
    89482(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ReplaySubject = void 0;
      const n = r(83043),
        o = r(86256);
      class s extends n.Subject {
        _bufferSize;
        _windowTime;
        _timestampProvider;
        _buffer = [];
        _infiniteTimeWindow = !0;
        constructor(e = 1 / 0, t = 1 / 0, r = o.dateTimestampProvider) {
          super(), this._bufferSize = e, this._windowTime = t, this._timestampProvider = r, this._infiniteTimeWindow = t === 1 / 0, this._bufferSize = Math.max(1, e), this._windowTime = Math.max(1, t);
        }
        next(e) {
          const {
            _closed: t,
            _buffer: r,
            _infiniteTimeWindow: n,
            _timestampProvider: o,
            _windowTime: s
          } = this;
          t || (r.push(e), !n && r.push(o.now() + s)), this._trimBuffer(), super.next(e);
        }
        _subscribe(e) {
          this._trimBuffer();
          const t = this._innerSubscribe(e),
            {
              _infiniteTimeWindow: r,
              _buffer: n
            } = this,
            o = n.slice();
          for (let t = 0; t < o.length && !e.closed; t += r ? 1 : 2) e.next(o[t]);
          return this._checkFinalizedStatuses(e), t;
        }
        _trimBuffer() {
          const {
              _bufferSize: e,
              _timestampProvider: t,
              _buffer: r,
              _infiniteTimeWindow: n
            } = this,
            o = (n ? 1 : 2) * e;
          if (e < 1 / 0 && o < r.length && r.splice(0, r.length - o), !n) {
            const e = t.now();
            let n = 0;
            for (let t = 1; t < r.length && r[t] <= e; t += 2) n = t;
            n && r.splice(0, n + 1);
          }
        }
      }
      t.ReplaySubject = s;
    },
    34458(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Scheduler = void 0;
      const n = r(86256);
      class o {
        schedulerActionCtor;
        static now = n.dateTimestampProvider.now;
        constructor(e, t = o.now) {
          this.schedulerActionCtor = e, this.now = t;
        }
        now;
        schedule(e, t = 0, r) {
          return new this.schedulerActionCtor(this, e).schedule(r, t);
        }
      }
      t.Scheduler = o;
    },
    83043(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Subject = void 0;
      const n = r(51078);
      class o extends n.Observable {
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
                observers: t
              } = this,
              r = t.length;
            for (let n = 0; n < r; n++) t[n].next(e);
          }
        }
        error(e) {
          if (!this._closed) {
            this.hasError = this._closed = !0, this.thrownError = e;
            const {
                observers: t
              } = this,
              r = t.length;
            for (let n = 0; n < r; n++) t[n].error(e);
            this._clearObservers();
          }
        }
        complete() {
          if (!this._closed) {
            this._closed = !0;
            const {
                observers: e
              } = this,
              t = e.length;
            for (let r = 0; r < t; r++) e[r].complete();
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
          if (this.hasError || this._closed) return n.Subscription.EMPTY;
          const {
              currentObservers: t
            } = this,
            r = this._observerCounter++;
          return t.set(r, e), this.observerSnapshot = void 0, e.add(() => {
            t.delete(r), this.observerSnapshot = void 0;
          }), e;
        }
        _checkFinalizedStatuses(e) {
          const {
            hasError: t,
            thrownError: r,
            _closed: n
          } = this;
          t ? e.error(r) : n && e.complete();
        }
        asObservable() {
          return new n.Observable(e => this.subscribe(e));
        }
      }
      t.Subject = o;
    },
    10852(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.firstValueFrom = void 0;
      const n = r(51078),
        o = r(50231);
      t.firstValueFrom = function (e, t) {
        const r = "object" == typeof t;
        return new Promise((s, i) => {
          const a = new n.Subscriber({
            next: e => {
              s(e), a.unsubscribe();
            },
            error: i,
            complete: () => {
              r ? s(t.defaultValue) : i(new o.EmptyError());
            }
          });
          e.subscribe(a);
        });
      };
    },
    23678(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.lastValueFrom = void 0;
      const n = r(50231);
      t.lastValueFrom = function (e, t) {
        const r = "object" == typeof t;
        return new Promise((o, s) => {
          let i,
            a = !1;
          e.subscribe({
            next: e => {
              i = e, a = !0;
            },
            error: s,
            complete: () => {
              a ? o(i) : r ? o(t.defaultValue) : s(new n.EmptyError());
            }
          });
        });
      };
    },
    70665(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.bindCallback = void 0;
      const n = r(71343);
      t.bindCallback = function (e, t, r) {
        return (0, n.bindCallbackInternals)(!1, e, t, r);
      };
    },
    71343(e, t, r) {
      "use strict";

      t.bindCallbackInternals = void 0;
      const n = r(82901),
        o = r(51078),
        s = r(65683),
        i = r(76895),
        a = r(69880);
      t.bindCallbackInternals = function e(t, r, l, c) {
        if (l) {
          if (!(0, n.isScheduler)(l)) return function (...n) {
            return (0, s.mapOneOrManyArgs)(l)(e(t, r, c).apply(this, n));
          };
          c = l;
        }
        return c ? function (...n) {
          return (0, a.scheduled)(e(t, r).apply(this, n), c);
        } : function (...e) {
          const n = new i.AsyncSubject();
          let s = !0;
          return new o.Observable(o => {
            const i = n.subscribe(o);
            if (s) {
              s = !1;
              let o = !1,
                i = !1;
              r.apply(this, [...e, (...e) => {
                if (t) {
                  const t = e.shift();
                  if (null != t) return void n.error(t);
                }
                n.next(1 < e.length ? e : e[0]), i = !0, o && n.complete();
              }]), i && n.complete(), o = !0;
            }
            return i;
          });
        };
      };
    },
    78209(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.bindNodeCallback = void 0;
      const n = r(71343);
      t.bindNodeCallback = function (e, t, r) {
        return (0, n.bindCallbackInternals)(!0, e, t, r);
      };
    },
    1503(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.combineLatestInit = t.combineLatest = void 0;
      const n = r(51078),
        o = r(6800),
        s = r(44896),
        i = r(60845),
        a = r(744);
      function l(e, t = s.identity) {
        return r => {
          const {
              length: o
            } = e,
            s = new Array(o);
          let i = o,
            a = o;
          for (let l = 0; l < o; l++) {
            const o = (0, n.from)(e[l]);
            let c = !1;
            o.subscribe((0, n.operate)({
              destination: r,
              next: e => {
                s[l] = e, c || (c = !0, a--), a || r.next(t(Array.from(s)));
              },
              complete: () => {
                --i || r.complete();
              }
            }));
          }
        };
      }
      t.combineLatest = function (e, t) {
        const r = (0, o.arrayOrObject)(e);
        if (!r) throw new TypeError("sources must be an array or object");
        const {
          args: c,
          keys: u
        } = r;
        return 0 === c.length ? a.EMPTY : new n.Observable(l(c, u ? e => (0, i.createObject)(u, e) : t ? e => t(...e) : s.identity));
      }, t.combineLatestInit = l;
    },
    76409(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.concat = void 0;
      const n = r(51078),
        o = r(3006),
        s = r(25619),
        i = r(69880);
      t.concat = function (...e) {
        const t = (0, s.popScheduler)(e);
        return (0, o.concatAll)()(t ? (0, i.scheduled)(e, t) : (0, n.from)(e));
      };
    },
    36123(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.connectable = void 0;
      const n = r(83043),
        o = r(51078),
        s = r(33737),
        i = {
          connector: () => new n.Subject(),
          resetOnDisconnect: !0
        };
      t.connectable = function (e, t = i) {
        let r = null;
        const {
          connector: n,
          resetOnDisconnect: a = !0
        } = t;
        let l = n();
        const c = new o.Observable(e => l.subscribe(e));
        return c.connect = () => (r && !r.closed || (r = (0, s.defer)(() => e).subscribe(l), a && r.add(() => l = n())), r), c;
      };
    },
    33737(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.defer = void 0;
      const n = r(51078);
      t.defer = function (e) {
        return new n.Observable(t => {
          (0, n.from)(e()).subscribe(t);
        });
      };
    },
    16454(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.animationFrames = void 0;
      const n = r(51078),
        o = r(19034),
        s = r(98019);
      function i(e) {
        return new n.Observable(t => {
          const r = e || o.performanceTimestampProvider,
            n = r.now();
          let i = 0;
          const a = () => {
            t.closed || (i = s.animationFrameProvider.requestAnimationFrame(o => {
              i = 0;
              const s = r.now();
              t.next({
                timestamp: e ? s : o,
                elapsed: s - n
              }), a();
            }));
          };
          return a(), () => {
            i && s.animationFrameProvider.cancelAnimationFrame(i);
          };
        });
      }
      t.animationFrames = function (e) {
        return e ? i(e) : a;
      };
      const a = i();
    },
    744(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.EMPTY = void 0;
      const n = r(51078);
      t.EMPTY = new n.Observable(e => e.complete());
    },
    35665(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.forkJoin = void 0;
      const n = r(51078),
        o = r(6800),
        s = r(25619),
        i = r(65683),
        a = r(60845),
        l = r(50231);
      t.forkJoin = function (...e) {
        const t = (0, s.popResultSelector)(e),
          {
            args: r,
            keys: c
          } = (0, o.argsArgArrayOrObject)(e),
          u = new n.Observable(e => {
            const {
              length: t
            } = r;
            if (!t) return void e.complete();
            const o = new Array(t);
            let s = t,
              i = t;
            for (let u = 0; u < t; u++) {
              let t = !1;
              (0, n.from)(r[u]).subscribe((0, n.operate)({
                destination: e,
                next: e => {
                  t || (t = !0, i--), o[u] = e;
                },
                complete: () => s--,
                finalize: () => {
                  s && t || (0 === i ? (e.next(c ? (0, a.createObject)(c, o) : o), e.complete()) : e.error(new l.EmptyError()));
                }
              }));
            }
          });
        return t ? (0, i.mapOneOrManyArgs)(t)(u) : u;
      };
    },
    74537(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.fromEvent = void 0;
      const n = r(51078),
        o = r(65683),
        s = ["addListener", "removeListener"],
        i = ["addEventListener", "removeEventListener"],
        a = ["on", "off"];
      function l(e, t, r, n, o) {
        const [l, p] = d(h = r) ? i : c(h) ? s : u(h) ? a : [];
        var h;
        if (!l || !p) throw new TypeError("Invalid event target");
        r[l](n, e, o), t.add(() => r[p](n, e, o));
      }
      function c(e) {
        return (0, n.isFunction)(e.addListener) && (0, n.isFunction)(e.removeListener);
      }
      function u(e) {
        return (0, n.isFunction)(e.on) && (0, n.isFunction)(e.off);
      }
      function d(e) {
        return (0, n.isFunction)(e.addEventListener) && (0, n.isFunction)(e.removeEventListener);
      }
      t.fromEvent = function e(t, r, s, i) {
        if ((0, n.isFunction)(s) && (i = s, s = void 0), i) return (0, o.mapOneOrManyArgs)(i)(e(t, r, s));
        const a = c(t) || u(t) || d(t);
        if (!a && !(0, n.isArrayLike)(t)) throw new TypeError("Invalid event target");
        return new n.Observable(e => {
          const n = (...t) => e.next(1 < t.length ? t : t[0]);
          if (a) l(n, e, t, r, s);else for (let o = 0; o < t.length && !e.closed; o++) {
            const i = t[o];
            l(n, e, i, r, s);
          }
        });
      };
    },
    34011(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.fromEventPattern = void 0;
      const n = r(51078),
        o = r(65683);
      t.fromEventPattern = function e(t, r, s) {
        return s ? (0, o.mapOneOrManyArgs)(s)(e(t, r)) : new n.Observable(e => {
          const o = (...t) => e.next(1 === t.length ? t[0] : t),
            s = t(o);
          return (0, n.isFunction)(r) ? () => r(o, s) : void 0;
        });
      };
    },
    96824(e, t, r) {
      "use strict";

      t.fromSubscribable = void 0;
      const n = r(51078);
      t.fromSubscribable = function (e) {
        return new n.Observable(t => e.subscribe(t));
      };
    },
    6410(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.generate = void 0;
      const n = r(44896),
        o = r(82901),
        s = r(33737),
        i = r(17096);
      t.generate = function (e, t, r, a, l) {
        let c, u;
        function* d() {
          for (let e = u; !t || t(e); e = r(e)) yield c(e);
        }
        return 1 === arguments.length ? {
          initialState: u,
          condition: t,
          iterate: r,
          resultSelector: c = n.identity,
          scheduler: l
        } = e : (u = e, !a || (0, o.isScheduler)(a) ? (c = n.identity, l = a) : c = a), (0, s.defer)(l ? () => (0, i.scheduleIterable)(d(), l) : d);
      };
    },
    36113(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.iif = void 0;
      const n = r(33737);
      t.iif = function (e, t, r) {
        return (0, n.defer)(() => e() ? t : r);
      };
    },
    14952(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.interval = void 0;
      const n = r(2665),
        o = r(80444);
      t.interval = function (e = 0, t = n.asyncScheduler) {
        return e < 0 && (e = 0), (0, o.timer)(e, e, t);
      };
    },
    8897(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.merge = void 0;
      const n = r(51078),
        o = r(6102),
        s = r(744),
        i = r(25619),
        a = r(69880);
      t.merge = function (...e) {
        const t = (0, i.popScheduler)(e),
          r = (0, i.popNumber)(e, 1 / 0),
          l = e;
        return l.length ? 1 === l.length ? (0, n.from)(l[0]) : (0, o.mergeAll)(r)(t ? (0, a.scheduled)(l, t) : (0, n.from)(l)) : s.EMPTY;
      };
    },
    44143(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NEVER = void 0;
      const n = r(51078),
        o = r(64462);
      t.NEVER = new n.Observable(o.noop);
    },
    6140(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.of = void 0;
      const n = r(51078);
      t.of = function (...e) {
        return (0, n.fromArrayLike)(e);
      };
    },
    45414(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.onErrorResumeNext = void 0;
      const n = r(51078),
        o = r(79031),
        s = r(64462);
      t.onErrorResumeNext = function (...e) {
        const t = (0, o.argsOrArgArray)(e);
        return new n.Observable(e => {
          let r = 0;
          const o = () => {
            if (r < t.length) {
              let i;
              try {
                i = (0, n.from)(t[r++]);
              } catch (e) {
                return void o();
              }
              const a = (0, n.operate)({
                destination: e,
                error: s.noop,
                complete: s.noop
              });
              i.subscribe(a), a.add(o);
            } else e.complete();
          };
          o();
        });
      };
    },
    37299(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.partition = void 0;
      const n = r(87029),
        o = r(4591),
        s = r(51078);
      t.partition = function (e, t, r) {
        return [(0, o.filter)(t, r)((0, s.from)(e)), (0, o.filter)((0, n.not)(t, r))((0, s.from)(e))];
      };
    },
    20240(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.raceInit = t.race = void 0;
      const n = r(51078),
        o = r(79031);
      function s(e) {
        return t => {
          let r = [];
          for (let o = 0; r && !t.closed && o < e.length; o++) r.push((0, n.from)(e[o]).subscribe((0, n.operate)({
            destination: t,
            next: e => {
              if (r) {
                for (let e = 0; e < r.length; e++) e !== o && r[e].unsubscribe();
                r = null;
              }
              t.next(e);
            }
          })));
        };
      }
      t.race = function (...e) {
        return 1 === (e = (0, o.argsOrArgArray)(e)).length ? (0, n.from)(e[0]) : new n.Observable(s(e));
      }, t.raceInit = s;
    },
    96352(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.range = void 0;
      const n = r(51078),
        o = r(744),
        s = r(55830);
      t.range = function (e, t, r) {
        if (null == t && (t = e, e = 0), t <= 0) return o.EMPTY;
        const i = t + e;
        return new n.Observable(r ? t => {
          let n = e;
          const o = () => {
            n < i ? (t.next(n++), t.closed || (0, s.executeSchedule)(t, r, o)) : t.complete();
          };
          (0, s.executeSchedule)(t, r, o);
        } : t => {
          let r = e;
          for (; r < i && !t.closed;) t.next(r++);
          t.complete();
        });
      };
    },
    49887(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.throwError = void 0;
      const n = r(51078);
      t.throwError = function (e) {
        return new n.Observable(t => {
          t.error(e());
        });
      };
    },
    80444(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.timer = void 0;
      const n = r(51078),
        o = r(2665),
        s = r(82901),
        i = r(97842),
        a = r(55830);
      t.timer = function (e = 0, t, r = o.asyncScheduler) {
        let l = -1;
        return null != t && ((0, s.isScheduler)(t) ? r = t : l = t), new n.Observable(t => {
          let n = (0, i.isValidDate)(e) ? +e - r.now() : e;
          n < 0 && (n = 0);
          let o = 0;
          return (0, a.executeSchedule)(t, r, () => {
            t.next(o++), 0 <= l ? (0, a.executeSchedule)(t, r, () => {
              t.next(o++);
            }, l, !0) : t.complete();
          }, n);
        });
      };
    },
    34589(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.using = void 0;
      const n = r(51078),
        o = r(744);
      t.using = function (e, t) {
        return new n.Observable(r => {
          const s = e(),
            i = t(s);
          return (i ? (0, n.from)(i) : o.EMPTY).subscribe(r), () => {
            s && s.unsubscribe();
          };
        });
      };
    },
    39190(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.zip = void 0;
      const n = r(51078),
        o = r(79031),
        s = r(744),
        i = r(25619);
      t.zip = function (...e) {
        const t = (0, i.popResultSelector)(e),
          r = (0, o.argsOrArgArray)(e);
        return r.length ? new n.Observable(e => {
          let o = r.map(() => []),
            s = r.map(() => !1);
          e.add(() => {
            o = s = null;
          });
          for (let i = 0; !e.closed && i < r.length; i++) (0, n.from)(r[i]).subscribe((0, n.operate)({
            destination: e,
            next: r => {
              if (o[i].push(r), o.every(e => e.length)) {
                const r = o.map(e => e.shift());
                e.next(t ? t(...r) : r), o.some((e, t) => !e.length && s[t]) && e.complete();
              }
            },
            complete: () => {
              s[i] = !0, !o[i].length && e.complete();
            }
          }));
          return () => {
            o = s = null;
          };
        }) : s.EMPTY;
      };
    },
    72698(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.audit = void 0;
      const n = r(51078);
      t.audit = function (e) {
        return t => new n.Observable(r => {
          let o = !1,
            s = null,
            i = null,
            a = !1;
          const l = () => {
              if (i?.unsubscribe(), i = null, o) {
                o = !1;
                const e = s;
                s = null, r.next(e);
              }
              a && r.complete();
            },
            c = () => {
              i = null, a && r.complete();
            };
          t.subscribe((0, n.operate)({
            destination: r,
            next: t => {
              o = !0, s = t, i || (0, n.from)(e(t)).subscribe(i = (0, n.operate)({
                destination: r,
                next: l,
                complete: c
              }));
            },
            complete: () => {
              a = !0, (!o || !i || i.closed) && r.complete();
            }
          }));
        });
      };
    },
    7199(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.auditTime = void 0;
      const n = r(2665),
        o = r(72698),
        s = r(80444);
      t.auditTime = function (e, t = n.asyncScheduler) {
        return (0, o.audit)(() => (0, s.timer)(e, t));
      };
    }