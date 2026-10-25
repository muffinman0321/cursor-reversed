function fkk(t, e) {
  return e(t);
}
function MCi(t) {
  setTimeout(() => {
    const {
      onUnhandledError: e
    } = BXa;
    if (e) e(t);else throw t;
  });
}
function iie(t) {
  switch (kkk(t)) {
    case jae.Own:
      return t;
    case jae.InteropObservable:
      return gkk(t);
    case jae.ArrayLike:
      return dqm(t);
    case jae.Promise:
      return vkk(t);
    case jae.AsyncIterable:
      return hqm(t);
    case jae.Iterable:
      return _kk(t);
    case jae.ReadableStreamLike:
      return bkk(t);
  }
}
function gkk(t) {
  return new L4(e => {
    const n = t[Symbol.observable ?? "@@observable"]();
    if (gCe(n.subscribe)) return n.subscribe(e);
    throw new TypeError("Provided object does not correctly implement Symbol.observable");
  });
}
function dqm(t) {
  return new L4(e => {
    Skk(t, e);
  });
}
function vkk(t) {
  return new L4(e => {
    t.then(n => {
      e.closed || (e.next(n), e.complete());
    }, n => e.error(n)).then(null, MCi);
  });
}
function _kk(t) {
  return new L4(e => {
    for (const n of t) if (e.next(n), e.closed) return;
    e.complete();
  });
}
function hqm(t) {
  return new L4(e => {
    ykk(t, e).catch(n => e.error(n));
  });
}
function bkk(t) {
  return hqm(Ckk(t));
}
async function ykk(t, e) {
  for await (const n of t) if (e.next(n), e.closed) return;
  e.complete();
}
function Skk(t, e) {
  const n = t.length;
  for (let i = 0; i < n; i++) {
    if (e.closed) return;
    e.next(t[i]);
  }
  e.complete();
}
function kkk(t) {
  if (t instanceof L4) return jae.Own;
  if (Ikk(t)) return jae.InteropObservable;
  if (Akk(t)) return jae.ArrayLike;
  if (Ekk(t)) return jae.Promise;
  if (wkk(t)) return jae.AsyncIterable;
  if (xkk(t)) return jae.Iterable;
  if (Tkk(t)) return jae.ReadableStreamLike;
  throw new TypeError(`You provided ${t !== null && typeof t == "object" ? "an invalid object" : `'${t}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
}
function gCe(t) {
  return typeof t == "function";
}
function wkk(t) {
  return Symbol.asyncIterator && gCe(t?.[Symbol.asyncIterator]);
}
async function* Ckk(t) {
  const e = t.getReader();
  try {
    for (;;) {
      const {
        value: n,
        done: i
      } = await e.read();
      if (i) return;
      yield n;
    }
  } finally {
    e.releaseLock();
  }
}
function Tkk(t) {
  return gCe(t?.getReader);
}
function Ekk(t) {
  return gCe(t?.then);
}
function Ikk(t) {
  return gCe(t[Symbol.observable ?? "@@observable"]);
}
function xkk(t) {
  return gCe(t?.[Symbol.iterator]);
}
function Akk(t) {
  return t && typeof t.length == "number" && !gCe(t);
}
function pqm(t) {
  return FXa("E", void 0, t);
}
function mqm(t) {
  return FXa("N", t, void 0);
}
function FXa(t, e, n) {
  return {
    kind: t,
    value: e,
    error: n
  };
}
var its,
  jIn,
  eTt,
  BXa,
  fqm,
  L4,
  jae,
  UXa,
  rU = L({
    "Observable.js"() {
      E(), its = class extends Error {
        errors;
        constructor(t) {
          super(t ? `${t.length} errors occurred during unsubscription:
${t.map((e, n) => `${n + 1}) ${e.toString()}`).join(`
  `)}` : ""), this.errors = t, this.name = "UnsubscriptionError";
        }
      }, jIn = class gdy {
        initialTeardown;
        static EMPTY = (() => {
          const e = new gdy();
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
              initialTeardown: n
            } = this;
            if (gCe(n)) try {
              n();
            } catch (r) {
              e = r instanceof its ? r.errors : [r];
            }
            const {
              _finalizers: i
            } = this;
            if (i) {
              this._finalizers = null;
              for (const r of i) try {
                uqm(r);
              } catch (s) {
                e = e ?? [], s instanceof its ? e.push(...s.errors) : e.push(s);
              }
            }
            if (e) throw new its(e);
          }
        }
        add(e) {
          e && e !== this && (this.closed ? uqm(e) : (e && "add" in e && e.add(() => {
            this.remove(e);
          }), this._finalizers ??= new Set(), this._finalizers.add(e)));
        }
        remove(e) {
          this._finalizers?.delete(e);
        }
      }, typeof Symbol.dispose == "symbol" && (jIn.prototype[Symbol.dispose] = jIn.prototype.unsubscribe), eTt = class vdy extends jIn {
        isStopped = !1;
        destination;
        _nextOverride = null;
        _errorOverride = null;
        _completeOverride = null;
        _onFinalize = null;
        constructor(e, n) {
          super(), this.destination = e instanceof vdy ? e : pkk(e), this._nextOverride = n?.next ?? null, this._errorOverride = n?.error ?? null, this._completeOverride = n?.complete ?? null, this._onFinalize = n?.finalize ?? null, this._next = this._nextOverride ? ukk : this._next, this._error = this._errorOverride ? dkk : this._error, this._complete = this._completeOverride ? hkk : this._complete, mkk(e) && e.add(this);
        }
        next(e) {
          this.isStopped ? OXa(mqm(e), this) : this._next(e);
        }
        error(e) {
          this.isStopped ? OXa(pqm(e), this) : (this.isStopped = !0, this._error(e));
        }
        complete() {
          this.isStopped ? OXa(UXa, this) : (this.isStopped = !0, this._complete());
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
      }, BXa = {
        onUnhandledError: null,
        onStoppedNotification: null
      }, fqm = class {
        partialObserver;
        constructor(t) {
          this.partialObserver = t;
        }
        next(t) {
          const {
            partialObserver: e
          } = this;
          if (e.next) try {
            e.next(t);
          } catch (n) {
            MCi(n);
          }
        }
        error(t) {
          const {
            partialObserver: e
          } = this;
          if (e.error) try {
            e.error(t);
          } catch (n) {
            MCi(n);
          } else MCi(t);
        }
        complete() {
          const {
            partialObserver: t
          } = this;
          if (t.complete) try {
            t.complete();
          } catch (e) {
            MCi(e);
          }
        }
      }, L4 = class {
        constructor(t) {
          t && (this._subscribe = t);
        }
        subscribe(t) {
          const e = t instanceof eTt ? t : new eTt(t);
          return e.add(this._trySubscribe(e)), e;
        }
        _trySubscribe(t) {
          try {
            return this._subscribe(t);
          } catch (e) {
            t.error(e);
          }
        }
        forEach(t) {
          return new Promise((e, n) => {
            const i = new eTt({
              next: r => {
                try {
                  t(r);
                } catch (s) {
                  n(s), i.unsubscribe();
                }
              },
              error: n,
              complete: e
            });
            this.subscribe(i);
          });
        }
        _subscribe(t) {}
        [Symbol.observable ?? "@@observable"]() {
          return this;
        }
        pipe(...t) {
          return t.reduce(fkk, this);
        }
        [Symbol.asyncIterator]() {
          let t,
            e = !1,
            n,
            i = !1;
          const r = [],
            s = [],
            o = l => {
              for (e = !0, n = l; s.length;) {
                const [c, u] = s.shift();
                u(l);
              }
            },
            a = () => {
              for (i = !0; s.length;) {
                const [l] = s.shift();
                l({
                  value: void 0,
                  done: !0
                });
              }
            };
          return {
            next: () => (t || (t = this.subscribe({
              next: l => {
                if (s.length) {
                  const [c] = s.shift();
                  c({
                    value: l,
                    done: !1
                  });
                } else r.push(l);
              },
              error: o,
              complete: a
            })), r.length ? Promise.resolve({
              value: r.shift(),
              done: !1
            }) : i ? Promise.resolve({
              value: void 0,
              done: !0
            }) : e ? Promise.reject(n) : new Promise((l, c) => {
              s.push([l, c]);
            })),
            throw: l => (t?.unsubscribe(), o(l), Promise.reject(l)),
            return: () => (t?.unsubscribe(), a(), Promise.resolve({
              value: void 0,
              done: !0
            })),
            [Symbol.asyncIterator]() {
              return this;
            }
          };
        }
      }, (function (t) {
        t[t.Own = 0] = "Own", t[t.InteropObservable = 1] = "InteropObservable", t[t.ArrayLike = 2] = "ArrayLike", t[t.Promise = 3] = "Promise", t[t.AsyncIterable = 4] = "AsyncIterable", t[t.Iterable = 5] = "Iterable", t[t.ReadableStreamLike = 6] = "ReadableStreamLike";
      })(jae || (jae = {})), UXa = FXa("C", void 0, void 0);
    }
  }),
  jXa,
  gqm = L({
    "Subject.js"() {
      E(), rU(), jXa = class extends L4 {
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
        next(t) {
          if (!this._closed) {
            const {
                observers: e
              } = this,
              n = e.length;
            for (let i = 0; i < n; i++) e[i].next(t);
          }
        }
        error(t) {
          if (!this._closed) {
            this.hasError = this._closed = !0, this.thrownError = t;
            const {
                observers: e
              } = this,
              n = e.length;
            for (let i = 0; i < n; i++) e[i].error(t);
            this._clearObservers();
          }
        }
        complete() {
          if (!this._closed) {
            this._closed = !0;
            const {
                observers: t
              } = this,
              e = t.length;
            for (let n = 0; n < e; n++) t[n].complete();
            this._clearObservers();
          }
        }
        unsubscribe() {
          this._closed = !0, this._clearObservers();
        }
        get observed() {
          return this.currentObservers.size > 0;
        }
        _subscribe(t) {
          return this._checkFinalizedStatuses(t), this._innerSubscribe(t);
        }
        _innerSubscribe(t) {
          if (this.hasError || this._closed) return jIn.EMPTY;
          const {
              currentObservers: e
            } = this,
            n = this._observerCounter++;
          return e.set(n, t), this.observerSnapshot = void 0, t.add(() => {
            e.delete(n), this.observerSnapshot = void 0;
          }), t;
        }
        _checkFinalizedStatuses(t) {
          const {
            hasError: e,
            thrownError: n,
            _closed: i
          } = this;
          e ? t.error(n) : i && t.complete();
        }
        asObservable() {
          return new L4(t => this.subscribe(t));
        }
      };
    }
  }),
  $Xa,
  Rkk = L({
    "dateTimestampProvider.js"() {
      E(), $Xa = {
        now() {
          return ($Xa.delegate || Date).now();
        },
        delegate: void 0
      };
    }
  }),
  vqm,
  Pkk = L({
    "Action.js"() {
      E(), rU(), vqm = class extends jIn {
        constructor(t, e) {
          super();
        }
        schedule(t, e = 0) {
          return this;
        }
      };
    }
  }),
  DCi,
  Mkk = L({
    "intervalProvider.js"() {
      E(), DCi = {
        setInterval(t, e, ...n) {
          const {
            delegate: i
          } = DCi;
          return i?.setInterval ? i.setInterval(t, e, ...n) : setInterval(t, e, ...n);
        },
        clearInterval(t) {
          const {
            delegate: e
          } = DCi;
          return (e?.clearInterval || clearInterval)(t);
        },
        delegate: void 0
      };
    }
  });
