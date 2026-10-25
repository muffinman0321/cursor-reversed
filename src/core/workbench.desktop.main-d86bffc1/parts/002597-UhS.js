function UhS(e, t) {
  const n = $At(e, !0, t === "fixed"),
    i = n.top + e.clientTop,
    r = n.left + e.clientLeft,
    s = gtn(e),
    o = e.clientWidth * s.x,
    a = e.clientHeight * s.y,
    c = r * s.x,
    l = i * s.y;
  return {
    width: o,
    height: a,
    x: c,
    y: l
  };
}
function ram(e, t, n) {
  let i;
  if (t === "viewport" || t === "layoutViewport") i = BhS(e, n, t);else if (t === "document") i = OhS(XWe(e));else if (jA(t)) i = UhS(t, n);else {
    const r = nam(e);
    i = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return Owr(i);
}
function $hS(e, t) {
  const n = t.get(e);
  if (n) return n;
  let i = XVn(e, [], !1).filter(a => jA(a) && Kz(a) !== "body"),
    r = null;
  const s = sce(e).position === "fixed";
  let o = s ? wat(e) : e;
  for (; jA(o) && !kat(o);) {
    const a = sce(o),
      c = gla(o),
      l = r ? r.position : s ? "fixed" : "";
    !c && (l === "fixed" || l === "absolute" && a.position === "static") ? i = i.filter(h => h !== o) : r = a, o = wat(o);
  }
  return t.set(e, i), i;
}
function HhS(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: i,
    strategy: r
  } = e;
  const o = [...(n === "clippingAncestors" ? Awr(t) ? [] : $hS(t, this._c) : [].concat(n)), i],
    a = ram(t, o[0], r);
  let c = a.top,
    l = a.right,
    u = a.bottom,
    h = a.left;
  for (let p = 1; p < o.length; p++) {
    const g = ram(t, o[p], r);
    c = eGe(g.top, c), l = dtn(g.right, l), u = dtn(g.bottom, u), h = eGe(g.left, h);
  }
  return {
    width: l - h,
    height: u - c,
    x: h,
    y: c
  };
}
function WhS(e) {
  const {
    width: t,
    height: n
  } = tam(e);
  return {
    width: t,
    height: n
  };
}
function GhS(e, t, n) {
  const i = QF(t),
    r = XWe(t),
    s = n === "fixed",
    o = $At(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = tGe(0);
  if ((i || !s) && ((Kz(t) !== "body" || YVn(r)) && (a = Rwr(t)), i)) {
    const p = $At(t, !0, s, t);
    c.x = p.x + t.clientLeft, c.y = p.y + t.clientTop;
  }
  !i && r && (c.x = Gwr(r));
  const l = r && !i && !s ? iam(r, a) : tGe(0),
    u = o.left + a.scrollLeft - c.x - l.x,
    h = o.top + a.scrollTop - c.y - l.y;
  return {
    x: u,
    y: h,
    width: o.width,
    height: o.height
  };
}
function Xla(e) {
  return sce(e).position === "static";
}
function sam(e, t) {
  if (!QF(e) || sce(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return XWe(e) === n && (n = n.ownerDocument.body), n;
}
function oam(e, t) {
  const n = V4(e);
  if (Awr(e)) return n;
  if (!QF(e)) {
    let r = wat(e);
    for (; r && !kat(r);) {
      if (jA(r) && !Xla(r)) return r;
      r = wat(r);
    }
    return n;
  }
  let i = sam(e, t);
  for (; i && tuS(i) && Xla(i);) i = sam(i, t);
  return i && kat(i) && Xla(i) && !gla(i) ? n : i || ruS(e) || n;
}
var jhS = async function (e) {
  const t = this.getOffsetParent || oam,
    n = this.getDimensions,
    i = await n(e.floating);
  return {
    reference: GhS(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function VhS(e) {
  return sce(e).direction === "rtl";
}
var qhS = {
  convertOffsetParentRelativeRectToViewportRelativeRect: LhS,
  getDocumentElement: XWe,
  getClippingRect: HhS,
  getOffsetParent: oam,
  getElementRects: jhS,
  getClientRects: NhS,
  getDimensions: WhS,
  getScale: gtn,
  isElement: jA,
  isRTL: VhS
};
function aam(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function zhS(e, t, n) {
  let i = null,
    r;
  const s = XWe(e);
  function o() {
    var u;
    clearTimeout(r), (u = i) == null || u.disconnect(), i = null;
  }
  function a(u, h) {
    u === void 0 && (u = !1), h === void 0 && (h = 1), o();
    const p = e.getBoundingClientRect(),
      {
        left: g,
        top: f,
        width: v,
        height: b
      } = p;
    if (u || t(), !v || !b) return;
    const y = Lwr(f),
      w = Lwr(s.clientWidth - (g + v)),
      E = Lwr(s.clientHeight - (f + b)),
      x = Lwr(g),
      M = {
        rootMargin: -y + "px " + -w + "px " + -E + "px " + -x + "px",
        threshold: eGe(0, dtn(1, h)) || 1
      };
    let D = !0;
    function L(O) {
      const F = O[0].intersectionRatio;
      if (!aam(p, e.getBoundingClientRect())) return a();
      if (F !== h) {
        if (!D) return a();
        F ? a(!1, F) : r = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      D = !1;
    }
    try {
      i = new IntersectionObserver(L, {
        ...M,
        root: s.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(L, M);
    }
    i.observe(e);
  }
  const c = V4(e),
    l = () => a(n);
  return c.addEventListener("resize", l), a(!0), () => {
    c.removeEventListener("resize", l), o();
  };
}
function cam(e, t, n, i) {
  i === void 0 && (i = {});
  const {
      ancestorScroll: r = !0,
      ancestorResize: s = !0,
      elementResize: o = typeof ResizeObserver == "function",
      layoutShift: a = typeof IntersectionObserver == "function",
      animationFrame: c = !1
    } = i,
    l = Yla(e),
    u = r || s ? [...(l ? XVn(l) : []), ...(t ? XVn(t) : [])] : [];
  u.forEach(y => {
    r && y.addEventListener("scroll", n), s && y.addEventListener("resize", n);
  });
  const h = l && a ? zhS(l, n, s) : null;
  let p = -1,
    g = null;
  o && (g = new ResizeObserver(y => {
    let [w] = y;
    w && w.target === l && g && t && (g.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var E;
      (E = g) == null || E.observe(t);
    })), n();
  }), l && !c && g.observe(l), t && g.observe(t));
  let f,
    v = c ? $At(e) : null;
  c && b();
  function b() {
    const y = $At(e);
    v && !aam(v, y) && n(), v = y, f = requestAnimationFrame(b);
  }
  return n(), () => {
    var y;
    u.forEach(w => {
      r && w.removeEventListener("scroll", n), s && w.removeEventListener("resize", n);
    }), h?.(), (y = g) == null || y.disconnect(), g = null, c && cancelAnimationFrame(f);
  };
}
var KhS = xhS,
  YhS = AhS,
  XhS = EhS,
  ZhS = MhS,
  QhS = RhS,
  JhS = (e, t, n) => {
    const i = new Map(),
      r = n ?? {},
      s = {
        ...qhS,
        ...r.platform,
        _c: i
      };
    return ThS(e, t, {
      ...r,
      platform: s
    });
  };
import * as AQ from "./react-runtime/react/esm-index-production.js";
import { useLayoutEffect as epS } from "./react-runtime/react/esm-index-production.js";
import * as tpS from "./react-runtime/react-dom/esm-index-production.js";
var npS = typeof document < "u",
  ipS = function () {},
  jwr = npS ? epS : ipS;
function Vwr(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, i, r;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length) return !1;
      for (i = n; i-- !== 0;) if (!Vwr(e[i], t[i])) return !1;
      return !0;
    }
    if (r = Object.keys(e), n = r.length, n !== Object.keys(t).length) return !1;
    for (i = n; i-- !== 0;) if (!{}.hasOwnProperty.call(t, r[i])) return !1;
    for (i = n; i-- !== 0;) {
      const s = r[i];
      if (!(s === "_owner" && e.$$typeof) && !Vwr(e[s], t[s])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function lam(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function uam(e, t) {
  const n = lam(e);
  return Math.round(t * n) / n;
}
function Zla(e) {
  const t = AQ.useRef(e);
  return jwr(() => {
    t.current = e;
  }), t;
}
function rpS(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: i = [],
      platform: r,
      elements: {
        reference: s,
        floating: o
      } = {},
      transform: a = !0,
      whileElementsMounted: c,
      open: l
    } = e,
    [u, h] = AQ.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1
    }),
    [p, g] = AQ.useState(i);
  Vwr(p, i) || g(i);
  const [f, v] = AQ.useState(null),
    [b, y] = AQ.useState(null),
    w = AQ.useCallback(Z => {
      Z !== M.current && (M.current = Z, v(Z));
    }, []),
    E = AQ.useCallback(Z => {
      Z !== D.current && (D.current = Z, y(Z));
    }, []),
    x = s || f,
    A = o || b,
    M = AQ.useRef(null),
    D = AQ.useRef(null),
    L = AQ.useRef(u),
    O = c != null,
    F = Zla(c),
    H = Zla(r),
    B = Zla(l),
    G = AQ.useCallback(() => {
      if (!M.current || !D.current) return;
      const Z = {
        placement: t,
        strategy: n,
        middleware: p
      };
      H.current && (Z.platform = H.current), JhS(M.current, D.current, Z).then(X => {
        const K = {
          ...X,
          isPositioned: B.current !== !1
        };
        j.current && !Vwr(L.current, K) && (L.current = K, tpS.flushSync(() => {
          h(K);
        }));
      });
    }, [p, t, n, H, B]);
  jwr(() => {
    l === !1 && L.current.isPositioned && (L.current.isPositioned = !1, h(Z => ({
      ...Z,
      isPositioned: !1
    })));
  }, [l]);
  const j = AQ.useRef(!1);
  jwr(() => (j.current = !0, () => {
    j.current = !1;
  }), []), jwr(() => {
    if (x && (M.current = x), A && (D.current = A), x && A) {
      if (F.current) return F.current(x, A, G);
      G();
    }
  }, [x, A, G, F, O]);
  const q = AQ.useMemo(() => ({
      reference: M,
      floating: D,
      setReference: w,
      setFloating: E
    }), [w, E]),
    z = AQ.useMemo(() => ({
      reference: x,
      floating: A
    }), [x, A]),
    Y = AQ.useMemo(() => {
      const Z = {
        position: n,
        left: 0,
        top: 0
      };
      if (!z.floating) return Z;
      const X = uam(z.floating, u.x),
        K = uam(z.floating, u.y);
      return a ? {
        ...Z,
        transform: "translate(" + X + "px, " + K + "px)",
        ...(lam(z.floating) >= 1.5 && {
          willChange: "transform"
        })
      } : {
        position: n,
        left: X,
        top: K
      };
    }, [n, a, z.floating, u.x, u.y]);
  return AQ.useMemo(() => ({
    ...u,
    update: G,
    refs: q,
    elements: z,
    floatingStyles: Y
  }), [u, G, q, z, Y]);
}
var spS = (e, t) => {
    const n = KhS(e);
    return {
      name: n.name,
      fn: n.fn,
      options: [e, t]
    };
  },
  opS = (e, t) => {
    const n = YhS(e);
    return {
      name: n.name,
      fn: n.fn,
      options: [e, t]
    };
  },
  apS = (e, t) => ({
    fn: QhS(e).fn,
    options: [e, t]
  }),
  cpS = (e, t) => {
    const n = XhS(e);
    return {
      name: n.name,
      fn: n.fn,
      options: [e, t]
    };
  },
  lpS = (e, t) => {
    const n = ZhS(e);
    return {
      name: n.name,
      fn: n.fn,
      options: [e, t]
    };
  };
I();
var upS = class {
  attachedStores = [];
  attachedStoreValue = null;
  storeListeners = new Set();
  constructor(e, t, n = !0) {
    this.fallbackStore = e, this.componentName = t, this.throwOnMissingTrigger = n;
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
    if (this.attachedStores.push(e), this.setActiveStore(e), process.env.NODE_ENV !== "production" && this.attachedStores.length > 1) {
      const t = this;
      (t.overlapWarningFrame ??= JWe.create()).request(() => {
        this.attachedStores.length > 1 && console.warn("Base UI: A handle is attached to more than one mounted root at the same time. The most recently mounted root takes over and the previous one stops being controlled by the handle. A handle should be used by a single root that stays mounted for the lifetime of the handle.");
      });
    }
    return () => {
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
    if (t === null) {
      process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.open() was called while no root using this handle is mounted. The call was ignored; mount a root with this handle before opening it imperatively.`);
      return;
    }
    let n;
    if (e) {
      for (let i = this.attachedStores.length - 1; i >= 0 && !n; i -= 1) n = this.attachedStores[i].context.triggerElements.getById(e);
      n ??= this.fallbackStore.context.triggerElements.getById(e);
    }
    if (e && !n) {
      if (this.throwOnMissingTrigger) throw new Error(process.env.NODE_ENV !== "production" ? `Base UI: ${this.componentName}Handle.open() was called with the trigger id "${e}", but no matching trigger is registered with this handle. An anchored popup cannot open without a trigger to anchor to. Pass the id of a mounted ${this.componentName}.Trigger that has this handle set on its "handle" prop.` : Eat(99, this.componentName, e, this.componentName));
      process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.open: No trigger found with id "${e}". The popup will open, but the trigger will not be associated with it.`);
    }
    t.setOpen(!0, q4(gE.imperativeAction, void 0, n));
  }
  closePopup() {
    const e = this.attachedStore;
    if (e === null) {
      process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.close() was called while no root using this handle is mounted. The call was ignored.`);
      return;
    }
    e.setOpen(!1, q4(gE.imperativeAction));
  }
};
I();
import * as dam from "./react-runtime/react/esm-index-production.js";
import "./react-runtime/react-dom/esm-index-production.js";
I();
import * as dpS from "./react-runtime/react/esm-index-production.js";
I(), I(), I();
import * as hpS from "./react-runtime/react/esm-index-production.js";
I();
import * as ppS from "./react-runtime/react/esm-index-production.js";
var Qla = ppS.useSyncExternalStore;
I();
import * as rqn from "./react-runtime/react/esm-index-production.js";
function mpS(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var gpS = typeof Object.is == "function" ? Object.is : mpS,
  fpS = rqn.useSyncExternalStore,
  vpS = rqn.useRef,
  _pS = rqn.useEffect,
  bpS = rqn.useMemo,
  ypS = rqn.useDebugValue;
function SpS(e, t, n, i, r) {
  const s = vpS(null);
  let o;
  s.current === null ? (o = {
    hasValue: !1,
    value: null
  }, s.current = o) : o = s.current;
  const a = bpS(function () {
      function l(f) {
        if (!u) {
          if (u = !0, h = f, f = i(f), r !== void 0 && o.hasValue) {
            const y = o.value;
            if (r(y, f)) return p = y;
          }
          return p = f;
        }
        const v = p;
        if (gpS(h, f)) return v;
        const b = i(f);
        return r !== void 0 && r(v, b) ? (h = f, v) : (h = f, p = b);
      }
      let u = !1,
        h,
        p;
      const g = n === void 0 ? null : n;
      return [function () {
        return l(t());
      }, g === null ? void 0 : function () {
        return l(g());
      }];
    }, [t, n, i, r]),
    c = fpS(e, a[0], a[1]);
  return _pS(function () {
    o.hasValue = !0, o.value = c;
  }, [c]), ypS(c), c;
}
var kpS = Fla(19),
  wpS = kpS ? TpS : EpS;
function ham(e, t, n, i, r) {
  return wpS(e, t, n, i, r);
}
function CpS(e, t, n, i, r) {
  const s = hpS.useCallback(() => t(e.getSnapshot(), n, i, r), [e, t, n, i, r]);
  return Qla(e.subscribe, s, s);
}
LlS({
  before(e) {
    e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
      let t = !1;
      for (let n = 0; n < e.syncHooks.length; n += 1) {
        const i = e.syncHooks[n],
          r = i.selector(i.store.state, i.a1, i.a2, i.a3);
        Object.is(i.value, r) || (t = !0, i.value = r);
      }
      return t && (e.syncTick += 1), e.syncTick;
    });
  },
  after(e) {
    e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = t => {
      const n = new Set();
      for (const r of e.syncHooks) n.add(r.store);
      const i = [];
      for (const r of n) i.push(r.subscribe(t));
      return () => {
        for (const r of i) r();
      };
    }), Qla(e.subscribe, e.getSnapshot, e.getSnapshot));
  }
});
function TpS(e, t, n, i, r) {
  const s = PlS();
  if (!s) return CpS(e, t, n, i, r);
  const o = s.syncIndex;
  s.syncIndex += 1;
  let a;
  return s.didInitialize ? (a = s.syncHooks[o], (a.store !== e || a.selector !== t || !Object.is(a.a1, n) || !Object.is(a.a2, i) || !Object.is(a.a3, r)) && (a.store !== e && (s.didChangeStore = !0), a.store = e, a.selector = t, a.a1 = n, a.a2 = i, a.a3 = r, a.value = t(e.getSnapshot(), n, i, r))) : (a = {
    store: e,
    selector: t,
    a1: n,
    a2: i,
    a3: r,
    value: t(e.getSnapshot(), n, i, r)
  }, s.syncHooks.push(a)), a.value;
}
function EpS(e, t, n, i, r) {
  return SpS(e.subscribe, e.getSnapshot, e.getSnapshot, s => t(s, n, i, r));
}
I();
var IpS = class {
  static create(e) {
    return new this(e);
  }
  constructor(e) {
    this.state = e, this.listeners = new Set(), this.updateTick = 0;
  }
  subscribe = e => (this.listeners.add(e), () => {
    this.listeners.delete(e);
  });
  getSnapshot = () => this.state;
  setState(e) {
    if (this.state === e) return;
    this.state = e, this.updateTick += 1;
    const t = this.updateTick;
    for (const n of this.listeners) {
      if (t !== this.updateTick) return;
      n(e);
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
  use(e, t, n, i) {
    return ham(this, e, t, n, i);
  }
};
I();
import * as HAt from "./react-runtime/react/esm-index-production.js";
var Jla = class extends IpS {
    constructor(e, t = {}, n) {
      super(e), this.context = t, this.selectors = n;
    }
    useSyncedValue(e, t) {
      HAt.useDebugValue(e);
      const n = this;
      nk(() => {
        n.state[e] !== t && n.set(e, t);
      }, [n, e, t]);
    }
    useSyncedValueWithCleanup(e, t) {
      const n = this;
      nk(() => (n.state[e] !== t && n.set(e, t), () => {
        n.set(e, void 0);
      }), [n, e, t]);
    }
    useSyncedValues(e) {
      const t = this;
      if (process.env.NODE_ENV !== "production") {
        HAt.useDebugValue(e, s => Object.keys(s));
        const i = HAt.useRef(Object.keys(e)).current,
          r = Object.keys(e);
        (i.length !== r.length || i.some((s, o) => s !== r[o])) && console.error("ReactStore.useSyncedValues expects the same prop keys on every render. Keys should be stable.");
      }
      const n = Object.values(e);
      nk(() => {
        t.update(e);
      }, [t, ...n]);
    }
    useControlledProp(e, t) {
      HAt.useDebugValue(e);
      const n = this,
        i = t !== void 0;
      if (nk(() => {
        i && !Object.is(n.state[e], t) && n.setState({
          ...n.state,
          [e]: t
        });
      }, [n, e, t, i]), process.env.NODE_ENV !== "production") {
        const r = this.controlledValues ??= new Map();
        r.has(e) || r.set(e, i);
        const s = r.get(e);
        s !== void 0 && s !== i && console.error(`A component is changing the ${i ? "" : "un"}controlled state of ${e.toString()} to be ${i ? "un" : ""}controlled. Elements should not switch from uncontrolled to controlled (or vice versa).`);
      }
    }
    select(e, t, n, i) {
      const r = this.selectors[e];
      return r(this.state, t, n, i);
    }
    useState(e, t, n, i) {
      return HAt.useDebugValue(e), ham(this, this.selectors[e], t, n, i);
    }
    useContextCallback(e, t) {
      HAt.useDebugValue(e);
      const n = j0(t ?? KWe);
      this.context[e] = n;
    }
    useStateSetter(e) {
      const t = HAt.useRef(void 0);
      return t.current === void 0 && (t.current = n => {
        this.set(e, n);
      }), t.current;
    }
    observe(e, t) {
      let n;
      typeof e == "function" ? n = e : n = this.selectors[e];
      let i = n(this.state);
      return t(i, i, this), this.subscribe(r => {
        const s = n(r);
        if (!Object.is(i, s)) {
          const o = i;
          i = s, t(s, o, this);
        }
      });
    }
  },
  xpS = {
    open: e => e.open,
    transitionStatus: e => e.transitionStatus,
    domReferenceElement: e => e.domReferenceElement,
    referenceElement: e => e.positionReference ?? e.referenceElement,
    floatingElement: e => e.floatingElement,
    floatingId: e => e.floatingId
  },
  pam = class extends Jla {
    constructor(e) {
      const {
        syncOnly: t,
        nested: n,
        onOpenChange: i,
        triggerElements: r,
        ...s
      } = e;
      super({
        ...s,
        positionReference: s.referenceElement,
        domReferenceElement: s.referenceElement
      }, {
        onOpenChange: i,
        dataRef: {
          current: {}
        },
        events: qom(),
        nested: n,
        triggerElements: r
      }, xpS), this.syncOnly = t;
    }
    syncOpenEvent = (e, t) => {
      (!e || !this.state.open || t != null && euS(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
    };
    dispatchOpenChange = (e, t) => {
      this.syncOpenEvent(e, t.event);
      const n = {
        open: e,
        reason: t.reason,
        nativeEvent: t.event,
        nested: this.context.nested,
        triggerElement: t.trigger
      };
      this.context.events.emit("openchange", n);
    };
    setOpen = (e, t) => {
      if (this.syncOnly) {
        this.context.onOpenChange?.(e, t);
        return;
      }
      this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
    };
  };
function ApS(e) {
  const {
      popupStore: t,
      treatPopupAsFloatingElement: n = !1,
      floatingRootContext: i,
      floatingId: r,
      nested: s,
      onOpenChange: o
    } = e,
    a = t.useState("open"),
    c = t.useState("activeTriggerElement"),
    l = t.useState(n ? "popupElement" : "positionerElement"),
    u = t.context.triggerElements,
    h = o,
    p = dpS.useRef(null);
  i === void 0 && p.current === null && (p.current = new pam({
    open: a,
    transitionStatus: void 0,
    referenceElement: c,
    floatingElement: l,
    triggerElements: u,
    onOpenChange: h,
    floatingId: r,
    syncOnly: !0,
    nested: s
  }));
  const g = i ?? p.current;
  return t.useSyncedValue("floatingId", r), nk(() => {
    const f = {
      open: a,
      floatingId: r,
      referenceElement: c,
      floatingElement: l
    };
    jA(c) && (f.domReferenceElement = c), g.state.positionReference === g.state.referenceElement && (f.positionReference = c), g.update(f);
  }, [a, r, c, l, g]), g.context.onOpenChange = h, g.context.nested = s, g;
}
I();
import * as mam from "./react-runtime/react/esm-index-production.js";
function RpS(e, t = !1, n = !1, i = !1) {
  const [r, s] = mam.useState(e && t ? "idle" : void 0),
    [o, a] = mam.useState(e && !i);
  return e && !o && (a(!0), s("starting")), !e && o && r !== "ending" && !n && s("ending"), !e && !o && r === "ending" && s(void 0), nk(() => {
    if (!e && o && r !== "ending" && n) {
      const c = JWe.request(() => {
        s("ending");
      });
      return () => {
        JWe.cancel(c);
      };
    }
  }, [e, o, r, n]), nk(() => {
    if (!e || t) return;
    const c = JWe.request(() => {
      s(void 0);
    });
    return () => {
      JWe.cancel(c);
    };
  }, [t, e]), nk(() => {
    if (!e || !t) return;
    e && o && r !== "idle" && s("starting");
    const c = JWe.request(() => {
      s("idle");
    });
    return () => {
      JWe.cancel(c);
    };
  }, [t, e, o, r]), {
    mounted: o,
    setMounted: a,
    transitionStatus: r
  };
}
I();
import * as MpS from "./react-runtime/react/esm-index-production.js";
I();
import * as gam from "./react-runtime/react-dom/esm-index-production.js";
var qwr = null;
function DpS(e) {
  if (!qwr) {
    const t = [];
    qwr = t, queueMicrotask(() => {
      qwr = null, gam.flushSync(() => {
        for (const n of t) n();
      });
    });
  }
  qwr.push(e);
}
function zwr(e, t = !1, n = !1) {
  const i = QVn();
  return j0((r, s = null) => {
    i.cancel();
    const o = iGe(e);
    if (o == null) return;
    const a = o,
      c = () => {
        if (!n) {
          gam.flushSync(r);
          return;
        }
        DpS(() => {
          s?.aborted || r();
        });
      };
    if (typeof a.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      r();
      return;
    }
    function l() {
      Promise.all(a.getAnimations().map(u => u.finished)).then(() => {
        s?.aborted || c();
      }, () => {
        if (s?.aborted) return;
        if (a.getAnimations().some(h => h.pending || h.playState !== "finished")) {
          l();
          return;
        }
        c();
      });
    }
    if (t) {
      const u = qsm;
      if (!a.hasAttribute(u)) {
        i.request(l);
        return;
      }
      const h = new MutationObserver(() => {
        a.hasAttribute(u) || (h.disconnect(), l());
      });
      h.observe(a, {
        attributes: !0,
        attributeFilter: [u]
      }), s?.addEventListener("abort", () => h.disconnect(), {
        once: !0
      });
      return;
    }
    i.request(l);
  });
}
function fam(e) {
  const {
      enabled: t = !0,
      open: n,
      ref: i,
      batch: r = !1,
      onComplete: s
    } = e,
    o = j0(s),
    a = zwr(i, n, r);
  MpS.useEffect(() => {
    if (!t) return;
    const c = new AbortController();
    return a(o, c.signal), () => {
      c.abort();
    };
  }, [t, n, o, a]);
}
var PpS = {
  tabIndex: -1,
  [_la]: ""
};
function LpS(e) {
  return t => t === "touch" ? e.current : !0;
}
function NpS(e, t = !1) {
  const n = Uwr(),
    i = Wwr() != null,
    r = BOe(() => e(n, i)).current;
  return ApS({
    popupStore: r,
    treatPopupAsFloatingElement: t,
    floatingRootContext: r.state.floatingRootContext,
    floatingId: n,
    nested: i,
    onOpenChange: r.setOpen
  }), r;
}
function OpS({
  handle: e,
  store: t
}) {
  return nk(() => e.attachStore(t), [e, t]), null;
}
function vam(e) {
  const t = e.context.triggerElements.size;
  e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
}
function FpS(e, t) {
  const n = dam.useRef(null);
  return j0(i => {
    const r = n.current;
    if (r !== null) {
      if (r.element === i && r.store === t && r.id === e) return;
      n.current = null;
      const s = r.store;
      s.context.triggerElements.getById(r.id) === r.element && (s.context.triggerElements.delete(r.id), vam(s));
    }
    i !== null && e !== void 0 && (n.current = {
      store: t,
      id: e,
      element: i
    }, t.context.triggerElements.add(e, i), vam(t));
  });
}
function BpS(e, t, n, i = !1) {
  let r = e.preventUnmountingOnClose;
  t ? r = !1 : i && (r = !0);
  const s = n?.id ?? null;
  let o = e.activeTriggerId,
    a = e.activeTriggerElement;
  return (s || t) && (o = s, a = n ?? null), {
    open: t,
    preventUnmountingOnClose: r,
    activeTriggerId: o,
    activeTriggerElement: a
  };
}
function UpS(e) {
  let t = !1;
  return e.preventUnmountOnClose = () => {
    t = !0;
  }, () => t;
}
function $pS(e, t, n, i) {
  const r = n.useState("isMountedByTrigger", e),
    s = FpS(e, n),
    o = j0(c => {
      const l = n.select("open"),
        u = n.select("activeTriggerId");
      if (u === e) {
        const h = {
          activeTriggerElement: c,
          ...(l ? i : null)
        };
        n.update(h);
        return;
      }
      if (u == null && l) {
        const h = {
          activeTriggerId: e ?? null,
          activeTriggerElement: c,
          ...i
        };
        n.update(h);
      }
    }),
    a = j0(c => {
      s(c), c && o(c);
    });
  return nk(() => (a(t.current), () => a(null)), [a, t, n, e]), nk(() => {
    if (r) {
      const c = {
        activeTriggerElement: t.current,
        ...i
      };
      n.update(c);
    }
  }, [r, n, t, ...Object.values(i)]), {
    registerTrigger: a,
    isMountedByThisTrigger: r
  };
}
function HpS(e, t = {}) {
  const {
      closeOnActiveTriggerUnmount: n = !1
    } = t,
    i = dam.useRef(null),
    r = e.useState("open"),
    s = e.useState("triggerCount"),
    o = e.useState("activeTriggerId"),
    a = e.useState("activeTriggerElement");
  nk(() => {
    if (!r) {
      i.current = null, e.state.triggerCount !== 0 && e.set("triggerCount", 0);
      return;
    }
    const c = e.context.triggerElements.size,
      l = {};
    e.state.triggerCount !== c && (l.triggerCount = c);
    const u = e.select("activeTriggerId");
    let h = null;
    if (u) {
      const p = e.context.triggerElements.getById(u);
      if (p) i.current = u, p !== e.state.activeTriggerElement && (l.activeTriggerElement = p);else {
        for (const [g, f] of e.context.triggerElements.entries()) if (f === e.state.activeTriggerElement) {
          l.activeTriggerId = g, l.activeTriggerElement = f, i.current = g;
          break;
        }
        l.activeTriggerId === void 0 && (i.current === u ? h = u : i.current = null);
      }
    } else i.current = null;
    if (!h && !u && c === 1) {
      const p = e.context.triggerElements.entries().next();
      if (!p.done) {
        const [g, f] = p.value;
        l.activeTriggerId = g, l.activeTriggerElement = f, i.current = g;
      }
    }
    (l.triggerCount !== void 0 || l.activeTriggerId !== void 0 || l.activeTriggerElement !== void 0) && e.update(l), h && n && queueMicrotask(() => {
      if (e.select("open") && e.select("activeTriggerId") === h && !e.context.triggerElements.getById(h)) {
        const p = q4(gE.none);
        e.setOpen(!1, p), p.isCanceled || e.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [r, e, s, o, a, n]);
}
function WpS(e, t, n, i) {
  const {
      mounted: r,
      setMounted: s,
      transitionStatus: o
    } = RpS(e, !1, !1, i),
    a = t.useState("preventUnmountingOnClose"),
    c = e ? !1 : a;
  t.useSyncedValues({
    mounted: r,
    transitionStatus: o,
    preventUnmountingOnClose: c
  });
  const l = j0(() => {
    s(!1), t.update({
      activeTriggerId: null,
      activeTriggerElement: null,
      mounted: !1,
      preventUnmountingOnClose: !1
    }), n?.(), t.context.onOpenChangeComplete?.(!1);
  });
  return fam({
    enabled: r && !e && !c,
    open: e,
    ref: t.context.popupRef,
    onComplete() {
      e || l();
    }
  }), {
    forceUnmount: l,
    transitionStatus: o
  };
}
function GpS(e, t) {
  e.useSyncedValues(t), nk(() => () => {
    e.update({
      activeTriggerProps: IQ,
      inactiveTriggerProps: IQ,
      popupProps: IQ
    });
  }, [e]);
}
function jpS(e, t) {
  nk(() => {
    !t && e.state.openMethod !== null && e.set("openMethod", null);
  }, [t, e]), nk(() => () => {
    e.state.openMethod !== null && e.set("openMethod", null);
  }, [e]);
}
I();
var Kwr;
function VpS(e) {
  Kwr ??= new WeakMap();
  let t = Kwr.get(e);
  return t || (t = new WeakMap(), Kwr.set(e, t)), t;
}
var _am = class {
  constructor() {
    this.idMap = new Map();
  }
  add(e, t) {
    if (process.env.NODE_ENV !== "production") {
      const n = VpS(this),
        i = n.get(t);
      if (i !== void 0 && i !== e) throw new Error("Base UI: A trigger element cannot be registered under multiple IDs in PopupTriggerMap.");
      const r = this.idMap.get(e);
      r !== void 0 && r !== t && n.delete(r), n.set(t, e);
    }
    this.idMap.set(e, t);
  }
  delete(e) {
    if (process.env.NODE_ENV !== "production") {
      const t = this.idMap.get(e);
      t !== void 0 && Kwr?.get(this)?.delete(t);
    }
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
I();
function qpS(e, t, n = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new pam({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: e,
      floatingId: t,
      syncOnly: !0,
      nested: n,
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
    activeTriggerProps: IQ,
    inactiveTriggerProps: IQ,
    popupProps: IQ
  };
}
var sqn = e => e.triggerIdProp ?? e.activeTriggerId,
  eua = e => e.openProp ?? e.open,
  bam = e => (e.popupElement?.id ?? e.floatingId) || void 0;
function yam(e, t) {
  return t !== void 0 && eua(e) && sqn(e) === t;
}
function zpS(e, t) {
  return yam(e, t) ? !0 : t !== void 0 && eua(e) && sqn(e) == null && e.triggerCount === 1;
}
var KpS = {
  open: eua,
  mounted: e => e.mounted,
  transitionStatus: e => e.transitionStatus,
  floatingRootContext: e => e.floatingRootContext,
  triggerCount: e => e.triggerCount,
  preventUnmountingOnClose: e => e.preventUnmountingOnClose,
  payload: e => e.payload,
  activeTriggerId: sqn,
  activeTriggerElement: e => e.mounted ? e.activeTriggerElement : null,
  popupId: bam,
  isTriggerActive: (e, t) => t !== void 0 && sqn(e) === t,
  isOpenedByTrigger: (e, t) => yam(e, t),
  isMountedByTrigger: (e, t) => t !== void 0 && sqn(e) === t && e.mounted,
  triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
  triggerPopupId: (e, t) => zpS(e, t) ? bam(e) : void 0,
  popupProps: e => e.popupProps,
  popupElement: e => e.popupElement,
  positionerElement: e => e.positionerElement
};
I();
import * as Sam from "./react-runtime/react/esm-index-production.js";
function YpS(e) {
  const t = Sam.useCallback(i => e === void 0 ? KWe : e.subscribeStore(i), [e]),
    n = Sam.useCallback(() => e === void 0 ? void 0 : e.store, [e]);
  return Qla(t, n, () => e?.serverStore);
}
function XpS(e) {
  return ZpS(e, e.rootContext);
}