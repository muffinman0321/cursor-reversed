41334(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.sampleTime = void 0;
      const n = r(2665),
        o = r(22227),
        s = r(14952);
      t.sampleTime = function (e, t = n.asyncScheduler) {
        return (0, o.sample)((0, s.interval)(e, t));
      };
    },
    54480(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.scan = void 0;
      const n = r(51078),
        o = r(19904);
      t.scan = function (e, t) {
        const r = arguments.length >= 2;
        return s => new n.Observable(n => (0, o.scanInternals)(e, t, r, !0, !1, s, n));
      };
    },
    19904(e, t, r) {
      "use strict";

      t.scanInternals = void 0;
      const n = r(51078);
      t.scanInternals = function (e, t, r, o, s, i, a) {
        let l = r,
          c = t,
          u = 0;
        i.subscribe((0, n.operate)({
          destination: a,
          next: t => {
            const r = u++;
            c = l ? e(c, t, r) : (l = !0, t), o && a.next(c);
          },
          complete: s ? () => {
            l && a.next(c), a.complete();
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
        return r => new n.Observable(o => {
          const s = {
              buffer: [],
              complete: !1
            },
            i = {
              buffer: [],
              complete: !1
            },
            a = e => {
              o.next(e), o.complete();
            },
            l = (e, r) => {
              const s = (0, n.operate)({
                destination: o,
                next: n => {
                  const {
                    buffer: o,
                    complete: s
                  } = r;
                  0 === o.length ? s ? a(!1) : e.buffer.push(n) : !t(n, o.shift()) && a(!1);
                },
                complete: () => {
                  e.complete = !0;
                  const {
                    complete: t,
                    buffer: n
                  } = r;
                  t && a(0 === n.length), s?.unsubscribe();
                }
              });
              return s;
            };
          r.subscribe(l(s, i)), (0, n.from)(e).subscribe(l(i, s));
        });
      };
    },
    33054(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.share = void 0;
      const n = r(51078),
        o = r(83043);
      function s(e, t, ...r) {
        if (!0 === t) return void e();
        if (!1 === t) return;
        const o = new n.Subscriber({
          next: () => {
            o.unsubscribe(), e();
          }
        });
        return (0, n.from)(t(...r)).subscribe(o);
      }
      t.share = function (e = {}) {
        const {
          connector: t = () => new o.Subject(),
          resetOnError: r = !0,
          resetOnComplete: i = !0,
          resetOnRefCountZero: a = !0
        } = e;
        return e => {
          let o,
            l,
            c,
            u = 0,
            d = !1,
            p = !1;
          const h = () => {
              l?.unsubscribe(), l = void 0;
            },
            m = () => {
              h(), o = c = void 0, d = p = !1;
            },
            f = () => {
              const e = o;
              m(), e?.unsubscribe();
            };
          return new n.Observable(g => {
            u++, p || d || h();
            const y = c = c ?? t();
            g.add(() => {
              u--, 0 !== u || p || d || (l = s(f, a));
            }), y.subscribe(g), !o && u > 0 && (o = new n.Subscriber({
              next: e => y.next(e),
              error: e => {
                p = !0, h(), l = s(m, r, e), y.error(e);
              },
              complete: () => {
                d = !0, h(), l = s(m, i), y.complete();
              }
            }), (0, n.from)(e).subscribe(o));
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
        o = r(33054);
      t.shareReplay = function (e, t, r) {
        let s,
          i = !1;
        return e && "object" == typeof e ? {
          bufferSize: s = 1 / 0,
          windowTime: t = 1 / 0,
          refCount: i = !1,
          scheduler: r
        } = e : s = e ?? 1 / 0, (0, o.share)({
          connector: () => new n.ReplaySubject(s, t, r),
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
        o = r(50231),
        s = r(55841),
        i = r(65007);
      t.single = function (e) {
        return t => new n.Observable(r => {
          let a,
            l = !1,
            c = !1,
            u = 0;
          t.subscribe((0, n.operate)({
            destination: r,
            next: n => {
              c = !0, e && !e(n, u++, t) || (l && r.error(new s.SequenceError("Too many matching values")), l = !0, a = n);
            },
            complete: () => {
              l ? (r.next(a), r.complete()) : r.error(c ? new i.NotFoundError("No matching values") : new o.EmptyError());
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
        o = r(51078);
      t.skipLast = function (e) {
        return e <= 0 ? n.identity : t => new o.Observable(r => {
          let n = new Array(e),
            s = 0;
          return t.subscribe((0, o.operate)({
            destination: r,
            next: t => {
              const o = s++;
              if (o < e) n[o] = t;else {
                const s = o % e,
                  i = n[s];
                n[s] = t, r.next(i);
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
        o = r(64462);
      t.skipUntil = function (e) {
        return t => new n.Observable(r => {
          let s = !1;
          const i = (0, n.operate)({
            destination: r,
            next: () => {
              i?.unsubscribe(), s = !0;
            },
            complete: o.noop
          });
          (0, n.from)(e).subscribe(i), t.subscribe((0, n.operate)({
            destination: r,
            next: e => s && r.next(e)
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
          let o = !1,
            s = 0;
          t.subscribe((0, n.operate)({
            destination: r,
            next: t => (o || (o = !e(t, s++))) && r.next(t)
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
        o = r(44896);
      t.switchAll = function () {
        return (0, n.switchMap)(o.identity);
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
          let o = null,
            s = 0,
            i = !1;
          const a = () => i && !o && r.complete();
          t.subscribe((0, n.operate)({
            destination: r,
            next: t => {
              o?.unsubscribe();
              const i = s++;
              (0, n.from)(e(t, i)).subscribe(o = (0, n.operate)({
                destination: r,
                complete: () => {
                  o = null, a();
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
        o = r(51078);
      t.switchScan = function (e, t) {
        return r => new o.Observable(s => {
          let i = t;
          return (0, n.switchMap)((t, r) => e(i, t, r))(r).subscribe((0, o.operate)({
            destination: s,
            next: e => {
              i = e, s.next(e);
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
        o = r(51078);
      t.take = function (e) {
        return e <= 0 ? () => n.EMPTY : t => new o.Observable(r => {
          let n = 0;
          const s = (0, o.operate)({
            destination: r,
            next: t => {
              ++n < e ? r.next(t) : (s.unsubscribe(), r.next(t), r.complete());
            }
          });
          t.subscribe(s);
        });
      };
    },
    13786(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.takeLast = void 0;
      const n = r(744),
        o = r(51078);
      t.takeLast = function (e) {
        return e <= 0 ? () => n.EMPTY : t => new o.Observable(r => {
          let n = new Array(e),
            s = 0;
          t.subscribe((0, o.operate)({
            destination: r,
            next: t => {
              n[s++ % e] = t;
            },
            complete: () => {
              const t = e <= s ? s : 0,
                o = Math.min(e, s);
              for (let s = 0; s < o; s++) r.next(n[(t + s) % e]);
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
        o = r(64462);
      t.takeUntil = function (e) {
        return t => new n.Observable(r => {
          (0, n.from)(e).subscribe((0, n.operate)({
            destination: r,
            next: () => r.complete(),
            complete: o.noop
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
        return r => new n.Observable(o => {
          let s = 0;
          const i = (0, n.operate)({
            destination: o,
            next: r => {
              e(r, s++) ? o.next(r) : (i.unsubscribe(), t && o.next(r), o.complete());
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
        o = r(44896);
      t.tap = function (e) {
        const t = (0, n.isFunction)(e) ? {
          next: e
        } : e;
        return t ? e => new n.Observable(r => {
          t.subscribe?.();
          let o = !0;
          e.subscribe((0, n.operate)({
            destination: r,
            next: e => {
              t.next?.(e), r.next(e);
            },
            error: e => {
              o = !1, t.error?.(e), r.error(e);
            },
            complete: () => {
              o = !1, t.complete?.(), r.complete();
            },
            finalize: () => {
              o && t.unsubscribe?.(), t.finalize?.();
            }
          }));
        }) : o.identity;
      };
    },
    28733(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.throttle = void 0;
      const n = r(51078);
      t.throttle = function (e, t) {
        return r => new n.Observable(o => {
          const {
            leading: s = !0,
            trailing: i = !1
          } = t ?? {};
          let a = !1,
            l = null,
            c = null,
            u = !1;
          const d = () => {
              c?.unsubscribe(), c = null, i && (m(), u && o.complete());
            },
            p = () => {
              c = null, u && o.complete();
            },
            h = t => c = (0, n.from)(e(t)).subscribe((0, n.operate)({
              destination: o,
              next: d,
              complete: p
            })),
            m = () => {
              if (a) {
                a = !1;
                const e = l;
                l = null, o.next(e), !u && h(e);
              }
            };
          r.subscribe((0, n.operate)({
            destination: o,
            next: e => {
              a = !0, l = e, (!c || c.closed) && (s ? m() : h(e));
            },
            complete: () => {
              u = !0, (!(i && a && c) || c.closed) && o.complete();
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
        o = r(28733),
        s = r(80444);
      t.throttleTime = function (e, t = n.asyncScheduler, r) {
        const i = (0, s.timer)(e, t);
        return (0, o.throttle)(() => i, r);
      };
    },
    28613(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.throwIfEmpty = void 0;
      const n = r(50231),
        o = r(51078);
      function s() {
        return new n.EmptyError();
      }
      t.throwIfEmpty = function (e = s) {
        return t => new o.Observable(r => {
          let n = !1;
          t.subscribe((0, o.operate)({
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
        o = r(51078);
      t.timeInterval = function (e = n.asyncScheduler) {
        return t => new o.Observable(r => {
          let n = e.now();
          t.subscribe((0, o.operate)({
            destination: r,
            next: t => {
              const o = e.now(),
                i = o - n;
              n = o, r.next(new s(t, i));
            }
          }));
        });
      };
      class s {
        value;
        interval;
        constructor(e, t) {
          this.value = e, this.interval = t;
        }
      }
      t.TimeInterval = s;
    },
    22402(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.timeout = t.TimeoutError = void 0;
      const n = r(2665),
        o = r(97842),
        s = r(51078),
        i = r(55830);
      class a extends Error {
        info;
        constructor(e = null) {
          super("Timeout has occurred"), this.info = e, this.name = "TimeoutError";
        }
      }
      function l(e) {
        throw new a(e);
      }
      t.TimeoutError = a, t.timeout = function (e, t) {
        const {
          first: r,
          each: a,
          with: c = l,
          scheduler: u = t ?? n.asyncScheduler,
          meta: d = null
        } = (0, o.isValidDate)(e) ? {
          first: e
        } : "number" == typeof e ? {
          each: e
        } : e;
        if (null == r && null == a) throw new TypeError("No timeout provided.");
        return e => new s.Observable(t => {
          let n,
            o,
            l = null,
            p = 0;
          const h = e => {
            o = (0, i.executeSchedule)(t, u, () => {
              try {
                n.unsubscribe(), (0, s.from)(c({
                  meta: d,
                  lastValue: l,
                  seen: p
                })).subscribe(t);
              } catch (e) {
                t.error(e);
              }
            }, e);
          };
          n = e.subscribe((0, s.operate)({
            destination: t,
            next: e => {
              o?.unsubscribe(), p++, t.next(l = e), a > 0 && h(a);
            },
            finalize: () => {
              o?.unsubscribe(), l = null;
            }
          })), !p && h(null != r ? "number" == typeof r ? r : +r - u.now() : a);
        });
      };
    },
    5310(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.timeoutWith = void 0;
      const n = r(2665),
        o = r(97842),
        s = r(22402);
      t.timeoutWith = function (e, t, r) {
        let i, a, l;
        if (r = r ?? n.asyncScheduler, (0, o.isValidDate)(e) ? i = e : "number" == typeof e && (a = e), !t) throw new TypeError("No observable provided to switch to");
        if (l = () => t, null == i && null == a) throw new TypeError("No timeout provided.");
        return (0, s.timeout)({
          first: i,
          each: a,
          scheduler: r,
          with: l
        });
      };
    },
    50793(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.timestamp = void 0;
      const n = r(86256),
        o = r(38143);
      t.timestamp = function (e = n.dateTimestampProvider) {
        return (0, o.map)(t => ({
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
        o = r(51078),
        s = (e, t) => (e.push(t), e);
      t.toArray = function () {
        return e => new o.Observable(t => {
          (0, n.reduce)(s, [])(e).subscribe(t);
        });
      };
    },
    86661(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.window = void 0;
      const n = r(51078),
        o = r(83043),
        s = r(64462);
      t.window = function (e) {
        return t => new n.Observable(r => {
          let i = new o.Subject();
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
              i.complete(), r.next(i = new o.Subject());
            },
            complete: s.noop,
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
        o = r(83043);
      t.windowCount = function (e, t = 0) {
        const r = t > 0 ? t : e;
        return t => new n.Observable(s => {
          let i = [new o.Subject()],
            a = [],
            l = 0;
          s.next(i[0].asObservable()), t.subscribe((0, n.operate)({
            destination: s,
            next: t => {
              for (const e of i) e.next(t);
              const n = l - e + 1;
              if (n >= 0 && n % r == 0 && i.shift().complete(), ++l % r == 0) {
                const e = new o.Subject();
                i.push(e), s.next(e.asObservable());
              }
            },
            error: e => {
              for (; i.length > 0;) i.shift().error(e);
              s.error(e);
            },
            complete: () => {
              for (; i.length > 0;) i.shift().complete();
              s.complete();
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
        o = r(2665),
        s = r(51078),
        i = r(75143),
        a = r(25619),
        l = r(55830);
      t.windowTime = function (e, ...t) {
        const r = (0, a.popScheduler)(t) ?? o.asyncScheduler,
          c = t[0] ?? null,
          u = t[1] || 1 / 0;
        return t => new s.Observable(o => {
          let a = [],
            d = !1;
          const p = e => {
              const {
                window: t,
                subs: r
              } = e;
              t.complete(), r.unsubscribe(), (0, i.arrRemove)(a, e), d && h();
            },
            h = () => {
              if (a) {
                const t = new s.Subscription();
                o.add(t);
                const i = new n.Subject(),
                  c = {
                    window: i,
                    subs: t,
                    seen: 0
                  };
                a.push(c), o.next(i.asObservable()), (0, l.executeSchedule)(t, r, () => p(c), e);
              }
            };
          null !== c && c >= 0 ? (0, l.executeSchedule)(o, r, h, c, !0) : d = !0, h();
          const m = e => a.slice().forEach(e),
            f = e => {
              m(({
                window: t
              }) => e(t)), e(o), o.unsubscribe();
            };
          return t.subscribe((0, s.operate)({
            destination: o,
            next: e => {
              m(t => {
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
        o = r(83043),
        s = r(64462),
        i = r(75143);
      t.windowToggle = function (e, t) {
        return r => new n.Observable(a => {
          const l = [],
            c = e => {
              for (; 0 < l.length;) l.shift().error(e);
              a.error(e);
            };
          (0, n.from)(e).subscribe((0, n.operate)({
            destination: a,
            next: e => {
              const r = new o.Subject();
              l.push(r);
              const u = new n.Subscription();
              let d;
              try {
                d = (0, n.from)(t(e));
              } catch (e) {
                return void c(e);
              }
              a.next(r), u.add(d.subscribe((0, n.operate)({
                destination: a,
                next: () => {
                  (0, i.arrRemove)(l, r), r.complete(), u.unsubscribe();
                },
                error: c,
                complete: s.noop
              })));
            },
            complete: s.noop
          })), r.subscribe((0, n.operate)({
            destination: a,
            next: e => {
              const t = l.slice();
              for (const r of t) r.next(e);
            },
            error: c,
            complete: () => {
              for (; 0 < l.length;) l.shift().complete();
              a.complete();
            },
            finalize: () => {
              for (; 0 < l.length;) l.shift().unsubscribe();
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
        o = r(83043),
        s = r(64462);
      t.windowWhen = function (e) {
        return t => new n.Observable(r => {
          let i, a;
          const l = e => {
              i.error(e), r.error(e);
            },
            c = () => {
              let t;
              a?.unsubscribe(), i?.complete(), i = new o.Subject(), r.next(i.asObservable());
              try {
                t = (0, n.from)(e());
              } catch (e) {
                return void l(e);
              }
              t.subscribe(a = (0, n.operate)({
                destination: r,
                next: c,
                error: l,
                complete: s.noop
              }));
            };
          c(), t.subscribe((0, n.operate)({
            destination: r,
            next: e => i.next(e),
            error: l,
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
        o = r(44896),
        s = r(64462),
        i = r(25619);
      t.withLatestFrom = function (...e) {
        const t = (0, i.popResultSelector)(e);
        return r => new n.Observable(i => {
          const a = e.length,
            l = new Array(a);
          let c = e.map(() => !1),
            u = !1;
          for (let t = 0; t < a; t++) (0, n.from)(e[t]).subscribe((0, n.operate)({
            destination: i,
            next: e => {
              l[t] = e, u || c[t] || (c[t] = !0, (u = c.every(o.identity)) && (c = null));
            },
            complete: s.noop
          }));
          r.subscribe((0, n.operate)({
            destination: i,
            next: e => {
              if (u) {
                const r = [e, ...l];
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
        o = r(33398);
      t.zipAll = function (e) {
        return (0, o.joinAllInternals)(n.zip, e);
      };
    },
    88634(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.zipWith = void 0;
      const n = r(51078),
        o = r(39190);
      t.zipWith = function (...e) {
        return t => new n.Observable(r => {
          (0, o.zip)(t, ...e).subscribe(r);
        });
      };
    },
    48553(e, t, r) {
      "use strict";

      t.scheduleArray = void 0;
      const n = r(51078),
        o = r(55830);
      t.scheduleArray = function (e, t) {
        return new n.Observable(r => {
          let n = 0;
          const s = () => {
            n === e.length ? r.complete() : (r.next(e[n++]), (0, o.executeSchedule)(r, t, s));
          };
          return (0, o.executeSchedule)(r, t, s);
        });
      };
    },
    42534(e, t, r) {
      "use strict";

      t.scheduleAsyncIterable = void 0;
      const n = r(51078),
        o = r(55830);
      t.scheduleAsyncIterable = function (e, t) {
        if (!e) throw new Error("Iterable cannot be null");
        return new n.Observable(r => {
          (0, o.executeSchedule)(r, t, () => {
            const n = e[Symbol.asyncIterator]();
            (0, o.executeSchedule)(r, t, () => {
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
        o = r(35292),
        s = r(55830);
      t.scheduleIterable = function (e, t) {
        return new n.Observable(r => {
          let i;
          return (0, s.executeSchedule)(r, t, () => {
            i = e[o.iterator](), (0, s.executeSchedule)(r, t, () => {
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
        o = r(36448),
        s = r(54464);
      t.scheduleObservable = function (e, t) {
        return (0, n.from)(e).pipe((0, s.subscribeOn)(t), (0, o.observeOn)(t));
      };
    },
    79205(e, t, r) {
      "use strict";

      t.schedulePromise = void 0;
      const n = r(51078),
        o = r(36448),
        s = r(54464);
      t.schedulePromise = function (e, t) {
        return (0, n.from)(e).pipe((0, s.subscribeOn)(t), (0, o.observeOn)(t));
      };
    },
    57081(e, t, r) {
      "use strict";

      t.scheduleReadableStreamLike = void 0;
      const n = r(51078),
        o = r(42534);
      t.scheduleReadableStreamLike = function (e, t) {
        return (0, o.scheduleAsyncIterable)((0, n.readableStreamLikeToAsyncGenerator)(e), t);
      };
    },
    69880(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.scheduled = void 0;
      const n = r(31855),
        o = r(79205),
        s = r(48553),
        i = r(17096),
        a = r(42534),
        l = r(51078),
        c = r(57081);
      t.scheduled = function (e, t) {
        switch ((0, l.getObservableInputType)(e)) {
          case l.ObservableInputType.Own:
          case l.ObservableInputType.InteropObservable:
            return (0, n.scheduleObservable)(e, t);
          case l.ObservableInputType.Promise:
            return (0, o.schedulePromise)(e, t);
          case l.ObservableInputType.ArrayLike:
            return (0, s.scheduleArray)(e, t);
          case l.ObservableInputType.Iterable:
            return (0, i.scheduleIterable)(e, t);
          case l.ObservableInputType.AsyncIterable:
            return (0, a.scheduleAsyncIterable)(e, t);
          case l.ObservableInputType.ReadableStreamLike:
            return (0, c.scheduleReadableStreamLike)(e, t);
        }
      };
    },
    62591(e, t, r) {
      "use strict";

      t.Action = void 0;
      const n = r(51078);
      class o extends n.Subscription {
        constructor(e, t) {
          super();
        }
        schedule(e, t = 0) {
          return this;
        }
      }
      t.Action = o;
    },
    61140(e, t, r) {
      "use strict";

      t.AnimationFrameAction = void 0;
      const n = r(69651),
        o = r(98019);
      class s extends n.AsyncAction {
        scheduler;
        work;
        constructor(e, t) {
          super(e, t), this.scheduler = e, this.work = t;
        }
        requestAsyncId(e, t, r = 0) {
          return null !== r && r > 0 ? super.requestAsyncId(e, t, r) : (e.actions.push(this), e._scheduled || (e._scheduled = o.animationFrameProvider.requestAnimationFrame(() => e.flush(void 0))));
        }
        recycleAsyncId(e, t, r = 0) {
          if (null != r ? r > 0 : this.delay > 0) return super.recycleAsyncId(e, t, r);
          const {
            actions: n
          } = e;
          null != t && n[n.length - 1]?.id !== t && (o.animationFrameProvider.cancelAnimationFrame(t), e._scheduled = void 0);
        }
      }
      t.AnimationFrameAction = s;
    },
    49309(e, t, r) {
      "use strict";

      t.AnimationFrameScheduler = void 0;
      const n = r(75488);
      class o extends n.AsyncScheduler {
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
      t.AnimationFrameScheduler = o;
    },
    58190(e, t, r) {
      "use strict";

      t.AsapAction = void 0;
      const n = r(69651),
        o = r(12997);
      class s extends n.AsyncAction {
        scheduler;
        work;
        constructor(e, t) {
          super(e, t), this.scheduler = e, this.work = t;
        }
        requestAsyncId(e, t, r = 0) {
          return null !== r && r > 0 ? super.requestAsyncId(e, t, r) : (e.actions.push(this), e._scheduled || (e._scheduled = o.immediateProvider.setImmediate(e.flush.bind(e, void 0))));
        }
        recycleAsyncId(e, t, r = 0) {
          if (null != r ? r > 0 : this.delay > 0) return super.recycleAsyncId(e, t, r);
          const {
            actions: n
          } = e;
          null != t && n[n.length - 1]?.id !== t && (o.immediateProvider.clearImmediate(t), e._scheduled === t && (e._scheduled = void 0));
        }
      }
      t.AsapAction = s;
    },
    35067(e, t, r) {
      "use strict";

      t.AsapScheduler = void 0;
      const n = r(75488);
      class o extends n.AsyncScheduler {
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
      t.AsapScheduler = o;
    }