function Dkk(t, e) {
  if (t) {
    const n = t.indexOf(e);
    0 <= n && t.splice(n, 1);
  }
}
var Nkk = L({
    "arrRemove.js"() {
      E();
    }
  }),
  _qm,
  Lkk = L({
    "AsyncAction.js"() {
      E(), Pkk(), Mkk(), Nkk(), _qm = class extends vqm {
        scheduler;
        work;
        id;
        state;
        delay;
        pending = !1;
        constructor(t, e) {
          super(t, e), this.scheduler = t, this.work = e;
        }
        schedule(t, e = 0) {
          if (this.closed) return this;
          this.state = t;
          const n = this.id,
            i = this.scheduler;
          return n != null && (this.id = this.recycleAsyncId(i, n, e)), this.pending = !0, this.delay = e, this.id = this.id ?? this.requestAsyncId(i, this.id, e), this;
        }
        requestAsyncId(t, e, n = 0) {
          return DCi.setInterval(t.flush.bind(t, this), n);
        }
        recycleAsyncId(t, e, n = 0) {
          if (n != null && this.delay === n && this.pending === !1) return e;
          e != null && DCi.clearInterval(e);
        }
        execute(t, e) {
          if (this.closed) return new Error("executing a cancelled action");
          this.pending = !1;
          const n = this._execute(t, e);
          if (n) return n;
          this.pending === !1 && this.id != null && (this.id = this.recycleAsyncId(this.scheduler, this.id, null));
        }
        _execute(t, e) {
          let n = !1,
            i;
          try {
            this.work(t);
          } catch (r) {
            n = !0, i = r || new Error("Scheduled action threw falsy error");
          }
          if (n) return this.unsubscribe(), i;
        }
        unsubscribe() {
          if (!this.closed) {
            const {
                id: t,
                scheduler: e
              } = this,
              {
                actions: n
              } = e;
            this.work = this.state = this.scheduler = null, this.pending = !1, Dkk(n, this), t != null && (this.id = this.recycleAsyncId(e, t, null)), this.delay = null, super.unsubscribe();
          }
        }
      };
    }
  }),
  HXa,
  Okk = L({
    "Scheduler.js"() {
      E(), Rkk(), HXa = class _dy {
        schedulerActionCtor;
        static now = $Xa.now;
        constructor(e, n = _dy.now) {
          this.schedulerActionCtor = e, this.now = n;
        }
        now;
        schedule(e, n = 0, i) {
          return new this.schedulerActionCtor(this, e).schedule(i, n);
        }
      };
    }
  }),
  bqm,
  Fkk = L({
    "AsyncScheduler.js"() {
      E(), Okk(), bqm = class extends HXa {
        actions = [];
        _active = !1;
        _scheduled;
        constructor(t, e = HXa.now) {
          super(t, e);
        }
        flush(t) {
          const {
            actions: e
          } = this;
          if (this._active) {
            e.push(t);
            return;
          }
          let n;
          this._active = !0;
          do if (n = t.execute(t.state, t.delay)) break; while (t = e.shift());
          if (this._active = !1, n) {
            for (; t = e.shift();) t.unsubscribe();
            throw n;
          }
        }
      };
    }
  }),
  rts,
  WXa = L({
    "async.js"() {
      E(), Lkk(), Fkk(), rts = new bqm(_qm);
    }
  });
