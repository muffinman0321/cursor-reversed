function QE1(t) {
  const e = e0(t),
    n = e.documentElement,
    i = e.body,
    r = _P(n);
  let s = 0,
    o = 0,
    a = !1;
  const l = o_e.create();
  if (VHe && (r.visualViewport?.scale ?? 1) !== 1) return () => {};
  function c() {
    const p = r.getComputedStyle(n),
      f = r.getComputedStyle(i),
      b = (p.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    s = n.scrollTop, o = n.scrollLeft, ica = {
      scrollbarGutter: n.style.scrollbarGutter,
      overflowY: n.style.overflowY,
      overflowX: n.style.overflowX
    }, sca = n.style.scrollBehavior, rca = {
      position: i.style.position,
      height: i.style.height,
      width: i.style.width,
      boxSizing: i.style.boxSizing,
      overflowY: i.style.overflowY,
      overflowX: i.style.overflowX,
      scrollBehavior: i.style.scrollBehavior
    };
    const y = n.scrollHeight > n.clientHeight,
      S = n.scrollWidth > n.clientWidth,
      k = p.overflowY === "scroll" || f.overflowY === "scroll",
      w = p.overflowX === "scroll" || f.overflowX === "scroll",
      T = Math.max(0, r.innerWidth - i.clientWidth),
      I = Math.max(0, r.innerHeight - i.clientHeight),
      A = parseFloat(f.marginTop) + parseFloat(f.marginBottom),
      P = parseFloat(f.marginLeft) + parseFloat(f.marginRight),
      M = vLr(n, i);
    if (a = YE1(t), a) {
      n.style.scrollbarGutter = b, M.style.overflowY = "hidden", M.style.overflowX = "hidden";
      return;
    }
    Object.assign(n.style, {
      scrollbarGutter: b,
      overflowY: "hidden",
      overflowX: "hidden"
    }), (y || k) && (n.style.overflowY = "scroll"), (S || w) && (n.style.overflowX = "scroll"), Object.assign(i.style, {
      position: "relative",
      height: A || I ? `calc(100dvh - ${A + I}px)` : "100dvh",
      width: P || T ? `calc(100vw - ${P + T}px)` : "100vw",
      boxSizing: "border-box",
      overflowY: "hidden",
      overflowX: "hidden",
      scrollBehavior: "unset"
    }), i.scrollTop = s, i.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset";
  }
  function u() {
    Object.assign(n.style, ica), Object.assign(i.style, rca), a || (n.scrollTop = s, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = sca);
  }
  function d() {
    u(), l.request(c);
  }
  c();
  const h = Z0(r, "resize", d);
  return () => {
    l.cancel(), u(), typeof r.removeEventListener == "function" && h();
  };
}
function SEh(t = !0, e = null) {
  Ru(() => {
    if (t) return TEh.acquire(e);
  }, [t, e]);
}
var kEh,
  wEh,
  sjt,
  ica,
  rca,
  sca,
  CEh,
  TEh,
  EEh = L({
    "useScrollLock.js"() {
      E(), tC(), s_e(), H8(), Kv(), fB(), tWe(), FSt(), Iit(), kEh = Object.defineProperty, wEh = (t, e, n) => e in t ? kEh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, sjt = (t, e, n) => wEh(t, typeof e != "symbol" ? e + "" : e, n), ica = {}, rca = {}, sca = "", CEh = class {
        constructor() {
          sjt(this, "lockCount", 0), sjt(this, "restore", null), sjt(this, "timeoutLock", GRe.create()), sjt(this, "timeoutUnlock", GRe.create()), sjt(this, "release", () => {
            this.lockCount -= 1, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
          }), sjt(this, "unlock", () => {
            this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
          });
        }
        acquire(t) {
          return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(t)), this.release;
        }
        lock(t) {
          if (this.lockCount === 0 || this.restore !== null) return;
          const e = e0(t),
            n = e.documentElement,
            i = e.body,
            r = _P(n);
          if (yEh(r, n, i)) {
            const o = new r.MutationObserver(() => {
                yEh(r, n, i) || (o.disconnect(), this.restore = null, this.lock(t));
              }),
              a = {
                attributes: !0
              };
            o.observe(n, a), o.observe(i, a), this.restore = () => o.disconnect();
            return;
          }
          const s = BUt || !KE1(t);
          this.restore = s ? XE1(t) : QE1(t);
        }
      }, TEh = new CEh();
    }
  });
