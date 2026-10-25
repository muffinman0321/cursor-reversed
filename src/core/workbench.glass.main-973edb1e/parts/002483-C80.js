function C80(t) {
  const e = typeof t.initialData == "function" ? t.initialData() : t.initialData,
    n = e !== void 0,
    i = n ? typeof t.initialDataUpdatedAt == "function" ? t.initialDataUpdatedAt() : t.initialDataUpdatedAt : 0;
  return {
    data: e,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? i ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle"
  };
}
var Wjg,
  Gjg = L({
    "query.js"() {
      E(), cDe(), RAt(), Ujg(), $jg(), Wjg = class extends j9l {
        #e;
        #t;
        #i;
        #n;
        #r;
        #s;
        #o;
        constructor(t) {
          super(), this.#o = !1, this.#s = t.defaultOptions, this.setOptions(t.options), this.observers = [], this.#n = t.client, this.#i = this.#n.getQueryCache(), this.queryKey = t.queryKey, this.queryHash = t.queryHash, this.#e = C80(this.options), this.state = t.state ?? this.#e, this.scheduleGc();
        }
        get meta() {
          return this.options.meta;
        }
        get promise() {
          return this.#r?.promise;
        }
        setOptions(t) {
          this.options = {
            ...this.#s,
            ...t
          }, this.updateGcTime(this.options.gcTime);
        }
        optionalRemove() {
          !this.observers.length && this.state.fetchStatus === "idle" && this.#i.remove(this);
        }
        setData(t, e) {
          const n = L9l(this.state.data, t, this.options);
          return this.#a({
            data: n,
            type: "success",
            dataUpdatedAt: e?.updatedAt,
            manual: e?.manual
          }), n;
        }
        setState(t, e) {
          this.#a({
            type: "setState",
            state: t,
            setStateOptions: e
          });
        }
        cancel(t) {
          const e = this.#r?.promise;
          return this.#r?.cancel(t), e ? e.then(bme).catch(bme) : Promise.resolve();
        }
        destroy() {
          super.destroy(), this.cancel({
            silent: !0
          });
        }
        reset() {
          this.destroy(), this.setState(this.#e);
        }
        isActive() {
          return this.observers.some(t => lDe(t.options.enabled, this) !== !1);
        }
        isDisabled() {
          return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === xNn || this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
        }
        isStatic() {
          return this.getObserversCount() > 0 ? this.observers.some(t => xAt(t.options.staleTime, this) === "static") : !1;
        }
        isStale() {
          return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated;
        }
        isStaleByTime(t = 0) {
          return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !Ejg(this.state.dataUpdatedAt, t);
        }
        onFocus() {
          this.observers.find(e => e.shouldFetchOnWindowFocus())?.refetch({
            cancelRefetch: !1
          }), this.#r?.continue();
        }
        onOnline() {
          this.observers.find(e => e.shouldFetchOnReconnect())?.refetch({
            cancelRefetch: !1
          }), this.#r?.continue();
        }
        addObserver(t) {
          this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), this.#i.notify({
            type: "observerAdded",
            query: this,
            observer: t
          }));
        }
        removeObserver(t) {
          this.observers.includes(t) && (this.observers = this.observers.filter(e => e !== t), this.observers.length || (this.#r && (this.#o ? this.#r.cancel({
            revert: !0
          }) : this.#r.cancelRetry()), this.scheduleGc()), this.#i.notify({
            type: "observerRemoved",
            query: this,
            observer: t
          }));
        }
        getObserversCount() {
          return this.observers.length;
        }
        invalidate() {
          this.state.isInvalidated || this.#a({
            type: "invalidate"
          });
        }
        fetch(t, e) {
          if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && e?.cancelRefetch) this.cancel({
              silent: !0
            });else if (this.#r) return this.#r.continueRetry(), this.#r.promise;
          }
          if (t && this.setOptions(t), !this.options.queryFn) {
            const l = this.observers.find(c => c.options.queryFn);
            l && this.setOptions(l.options);
          }
          const n = new AbortController(),
            i = l => {
              Object.defineProperty(l, "signal", {
                enumerable: !0,
                get: () => (this.#o = !0, n.signal)
              });
            },
            r = () => {
              const l = Pjg(this.options, e),
                u = (() => {
                  const d = {
                    client: this.#n,
                    queryKey: this.queryKey,
                    meta: this.meta
                  };
                  return i(d), d;
                })();
              return this.#o = !1, this.options.persister ? this.options.persister(l, u, this) : l(u);
            },
            o = (() => {
              const l = {
                fetchOptions: e,
                options: this.options,
                queryKey: this.queryKey,
                client: this.#n,
                state: this.state,
                fetchFn: r
              };
              return i(l), l;
            })();
          this.options.behavior?.onFetch(o, this), this.#t = this.state, (this.state.fetchStatus === "idle" || this.state.fetchMeta !== o.fetchOptions?.meta) && this.#a({
            type: "fetch",
            meta: o.fetchOptions?.meta
          });
          const a = l => {
            B9l(l) && l.silent || this.#a({
              type: "error",
              error: l
            }), B9l(l) || (this.#i.config.onError?.(l, this), this.#i.config.onSettled?.(this.state.data, l, this)), this.scheduleGc();
          };
          return this.#r = Bjg({
            initialPromise: e?.initialPromise,
            fn: o.fetchFn,
            abort: n.abort.bind(n),
            onSuccess: l => {
              if (l === void 0) {
                process.env.NODE_ENV !== "production" && console.error(`Query data cannot be undefined. Please make sure to return a value other than undefined from your query function. Affected query key: ${this.queryHash}`), a(new Error(`${this.queryHash} data is undefined`));
                return;
              }
              try {
                this.setData(l);
              } catch (c) {
                a(c);
                return;
              }
              this.#i.config.onSuccess?.(l, this), this.#i.config.onSettled?.(l, this.state.error, this), this.scheduleGc();
            },
            onError: a,
            onFail: (l, c) => {
              this.#a({
                type: "failed",
                failureCount: l,
                error: c
              });
            },
            onPause: () => {
              this.#a({
                type: "pause"
              });
            },
            onContinue: () => {
              this.#a({
                type: "continue"
              });
            },
            retry: o.options.retry,
            retryDelay: o.options.retryDelay,
            networkMode: o.options.networkMode,
            canRun: () => !0
          }), this.#r.start();
        }
        #a(t) {
          const e = n => {
            switch (t.type) {
              case "failed":
                return {
                  ...n,
                  fetchFailureCount: t.failureCount,
                  fetchFailureReason: t.error
                };
              case "pause":
                return {
                  ...n,
                  fetchStatus: "paused"
                };
              case "continue":
                return {
                  ...n,
                  fetchStatus: "fetching"
                };
              case "fetch":
                return {
                  ...n,
                  ...Hjg(n.data, this.options),
                  fetchMeta: t.meta ?? null
                };
              case "success":
                return this.#t = void 0, {
                  ...n,
                  data: t.data,
                  dataUpdateCount: n.dataUpdateCount + 1,
                  dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                  error: null,
                  isInvalidated: !1,
                  status: "success",
                  ...(!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                  })
                };
              case "error":
                const i = t.error;
                return B9l(i) && i.revert && this.#t ? {
                  ...this.#t,
                  fetchStatus: "idle"
                } : {
                  ...n,
                  error: i,
                  errorUpdateCount: n.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: n.fetchFailureCount + 1,
                  fetchFailureReason: i,
                  fetchStatus: "idle",
                  status: "error"
                };
              case "invalidate":
                return {
                  ...n,
                  isInvalidated: !0
                };
              case "setState":
                return {
                  ...n,
                  ...t.state
                };
            }
          };
          this.state = e(this.state), H$.batch(() => {
            this.observers.forEach(n => {
              n.onQueryUpdate();
            }), this.#i.notify({
              query: this,
              type: "updated",
              action: t
            });
          });
        }
      };
    }
  }),
  qjg,
  T80 = L({
    "queryCache.js"() {
      E(), cDe(), Gjg(), RAt(), INn(), qjg = class extends tZt {
        constructor(t = {}) {
          super(), this.config = t, this.#e = new Map();
        }
        #e;
        build(t, e, n) {
          const i = e.queryKey,
            r = e.queryHash ?? M9l(i, e);
          let s = this.get(r);
          return s || (s = new Wjg({
            client: t,
            queryKey: i,
            queryHash: r,
            options: t.defaultQueryOptions(e),
            state: n,
            defaultOptions: t.getQueryDefaults(i)
          }), this.add(s)), s;
        }
        add(t) {
          this.#e.has(t.queryHash) || (this.#e.set(t.queryHash, t), this.notify({
            type: "added",
            query: t
          }));
        }
        remove(t) {
          const e = this.#e.get(t.queryHash);
          e && (t.destroy(), e === t && this.#e.delete(t.queryHash), this.notify({
            type: "removed",
            query: t
          }));
        }
        clear() {
          H$.batch(() => {
            this.getAll().forEach(t => {
              this.remove(t);
            });
          });
        }
        get(t) {
          return this.#e.get(t);
        }
        getAll() {
          return [...this.#e.values()];
        }
        find(t) {
          const e = {
            exact: !0,
            ...t
          };
          return this.getAll().find(n => Ijg(e, n));
        }
        findAll(t = {}) {
          const e = this.getAll();
          return Object.keys(t).length > 0 ? e.filter(n => Ijg(t, n)) : e;
        }
        notify(t) {
          H$.batch(() => {
            this.listeners.forEach(e => {
              e(t);
            });
          });
        }
        onFocus() {
          H$.batch(() => {
            this.getAll().forEach(t => {
              t.onFocus();
            });
          });
        }
        onOnline() {
          H$.batch(() => {
            this.getAll().forEach(t => {
              t.onOnline();
            });
          });
        }
      };
    }
  });