function yqm(t) {
  return t;
}
var Sqm = L({
    "identity.js"() {
      E();
    }
  }),
  GXa,
  kqm = L({
    "EmptyError.js"() {
      E(), GXa = class extends Error {
        constructor() {
          super("no elements in sequence"), this.name = "EmptyError";
        }
      };
    }
  });
function Bkk(t, e) {
  const n = typeof e == "object";
  return new Promise((i, r) => {
    let s = !1,
      o;
    t.subscribe({
      next: a => {
        o = a, s = !0;
      },
      error: r,
      complete: () => {
        s ? i(o) : n ? i(e.defaultValue) : r(new GXa());
      }
    });
  });
}
var Ukk = L({
  "lastValueFrom.js"() {
    E(), kqm();
  }
});
function tTt(t, e) {
  const n = typeof e == "object";
  return new Promise((i, r) => {
    const s = new eTt({
      next: o => {
        i(o), s.unsubscribe();
      },
      error: r,
      complete: () => {
        n ? i(e.defaultValue) : r(new GXa());
      }
    });
    t.subscribe(s);
  });
}
var jkk = L({
  "firstValueFrom.js"() {
    E(), rU(), kqm();
  }
});
function wqm(t) {
  return t instanceof Date && !isNaN(t);
}
var Cqm = L({
  "isDate.js"() {
    E();
  }
});
function NCi(t, e, n, i = 0, r = !1) {
  if (!t.closed) {
    const s = e.schedule(function () {
      n(), r ? t.add(this.schedule(null, i)) : this.unsubscribe();
    }, i);
    if (t.add(s), !r) return s;
  }
}
var sts = L({
  "executeSchedule.js"() {
    E();
  }
});
function Tqm(t, e) {
  const {
    first: n,
    each: i,
    with: r = $kk,
    scheduler: s = e ?? rts,
    meta: o = null
  } = wqm(t) ? {
    first: t
  } : typeof t == "number" ? {
    each: t
  } : t;
  if (n == null && i == null) throw new TypeError("No timeout provided.");
  return a => new L4(l => {
    let c,
      u,
      d = null,
      h = 0;
    const p = f => {
      u = NCi(l, s, () => {
        try {
          c.unsubscribe(), iie(r({
            meta: o,
            lastValue: d,
            seen: h
          })).subscribe(l);
        } catch (g) {
          l.error(g);
        }
      }, f);
    };
    c = a.subscribe(uPe({
      destination: l,
      next: f => {
        u?.unsubscribe(), h++, l.next(d = f), i > 0 && p(i);
      },
      finalize: () => {
        u?.unsubscribe(), d = null;
      }
    })), !h && p(n != null ? typeof n == "number" ? n : +n - s.now() : i);
  });
}
function $kk(t) {
  throw new Eqm(t);
}
var Eqm,
  Hkk = L({
    "timeout.js"() {
      E(), WXa(), Cqm(), rU(), sts(), Eqm = class extends Error {
        info;
        constructor(t = null) {
          super("Timeout has occurred"), this.info = t, this.name = "TimeoutError";
        }
      };
    }
  });
