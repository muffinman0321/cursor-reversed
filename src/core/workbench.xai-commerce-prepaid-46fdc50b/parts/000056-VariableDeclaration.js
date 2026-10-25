var UQ = class extends RL {
  static {
    a(this, "Query");
  }
  #e;
  #t;
  #r;
  #o;
  #a;
  #n;
  #i;
  #s;
  constructor(e) {
    super(), this.#s = !1, this.#i = e.defaultOptions, this.setOptions(e.options), this.observers = [], this.#a = e.client, this.#o = this.#a.getQueryCache(), this.queryKey = e.queryKey, this.queryHash = e.queryHash, this.#t = oy(this.options), this.state = e.state ?? this.#t, this.scheduleGc();
  }
  get meta() {
    return this.options.meta;
  }
  get queryType() {
    return this.#e;
  }
  get promise() {
    return this.#n?.promise;
  }
  setOptions(e) {
    if (this.options = {
      ...this.#i,
      ...e
    }, e?._type && (this.#e = e._type), this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
      const t = oy(this.options);
      t.data !== void 0 && (this.setState(ry(t.data, t.dataUpdatedAt)), this.#t = t);
    }
  }
  optionalRemove() {
    !this.observers.length && this.state.fetchStatus === "idle" && this.#o.remove(this);
  }
  setData(e, t) {
    const r = Yp(this.state.data, e, this.options);
    return this.#c({
      data: r,
      type: "success",
      dataUpdatedAt: t?.updatedAt,
      manual: t?.manual
    }), r;
  }
  setState(e) {
    this.#c({
      type: "setState",
      state: e
    });
  }
  cancel(e) {
    const t = this.#n?.promise;
    return this.#n?.cancel(e), t ? t.then(Ar).catch(Ar) : Promise.resolve();
  }
  destroy() {
    super.destroy(), this.cancel({
      silent: !0
    });
  }
  get resetState() {
    return this.#t;
  }
  reset() {
    this.destroy(), this.setState(this.resetState);
  }
  isActive() {
    return this.observers.some(e => qt(e.options.enabled, this) !== !1);
  }
  isDisabled() {
    return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Ww || !this.isFetched();
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    return this.getObserversCount() > 0 ? this.observers.some(e => qt(e.options.staleTime, this) === "static") : !1;
  }
  isStale() {
    return this.getObserversCount() > 0 ? this.observers.some(e => e.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated;
  }
  isStaleByTime(e = 0) {
    return this.state.data === void 0 ? !0 : e === "static" ? !1 : this.state.isInvalidated ? !0 : !Uw(this.state.dataUpdatedAt, e);
  }
  onFocus() {
    this.observers.find(e => e.shouldFetchOnWindowFocus())?.refetch({
      cancelRefetch: !1
    }), this.#n?.continue();
  }
  onOnline() {
    this.observers.find(e => e.shouldFetchOnReconnect())?.refetch({
      cancelRefetch: !1
    }), this.#n?.continue();
  }
  addObserver(e) {
    this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.#o.notify({
      type: "observerAdded",
      query: this,
      observer: e
    }));
  }
  removeObserver(e) {
    const t = this.observers.indexOf(e);
    t !== -1 && (this.observers.splice(t, 1), this.observers.length || (this.#n && (this.#s || this.state.fetchStatus === "paused" && this.state.status === "pending" ? this.#n.cancel({
      revert: !0
    }) : this.#n.cancelRetry()), this.scheduleGc()), this.#o.notify({
      type: "observerRemoved",
      query: this,
      observer: e
    }));
  }
  getObserversCount() {
    return this.observers.length;
  }
  invalidate() {
    this.state.isInvalidated || this.#c({
      type: "invalidate"
    });
  }
  async fetch(e, t) {
    if (this.state.fetchStatus !== "idle" && this.#n?.status() !== "rejected") {
      if (this.state.data !== void 0 && t?.cancelRefetch) this.cancel({
        silent: !0
      });else if (this.#n) return this.#n.continueRetry(), this.#n.promise;
    }
    if (e && this.setOptions(e), !this.options.queryFn) {
      const m = this.observers.find(l => l.options.queryFn);
      m && this.setOptions(m.options);
    }
    const r = new AbortController(),
      o = a(m => {
        Object.defineProperty(m, "signal", {
          enumerable: !0,
          get: a(() => (this.#s = !0, r.signal), "get")
        });
      }, "addSignalProperty"),
      n = a(() => {
        const m = $w(this.options, t),
          u = a(() => {
            const d = {
              client: this.#a,
              queryKey: this.queryKey,
              meta: this.meta
            };
            return o(d), d;
          }, "createQueryFnContext")();
        return this.#s = !1, this.options.persister ? this.options.persister(m, u, this) : m(u);
      }, "fetchFn"),
      c = a(() => {
        const m = {
          fetchOptions: t,
          options: this.options,
          queryKey: this.queryKey,
          client: this.#a,
          state: this.state,
          fetchFn: n
        };
        return o(m), m;
      }, "createFetchContext")();
    (this.#e === "infinite" ? AL(this.options.pages) : this.options.behavior)?.onFetch(c, this), this.#r = this.state, (this.state.fetchStatus === "idle" || this.state.fetchMeta !== c.fetchOptions?.meta) && this.#c({
      type: "fetch",
      meta: c.fetchOptions?.meta
    });
    const s = this.#n = Jw({
      initialPromise: t?.initialPromise,
      fn: c.fetchFn,
      onCancel: a(m => {
        m instanceof Qw && m.revert && this.setState({
          ...this.#r,
          fetchStatus: "idle"
        }), r.abort();
      }, "onCancel"),
      onFail: a((m, l) => {
        this.#c({
          type: "failed",
          failureCount: m,
          error: l
        });
      }, "onFail"),
      onPause: a(() => {
        this.#c({
          type: "pause"
        });
      }, "onPause"),
      onContinue: a(() => {
        this.#c({
          type: "continue"
        });
      }, "onContinue"),
      retry: c.options.retry,
      retryDelay: c.options.retryDelay,
      networkMode: c.options.networkMode,
      canRun: a(() => !0, "canRun")
    });
    try {
      const m = await s.start();
      if (m === void 0) throw new Error(`${this.queryHash} data is undefined`);
      return this.setData(m), this.#o.config.onSuccess?.(m, this), this.#o.config.onSettled?.(m, this.state.error, this), m;
    } catch (m) {
      if (m instanceof Qw) {
        if (m.silent) return this.#n.promise;
        if (m.revert) {
          if (this.state.data === void 0) throw m;
          return this.state.data;
        }
      }
      throw this.#c({
        type: "error",
        error: m
      }), this.#o.config.onError?.(m, this), this.#o.config.onSettled?.(this.state.data, m, this), m;
    } finally {
      this.#n === s && (this.#n = void 0), this.scheduleGc();
    }
  }
  #c(e) {
    const t = a(r => {
      switch (e.type) {
        case "failed":
          return {
            ...r,
            fetchFailureCount: e.failureCount,
            fetchFailureReason: e.error
          };
        case "pause":
          return {
            ...r,
            fetchStatus: "paused"
          };
        case "continue":
          return {
            ...r,
            fetchStatus: "fetching"
          };
        case "fetch":
          return {
            ...r,
            ...ty(r.data, this.options),
            fetchMeta: e.meta ?? null
          };
        case "success":
          const o = {
            ...r,
            ...ry(e.data, e.dataUpdatedAt),
            dataUpdateCount: r.dataUpdateCount + 1,
            ...(!e.manual && {
              fetchStatus: "idle",
              fetchFailureCount: 0,
              fetchFailureReason: null
            })
          };
          return this.#r = e.manual ? o : void 0, o;
        case "error":
          const n = e.error;
          return {
            ...r,
            error: n,
            errorUpdateCount: r.errorUpdateCount + 1,
            errorUpdatedAt: Date.now(),
            fetchFailureCount: r.fetchFailureCount + 1,
            fetchFailureReason: n,
            fetchStatus: "idle",
            status: "error",
            isInvalidated: !0
          };
        case "invalidate":
          return {
            ...r,
            isInvalidated: !0
          };
        case "setState":
          return {
            ...r,
            ...e.state
          };
      }
    }, "reducer");
    this.state = t(this.state), Zr.batch(() => {
      this.observers.slice().forEach(r => {
        r.onQueryUpdate();
      }), this.#o.notify({
        query: this,
        type: "updated",
        action: e
      });
    });
  }
};
function ty(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Zw(t.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && {
      error: null,
      status: "pending"
    })
  };
}
a(ty, "fetchState");
function ry(e, t) {
  return {
    data: e,
    dataUpdatedAt: t ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success"
  };
}
a(ry, "successState");
function oy(e) {
  const t = typeof e.initialData == "function" ? e.initialData() : e.initialData,
    r = t !== void 0,
    o = r ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: r ? o ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: r ? "success" : "pending",
    fetchStatus: "idle"
  };
}
a(oy, "getDefaultState");
var jQ = class extends Il {
  static {
    a(this, "QueryObserver");
  }
  #e;
  #t = void 0;
  #r = void 0;
  #o = void 0;
  #a;
  #n;
  #i;
  #s;
  #c;
  #p;
  #l;
  #u;
  #m;
  #f = new Set();
  constructor(e, t) {
    super(), this.options = t, this.#e = e, this.#i = null, this.bindMethods(), this.setOptions(t);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 && (this.#t.addObserver(this), ny(this.#t, this.options) ? this.#d() : this.updateResult(), this.#b());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return qp(this.#t, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return qp(this.#t, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = new Set(), this.#w(), this.#y(), this.#t.removeObserver(this);
  }
  setOptions(e) {
    const t = this.options,
      r = this.#t;
    if (this.options = this.#e.defaultQueryOptions(e), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof qt(this.options.enabled, this.#t) != "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
    this.#S(), this.#t.setOptions(this.options), t._defaulted && !Wp(this.options, t) && this.#e.getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: this.#t,
      observer: this
    });
    const o = this.hasListeners();
    o && ay(this.#t, r, this.options, t) && this.#d(), this.updateResult(), o && (this.#t !== r || qt(this.options.enabled, this.#t) !== qt(t.enabled, this.#t) || qt(this.options.staleTime, this.#t) !== qt(t.staleTime, this.#t)) && this.#x();
    const n = this.#g();
    o && (this.#t !== r || qt(this.options.enabled, this.#t) !== qt(t.enabled, this.#t) || n !== this.#m) && this.#v(n);
  }
  getOptimisticResult(e) {
    const t = this.#e.getQueryCache().build(this.#e, e),
      r = this.createResult(t, e);
    return Wp(this.getCurrentResult(), r) || (this.#o = r, this.#n = this.options, this.#a = this.#t.state), r;
  }
  getCurrentResult() {
    return this.#o;
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: a((r, o) => (this.trackProp(o), t?.(o), Reflect.get(r, o)), "get")
    });
  }
  trackProp(e) {
    this.#f.add(e);
  }
  getCurrentQuery() {
    return this.#t;
  }
  refetch({
    ...e
  } = {}) {
    return this.fetch({
      ...e
    });
  }
  fetchOptimistic(e) {
    const t = this.#e.defaultQueryOptions(e),
      r = this.#e.getQueryCache().build(this.#e, t);
    let o = a(() => {}, "unsubscribe"),
      n;
    const i = new Promise(c => {
      n = c, o = this.#e.getQueryCache().subscribe(s => {
        s.type === "updated" && s.query.queryHash === r.queryHash && r.state.data !== void 0 && (o(), c(this.createResult(r, t)));
      });
    });
    return Promise.race([r.fetch().then(() => {
      const c = this.createResult(r, t);
      return n?.(c), c;
    }).finally(() => {
      o();
    }), i]);
  }
  fetch(e) {
    return this.#d({
      ...e,
      cancelRefetch: e.cancelRefetch ?? !0
    }).then(() => (this.updateResult(), this.#o));
  }
  #d(e) {
    this.#S();
    let t = this.#t.fetch(this.options, e);
    return e?.throwOnError || (t = t.catch(Ar)), t;
  }
  #h(e) {
    return !Yw() && qt(this.options.enabled, this.#t) !== !1 && Bw(e);
  }
  #x() {
    this.#w();
    const e = qt(this.options.staleTime, this.#t);
    if (this.#o.isStale || !this.#h(e)) return;
    const t = Uw(this.#o.dataUpdatedAt, e) + 1;
    this.#l = $i.setTimeout(() => {
      this.#o.isStale || this.updateResult();
    }, t);
  }
  #g() {
    return qt(this.options.refetchInterval, this.#t) ?? !1;
  }
  #v(e) {
    this.#y(), this.#m = e, !(this.#m === 0 || !this.#h(this.#m)) && (this.#u = $i.setInterval(() => {
      (this.options.refetchIntervalInBackground || Xw.isFocused()) && this.#d();
    }, this.#m));
  }
  #b() {
    this.#x(), this.#v(this.#g());
  }
  #w() {
    this.#l !== void 0 && ($i.clearTimeout(this.#l), this.#l = void 0);
  }
  #y() {
    this.#u !== void 0 && ($i.clearInterval(this.#u), this.#u = void 0);
  }
  createResult(e, t) {
    const r = this.#t,
      o = this.options,
      n = this.#o,
      i = this.#a,
      c = this.#n,
      s = e !== r ? e.state : this.#r,
      {
        state: m
      } = e;
    let l = {
        ...m
      },
      u = !1,
      d;
    if (t._optimisticResults) {
      const C = this.hasListeners(),
        I = !C && ny(e, t),
        E = C && ay(e, r, t, o);
      (I || E) && (l = {
        ...l,
        ...ty(m.data, e.options)
      }), t._optimisticResults === "isRestoring" && (l.fetchStatus = "idle");
    }
    let {
      error: p,
      errorUpdatedAt: h,
      status: f
    } = l;
    d = l.data;
    let g = !1;
    if (t.placeholderData !== void 0 && d === void 0 && f === "pending") {
      let C;
      n?.isPlaceholderData && t.placeholderData === c?.placeholderData ? (C = n.data, g = !0) : C = typeof t.placeholderData == "function" ? t.placeholderData(this.#p?.state.data, this.#p) : t.placeholderData, C !== void 0 && (f = "success", d = Yp(n?.data, C, t), u = !0);
    }
    if (t.select && d !== void 0 && !g) {
      if (n && d === i?.data && t.select === this.#s) d = this.#c;else try {
        this.#s = t.select, d = t.select(d), d = Yp(n?.data, d, t), this.#c = d, this.#i = null;
      } catch (C) {
        this.#i = C;
      }
    } else d === void 0 && (this.#i = null);
    this.#i && (p = this.#i, d = this.#c, h = Date.now(), f = "error", u = !1);
    const x = l.fetchStatus === "fetching",
      v = f === "pending",
      w = f === "error",
      y = v && x,
      b = d !== void 0;
    return {
      status: f,
      fetchStatus: l.fetchStatus,
      isPending: v,
      isSuccess: f === "success",
      isError: w,
      isInitialLoading: y,
      isLoading: y,
      data: d,
      dataUpdatedAt: l.dataUpdatedAt,
      error: p,
      errorUpdatedAt: h,
      failureCount: l.fetchFailureCount,
      failureReason: l.fetchFailureReason,
      errorUpdateCount: l.errorUpdateCount,
      isFetched: e.isFetched(),
      isFetchedAfterMount: l.dataUpdateCount > s.dataUpdateCount || l.errorUpdateCount > s.errorUpdateCount,
      isFetching: x,
      isRefetching: x && !v,
      isLoadingError: w && !b,
      isPaused: l.fetchStatus === "paused",
      isPlaceholderData: u,
      isRefetchError: w && b,
      isStale: Zp(e, t),
      refetch: this.refetch,
      isEnabled: qt(t.enabled, e) !== !1
    };
  }
  updateResult() {
    const e = this.#o,
      t = this.createResult(this.#t, this.options);
    if (this.#a = this.#t.state, this.#n = this.options, this.#a.data !== void 0 && (this.#p = this.#t), Wp(t, e)) return;
    this.#o = t;
    const o = a(() => {
      if (!e) return !0;
      const {
          notifyOnChangeProps: n
        } = this.options,
        i = typeof n == "function" ? n() : n;
      if (i === "all" || !i && !this.#f.size) return !0;
      const c = new Set(i ?? this.#f);
      return this.options.throwOnError && c.add("error"), Object.keys(this.#o).some(s => {
        const m = s;
        return this.#o[m] !== e[m] && c.has(m);
      });
    }, "shouldNotifyListeners")();
    Zr.batch(() => {
      o && this.listeners.forEach(n => {
        n(this.#o);
      }), this.#e.getQueryCache().notify({
        query: this.#t,
        type: "observerResultsUpdated"
      });
    });
  }
  #S() {
    const e = this.#e.getQueryCache().build(this.#e, this.options);
    if (e === this.#t) return;
    const t = this.#t;
    this.#t = e, this.#r = e.state, this.hasListeners() && (t?.removeObserver(this), e.addObserver(this));
  }
  onQueryUpdate() {
    this.updateResult(), this.hasListeners() && this.#b();
  }
};
function NL(e, t) {
  return qt(t.enabled, e) !== !1 && e.state.data === void 0 && !(e.state.status === "error" && qt(t.retryOnMount, e) === !1);
}
a(NL, "shouldLoadOnMount");
function ny(e, t) {
  return NL(e, t) || e.state.data !== void 0 && qp(e, t, t.refetchOnMount);
}
a(ny, "shouldFetchOnMount");
function qp(e, t, r) {
  if (qt(t.enabled, e) !== !1 && qt(t.staleTime, e) !== "static") {
    const o = qt(r, e);
    return o === "always" || o !== !1 && Zp(e, t);
  }
  return !1;
}
a(qp, "shouldFetchOn");
function ay(e, t, r, o) {
  return (e !== t || qt(o.enabled, e) === !1) && (!r.suspense || e.state.status !== "error") && Zp(e, r);
}
a(ay, "shouldFetchOptionally");
function Zp(e, t) {
  return qt(t.enabled, e) !== !1 && e.isStaleByTime(qt(t.staleTime, e));
}
a(Zp, "isStale");
var HQ = class extends RL {
  static {
    a(this, "Mutation");
  }
  #e;
  #t;
  #r;
  #o;
  constructor(e) {
    super(), this.#e = e.client, this.mutationId = e.mutationId, this.#r = e.mutationCache, this.#t = [], this.state = e.state || ML(), this.setOptions(e.options), this.scheduleGc();
  }
  setOptions(e) {
    this.options = e, this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#t.includes(e) || (this.#t.push(e), this.clearGcTimeout(), this.#r.notify({
      type: "observerAdded",
      mutation: this,
      observer: e
    }));
  }
  removeObserver(e) {
    this.#t = this.#t.filter(t => t !== e), this.scheduleGc(), this.#r.notify({
      type: "observerRemoved",
      mutation: this,
      observer: e
    });
  }
  optionalRemove() {
    this.#t.length || (this.state.status === "pending" ? this.scheduleGc() : this.#r.remove(this));
  }
  continue() {
    return this.#o?.continue() ?? (this.state.status === "pending" ? this.execute(this.state.variables) : Promise.resolve());
  }
  async execute(e) {
    const t = a(() => {
        this.#a({
          type: "continue"
        });
      }, "onContinue"),
      r = {
        client: this.#e,
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      },
      o = this.#o = Jw({
        fn: a(() => this.options.mutationFn ? this.options.mutationFn(e, r) : Promise.reject(new Error("No mutationFn found")), "fn"),
        onFail: a((c, s) => {
          this.#a({
            type: "failed",
            failureCount: c,
            error: s
          });
        }, "onFail"),
        onPause: a(() => {
          this.#a({
            type: "pause"
          });
        }, "onPause"),
        onContinue: t,
        retry: this.options.retry ?? 0,
        retryDelay: this.options.retryDelay,
        networkMode: this.options.networkMode,
        canRun: a(() => this.#r.canRun(this), "canRun")
      }),
      n = this.state.status === "pending",
      i = !o.canStart();
    try {
      if (n) t();else {
        this.#a({
          type: "pending",
          variables: e,
          isPaused: i
        }), this.#r.config.onMutate && (await this.#r.config.onMutate(e, this, r));
        const s = await this.options.onMutate?.(e, r);
        s !== this.state.context && this.#a({
          type: "pending",
          context: s,
          variables: e,
          isPaused: i
        });
      }
      const c = await o.start();
      return await this.#r.config.onSuccess?.(c, e, this.state.context, this, r), await this.options.onSuccess?.(c, e, this.state.context, r), await this.#r.config.onSettled?.(c, null, this.state.variables, this.state.context, this, r), await this.options.onSettled?.(c, null, e, this.state.context, r), this.#a({
        type: "success",
        data: c
      }), c;
    } catch (c) {
      try {
        await this.#r.config.onError?.(c, e, this.state.context, this, r);
      } catch (s) {
        Promise.reject(s);
      }
      try {
        await this.options.onError?.(c, e, this.state.context, r);
      } catch (s) {
        Promise.reject(s);
      }
      try {
        await this.#r.config.onSettled?.(void 0, c, this.state.variables, this.state.context, this, r);
      } catch (s) {
        Promise.reject(s);
      }
      try {
        await this.options.onSettled?.(void 0, c, e, this.state.context, r);
      } catch (s) {
        Promise.reject(s);
      }
      throw this.#a({
        type: "error",
        error: c
      }), c;
    } finally {
      this.#o === o && (this.#o = void 0), this.#r.runNext(this);
    }
  }
  #a(e) {
    const t = a(r => {
      switch (e.type) {
        case "failed":
          return {
            ...r,
            failureCount: e.failureCount,
            failureReason: e.error
          };
        case "pause":
          return {
            ...r,
            isPaused: !0
          };
        case "continue":
          return {
            ...r,
            isPaused: !1
          };
        case "pending":
          return {
            ...r,
            context: e.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: e.isPaused,
            status: "pending",
            variables: e.variables,
            submittedAt: Date.now()
          };
        case "success":
          return {
            ...r,
            data: e.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: "success",
            isPaused: !1
          };
        case "error":
          return {
            ...r,
            data: void 0,
            error: e.error,
            failureCount: r.failureCount + 1,
            failureReason: e.error,
            isPaused: !1,
            status: "error"
          };
      }
    }, "reducer");
    this.state = t(this.state), Zr.batch(() => {
      this.#t.forEach(r => {
        r.onMutationUpdate(e);
      }), this.#r.notify({
        mutation: this,
        type: "updated",
        action: e
      });
    });
  }
};
function ML() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0
  };
}
a(ML, "getDefaultState");
var zQ = class extends Il {
  static {
    a(this, "MutationCache");
  }
  #e;
  #t;
  #r;
  constructor(e = {}) {
    super(), this.config = e, this.#e = new Set(), this.#t = new Map(), this.#r = 0;
  }
  build(e, t, r) {
    const o = new HQ({
      client: e,
      mutationCache: this,
      mutationId: ++this.#r,
      options: e.defaultMutationOptions(t),
      state: r
    });
    return this.add(o), o;
  }
  add(e) {
    this.#e.add(e);
    const t = Tl(e);
    if (typeof t == "string") {
      const r = this.#t.get(t);
      r ? r.push(e) : this.#t.set(t, [e]);
    }
    this.notify({
      type: "added",
      mutation: e
    });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      const t = Tl(e);
      if (typeof t == "string") {
        const r = this.#t.get(t);
        if (r) if (r.length > 1) {
          const o = r.indexOf(e);
          o !== -1 && r.splice(o, 1);
        } else r[0] === e && this.#t.delete(t);
      }
    }
    this.notify({
      type: "removed",
      mutation: e
    });
  }
  canRun(e) {
    const t = Tl(e);
    if (typeof t == "string") {
      const r = this.#t.get(t)?.find(o => o.state.status === "pending");
      return !r || r === e;
    } else return !0;
  }
  runNext(e) {
    const t = Tl(e);
    return typeof t == "string" ? this.#t.get(t)?.find(r => r !== e && r.state.isPaused)?.continue() ?? Promise.resolve() : Promise.resolve();
  }
  clear() {
    Zr.batch(() => {
      this.#e.forEach(e => {
        this.notify({
          type: "removed",
          mutation: e
        });
      }), this.#e.clear(), this.#t.clear();
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    const t = {
      exact: !0,
      ...e
    };
    return this.getAll().find(r => Hw(t, r));
  }
  findAll(e = {}) {
    return this.getAll().filter(t => Hw(e, t));
  }
  notify(e) {
    Zr.batch(() => {
      this.listeners.forEach(t => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    const e = this.getAll().filter(t => t.state.isPaused);
    return Zr.batch(() => Promise.all(e.map(t => t.continue().catch(Ar))));
  }
};
function Tl(e) {
  return e.options.scope?.id;
}
a(Tl, "scopeFor");
var iy = class extends Il {
    static {
      a(this, "QueryCache");
    }
    #e;
    constructor(e = {}) {
      super(), this.config = e, this.#e = new Map();
    }
    build(e, t, r) {
      const o = t.queryKey,
        n = t.queryHash ?? Kp(o, t);
      let i = this.get(n);
      return i || (i = new UQ({
        client: e,
        queryKey: o,
        queryHash: n,
        options: e.defaultQueryOptions(t),
        state: r,
        defaultOptions: e.getQueryDefaults(o)
      }), this.add(i)), i;
    }
    add(e) {
      this.#e.has(e.queryHash) || (this.#e.set(e.queryHash, e), this.notify({
        type: "added",
        query: e
      }));
    }
    remove(e) {
      this.#e.get(e.queryHash) === e && (e.destroy(), this.#e.delete(e.queryHash), this.notify({
        type: "removed",
        query: e
      }));
    }
    clear() {
      Zr.batch(() => {
        this.getAll().forEach(e => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      const t = {
        exact: !0,
        ...e
      };
      return this.getAll().find(r => jw(t, r));
    }
    findAll(e = {}) {
      const t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter(r => jw(e, r)) : t;
    }
    notify(e) {
      Zr.batch(() => {
        this.listeners.forEach(t => {
          t(e);
        });
      });
    }
    onFocus() {
      Zr.batch(() => {
        this.getAll().forEach(e => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      Zr.batch(() => {
        this.getAll().forEach(e => {
          e.onOnline();
        });
      });
    }
  },
  _L = class {
    static {
      a(this, "QueryClient");
    }
    #e;
    #t;
    #r;
    #o;
    #a;
    #n;
    #i;
    #s;
    constructor(e = {}) {
      this.#e = e.queryCache || new iy(), this.#t = e.mutationCache || new zQ(), this.#r = e.defaultOptions || {}, this.#o = new Map(), this.#a = new Map(), this.#n = 0;
    }
    mount() {
      this.#n++, this.#n === 1 && (this.#i = Xw.subscribe(async e => {
        e && (await this.resumePausedMutations(), this.#e.onFocus());
      }), this.#s = Xp.subscribe(async e => {
        e && (await this.resumePausedMutations(), this.#e.onOnline());
      }));
    }
    unmount() {
      this.#n--, this.#n === 0 && (this.#i?.(), this.#i = void 0, this.#s?.(), this.#s = void 0);
    }
    isFetching(e) {
      return this.#e.findAll({
        ...e,
        fetchStatus: "fetching"
      }).length;
    }
    isMutating(e) {
      return this.#t.findAll({
        ...e,
        status: "pending"
      }).length;
    }
    getQueryData(e) {
      const t = this.defaultQueryOptions({
        queryKey: e
      });
      return this.#e.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      const t = this.defaultQueryOptions(e),
        r = this.#e.build(this, t),
        o = r.state.data;
      return o === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && r.isStaleByTime(qt(t.staleTime, r)) && this.prefetchQuery(t), Promise.resolve(o));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({
        queryKey: t,
        state: r
      }) => [t, r.data]);
    }
    setQueryData(e, t, r) {
      const o = this.defaultQueryOptions({
          queryKey: e
        }),
        n = this.#e.get(o.queryHash)?.state.data,
        i = fL(t, n);
      if (i !== void 0) return this.#e.build(this, o).setData(i, {
        ...r,
        manual: !0
      });
    }
    setQueriesData(e, t, r) {
      return Zr.batch(() => this.#e.findAll(e).map(({
        queryKey: o
      }) => [o, this.setQueryData(o, t, r)]));
    }
    getQueryState(e) {
      const t = this.defaultQueryOptions({
        queryKey: e
      });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      const t = this.#e;
      Zr.batch(() => {
        t.findAll(e).forEach(r => {
          t.remove(r);
        });
      });
    }
    resetQueries(e, t) {
      const r = this.#e;
      return Zr.batch(() => {
        const o = r.findAll(e),
          n = new Set(o);
        return o.forEach(i => {
          i.reset();
        }), this.refetchQueries({
          type: "active",
          predicate: a(i => n.has(i), "predicate")
        }, t);
      });
    }
    cancelQueries(e, t = {}) {
      const r = {
          revert: !0,
          ...t
        },
        o = Zr.batch(() => this.#e.findAll(e).map(n => n.cancel(r)));
      return Promise.all(o).then(Ar).catch(Ar);
    }
    invalidateQueries(e, t = {}) {
      return Zr.batch(() => (this.#e.findAll(e).forEach(r => {
        r.invalidate();
      }), e?.refetchType === "none" ? Promise.resolve() : this.refetchQueries({
        ...e,
        type: e?.refetchType ?? e?.type ?? "active"
      }, t)));
    }
    refetchQueries(e, t = {}) {
      const r = {
          ...t,
          cancelRefetch: t.cancelRefetch ?? !0
        },
        o = Zr.batch(() => this.#e.findAll(e).filter(n => !n.isDisabled() && !n.isStatic()).map(n => {
          let i = n.fetch(void 0, r);
          return r.throwOnError || (i = i.catch(Ar)), n.state.fetchStatus === "paused" ? Promise.resolve() : i;
        }));
      return Promise.all(o).then(Ar);
    }
    async query(e) {
      const t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      const r = this.#e.build(this, t),
        o = r.isStaleByTime(qt(t.staleTime, r)) ? await r.fetch(t) : r.state.data,
        n = t.select;
      return n ? n(o) : o;
    }
    fetchQuery(e) {
      const t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      const r = this.#e.build(this, t);
      return r.isStaleByTime(qt(t.staleTime, r)) ? r.fetch(t) : Promise.resolve(r.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(Ar).catch(Ar);
    }
    infiniteQuery(e) {
      return e._type = "infinite", this.query(e);
    }
    fetchInfiniteQuery(e) {
      return e._type = "infinite", this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(Ar).catch(Ar);
    }
    ensureInfiniteQueryData(e) {
      return e._type = "infinite", this.ensureQueryData(e);
    }
    resumePausedMutations() {
      return Xp.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#t;
    }
    getDefaultOptions() {
      return this.#r;
    }
    setDefaultOptions(e) {
      this.#r = e;
    }
    setQueryDefaults(e, t) {
      this.#o.set(Yi(e), {
        queryKey: e,
        defaultOptions: t
      });
    }
    getQueryDefaults(e) {
      const t = [...this.#o.values()],
        r = {};
      return t.forEach(o => {
        Xi(e, o.queryKey) && Object.assign(r, o.defaultOptions);
      }), r;
    }
    setMutationDefaults(e, t) {
      this.#a.set(Yi(e), {
        mutationKey: e,
        defaultOptions: t
      });
    }
    getMutationDefaults(e) {
      const t = [...this.#a.values()],
        r = {};
      return t.forEach(o => {
        Xi(e, o.mutationKey) && Object.assign(r, o.defaultOptions);
      }), r;
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      const t = {
        ...this.#r.queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: !0
      };
      return t.queryHash || (t.queryHash = Kp(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === Ww && (t.enabled = !1), t;
    }
    defaultMutationOptions(e) {
      return e?._defaulted ? e : {
        ...this.#r.mutations,
        ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
        ...e,
        _defaulted: !0
      };
    }
    clear() {
      this.#e.clear(), this.#t.clear();
    }
  };
function cy(e, t) {
  const r = new jQ(e, {
    refetchOnWindowFocus: !0,
    ...t
  });
  function o() {
    const c = r.getCurrentResult();
    return {
      status: c.data === void 0 ? c.status === "error" ? "error" : "loading" : "success",
      data: c.data,
      error: c.error ?? void 0,
      isRevalidating: c.isFetching
    };
  }
  a(o, "toSnapshot");
  let n = r.getCurrentResult(),
    i = o();
  return {
    subscribe(c) {
      return r.subscribe(() => c());
    },
    getSnapshot() {
      const c = r.getCurrentResult();
      return c !== n && (n = c, i = o()), i;
    },
    refresh(c) {
      const s = r.getCurrentQuery();
      return c?.restart === !0 && s.state.data === void 0 && s.cancel({
        silent: !0
      }), r.refetch().then(a(function () {}, "discardResult"));
    },
    dispose() {
      r.destroy();
    }
  };
}
a(cy, "createReadObserver");
function ii() {
  return ["prepaid-wallet"];
}
a(ii, "getPrepaidWalletQueryKey");
function Rl(e, t) {
  return e === null || t === null ? e === t : e.enabled === t.enabled && ai(e.threshold, t.threshold) && ai(e.amount, t.amount) && (e.monthlyCap === null || t.monthlyCap === null ? e.monthlyCap === t.monthlyCap : ai(e.monthlyCap, t.monthlyCap));
}
a(Rl, "autoTopUpRulesEqual");