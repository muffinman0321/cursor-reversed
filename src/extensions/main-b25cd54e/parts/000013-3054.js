3054(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.share = void 0;
      const s = n(1078),
        o = n(3043);
      function r(e, a, ...n) {
        if (!0 === a) return void e();
        if (!1 === a) return;
        const o = new s.Subscriber({
          next: () => {
            o.unsubscribe(), e();
          }
        });
        return (0, s.from)(a(...n)).subscribe(o);
      }
      a.share = function (e = {}) {
        const {
          connector: a = () => new o.Subject(),
          resetOnError: n = !0,
          resetOnComplete: t = !0,
          resetOnRefCountZero: i = !0
        } = e;
        return e => {
          let o,
            m,
            l,
            d = 0,
            c = !1,
            T = !1;
          const p = () => {
              m?.unsubscribe(), m = void 0;
            },
            _ = () => {
              p(), o = l = void 0, c = T = !1;
            },
            k = () => {
              const e = o;
              _(), e?.unsubscribe();
            };
          return new s.Observable(u => {
            d++, T || c || p();
            const g = l = l ?? a();
            u.add(() => {
              d--, 0 !== d || T || c || (m = r(k, i));
            }), g.subscribe(u), !o && d > 0 && (o = new s.Subscriber({
              next: e => g.next(e),
              error: e => {
                T = !0, p(), m = r(_, n, e), g.error(e);
              },
              complete: () => {
                c = !0, p(), m = r(_, t), g.complete();
              }
            }), (0, s.from)(e).subscribe(o));
          });
        };
      };
    },
    109(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.shareReplay = void 0;
      const s = n(9482),
        o = n(3054);
      a.shareReplay = function (e, a, n) {
        let r,
          t = !1;
        return e && "object" == typeof e ? {
          bufferSize: r = 1 / 0,
          windowTime: a = 1 / 0,
          refCount: t = !1,
          scheduler: n
        } = e : r = e ?? 1 / 0, (0, o.share)({
          connector: () => new s.ReplaySubject(r, a, n),
          resetOnError: !0,
          resetOnComplete: !1,
          resetOnRefCountZero: t
        });
      };
    },
    8809(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.single = void 0;
      const s = n(1078),
        o = n(231),
        r = n(5841),
        t = n(5007);
      a.single = function (e) {
        return a => new s.Observable(n => {
          let i,
            m = !1,
            l = !1,
            d = 0;
          a.subscribe((0, s.operate)({
            destination: n,
            next: s => {
              l = !0, e && !e(s, d++, a) || (m && n.error(new r.SequenceError("Too many matching values")), m = !0, i = s);
            },
            complete: () => {
              m ? (n.next(i), n.complete()) : n.error(l ? new t.NotFoundError("No matching values") : new o.EmptyError());
            }
          }));
        });
      };
    },
    3950(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.skip = void 0;
      const s = n(4591);
      a.skip = function (e) {
        return (0, s.filter)((a, n) => e <= n);
      };
    },
    3882(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.skipLast = void 0;
      const s = n(4896),
        o = n(1078);
      a.skipLast = function (e) {
        return e <= 0 ? s.identity : a => new o.Observable(n => {
          let s = new Array(e),
            r = 0;
          return a.subscribe((0, o.operate)({
            destination: n,
            next: a => {
              const o = r++;
              if (o < e) s[o] = a;else {
                const r = o % e,
                  t = s[r];
                s[r] = a, n.next(t);
              }
            }
          })), () => {
            s = null;
          };
        });
      };
    },
    2572(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.skipUntil = void 0;
      const s = n(1078),
        o = n(4462);
      a.skipUntil = function (e) {
        return a => new s.Observable(n => {
          let r = !1;
          const t = (0, s.operate)({
            destination: n,
            next: () => {
              t?.unsubscribe(), r = !0;
            },
            complete: o.noop
          });
          (0, s.from)(e).subscribe(t), a.subscribe((0, s.operate)({
            destination: n,
            next: e => r && n.next(e)
          }));
        });
      };
    },
    4609(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.skipWhile = void 0;
      const s = n(1078);
      a.skipWhile = function (e) {
        return a => new s.Observable(n => {
          let o = !1,
            r = 0;
          a.subscribe((0, s.operate)({
            destination: n,
            next: a => (o || (o = !e(a, r++))) && n.next(a)
          }));
        });
      };
    },
    4925(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.startWith = void 0;
      const s = n(1078);
      a.startWith = function (...e) {
        return a => new s.Observable(n => {
          (0, s.subscribeToArray)(e, (0, s.operate)({
            destination: n,
            complete: () => a.subscribe(n)
          }));
        });
      };
    },
    4464(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.subscribeOn = void 0;
      const s = n(1078);
      a.subscribeOn = function (e, a = 0) {
        return n => new s.Observable(s => {
          s.add(e.schedule(() => n.subscribe(s), a));
        });
      };
    },
    3110(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.switchAll = void 0;
      const s = n(711),
        o = n(4896);
      a.switchAll = function () {
        return (0, s.switchMap)(o.identity);
      };
    },
    711(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.switchMap = void 0;
      const s = n(1078);
      a.switchMap = function (e) {
        return a => new s.Observable(n => {
          let o = null,
            r = 0,
            t = !1;
          const i = () => t && !o && n.complete();
          a.subscribe((0, s.operate)({
            destination: n,
            next: a => {
              o?.unsubscribe();
              const t = r++;
              (0, s.from)(e(a, t)).subscribe(o = (0, s.operate)({
                destination: n,
                complete: () => {
                  o = null, i();
                }
              }));
            },
            complete: () => {
              t = !0, i();
            }
          }));
        });
      };
    },
    9402(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.switchMapTo = void 0;
      const s = n(711);
      a.switchMapTo = function (e) {
        return (0, s.switchMap)(() => e);
      };
    },
    2120(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.switchScan = void 0;
      const s = n(711),
        o = n(1078);
      a.switchScan = function (e, a) {
        return n => new o.Observable(r => {
          let t = a;
          return (0, s.switchMap)((a, n) => e(t, a, n))(n).subscribe((0, o.operate)({
            destination: r,
            next: e => {
              t = e, r.next(e);
            }
          })), () => {
            t = null;
          };
        });
      };
    },
    7742(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.take = void 0;
      const s = n(744),
        o = n(1078);
      a.take = function (e) {
        return e <= 0 ? () => s.EMPTY : a => new o.Observable(n => {
          let s = 0;
          const r = (0, o.operate)({
            destination: n,
            next: a => {
              ++s < e ? n.next(a) : (r.unsubscribe(), n.next(a), n.complete());
            }
          });
          a.subscribe(r);
        });
      };
    },
    3786(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.takeLast = void 0;
      const s = n(744),
        o = n(1078);
      a.takeLast = function (e) {
        return e <= 0 ? () => s.EMPTY : a => new o.Observable(n => {
          let s = new Array(e),
            r = 0;
          a.subscribe((0, o.operate)({
            destination: n,
            next: a => {
              s[r++ % e] = a;
            },
            complete: () => {
              const a = e <= r ? r : 0,
                o = Math.min(e, r);
              for (let r = 0; r < o; r++) n.next(s[(a + r) % e]);
              n.complete();
            },
            finalize: () => {
              s = null;
            }
          }));
        });
      };
    },
    9148(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.takeUntil = void 0;
      const s = n(1078),
        o = n(4462);
      a.takeUntil = function (e) {
        return a => new s.Observable(n => {
          (0, s.from)(e).subscribe((0, s.operate)({
            destination: n,
            next: () => n.complete(),
            complete: o.noop
          })), !n.closed && a.subscribe(n);
        });
      };
    },
    1185(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.takeWhile = void 0;
      const s = n(1078);
      a.takeWhile = function (e, a = !1) {
        return n => new s.Observable(o => {
          let r = 0;
          const t = (0, s.operate)({
            destination: o,
            next: n => {
              e(n, r++) ? o.next(n) : (t.unsubscribe(), a && o.next(n), o.complete());
            }
          });
          n.subscribe(t);
        });
      };
    },
    2044(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.tap = void 0;
      const s = n(1078),
        o = n(4896);
      a.tap = function (e) {
        const a = (0, s.isFunction)(e) ? {
          next: e
        } : e;
        return a ? e => new s.Observable(n => {
          a.subscribe?.();
          let o = !0;
          e.subscribe((0, s.operate)({
            destination: n,
            next: e => {
              a.next?.(e), n.next(e);
            },
            error: e => {
              o = !1, a.error?.(e), n.error(e);
            },
            complete: () => {
              o = !1, a.complete?.(), n.complete();
            },
            finalize: () => {
              o && a.unsubscribe?.(), a.finalize?.();
            }
          }));
        }) : o.identity;
      };
    },
    8733(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.throttle = void 0;
      const s = n(1078);
      a.throttle = function (e, a) {
        return n => new s.Observable(o => {
          const {
            leading: r = !0,
            trailing: t = !1
          } = a ?? {};
          let i = !1,
            m = null,
            l = null,
            d = !1;
          const c = () => {
              l?.unsubscribe(), l = null, t && (_(), d && o.complete());
            },
            T = () => {
              l = null, d && o.complete();
            },
            p = a => l = (0, s.from)(e(a)).subscribe((0, s.operate)({
              destination: o,
              next: c,
              complete: T
            })),
            _ = () => {
              if (i) {
                i = !1;
                const e = m;
                m = null, o.next(e), !d && p(e);
              }
            };
          n.subscribe((0, s.operate)({
            destination: o,
            next: e => {
              i = !0, m = e, (!l || l.closed) && (r ? _() : p(e));
            },
            complete: () => {
              d = !0, (!(t && i && l) || l.closed) && o.complete();
            }
          }));
        });
      };
    },
    5320(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.throttleTime = void 0;
      const s = n(2665),
        o = n(8733),
        r = n(444);
      a.throttleTime = function (e, a = s.asyncScheduler, n) {
        const t = (0, r.timer)(e, a);
        return (0, o.throttle)(() => t, n);
      };
    },
    8613(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.throwIfEmpty = void 0;
      const s = n(231),
        o = n(1078);
      function r() {
        return new s.EmptyError();
      }
      a.throwIfEmpty = function (e = r) {
        return a => new o.Observable(n => {
          let s = !1;
          a.subscribe((0, o.operate)({
            destination: n,
            next: e => {
              s = !0, n.next(e);
            },
            complete: () => s ? n.complete() : n.error(e())
          }));
        });
      };
    },
    409(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.TimeInterval = a.timeInterval = void 0;
      const s = n(2665),
        o = n(1078);
      a.timeInterval = function (e = s.asyncScheduler) {
        return a => new o.Observable(n => {
          let s = e.now();
          a.subscribe((0, o.operate)({
            destination: n,
            next: a => {
              const o = e.now(),
                t = o - s;
              s = o, n.next(new r(a, t));
            }
          }));
        });
      };
      class r {
        value;
        interval;
        constructor(e, a) {
          this.value = e, this.interval = a;
        }
      }
      a.TimeInterval = r;
    },
    2402(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.timeout = a.TimeoutError = void 0;
      const s = n(2665),
        o = n(7842),
        r = n(1078),
        t = n(5830);
      class i extends Error {
        info;
        constructor(e = null) {
          super("Timeout has occurred"), this.info = e, this.name = "TimeoutError";
        }
      }
      function m(e) {
        throw new i(e);
      }
      a.TimeoutError = i, a.timeout = function (e, a) {
        const {
          first: n,
          each: i,
          with: l = m,
          scheduler: d = a ?? s.asyncScheduler,
          meta: c = null
        } = (0, o.isValidDate)(e) ? {
          first: e
        } : "number" == typeof e ? {
          each: e
        } : e;
        if (null == n && null == i) throw new TypeError("No timeout provided.");
        return e => new r.Observable(a => {
          let s,
            o,
            m = null,
            T = 0;
          const p = e => {
            o = (0, t.executeSchedule)(a, d, () => {
              try {
                s.unsubscribe(), (0, r.from)(l({
                  meta: c,
                  lastValue: m,
                  seen: T
                })).subscribe(a);
              } catch (e) {
                a.error(e);
              }
            }, e);
          };
          s = e.subscribe((0, r.operate)({
            destination: a,
            next: e => {
              o?.unsubscribe(), T++, a.next(m = e), i > 0 && p(i);
            },
            finalize: () => {
              o?.unsubscribe(), m = null;
            }
          })), !T && p(null != n ? "number" == typeof n ? n : +n - d.now() : i);
        });
      };
    },
    5310(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.timeoutWith = void 0;
      const s = n(2665),
        o = n(7842),
        r = n(2402);
      a.timeoutWith = function (e, a, n) {
        let t, i, m;
        if (n = n ?? s.asyncScheduler, (0, o.isValidDate)(e) ? t = e : "number" == typeof e && (i = e), !a) throw new TypeError("No observable provided to switch to");
        if (m = () => a, null == t && null == i) throw new TypeError("No timeout provided.");
        return (0, r.timeout)({
          first: t,
          each: i,
          scheduler: n,
          with: m
        });
      };
    },
    793(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.timestamp = void 0;
      const s = n(6256),
        o = n(8143);
      a.timestamp = function (e = s.dateTimestampProvider) {
        return (0, o.map)(a => ({
          value: a,
          timestamp: e.now()
        }));
      };
    },
    2471(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.toArray = void 0;
      const s = n(8339),
        o = n(1078),
        r = (e, a) => (e.push(a), e);
      a.toArray = function () {
        return e => new o.Observable(a => {
          (0, s.reduce)(r, [])(e).subscribe(a);
        });
      };
    },
    6661(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.window = void 0;
      const s = n(1078),
        o = n(3043),
        r = n(4462);
      a.window = function (e) {
        return a => new s.Observable(n => {
          let t = new o.Subject();
          n.next(t.asObservable());
          const i = e => {
            t.error(e), n.error(e);
          };
          return a.subscribe((0, s.operate)({
            destination: n,
            next: e => t?.next(e),
            complete: () => {
              t.complete(), n.complete();
            },
            error: i
          })), (0, s.from)(e).subscribe((0, s.operate)({
            destination: n,
            next: () => {
              t.complete(), n.next(t = new o.Subject());
            },
            complete: r.noop,
            error: i
          })), () => {
            t?.unsubscribe(), t = null;
          };
        });
      };
    },
    6842(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.windowCount = void 0;
      const s = n(1078),
        o = n(3043);
      a.windowCount = function (e, a = 0) {
        const n = a > 0 ? a : e;
        return a => new s.Observable(r => {
          let t = [new o.Subject()],
            i = [],
            m = 0;
          r.next(t[0].asObservable()), a.subscribe((0, s.operate)({
            destination: r,
            next: a => {
              for (const e of t) e.next(a);
              const s = m - e + 1;
              if (s >= 0 && s % n == 0 && t.shift().complete(), ++m % n == 0) {
                const e = new o.Subject();
                t.push(e), r.next(e.asObservable());
              }
            },
            error: e => {
              for (; t.length > 0;) t.shift().error(e);
              r.error(e);
            },
            complete: () => {
              for (; t.length > 0;) t.shift().complete();
              r.complete();
            },
            finalize: () => {
              i = null, t = null;
            }
          }));
        });
      };
    },
    1376(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.windowTime = void 0;
      const s = n(3043),
        o = n(2665),
        r = n(1078),
        t = n(5143),
        i = n(5619),
        m = n(5830);
      a.windowTime = function (e, ...a) {
        const n = (0, i.popScheduler)(a) ?? o.asyncScheduler,
          l = a[0] ?? null,
          d = a[1] || 1 / 0;
        return a => new r.Observable(o => {
          let i = [],
            c = !1;
          const T = e => {
              const {
                window: a,
                subs: n
              } = e;
              a.complete(), n.unsubscribe(), (0, t.arrRemove)(i, e), c && p();
            },
            p = () => {
              if (i) {
                const a = new r.Subscription();
                o.add(a);
                const t = new s.Subject(),
                  l = {
                    window: t,
                    subs: a,
                    seen: 0
                  };
                i.push(l), o.next(t.asObservable()), (0, m.executeSchedule)(a, n, () => T(l), e);
              }
            };
          null !== l && l >= 0 ? (0, m.executeSchedule)(o, n, p, l, !0) : c = !0, p();
          const _ = e => i.slice().forEach(e),
            k = e => {
              _(({
                window: a
              }) => e(a)), e(o), o.unsubscribe();
            };
          return a.subscribe((0, r.operate)({
            destination: o,
            next: e => {
              _(a => {
                a.window.next(e), d <= ++a.seen && T(a);
              });
            },
            error: e => k(a => a.error(e)),
            complete: () => k(e => e.complete())
          })), () => {
            i = null;
          };
        });
      };
    },
    6349(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.windowToggle = void 0;
      const s = n(1078),
        o = n(3043),
        r = n(4462),
        t = n(5143);
      a.windowToggle = function (e, a) {
        return n => new s.Observable(i => {
          const m = [],
            l = e => {
              for (; 0 < m.length;) m.shift().error(e);
              i.error(e);
            };
          (0, s.from)(e).subscribe((0, s.operate)({
            destination: i,
            next: e => {
              const n = new o.Subject();
              m.push(n);
              const d = new s.Subscription();
              let c;
              try {
                c = (0, s.from)(a(e));
              } catch (e) {
                return void l(e);
              }
              i.next(n), d.add(c.subscribe((0, s.operate)({
                destination: i,
                next: () => {
                  (0, t.arrRemove)(m, n), n.complete(), d.unsubscribe();
                },
                error: l,
                complete: r.noop
              })));
            },
            complete: r.noop
          })), n.subscribe((0, s.operate)({
            destination: i,
            next: e => {
              const a = m.slice();
              for (const n of a) n.next(e);
            },
            error: l,
            complete: () => {
              for (; 0 < m.length;) m.shift().complete();
              i.complete();
            },
            finalize: () => {
              for (; 0 < m.length;) m.shift().unsubscribe();
            }
          }));
        });
      };
    },
    8885(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.windowWhen = void 0;
      const s = n(1078),
        o = n(3043),
        r = n(4462);
      a.windowWhen = function (e) {
        return a => new s.Observable(n => {
          let t, i;
          const m = e => {
              t.error(e), n.error(e);
            },
            l = () => {
              let a;
              i?.unsubscribe(), t?.complete(), t = new o.Subject(), n.next(t.asObservable());
              try {
                a = (0, s.from)(e());
              } catch (e) {
                return void m(e);
              }
              a.subscribe(i = (0, s.operate)({
                destination: n,
                next: l,
                error: m,
                complete: r.noop
              }));
            };
          l(), a.subscribe((0, s.operate)({
            destination: n,
            next: e => t.next(e),
            error: m,
            complete: () => {
              t.complete(), n.complete();
            },
            finalize: () => {
              i?.unsubscribe(), t = null;
            }
          }));
        });
      };
    },
    5826(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.withLatestFrom = void 0;
      const s = n(1078),
        o = n(4896),
        r = n(4462),
        t = n(5619);
      a.withLatestFrom = function (...e) {
        const a = (0, t.popResultSelector)(e);
        return n => new s.Observable(t => {
          const i = e.length,
            m = new Array(i);
          let l = e.map(() => !1),
            d = !1;
          for (let a = 0; a < i; a++) (0, s.from)(e[a]).subscribe((0, s.operate)({
            destination: t,
            next: e => {
              m[a] = e, d || l[a] || (l[a] = !0, (d = l.every(o.identity)) && (l = null));
            },
            complete: r.noop
          }));
          n.subscribe((0, s.operate)({
            destination: t,
            next: e => {
              if (d) {
                const n = [e, ...m];
                t.next(a ? a(...n) : n);
              }
            }
          }));
        });
      };
    },
    235(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.zipAll = void 0;
      const s = n(9190),
        o = n(3398);
      a.zipAll = function (e) {
        return (0, o.joinAllInternals)(s.zip, e);
      };
    },
    8634(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.zipWith = void 0;
      const s = n(1078),
        o = n(9190);
      a.zipWith = function (...e) {
        return a => new s.Observable(n => {
          (0, o.zip)(a, ...e).subscribe(n);
        });
      };
    },
    8553(e, a, n) {
      a.scheduleArray = void 0;
      const s = n(1078),
        o = n(5830);
      a.scheduleArray = function (e, a) {
        return new s.Observable(n => {
          let s = 0;
          const r = () => {
            s === e.length ? n.complete() : (n.next(e[s++]), (0, o.executeSchedule)(n, a, r));
          };
          return (0, o.executeSchedule)(n, a, r);
        });
      };
    },
    2534(e, a, n) {
      a.scheduleAsyncIterable = void 0;
      const s = n(1078),
        o = n(5830);
      a.scheduleAsyncIterable = function (e, a) {
        if (!e) throw new Error("Iterable cannot be null");
        return new s.Observable(n => {
          (0, o.executeSchedule)(n, a, () => {
            const s = e[Symbol.asyncIterator]();
            (0, o.executeSchedule)(n, a, () => {
              s.next().then(e => {
                e.done ? n.complete() : n.next(e.value);
              });
            }, 0, !0);
          });
        });
      };
    },
    7096(e, a, n) {
      a.scheduleIterable = void 0;
      const s = n(1078),
        o = n(5292),
        r = n(5830);
      a.scheduleIterable = function (e, a) {
        return new s.Observable(n => {
          let t;
          return (0, r.executeSchedule)(n, a, () => {
            t = e[o.iterator](), (0, r.executeSchedule)(n, a, () => {
              let e, a;
              try {
                ({
                  value: e,
                  done: a
                } = t.next());
              } catch (e) {
                return void n.error(e);
              }
              a ? n.complete() : n.next(e);
            }, 0, !0);
          }), () => (0, s.isFunction)(t?.return) && t.return();
        });
      };
    },
    1855(e, a, n) {
      a.scheduleObservable = void 0;
      const s = n(1078),
        o = n(6448),
        r = n(4464);
      a.scheduleObservable = function (e, a) {
        return (0, s.from)(e).pipe((0, r.subscribeOn)(a), (0, o.observeOn)(a));
      };
    },
    9205(e, a, n) {
      a.schedulePromise = void 0;
      const s = n(1078),
        o = n(6448),
        r = n(4464);
      a.schedulePromise = function (e, a) {
        return (0, s.from)(e).pipe((0, r.subscribeOn)(a), (0, o.observeOn)(a));
      };
    },
    7081(e, a, n) {
      a.scheduleReadableStreamLike = void 0;
      const s = n(1078),
        o = n(2534);
      a.scheduleReadableStreamLike = function (e, a) {
        return (0, o.scheduleAsyncIterable)((0, s.readableStreamLikeToAsyncGenerator)(e), a);
      };
    },
    9880(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.scheduled = void 0;
      const s = n(1855),
        o = n(9205),
        r = n(8553),
        t = n(7096),
        i = n(2534),
        m = n(1078),
        l = n(7081);
      a.scheduled = function (e, a) {
        switch ((0, m.getObservableInputType)(e)) {
          case m.ObservableInputType.Own:
          case m.ObservableInputType.InteropObservable:
            return (0, s.scheduleObservable)(e, a);
          case m.ObservableInputType.Promise:
            return (0, o.schedulePromise)(e, a);
          case m.ObservableInputType.ArrayLike:
            return (0, r.scheduleArray)(e, a);
          case m.ObservableInputType.Iterable:
            return (0, t.scheduleIterable)(e, a);
          case m.ObservableInputType.AsyncIterable:
            return (0, i.scheduleAsyncIterable)(e, a);
          case m.ObservableInputType.ReadableStreamLike:
            return (0, l.scheduleReadableStreamLike)(e, a);
        }
      };
    },
    2591(e, a, n) {
      a.Action = void 0;
      const s = n(1078);
      class o extends s.Subscription {
        constructor(e, a) {
          super();
        }
        schedule(e, a = 0) {
          return this;
        }
      }
      a.Action = o;
    },
    1140(e, a, n) {
      a.AnimationFrameAction = void 0;
      const s = n(9651),
        o = n(8019);
      class r extends s.AsyncAction {
        scheduler;
        work;
        constructor(e, a) {
          super(e, a), this.scheduler = e, this.work = a;
        }
        requestAsyncId(e, a, n = 0) {
          return null !== n && n > 0 ? super.requestAsyncId(e, a, n) : (e.actions.push(this), e._scheduled || (e._scheduled = o.animationFrameProvider.requestAnimationFrame(() => e.flush(void 0))));
        }
        recycleAsyncId(e, a, n = 0) {
          if (null != n ? n > 0 : this.delay > 0) return super.recycleAsyncId(e, a, n);
          const {
            actions: s
          } = e;
          null != a && s[s.length - 1]?.id !== a && (o.animationFrameProvider.cancelAnimationFrame(a), e._scheduled = void 0);
        }
      }
      a.AnimationFrameAction = r;
    },
    9309(e, a, n) {
      a.AnimationFrameScheduler = void 0;
      const s = n(5488);
      class o extends s.AsyncScheduler {
        flush(e) {
          this._active = !0;
          const a = this._scheduled;
          this._scheduled = void 0;
          const {
            actions: n
          } = this;
          let s;
          e = e || n.shift();
          do {
            if (s = e.execute(e.state, e.delay)) break;
          } while ((e = n[0]) && e.id === a && n.shift());
          if (this._active = !1, s) {
            for (; (e = n[0]) && e.id === a && n.shift();) e.unsubscribe();
            throw s;
          }
        }
      }
      a.AnimationFrameScheduler = o;
    },
    8190(e, a, n) {
      a.AsapAction = void 0;
      const s = n(9651),
        o = n(2997);
      class r extends s.AsyncAction {
        scheduler;
        work;
        constructor(e, a) {
          super(e, a), this.scheduler = e, this.work = a;
        }
        requestAsyncId(e, a, n = 0) {
          return null !== n && n > 0 ? super.requestAsyncId(e, a, n) : (e.actions.push(this), e._scheduled || (e._scheduled = o.immediateProvider.setImmediate(e.flush.bind(e, void 0))));
        }
        recycleAsyncId(e, a, n = 0) {
          if (null != n ? n > 0 : this.delay > 0) return super.recycleAsyncId(e, a, n);
          const {
            actions: s
          } = e;
          null != a && s[s.length - 1]?.id !== a && (o.immediateProvider.clearImmediate(a), e._scheduled === a && (e._scheduled = void 0));
        }
      }
      a.AsapAction = r;
    },
    5067(e, a, n) {
      a.AsapScheduler = void 0;
      const s = n(5488);
      class o extends s.AsyncScheduler {
        flush(e) {
          this._active = !0;
          const a = this._scheduled;
          this._scheduled = void 0;
          const {
            actions: n
          } = this;
          let s;
          e = e || n.shift();
          do {
            if (s = e.execute(e.state, e.delay)) break;
          } while ((e = n[0]) && e.id === a && n.shift());
          if (this._active = !1, s) {
            for (; (e = n[0]) && e.id === a && n.shift();) e.unsubscribe();
            throw s;
          }
        }
      }
      a.AsapScheduler = o;
    },
    9651(e, a, n) {
      a.AsyncAction = void 0;
      const s = n(2591),
        o = n(3553),
        r = n(5143);
      class t extends s.Action {
        scheduler;
        work;
        id;
        state;
        delay;
        pending = !1;
        constructor(e, a) {
          super(e, a), this.scheduler = e, this.work = a;
        }
        schedule(e, a = 0) {
          if (this.closed) return this;
          this.state = e;
          const n = this.id,
            s = this.scheduler;
          return null != n && (this.id = this.recycleAsyncId(s, n, a)), this.pending = !0, this.delay = a, this.id = this.id ?? this.requestAsyncId(s, this.id, a), this;
        }
        requestAsyncId(e, a, n = 0) {
          return o.intervalProvider.setInterval(e.flush.bind(e, this), n);
        }
        recycleAsyncId(e, a, n = 0) {
          if (null != n && this.delay === n && !1 === this.pending) return a;
          null != a && o.intervalProvider.clearInterval(a);
        }
        execute(e, a) {
          if (this.closed) return new Error("executing a cancelled action");
          this.pending = !1;
          const n = this._execute(e, a);
          if (n) return n;
          !1 === this.pending && null != this.id && (this.id = this.recycleAsyncId(this.scheduler, this.id, null));
        }
        _execute(e, a) {
          let n,
            s = !1;
          try {
            this.work(e);
          } catch (e) {
            s = !0, n = e || new Error("Scheduled action threw falsy error");
          }
          if (s) return this.unsubscribe(), n;
        }
        unsubscribe() {
          if (!this.closed) {
            const {
                id: e,
                scheduler: a
              } = this,
              {
                actions: n
              } = a;
            this.work = this.state = this.scheduler = null, this.pending = !1, (0, r.arrRemove)(n, this), null != e && (this.id = this.recycleAsyncId(a, e, null)), this.delay = null, super.unsubscribe();
          }
        }
      }
      a.AsyncAction = t;
    },
    5488(e, a, n) {
      a.AsyncScheduler = void 0;
      const s = n(4458);
      class o extends s.Scheduler {
        actions = [];
        _active = !1;
        _scheduled;
        constructor(e, a = s.Scheduler.now) {
          super(e, a);
        }
        flush(e) {
          const {
            actions: a
          } = this;
          if (this._active) return void a.push(e);
          let n;
          this._active = !0;
          do {
            if (n = e.execute(e.state, e.delay)) break;
          } while (e = a.shift());
          if (this._active = !1, n) {
            for (; e = a.shift();) e.unsubscribe();
            throw n;
          }
        }
      }
      a.AsyncScheduler = o;
    },
    3780(e, a, n) {
      a.QueueAction = void 0;
      const s = n(9651);
      class o extends s.AsyncAction {
        scheduler;
        work;
        constructor(e, a) {
          super(e, a), this.scheduler = e, this.work = a;
        }
        schedule(e, a = 0) {
          return a > 0 ? super.schedule(e, a) : (this.delay = a, this.state = e, this.scheduler.flush(this), this);
        }
        execute(e, a) {
          return a > 0 || this.closed ? super.execute(e, a) : this._execute(e, a);
        }
        requestAsyncId(e, a, n = 0) {
          return null != n && n > 0 || null == n && this.delay > 0 ? super.requestAsyncId(e, a, n) : (e.flush(this), 0);
        }
      }
      a.QueueAction = o;
    },
    6845(e, a, n) {
      a.QueueScheduler = void 0;
      const s = n(5488);
      class o extends s.AsyncScheduler {}
      a.QueueScheduler = o;
    }