function Wkk(t) {
  return t && gCe(t.schedule);
}
var Gkk = L({
  "isScheduler.js"() {
    E(), rU();
  }
});
function nTt(t) {
  return e => new L4(n => {
    let i = 0;
    e.subscribe(uPe({
      destination: n,
      next: r => {
        n.next(t(r, i++));
      }
    }));
  });
}
var qkk = L({
    "map.js"() {
      E(), rU();
    }
  }),
  Iqm,
  zkk = L({
    "empty.js"() {
      E(), rU(), Iqm = new L4(t => t.complete());
    }
  });
function Vkk(t, e, n, i, r, s, o, a) {
  const l = [];
  let c = 0,
    u = 0,
    d = !1;
  const h = () => {
      d && !l.length && !c && e.complete();
    },
    p = g => c < i ? f(g) : l.push(g),
    f = g => {
      s && e.next(g), c++;
      let _ = !1;
      iie(n(g, u++)).subscribe(uPe({
        destination: e,
        next: b => {
          r?.(b), s ? p(b) : e.next(b);
        },
        complete: () => {
          _ = !0;
        },
        finalize: () => {
          if (_) try {
            for (c--; l.length && c < i;) {
              const b = l.shift();
              o ? NCi(e, o, () => f(b)) : f(b);
            }
            h();
          } catch (b) {
            e.error(b);
          }
        }
      }));
    };
  return t.subscribe(uPe({
    destination: e,
    next: p,
    complete: () => {
      d = !0, h();
    }
  })), () => {
    a?.();
  };
}
var Kkk = L({
  "mergeInternals.js"() {
    E(), rU(), sts();
  }
});
function qXa(t, e = 1 / 0) {
  return n => new L4(i => Vkk(n, i, t, e));
}
var xqm = L({
  "mergeMap.js"() {
    E(), rU(), Kkk();
  }
});
function ots(t = 1 / 0) {
  return qXa(yqm, t);
}
var Ykk = L({
  "mergeAll.js"() {
    E(), xqm(), Sqm();
  }
});
function LCi(t) {
  return new L4(e => {
    iie(t()).subscribe(e);
  });
}
var Xkk = L({
  "defer.js"() {
    E(), rU();
  }
});
function Qkk(t = 0, e, n = rts) {
  let i = -1;
  return e != null && (Wkk(e) ? n = e : i = e), new L4(r => {
    let s = wqm(t) ? +t - n.now() : t;
    s < 0 && (s = 0);
    let o = 0;
    return NCi(r, n, () => {
      r.next(o++), 0 <= i ? NCi(r, n, () => {
        r.next(o++);
      }, i, !0) : r.complete();
    }, s);
  });
}
var Zkk = L({
  "timer.js"() {
    E(), rU(), WXa(), Gkk(), Cqm(), sts();
  }
});
function Aqm(...t) {
  return dqm(t);
}
var Jkk = L({
  "of.js"() {
    E(), rU();
  }
});
function Rqm(t, e) {
  return n => new L4(i => {
    let r = 0;
    n.subscribe(uPe({
      destination: i,
      next: s => t.call(e, s, r++) && i.next(s)
    }));
  });
}
var e0k = L({
  "filter.js"() {
    E(), rU();
  }
});
function t0k(t) {
  return new L4(e => {
    e.error(t());
  });
}
var n0k = L({
    "throwError.js"() {
      E(), rU();
    }
  }),
  i0k = L({
    "types.js"() {
      E();
    }
  });
