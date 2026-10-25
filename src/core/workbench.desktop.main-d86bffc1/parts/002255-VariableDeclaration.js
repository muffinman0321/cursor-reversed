var _vp,
  bvp = W({
    "query.js"() {
      I(), Vye(), bst(), mvp(), fvp(), _vp = class extends M$o {
        #e;
        #t;
        #n;
        #i;
        #r;
        #o;
        #a;
        constructor(e) {
          super(), this.#a = !1, this.#o = e.defaultOptions, this.setOptions(e.options), this.observers = [], this.#i = e.client, this.#n = this.#i.getQueryCache(), this.queryKey = e.queryKey, this.queryHash = e.queryHash, this.#e = heb(this.options), this.state = e.state ?? this.#e, this.scheduleGc();
        }
        get meta() {
          return this.options.meta;
        }
        get promise() {
          return this.#r?.promise;
        }
        setOptions(e) {
          this.options = {
            ...this.#o,
            ...e
          }, this.updateGcTime(this.options.gcTime);
        }
        optionalRemove() {
          !this.observers.length && this.state.fetchStatus === "idle" && this.#n.remove(this);
        }
        setData(e, t) {
          const n = E$o(this.state.data, e, this.options);
          return this.#s({
            data: n,
            type: "success",
            dataUpdatedAt: t?.updatedAt,
            manual: t?.manual
          }), n;
        }
        setState(e, t) {
          this.#s({
            type: "setState",
            state: e,
            setStateOptions: t
          });
        }
        cancel(e) {
          const t = this.#r?.promise;
          return this.#r?.cancel(e), t ? t.then(gne).catch(gne) : Promise.resolve();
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
          return this.observers.some(e => jye(e.options.enabled, this) !== !1);
        }
        isDisabled() {
          return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Jhr || this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
        }
        isStatic() {
          return this.getObserversCount() > 0 ? this.observers.some(e => vst(e.options.staleTime, this) === "static") : !1;
        }
        isStale() {
          return this.getObserversCount() > 0 ? this.observers.some(e => e.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated;
        }
        isStaleByTime(e = 0) {
          return this.state.data === void 0 ? !0 : e === "static" ? !1 : this.state.isInvalidated ? !0 : !evp(this.state.dataUpdatedAt, e);
        }
        onFocus() {
          this.observers.find(t => t.shouldFetchOnWindowFocus())?.refetch({
            cancelRefetch: !1
          }), this.#r?.continue();
        }
        onOnline() {
          this.observers.find(t => t.shouldFetchOnReconnect())?.refetch({
            cancelRefetch: !1
          }), this.#r?.continue();
        }
        addObserver(e) {
          this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.#n.notify({
            type: "observerAdded",
            query: this,
            observer: e
          }));
        }
        removeObserver(e) {
          this.observers.includes(e) && (this.observers = this.observers.filter(t => t !== e), this.observers.length || (this.#r && (this.#a ? this.#r.cancel({
            revert: !0
          }) : this.#r.cancelRetry()), this.scheduleGc()), this.#n.notify({
            type: "observerRemoved",
            query: this,
            observer: e
          }));
        }
        getObserversCount() {
          return this.observers.length;
        }
        invalidate() {
          this.state.isInvalidated || this.#s({
            type: "invalidate"
          });
        }
        fetch(e, t) {
          if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && t?.cancelRefetch) this.cancel({
              silent: !0
            });else if (this.#r) return this.#r.continueRetry(), this.#r.promise;
          }
          if (e && this.setOptions(e), !this.options.queryFn) {
            const c = this.observers.find(l => l.options.queryFn);
            c && this.setOptions(c.options);
          }
          const n = new AbortController(),
            i = c => {
              Object.defineProperty(c, "signal", {
                enumerable: !0,
                get: () => (this.#a = !0, n.signal)
              });
            },
            r = () => {
              const c = ovp(this.options, t),
                u = (() => {
                  const h = {
                    client: this.#i,
                    queryKey: this.queryKey,
                    meta: this.meta
                  };
                  return i(h), h;
                })();
              return this.#a = !1, this.options.persister ? this.options.persister(c, u, this) : c(u);
            },
            o = (() => {
              const c = {
                fetchOptions: t,
                options: this.options,
                queryKey: this.queryKey,
                client: this.#i,
                state: this.state,
                fetchFn: r
              };
              return i(c), c;
            })();
          this.options.behavior?.onFetch(o, this), this.#t = this.state, (this.state.fetchStatus === "idle" || this.state.fetchMeta !== o.fetchOptions?.meta) && this.#s({
            type: "fetch",
            meta: o.fetchOptions?.meta
          });
          const a = c => {
            A$o(c) && c.silent || this.#s({
              type: "error",
              error: c
            }), A$o(c) || (this.#n.config.onError?.(c, this), this.#n.config.onSettled?.(this.state.data, c, this)), this.scheduleGc();
          };
          return this.#r = pvp({
            initialPromise: t?.initialPromise,
            fn: o.fetchFn,
            abort: n.abort.bind(n),
            onSuccess: c => {
              if (c === void 0) {
                process.env.NODE_ENV !== "production" && console.error(`Query data cannot be undefined. Please make sure to return a value other than undefined from your query function. Affected query key: ${this.queryHash}`), a(new Error(`${this.queryHash} data is undefined`));
                return;
              }
              try {
                this.setData(c);
              } catch (l) {
                a(l);
                return;
              }
              this.#n.config.onSuccess?.(c, this), this.#n.config.onSettled?.(c, this.state.error, this), this.scheduleGc();
            },
            onError: a,
            onFail: (c, l) => {
              this.#s({
                type: "failed",
                failureCount: c,
                error: l
              });
            },
            onPause: () => {
              this.#s({
                type: "pause"
              });
            },
            onContinue: () => {
              this.#s({
                type: "continue"
              });
            },
            retry: o.options.retry,
            retryDelay: o.options.retryDelay,
            networkMode: o.options.networkMode,
            canRun: () => !0
          }), this.#r.start();
        }
        #s(e) {
          const t = n => {
            switch (e.type) {
              case "failed":
                return {
                  ...n,
                  fetchFailureCount: e.failureCount,
                  fetchFailureReason: e.error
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
                  ...vvp(n.data, this.options),
                  fetchMeta: e.meta ?? null
                };
              case "success":
                return this.#t = void 0, {
                  ...n,
                  data: e.data,
                  dataUpdateCount: n.dataUpdateCount + 1,
                  dataUpdatedAt: e.dataUpdatedAt ?? Date.now(),
                  error: null,
                  isInvalidated: !1,
                  status: "success",
                  ...(!e.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                  })
                };
              case "error":
                const i = e.error;
                return A$o(i) && i.revert && this.#t ? {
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
                  ...e.state
                };
            }
          };
          this.state = t(this.state), Y8.batch(() => {
            this.observers.forEach(n => {
              n.onQueryUpdate();
            }), this.#n.notify({
              query: this,
              type: "updated",
              action: e
            });
          });
        }
      };
    }
  }),
  yvp,
  peb = W({
    "queryCache.js"() {
      I(), Vye(), bvp(), bst(), DZt(), yvp = class extends eIt {
        constructor(e = {}) {
          super(), this.config = e, this.#e = new Map();
        }
        #e;
        build(e, t, n) {
          const i = t.queryKey,
            r = t.queryHash ?? C$o(i, t);
          let s = this.get(r);
          return s || (s = new _vp({
            client: e,
            queryKey: i,
            queryHash: r,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(i)
          }), this.add(s)), s;
        }
        add(e) {
          this.#e.has(e.queryHash) || (this.#e.set(e.queryHash, e), this.notify({
            type: "added",
            query: e
          }));
        }
        remove(e) {
          const t = this.#e.get(e.queryHash);
          t && (e.destroy(), t === e && this.#e.delete(e.queryHash), this.notify({
            type: "removed",
            query: e
          }));
        }
        clear() {
          Y8.batch(() => {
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
          return this.getAll().find(n => tvp(t, n));
        }
        findAll(e = {}) {
          const t = this.getAll();
          return Object.keys(e).length > 0 ? t.filter(n => tvp(e, n)) : t;
        }
        notify(e) {
          Y8.batch(() => {
            this.listeners.forEach(t => {
              t(e);
            });
          });
        }
        onFocus() {
          Y8.batch(() => {
            this.getAll().forEach(e => {
              e.onFocus();
            });
          });
        }
        onOnline() {
          Y8.batch(() => {
            this.getAll().forEach(e => {
              e.onOnline();
            });
          });
        }
      };
    }
  });
