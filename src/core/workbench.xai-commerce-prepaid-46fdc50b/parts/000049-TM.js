function TM(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: r = "absolute",
      middleware: o = [],
      platform: n,
      elements: {
        reference: i,
        floating: c
      } = {},
      transform: s = !0,
      whileElementsMounted: m,
      open: l
    } = e,
    [u, d] = $r.useState({
      x: 0,
      y: 0,
      strategy: r,
      placement: t,
      middlewareData: {},
      isPositioned: !1
    }),
    [p, h] = $r.useState(o);
  ml(p, o) || h(o);
  const [f, g] = $r.useState(null),
    [x, v] = $r.useState(null),
    w = $r.useCallback(L => {
      L !== I.current && (I.current = L, g(L));
    }, []),
    y = $r.useCallback(L => {
      L !== E.current && (E.current = L, v(L));
    }, []),
    b = i || f,
    C = c || x,
    I = $r.useRef(null),
    E = $r.useRef(null),
    S = $r.useRef(u),
    T = m != null,
    k = dp(m),
    A = dp(n),
    M = dp(l),
    R = $r.useCallback(() => {
      if (!I.current || !E.current) return;
      const L = {
        placement: t,
        strategy: r,
        middleware: p
      };
      A.current && (L.platform = A.current), kM(I.current, E.current, L).then(K => {
        const V = {
          ...K,
          isPositioned: M.current !== !1
        };
        _.current && !ml(S.current, V) && (S.current = V, TK.flushSync(() => {
          d(V);
        }));
      });
    }, [p, t, r, A, M]);
  ll(() => {
    l === !1 && S.current.isPositioned && (S.current.isPositioned = !1, d(L => ({
      ...L,
      isPositioned: !1
    })));
  }, [l]);
  const _ = $r.useRef(!1);
  ll(() => (_.current = !0, () => {
    _.current = !1;
  }), []), ll(() => {
    if (b && (I.current = b), C && (E.current = C), b && C) {
      if (k.current) return k.current(b, C, R);
      R();
    }
  }, [b, C, R, k, T]);
  const B = $r.useMemo(() => ({
      reference: I,
      floating: E,
      setReference: w,
      setFloating: y
    }), [w, y]),
    G = $r.useMemo(() => ({
      reference: b,
      floating: C
    }), [b, C]),
    j = $r.useMemo(() => {
      const L = {
        position: r,
        left: 0,
        top: 0
      };
      if (!G.floating) return L;
      const K = Nv(G.floating, u.x),
        V = Nv(G.floating, u.y);
      return s ? {
        ...L,
        transform: "translate(" + K + "px, " + V + "px)",
        ...(Pv(G.floating) >= 1.5 && {
          willChange: "transform"
        })
      } : {
        position: r,
        left: K,
        top: V
      };
    }, [r, s, G.floating, u.x, u.y]);
  return $r.useMemo(() => ({
    ...u,
    update: R,
    refs: B,
    elements: G,
    floatingStyles: j
  }), [u, R, B, G, j]);
}
var RM,
  AM,
  ll,
  PM,
  NM,
  MM,
  _M,
  OM,
  DM = N({
    "floating-ui.react-dom.mjs"() {
      IM(), IM(), RM = typeof document < "u", AM = a(function () {}, "noop"), ll = RM ? IK : AM, a(ml, "deepEqual"), a(Pv, "getDPR"), a(Nv, "roundByDPR"), a(dp, "useLatestRef"), a(TM, "useFloating"), PM = a((e, t) => {
        const r = wM(e);
        return {
          name: r.name,
          fn: r.fn,
          options: [e, t]
        };
      }, "offset"), NM = a((e, t) => {
        const r = yM(e);
        return {
          name: r.name,
          fn: r.fn,
          options: [e, t]
        };
      }, "shift"), MM = a((e, t) => ({
        fn: EM(e).fn,
        options: [e, t]
      }), "limitShift"), _M = a((e, t) => {
        const r = SM(e);
        return {
          name: r.name,
          fn: r.fn,
          options: [e, t]
        };
      }, "flip"), OM = a((e, t) => {
        const r = CM(e);
        return {
          name: r.name,
          fn: r.fn,
          options: [e, t]
        };
      }, "size");
    }
  }),
  lZ = N({
    "inlineRect.mjs"() {}
  }),
  LM,
  FM = N({
    "popupHandle.mjs"() {
      ur(), Xt(), Yt(), LM = class {
        static {
          a(this, "BasePopupHandle");
        }
        attachedStores = [];
        attachedStoreValue = null;
        storeListeners = new Set();
        constructor(e, t, r = !0) {
          this.fallbackStore = e, this.componentName = t, this.throwOnMissingTrigger = r;
        }
        get attachedStore() {
          return this.attachedStoreValue;
        }
        get store() {
          return this.attachedStoreValue ?? this.fallbackStore;
        }
        get serverStore() {
          return this.fallbackStore;
        }
        subscribeStore(e) {
          return this.storeListeners.add(e), () => {
            this.storeListeners.delete(e);
          };
        }
        attachStore(e) {
          return this.attachedStores.push(e), this.setActiveStore(e), () => {
            const t = this.attachedStores.lastIndexOf(e);
            t !== -1 && this.attachedStores.splice(t, 1), this.setActiveStore(this.attachedStores[this.attachedStores.length - 1] ?? null);
          };
        }
        setActiveStore(e) {
          this.attachedStoreValue !== e && (this.attachedStoreValue = e, this.storeListeners.forEach(t => {
            t();
          }));
        }
        openByTrigger(e) {
          const t = this.attachedStore;
          if (t === null) return;
          let r;
          if (e) {
            for (let o = this.attachedStores.length - 1; o >= 0 && !r; o -= 1) r = this.attachedStores[o].context.triggerElements.getById(e);
            r ??= this.fallbackStore.context.triggerElements.getById(e);
          }
          if (e && !r && this.throwOnMissingTrigger) throw new Error(zt(99, this.componentName, e, this.componentName));
          t.setOpen(!0, We(Ee.imperativeAction, void 0, r));
        }
        closePopup() {
          const e = this.attachedStore;
          e !== null && e.setOpen(!1, We(Ee.imperativeAction));
        }
      };
    }
  }),
  uZ = N({
    "createSelector.mjs"() {}
  });
