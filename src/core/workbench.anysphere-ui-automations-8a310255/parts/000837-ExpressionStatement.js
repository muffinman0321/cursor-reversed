iMr.displayName = "TooltipTrigger";
var qHt = YVn.createContext(void 0);
qHt.displayName = "TooltipPortalContext";
function aMr() {
  const r = YVn.useContext(qHt);
  if (r === void 0) throw new Error("Base UI: <Tooltip.Portal> is missing.");
  return r;
}
i(aMr, "useTooltipPortalContext");
var UHt = JVn.forwardRef(i(function (e, a) {
  const {
      children: s,
      container: l,
      className: u,
      render: p,
      style: m,
      ...b
    } = e,
    {
      node: g,
      subtree: _
    } = aHt({
      container: l,
      ref: a,
      componentProps: e,
      elementProps: b
    });
  return !_ && !g ? null : Lhi(JVn.Fragment, {
    children: [_, g && jhi.createPortal(s, g)]
  });
}, "FloatingPortalLite"));
UHt.displayName = "FloatingPortalLite";
var oMr = Phi.forwardRef(i(function (e, a) {
  const {
    keepMounted: s = !1,
    ...l
  } = e;
  return _q().useState("mounted") || s ? QVn(qHt.Provider, {
    value: s,
    children: QVn(UHt, {
      ref: a,
      ...l
    })
  }) : null;
}, "TooltipPortal"));
oMr.displayName = "TooltipPortal";
var GHt = tZn.createContext(void 0);
GHt.displayName = "TooltipPositionerContext";
function dDe() {
  const r = tZn.useContext(GHt);
  if (r === void 0) throw new Error("Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.");
  return r;
}
i(dDe, "useTooltipPositionerContext"), FS(), Gp(), Co(), yc(), tP(), FS();
var D8i = i(r => ({
    name: "arrow",
    options: r,
    async fn(e) {
      const {
          x: a,
          y: s,
          placement: l,
          rects: u,
          platform: p,
          elements: m,
          middlewareData: b
        } = e,
        {
          element: g,
          padding: _ = 0,
          offsetParent: k = "real"
        } = FT(r, e) || {};
      if (g == null) return {};
      const x = JTt(_),
        C = {
          x: a,
          y: s
        },
        E = kIe(l),
        A = vIe(E),
        $ = await p.getDimensions(g),
        I = E === "y",
        R = I ? "top" : "left",
        M = I ? "bottom" : "right",
        P = I ? "clientHeight" : "clientWidth",
        j = u.reference[A] + u.reference[E] - C[E] - u.floating[A],
        L = C[E] - u.reference[E],
        z = k === "real" ? await p.getOffsetParent?.(g) : m.floating;
      let B = m.floating[P] || u.floating[A];
      (!B || !(await p.isElement?.(z))) && (B = m.floating[P] || u.floating[A]);
      const F = j / 2 - L / 2,
        q = B / 2 - $[A] / 2 - 1,
        H = Math.min(x[R], q),
        Z = Math.min(x[M], q),
        V = H,
        K = B - $[A] - Z,
        X = B / 2 - $[A] / 2 + F,
        J = YTt(V, X, K),
        te = !b.arrow && PS(l) != null && X !== J && u.reference[A] / 2 - (X < V ? H : Z) - $[A] / 2 < 0,
        ne = te ? X < V ? X - V : X - K : 0;
      return {
        [E]: C[E] + ne,
        data: {
          [E]: J,
          centerOffset: X - J - ne,
          ...(te && {
            alignmentOffset: ne
          })
        },
        reset: te
      };
    }
  }), "baseArrow"),
  F8i = i((r, e) => {
    const {
      name: a,
      fn: s
    } = D8i(r);
    return {
      name: a,
      fn: s,
      options: [r, e]
    };
  }, "arrow"),
  O8i = {
    name: "hide",
    async fn(r) {
      const {
          width: e,
          height: a,
          x: s,
          y: l
        } = r.rects.reference,
        u = e === 0 && a === 0 && s === 0 && l === 0,
        p = await r.platform.detectOverflow(r, {
          elementContext: "reference"
        });
      return {
        data: {
          referenceHidden: p.top - a >= 0 || p.right - e >= 0 || p.bottom - a >= 0 || p.left - e >= 0 || u
        }
      };
    }
  },
  pDe = {
    sideX: "left",
    sideY: "top"
  },
  sMr = "--available-width",
  cMr = "--available-height",
  z8i = "--anchor-width",
  B8i = "--anchor-height",
  q8i = "--transform-origin",
  U8i = "--positioner-width",
  G8i = "--positioner-height",
  lMr = sMr,
  uMr = cMr;
