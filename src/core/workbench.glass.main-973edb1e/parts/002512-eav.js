function eav(t) {
  return typeof window > "u" ? 1 : (t.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function tav(t, e) {
  const n = eav(t);
  return Math.round(e * n) / n;
}
function rql(t) {
  const e = lce.useRef(t);
  return R5i(() => {
    e.current = t;
  }), e;
}
function mow(t) {
  t === void 0 && (t = {});
  const {
      placement: e = "bottom",
      strategy: n = "absolute",
      middleware: i = [],
      platform: r,
      elements: {
        reference: s,
        floating: o
      } = {},
      transform: a = !0,
      whileElementsMounted: l,
      open: c
    } = t,
    [u, d] = lce.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: e,
      middlewareData: {},
      isPositioned: !1
    }),
    [h, p] = lce.useState(i);
  oxs(h, i) || p(i);
  const [f, g] = lce.useState(null),
    [_, b] = lce.useState(null),
    y = lce.useCallback(z => {
      z !== T.current && (T.current = z, g(z));
    }, []),
    S = lce.useCallback(z => {
      z !== I.current && (I.current = z, b(z));
    }, []),
    k = s || f,
    w = o || _,
    T = lce.useRef(null),
    I = lce.useRef(null),
    A = lce.useRef(u),
    P = l != null,
    M = rql(l),
    N = rql(r),
    O = rql(c),
    U = lce.useCallback(() => {
      if (!T.current || !I.current) return;
      const z = {
        placement: e,
        strategy: n,
        middleware: h
      };
      N.current && (z.platform = N.current), Zov(T.current, I.current, z).then(K => {
        const G = {
          ...K,
          isPositioned: O.current !== !1
        };
        j.current && !oxs(A.current, G) && (A.current = G, pow.flushSync(() => {
          d(G);
        }));
      });
    }, [h, e, n, N, O]);
  R5i(() => {
    c === !1 && A.current.isPositioned && (A.current.isPositioned = !1, d(z => ({
      ...z,
      isPositioned: !1
    })));
  }, [c]);
  const j = lce.useRef(!1);
  R5i(() => (j.current = !0, () => {
    j.current = !1;
  }), []), R5i(() => {
    if (k && (T.current = k), w && (I.current = w), k && w) {
      if (M.current) return M.current(k, w, U);
      U();
    }
  }, [k, w, U, M, P]);
  const $ = lce.useMemo(() => ({
      reference: T,
      floating: I,
      setReference: y,
      setFloating: S
    }), [y, S]),
    H = lce.useMemo(() => ({
      reference: k,
      floating: w
    }), [k, w]),
    W = lce.useMemo(() => {
      const z = {
        position: n,
        left: 0,
        top: 0
      };
      if (!H.floating) return z;
      const K = tav(H.floating, u.x),
        G = tav(H.floating, u.y);
      return a ? {
        ...z,
        transform: "translate(" + K + "px, " + G + "px)",
        ...(eav(H.floating) >= 1.5 && {
          willChange: "transform"
        })
      } : {
        position: n,
        left: K,
        top: G
      };
    }, [n, a, H.floating, u.x, u.y]);
  return lce.useMemo(() => ({
    ...u,
    update: U,
    refs: $,
    elements: H,
    floatingStyles: W
  }), [u, U, $, H, W]);
}
var nav,
  iav,
  R5i,
  rav,
  sav,
  oav,
  aav,
  lav,
  cav = L({
    "floating-ui.react-dom.mjs"() {
      E(), Jov(), Jov(), nav = typeof document < "u", iav = function () {}, R5i = nav ? how : iav, rav = (t, e) => {
        const n = Vov(t);
        return {
          name: n.name,
          fn: n.fn,
          options: [t, e]
        };
      }, sav = (t, e) => {
        const n = Kov(t);
        return {
          name: n.name,
          fn: n.fn,
          options: [t, e]
        };
      }, oav = (t, e) => ({
        fn: Qov(t).fn,
        options: [t, e]
      }), aav = (t, e) => {
        const n = Yov(t);
        return {
          name: n.name,
          fn: n.fn,
          options: [t, e]
        };
      }, lav = (t, e) => {
        const n = Xov(t);
        return {
          name: n.name,
          fn: n.fn,
          options: [t, e]
        };
      };
    }
  }),
  fow = L({
    "inlineRect.mjs"() {
      E(), bU();
    }
  }),
  uav,
  dav = L({
    "popupHandle.mjs"() {
      E(), MKe(), Out(), RBe(), sce(), uav = class {
        attachedStores = [];
        attachedStoreValue = null;
        storeListeners = new Set();
        constructor(t, e, n = !0) {
          this.fallbackStore = t, this.componentName = e, this.throwOnMissingTrigger = n;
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
        subscribeStore(t) {
          return this.storeListeners.add(t), () => {
            this.storeListeners.delete(t);
          };
        }
        attachStore(t) {
          if (this.attachedStores.push(t), this.setActiveStore(t), process.env.NODE_ENV !== "production" && this.attachedStores.length > 1) {
            const e = this;
            (e.overlapWarningFrame ??= xKe.create()).request(() => {
              this.attachedStores.length > 1 && console.warn("Base UI: A handle is attached to more than one mounted root at the same time. The most recently mounted root takes over and the previous one stops being controlled by the handle. A handle should be used by a single root that stays mounted for the lifetime of the handle.");
            });
          }
          return () => {
            const e = this.attachedStores.lastIndexOf(t);
            e !== -1 && this.attachedStores.splice(e, 1), this.setActiveStore(this.attachedStores[this.attachedStores.length - 1] ?? null);
          };
        }
        setActiveStore(t) {
          this.attachedStoreValue !== t && (this.attachedStoreValue = t, this.storeListeners.forEach(e => {
            e();
          }));
        }
        openByTrigger(t) {
          const e = this.attachedStore;
          if (e === null) {
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.open() was called while no root using this handle is mounted. The call was ignored; mount a root with this handle before opening it imperatively.`);
            return;
          }
          let n;
          if (t) {
            for (let i = this.attachedStores.length - 1; i >= 0 && !n; i -= 1) n = this.attachedStores[i].context.triggerElements.getById(t);
            n ??= this.fallbackStore.context.triggerElements.getById(t);
          }
          if (t && !n) {
            if (this.throwOnMissingTrigger) throw new Error(process.env.NODE_ENV !== "production" ? `Base UI: ${this.componentName}Handle.open() was called with the trigger id "${t}", but no matching trigger is registered with this handle. An anchored popup cannot open without a trigger to anchor to. Pass the id of a mounted ${this.componentName}.Trigger that has this handle set on its "handle" prop.` : PKe(99, this.componentName, t, this.componentName));
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.open: No trigger found with id "${t}". The popup will open, but the trigger will not be associated with it.`);
          }
          e.setOpen(!0, QG(PR.imperativeAction, void 0, n));
        }
        closePopup() {
          const t = this.attachedStore;
          if (t === null) {
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.close() was called while no root using this handle is mounted. The call was ignored.`);
            return;
          }
          t.setOpen(!1, QG(PR.imperativeAction));
        }
      };
    }
  }),
  gow = L({
    "createSelector.mjs"() {
      E(), MKe();
    }
  });
function vow(t, e = `expected a function, instead received ${typeof t}`) {
  if (typeof t != "function") throw new TypeError(e);
}
function _ow(t, e = "expected all items to be functions, instead received the following types: ") {
  if (!t.every(n => typeof n == "function")) {
    const n = t.map(i => typeof i == "function" ? `function ${i.name || "unnamed"}()` : typeof i).join(", ");
    throw new TypeError(`${e}[${n}]`);
  }
}
function bow(t) {
  const e = Array.isArray(t[0]) ? t[0] : t;
  return _ow(e, "createSelector expects all input-selectors to be functions, but received the following types: "), e;
}
function hav(t, e) {
  const n = [],
    {
      length: i
    } = t;
  for (let r = 0; r < i; r++) n.push(t[r].apply(null, e));
  return n;
}
function yow(t) {
  let e;
  return {
    get(n) {
      return e && t(e.key, n) ? e.value : P5i;
    },
    put(n, i) {
      e = {
        key: n,
        value: i
      };
    },
    getEntries() {
      return e ? [e] : [];
    },
    clear() {
      e = void 0;
    }
  };
}
function Sow(t, e) {
  let n = [];
  function i(a) {
    const l = n.findIndex(c => e(a, c.key));
    if (l > -1) {
      const c = n[l];
      return l > 0 && (n.splice(l, 1), n.unshift(c)), c.value;
    }
    return P5i;
  }
  function r(a, l) {
    i(a) === P5i && (n.unshift({
      key: a,
      value: l
    }), n.length > t && n.pop());
  }
  function s() {
    return n;
  }
  function o() {
    n = [];
  }
  return {
    get: i,
    put: r,
    getEntries: s,
    clear: o
  };
}
function kow(t) {
  return function (n, i) {
    if (n === null || i === null || n.length !== i.length) return !1;
    const {
      length: r
    } = n;
    for (let s = 0; s < r; s++) if (!t(n[s], i[s])) return !1;
    return !0;
  };
}
function wow(t, e) {
  const n = typeof e == "object" ? e : {
      equalityCheck: e
    },
    {
      equalityCheck: i = vav,
      maxSize: r = 1,
      resultEqualityCheck: s
    } = n,
    o = kow(i);
  let a = 0;
  const l = r <= 1 ? yow(o) : Sow(r, o);
  function c() {
    let u = l.get(arguments);
    if (u === P5i) {
      if (u = t.apply(null, arguments), a++, s) {
        const h = l.getEntries().find(p => s(p.value, u));
        h && (u = h.value, a !== 0 && a--);
      }
      l.put(arguments, u);
    }
    return u;
  }
  return c.clearCache = () => {
    l.clear(), c.resetResultsCount();
  }, c.resultsCount = () => a, c.resetResultsCount = () => {
    a = 0;
  }, c;
}
function axs() {
  return {
    s: yav,
    v: void 0,
    o: null,
    p: null
  };
}
function Cow(t) {
  return t instanceof oql ? t.deref() : t;
}
function Tow(t, e = {}) {
  let n = axs();
  const {
    resultEqualityCheck: i
  } = e;
  let r,
    s = 0;
  function o() {
    let a = n;
    const {
      length: l
    } = arguments;
    for (let d = 0, h = l; d < h; d++) {
      const p = arguments[d];
      if (typeof p == "function" || typeof p == "object" && p !== null) {
        let f = a.o;
        f === null && (a.o = f = new WeakMap());
        const g = f.get(p);
        g === void 0 ? (a = axs(), f.set(p, a)) : a = g;
      } else {
        let f = a.p;
        f === null && (a.p = f = new Map());
        const g = f.get(p);
        g === void 0 ? (a = axs(), f.set(p, a)) : a = g;
      }
    }
    const c = a;
    let u;
    if (a.s === aql) u = a.v;else if (u = t.apply(null, arguments), s++, i) {
      const d = Cow(r);
      d != null && i(d, u) && (u = d, s !== 0 && s--), r = typeof u == "object" && u !== null || typeof u == "function" ? new oql(u) : u;
    }
    return c.s = aql, c.v = u, u;
  }
  return o.clearCache = () => {
    n = axs(), o.resetResultsCount();
  }, o.resultsCount = () => s, o.resetResultsCount = () => {
    s = 0;
  }, o;
}
function Eow(t, ...e) {
  const n = typeof t == "function" ? {
      memoize: t,
      memoizeOptions: e
    } : t,
    i = (...r) => {
      let s = 0,
        o = 0,
        a,
        l = {},
        c = r.pop();
      typeof c == "object" && (l = c, c = r.pop()), vow(c, `createSelector expects an output function after the inputs, but received: [${typeof c}]`);
      const u = {
          ...n,
          ...l
        },
        {
          memoize: d,
          memoizeOptions: h = [],
          argsMemoize: p = Tow,
          argsMemoizeOptions: f = []
        } = u,
        g = sql(h),
        _ = sql(f),
        b = bow(r),
        y = d(function () {
          return s++, c.apply(null, arguments);
        }, ...g);
      let S = !0;
      const k = p(function () {
        o++;
        const T = hav(b, arguments);
        if (a = y.apply(null, T), process.env.NODE_ENV !== "production") {
          const {
              devModeChecks: I = {}
            } = u,
            {
              identityFunctionCheck: A,
              inputStabilityCheck: P
            } = gav(S, I);
          if (A.shouldRun && A.run(c, T, a), P.shouldRun) {
            const M = hav(b, arguments);
            P.run({
              inputSelectorResults: T,
              inputSelectorResultsCopy: M
            }, {
              memoize: d,
              memoizeOptions: g
            }, arguments);
          }
          S && (S = !1);
        }
        return a;
      }, ..._);
      return Object.assign(k, {
        resultFunc: c,
        memoizedResultFunc: y,
        dependencies: b,
        dependencyRecomputations: () => o,
        resetDependencyRecomputations: () => {
          o = 0;
        },
        lastResult: () => a,
        recomputations: () => s,
        resetRecomputations: () => {
          s = 0;
        },
        memoize: d,
        argsMemoize: p
      });
    };
  return Object.assign(i, {
    withTypes: () => i
  }), i;
}
var pav,
  mav,
  fav,
  P5i,
  sql,
  gav,
  vav,
  _av,
  bav,
  oql,
  yav,
  aql,
  Iow = L({
    "reselect.mjs"() {
      E(), pav = (t, e, n) => {
        if (e.length === 1 && e[0] === n) {
          let i = !1;
          try {
            const r = {};
            t(r) === r && (i = !0);
          } catch {}
          if (i) {
            let r;
            try {
              throw new Error();
            } catch (s) {
              ({
                stack: r
              } = s);
            }
            console.warn(`The result function returned its own inputs without modification. e.g
\`createSelector([state => state.todos], todos => todos)\`
This could lead to inefficient memoization and unnecessary re-renders.
Ensure transformation logic is in the result function, and extraction logic is in the input selectors.`, {
              stack: r
            });
          }
        }
      }, mav = (t, e, n) => {
        const {
            memoize: i,
            memoizeOptions: r
          } = e,
          {
            inputSelectorResults: s,
            inputSelectorResultsCopy: o
          } = t,
          a = i(() => ({}), ...r);
        if (!(a.apply(null, s) === a.apply(null, o))) {
          let c;
          try {
            throw new Error();
          } catch (u) {
            ({
              stack: c
            } = u);
          }
          console.warn(`An input selector returned a different result when passed same arguments.
This means your output selector will likely run more frequently than intended.
Avoid returning a new reference inside your input selector, e.g.
\`createSelector([state => state.todos.map(todo => todo.id)], todoIds => todoIds.length)\``, {
            arguments: n,
            firstInputs: s,
            secondInputs: o,
            stack: c
          });
        }
      }, fav = {
        inputStabilityCheck: "once",
        identityFunctionCheck: "once"
      }, P5i = Symbol("NOT_FOUND"), sql = t => Array.isArray(t) ? t : [t], gav = (t, e) => {
        const {
          identityFunctionCheck: n,
          inputStabilityCheck: i
        } = {
          ...fav,
          ...e
        };
        return {
          identityFunctionCheck: {
            shouldRun: n === "always" || n === "once" && t,
            run: pav
          },
          inputStabilityCheck: {
            shouldRun: i === "always" || i === "once" && t,
            run: mav
          }
        };
      }, vav = (t, e) => t === e, _av = class {
        constructor(t) {
          this.value = t;
        }
        deref() {
          return this.value;
        }
      }, bav = () => typeof WeakRef > "u" ? _av : WeakRef, oql = bav(), yav = 0, aql = 1;
    }
  }),
  lql,
  Sav,
  kav,
  xow,
  Aow = L({
    "createSelectorMemoized.mjs"() {
      E(), MKe(), Iow(), lql = {
        maxSize: 1,
        equalityCheck: Object.is
      }, Sav = Eow({
        memoize: wow,
        memoizeOptions: lql
      }), kav = t => {
        const e = t?.memoizeOptions;
        let n = t;
        return t !== void 0 && (t.memoize !== void 0 ? e === void 0 && (n = {
          ...t,
          memoizeOptions: void 0
        }) : typeof e == "object" && e !== null && !Array.isArray(e) && (n = {
          ...t,
          memoizeOptions: {
            ...lql,
            ...e
          }
        })), (...i) => {
          const r = new WeakMap();
          let s = 1;
          const o = i[i.length - 1],
            a = i.length === 1 ? [d => d, o] : i,
            l = a.length - 1,
            c = o.length === 0 ? 0 : o.length - l;
          if (c < 0 || c > 3) throw new Error(process.env.NODE_ENV !== "production" ? "Unsupported number of arguments" : PKe(2));
          return (d, h, p, f) => {
            let g = d.__cacheKey__;
            g || (g = {
              id: s
            }, d.__cacheKey__ = g, s += 1);
            let _ = r.get(g);
            if (!_) {
              let b = a;
              const y = [void 0, void 0, void 0];
              switch (c) {
                case 0:
                  break;
                case 1:
                  {
                    b = [...a.slice(0, -1), () => y[0], o];
                    break;
                  }
                case 2:
                  {
                    b = [...a.slice(0, -1), () => y[0], () => y[1], o];
                    break;
                  }
                default:
                  {
                    b = [...a.slice(0, -1), () => y[0], () => y[1], () => y[2], o];
                    break;
                  }
              }
              n && (b = [...b, n]), _ = Sav(...b), _.selectorArgs = y, r.set(g, _);
            }
            switch (c) {
              case 3:
                _.selectorArgs[2] = f;
              case 2:
                _.selectorArgs[1] = p;
              case 1:
                _.selectorArgs[0] = h;
              case 0:
              default:
            }
            switch (c) {
              case 0:
                return _(d);
              case 1:
                return _(d, h);
              case 2:
                return _(d, h, p);
              default:
                return _(d, h, p, f);
            }
          };
        };
      }, xow = kav();
    }
  });
