var N$o,
  Avp = W({
    "queryObserver.js"() {
      I(), I$o(), bst(), bvp(), DZt(), dvp(), Vye(), N$o = class extends eIt {
        constructor(e, t) {
          super(), this.options = t, this.#e = e, this.#s = null, this.#a = x$o(), this.options.experimental_prefetchInRender || this.#a.reject(new Error("experimental_prefetchInRender feature flag is not enabled")), this.bindMethods(), this.setOptions(t);
        }
        #e;
        #t = void 0;
        #n = void 0;
        #i = void 0;
        #r;
        #o;
        #a;
        #s;
        #g;
        #h;
        #p;
        #l;
        #u;
        #c;
        #m = new Set();
        bindMethods() {
          this.refetch = this.refetch.bind(this);
        }
        onSubscribe() {
          this.listeners.size === 1 && (this.#t.addObserver(this), Ivp(this.#t, this.options) ? this.#d() : this.updateResult(), this.#b());
        }
        onUnsubscribe() {
          this.hasListeners() || this.destroy();
        }
        shouldFetchOnReconnect() {
          return P$o(this.#t, this.options, this.options.refetchOnReconnect);
        }
        shouldFetchOnWindowFocus() {
          return P$o(this.#t, this.options, this.options.refetchOnWindowFocus);
        }
        destroy() {
          this.listeners = new Set(), this.#y(), this.#S(), this.#t.removeObserver(this);
        }
        setOptions(e) {
          const t = this.options,
            n = this.#t;
          if (this.options = this.#e.defaultQueryOptions(e), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof jye(this.options.enabled, this.#t) != "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
          this.#k(), this.#t.setOptions(this.options), t._defaulted && !Qhr(this.options, t) && this.#e.getQueryCache().notify({
            type: "observerOptionsUpdated",
            query: this.#t,
            observer: this
          });
          const i = this.hasListeners();
          i && xvp(this.#t, n, this.options, t) && this.#d(), this.updateResult(), i && (this.#t !== n || jye(this.options.enabled, this.#t) !== jye(t.enabled, this.#t) || vst(this.options.staleTime, this.#t) !== vst(t.staleTime, this.#t)) && this.#f();
          const r = this.#v();
          i && (this.#t !== n || jye(this.options.enabled, this.#t) !== jye(t.enabled, this.#t) || r !== this.#c) && this.#_(r);
        }
        getOptimisticResult(e) {
          const t = this.#e.getQueryCache().build(this.#e, e),
            n = this.createResult(t, e);
          return beb(this, n) && (this.#i = n, this.#o = this.options, this.#r = this.#t.state), n;
        }
        getCurrentResult() {
          return this.#i;
        }
        trackResult(e, t) {
          return new Proxy(e, {
            get: (n, i) => (this.trackProp(i), t?.(i), Reflect.get(n, i))
          });
        }
        trackProp(e) {
          this.#m.add(e);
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
            n = this.#e.getQueryCache().build(this.#e, t);
          return n.fetch().then(() => this.createResult(n, t));
        }
        fetch(e) {
          return this.#d({
            ...e,
            cancelRefetch: e.cancelRefetch ?? !0
          }).then(() => (this.updateResult(), this.#i));
        }
        #d(e) {
          this.#k();
          let t = this.#t.fetch(this.options, e);
          return e?.throwOnError || (t = t.catch(gne)), t;
        }
        #f() {
          this.#y();
          const e = vst(this.options.staleTime, this.#t);
          if (_st || this.#i.isStale || !w$o(e)) return;
          const n = evp(this.#i.dataUpdatedAt, e) + 1;
          this.#l = setTimeout(() => {
            this.#i.isStale || this.updateResult();
          }, n);
        }
        #v() {
          return (typeof this.options.refetchInterval == "function" ? this.options.refetchInterval(this.#t) : this.options.refetchInterval) ?? !1;
        }
        #_(e) {
          this.#S(), this.#c = e, !(_st || jye(this.options.enabled, this.#t) === !1 || !w$o(this.#c) || this.#c === 0) && (this.#u = setInterval(() => {
            (this.options.refetchIntervalInBackground || epr.isFocused()) && this.#d();
          }, this.#c));
        }
        #b() {
          this.#f(), this.#_(this.#v());
        }
        #y() {
          this.#l && (clearTimeout(this.#l), this.#l = void 0);
        }
        #S() {
          this.#u && (clearInterval(this.#u), this.#u = void 0);
        }
        createResult(e, t) {
          const n = this.#t,
            i = this.options,
            r = this.#i,
            s = this.#r,
            o = this.#o,
            c = e !== n ? e.state : this.#n,
            {
              state: l
            } = e;
          let u = {
              ...l
            },
            h = !1,
            p;
          if (t._optimisticResults) {
            const L = this.hasListeners(),
              O = !L && Ivp(e, t),
              F = L && xvp(e, n, t, i);
            (O || F) && (u = {
              ...u,
              ...vvp(l.data, e.options)
            }), t._optimisticResults === "isRestoring" && (u.fetchStatus = "idle");
          }
          let {
            error: g,
            errorUpdatedAt: f,
            status: v
          } = u;
          p = u.data;
          let b = !1;
          if (t.placeholderData !== void 0 && p === void 0 && v === "pending") {
            let L;
            r?.isPlaceholderData && t.placeholderData === o?.placeholderData ? (L = r.data, b = !0) : L = typeof t.placeholderData == "function" ? t.placeholderData(this.#p?.state.data, this.#p) : t.placeholderData, L !== void 0 && (v = "success", p = E$o(r?.data, L, t), h = !0);
          }
          if (t.select && p !== void 0 && !b) if (r && p === s?.data && t.select === this.#g) p = this.#h;else try {
            this.#g = t.select, p = t.select(p), p = E$o(r?.data, p, t), this.#h = p, this.#s = null;
          } catch (L) {
            this.#s = L;
          }
          this.#s && (g = this.#s, p = this.#h, f = Date.now(), v = "error");
          const y = u.fetchStatus === "fetching",
            w = v === "pending",
            E = v === "error",
            x = w && y,
            A = p !== void 0,
            D = {
              status: v,
              fetchStatus: u.fetchStatus,
              isPending: w,
              isSuccess: v === "success",
              isError: E,
              isInitialLoading: x,
              isLoading: x,
              data: p,
              dataUpdatedAt: u.dataUpdatedAt,
              error: g,
              errorUpdatedAt: f,
              failureCount: u.fetchFailureCount,
              failureReason: u.fetchFailureReason,
              errorUpdateCount: u.errorUpdateCount,
              isFetched: u.dataUpdateCount > 0 || u.errorUpdateCount > 0,
              isFetchedAfterMount: u.dataUpdateCount > c.dataUpdateCount || u.errorUpdateCount > c.errorUpdateCount,
              isFetching: y,
              isRefetching: y && !w,
              isLoadingError: E && !A,
              isPaused: u.fetchStatus === "paused",
              isPlaceholderData: h,
              isRefetchError: E && A,
              isStale: L$o(e, t),
              refetch: this.refetch,
              promise: this.#a,
              isEnabled: jye(t.enabled, e) !== !1
            };
          if (this.options.experimental_prefetchInRender) {
            const L = H => {
                D.status === "error" ? H.reject(D.error) : D.data !== void 0 && H.resolve(D.data);
              },
              O = () => {
                const H = this.#a = D.promise = x$o();
                L(H);
              },
              F = this.#a;
            switch (F.status) {
              case "pending":
                e.queryHash === n.queryHash && L(F);
                break;
              case "fulfilled":
                (D.status === "error" || D.data !== F.value) && O();
                break;
              case "rejected":
                (D.status !== "error" || D.error !== F.reason) && O();
                break;
            }
          }
          return D;
        }
        updateResult() {
          const e = this.#i,
            t = this.createResult(this.#t, this.options);
          if (this.#r = this.#t.state, this.#o = this.options, this.#r.data !== void 0 && (this.#p = this.#t), Qhr(t, e)) return;
          this.#i = t;
          const n = () => {
            if (!e) return !0;
            const {
                notifyOnChangeProps: i
              } = this.options,
              r = typeof i == "function" ? i() : i;
            if (r === "all" || !r && !this.#m.size) return !0;
            const s = new Set(r ?? this.#m);
            return this.options.throwOnError && s.add("error"), Object.keys(this.#i).some(o => {
              const a = o;
              return this.#i[a] !== e[a] && s.has(a);
            });
          };
          this.#w({
            listeners: n()
          });
        }
        #k() {
          const e = this.#e.getQueryCache().build(this.#e, this.options);
          if (e === this.#t) return;
          const t = this.#t;
          this.#t = e, this.#n = e.state, this.hasListeners() && (t?.removeObserver(this), e.addObserver(this));
        }
        onQueryUpdate() {
          this.updateResult(), this.hasListeners() && this.#b();
        }
        #w(e) {
          Y8.batch(() => {
            e.listeners && this.listeners.forEach(t => {
              t(this.#i);
            }), this.#e.getQueryCache().notify({
              query: this.#t,
              type: "observerResultsUpdated"
            });
          });
        }
      };
    }
  }),
  Rvp,
  yeb = W({
    "infiniteQueryObserver.js"() {
      I(), Avp(), Evp(), Rvp = class extends N$o {
        constructor(e, t) {
          super(e, t);
        }
        bindMethods() {
          super.bindMethods(), this.fetchNextPage = this.fetchNextPage.bind(this), this.fetchPreviousPage = this.fetchPreviousPage.bind(this);
        }
        setOptions(e) {
          super.setOptions({
            ...e,
            behavior: npr()
          });
        }
        getOptimisticResult(e) {
          return e.behavior = npr(), super.getOptimisticResult(e);
        }
        fetchNextPage(e) {
          return this.fetch({
            ...e,
            meta: {
              fetchMore: {
                direction: "forward"
              }
            }
          });
        }
        fetchPreviousPage(e) {
          return this.fetch({
            ...e,
            meta: {
              fetchMore: {
                direction: "backward"
              }
            }
          });
        }
        createResult(e, t) {
          const {
              state: n
            } = e,
            i = super.createResult(e, t),
            {
              isFetching: r,
              isRefetching: s,
              isError: o,
              isRefetchError: a
            } = i,
            c = n.fetchMeta?.fetchMore?.direction,
            l = o && c === "forward",
            u = r && c === "forward",
            h = o && c === "backward",
            p = r && c === "backward";
          return {
            ...i,
            fetchNextPage: this.fetchNextPage,
            fetchPreviousPage: this.fetchPreviousPage,
            hasNextPage: geb(t, n.data),
            hasPreviousPage: feb(t, n.data),
            isFetchNextPageError: l,
            isFetchingNextPage: u,
            isFetchPreviousPageError: h,
            isFetchingPreviousPage: p,
            isRefetchError: a && !l && !h,
            isRefetching: s && !u && !p
          };
        }
      };
    }
  }),
  Mvp,
  Seb = W({
    "mutationObserver.js"() {
      I(), wvp(), bst(), DZt(), Vye(), Mvp = class extends eIt {
        #e;
        #t = void 0;
        #n;
        #i;
        constructor(e, t) {
          super(), this.#e = e, this.setOptions(t), this.bindMethods(), this.#r();
        }
        bindMethods() {
          this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
        }
        setOptions(e) {
          const t = this.options;
          this.options = this.#e.defaultMutationOptions(e), Qhr(this.options, t) || this.#e.getMutationCache().notify({
            type: "observerOptionsUpdated",
            mutation: this.#n,
            observer: this
          }), t?.mutationKey && this.options.mutationKey && tIt(t.mutationKey) !== tIt(this.options.mutationKey) ? this.reset() : this.#n?.state.status === "pending" && this.#n.setOptions(this.options);
        }
        onUnsubscribe() {
          this.hasListeners() || this.#n?.removeObserver(this);
        }
        onMutationUpdate(e) {
          this.#r(), this.#o(e);
        }
        getCurrentResult() {
          return this.#t;
        }
        reset() {
          this.#n?.removeObserver(this), this.#n = void 0, this.#r(), this.#o();
        }
        mutate(e, t) {
          return this.#i = t, this.#n?.removeObserver(this), this.#n = this.#e.getMutationCache().build(this.#e, this.options), this.#n.addObserver(this), this.#n.execute(e);
        }
        #r() {
          const e = this.#n?.state ?? Svp();
          this.#t = {
            ...e,
            isPending: e.status === "pending",
            isSuccess: e.status === "success",
            isError: e.status === "error",
            isIdle: e.status === "idle",
            mutate: this.mutate,
            reset: this.reset
          };
        }
        #o(e) {
          Y8.batch(() => {
            if (this.#i && this.hasListeners()) {
              const t = this.#t.variables,
                n = this.#t.context;
              e?.type === "success" ? (this.#i.onSuccess?.(e.data, t, n), this.#i.onSettled?.(e.data, null, t, n)) : e?.type === "error" && (this.#i.onError?.(e.error, t, n), this.#i.onSettled?.(void 0, e.error, t, n));
            }
            this.listeners.forEach(t => {
              t(this.#t);
            });
          });
        }
      };
    }
  }),
  keb,
  web,
  Ceb,
  Teb = W({
    "types.js"() {
      I(), keb = Symbol("dataTagSymbol"), web = Symbol("dataTagErrorSymbol"), Ceb = Symbol("unsetMarker");
    }
  }),
  Dvp = W({
    "index.js"() {
      I(), veb(), Avp(), yeb(), Seb(), bst(), Vye(), Teb();
    }
  });