function Svp() {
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
var kvp,
  wvp = W({
    "mutation.js"() {
      I(), bst(), fvp(), mvp(), kvp = class extends M$o {
        #e;
        #t;
        #n;
        constructor(e) {
          super(), this.mutationId = e.mutationId, this.#t = e.mutationCache, this.#e = [], this.state = e.state || Svp(), this.setOptions(e.options), this.scheduleGc();
        }
        setOptions(e) {
          this.options = e, this.updateGcTime(this.options.gcTime);
        }
        get meta() {
          return this.options.meta;
        }
        addObserver(e) {
          this.#e.includes(e) || (this.#e.push(e), this.clearGcTimeout(), this.#t.notify({
            type: "observerAdded",
            mutation: this,
            observer: e
          }));
        }
        removeObserver(e) {
          this.#e = this.#e.filter(t => t !== e), this.scheduleGc(), this.#t.notify({
            type: "observerRemoved",
            mutation: this,
            observer: e
          });
        }
        optionalRemove() {
          this.#e.length || (this.state.status === "pending" ? this.scheduleGc() : this.#t.remove(this));
        }
        continue() {
          return this.#n?.continue() ?? this.execute(this.state.variables);
        }
        async execute(e) {
          const t = () => {
            this.#i({
              type: "continue"
            });
          };
          this.#n = pvp({
            fn: () => this.options.mutationFn ? this.options.mutationFn(e) : Promise.reject(new Error("No mutationFn found")),
            onFail: (r, s) => {
              this.#i({
                type: "failed",
                failureCount: r,
                error: s
              });
            },
            onPause: () => {
              this.#i({
                type: "pause"
              });
            },
            onContinue: t,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => this.#t.canRun(this)
          });
          const n = this.state.status === "pending",
            i = !this.#n.canStart();
          try {
            if (n) t();else {
              this.#i({
                type: "pending",
                variables: e,
                isPaused: i
              }), await this.#t.config.onMutate?.(e, this);
              const s = await this.options.onMutate?.(e);
              s !== this.state.context && this.#i({
                type: "pending",
                context: s,
                variables: e,
                isPaused: i
              });
            }
            const r = await this.#n.start();
            return await this.#t.config.onSuccess?.(r, e, this.state.context, this), await this.options.onSuccess?.(r, e, this.state.context), await this.#t.config.onSettled?.(r, null, this.state.variables, this.state.context, this), await this.options.onSettled?.(r, null, e, this.state.context), this.#i({
              type: "success",
              data: r
            }), r;
          } catch (r) {
            try {
              throw await this.#t.config.onError?.(r, e, this.state.context, this), await this.options.onError?.(r, e, this.state.context), await this.#t.config.onSettled?.(void 0, r, this.state.variables, this.state.context, this), await this.options.onSettled?.(void 0, r, e, this.state.context), r;
            } finally {
              this.#i({
                type: "error",
                error: r
              });
            }
          } finally {
            this.#t.runNext(this);
          }
        }
        #i(e) {
          const t = n => {
            switch (e.type) {
              case "failed":
                return {
                  ...n,
                  failureCount: e.failureCount,
                  failureReason: e.error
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
                  ...n,
                  data: e.data,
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
                  error: e.error,
                  failureCount: n.failureCount + 1,
                  failureReason: e.error,
                  isPaused: !1,
                  status: "error"
                };
            }
          };
          this.state = t(this.state), Y8.batch(() => {
            this.#e.forEach(n => {
              n.onMutationUpdate(e);
            }), this.#t.notify({
              mutation: this,
              type: "updated",
              action: e
            });
          });
        }
      };
    }
  });
