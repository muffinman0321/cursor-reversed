var Djv = W({
    "arrRemove.js"() {
      I();
    }
  }),
  UKd,
  Pjv = W({
    "AsyncAction.js"() {
      I(), Ajv(), Rjv(), Djv(), UKd = class extends BKd {
        scheduler;
        work;
        id;
        state;
        delay;
        pending = !1;
        constructor(e, t) {
          super(e, t), this.scheduler = e, this.work = t;
        }
        schedule(e, t = 0) {
          if (this.closed) return this;
          this.state = e;
          const n = this.id,
            i = this.scheduler;
          return n != null && (this.id = this.recycleAsyncId(i, n, t)), this.pending = !0, this.delay = t, this.id = this.id ?? this.requestAsyncId(i, this.id, t), this;
        }
        requestAsyncId(e, t, n = 0) {
          return aFn.setInterval(e.flush.bind(e, this), n);
        }
        recycleAsyncId(e, t, n = 0) {
          if (n != null && this.delay === n && this.pending === !1) return t;
          t != null && aFn.clearInterval(t);
        }
        execute(e, t) {
          if (this.closed) return new Error("executing a cancelled action");
          this.pending = !1;
          const n = this._execute(e, t);
          if (n) return n;
          this.pending === !1 && this.id != null && (this.id = this.recycleAsyncId(this.scheduler, this.id, null));
        }
        _execute(e, t) {
          let n = !1,
            i;
          try {
            this.work(e);
          } catch (r) {
            n = !0, i = r || new Error("Scheduled action threw falsy error");
          }
          if (n) return this.unsubscribe(), i;
        }
        unsubscribe() {
          if (!this.closed) {
            const {
                id: e,
                scheduler: t
              } = this,
              {
                actions: n
              } = t;
            this.work = this.state = this.scheduler = null, this.pending = !1, Mjv(n, this), e != null && (this.id = this.recycleAsyncId(t, e, null)), this.delay = null, super.unsubscribe();
          }
        }
      };
    }
  }),
  Hpo,
  Ljv = W({
    "Scheduler.js"() {
      I(), xjv(), Hpo = class jXm {
        schedulerActionCtor;
        static now = $po.now;
        constructor(t, n = jXm.now) {
          this.schedulerActionCtor = t, this.now = n;
        }
        now;
        schedule(t, n = 0, i) {
          return new this.schedulerActionCtor(this, t).schedule(i, n);
        }
      };
    }
  }),
  $Kd,
  Njv = W({
    "AsyncScheduler.js"() {
      I(), Ljv(), $Kd = class extends Hpo {
        actions = [];
        _active = !1;
        _scheduled;
        constructor(e, t = Hpo.now) {
          super(e, t);
        }
        flush(e) {
          const {
            actions: t
          } = this;
          if (this._active) {
            t.push(e);
            return;
          }
          let n;
          this._active = !0;
          do if (n = e.execute(e.state, e.delay)) break; while (e = t.shift());
          if (this._active = !1, n) {
            for (; e = t.shift();) e.unsubscribe();
            throw n;
          }
        }
      };
    }
  }),
  wzi,
  Wpo = W({
    "async.js"() {
      I(), Pjv(), Njv(), wzi = new $Kd(UKd);
    }
  });
function HKd(e) {
  return e;
}
var WKd = W({
    "identity.js"() {
      I();
    }
  }),
  Gpo,
  GKd = W({
    "EmptyError.js"() {
      I(), Gpo = class extends Error {
        constructor() {
          super("no elements in sequence"), this.name = "EmptyError";
        }
      };
    }
  });
function Ojv(e, t) {
  const n = typeof t == "object";
  return new Promise((i, r) => {
    let s = !1,
      o;
    e.subscribe({
      next: a => {
        o = a, s = !0;
      },
      error: r,
      complete: () => {
        s ? i(o) : n ? i(t.defaultValue) : r(new Gpo());
      }
    });
  });
}
var Fjv = W({
  "lastValueFrom.js"() {
    I(), GKd();
  }
});
function xCt(e, t) {
  const n = typeof t == "object";
  return new Promise((i, r) => {
    const s = new Gtt({
      next: o => {
        i(o), s.unsubscribe();
      },
      error: r,
      complete: () => {
        n ? i(t.defaultValue) : r(new Gpo());
      }
    });
    e.subscribe(s);
  });
}
var Bjv = W({
  "firstValueFrom.js"() {
    I(), Z5(), GKd();
  }
});
function jKd(e) {
  return e instanceof Date && !isNaN(e);
}
var VKd = W({
  "isDate.js"() {
    I();
  }
});
function cFn(e, t, n, i = 0, r = !1) {
  if (!e.closed) {
    const s = t.schedule(function () {
      n(), r ? e.add(this.schedule(null, i)) : this.unsubscribe();
    }, i);
    if (e.add(s), !r) return s;
  }
}
var Czi = W({
  "executeSchedule.js"() {
    I();
  }
});
function Ujv(e, t) {
  const {
    first: n,
    each: i,
    with: r = $jv,
    scheduler: s = t ?? wzi,
    meta: o = null
  } = jKd(e) ? {
    first: e
  } : typeof e == "number" ? {
    each: e
  } : e;
  if (n == null && i == null) throw new TypeError("No timeout provided.");
  return a => new yF(c => {
    let l,
      u,
      h = null,
      p = 0;
    const g = f => {
      u = cFn(c, s, () => {
        try {
          l.unsubscribe(), hZ(r({
            meta: o,
            lastValue: h,
            seen: p
          })).subscribe(c);
        } catch (v) {
          c.error(v);
        }
      }, f);
    };
    l = a.subscribe(bbe({
      destination: c,
      next: f => {
        u?.unsubscribe(), p++, c.next(h = f), i > 0 && g(i);
      },
      finalize: () => {
        u?.unsubscribe(), h = null;
      }
    })), !p && g(n != null ? typeof n == "number" ? n : +n - s.now() : i);
  });
}
function $jv(e) {
  throw new qKd(e);
}
var qKd,
  Hjv = W({
    "timeout.js"() {
      I(), Wpo(), VKd(), Z5(), Czi(), qKd = class extends Error {
        info;
        constructor(e = null) {
          super("Timeout has occurred"), this.info = e, this.name = "TimeoutError";
        }
      };
    }
  });