import * as Row from "./react-runtime/react/esm-index-production.js";
var lxs,
  cql = L({
    "shim.js"() {
      E(), lxs = Row.useSyncExternalStore;
    }
  });
import * as M5i from "./react-runtime/react/esm-index-production.js";
function Pow(t, e) {
  return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
}
function Mow(t, e, n, i, r) {
  const s = Tav(null);
  let o;
  s.current === null ? (o = {
    hasValue: !1,
    value: null
  }, s.current = o) : o = s.current;
  const a = Iav(function () {
      function c(f) {
        if (!u) {
          if (u = !0, d = f, f = i(f), r !== void 0 && o.hasValue) {
            const b = o.value;
            if (r(b, f)) return h = b;
          }
          return h = f;
        }
        const g = h;
        if (wav(d, f)) return g;
        const _ = i(f);
        return r !== void 0 && r(g, _) ? (d = f, g) : (d = f, h = _);
      }
      let u = !1,
        d,
        h;
      const p = n === void 0 ? null : n;
      return [function () {
        return c(e());
      }, p === null ? void 0 : function () {
        return c(p());
      }];
    }, [e, n, i, r]),
    l = Cav(t, a[0], a[1]);
  return Eav(function () {
    o.hasValue = !0, o.value = l;
  }, [l]), xav(l), l;
}
var wav,
  Cav,
  Tav,
  Eav,
  Iav,
  xav,
  Dow = L({
    "with-selector.js"() {
      E(), wav = typeof Object.is == "function" ? Object.is : Pow, Cav = M5i.useSyncExternalStore, Tav = M5i.useRef, Eav = M5i.useEffect, Iav = M5i.useMemo, xav = M5i.useDebugValue;
    }
  });