function WHt(r, e, a) {
  const s = r === "inline-start" || r === "inline-end";
  return {
    top: "top",
    right: s ? a ? "inline-start" : "inline-end" : "right",
    bottom: "bottom",
    left: s ? a ? "inline-end" : "inline-start" : "left"
  }[e];
}
i(WHt, "getLogicalSide");
function HHt(r, e, a) {
  const {
    rects: s,
    placement: l
  } = r;
  return {
    side: WHt(e, Q_(l), a),
    align: PS(l) || "center",
    anchor: {
      width: s.reference.width,
      height: s.reference.height
    },
    positioner: {
      width: s.floating.width,
      height: s.floating.height
    }
  };
}
i(HHt, "getOffsetData");
function BQ(r) {
  return dMr(r, qRr);
}
i(BQ, "useAnchorPositioning");
function dMr(r, e) {
  const {
      anchor: a,
      positionMethod: s = "absolute",
      side: l = "bottom",
      sideOffset: u = 0,
      align: p = "center",
      alignOffset: m = 0,
      collisionBoundary: b,
      collisionPadding: g = 5,
      sticky: _ = !1,
      arrowPadding: k = 5,
      disableAnchorTracking: x = !1,
      inline: C,
      keepMounted: E = !1,
      floatingRootContext: A,
      mounted: $,
      collisionAvoidance: I,
      shift: R,
      nodeId: M,
      adaptiveOrigin: P,
      lazyFlip: j = !1,
      externalTree: L
    } = r,
    [z, B] = kT.useState(null);
  !$ && z !== null && B(null);
  const F = I.side || "flip",
    q = I.align || "flip",
    H = I.fallbackAxisSide || "end",
    Z = R?.crossAxis ?? !1,
    V = R?.rootBoundary,
    K = typeof a == "function" ? a : void 0,
    X = Hr(K),
    J = K ? X : a,
    te = rf(a),
    ne = rf($),
    W = Bd() === "rtl",
    oe = z || {
      top: "top",
      right: "right",
      bottom: "bottom",
      left: "left",
      "inline-end": W ? "left" : "right",
      "inline-start": W ? "right" : "left"
    }[l],
    le = p === "center" ? oe : `${oe}-${p}`;
  let Q = g;
  typeof Q == "number" ? Q = {
    top: Q,
    right: Q,
    bottom: Q,
    left: Q
  } : Q && (Q = {
    top: Q.top || 0,
    right: Q.right || 0,
    bottom: Q.bottom || 0,
    left: Q.left || 0
  });
  const ce = 1,
    de = l === "bottom" ? ce : 0,
    pe = l === "top" ? ce : 0,
    ye = l === "right" ? ce : 0,
    ue = l === "left" ? ce : 0,
    ge = {
      boundary: b === "clipping-ancestors" ? "clippingAncestors" : b,
      padding: Q
    },
    we = kT.useRef(null),
    Ce = rf(u),
    Ae = rf(m),
    Se = typeof u != "function" ? u : 0,
    je = typeof m != "function" ? m : 0,
    He = [];
  C && He.push(C), He.push(TIe(St => {
    const qt = HHt(St, l, W),
      fn = typeof Ce.current == "function" ? Ce.current(qt) : Ce.current,
      Rn = typeof Ae.current == "function" ? Ae.current(qt) : Ae.current;
    return {
      mainAxis: fn,
      crossAxis: Rn,
      alignmentAxis: Rn
    };
  }, [Se, je, W, l]));
  const Ue = q === "none" && F !== "shift",
    et = !Ue && (_ || Z || F === "shift"),
    ut = F === "none" ? null : IIe({
      ...ge,
      padding: {
        top: Q.top + ce + de,
        right: Q.right + ce + ue,
        bottom: Q.bottom + ce + pe,
        left: Q.left + ce + ye
      },
      mainAxis: !Z && F === "flip",
      crossAxis: q === "flip" ? "alignment" : !1,
      fallbackAxisSideDirection: H
    }),
    nt = Ue ? null : $Ie({
      ...ge,
      rootBoundary: V,
      mainAxis: q !== "none",
      crossAxis: et,
      limiter: _ || Z ? void 0 : onr(St => {
        if (!we.current) return {};
        const {
            width: qt,
            height: fn
          } = we.current.getBoundingClientRect(),
          Rn = r3(Q_(St.placement)),
          Hn = Rn === "y" ? qt : fn,
          Gt = Rn === "y" ? Q.left + Q.right : Q.top + Q.bottom;
        return {
          offset: Hn / 2 + Gt / 2
        };
      })
    }, [ge, _, Z, V, Q, q]);
  F === "shift" || q === "shift" || p === "center" ? He.push(nt, ut) : He.push(ut, nt), He.push(NIe({
    ...ge,
    apply({
      elements: {
        floating: St
      },
      availableWidth: qt,
      availableHeight: fn,
      rects: Rn
    }) {
      if (!ne.current) return;
      const Hn = St.style;
      Hn.setProperty(lMr, `${qt}px`), Hn.setProperty(uMr, `${fn}px`);
      const Gt = nd(St).devicePixelRatio || 1,
        {
          x: vn,
          y: On,
          width: Bn,
          height: pr
        } = Rn.reference,
        on = (Math.round((vn + Bn) * Gt) - Math.round(vn * Gt)) / Gt,
        zn = (Math.round((On + pr) * Gt) - Math.round(On * Gt)) / Gt;
      Hn.setProperty(z8i, `${on}px`), Hn.setProperty(B8i, `${zn}px`);
    }
  }), F8i(St => ({
    element: we.current || wc(St.elements.floating).createElement("div"),
    padding: we.current ? k : 0,
    offsetParent: "floating"
  }), [k]), {
    name: "transformOrigin",
    fn(St) {
      const {
          elements: {
            floating: qt
          },
          middlewareData: fn,
          placement: Rn,
          platform: Hn,
          rects: Gt,
          y: vn
        } = St,
        On = Q_(Rn),
        Bn = PS(Rn),
        pr = r3(On) === "y",
        on = we.current,
        zn = typeof u == "function" ? u(HHt(St, l, W)) : u;
      let gn;
      if (!on && Bn && Math.abs(pr ? fn.shift?.x || 0 : fn.shift?.y || 0) <= 1) gn = Bn === "start" === (pr && Hn.isRTL?.(qt) === !0) ? "100%" : "0%";else {
        const $r = pr ? fn.arrow?.x || 0 : fn.arrow?.y || 0,
          Dr = pr ? on?.clientWidth || 0 : on?.clientHeight || 0;
        gn = `${$r + Dr / 2}px`;
      }
      let Ke = On === "top" || On === "left" ? `calc(100% + ${zn}px)` : `${-zn}px`;
      return et && pr && Math.abs(fn.shift?.y || 0) > zn && (Ke = `${Gt.reference.y + Gt.reference.height / 2 - vn}px`), qt.style.setProperty(q8i, pr ? `${gn} ${Ke}` : `${Ke} ${gn}`), {};
    }
  }, O8i, P), Lr(() => {
    !$ && A && A.update({
      referenceElement: null,
      floatingElement: null,
      domReferenceElement: null,
      positionReference: null
    });
  }, [$, A]);
  const Ve = kT.useMemo(() => ({
      ancestorScroll: !x,
      elementResize: !x && typeof ResizeObserver < "u",
      layoutShift: !x && typeof IntersectionObserver < "u"
    }), [x]),
    {
      refs: Ie,
      elements: De,
      x: Ze,
      y: Ge,
      middlewareData: at,
      update: Me,
      placement: We,
      context: re,
      isPositioned: Je,
      floatingStyles: rt
    } = e({
      rootContext: A,
      open: E ? $ : void 0,
      placement: le,
      middleware: He,
      strategy: s,
      whileElementsMounted: E ? void 0 : (...St) => zme(...St, Ve),
      nodeId: M,
      externalTree: L
    }),
    {
      sideX: lt,
      sideY: Fe
    } = at.adaptiveOrigin || pDe,
    ze = Je ? s : "fixed",
    Re = kT.useMemo(() => {
      let St;
      return Je ? P ? St = {
        position: ze,
        [lt]: Ze,
        [Fe]: Ge
      } : St = {
        ...rt,
        position: ze
      } : St = {
        position: ze,
        top: 0,
        left: 0
      }, St[lMr] = "100vw", St[uMr] = "100vh", Je || (St.opacity = 0), St;
    }, [P, ze, lt, Ze, Fe, Ge, rt, Je]),
    vt = kT.useRef(null);
  Lr(() => {
    if (!$) return;
    const St = te.current,
      qt = typeof St == "function" ? St() : St,
      Rn = (VHt(qt) ? qt.current : qt) || null || null;
    Rn !== vt.current && (Ie.setPositionReference(Rn), vt.current = Rn);
  }, [$, Ie, J, te]), kT.useEffect(() => {
    if (!$) return;
    const St = te.current;
    typeof St != "function" && VHt(St) && St.current !== vt.current && (Ie.setPositionReference(St.current), vt.current = St.current);
  }, [$, Ie, J, te]), kT.useEffect(() => {
    if (E && $ && De.reference && De.floating) return zme(De.reference, De.floating, Me, Ve);
  }, [E, $, De, Me, Ve]);
  const Rt = Q_(We),
    ht = WHt(l, Rt, W),
    wt = PS(We) || "center",
    dn = !!at.hide?.referenceHidden;
  Lr(() => {
    j && $ && Je && Rt !== oe && B(Rt);
  }, [j, $, Je, Rt, oe]);
  const Vt = kT.useMemo(() => ({
      position: "absolute",
      top: at.arrow?.y,
      left: at.arrow?.x
    }), [at.arrow]),
    bn = at.arrow?.centerOffset !== 0;
  return kT.useMemo(() => ({
    positionerStyles: Re,
    arrowStyles: Vt,
    arrowRef: we,
    arrowUncentered: bn,
    side: ht,
    align: wt,
    physicalSide: Rt,
    anchorHidden: dn,
    refs: Ie,
    context: re,
    isPositioned: Je,
    update: Me
  }), [Re, Vt, we, bn, ht, wt, Rt, dn, Ie, re, Je, Me]);
}
i(dMr, "useAnchorPositioningWithHook");
function VHt(r) {
  return r != null && "current" in r;
}
i(VHt, "isRef"), Gi(), Ol();
function Tq(r) {
  return r === "starting" ? _8i : yl;
}
i(Tq, "getDisabledMountTransitionStyles");
function qQ(r, e, {
  styles: a,
  transitionStatus: s,
  props: l,
  refs: u,
  hidden: p,
  inert: m = !1
}) {
  const b = {
    ...a
  };
  return m && (b.pointerEvents = "none"), Ui("div", r, {
    state: e,
    ref: u,
    props: [{
      role: "presentation",
      hidden: p,
      style: b
    }, Tq(s), l],
    stateAttributesMapping: p8
  });
}
i(qQ, "usePositioner");
var pMr = eZn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      anchor: u,
      positionMethod: p = "absolute",
      side: m = "top",
      align: b = "center",
      sideOffset: g = 0,
      alignOffset: _ = 0,
      collisionBoundary: k = "clipping-ancestors",
      collisionPadding: x = 5,
      arrowPadding: C = 5,
      sticky: E = !1,
      disableAnchorTracking: A = !1,
      collisionAvoidance: $ = rHt,
      style: I,
      ...R
    } = e,
    M = _q(),
    P = aMr(),
    j = M.useState("open"),
    L = M.useState("mounted"),
    z = M.useState("trackCursorAxis"),
    B = M.useState("disableHoverablePopup"),
    F = M.useState("floatingRootContext"),
    q = M.useState("instantType"),
    H = M.useState("transitionStatus"),
    Z = M.useState("adaptiveOrigin"),
    V = BQ({
      anchor: u,
      positionMethod: p,
      floatingRootContext: F,
      mounted: L,
      side: m,
      sideOffset: g,
      align: b,
      alignOffset: _,
      collisionBoundary: k,
      collisionPadding: x,
      sticky: E,
      arrowPadding: C,
      disableAnchorTracking: A,
      keepMounted: P,
      collisionAvoidance: $,
      adaptiveOrigin: Z
    }),
    K = eZn.useMemo(() => ({
      open: j,
      side: V.side,
      align: V.align,
      anchorHidden: V.anchorHidden,
      instant: z !== "none" ? "tracking-cursor" : q
    }), [j, V.side, V.align, V.anchorHidden, z, q]),
    X = qQ(e, K, {
      styles: V.positionerStyles,
      transitionStatus: H,
      props: R,
      refs: [a, M.useStateSetter("positionerElement")],
      hidden: !L,
      inert: !j || z === "both" || B
    });
  return Dhi(GHt.Provider, {
    value: V,
    children: X
  });
}, "TooltipPositioner"));
pMr.displayName = "TooltipPositioner", Gi();
var mMr = Fhi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = _q(),
    {
      side: b,
      align: g
    } = dDe(),
    _ = m.useState("open"),
    k = m.useState("instantType"),
    x = m.useState("transitionStatus"),
    C = m.useState("popupProps"),
    E = m.useState("floatingRootContext"),
    A = m.useState("disabled"),
    $ = m.useState("closeDelay");
  jb({
    open: _,
    ref: m.context.popupRef,
    onComplete() {
      _ && m.context.onOpenChangeComplete?.(!0);
    }
  }), sDe(E, {
    enabled: !A,
    closeDelay: $
  });
  const I = m.useStateSetter("popupElement");
  return Ui("div", e, {
    state: {
      open: _,
      side: b,
      align: g,
      instant: k,
      transitionStatus: x
    },
    ref: [a, m.context.popupRef, I],
    props: [Sbe, C, Tq(x), p],
    stateAttributesMapping: PQ
  });
}, "TooltipPopup"));
mMr.displayName = "TooltipPopup", Gi();
var fMr = Ohi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = _q(),
    {
      arrowRef: b,
      side: g,
      align: _,
      arrowUncentered: k,
      arrowStyles: x
    } = dDe(),
    C = m.useState("open"),
    E = m.useState("instantType");
  return Ui("div", e, {
    state: {
      open: C,
      side: g,
      align: _,
      uncentered: k,
      instant: E
    },
    ref: [a, b],
    props: [{
      style: x,
      "aria-hidden": !0
    }, p],
    stateAttributesMapping: p8
  });
}, "TooltipArrow"));
fMr.displayName = "TooltipArrow";
var hMr = i(function (e) {
  const {
      delay: a,
      closeDelay: s,
      timeout: l = 400
    } = e,
    u = zhi.useMemo(() => ({
      open: a,
      close: s
    }), [a, s]);
  return nZn(zHt.Provider, {
    value: a,
    children: nZn(GNr, {
      delay: u,
      timeoutMs: l,
      children: e.children
    })
  });
}, "TooltipProvider");
hMr.displayName = "TooltipProvider", Gi(), r$t();
function UQ(r) {
  return CIe(19) ? r : r ? "true" : void 0;
}
i(UQ, "inertValue");
function ZHt(r) {
  const [e, a] = Uhi.useState({
    current: r,
    previous: null
  });
  return Object.is(r, e.current) || a({
    current: r,
    previous: e.current
  }), e.previous;
}
i(ZHt, "usePreviousValue"), Co(), yc(), Gp(), Co(), yc(), Ol(), FS(), ou();
function Lbe(r) {
  const e = _0(r);
  let a = parseFloat(e.width) || 0,
    s = parseFloat(e.height) || 0;
  const l = bc(r),
    u = l ? r.offsetWidth : a,
    p = l ? r.offsetHeight : s;
  return (vB(a) !== u || vB(s) !== p) && (a = u, s = p), {
    width: a,
    height: s
  };
}
i(Lbe, "getCssDimensions");
var KHt = "--popup-width",
  XHt = "--popup-height";
