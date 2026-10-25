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
            if (_(t)) try {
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
                s(t);
              } catch (t) {
                e = e ?? [], t instanceof r ? e.push(...t.errors) : e.push(t);
              }
            }
            if (e) throw new r(e);
          }
        }
        add(e) {
          e && e !== this && (this.closed ? s(e) : (e && "add" in e && e.add(() => {
            this.remove(e);
          }), this._finalizers ??= new Set(), this._finalizers.add(e)));
        }
        remove(e) {
          this._finalizers?.delete(e);
        }
      }
      function s(e) {
        _(e) ? e() : e.unsubscribe();
      }
      t.Subscription = n, "symbol" == typeof Symbol.dispose && (n.prototype[Symbol.dispose] = n.prototype.unsubscribe);
      class o extends n {
        isStopped = !1;
        destination;
        _nextOverride = null;
        _errorOverride = null;
        _completeOverride = null;
        _onFinalize = null;
        constructor(e, t) {
          var r, n;
          super(), this.destination = e instanceof o ? e : new l(!(r = e) || _(r) ? {
            next: r ?? void 0
          } : r), this._nextOverride = t?.next ?? null, this._errorOverride = t?.error ?? null, this._completeOverride = t?.complete ?? null, this._onFinalize = t?.finalize ?? null, this._next = this._nextOverride ? i : this._next, this._error = this._errorOverride ? a : this._error, this._complete = this._completeOverride ? c : this._complete, (n = e) && _(n.unsubscribe) && _(n.add) && e.add(this);
        }
        next(e) {
          this.isStopped ? u(x(e), this) : this._next(e);
        }
        error(e) {
          this.isStopped ? u(I(e), this) : (this.isStopped = !0, this._error(e));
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
      function c() {
        try {
          this._completeOverride();
        } catch (e) {
          this.destination.error(e);
        } finally {
          this.unsubscribe();
        }
      }
      t.Subscriber = o, t.config = {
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
            partialObserver: t
          } = this;
          if (t.next) try {
            t.next(e);
          } catch (e) {
            m(e);
          }
        }
        error(e) {
          const {
            partialObserver: t
          } = this;
          if (t.error) try {
            t.error(e);
          } catch (e) {
            m(e);
          } else m(e);
        }
        complete() {
          const {
            partialObserver: e
          } = this;
          if (e.complete) try {
            e.complete();
          } catch (e) {
            m(e);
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
        return new o(e, t);
      };
      class d {
        constructor(e) {
          e && (this._subscribe = e);
        }
        subscribe(e) {
          const t = e instanceof o ? e : new o(e);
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
            const n = new o({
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
          const s = [],
            o = [],
            i = e => {
              for (r = !0, t = e; o.length;) {
                const [t, r] = o.shift();
                r(e);
              }
            },
            a = () => {
              for (n = !0; o.length;) {
                const [e] = o.shift();
                e({
                  value: void 0,
                  done: !0
                });
              }
            };
          return {
            next: () => (e || (e = this.subscribe({
              next: e => {
                if (o.length) {
                  const [t] = o.shift();
                  t({
                    value: e,
                    done: !1
                  });
                } else s.push(e);
              },
              error: i,
              complete: a
            })), s.length ? Promise.resolve({
              value: s.shift(),
              done: !1
            }) : n ? Promise.resolve({
              value: void 0,
              done: !0
            }) : r ? Promise.reject(t) : new Promise((e, t) => {
              o.push([e, t]);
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
      function m(e) {
        setTimeout(() => {
          const {
            onUnhandledError: r
          } = t.config;
          if (!r) throw e;
          r(e);
        });
      }
      function h(e) {
        return new d(t => {
          y(e, t);
        });
      }
      function f(e) {
        return new d(t => {
          e.then(e => {
            t.closed || (t.next(e), t.complete());
          }, e => t.error(e)).then(null, m);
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
      var w;
      function v(e) {
        if (e instanceof d) return w.Own;
        if (function (e) {
          return _(e[Symbol.observable ?? "@@observable"]);
        }(e)) return w.InteropObservable;
        if (k(e)) return w.ArrayLike;
        if (S(e)) return w.Promise;
        if (t = e, Symbol.asyncIterator && _(t?.[Symbol.asyncIterator])) return w.AsyncIterable;
        var t;
        if (function (e) {
          return _(e?.[Symbol.iterator]);
        }(e)) return w.Iterable;
        if (function (e) {
          return _(e?.getReader);
        }(e)) return w.ReadableStreamLike;
        throw new TypeError(`You provided ${null !== e && "object" == typeof e ? "an invalid object" : `'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
      }
      function _(e) {
        return "function" == typeof e;
      }
      async function* b(e) {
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
        return _(e?.then);
      }
      function k(e) {
        return e && "number" == typeof e.length && !_(e);
      }
      function I(e) {
        return E("E", void 0, e);
      }
      function x(e) {
        return E("N", e, void 0);
      }
      function E(e, t, r) {
        return {
          kind: e,
          value: t,
          error: r
        };
      }
      t.Observable = d, t.reportUnhandledError = m, t.from = function (e) {
        switch (v(e)) {
          case w.Own:
            return e;
          case w.InteropObservable:
            return r = e, new d(e => {
              const t = r[Symbol.observable ?? "@@observable"]();
              if (_(t.subscribe)) return t.subscribe(e);
              throw new TypeError("Provided object does not correctly implement Symbol.observable");
            });
          case w.ArrayLike:
            return h(e);
          case w.Promise:
            return f(e);
          case w.AsyncIterable:
            return g(e);
          case w.Iterable:
            return t = e, new d(e => {
              for (const r of t) if (e.next(r), e.closed) return;
              e.complete();
            });
          case w.ReadableStreamLike:
            return g(b(e));
        }
        var t, r;
      }, t.fromArrayLike = h, t.fromPromise = f, t.subscribeToArray = y, function (e) {
        e[e.Own = 0] = "Own", e[e.InteropObservable = 1] = "InteropObservable", e[e.ArrayLike = 2] = "ArrayLike", e[e.Promise = 3] = "Promise", e[e.AsyncIterable = 4] = "AsyncIterable", e[e.Iterable = 5] = "Iterable", e[e.ReadableStreamLike = 6] = "ReadableStreamLike";
      }(w = t.ObservableInputType || (t.ObservableInputType = {})), t.getObservableInputType = v, t.isFunction = _, t.readableStreamLikeToAsyncGenerator = b, t.isPromise = S, t.isArrayLike = k, t.isObservable = function (e) {
        return !!e && (e instanceof d || _(e.lift) && _(e.subscribe));
      }, t.COMPLETE_NOTIFICATION = E("C", void 0, void 0), t.errorNotification = I, t.nextNotification = x, t.createNotification = E;
    },
    89482(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ReplaySubject = void 0;
      const n = r(83043),
        s = r(86256);
      class o extends n.Subject {
        _bufferSize;
        _windowTime;
        _timestampProvider;
        _buffer = [];
        _infiniteTimeWindow = !0;
        constructor(e = 1 / 0, t = 1 / 0, r = s.dateTimestampProvider) {
          super(), this._bufferSize = e, this._windowTime = t, this._timestampProvider = r, this._infiniteTimeWindow = t === 1 / 0, this._bufferSize = Math.max(1, e), this._windowTime = Math.max(1, t);
        }
        next(e) {
          const {
            _closed: t,
            _buffer: r,
            _infiniteTimeWindow: n,
            _timestampProvider: s,
            _windowTime: o
          } = this;
          t || (r.push(e), !n && r.push(s.now() + o)), this._trimBuffer(), super.next(e);
        }
        _subscribe(e) {
          this._trimBuffer();
          const t = this._innerSubscribe(e),
            {
              _infiniteTimeWindow: r,
              _buffer: n
            } = this,
            s = n.slice();
          for (let t = 0; t < s.length && !e.closed; t += r ? 1 : 2) e.next(s[t]);
          return this._checkFinalizedStatuses(e), t;
        }
        _trimBuffer() {
          const {
              _bufferSize: e,
              _timestampProvider: t,
              _buffer: r,
              _infiniteTimeWindow: n
            } = this,
            s = (n ? 1 : 2) * e;
          if (e < 1 / 0 && s < r.length && r.splice(0, r.length - s), !n) {
            const e = t.now();
            let n = 0;
            for (let t = 1; t < r.length && r[t] <= e; t += 2) n = t;
            n && r.splice(0, n + 1);
          }
        }
      }
      t.ReplaySubject = o;
    },
    34458(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Scheduler = void 0;
      const n = r(86256);
      class s {
        schedulerActionCtor;
        static now = n.dateTimestampProvider.now;
        constructor(e, t = s.now) {
          this.schedulerActionCtor = e, this.now = t;
        }
        now;
        schedule(e, t = 0, r) {
          return new this.schedulerActionCtor(this, e).schedule(r, t);
        }
      }
      t.Scheduler = s;
    },
    83043(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Subject = void 0;
      const n = r(51078);
      class s extends n.Observable {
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
      t.Subject = s;
    },
    10852(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.firstValueFrom = void 0;
      const n = r(51078),
        s = r(50231);
      t.firstValueFrom = function (e, t) {
        const r = "object" == typeof t;
        return new Promise((o, i) => {
          const a = new n.Subscriber({
            next: e => {
              o(e), a.unsubscribe();
            },
            error: i,
            complete: () => {
              r ? o(t.defaultValue) : i(new s.EmptyError());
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
        return new Promise((s, o) => {
          let i,
            a = !1;
          e.subscribe({
            next: e => {
              i = e, a = !0;
            },
            error: o,
            complete: () => {
              a ? s(i) : r ? s(t.defaultValue) : o(new n.EmptyError());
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
        s = r(51078),
        o = r(65683),
        i = r(76895),
        a = r(69880);
      t.bindCallbackInternals = function e(t, r, c, l) {
        if (c) {
          if (!(0, n.isScheduler)(c)) return function (...n) {
            return (0, o.mapOneOrManyArgs)(c)(e(t, r, l).apply(this, n));
          };
          l = c;
        }
        return l ? function (...n) {
          return (0, a.scheduled)(e(t, r).apply(this, n), l);
        } : function (...e) {
          const n = new i.AsyncSubject();
          let o = !0;
          return new s.Observable(s => {
            const i = n.subscribe(s);
            if (o) {
              o = !1;
              let s = !1,
                i = !1;
              r.apply(this, [...e, (...e) => {
                if (t) {
                  const t = e.shift();
                  if (null != t) return void n.error(t);
                }
                n.next(1 < e.length ? e : e[0]), i = !0, s && n.complete();
              }]), i && n.complete(), s = !0;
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
        s = r(6800),
        o = r(44896),
        i = r(60845),
        a = r(744);
      function c(e, t = o.identity) {
        return r => {
          const {
              length: s
            } = e,
            o = new Array(s);
          let i = s,
            a = s;
          for (let c = 0; c < s; c++) {
            const s = (0, n.from)(e[c]);
            let l = !1;
            s.subscribe((0, n.operate)({
              destination: r,
              next: e => {
                o[c] = e, l || (l = !0, a--), a || r.next(t(Array.from(o)));
              },
              complete: () => {
                --i || r.complete();
              }
            }));
          }
        };
      }
      t.combineLatest = function (e, t) {
        const r = (0, s.arrayOrObject)(e);
        if (!r) throw new TypeError("sources must be an array or object");
        const {
          args: l,
          keys: u
        } = r;
        return 0 === l.length ? a.EMPTY : new n.Observable(c(l, u ? e => (0, i.createObject)(u, e) : t ? e => t(...e) : o.identity));
      }, t.combineLatestInit = c;
    },
    76409(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.concat = void 0;
      const n = r(51078),
        s = r(3006),
        o = r(25619),
        i = r(69880);
      t.concat = function (...e) {
        const t = (0, o.popScheduler)(e);
        return (0, s.concatAll)()(t ? (0, i.scheduled)(e, t) : (0, n.from)(e));
      };
    },
    36123(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.connectable = void 0;
      const n = r(83043),
        s = r(51078),
        o = r(33737),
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
        let c = n();
        const l = new s.Observable(e => c.subscribe(e));
        return l.connect = () => (r && !r.closed || (r = (0, o.defer)(() => e).subscribe(c), a && r.add(() => c = n())), r), l;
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
        s = r(19034),
        o = r(98019);
      function i(e) {
        return new n.Observable(t => {
          const r = e || s.performanceTimestampProvider,
            n = r.now();
          let i = 0;
          const a = () => {
            t.closed || (i = o.animationFrameProvider.requestAnimationFrame(s => {
              i = 0;
              const o = r.now();
              t.next({
                timestamp: e ? o : s,
                elapsed: o - n
              }), a();
            }));
          };
          return a(), () => {
            i && o.animationFrameProvider.cancelAnimationFrame(i);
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
        s = r(6800),
        o = r(25619),
        i = r(65683),
        a = r(60845),
        c = r(50231);
      t.forkJoin = function (...e) {
        const t = (0, o.popResultSelector)(e),
          {
            args: r,
            keys: l
          } = (0, s.argsArgArrayOrObject)(e),
          u = new n.Observable(e => {
            const {
              length: t
            } = r;
            if (!t) return void e.complete();
            const s = new Array(t);
            let o = t,
              i = t;
            for (let u = 0; u < t; u++) {
              let t = !1;
              (0, n.from)(r[u]).subscribe((0, n.operate)({
                destination: e,
                next: e => {
                  t || (t = !0, i--), s[u] = e;
                },
                complete: () => o--,
                finalize: () => {
                  o && t || (0 === i ? (e.next(l ? (0, a.createObject)(l, s) : s), e.complete()) : e.error(new c.EmptyError()));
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
        s = r(65683),
        o = ["addListener", "removeListener"],
        i = ["addEventListener", "removeEventListener"],
        a = ["on", "off"];
      function c(e, t, r, n, s) {
        const [c, p] = d(m = r) ? i : l(m) ? o : u(m) ? a : [];
        var m;
        if (!c || !p) throw new TypeError("Invalid event target");
        r[c](n, e, s), t.add(() => r[p](n, e, s));
      }
      function l(e) {
        return (0, n.isFunction)(e.addListener) && (0, n.isFunction)(e.removeListener);
      }
      function u(e) {
        return (0, n.isFunction)(e.on) && (0, n.isFunction)(e.off);
      }
      function d(e) {
        return (0, n.isFunction)(e.addEventListener) && (0, n.isFunction)(e.removeEventListener);
      }
      t.fromEvent = function e(t, r, o, i) {
        if ((0, n.isFunction)(o) && (i = o, o = void 0), i) return (0, s.mapOneOrManyArgs)(i)(e(t, r, o));
        const a = l(t) || u(t) || d(t);
        if (!a && !(0, n.isArrayLike)(t)) throw new TypeError("Invalid event target");
        return new n.Observable(e => {
          const n = (...t) => e.next(1 < t.length ? t : t[0]);
          if (a) c(n, e, t, r, o);else for (let s = 0; s < t.length && !e.closed; s++) {
            const i = t[s];
            c(n, e, i, r, o);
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
        s = r(65683);
      t.fromEventPattern = function e(t, r, o) {
        return o ? (0, s.mapOneOrManyArgs)(o)(e(t, r)) : new n.Observable(e => {
          const s = (...t) => e.next(1 === t.length ? t[0] : t),
            o = t(s);
          return (0, n.isFunction)(r) ? () => r(s, o) : void 0;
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
        s = r(82901),
        o = r(33737),
        i = r(17096);
      t.generate = function (e, t, r, a, c) {
        let l, u;
        function* d() {
          for (let e = u; !t || t(e); e = r(e)) yield l(e);
        }
        return 1 === arguments.length ? {
          initialState: u,
          condition: t,
          iterate: r,
          resultSelector: l = n.identity,
          scheduler: c
        } = e : (u = e, !a || (0, s.isScheduler)(a) ? (l = n.identity, c = a) : l = a), (0, o.defer)(c ? () => (0, i.scheduleIterable)(d(), c) : d);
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
        s = r(80444);
      t.interval = function (e = 0, t = n.asyncScheduler) {
        return e < 0 && (e = 0), (0, s.timer)(e, e, t);
      };
    },
    8897(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.merge = void 0;
      const n = r(51078),
        s = r(6102),
        o = r(744),
        i = r(25619),
        a = r(69880);
      t.merge = function (...e) {
        const t = (0, i.popScheduler)(e),
          r = (0, i.popNumber)(e, 1 / 0),
          c = e;
        return c.length ? 1 === c.length ? (0, n.from)(c[0]) : (0, s.mergeAll)(r)(t ? (0, a.scheduled)(c, t) : (0, n.from)(c)) : o.EMPTY;
      };
    },
    44143(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NEVER = void 0;
      const n = r(51078),
        s = r(64462);
      t.NEVER = new n.Observable(s.noop);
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
        s = r(79031),
        o = r(64462);
      t.onErrorResumeNext = function (...e) {
        const t = (0, s.argsOrArgArray)(e);
        return new n.Observable(e => {
          let r = 0;
          const s = () => {
            if (r < t.length) {
              let i;
              try {
                i = (0, n.from)(t[r++]);
              } catch (e) {
                return void s();
              }
              const a = (0, n.operate)({
                destination: e,
                error: o.noop,
                complete: o.noop
              });
              i.subscribe(a), a.add(s);
            } else e.complete();
          };
          s();
        });
      };
    },
    37299(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.partition = void 0;
      const n = r(87029),
        s = r(4591),
        o = r(51078);
      t.partition = function (e, t, r) {
        return [(0, s.filter)(t, r)((0, o.from)(e)), (0, s.filter)((0, n.not)(t, r))((0, o.from)(e))];
      };
    },
    20240(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.raceInit = t.race = void 0;
      const n = r(51078),
        s = r(79031);
      function o(e) {
        return t => {
          let r = [];
          for (let s = 0; r && !t.closed && s < e.length; s++) r.push((0, n.from)(e[s]).subscribe((0, n.operate)({
            destination: t,
            next: e => {
              if (r) {
                for (let e = 0; e < r.length; e++) e !== s && r[e].unsubscribe();
                r = null;
              }
              t.next(e);
            }
          })));
        };
      }
      t.race = function (...e) {
        return 1 === (e = (0, s.argsOrArgArray)(e)).length ? (0, n.from)(e[0]) : new n.Observable(o(e));
      }, t.raceInit = o;
    },
    96352(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.range = void 0;
      const n = r(51078),
        s = r(744),
        o = r(55830);
      t.range = function (e, t, r) {
        if (null == t && (t = e, e = 0), t <= 0) return s.EMPTY;
        const i = t + e;
        return new n.Observable(r ? t => {
          let n = e;
          const s = () => {
            n < i ? (t.next(n++), t.closed || (0, o.executeSchedule)(t, r, s)) : t.complete();
          };
          (0, o.executeSchedule)(t, r, s);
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
        s = r(2665),
        o = r(82901),
        i = r(97842),
        a = r(55830);
      t.timer = function (e = 0, t, r = s.asyncScheduler) {
        let c = -1;
        return null != t && ((0, o.isScheduler)(t) ? r = t : c = t), new n.Observable(t => {
          let n = (0, i.isValidDate)(e) ? +e - r.now() : e;
          n < 0 && (n = 0);
          let s = 0;
          return (0, a.executeSchedule)(t, r, () => {
            t.next(s++), 0 <= c ? (0, a.executeSchedule)(t, r, () => {
              t.next(s++);
            }, c, !0) : t.complete();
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
        s = r(744);
      t.using = function (e, t) {
        return new n.Observable(r => {
          const o = e(),
            i = t(o);
          return (i ? (0, n.from)(i) : s.EMPTY).subscribe(r), () => {
            o && o.unsubscribe();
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
        s = r(79031),
        o = r(744),
        i = r(25619);
      t.zip = function (...e) {
        const t = (0, i.popResultSelector)(e),
          r = (0, s.argsOrArgArray)(e);
        return r.length ? new n.Observable(e => {
          let s = r.map(() => []),
            o = r.map(() => !1);
          e.add(() => {
            s = o = null;
          });
          for (let i = 0; !e.closed && i < r.length; i++) (0, n.from)(r[i]).subscribe((0, n.operate)({
            destination: e,
            next: r => {
              if (s[i].push(r), s.every(e => e.length)) {
                const r = s.map(e => e.shift());
                e.next(t ? t(...r) : r), s.some((e, t) => !e.length && o[t]) && e.complete();
              }
            },
            complete: () => {
              o[i] = !0, !s[i].length && e.complete();
            }
          }));
          return () => {
            s = o = null;
          };
        }) : o.EMPTY;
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
          let s = !1,
            o = null,
            i = null,
            a = !1;
          const c = () => {
              if (i?.unsubscribe(), i = null, s) {
                s = !1;
                const e = o;
                o = null, r.next(e);
              }
              a && r.complete();
            },
            l = () => {
              i = null, a && r.complete();
            };
          t.subscribe((0, n.operate)({
            destination: r,
            next: t => {
              s = !0, o = t, i || (0, n.from)(e(t)).subscribe(i = (0, n.operate)({
                destination: r,
                next: c,
                complete: l
              }));
            },
            complete: () => {
              a = !0, (!s || !i || i.closed) && r.complete();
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
        s = r(72698),
        o = r(80444);
      t.auditTime = function (e, t = n.asyncScheduler) {
        return (0, s.audit)(() => (0, o.timer)(e, t));
      };
    }