import * as Now from "./react-runtime/react/esm-index-production.js";
function Aav(t, e, n, i, r) {
  return Pav(t, e, n, i, r);
}
function Low(t, e, n, i, r) {
  const s = Now.useCallback(() => e(t.getSnapshot(), n, i, r), [t, e, n, i, r]);
  return lxs(t.subscribe, s, s);
}
function Oow(t, e, n, i, r) {
  const s = crw();
  if (!s) return Low(t, e, n, i, r);
  const o = s.syncIndex;
  s.syncIndex += 1;
  let a;
  return s.didInitialize ? (a = s.syncHooks[o], (a.store !== t || a.selector !== e || !Object.is(a.a1, n) || !Object.is(a.a2, i) || !Object.is(a.a3, r)) && (a.store !== t && (s.didChangeStore = !0), a.store = t, a.selector = e, a.a1 = n, a.a2 = i, a.a3 = r, a.value = e(t.getSnapshot(), n, i, r))) : (a = {
    store: t,
    selector: e,
    a1: n,
    a2: i,
    a3: r,
    value: e(t.getSnapshot(), n, i, r)
  }, s.syncHooks.push(a)), a.value;
}
function Fow(t, e, n, i, r) {
  return Mow(t.subscribe, t.getSnapshot, t.getSnapshot, s => e(s, n, i, r));
}
var Rav,
  Pav,
  uql = L({
    "useStore.mjs"() {
      E(), cql(), Dow(), WGl(), XWl(), Rav = HGl(19), Pav = Rav ? Oow : Fow, urw({
        before(t) {
          t.syncIndex = 0, t.didInitialize || (t.syncTick = 1, t.syncHooks = [], t.didChangeStore = !0, t.getSnapshot = () => {
            let e = !1;
            for (let n = 0; n < t.syncHooks.length; n += 1) {
              const i = t.syncHooks[n],
                r = i.selector(i.store.state, i.a1, i.a2, i.a3);
              Object.is(i.value, r) || (e = !0, i.value = r);
            }
            return e && (t.syncTick += 1), t.syncTick;
          });
        },
        after(t) {
          t.syncHooks.length > 0 && (t.didChangeStore && (t.didChangeStore = !1, t.subscribe = e => {
            const n = new Set();
            for (const r of t.syncHooks) n.add(r.store);
            const i = [];
            for (const r of n) i.push(r.subscribe(e));
            return () => {
              for (const r of i) r();
            };
          }), lxs(t.subscribe, t.getSnapshot, t.getSnapshot));
        }
      });
    }
  }),
  Mav,
  Dav = L({
    "Store.mjs"() {
      E(), uql(), Mav = class {
        static create(t) {
          return new this(t);
        }
        constructor(t) {
          this.state = t, this.listeners = new Set(), this.updateTick = 0;
        }
        subscribe = t => (this.listeners.add(t), () => {
          this.listeners.delete(t);
        });
        getSnapshot = () => this.state;
        setState(t) {
          if (this.state === t) return;
          this.state = t, this.updateTick += 1;
          const e = this.updateTick;
          for (const n of this.listeners) {
            if (e !== this.updateTick) return;
            n(t);
          }
        }
        update(t) {
          for (const e in t) if (!Object.is(this.state[e], t[e])) {
            this.setState({
              ...this.state,
              ...t
            });
            return;
          }
        }
        set(t, e) {
          Object.is(this.state[t], e) || this.setState({
            ...this.state,
            [t]: e
          });
        }
        notifyAll() {
          const t = {
            ...this.state
          };
          this.setState(t);
        }
        use(t, e, n, i) {
          return Aav(this, t, e, n, i);
        }
      };
    }
  });