import * as ZE1 from "./react-runtime/react/esm-index-production.js";
function _Lr(t, e, n, i) {
  const [r, s] = ZE1.useState(!1);
  Ru(() => {
    if (!t || !e || n == null) {
      s(!1);
      return;
    }
    const o = e0(n).documentElement.clientWidth,
      a = n.offsetWidth;
    s(o > 0 && a > 0 && a >= o - IEh);
  }, [t, e, n]), SEh(t && (!e || r), i);
}
var IEh,
  bLr = L({
    "useAnchoredPopupScrollLock.js"() {
      E(), H8(), EEh(), Kv(), IEh = 20;
    }
  });
import * as ojt from "./react-runtime/react/esm-index-production.js";
import { jsx as xEh, jsxs as JE1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var AEh,
  oca,
  eI1 = L({
    "SelectPositioner.js"() {
      E(), A1n(), Kv(), L1(), aWe(), M1n(), N1n(), eca(), jhi(), l_e(), nca(), WS(), XSt(), O1n(), bLr(), Kb(), AEh = {
        position: "fixed"
      }, oca = ojt.forwardRef(function (e, n) {
        const {
            anchor: i,
            className: r,
            render: s,
            positionMethod: o,
            side: a,
            align: l,
            sideOffset: c,
            alignOffset: u,
            collisionBoundary: d = "clipping-ancestors",
            collisionPadding: h,
            arrowPadding: p,
            sticky: f,
            disableAnchorTracking: g,
            alignItemWithTrigger: _ = !0,
            collisionAvoidance: b = xNr,
            style: y,
            ...S
          } = e,
          k = Fit(),
          w = FTh(),
          T = k.useState("open"),
          I = k.useState("mounted"),
          A = k.useState("modal"),
          P = k.useState("value"),
          M = k.useState("openMethod"),
          N = k.useState("positionerElement"),
          O = k.useState("triggerElement"),
          U = k.useState("isItemEqualToValue"),
          j = k.useState("transitionStatus"),
          $ = ojt.useRef(null),
          H = ojt.useRef(null),
          [W, z] = ojt.useState(_),
          K = I && W && M !== "touch";
        !I && W !== _ && z(_), ojt.useImperativeHandle(k.context.alignItemWithTriggerActiveRef, () => K), _Lr((K || A) && T, M === "touch", N, O);
        const G = D1n({
            anchor: i,
            floatingRootContext: w,
            positionMethod: o,
            mounted: I,
            side: a,
            sideOffset: c,
            align: l,
            alignOffset: u,
            arrowPadding: p,
            collisionBoundary: d,
            collisionPadding: h,
            sticky: f,
            disableAnchorTracking: g ?? K,
            collisionAvoidance: b,
            keepMounted: !0
          }),
          Y = K ? "none" : G.side,
          Q = K ? AEh : G.positionerStyles,
          X = {
            open: T,
            side: Y,
            align: G.align,
            anchorHidden: G.anchorHidden
          };
        Ru(() => {
          k.set("popupSide", G.side);
        }, [k, G.side]);
        const ee = k.useStateSetter("positionerElement"),
          te = L1n(e, X, {
            styles: Q,
            transitionStatus: j,
            props: S,
            refs: [n, ee],
            hidden: !I,
            inert: !T
          }),
          ie = ojt.useRef(0),
          re = Uc(oe => {
            if (k.context.valuesRef.current.length === 0) return;
            const le = ie.current;
            ie.current = oe.size;
            const ce = fp(ZN);
            if (le !== 0 && !k.state.multiple && P !== null && I1n(k.context.valuesRef.current, P, U) === -1) {
              const de = k.context.initialValueRef.current,
                pe = de != null && I1n(k.context.valuesRef.current, de, U) !== -1 ? de : null;
              k.context.setValue(pe, ce), pe === null && (k.set("selectedIndex", null), k.context.selectedItemTextRef.current = null);
            }
            if (le !== 0 && k.state.multiple && Array.isArray(P)) {
              const ae = P.filter(de => I1n(k.context.valuesRef.current, de, U) !== -1);
              ae.length !== P.length && (k.context.setValue(ae, ce), ae.length === 0 && (k.set("selectedIndex", null), k.context.selectedItemTextRef.current = null));
            }
            if (T && K) {
              k.update({
                scrollUpArrowVisible: !1,
                scrollDownArrowVisible: !1
              });
              const ae = {
                height: ""
              };
              gLr(N, ae), gLr(k.context.popupRef.current, ae);
            }
          }),
          se = ojt.useMemo(() => ({
            ...G,
            side: Y,
            alignItemWithTriggerActive: K,
            setControlledAlignItemWithTrigger: z,
            scrollUpArrowRef: $,
            scrollDownArrowRef: H
          }), [G, Y, K, z]);
        return xEh(P1n, {
          elementsRef: k.context.listRef,
          labelsRef: k.context.labelsRef,
          onMapChange: re,
          children: JE1(fLr.Provider, {
            value: se,
            children: [I && A && xEh(njt, {
              inert: x1n(!T),
              cutout: O
            }), te]
          })
        });
      }), process.env.NODE_ENV !== "production" && (oca.displayName = "SelectPositioner");
    }
  });
import { jsx as tI1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var $hi,
  Hhi,
  REh = L({
    "styles.js"() {
      E(), $hi = "base-ui-disable-scrollbar", Hhi = {
        className: $hi,
        getElement(t) {
          return tI1("style", {
            nonce: t,
            href: $hi,
            precedence: "base-ui:low",
            children: `.${$hi}{scrollbar-width:none}.${$hi}::-webkit-scrollbar{display:none}`
          });
        }
      }, process.env.NODE_ENV !== "production" && (Hhi.getElement.displayName = "styleDisableScrollbar.getElement");
    }
  });
import * as PEh from "./react-runtime/react/esm-index-production.js";
function aca(t) {
  const e = PEh.useContext(lca);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>." : N1(69));
  return e;
}
var lca,
  cca = L({
    "ToolbarRootContext.js"() {
      E(), Mk(), lca = PEh.createContext(void 0), process.env.NODE_ENV !== "production" && (lca.displayName = "ToolbarRootContext");
    }
  });
function nI1(t) {
  return MC(t) && t.tagName === "INPUT";
}
function MEh(t) {
  return !!(nI1(t) && t.selectionStart != null || MC(t) && t.tagName === "TEXTAREA");
}
function DEh(t, e, n, i) {
  if (!t || !e || !e.scrollTo) return;
  let r = t.scrollLeft,
    s = t.scrollTop;
  const o = t.clientWidth < t.scrollWidth,
    a = t.clientHeight < t.scrollHeight;
  if (o && i !== "vertical") {
    const l = NEh(t, e, "left"),
      c = yLr(t),
      u = yLr(e);
    n === "ltr" && (l + e.offsetWidth + u.scrollMarginRight > t.scrollLeft + t.clientWidth - c.scrollPaddingRight ? r = l + e.offsetWidth + u.scrollMarginRight - t.clientWidth + c.scrollPaddingRight : l - u.scrollMarginLeft < t.scrollLeft + c.scrollPaddingLeft && (r = l - u.scrollMarginLeft - c.scrollPaddingLeft)), n === "rtl" && (l - u.scrollMarginLeft < t.scrollLeft + c.scrollPaddingLeft ? r = l - u.scrollMarginLeft - c.scrollPaddingLeft : l + e.offsetWidth + u.scrollMarginRight > t.scrollLeft + t.clientWidth - c.scrollPaddingRight && (r = l + e.offsetWidth + u.scrollMarginRight - t.clientWidth + c.scrollPaddingRight));
  }
  if (a && i !== "horizontal") {
    const l = NEh(t, e, "top"),
      c = yLr(t),
      u = yLr(e);
    l - u.scrollMarginTop < t.scrollTop + c.scrollPaddingTop ? s = l - u.scrollMarginTop - c.scrollPaddingTop : l + e.offsetHeight + u.scrollMarginBottom > t.scrollTop + t.clientHeight - c.scrollPaddingBottom && (s = l + e.offsetHeight + u.scrollMarginBottom - t.clientHeight + c.scrollPaddingBottom);
  }
  t.scrollTo({
    left: r,
    top: s,
    behavior: "auto"
  });
}
function NEh(t, e, n) {
  const i = n === "left" ? "offsetLeft" : "offsetTop";
  let r = 0;
  for (; e.offsetParent && (r += e[i], e.offsetParent !== t);) e = e.offsetParent;
  return r;
}
function yLr(t) {
  const e = getComputedStyle(t);
  return {
    scrollMarginTop: parseFloat(e.scrollMarginTop) || 0,
    scrollMarginRight: parseFloat(e.scrollMarginRight) || 0,
    scrollMarginBottom: parseFloat(e.scrollMarginBottom) || 0,
    scrollMarginLeft: parseFloat(e.scrollMarginLeft) || 0,
    scrollPaddingTop: parseFloat(e.scrollPaddingTop) || 0,
    scrollPaddingRight: parseFloat(e.scrollPaddingRight) || 0,
    scrollPaddingBottom: parseFloat(e.scrollPaddingBottom) || 0,
    scrollPaddingLeft: parseFloat(e.scrollPaddingLeft) || 0
  };
}
var Whi,
  Ghi,
  qhi,
  zhi,
  Vhi,
  Khi,
  uca,
  dca,
  QSt,
  hca,
  LEh,
  ajt = L({
    "composite.js"() {
      E(), tC(), Whi = "ArrowUp", Ghi = "ArrowDown", qhi = "ArrowLeft", zhi = "ArrowRight", Vhi = "Home", Khi = "End", uca = "PageUp", dca = "PageDown", QSt = new Set([Whi, Ghi, qhi, zhi, Vhi, Khi]), hca = "Shift", LEh = [hca, "Control", "Alt", "Meta"];
    }
  });
import * as OEh from "./react-runtime/react/esm-index-production.js";
function FEh() {
  return OEh.useContext(pca) ?? BEh;
}
var pca,
  BEh,
  UEh = L({
    "CSPContext.js"() {
      E(), pca = OEh.createContext(void 0), process.env.NODE_ENV !== "production" && (pca.displayName = "CSPContext"), BEh = {
        disableStyleElements: !1
      };
    }
  }),
  mca,
  iI1 = L({
    "SelectPositionerCssVars.js"() {
      E(), mca = "--transform-origin";
    }
  });
import * as ljt from "./react-runtime/react/esm-index-production.js";
import { jsxs as rI1, jsx as sI1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jEh(t) {
  const e = t.maxHeight;
  return e.endsWith("px") && parseFloat(e) || 1 / 0;
}
function SLr(t) {
  return XTh(t.scrollHeight, t.clientHeight);
}
function $Eh(t) {
  return pla.getScale(t);
}
function Yhi(t, e, n) {
  return t / n[e];
}
function kLr(t, e) {
  return xit({
    x: Yhi(t.x, "x", e),
    y: Yhi(t.y, "y", e),
    width: Yhi(t.width, "x", e),
    height: Yhi(t.height, "y", e)
  });
}
function oI1(t) {
  const {
      style: e
    } = t,
    n = {};
  for (const [i, r] of gca) n[i] = e.getPropertyValue(i), e.setProperty(i, r, "important");
  return () => {
    for (const [i] of gca) {
      const r = n[i];
      r ? e.setProperty(i, r) : e.removeProperty(i);
    }
  };
}
var HEh,
  fca,
  gca,
  aI1 = L({
    "SelectPopup.js"() {
      E(), WSt(), s_e(), L1(), H8(), Kv(), tWe(), cWe(), aWe(), OW(), eca(), REh(), Noe(), FZ(), Nm(), nca(), WS(), cca(), ajt(), rjt(), QTh(), UEh(), Vj(), iI1(), tC(), FSt(), Kb(), lhi(), Oit(), HEh = {
        ...jSt,
        ...mne
      }, fca = ljt.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            finalFocus: o,
            ...a
          } = e,
          l = Fit(),
          {
            multiple: c,
            readOnly: u,
            highlightItemOnHover: d
          } = sLr(),
          h = FTh(),
          {
            side: p,
            align: f,
            alignItemWithTriggerActive: g,
            isPositioned: _,
            setControlledAlignItemWithTrigger: b
          } = bEh(),
          y = aca(!0) != null,
          S = xD(),
          {
            nonce: k,
            disableStyleElements: w
          } = FEh(),
          T = l.useState("id"),
          I = l.useState("open"),
          A = l.useState("openMethod"),
          P = l.useState("mounted"),
          M = l.useState("popupProps"),
          N = l.useState("transitionStatus"),
          O = l.useState("triggerElement"),
          U = l.useState("positionerElement"),
          j = l.useState("listElement"),
          $ = ljt.useRef(!1),
          H = ljt.useRef(!1),
          W = ljt.useRef({}),
          z = WUt(),
          K = Uc(X => {
            if (!U || !l.context.popupRef.current || !H.current) return;
            const ee = U.style.top === "0px",
              te = U.style.bottom === "0px";
            if ($.current || !g || !ee && !te) {
              l.context.handleScrollArrowVisibility(X);
              return;
            }
            const ie = $Eh(U),
              re = Yhi(U.getBoundingClientRect().height, "y", ie),
              se = e0(U),
              oe = _P(U),
              le = oe.getComputedStyle(U),
              ce = parseFloat(le.marginTop),
              ae = parseFloat(le.marginBottom),
              de = jEh(oe.getComputedStyle(l.context.popupRef.current)),
              ue = Math.min(se.documentElement.clientHeight - ce - ae, de),
              pe = X.scrollTop,
              me = SLr(X);
            let fe = null;
            const be = ye => {
                U.style.height = `${ye}px`;
              },
              ge = ee ? me - pe : pe,
              _e = Math.min(re + ge, ue);
            if (ge <= uWe) {
              const ye = FW(ge, 0, ue - re);
              ye > 0 && be(re + ye), X.scrollTop = ee ? me : 0, ue - (re + ye) <= uWe && ($.current = !0), l.context.handleScrollArrowVisibility(X);
              return;
            }
            if (ue - _e > uWe) fe = ee ? 1 / 0 : 0;else if (te && pe < me) {
              const ye = re + ge - ue;
              fe = pe - (ge - ye);
            }
            const Ee = Math.ceil(_e);
            if (Ee !== 0 && be(Ee), fe != null) {
              const ye = FW(fe, 0, SLr(X));
              Math.abs(X.scrollTop - ye) > uWe && (X.scrollTop = ye);
            }
            Ee >= ue - uWe && ($.current = !0), l.context.handleScrollArrowVisibility(X);
          });
        ljt.useImperativeHandle(l.context.scrollHandlerRef, () => K, [K]), OZ({
          open: I,
          ref: l.context.popupRef,
          onComplete() {
            I && l.context.onOpenChangeComplete(!0);
          }
        });
        const G = {
          open: I,
          transitionStatus: N,
          side: p,
          align: f
        };
        Ru(() => {
          !U || !l.context.popupRef.current || Object.keys(W.current).length || (W.current = {
            top: U.style.top || "0",
            left: U.style.left || "0",
            right: U.style.right,
            height: U.style.height,
            bottom: U.style.bottom,
            minHeight: U.style.minHeight,
            maxHeight: U.style.maxHeight,
            marginTop: U.style.marginTop,
            marginBottom: U.style.marginBottom
          });
        }, [l, U]), Ru(() => {
          I || g || (H.current = !1, $.current = !1, gLr(U, W.current));
        }, [I, g, U]), Ru(() => {
          const X = l.context.popupRef.current;
          if (!I || !O || !U || !X || g && !_ || l.state.transitionStatus === "ending") return;
          if (H.current = !0, X.style.removeProperty(mca), !g) {
            z.request(() => l.context.handleScrollArrowVisibility(j || X));
            return;
          }
          const ee = oI1(X);
          try {
            let te = l.context.selectedItemTextRef.current;
            te?.isConnected || (te = !l.select("hasSelectedValue") && l.context.firstItemTextRef.current?.isConnected ? l.context.firstItemTextRef.current : null);
            const ie = l.context.valueRef.current,
              re = _P(U),
              se = re.getComputedStyle(U),
              oe = re.getComputedStyle(X),
              le = e0(O),
              ce = $Eh(O),
              ae = kLr(O.getBoundingClientRect(), ce),
              de = kLr(U.getBoundingClientRect(), ce),
              ue = ae.height,
              pe = j || X,
              me = pe.scrollHeight,
              fe = parseFloat(oe.borderBottomWidth),
              be = parseFloat(se.marginTop) || 10,
              ge = parseFloat(se.marginBottom) || 10,
              _e = parseFloat(se.minHeight) || 100,
              Ee = jEh(oe),
              ye = 5,
              Te = 5,
              Ce = 20,
              De = le.documentElement.clientHeight - be - ge,
              Re = le.documentElement.clientWidth,
              Me = De - ae.bottom + ue;
            let Fe,
              we = S === "rtl" ? ae.right - de.width : ae.left,
              $e = 0;
            if (te && ie) {
              const ze = kLr(ie.getBoundingClientRect(), ce);
              Fe = kLr(te.getBoundingClientRect(), ce), we = de.left + (S === "rtl" ? ze.right - Fe.right : ze.left - Fe.left);
              const ct = ze.top - ae.top + ze.height / 2;
              $e = Fe.top - de.top + Fe.height / 2 - ct;
            }
            const Le = Me + $e + ge + fe;
            let qe = Math.min(De, Le);
            const Ue = De - be - ge,
              Pe = Le - qe,
              Oe = Re - Te;
            U.style.left = `${FW(we, ye, Oe - de.width)}px`, U.style.height = `${qe}px`, U.style.maxHeight = "none", U.style.marginTop = `${be}px`, U.style.marginBottom = `${ge}px`, X.style.height = "100%";
            const Je = SLr(pe),
              it = Pe >= Je - uWe;
            it && (qe = Math.min(De, de.height) - (Pe - Je));
            const rt = ae.top < Ce || ae.bottom > De - Ce || Math.ceil(qe) + uWe < Math.min(me, _e),
              Ke = (re.visualViewport?.scale ?? 1) !== 1 && VHe;
            if (rt || Ke) {
              gLr(U, W.current), b(!1);
              return;
            }
            const nt = Math.max(_e, qe);
            if (it) {
              const ze = Math.max(0, De - Le);
              U.style.top = de.height >= Ue ? "0" : `${ze}px`, U.style.height = `${qe}px`, pe.scrollTop = SLr(pe);
            } else U.style.bottom = "0", pe.scrollTop = Pe;
            if (Fe) {
              const ze = de.top,
                ct = de.height,
                ht = Fe.top + Fe.height / 2,
                xe = FW(ct > 0 ? (ht - ze) / ct * 100 : 50, 0, 100);
              X.style.setProperty(mca, `50% ${xe}%`);
            }
            (nt === De || qe >= Ee) && ($.current = !0), l.context.handleScrollArrowVisibility(pe), d && l.state.selectedIndex === null && l.state.activeIndex === null && l.context.listRef.current[0] != null && l.set("activeIndex", 0);
          } finally {
            ee();
          }
        }, [l, I, U, O, g, b, z, j, d, S, _]), ljt.useEffect(() => {
          if (!g || !U || !I) return;
          const X = _P(U);
          function ee(te) {
            l.context.setOpen(!1, fp(tCh, te));
          }
          return Z0(X, "resize", ee);
        }, [l, g, U, I]);
        const Y = {
            ...(j ? {
              role: "presentation"
            } : {
              role: "listbox",
              "aria-multiselectable": c || void 0,
              "aria-readonly": u || void 0,
              id: `${T}-list`
            }),
            onKeyDown(X) {
              y && QSt.has(X.key) && X.stopPropagation();
            },
            onScroll(X) {
              j || K(X.currentTarget);
            },
            ...(g && {
              style: j ? {
                height: "100%"
              } : tca
            }),
            className: !j && g ? Hhi.className : void 0
          },
          Q = Dm("div", e, {
            ref: [n, l.context.popupRef],
            state: G,
            stateAttributesMapping: HEh,
            props: [M, Y, ijt(N), a]
          });
        return rI1(ljt.Fragment, {
          children: [!w && Hhi.getElement(k), sI1(ahi, {
            context: h,
            modal: !1,
            disabled: !P,
            openInteractionType: A,
            returnFocus: o,
            restoreFocus: !0,
            children: Q
          })]
        });
      }), process.env.NODE_ENV !== "production" && (fca.displayName = "SelectPopup"), gca = [["transform", "none"], ["scale", "1"], ["translate", "0 0"]];
    }
  });