import * as pj from "./react-runtime/react/esm-index-production.js";
function dE(e) {
  const t = pj.useContext(B$o);
  if (e) return e;
  if (!t) throw new Error("No QueryClient set, use QueryClientProvider to set one");
  return t;
}
function O$o({
  client: e,
  children: t
}) {
  return pj.useEffect(() => (e.mount(), () => {
    e.unmount();
  }), [e]), pj.createElement(B$o.Provider, {
    value: e
  }, t);
}
function Eeb() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1;
    },
    reset: () => {
      e = !0;
    },
    isReset: () => e
  };
}
function Ieb() {
  return pj.useContext(Nvp);
}
function xeb() {
  return pj.useContext(U$o);
}
function Aeb(e, t) {
  (e.suspense || e.throwOnError || e.experimental_prefetchInRender) && (t.isReset() || (e.retryOnMount = !1));
}
function Reb(e) {
  pj.useEffect(() => {
    e.clearReset();
  }, [e]);
}
function Meb({
  result: e,
  errorResetBoundary: t,
  throwOnError: n,
  query: i,
  suspense: r
}) {
  return e.isError && !t.isReset() && !e.isFetching && i && (r && e.data === void 0 || avp(n, [e.error, i]));
}
function Deb(e) {
  if (!e.suspense) return;
  const t = i => i === "static" ? i : Math.max(i ?? 1e3, 1e3),
    n = e.staleTime;
  e.staleTime = typeof n == "function" ? (...i) => t(n(...i)) : t(n), typeof e.gcTime == "number" && (e.gcTime = Math.max(e.gcTime, 1e3));
}
function Peb(e, t) {
  return e?.suspense && t.isPending;
}
function Pvp(e, t, n) {
  return t.fetchOptimistic(e).catch(() => {
    n.clearReset();
  });
}
function Leb(e, t) {
  return e.isLoading && e.isFetching && !t;
}
function Lvp(e, t, n) {
  if (typeof e != "object" || Array.isArray(e)) throw new Error('Bad argument type. Starting with v5, only the "Object" form is allowed when calling query related functions. Please use the error stack to find the culprit call. More info here: https://tanstack.com/query/latest/docs/react/guides/migrating-to-v5#supports-a-single-signature-one-object');
  const i = xeb(),
    r = Ieb(),
    s = dE(n),
    o = s.defaultQueryOptions(e);
  s.getDefaultOptions().queries?._experimental_beforeQuery?.(o), o.queryFn || console.error(`[${o.queryHash}]: No queryFn was passed as an option, and no default queryFn was found. The queryFn parameter is only optional when using a default queryFn. More info here: https://tanstack.com/query/latest/docs/framework/react/guides/default-query-function`), o._optimisticResults = i ? "isRestoring" : "optimistic", Deb(o), Aeb(o, r), Reb(r);
  const a = !s.getQueryCache().get(o.queryHash),
    [c] = pj.useState(() => new t(s, o)),
    l = c.getOptimisticResult(o),
    u = !i && e.subscribed !== !1;
  if (pj.useSyncExternalStore(pj.useCallback(h => {
    const p = u ? c.subscribe(Y8.batchCalls(h)) : gne;
    return c.updateResult(), p;
  }, [c, u]), () => c.getCurrentResult(), () => c.getCurrentResult()), pj.useEffect(() => {
    c.setOptions(o);
  }, [o, c]), Peb(o, l)) throw Pvp(o, c, r);
  if (Meb({
    result: l,
    errorResetBoundary: r,
    throwOnError: o.throwOnError,
    query: s.getQueryCache().get(o.queryHash),
    suspense: o.suspense
  })) throw l.error;
  return s.getDefaultOptions().queries?._experimental_afterQuery?.(o, l), o.experimental_prefetchInRender && !_st && Leb(l, i) && (a ? Pvp(o, c, r) : s.getQueryCache().get(o.queryHash)?.promise)?.catch(gne).finally(() => {
    c.updateResult();
  }), o.notifyOnChangeProps ? l : c.trackResult(l);
}
function yb(e, t) {
  return Lvp(e, N$o, t);
}
function F$o(e, t) {
  return Lvp(e, Rvp, t);
}
function WN(e, t) {
  const n = dE(t),
    i = n.defaultMutationOptions(e),
    [r] = pj.useState(() => new Mvp(n, i));
  pj.useEffect(() => {
    r.setOptions(n.defaultMutationOptions(e));
  }, [r, e, n]);
  const s = pj.useSyncExternalStore(pj.useCallback(a => r.subscribe(Y8.batchCalls(a)), [r]), () => r.getCurrentResult(), () => r.getCurrentResult()),
    o = pj.useCallback((a, c) => {
      r.mutate(a, c).catch(gne);
    }, [r]);
  if (s.error && avp(r.options.throwOnError, [s.error])) throw s.error;
  return {
    ...s,
    mutate: o,
    mutateAsync: s.mutate
  };
}
var B$o,
  Nvp,
  U$o,
  Neb,
  mg = W({
    "index.js"() {
      I(), Dvp(), Dvp(), B$o = pj.createContext(void 0), Nvp = pj.createContext(Eeb()), U$o = pj.createContext(!1), Neb = U$o.Provider;
    }
  });