function zjg() {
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
var Vjg,
  Kjg = L({
    "mutation.js"() {
      E(), RAt(), $jg(), Ujg(), Vjg = class extends j9l {
        #e;
        #t;
        #i;
        constructor(t) {
          super(), this.mutationId = t.mutationId, this.#t = t.mutationCache, this.#e = [], this.state = t.state || zjg(), this.setOptions(t.options), this.scheduleGc();
        }
        setOptions(t) {
          this.options = t, this.updateGcTime(this.options.gcTime);
        }
        get meta() {
          return this.options.meta;
        }
        addObserver(t) {
          this.#e.includes(t) || (this.#e.push(t), this.clearGcTimeout(), this.#t.notify({
            type: "observerAdded",
            mutation: this,
            observer: t
          }));
        }
        removeObserver(t) {
          this.#e = this.#e.filter(e => e !== t), this.scheduleGc(), this.#t.notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
          });
        }
        optionalRemove() {
          this.#e.length || (this.state.status === "pending" ? this.scheduleGc() : this.#t.remove(this));
        }
        continue() {
          return this.#i?.continue() ?? this.execute(this.state.variables);
        }
        async execute(t) {
          const e = () => {
            this.#n({
              type: "continue"
            });
          };
          this.#i = Bjg({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (r, s) => {
              this.#n({
                type: "failed",
                failureCount: r,
                error: s
              });
            },
            onPause: () => {
              this.#n({
                type: "pause"
              });
            },
            onContinue: e,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => this.#t.canRun(this)
          });
          const n = this.state.status === "pending",
            i = !this.#i.canStart();
          try {
            if (n) e();else {
              this.#n({
                type: "pending",
                variables: t,
                isPaused: i
              }), await this.#t.config.onMutate?.(t, this);
              const s = await this.options.onMutate?.(t);
              s !== this.state.context && this.#n({
                type: "pending",
                context: s,
                variables: t,
                isPaused: i
              });
            }
            const r = await this.#i.start();
            return await this.#t.config.onSuccess?.(r, t, this.state.context, this), await this.options.onSuccess?.(r, t, this.state.context), await this.#t.config.onSettled?.(r, null, this.state.variables, this.state.context, this), await this.options.onSettled?.(r, null, t, this.state.context), this.#n({
              type: "success",
              data: r
            }), r;
          } catch (r) {
            try {
              throw await this.#t.config.onError?.(r, t, this.state.context, this), await this.options.onError?.(r, t, this.state.context), await this.#t.config.onSettled?.(void 0, r, this.state.variables, this.state.context, this), await this.options.onSettled?.(void 0, r, t, this.state.context), r;
            } finally {
              this.#n({
                type: "error",
                error: r
              });
            }
          } finally {
            this.#t.runNext(this);
          }
        }
        #n(t) {
          const e = n => {
            switch (t.type) {
              case "failed":
                return {
                  ...n,
                  failureCount: t.failureCount,
                  failureReason: t.error
                };
              case "pause":
                return {
                  ...n,
                  isPaused: !0
                };
              case "continue":
                return {
                  ...n,
                  isPaused: !1
                };
              case "pending":
                return {
                  ...n,
                  context: t.context,
                  data: void 0,
                  failureCount: 0,
                  failureReason: null,
                  error: null,
                  isPaused: t.isPaused,
                  status: "pending",
                  variables: t.variables,
                  submittedAt: Date.now()
                };
              case "success":
                return {
                  ...n,
                  data: t.data,
                  failureCount: 0,
                  failureReason: null,
                  error: null,
                  status: "success",
                  isPaused: !1
                };
              case "error":
                return {
                  ...n,
                  data: void 0,
                  error: t.error,
                  failureCount: n.failureCount + 1,
                  failureReason: t.error,
                  isPaused: !1,
                  status: "error"
                };
            }
          };
          this.state = e(this.state), H$.batch(() => {
            this.#e.forEach(n => {
              n.onMutationUpdate(t);
            }), this.#t.notify({
              mutation: this,
              type: "updated",
              action: t
            });
          });
        }
      };
    }
  });