import * as cJt from "./react-runtime/react/esm-index-production.js";
var cxs,
  Bow = L({
    "ReactStore.mjs"() {
      "use client";

      E(), Dav(), uql(), oce(), QV(), Nye(), cxs = class extends Mav {
        constructor(t, e = {}, n) {
          super(t), this.context = e, this.selectors = n;
        }
        useSyncedValue(t, e) {
          cJt.useDebugValue(t);
          const n = this;
          sw(() => {
            n.state[t] !== e && n.set(t, e);
          }, [n, t, e]);
        }
        useSyncedValueWithCleanup(t, e) {
          const n = this;
          sw(() => (n.state[t] !== e && n.set(t, e), () => {
            n.set(t, void 0);
          }), [n, t, e]);
        }
        useSyncedValues(t) {
          const e = this;
          if (process.env.NODE_ENV !== "production") {
            cJt.useDebugValue(t, s => Object.keys(s));
            const i = cJt.useRef(Object.keys(t)).current,
              r = Object.keys(t);
            (i.length !== r.length || i.some((s, o) => s !== r[o])) && console.error("ReactStore.useSyncedValues expects the same prop keys on every render. Keys should be stable.");
          }
          const n = Object.values(t);
          sw(() => {
            e.update(t);
          }, [e, ...n]);
        }
        useControlledProp(t, e) {
          cJt.useDebugValue(t);
          const n = this,
            i = e !== void 0;
          if (sw(() => {
            i && !Object.is(n.state[t], e) && n.setState({
              ...n.state,
              [t]: e
            });
          }, [n, t, e, i]), process.env.NODE_ENV !== "production") {
            const r = this.controlledValues ??= new Map();
            r.has(t) || r.set(t, i);
            const s = r.get(t);
            s !== void 0 && s !== i && console.error(`A component is changing the ${i ? "" : "un"}controlled state of ${t.toString()} to be ${i ? "un" : ""}controlled. Elements should not switch from uncontrolled to controlled (or vice versa).`);
          }
        }
        select(t, e, n, i) {
          const r = this.selectors[t];
          return r(this.state, e, n, i);
        }
        useState(t, e, n, i) {
          return cJt.useDebugValue(t), Aav(this, this.selectors[t], e, n, i);
        }
        useContextCallback(t, e) {
          cJt.useDebugValue(t);
          const n = lx(e ?? Rut);
          this.context[t] = n;
        }
        useStateSetter(t) {
          const e = cJt.useRef(void 0);
          return e.current === void 0 && (e.current = n => {
            this.set(t, n);
          }), e.current;
        }
        observe(t, e) {
          let n;
          typeof t == "function" ? n = t : n = this.selectors[t];
          let i = n(this.state);
          return e(i, i, this), this.subscribe(r => {
            const s = n(r);
            if (!Object.is(i, s)) {
              const o = i;
              i = s, e(s, o, this);
            }
          });
        }
      };
    }
  });
