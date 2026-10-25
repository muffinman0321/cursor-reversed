var G9l,
  e$g = L({
    "queryObserver.js"() {
      E(), O9l(), RAt(), Gjg(), INn(), Ojg(), cDe(), G9l = class extends tZt {
        constructor(t, e) {
          super(), this.options = e, this.#e = t, this.#a = null, this.#o = F9l(), this.options.experimental_prefetchInRender || this.#o.reject(new Error("experimental_prefetchInRender feature flag is not enabled")), this.bindMethods(), this.setOptions(e);
        }
        #e;
        #t = void 0;
        #i = void 0;
        #n = void 0;
        #r;
        #s;
        #o;
        #a;
        #c;
        #l;
        #h;
        #d;
        #p;
        #g;
        #m = new Set();
        bindMethods() {
          this.refetch = this.refetch.bind(this);
        }
        onSubscribe() {
          this.listeners.size === 1 && (this.#t.addObserver(this), Zjg(this.#t, this.options) ? this.#u() : this.updateResult(), this.#_());
        }
        onUnsubscribe() {
          this.hasListeners() || this.destroy();
        }
        shouldFetchOnReconnect() {
          return H9l(this.#t, this.options, this.options.refetchOnReconnect);
        }
        shouldFetchOnWindowFocus() {
          return H9l(this.#t, this.options, this.options.refetchOnWindowFocus);
        }
        destroy() {
          this.listeners = new Set(), this.#C(), this.#k(), this.#t.removeObserver(this);
        }
        setOptions(t) {
          const e = this.options,
            n = this.#t;
          if (this.options = this.#e.defaultQueryOptions(t), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof lDe(this.options.enabled, this.#t) != "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
          this.#y(), this.#t.setOptions(this.options), e._defaulted && !_Cs(this.options, e) && this.#e.getQueryCache().notify({
            type: "observerOptionsUpdated",
            query: this.#t,
            observer: this
          });
          const i = this.hasListeners();
          i && Jjg(this.#t, n, this.options, e) && this.#u(), this.updateResult(), i && (this.#t !== n || lDe(this.options.enabled, this.#t) !== lDe(e.enabled, this.#t) || xAt(this.options.staleTime, this.#t) !== xAt(e.staleTime, this.#t)) && this.#f();
          const r = this.#v();
          i && (this.#t !== n || lDe(this.options.enabled, this.#t) !== lDe(e.enabled, this.#t) || r !== this.#g) && this.#b(r);
        }
        getOptimisticResult(t) {
          const e = this.#e.getQueryCache().build(this.#e, t),
            n = this.createResult(e, t);
          return P80(this, n) && (this.#n = n, this.#s = this.options, this.#r = this.#t.state), n;
        }
        getCurrentResult() {
          return this.#n;
        }
        trackResult(t, e) {
          return new Proxy(t, {
            get: (n, i) => (this.trackProp(i), e?.(i), Reflect.get(n, i))
          });
        }
        trackProp(t) {
          this.#m.add(t);
        }
        getCurrentQuery() {
          return this.#t;
        }
        refetch({
          ...t
        } = {}) {
          return this.fetch({
            ...t
          });
        }
        fetchOptimistic(t) {
          const e = this.#e.defaultQueryOptions(t),
            n = this.#e.getQueryCache().build(this.#e, e);
          return n.fetch().then(() => this.createResult(n, e));
        }
        fetch(t) {
          return this.#u({
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
          }).then(() => (this.updateResult(), this.#n));
        }
        #u(t) {
          this.#y();
          let e = this.#t.fetch(this.options, t);
          return t?.throwOnError || (e = e.catch(bme)), e;
        }
        #f() {
          this.#C();
          const t = xAt(this.options.staleTime, this.#t);
          if (AAt || this.#n.isStale || !P9l(t)) return;
          const n = Ejg(this.#n.dataUpdatedAt, t) + 1;
          this.#d = setTimeout(() => {
            this.#n.isStale || this.updateResult();
          }, n);
        }
        #v() {
          return (typeof this.options.refetchInterval == "function" ? this.options.refetchInterval(this.#t) : this.options.refetchInterval) ?? !1;
        }
        #b(t) {
          this.#k(), this.#g = t, !(AAt || lDe(this.options.enabled, this.#t) === !1 || !P9l(this.#g) || this.#g === 0) && (this.#p = setInterval(() => {
            (this.options.refetchIntervalInBackground || bCs.isFocused()) && this.#u();
          }, this.#g));
        }
        #_() {
          this.#f(), this.#b(this.#v());
        }
        #C() {
          this.#d && (clearTimeout(this.#d), this.#d = void 0);
        }
        #k() {
          this.#p && (clearInterval(this.#p), this.#p = void 0);
        }
        createResult(t, e) {
          const n = this.#t,
            i = this.options,
            r = this.#n,
            s = this.#r,
            o = this.#s,
            l = t !== n ? t.state : this.#i,
            {
              state: c
            } = t;
          let u = {
              ...c
            },
            d = !1,
            h;
          if (e._optimisticResults) {
            const A = this.hasListeners(),
              P = !A && Zjg(t, e),
              M = A && Jjg(t, n, e, i);
            (P || M) && (u = {
              ...u,
              ...Hjg(c.data, t.options)
            }), e._optimisticResults === "isRestoring" && (u.fetchStatus = "idle");
          }
          let {
            error: p,
            errorUpdatedAt: f,
            status: g
          } = u;
          h = u.data;
          let _ = !1;
          if (e.placeholderData !== void 0 && h === void 0 && g === "pending") {
            let A;
            r?.isPlaceholderData && e.placeholderData === o?.placeholderData ? (A = r.data, _ = !0) : A = typeof e.placeholderData == "function" ? e.placeholderData(this.#h?.state.data, this.#h) : e.placeholderData, A !== void 0 && (g = "success", h = L9l(r?.data, A, e), d = !0);
          }
          if (e.select && h !== void 0 && !_) if (r && h === s?.data && e.select === this.#c) h = this.#l;else try {
            this.#c = e.select, h = e.select(h), h = L9l(r?.data, h, e), this.#l = h, this.#a = null;
          } catch (A) {
            this.#a = A;
          }
          this.#a && (p = this.#a, h = this.#l, f = Date.now(), g = "error");
          const b = u.fetchStatus === "fetching",
            y = g === "pending",
            S = g === "error",
            k = y && b,
            w = h !== void 0,
            I = {
              status: g,
              fetchStatus: u.fetchStatus,
              isPending: y,
              isSuccess: g === "success",
              isError: S,
              isInitialLoading: k,
              isLoading: k,
              data: h,
              dataUpdatedAt: u.dataUpdatedAt,
              error: p,
              errorUpdatedAt: f,
              failureCount: u.fetchFailureCount,
              failureReason: u.fetchFailureReason,
              errorUpdateCount: u.errorUpdateCount,
              isFetched: u.dataUpdateCount > 0 || u.errorUpdateCount > 0,
              isFetchedAfterMount: u.dataUpdateCount > l.dataUpdateCount || u.errorUpdateCount > l.errorUpdateCount,
              isFetching: b,
              isRefetching: b && !y,
              isLoadingError: S && !w,
              isPaused: u.fetchStatus === "paused",
              isPlaceholderData: d,
              isRefetchError: S && w,
              isStale: W9l(t, e),
              refetch: this.refetch,
              promise: this.#o,
              isEnabled: lDe(e.enabled, t) !== !1
            };
          if (this.options.experimental_prefetchInRender) {
            const A = N => {
                I.status === "error" ? N.reject(I.error) : I.data !== void 0 && N.resolve(I.data);
              },
              P = () => {
                const N = this.#o = I.promise = F9l();
                A(N);
              },
              M = this.#o;
            switch (M.status) {
              case "pending":
                t.queryHash === n.queryHash && A(M);
                break;
              case "fulfilled":
                (I.status === "error" || I.data !== M.value) && P();
                break;
              case "rejected":
                (I.status !== "error" || I.error !== M.reason) && P();
                break;
            }
          }
          return I;
        }
        updateResult() {
          const t = this.#n,
            e = this.createResult(this.#t, this.options);
          if (this.#r = this.#t.state, this.#s = this.options, this.#r.data !== void 0 && (this.#h = this.#t), _Cs(e, t)) return;
          this.#n = e;
          const n = () => {
            if (!t) return !0;
            const {
                notifyOnChangeProps: i
              } = this.options,
              r = typeof i == "function" ? i() : i;
            if (r === "all" || !r && !this.#m.size) return !0;
            const s = new Set(r ?? this.#m);
            return this.options.throwOnError && s.add("error"), Object.keys(this.#n).some(o => {
              const a = o;
              return this.#n[a] !== t[a] && s.has(a);
            });
          };
          this.#E({
            listeners: n()
          });
        }
        #y() {
          const t = this.#e.getQueryCache().build(this.#e, this.options);
          if (t === this.#t) return;
          const e = this.#t;
          this.#t = t, this.#i = t.state, this.hasListeners() && (e?.removeObserver(this), t.addObserver(this));
        }
        onQueryUpdate() {
          this.updateResult(), this.hasListeners() && this.#_();
        }
        #E(t) {
          H$.batch(() => {
            t.listeners && this.listeners.forEach(e => {
              e(this.#n);
            }), this.#e.getQueryCache().notify({
              query: this.#t,
              type: "observerResultsUpdated"
            });
          });
        }
      };
    }
  }),
  t$g,
  M80 = L({
    "infiniteQueryObserver.js"() {
      E(), e$g(), Qjg(), t$g = class extends G9l {
        constructor(t, e) {
          super(t, e);
        }
        bindMethods() {
          super.bindMethods(), this.fetchNextPage = this.fetchNextPage.bind(this), this.fetchPreviousPage = this.fetchPreviousPage.bind(this);
        }
        setOptions(t) {
          super.setOptions({
            ...t,
            behavior: SCs()
          });
        }
        getOptimisticResult(t) {
          return t.behavior = SCs(), super.getOptimisticResult(t);
        }
        fetchNextPage(t) {
          return this.fetch({
            ...t,
            meta: {
              fetchMore: {
                direction: "forward"
              }
            }
          });
        }
        fetchPreviousPage(t) {
          return this.fetch({
            ...t,
            meta: {
              fetchMore: {
                direction: "backward"
              }
            }
          });
        }
        createResult(t, e) {
          const {
              state: n
            } = t,
            i = super.createResult(t, e),
            {
              isFetching: r,
              isRefetching: s,
              isError: o,
              isRefetchError: a
            } = i,
            l = n.fetchMeta?.fetchMore?.direction,
            c = o && l === "forward",
            u = r && l === "forward",
            d = o && l === "backward",
            h = r && l === "backward";
          return {
            ...i,
            fetchNextPage: this.fetchNextPage,
            fetchPreviousPage: this.fetchPreviousPage,
            hasNextPage: I80(e, n.data),
            hasPreviousPage: x80(e, n.data),
            isFetchNextPageError: c,
            isFetchingNextPage: u,
            isFetchPreviousPageError: d,
            isFetchingPreviousPage: h,
            isRefetchError: a && !c && !d,
            isRefetching: s && !u && !h
          };
        }
      };
    }
  }),
  n$g,
  D80 = L({
    "mutationObserver.js"() {
      E(), Kjg(), RAt(), INn(), cDe(), n$g = class extends tZt {
        #e;
        #t = void 0;
        #i;
        #n;
        constructor(t, e) {
          super(), this.#e = t, this.setOptions(e), this.bindMethods(), this.#r();
        }
        bindMethods() {
          this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
        }
        setOptions(t) {
          const e = this.options;
          this.options = this.#e.defaultMutationOptions(t), _Cs(this.options, e) || this.#e.getMutationCache().notify({
            type: "observerOptionsUpdated",
            mutation: this.#i,
            observer: this
          }), e?.mutationKey && this.options.mutationKey && nZt(e.mutationKey) !== nZt(this.options.mutationKey) ? this.reset() : this.#i?.state.status === "pending" && this.#i.setOptions(this.options);
        }
        onUnsubscribe() {
          this.hasListeners() || this.#i?.removeObserver(this);
        }
        onMutationUpdate(t) {
          this.#r(), this.#s(t);
        }
        getCurrentResult() {
          return this.#t;
        }
        reset() {
          this.#i?.removeObserver(this), this.#i = void 0, this.#r(), this.#s();
        }
        mutate(t, e) {
          return this.#n = e, this.#i?.removeObserver(this), this.#i = this.#e.getMutationCache().build(this.#e, this.options), this.#i.addObserver(this), this.#i.execute(t);
        }
        #r() {
          const t = this.#i?.state ?? zjg();
          this.#t = {
            ...t,
            isPending: t.status === "pending",
            isSuccess: t.status === "success",
            isError: t.status === "error",
            isIdle: t.status === "idle",
            mutate: this.mutate,
            reset: this.reset
          };
        }
        #s(t) {
          H$.batch(() => {
            if (this.#n && this.hasListeners()) {
              const e = this.#t.variables,
                n = this.#t.context;
              t?.type === "success" ? (this.#n.onSuccess?.(t.data, e, n), this.#n.onSettled?.(t.data, null, e, n)) : t?.type === "error" && (this.#n.onError?.(t.error, e, n), this.#n.onSettled?.(void 0, t.error, e, n));
            }
            this.listeners.forEach(e => {
              e(this.#t);
            });
          });
        }
      };
    }
  }),
  N80,
  L80,
  O80,
  F80 = L({
    "types.js"() {
      E(), N80 = Symbol("dataTagSymbol"), L80 = Symbol("dataTagErrorSymbol"), O80 = Symbol("unsetMarker");
    }
  }),
  i$g = L({
    "index.js"() {
      E(), A80(), e$g(), M80(), D80(), RAt(), cDe(), F80();
    }
  });