function gMr(r) {
  const {
      popupElement: e,
      positionerElement: a,
      content: s,
      mounted: l,
      onMeasureLayout: u,
      onMeasureLayoutComplete: p,
      side: m,
      direction: b
    } = r,
    g = zQ(e, !0),
    _ = N$(),
    k = STe.useRef(null),
    x = STe.useRef(!0),
    C = STe.useRef(ec),
    E = Hr(u),
    A = Hr(p),
    $ = STe.useMemo(() => bMr(m, b), [m, b]);
  Lr(() => {
    if (!l) {
      C.current = ec, x.current = !0, k.current = null;
      return;
    }
    if (!e || !a) return;
    C.current = YHt(e, $), mDe(e, "auto");
    const I = Dbe(e, "position", "static"),
      R = Dbe(e, "transform", "none"),
      M = Dbe(e, "scale", "1"),
      P = YHt(a, {
        [sMr]: "max-content",
        [cMr]: "max-content"
      });
    function j() {
      I(), R(), P();
    }
    i(j, "restoreMeasurementOverrides");
    function L() {
      j(), M();
    }
    if (i(L, "restoreMeasurementOverridesIncludingScale"), E?.(), x.current || k.current === null) {
      Fbe(a, "max-content");
      const q = Lbe(e);
      return k.current = q, Fbe(a, q), L(), A?.(null, q), x.current = !1, () => {
        C.current(), C.current = ec;
      };
    }
    Fbe(a, "max-content");
    const z = k.current,
      B = Lbe(e);
    k.current = B, mDe(e, z), L(), A?.(z, B), Fbe(a, B);
    const F = new AbortController();
    return _.request(() => {
      mDe(e, B), g(() => {
        e.style.setProperty(KHt, "auto"), e.style.setProperty(XHt, "auto");
      }, F.signal);
    }), () => {
      F.abort(), _.cancel(), C.current(), C.current = ec;
    };
  }, [s, e, a, g, _, l, E, A, $]);
}
i(gMr, "usePopupAutoResize");
function bMr(r, e) {
  const a = r === "top",
    s = r === "left" || r === (e === "rtl" ? "inline-end" : "inline-start");
  return !a && !s ? yl : {
    position: "absolute",
    [a ? "bottom" : "top"]: "0",
    [s ? "right" : "left"]: "0"
  };
}
i(bMr, "getPopupAnchoringStyles");
function Dbe(r, e, a) {
  const s = r.style.getPropertyValue(e);
  return r.style.setProperty(e, a), () => {
    r.style.setProperty(e, s);
  };
}
i(Dbe, "overrideElementStyle");
function YHt(r, e) {
  const a = [];
  for (const [s, l] of Object.entries(e)) a.push(Dbe(r, s, l));
  return a.length ? () => {
    a.forEach(s => s());
  } : ec;
}
i(YHt, "applyElementStyles");
function mDe(r, e) {
  const a = e === "auto" ? "auto" : `${e.width}px`,
    s = e === "auto" ? "auto" : `${e.height}px`;
  r.style.setProperty(KHt, a), r.style.setProperty(XHt, s);
}
i(mDe, "setPopupCssSize");
function Fbe(r, e) {
  const a = e === "max-content" ? "max-content" : `${e.width}px`,
    s = e === "max-content" ? "max-content" : `${e.height}px`;
  r.style.setProperty(U8i, a), r.style.setProperty(G8i, s);
}
i(Fbe, "setPositionerCssSize"), e3(), Gp(), FS();
var W8i = {
    name: "adaptiveOrigin",
    async fn(r) {
      const {
          x: e,
          y: a,
          rects: {
            floating: s
          },
          elements: {
            floating: l
          },
          platform: u,
          strategy: p,
          placement: m
        } = r,
        b = nd(l),
        g = b.getComputedStyle(l);
      if (!(g.transitionDuration !== "0s" && g.transitionDuration !== "")) return {
        x: e,
        y: a,
        data: pDe
      };
      const k = await u.getOffsetParent?.(l);
      let x = {
        width: 0,
        height: 0
      };
      if (p === "fixed" && b?.visualViewport) x = {
        width: b.visualViewport.width,
        height: b.visualViewport.height
      };else if (k === b) {
        const R = wc(l);
        x = {
          width: R.documentElement.clientWidth,
          height: R.documentElement.clientHeight
        };
      } else (await u.isElement?.(k)) && (x = await u.getDimensions(k));
      const C = Q_(m);
      let E = e,
        A = a;
      C === "left" && (E = x.width - (e + s.width)), C === "top" && (A = x.height - (a + s.height));
      const $ = C === "left" ? "right" : pDe.sideX,
        I = C === "top" ? "bottom" : pDe.sideY;
      return {
        x: E,
        y: A,
        data: {
          sideX: $,
          sideY: I
        }
      };
    }
  },
  H8i = "data-activation-direction",
  JHt = {
    activationDirection: i(r => r ? {
      [H8i]: r
    } : null, "activationDirection")
  };