import "./react-runtime/react/esm-index-production.js";
import "./react-runtime/react-dom/esm-index-production.js";
import "./react-runtime/react/esm-jsx-runtime-production.js";
var Uow = L({
    "StoreInspector.mjs"() {
      "use client";

      E(), bU(), cql(), QTe(), iJt(), oce(), Out(), QV(), Put(), Nye();
    }
  }),
  dql = L({
    "index.mjs"() {
      E(), gow(), Aow(), uql(), Dav(), Bow(), Uow();
    }
  }),
  hql = L({
    "utils.mjs"() {
      E(), Nut(), C5i(), JLn(), xGl(), DGl();
    }
  }),
  Nav,
  pql,
  Lav = L({
    "FloatingRootStore.mjs"() {
      E(), dql(), bov(), hql(), Nav = {
        open: t => t.open,
        transitionStatus: t => t.transitionStatus,
        domReferenceElement: t => t.domReferenceElement,
        referenceElement: t => t.positionReference ?? t.referenceElement,
        floatingElement: t => t.floatingElement,
        floatingId: t => t.floatingId
      }, pql = class extends cxs {
        constructor(t) {
          const {
            syncOnly: e,
            nested: n,
            onOpenChange: i,
            triggerElements: r,
            ...s
          } = t;
          super({
            ...s,
            positionReference: s.referenceElement,
            domReferenceElement: s.referenceElement
          }, {
            onOpenChange: i,
            dataRef: {
              current: {}
            },
            events: _ov(),
            nested: n,
            triggerElements: r
          }, Nav), this.syncOnly = e;
        }
        syncOpenEvent = (t, e) => {
          (!t || !this.state.open || e != null && wrw(e)) && (this.context.dataRef.current.openEvent = t ? e : void 0);
        };
        dispatchOpenChange = (t, e) => {
          this.syncOpenEvent(t, e.event);
          const n = {
            open: t,
            reason: e.reason,
            nativeEvent: e.event,
            nested: this.context.nested,
            triggerElement: e.trigger
          };
          this.context.events.emit("openchange", n);
        };
        setOpen = (t, e) => {
          if (this.syncOnly) {
            this.context.onOpenChange?.(t, e);
            return;
          }
          this.dispatchOpenChange(t, e), this.context.onOpenChange?.(t, e);
        };
      };
    }
  });