function VM(e, t = `expected a function, instead received ${typeof e}`) {
  if (typeof e != "function") throw new TypeError(t);
}
function BM(e, t = "expected all items to be functions, instead received the following types: ") {
  if (!e.every(r => typeof r == "function")) {
    const r = e.map(o => typeof o == "function" ? `function ${o.name || "unnamed"}()` : typeof o).join(", ");
    throw new TypeError(`${t}[${r}]`);
  }
}
function UM(e) {
  const t = Array.isArray(e[0]) ? e[0] : e;
  return BM(t, "createSelector expects all input-selectors to be functions, but received the following types: "), t;
}
function jM(e, t) {
  const r = [],
    {
      length: o
    } = e;
  for (let n = 0; n < o; n++) r.push(e[n].apply(null, t));
  return r;
}
function HM(e) {
  let t;
  return {
    get(r) {
      return t && e(t.key, r) ? t.value : dl;
    },
    put(r, o) {
      t = {
        key: r,
        value: o
      };
    },
    getEntries() {
      return t ? [t] : [];
    },
    clear() {
      t = void 0;
    }
  };
}
function zM(e, t) {
  let r = [];
  function o(s) {
    const m = r.findIndex(l => t(s, l.key));
    if (m > -1) {
      const l = r[m];
      return m > 0 && (r.splice(m, 1), r.unshift(l)), l.value;
    }
    return dl;
  }
  a(o, "get");
  function n(s, m) {
    o(s) === dl && (r.unshift({
      key: s,
      value: m
    }), r.length > e && r.pop());
  }
  a(n, "put");
  function i() {
    return r;
  }
  a(i, "getEntries");
  function c() {
    r = [];
  }
  return a(c, "clear"), {
    get: o,
    put: n,
    getEntries: i,
    clear: c
  };
}
function GM(e) {
  return a(function (r, o) {
    if (r === null || o === null || r.length !== o.length) return !1;
    const {
      length: n
    } = r;
    for (let i = 0; i < n; i++) if (!e(r[i], o[i])) return !1;
    return !0;
  }, "areArgumentsShallowlyEqual");
}
function KM(e, t) {
  const r = typeof t == "object" ? t : {
      equalityCheck: t
    },
    {
      equalityCheck: o = XM,
      maxSize: n = 1,
      resultEqualityCheck: i
    } = r,
    c = GM(o);
  let s = 0;
  const m = n <= 1 ? HM(c) : zM(n, c);
  function l() {
    let u = m.get(arguments);
    if (u === dl) {
      if (u = e.apply(null, arguments), s++, i) {
        const p = m.getEntries().find(h => i(h.value, u));
        p && (u = p.value, s !== 0 && s--);
      }
      m.put(arguments, u);
    }
    return u;
  }
  return a(l, "memoized"), l.clearCache = () => {
    m.clear(), l.resetResultsCount();
  }, l.resultsCount = () => s, l.resetResultsCount = () => {
    s = 0;
  }, l;
}
function ul() {
  return {
    s: QM,
    v: void 0,
    o: null,
    p: null
  };
}
function WM(e) {
  return e instanceof _v ? e.deref() : e;
}
function $M(e, t = {}) {
  let r = ul();
  const {
    resultEqualityCheck: o
  } = t;
  let n,
    i = 0;
  function c() {
    let s = r;
    const {
      length: m
    } = arguments;
    for (let d = 0, p = m; d < p; d++) {
      const h = arguments[d];
      if (typeof h == "function" || typeof h == "object" && h !== null) {
        let f = s.o;
        f === null && (s.o = f = new WeakMap());
        const g = f.get(h);
        g === void 0 ? (s = ul(), f.set(h, s)) : s = g;
      } else {
        let f = s.p;
        f === null && (s.p = f = new Map());
        const g = f.get(h);
        g === void 0 ? (s = ul(), f.set(h, s)) : s = g;
      }
    }
    const l = s;
    let u;
    if (s.s === Ov) u = s.v;else if (u = e.apply(null, arguments), i++, o) {
      const d = WM(n);
      d != null && o(d, u) && (u = d, i !== 0 && i--), n = typeof u == "object" && u !== null || typeof u == "function" ? new _v(u) : u;
    }
    return l.s = Ov, l.v = u, u;
  }
  return a(c, "memoized"), c.clearCache = () => {
    r = ul(), c.resetResultsCount();
  }, c.resultsCount = () => i, c.resetResultsCount = () => {
    i = 0;
  }, c;
}
function YM(e, ...t) {
  const r = typeof e == "function" ? {
      memoize: e,
      memoizeOptions: t
    } : e,
    o = a((...n) => {
      let i = 0,
        c = 0,
        s,
        m = {},
        l = n.pop();
      typeof l == "object" && (m = l, l = n.pop()), VM(l, `createSelector expects an output function after the inputs, but received: [${typeof l}]`);
      const u = {
          ...r,
          ...m
        },
        {
          memoize: d,
          memoizeOptions: p = [],
          argsMemoize: h = $M,
          argsMemoizeOptions: f = []
        } = u,
        g = Mv(p),
        x = Mv(f),
        v = UM(n),
        w = d(a(function () {
          return i++, l.apply(null, arguments);
        }, "recomputationWrapper"), ...g);
      let y = !0;
      const b = h(a(function () {
        c++;
        const I = jM(v, arguments);
        return s = w.apply(null, I), s;
      }, "dependenciesChecker"), ...x);
      return Object.assign(b, {
        resultFunc: l,
        memoizedResultFunc: w,
        dependencies: v,
        dependencyRecomputations: a(() => c, "dependencyRecomputations"),
        resetDependencyRecomputations: a(() => {
          c = 0;
        }, "resetDependencyRecomputations"),
        lastResult: a(() => s, "lastResult"),
        recomputations: a(() => i, "recomputations"),
        resetRecomputations: a(() => {
          i = 0;
        }, "resetRecomputations"),
        memoize: d,
        argsMemoize: h
      });
    }, "createSelector2");
  return Object.assign(o, {
    withTypes: a(() => o, "withTypes")
  }), o;
}
var dl,
  Mv,
  XM,
  qM,
  ZM,
  _v,
  QM,
  Ov,
  dZ = N({
    "reselect.mjs"() {
      dl = Symbol("NOT_FOUND"), a(VM, "assertIsFunction"), a(BM, "assertIsArrayOfFunctions"), Mv = a(e => Array.isArray(e) ? e : [e], "ensureIsArray"), a(UM, "getDependencies"), a(jM, "collectInputSelectorResults"), a(HM, "createSingletonCache"), a(zM, "createLruCache"), XM = a((e, t) => e === t, "referenceEqualityCheck"), a(GM, "createCacheKeyComparator"), a(KM, "lruMemoize"), qM = class {
        static {
          a(this, "StrongRef");
        }
        constructor(e) {
          this.value = e;
        }
        deref() {
          return this.value;
        }
      }, ZM = a(() => typeof WeakRef > "u" ? qM : WeakRef, "getWeakRef"), _v = ZM(), QM = 0, Ov = 1, a(ul, "createCacheNode"), a(WM, "maybeDeref"), a($M, "weakMapMemoize"), a(YM, "createSelectorCreator");
    }
  }),
  Dv,
  JM,
  e_,
  pZ,
  fZ = N({
    "createSelectorMemoized.mjs"() {
      ur(), dZ(), Dv = {
        maxSize: 1,
        equalityCheck: Object.is
      }, JM = YM({
        memoize: KM,
        memoizeOptions: Dv
      }), e_ = a(e => {
        const t = e?.memoizeOptions;
        let r = e;
        return e !== void 0 && (e.memoize !== void 0 ? t === void 0 && (r = {
          ...e,
          memoizeOptions: void 0
        }) : typeof t == "object" && t !== null && !Array.isArray(t) && (r = {
          ...e,
          memoizeOptions: {
            ...Dv,
            ...t
          }
        })), (...o) => {
          const n = new WeakMap();
          let i = 1;
          const c = o[o.length - 1],
            s = o.length === 1 ? [d => d, c] : o,
            m = s.length - 1,
            l = c.length === 0 ? 0 : c.length - m;
          if (l < 0 || l > 3) throw new Error(zt(2));
          return a((d, p, h, f) => {
            let g = d.__cacheKey__;
            g || (g = {
              id: i
            }, d.__cacheKey__ = g, i += 1);
            let x = n.get(g);
            if (!x) {
              let v = s;
              const w = [void 0, void 0, void 0];
              switch (l) {
                case 0:
                  break;
                case 1:
                  {
                    v = [...s.slice(0, -1), () => w[0], c];
                    break;
                  }
                case 2:
                  {
                    v = [...s.slice(0, -1), () => w[0], () => w[1], c];
                    break;
                  }
                default:
                  {
                    v = [...s.slice(0, -1), () => w[0], () => w[1], () => w[2], c];
                    break;
                  }
              }
              r && (v = [...v, r]), x = JM(...v), x.selectorArgs = w, n.set(g, x);
            }
            switch (l) {
              case 3:
                x.selectorArgs[2] = f;
              case 2:
                x.selectorArgs[1] = h;
              case 1:
                x.selectorArgs[0] = p;
              case 0:
              default:
            }
            switch (l) {
              case 0:
                return x(d);
              case 1:
                return x(d, p);
              case 2:
                return x(d, p, h);
              default:
                return x(d, p, h, f);
            }
          }, "selector");
        };
      }, "createSelectorMemoizedWithOptions"), pZ = e_();
    }
  });