function zXa(t) {
  return e => new L4(n => {
    let i = null,
      r = !1,
      s;
    i = e.subscribe(uPe({
      destination: n,
      error: o => {
        s = iie(t(o, zXa(t)(e))), i ? (i.unsubscribe(), i = null, s.subscribe(n)) : r = !0;
      }
    })), r && (i.unsubscribe(), i = null, s.subscribe(n));
  });
}
var r0k = L({
  "catchError.js"() {
    E(), rU();
  }
});
function s0k(t, e, n, i, r, s, o) {
  let a = n,
    l = e,
    c = 0;
  s.subscribe(uPe({
    destination: o,
    next: u => {
      const d = c++;
      l = a ? t(l, u, d) : (a = !0, u), i && o.next(l);
    },
    complete: r ? () => {
      a && o.next(l), o.complete();
    } : void 0
  }));
}
var o0k = L({
  "scanInternals.js"() {
    E(), rU();
  }
});
function ats(t, e) {
  const n = arguments.length >= 2;
  return i => new L4(r => s0k(t, e, n, !1, !0, i, r));
}
var a0k = L({
  "reduce.js"() {
    E(), o0k(), rU();
  }
});
function l0k(t, e = rts) {
  return n => new L4(i => {
    let r, s;
    n.subscribe(uPe({
      destination: i,
      next: o => {
        r = o, s?.unsubscribe(), s = NCi(i, e, () => {
          s = void 0;
          const a = r;
          r = null, i.next(a);
        }, t);
      },
      complete: () => {
        s && i.next(r), i.complete();
      },
      finalize: () => {
        r = s = null;
      }
    }));
  });
}
var c0k = L({
  "debounceTime.js"() {
    E(), WXa(), rU(), sts();
  }
});
function u0k(t) {
  return t <= 0 ? () => Iqm : e => new L4(n => {
    let i = 0;
    const r = uPe({
      destination: n,
      next: s => {
        ++i < t ? n.next(s) : (r.unsubscribe(), n.next(s), n.complete());
      }
    });
    e.subscribe(r);
  });
}
var d0k = L({
  "take.js"() {
    E(), zkk(), rU();
  }
});
function h0k() {
  return t => new L4(e => {
    t.subscribe(uPe({
      destination: e,
      next: n => {
        e.next(mqm(n));
      },
      error: n => {
        e.next(pqm(n)), e.complete();
      },
      complete: () => {
        e.next(UXa), e.complete();
      }
    }));
  });
}
var p0k = L({
  "materialize.js"() {
    E(), rU();
  }
});
function m0k(t = 1 / 0) {
  let e;
  t && typeof t == "object" ? e = t : e = {
    count: t
  };
  const {
    count: n = 1 / 0,
    delay: i,
    resetOnSuccess: r = !1
  } = e;
  return n <= 0 ? yqm : s => new L4(o => {
    let a = 0,
      l;
    const c = () => {
      let u = !1;
      l = s.subscribe(uPe({
        destination: o,
        next: d => {
          r && (a = 0), o.next(d);
        },
        error: d => {
          if (a++ < n) {
            const h = () => {
              l ? (l.unsubscribe(), l = null, c()) : u = !0;
            };
            if (i != null) {
              const p = typeof i == "number" ? Qkk(i) : iie(i(d, a)),
                f = uPe({
                  destination: o,
                  next: () => {
                    f.unsubscribe(), h();
                  },
                  complete: () => {
                    o.complete();
                  }
                });
              p.subscribe(f);
            } else h();
          } else o.error(d);
        }
      })), u && (l.unsubscribe(), l = null, c());
    };
    c();
  });
}
var f0k = L({
  "retry.js"() {
    E(), rU(), Sqm(), Zkk();
  }
});
function g0k(t = {}) {
  const {
    connector: e = () => new jXa(),
    resetOnError: n = !0,
    resetOnComplete: i = !0,
    resetOnRefCountZero: r = !0
  } = t;
  return s => {
    let o,
      a,
      l,
      c = 0,
      u = !1,
      d = !1;
    const h = () => {
        a?.unsubscribe(), a = void 0;
      },
      p = () => {
        h(), o = l = void 0, u = d = !1;
      },
      f = () => {
        const g = o;
        p(), g?.unsubscribe();
      };
    return new L4(g => {
      c++, !d && !u && h();
      const _ = l = l ?? e();
      g.add(() => {
        c--, c === 0 && !d && !u && (a = VXa(f, r));
      }), _.subscribe(g), !o && c > 0 && (o = new eTt({
        next: b => _.next(b),
        error: b => {
          d = !0, h(), a = VXa(p, n, b), _.error(b);
        },
        complete: () => {
          u = !0, h(), a = VXa(p, i), _.complete();
        }
      }), iie(s).subscribe(o));
    });
  };
}
function VXa(t, e, ...n) {
  if (e === !0) {
    t();
    return;
  }
  if (e === !1) return;
  const i = new eTt({
    next: () => {
      i.unsubscribe(), t();
    }
  });
  return iie(e(...n)).subscribe(i);
}
var v0k = L({
    "share.js"() {
      E(), rU(), gqm();
    }
  }),
  Pqm = L({
    "index.js"() {
      E(), rU(), gqm(), Ukk(), jkk(), Xkk(), Jkk(), n0k(), i0k(), r0k(), c0k(), e0k(), qkk(), p0k(), Ykk(), xqm(), a0k(), f0k(), v0k(), d0k(), Hkk();
    }
  });
