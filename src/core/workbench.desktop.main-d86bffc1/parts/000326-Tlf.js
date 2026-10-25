function Tlf(e) {
  const t = $k(e),
    n = t.documentElement,
    i = t.body,
    r = kA(n);
  let s = 0,
    o = 0,
    a = !1;
  const c = Dse.create();
  if (_De && (r.visualViewport?.scale ?? 1) !== 1) return () => {};
  function l() {
    const g = r.getComputedStyle(n),
      f = r.getComputedStyle(i),
      y = (g.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    s = n.scrollTop, o = n.scrollLeft, GSs = {
      scrollbarGutter: n.style.scrollbarGutter,
      overflowY: n.style.overflowY,
      overflowX: n.style.overflowX
    }, VSs = n.style.scrollBehavior, jSs = {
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
      F = NRi(n, i);
    if (a = wlf(e), a) {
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
    Object.assign(n.style, GSs), Object.assign(i.style, jSs), a || (n.scrollTop = s, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = VSs);
  }
  function h() {
    u(), c.request(l);
  }
  l();
  const p = VS(r, "resize", h);
  return () => {
    c.cancel(), u(), typeof r.removeEventListener == "function" && p();
  };
}
function Fwl(e = !0, t = null) {
  Bl(() => {
    if (e) return Hwl.acquire(t);
  }, [e, t]);
}
var Bwl,
  Uwl,
  j_t,
  GSs,
  jSs,
  VSs,
  $wl,
  Hwl,
  Wwl = W({
    "useScrollLock.js"() {
      I(), Uw(), ede(), O6(), of(), lF(), J6e(), _Ze(), X6e(), Bwl = Object.defineProperty, Uwl = (e, t, n) => t in e ? Bwl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, j_t = (e, t, n) => Uwl(e, typeof t != "symbol" ? t + "" : t, n), GSs = {}, jSs = {}, VSs = "", $wl = class {
        constructor() {
          j_t(this, "lockCount", 0), j_t(this, "restore", null), j_t(this, "timeoutLock", i_e.create()), j_t(this, "timeoutUnlock", i_e.create()), j_t(this, "release", () => {
            this.lockCount -= 1, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
          }), j_t(this, "unlock", () => {
            this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
          });
        }
        acquire(e) {
          return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
        }
        lock(e) {
          if (this.lockCount === 0 || this.restore !== null) return;
          const t = $k(e),
            n = t.documentElement,
            i = t.body,
            r = kA(n);
          if (Owl(r, n, i)) {
            const o = new r.MutationObserver(() => {
                Owl(r, n, i) || (o.disconnect(), this.restore = null, this.lock(e));
              }),
              a = {
                attributes: !0
              };
            o.observe(n, a), o.observe(i, a), this.restore = () => o.disconnect();
            return;
          }
          const s = S_t || !klf(e);
          this.restore = s ? Clf(e) : Tlf(e);
        }
      }, Hwl = new $wl();
    }
  });
import * as Elf from "./react-runtime/react/esm-index-production.js";
function ORi(e, t, n, i) {
  const [r, s] = Elf.useState(!1);
  Bl(() => {
    if (!e || !t || n == null) {
      s(!1);
      return;
    }
    const o = $k(n).documentElement.clientWidth,
      a = n.offsetWidth;
    s(o > 0 && a > 0 && a >= o - Gwl);
  }, [e, t, n]), Fwl(e && (!t || r), i);
}
var Gwl,
  FRi = W({
    "useAnchoredPopupScrollLock.js"() {
      I(), O6(), Wwl(), of(), Gwl = 20;
    }
  });
import * as V_t from "./react-runtime/react/esm-index-production.js";
import { jsx as jwl, jsxs as Ilf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Vwl,
  qSs,
  xlf = W({
    "SelectPositioner.js"() {
      I(), _4t(), of(), ay(), RDe(), d1n(), S4t(), $Ss(), h1n(), Lse(), WSs(), Zy(), PZe(), w4t(), FRi(), i_(), Vwl = {
        position: "fixed"
      }, qSs = V_t.forwardRef(function (t, n) {
        const {
            anchor: i,
            className: r,
            render: s,
            positionMethod: o,
            side: a,
            align: c,
            sideOffset: l,
            alignOffset: u,
            collisionBoundary: h = "clipping-ancestors",
            collisionPadding: p,
            arrowPadding: g,
            sticky: f,
            disableAnchorTracking: v,
            alignItemWithTrigger: b = !0,
            collisionAvoidance: y = jAi,
            style: w,
            ...E
          } = t,
          x = s4e(),
          A = Xkl(),
          M = x.useState("open"),
          D = x.useState("mounted"),
          L = x.useState("modal"),
          O = x.useState("value"),
          F = x.useState("openMethod"),
          H = x.useState("positionerElement"),
          B = x.useState("triggerElement"),
          G = x.useState("isItemEqualToValue"),
          j = x.useState("transitionStatus"),
          q = V_t.useRef(null),
          z = V_t.useRef(null),
          [Y, Z] = V_t.useState(b),
          X = D && Y && F !== "touch";
        !D && Y !== b && Z(b), V_t.useImperativeHandle(x.context.alignItemWithTriggerActiveRef, () => X), ORi((X || L) && M, F === "touch", H, B);
        const K = y4t({
            anchor: i,
            floatingRootContext: A,
            positionMethod: o,
            mounted: D,
            side: a,
            sideOffset: l,
            align: c,
            alignOffset: u,
            arrowPadding: g,
            collisionBoundary: h,
            collisionPadding: p,
            sticky: f,
            disableAnchorTracking: v ?? X,
            collisionAvoidance: y,
            keepMounted: !0
          }),
          Q = X ? "none" : K.side,
          te = X ? Vwl : K.positionerStyles,
          ee = {
            open: M,
            side: Q,
            align: K.align,
            anchorHidden: K.anchorHidden
          };
        Bl(() => {
          x.set("popupSide", K.side);
        }, [x, K.side]);
        const ne = x.useStateSetter("positionerElement"),
          oe = k4t(t, ee, {
            styles: te,
            transitionStatus: j,
            props: E,
            refs: [n, ne],
            hidden: !D,
            inert: !M
          }),
          ce = V_t.useRef(0),
          le = Dl(de => {
            if (x.context.valuesRef.current.length === 0) return;
            const pe = ce.current;
            ce.current = de.size;
            const fe = ih(nL);
            if (pe !== 0 && !x.state.multiple && O !== null && g4t(x.context.valuesRef.current, O, G) === -1) {
              const Ce = x.context.initialValueRef.current,
                ke = Ce != null && g4t(x.context.valuesRef.current, Ce, G) !== -1 ? Ce : null;
              x.context.setValue(ke, fe), ke === null && (x.set("selectedIndex", null), x.context.selectedItemTextRef.current = null);
            }
            if (pe !== 0 && x.state.multiple && Array.isArray(O)) {
              const me = O.filter(Ce => g4t(x.context.valuesRef.current, Ce, G) !== -1);
              me.length !== O.length && (x.context.setValue(me, fe), me.length === 0 && (x.set("selectedIndex", null), x.context.selectedItemTextRef.current = null));
            }
            if (M && X) {
              x.update({
                scrollUpArrowVisible: !1,
                scrollDownArrowVisible: !1
              });
              const me = {
                height: ""
              };
              LRi(H, me), LRi(x.context.popupRef.current, me);
            }
          }),
          ue = V_t.useMemo(() => ({
            ...K,
            side: Q,
            alignItemWithTriggerActive: X,
            setControlledAlignItemWithTrigger: Z,
            scrollUpArrowRef: q,
            scrollDownArrowRef: z
          }), [K, Q, X, Z]);
        return jwl(u1n, {
          elementsRef: x.context.listRef,
          labelsRef: x.context.labelsRef,
          onMapChange: le,
          children: Ilf(PRi.Provider, {
            value: ue,
            children: [D && L && jwl(H_t, {
              inert: v4t(!M),
              cutout: B
            }), oe]
          })
        });
      }), process.env.NODE_ENV !== "production" && (qSs.displayName = "SelectPositioner");
    }
  });
import { jsx as Alf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var p1n,
  m1n,
  qwl = W({
    "styles.js"() {
      I(), p1n = "base-ui-disable-scrollbar", m1n = {
        className: p1n,
        getElement(e) {
          return Alf("style", {
            nonce: e,
            href: p1n,
            precedence: "base-ui:low",
            children: `.${p1n}{scrollbar-width:none}.${p1n}::-webkit-scrollbar{display:none}`
          });
        }
      }, process.env.NODE_ENV !== "production" && (m1n.getElement.displayName = "styleDisableScrollbar.getElement");
    }
  });
import * as zwl from "./react-runtime/react/esm-index-production.js";
function zSs(e) {
  const t = zwl.useContext(KSs);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>." : G_(69));
  return t;
}
var KSs,
  YSs = W({
    "ToolbarRootContext.js"() {
      I(), Ey(), KSs = zwl.createContext(void 0), process.env.NODE_ENV !== "production" && (KSs.displayName = "ToolbarRootContext");
    }
  });
function Rlf(e) {
  return Uk(e) && e.tagName === "INPUT";
}
function Kwl(e) {
  return !!(Rlf(e) && e.selectionStart != null || Uk(e) && e.tagName === "TEXTAREA");
}
function Ywl(e, t, n, i) {
  if (!e || !t || !t.scrollTo) return;
  let r = e.scrollLeft,
    s = e.scrollTop;
  const o = e.clientWidth < e.scrollWidth,
    a = e.clientHeight < e.scrollHeight;
  if (o && i !== "vertical") {
    const c = Xwl(e, t, "left"),
      l = BRi(e),
      u = BRi(t);
    n === "ltr" && (c + t.offsetWidth + u.scrollMarginRight > e.scrollLeft + e.clientWidth - l.scrollPaddingRight ? r = c + t.offsetWidth + u.scrollMarginRight - e.clientWidth + l.scrollPaddingRight : c - u.scrollMarginLeft < e.scrollLeft + l.scrollPaddingLeft && (r = c - u.scrollMarginLeft - l.scrollPaddingLeft)), n === "rtl" && (c - u.scrollMarginLeft < e.scrollLeft + l.scrollPaddingLeft ? r = c - u.scrollMarginLeft - l.scrollPaddingLeft : c + t.offsetWidth + u.scrollMarginRight > e.scrollLeft + e.clientWidth - l.scrollPaddingRight && (r = c + t.offsetWidth + u.scrollMarginRight - e.clientWidth + l.scrollPaddingRight));
  }
  if (a && i !== "horizontal") {
    const c = Xwl(e, t, "top"),
      l = BRi(e),
      u = BRi(t);
    c - u.scrollMarginTop < e.scrollTop + l.scrollPaddingTop ? s = c - u.scrollMarginTop - l.scrollPaddingTop : c + t.offsetHeight + u.scrollMarginBottom > e.scrollTop + e.clientHeight - l.scrollPaddingBottom && (s = c + t.offsetHeight + u.scrollMarginBottom - e.clientHeight + l.scrollPaddingBottom);
  }
  e.scrollTo({
    left: r,
    top: s,
    behavior: "auto"
  });
}
function Xwl(e, t, n) {
  const i = n === "left" ? "offsetLeft" : "offsetTop";
  let r = 0;
  for (; t.offsetParent && (r += t[i], t.offsetParent !== e);) t = t.offsetParent;
  return r;
}
function BRi(e) {
  const t = getComputedStyle(e);
  return {
    scrollMarginTop: parseFloat(t.scrollMarginTop) || 0,
    scrollMarginRight: parseFloat(t.scrollMarginRight) || 0,
    scrollMarginBottom: parseFloat(t.scrollMarginBottom) || 0,
    scrollMarginLeft: parseFloat(t.scrollMarginLeft) || 0,
    scrollPaddingTop: parseFloat(t.scrollPaddingTop) || 0,
    scrollPaddingRight: parseFloat(t.scrollPaddingRight) || 0,
    scrollPaddingBottom: parseFloat(t.scrollPaddingBottom) || 0,
    scrollPaddingLeft: parseFloat(t.scrollPaddingLeft) || 0
  };
}
var URi,
  $Ri,
  HRi,
  WRi,
  GRi,
  jRi,
  C4t,
  Zwl,
  Qwl,
  g1n = W({
    "composite.js"() {
      I(), Uw(), URi = "ArrowUp", $Ri = "ArrowDown", HRi = "ArrowLeft", WRi = "ArrowRight", GRi = "Home", jRi = "End", C4t = new Set([URi, $Ri, HRi, WRi, GRi, jRi]), Zwl = "Shift", Qwl = [Zwl, "Control", "Alt", "Meta"];
    }
  });
import * as Jwl from "./react-runtime/react/esm-index-production.js";
function eCl() {
  return Jwl.useContext(XSs) ?? tCl;
}
var XSs,
  tCl,
  nCl = W({
    "CSPContext.js"() {
      I(), XSs = Jwl.createContext(void 0), process.env.NODE_ENV !== "production" && (XSs.displayName = "CSPContext"), tCl = {
        disableStyleElements: !1
      };
    }
  }),
  ZSs,
  Mlf = W({
    "SelectPositionerCssVars.js"() {
      I(), ZSs = "--transform-origin";
    }
  });
import * as q_t from "./react-runtime/react/esm-index-production.js";
import { jsxs as Dlf, jsx as Plf } from "./react-runtime/react/esm-jsx-runtime-production.js";
function iCl(e) {
  const t = e.maxHeight;
  return t.endsWith("px") && parseFloat(t) || 1 / 0;
}
function VRi(e) {
  return uwl(e.scrollHeight, e.clientHeight);
}
function rCl(e) {
  return tSs.getScale(e);
}
function f1n(e, t, n) {
  return e / n[t];
}
function qRi(e, t) {
  return Z6e({
    x: f1n(e.x, "x", t),
    y: f1n(e.y, "y", t),
    width: f1n(e.width, "x", t),
    height: f1n(e.height, "y", t)
  });
}
function Llf(e) {
  const {
      style: t
    } = e,
    n = {};
  for (const [i, r] of JSs) n[i] = t.getPropertyValue(i), t.setProperty(i, r, "important");
  return () => {
    for (const [i] of JSs) {
      const r = n[i];
      r ? t.setProperty(i, r) : t.removeProperty(i);
    }
  };
}
var sCl,
  QSs,
  JSs,
  Nlf = W({
    "SelectPopup.js"() {
      I(), TZe(), ede(), ay(), O6(), of(), J6e(), RRi(), RDe(), F6(), $Ss(), qwl(), JY(), pG(), mp(), WSs(), Zy(), YSs(), g1n(), G_t(), dwl(), nCl(), JU(), Mlf(), Uw(), _Ze(), i_(), P0n(), MZe(), sCl = {
        ...SZe,
        ...tq
      }, QSs = q_t.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            finalFocus: o,
            ...a
          } = t,
          c = s4e(),
          {
            multiple: l,
            readOnly: u,
            highlightItemOnHover: h
          } = CRi(),
          p = Xkl(),
          {
            side: g,
            align: f,
            alignItemWithTriggerActive: v,
            isPositioned: b,
            setControlledAlignItemWithTrigger: y
          } = Nwl(),
          w = zSs(!0) != null,
          E = IM(),
          {
            nonce: x,
            disableStyleElements: A
          } = eCl(),
          M = c.useState("id"),
          D = c.useState("open"),
          L = c.useState("openMethod"),
          O = c.useState("mounted"),
          F = c.useState("popupProps"),
          H = c.useState("transitionStatus"),
          B = c.useState("triggerElement"),
          G = c.useState("positionerElement"),
          j = c.useState("listElement"),
          q = q_t.useRef(!1),
          z = q_t.useRef(!1),
          Y = q_t.useRef({}),
          Z = i4t(),
          X = Dl(ee => {
            if (!G || !c.context.popupRef.current || !z.current) return;
            const ne = G.style.top === "0px",
              oe = G.style.bottom === "0px";
            if (q.current || !v || !ne && !oe) {
              c.context.handleScrollArrowVisibility(ee);
              return;
            }
            const ce = rCl(G),
              le = f1n(G.getBoundingClientRect().height, "y", ce),
              ue = $k(G),
              de = kA(G),
              pe = de.getComputedStyle(G),
              fe = parseFloat(pe.marginTop),
              me = parseFloat(pe.marginBottom),
              Ce = iCl(de.getComputedStyle(c.context.popupRef.current)),
              ye = Math.min(ue.documentElement.clientHeight - fe - me, Ce),
              ke = ee.scrollTop,
              Re = VRi(ee);
            let Ne = null;
            const Ke = Ge => {
                G.style.height = `${Ge}px`;
              },
              qe = ne ? Re - ke : ke,
              je = Math.min(le + qe, ye);
            if (qe <= MDe) {
              const Ge = o4e(qe, 0, ye - le);
              Ge > 0 && Ke(le + Ge), ee.scrollTop = ne ? Re : 0, ye - (le + Ge) <= MDe && (q.current = !0), c.context.handleScrollArrowVisibility(ee);
              return;
            }
            if (ye - je > MDe) Ne = ne ? 1 / 0 : 0;else if (oe && ke < Re) {
              const Ge = le + qe - ye;
              Ne = ke - (qe - Ge);
            }
            const it = Math.ceil(je);
            if (it !== 0 && Ke(it), Ne != null) {
              const Ge = o4e(Ne, 0, VRi(ee));
              Math.abs(ee.scrollTop - Ge) > MDe && (ee.scrollTop = Ge);
            }
            it >= ye - MDe && (q.current = !0), c.context.handleScrollArrowVisibility(ee);
          });
        q_t.useImperativeHandle(c.context.scrollHandlerRef, () => X, [X]), hG({
          open: D,
          ref: c.context.popupRef,
          onComplete() {
            D && c.context.onOpenChangeComplete(!0);
          }
        });
        const K = {
          open: D,
          transitionStatus: H,
          side: g,
          align: f
        };
        Bl(() => {
          !G || !c.context.popupRef.current || Object.keys(Y.current).length || (Y.current = {
            top: G.style.top || "0",
            left: G.style.left || "0",
            right: G.style.right,
            height: G.style.height,
            bottom: G.style.bottom,
            minHeight: G.style.minHeight,
            maxHeight: G.style.maxHeight,
            marginTop: G.style.marginTop,
            marginBottom: G.style.marginBottom
          });
        }, [c, G]), Bl(() => {
          D || v || (z.current = !1, q.current = !1, LRi(G, Y.current));
        }, [D, v, G]), Bl(() => {
          const ee = c.context.popupRef.current;
          if (!D || !B || !G || !ee || v && !b || c.state.transitionStatus === "ending") return;
          if (z.current = !0, ee.style.removeProperty(ZSs), !v) {
            Z.request(() => c.context.handleScrollArrowVisibility(j || ee));
            return;
          }
          const ne = Llf(ee);
          try {
            let oe = c.context.selectedItemTextRef.current;
            oe?.isConnected || (oe = !c.select("hasSelectedValue") && c.context.firstItemTextRef.current?.isConnected ? c.context.firstItemTextRef.current : null);
            const ce = c.context.valueRef.current,
              le = kA(G),
              ue = le.getComputedStyle(G),
              de = le.getComputedStyle(ee),
              pe = $k(B),
              fe = rCl(B),
              me = qRi(B.getBoundingClientRect(), fe),
              Ce = qRi(G.getBoundingClientRect(), fe),
              ye = me.height,
              ke = j || ee,
              Re = ke.scrollHeight,
              Ne = parseFloat(de.borderBottomWidth),
              Ke = parseFloat(ue.marginTop) || 10,
              qe = parseFloat(ue.marginBottom) || 10,
              je = parseFloat(ue.minHeight) || 100,
              it = iCl(de),
              Ge = 5,
              Xe = 5,
              Be = 20,
              dt = pe.documentElement.clientHeight - Ke - qe,
              et = pe.documentElement.clientWidth,
              Qe = dt - me.bottom + ye;
            let lt,
              xe = E === "rtl" ? me.right - Ce.width : me.left,
              rt = 0;
            if (oe && ce) {
              const Kt = qRi(ce.getBoundingClientRect(), fe);
              lt = qRi(oe.getBoundingClientRect(), fe), xe = Ce.left + (E === "rtl" ? Kt.right - lt.right : Kt.left - lt.left);
              const gt = Kt.top - me.top + Kt.height / 2;
              rt = lt.top - Ce.top + lt.height / 2 - gt;
            }
            const Ue = Qe + rt + qe + Ne;
            let mt = Math.min(dt, Ue);
            const at = dt - Ke - qe,
              Je = Ue - mt,
              ht = et - Xe;
            G.style.left = `${o4e(xe, Ge, ht - Ce.width)}px`, G.style.height = `${mt}px`, G.style.maxHeight = "none", G.style.marginTop = `${Ke}px`, G.style.marginBottom = `${qe}px`, ee.style.height = "100%";
            const Ot = VRi(ke),
              Tt = Je >= Ot - MDe;
            Tt && (mt = Math.min(dt, Ce.height) - (Je - Ot));
            const Wt = me.top < Be || me.bottom > dt - Be || Math.ceil(mt) + MDe < Math.min(Re, je),
              Ht = (le.visualViewport?.scale ?? 1) !== 1 && _De;
            if (Wt || Ht) {
              LRi(G, Y.current), y(!1);
              return;
            }
            const Pt = Math.max(je, mt);
            if (Tt) {
              const Kt = Math.max(0, dt - Ue);
              G.style.top = Ce.height >= at ? "0" : `${Kt}px`, G.style.height = `${mt}px`, ke.scrollTop = VRi(ke);
            } else G.style.bottom = "0", ke.scrollTop = Je;
            if (lt) {
              const Kt = Ce.top,
                gt = Ce.height,
                st = lt.top + lt.height / 2,
                tt = o4e(gt > 0 ? (st - Kt) / gt * 100 : 50, 0, 100);
              ee.style.setProperty(ZSs, `50% ${tt}%`);
            }
            (Pt === dt || mt >= it) && (q.current = !0), c.context.handleScrollArrowVisibility(ke), h && c.state.selectedIndex === null && c.state.activeIndex === null && c.context.listRef.current[0] != null && c.set("activeIndex", 0);
          } finally {
            ne();
          }
        }, [c, D, G, B, v, y, Z, j, h, E, b]), q_t.useEffect(() => {
          if (!v || !G || !D) return;
          const ee = kA(G);
          function ne(oe) {
            c.context.setOpen(!1, ih(mSl, oe));
          }
          return VS(ee, "resize", ne);
        }, [c, v, G, D]);
        const Q = {
            ...(j ? {
              role: "presentation"
            } : {
              role: "listbox",
              "aria-multiselectable": l || void 0,
              "aria-readonly": u || void 0,
              id: `${M}-list`
            }),
            onKeyDown(ee) {
              w && C4t.has(ee.key) && ee.stopPropagation();
            },
            onScroll(ee) {
              j || X(ee.currentTarget);
            },
            ...(v && {
              style: j ? {
                height: "100%"
              } : HSs
            }),
            className: !j && v ? m1n.className : void 0
          },
          te = pp("div", t, {
            ref: [n, c.context.popupRef],
            state: K,
            stateAttributesMapping: sCl,
            props: [F, Q, W_t(H), a]
          });
        return Dlf(q_t.Fragment, {
          children: [!A && m1n.getElement(x), Plf(D0n, {
            context: p,
            modal: !1,
            disabled: !O,
            openInteractionType: L,
            returnFocus: o,
            restoreFocus: !0,
            children: te
          })]
        });
      }), process.env.NODE_ENV !== "production" && (QSs.displayName = "SelectPopup"), JSs = [["transform", "none"], ["scale", "1"], ["translate", "0 0"]];
    }
  });
import * as Olf from "./react-runtime/react/esm-index-production.js";
var eks,
  Flf = W({
    "SelectList.js"() {
      I(), RDe(), $Ss(), mp(), qwl(), WSs(), eks = Olf.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          a = s4e(),
          {
            multiple: c,
            readOnly: l
          } = CRi(),
          {
            alignItemWithTriggerActive: u
          } = Nwl(),
          h = a.useState("hasScrollArrows"),
          p = a.useState("openMethod"),
          f = {
            id: `${a.useState("id")}-list`,
            role: "listbox",
            "aria-multiselectable": c || void 0,
            "aria-readonly": l || void 0,
            onScroll(b) {
              a.context.scrollHandlerRef.current?.(b.currentTarget);
            },
            ...(u && {
              style: HSs
            }),
            className: h && p !== "touch" ? m1n.className : void 0
          },
          v = a.useStateSetter("listElement");
        return pp("div", t, {
          ref: [n, v],
          props: [f, o]
        });
      }), process.env.NODE_ENV !== "production" && (eks.displayName = "SelectList");
    }
  });