function t_(e, t, r, o, n) {
  const i = NK(null);
  i.current === null && (i.current = {
    hasValue: !1,
    value: null
  });
  const c = i.current,
    [s, m] = PK(() => {
      let u = !1,
        d,
        p;
      const h = a(g => {
          if (!u) {
            u = !0, d = g;
            const w = o(g);
            if (n !== void 0 && c.hasValue) {
              const y = c.value;
              if (n(y, w)) return p = y, y;
            }
            return p = w, w;
          }
          const x = p;
          if (Object.is(d, g)) return x;
          const v = o(g);
          return n !== void 0 && n(x, v) ? (d = g, x) : (d = g, p = v, v);
        }, "memoizedSelector"),
        f = r === void 0 ? null : r;
      return [() => h(t()), f === null ? void 0 : () => h(f())];
    }, [t, r, o, n]),
    l = MK(e, s, m);
  return AK(() => {
    c.hasValue = !0, c.value = l;
  }, [l]), RK(l), l;
}
var hZ = N({
  "use-sync-external-store-with-selector-shim.js"() {
    "use strict";

    a(t_, "useSyncExternalStoreWithSelector");
  }
});
function r_() {
  return fp;
}
function o_(e) {
  pp.push(e);
}
function Lv(e) {
  const t = a((r, o) => {
    const n = Dr(a_).current;
    let i;
    try {
      fp = n;
      for (const c of pp) c.before(n);
      i = e(r, o);
      for (const c of pp) c.after(n);
      n.didInitialize = !0;
    } finally {
      fp = void 0;
    }
    return i;
  }, "FastComponent");
  return t.displayName = e.displayName || e.name, t;
}
function n_(e) {
  return _K.forwardRef(Lv(e));
}
function a_() {
  return {
    didInitialize: !1
  };
}
var pp,
  fp,
  Fv = N({
    "fastHooks.mjs"() {
      Co(), pp = [], fp = void 0, a(r_, "getInstance"), a(o_, "register"), a(Lv, "fastComponent"), a(n_, "fastComponentRef"), a(a_, "createInstance");
    }
  });