import * as vU from "./react-runtime/react/esm-index-production.js";
function o0(t) {
  const e = vU.useContext(q9l);
  if (t) return t;
  if (!e) throw new Error("No QueryClient set, use QueryClientProvider to set one");
  return e;
}
function kCs({
  client: t,
  children: e
}) {
  return vU.useEffect(() => (t.mount(), () => {
    t.unmount();
  }), [t]), vU.createElement(q9l.Provider, {
    value: t
  }, e);
}
function B80() {
  let t = !1;
  return {
    clearReset: () => {
      t = !1;
    },
    reset: () => {
      t = !0;
    },
    isReset: () => t
  };
}
function U80() {
  return vU.useContext(a$g);
}
function j80() {
  return vU.useContext(z9l);
}
function $80(t, e) {
  (t.suspense || t.throwOnError || t.experimental_prefetchInRender) && (e.isReset() || (t.retryOnMount = !1));
}
function H80(t) {
  vU.useEffect(() => {
    t.clearReset();
  }, [t]);
}
function W80({
  result: t,
  errorResetBoundary: e,
  throwOnError: n,
  query: i,
  suspense: r
}) {
  return t.isError && !e.isReset() && !t.isFetching && i && (r && t.data === void 0 || Mjg(n, [t.error, i]));
}
function G80(t) {
  if (!t.suspense) return;
  const e = i => i === "static" ? i : Math.max(i ?? 1e3, 1e3),
    n = t.staleTime;
  t.staleTime = typeof n == "function" ? (...i) => e(n(...i)) : e(n), typeof t.gcTime == "number" && (t.gcTime = Math.max(t.gcTime, 1e3));
}
function q80(t, e) {
  return t?.suspense && e.isPending;
}
function r$g(t, e, n) {
  return e.fetchOptimistic(t).catch(() => {
    n.clearReset();
  });
}
function z80(t, e) {
  return t.isLoading && t.isFetching && !e;
}
function s$g(t, e, n) {
  if (typeof t != "object" || Array.isArray(t)) throw new Error('Bad argument type. Starting with v5, only the "Object" form is allowed when calling query related functions. Please use the error stack to find the culprit call. More info here: https://tanstack.com/query/latest/docs/react/guides/migrating-to-v5#supports-a-single-signature-one-object');
  const i = j80(),
    r = U80(),
    s = o0(n),
    o = s.defaultQueryOptions(t);
  s.getDefaultOptions().queries?._experimental_beforeQuery?.(o), o.queryFn || console.error(`[${o.queryHash}]: No queryFn was passed as an option, and no default queryFn was found. The queryFn parameter is only optional when using a default queryFn. More info here: https://tanstack.com/query/latest/docs/framework/react/guides/default-query-function`), o._optimisticResults = i ? "isRestoring" : "optimistic", G80(o), $80(o, r), H80(r);
  const a = !s.getQueryCache().get(o.queryHash),
    [l] = vU.useState(() => new e(s, o)),
    c = l.getOptimisticResult(o),
    u = !i && t.subscribed !== !1;
  if (vU.useSyncExternalStore(vU.useCallback(d => {
    const h = u ? l.subscribe(H$.batchCalls(d)) : bme;
    return l.updateResult(), h;
  }, [l, u]), () => l.getCurrentResult(), () => l.getCurrentResult()), vU.useEffect(() => {
    l.setOptions(o);
  }, [o, l]), q80(o, c)) throw r$g(o, l, r);
  if (W80({
    result: c,
    errorResetBoundary: r,
    throwOnError: o.throwOnError,
    query: s.getQueryCache().get(o.queryHash),
    suspense: o.suspense
  })) throw c.error;
  return s.getDefaultOptions().queries?._experimental_afterQuery?.(o, c), o.experimental_prefetchInRender && !AAt && z80(c, i) && (a ? r$g(o, l, r) : s.getQueryCache().get(o.queryHash)?.promise)?.catch(bme).finally(() => {
    l.updateResult();
  }), o.notifyOnChangeProps ? c : l.trackResult(c);
}
function em(t, e) {
  return s$g(t, G9l, e);
}
function wCs(t, e) {
  return s$g(t, t$g, e);
}
function _T(t, e) {
  const n = o0(e),
    i = n.defaultMutationOptions(t),
    [r] = vU.useState(() => new n$g(n, i));
  vU.useEffect(() => {
    r.setOptions(n.defaultMutationOptions(t));
  }, [r, t, n]);
  const s = vU.useSyncExternalStore(vU.useCallback(a => r.subscribe(H$.batchCalls(a)), [r]), () => r.getCurrentResult(), () => r.getCurrentResult()),
    o = vU.useCallback((a, l) => {
      r.mutate(a, l).catch(bme);
    }, [r]);
  if (s.error && Mjg(r.options.throwOnError, [s.error])) throw s.error;
  return {
    ...s,
    mutate: o,
    mutateAsync: s.mutate
  };
}
function o$g(t, e) {
  return t.findAll(e.filters).map(n => e.select ? e.select(n) : n.state);
}
function V80(t = {}, e) {
  const n = o0(e).getMutationCache(),
    i = vU.useRef(t),
    r = vU.useRef(null);
  return r.current || (r.current = o$g(n, t)), vU.useEffect(() => {
    i.current = t;
  }), vU.useSyncExternalStore(vU.useCallback(s => n.subscribe(() => {
    const o = D9l(r.current, o$g(n, i.current));
    r.current !== o && (r.current = o, H$.schedule(s));
  }), [n]), () => r.current, () => r.current);
}
var q9l,
  a$g,
  z9l,
  K80,
  xh = L({
    "index.js"() {
      E(), i$g(), i$g(), q9l = vU.createContext(void 0), a$g = vU.createContext(B80()), z9l = vU.createContext(!1), K80 = z9l.Provider;
    }
  });