function OCi(t, e, n) {
  const {
      max: i = 4
    } = n ?? {},
    r = o => LCi(() => iie(e(o)).pipe(nTt(a => ({
      k: o,
      v: a
    })))),
    s = iie(t).pipe(nTt(r), ots(i), ats((o, a) => (o.set(a.k, a.v), o), new Map()));
  return tTt(s);
}
async function Xot(t, e, n) {
  const {
      max: i = 4
    } = n ?? {},
    r = o => LCi(() => iie(e(t[o])).pipe(nTt(a => ({
      idx: o,
      v: a
    })))),
    s = iie(t.map((o, a) => a)).pipe(nTt(r), ots(i), ats((o, a) => (o[a.idx] = a.v, o), []));
  return tTt(s);
}
function Mqm(t, e, n) {
  const {
      max: i = 4
    } = n ?? {},
    r = o => LCi(() => iie(e(t[o])).pipe(nTt(a => ({
      idx: o,
      result: {
        status: "fulfilled",
        value: a
      }
    })), zXa(a => Aqm({
      idx: o,
      result: {
        status: "rejected",
        reason: a
      }
    })))),
    s = iie(t.map((o, a) => a)).pipe(nTt(r), ots(i), ats((o, a) => (o[a.idx] = a.result, o), []));
  return tTt(s);
}
function _0k(t, e, n) {
  return tTt(iie(t).pipe(Tqm({
    first: e,
    with: () => t0k(() => new KXa(n ?? `Promise timed out after ${e}ms`))
  })));
}
function b0k(t, e = 3) {
  const n = LCi(() => iie(t())).pipe(m0k(e));
  return tTt(n);
}
var KXa,
  Dqm,
  y0k = L({
    "promise-extras.ts"() {
      "use strict";

      E(), Pqm(), KXa = class extends Error {
        constructor(t) {
          super(t), this.name = "TimeoutError";
        }
      }, Dqm = class {
        constructor(t) {
          this.opQueue = new jXa(), this.nextOperation = 1;
          const {
            max: e = 4
          } = t ?? {};
          this.opResultStream = this.opQueue.pipe(ots(e), g0k()), this.dispose = this.opResultStream.subscribe();
        }
        enqueue(t) {
          const e = this.nextOperation++,
            n = LCi(() => iie(t()).pipe(nTt(r => ({
              id: e,
              result: r
            })), zXa(r => Aqm({
              id: e,
              error: r
            })))),
            i = tTt(this.opResultStream.pipe(Rqm(r => r.id === e))).then(r => r.error ? Promise.reject(r.error) : Promise.resolve(r.result));
          return this.opQueue.next(n), i;
        }
        enqueueList(t, e) {
          return t.length === 0 ? Promise.resolve(new Map()) : tTt(iie(t).pipe(qXa(n => this.enqueue(() => e(n)).then(i => ({
            key: n,
            value: i
          }))), ats((n, i) => (n.set(i.key, i.value), n), new Map())));
        }
        close() {
          this.opQueue.complete();
          const t = Bkk(this.opResultStream.pipe(h0k(), nTt(() => {})));
          return this.dispose.unsubscribe(), t;
        }
      };
    }
  });
