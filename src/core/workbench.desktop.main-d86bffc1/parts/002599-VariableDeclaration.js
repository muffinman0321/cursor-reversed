var ImS = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: n,
          y: i,
          placement: r,
          rects: s,
          platform: o,
          elements: a,
          middlewareData: c
        } = t,
        {
          element: l,
          padding: u = 0,
          offsetParent: h = "real"
        } = Cat(e, t) || {};
      if (l == null) return {};
      const p = uom(u),
        g = {
          x: n,
          y: i
        },
        f = Ila(r),
        v = Ela(f),
        b = await o.getDimensions(l),
        y = f === "y",
        w = y ? "top" : "left",
        E = y ? "bottom" : "right",
        x = y ? "clientHeight" : "clientWidth",
        A = s.reference[v] + s.reference[f] - g[f] - s.floating[v],
        M = g[f] - s.reference[f],
        D = h === "real" ? await o.getOffsetParent?.(l) : a.floating;
      let L = a.floating[x] || s.floating[v];
      (!L || !(await o.isElement?.(D))) && (L = a.floating[x] || s.floating[v]);
      const O = A / 2 - M / 2,
        F = L / 2 - b[v] / 2 - 1,
        H = Math.min(p[w], F),
        B = Math.min(p[E], F),
        G = H,
        j = L - b[v] - B,
        q = L / 2 - b[v] / 2 + O,
        z = aom(G, q, j),
        Y = !c.arrow && nGe(r) != null && q !== z && s.reference[v] / 2 - (q < G ? H : B) - b[v] / 2 < 0,
        Z = Y ? q < G ? q - G : q - j : 0;
      return {
        [f]: g[f] + Z,
        data: {
          [f]: z,
          centerOffset: q - z - Z,
          ...(Y && {
            alignmentOffset: Z
          })
        },
        reset: Y
      };
    }
  }),
  xmS = (e, t) => {
    const {
      name: n,
      fn: i
    } = ImS(e);
    return {
      name: n,
      fn: i,
      options: [e, t]
    };
  };
I();
var AmS = {
  name: "hide",
  async fn(e) {
    const {
        width: t,
        height: n,
        x: i,
        y: r
      } = e.rects.reference,
      s = t === 0 && n === 0 && i === 0 && r === 0,
      o = await e.platform.detectOverflow(e, {
        elementContext: "reference"
      });
    return {
      data: {
        referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || s
      }
    };
  }
};
I();
var nCr = {
  sideX: "left",
  sideY: "top"
};
I();
var Vam = "--available-width",
  qam = "--available-height",
  RmS = "--anchor-width",
  MmS = "--anchor-height",
  DmS = "--transform-origin",
  PmS = "--positioner-width",
  LmS = "--positioner-height",
  zam = Vam,
  Kam = qam;