function fDe(r) {
  const {
      store: e,
      side: a,
      children: s
    } = r,
    l = Bd(),
    u = e.useState("activeTriggerElement"),
    p = e.useState("activeTriggerId"),
    m = e.useState("open"),
    b = e.useState("payload"),
    g = e.useState("mounted"),
    _ = e.useState("popupElement"),
    k = e.useState("positionerElement"),
    x = ZHt(m ? u : null),
    C = _Mr(p, b),
    E = q_.useRef(null),
    [A, $] = q_.useState(null),
    [I, R] = q_.useState(null),
    M = q_.useRef(null),
    P = q_.useRef(null),
    j = zQ(M, !0),
    L = N$(),
    z = q_.useRef(null),
    [B, F] = q_.useState(null),
    [q, H] = q_.useState(!1);
  Lr(() => (e.set("adaptiveOrigin", W8i), () => {
    e.set("adaptiveOrigin", void 0);
  }), [e]);
  const Z = Hr(() => {
      M.current?.style.setProperty("animation", "none"), M.current?.style.setProperty("transition", "none"), P.current?.style.setProperty("display", "none");
    }),
    V = Hr(ie => {
      M.current?.style.removeProperty("animation"), M.current?.style.removeProperty("transition"), P.current?.style.removeProperty("display"), ie && F(ie);
    }),
    K = Hr(() => {
      z.current?.abort();
      const ie = new AbortController();
      z.current = ie, j(() => {
        $(null), F(null), E.current = null;
      }, ie.signal);
    }),
    X = q_.useRef(null);
  Lr(() => {
    (!m || !g) && (X.current = null);
  }, [m, g]), Lr(() => {
    if (u && x && u !== x && X.current !== u && E.current) {
      $(E.current), H(!0);
      const ie = wMr(x, u);
      R(ie), X.current = u;
    }
  }, [u, x]), Lr(() => {
    A != null && (z.current?.abort(), H(!0), L.request(() => {
      qhi.flushSync(() => {
        H(!1);
      }), K();
    }));
  }, [C, A, K, L]), Lr(() => {
    const ie = M.current;
    if (!ie) return;
    const W = wc(ie).createElement("div");
    for (const oe of Array.from(ie.childNodes)) W.appendChild(oe.cloneNode(!0));
    E.current = W;
  });
  const J = A != null;
  let te;
  J ? te = Ghi(q_.Fragment, {
    children: [W8t("div", {
      "data-previous": !0,
      inert: UQ(!0),
      ref: P,
      style: {
        ...(B ? {
          [KHt]: `${B.width}px`,
          [XHt]: `${B.height}px`
        } : null),
        position: "absolute"
      },
      "data-ending-style": q ? void 0 : ""
    }, "previous"), W8t("div", {
      "data-current": !0,
      ref: M,
      "data-starting-style": q ? "" : void 0,
      children: s
    }, C)]
  }) : te = W8t("div", {
    "data-current": !0,
    ref: M,
    children: s
  }, C), Lr(() => {
    const ie = P.current;
    !ie || !A || ie.replaceChildren(...Array.from(A.childNodes));
  }, [A]), gMr({
    popupElement: _,
    positionerElement: k,
    mounted: g,
    content: b,
    onMeasureLayout: Z,
    onMeasureLayoutComplete: V,
    side: a,
    direction: l
  });
  const ne = {
    activationDirection: yMr(I),
    transitioning: J
  };
  return {
    children: te,
    state: ne
  };
}
i(fDe, "usePopupViewport");
function yMr(r) {
  if (r) return `${QHt(r.horizontal, 5, "right", "left")} ${QHt(r.vertical, 5, "down", "up")}`;
}
i(yMr, "getActivationDirection");
function QHt(r, e, a, s) {
  return r > e ? a : r < -e ? s : "";
}
i(QHt, "getValueWithTolerance");
function wMr(r, e) {
  const a = r.getBoundingClientRect(),
    s = e.getBoundingClientRect(),
    l = {
      x: a.left + a.width / 2,
      y: a.top + a.height / 2
    },
    u = {
      x: s.left + s.width / 2,
      y: s.top + s.height / 2
    };
  return {
    horizontal: u.x - l.x,
    vertical: u.y - l.y
  };
}
i(wMr, "calculateRelativePosition");
function _Mr(r, e) {
  const [a, s] = q_.useState(0),
    l = q_.useRef(r),
    u = q_.useRef(e),
    p = q_.useRef(!1);
  return Lr(() => {
    const m = l.current,
      b = u.current,
      g = r !== m,
      _ = e !== b;
    g ? (s(k => k + 1), p.current = !_) : p.current && _ && (s(k => k + 1), p.current = !1), l.current = r, u.current = e;
  }, [r, e]), `${r ?? "current"}-${a}`;
}
i(_Mr, "usePopupContentKey");
var vMr = Bhi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      children: p,
      ...m
    } = e,
    b = _q(),
    g = dDe(),
    _ = b.useState("instantType"),
    {
      children: k,
      state: x
    } = fDe({
      store: b,
      side: g.side,
      children: p
    }),
    C = {
      activationDirection: x.activationDirection,
      transitioning: x.transitioning,
      instant: _
    };
  return Ui("div", e, {
    state: C,
    ref: a,
    props: [m, {
      children: k
    }],
    stateAttributesMapping: JHt
  });
}, "TooltipViewport"));
vMr.displayName = "TooltipViewport";
var kMr = class extends _Ht {
  constructor() {
    super(JRr(), "Tooltip");
  }
  open(e) {
    this.openByTrigger(e);
  }
  close() {
    this.closePopup();
  }
  get isOpen() {
    return this.attachedStore?.select("open") ?? !1;
  }
};
i(kMr, "TooltipHandle");
var xMr = kMr;
function CMr() {
  return new xMr();
}
i(CMr, "createTooltipHandle"), zo(), zo(), $me();
var SMr = {
    popup: {
      "--ui-floating-anchor-offset-x": "ui-1j6m33m ui-ionq63 ui-l7rd01",
      "--ui-floating-anchor-offset-y": "ui-14hk5xf ui-wyo6tf ui-17dzj2r",
      k6sLGO: "ui-1so62im",
      k3nNDw: "ui-ctpfpq",
      kKVMdj: "ui-1yjmni4",
      kyAemX: "ui-1hr7t8a",
      k44tkh: "ui-ykr0s4 ui-p0ivey ui-1s1fvk8",
      k1ekBW: "ui-11xpdln",
      kAMwcw: "ui-19frgs0",
      kIyJzY: "ui-7pq1vu ui-1fdgx8g ui-sagj69",
      k3aq6I: "ui-1c071of ui-dv15d5",
      $$css: !0
    },
    positioner: {
      "--ui-floating-anchor-fade-duration": "ui-1kwwprx ui-5ece57 ui-4rr00i",
      kSiTet: "ui-1hc1fzr ui-4itv7f ui-fwszop",
      $$css: !0
    }
  },
  GQ = SMr.popup,
  V8i = SMr.positioner,
  Z8i = {
    transition: `opacity var(--ui-floating-anchor-fade-duration) ${EQn["--cursor-easing-out-quint"]}`
  };