import * as jow from "./react-runtime/react/esm-index-production.js";
function $ow(t) {
  const {
      popupStore: e,
      treatPopupAsFloatingElement: n = !1,
      floatingRootContext: i,
      floatingId: r,
      nested: s,
      onOpenChange: o
    } = t,
    a = e.useState("open"),
    l = e.useState("activeTriggerElement"),
    c = e.useState(n ? "popupElement" : "positionerElement"),
    u = e.context.triggerElements,
    d = o,
    h = jow.useRef(null);
  i === void 0 && h.current === null && (h.current = new pql({
    open: a,
    transitionStatus: void 0,
    referenceElement: l,
    floatingElement: c,
    triggerElements: u,
    onOpenChange: d,
    floatingId: r,
    syncOnly: !0,
    nested: s
  }));
  const p = i ?? h.current;
  return e.useSyncedValue("floatingId", r), sw(() => {
    const f = {
      open: a,
      floatingId: r,
      referenceElement: l,
      floatingElement: c
    };
    JD(l) && (f.domReferenceElement = l), p.state.positionReference === p.state.referenceElement && (f.positionReference = l), p.update(f);
  }, [a, r, l, c, p]), p.context.onOpenChange = d, p.context.nested = s, p;
}
var How = L({
  "useSyncedFloatingRootContext.mjs"() {
    "use client";

    E(), QV(), bU(), Lav();
  }
});
import * as Oav from "./react-runtime/react/esm-index-production.js";
function Wow(t, e = !1, n = !1, i = !1) {
  const [r, s] = Oav.useState(t && e ? "idle" : void 0),
    [o, a] = Oav.useState(t && !i);
  return t && !o && (a(!0), s("starting")), !t && o && r !== "ending" && !n && s("ending"), !t && !o && r === "ending" && s(void 0), sw(() => {
    if (!t && o && r !== "ending" && n) {
      const l = xKe.request(() => {
        s("ending");
      });
      return () => {
        xKe.cancel(l);
      };
    }
  }, [t, o, r, n]), sw(() => {
    if (!t || e) return;
    const l = xKe.request(() => {
      s(void 0);
    });
    return () => {
      xKe.cancel(l);
    };
  }, [e, t]), sw(() => {
    if (!t || !e) return;
    t && o && r !== "idle" && s("starting");
    const l = xKe.request(() => {
      s("idle");
    });
    return () => {
      xKe.cancel(l);
    };
  }, [e, t, o, r]), {
    mounted: o,
    setMounted: a,
    transitionStatus: r
  };
}
var Gow = L({
  "useTransitionStatus.mjs"() {
    "use client";

    E(), QV(), Out();
  }
});
import * as Fav from "./react-runtime/react-dom/esm-index-production.js";
function qow(t) {
  if (!D5i) {
    const e = [];
    D5i = e, queueMicrotask(() => {
      D5i = null, Fav.flushSync(() => {
        for (const n of e) n();
      });
    });
  }
  D5i.push(t);
}
function uxs(t, e = !1, n = !1) {
  const i = b5i();
  return lx((r, s = null) => {
    i.cancel();
    const o = But(t);
    if (o == null) return;
    const a = o,
      l = () => {
        if (!n) {
          Fav.flushSync(r);
          return;
        }
        qow(() => {
          s?.aborted || r();
        });
      };
    if (typeof a.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      r();
      return;
    }
    function c() {
      Promise.all(a.getAnimations().map(u => u.finished)).then(() => {
        s?.aborted || l();
      }, () => {
        if (s?.aborted) return;
        if (a.getAnimations().some(d => d.pending || d.playState !== "finished")) {
          c();
          return;
        }
        l();
      });
    }
    if (e) {
      const u = uGl;
      if (!a.hasAttribute(u)) {
        i.request(c);
        return;
      }
      const d = new MutationObserver(() => {
        a.hasAttribute(u) || (d.disconnect(), c());
      });
      d.observe(a, {
        attributes: !0,
        attributeFilter: [u]
      }), s?.addEventListener("abort", () => d.disconnect(), {
        once: !0
      });
      return;
    }
    i.request(c);
  });
}
var D5i,
  dxs = L({
    "useAnimationsFinished.mjs"() {
      "use client";

      E(), Out(), oce(), kov(), mrv(), D5i = null;
    }
  });
