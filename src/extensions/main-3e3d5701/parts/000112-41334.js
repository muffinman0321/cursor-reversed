41334(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.sampleTime = void 0;
      const n = r(2665),
        s = r(22227),
        o = r(14952);
      t.sampleTime = function (e, t = n.asyncScheduler) {
        return (0, s.sample)((0, o.interval)(e, t));
      };
    },
    54480(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.scan = void 0;
      const n = r(51078),
        s = r(19904);
      t.scan = function (e, t) {
        const r = arguments.length >= 2;
        return o => new n.Observable(n => (0, s.scanInternals)(e, t, r, !0, !1, o, n));
      };
    },
    19904(e, t, r) {
      "use strict";

      t.scanInternals = void 0;
      const n = r(51078);
      t.scanInternals = function (e, t, r, s, o, i, a) {
        let c = r,
          l = t,
          u = 0;
        i.subscribe((0, n.operate)({
          destination: a,
          next: t => {
            const r = u++;
            l = c ? e(l, t, r) : (c = !0, t), s && a.next(l);
          },
          complete: o ? () => {
            c && a.next(l), a.complete();
          } : void 0
        }));
      };
    },
    49782(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.sequenceEqual = void 0;
      const n = r(51078);
      t.sequenceEqual = function (e, t = (e, t) => e === t) {
        return r => new n.Observable(s => {
          const o = {
              buffer: [],
              complete: !1
            },
            i = {
              buffer: [],
              complete: !1
            },
            a = e => {
              s.next(e), s.complete();
            },
            c = (e, r) => {
              const o = (0, n.operate)({
                destination: s,
                next: n => {
                  const {
                    buffer: s,
                    complete: o
                  } = r;
                  0 === s.length ? o ? a(!1) : e.buffer.push(n) : !t(n, s.shift()) && a(!1);
                },
                complete: () => {
                  e.complete = !0;
                  const {
                    complete: t,
                    buffer: n
                  } = r;
                  t && a(0 === n.length), o?.unsubscribe();
                }
              });
              return o;
            };
          r.subscribe(c(o, i)), (0, n.from)(e).subscribe(c(i, o));
        });
      };
    },
    33054(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.share = void 0;
      const n = r(51078),
        s = r(83043);
      function o(e, t, ...r) {
        if (!0 === t) return void e();
        if (!1 === t) return;
        const s = new n.Subscriber({
          next: () => {
            s.unsubscribe(), e();
          }
        });
        return (0, n.from)(t(...r)).subscribe(s);
      }
      t.share = function (e = {}) {
        const {
          connector: t = () => new s.Subject(),
          resetOnError: r = !0,
          resetOnComplete: i = !0,
          resetOnRefCountZero: a = !0
        } = e;
        return e => {
          let s,
            c,
            l,
            u = 0,
            d = !1,
            p = !1;
          const m = () => {
              c?.unsubscribe(), c = void 0;
            },
            h = () => {
              m(), s = l = void 0, d = p = !1;
            },
            f = () => {
              const e = s;
              h(), e?.unsubscribe();
            };
          return new n.Observable(g => {
            u++, p || d || m();
            const y = l = l ?? t();
            g.add(() => {
              u--, 0 !== u || p || d || (c = o(f, a));
            }), y.subscribe(g), !s && u > 0 && (s = new n.Subscriber({
              next: e => y.next(e),
              error: e => {
                p = !0, m(), c = o(h, r, e), y.error(e);
              },
              complete: () => {
                d = !0, m(), c = o(h, i), y.complete();
              }
            }), (0, n.from)(e).subscribe(s));
          });
        };
      };
    },
    10109(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.shareReplay = void 0;
      const n = r(89482),
        s = r(33054);
      t.shareReplay = function (e, t, r) {
        let o,
          i = !1;
        return e && "object" == typeof e ? {
          bufferSize: o = 1 / 0,
          windowTime: t = 1 / 0,
          refCount: i = !1,
          scheduler: r
        } = e : o = e ?? 1 / 0, (0, s.share)({
          connector: () => new n.ReplaySubject(o, t, r),
          resetOnError: !0,
          resetOnComplete: !1,
          resetOnRefCountZero: i
        });
      };
    },
    28809(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.single = void 0;
      const n = r(51078),
        s = r(50231),
        o = r(55841),
        i = r(65007);
      t.single = function (e) {
        return t => new n.Observable(r => {
          let a,
            c = !1,
            l = !1,
            u = 0;
          t.subscribe((0, n.operate)({
            destination: r,
            next: n => {
              l = !0, e && !e(n, u++, t) || (c && r.error(new o.SequenceError("Too many matching values")), c = !0, a = n);
            },
            complete: () => {
              c ? (r.next(a), r.complete()) : r.error(l ? new i.NotFoundError("No matching values") : new s.EmptyError());
            }
          }));
        });
      };
    },
    63950(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.skip = void 0;
      const n = r(4591);
      t.skip = function (e) {
        return (0, n.filter)((t, r) => e <= r);
      };
    },
    53882(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.skipLast = void 0;
      const n = r(44896),
        s = r(51078);
      t.skipLast = function (e) {
        return e <= 0 ? n.identity : t => new s.Observable(r => {
          let n = new Array(e),
            o = 0;
          return t.subscribe((0, s.operate)({
            destination: r,
            next: t => {
              const s = o++;
              if (s < e) n[s] = t;else {
                const o = s % e,
                  i = n[o];
                n[o] = t, r.next(i);
              }
            }
          })), () => {
            n = null;
          };
        });
      };
    },
    22572(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.skipUntil = void 0;
      const n = r(51078),
        s = r(64462);
      t.skipUntil = function (e) {
        return t => new n.Observable(r => {
          let o = !1;
          const i = (0, n.operate)({
            destination: r,
            next: () => {
              i?.unsubscribe(), o = !0;
            },
            complete: s.noop
          });
          (0, n.from)(e).subscribe(i), t.subscribe((0, n.operate)({
            destination: r,
            next: e => o && r.next(e)
          }));
        });
      };
    },
    34609(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.skipWhile = void 0;
      const n = r(51078);
      t.skipWhile = function (e) {
        return t => new n.Observable(r => {
          let s = !1,
            o = 0;
          t.subscribe((0, n.operate)({
            destination: r,
            next: t => (s || (s = !e(t, o++))) && r.next(t)
          }));
        });
      };
    },
    84925(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.startWith = void 0;
      const n = r(51078);
      t.startWith = function (...e) {
        return t => new n.Observable(r => {
          (0, n.subscribeToArray)(e, (0, n.operate)({
            destination: r,
            complete: () => t.subscribe(r)
          }));
        });
      };
    },
    54464(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.subscribeOn = void 0;
      const n = r(51078);
      t.subscribeOn = function (e, t = 0) {
        return r => new n.Observable(n => {
          n.add(e.schedule(() => r.subscribe(n), t));
        });
      };
    },
    73110(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.switchAll = void 0;
      const n = r(20711),
        s = r(44896);
      t.switchAll = function () {
        return (0, n.switchMap)(s.identity);
      };
    },
    20711(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.switchMap = void 0;
      const n = r(51078);
      t.switchMap = function (e) {
        return t => new n.Observable(r => {
          let s = null,
            o = 0,
            i = !1;
          const a = () => i && !s && r.complete();
          t.subscribe((0, n.operate)({
            destination: r,
            next: t => {
              s?.unsubscribe();
              const i = o++;
              (0, n.from)(e(t, i)).subscribe(s = (0, n.operate)({
                destination: r,
                complete: () => {
                  s = null, a();
                }
              }));
            },
            complete: () => {
              i = !0, a();
            }
          }));
        });
      };
    },
    99402(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.switchMapTo = void 0;
      const n = r(20711);
      t.switchMapTo = function (e) {
        return (0, n.switchMap)(() => e);
      };
    },
    82120(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.switchScan = void 0;
      const n = r(20711),
        s = r(51078);
      t.switchScan = function (e, t) {
        return r => new s.Observable(o => {
          let i = t;
          return (0, n.switchMap)((t, r) => e(i, t, r))(r).subscribe((0, s.operate)({
            destination: o,
            next: e => {
              i = e, o.next(e);
            }
          })), () => {
            i = null;
          };
        });
      };
    },
    37742(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.take = void 0;
      const n = r(744),
        s = r(51078);
      t.take = function (e) {
        return e <= 0 ? () => n.EMPTY : t => new s.Observable(r => {
          let n = 0;
          const o = (0, s.operate)({
            destination: r,
            next: t => {
              ++n < e ? r.next(t) : (o.unsubscribe(), r.next(t), r.complete());
            }
          });
          t.subscribe(o);
        });
      };
    },
    13786(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.takeLast = void 0;
      const n = r(744),
        s = r(51078);
      t.takeLast = function (e) {
        return e <= 0 ? () => n.EMPTY : t => new s.Observable(r => {
          let n = new Array(e),
            o = 0;
          t.subscribe((0, s.operate)({
            destination: r,
            next: t => {
              n[o++ % e] = t;
            },
            complete: () => {
              const t = e <= o ? o : 0,
                s = Math.min(e, o);
              for (let o = 0; o < s; o++) r.next(n[(t + o) % e]);
              r.complete();
            },
            finalize: () => {
              n = null;
            }
          }));
        });
      };
    },
    99148(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.takeUntil = void 0;
      const n = r(51078),
        s = r(64462);
      t.takeUntil = function (e) {
        return t => new n.Observable(r => {
          (0, n.from)(e).subscribe((0, n.operate)({
            destination: r,
            next: () => r.complete(),
            complete: s.noop
          })), !r.closed && t.subscribe(r);
        });
      };
    },
    11185(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.takeWhile = void 0;
      const n = r(51078);
      t.takeWhile = function (e, t = !1) {
        return r => new n.Observable(s => {
          let o = 0;
          const i = (0, n.operate)({
            destination: s,
            next: r => {
              e(r, o++) ? s.next(r) : (i.unsubscribe(), t && s.next(r), s.complete());
            }
          });
          r.subscribe(i);
        });
      };
    },
    32044(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.tap = void 0;
      const n = r(51078),
        s = r(44896);
      t.tap = function (e) {
        const t = (0, n.isFunction)(e) ? {
          next: e
        } : e;
        return t ? e => new n.Observable(r => {
          t.subscribe?.();
          let s = !0;
          e.subscribe((0, n.operate)({
            destination: r,
            next: e => {
              t.next?.(e), r.next(e);
            },
            error: e => {
              s = !1, t.error?.(e), r.error(e);
            },
            complete: () => {
              s = !1, t.complete?.(), r.complete();
            },
            finalize: () => {
              s && t.unsubscribe?.(), t.finalize?.();
            }
          }));
        }) : s.identity;
      };
    },
    28733(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.throttle = void 0;
      const n = r(51078);
      t.throttle = function (e, t) {
        return r => new n.Observable(s => {
          const {
            leading: o = !0,
            trailing: i = !1
          } = t ?? {};
          let a = !1,
            c = null,
            l = null,
            u = !1;
          const d = () => {
              l?.unsubscribe(), l = null, i && (h(), u && s.complete());
            },
            p = () => {
              l = null, u && s.complete();
            },
            m = t => l = (0, n.from)(e(t)).subscribe((0, n.operate)({
              destination: s,
              next: d,
              complete: p
            })),
            h = () => {
              if (a) {
                a = !1;
                const e = c;
                c = null, s.next(e), !u && m(e);
              }
            };
          r.subscribe((0, n.operate)({
            destination: s,
            next: e => {
              a = !0, c = e, (!l || l.closed) && (o ? h() : m(e));
            },
            complete: () => {
              u = !0, (!(i && a && l) || l.closed) && s.complete();
            }
          }));
        });
      };
    },
    85320(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.throttleTime = void 0;
      const n = r(2665),
        s = r(28733),
        o = r(80444);
      t.throttleTime = function (e, t = n.asyncScheduler, r) {
        const i = (0, o.timer)(e, t);
        return (0, s.throttle)(() => i, r);
      };
    },
    28613(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.throwIfEmpty = void 0;
      const n = r(50231),
        s = r(51078);
      function o() {
        return new n.EmptyError();
      }
      t.throwIfEmpty = function (e = o) {
        return t => new s.Observable(r => {
          let n = !1;
          t.subscribe((0, s.operate)({
            destination: r,
            next: e => {
              n = !0, r.next(e);
            },
            complete: () => n ? r.complete() : r.error(e())
          }));
        });
      };
    },
    60409(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.TimeInterval = t.timeInterval = void 0;
      const n = r(2665),
        s = r(51078);
      t.timeInterval = function (e = n.asyncScheduler) {
        return t => new s.Observable(r => {
          let n = e.now();
          t.subscribe((0, s.operate)({
            destination: r,
            next: t => {
              const s = e.now(),
                i = s - n;
              n = s, r.next(new o(t, i));
            }
          }));
        });
      };
      class o {
        value;
        interval;
        constructor(e, t) {
          this.value = e, this.interval = t;
        }
      }
      t.TimeInterval = o;
    },
    22402(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.timeout = t.TimeoutError = void 0;
      const n = r(2665),
        s = r(97842),
        o = r(51078),
        i = r(55830);
      class a extends Error {
        info;
        constructor(e = null) {
          super("Timeout has occurred"), this.info = e, this.name = "TimeoutError";
        }
      }
      function c(e) {
        throw new a(e);
      }
      t.TimeoutError = a, t.timeout = function (e, t) {
        const {
          first: r,
          each: a,
          with: l = c,
          scheduler: u = t ?? n.asyncScheduler,
          meta: d = null
        } = (0, s.isValidDate)(e) ? {
          first: e
        } : "number" == typeof e ? {
          each: e
        } : e;
        if (null == r && null == a) throw new TypeError("No timeout provided.");
        return e => new o.Observable(t => {
          let n,
            s,
            c = null,
            p = 0;
          const m = e => {
            s = (0, i.executeSchedule)(t, u, () => {
              try {
                n.unsubscribe(), (0, o.from)(l({
                  meta: d,
                  lastValue: c,
                  seen: p
                })).subscribe(t);
              } catch (e) {
                t.error(e);
              }
            }, e);
          };
          n = e.subscribe((0, o.operate)({
            destination: t,
            next: e => {
              s?.unsubscribe(), p++, t.next(c = e), a > 0 && m(a);
            },
            finalize: () => {
              s?.unsubscribe(), c = null;
            }
          })), !p && m(null != r ? "number" == typeof r ? r : +r - u.now() : a);
        });
      };
    },
    5310(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.timeoutWith = void 0;
      const n = r(2665),
        s = r(97842),
        o = r(22402);
      t.timeoutWith = function (e, t, r) {
        let i, a, c;
        if (r = r ?? n.asyncScheduler, (0, s.isValidDate)(e) ? i = e : "number" == typeof e && (a = e), !t) throw new TypeError("No observable provided to switch to");
        if (c = () => t, null == i && null == a) throw new TypeError("No timeout provided.");
        return (0, o.timeout)({
          first: i,
          each: a,
          scheduler: r,
          with: c
        });
      };
    },
    50793(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.timestamp = void 0;
      const n = r(86256),
        s = r(38143);
      t.timestamp = function (e = n.dateTimestampProvider) {
        return (0, s.map)(t => ({
          value: t,
          timestamp: e.now()
        }));
      };
    },
    22471(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.toArray = void 0;
      const n = r(78339),
        s = r(51078),
        o = (e, t) => (e.push(t), e);
      t.toArray = function () {
        return e => new s.Observable(t => {
          (0, n.reduce)(o, [])(e).subscribe(t);
        });
      };
    },
    86661(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.window = void 0;
      const n = r(51078),
        s = r(83043),
        o = r(64462);
      t.window = function (e) {
        return t => new n.Observable(r => {
          let i = new s.Subject();
          r.next(i.asObservable());
          const a = e => {
            i.error(e), r.error(e);
          };
          return t.subscribe((0, n.operate)({
            destination: r,
            next: e => i?.next(e),
            complete: () => {
              i.complete(), r.complete();
            },
            error: a
          })), (0, n.from)(e).subscribe((0, n.operate)({
            destination: r,
            next: () => {
              i.complete(), r.next(i = new s.Subject());
            },
            complete: o.noop,
            error: a
          })), () => {
            i?.unsubscribe(), i = null;
          };
        });
      };
    },
    66842(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.windowCount = void 0;
      const n = r(51078),
        s = r(83043);
      t.windowCount = function (e, t = 0) {
        const r = t > 0 ? t : e;
        return t => new n.Observable(o => {
          let i = [new s.Subject()],
            a = [],
            c = 0;
          o.next(i[0].asObservable()), t.subscribe((0, n.operate)({
            destination: o,
            next: t => {
              for (const e of i) e.next(t);
              const n = c - e + 1;
              if (n >= 0 && n % r == 0 && i.shift().complete(), ++c % r == 0) {
                const e = new s.Subject();
                i.push(e), o.next(e.asObservable());
              }
            },
            error: e => {
              for (; i.length > 0;) i.shift().error(e);
              o.error(e);
            },
            complete: () => {
              for (; i.length > 0;) i.shift().complete();
              o.complete();
            },
            finalize: () => {
              a = null, i = null;
            }
          }));
        });
      };
    },
    31376(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.windowTime = void 0;
      const n = r(83043),
        s = r(2665),
        o = r(51078),
        i = r(75143),
        a = r(25619),
        c = r(55830);
      t.windowTime = function (e, ...t) {
        const r = (0, a.popScheduler)(t) ?? s.asyncScheduler,
          l = t[0] ?? null,
          u = t[1] || 1 / 0;
        return t => new o.Observable(s => {
          let a = [],
            d = !1;
          const p = e => {
              const {
                window: t,
                subs: r
              } = e;
              t.complete(), r.unsubscribe(), (0, i.arrRemove)(a, e), d && m();
            },
            m = () => {
              if (a) {
                const t = new o.Subscription();
                s.add(t);
                const i = new n.Subject(),
                  l = {
                    window: i,
                    subs: t,
                    seen: 0
                  };
                a.push(l), s.next(i.asObservable()), (0, c.executeSchedule)(t, r, () => p(l), e);
              }
            };
          null !== l && l >= 0 ? (0, c.executeSchedule)(s, r, m, l, !0) : d = !0, m();
          const h = e => a.slice().forEach(e),
            f = e => {
              h(({
                window: t
              }) => e(t)), e(s), s.unsubscribe();
            };
          return t.subscribe((0, o.operate)({
            destination: s,
            next: e => {
              h(t => {
                t.window.next(e), u <= ++t.seen && p(t);
              });
            },
            error: e => f(t => t.error(e)),
            complete: () => f(e => e.complete())
          })), () => {
            a = null;
          };
        });
      };
    },
    66349(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.windowToggle = void 0;
      const n = r(51078),
        s = r(83043),
        o = r(64462),
        i = r(75143);
      t.windowToggle = function (e, t) {
        return r => new n.Observable(a => {
          const c = [],
            l = e => {
              for (; 0 < c.length;) c.shift().error(e);
              a.error(e);
            };
          (0, n.from)(e).subscribe((0, n.operate)({
            destination: a,
            next: e => {
              const r = new s.Subject();
              c.push(r);
              const u = new n.Subscription();
              let d;
              try {
                d = (0, n.from)(t(e));
              } catch (e) {
                return void l(e);
              }
              a.next(r), u.add(d.subscribe((0, n.operate)({
                destination: a,
                next: () => {
                  (0, i.arrRemove)(c, r), r.complete(), u.unsubscribe();
                },
                error: l,
                complete: o.noop
              })));
            },
            complete: o.noop
          })), r.subscribe((0, n.operate)({
            destination: a,
            next: e => {
              const t = c.slice();
              for (const r of t) r.next(e);
            },
            error: l,
            complete: () => {
              for (; 0 < c.length;) c.shift().complete();
              a.complete();
            },
            finalize: () => {
              for (; 0 < c.length;) c.shift().unsubscribe();
            }
          }));
        });
      };
    },
    48885(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.windowWhen = void 0;
      const n = r(51078),
        s = r(83043),
        o = r(64462);
      t.windowWhen = function (e) {
        return t => new n.Observable(r => {
          let i, a;
          const c = e => {
              i.error(e), r.error(e);
            },
            l = () => {
              let t;
              a?.unsubscribe(), i?.complete(), i = new s.Subject(), r.next(i.asObservable());
              try {
                t = (0, n.from)(e());
              } catch (e) {
                return void c(e);
              }
              t.subscribe(a = (0, n.operate)({
                destination: r,
                next: l,
                error: c,
                complete: o.noop
              }));
            };
          l(), t.subscribe((0, n.operate)({
            destination: r,
            next: e => i.next(e),
            error: c,
            complete: () => {
              i.complete(), r.complete();
            },
            finalize: () => {
              a?.unsubscribe(), i = null;
            }
          }));
        });
      };
    },
    5826(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.withLatestFrom = void 0;
      const n = r(51078),
        s = r(44896),
        o = r(64462),
        i = r(25619);
      t.withLatestFrom = function (...e) {
        const t = (0, i.popResultSelector)(e);
        return r => new n.Observable(i => {
          const a = e.length,
            c = new Array(a);
          let l = e.map(() => !1),
            u = !1;
          for (let t = 0; t < a; t++) (0, n.from)(e[t]).subscribe((0, n.operate)({
            destination: i,
            next: e => {
              c[t] = e, u || l[t] || (l[t] = !0, (u = l.every(s.identity)) && (l = null));
            },
            complete: o.noop
          }));
          r.subscribe((0, n.operate)({
            destination: i,
            next: e => {
              if (u) {
                const r = [e, ...c];
                i.next(t ? t(...r) : r);
              }
            }
          }));
        });
      };
    },
    70235(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.zipAll = void 0;
      const n = r(39190),
        s = r(33398);
      t.zipAll = function (e) {
        return (0, s.joinAllInternals)(n.zip, e);
      };
    },
    88634(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.zipWith = void 0;
      const n = r(51078),
        s = r(39190);
      t.zipWith = function (...e) {
        return t => new n.Observable(r => {
          (0, s.zip)(t, ...e).subscribe(r);
        });
      };
    },
    48553(e, t, r) {
      "use strict";

      t.scheduleArray = void 0;
      const n = r(51078),
        s = r(55830);
      t.scheduleArray = function (e, t) {
        return new n.Observable(r => {
          let n = 0;
          const o = () => {
            n === e.length ? r.complete() : (r.next(e[n++]), (0, s.executeSchedule)(r, t, o));
          };
          return (0, s.executeSchedule)(r, t, o);
        });
      };
    },
    42534(e, t, r) {
      "use strict";

      t.scheduleAsyncIterable = void 0;
      const n = r(51078),
        s = r(55830);
      t.scheduleAsyncIterable = function (e, t) {
        if (!e) throw new Error("Iterable cannot be null");
        return new n.Observable(r => {
          (0, s.executeSchedule)(r, t, () => {
            const n = e[Symbol.asyncIterator]();
            (0, s.executeSchedule)(r, t, () => {
              n.next().then(e => {
                e.done ? r.complete() : r.next(e.value);
              });
            }, 0, !0);
          });
        });
      };
    },
    17096(e, t, r) {
      "use strict";

      t.scheduleIterable = void 0;
      const n = r(51078),
        s = r(35292),
        o = r(55830);
      t.scheduleIterable = function (e, t) {
        return new n.Observable(r => {
          let i;
          return (0, o.executeSchedule)(r, t, () => {
            i = e[s.iterator](), (0, o.executeSchedule)(r, t, () => {
              let e, t;
              try {
                ({
                  value: e,
                  done: t
                } = i.next());
              } catch (e) {
                return void r.error(e);
              }
              t ? r.complete() : r.next(e);
            }, 0, !0);
          }), () => (0, n.isFunction)(i?.return) && i.return();
        });
      };
    },
    31855(e, t, r) {
      "use strict";

      t.scheduleObservable = void 0;
      const n = r(51078),
        s = r(36448),
        o = r(54464);
      t.scheduleObservable = function (e, t) {
        return (0, n.from)(e).pipe((0, o.subscribeOn)(t), (0, s.observeOn)(t));
      };
    },
    79205(e, t, r) {
      "use strict";

      t.schedulePromise = void 0;
      const n = r(51078),
        s = r(36448),
        o = r(54464);
      t.schedulePromise = function (e, t) {
        return (0, n.from)(e).pipe((0, o.subscribeOn)(t), (0, s.observeOn)(t));
      };
    },
    57081(e, t, r) {
      "use strict";

      t.scheduleReadableStreamLike = void 0;
      const n = r(51078),
        s = r(42534);
      t.scheduleReadableStreamLike = function (e, t) {
        return (0, s.scheduleAsyncIterable)((0, n.readableStreamLikeToAsyncGenerator)(e), t);
      };
    },
    69880(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.scheduled = void 0;
      const n = r(31855),
        s = r(79205),
        o = r(48553),
        i = r(17096),
        a = r(42534),
        c = r(51078),
        l = r(57081);
      t.scheduled = function (e, t) {
        switch ((0, c.getObservableInputType)(e)) {
          case c.ObservableInputType.Own:
          case c.ObservableInputType.InteropObservable:
            return (0, n.scheduleObservable)(e, t);
          case c.ObservableInputType.Promise:
            return (0, s.schedulePromise)(e, t);
          case c.ObservableInputType.ArrayLike:
            return (0, o.scheduleArray)(e, t);
          case c.ObservableInputType.Iterable:
            return (0, i.scheduleIterable)(e, t);
          case c.ObservableInputType.AsyncIterable:
            return (0, a.scheduleAsyncIterable)(e, t);
          case c.ObservableInputType.ReadableStreamLike:
            return (0, l.scheduleReadableStreamLike)(e, t);
        }
      };
    },
    62591(e, t, r) {
      "use strict";

      t.Action = void 0;
      const n = r(51078);
      class s extends n.Subscription {
        constructor(e, t) {
          super();
        }
        schedule(e, t = 0) {
          return this;
        }
      }
      t.Action = s;
    },
    61140(e, t, r) {
      "use strict";

      t.AnimationFrameAction = void 0;
      const n = r(69651),
        s = r(98019);
      class o extends n.AsyncAction {
        scheduler;
        work;
        constructor(e, t) {
          super(e, t), this.scheduler = e, this.work = t;
        }
        requestAsyncId(e, t, r = 0) {
          return null !== r && r > 0 ? super.requestAsyncId(e, t, r) : (e.actions.push(this), e._scheduled || (e._scheduled = s.animationFrameProvider.requestAnimationFrame(() => e.flush(void 0))));
        }
        recycleAsyncId(e, t, r = 0) {
          if (null != r ? r > 0 : this.delay > 0) return super.recycleAsyncId(e, t, r);
          const {
            actions: n
          } = e;
          null != t && n[n.length - 1]?.id !== t && (s.animationFrameProvider.cancelAnimationFrame(t), e._scheduled = void 0);
        }
      }
      t.AnimationFrameAction = o;
    },
    49309(e, t, r) {
      "use strict";

      t.AnimationFrameScheduler = void 0;
      const n = r(75488);
      class s extends n.AsyncScheduler {
        flush(e) {
          this._active = !0;
          const t = this._scheduled;
          this._scheduled = void 0;
          const {
            actions: r
          } = this;
          let n;
          e = e || r.shift();
          do {
            if (n = e.execute(e.state, e.delay)) break;
          } while ((e = r[0]) && e.id === t && r.shift());
          if (this._active = !1, n) {
            for (; (e = r[0]) && e.id === t && r.shift();) e.unsubscribe();
            throw n;
          }
        }
      }
      t.AnimationFrameScheduler = s;
    },
    58190(e, t, r) {
      "use strict";

      t.AsapAction = void 0;
      const n = r(69651),
        s = r(12997);
      class o extends n.AsyncAction {
        scheduler;
        work;
        constructor(e, t) {
          super(e, t), this.scheduler = e, this.work = t;
        }
        requestAsyncId(e, t, r = 0) {
          return null !== r && r > 0 ? super.requestAsyncId(e, t, r) : (e.actions.push(this), e._scheduled || (e._scheduled = s.immediateProvider.setImmediate(e.flush.bind(e, void 0))));
        }
        recycleAsyncId(e, t, r = 0) {
          if (null != r ? r > 0 : this.delay > 0) return super.recycleAsyncId(e, t, r);
          const {
            actions: n
          } = e;
          null != t && n[n.length - 1]?.id !== t && (s.immediateProvider.clearImmediate(t), e._scheduled === t && (e._scheduled = void 0));
        }
      }
      t.AsapAction = o;
    },
    35067(e, t, r) {
      "use strict";

      t.AsapScheduler = void 0;
      const n = r(75488);
      class s extends n.AsyncScheduler {
        flush(e) {
          this._active = !0;
          const t = this._scheduled;
          this._scheduled = void 0;
          const {
            actions: r
          } = this;
          let n;
          e = e || r.shift();
          do {
            if (n = e.execute(e.state, e.delay)) break;
          } while ((e = r[0]) && e.id === t && r.shift());
          if (this._active = !1, n) {
            for (; (e = r[0]) && e.id === t && r.shift();) e.unsubscribe();
            throw n;
          }
        }
      }
      t.AsapScheduler = s;
    }