function $q(...r) {
  const e = _n(V8i, ...r);
  return {
    ...e,
    style: {
      ...e.style,
      ...Z8i
    }
  };
}
i($q, "floatingAnchorPositionerProps");
var hDe = {
    border: {
      k5JduY: "ui-1s928wv",
      kwXMNM: "ui-1j6awrg",
      k3foIR: "ui-1m1drc7",
      kH8aOt: "ui-1unh1gc",
      k8Iv0R: "ui-1xrz1ek",
      kc1e00: "ui-1iygr5g",
      kDVEDD: "ui-itxdhh",
      kUfP38: "ui-1k48kgn",
      kbMawA: "ui-1o7vem3",
      kloYau: "ui-2q1x1w",
      $$css: !0
    }
  },
  zg = {
    positioner: {
      kY2c9j: "ui-2hst0z",
      $$css: !0
    },
    popupPositioner: {
      kY2c9j: "ui-fc2p8",
      $$css: !0
    },
    popupShadow: {
      kGVxlE: "ui-1x78n9t",
      $$css: !0
    },
    tooltipShadow: {
      kGVxlE: "ui-4l6n3x",
      $$css: !0
    },
    popupRadius: {
      kaIpWk: "ui-1pkpdue",
      $$css: !0
    },
    tooltipRadius: {
      kaIpWk: "ui-15ujvgx",
      $$css: !0
    },
    surface: {
      kB7OPa: "ui-9f619",
      kVAEAm: "ui-1n2onr6",
      kWkggS: "ui-f1vpex",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      ke9TFa: "ui-10w94by",
      k8ry5P: "ui-18oe1m7",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      k2ei4v: "ui-14e42zd",
      kVhnKS: "ui-stzfhl",
      kaIpWk: "ui-1pkpdue",
      kMwMTN: "ui-1wd3ewq",
      kMv6JI: "ui-1acoasx",
      kGuDYH: "ui-11wthnw",
      kLWn49: "ui-1ja60sm",
      kb6lSQ: "ui-vu1jfw",
      khiITx: "ui-vmahel",
      kTUp5R: "ui-lh3980",
      $$css: !0
    },
    popupLayout: {
      k1xSpc: "ui-1lliihq",
      kzqmXN: "ui-ezivpi",
      ks0D6T: "ui-w5ewwj",
      kHjlTd: "ui-j0a0fe",
      $$css: !0
    },
    popupInset: {
      kLKAdn: "ui-uve7l6",
      kwRFfy: "ui-196pc8s",
      kGO01o: "ui-1rgtt3y",
      kZCmMZ: "ui-22095l",
      $$css: !0
    },
    previewCardInset: {
      kLKAdn: "ui-oyc9vk",
      kwRFfy: "ui-1fg0g13",
      kGO01o: "ui-2lprc",
      kZCmMZ: "ui-1tajz9i",
      $$css: !0
    },
    popupInteractive: {
      kfzvcC: "ui-67bb7w",
      kfSwDN: "ui-1hx0egp",
      $$css: !0
    },
    popupSurfaceMd: {
      kaIpWk: "ui-1pkpdue",
      $$css: !0
    },
    tooltipSurface: {
      "--ui-surface-hairline-width": "ui-10ssw4j",
      kGuDYH: "ui-mppzg7",
      kLWn49: "ui-l68z86",
      kb6lSQ: "ui-55tv1j",
      kLKAdn: "ui-3jsnqb",
      kGO01o: "ui-1w5ico7",
      kwRFfy: "ui-180w9kh",
      kZCmMZ: "ui-1vs96pt",
      $$css: !0
    }
  },
  EMr = zg.positioner,
  gDe = [zg.surface, hDe.border],
  AMr = [EMr, zg.popupShadow, zg.popupRadius],
  K8i = [EMr, zg.tooltipShadow, zg.tooltipRadius],
  qEa = [gDe, zg.popupShadow],
  X8i = [zg.tooltipRadius, zg.tooltipSurface],
  Y8i = zg.popupLayout,
  J8i = zg.popupInset,
  TMr = zg.previewCardInset,
  $Mr = [Y8i, J8i],
  Q8i = zg.popupInteractive,
  bDe = [zg.surface, hDe.border],
  eEi = zg.popupSurfaceMd,
  UEa = zg.popupShadow,
  GEa = zg.tooltipShadow,
  tEi = zg.popupPositioner,
  Obe = [tEi, zg.popupShadow, zg.popupRadius],
  yDe = "top",
  nEi = 300,
  zbe = 100;