import * as zow from "./react-runtime/react/esm-index-production.js";
function Bav(t) {
  const {
      enabled: e = !0,
      open: n,
      ref: i,
      batch: r = !1,
      onComplete: s
    } = t,
    o = lx(s),
    a = uxs(i, n, r);
  zow.useEffect(() => {
    if (!e) return;
    const l = new AbortController();
    return a(o, l.signal), () => {
      l.abort();
    };
  }, [e, n, o, a]);
}
var Uav = L({
  "useOpenChangeComplete.mjs"() {
    "use client";

    E(), oce(), dxs();
  }
});
import * as jav from "./react-runtime/react/esm-index-production.js";
import "./react-runtime/react-dom/esm-index-production.js";
function Vow(t) {
  return e => e === "touch" ? t.current : !0;
}
function Kow(t, e = !1) {
  const n = QIs(),
    i = A5i() != null,
    r = EKe(() => t(n, i)).current;
  return $ow({
    popupStore: r,
    treatPopupAsFloatingElement: e,
    floatingRootContext: r.state.floatingRootContext,
    floatingId: n,
    nested: i,
    onOpenChange: r.setOpen
  }), r;
}
function Yow({
  handle: t,
  store: e
}) {
  return sw(() => t.attachStore(e), [t, e]), null;
}
function $av(t) {
  const e = t.context.triggerElements.size;
  t.select("open") && t.state.triggerCount !== e && t.set("triggerCount", e);
}
function Xow(t, e) {
  const n = jav.useRef(null);
  return lx(i => {
    const r = n.current;
    if (r !== null) {
      if (r.element === i && r.store === e && r.id === t) return;
      n.current = null;
      const s = r.store;
      s.context.triggerElements.getById(r.id) === r.element && (s.context.triggerElements.delete(r.id), $av(s));
    }
    i !== null && t !== void 0 && (n.current = {
      store: e,
      id: t,
      element: i
    }, e.context.triggerElements.add(t, i), $av(e));
  });
}
function Qow(t, e, n, i = !1) {
  let r = t.preventUnmountingOnClose;
  e ? r = !1 : i && (r = !0);
  const s = n?.id ?? null;
  let o = t.activeTriggerId,
    a = t.activeTriggerElement;
  return (s || e) && (o = s, a = n ?? null), {
    open: e,
    preventUnmountingOnClose: r,
    activeTriggerId: o,
    activeTriggerElement: a
  };
}
function Zow(t) {
  let e = !1;
  return t.preventUnmountOnClose = () => {
    e = !0;
  }, () => e;
}
function Jow(t, e, n, i) {
  const r = n.useState("isMountedByTrigger", t),
    s = Xow(t, n),
    o = lx(l => {
      const c = n.select("open"),
        u = n.select("activeTriggerId");
      if (u === t) {
        const d = {
          activeTriggerElement: l,
          ...(c ? i : null)
        };
        n.update(d);
        return;
      }
      if (u == null && c) {
        const d = {
          activeTriggerId: t ?? null,
          activeTriggerElement: l,
          ...i
        };
        n.update(d);
      }
    }),
    a = lx(l => {
      s(l), l && o(l);
    });
  return sw(() => (a(e.current), () => a(null)), [a, e, n, t]), sw(() => {
    if (r) {
      const l = {
        activeTriggerElement: e.current,
        ...i
      };
      n.update(l);
    }
  }, [r, n, e, ...Object.values(i)]), {
    registerTrigger: a,
    isMountedByThisTrigger: r
  };
}