function Y80() {
  G1.clear();
}
var l$g,
  G1,
  c$g = L({
    "pr-query-client.js"() {
      "use strict";

      E(), xh(), l$g = 3e4, G1 = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !1,
            retry: !1,
            staleTime: 0
          }
        }
      });
    }
  });
function u$g(t) {
  return ap(t);
}
function d$g(t) {
  return [...new Set(t.map(e => e.replace(/^\/+/, "").trim()).filter(Boolean))].sort();
}
function X80(t) {
  const [e, n, i, ...r] = t;
  return e === Bk.all[0] && i === "stack" && r.length === 0 && typeof n == "string" && n !== "" ? n : void 0;
}
function Q80(t) {
  return [...new Set(t.map(u$g).filter(e => e !== ""))].sort();
}
function Z80(t) {
  return d$g(t);
}
var Bk,
  h$g = L({
    "pr-query-keys.js"() {
      "use strict";

      E(), nS(), Bk = {
        all: ["pr"],
        byUrl: t => [...Bk.all, u$g(t)],
        metadata: t => [...Bk.byUrl(t), "metadata"],
        stack: t => [...Bk.byUrl(t), "stack"],
        checks: t => [...Bk.byUrl(t), "checks"],
        commits: t => [...Bk.byUrl(t), "commits"],
        timeline: t => [...Bk.byUrl(t), "timeline"],
        discussions: t => [...Bk.byUrl(t), "discussions"],
        fileContext: ({
          prUrl: t,
          baseSha: e,
          headSha: n,
          originalPath: i,
          modifiedPath: r,
          maxBytes: s
        }) => [...Bk.byUrl(t), "fileContext", e, n, i, r, s],
        codeowners: (t, e) => [...Bk.byUrl(t), "codeowners", d$g(e)],
        ghCliAvailability: () => [...Bk.all, "ghCliAvailability"],
        trayStacks: t => [...Bk.all, "trayStacks", Q80(t)]
      };
    }
  });