function Wjv(e) {
  return e && Ihe(e.schedule);
}
var Gjv = W({
  "isScheduler.js"() {
    I(), Z5();
  }
});
function jtt(e) {
  return t => new yF(n => {
    let i = 0;
    t.subscribe(bbe({
      destination: n,
      next: r => {
        n.next(e(r, i++));
      }
    }));
  });
}
var jjv = W({
    "map.js"() {
      I(), Z5();
    }
  }),
  zKd,
  Vjv = W({
    "empty.js"() {
      I(), Z5(), zKd = new yF(e => e.complete());
    }
  });
function qjv(e, t, n, i, r, s, o, a) {
  const c = [];
  let l = 0,
    u = 0,
    h = !1;
  const p = () => {
      h && !c.length && !l && t.complete();
    },
    g = v => l < i ? f(v) : c.push(v),
    f = v => {
      s && t.next(v), l++;
      let b = !1;
      hZ(n(v, u++)).subscribe(bbe({
        destination: t,
        next: y => {
          r?.(y), s ? g(y) : t.next(y);
        },
        complete: () => {
          b = !0;
        },
        finalize: () => {
          if (b) try {
            for (l--; c.length && l < i;) {
              const y = c.shift();
              o ? cFn(t, o, () => f(y)) : f(y);
            }
            p();
          } catch (y) {
            t.error(y);
          }
        }
      }));
    };
  return e.subscribe(bbe({
    destination: t,
    next: g,
    complete: () => {
      h = !0, p();
    }
  })), () => {
    a?.();
  };
}
var zjv = W({
  "mergeInternals.js"() {
    I(), Z5(), Czi();
  }
});
function jpo(e, t = 1 / 0) {
  return n => new yF(i => qjv(n, i, e, t));
}
var KKd = W({
  "mergeMap.js"() {
    I(), Z5(), zjv();
  }
});
function Tzi(e = 1 / 0) {
  return jpo(HKd, e);
}
var Kjv = W({
  "mergeAll.js"() {
    I(), KKd(), WKd();
  }
});
function lFn(e) {
  return new yF(t => {
    hZ(e()).subscribe(t);
  });
}
var Yjv = W({
  "defer.js"() {
    I(), Z5();
  }
});
function Xjv(e = 0, t, n = wzi) {
  let i = -1;
  return t != null && (Wjv(t) ? n = t : i = t), new yF(r => {
    let s = jKd(e) ? +e - n.now() : e;
    s < 0 && (s = 0);
    let o = 0;
    return cFn(r, n, () => {
      r.next(o++), 0 <= i ? cFn(r, n, () => {
        r.next(o++);
      }, i, !0) : r.complete();
    }, s);
  });
}
var Zjv = W({
  "timer.js"() {
    I(), Z5(), Wpo(), Gjv(), VKd(), Czi();
  }
});
function YKd(...e) {
  return DKd(e);
}
var Qjv = W({
  "of.js"() {
    I(), Z5();
  }
});
function XKd(e, t) {
  return n => new yF(i => {
    let r = 0;
    n.subscribe(bbe({
      destination: i,
      next: s => e.call(t, s, r++) && i.next(s)
    }));
  });
}
var Jjv = W({
    "filter.js"() {
      I(), Z5();
    }
  }),
  eVv = W({
    "types.js"() {
      I();
    }
  });