function Ovp({
  legacyNewAgentLabel: e,
  rolloutEnabled: t
}) {
  return {
    emptyTitle: "No Automations Yet",
    nameColumn: "Name",
    newAgentLabel: t ? dPo : e,
    newAutomationButtonLabel: "New Automation",
    pageTitle: "Automations"
  };
}
var $$o = W({
    "custom-agents-presentation.js"() {
      "use strict";

      I(), m9();
    }
  }),
  ipr,
  Fvp,
  Bvp,
  B7n,
  Uvp,
  $vp,
  Hvp,
  U7n = W({
    "composerTranscriptRowHeights.js"() {
      "use strict";

      I(), mi(), ipr = 56, Fvp = 1600, Bvp = You, B7n = Kou, Uvp = 4, $vp = 3, Hvp = 28;
    }
  });
function rpr(e) {
  const t = e.lastIndexOf(".");
  return t === -1 ? "" : e.substring(t).toLowerCase();
}
function Oeb(e) {
  return Wvp.includes(rpr(e));
}
function Feb(e) {
  return Gvp.includes(rpr(e));
}
function $7n(e) {
  return e.startsWith("/") && !e.startsWith("//");
}
function Beb(e) {
  return e.startsWith(LZt) ? e.substring(LZt.length) : e;
}
var Wvp,
  Gvp,
  LZt,
  H7n,
  NZt = W({
    "artifactUtils.js"() {
      "use strict";

      I(), Wvp = [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp", ".svg", ".ico"], Gvp = [".mp4", ".mov", ".avi", ".webm", ".mkv", ".flv", ".wmv", ".m4v", ".3gp", ".ogv"], LZt = "/opt/cursor/artifacts/", H7n = "data-media-card";
    }
  });
function jvp(e, t) {
  const {
    path: n,
    range: i
  } = Vvp(e);
  t(n, i);
}
function Vvp(e) {
  const t = Htt(e);
  return t ? {
    path: t.path,
    range: nKd(t)
  } : $eb(e) ?? Ueb(e) ?? {
    path: e,
    range: void 0
  };
}
function Ueb(e) {
  const t = e.trim();
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(t) || /^https?:/i.test(t)) return;
  const n = Ae.parse(t),
    i = j$o.exec(`#${n.fragment}`),
    r = i?.[1] === void 0 ? void 0 : Number(i[1]);
  if (r === void 0 || !Number.isSafeInteger(r)) return;
  const s = i?.[2] === void 0 ? void 0 : Number(i[2]);
  return {
    path: n.with({
      fragment: ""
    }).toString(),
    range: {
      startLine: r,
      endLine: s !== void 0 && Number.isSafeInteger(s) ? s : r
    }
  };
}
function $eb(e) {
  if (aDe(e) === void 0) return;
  const {
      path: t,
      lineSuffix: n
    } = dcl(e.trim()),
    i = j$o.exec(n),
    r = i?.[1] === void 0 ? void 0 : Number(i[1]);
  if (r === void 0 || !Number.isSafeInteger(r)) return {
    path: t,
    range: void 0
  };
  const s = i?.[2] === void 0 ? void 0 : Number(i[2]);
  return {
    path: t,
    range: {
      startLine: r,
      endLine: s !== void 0 && Number.isSafeInteger(s) ? s : r
    }
  };
}
function qvp(e) {
  const t = e.trim();
  if (/^[a-zA-Z]:(?:[\\/]|%5[cC])/.test(t)) try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
}
function Heb(e) {
  const t = URL.parse(e)?.protocol;
  return t === `${ft.http}:` || t === `${ft.https}:`;
}
function H$o(e) {
  return /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(e) ? e : e.replace(Kvp, t => decodeURIComponent(t));
}
function W$o(e, t) {
  const n = G$o(e, t);
  return n === e ? H$o(e) : n;
}
function G$o(e, t) {
  const n = e.trim();
  if (t === void 0 || !n || n.startsWith("#") || n.startsWith("?") || gTe(n) !== void 0 || nN(n) || n.startsWith("~/")) return e;
  try {
    return Ae.parse(n, !0), e;
  } catch {
    try {
      return new URL(n, t.toString(!0)).toString();
    } catch {
      return e;
    }
  }
}
function Web(e, t) {
  return zvp(e, t) !== void 0;
}
function zvp(e, t) {
  if (gTe(e) !== void 0) return;
  const n = Htt(e);
  if (n !== void 0) return H$o(n.path);
  const i = qvp(e);
  if (i !== void 0) return Htt(i)?.path ?? i;
  try {
    const r = Ae.parse(G$o(e, t)).scheme;
    return r.length === 0 || r === ft.file || r === ft.vscodeRemote ? H$o(e) : void 0;
  } catch {
    return;
  }
}
function Geb({
  activation: e,
  allowCommands: t,
  forcePullRequestExternal: n,
  href: i,
  openAgentFile: r,
  openFile: s,
  openerService: o,
  sourceDocumentUri: a,
  tryOpenPullRequestLink: c
}) {
  const l = gTe(i);
  if (l !== void 0 && e?.openExternal === !0 && Heb(i)) {
    BZ(o, i.trim(), {
      allowCommands: t,
      openExternal: !0
    });
    return;
  }
  if (l?.kind === "cloud" && l.file && r) {
    const {
      path: v,
      startLine: b,
      endLine: y
    } = l.file;
    r({
      agentId: l.id,
      path: v,
      range: b === void 0 ? void 0 : {
        startLine: b,
        endLine: y
      }
    });
    return;
  }
  if (l) {
    BZ(o, j1t(l), {
      ...(e?.openToSide ? {
        openToSide: !0
      } : {})
    });
    return;
  }
  const u = Htt(i);
  if (u) {
    s(W$o(u.path, a), u.line !== void 0 ? {
      startLine: u.line,
      endLine: u.endLine
    } : void 0, e?.openToSide ? {
      openToSide: !0
    } : void 0);
    return;
  }
  const h = qvp(i);
  if (h !== void 0) {
    const v = Htt(h);
    s(v?.path ?? h, v?.line !== void 0 ? {
      startLine: v.line,
      endLine: v.endLine
    } : void 0, e?.openToSide ? {
      openToSide: !0
    } : void 0);
    return;
  }
  const p = G$o(i, a);
  let g;
  try {
    g = Ae.parse(p).scheme;
  } catch {
    return;
  }
  if (!g) {
    p.trim() && s(W$o(i, a), void 0, e?.openToSide ? {
      openToSide: !0
    } : void 0);
    return;
  }
  if (g === ft.file || g === ft.vscodeRemote) {
    s(W$o(i, a), void 0, e?.openToSide ? {
      openToSide: !0
    } : void 0);
    return;
  }
  const f = () => BZ(o, p, {
    allowCommands: t,
    ...(e?.openExternal ? {
      openExternal: !0
    } : {})
  });
  c?.(p, f, n === !0) || f();
}
var j$o,
  Kvp,
  spr = W({
    "openComposerMarkdownLink.js"() {
      "use strict";

      I(), Sc(), Il(), hi(), ga(), Qt(), gH(), q1t(), j$o = /^(?:#L?|:)(\d+)(?::\d+|\s*-\s*L?(\d+))?$/i, Kvp = /%(?:23|24|26|2B|2C|3B|3D|3F|40)/gi;
    }
  });
function Yvp(e) {
  return e?.closest(Zvp)?.getAttribute(V$o)?.trim() || void 0;
}
function Xvp(e) {
  return Yvp(e.document.activeElement);
}
var V$o,
  Zvp,
  q$o = W({
    "glassFocusedConversation.js"() {
      "use strict";

      I(), V$o = "data-glass-agent-id", Zvp = `[${V$o}]`;
    }
  });
function opr(e, t) {
  return `${e}::${t}`;
}
function jeb(e) {
  let t;
  for (const n of e ?? []) t = n.target;
  return t;
}
function Veb(e, t, n, i = rn) {
  return W7n.register(e, t, n, i);
}
function z$o(e) {
  return W7n.getFocusedPromptTarget(e);
}
function K$o(e) {
  return W7n.getDefaultPromptTarget(e);
}
function qeb(e, t, n = rn) {
  return W7n.shouldCancelLeftoverEditOnFollowUpFocus(e, t, n);
}
function apr(e, t) {
  const n = t?.voiceOwnerId;
  if (n) return {
    kind: e,
    supportsSubmitKeywords: e !== "edit",
    voiceOwnerId: n
  };
}
function Qvp(e) {
  return apr("edit", e?.edit?.isFocused() ? e.edit : void 0) ?? apr("main", e?.main?.isFocused() ? e.main : void 0) ?? apr("main", e?.main) ?? apr("edit", e?.edit);
}
var Jvp,
  W7n,
  e_p = W({
    "focusedPromptTarget.js"() {
      "use strict";

      I(), ro(), q$o(), Jvp = class {
        constructor() {
          this._entriesByKey = new Map(), this._nextOrder = 0;
        }
        register(e, t, n, i = rn) {
          const r = Mfe(i),
            s = opr(e, r),
            o = this._entriesByKey.get(s),
            a = o?.order ?? this._nextOrder++,
            c = {
              target: n
            },
            l = {
              ...(o?.targets ?? {}),
              [t]: n
            },
            u = {
              ...(o?.registrations ?? {}),
              [t]: [...(o?.registrations[t] ?? []), c]
            };
          return this._entriesByKey.set(s, {
            order: a,
            windowId: r,
            targets: l,
            registrations: u
          }), () => {
            const h = this._entriesByKey.get(s);
            if (!h) return;
            const p = h.registrations[t];
            if (!p?.includes(c)) return;
            const g = p.filter(A => A !== c),
              {
                [t]: f,
                ...v
              } = h.registrations,
              {
                [t]: b,
                ...y
              } = h.targets,
              w = jeb(g),
              E = g.length === 0 ? v : {
                ...v,
                [t]: g
              },
              x = w === void 0 ? y : {
                ...y,
                [t]: w
              };
            if (Object.keys(E).length === 0) {
              this._entriesByKey.delete(s);
              return;
            }
            this._entriesByKey.set(s, {
              order: h.order,
              windowId: h.windowId,
              targets: x,
              registrations: E
            });
          };
        }
        getFocusedPromptTarget(e) {
          const t = this._resolveTargets(e);
          if (t) {
            if (t.edit?.isFocused()) return t.edit;
            if (t.main?.isFocused()) return t.main;
          }
        }
        getDefaultPromptTarget(e) {
          const t = this._resolveTargets(e);
          if (t) return t.main ?? t.edit;
        }
        shouldCancelLeftoverEditOnFollowUpFocus(e, t, n = rn) {
          const i = this.getTargetForWindow(e, "main", n),
            r = this.getTargetForWindow(e, "edit", n),
            s = r?.agentId ?? i?.agentId,
            o = Yvp(t);
          if (o !== void 0 && s !== void 0 && o !== s || i?.isFocused() !== !0) return !1;
          const a = Mfe(n);
          for (const c of this._entriesByKey.values()) {
            if (c.windowId !== a) continue;
            const l = c.targets.edit,
              u = c.targets.main;
            if (l?.isFocused() && l !== r || u?.isFocused() && u !== i) return !1;
          }
          return !0;
        }
        getFocusedPromptTargetAcrossComposers() {
          return this._getFocusedPromptTargetFromEntries(this._entriesByKey.values());
        }
        getFocusedPromptTargetInWindow(e) {
          const t = Mfe(e);
          return this._getFocusedPromptTargetFromEntries([...this._entriesByKey.values()].filter(n => n.windowId === t));
        }
        _getFocusedPromptTargetFromEntries(e) {
          for (const t of e) {
            if (t.targets.edit?.isFocused()) return t.targets.edit;
            if (t.targets.main?.isFocused()) return t.targets.main;
            if (t.targets.questionnaire?.isFocused()) return t.targets.main ?? t.targets.edit;
          }
        }
        getPromptTargetForWindow(e, t = rn) {
          const n = opr(e, Mfe(t)),
            i = this._entriesByKey.get(n)?.targets;
          return i?.main ?? i?.edit;
        }
        getTargetForWindow(e, t, n = rn) {
          const i = opr(e, Mfe(n));
          return this._entriesByKey.get(i)?.targets[t];
        }
        resolveVoicePromptTarget(e, t = rn) {
          const n = opr(e, Mfe(t)),
            i = this._entriesByKey.get(n)?.targets;
          return Qvp(i) ?? Qvp(this._resolveTargets(e));
        }
        _resolveTargets(e) {
          const t = `${e}::`;
          let n;
          for (const [i, r] of this._entriesByKey) if (i.startsWith(t) && !(!r.targets.main && !r.targets.edit)) {
            if (r.targets.edit?.isFocused() || r.targets.main?.isFocused()) return r.targets;
            (!n || r.order < n.order) && (n = r);
          }
          return n?.targets;
        }
      }, W7n = new Jvp();
    }
  }),
  zeb = W({
    "prCommentChatHeaderValue.js"() {
      "use strict";

      I();
    }
  });
function t_p(e, t) {
  const n = Fq(e);
  return IMn({
    url: e,
    label: n === void 0 ? "PR" : `#${n.prNumber}`,
    icon: reb(t)
  });
}
function n_p({
  url: e,
  label: t
}) {
  let n;
  try {
    n = new URL(e);
  } catch {
    return;
  }
  if (n.protocol !== "http:" && n.protocol !== "https:") return;
  const i = fTe(e);
  if (i !== void 0) return t_p(i, void 0);
  const r = Yhr(e);
  if (r !== void 0) return IMn({
    url: e,
    label: r.identifier,
    icon: {
      name: "logo-linear"
    }
  });
  const s = Keb(n);
  if (s?.kind === "issue") return IMn({
    url: e,
    label: `#${s.number}`,
    icon: {
      name: "issue",
      color: "secondary"
    }
  });
  if (s?.kind === "commit") return IMn({
    url: e,
    label: s.sha.slice(0, o_p),
    icon: {
      name: "git-commit",
      color: "secondary"
    }
  });
  const o = t?.trim();
  return IMn({
    url: e,
    label: o && o !== e.trim() ? o : _yi(`${n.host}${n.pathname.replace(/\/+$/, "")}`, a_p),
    icon: {
      name: i_p(n.hostname) ? "logo-github" : "link"
    }
  });
}
function i_p(e) {
  return e === "github.com" || e === "www.github.com";
}
function Keb(e) {
  const t = i_p(e.hostname);
  let n = e.pathname.split("/").filter(Boolean);
  if (!t) {
    if (!Kpo(e.hostname) || n[0] !== "codebase") return;
    n = n.slice(1);
  }
  const [,, i, r] = n;
  if (!(n.length !== 4 || r === void 0)) {
    if (i === "issues" && t && r_p.test(r)) return {
      kind: "issue",
      number: r
    };
    if (i === "commit" && s_p.test(r)) return {
      kind: "commit",
      sha: r.toLowerCase()
    };
  }
}
var r_p,
  s_p,
  o_p,
  a_p,
  c_p = W({
    "glassLinkMention.js"() {
      "use strict";

      I(), mi(), Il(), Ls(), Zhr(), Xhr(), r_p = /^[1-9][0-9]*$/, s_p = /^[0-9a-f]{7,40}$/i, o_p = 7, a_p = 32;
    }
  }),
  Yeb,
  Xeb = W({
    "agentWindowEditor.js"() {
      "use strict";

      I(), nt(), Yeb = vn("glassEditorService");
    }
  }),
  Zeb,
  Qeb = W({
    "agentWindowDiffSelectionAddToChat.js"() {
      "use strict";

      I(), nt(), Zeb = vn("glassDiffSelectionAddToChatService");
    }
  });
function Jeb(e) {
  return M6e(e.icon) ? e.icon : l_p;
}
var l_p,
  etb = W({
    "project-task-status-presentation.js"() {
      "use strict";

      I(), mi(), l_p = "circle";
    }
  });
async function Y$o(e, t = {}) {
  const n = t.onlyExplicit ?? !1,
    i = t.maxLines,
    r = t.instanceId !== void 0 ? e.getInstanceFromId(t.instanceId) : e.activeInstance;
  if (!r) return;
  const s = r.xterm;
  if (!s) return;
  let o, a;
  if (r.hasSelection()) o = r.selection, a = s.selectionRange;else {
    if (n) return;
    const p = r.getContribution(zTt)?.selectedCommand();
    if (!p) return;
    let g = p.executedMarker?.line;
    const f = p.endMarker?.line;
    if (g === void 0 || f === void 0 || g > f) return;
    i && (g = Math.max(f - i, g));
    const v = s.getBufferLines(g - 1, f);
    if (v.length === 0) return;
    o = v.join(`
`), a = new Ja(g, 1, f, v[v.length - 1].length);
  }
  if (!o || !a) return;
  const l = `\`\`\`bash
${t6t(o) ?? ""}
\`\`\``,
    u = r.resource,
    h = u ? {
      scheme: u.scheme,
      authority: u.authority,
      path: u.path,
      query: u.query,
      fragment: u.fragment
    } : u_p;
  return {
    text: l,
    rawText: o,
    range: a,
    uri: h
  };
}
var u_p,
  X$o = W({
    "terminalCodeSelection.js"() {
      "use strict";

      I(), vf(), L$e(), iT(), u_p = {
        authority: "",
        fragment: "",
        path: "",
        query: "",
        scheme: "terminal"
      };
    }
  }),
  d_p = W({
    "picked-element.ts"() {
      "use strict";

      I();
    }
  }),
  ttb = W({
    "comment-input-position.ts"() {
      "use strict";

      I();
    }
  }),
  ntb = W({
    "launch-group-membership.ts"() {
      "use strict";

      I();
    }
  });
function nIt(e, t) {
  return `rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t})`;
}
var cpr,
  itb,
  rtb,
  stb,
  h_p = W({
    "index.ts"() {
      I(), d_p(), ttb(), ntb(), d_p(), cpr = [{
        name: "blue",
        rgb: [58, 150, 221],
        cssVar: "--cursor-blue"
      }, {
        name: "purple",
        rgb: [155, 89, 182],
        cssVar: "--cursor-purple"
      }, {
        name: "green",
        rgb: [39, 174, 96],
        cssVar: "--cursor-green"
      }, {
        name: "orange",
        rgb: [242, 153, 74],
        cssVar: "--cursor-orange"
      }, {
        name: "cyan",
        rgb: [0, 184, 169],
        cssVar: "--cursor-cyan"
      }, {
        name: "magenta",
        rgb: [219, 68, 134],
        cssVar: "--cursor-magenta"
      }, {
        name: "red",
        rgb: [235, 87, 87],
        cssVar: "--cursor-red"
      }, {
        name: "yellow",
        rgb: [170, 175, 18],
        cssVar: "--cursor-yellow"
      }], itb = cpr.map(e => e.name), rtb = cpr.map(({
        rgb: e
      }) => ({
        fill: nIt(e, .04),
        stroke: nIt(e, .5),
        scribbleStroke: nIt(e, .92)
      })), stb = cpr.map(({
        rgb: e
      }) => ({
        border: nIt(e, 1),
        bg: nIt(e, .1),
        hoverBorder: nIt(e, .3),
        hoverBg: nIt(e, .02)
      }));
    }
  }),
  otb = W({
    "browser-picked-element-types.js"() {
      "use strict";

      I(), h_p(), h_p();
    }
  });
function p_p(e) {
  return cu(e) ? e : e?.parentElement ?? null;
}
function atb(e, t) {
  const n = p_p(e.anchorNode),
    i = p_p(e.focusNode);
  return !n || !i || n.closest(Z$o) || i.closest(Z$o) ? !1 : t.contains(n) && t.contains(i);
}