import * as lI1 from "./react-runtime/react/esm-index-production.js";
var vca,
  cI1 = L({
    "SelectList.js"() {
      E(), aWe(), eca(), Nm(), REh(), nca(), vca = lI1.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = Fit(),
          {
            multiple: l,
            readOnly: c
          } = sLr(),
          {
            alignItemWithTriggerActive: u
          } = bEh(),
          d = a.useState("hasScrollArrows"),
          h = a.useState("openMethod"),
          f = {
            id: `${a.useState("id")}-list`,
            role: "listbox",
            "aria-multiselectable": l || void 0,
            "aria-readonly": c || void 0,
            onScroll(_) {
              a.context.scrollHandlerRef.current?.(_.currentTarget);
            },
            ...(u && {
              style: tca
            }),
            className: d && h !== "touch" ? Hhi.className : void 0
          },
          g = a.useStateSetter("listElement");
        return Dm("div", e, {
          ref: [n, g],
          props: [f, o]
        });
      }), process.env.NODE_ENV !== "production" && (vca.displayName = "SelectList");
    }
  });
import * as wLr from "./react-runtime/react/esm-index-production.js";
function dWe(t = {}) {
  const {
      guess: e,
      label: n,
      metadata: i,
      textRef: r,
      index: s
    } = t,
    {
      register: o,
      unregister: a,
      subscribeMapChange: l,
      nextIndexRef: c
    } = NE1(),
    u = wLr.useRef(-1),
    [d, h] = wLr.useState(s == null && e ? () => {
      if (u.current === -1) {
        const _ = c.current;
        c.current += 1, u.current = _;
      }
      return u.current;
    } : -1),
    p = s ?? d,
    f = wLr.useRef(null),
    g = wLr.useCallback(_ => {
      const b = f.current;
      b && a(b), f.current = _, _ && o(_, {
        metadata: i ?? null,
        index: s ?? null,
        label: n,
        textRef: r
      });
    }, [s, o, a, i, n, r]);
  return Ru(() => {
    if (s == null) return l(_ => {
      const b = f.current ? _.get(f.current)?.index : null;
      b != null && h(b);
    });
  }, [s, l]), {
    ref: g,
    index: p
  };
}
var hWe = L({
  "useCompositeListItem.js"() {
    E(), Kv(), rEh();
  }
});
import * as WEh from "./react-runtime/react/esm-index-production.js";
function _ca() {
  const t = WEh.useContext(CLr);
  if (!t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectItemContext is missing. SelectItem parts must be placed within <Select.Item>." : N1(57));
  return t;
}
var CLr,
  bca = L({
    "SelectItemContext.js"() {
      E(), Mk(), CLr = WEh.createContext(void 0), process.env.NODE_ENV !== "production" && (CLr.displayName = "SelectItemContext");
    }
  });
import * as cjt from "./react-runtime/react/esm-index-production.js";
import { jsx as uI1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yca,
  dI1 = L({
    "SelectItem.js"() {
      E(), Kv(), aWe(), hWe(), Nm(), bca(), WS(), XSt(), Loe(), Lz(), Kb(), yca = cjt.memo(cjt.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            value: o = null,
            label: a,
            disabled: l = !1,
            nativeButton: c = !1,
            ...u
          } = e,
          d = cjt.useRef(null),
          h = dWe({
            guess: !0,
            label: a,
            textRef: d
          }),
          p = Fit(),
          {
            itemProps: f,
            multiple: g,
            disabled: _,
            readOnly: b
          } = sLr(),
          y = _ || l,
          S = p.useState("isActive", h.index),
          k = p.useState("open"),
          w = p.useState("isSelected", o),
          T = p.useState("isSelectedByFocus", h.index),
          I = p.useState("isItemEqualToValue"),
          A = h.index,
          P = cjt.useRef(null);
        Ru(() => {
          const G = p.context.valuesRef.current;
          return G[A] = o, () => {
            delete G[A];
          };
        }, [A, o, p]), Ru(() => {
          const G = p.state.value,
            Y = p.state.selectedIndex;
          let Q = Y,
            X;
          g && Array.isArray(G) ? (Q = WTh(A, o, p.context.valuesRef.current, G, I, Y), X = Q === A, A === Y && !X && (p.context.selectedItemTextRef.current = null)) : (X = G !== void 0 && XRe(o, G, I), X && (Q = A)), p.set("selectedIndex", Q), X && d.current && (p.context.selectedItemTextRef.current = d.current);
        }, [A, g, I, p, o]);
        const M = cjt.useRef("mouse"),
          N = cjt.useRef(!1),
          {
            getButtonProps: O,
            buttonRef: U
          } = Nz({
            disabled: y,
            focusableWhenDisabled: !0,
            native: c,
            composite: !0
          }),
          j = {
            disabled: y,
            selected: w,
            highlighted: S
          };
        function $(G) {
          if (_ || b) return;
          const Y = p.state.value;
          if (g) {
            const Q = Array.isArray(Y) ? Y : [],
              X = w ? GTh(Q, o, I) : [...Q, o];
            p.context.setValue(X, fp(nWe, G));
          } else p.context.setValue(o, fp(nWe, G)), p.context.setOpen(!1, fp(nWe, G));
        }
        function H() {
          p.context.selectionRef.current.dragY = 0;
        }
        const W = {
            role: "option",
            "aria-selected": w,
            tabIndex: k && S ? 0 : -1,
            onKeyDown(G) {
              p.set("activeIndex", A), G.key === " " && p.context.typingRef.current && G.preventDefault();
            },
            onClick(G) {
              const Y = M.current !== "touch",
                Q = G.nativeEvent.pointerType,
                X = Y && sNr(G.nativeEvent) && (Q !== void 0 || S),
                ee = Y && !X && !N.current;
              N.current = !1, !(y || ee) && $(G.nativeEvent);
            },
            onPointerEnter(G) {
              M.current = G.pointerType;
            },
            onPointerMove(G) {
              if (G.pointerType === "mouse" && G.buttons === 1) {
                const Y = p.context.selectionRef.current;
                Y.dragY += G.movementY, Y.dragY ** 2 >= 64 && (Y.allowUnselectedMouseUp = !0);
              }
            },
            onPointerDown(G) {
              M.current = G.pointerType, N.current = !0, H();
            },
            onMouseUp() {
              if (H(), y || M.current === "touch" || N.current) return;
              const G = !p.context.selectionRef.current.allowSelectedMouseUp && w,
                Y = !p.context.selectionRef.current.allowUnselectedMouseUp && !w;
              G || Y || (N.current = !0, P.current?.click(), N.current = !1);
            }
          },
          z = Dm("div", e, {
            ref: [U, n, h.ref, P],
            state: j,
            props: [f, W, u, O]
          }),
          K = cjt.useMemo(() => ({
            selected: w,
            index: A,
            textRef: d,
            selectedByFocus: T
          }), [w, A, d, T]);
        return uI1(CLr.Provider, {
          value: K,
          children: z
        });
      })), process.env.NODE_ENV !== "production" && (yca.displayName = "SelectItem");
    }
  });
