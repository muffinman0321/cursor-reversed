2868(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.bufferCount = void 0;
      const s = n(1078),
        o = n(5143);
      a.bufferCount = function (e, a = null) {
        return a = a ?? e, n => new s.Observable(r => {
          let t = [],
            i = 0;
          n.subscribe((0, s.operate)({
            destination: r,
            next: n => {
              let s = null;
              i++ % a == 0 && t.push([]);
              for (const a of t) a.push(n), e <= a.length && (s = s ?? [], s.push(a));
              if (s) for (const e of s) (0, o.arrRemove)(t, e), r.next(e);
            },
            complete: () => {
              for (const e of t) r.next(e);
              r.complete();
            },
            finalize: () => {
              t = null;
            }
          }));
        });
      };
    },
    2986(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.bufferTime = void 0;
      const s = n(1078),
        o = n(5143),
        r = n(2665),
        t = n(5619),
        i = n(5830);
      a.bufferTime = function (e, ...a) {
        const n = (0, t.popScheduler)(a) ?? r.asyncScheduler,
          m = a[0] ?? null,
          l = a[1] || 1 / 0;
        return a => new s.Observable(r => {
          let t = [],
            d = !1;
          const c = e => {
              const {
                buffer: a,
                subs: n
              } = e;
              n.unsubscribe(), (0, o.arrRemove)(t, e), r.next(a), d && T();
            },
            T = () => {
              if (t) {
                const a = new s.Subscription();
                r.add(a);
                const o = {
                  buffer: [],
                  subs: a
                };
                t.push(o), (0, i.executeSchedule)(a, n, () => c(o), e);
              }
            };
          null !== m && m >= 0 ? (0, i.executeSchedule)(r, n, T, m, !0) : d = !0, T();
          const p = (0, s.operate)({
            destination: r,
            next: e => {
              const a = t.slice();
              for (const n of a) {
                const {
                  buffer: a
                } = n;
                a.push(e), l <= a.length && c(n);
              }
            },
            complete: () => {
              for (; t?.length;) r.next(t.shift().buffer);
              p?.unsubscribe(), r.complete(), r.unsubscribe();
            },
            finalize: () => t = null
          });
          a.subscribe(p);
        });
      };
    },
    4003(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.bufferToggle = void 0;
      const s = n(1078),
        o = n(4462),
        r = n(5143);
      a.bufferToggle = function (e, a) {
        return n => new s.Observable(t => {
          const i = [];
          (0, s.from)(e).subscribe((0, s.operate)({
            destination: t,
            next: e => {
              const n = [];
              i.push(n);
              const m = new s.Subscription();
              m.add((0, s.from)(a(e)).subscribe((0, s.operate)({
                destination: t,
                next: () => {
                  (0, r.arrRemove)(i, n), t.next(n), m.unsubscribe();
                },
                complete: o.noop
              })));
            },
            complete: o.noop
          })), n.subscribe((0, s.operate)({
            destination: t,
            next: e => {
              for (const a of i) a.push(e);
            },
            complete: () => {
              for (; i.length > 0;) t.next(i.shift());
              t.complete();
            }
          }));
        });
      };
    },
    9007(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.bufferWhen = void 0;
      const s = n(1078),
        o = n(4462);
      a.bufferWhen = function (e) {
        return a => new s.Observable(n => {
          let r = null,
            t = null;
          const i = () => {
            t?.unsubscribe();
            const a = r;
            r = [], a && n.next(a), (0, s.from)(e()).subscribe(t = (0, s.operate)({
              destination: n,
              next: i,
              complete: o.noop
            }));
          };
          i(), a.subscribe((0, s.operate)({
            destination: n,
            next: e => r?.push(e),
            complete: () => {
              r && n.next(r), n.complete();
            },
            finalize: () => r = t = null
          }));
        });
      };
    },
    3222(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.catchError = void 0;
      const s = n(1078);
      a.catchError = function e(a) {
        return n => new s.Observable(o => {
          let r,
            t = null,
            i = !1;
          t = n.subscribe((0, s.operate)({
            destination: o,
            error: m => {
              r = (0, s.from)(a(m, e(a)(n))), t ? (t.unsubscribe(), t = null, r.subscribe(o)) : i = !0;
            }
          })), i && (t.unsubscribe(), t = null, r.subscribe(o));
        });
      };
    },
    568(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.combineLatestAll = void 0;
      const s = n(1503),
        o = n(3398);
      a.combineLatestAll = function (e) {
        return (0, o.joinAllInternals)(s.combineLatest, e);
      };
    },
    9455(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.combineLatestWith = void 0;
      const s = n(1503),
        o = n(1078);
      a.combineLatestWith = function (...e) {
        return a => new o.Observable(n => (0, s.combineLatestInit)([a, ...e])(n));
      };
    },
    3006(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.concatAll = void 0;
      const s = n(6102);
      a.concatAll = function () {
        return (0, s.mergeAll)(1);
      };
    },
    5663(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.concatMap = void 0;
      const s = n(1207);
      a.concatMap = function (e) {
        return (0, s.mergeMap)(e, 1);
      };
    },
    3474(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.concatMapTo = void 0;
      const s = n(5663);
      a.concatMapTo = function (e) {
        return (0, s.concatMap)(() => e);
      };
    },
    3301(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.concatWith = void 0;
      const s = n(1078),
        o = n(3006);
      a.concatWith = function (...e) {
        return a => new s.Observable(n => {
          (0, o.concatAll)()((0, s.from)([a, ...e])).subscribe(n);
        });
      };
    },
    427(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.connect = void 0;
      const s = n(1078),
        o = n(3043),
        r = n(6824),
        t = {
          connector: () => new o.Subject()
        };
      a.connect = function (e, a = t) {
        const {
          connector: n
        } = a;
        return a => new s.Observable(o => {
          const t = n();
          (0, s.from)(e((0, r.fromSubscribable)(t))).subscribe(o), o.add(a.subscribe(t));
        });
      };
    },
    8254(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.count = void 0;
      const s = n(8339);
      a.count = function (e) {
        return (0, s.reduce)((a, n, s) => !e || e(n, s) ? a + 1 : a, 0);
      };
    },
    5722(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.debounce = void 0;
      const s = n(1078),
        o = n(4462);
      a.debounce = function (e) {
        return a => new s.Observable(n => {
          let r = !1,
            t = null,
            i = null;
          const m = () => {
            if (i?.unsubscribe(), i = null, r) {
              r = !1;
              const e = t;
              t = null, n.next(e);
            }
          };
          a.subscribe((0, s.operate)({
            destination: n,
            next: a => {
              i?.unsubscribe(), r = !0, t = a, i = (0, s.operate)({
                destination: n,
                next: m,
                complete: o.noop
              }), (0, s.from)(e(a)).subscribe(i);
            },
            complete: () => {
              m(), n.complete();
            },
            finalize: () => {
              t = i = null;
            }
          }));
        });
      };
    },
    9263(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.debounceTime = void 0;
      const s = n(2665),
        o = n(1078),
        r = n(5830);
      a.debounceTime = function (e, a = s.asyncScheduler) {
        return n => new o.Observable(s => {
          let t, i;
          n.subscribe((0, o.operate)({
            destination: s,
            next: n => {
              t = n, i?.unsubscribe(), i = (0, r.executeSchedule)(s, a, () => {
                i = void 0;
                const e = t;
                t = null, s.next(e);
              }, e);
            },
            complete: () => {
              i && s.next(t), s.complete();
            },
            finalize: () => {
              t = i = null;
            }
          }));
        });
      };
    },
    778(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.defaultIfEmpty = void 0;
      const s = n(1078);
      a.defaultIfEmpty = function (e) {
        return a => new s.Observable(n => {
          let o = !1;
          a.subscribe((0, s.operate)({
            destination: n,
            next: e => {
              o = !0, n.next(e);
            },
            complete: () => {
              o || n.next(e), n.complete();
            }
          }));
        });
      };
    },
    9074(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.delay = void 0;
      const s = n(2665),
        o = n(7662),
        r = n(444);
      a.delay = function (e, a = s.asyncScheduler) {
        const n = (0, r.timer)(e, a);
        return (0, o.delayWhen)(() => n);
      };
    },
    7662(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.delayWhen = void 0;
      const s = n(6409),
        o = n(7742),
        r = n(6426),
        t = n(1207),
        i = n(7996),
        m = n(8143);
      a.delayWhen = function e(a, n) {
        return n ? t => (0, s.concat)((0, i.rx)(n, (0, o.take)(1), (0, r.ignoreElements)()), (0, i.rx)(t, e(a))) : (0, t.mergeMap)((e, n) => (0, i.rx)(a(e, n), (0, o.take)(1), (0, m.map)(() => e)));
      };
    },
    3761(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.dematerialize = void 0;
      const s = n(8216),
        o = n(1078);
      a.dematerialize = function () {
        return e => new o.Observable(a => {
          e.subscribe((0, o.operate)({
            destination: a,
            next: e => (0, s.observeNotification)(e, a)
          }));
        });
      };
    },
    6645(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.distinct = void 0;
      const s = n(1078),
        o = n(4462);
      a.distinct = function (e, a) {
        return n => new s.Observable(r => {
          const t = new Set();
          n.subscribe((0, s.operate)({
            destination: r,
            next: a => {
              const n = e ? e(a) : a;
              t.has(n) || (t.add(n), r.next(a));
            }
          })), a && (0, s.from)(a).subscribe((0, s.operate)({
            destination: r,
            next: () => t.clear(),
            complete: o.noop
          }));
        });
      };
    },
    7529(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.distinctUntilChanged = void 0;
      const s = n(4896),
        o = n(1078);
      function r(e, a) {
        return e === a;
      }
      a.distinctUntilChanged = function (e, a = s.identity) {
        return e = e ?? r, n => new o.Observable(s => {
          let r,
            t = !0;
          n.subscribe((0, o.operate)({
            destination: s,
            next: n => {
              const o = a(n);
              !t && e(r, o) || (t = !1, r = o, s.next(n));
            }
          }));
        });
      };
    },
    9964(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.distinctUntilKeyChanged = void 0;
      const s = n(7529);
      a.distinctUntilKeyChanged = function (e, a) {
        return (0, s.distinctUntilChanged)((n, s) => a ? a(n[e], s[e]) : n[e] === s[e]);
      };
    },
    8520(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.elementAt = void 0;
      const s = n(6129),
        o = n(1078);
      a.elementAt = function (e, a) {
        if (e < 0) throw new s.ArgumentOutOfRangeError();
        const n = arguments.length >= 2;
        return r => new o.Observable(t => {
          let i = 0;
          const m = (0, o.operate)({
            destination: t,
            next: a => {
              i++ === e && (m.unsubscribe(), t.next(a), t.complete());
            },
            complete: () => {
              n ? (t.next(a), t.complete()) : t.error(new s.ArgumentOutOfRangeError());
            }
          });
          r.subscribe(m);
        });
      };
    },
    1488(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.endWith = void 0;
      const s = n(1078);
      a.endWith = function (...e) {
        return a => new s.Observable(n => {
          a.subscribe((0, s.operate)({
            destination: n,
            complete: () => {
              (0, s.subscribeToArray)(e, n);
            }
          }));
        });
      };
    },
    9526(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.every = void 0;
      const s = n(1078);
      a.every = function (e, a) {
        return n => new s.Observable(o => {
          let r = 0;
          n.subscribe((0, s.operate)({
            destination: o,
            next: s => {
              e.call(a, s, r++, n) || (o.next(!1), o.complete());
            },
            complete: () => {
              o.next(!0), o.complete();
            }
          }));
        });
      };
    },
    3360(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.exhaustAll = void 0;
      const s = n(7041),
        o = n(4896);
      a.exhaustAll = function () {
        return (0, s.exhaustMap)(o.identity);
      };
    },
    7041(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.exhaustMap = void 0;
      const s = n(1078);
      a.exhaustMap = function (e) {
        return a => new s.Observable(n => {
          let o = 0,
            r = null,
            t = !1;
          a.subscribe((0, s.operate)({
            destination: n,
            next: a => {
              r || (r = (0, s.operate)({
                destination: n,
                complete: () => {
                  r = null, t && n.complete();
                }
              }), (0, s.from)(e(a, o++)).subscribe(r));
            },
            complete: () => {
              t = !0, !r && n.complete();
            }
          }));
        });
      };
    },
    8157(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.expand = void 0;
      const s = n(1078),
        o = n(9935);
      a.expand = function (e, a = 1 / 0, n) {
        return a = (a || 0) < 1 ? 1 / 0 : a, r => new s.Observable(s => (0, o.mergeInternals)(r, s, e, a, void 0, !0, n));
      };
    },
    4591(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.filter = void 0;
      const s = n(1078);
      a.filter = function (e, a) {
        return n => new s.Observable(o => {
          let r = 0;
          n.subscribe((0, s.operate)({
            destination: o,
            next: n => e.call(a, n, r++) && o.next(n)
          }));
        });
      };
    },
    1587(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.finalize = void 0;
      const s = n(1078);
      a.finalize = function (e) {
        return a => new s.Observable(n => {
          a.subscribe(n), n.add(e);
        });
      };
    },
    9730(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.createFind = a.find = void 0;
      const s = n(1078);
      function o(e, a, n, o) {
        const r = "index" === a;
        let t = 0;
        n.subscribe((0, s.operate)({
          destination: o,
          next: a => {
            const s = t++;
            e(a, s, n) && (o.next(r ? s : a), o.complete());
          },
          complete: () => {
            o.next(r ? -1 : void 0), o.complete();
          }
        }));
      }
      a.find = function (e) {
        return a => new s.Observable(n => o(e, "value", a, n));
      }, a.createFind = o;
    },
    188(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.findIndex = void 0;
      const s = n(1078),
        o = n(9730);
      a.findIndex = function (e) {
        return a => new s.Observable(n => (0, o.createFind)(e, "index", a, n));
      };
    },
    4179(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.first = void 0;
      const s = n(1078),
        o = n(231);
      a.first = function (e, a) {
        const n = arguments.length >= 2;
        return r => new s.Observable(t => {
          let i = 0;
          const m = (0, s.operate)({
            destination: t,
            next: a => {
              (!e || e(a, i++, r)) && (m.unsubscribe(), t.next(a), t.complete());
            },
            complete: () => {
              n ? (t.next(a), t.complete()) : t.error(new o.EmptyError());
            }
          });
          r.subscribe(m);
        });
      };
    },
    6807(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.groupBy = void 0;
      const s = n(1078),
        o = n(3043);
      a.groupBy = function (e, a, n, r) {
        return t => new s.Observable(i => {
          let m;
          a && "function" != typeof a ? {
            duration: n,
            element: m,
            connector: r
          } = a : m = a;
          const l = new Map(),
            d = e => {
              l.forEach(e), e(i);
            },
            c = e => d(a => a.error(e)),
            T = (0, s.operate)({
              destination: i,
              next: a => {
                try {
                  const t = e(a);
                  let d = l.get(t);
                  if (!d) {
                    l.set(t, d = r ? r() : new o.Subject());
                    const e = function (e, a) {
                      const n = new s.Observable(e => a.subscribe(e));
                      return n.key = e, n;
                    }(t, d);
                    if (i.next(e), n) {
                      const a = (0, s.operate)({
                        destination: d,
                        next: () => {
                          d.complete(), a?.unsubscribe();
                        },
                        finalize: () => l.delete(t)
                      });
                      T.add((0, s.from)(n(e)).subscribe(a));
                    }
                  }
                  d.next(m ? m(a) : a);
                } catch (e) {
                  c(e);
                }
              },
              error: c,
              complete: () => d(e => e.complete()),
              finalize: () => l.clear()
            });
          t.subscribe(T);
        });
      };
    },
    6426(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.ignoreElements = void 0;
      const s = n(1078),
        o = n(4462);
      a.ignoreElements = function () {
        return e => new s.Observable(a => {
          e.subscribe((0, s.operate)({
            destination: a,
            next: o.noop
          }));
        });
      };
    },
    9084(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.isEmpty = void 0;
      const s = n(1078);
      a.isEmpty = function () {
        return e => new s.Observable(a => {
          e.subscribe((0, s.operate)({
            destination: a,
            next: () => {
              a.next(!1), a.complete();
            },
            complete: () => {
              a.next(!0), a.complete();
            }
          }));
        });
      };
    },
    3398(e, a, n) {
      a.joinAllInternals = void 0;
      const s = n(4896),
        o = n(5683),
        r = n(7410),
        t = n(1207),
        i = n(2471);
      a.joinAllInternals = function (e, a) {
        return (0, r.pipe)((0, i.toArray)(), (0, t.mergeMap)(a => e(a)), a ? (0, o.mapOneOrManyArgs)(a) : s.identity);
      };
    },
    1453(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.last = void 0;
      const s = n(1078),
        o = n(231);
      a.last = function (e, a) {
        const n = arguments.length >= 2;
        return r => new s.Observable(t => {
          let i,
            m = 0,
            l = !1;
          r.subscribe((0, s.operate)({
            destination: t,
            next(a) {
              e && !e(a, m++, r) || (l = !0, i = a);
            },
            complete() {
              l ? (t.next(i), t.complete()) : n ? (t.next(a), t.complete()) : t.error(new o.EmptyError());
            }
          }));
        });
      };
    },
    8143(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.map = void 0;
      const s = n(1078);
      a.map = function (e) {
        return a => new s.Observable(n => {
          let o = 0;
          a.subscribe((0, s.operate)({
            destination: n,
            next: a => {
              n.next(e(a, o++));
            }
          }));
        });
      };
    },
    5250(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.mapTo = void 0;
      const s = n(8143);
      a.mapTo = function (e) {
        return (0, s.map)(() => e);
      };
    },
    2744(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.materialize = void 0;
      const s = n(1078);
      a.materialize = function () {
        return e => new s.Observable(a => {
          e.subscribe((0, s.operate)({
            destination: a,
            next: e => {
              a.next((0, s.nextNotification)(e));
            },
            error: e => {
              a.next((0, s.errorNotification)(e)), a.complete();
            },
            complete: () => {
              a.next(s.COMPLETE_NOTIFICATION), a.complete();
            }
          }));
        });
      };
    },
    2279(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.max = void 0;
      const s = n(8339),
        o = n(1078);
      a.max = function (e) {
        return (0, s.reduce)((0, o.isFunction)(e) ? (a, n) => e(a, n) > 0 ? a : n : (e, a) => e > a ? e : a);
      };
    },
    6102(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.mergeAll = void 0;
      const s = n(1207),
        o = n(4896);
      a.mergeAll = function (e = 1 / 0) {
        return (0, s.mergeMap)(o.identity, e);
      };
    },
    9935(e, a, n) {
      a.mergeInternals = void 0;
      const s = n(1078),
        o = n(5830);
      a.mergeInternals = function (e, a, n, r, t, i, m, l) {
        const d = [];
        let c = 0,
          T = 0,
          p = !1;
        const _ = () => {
            !p || d.length || c || a.complete();
          },
          k = e => c < r ? u(e) : d.push(e),
          u = e => {
            i && a.next(e), c++;
            let l = !1;
            (0, s.from)(n(e, T++)).subscribe((0, s.operate)({
              destination: a,
              next: e => {
                t?.(e), i ? k(e) : a.next(e);
              },
              complete: () => {
                l = !0;
              },
              finalize: () => {
                if (l) try {
                  for (c--; d.length && c < r;) {
                    const e = d.shift();
                    m ? (0, o.executeSchedule)(a, m, () => u(e)) : u(e);
                  }
                  _();
                } catch (e) {
                  a.error(e);
                }
              }
            }));
          };
        return e.subscribe((0, s.operate)({
          destination: a,
          next: k,
          complete: () => {
            p = !0, _();
          }
        })), () => {
          l?.();
        };
      };
    },
    1207(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.mergeMap = void 0;
      const s = n(1078),
        o = n(9935);
      a.mergeMap = function (e, a = 1 / 0) {
        return n => new s.Observable(s => (0, o.mergeInternals)(n, s, e, a));
      };
    },
    6266(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.mergeMapTo = void 0;
      const s = n(1207);
      a.mergeMapTo = function (e, a) {
        return (0, s.mergeMap)(() => e, a);
      };
    },
    8440(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.mergeScan = void 0;
      const s = n(1078),
        o = n(9935);
      a.mergeScan = function (e, a, n = 1 / 0) {
        return r => new s.Observable(s => {
          let t = a;
          return (0, o.mergeInternals)(r, s, (a, n) => e(t, a, n), n, e => {
            t = e;
          }, !1, void 0, () => t = null);
        });
      };
    },
    1261(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.mergeWith = void 0;
      const s = n(1078),
        o = n(6102);
      a.mergeWith = function (...e) {
        return a => new s.Observable(n => {
          (0, o.mergeAll)()((0, s.from)([a, ...e])).subscribe(n);
        });
      };
    },
    7837(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.min = void 0;
      const s = n(8339),
        o = n(1078);
      a.min = function (e) {
        return (0, s.reduce)((0, o.isFunction)(e) ? (a, n) => e(a, n) < 0 ? a : n : (e, a) => e < a ? e : a);
      };
    },
    6448(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.observeOn = void 0;
      const s = n(5830),
        o = n(1078);
      a.observeOn = function (e, a = 0) {
        return n => new o.Observable(r => {
          n.subscribe((0, o.operate)({
            destination: r,
            next: n => (0, s.executeSchedule)(r, e, () => r.next(n), a),
            error: n => (0, s.executeSchedule)(r, e, () => r.error(n), a),
            complete: () => (0, s.executeSchedule)(r, e, () => r.complete(), a)
          }));
        });
      };
    },
    8442(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.onErrorResumeNextWith = void 0;
      const s = n(9031),
        o = n(5414);
      a.onErrorResumeNextWith = function (...e) {
        const a = (0, s.argsOrArgArray)(e);
        return e => (0, o.onErrorResumeNext)(e, ...a);
      };
    },
    4801(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.pairwise = void 0;
      const s = n(1078);
      a.pairwise = function () {
        return e => new s.Observable(a => {
          let n,
            o = !1;
          e.subscribe((0, s.operate)({
            destination: a,
            next: e => {
              const s = n;
              n = e, o && a.next([s, e]), o = !0;
            }
          }));
        });
      };
    },
    3424(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.raceWith = void 0;
      const s = n(240),
        o = n(1078),
        r = n(4896);
      a.raceWith = function (...e) {
        return e.length ? a => new o.Observable(n => {
          (0, s.raceInit)([a, ...e])(n);
        }) : r.identity;
      };
    },
    8339(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.reduce = void 0;
      const s = n(9904),
        o = n(1078);
      a.reduce = function (e, a) {
        const n = arguments.length >= 2;
        return r => new o.Observable(o => (0, s.scanInternals)(e, a, n, !1, !0, r, o));
      };
    },
    1018(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.repeat = void 0;
      const s = n(1078),
        o = n(744),
        r = n(444);
      a.repeat = function (e) {
        let a,
          n = 1 / 0;
        return null != e && ("object" == typeof e ? {
          count: n = 1 / 0,
          delay: a
        } = e : n = e), n <= 0 ? () => o.EMPTY : e => new s.Observable(o => {
          let t,
            i = 0;
          const m = () => {
              if (t?.unsubscribe(), t = null, null != a) {
                const e = "number" == typeof a ? (0, r.timer)(a) : (0, s.from)(a(i)),
                  n = (0, s.operate)({
                    destination: o,
                    next: () => {
                      n.unsubscribe(), l();
                    }
                  });
                e.subscribe(n);
              } else l();
            },
            l = () => {
              let a = !1;
              t = e.subscribe((0, s.operate)({
                destination: o,
                complete: () => {
                  ++i < n ? t ? m() : a = !0 : o.complete();
                }
              })), a && m();
            };
          l();
        });
      };
    },
    3190(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.repeatWhen = void 0;
      const s = n(1078),
        o = n(3043);
      a.repeatWhen = function (e) {
        return a => new s.Observable(n => {
          let r,
            t,
            i = !1,
            m = !1,
            l = !1;
          const d = () => l && m && (n.complete(), !0),
            c = () => {
              l = !1, r = a.subscribe((0, s.operate)({
                destination: n,
                complete: () => {
                  l = !0, !d() && (t || (t = new o.Subject(), (0, s.from)(e(t)).subscribe((0, s.operate)({
                    destination: n,
                    next: () => {
                      r ? c() : i = !0;
                    },
                    complete: () => {
                      m = !0, d();
                    }
                  }))), t).next();
                }
              })), i && (r.unsubscribe(), r = null, i = !1, c());
            };
          c();
        });
      };
    },
    283(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.retry = void 0;
      const s = n(1078),
        o = n(4896),
        r = n(444);
      a.retry = function (e = 1 / 0) {
        let a;
        a = e && "object" == typeof e ? e : {
          count: e
        };
        const {
          count: n = 1 / 0,
          delay: t,
          resetOnSuccess: i = !1
        } = a;
        return n <= 0 ? o.identity : e => new s.Observable(a => {
          let o,
            m = 0;
          const l = () => {
            let d = !1;
            o = e.subscribe((0, s.operate)({
              destination: a,
              next: e => {
                i && (m = 0), a.next(e);
              },
              error: e => {
                if (m++ < n) {
                  const n = () => {
                    o ? (o.unsubscribe(), o = null, l()) : d = !0;
                  };
                  if (null != t) {
                    const o = "number" == typeof t ? (0, r.timer)(t) : (0, s.from)(t(e, m)),
                      i = (0, s.operate)({
                        destination: a,
                        next: () => {
                          i.unsubscribe(), n();
                        },
                        complete: () => {
                          a.complete();
                        }
                      });
                    o.subscribe(i);
                  } else n();
                } else a.error(e);
              }
            })), d && (o.unsubscribe(), o = null, l());
          };
          l();
        });
      };
    },
    707(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.retryWhen = void 0;
      const s = n(1078),
        o = n(3043);
      a.retryWhen = function (e) {
        return a => new s.Observable(n => {
          let r,
            t,
            i = !1;
          const m = () => {
            r = a.subscribe((0, s.operate)({
              destination: n,
              error: a => {
                t || (t = new o.Subject(), (0, s.from)(e(t)).subscribe((0, s.operate)({
                  destination: n,
                  next: () => r ? m() : i = !0
                }))), t && t.next(a);
              }
            })), i && (r.unsubscribe(), r = null, i = !1, m());
          };
          m();
        });
      };
    },
    2227(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.sample = void 0;
      const s = n(1078),
        o = n(4462);
      a.sample = function (e) {
        return a => new s.Observable(n => {
          let r = !1,
            t = null;
          a.subscribe((0, s.operate)({
            destination: n,
            next: e => {
              r = !0, t = e;
            }
          })), (0, s.from)(e).subscribe((0, s.operate)({
            destination: n,
            next: () => {
              if (r) {
                r = !1;
                const e = t;
                t = null, n.next(e);
              }
            },
            complete: o.noop
          }));
        });
      };
    },
    1334(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.sampleTime = void 0;
      const s = n(2665),
        o = n(2227),
        r = n(4952);
      a.sampleTime = function (e, a = s.asyncScheduler) {
        return (0, o.sample)((0, r.interval)(e, a));
      };
    },
    4480(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.scan = void 0;
      const s = n(1078),
        o = n(9904);
      a.scan = function (e, a) {
        const n = arguments.length >= 2;
        return r => new s.Observable(s => (0, o.scanInternals)(e, a, n, !0, !1, r, s));
      };
    },
    9904(e, a, n) {
      a.scanInternals = void 0;
      const s = n(1078);
      a.scanInternals = function (e, a, n, o, r, t, i) {
        let m = n,
          l = a,
          d = 0;
        t.subscribe((0, s.operate)({
          destination: i,
          next: a => {
            const n = d++;
            l = m ? e(l, a, n) : (m = !0, a), o && i.next(l);
          },
          complete: r ? () => {
            m && i.next(l), i.complete();
          } : void 0
        }));
      };
    },
    9782(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.sequenceEqual = void 0;
      const s = n(1078);
      a.sequenceEqual = function (e, a = (e, a) => e === a) {
        return n => new s.Observable(o => {
          const r = {
              buffer: [],
              complete: !1
            },
            t = {
              buffer: [],
              complete: !1
            },
            i = e => {
              o.next(e), o.complete();
            },
            m = (e, n) => {
              const r = (0, s.operate)({
                destination: o,
                next: s => {
                  const {
                    buffer: o,
                    complete: r
                  } = n;
                  0 === o.length ? r ? i(!1) : e.buffer.push(s) : !a(s, o.shift()) && i(!1);
                },
                complete: () => {
                  e.complete = !0;
                  const {
                    complete: a,
                    buffer: s
                  } = n;
                  a && i(0 === s.length), r?.unsubscribe();
                }
              });
              return r;
            };
          n.subscribe(m(r, t)), (0, s.from)(e).subscribe(m(t, r));
        });
      };
    }