function IMr(r) {
  const [e, a = "center"] = r.split("-");
  return {
    side: e,
    align: a
  };
}
i(IMr, "getFloatingAnchorPlacement");
function NMr(r) {
  return typeof r == "number" ? {
    sideOffset: r
  } : {
    sideOffset: r.mainAxis,
    alignOffset: r.alignmentAxis
  };
}
i(NMr, "getFloatingAnchorOffset");
function RMr(r, e) {
  return {
    side: e,
    align: "shift",
    fallbackAxisSide: r ? "none" : "start"
  };
}
i(RMr, "getFloatingAnchorCollisionAvoidance");
function KP(r, e, a, s) {
  const l = Zhi(13),
    u = s === void 0 ? "flip" : s;
  let p;
  l[0] !== r ? (p = IMr(r), l[0] = r, l[1] = p) : p = l[1];
  const {
    side: m,
    align: b
  } = p;
  let g;
  l[2] !== e ? (g = NMr(e), l[2] = e, l[3] = g) : g = l[3];
  const {
    sideOffset: _,
    alignOffset: k
  } = g;
  let x;
  l[4] !== a || l[5] !== u ? (x = RMr(a, u), l[4] = a, l[5] = u, l[6] = x) : x = l[6];
  const C = x;
  let E;
  return l[7] !== b || l[8] !== k || l[9] !== C || l[10] !== m || l[11] !== _ ? (E = {
    side: m,
    align: b,
    sideOffset: _,
    alignOffset: k,
    collisionAvoidance: C,
    positionMethod: "fixed"
  }, l[7] = b, l[8] = k, l[9] = C, l[10] = m, l[11] = _, l[12] = E) : E = l[12], E;
}
i(KP, "useFloatingAnchorPositionerProps"), Ume();
function eVt(r, e) {
  const a = Khi(3),
    s = i3(r),
    l = i3(e);
  let u;
  return a[0] !== s || a[1] !== l ? (u = i(p => {
    if (p == null) return;
    const {
        ownerDocument: m
      } = p,
      b = i(g => {
        const _ = g.target,
          k = m.defaultView?.Element;
        if (k === void 0 || !(_ instanceof k)) return;
        const x = l.current;
        if (x == null) return;
        const C = m.getElementById(x);
        C != null && _.contains(C) && s.current.close();
      }, "dismissOnScroll");
    return m.addEventListener("scroll", b, {
      capture: !0,
      passive: !0
    }), () => {
      m.removeEventListener("scroll", b, !0);
    };
  }, "t0"), a[0] = s, a[1] = l, a[2] = u) : u = a[2], u;
}
i(eVt, "useFloatingScrollDismissRef"), s3();
var rEi = Xhi(null),
  wDe = Jhi(!1);