function tpr(e) {
  return e.options.scope?.id;
}
var Cvp,
  meb = W({
    "mutationCache.js"() {
      I(), bst(), wvp(), Vye(), DZt(), Cvp = class extends eIt {
        constructor(e = {}) {
          super(), this.config = e, this.#e = new Set(), this.#t = new Map(), this.#n = 0;
        }
        #e;
        #t;
        #n;
        build(e, t, n) {
          const i = new kvp({
            mutationCache: this,
            mutationId: ++this.#n,
            options: e.defaultMutationOptions(t),
            state: n
          });
          return this.add(i), i;
        }
        add(e) {
          this.#e.add(e);
          const t = tpr(e);
          if (typeof t == "string") {
            const n = this.#t.get(t);
            n ? n.push(e) : this.#t.set(t, [e]);
          }
          this.notify({
            type: "added",
            mutation: e
          });
        }
        remove(e) {
          if (this.#e.delete(e)) {
            const t = tpr(e);
            if (typeof t == "string") {
              const n = this.#t.get(t);
              if (n) if (n.length > 1) {
                const i = n.indexOf(e);
                i !== -1 && n.splice(i, 1);
              } else n[0] === e && this.#t.delete(t);
            }
          }
          this.notify({
            type: "removed",
            mutation: e
          });
        }
        canRun(e) {
          const t = tpr(e);
          if (typeof t == "string") {
            const i = this.#t.get(t)?.find(r => r.state.status === "pending");
            return !i || i === e;
          } else return !0;
        }
        runNext(e) {
          const t = tpr(e);
          return typeof t == "string" ? this.#t.get(t)?.find(i => i !== e && i.state.isPaused)?.continue() ?? Promise.resolve() : Promise.resolve();
        }
        clear() {
          Y8.batch(() => {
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
          return this.getAll().find(n => nvp(t, n));
        }
        findAll(e = {}) {
          return this.getAll().filter(t => nvp(e, t));
        }
        notify(e) {
          Y8.batch(() => {
            this.listeners.forEach(t => {
              t(e);
            });
          });
        }
        resumePausedMutations() {
          const e = this.getAll().filter(t => t.state.isPaused);
          return Y8.batch(() => Promise.all(e.map(t => t.continue().catch(gne))));
        }
      };
    }
  });
function npr(e) {
  return {
    onFetch: (t, n) => {
      const i = t.options,
        r = t.fetchOptions?.meta?.fetchMore?.direction,
        s = t.state.data?.pages || [],
        o = t.state.data?.pageParams || [];
      let a = {
          pages: [],
          pageParams: []
        },
        c = 0;
      const l = async () => {
        let u = !1;
        const h = f => {
            Object.defineProperty(f, "signal", {
              enumerable: !0,
              get: () => (t.signal.aborted ? u = !0 : t.signal.addEventListener("abort", () => {
                u = !0;
              }), t.signal)
            });
          },
          p = ovp(t.options, t.fetchOptions),
          g = async (f, v, b) => {
            if (u) return Promise.reject();
            if (v == null && f.pages.length) return Promise.resolve(f);
            const w = (() => {
                const M = {
                  client: t.client,
                  queryKey: t.queryKey,
                  pageParam: v,
                  direction: b ? "backward" : "forward",
                  meta: t.options.meta
                };
                return h(M), M;
              })(),
              E = await p(w),
              {
                maxPages: x
              } = t.options,
              A = b ? leb : ceb;
            return {
              pages: A(f.pages, E, x),
              pageParams: A(f.pageParams, v, x)
            };
          };
        if (r && s.length) {
          const f = r === "backward",
            v = f ? Tvp : D$o,
            b = {
              pages: s,
              pageParams: o
            },
            y = v(i, b);
          a = await g(b, y, f);
        } else {
          const f = e ?? s.length;
          do {
            const v = c === 0 ? o[0] ?? i.initialPageParam : D$o(i, a);
            if (c > 0 && v == null) break;
            a = await g(a, v), c++;
          } while (c < f);
        }
        return a;
      };
      t.options.persister ? t.fetchFn = () => t.options.persister?.(l, {
        client: t.client,
        queryKey: t.queryKey,
        meta: t.options.meta,
        signal: t.signal
      }, n) : t.fetchFn = l;
    }
  };
}
function D$o(e, {
  pages: t,
  pageParams: n
}) {
  const i = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[i], t, n[i], n) : void 0;
}
function Tvp(e, {
  pages: t,
  pageParams: n
}) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
function geb(e, t) {
  return t ? D$o(e, t) != null : !1;
}
function feb(e, t) {
  return !t || !e.getPreviousPageParam ? !1 : Tvp(e, t) != null;
}
var Evp = W({
    "infiniteQueryBehavior.js"() {
      I(), Vye();
    }
  }),
  PZt,
  veb = W({
    "queryClient.js"() {
      I(), Vye(), peb(), meb(), I$o(), uvp(), bst(), Evp(), PZt = class {
        #e;
        #t;
        #n;
        #i;
        #r;
        #o;
        #a;
        #s;
        constructor(e = {}) {
          this.#e = e.queryCache || new yvp(), this.#t = e.mutationCache || new Cvp(), this.#n = e.defaultOptions || {}, this.#i = new Map(), this.#r = new Map(), this.#o = 0;
        }
        mount() {
          this.#o++, this.#o === 1 && (this.#a = epr.subscribe(async e => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          }), this.#s = F7n.subscribe(async e => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          }));
        }
        unmount() {
          this.#o--, this.#o === 0 && (this.#a?.(), this.#a = void 0, this.#s?.(), this.#s = void 0);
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
            n = this.#e.build(this, t),
            i = n.state.data;
          return i === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(vst(t.staleTime, n)) && this.prefetchQuery(t), Promise.resolve(i));
        }
        getQueriesData(e) {
          return this.#e.findAll(e).map(({
            queryKey: t,
            state: n
          }) => {
            const i = n.data;
            return [t, i];
          });
        }
        setQueryData(e, t, n) {
          const i = this.defaultQueryOptions({
              queryKey: e
            }),
            s = this.#e.get(i.queryHash)?.state.data,
            o = oeb(t, s);
          if (o !== void 0) return this.#e.build(this, i).setData(o, {
            ...n,
            manual: !0
          });
        }
        setQueriesData(e, t, n) {
          return Y8.batch(() => this.#e.findAll(e).map(({
            queryKey: i
          }) => [i, this.setQueryData(i, t, n)]));
        }
        getQueryState(e) {
          const t = this.defaultQueryOptions({
            queryKey: e
          });
          return this.#e.get(t.queryHash)?.state;
        }
        removeQueries(e) {
          const t = this.#e;
          Y8.batch(() => {
            t.findAll(e).forEach(n => {
              t.remove(n);
            });
          });
        }
        resetQueries(e, t) {
          const n = this.#e;
          return Y8.batch(() => (n.findAll(e).forEach(i => {
            i.reset();
          }), this.refetchQueries({
            type: "active",
            ...e
          }, t)));
        }
        cancelQueries(e, t = {}) {
          const n = {
              revert: !0,
              ...t
            },
            i = Y8.batch(() => this.#e.findAll(e).map(r => r.cancel(n)));
          return Promise.all(i).then(gne).catch(gne);
        }
        invalidateQueries(e, t = {}) {
          return Y8.batch(() => (this.#e.findAll(e).forEach(n => {
            n.invalidate();
          }), e?.refetchType === "none" ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: e?.refetchType ?? e?.type ?? "active"
          }, t)));
        }
        refetchQueries(e, t = {}) {
          const n = {
              ...t,
              cancelRefetch: t.cancelRefetch ?? !0
            },
            i = Y8.batch(() => this.#e.findAll(e).filter(r => !r.isDisabled() && !r.isStatic()).map(r => {
              let s = r.fetch(void 0, n);
              return n.throwOnError || (s = s.catch(gne)), r.state.fetchStatus === "paused" ? Promise.resolve() : s;
            }));
          return Promise.all(i).then(gne);
        }
        fetchQuery(e) {
          const t = this.defaultQueryOptions(e);
          t.retry === void 0 && (t.retry = !1);
          const n = this.#e.build(this, t);
          return n.isStaleByTime(vst(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data);
        }
        prefetchQuery(e) {
          return this.fetchQuery(e).then(gne).catch(gne);
        }
        fetchInfiniteQuery(e) {
          return e.behavior = npr(e.pages), this.fetchQuery(e);
        }
        prefetchInfiniteQuery(e) {
          return this.fetchInfiniteQuery(e).then(gne).catch(gne);
        }
        ensureInfiniteQueryData(e) {
          return e.behavior = npr(e.pages), this.ensureQueryData(e);
        }
        resumePausedMutations() {
          return F7n.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
        }
        getQueryCache() {
          return this.#e;
        }
        getMutationCache() {
          return this.#t;
        }
        getDefaultOptions() {
          return this.#n;
        }
        setDefaultOptions(e) {
          this.#n = e;
        }
        setQueryDefaults(e, t) {
          this.#i.set(tIt(e), {
            queryKey: e,
            defaultOptions: t
          });
        }
        getQueryDefaults(e) {
          const t = [...this.#i.values()],
            n = {};
          return t.forEach(i => {
            O7n(e, i.queryKey) && Object.assign(n, i.defaultOptions);
          }), n;
        }
        setMutationDefaults(e, t) {
          this.#r.set(tIt(e), {
            mutationKey: e,
            defaultOptions: t
          });
        }
        getMutationDefaults(e) {
          const t = [...this.#r.values()],
            n = {};
          return t.forEach(i => {
            O7n(e, i.mutationKey) && Object.assign(n, i.defaultOptions);
          }), n;
        }
        defaultQueryOptions(e) {
          if (e._defaulted) return e;
          const t = {
            ...this.#n.queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
          };
          return t.queryHash || (t.queryHash = C$o(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === Jhr && (t.enabled = !1), t;
        }
        defaultMutationOptions(e) {
          return e?._defaulted ? e : {
            ...this.#n.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0
          };
        }
        clear() {
          this.#e.clear(), this.#t.clear();
        }
      };
    }
  });
function _eb(e, t) {
  return jye(t.enabled, e) !== !1 && e.state.data === void 0 && !(e.state.status === "error" && t.retryOnMount === !1);
}
function Ivp(e, t) {
  return _eb(e, t) || e.state.data !== void 0 && P$o(e, t, t.refetchOnMount);
}
function P$o(e, t, n) {
  if (jye(t.enabled, e) !== !1 && vst(t.staleTime, e) !== "static") {
    const i = typeof n == "function" ? n(e) : n;
    return i === "always" || i !== !1 && L$o(e, t);
  }
  return !1;
}
function xvp(e, t, n, i) {
  return (e !== t || jye(i.enabled, e) === !1) && (!n.suspense || e.state.status !== "error") && L$o(e, n);
}
function L$o(e, t) {
  return jye(t.enabled, e) !== !1 && e.isStaleByTime(vst(t.staleTime, e));
}
function beb(e, t) {
  return !Qhr(e.getCurrentResult(), t);
}