function Vpo(e) {
  return t => new yF(n => {
    let i = null,
      r = !1,
      s;
    i = t.subscribe(bbe({
      destination: n,
      error: o => {
        s = hZ(e(o, Vpo(e)(t))), i ? (i.unsubscribe(), i = null, s.subscribe(n)) : r = !0;
      }
    })), r && (i.unsubscribe(), i = null, s.subscribe(n));
  });
}
var tVv = W({
  "catchError.js"() {
    I(), Z5();
  }
});
function nVv(e, t, n, i, r, s, o) {
  let a = n,
    c = t,
    l = 0;
  s.subscribe(bbe({
    destination: o,
    next: u => {
      const h = l++;
      c = a ? e(c, u, h) : (a = !0, u), i && o.next(c);
    },
    complete: r ? () => {
      a && o.next(c), o.complete();
    } : void 0
  }));
}
var iVv = W({
  "scanInternals.js"() {
    I(), Z5();
  }
});
function Ezi(e, t) {
  const n = arguments.length >= 2;
  return i => new yF(r => nVv(e, t, n, !1, !0, i, r));
}
var rVv = W({
  "reduce.js"() {
    I(), iVv(), Z5();
  }
});
function sVv(e, t = wzi) {
  return n => new yF(i => {
    let r, s;
    n.subscribe(bbe({
      destination: i,
      next: o => {
        r = o, s?.unsubscribe(), s = cFn(i, t, () => {
          s = void 0;
          const a = r;
          r = null, i.next(a);
        }, e);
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
var oVv = W({
  "debounceTime.js"() {
    I(), Wpo(), Z5(), Czi();
  }
});
function aVv(e) {
  return e <= 0 ? () => zKd : t => new yF(n => {
    let i = 0;
    const r = bbe({
      destination: n,
      next: s => {
        ++i < e ? n.next(s) : (r.unsubscribe(), n.next(s), n.complete());
      }
    });
    t.subscribe(r);
  });
}
var cVv = W({
  "take.js"() {
    I(), Vjv(), Z5();
  }
});
function lVv() {
  return e => new yF(t => {
    e.subscribe(bbe({
      destination: t,
      next: n => {
        t.next(NKd(n));
      },
      error: n => {
        t.next(LKd(n)), t.complete();
      },
      complete: () => {
        t.next(Bpo), t.complete();
      }
    }));
  });
}
var uVv = W({
  "materialize.js"() {
    I(), Z5();
  }
});
function dVv(e = 1 / 0) {
  let t;
  e && typeof e == "object" ? t = e : t = {
    count: e
  };
  const {
    count: n = 1 / 0,
    delay: i,
    resetOnSuccess: r = !1
  } = t;
  return n <= 0 ? HKd : s => new yF(o => {
    let a = 0,
      c;
    const l = () => {
      let u = !1;
      c = s.subscribe(bbe({
        destination: o,
        next: h => {
          r && (a = 0), o.next(h);
        },
        error: h => {
          if (a++ < n) {
            const p = () => {
              c ? (c.unsubscribe(), c = null, l()) : u = !0;
            };
            if (i != null) {
              const g = typeof i == "number" ? Xjv(i) : hZ(i(h, a)),
                f = bbe({
                  destination: o,
                  next: () => {
                    f.unsubscribe(), p();
                  },
                  complete: () => {
                    o.complete();
                  }
                });
              g.subscribe(f);
            } else p();
          } else o.error(h);
        }
      })), u && (c.unsubscribe(), c = null, l());
    };
    l();
  });
}
var hVv = W({
  "retry.js"() {
    I(), Z5(), WKd(), Zjv();
  }
});
function pVv(e = {}) {
  const {
    connector: t = () => new Upo(),
    resetOnError: n = !0,
    resetOnComplete: i = !0,
    resetOnRefCountZero: r = !0
  } = e;
  return s => {
    let o,
      a,
      c,
      l = 0,
      u = !1,
      h = !1;
    const p = () => {
        a?.unsubscribe(), a = void 0;
      },
      g = () => {
        p(), o = c = void 0, u = h = !1;
      },
      f = () => {
        const v = o;
        g(), v?.unsubscribe();
      };
    return new yF(v => {
      l++, !h && !u && p();
      const b = c = c ?? t();
      v.add(() => {
        l--, l === 0 && !h && !u && (a = qpo(f, r));
      }), b.subscribe(v), !o && l > 0 && (o = new Gtt({
        next: y => b.next(y),
        error: y => {
          h = !0, p(), a = qpo(g, n, y), b.error(y);
        },
        complete: () => {
          u = !0, p(), a = qpo(g, i), b.complete();
        }
      }), hZ(s).subscribe(o));
    });
  };
}
function qpo(e, t, ...n) {
  if (t === !0) {
    e();
    return;
  }
  if (t === !1) return;
  const i = new Gtt({
    next: () => {
      i.unsubscribe(), e();
    }
  });
  return hZ(t(...n)).subscribe(i);
}
var mVv = W({
    "share.js"() {
      I(), Z5(), FKd();
    }
  }),
  ZKd = W({
    "index.js"() {
      I(), Z5(), FKd(), Fjv(), Bjv(), Yjv(), Qjv(), eVv(), tVv(), oVv(), Jjv(), jjv(), uVv(), Kjv(), KKd(), rVv(), hVv(), mVv(), cVv(), Hjv();
    }
  });
function uFn(e, t, n) {
  const {
      max: i = 4
    } = n ?? {},
    r = o => lFn(() => hZ(t(o)).pipe(jtt(a => ({
      k: o,
      v: a
    })))),
    s = hZ(e).pipe(jtt(r), Tzi(i), Ezi((o, a) => (o.set(a.k, a.v), o), new Map()));
  return xCt(s);
}
async function ACt(e, t, n) {
  const {
      max: i = 4
    } = n ?? {},
    r = o => lFn(() => hZ(t(e[o])).pipe(jtt(a => ({
      idx: o,
      v: a
    })))),
    s = hZ(e.map((o, a) => a)).pipe(jtt(r), Tzi(i), Ezi((o, a) => (o[a.idx] = a.v, o), []));
  return xCt(s);
}
function gVv(e, t, n) {
  const {
      max: i = 4
    } = n ?? {},
    r = o => lFn(() => hZ(t(e[o])).pipe(jtt(a => ({
      idx: o,
      result: {
        status: "fulfilled",
        value: a
      }
    })), Vpo(a => YKd({
      idx: o,
      result: {
        status: "rejected",
        reason: a
      }
    })))),
    s = hZ(e.map((o, a) => a)).pipe(jtt(r), Tzi(i), Ezi((o, a) => (o[a.idx] = a.result, o), []));
  return xCt(s);
}
function fVv(e, t = 3) {
  const n = lFn(() => hZ(e())).pipe(dVv(t));
  return xCt(n);
}
var QKd,
  vVv = W({
    "promise-extras.ts"() {
      "use strict";

      I(), ZKd(), QKd = class {
        constructor(e) {
          this.opQueue = new Upo(), this.nextOperation = 1;
          const {
            max: t = 4
          } = e ?? {};
          this.opResultStream = this.opQueue.pipe(Tzi(t), pVv()), this.dispose = this.opResultStream.subscribe();
        }
        enqueue(e) {
          const t = this.nextOperation++,
            n = lFn(() => hZ(e()).pipe(jtt(r => ({
              id: t,
              result: r
            })), Vpo(r => YKd({
              id: t,
              error: r
            })))),
            i = xCt(this.opResultStream.pipe(XKd(r => r.id === t))).then(r => r.error ? Promise.reject(r.error) : Promise.resolve(r.result));
          return this.opQueue.next(n), i;
        }
        enqueueList(e, t) {
          return e.length === 0 ? Promise.resolve(new Map()) : xCt(hZ(e).pipe(jpo(n => this.enqueue(() => t(n)).then(i => ({
            key: n,
            value: i
          }))), Ezi((n, i) => (n.set(i.key, i.value), n), new Map())));
        }
        close() {
          this.opQueue.complete();
          const e = Ojv(this.opResultStream.pipe(lVv(), jtt(() => {})));
          return this.dispose.unsubscribe(), e;
        }
      };
    }
  });
function zpo(e) {
  if (e === void 0) return !1;
  const t = Number.parseInt(e, 10);
  return t > 0 && String(t) === e;
}
function JKd(e, t) {
  return Xpo.test(e) && Xpo.test(t);
}
function Izi({
  owner: e,
  repo: t,
  prNumber: n
}) {
  if (!(!JKd(e, t) || !zpo(n))) return {
    provider: "github",
    owner: e,
    repo: t,
    prNumber: n,
    canonicalUrl: `https://github.com/${e.toLowerCase()}/${t.toLowerCase()}/pull/${n}`
  };
}
function eYd({
  identityHost: e,
  owner: t,
  repo: n,
  prNumber: i
}) {
  return `https://${e}/codebase/${t.toLowerCase()}/${n.toLowerCase()}/pull/${i}`;
}
function tYd({
  identityHost: e,
  owner: t,
  repo: n,
  prNumber: i
}) {
  if (!(!z9t.has(e) || !JKd(t, n) || !zpo(i))) return {
    provider: "origin",
    owner: t,
    repo: n,
    prNumber: i,
    canonicalUrl: eYd({
      identityHost: e,
      owner: t,
      repo: n,
      prNumber: i
    })
  };
}
function nYd(e) {
  return TQg(e);
}
function Kpo(e) {
  return z9t.has(e.toLowerCase());
}
function _Vv(e) {
  const t = Fq(e);
  if (t?.provider === "origin") return {
    hostname: new URL(t.canonicalUrl).hostname,
    owner: t.owner,
    repo: t.repo,
    prNumber: Number.parseInt(t.prNumber, 10)
  };
}
function bVv(e) {
  return e.length >= 4 && e[2] === "pull" ? Izi({
    owner: e[0] ?? "",
    repo: e[1] ?? "",
    prNumber: e[3] ?? ""
  }) : void 0;
}
function yVv(e) {
  return e.length >= 5 && e[0] === "github" && e[1] === "pr" ? Izi({
    owner: e[2] ?? "",
    repo: e[3] ?? "",
    prNumber: e[4] ?? ""
  }) : void 0;
}
function SVv({
  hostname: e,
  pathParts: t
}) {
  if (t.length >= 5 && t[0] === "github" && t[1] === "pr") return Izi({
    owner: t[2] ?? "",
    repo: t[3] ?? "",
    prNumber: t[4] ?? ""
  });
  if (t.length >= 5 && t[0] === "github" && t[3] === "pull") return Izi({
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[4] ?? ""
  });
  const n = CQg(e);
  return n !== void 0 && t.length >= 4 && t[0] === "pr" ? tYd({
    identityHost: n,
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[3] ?? ""
  }) : void 0;
}
function kVv({
  hostname: e,
  pathParts: t
}) {
  return t.length === 5 && t[0] === "codebase" && t[3] === "pull" ? tYd({
    identityHost: e,
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[4] ?? ""
  }) : void 0;
}
function Fq(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  if (t.protocol !== "http:" && t.protocol !== "https:") return;
  const n = t.hostname.toLowerCase(),
    i = t.pathname.split("/").filter(Boolean);
  return rYd.has(n) ? bVv(i) : sYd.has(n) ? yVv(i) : nYd(n) ? SVv({
    hostname: n,
    pathParts: i
  }) : Kpo(n) && t.protocol === "https:" && t.port === "" ? kVv({
    hostname: n,
    pathParts: i
  }) : void 0;
}
function fTe(e) {
  return Fq(e)?.canonicalUrl;
}
function xzi(e) {
  const t = e?.trim();
  if (!t) return;
  const n = Fq(t);
  if (n !== void 0) return n.prNumber;
  try {
    const i = new URL(t).pathname.split("/").filter(Boolean);
    let r = -1,
      s;
    for (const o of ["pull", "merge_requests", "pull-requests", "pullrequest"]) {
      const a = i.lastIndexOf(o),
        c = i[a + 1];
      a > r && zpo(c) && (r = a, s = c);
    }
    return s;
  } catch {
    return;
  }
}
function iYd(e) {
  const t = e.owner.toLowerCase(),
    n = e.repo.toLowerCase();
  if (e.provider === "github") return `https://github.com/${t}/${n}`;
  const i = new URL(e.canonicalUrl).hostname,
    r = z9t.get(i);
  return r === void 0 ? void 0 : `https://${r}${pKd({
    owner: t,
    name: n
  })}`;
}
function Ypo(e) {
  const t = e.owner.toLowerCase(),
    n = e.repo.toLowerCase(),
    i = `https://github.com/${t}/${n}`;
  if (e.provider === "github") {
    const s = [...z9t.values()].map(o => `https://${o}${pKd({
      owner: t,
      name: n
    })}`);
    return [i, ...s];
  }
  const r = iYd(e);
  return r === void 0 ? [] : [r, i];
}
var rYd,
  Xpo,
  sYd,
  wVv = W({
    "pull-request-identity.ts"() {
      "use strict";

      I(), Sc(), yzi(), rYd = new Set(["github.com", "www.github.com"]), Xpo = /^[A-Za-z0-9_.-]+$/, sYd = new Set(["app.graphite.com", "app.graphite.dev"]);
    }
  });
function CVv(e) {
  if (e.containerStartMs !== void 0 && e.containerEndMs !== void 0) return {
    startMs: e.containerStartMs,
    endMs: e.containerEndMs
  };
  let t, n;
  for (const i of e.phases) i.startMs !== void 0 && (t = t === void 0 ? i.startMs : Math.min(t, i.startMs)), i.endMs !== void 0 && (n = n === void 0 ? i.endMs : Math.max(n, i.endMs));
  if (!(t === void 0 || n === void 0)) return {
    startMs: t,
    endMs: n
  };
}
var TVv = W({
  "setup-total-span.ts"() {
    "use strict";

    I();
  }
});
function Zpo({
  pluginId: e,
  pluginName: t,
  marketplaceId: n,
  marketplace: i
}) {
  const r = e?.trim();
  if (r) return r;
  const s = t?.trim();
  if (s) return `${n?.trim() || i?.trim() || ""}\0${s}`;
}
function oYd(e) {
  if (e === void 0 || e.includes("\0")) return;
  const t = e.trim();
  return t.length > 0 ? t : void 0;
}
function Azi(e) {
  const t = e?.trim();
  if (!t) return;
  const n = t.replace(/\\/g, "/");
  if (dFn(n) || n.startsWith("./") || n.startsWith("../") || n.startsWith("~/")) return;
  try {
    const r = new URL(t);
    if (r.protocol === "file:" || !r.hostname) return;
  } catch {}
  const i = a0(t);
  return i.length > 0 && !dFn(i) ? i : void 0;
}
function dFn(e) {
  return e.startsWith("/") || /^[a-zA-Z]:/.test(e) || e.startsWith("//");
}
function hFn(e) {
  const t = e?.trim().normalize("NFC");
  if (!t) return;
  const n = t.replace(/\\/g, "/").replace(/\/+$/g, "");
  if (!n) return;
  const i = n.split("/").filter(s => s.length > 0);
  if (i.length === 0) return;
  const r = i[i.length - 1];
  return r !== void 0 && r.toLowerCase() === "skill.md" && i.length >= 2 ? i[i.length - 2] : r;
}
function Rzi(e) {
  const t = e?.trim().normalize("NFC");
  if (!t) return;
  const n = t.replace(/\\/g, "/").replace(/\/+$/g, "");
  if (n.length === 0) return;
  let i = n,
    r = i.replace(emo, "");
  for (; r.length > 0 && r !== i;) i = r, r = i.replace(emo, "");
  return i;
}
function pFn(e, t) {
  const n = e === "skill" ? Rzi(hFn(t)) : e === "command" ? Rzi(t) : t?.trim().normalize("NFC") || void 0;
  if (!(n === void 0 || n.length === 0)) return `${e}:${n.toLowerCase().normalize("NFC")}`;
}
function aYd(e, t) {
  const n = t?.trim().normalize("NFC").replace(/\\/g, "/");
  if (n?.startsWith("/") || /^[a-zA-Z]:/.test(n ?? "")) return;
  const r = (e === "skill" ? Rzi(hFn(t)) : e === "command" ? Rzi(t) : t?.trim().normalize("NFC") || void 0)?.replace(/\\/g, "/").normalize("NFC");
  if (!(r === void 0 || r.startsWith("/") || /^[a-zA-Z]:/.test(r))) return r.toLowerCase().normalize("NFC");
}
function cYd(e) {
  if (e === void 0) return;
  let t = e.trim().normalize("NFC").replace(/\\/g, "/");
  if (t.length !== 0) return (/^[a-zA-Z]:/.test(t) || t.startsWith("//")) && (t = t.toLowerCase().normalize("NFC")), t = t.replace(/\/+$/g, ""), t.length === 0 ? "/" : /^[a-zA-Z]:$/.test(t) ? `${t}/` : t;
}
function Bq(e) {
  if (e.scope === "legacy" && e.syncEligibility === "server-safe") return;
  const t = aYd(e.kind, e.identifier);
  if (!t) return;
  const n = cYd(e.scopeId);
  if (!(e.syncEligibility === "server-safe" && n !== void 0 && dFn(n))) return {
    kind: e.kind,
    scope: e.scope,
    id: t,
    ...(n !== void 0 ? {
      scopeId: n
    } : {}),
    syncEligibility: e.syncEligibility
  };
}
function EVv(e) {
  return e === "skill" || e === "command" || e === "subagent" || e === "action" || e === "mode" || e === "model";
}
function IVv(e) {
  return e === "builtin" || e === "user" || e === "workspace" || e === "team" || e === "plugin" || e === "managed" || e === "legacy";
}
function lYd(e) {
  return `${Mzi}${JSON.stringify([e.kind, e.scope, e.scopeId ?? null, e.id])}`;
}
function Z8e(e) {
  return lYd(e);
}
function xVv(e) {
  if (!e.startsWith(Mzi)) return;
  let t;
  try {
    t = JSON.parse(e.slice(Mzi.length));
  } catch {
    return;
  }
  if (!Array.isArray(t) || t.length !== 4) return;
  const [n, i, r, s] = t;
  if (!EVv(n) || !IVv(i) || r !== null && typeof r != "string" || typeof s != "string" || aYd(n, s) !== s) return;
  const o = r === null ? void 0 : r;
  if (o !== void 0 && cYd(o) !== o) return;
  const a = {
    kind: n,
    scope: i,
    id: s,
    ...(o !== void 0 ? {
      scopeId: o
    } : {})
  };
  return lYd(a) === e ? a : void 0;
}
function mFn(e) {
  return xVv(e) !== void 0;
}
function AVv(e) {
  if (!(e.syncEligibility !== "server-safe" || e.scope === "legacy") && !(e.scopeId !== void 0 && dFn(e.scopeId))) return Z8e(e);
}
function uYd(e) {
  if (e === void 0) return {
    syncEligible: !1
  };
  const t = AVv(e) !== void 0,
    n = e.scope === "workspace" && e.scopeId !== void 0 ? Azi(e.scopeId) : void 0,
    i = e.scopeId !== void 0 && dFn(e.scopeId) ? void 0 : Z8e(e);
  return {
    ...(i !== void 0 ? {
      slashSubjectKey: i
    } : {}),
    syncEligible: t,
    ...(n !== void 0 ? {
      repoScopeId: n
    } : {})
  };
}
function Vtt(e) {
  if (e === void 0) return;
  const t = e.kind;
  switch (t) {
    case "skill":
    case "command":
    case "subagent":
      return {
        kind: t,
        ...uYd(e)
      };
    default:
      return;
  }
}
function Qpo(e) {
  return e?.trim() ? "server-safe" : "local-only";
}
function $Le(e) {
  const t = Azi(e.repoScopeId);
  if (t !== void 0) return {
    scopeId: t,
    syncEligibility: "server-safe"
  };
  const n = e.localFolderPath?.trim();
  return n ? {
    scopeId: n,
    syncEligibility: "local-only"
  } : {
    scopeId: void 0,
    syncEligibility: "local-only"
  };
}
function Jpo(e) {
  switch (e.skillSource) {
    case "builtin":
      return Bq({
        kind: "skill",
        scope: "managed",
        identifier: e.skillId,
        syncEligibility: "server-safe"
      });
    case "plugin":
      return Bq({
        kind: "skill",
        scope: "plugin",
        identifier: e.skillId,
        scopeId: Zpo({
          pluginId: e.pluginId,
          pluginName: e.plugin,
          marketplaceId: e.marketplaceId,
          marketplace: e.marketplace
        }),
        syncEligibility: Qpo(e.pluginId)
      });
    case "workspace":
      {
        const t = $Le({
          repoScopeId: e.repoScopeId,
          localFolderPath: e.localFolderPath
        });
        return Bq({
          kind: "skill",
          scope: "workspace",
          identifier: e.skillId,
          scopeId: t.scopeId,
          syncEligibility: t.syncEligibility
        });
      }
    case "user":
    case "claude":
      return Bq({
        kind: "skill",
        scope: "user",
        identifier: e.skillId,
        syncEligibility: "local-only"
      });
    default:
      return;
  }
}
function dYd(e) {
  if (e.source === "global" || e.origin === "built-in") return Bq({
    kind: "command",
    scope: "builtin",
    identifier: e.commandName,
    syncEligibility: "server-safe"
  });
  if (e.source === "team") return Bq({
    kind: "command",
    scope: "team",
    identifier: e.commandName,
    syncEligibility: "server-safe"
  });
  if (e.source === "plugin" || e.pluginId || e.plugin) return Bq({
    kind: "command",
    scope: "plugin",
    identifier: e.commandName,
    scopeId: Zpo({
      pluginId: e.pluginId,
      pluginName: e.plugin,
      marketplaceId: e.marketplaceId,
      marketplace: e.marketplace
    }),
    syncEligibility: Qpo(e.pluginId)
  });
  if (e.source === "project") {
    const t = $Le({
      repoScopeId: e.repoScopeId,
      localFolderPath: e.localFolderPath
    });
    return Bq({
      kind: "command",
      scope: "workspace",
      identifier: e.commandName,
      scopeId: t.scopeId,
      syncEligibility: t.syncEligibility
    });
  }
  return Bq({
    kind: "command",
    scope: "user",
    identifier: e.commandName,
    syncEligibility: "local-only"
  });
}
function hYd(e) {
  const t = e.subagentName ?? e.subagentType,
    n = e.subagentSource?.trim().toLowerCase();
  if (n === "plugin" || e.pluginId || e.plugin) return Bq({
    kind: "subagent",
    scope: "plugin",
    identifier: t,
    scopeId: Zpo({
      pluginId: e.pluginId,
      pluginName: e.plugin,
      marketplaceId: e.marketplaceId,
      marketplace: e.marketplace
    }),
    syncEligibility: Qpo(e.pluginId)
  });
  if (n === "workspace" || e.repoScopeId || e.localFolderPath) {
    const i = $Le({
      repoScopeId: e.repoScopeId,
      localFolderPath: e.localFolderPath
    });
    return Bq({
      kind: "subagent",
      scope: "workspace",
      identifier: t,
      scopeId: i.scopeId,
      syncEligibility: i.syncEligibility
    });
  }
  return n === "builtin" || e.subagentType !== void 0 && e.subagentType !== "custom" && !n ? Bq({
    kind: "subagent",
    scope: "managed",
    identifier: t,
    syncEligibility: "server-safe"
  }) : Bq({
    kind: "subagent",
    scope: "user",
    identifier: t,
    syncEligibility: "local-only"
  });
}
var emo,
  Mzi,
  RVv = W({
    "slash-item-identity.ts"() {
      "use strict";

      I(), yzi(), emo = /\.(md|mdc|markdown|txt)$/i, Mzi = "slash:v1:";
    }
  });
function pYd(e, t) {
  return Number.isFinite(e) && e > 0 ? e : t;
}
function gFn(e, t) {
  return Number.isFinite(e) && e >= 0 ? e : t;
}
function mYd(e, t) {
  return Number.isInteger(e) && e >= 0 ? e : t;
}
function MVv(e, t) {
  if (e === void 0) return t;
  const n = [...new Set(e.filter(i => Number.isInteger(i) && i >= 0))].sort((i, r) => i - r);
  return n.length > 0 ? n : t;
}
function gYd(e) {
  if (e === void 0) return s4;
  const t = nmo.get(e);
  if (t !== void 0) return t;
  const n = {
    halfLifeMs: pYd(e.halfLifeMs ?? s4.halfLifeMs, s4.halfLifeMs),
    teamPseudoCountCap: gFn(e.teamPseudoCountCap ?? s4.teamPseudoCountCap, s4.teamPseudoCountCap),
    teamMinSampleCount: gFn(e.teamMinSampleCount ?? s4.teamMinSampleCount, s4.teamMinSampleCount),
    teamMinScore: gFn(e.teamMinScore ?? s4.teamMinScore, s4.teamMinScore),
    discoveryPersonalRecencyWindowMs: gFn(e.discoveryPersonalRecencyWindowMs ?? s4.discoveryPersonalRecencyWindowMs, s4.discoveryPersonalRecencyWindowMs),
    policy: e.policy ?? s4.policy,
    visibleItemCount: mYd(e.visibleItemCount ?? s4.visibleItemCount, s4.visibleItemCount),
    discoverySlotIndices: MVv(e.discoverySlotIndices, s4.discoverySlotIndices),
    protectedTopCount: mYd(e.protectedTopCount ?? s4.protectedTopCount, s4.protectedTopCount),
    maxDiscoveryScoreDeficit: e.maxDiscoveryScoreDeficit === Number.POSITIVE_INFINITY ? Number.POSITIVE_INFINITY : gFn(e.maxDiscoveryScoreDeficit ?? s4.maxDiscoveryScoreDeficit, s4.maxDiscoveryScoreDeficit),
    discoverySeed: e.discoverySeed ?? s4.discoverySeed
  };
  return nmo.set(e, n), n;
}
function DVv(e) {
  return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0;
}
function fYd(e) {
  return e !== void 0 && Number.isInteger(e) && e >= 0 ? e : void 0;
}
function PVv(e, t, n = Dzi) {
  const i = e?.counters.selected ?? 0,
    r = e?.lastAt.selectedAtMs;
  if (!(i > 0) || r === void 0) return 0;
  const s = pYd(n, Dzi),
    o = Math.max(0, t - r);
  return i * .5 ** (o / s);
}
function LVv(e, t) {
  const n = e.evidence.teamPrior;
  return e.syncEligibility !== "server-safe" || n === void 0 || !Number.isFinite(n.sampleCount) || n.sampleCount < t.teamMinSampleCount ? 0 : DVv(n.score);
}
function vYd(e, t, n) {
  const i = PVv(e.evidence.local, t, n.halfLifeMs),
    r = fYd(e.evidence.legacyMruRank),
    s = i === 0 && r !== void 0 ? 1 / (r + 1) : 0,
    o = LVv(e, n),
    a = n.teamPseudoCountCap * o;
  return {
    personalEvidence: i,
    localEvidence: i,
    legacyEvidence: s,
    teamShare: o,
    teamPseudoCount: a
  };
}
function NVv(e, t, n) {
  const i = e.evidence.local,
    r = i?.counters.selected ?? 0,
    s = i?.lastAt.selectedAtMs;
  return r > 0 && (s === void 0 || Math.max(0, t - s) <= n.discoveryPersonalRecencyWindowMs) || fYd(e.evidence.legacyMruRank) !== void 0;
}
function _Yd(e, t, n, i, r) {
  return r.skillsOnly && e.subjectKind !== "skill" ? !1 : e.syncEligibility === "server-safe" && !e.isPinned && !NVv(e, i, n) && t.teamShare >= n.teamMinScore && (e.evidence.teamPrior?.sampleCount ?? 0) >= n.teamMinSampleCount;
}
function OVv(e, t, n, i) {
  return _Yd(e, t, n, i, {
    skillsOnly: !0
  });
}
function FVv(e, t, n) {
  const i = gYd(n),
    r = vYd(e, t, i);
  return _Yd(e, r, i, t, {
    skillsOnly: !1
  });
}
function BVv(e, t, n) {
  return e.isPinned ? "pinned" : t.personalEvidence > 0 ? n.policy !== "strict_tiers" && t.teamPseudoCount > t.personalEvidence ? "team_boosted_personal" : "local_usage" : t.legacyEvidence > 0 ? "legacy_mru" : t.teamPseudoCount > 0 ? "team_prior" : "static_fallback";
}
function UVv(e, t, n) {
  const i = vYd(e, t, n),
    r = n.policy === "strict_tiers" ? i.localEvidence > 0 ? i.localEvidence : i.legacyEvidence > 0 ? i.legacyEvidence : i.teamPseudoCount : i.personalEvidence + i.legacyEvidence + i.teamPseudoCount;
  return {
    candidate: e,
    decision: {
      item: e.item,
      subjectKey: e.subjectKey,
      score: r > 0 ? Math.log2(1 + r) : 0,
      reason: BVv(e, i, n),
      personalEvidence: i.personalEvidence,
      teamPseudoCount: i.teamPseudoCount,
      teamShare: i.teamShare,
      discoveryEligible: OVv(e, i, n, t),
      discoveryInserted: !1,
      isPinned: e.isPinned
    }
  };
}
function bYd(e) {
  switch (e) {
    case "pinned":
      return 6;
    case "local_usage":
      return 5;
    case "legacy_mru":
      return 4;
    case "team_prior":
      return 3;
    case "team_boosted_personal":
      return 1;
    case "team_discovery_slot":
      return 1;
    case "static_fallback":
      return 0;
    default:
      return e;
  }
}
function $Vv(e, t, n, i) {
  if (e.decision.isPinned !== t.decision.isPinned) return Number(t.decision.isPinned) - Number(e.decision.isPinned);
  if (i.policy === "strict_tiers") {
    const a = bYd(t.decision.reason) - bYd(e.decision.reason);
    if (a !== 0) return a;
  }
  const r = t.decision.score - e.decision.score;
  if (r !== 0) return r;
  const s = e.decision.personalEvidence > 0,
    o = t.decision.personalEvidence > 0;
  return s !== o ? Number(o) - Number(s) : n.compareFallback({
    first: e.candidate,
    second: t.candidate
  });
}
function yYd(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function HVv(e, t) {
  return e.filter(n => n.decision.discoveryEligible).sort((n, i) => {
    const r = i.decision.teamShare - n.decision.teamShare;
    return r !== 0 ? r : yYd(`${t.discoverySeed}\0${n.candidate.subjectKey}`) - yYd(`${t.discoverySeed}\0${i.candidate.subjectKey}`);
  });
}
function WVv(e, t, n, i) {
  if (n < i.protectedTopCount || n >= i.visibleItemCount || n >= e.length) return !1;
  const r = e[n];
  return r === void 0 || r.decision.isPinned ? !1 : t.decision.score + i.maxDiscoveryScoreDeficit >= r.decision.score;
}
function GVv(e, t) {
  if (t.policy !== "floating_team_slots") return [...e];
  const n = HVv(e, t);
  if (n.length === 0) return [...e];
  let i = [...e];
  const r = [...n];
  let s = -1;
  for (const o of t.discoverySlotIndices) {
    if (r.length === 0) break;
    for (let a = 0; a < r.length; a++) {
      const c = r[a],
        l = i.indexOf(c);
      if (l >= 0 && l < t.visibleItemCount) {
        i = i.map(g => g === c ? {
          ...g,
          decision: {
            ...g.decision,
            reason: "team_discovery_slot",
            discoveryInserted: !0
          }
        } : g), s = Math.max(s, l), r.splice(a, 1);
        break;
      }
      const u = i.findIndex(g => !g.decision.isPinned),
        h = u === -1 ? i.length : u,
        p = Math.max(o, t.protectedTopCount, h, s + 1);
      if (WVv(i, c, p, t)) {
        i = i.filter(g => g !== c), i.splice(p, 0, {
          ...c,
          decision: {
            ...c.decision,
            reason: "team_discovery_slot",
            discoveryInserted: !0
          }
        }), s = p, r.splice(a, 1);
        break;
      }
    }
  }
  return i;
}
function jVv(e) {
  const t = gYd(e.config),
    n = e.candidates.map(s => UVv(s, e.nowMs, t)).sort((s, o) => $Vv(s, o, e, t)),
    i = GVv(n, t),
    r = new Map(n.map((s, o) => [s.candidate.subjectKey, o]));
  return {
    policyId: SYd,
    policyVersion: tmo,
    evidenceRevision: e.evidenceRevision,
    decidedAtMs: e.nowMs,
    ordered: i.map((s, o) => ({
      ...s.decision,
      baseRank: r.get(s.candidate.subjectKey) ?? o,
      finalRank: o
    }))
  };
}
var SYd,
  tmo,
  Dzi,
  kYd,
  wYd,
  CYd,
  TYd,
  s4,
  nmo,
  VVv = W({
    "slash-ranking.ts"() {
      "use strict";

      I(), SYd = "slash-frecency-team-discovery", tmo = "tray-team-discovery-v2", Dzi = 10080 * 60 * 1e3, kYd = .8, wYd = 5, CYd = .05, TYd = 672 * 60 * 60 * 1e3, s4 = {
        halfLifeMs: Dzi,
        teamPseudoCountCap: kYd,
        teamMinSampleCount: wYd,
        teamMinScore: CYd,
        discoveryPersonalRecencyWindowMs: TYd,
        policy: "strict_tiers",
        visibleItemCount: 5,
        discoverySlotIndices: [3, 4],
        protectedTopCount: 3,
        maxDiscoveryScoreDeficit: .25,
        discoverySeed: ""
      }, nmo = new WeakMap();
    }
  });
function EYd(e) {
  return e.trim().split(/\s+/).filter(Boolean);
}