function WQ(r) {
  const e = Yhi(3),
    {
      children: a,
      dismiss: s
    } = r,
    u = Qhi(wDe) || s;
  let p;
  return e[0] !== a || e[1] !== u ? (p = egi(wDe.Provider, {
    value: u,
    children: a
  }), e[0] = a, e[1] = u, e[2] = p) : p = e[2], p;
}
i(WQ, "TooltipInstantDismissProvider");
var iEi = {
    base: {
      kfSwDN: "ui-87ps6o",
      kfzvcC: "ui-47corl",
      $$css: !0
    }
  },
  MMr = new WeakMap(),
  PMr = 0;
function jMr() {
  return PMr += 1, `ui-tooltip-${PMr}`;
}
i(jMr, "nextDescriptionId");
var LMr = Hhi(null);
function Bbe(r) {
  const e = H8t(LMr);
  if (e === null) throw new Error(`${r} must be used within Tooltip.Root`);
  return e;
}
i(Bbe, "useTooltipCompoundContext");
function DMr(r, e) {
  const a = jz(12);
  let s;
  a[0] !== r ? (s = i(() => r ? null : GP.createHandle(), "t0"), a[0] = r, a[1] = s) : s = a[1];
  const [l] = jX(s),
    [u, p] = jX(!1);
  l !== null && e !== void 0 && !u && p(!0);
  const [m, b] = jX(!1),
    g = ETe(!1),
    _ = ETe(!1),
    k = ETe(null);
  let x;
  a[2] === Symbol.for("react.memo_cache_sentinel") ? (x = i(() => {
    Vhi(() => {
      p(!0);
    });
  }, "t1"), a[2] = x) : x = a[2];
  const C = x;
  let E;
  a[3] === Symbol.for("react.memo_cache_sentinel") ? (E = i(j => {
    _.current || (k.current === null && !g.current && C(), _.current || (k.current = j));
  }, "t2"), a[3] = E) : E = a[3];
  const A = E;
  let $;
  a[4] === Symbol.for("react.memo_cache_sentinel") ? ($ = i(() => {
    g.current = !0, b(!0);
  }, "t3"), a[4] = $) : $ = a[4];
  const I = $;
  let R, M;
  a[5] !== m ? (R = i(() => {
    if (!m) return;
    _.current = !0;
    const j = k.current;
    if (k.current = null, j?.target.matches(":focus")) {
      const L = new FocusEvent("focusin", {
        bubbles: !0,
        relatedTarget: j.relatedTarget
      });
      MMr.set(L, j.trigger), j.target.dispatchEvent(L);
    }
  }, "t4"), M = [m], a[5] = m, a[6] = R, a[7] = M) : (R = a[6], M = a[7]), rZn(R, M);
  let P;
  return a[8] !== l || a[9] !== m || a[10] !== u ? (P = l === null ? null : {
    handle: l,
    mountRoot: C,
    mountRootOnFocus: A,
    onRootCommit: I,
    rootCommitted: m,
    rootMounted: u
  }, a[8] = l, a[9] = m, a[10] = u, a[11] = P) : P = a[11], P;
}
i(DMr, "useLazyBaseRoot");