function Vv(e, t, r, o, n) {
  return l_(e, t, r, o, n);
}
function i_(e, t, r, o, n) {
  const i = OK.useCallback(() => t(e.getSnapshot(), r, o, n), [e, t, r, o, n]);
  return Ru(e.subscribe, i, i);
}
function c_(e, t, r, o, n) {
  const i = r_();
  if (!i) return i_(e, t, r, o, n);
  const c = i.syncIndex;
  i.syncIndex += 1;
  let s;
  return i.didInitialize ? (s = i.syncHooks[c], (s.store !== e || s.selector !== t || !Object.is(s.a1, r) || !Object.is(s.a2, o) || !Object.is(s.a3, n)) && (s.store !== e && (i.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = r, s.a2 = o, s.a3 = n, s.value = t(e.getSnapshot(), r, o, n))) : (s = {
    store: e,
    selector: t,
    a1: r,
    a2: o,
    a3: n,
    value: t(e.getSnapshot(), r, o, n)
  }, i.syncHooks.push(s)), s.value;
}
function s_(e, t, r, o, n) {
  return t_(e.subscribe, e.getSnapshot, e.getSnapshot, i => t(i, r, o, n));
}
var m_,
  l_,
  Bv = N({
    "useStore.mjs"() {
      gd(), hZ(), l0(), Fv(), m_ = Cd(19), l_ = m_ ? c_ : s_, a(Vv, "useStore"), a(i_, "useStoreR19"), o_({
        before(e) {
          e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
            let t = !1;
            for (let r = 0; r < e.syncHooks.length; r += 1) {
              const o = e.syncHooks[r],
                n = o.selector(o.store.state, o.a1, o.a2, o.a3);
              Object.is(o.value, n) || (t = !0, o.value = n);
            }
            return t && (e.syncTick += 1), e.syncTick;
          });
        },
        after(e) {
          e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = t => {
            const r = new Set();
            for (const n of e.syncHooks) r.add(n.store);
            const o = [];
            for (const n of r) o.push(n.subscribe(t));
            return () => {
              for (const n of o) n();
            };
          }), Ru(e.subscribe, e.getSnapshot, e.getSnapshot));
        }
      }), a(c_, "useStoreFast"), a(s_, "useStoreLegacy");
    }
  }),
  u_,
  d_ = N({
    "Store.mjs"() {
      Bv(), u_ = class {
        static {
          a(this, "Store");
        }
        static create(e) {
          return new this(e);
        }
        constructor(e) {
          this.state = e, this.listeners = new Set(), this.updateTick = 0;
        }
        subscribe = a(e => (this.listeners.add(e), () => {
          this.listeners.delete(e);
        }), "subscribe");
        getSnapshot = a(() => this.state, "getSnapshot");
        setState(e) {
          if (this.state === e) return;
          this.state = e, this.updateTick += 1;
          const t = this.updateTick;
          for (const r of this.listeners) {
            if (t !== this.updateTick) return;
            r(e);
          }
        }
        update(e) {
          for (const t in e) if (!Object.is(this.state[t], e[t])) {
            this.setState({
              ...this.state,
              ...e
            });
            return;
          }
        }
        set(e, t) {
          Object.is(this.state[e], t) || this.setState({
            ...this.state,
            [e]: t
          });
        }
        notifyAll() {
          const e = {
            ...this.state
          };
          this.setState(e);
        }
        use(e, t, r, o) {
          return Vv(this, e, t, r, o);
        }
      };
    }
  }),
  as,
  xZ = N({
    "ReactStore.mjs"() {
      "use client";

      d_(), Bv(), $t(), bt(), yr(), as = class extends u_ {
        static {
          a(this, "ReactStore");
        }
        constructor(e, t = {}, r) {
          super(e), this.context = t, this.selectors = r;
        }
        useSyncedValue(e, t) {
          sm.useDebugValue(e);
          const r = this;
          Oe(() => {
            r.state[e] !== t && r.set(e, t);
          }, [r, e, t]);
        }
        useSyncedValueWithCleanup(e, t) {
          const r = this;
          Oe(() => (r.state[e] !== t && r.set(e, t), () => {
            r.set(e, void 0);
          }), [r, e, t]);
        }
        useSyncedValues(e) {
          const t = this,
            r = Object.values(e);
          Oe(() => {
            t.update(e);
          }, [t, ...r]);
        }
        useControlledProp(e, t) {
          sm.useDebugValue(e);
          const r = this,
            o = t !== void 0;
          Oe(() => {
            o && !Object.is(r.state[e], t) && r.setState({
              ...r.state,
              [e]: t
            });
          }, [r, e, t, o]);
        }
        select(e, t, r, o) {
          const n = this.selectors[e];
          return n(this.state, t, r, o);
        }
        useState(e, t, r, o) {
          return sm.useDebugValue(e), Vv(this, this.selectors[e], t, r, o);
        }
        useContextCallback(e, t) {
          sm.useDebugValue(e);
          const r = Fe(t ?? At);
          this.context[e] = r;
        }
        useStateSetter(e) {
          const t = sm.useRef(void 0);
          return t.current === void 0 && (t.current = r => {
            this.set(e, r);
          }), t.current;
        }
        observe(e, t) {
          let r;
          typeof e == "function" ? r = e : r = this.selectors[e];
          let o = r(this.state);
          return t(o, o, this), this.subscribe(n => {
            const i = r(n);
            if (!Object.is(o, i)) {
              const c = o;
              o = i, t(i, c, this);
            }
          });
        }
      };
    }
  }),
  gZ = N({
    "StoreInspector.mjs"() {
      "use client";

      gd();
    }
  }),
  pl = N({
    "index.mjs"() {
      uZ(), fZ(), Bv(), d_(), xZ(), gZ();
    }
  }),
  xn = N({
    "utils.mjs"() {
      ya(), ov(), Za(), Jc(), tv();
    }
  }),
  p_,
  hp,
  Uv = N({
    "FloatingRootStore.mjs"() {
      pl(), aZ(), xn(), p_ = {
        open: a(e => e.open, "open"),
        transitionStatus: a(e => e.transitionStatus, "transitionStatus"),
        domReferenceElement: a(e => e.domReferenceElement, "domReferenceElement"),
        referenceElement: a(e => e.positionReference ?? e.referenceElement, "referenceElement"),
        floatingElement: a(e => e.floatingElement, "floatingElement"),
        floatingId: a(e => e.floatingId, "floatingId")
      }, hp = class extends as {
        static {
          a(this, "FloatingRootStore");
        }
        constructor(e) {
          const {
            syncOnly: t,
            nested: r,
            onOpenChange: o,
            triggerElements: n,
            ...i
          } = e;
          super({
            ...i,
            positionReference: i.referenceElement,
            domReferenceElement: i.referenceElement
          }, {
            onOpenChange: o,
            dataRef: {
              current: {}
            },
            events: H5(),
            nested: r,
            triggerElements: n
          }, p_), this.syncOnly = t;
        }
        syncOpenEvent = a((e, t) => {
          (!e || !this.state.open || t != null && l5(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
        }, "syncOpenEvent");
        dispatchOpenChange = a((e, t) => {
          this.syncOpenEvent(e, t.event);
          const r = {
            open: e,
            reason: t.reason,
            nativeEvent: t.event,
            nested: this.context.nested,
            triggerElement: t.trigger
          };
          this.context.events.emit("openchange", r);
        }, "dispatchOpenChange");
        setOpen = a((e, t) => {
          if (this.syncOnly) {
            this.context.onOpenChange?.(e, t);
            return;
          }
          this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
        }, "setOpen");
      };
    }
  });
function f_(e) {
  const {
      popupStore: t,
      treatPopupAsFloatingElement: r = !1,
      floatingRootContext: o,
      floatingId: n,
      nested: i,
      onOpenChange: c
    } = e,
    s = t.useState("open"),
    m = t.useState("activeTriggerElement"),
    l = t.useState(r ? "popupElement" : "positionerElement"),
    u = t.context.triggerElements,
    d = c,
    p = DK.useRef(null);
  o === void 0 && p.current === null && (p.current = new hp({
    open: s,
    transitionStatus: void 0,
    referenceElement: m,
    floatingElement: l,
    triggerElements: u,
    onOpenChange: d,
    floatingId: n,
    syncOnly: !0,
    nested: i
  }));
  const h = o ?? p.current;
  return t.useSyncedValue("floatingId", n), Oe(() => {
    const f = {
      open: s,
      floatingId: n,
      referenceElement: m,
      floatingElement: l
    };
    tr(m) && (f.domReferenceElement = m), h.state.positionReference === h.state.referenceElement && (f.positionReference = m), h.update(f);
  }, [s, n, m, l, h]), h.context.onOpenChange = d, h.context.nested = i, h;
}
var vZ = N({
  "useSyncedFloatingRootContext.mjs"() {
    "use client";

    bt(), dr(), Uv(), a(f_, "useSyncedFloatingRootContext");
  }
});
function ka(e, t = !1, r = !1, o = !1) {
  const [n, i] = pk.useState(e && t ? "idle" : void 0),
    [c, s] = pk.useState(e && !o);
  return e && !c && (s(!0), i("starting")), !e && c && n !== "ending" && !r && i("ending"), !e && !c && n === "ending" && i(void 0), Oe(() => {
    if (!e && c && n !== "ending" && r) {
      const m = Sa.request(() => {
        i("ending");
      });
      return () => {
        Sa.cancel(m);
      };
    }
  }, [e, c, n, r]), Oe(() => {
    if (!e || t) return;
    const m = Sa.request(() => {
      i(void 0);
    });
    return () => {
      Sa.cancel(m);
    };
  }, [t, e]), Oe(() => {
    if (!e || !t) return;
    e && c && n !== "idle" && i("starting");
    const m = Sa.request(() => {
      i("idle");
    });
    return () => {
      Sa.cancel(m);
    };
  }, [t, e, c, n]), {
    mounted: c,
    setMounted: s,
    transitionStatus: n
  };
}
var ri = N({
  "useTransitionStatus.mjs"() {
    "use client";

    bt(), Fi(), a(ka, "useTransitionStatus");
  }
});
function h_(e) {
  if (!fl) {
    const t = [];
    fl = t, queueMicrotask(() => {
      fl = null, fk.flushSync(() => {
        for (const r of t) r();
      });
    });
  }
  fl.push(e);
}
function x_(e, t = !1, r = !1) {
  const o = Li();
  return Fe((n, i = null) => {
    o.cancel();
    const c = Xn(e);
    if (c == null) return;
    const s = c,
      m = a(() => {
        if (!r) {
          fk.flushSync(n);
          return;
        }
        h_(() => {
          i?.aborted || n();
        });
      }, "done");
    if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      n();
      return;
    }
    function l() {
      Promise.all(s.getAnimations().map(u => u.finished)).then(() => {
        i?.aborted || m();
      }, () => {
        if (i?.aborted) return;
        if (s.getAnimations().some(d => d.pending || d.playState !== "finished")) {
          l();
          return;
        }
        m();
      });
    }
    if (a(l, "exec"), t) {
      const u = Td;
      if (!s.hasAttribute(u)) {
        o.request(l);
        return;
      }
      const d = new MutationObserver(() => {
        s.hasAttribute(u) || (d.disconnect(), l());
      });
      d.observe(s, {
        attributes: !0,
        attributeFilter: [u]
      }), i?.addEventListener("abort", () => d.disconnect(), {
        once: !0
      });
      return;
    }
    o.request(l);
  });
}
var fl,
  bZ = N({
    "useAnimationsFinished.mjs"() {
      "use client";

      Fi(), $t(), K5(), v0(), fl = null, a(h_, "flushBeforePaint"), a(x_, "useAnimationsFinished");
    }
  });
function Ho(e) {
  const {
      enabled: t = !0,
      open: r,
      ref: o,
      batch: n = !1,
      onComplete: i
    } = e,
    c = Fe(i),
    s = x_(o, r, n);
  LK.useEffect(() => {
    if (!t) return;
    const m = new AbortController();
    return s(c, m.signal), () => {
      m.abort();
    };
  }, [t, r, c, s]);
}
var gn = N({
  "useOpenChangeComplete.mjs"() {
    "use client";

    $t(), bZ(), a(Ho, "useOpenChangeComplete");
  }
});
function g_(e) {
  return t => t === "touch" ? e.current : !0;
}
function v_(e, t = !1) {
  const r = Bm(),
    o = ip() != null,
    n = Dr(() => e(r, o)).current;
  return f_({
    popupStore: n,
    treatPopupAsFloatingElement: t,
    floatingRootContext: n.state.floatingRootContext,
    floatingId: r,
    nested: o,
    onOpenChange: n.setOpen
  }), n;
}
function b_({
  handle: e,
  store: t
}) {
  return Oe(() => e.attachStore(t), [e, t]), null;
}
function jv(e) {
  const t = e.context.triggerElements.size;
  e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
}
function w_(e, t) {
  const r = hk.useRef(null);
  return Fe(o => {
    const n = r.current;
    if (n !== null) {
      if (n.element === o && n.store === t && n.id === e) return;
      r.current = null;
      const i = n.store;
      i.context.triggerElements.getById(n.id) === n.element && (i.context.triggerElements.delete(n.id), jv(i));
    }
    o !== null && e !== void 0 && (r.current = {
      store: t,
      id: e,
      element: o
    }, t.context.triggerElements.add(e, o), jv(t));
  });
}
function y_(e, t, r, o = !1) {
  let n = e.preventUnmountingOnClose;
  t ? n = !1 : o && (n = !0);
  const i = r?.id ?? null;
  let c = e.activeTriggerId,
    s = e.activeTriggerElement;
  return (i || t) && (c = i, s = r ?? null), {
    open: t,
    preventUnmountingOnClose: n,
    activeTriggerId: c,
    activeTriggerElement: s
  };
}
function S_(e, t, r, o) {
  const n = r.useState("isMountedByTrigger", e),
    i = w_(e, r),
    c = Fe(m => {
      const l = r.select("open"),
        u = r.select("activeTriggerId");
      if (u === e) {
        const d = {
          activeTriggerElement: m,
          ...(l ? o : null)
        };
        r.update(d);
        return;
      }
      if (u == null && l) {
        const d = {
          activeTriggerId: e ?? null,
          activeTriggerElement: m,
          ...o
        };
        r.update(d);
      }
    }),
    s = Fe(m => {
      i(m), m && c(m);
    });
  return Oe(() => (s(t.current), () => s(null)), [s, t, r, e]), Oe(() => {
    if (n) {
      const m = {
        activeTriggerElement: t.current,
        ...o
      };
      r.update(m);
    }
  }, [n, r, t, ...Object.values(o)]), {
    registerTrigger: s,
    isMountedByThisTrigger: n
  };
}
function C_(e, t = {}) {
  const {
      closeOnActiveTriggerUnmount: r = !1
    } = t,
    o = hk.useRef(null),
    n = e.useState("open"),
    i = e.useState("triggerCount"),
    c = e.useState("activeTriggerId"),
    s = e.useState("activeTriggerElement");
  Oe(() => {
    if (!n) {
      o.current = null, e.state.triggerCount !== 0 && e.set("triggerCount", 0);
      return;
    }
    const m = e.context.triggerElements.size,
      l = {};
    e.state.triggerCount !== m && (l.triggerCount = m);
    const u = e.select("activeTriggerId");
    let d = null;
    if (u) {
      const p = e.context.triggerElements.getById(u);
      if (p) o.current = u, p !== e.state.activeTriggerElement && (l.activeTriggerElement = p);else {
        for (const [h, f] of e.context.triggerElements.entries()) if (f === e.state.activeTriggerElement) {
          l.activeTriggerId = h, l.activeTriggerElement = f, o.current = h;
          break;
        }
        l.activeTriggerId === void 0 && (o.current === u ? d = u : o.current = null);
      }
    } else o.current = null;
    if (!d && !u && m === 1) {
      const p = e.context.triggerElements.entries().next();
      if (!p.done) {
        const [h, f] = p.value;
        l.activeTriggerId = h, l.activeTriggerElement = f, o.current = h;
      }
    }
    (l.triggerCount !== void 0 || l.activeTriggerId !== void 0 || l.activeTriggerElement !== void 0) && e.update(l), d && r && queueMicrotask(() => {
      if (e.select("open") && e.select("activeTriggerId") === d && !e.context.triggerElements.getById(d)) {
        const p = We(Ee.none);
        e.setOpen(!1, p), p.isCanceled || e.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [n, e, i, c, s, r]);
}
function E_(e, t, r, o) {
  const {
      mounted: n,
      setMounted: i,
      transitionStatus: c
    } = ka(e, !1, !1, o),
    s = t.useState("preventUnmountingOnClose"),
    m = e ? !1 : s;
  t.useSyncedValues({
    mounted: n,
    transitionStatus: c,
    preventUnmountingOnClose: m
  });
  const l = Fe(() => {
    i(!1), t.update({
      activeTriggerId: null,
      activeTriggerElement: null,
      mounted: !1,
      preventUnmountingOnClose: !1
    }), r?.(), t.context.onOpenChangeComplete?.(!1);
  });
  return Ho({
    enabled: n && !e && !m,
    open: e,
    ref: t.context.popupRef,
    onComplete() {
      e || l();
    }
  }), {
    forceUnmount: l,
    transitionStatus: c
  };
}
function k_(e, t) {
  e.useSyncedValues(t), Oe(() => () => {
    e.update({
      activeTriggerProps: Wt,
      inactiveTriggerProps: Wt,
      popupProps: Wt
    });
  }, [e]);
}
function I_(e, t) {
  Oe(() => {
    !t && e.state.openMethod !== null && e.set("openMethod", null);
  }, [t, e]), Oe(() => () => {
    e.state.openMethod !== null && e.set("openMethod", null);
  }, [e]);
}
var xp,
  wZ = N({
    "popupStoreUtils.mjs"() {
      "use client";

      yr(), Fd(), $t(), bt(), Co(), Gd(), ns(), vZ(), ri(), gn(), Xt(), Yt(), xp = {
        tabIndex: -1,
        [Hd]: ""
      }, a(g_, "createDefaultInitialFocus"), a(v_, "usePopupRootStore"), a(b_, "PopupHandleAttachment"), a(jv, "syncTriggerCount"), a(w_, "useTriggerRegistration"), a(y_, "createPopupOpenState"), a(S_, "useTriggerDataForwarding"), a(C_, "useImplicitActiveTrigger"), a(E_, "useOpenStateTransitions"), a(k_, "usePopupInteractionProps"), a(I_, "usePopupRootSync");
    }
  }),
  gp,
  yZ = N({
    "popupTriggerMap.mjs"() {
      gp = class {
        static {
          a(this, "PopupTriggerMap");
        }
        constructor() {
          this.idMap = new Map();
        }
        add(e, t) {
          this.idMap.set(e, t);
        }
        delete(e) {
          this.idMap.delete(e);
        }
        hasElement(e) {
          for (const t of this.idMap.values()) if (t === e) return !0;
          return !1;
        }
        hasMatchingElement(e) {
          for (const t of this.idMap.values()) if (e(t)) return !0;
          return !1;
        }
        getById(e) {
          return this.idMap.get(e);
        }
        entries() {
          return this.idMap.entries();
        }
        elements() {
          return this.idMap.values();
        }
        get size() {
          return this.idMap.size;
        }
      };
    }
  });
function T_(e, t, r = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new hp({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: e,
      floatingId: t,
      syncOnly: !0,
      nested: r,
      onOpenChange: void 0
    }),
    floatingId: t,
    triggerCount: 0,
    preventUnmountingOnClose: !1,
    payload: void 0,
    activeTriggerId: null,
    activeTriggerElement: null,
    triggerIdProp: void 0,
    popupElement: null,
    positionerElement: null,
    activeTriggerProps: Wt,
    inactiveTriggerProps: Wt,
    popupProps: Wt
  };
}
function Hv(e, t) {
  return t !== void 0 && vp(e) && is(e) === t;
}
function R_(e, t) {
  return Hv(e, t) ? !0 : t !== void 0 && vp(e) && is(e) == null && e.triggerCount === 1;
}