import * as TLr from "./react-runtime/react/esm-index-production.js";
import { jsx as hI1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ELr,
  Sca,
  pI1 = L({
    "SelectItemIndicator.js"() {
      E(), bca(), KRe(), FZ(), Nm(), Noe(), ELr = TLr.forwardRef(function (e, n) {
        const {
          selected: i
        } = _ca();
        return e.keepMounted || i ? hI1(Sca, {
          ...e,
          ref: n
        }) : null;
      }), process.env.NODE_ENV !== "production" && (ELr.displayName = "SelectItemIndicator"), Sca = TLr.memo(TLr.forwardRef((t, e) => {
        const {
            render: n,
            className: i,
            style: r,
            keepMounted: s,
            ...o
          } = t,
          {
            selected: a
          } = _ca(),
          l = TLr.useRef(null),
          {
            transitionStatus: c,
            setMounted: u
          } = VRe(a),
          h = Dm("span", t, {
            ref: [e, l],
            state: {
              selected: a,
              transitionStatus: c
            },
            props: [{
              "aria-hidden": !0,
              children: "\u2714\uFE0F"
            }, o],
            stateAttributesMapping: mne
          });
        return OZ({
          batch: !0,
          enabled: !a,
          open: a,
          ref: l,
          onComplete() {
            a || u(!1);
          }
        }), h;
      })), process.env.NODE_ENV !== "production" && (Sca.displayName = "Inner");
    }
  });
import * as kca from "./react-runtime/react/esm-index-production.js";
var wca,
  mI1 = L({
    "SelectItemText.js"() {
      E(), aWe(), bca(), Nm(), wca = kca.memo(kca.forwardRef(function (e, n) {
        const {
            index: i,
            textRef: r,
            selectedByFocus: s
          } = _ca(),
          o = Fit(),
          {
            render: a,
            className: l,
            style: c,
            ...u
          } = e,
          d = kca.useCallback(p => {
            p && (i === 0 && (o.context.firstItemTextRef.current = p), s && (o.context.selectedItemTextRef.current = p));
          }, [o, i, s]);
        return Dm("div", e, {
          ref: [d, n, r],
          props: u
        });
      })), process.env.NODE_ENV !== "production" && (wca.displayName = "SelectItemText");
    }
  });
function Hit(...t) {
  const e = yn(GEh, ...t);
  return {
    ...e,
    style: {
      ...e.style,
      ...qEh
    }
  };
}