function yCs(t) {
  return t.options.scope?.id;
}
var Yjg,
  E80 = L({
    "mutationCache.js"() {
      E(), RAt(), Kjg(), cDe(), INn(), Yjg = class extends tZt {
        constructor(t = {}) {
          super(), this.config = t, this.#e = new Set(), this.#t = new Map(), this.#i = 0;
        }
        #e;
        #t;
        #i;
        build(t, e, n) {
          const i = new Vjg({
            mutationCache: this,
            mutationId: ++this.#i,
            options: t.defaultMutationOptions(e),
            state: n
          });
          return this.add(i), i;
        }
        add(t) {
          this.#e.add(t);
          const e = yCs(t);
          if (typeof e == "string") {
            const n = this.#t.get(e);
            n ? n.push(t) : this.#t.set(e, [t]);
          }
          this.notify({
            type: "added",
            mutation: t
          });
        }
        remove(t) {
          if (this.#e.delete(t)) {
            const e = yCs(t);
            if (typeof e == "string") {
              const n = this.#t.get(e);
              if (n) if (n.length > 1) {
                const i = n.indexOf(t);
                i !== -1 && n.splice(i, 1);
              } else n[0] === t && this.#t.delete(e);
            }
          }
          this.notify({
            type: "removed",
            mutation: t
          });
        }
        canRun(t) {
          const e = yCs(t);
          if (typeof e == "string") {
            const i = this.#t.get(e)?.find(r => r.state.status === "pending");
            return !i || i === t;
          } else return !0;
        }
        runNext(t) {
          const e = yCs(t);
          return typeof e == "string" ? this.#t.get(e)?.find(i => i !== t && i.state.isPaused)?.continue() ?? Promise.resolve() : Promise.resolve();
        }
        clear() {
          H$.batch(() => {
            this.#e.forEach(t => {
              this.notify({
                type: "removed",
                mutation: t
              });
            }), this.#e.clear(), this.#t.clear();
          });
        }
        getAll() {
          return Array.from(this.#e);
        }
        find(t) {
          const e = {
            exact: !0,
            ...t
          };
          return this.getAll().find(n => xjg(e, n));
        }
        findAll(t = {}) {
          return this.getAll().filter(e => xjg(t, e));
        }
        notify(t) {
          H$.batch(() => {
            this.listeners.forEach(e => {
              e(t);
            });
          });
        }
        resumePausedMutations() {
          const t = this.getAll().filter(e => e.state.isPaused);
          return H$.batch(() => Promise.all(t.map(e => e.continue().catch(bme))));
        }
      };
    }
  });
