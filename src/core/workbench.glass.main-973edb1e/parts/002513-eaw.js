function eaw(t, e = {}) {
  const {
      closeOnActiveTriggerUnmount: n = !1
    } = e,
    i = jav.useRef(null),
    r = t.useState("open"),
    s = t.useState("triggerCount"),
    o = t.useState("activeTriggerId"),
    a = t.useState("activeTriggerElement");
  sw(() => {
    if (!r) {
      i.current = null, t.state.triggerCount !== 0 && t.set("triggerCount", 0);
      return;
    }
    const l = t.context.triggerElements.size,
      c = {};
    t.state.triggerCount !== l && (c.triggerCount = l);
    const u = t.select("activeTriggerId");
    let d = null;
    if (u) {
      const h = t.context.triggerElements.getById(u);
      if (h) i.current = u, h !== t.state.activeTriggerElement && (c.activeTriggerElement = h);else {
        for (const [p, f] of t.context.triggerElements.entries()) if (f === t.state.activeTriggerElement) {
          c.activeTriggerId = p, c.activeTriggerElement = f, i.current = p;
          break;
        }
        c.activeTriggerId === void 0 && (i.current === u ? d = u : i.current = null);
      }
    } else i.current = null;
    if (!d && !u && l === 1) {
      const h = t.context.triggerElements.entries().next();
      if (!h.done) {
        const [p, f] = h.value;
        c.activeTriggerId = p, c.activeTriggerElement = f, i.current = p;
      }
    }
    (c.triggerCount !== void 0 || c.activeTriggerId !== void 0 || c.activeTriggerElement !== void 0) && t.update(c), d && n && queueMicrotask(() => {
      if (t.select("open") && t.select("activeTriggerId") === d && !t.context.triggerElements.getById(d)) {
        const h = QG(PR.none);
        t.setOpen(!1, h), h.isCanceled || t.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [r, t, s, o, a, n]);
}
function taw(t, e, n, i) {
  const {
      mounted: r,
      setMounted: s,
      transitionStatus: o
    } = Wow(t, !1, !1, i),
    a = e.useState("preventUnmountingOnClose"),
    l = t ? !1 : a;
  e.useSyncedValues({
    mounted: r,
    transitionStatus: o,
    preventUnmountingOnClose: l
  });
  const c = lx(() => {
    s(!1), e.update({
      activeTriggerId: null,
      activeTriggerElement: null,
      mounted: !1,
      preventUnmountingOnClose: !1
    }), n?.(), e.context.onOpenChangeComplete?.(!1);
  });
  return Bav({
    enabled: r && !t && !l,
    open: t,
    ref: e.context.popupRef,
    onComplete() {
      t || c();
    }
  }), {
    forceUnmount: c,
    transitionStatus: o
  };
}
function naw(t, e) {
  t.useSyncedValues(e), sw(() => () => {
    t.update({
      activeTriggerProps: Jie,
      inactiveTriggerProps: Jie,
      popupProps: Jie
    });
  }, [t]);
}
function iaw(t, e) {
  sw(() => {
    !e && t.state.openMethod !== null && t.set("openMethod", null);
  }, [e, t]), sw(() => () => {
    t.state.openMethod !== null && t.set("openMethod", null);
  }, [t]);
}
var Hav,
  raw = L({
    "popupStoreUtils.mjs"() {
      "use client";

      E(), Nye(), ZIs(), oce(), QV(), Aut(), hrv(), aJt(), How(), Gow(), Uav(), RBe(), sce(), Hav = {
        tabIndex: -1,
        [jIs]: ""
      };
    }
  });
function saw(t) {
  hxs ??= new WeakMap();
  let e = hxs.get(t);
  return e || (e = new WeakMap(), hxs.set(t, e)), e;
}
var hxs,
  mql,
  oaw = L({
    "popupTriggerMap.mjs"() {
      E(), mql = class {
        constructor() {
          this.idMap = new Map();
        }
        add(t, e) {
          if (process.env.NODE_ENV !== "production") {
            const n = saw(this),
              i = n.get(e);
            if (i !== void 0 && i !== t) throw new Error("Base UI: A trigger element cannot be registered under multiple IDs in PopupTriggerMap.");
            const r = this.idMap.get(t);
            r !== void 0 && r !== e && n.delete(r), n.set(e, t);
          }
          this.idMap.set(t, e);
        }
        delete(t) {
          if (process.env.NODE_ENV !== "production") {
            const e = this.idMap.get(t);
            e !== void 0 && hxs?.get(this)?.delete(e);
          }
          this.idMap.delete(t);
        }
        hasElement(t) {
          for (const e of this.idMap.values()) if (e === t) return !0;
          return !1;
        }
        hasMatchingElement(t) {
          for (const e of this.idMap.values()) if (t(e)) return !0;
          return !1;
        }
        getById(t) {
          return this.idMap.get(t);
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
function aaw(t, e, n = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new pql({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: t,
      floatingId: e,
      syncOnly: !0,
      nested: n,
      onOpenChange: void 0
    }),
    floatingId: e,
    triggerCount: 0,
    preventUnmountingOnClose: !1,
    payload: void 0,
    activeTriggerId: null,
    activeTriggerElement: null,
    triggerIdProp: void 0,
    popupElement: null,
    positionerElement: null,
    activeTriggerProps: Jie,
    inactiveTriggerProps: Jie,
    popupProps: Jie
  };
}
function Wav(t, e) {
  return e !== void 0 && pxs(t) && aOn(t) === e;
}
function law(t, e) {
  return Wav(t, e) ? !0 : e !== void 0 && pxs(t) && aOn(t) == null && t.triggerCount === 1;
}
var aOn,
  pxs,
  fql,
  Gav,
  caw = L({
    "store.mjs"() {
      E(), Nye(), Lav(), aOn = t => t.triggerIdProp ?? t.activeTriggerId, pxs = t => t.openProp ?? t.open, fql = t => (t.popupElement?.id ?? t.floatingId) || void 0, Gav = {
        open: pxs,
        mounted: t => t.mounted,
        transitionStatus: t => t.transitionStatus,
        floatingRootContext: t => t.floatingRootContext,
        triggerCount: t => t.triggerCount,
        preventUnmountingOnClose: t => t.preventUnmountingOnClose,
        payload: t => t.payload,
        activeTriggerId: aOn,
        activeTriggerElement: t => t.mounted ? t.activeTriggerElement : null,
        popupId: fql,
        isTriggerActive: (t, e) => e !== void 0 && aOn(t) === e,
        isOpenedByTrigger: (t, e) => Wav(t, e),
        isMountedByTrigger: (t, e) => e !== void 0 && aOn(t) === e && t.mounted,
        triggerProps: (t, e) => e ? t.activeTriggerProps : t.inactiveTriggerProps,
        triggerPopupId: (t, e) => law(t, e) ? fql(t) : void 0,
        popupProps: t => t.popupProps,
        popupElement: t => t.popupElement,
        positionerElement: t => t.positionerElement
      };
    }
  });
import * as qav from "./react-runtime/react/esm-index-production.js";
function uaw(t) {
  const e = qav.useCallback(i => t === void 0 ? Rut : t.subscribeStore(i), [t]),
    n = qav.useCallback(() => t === void 0 ? void 0 : t.store, [t]);
  return lxs(e, n, () => t?.serverStore);
}
var daw = L({
    "usePopupHandleStore.mjs"() {
      "use client";

      E(), cql(), Nye();
    }
  }),
  mxs = L({
    "index.mjs"() {
      E(), fow(), dav(), raw(), oaw(), caw(), daw();
    }
  });
import * as xDe from "./react-runtime/react/esm-index-production.js";
function haw(t) {
  return paw(t, t.rootContext);
}
function paw(t, e) {
  const {
      nodeId: n,
      externalTree: i
    } = t,
    r = e.useState("referenceElement"),
    s = e.useState("floatingElement"),
    o = e.useState("domReferenceElement"),
    a = e.useState("open"),
    l = e.useState("floatingId"),
    [c, u] = xDe.useState(null),
    [d, h] = xDe.useState(void 0),
    [p, f] = xDe.useState(void 0),
    g = xDe.useRef(null),
    _ = oJt(i),
    b = xDe.useMemo(() => ({
      reference: r,
      floating: s,
      domReference: o
    }), [r, s, o]),
    y = mow({
      ...t,
      elements: {
        ...b,
        ...(c && {
          reference: c
        })
      }
    }),
    S = JD(d) ? d : null,
    k = p === void 0 ? e.state.floatingElement : p;
  e.useSyncedValue("referenceElement", d ?? null), e.useSyncedValue("domReferenceElement", d === void 0 ? o : S), e.useSyncedValue("floatingElement", k);
  const w = xDe.useCallback(N => {
      const O = JD(N) ? {
        getBoundingClientRect: () => N.getBoundingClientRect(),
        getClientRects: () => N.getClientRects(),
        contextElement: N
      } : N;
      u(O), y.refs.setReference(O);
    }, [y.refs]),
    T = xDe.useCallback(N => {
      (JD(N) || N === null) && (g.current = N, h(N)), (JD(y.refs.reference.current) || y.refs.reference.current === null || N !== null && !JD(N)) && y.refs.setReference(N);
    }, [y.refs, h]),
    I = xDe.useCallback(N => {
      f(N), y.refs.setFloating(N);
    }, [y.refs]),
    A = xDe.useMemo(() => ({
      ...y.refs,
      setReference: T,
      setFloating: I,
      setPositionReference: w,
      domReference: g
    }), [y.refs, T, I, w]),
    P = xDe.useMemo(() => ({
      ...y.elements,
      domReference: o
    }), [y.elements, o]),
    M = xDe.useMemo(() => ({
      ...y,
      dataRef: e.context.dataRef,
      open: a,
      onOpenChange: e.setOpen,
      events: e.context.events,
      floatingId: l,
      refs: A,
      elements: P,
      nodeId: n,
      rootStore: e
    }), [y, A, P, n, e, a, l]);
  return sw(() => {
    o && (g.current = o);
  }, [o]), sw(() => {
    e.context.dataRef.current.floatingContext = M;
    const N = _?.nodesRef.current.find(O => O.id === n);
    N && (N.context = M);
  }), xDe.useMemo(() => ({
    ...y,
    context: M,
    refs: A,
    elements: P,
    rootStore: e
  }), [y, A, P, M, e]);
}
var maw = L({
  "useFloating.mjs"() {
    "use client";

    E(), QV(), cav(), bU(), aJt();
  }
});
function fxs(t) {
  if (!t.performedPointerEventsMutation) return;
  const e = t.pointerEventsScopeElement;
  e && N5i.get(e) === t && (t.pointerEventsScopeElement?.style.removeProperty("pointer-events"), t.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), t.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), N5i.delete(e)), t.performedPointerEventsMutation = !1, t.pointerEventsScopeElement = null, t.pointerEventsReferenceElement = null, t.pointerEventsFloatingElement = null;
}
function zav(t, e) {
  const {
      scopeElement: n,
      referenceElement: i,
      floatingElement: r
    } = e,
    s = N5i.get(n);
  s && s !== t && fxs(s), fxs(t), t.performedPointerEventsMutation = !0, t.pointerEventsScopeElement = n, t.pointerEventsReferenceElement = i, t.pointerEventsFloatingElement = r, N5i.set(n, t), n.style.pointerEvents = "none", i.style.pointerEvents = "auto", r.style.pointerEvents = "auto";
}
function Vav(t) {
  const e = t.context.dataRef.current,
    n = EKe(() => e.hoverInteractionState ?? Kav.create()).current;
  return e.hoverInteractionState || (e.hoverInteractionState = n), QWl(e.hoverInteractionState.disposeEffect), e.hoverInteractionState;
}
var Kav,
  N5i,
  Yav = L({
    "useHoverInteractionSharedState.mjs"() {
      "use client";

      E(), ZWl(), Aut(), Put(), hql(), Kav = class jhy {
        constructor() {
          this.pointerType = void 0, this.interactedInside = !1, this.handler = void 0, this.blockMouseMove = !0, this.performedPointerEventsMutation = !1, this.pointerEventsScopeElement = null, this.pointerEventsReferenceElement = null, this.pointerEventsFloatingElement = null, this.restTimeoutPending = !1, this.openChangeTimeout = new IKe(), this.restTimeout = new IKe(), this.handleCloseOptions = void 0;
        }
        static create() {
          return new jhy();
        }
        dispose = () => {
          this.openChangeTimeout.clear(), this.restTimeout.clear();
        };
        disposeEffect = () => this.dispose;
      }, N5i = new WeakMap();
    }
  });
import * as Xav from "./react-runtime/react/esm-index-production.js";
function faw(t, e = {}) {
  const {
      enabled: n = !0,
      closeDelay: i = 0,
      nodeId: r
    } = e,
    s = "rootStore" in t ? t.rootStore : t,
    o = s.useState("open"),
    a = s.useState("floatingElement"),
    l = s.useState("domReferenceElement"),
    {
      dataRef: c
    } = s.context,
    u = oJt(),
    d = A5i(),
    h = Vav(s),
    p = XLn(),
    f = lx(() => Drv(c.current.openEvent?.type, h.interactedInside)),
    g = lx(() => Lrw(c.current.openEvent?.type)),
    _ = lx(() => {
      fxs(h);
    });
  sw(() => {
    o || (h.pointerType = void 0, h.restTimeoutPending = !1, h.interactedInside = !1, _());
  }, [o, h, _]), Xav.useEffect(() => _, [_]), sw(() => {
    if (n && o && h.handleCloseOptions?.blockPointerEvents && g() && JD(l) && a) {
      const b = l,
        y = a,
        S = f5(a),
        k = u?.nodesRef.current.find(A => A.id === d)?.context?.elements.floating;
      k && (k.style.pointerEvents = "");
      const w = h.pointerEventsScopeElement !== y ? h.pointerEventsScopeElement : null,
        T = k !== y ? k : null,
        I = h.handleCloseOptions?.getScope?.() ?? w ?? T ?? b.closest("[data-rootownerid]") ?? S.body;
      return zav(h, {
        scopeElement: I,
        referenceElement: b,
        floatingElement: y
      }), () => {
        _();
      };
    }
  }, [n, o, l, a, h, g, u, d, _]), Xav.useEffect(() => {
    if (!n) return;
    function b() {
      return !!(u && d && bRt(u.nodesRef.current, d).length > 0);
    }
    function y(A) {
      const P = gGl(i, "close", h.pointerType),
        M = () => {
          s.setOpen(!1, QG(PR.triggerHover, A)), u?.events.emit("floating.closed", A);
        };
      P ? h.openChangeTimeout.start(P, M) : (h.openChangeTimeout.clear(), M());
    }
    function S(A) {
      const P = ABe(A);
      if (!Drw(P)) {
        h.interactedInside = !1;
        return;
      }
      h.interactedInside = P?.closest("[aria-haspopup]") != null;
    }
    function k() {
      h.openChangeTimeout.clear(), p.clear(), u?.events.off("floating.closed", T), _();
    }
    function w(A) {
      if (b() && u) {
        u.events.on("floating.closed", T);
        return;
      }
      if (Arv(A.relatedTarget, s.context.triggerElements)) return;
      const P = c.current.floatingContext?.nodeId ?? r,
        M = A.relatedTarget;
      if (!(u && P && JD(M) && bRt(u.nodesRef.current, P, !1).some(O => XT(O.context?.elements.floating, M)))) {
        if (h.handler) {
          h.handler(A);
          return;
        }
        _(), g() && !f() && y(A);
      }
    }
    function T(A) {
      !u || !d || b() || p.start(0, () => {
        u.events.off("floating.closed", T), s.setOpen(!1, QG(PR.triggerHover, A)), u.events.emit("floating.closed", A);
      });
    }
    const I = a;
    return Lut(I && MR(I, "mouseenter", k), I && MR(I, "mouseleave", w), I && MR(I, "pointerdown", S, !0), () => {
      u?.events.off("floating.closed", T);
    });
  }, [n, a, s, c, i, r, g, f, _, h, u, d, p]);
}
var gaw = L({
  "useHoverFloatingInteraction.mjs"() {
    "use client";

    E(), iJt(), _5i(), QV(), QTe(), oce(), Put(), bU(), RBe(), sce(), aJt(), Nut(), C5i(), Yav(), Nrv();
  }
});
import * as L5i from "./react-runtime/react/esm-index-production.js";
import * as vaw from "./react-runtime/react-dom/esm-index-production.js";
function _aw(t, e = {}) {
  const {
      enabled: n = !0,
      delay: i = 0,
      handleClose: r = null,
      mouseOnly: s = !1,
      restMs: o = 0,
      move: a = !0,
      triggerElementRef: l = Qav,
      externalTree: c,
      isActiveTrigger: u = !0,
      getHandleCloseContext: d,
      isClosing: h,
      shouldOpen: p,
      guardStaleOpen: f = !1
    } = e,
    g = "rootStore" in t ? t.rootStore : t,
    {
      dataRef: _,
      events: b
    } = g.context,
    y = oJt(c),
    S = Vav(g),
    k = L5i.useRef(!1),
    w = Oye(r),
    T = Oye(i),
    I = Oye(o),
    A = Oye(n),
    P = Oye(p),
    M = Oye(h),
    N = lx(() => Drv(_.current.openEvent?.type, S.interactedInside)),
    O = lx(() => P.current?.() !== !1),
    U = lx((H, W, z) => {
      const K = g.context.triggerElements;
      if (K.hasElement(W)) return !H || !XT(H, W);
      if (!JD(z)) return !1;
      const G = z;
      return K.hasMatchingElement(Y => XT(Y, G)) && (!H || !XT(H, G));
    }),
    j = lx(() => {
      if (!S.handler) return;
      f5(g.select("domReferenceElement")).removeEventListener("mousemove", S.handler), S.handler = void 0;
    }),
    $ = lx(() => {
      fxs(S);
    });
  return u && (S.handleCloseOptions = r?.__options), L5i.useEffect(() => j, [j]), L5i.useEffect(() => {
    if (!n) return;
    function H(W) {
      W.open ? k.current = !1 : (k.current = W.reason === PR.triggerHover, j(), S.openChangeTimeout.clear(), S.restTimeout.clear(), S.blockMouseMove = !0, S.restTimeoutPending = !1);
    }
    return b.on("openchange", H), () => {
      b.off("openchange", H);
    };
  }, [n, b, S, j]), L5i.useEffect(() => {
    if (!n) return;
    function H(Q, X = !0) {
      const ee = gGl(T.current, "close", S.pointerType);
      ee ? S.openChangeTimeout.start(ee, () => {
        g.setOpen(!1, QG(PR.triggerHover, Q)), y?.events.emit("floating.closed", Q);
      }) : X && (S.openChangeTimeout.clear(), g.setOpen(!1, QG(PR.triggerHover, Q)), y?.events.emit("floating.closed", Q));
    }
    const W = l.current ?? (u ? g.select("domReferenceElement") : null);
    if (!JD(W)) return;
    function z(Q) {
      if (S.openChangeTimeout.clear(), S.blockMouseMove = !1, s && !ZLn(S.pointerType)) return;
      const X = Mrv(I.current),
        ee = gGl(T.current, "open", S.pointerType),
        te = ABe(Q),
        ie = Q.currentTarget ?? null,
        re = g.select("domReferenceElement");
      let se = ie;
      if (JD(te) && !g.context.triggerElements.hasElement(te)) {
        for (const fe of g.context.triggerElements.elements()) if (XT(fe, te)) {
          se = fe;
          break;
        }
      }
      JD(ie) && JD(re) && !g.context.triggerElements.hasElement(ie) && XT(ie, re) && (se = re);
      const oe = se == null ? !1 : U(re, se, te),
        le = g.select("open"),
        ce = M.current?.() ?? g.select("transitionStatus") === "ending",
        ae = !le && ce && k.current,
        de = !oe && JD(se) && JD(re) && XT(re, se) && ae,
        ue = X > 0 && !ee,
        pe = oe && (le || ae) || de,
        me = !le || oe;
      if (pe) {
        O() && g.setOpen(!0, QG(PR.triggerHover, Q, se));
        return;
      }
      ue || (ee ? S.openChangeTimeout.start(ee, () => {
        me && O() && g.setOpen(!0, QG(PR.triggerHover, Q, se));
      }) : me && O() && g.setOpen(!0, QG(PR.triggerHover, Q, se)));
    }
    function K(Q) {
      if (N()) {
        $();
        return;
      }
      j();
      const X = g.select("domReferenceElement"),
        ee = f5(X);
      S.restTimeout.clear(), S.restTimeoutPending = !1;
      const te = _.current.floatingContext ?? d?.();
      if (Arv(Q.relatedTarget, g.context.triggerElements)) return;
      if (w.current && te) {
        g.select("open") || S.openChangeTimeout.clear();
        const re = l.current;
        S.handler = w.current({
          ...te,
          tree: y,
          x: Q.clientX,
          y: Q.clientY,
          onClose() {
            $(), j(), A.current && !N() && re === g.select("domReferenceElement") && H(Q, !0);
          }
        }), ee.addEventListener("mousemove", S.handler), S.handler(Q);
        return;
      }
      (S.pointerType === "touch" ? !XT(g.select("floatingElement"), Q.relatedTarget) : !0) && H(Q);
    }
    function G(Q) {
      XT(W, Q.relatedTarget) || (S.openChangeTimeout.clear(), S.restTimeout.clear(), S.restTimeoutPending = !1);
    }
    const Y = f ? MR(W, "mouseout", G) : void 0;
    return a ? Lut(MR(W, "mousemove", z, {
      once: !0
    }), MR(W, "mouseenter", z), MR(W, "mouseleave", K), Y) : Lut(MR(W, "mouseenter", z), MR(W, "mouseleave", K), Y);
  }, [j, $, _, T, g, n, w, S, u, U, N, s, a, I, l, y, A, d, M, O, f]), L5i.useMemo(() => {
    if (!n) return;
    function H(W) {
      S.pointerType = W.pointerType;
    }
    return {
      onPointerDown: H,
      onPointerEnter: H,
      onMouseMove(W) {
        const {
            nativeEvent: z
          } = W,
          K = W.currentTarget,
          G = g.select("domReferenceElement"),
          Y = g.select("open"),
          Q = U(G, K, W.target);
        if (s && !ZLn(S.pointerType)) return;
        if (Y && Q && S.handleCloseOptions?.blockPointerEvents) {
          const te = g.select("floatingElement");
          if (te) {
            const ie = S.handleCloseOptions?.getScope?.() ?? K.ownerDocument.body;
            zav(S, {
              scopeElement: ie,
              referenceElement: K,
              floatingElement: te
            });
          }
        }
        const X = Mrv(I.current);
        if (Y && !Q || X === 0 || !Q && S.restTimeoutPending && W.movementX ** 2 + W.movementY ** 2 < 2) return;
        S.restTimeout.clear();
        function ee() {
          if (S.restTimeoutPending = !1, N()) return;
          const te = g.select("open");
          !S.blockMouseMove && (!te || Q) && O() && g.setOpen(!0, QG(PR.triggerHover, z, K));
        }
        S.pointerType === "touch" ? vaw.flushSync(() => {
          ee();
        }) : Q && Y ? ee() : (S.restTimeoutPending = !0, S.restTimeout.start(X, ee));
      }
    };
  }, [n, S, N, U, s, g, I, O]);
}
var Qav,
  baw = L({
    "useHoverReferenceInteraction.mjs"() {
      "use client";

      E(), iJt(), _5i(), QTe(), oce(), vGl(), bU(), RBe(), sce(), aJt(), Nut(), JLn(), Yav(), Nrv(), Qav = {
        current: null
      };
    }
  });
function gxs(t, e, n, i, r, s) {
  return i >= e != s >= e && t <= (r - n) * (e - i) / (s - i) + n;
}
function vxs(t, e, n, i, r, s, o, a, l, c) {
  let u = !1;
  return gxs(t, e, n, i, r, s) && (u = !u), gxs(t, e, r, s, o, a) && (u = !u), gxs(t, e, o, a, l, c) && (u = !u), gxs(t, e, l, c, n, i) && (u = !u), u;
}
function yaw(t, e, n) {
  return t >= n.x && t <= n.x + n.width && e >= n.y && e <= n.y + n.height;
}
function _xs(t, e, n, i, r, s) {
  const o = Math.min(n, r),
    a = Math.max(n, r),
    l = Math.min(i, s),
    c = Math.max(i, s);
  return t >= o && t <= a && e >= l && e <= c;
}
function Saw(t = {}) {
  const {
      blockPointerEvents: e = !1
    } = t,
    n = new IKe(),
    i = ({
      x: r,
      y: s,
      placement: o,
      elements: a,
      onClose: l,
      nodeId: c,
      tree: u
    }) => {
      const d = o?.split("-")[0];
      let h = !1,
        p = null,
        f = null,
        g = typeof performance < "u" ? performance.now() : 0;
      function _(y, S) {
        const k = performance.now(),
          w = k - g;
        if (p === null || f === null || w === 0) return p = y, f = S, g = k, !1;
        const T = y - p,
          I = S - f,
          A = T * T + I * I,
          P = w * w * Zav;
        return p = y, f = S, g = k, A < P;
      }
      function b() {
        n.clear(), l();
      }
      return function (S) {
        n.clear();
        const k = a.domReference,
          w = a.floating;
        if (!k || !w || d == null || r == null || s == null) return;
        const {
            clientX: T,
            clientY: I
          } = S,
          A = ABe(S),
          P = S.type === "mouseleave",
          M = XT(w, A),
          N = XT(k, A);
        if (M && (h = !0, !P)) return;
        if (N && (h = !1, !P)) {
          h = !0;
          return;
        }
        if (P && JD(S.relatedTarget) && XT(w, S.relatedTarget)) return;
        function O() {
          return !!(u && bRt(u.nodesRef.current, c).length > 0);
        }
        function U() {
          O() || b();
        }
        if (O()) return;
        const j = k.getBoundingClientRect(),
          $ = w.getBoundingClientRect(),
          H = r > $.right - $.width / 2,
          W = s > $.bottom - $.height / 2,
          z = $.width > j.width,
          K = $.height > j.height,
          G = (z ? j : $).left,
          Y = (z ? j : $).right,
          Q = (K ? j : $).top,
          X = (K ? j : $).bottom;
        if (d === "top" && s >= j.bottom - 1 || d === "bottom" && s <= j.top + 1 || d === "left" && r >= j.right - 1 || d === "right" && r <= j.left + 1) {
          U();
          return;
        }
        let ee = !1;
        switch (d) {
          case "top":
            ee = _xs(T, I, G, j.top + 1, Y, $.bottom - 1);
            break;
          case "bottom":
            ee = _xs(T, I, G, $.top + 1, Y, j.bottom - 1);
            break;
          case "left":
            ee = _xs(T, I, $.right - 1, X, j.left + 1, Q);
            break;
          case "right":
            ee = _xs(T, I, j.right - 1, X, $.left + 1, Q);
            break;
          default:
        }
        if (ee) return;
        if (h && !yaw(T, I, j)) {
          U();
          return;
        }
        if (!P && _(T, I)) {
          U();
          return;
        }
        let te = !1;
        switch (d) {
          case "top":
            {
              const ie = z ? yL / 2 : yL * 4,
                re = z || H ? r + ie : r - ie,
                se = z ? r - ie : H ? r + ie : r - ie,
                oe = s + yL + 1,
                le = H || z ? $.bottom - yL : $.top,
                ce = H ? z ? $.bottom - yL : $.top : $.bottom - yL;
              te = vxs(T, I, re, oe, se, oe, $.left, le, $.right, ce);
              break;
            }
          case "bottom":
            {
              const ie = z ? yL / 2 : yL * 4,
                re = z || H ? r + ie : r - ie,
                se = z ? r - ie : H ? r + ie : r - ie,
                oe = s - yL,
                le = H || z ? $.top + yL : $.bottom,
                ce = H ? z ? $.top + yL : $.bottom : $.top + yL;
              te = vxs(T, I, re, oe, se, oe, $.left, le, $.right, ce);
              break;
            }
          case "left":
            {
              const ie = K ? yL / 2 : yL * 4,
                re = K || W ? s + ie : s - ie,
                se = K ? s - ie : W ? s + ie : s - ie,
                oe = r + yL + 1,
                le = W || K ? $.right - yL : $.left,
                ce = W ? K ? $.right - yL : $.left : $.right - yL;
              te = vxs(T, I, le, $.top, ce, $.bottom, oe, re, oe, se);
              break;
            }
          case "right":
            {
              const ie = K ? yL / 2 : yL * 4,
                re = K || W ? s + ie : s - ie,
                se = K ? s - ie : W ? s + ie : s - ie,
                oe = r - yL,
                le = W || K ? $.left + yL : $.right,
                ce = W ? K ? $.left + yL : $.right : $.left + yL;
              te = vxs(T, I, oe, re, oe, se, le, $.top, ce, $.bottom);
              break;
            }
          default:
        }
        te ? h || n.start(40, U) : U();
      };
    };
  return i.__options = {
    ...t,
    blockPointerEvents: e
  }, i;
}
var gql,
  Zav,
  yL,
  kaw = L({
    "safePolygon.mjs"() {
      E(), bU(), Put(), Nut(), C5i(), gql = .1, Zav = gql * gql, yL = .5;
    }
  }),
  lOn = L({
    "index.mjs"() {
      E(), Gsw(), vov(), aJt(), zsw(), Xsw(), gaw(), baw(), kaw(), cav();
    }
  });
import * as Jav from "./react-runtime/react/esm-index-production.js";
function PBe(t) {
  const e = Jav.useContext(bxs);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>." : PKe(47));
  return e;
}
var bxs,
  MBe = L({
    "PopoverRootContext.mjs"() {
      "use client";

      E(), MKe(), bxs = Jav.createContext(void 0), process.env.NODE_ENV !== "production" && (bxs.displayName = "PopoverRootContext");
    }
  }),
  elv,
  waw = L({
    "NullStore.mjs"() {
      E(), dql(), elv = class extends cxs {
        setState(t) {}
        update(t) {}
        set(t, e) {}
        notifyAll() {}
      };
    }
  });
import * as vql from "./react-runtime/react/esm-index-production.js";
import * as Caw from "./react-runtime/react-dom/esm-index-production.js";
function Taw() {
  const t = new mql(),
    e = new elv(Object.freeze(tlv(void 0, t)), Object.freeze(nlv(t)), _ql);
  return Object.assign(e, {
    setOpen: Rut
  });
}
function tlv(t, e, n, i = !1) {
  const r = {
    ...aaw(e, n, i),
    disabled: !1,
    modal: !1,
    focusManagerModal: !1,
    instantType: void 0,
    openMethod: null,
    openChangeReason: null,
    titleElementId: void 0,
    descriptionElementId: void 0,
    stickIfOpen: !0,
    openOnHover: !1,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...t
  };
  return r.open && t?.mounted === void 0 && (r.mounted = !0), r;
}
function nlv(t) {
  return {
    popupRef: vql.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerFocusTargetRef: vql.createRef(),
    beforeContentFocusGuardRef: vql.createRef(),
    stickIfOpenTimeout: new IKe(),
    triggerElements: t
  };
}
var _ql,
  ilv,
  rlv = L({
    "PopoverStore.mjs"() {
      "use client";

      E(), dql(), Put(), Nye(), sce(), waw(), mxs(), sOn(), _ql = {
        ...Gav,
        disabled: t => t.disabled,
        instantType: t => t.instantType,
        openMethod: t => t.openMethod,
        openChangeReason: t => t.openChangeReason,
        modal: t => t.modal,
        focusManagerModal: t => t.focusManagerModal,
        stickIfOpen: t => t.stickIfOpen,
        titleElementId: t => t.titleElementId,
        descriptionElementId: t => t.descriptionElementId,
        openOnHover: t => t.openOnHover,
        closeDelay: t => t.closeDelay,
        adaptiveOrigin: t => t.adaptiveOrigin
      }, ilv = class extends cxs {
        constructor(t, e, n) {
          const i = new mql();
          super(tlv(t, i, e, n), nlv(i), _ql);
        }
        setOpen = (t, e) => {
          const n = e.reason === PR.triggerHover,
            i = e.reason === PR.triggerPress && e.event.detail === 0,
            r = !t && (e.reason === PR.escapeKey || e.reason == null),
            s = Zow(e),
            o = this.select("activeTriggerId");
          if (!t && e.reason === PR.closePress && e.trigger == null && o != null && (e.trigger = this.context.triggerElements.getById(o) ?? this.select("activeTriggerElement") ?? void 0), this.context.onOpenChange?.(t, e), e.isCanceled) return;
          this.state.floatingRootContext.dispatchOpenChange(t, e);
          const a = () => {
            const c = Qow(this.state, t, e.trigger, s());
            c.openChangeReason = e.reason, this.update(c);
          };
          n ? (this.set("stickIfOpen", !0), this.context.stickIfOpenTimeout.start(lov, () => {
            this.set("stickIfOpen", !1);
          }), Caw.flushSync(a)) : a();
          let l;
          i ? l = "click" : r ? l = "dismiss" : e.reason === PR.focusOut && (l = "focus"), this.set("instantType", l);
        };
      };
    }
  });
import * as bql from "./react-runtime/react/esm-index-production.js";
import { jsx as O5i, jsxs as Eaw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Iaw(t) {
  return PBe(!0) ? O5i(yxs, {
    props: t
  }) : O5i(Usw, {
    children: O5i(yxs, {
      props: t
    })
  });
}
function xaw(t, e) {
  const n = Kow((i, r) => new ilv(e, i, r));
  return bql.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n;
}
function Aaw({
  store: t,
  modal: e
}) {
  const n = t.useState("floatingRootContext"),
    i = Ysw(n, {
      outsidePressEvent: {
        mouse: e === "trap-focus" ? "sloppy" : "intentional",
        touch: "sloppy"
      }
    }),
    r = i.reference,
    s = i.floating;
  return naw(t, {
    activeTriggerProps: r,
    inactiveTriggerProps: r,
    popupProps: s
  }), null;
}
var yxs,
  Raw = L({
    "PopoverRoot.mjs"() {
      "use client";

      E(), XWl(), lOn(), MBe(), rlv(), RBe(), sce(), mxs(), yxs = Hiv(function ({
        props: e
      }) {
        const {
            children: n,
            open: i,
            defaultOpen: r = !1,
            onOpenChange: s,
            onOpenChangeComplete: o,
            modal: a = !1,
            handle: l,
            triggerId: c,
            defaultTriggerId: u = null
          } = e,
          d = xaw(l, {
            modal: a,
            open: r,
            openProp: i,
            activeTriggerId: u,
            triggerIdProp: c
          });
        d.useControlledProp("openProp", i), d.useControlledProp("triggerIdProp", c);
        const h = d.useState("open"),
          p = d.useState("mounted"),
          f = d.useState("payload");
        d.useContextCallback("onOpenChange", s), d.useContextCallback("onOpenChangeComplete", o), iaw(d, h), eaw(d);
        const {
          forceUnmount: g
        } = taw(h, d, () => {
          d.update({
            stickIfOpen: !0,
            openChangeReason: null
          });
        });
        d.useSyncedValues({
          modal: a
        }), bql.useEffect(() => {
          h || d.context.stickIfOpenTimeout.clear();
        }, [d, h]), bql.useImperativeHandle(e.actionsRef, () => ({
          unmount: g,
          close: () => d.setOpen(!1, QG(PR.imperativeAction))
        }), [g, d]);
        const _ = h || p;
        return Eaw(bxs.Provider, {
          value: d,
          children: [l && O5i(Yow, {
            handle: l,
            store: d
          }), _ && O5i(Aaw, {
            store: d,
            modal: a
          }), typeof n == "function" ? n({
            payload: f
          }) : n]
        });
      }), process.env.NODE_ENV !== "production" && (yxs.displayName = "PopoverRootComponent");
    }
  }),
  yql,
  Paw = L({
    "error.mjs"() {
      E(), Xsv(), yql = Ysv("error", "Base UI");
    }
  });
import * as slv from "./react-runtime/react/esm-index-production.js";
function Maw(t = !1) {
  const e = slv.useContext(Sql);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>." : PKe(16));
  return e;
}
var Sql,
  Daw = L({
    "CompositeRootContext.mjs"() {
      "use client";

      E(), MKe(), Sql = slv.createContext(void 0), process.env.NODE_ENV !== "production" && (Sql.displayName = "CompositeRootContext");
    }
  });
import * as Naw from "./react-runtime/react/esm-index-production.js";
function Law(t) {
  const {
      focusableWhenDisabled: e,
      disabled: n,
      composite: i = !1,
      tabIndex: r = 0,
      isNativeButton: s
    } = t,
    o = i && e !== !1,
    a = i && e === !1;
  return {
    props: Naw.useMemo(() => {
      const c = {
        onKeyDown(u) {
          n && e && u.key !== "Tab" && u.preventDefault();
        }
      };
      return i || (c.tabIndex = r, !s && n && (c.tabIndex = e ? r : -1)), (s && (e || o) || !s && n) && (c["aria-disabled"] = n), s && (!e || a) && (c.disabled = n), c;
    }, [i, n, e, o, a, s, r])
  };
}
var Oaw = L({
  "useFocusableWhenDisabled.mjs"() {
    "use client";

    E();
  }
});
function kql(t, e, {
  detail: n = 0
} = {}) {
  t.dispatchEvent(new (XG(t).PointerEvent)("click", {
    bubbles: !0,
    cancelable: !0,
    composed: !0,
    detail: n,
    shiftKey: e.shiftKey,
    ctrlKey: e.ctrlKey,
    altKey: e.altKey,
    metaKey: e.metaKey
  }));
}
var Faw = L({
  "dispatchClickWithModifiers.mjs"() {
    E(), QTe();
  }
});
import * as Sxs from "./react-runtime/react/esm-index-production.js";