function YXa(t) {
  if (t === void 0) return !1;
  const e = Number.parseInt(t, 10);
  return e > 0 && String(e) === t;
}
function Nqm(t, e) {
  return eQa.test(t) && eQa.test(e);
}
function lts({
  owner: t,
  repo: e,
  prNumber: n
}) {
  if (!(!Nqm(t, e) || !YXa(n))) return {
    provider: "github",
    owner: t,
    repo: e,
    prNumber: n,
    canonicalUrl: `https://github.com/${t.toLowerCase()}/${e.toLowerCase()}/pull/${n}`
  };
}
function XXa({
  identityHost: t,
  owner: e,
  repo: n,
  prNumber: i
}) {
  return `https://${t}/codebase/${e.toLowerCase()}/${n.toLowerCase()}/pull/${i}`;
}
function Lqm({
  identityHost: t,
  owner: e,
  repo: n,
  prNumber: i
}) {
  if (!(!M9t.has(t) || !Nqm(e, n) || !YXa(i))) return {
    provider: "origin",
    owner: e,
    repo: n,
    prNumber: i,
    canonicalUrl: XXa({
      identityHost: t,
      owner: e,
      repo: n,
      prNumber: i
    })
  };
}
function QXa(t) {
  return Ot1(t);
}
function ZXa(t) {
  return M9t.has(t.toLowerCase());
}
function S0k(t) {
  const e = t.toLowerCase();
  for (const [n, i] of M9t) if (i === e) return n;
}
function k0k(t) {
  const e = lI(t);
  if (e?.provider === "origin") return {
    hostname: new URL(e.canonicalUrl).hostname,
    owner: e.owner,
    repo: e.repo,
    prNumber: Number.parseInt(e.prNumber, 10)
  };
}
function w0k(t) {
  return t.length >= 4 && t[2] === "pull" ? lts({
    owner: t[0] ?? "",
    repo: t[1] ?? "",
    prNumber: t[3] ?? ""
  }) : void 0;
}
function C0k(t) {
  return t.length >= 5 && t[0] === "github" && t[1] === "pr" ? lts({
    owner: t[2] ?? "",
    repo: t[3] ?? "",
    prNumber: t[4] ?? ""
  }) : void 0;
}
function T0k({
  hostname: t,
  pathParts: e
}) {
  if (e.length >= 5 && e[0] === "github" && e[1] === "pr") return lts({
    owner: e[2] ?? "",
    repo: e[3] ?? "",
    prNumber: e[4] ?? ""
  });
  if (e.length >= 5 && e[0] === "github" && e[3] === "pull") return lts({
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[4] ?? ""
  });
  const n = Lt1(t);
  return n !== void 0 && e.length >= 4 && e[0] === "pr" ? Lqm({
    identityHost: n,
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[3] ?? ""
  }) : void 0;
}
function E0k({
  hostname: t,
  pathParts: e
}) {
  return e.length === 5 && e[0] === "codebase" && e[3] === "pull" ? Lqm({
    identityHost: t,
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[4] ?? ""
  }) : void 0;
}
function lI(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (e.protocol !== "http:" && e.protocol !== "https:") return;
  const n = e.hostname.toLowerCase(),
    i = e.pathname.split("/").filter(Boolean);
  return Fqm.has(n) ? w0k(i) : Bqm.has(n) ? C0k(i) : QXa(n) ? T0k({
    hostname: n,
    pathParts: i
  }) : ZXa(n) && e.protocol === "https:" && e.port === "" ? E0k({
    hostname: n,
    pathParts: i
  }) : void 0;
}
function vCe(t) {
  return lI(t)?.canonicalUrl;
}
function I0k({
  prUrl: t,
  commitSha: e
}) {
  const n = t?.trim(),
    i = e.trim();
  if (!n || !i) return;
  const r = lI(n);
  if (r === void 0) return;
  const s = encodeURIComponent(r.owner.toLowerCase()),
    o = encodeURIComponent(r.repo.toLowerCase()),
    a = encodeURIComponent(i);
  return r.provider === "github" ? `https://github.com/${s}/${o}/commit/${a}` : `https://${new URL(r.canonicalUrl).hostname}/codebase/${s}/${o}/commit/${a}`;
}
function sV(t) {
  const e = t?.trim();
  if (!e) return;
  const n = lI(e);
  if (n !== void 0) return n.prNumber;
  try {
    const i = new URL(e).pathname.split("/").filter(Boolean);
    let r = -1,
      s;
    for (const o of ["pull", "merge_requests", "pull-requests", "pullrequest"]) {
      const a = i.lastIndexOf(o),
        l = i[a + 1];
      a > r && YXa(l) && (r = a, s = l);
    }
    return s;
  } catch {
    return;
  }
}
function Oqm(t) {
  const e = t.owner.toLowerCase(),
    n = t.repo.toLowerCase();
  if (t.provider === "github") return `https://github.com/${e}/${n}`;
  const i = new URL(t.canonicalUrl).hostname,
    r = M9t.get(i);
  return r === void 0 ? void 0 : `https://${r}${Ges({
    owner: e,
    name: n
  })}`;
}
function JXa(t) {
  const e = t.owner.toLowerCase(),
    n = t.repo.toLowerCase(),
    i = `https://github.com/${e}/${n}`;
  if (t.provider === "github") {
    const s = [...M9t.values()].map(o => `https://${o}${Ges({
      owner: e,
      name: n
    })}`);
    return [i, ...s];
  }
  const r = Oqm(t);
  return r === void 0 ? [] : [r, i];
}
var Fqm,
  eQa,
  Bqm,
  x0k = L({
    "pull-request-identity.ts"() {
      "use strict";

      E(), _a(), Ves(), Fqm = new Set(["github.com", "www.github.com"]), eQa = /^[A-Za-z0-9_.-]+$/, Bqm = new Set(["app.graphite.com", "app.graphite.dev"]);
    }
  });