import * as zRi from "./react-runtime/react/esm-index-production.js";
function c4e(e = {}) {
  const {
      guess: t,
      label: n,
      metadata: i,
      textRef: r,
      index: s
    } = e,
    {
      register: o,
      unregister: a,
      subscribeMapChange: c,
      nextIndexRef: l
    } = clf(),
    u = zRi.useRef(-1),
    [h, p] = zRi.useState(s == null && t ? () => {
      if (u.current === -1) {
        const b = l.current;
        l.current += 1, u.current = b;
      }
      return u.current;
    } : -1),
    g = s ?? h,
    f = zRi.useRef(null),
    v = zRi.useCallback(b => {
      const y = f.current;
      y && a(y), f.current = b, b && o(b, {
        metadata: i ?? null,
        index: s ?? null,
        label: n,
        textRef: r
      });
    }, [s, o, a, i, n, r]);
  return Bl(() => {
    if (s == null) return c(b => {
      const y = f.current ? b.get(f.current)?.index : null;
      y != null && p(y);
    });
  }, [s, c]), {
    ref: v,
    index: g
  };
}
var l4e = W({
  "useCompositeListItem.js"() {
    I(), of(), ywl();
  }
});
import * as oCl from "./react-runtime/react/esm-index-production.js";
function tks() {
  const e = oCl.useContext(KRi);
  if (!e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectItemContext is missing. SelectItem parts must be placed within <Select.Item>." : G_(57));
  return e;
}
var KRi,
  nks = W({
    "SelectItemContext.js"() {
      I(), Ey(), KRi = oCl.createContext(void 0), process.env.NODE_ENV !== "production" && (KRi.displayName = "SelectItemContext");
    }
  });
import * as z_t from "./react-runtime/react/esm-index-production.js";
import { jsx as Blf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var iks,
  Ulf = W({
    "SelectItem.js"() {
      I(), of(), RDe(), l4e(), mp(), nks(), Zy(), PZe(), eX(), P$(), i_(), iks = z_t.memo(z_t.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            value: o = null,
            label: a,
            disabled: c = !1,
            nativeButton: l = !1,
            ...u
          } = t,
          h = z_t.useRef(null),
          p = c4e({
            guess: !0,
            label: a,
            textRef: h
          }),
          g = s4e(),
          {
            itemProps: f,
            multiple: v,
            disabled: b,
            readOnly: y
          } = CRi(),
          w = b || c,
          E = g.useState("isActive", p.index),
          x = g.useState("open"),
          A = g.useState("isSelected", o),
          M = g.useState("isSelectedByFocus", p.index),
          D = g.useState("isItemEqualToValue"),
          L = p.index,
          O = z_t.useRef(null);
        Bl(() => {
          const K = g.context.valuesRef.current;
          return K[L] = o, () => {
            delete K[L];
          };
        }, [L, o, g]), Bl(() => {
          const K = g.state.value,
            Q = g.state.selectedIndex;
          let te = Q,
            ee;
          v && Array.isArray(K) ? (te = rwl(L, o, g.context.valuesRef.current, K, D, Q), ee = te === L, L === Q && !ee && (g.context.selectedItemTextRef.current = null)) : (ee = K !== void 0 && l_e(o, K, D), ee && (te = L)), g.set("selectedIndex", te), ee && h.current && (g.context.selectedItemTextRef.current = h.current);
        }, [L, v, D, g, o]);
        const F = z_t.useRef("mouse"),
          H = z_t.useRef(!1),
          {
            getButtonProps: B,
            buttonRef: G
          } = D$({
            disabled: w,
            focusableWhenDisabled: !0,
            native: l,
            composite: !0
          }),
          j = {
            disabled: w,
            selected: A,
            highlighted: E
          };
        function q(K) {
          if (b || y) return;
          const Q = g.state.value;
          if (v) {
            const te = Array.isArray(Q) ? Q : [],
              ee = A ? swl(te, o, D) : [...te, o];
            g.context.setValue(ee, ih(TDe, K));
          } else g.context.setValue(o, ih(TDe, K)), g.context.setOpen(!1, ih(TDe, K));
        }
        function z() {
          g.context.selectionRef.current.dragY = 0;
        }
        const Y = {
            role: "option",
            "aria-selected": A,
            tabIndex: x && E ? 0 : -1,
            onKeyDown(K) {
              g.set("activeIndex", L), K.key === " " && g.context.typingRef.current && K.preventDefault();
            },
            onClick(K) {
              const Q = F.current !== "touch",
                te = K.nativeEvent.pointerType,
                ee = Q && SAi(K.nativeEvent) && (te !== void 0 || E),
                ne = Q && !ee && !H.current;
              H.current = !1, !(w || ne) && q(K.nativeEvent);
            },
            onPointerEnter(K) {
              F.current = K.pointerType;
            },
            onPointerMove(K) {
              if (K.pointerType === "mouse" && K.buttons === 1) {
                const Q = g.context.selectionRef.current;
                Q.dragY += K.movementY, Q.dragY ** 2 >= 64 && (Q.allowUnselectedMouseUp = !0);
              }
            },
            onPointerDown(K) {
              F.current = K.pointerType, H.current = !0, z();
            },
            onMouseUp() {
              if (z(), w || F.current === "touch" || H.current) return;
              const K = !g.context.selectionRef.current.allowSelectedMouseUp && A,
                Q = !g.context.selectionRef.current.allowUnselectedMouseUp && !A;
              K || Q || (H.current = !0, O.current?.click(), H.current = !1);
            }
          },
          Z = pp("div", t, {
            ref: [G, n, p.ref, O],
            state: j,
            props: [f, Y, u, B]
          }),
          X = z_t.useMemo(() => ({
            selected: A,
            index: L,
            textRef: h,
            selectedByFocus: M
          }), [A, L, h, M]);
        return Blf(KRi.Provider, {
          value: X,
          children: Z
        });
      })), process.env.NODE_ENV !== "production" && (iks.displayName = "SelectItem");
    }
  });