function SCs(t) {
  return {
    onFetch: (e, n) => {
      const i = e.options,
        r = e.fetchOptions?.meta?.fetchMore?.direction,
        s = e.state.data?.pages || [],
        o = e.state.data?.pageParams || [];
      let a = {
          pages: [],
          pageParams: []
        },
        l = 0;
      const c = async () => {
        let u = !1;
        const d = f => {
            Object.defineProperty(f, "signal", {
              enumerable: !0,
              get: () => (e.signal.aborted ? u = !0 : e.signal.addEventListener("abort", () => {
                u = !0;
              }), e.signal)
            });
          },
          h = Pjg(e.options, e.fetchOptions),
          p = async (f, g, _) => {
            if (u) return Promise.reject();
            if (g == null && f.pages.length) return Promise.resolve(f);
            const y = (() => {
                const T = {
                  client: e.client,
                  queryKey: e.queryKey,
                  pageParam: g,
                  direction: _ ? "backward" : "forward",
                  meta: e.options.meta
                };
                return d(T), T;
              })(),
              S = await h(y),
              {
                maxPages: k
              } = e.options,
              w = _ ? S80 : y80;
            return {
              pages: w(f.pages, S, k),
              pageParams: w(f.pageParams, g, k)
            };
          };
        if (r && s.length) {
          const f = r === "backward",
            g = f ? Xjg : $9l,
            _ = {
              pages: s,
              pageParams: o
            },
            b = g(i, _);
          a = await p(_, b, f);
        } else {
          const f = t ?? s.length;
          do {
            const g = l === 0 ? o[0] ?? i.initialPageParam : $9l(i, a);
            if (l > 0 && g == null) break;
            a = await p(a, g), l++;
          } while (l < f);
        }
        return a;
      };
      e.options.persister ? e.fetchFn = () => e.options.persister?.(c, {
        client: e.client,
        queryKey: e.queryKey,
        meta: e.options.meta,
        signal: e.signal
      }, n) : e.fetchFn = c;
    }
  };
}
function $9l(t, {
  pages: e,
  pageParams: n
}) {
  const i = e.length - 1;
  return e.length > 0 ? t.getNextPageParam(e[i], e, n[i], n) : void 0;
}
function Xjg(t, {
  pages: e,
  pageParams: n
}) {
  return e.length > 0 ? t.getPreviousPageParam?.(e[0], e, n[0], n) : void 0;
}
function I80(t, e) {
  return e ? $9l(t, e) != null : !1;
}
function x80(t, e) {
  return !e || !t.getPreviousPageParam ? !1 : Xjg(t, e) != null;
}
var Qjg = L({
    "infiniteQueryBehavior.js"() {
      E(), cDe();
    }
  }),
  ece,
  A80 = L({
    "queryClient.js"() {
      E(), cDe(), T80(), E80(), O9l(), Ljg(), RAt(), Qjg(), ece = class {
        #e;
        #t;
        #i;
        #n;
        #r;
        #s;
        #o;
        #a;
        constructor(t = {}) {
          this.#e = t.queryCache || new qjg(), this.#t = t.mutationCache || new Yjg(), this.#i = t.defaultOptions || {}, this.#n = new Map(), this.#r = new Map(), this.#s = 0;
        }
        mount() {
          this.#s++, this.#s === 1 && (this.#o = bCs.subscribe(async t => {
            t && (await this.resumePausedMutations(), this.#e.onFocus());
          }), this.#a = sOi.subscribe(async t => {
            t && (await this.resumePausedMutations(), this.#e.onOnline());
          }));
        }
        unmount() {
          this.#s--, this.#s === 0 && (this.#o?.(), this.#o = void 0, this.#a?.(), this.#a = void 0);
        }
        isFetching(t) {
          return this.#e.findAll({
            ...t,
            fetchStatus: "fetching"
          }).length;
        }
        isMutating(t) {
          return this.#t.findAll({
            ...t,
            status: "pending"
          }).length;
        }
        getQueryData(t) {
          const e = this.defaultQueryOptions({
            queryKey: t
          });
          return this.#e.get(e.queryHash)?.state.data;
        }
        ensureQueryData(t) {
          const e = this.defaultQueryOptions(t),
            n = this.#e.build(this, e),
            i = n.state.data;
          return i === void 0 ? this.fetchQuery(t) : (t.revalidateIfStale && n.isStaleByTime(xAt(e.staleTime, n)) && this.prefetchQuery(e), Promise.resolve(i));
        }
        getQueriesData(t) {
          return this.#e.findAll(t).map(({
            queryKey: e,
            state: n
          }) => {
            const i = n.data;
            return [e, i];
          });
        }
        setQueryData(t, e, n) {
          const i = this.defaultQueryOptions({
              queryKey: t
            }),
            s = this.#e.get(i.queryHash)?.state.data,
            o = _80(e, s);
          if (o !== void 0) return this.#e.build(this, i).setData(o, {
            ...n,
            manual: !0
          });
        }
        setQueriesData(t, e, n) {
          return H$.batch(() => this.#e.findAll(t).map(({
            queryKey: i
          }) => [i, this.setQueryData(i, e, n)]));
        }
        getQueryState(t) {
          const e = this.defaultQueryOptions({
            queryKey: t
          });
          return this.#e.get(e.queryHash)?.state;
        }
        removeQueries(t) {
          const e = this.#e;
          H$.batch(() => {
            e.findAll(t).forEach(n => {
              e.remove(n);
            });
          });
        }
        resetQueries(t, e) {
          const n = this.#e;
          return H$.batch(() => (n.findAll(t).forEach(i => {
            i.reset();
          }), this.refetchQueries({
            type: "active",
            ...t
          }, e)));
        }
        cancelQueries(t, e = {}) {
          const n = {
              revert: !0,
              ...e
            },
            i = H$.batch(() => this.#e.findAll(t).map(r => r.cancel(n)));
          return Promise.all(i).then(bme).catch(bme);
        }
        invalidateQueries(t, e = {}) {
          return H$.batch(() => (this.#e.findAll(t).forEach(n => {
            n.invalidate();
          }), t?.refetchType === "none" ? Promise.resolve() : this.refetchQueries({
            ...t,
            type: t?.refetchType ?? t?.type ?? "active"
          }, e)));
        }
        refetchQueries(t, e = {}) {
          const n = {
              ...e,
              cancelRefetch: e.cancelRefetch ?? !0
            },
            i = H$.batch(() => this.#e.findAll(t).filter(r => !r.isDisabled() && !r.isStatic()).map(r => {
              let s = r.fetch(void 0, n);
              return n.throwOnError || (s = s.catch(bme)), r.state.fetchStatus === "paused" ? Promise.resolve() : s;
            }));
          return Promise.all(i).then(bme);
        }
        fetchQuery(t) {
          const e = this.defaultQueryOptions(t);
          e.retry === void 0 && (e.retry = !1);
          const n = this.#e.build(this, e);
          return n.isStaleByTime(xAt(e.staleTime, n)) ? n.fetch(e) : Promise.resolve(n.state.data);
        }
        prefetchQuery(t) {
          return this.fetchQuery(t).then(bme).catch(bme);
        }
        fetchInfiniteQuery(t) {
          return t.behavior = SCs(t.pages), this.fetchQuery(t);
        }
        prefetchInfiniteQuery(t) {
          return this.fetchInfiniteQuery(t).then(bme).catch(bme);
        }
        ensureInfiniteQueryData(t) {
          return t.behavior = SCs(t.pages), this.ensureQueryData(t);
        }
        resumePausedMutations() {
          return sOi.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
        }
        getQueryCache() {
          return this.#e;
        }
        getMutationCache() {
          return this.#t;
        }
        getDefaultOptions() {
          return this.#i;
        }
        setDefaultOptions(t) {
          this.#i = t;
        }
        setQueryDefaults(t, e) {
          this.#n.set(nZt(t), {
            queryKey: t,
            defaultOptions: e
          });
        }
        getQueryDefaults(t) {
          const e = [...this.#n.values()],
            n = {};
          return e.forEach(i => {
            rOi(t, i.queryKey) && Object.assign(n, i.defaultOptions);
          }), n;
        }
        setMutationDefaults(t, e) {
          this.#r.set(nZt(t), {
            mutationKey: t,
            defaultOptions: e
          });
        }
        getMutationDefaults(t) {
          const e = [...this.#r.values()],
            n = {};
          return e.forEach(i => {
            rOi(t, i.mutationKey) && Object.assign(n, i.defaultOptions);
          }), n;
        }
        defaultQueryOptions(t) {
          if (t._defaulted) return t;
          const e = {
            ...this.#i.queries,
            ...this.getQueryDefaults(t.queryKey),
            ...t,
            _defaulted: !0
          };
          return e.queryHash || (e.queryHash = M9l(e.queryKey, e)), e.refetchOnReconnect === void 0 && (e.refetchOnReconnect = e.networkMode !== "always"), e.throwOnError === void 0 && (e.throwOnError = !!e.suspense), !e.networkMode && e.persister && (e.networkMode = "offlineFirst"), e.queryFn === xNn && (e.enabled = !1), e;
        }
        defaultMutationOptions(t) {
          return t?._defaulted ? t : {
            ...this.#i.mutations,
            ...(t?.mutationKey && this.getMutationDefaults(t.mutationKey)),
            ...t,
            _defaulted: !0
          };
        }
        clear() {
          this.#e.clear(), this.#t.clear();
        }
      };
    }
  });
function R80(t, e) {
  return lDe(e.enabled, t) !== !1 && t.state.data === void 0 && !(t.state.status === "error" && e.retryOnMount === !1);
}
function Zjg(t, e) {
  return R80(t, e) || t.state.data !== void 0 && H9l(t, e, e.refetchOnMount);
}
function H9l(t, e, n) {
  if (lDe(e.enabled, t) !== !1 && xAt(e.staleTime, t) !== "static") {
    const i = typeof n == "function" ? n(t) : n;
    return i === "always" || i !== !1 && W9l(t, e);
  }
  return !1;
}
function Jjg(t, e, n, i) {
  return (t !== e || lDe(i.enabled, t) === !1) && (!n.suspense || t.state.status !== "error") && W9l(t, n);
}
function W9l(t, e) {
  return lDe(e.enabled, t) !== !1 && t.isStaleByTime(xAt(e.staleTime, t));
}
function P80(t, e) {
  return !_Cs(t.getCurrentResult(), e);
}