function Yam(e, t, n) {
  const i = e === "inline-start" || e === "inline-end";
  return {
    top: "top",
    right: i ? n ? "inline-start" : "inline-end" : "right",
    bottom: "bottom",
    left: i ? n ? "inline-end" : "inline-start" : "left"
  }[t];
}
function Xam(e, t, n) {
  const {
    rects: i,
    placement: r
  } = e;
  return {
    side: Yam(t, fme(r), n),
    align: nGe(r) || "center",
    anchor: {
      width: i.reference.width,
      height: i.reference.height
    },
    positioner: {
      width: i.floating.width,
      height: i.floating.height
    }
  };
}
function NmS(e) {
  return OmS(e, XpS);
}
function OmS(e, t) {
  const {
      anchor: n,
      positionMethod: i = "absolute",
      side: r = "bottom",
      sideOffset: s = 0,
      align: o = "center",
      alignOffset: a = 0,
      collisionBoundary: c,
      collisionPadding: l = 5,
      sticky: u = !1,
      arrowPadding: h = 5,
      disableAnchorTracking: p = !1,
      inline: g,
      keepMounted: f = !1,
      floatingRootContext: v,
      mounted: b,
      collisionAvoidance: y,
      shift: w,
      nodeId: E,
      adaptiveOrigin: x,
      lazyFlip: A = !1,
      externalTree: M
    } = e,
    [D, L] = rGe.useState(null);
  !b && D !== null && L(null);
  const O = y.side || "flip",
    F = y.align || "flip",
    H = y.fallbackAxisSide || "end",
    B = w?.crossAxis ?? !1,
    G = w?.rootBoundary,
    j = typeof n == "function" ? n : void 0,
    q = j0(j),
    z = j ? q : n,
    Y = oce(n),
    Z = oce(b),
    K = jam() === "rtl",
    Q = D || {
      top: "top",
      right: "right",
      bottom: "bottom",
      left: "left",
      "inline-end": K ? "left" : "right",
      "inline-start": K ? "right" : "left"
    }[r],
    te = o === "center" ? Q : `${Q}-${o}`;
  let ee = l;
  typeof ee == "number" ? ee = {
    top: ee,
    right: ee,
    bottom: ee,
    left: ee
  } : ee && (ee = {
    top: ee.top || 0,
    right: ee.right || 0,
    bottom: ee.bottom || 0,
    left: ee.left || 0
  });
  const ne = 1,
    oe = r === "bottom" ? ne : 0,
    ce = r === "top" ? ne : 0,
    le = r === "right" ? ne : 0,
    ue = r === "left" ? ne : 0,
    de = {
      boundary: c === "clipping-ancestors" ? "clippingAncestors" : c,
      padding: ee
    },
    pe = rGe.useRef(null),
    fe = oce(s),
    me = oce(a),
    Ce = typeof s != "function" ? s : 0,
    ye = typeof a != "function" ? a : 0,
    ke = [];
  g && ke.push(g), ke.push(spS(gt => {
    const st = Xam(gt, r, K),
      tt = typeof fe.current == "function" ? fe.current(st) : fe.current,
      St = typeof me.current == "function" ? me.current(st) : me.current;
    return {
      mainAxis: tt,
      crossAxis: St,
      alignmentAxis: St
    };
  }, [Ce, ye, K, r]));
  const Re = F === "none" && O !== "shift",
    Ne = !Re && (u || B || O === "shift"),
    Ke = O === "none" ? null : cpS({
      ...de,
      padding: {
        top: ee.top + ne + oe,
        right: ee.right + ne + ue,
        bottom: ee.bottom + ne + ce,
        left: ee.left + ne + le
      },
      mainAxis: !B && O === "flip",
      crossAxis: F === "flip" ? "alignment" : !1,
      fallbackAxisSideDirection: H
    }),
    qe = Re ? null : opS({
      ...de,
      rootBoundary: G,
      mainAxis: F !== "none",
      crossAxis: Ne,
      limiter: u || B ? void 0 : apS(gt => {
        if (!pe.current) return {};
        const {
            width: st,
            height: tt
          } = pe.current.getBoundingClientRect(),
          St = LSe(fme(gt.placement)),
          kt = St === "y" ? st : tt,
          bt = St === "y" ? ee.left + ee.right : ee.top + ee.bottom;
        return {
          offset: kt / 2 + bt / 2
        };
      })
    }, [de, u, B, G, ee, F]);
  O === "shift" || F === "shift" || o === "center" ? ke.push(qe, Ke) : ke.push(Ke, qe), ke.push(lpS({
    ...de,
    apply({
      elements: {
        floating: gt
      },
      availableWidth: st,
      availableHeight: tt,
      rects: St
    }) {
      if (!Z.current) return;
      const kt = gt.style;
      kt.setProperty(zam, `${st}px`), kt.setProperty(Kam, `${tt}px`);
      const bt = V4(gt).devicePixelRatio || 1,
        {
          x: Bt,
          y: Xt,
          width: tn,
          height: ln
        } = St.reference,
        an = (Math.round((Bt + tn) * bt) - Math.round(Bt * bt)) / bt,
        pn = (Math.round((Xt + ln) * bt) - Math.round(Xt * bt)) / bt;
      kt.setProperty(RmS, `${an}px`), kt.setProperty(MmS, `${pn}px`);
    }
  }), xmS(gt => ({
    element: pe.current || xL(gt.elements.floating).createElement("div"),
    padding: pe.current ? h : 0,
    offsetParent: "floating"
  }), [h]), {
    name: "transformOrigin",
    fn(gt) {
      const {
          elements: {
            floating: st
          },
          middlewareData: tt,
          placement: St,
          platform: kt,
          rects: bt,
          y: Bt
        } = gt,
        Xt = fme(St),
        tn = nGe(St),
        ln = LSe(Xt) === "y",
        an = pe.current,
        pn = typeof s == "function" ? s(Xam(gt, r, K)) : s;
      let In;
      if (!an && tn && Math.abs(ln ? tt.shift?.x || 0 : tt.shift?.y || 0) <= 1) In = tn === "start" === (ln && kt.isRTL?.(st) === !0) ? "100%" : "0%";else {
        const Ln = ln ? tt.arrow?.x || 0 : tt.arrow?.y || 0,
          Ni = ln ? an?.clientWidth || 0 : an?.clientHeight || 0;
        In = `${Ln + Ni / 2}px`;
      }
      let Nn = Xt === "top" || Xt === "left" ? `calc(100% + ${pn}px)` : `${-pn}px`;
      return Ne && ln && Math.abs(tt.shift?.y || 0) > pn && (Nn = `${bt.reference.y + bt.reference.height / 2 - Bt}px`), st.style.setProperty(DmS, ln ? `${In} ${Nn}` : `${Nn} ${In}`), {};
    }
  }, AmS, x), nk(() => {
    !b && v && v.update({
      referenceElement: null,
      floatingElement: null,
      domReferenceElement: null,
      positionReference: null
    });
  }, [b, v]);
  const je = rGe.useMemo(() => ({
      ancestorScroll: !p,
      elementResize: !p && typeof ResizeObserver < "u",
      layoutShift: !p && typeof IntersectionObserver < "u"
    }), [p]),
    {
      refs: it,
      elements: Ge,
      x: Xe,
      y: Be,
      middlewareData: dt,
      update: et,
      placement: Qe,
      context: lt,
      isPositioned: xe,
      floatingStyles: rt
    } = t({
      rootContext: v,
      open: f ? b : void 0,
      placement: te,
      middleware: ke,
      strategy: i,
      whileElementsMounted: f ? void 0 : (...gt) => cam(...gt, je),
      nodeId: E,
      externalTree: M
    }),
    {
      sideX: Ue,
      sideY: mt
    } = dt.adaptiveOrigin || nCr,
    at = xe ? i : "fixed",
    Je = rGe.useMemo(() => {
      let gt;
      return xe ? x ? gt = {
        position: at,
        [Ue]: Xe,
        [mt]: Be
      } : gt = {
        ...rt,
        position: at
      } : gt = {
        position: at,
        top: 0,
        left: 0
      }, gt[zam] = "100vw", gt[Kam] = "100vh", xe || (gt.opacity = 0), gt;
    }, [x, at, Ue, Xe, mt, Be, rt, xe]),
    ht = rGe.useRef(null);
  nk(() => {
    if (!b) return;
    const gt = Y.current,
      st = typeof gt == "function" ? gt() : gt,
      St = (Zam(st) ? st.current : st) || null || null;
    St !== ht.current && (it.setPositionReference(St), ht.current = St);
  }, [b, it, z, Y]), rGe.useEffect(() => {
    if (!b) return;
    const gt = Y.current;
    typeof gt != "function" && Zam(gt) && gt.current !== ht.current && (it.setPositionReference(gt.current), ht.current = gt.current);
  }, [b, it, z, Y]), rGe.useEffect(() => {
    if (f && b && Ge.reference && Ge.floating) return cam(Ge.reference, Ge.floating, et, je);
  }, [f, b, Ge, et, je]);
  const Ot = fme(Qe),
    Tt = Yam(r, Ot, K),
    Wt = nGe(Qe) || "center",
    Ht = !!dt.hide?.referenceHidden;
  nk(() => {
    A && b && xe && Ot !== Q && L(Ot);
  }, [A, b, xe, Ot, Q]);
  const Pt = rGe.useMemo(() => ({
      position: "absolute",
      top: dt.arrow?.y,
      left: dt.arrow?.x
    }), [dt.arrow]),
    Kt = dt.arrow?.centerOffset !== 0;
  return rGe.useMemo(() => ({
    positionerStyles: Je,
    arrowStyles: Pt,
    arrowRef: pe,
    arrowUncentered: Kt,
    side: Tt,
    align: Wt,
    physicalSide: Ot,
    anchorHidden: Ht,
    refs: it,
    context: lt,
    isPositioned: xe,
    update: et
  }), [Je, Pt, pe, Kt, Tt, Wt, Ot, Ht, it, lt, xe, et]);
}
function Zam(e) {
  return e != null && "current" in e;
}
I();
import * as FmS from "./react-runtime/react/esm-index-production.js";
import { jsx as BmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Qam = FmS.forwardRef(function (t, n) {
  const {
    cutout: i,
    ...r
  } = t;
  let s;
  if (i) {
    const o = i.getBoundingClientRect();
    s = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${o.left}px ${o.top}px,${o.left}px ${o.bottom}px,${o.right}px ${o.bottom}px,${o.right}px ${o.top}px,${o.left}px ${o.top}px)`;
  }
  return BmS("div", {
    ref: n,
    role: "presentation",
    "data-base-ui-inert": "",
    ...r,
    style: {
      position: "fixed",
      inset: 0,
      userSelect: "none",
      WebkitUserSelect: "none",
      clipPath: s
    }
  });
});
process.env.NODE_ENV !== "production" && (Qam.displayName = "InternalBackdrop"), I(), I();
function Jam(e) {
  return e === "starting" ? rhS : IQ;
}
function UmS(e, t, {
  styles: n,
  transitionStatus: i,
  props: r,
  refs: s,
  hidden: o,
  inert: a = !1
}) {
  const c = {
    ...n
  };
  return a && (c.pointerEvents = "none"), UOe("div", e, {
    state: t,
    ref: s,
    props: [{
      role: "presentation",
      hidden: o,
      style: c
    }, Jam(i), r],
    stateAttributesMapping: yla
  });
}
I();
import * as $mS from "./react-runtime/react/esm-index-production.js";
I();
var ecm = {},
  tcm = {},
  ncm = "";
function iCr(e, t) {
  return YVn(e) ? e : t;
}
function icm(e, t, n) {
  return /hidden|clip/.test(e.getComputedStyle(iCr(t, n)).overflowY);
}
function HmS(e) {
  if (typeof document > "u") return !1;
  const t = xL(e);
  return V4(t).innerWidth - t.documentElement.clientWidth > 0;
}
function WmS(e) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
  const n = xL(e),
    i = n.documentElement,
    r = n.body,
    s = iCr(i, r),
    o = s.style.overflowY,
    a = i.style.scrollbarGutter;
  i.style.scrollbarGutter = "stable", s.style.overflowY = "scroll";
  const c = s.offsetWidth;
  s.style.overflowY = "hidden";
  const l = s.offsetWidth;
  return s.style.overflowY = o, i.style.scrollbarGutter = a, c === l;
}
function GmS(e) {
  const t = xL(e),
    n = t.documentElement,
    i = t.body,
    r = iCr(n, i),
    s = {
      overflowY: r.style.overflowY,
      overflowX: r.style.overflowX
    };
  return Object.assign(r.style, {
    overflowY: "hidden",
    overflowX: "hidden"
  }), () => {
    Object.assign(r.style, s);
  };
}
function jmS(e) {
  const t = xL(e),
    n = t.documentElement,
    i = t.body,
    r = V4(n);
  let s = 0,
    o = 0,
    a = !1;
  const c = JWe.create();
  if (PSe.engine.webkit && (r.visualViewport?.scale ?? 1) !== 1) return () => {};
  function l() {
    const g = r.getComputedStyle(n),
      f = r.getComputedStyle(i),
      y = (g.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    s = n.scrollTop, o = n.scrollLeft, ecm = {
      scrollbarGutter: n.style.scrollbarGutter,
      overflowY: n.style.overflowY,
      overflowX: n.style.overflowX
    }, ncm = n.style.scrollBehavior, tcm = {
      position: i.style.position,
      height: i.style.height,
      width: i.style.width,
      boxSizing: i.style.boxSizing,
      overflowY: i.style.overflowY,
      overflowX: i.style.overflowX,
      scrollBehavior: i.style.scrollBehavior
    };
    const w = n.scrollHeight > n.clientHeight,
      E = n.scrollWidth > n.clientWidth,
      x = g.overflowY === "scroll" || f.overflowY === "scroll",
      A = g.overflowX === "scroll" || f.overflowX === "scroll",
      M = Math.max(0, r.innerWidth - i.clientWidth),
      D = Math.max(0, r.innerHeight - i.clientHeight),
      L = parseFloat(f.marginTop) + parseFloat(f.marginBottom),
      O = parseFloat(f.marginLeft) + parseFloat(f.marginRight),
      F = iCr(n, i);
    if (a = WmS(e), a) {
      n.style.scrollbarGutter = y, F.style.overflowY = "hidden", F.style.overflowX = "hidden";
      return;
    }
    Object.assign(n.style, {
      scrollbarGutter: y,
      overflowY: "hidden",
      overflowX: "hidden"
    }), (w || x) && (n.style.overflowY = "scroll"), (E || A) && (n.style.overflowX = "scroll"), Object.assign(i.style, {
      position: "relative",
      height: L || D ? `calc(100dvh - ${L + D}px)` : "100dvh",
      width: O || M ? `calc(100vw - ${O + M}px)` : "100vw",
      boxSizing: "border-box",
      overflowY: "hidden",
      overflowX: "hidden",
      scrollBehavior: "unset"
    }), i.scrollTop = s, i.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset";
  }
  function u() {
    Object.assign(n.style, ecm), Object.assign(i.style, tcm), a || (n.scrollTop = s, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = ncm);
  }
  function h() {
    u(), c.request(l);
  }
  l();
  const p = fE(r, "resize", h);
  return () => {
    c.cancel(), u(), typeof r.removeEventListener == "function" && p();
  };
}
var VmS = class {
    lockCount = 0;
    restore = null;
    timeoutLock = YWe.create();
    timeoutUnlock = YWe.create();
    acquire(e) {
      return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
    }
    release = () => {
      this.lockCount -= 1, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
    };
    unlock = () => {
      this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
    };
    lock(e) {
      if (this.lockCount === 0 || this.restore !== null) return;
      const t = xL(e),
        n = t.documentElement,
        i = t.body,
        r = V4(n);
      if (icm(r, n, i)) {
        const o = new r.MutationObserver(() => {
            icm(r, n, i) || (o.disconnect(), this.restore = null, this.lock(e));
          }),
          a = {
            attributes: !0
          };
        o.observe(n, a), o.observe(i, a), this.restore = () => o.disconnect();
        return;
      }
      const s = PSe.os.ios || !HmS(e);
      this.restore = s ? GmS(e) : jmS(e);
    }
  },
  qmS = new VmS();
function zmS(e = !0, t = null) {
  nk(() => {
    if (e) return qmS.acquire(t);
  }, [e, t]);
}
var KmS = 20;
function YmS(e, t, n, i) {
  const [r, s] = $mS.useState(!1);
  nk(() => {
    if (!e || !t || n == null) {
      s(!1);
      return;
    }
    const o = xL(n).documentElement.clientWidth,
      a = n.offsetWidth;
    s(o > 0 && a > 0 && a >= o - KmS);
  }, [e, t, n]), zmS(e && (!t || r), i);
}
import { jsx as rcm, jsxs as XmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var scm = Uam.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      anchor: o,
      positionMethod: a,
      side: c,
      align: l,
      sideOffset: u,
      alignOffset: h,
      collisionBoundary: p = "clipping-ancestors",
      collisionPadding: g,
      arrowPadding: f,
      sticky: v,
      disableAnchorTracking: b = !1,
      collisionAvoidance: y = ahS,
      ...w
    } = t,
    E = exe(),
    x = EmS(),
    A = hhS(),
    M = E.useState("floatingRootContext"),
    D = E.useState("mounted"),
    L = E.useState("open"),
    O = E.useState("openChangeReason"),
    F = E.useState("activeTriggerElement"),
    H = E.useState("modal"),
    B = E.useState("openMethod"),
    G = E.useState("positionerElement"),
    j = E.useState("instantType"),
    q = E.useState("transitionStatus"),
    z = E.useState("adaptiveOrigin"),
    Y = Uam.useRef(null),
    Z = zwr(G),
    X = NmS({
      anchor: o,
      floatingRootContext: M,
      positionMethod: a,
      mounted: D,
      side: c,
      sideOffset: u,
      align: l,
      alignOffset: h,
      arrowPadding: f,
      collisionBoundary: p,
      collisionPadding: g,
      sticky: v,
      disableAnchorTracking: b,
      keepMounted: x,
      nodeId: A,
      collisionAvoidance: y,
      adaptiveOrigin: z
    }),
    K = M.useState("domReferenceElement");
  nk(() => {
    const oe = K,
      ce = Y.current;
    if (oe && (Y.current = oe), ce && oe && oe !== ce) {
      E.set("instantType", void 0);
      const le = new AbortController();
      return Z(() => {
        E.set("instantType", "trigger-change");
      }, le.signal), () => {
        le.abort();
      };
    }
  }, [K, Z, E]);
  const Q = H === !0 && O !== gE.triggerHover;
  YmS(L && Q, B === "touch", G, F);
  const te = E.useStateSetter("positionerElement"),
    ee = {
      open: L,
      side: X.side,
      align: X.align,
      anchorHidden: X.anchorHidden,
      instant: j
    },
    ne = UmS(t, ee, {
      styles: X.positionerStyles,
      transitionStatus: q,
      props: w,
      refs: [n, te],
      hidden: !D,
      inert: !L
    });
  return XmS(uua.Provider, {
    value: X,
    children: [D && Q && rcm(Qam, {
      inert: $am(!L),
      cutout: F
    }), rcm(phS, {
      id: A,
      children: ne
    })]
  });
});
process.env.NODE_ENV !== "production" && (scm.displayName = "PopoverPositioner"), I();
import * as ZmS from "./react-runtime/react/esm-index-production.js";
I();
var QmS = "ArrowUp",
  JmS = "ArrowDown",
  egS = "ArrowLeft",
  tgS = "ArrowRight",
  ngS = "Home",
  igS = "End",
  rgS = new Set([QmS, JmS, egS, tgS, ngS, igS]);
I();
import * as ocm from "./react-runtime/react/esm-index-production.js";
var acm = ocm.createContext(void 0);
process.env.NODE_ENV !== "production" && (acm.displayName = "ToolbarRootContext");
function sgS(e) {
  const t = ocm.useContext(acm);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>." : Eat(69));
  return t;
}
I();
import * as rCr from "./react-runtime/react/esm-index-production.js";
var hua = rCr.createContext(void 0);
process.env.NODE_ENV !== "production" && (hua.displayName = "ClosePartContext");
function ogS() {
  const [e, t] = rCr.useState(0),
    n = j0(() => (t(r => r + 1), () => {
      t(r => Math.max(0, r - 1));
    }));
  return {
    context: rCr.useMemo(() => ({
      register: n
    }), [n]),
    hasClosePart: e > 0
  };
}
function agS() {
  const e = rCr.useContext(hua);
  nk(() => e?.register(), [e]);
}
import { jsx as ccm } from "./react-runtime/react/esm-jsx-runtime-production.js";
var lcm = ZmS.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      initialFocus: o,
      finalFocus: a,
      ...c
    } = t,
    l = exe(),
    u = dua(),
    h = sgS(!0) != null,
    {
      context: p,
      hasClosePart: g
    } = ogS(),
    f = l.useState("open"),
    v = l.useState("openMethod"),
    b = l.useState("instantType"),
    y = l.useState("transitionStatus"),
    w = l.useState("popupProps"),
    E = l.useState("titleElementId"),
    x = l.useState("descriptionElementId"),
    A = l.useState("modal"),
    M = l.useState("mounted"),
    D = l.useState("openChangeReason"),
    L = l.useState("activeTriggerElement"),
    O = l.useState("floatingRootContext"),
    F = O.useState("floatingId"),
    H = l.useState("disabled"),
    B = l.useState("openOnHover"),
    G = l.useState("closeDelay");
  fam({
    open: f,
    ref: l.context.popupRef,
    onComplete() {
      f && l.context.onOpenChangeComplete?.(!0);
    }
  }), JpS(O, {
    enabled: B && !H,
    closeDelay: G
  });
  const j = o === void 0 ? LpS(l.context.popupRef) : o,
    q = A !== !1 && g;
  l.useSyncedValue("focusManagerModal", q);
  const z = l.useStateSetter("popupElement"),
    Y = {
      open: f,
      side: u.side,
      align: u.align,
      instant: b,
      transitionStatus: y
    },
    Z = UOe("div", t, {
      state: Y,
      ref: [n, l.context.popupRef, z],
      props: [w, {
        id: F,
        role: "dialog",
        ...PpS,
        "aria-labelledby": E,
        "aria-describedby": x,
        onKeyDown(X) {
          h && rgS.has(X.key) && X.stopPropagation();
        }
      }, Jam(y), c],
      stateAttributesMapping: Ysm
    });
  return ccm(_hS, {
    context: O,
    openInteractionType: v,
    modal: q,
    disabled: !M || D === gE.triggerHover,
    initialFocus: j,
    returnFocus: a,
    restoreFocus: "popup",
    previousFocusableElement: QF(L) ? L : void 0,
    nextFocusableElement: l.context.triggerFocusTargetRef,
    beforeContentFocusGuardRef: l.context.beforeContentFocusGuardRef,
    children: ccm(hua.Provider, {
      value: p,
      children: Z
    })
  });
});
process.env.NODE_ENV !== "production" && (lcm.displayName = "PopoverPopup"), I();
import * as cgS from "./react-runtime/react/esm-index-production.js";
var ucm = cgS.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      ...o
    } = t,
    c = exe().useState("open"),
    {
      arrowRef: l,
      side: u,
      align: h,
      arrowUncentered: p,
      arrowStyles: g
    } = dua();
  return UOe("div", t, {
    state: {
      open: c,
      side: u,
      align: h,
      uncentered: p
    },
    ref: [n, l],
    props: [{
      style: g,
      "aria-hidden": !0
    }, o],
    stateAttributesMapping: yla
  });
});
process.env.NODE_ENV !== "production" && (ucm.displayName = "PopoverArrow"), I();
import * as lgS from "./react-runtime/react/esm-index-production.js";
var dcm = lgS.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      ...o
    } = t,
    a = exe(),
    c = a.useState("open"),
    l = a.useState("mounted"),
    u = a.useState("transitionStatus"),
    h = a.useState("openChangeReason");
  return UOe("div", t, {
    state: {
      open: c,
      transitionStatus: u
    },
    ref: n,
    props: [{
      role: "presentation",
      hidden: !l,
      style: {
        pointerEvents: h === gE.triggerHover ? "none" : void 0,
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, o],
    stateAttributesMapping: Ysm
  });
});
process.env.NODE_ENV !== "production" && (dcm.displayName = "PopoverBackdrop"), I();
import * as ugS from "./react-runtime/react/esm-index-production.js";
var hcm = ugS.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      ...o
    } = t,
    a = exe(),
    c = oua(o.id);
  return a.useSyncedValueWithCleanup("titleElementId", c), UOe("h2", t, {
    ref: n,
    props: [{
      id: c
    }, o]
  });
});
process.env.NODE_ENV !== "production" && (hcm.displayName = "PopoverTitle"), I();
import * as dgS from "./react-runtime/react/esm-index-production.js";
var pcm = dgS.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      ...o
    } = t,
    a = exe(),
    c = oua(o.id);
  return a.useSyncedValueWithCleanup("descriptionElementId", c), UOe("p", t, {
    ref: n,
    props: [{
      id: c
    }, o]
  });
});
process.env.NODE_ENV !== "production" && (pcm.displayName = "PopoverDescription"), I();
import * as hgS from "./react-runtime/react/esm-index-production.js";
I();
var mcm = hgS.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      disabled: o = !1,
      nativeButton: a = !0,
      ...c
    } = t,
    {
      buttonRef: l,
      getButtonProps: u
    } = Pam({
      disabled: o,
      focusableWhenDisabled: !1,
      native: a
    }),
    h = exe();
  return agS(), UOe("button", t, {
    ref: [n, l],
    props: [{
      onClick(g) {
        h.setOpen(!1, q4(gE.closePress, g.nativeEvent));
      }
    }, c, u]
  });
});
process.env.NODE_ENV !== "production" && (mcm.displayName = "PopoverClose"), I();
import * as pgS from "./react-runtime/react/esm-index-production.js";
I();
import * as ace from "./react-runtime/react/esm-index-production.js";
import * as mgS from "./react-runtime/react-dom/esm-index-production.js";
I();
import * as ggS from "./react-runtime/react/esm-index-production.js";
function fgS(e) {
  const [t, n] = ggS.useState({
    current: e,
    previous: null
  });
  return Object.is(e, t.current) || n({
    current: e,
    previous: t.current
  }), t.previous;
}
I();
import * as sCr from "./react-runtime/react/esm-index-production.js";
I();
function gcm(e) {
  const t = sce(e);
  let n = parseFloat(t.width) || 0,
    i = parseFloat(t.height) || 0;
  const r = QF(e),
    s = r ? e.offsetWidth : n,
    o = r ? e.offsetHeight : i;
  return (htn(n) !== s || htn(i) !== o) && (n = s, i = o), {
    width: n,
    height: i
  };
}
I();
var pua = "--popup-width",
  mua = "--popup-height";
function vgS(e) {
  const {
      popupElement: t,
      positionerElement: n,
      content: i,
      mounted: r,
      onMeasureLayout: s,
      onMeasureLayoutComplete: o,
      side: a,
      direction: c
    } = e,
    l = zwr(t, !0),
    u = QVn(),
    h = sCr.useRef(null),
    p = sCr.useRef(!0),
    g = sCr.useRef(KWe),
    f = j0(s),
    v = j0(o),
    b = sCr.useMemo(() => _gS(a, c), [a, c]);
  nk(() => {
    if (!r) {
      g.current = KWe, p.current = !0, h.current = null;
      return;
    }
    if (!t || !n) return;
    g.current = fcm(t, b), gua(t, "auto");
    const y = oCr(t, "position", "static"),
      w = oCr(t, "transform", "none"),
      E = oCr(t, "scale", "1"),
      x = fcm(n, {
        [Vam]: "max-content",
        [qam]: "max-content"
      });
    function A() {
      y(), w(), x();
    }
    function M() {
      A(), E();
    }
    if (f?.(), p.current || h.current === null) {
      aCr(n, "max-content");
      const F = gcm(t);
      return h.current = F, aCr(n, F), M(), v?.(null, F), p.current = !1, () => {
        g.current(), g.current = KWe;
      };
    }
    aCr(n, "max-content");
    const D = h.current,
      L = gcm(t);
    h.current = L, gua(t, D), M(), v?.(D, L), aCr(n, L);
    const O = new AbortController();
    return u.request(() => {
      gua(t, L), l(() => {
        t.style.setProperty(pua, "auto"), t.style.setProperty(mua, "auto");
      }, O.signal);
    }), () => {
      O.abort(), u.cancel(), g.current(), g.current = KWe;
    };
  }, [i, t, n, l, u, r, f, v, b]);
}
function _gS(e, t) {
  const n = e === "top",
    i = e === "left" || e === (t === "rtl" ? "inline-end" : "inline-start");
  return !n && !i ? IQ : {
    position: "absolute",
    [n ? "bottom" : "top"]: "0",
    [i ? "right" : "left"]: "0"
  };
}
function oCr(e, t, n) {
  const i = e.style.getPropertyValue(t);
  return e.style.setProperty(t, n), () => {
    e.style.setProperty(t, i);
  };
}
function fcm(e, t) {
  const n = [];
  for (const [i, r] of Object.entries(t)) n.push(oCr(e, i, r));
  return n.length ? () => {
    n.forEach(i => i());
  } : KWe;
}
function gua(e, t) {
  const n = t === "auto" ? "auto" : `${t.width}px`,
    i = t === "auto" ? "auto" : `${t.height}px`;
  e.style.setProperty(pua, n), e.style.setProperty(mua, i);
}
function aCr(e, t) {
  const n = t === "max-content" ? "max-content" : `${t.width}px`,
    i = t === "max-content" ? "max-content" : `${t.height}px`;
  e.style.setProperty(PmS, n), e.style.setProperty(LmS, i);
}
I(), I(), I();
var bgS = {
  name: "adaptiveOrigin",
  async fn(e) {
    const {
        x: t,
        y: n,
        rects: {
          floating: i
        },
        elements: {
          floating: r
        },
        platform: s,
        strategy: o,
        placement: a
      } = e,
      c = V4(r),
      l = c.getComputedStyle(r);
    if (!(l.transitionDuration !== "0s" && l.transitionDuration !== "")) return {
      x: t,
      y: n,
      data: nCr
    };
    const h = await s.getOffsetParent?.(r);
    let p = {
      width: 0,
      height: 0
    };
    if (o === "fixed" && c?.visualViewport) p = {
      width: c.visualViewport.width,
      height: c.visualViewport.height
    };else if (h === c) {
      const w = xL(r);
      p = {
        width: w.documentElement.clientWidth,
        height: w.documentElement.clientHeight
      };
    } else (await s.isElement?.(h)) && (p = await s.getDimensions(h));
    const g = fme(a);
    let f = t,
      v = n;
    g === "left" && (f = p.width - (t + i.width)), g === "top" && (v = p.height - (n + i.height));
    const b = g === "left" ? "right" : nCr.sideX,
      y = g === "top" ? "bottom" : nCr.sideY;
    return {
      x: f,
      y: v,
      data: {
        sideX: b,
        sideY: y
      }
    };
  }
};
I();
var ygS = "data-activation-direction";
import { jsx as fua, jsxs as SgS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var kgS = {
  activationDirection: e => e ? {
    [ygS]: e
  } : null
};
function wgS(e) {
  const {
      store: t,
      side: n,
      children: i
    } = e,
    r = jam(),
    s = t.useState("activeTriggerElement"),
    o = t.useState("activeTriggerId"),
    a = t.useState("open"),
    c = t.useState("payload"),
    l = t.useState("mounted"),
    u = t.useState("popupElement"),
    h = t.useState("positionerElement"),
    p = fgS(a ? s : null),
    g = EgS(o, c),
    f = ace.useRef(null),
    [v, b] = ace.useState(null),
    [y, w] = ace.useState(null),
    E = ace.useRef(null),
    x = ace.useRef(null),
    A = zwr(E, !0),
    M = QVn(),
    D = ace.useRef(null),
    [L, O] = ace.useState(null),
    [F, H] = ace.useState(!1);
  nk(() => (t.set("adaptiveOrigin", bgS), () => {
    t.set("adaptiveOrigin", void 0);
  }), [t]);
  const B = j0(() => {
      E.current?.style.setProperty("animation", "none"), E.current?.style.setProperty("transition", "none"), x.current?.style.setProperty("display", "none");
    }),
    G = j0(X => {
      E.current?.style.removeProperty("animation"), E.current?.style.removeProperty("transition"), x.current?.style.removeProperty("display"), X && O(X);
    }),
    j = j0(() => {
      D.current?.abort();
      const X = new AbortController();
      D.current = X, A(() => {
        b(null), O(null), f.current = null;
      }, X.signal);
    }),
    q = ace.useRef(null);
  nk(() => {
    (!a || !l) && (q.current = null);
  }, [a, l]), nk(() => {
    if (s && p && s !== p && q.current !== s && f.current) {
      b(f.current), H(!0);
      const X = TgS(p, s);
      w(X), q.current = s;
    }
  }, [s, p]), nk(() => {
    v != null && (D.current?.abort(), H(!0), M.request(() => {
      mgS.flushSync(() => {
        H(!1);
      }), j();
    }));
  }, [g, v, j, M]), nk(() => {
    const X = E.current;
    if (!X) return;
    const K = xL(X).createElement("div");
    for (const Q of Array.from(X.childNodes)) K.appendChild(Q.cloneNode(!0));
    f.current = K;
  });
  const z = v != null;
  let Y;
  z ? Y = SgS(ace.Fragment, {
    children: [fua("div", {
      "data-previous": !0,
      inert: $am(!0),
      ref: x,
      style: {
        ...(L ? {
          [pua]: `${L.width}px`,
          [mua]: `${L.height}px`
        } : null),
        position: "absolute"
      },
      "data-ending-style": F ? void 0 : ""
    }, "previous"), fua("div", {
      "data-current": !0,
      ref: E,
      "data-starting-style": F ? "" : void 0,
      children: i
    }, g)]
  }) : Y = fua("div", {
    "data-current": !0,
    ref: E,
    children: i
  }, g), nk(() => {
    const X = x.current;
    !X || !v || X.replaceChildren(...Array.from(v.childNodes));
  }, [v]), vgS({
    popupElement: u,
    positionerElement: h,
    mounted: l,
    content: c,
    onMeasureLayout: B,
    onMeasureLayoutComplete: G,
    side: n,
    direction: r
  });
  const Z = {
    activationDirection: CgS(y),
    transitioning: z
  };
  return {
    children: Y,
    state: Z
  };
}
function CgS(e) {
  if (e) return `${vcm(e.horizontal, 5, "right", "left")} ${vcm(e.vertical, 5, "down", "up")}`;
}
function vcm(e, t, n, i) {
  return e > t ? n : e < -t ? i : "";
}
function TgS(e, t) {
  const n = e.getBoundingClientRect(),
    i = t.getBoundingClientRect(),
    r = {
      x: n.left + n.width / 2,
      y: n.top + n.height / 2
    },
    s = {
      x: i.left + i.width / 2,
      y: i.top + i.height / 2
    };
  return {
    horizontal: s.x - r.x,
    vertical: s.y - r.y
  };
}
function EgS(e, t) {
  const [n, i] = ace.useState(0),
    r = ace.useRef(e),
    s = ace.useRef(t),
    o = ace.useRef(!1);
  return nk(() => {
    const a = r.current,
      c = s.current,
      l = e !== a,
      u = t !== c;
    l ? (i(h => h + 1), o.current = !u) : o.current && u && (i(h => h + 1), o.current = !1), r.current = e, s.current = t;
  }, [e, t]), `${e ?? "current"}-${n}`;
}
var _cm = pgS.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      children: o,
      ...a
    } = t,
    c = exe(),
    {
      side: l
    } = dua(),
    u = c.useState("instantType"),
    {
      children: h,
      state: p
    } = wgS({
      store: c,
      side: l,
      children: o
    }),
    g = {
      activationDirection: p.activationDirection,
      transitioning: p.transitioning,
      instant: u
    };
  return UOe("div", t, {
    state: g,
    ref: n,
    props: [a, {
      children: h
    }],
    stateAttributesMapping: kgS
  });
});
process.env.NODE_ENV !== "production" && (_cm.displayName = "PopoverViewport"), I();
var bcm = class extends upS {
  constructor() {
    super(lmS(), "Popover");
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
function IgS() {
  return new bcm();
}
mi();
import { useCallback as ycm, useRef as xgS } from "./react-runtime/react/esm-index-production.js";
import { jsx as cCr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Scm = 8;