import * as YRi from "./react-runtime/react/esm-index-production.js";
import { jsx as $lf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var XRi,
  rks,
  Hlf = W({
    "SelectItemIndicator.js"() {
      I(), nks(), a_e(), pG(), mp(), JY(), XRi = YRi.forwardRef(function (t, n) {
        const {
          selected: i
        } = tks();
        return t.keepMounted || i ? $lf(rks, {
          ...t,
          ref: n
        }) : null;
      }), process.env.NODE_ENV !== "production" && (XRi.displayName = "SelectItemIndicator"), rks = YRi.memo(YRi.forwardRef((e, t) => {
        const {
            render: n,
            className: i,
            style: r,
            keepMounted: s,
            ...o
          } = e,
          {
            selected: a
          } = tks(),
          c = YRi.useRef(null),
          {
            transitionStatus: l,
            setMounted: u
          } = o_e(a),
          p = pp("span", e, {
            ref: [t, c],
            state: {
              selected: a,
              transitionStatus: l
            },
            props: [{
              "aria-hidden": !0,
              children: "\u2714\uFE0F"
            }, o],
            stateAttributesMapping: tq
          });
        return hG({
          batch: !0,
          enabled: !a,
          open: a,
          ref: c,
          onComplete() {
            a || u(!1);
          }
        }), p;
      })), process.env.NODE_ENV !== "production" && (rks.displayName = "Inner");
    }
  });
import * as sks from "./react-runtime/react/esm-index-production.js";
var oks,
  Wlf = W({
    "SelectItemText.js"() {
      I(), RDe(), nks(), mp(), oks = sks.memo(sks.forwardRef(function (t, n) {
        const {
            index: i,
            textRef: r,
            selectedByFocus: s
          } = tks(),
          o = s4e(),
          {
            render: a,
            className: c,
            style: l,
            ...u
          } = t,
          h = sks.useCallback(g => {
            g && (i === 0 && (o.context.firstItemTextRef.current = g), s && (o.context.selectedItemTextRef.current = g));
          }, [o, i, s]);
        return pp("div", t, {
          ref: [h, n, r],
          props: u
        });
      })), process.env.NODE_ENV !== "production" && (oks.displayName = "SelectItemText");
    }
  });
function K_t(...e) {
  const t = Pn(aCl, ...e);
  return {
    ...t,
    style: {
      ...t.style,
      ...cCl
    }
  };
}