function J80(t, e) {
  return JSON.stringify(t) === JSON.stringify(e);
}
function CCs(t) {
  return (e, n) => {
    if (!(e === void 0 || n === void 0 || !J80(n.queryKey, t))) return e;
  };
}
var p$g = L({
  "pr-query-placeholder.js"() {
    "use strict";

    E();
  }
});
import { c as eU0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function oOi(t) {
  const e = eU0(20),
    {
      prUrl: n,
      enabled: i
    } = t,
    r = Qe(_Me);
  let s, o, a, l, c, u, d, h;
  if (e[0] !== i || e[1] !== r || e[2] !== n) {
    s = n?.trim(), o = i && !!s;
    const y = s ? Bk.metadata(s) : Bk.metadata("");
    h = em, a = y, l = async () => (await r.getPullRequestLifecycle(s ?? "")) ?? null, c = o, u = l$g, d = CCs(y), e[0] = i, e[1] = r, e[2] = n, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h;
  } else s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], d = e[9], h = e[10];
  let p;
  e[11] !== a || e[12] !== l || e[13] !== c || e[14] !== u || e[15] !== d ? (p = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: u,
    placeholderData: d
  }, e[11] = a, e[12] = l, e[13] = c, e[14] = u, e[15] = d, e[16] = p) : p = e[16];
  const f = h(p, G1),
    g = s ? f.data ?? void 0 : void 0,
    _ = o && f.isPending && f.errorUpdateCount === 0;
  let b;
  return e[17] !== g || e[18] !== _ ? (b = {
    state: g,
    isLoading: _
  }, e[17] = g, e[18] = _, e[19] = b) : b = e[19], b;
}
var m$g = L({
  "use-pull-request-metadata.react.js"() {
    "use strict";

    E(), xh(), Q4e(), c$g(), h$g(), p$g(), Nc();
  }
});
import { useCallback as V9l, useContext as tU0, useState as nU0, useSyncExternalStore as iU0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as W$, jsxs as iZt, Fragment as rU0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TCs(t, {
  poll: e = !0
} = {}) {
  const n = jh(xle),
    i = tU0(iOi) && e,
    r = ap(t),
    s = V9l(a => {
      if (!n) return () => {};
      const l = i ? n.subscribe(t) : void 0,
        c = n.onDidChangeLifecycle(u => {
          u === r && a();
        });
      return () => {
        c.dispose(), l?.dispose();
      };
    }, [i, r, t, n]),
    o = V9l(() => n?.getLifecycle(t) ?? vkl, [t, n]);
  return iU0(s, o, o);
}
function K9l({
  prLink: t
}) {
  const e = TCs(t.canonicalUrl),
    n = eZt(e);
  return n ? W$(nOi, {
    iconConfig: n,
    iconStyle: zW,
    slotStyle: wfi
  }) : W$(Zgf, {
    provider: t.provider
  });
}
function sU0(t, e) {
  return t.provider === "github" ? `https://github.com/${encodeURIComponent(e)}.png?size=40` : void 0;
}
function oU0({
  avatarUrl: t,
  login: e
}) {
  return W$(Cs, {
    content: W$(to, {
      title: e
    }),
    placement: "top",
    children: W$("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-1i4c3av glass-1k57tk5 glass-4xl6zf glass-aatb59 glass-1uczgqu glass-1725o6r glass-1y3gkto",
      "aria-label": e,
      role: "img",
      children: W$(rG, {
        alt: "",
        fallback: e.slice(0, 1).toUpperCase(),
        size: "xs",
        src: t
      })
    })
  });
}
function f$g({
  fallbackTitle: t,
  lifecycle: e,
  metadata: n,
  nowMs: i,
  prLink: r
}) {
  const s = e.kind === "known" || e.kind === "stale" ? e.title?.trim() : void 0,
    o = n?.title?.trim() || s || t?.trim();
  if (!o) return null;
  const a = eZt(e),
    l = sme(e),
    c = n?.authorLogin?.trim(),
    u = c ? sU0(r, c) : void 0,
    d = n?.createdAt ? Date.parse(n.createdAt) : Number.NaN,
    h = Number.isFinite(d) ? `Opened ${bds(d, i)} ago` : void 0;
  return iZt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1jkqq1h",
    children: [iZt("span", {
      className: "glass-t0psk2 glass-euugli glass-j0a0fe glass-spwq11",
      children: [W$(Jt, {
        color: "primary",
        size: "sm",
        weight: "medium",
        children: o
      }), " ", W$("span", {
        className: "glass-t0psk2 glass-uxw1ft",
        children: iZt(Jt, {
          color: "secondary",
          size: "sm",
          children: ["#", r.prNumber]
        })
      }), a && l ? iZt(rU0, {
        children: [" ", W$("span", {
          className: "glass-t0psk2 glass-uxw1ft glass-xymvpz",
          children: W$(DD, {
            color: bjg(l),
            "data-pr-status": l,
            leadingContent: W$(nOi, {
              iconConfig: a,
              iconStyle: zW,
              slotStyle: wfi
            }),
            size: "sm",
            style: v$g,
            variant: "filled",
            children: g$g[l]
          })
        })]
      }) : null]
    }), h && c ? iZt("div", {
      className: "glass-78zum5 glass-ozqiw3 glass-6s0dn4 glass-11twubx glass-euugli",
      children: [iZt("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-11twubx glass-uxw1ft",
        children: [iZt(Jt, {
          color: "secondary",
          size: "sm",
          children: [h, " by"]
        }), W$(oU0, {
          avatarUrl: u,
          login: c
        }), W$(Jt, {
          color: "secondary",
          size: "sm",
          children: "on"
        })]
      }), W$(Jt, {
        color: "secondary",
        rootStyle: _$g.repository,
        size: "sm",
        truncate: !0,
        children: r.repo
      })]
    }) : null]
  });
}
function aU0(t) {
  return W$(Evs, {
    children: W$(lU0, {
      ...t
    })
  });
}
function lU0({
  prLink: t,
  prUrl: e,
  title: n
}) {
  const i = TCs(e, {
      poll: !1
    }),
    r = oOi({
      prUrl: e,
      enabled: !1
    }),
    s = cN();
  return W$(f$g, {
    fallbackTitle: n,
    lifecycle: i,
    metadata: r.state,
    nowMs: s,
    prLink: t
  });
}
function cU0({
  lifecycle: t,
  metadata: e,
  prLink: n
}) {
  const i = cN();
  return W$(f$g, {
    lifecycle: t,
    metadata: e,
    nowMs: i,
    prLink: n
  });
}
function uU0({
  children: t,
  prLink: e
}) {
  const [n, i] = nU0(!1),
    r = TCs(e.canonicalUrl),
    s = oOi({
      prUrl: e.canonicalUrl,
      enabled: !1
    }),
    o = r.kind === "known" || r.kind === "stale" ? r.title?.trim() : void 0,
    a = s.state?.title?.trim() || o,
    l = V9l((c, u) => {
      i(c), c && !a && u.cancel();
    }, [a]);
  return W$(vB, {
    content: a ? W$(Evs, {
      children: W$(cU0, {
        lifecycle: r,
        metadata: s.state,
        prLink: e
      })
    }) : null,
    onOpenChange: l,
    open: n && !!a,
    placement: "bottom-start",
    children: t
  });
}
function dU0({
  children: t,
  prLink: e
}) {
  return W3n() === void 0 ? t : W$(uU0, {
    prLink: e,
    children: t
  });
}
var g$g,
  v$g,
  _$g,
  ECs = L({
    "pull-request-link-hover-card.react.js"() {
      "use strict";

      E(), lp(), Rt(), ENn(), MP(), R9l(), m$g(), Nc(), nBe(), vCs(), nS(), dTe(), i7(), i1(), g$g = {
        open: "Open",
        draft: "Draft",
        merged: "Merged",
        closed: "Closed"
      }, v$g = {
        height: 16,
        paddingRight: 3,
        paddingLeft: 3,
        borderRadius: "var(--cursor-radius-sm)",
        lineHeight: "16px"
      }, _$g = {
        repository: {
          k7Eaqz: "glass-euugli",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-dl72j9",
          $$css: !0
        }
      };
    }
  });