function A0k(t) {
  if (t.containerStartMs !== void 0 && t.containerEndMs !== void 0) return {
    startMs: t.containerStartMs,
    endMs: t.containerEndMs
  };
  let e, n;
  for (const i of t.phases) i.startMs !== void 0 && (e = e === void 0 ? i.startMs : Math.min(e, i.startMs)), i.endMs !== void 0 && (n = n === void 0 ? i.endMs : Math.max(n, i.endMs));
  if (!(e === void 0 || n === void 0)) return {
    startMs: e,
    endMs: n
  };
}
var R0k = L({
  "setup-total-span.ts"() {
    "use strict";

    E();
  }
});
function tQa({
  pluginId: t,
  pluginName: e,
  marketplaceId: n,
  marketplace: i
}) {
  const r = t?.trim();
  if (r) return r;
  const s = e?.trim();
  if (s) return `${n?.trim() || i?.trim() || ""}\0${s}`;
}
function Uqm(t) {
  if (t === void 0 || t.includes("\0")) return;
  const e = t.trim();
  return e.length > 0 ? e : void 0;
}
function cts(t) {
  const e = t?.trim();
  if (!e) return;
  const n = e.replace(/\\/g, "/");
  if (FCi(n) || n.startsWith("./") || n.startsWith("../") || n.startsWith("~/")) return;
  try {
    const r = new URL(e);
    if (r.protocol === "file:" || !r.hostname) return;
  } catch {}
  const i = cg(e);
  return i.length > 0 && !FCi(i) ? i : void 0;
}
function FCi(t) {
  return t.startsWith("/") || /^[a-zA-Z]:/.test(t) || t.startsWith("//");
}
function BCi(t) {
  const e = t?.trim().normalize("NFC");
  if (!e) return;
  const n = e.replace(/\\/g, "/").replace(/\/+$/g, "");
  if (!n) return;
  const i = n.split("/").filter(s => s.length > 0);
  if (i.length === 0) return;
  const r = i[i.length - 1];
  return r !== void 0 && r.toLowerCase() === "skill.md" && i.length >= 2 ? i[i.length - 2] : r;
}
function uts(t) {
  const e = t?.trim().normalize("NFC");
  if (!e) return;
  const n = e.replace(/\\/g, "/").replace(/\/+$/g, "");
  if (n.length === 0) return;
  let i = n,
    r = i.replace(iQa, "");
  for (; r.length > 0 && r !== i;) i = r, r = i.replace(iQa, "");
  return i;
}
function UCi(t, e) {
  const n = t === "skill" ? uts(BCi(e)) : t === "command" ? uts(e) : e?.trim().normalize("NFC") || void 0;
  if (!(n === void 0 || n.length === 0)) return `${t}:${n.toLowerCase().normalize("NFC")}`;
}
function jqm(t, e) {
  const n = e?.trim().normalize("NFC").replace(/\\/g, "/");
  if (n?.startsWith("/") || /^[a-zA-Z]:/.test(n ?? "")) return;
  const r = (t === "skill" ? uts(BCi(e)) : t === "command" ? uts(e) : e?.trim().normalize("NFC") || void 0)?.replace(/\\/g, "/").normalize("NFC");
  if (!(r === void 0 || r.startsWith("/") || /^[a-zA-Z]:/.test(r))) return r.toLowerCase().normalize("NFC");
}
function $qm(t) {
  if (t === void 0) return;
  let e = t.trim().normalize("NFC").replace(/\\/g, "/");
  if (e.length !== 0) return (/^[a-zA-Z]:/.test(e) || e.startsWith("//")) && (e = e.toLowerCase().normalize("NFC")), e = e.replace(/\/+$/g, ""), e.length === 0 ? "/" : /^[a-zA-Z]:$/.test(e) ? `${e}/` : e;
}