function Y9l(t) {
  return M0e(t) || Kmh(t);
}
function hU0(t) {
  if (t.startsWith("//")) return !1;
  const e = rne(t);
  if (aMr(e)) return Y9l(e);
  try {
    const n = st.parse(t, !0);
    return n.scheme && n.scheme !== Mt.file && n.scheme !== Mt.vscodeRemote ? !1 : Y9l(n.scheme ? n.fsPath : t);
  } catch {
    return Y9l(t);
  }
}
var pU0 = L({
  "managedCanvasLink.js"() {
    "use strict";

    E(), Yi(), Sn(), ID();
  }
});
import { createContext as mU0, useContext as fU0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as b$g } from "./react-runtime/react/esm-jsx-runtime-production.js";
function y$g() {
  return b$g($t, {
    "aria-hidden": !0,
    name: "list-checks",
    style: zW
  });
}
function gU0(t) {
  return fU0(ICs)(t);
}
var ICs,
  xCs = L({
    "projectTaskLinkIcon.react.js"() {
      "use strict";

      E(), Rt(), ICs = mU0(() => b$g(y$g, {}));
    }
  });
import { c as S$g } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as k$g } from "./react-runtime/react/esm-index-production.js";
function zu(t) {
  const e = S$g(4);
  let n;
  e[0] !== t ? (n = o => {
    const a = t.onChange(() => {
      o();
    });
    return () => a.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t.value ? (r = () => t.value, e[2] = t.value, e[3] = r) : r = e[3];
  const s = r;
  return k$g(i, s, s);
}
function Gm(t) {
  const e = S$g(4);
  let n;
  e[0] !== t ? (n = o => {
    const a = t?.onChange(o);
    return () => a?.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t?.value ? (r = () => t?.value, e[2] = t?.value, e[3] = r) : r = e[3];
  const s = r;
  return k$g(i, s, s);
}
var aut = L({
  "use-reactive.react.js"() {
    "use strict";

    E();
  }
});
import { useMemo as w$g, useRef as C$g } from "./react-runtime/react/esm-index-production.js";
function uDe(t) {
  const e = w$g(() => t.join("\0"), [t]),
    n = C$g(e),
    i = C$g(t);
  return w$g(() => (n.current !== e && (n.current = e, i.current = t), i.current), [e, t]);
}
var T$g = L({
  "use-stable-array.react.js"() {
    "use strict";

    E();
  }
});
import { c as vU0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as rZt, useLayoutEffect as E$g, useRef as ANn, useState as _U0 } from "./react-runtime/react/esm-index-production.js";
function X9l(t, e) {
  return {
    repository: t,
    revision: t.getCloudSubagentHeaderIdentityRevision(e)
  };
}
function I$g(t) {
  return {
    environment: t.environment.value,
    lastUpdatedAt: t.lastUpdatedAt.value,
    name: t.name.value,
    status: t.status.value,
    subtitle: t.subtitle.value,
    hasPendingInteraction: t.hasPendingInteraction?.value === !0,
    pinnedWorkerOffline: t.pinnedWorkerOffline?.value === !0
  };
}
function Q9l(t, e, n) {
  const i = I$g(n);
  return {
    fieldsById: new Map(t.fieldsById).set(e, i),
    headersById: new Map(t.headersById).set(e, n),
    loadRevision: t.loadRevision + 1,
    statusById: new Map(t.statusById).set(e, i.status)
  };
}
function bU0(t, e) {
  if (!t.fieldsById.has(e) && !t.headersById.has(e) && !t.statusById.has(e)) return t;
  const n = new Map(t.fieldsById);
  n.delete(e);
  const i = new Map(t.headersById);
  i.delete(e);
  const r = new Map(t.statusById);
  return r.delete(e), {
    fieldsById: n,
    headersById: i,
    loadRevision: t.loadRevision + 1,
    statusById: r
  };
}
function yU0(t, e) {
  return t.environment === e.environment && t.lastUpdatedAt === e.lastUpdatedAt && t.name === e.name && t.status === e.status && t.subtitle === e.subtitle && t.hasPendingInteraction === e.hasPendingInteraction && t.pinnedWorkerOffline === e.pinnedWorkerOffline;
}