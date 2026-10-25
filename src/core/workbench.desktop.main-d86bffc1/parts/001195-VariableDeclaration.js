var KJl,
  UFi,
  BWf = W({
    "CollapsibleTrigger.js"() {
      I(), qJl(), JY(), mp(), NNs(), P$(), KJl = {
        ...jJl,
        ...tq
      }, UFi = FWf.forwardRef(function (t, n) {
        const {
            panelId: i,
            open: r,
            handleTrigger: s,
            state: o,
            disabled: a
          } = OJl(),
          {
            className: c,
            disabled: l = a,
            render: u,
            nativeButton: h = !0,
            style: p,
            ...g
          } = t,
          {
            getButtonProps: f,
            buttonRef: v
          } = D$({
            disabled: l,
            focusableWhenDisabled: !0,
            native: h
          });
        return pp("button", t, {
          state: o,
          ref: [n, v],
          props: [{
            "aria-controls": r ? i : void 0,
            "aria-expanded": r,
            onClick: s
          }, g, f],
          stateAttributesMapping: KJl
        });
      }), process.env.NODE_ENV !== "production" && (UFi.displayName = "CollapsibleTrigger");
    }
  });
import * as D_e from "./react-runtime/react/esm-index-production.js";
function UWf(e) {
  const {
      externalRef: t,
      hiddenUntilFound: n,
      id: i,
      keepMounted: r,
      mounted: s,
      onOpenChange: o,
      open: a,
      setMounted: c,
      setOpen: l,
      transitionStatus: u
    } = e,
    h = D_e.useRef(null),
    p = D_e.useRef(null),
    [g, f] = D_e.useState(H8t),
    v = D_e.useRef(H8t),
    b = D_e.useRef(!1),
    y = D_e.useRef(a),
    w = D_e.useRef(!1),
    [E, x] = D_e.useState(!1),
    A = D_e.useRef(null),
    M = xse(t, h),
    D = vN(a),
    L = B0n(h),
    O = !a && !s,
    F = E ? "idle" : u,
    H = a && (y.current || w.current),
    B = !a && s && p.current === "css-animation" && g.height === void 0 && g.width === void 0 ? v.current : g,
    G = n && O && p.current !== "css-animation",
    j = Dl((X, K = !0) => {
      K && (v.current = X), f(X);
    }),
    q = Dl(() => {
      A.current?.(), A.current = null;
    }),
    z = Dl(X => {
      q(), A.current = () => {
        A.current = null, X();
      };
    }),
    Y = Dl(() => {
      a && s && p.current === "css-animation" && (w.current = !0);
    });
  Bl(() => {
    !E || u === "starting" || x(!1);
  }, [E, u]), D_e.useEffect(() => () => {
    Y(), q();
  }, [Y, q]), Bl(() => {
    const X = h.current;
    if (!X) return;
    !a && A.current && q();
    const K = $Wf(X, H);
    if (p.current = K, a && u === "idle" && y.current && K === "css-animation") {
      v.current = $8t(X);
      return;
    }
    if (a && u === "starting") {
      const ee = b.current;
      if (b.current = !1, K === "none") {
        j($8t(X)), x(!0);
        return;
      }
      if (K === "css-transition") {
        const ce = HWf(X);
        if (j($8t(X)), !ee) return ce;
        const le = $Fi(X, "transition-duration", "0s");
        return z(le), x(!0), ce;
      }
      j($8t(X));
      const ne = $Fi(X, "animation-name", "none");
      if (!ee) {
        ne();
        return;
      }
      const oe = $Fi(X, "animation-duration", "0s");
      ne(), z(oe), x(!0);
      return;
    }
    if (!a && s && (u === "idle" || u === "starting")) {
      if (y.current = !1, w.current = !1, K === "none") {
        j(H8t, !1), c(!1);
        return;
      }
      j($8t(X));
      return;
    }
    if (u !== "ending") return;
    if (K === "none") {
      c(!1);
      return;
    }
    const Q = $8t(X);
    if (!(Q.height > 0 || Q.width > 0)) {
      c(!1);
      return;
    }
    j(Q), K === "css-animation" && $Fi(X, "animation-name", "none")();
  }, [s, a, q, j, c, z, H, u]), hG({
    enabled: a && s && F === "idle",
    open: !0,
    ref: h,
    onComplete() {
      a && j(H8t, !1);
    }
  }), D_e.useEffect(() => {
    if (a || !s || F !== "ending" || !h.current) return;
    const K = new AbortController();
    let Q = -1;
    function te() {
      D.current || (c(!1), j(H8t, !1));
    }
    return Q = Dse.request(() => {
      L(te, K.signal);
    }), () => {
      Dse.cancel(Q), K.abort();
    };
  }, [D, s, a, F, L, j, c]), Bl(() => {
    const X = h.current;
    !X || !n || !O || X.setAttribute("hidden", "until-found");
  }, [O, n]), D_e.useEffect(function () {
    const K = h.current;
    if (!K) return;
    function Q(te) {
      const ee = ih(nL, te);
      o(!0, ee), !ee.isCanceled && (b.current = !0, l(!0));
    }
    return VS(K, "beforematch", Q);
  }, [o, l]);
  const Z = r || n || s || a;
  return {
    height: B.height,
    props: {
      ...(G ? {
        [UJl]: ""
      } : void 0),
      hidden: O,
      id: i
    },
    ref: M,
    shouldPreventOpenAnimation: H,
    shouldRender: Z,
    transitionStatus: F,
    width: B.width
  };
}
function $8t(e) {
  return {
    height: e.scrollHeight,
    width: e.scrollWidth
  };
}
function $Wf(e, t) {
  const n = kA(e).getComputedStyle(e),
    i = (n.animationName.split(",").map(s => s.trim()).some(s => s !== "" && s !== "none") || t) && YJl(n.animationDuration),
    r = YJl(n.transitionDuration);
  return i && r ? (process.env.NODE_ENV !== "production" && n6t("CSS transitions and CSS animations both detected on Collapsible or Accordion panel.", "Only one of either animation type should be used."), "css-transition") : r ? "css-transition" : i ? "css-animation" : "none";
}
function YJl(e) {
  return e.split(",").map(t => t.trim()).some(t => t !== "" && Number.parseFloat(t) > 0);
}
function $Fi(e, t, n) {
  const i = e.style.getPropertyValue(t),
    r = e.style.getPropertyPriority(t);
  return e.style.setProperty(t, n), () => {
    if (i === "") {
      e.style.removeProperty(t);
      return;
    }
    e.style.setProperty(t, i, r);
  };
}
function HWf(e) {
  const t = {
    "justify-content": e.style.justifyContent,
    "align-items": e.style.alignItems,
    "align-content": e.style.alignContent,
    "justify-items": e.style.justifyItems
  };
  Object.keys(t).forEach(r => {
    e.style.setProperty(r, "initial", "important");
  });
  function n() {
    Object.entries(t).forEach(([r, s]) => {
      if (s === "") {
        e.style.removeProperty(r);
        return;
      }
      e.style.setProperty(r, s);
    });
  }
  const i = Dse.request(n);
  return () => {
    Dse.cancel(i), n();
  };
}
var H8t,
  WWf = W({
    "useCollapsiblePanel.js"() {
      I(), ede(), of(), Hve(), J6e(), ay(), SDe(), tCn(), Zy(), pG(), $0n(), $Jl(), i_(), Uw(), H8t = {
        height: void 0,
        width: void 0
      };
    }
  }),
  XJl,
  ZJl,
  GWf = W({
    "CollapsiblePanelCssVars.js"() {
      I(), XJl = "--collapsible-panel-height", ZJl = "--collapsible-panel-width";
    }
  });
import * as QJl from "./react-runtime/react/esm-index-production.js";
var UNs,
  jWf = W({
    "CollapsiblePanel.js"() {
      I(), of(), tCn(), ydl(), mp(), NNs(), zJl(), WWf(), GWf(), UNs = QJl.forwardRef(function (t, n) {
        const {
          className: i,
          hiddenUntilFound: r,
          keepMounted: s,
          render: o,
          id: a,
          style: c,
          ...l
        } = t;
        process.env.NODE_ENV !== "production" && QJl.useEffect(() => {
          r && s === !1 && n6t("The `keepMounted={false}` prop on `Collapsible.Panel` is ignored when `hiddenUntilFound` is enabled, since the panel must remain mounted while closed.");
        }, [r, s]);
        const {
            defaultPanelId: u,
            mounted: h,
            onOpenChange: p,
            open: g,
            setMounted: f,
            setPanelIdState: v,
            setOpen: b,
            state: y,
            transitionStatus: w
          } = OJl(),
          E = r ?? !1,
          x = s ?? !1,
          A = a || void 0,
          M = A ?? u;
        Bl(() => (v(Y => A ?? (Y === null ? void 0 : Y)), () => {
          v(Y => Y === A ? null : Y);
        }), [A, v]);
        const {
            height: D,
            props: L,
            ref: O,
            shouldPreventOpenAnimation: F,
            shouldRender: H,
            transitionStatus: B,
            width: G
          } = UWf({
            externalRef: n,
            hiddenUntilFound: E,
            id: M,
            keepMounted: x,
            mounted: h,
            onOpenChange: p,
            open: g,
            setMounted: f,
            setOpen: b,
            transitionStatus: w
          }),
          j = {
            ...y,
            transitionStatus: B
          },
          q = bdl(c, j),
          z = pp("div", {
            ...t,
            style: void 0
          }, {
            state: j,
            ref: O,
            props: [L, {
              style: {
                [XJl]: D === void 0 ? "auto" : `${D}px`,
                [ZJl]: G === void 0 ? "auto" : `${G}px`
              }
            }, l, q ? {
              style: q
            } : void 0, F ? {
              style: {
                animationName: "none"
              }
            } : void 0],
            stateAttributesMapping: ONs
          });
        return H ? z : null;
      }), process.env.NODE_ENV !== "production" && (UNs.displayName = "CollapsiblePanel");
    }
  });
import { jsx as VWf, jsxs as qWf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zWf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function KWf(e) {
  return [HFi.root, GFi[e]];
}
function YWf(e) {
  return [HFi.root, $Ns.root, GFi[e], WFi.area];
}
function XWf(e) {
  return [WFi.text, e && WFi.oddEpoch];
}
function Oyt(e) {
  const t = zWf(14),
    {
      children: n,
      color: i,
      truncation: r
    } = e,
    o = (r === void 0 ? "none" : r) === "ellipsis";
  let a;
  t[0] !== i || t[1] !== o ? (a = Pn(JJl.root, HFi.root, $Ns.root, GFi[i], o ? eeu.root : null), t[0] = i, t[1] = o, t[2] = a) : a = t[2];
  const c = a;
  let l;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-a55v55 ui-u96u03 ui-1s85apg ui-9z5f4a ui-kio4u3 ui-101abm8 ui-ryxfnj ui-js5rrx ui-1heor9g ui-ggjnk3 ui-g7jpbn ui-1j33zt9 ui-rae60k ui-c8icb0 ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-b0dqd5 ui-hq5o37 ui-1wlytlt ui-x3kj9s ui-kk1bqk ui-1s928wv ui-1j6awrg ui-1m1drc7 ui-1xrz1ek ui-17cx49 ui-1egbspo ui-2p1ol6 ui-1gj4gpv ui-1da8gxw ui-2q1x1w ui-1i83b49 ui-1ff24d5 ui-mlyeqh ui-16u0jxe ui-13ee8us"
    },
    1: {
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-a55v55 ui-u96u03 ui-1s85apg ui-9z5f4a ui-kio4u3 ui-101abm8 ui-ryxfnj ui-js5rrx ui-1heor9g ui-g7jpbn ui-1j33zt9 ui-rae60k ui-c8icb0 ui-1cpjm7i ui-1hmns74 ui-b0dqd5 ui-hq5o37 ui-1wlytlt ui-x3kj9s ui-kk1bqk ui-1s928wv ui-1j6awrg ui-1xrz1ek ui-17cx49 ui-1egbspo ui-2p1ol6 ui-1gj4gpv ui-1da8gxw ui-2q1x1w ui-1i83b49 ui-1ff24d5 ui-mlyeqh ui-16u0jxe ui-13ee8us ui-15bjb6t ui-lyipyv ui-jlip5 ui-y0hyqw ui-1n3af7d"
    }
  }, t[3] = l) : l = t[3];
  const u = l[!!o << 0],
    h = o ? "ellipsis" : void 0;
  let p;
  t[4] !== n || t[5] !== u.className || t[6] !== u.style ? (p = VWf("span", {
    inert: !0,
    "aria-hidden": !0,
    className: u.className,
    "data-text-shimmer-clone": "",
    style: u.style,
    children: n
  }), t[4] = n, t[5] = u.className, t[6] = u.style, t[7] = p) : p = t[7];
  let g;
  return t[8] !== n || t[9] !== c.className || t[10] !== c.style || t[11] !== h || t[12] !== p ? (g = qWf("span", {
    className: c.className,
    "data-truncation": h,
    style: c.style,
    children: [n, p]
  }), t[8] = n, t[9] = c.className, t[10] = c.style, t[11] = h, t[12] = p, t[13] = g) : g = t[13], g;
}
var JJl,
  eeu,
  HFi,
  $Ns,
  WFi,
  GFi,
  zQe = W({
    "TextShimmerContent.js"() {
      "use strict";

      I(), Ac(), JJl = {
        root: {
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        }
      }, eeu = {
        root: {
          k1xSpc: "ui-1lliihq",
          kXHlph: "ui-101abm8",
          kORKVm: "ui-ryxfnj",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          $$css: !0
        }
      }, HFi = {
        root: {
          kKwaWg: "ui-c079w9 ui-phioz4",
          kgSjnq: "ui-akli9p",
          kHypHr: "ui-1ta4xzc ui-15mlgz9",
          kBahZS: "ui-1t23j8t ui-nqxwjk",
          kUisrP: "ui-g7jpbn ui-1xgngqn",
          kKVMdj: "ui-1dtn8og ui-1aquc0h",
          k44tkh: "ui-1q3qbx4",
          kyAemX: "ui-1esw782",
          ko0y90: "ui-a4qsjk",
          $$css: !0
        }
      }, $Ns = {
        root: {
          kKwaWg: "ui-c079w9 ui-qrh07t ui-phioz4",
          kKVMdj: "ui-1dtn8og ui-xid7pc ui-1aquc0h",
          $$css: !0
        }
      }, WFi = {
        area: {
          kVAEAm: "ui-1n2onr6",
          kXHlph: "ui-101abm8",
          kORKVm: "ui-1s73dr8",
          $$css: !0
        },
        text: {
          kX1K2I: "ui-w4ya9i ui-1xd56li ui-1t5kwm9",
          k2iyWx: "ui-rae60k",
          kgeoSG: "ui-1cpjm7i",
          kP1sEF: "ui-15ozc13 ui-1553cff ui-1s17teg",
          kEoFBp: "ui-1hmns74",
          k96MEf: "ui-y0hyqw",
          kLBHJ3: "ui-b0dqd5",
          k5Ofw7: "ui-1ts0frc",
          k75S9Q: "ui-1wlytlt",
          kLkRvE: "ui-x3kj9s",
          km8f2m: "ui-kk1bqk",
          k5JduY: "ui-1s928wv",
          kc3QkE: "ui-1h1zc6f ui-18bqlqg ui-4vjd1i",
          kwXMNM: "ui-1j6awrg",
          k3foIR: "ui-1n3af7d",
          k8Iv0R: "ui-1o9jp3b",
          kH8cDV: "ui-17cx49",
          kkgrvl: "ui-1egbspo",
          kNctxI: "ui-2p1ol6",
          kIWj2l: "ui-1gj4gpv",
          kakxe6: "ui-1da8gxw",
          kloYau: "ui-2q1x1w",
          kWkaDd: "ui-1i83b49",
          kFguJn: "ui-14c3qrl",
          kh3gPk: "ui-mlyeqh",
          kYqdJW: "ui-16u0jxe",
          kVUETb: "ui-13ee8us",
          $$css: !0
        },
        oddEpoch: {
          kFguJn: "ui-1394unp",
          $$css: !0
        }
      }, GFi = {
        inherit: {
          "--ui-text-shimmer-base": "ui-1ptom83",
          "--ui-text-shimmer-highlight": "ui-rxqqkw",
          $$css: !0
        },
        primary: {
          kMwMTN: "ui-1wd3ewq",
          "--ui-text-shimmer-base": "ui-cf8467",
          "--ui-text-shimmer-highlight": "ui-17vhta",
          $$css: !0
        },
        secondary: {
          kMwMTN: "ui-19aaqeu",
          "--ui-text-shimmer-base": "ui-1dl6blw",
          "--ui-text-shimmer-highlight": "ui-17vhta",
          $$css: !0
        },
        tertiary: {
          kMwMTN: "ui-4b2ntj",
          "--ui-text-shimmer-base": "ui-3zfljf",
          "--ui-text-shimmer-highlight": "ui-1ph1pus",
          $$css: !0
        }
      };
    }
  });
import { jsx as Ide, jsxs as HNs, Fragment as ZWf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as teu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as QWf } from "./react-runtime/react/esm-index-production.js";
function neu(e) {
  return e === "default" ? "secondary" : "tertiary";
}
function ieu(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number";
}
function reu(e, t) {
  return t ? YWf(e) : KWf(e);
}
function JWf(e) {
  const t = teu(22),
    {
      action: n,
      chevronRef: i,
      details: r,
      detailsRef: s,
      leadingIcon: o,
      loading: a,
      shimmerDetails: c,
      showChevron: l,
      tabularNums: u,
      textSweep: h,
      tone: p
    } = e;
  let g, f, v, b;
  if (t[0] !== n || t[1] !== i || t[2] !== r || t[3] !== s || t[4] !== o || t[5] !== a || t[6] !== c || t[7] !== l || t[8] !== u || t[9] !== h || t[10] !== p) {
    const w = a && h && XWf(n != null && !!r && c),
      E = Pn(jFi.base, (p === "muted" || p === "tertiary") && jFi.muted, u && jFi.tabularNums, a && !c && reu(neu(p), h), w),
      x = Pn(VFi.base, p === "muted" && VFi.muted, u && VFi.tabularNums, c && w),
      A = {
        className: "ui-2lah0s ui-fdlg0y ui-1urst0s ui-1lbmi28 ui-18tq7xr ui-g01cxk ui-bthccv ui-7p49u4 ui-1tty4wy ui-p33vsb ui-4f0zl0 ui-93pzih ui-1bt1wk1"
      };
    if (t[15] !== o) {
      const M = {
        className: "ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui-14ju556 ui-1urst0s"
      };
      g = o != null && Ide("span", {
        className: ri("ui-collapsible-leading-icon", M.className),
        style: M.style,
        children: o
      }), t[15] = o, t[16] = g;
    } else g = t[16];
    f = n != null && Ide("span", {
      className: ri("ui-collapsible-action", E.className),
      style: E.style,
      children: n
    }), v = r && Ide("span", {
      ref: s,
      className: ri("ui-collapsible-details", x.className),
      style: x.style,
      children: r
    }), b = l && Ide(ki, {
      ref: i,
      name: "chevron-right",
      className: ri("ui-collapsible-chevron", A.className),
      style: A.style,
      size: "sm"
    }), t[0] = n, t[1] = i, t[2] = r, t[3] = s, t[4] = o, t[5] = a, t[6] = c, t[7] = l, t[8] = u, t[9] = h, t[10] = p, t[11] = g, t[12] = f, t[13] = v, t[14] = b;
  } else g = t[11], f = t[12], v = t[13], b = t[14];
  let y;
  return t[17] !== g || t[18] !== f || t[19] !== v || t[20] !== b ? (y = HNs(ZWf, {
    children: [g, f, v, b]
  }), t[17] = g, t[18] = f, t[19] = v, t[20] = b, t[21] = y) : y = t[21], y;
}
function Qee(e) {
  const t = teu(80);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D;
  t[0] !== e ? ({
    action: n,
    details: c,
    onDetailsClick: f,
    detailsButtonStyle: l,
    headerStyle: p,
    leadingIcon: g,
    disabled: w,
    expandable: E,
    loading: x,
    shimmerDetails: A,
    tabularNums: M,
    tone: D,
    children: r,
    headerRef: h,
    detailsRef: u,
    chevronRef: i,
    className: s,
    contentClassName: o,
    open: b,
    defaultOpen: a,
    onOpenChange: v,
    ...y
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22]);
  const L = w === void 0 ? !1 : w,
    O = E === void 0 ? !0 : E,
    F = x === void 0 ? !1 : x,
    H = A === void 0 ? !0 : A,
    B = M === void 0 ? !1 : M,
    G = D === void 0 ? "default" : D,
    j = f !== void 0,
    q = O && j,
    z = b !== void 0;
  let Y;
  t[23] !== a ? (Y = () => a ?? !1, t[23] = a, t[24] = Y) : Y = t[24];
  const [Z, X] = QWf(Y),
    K = z ? !!b : Z;
  let Q;
  t[25] !== z || t[26] !== v ? (Q = (le, ue) => {
    z || X(le), v?.(le, ue);
  }, t[25] = z, t[26] = v, t[27] = Q) : Q = t[27];
  const te = Q;
  let ee;
  t[28] !== c || t[29] !== l || t[30] !== L || t[31] !== j || t[32] !== F || t[33] !== f || t[34] !== H ? (ee = j ? Ide("button", {
    type: "button",
    ...Pn(J4e.buttonReset, J4e.detailsButton, F && H && J4e.detailsButtonShimmer, l),
    disabled: L,
    onClick: le => {
      le.stopPropagation(), f(le);
    },
    children: c
  }) : c, t[28] = c, t[29] = l, t[30] = L, t[31] = j, t[32] = F, t[33] = f, t[34] = H, t[35] = ee) : ee = t[35];
  const ne = ee,
    oe = O && r != null && typeof r != "boolean";
  let ce;
  if (t[36] !== n || t[37] !== te || t[38] !== i || t[39] !== r || t[40] !== s || t[41] !== o || t[42] !== a || t[43] !== c || t[44] !== u || t[45] !== L || t[46] !== O || t[47] !== oe || t[48] !== j || t[49] !== ne || t[50] !== h || t[51] !== p || t[52] !== q || t[53] !== g || t[54] !== F || t[55] !== v || t[56] !== K || t[57] !== b || t[58] !== y || t[59] !== H || t[60] !== B || t[61] !== G) {
    const le = ieu(n) && (!H || ieu(c)),
      ue = {
        className: "ui-78zum5 ui-dt5ytf"
      },
      de = Pn(J4e.base, O && !j ? J4e.buttonReset : J4e.presentational, O && !L && J4e.clickable, L && J4e.disabled, F && H && reu(neu(G), le), seu, p);
    let pe;
    t[63] === Symbol.for("react.memo_cache_sentinel") ? (pe = {
      0: {
        className: "ui-jbqb8w ui-c342km ui-ng3xce ui-exx8yu ui-18d9i69 ui-1c1uobl ui-yri2b ui-dj266r ui-at24cr ui-1lziwak ui-14z9mp ui-jb2p0i ui-1pd3egz ui-1heor9g ui-1yc453h ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1wfwxd8 ui-1bqaal ui-1uczgqu ui-1725o6r ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui--default-marker"
      },
      1: {
        className: "ui-jbqb8w ui-c342km ui-ng3xce ui-exx8yu ui-18d9i69 ui-1c1uobl ui-yri2b ui-dj266r ui-at24cr ui-1lziwak ui-14z9mp ui-jb2p0i ui-1pd3egz ui-1heor9g ui-1yc453h ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1wfwxd8 ui-1bqaal ui-1uczgqu ui-1725o6r ui-1ypdohk ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui--default-marker"
      }
    }, t[63] = pe) : pe = t[63];
    const fe = pe[!L << 0],
      me = {
        className: "ui-2lah0s ui-fdlg0y ui-1urst0s ui-1lbmi28 ui-18tq7xr ui-g01cxk ui-bthccv ui-7p49u4 ui-1tty4wy ui-p33vsb ui-4f0zl0 ui-93pzih ui-1bt1wk1"
      },
      Ce = {
        className: "ui-1lliihq ui-1kd3hbs ui-uan8c8 ui-1fe7yth ui-12wejat ui-6ikm8r ui-10wlt62 ui-pv8u57 ui-ua3uq3 ui-4wkmsb ui-g3p6pi ui-ptf4uz"
      };
    let ye;
    t[64] === Symbol.for("react.memo_cache_sentinel") ? (ye = {
      className: "ui-6ikm8r ui-10wlt62 ui-2lwn1j"
    }, t[64] = ye) : ye = t[64];
    const ke = ye,
      Re = {
        className: "ui-78zum5 ui-dt5ytf ui-1y48gol ui-1vdilah ui-1hc1fzr ui-19991ni ui-4wkmsb ui-g3p6pi ui-1bt1wk1"
      },
      Ne = ri("ui-collapsible-header", de.className);
    let Ke;
    t[65] !== de || t[66] !== Ne ? (Ke = {
      "data-component": "collapsible-header",
      className: Ne,
      style: de.style
    }, t[65] = de, t[66] = Ne, t[67] = Ke) : Ke = t[67];
    const qe = Ke,
      je = O && !j;
    let it;
    t[68] !== n || t[69] !== i || t[70] !== u || t[71] !== ne || t[72] !== g || t[73] !== F || t[74] !== H || t[75] !== je || t[76] !== B || t[77] !== le || t[78] !== G ? (it = Ide(JWf, {
      action: n,
      chevronRef: i,
      details: ne,
      detailsRef: u,
      leadingIcon: g,
      loading: F,
      shimmerDetails: H,
      showChevron: je,
      tabularNums: B,
      textSweep: le,
      tone: G
    }), t[68] = n, t[69] = i, t[70] = u, t[71] = ne, t[72] = g, t[73] = F, t[74] = H, t[75] = je, t[76] = B, t[77] = le, t[78] = G, t[79] = it) : it = t[79];
    const Ge = it;
    ce = HNs(BNs, {
      ...y,
      open: q ? K : b,
      defaultOpen: q ? void 0 : a,
      onOpenChange: q ? te : v,
      disabled: L,
      "data-expandable": O ? "" : void 0,
      "data-loading": F ? "" : void 0,
      "data-tone": G,
      className: ri("ui-collapsible", ue.className, s),
      style: ue.style,
      children: [q ? HNs("div", {
        ...qe,
        ref: h,
        onClick: () => {
          L || te(!K);
        },
        children: [Ge, Ide(UFi, {
          "data-component": "collapsible-header",
          "aria-label": typeof c == "string" ? `Toggle ${c}` : "Toggle details",
          className: fe.className,
          style: fe.style,
          ...(oe ? null : {
            "aria-controls": void 0
          }),
          onClick: Xe => {
            L || Xe.stopPropagation();
          },
          children: Ide(ki, {
            ref: i,
            name: "chevron-right",
            className: ri("ui-collapsible-chevron", me.className),
            style: me.style,
            size: "sm"
          })
        })]
      }) : O ? Ide(UFi, {
        ...qe,
        ref: h,
        ...(oe ? null : {
          "aria-controls": void 0
        }),
        onClick: Xe => {
          L || Xe.stopPropagation();
        },
        children: Ge
      }) : Ide("div", {
        ...qe,
        ref: h,
        children: Ge
      }), oe && Ide(UNs, {
        keepMounted: !0,
        className: ri("ui-collapsible-content-view", Ce.className),
        style: Ce.style,
        children: Ide("div", {
          className: ke.className,
          style: ke.style,
          children: Ide("div", {
            className: ri("ui-collapsible-content", Re.className, o),
            style: Re.style,
            children: r
          })
        })
      })]
    }), t[36] = n, t[37] = te, t[38] = i, t[39] = r, t[40] = s, t[41] = o, t[42] = a, t[43] = c, t[44] = u, t[45] = L, t[46] = O, t[47] = oe, t[48] = j, t[49] = ne, t[50] = h, t[51] = p, t[52] = q, t[53] = g, t[54] = F, t[55] = v, t[56] = K, t[57] = b, t[58] = y, t[59] = H, t[60] = B, t[61] = G, t[62] = ce;
  } else ce = t[62];
  return ce;
}
var seu,
  J4e,
  jFi,
  VFi,
  P_e = W({
    "Collapsible.js"() {
      "use strict";

      I(), Ac(), Tf(), zQe(), ip(), OWf(), BWf(), jWf(), seu = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, J4e = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kfSwDN: "ui-87ps6o",
          kOIVth: "ui-11twubx",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        },
        buttonReset: {
          kWkggS: "ui-jbqb8w",
          kMzoRj: "ui-c342km",
          ksu8eU: "ui-ng3xce",
          kLKAdn: "ui-exx8yu",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kwRFfy: "ui-yri2b",
          keoZOQ: "ui-dj266r",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          k71WvV: "ui-14z9mp",
          kMv6JI: "ui-jb2p0i",
          k63SB2: "ui-1pd3egz",
          kMwMTN: "ui-1heor9g",
          k9WMMc: "ui-1yc453h",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kInvED: "ui-1wfwxd8 ui-1bqaal",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          $$css: !0
        },
        presentational: {
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          $$css: !0
        },
        clickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        disabled: {
          kSiTet: "ui-byyjgo",
          $$css: !0
        },
        detailsButton: {
          kGuDYH: "ui-1qlqyl8",
          kLWn49: "ui-15bjb6t",
          ks0D6T: "ui-193iq5w",
          kVQacm: "ui-b3r6kr",
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-ujl8zx",
          k1TLXF: "ui-r5o5jz ui-9ojkr9 ui-1e7jyuc",
          k1ekBW: "ui-eirdtl",
          kIyJzY: "ui-7pq1vu ui-6xbvzw ui-1nk6rg0",
          kAMwcw: "ui-1bt1wk1",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        detailsButtonShimmer: {
          kMnn75: "ui-krqix3 ui-1sur9pj ui-1f2jko9",
          $$css: !0
        }
      }, jFi = {
        base: {
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-19aaqeu ui-1dkqrid",
          k63SB2: "ui-20ajya",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        muted: {
          kMwMTN: "ui-4b2ntj ui-1uq8sgy",
          $$css: !0
        },
        tabularNums: {
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        }
      }, VFi = {
        base: {
          k1xSpc: "ui-1lliihq",
          kmuXW: "ui-s83m0k",
          k7Eaqz: "ui-euugli",
          kMwMTN: "ui-4b2ntj ui-qdr9cq",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        muted: {
          kMwMTN: "ui-1e4uaio ui-116yoyw",
          $$css: !0
        },
        tabularNums: {
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        }
      };
    }
  });
import { jsx as qFi, jsxs as eGf, Fragment as tGf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nGf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function WNs(e) {
  const t = nGf(19),
    {
      toolCase: n,
      agentName: i,
      agentIcon: r,
      loading: s,
      error: o,
      message: a,
      onAgentClick: c
    } = e,
    [l, u] = Kse(!1),
    h = oeu[n],
    p = s ? h.loading : o !== void 0 ? h.error : h.done,
    g = o ?? a;
  let f;
  t[0] !== g ? (f = g !== void 0 && g.trim().length > 0, t[0] = g, t[1] = f) : f = t[1];
  const v = f,
    b = !(s && n === "createAgentToolCall"),
    y = r ?? "agent";
  let w;
  t[2] !== y ? (w = qFi("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-15vhz18 ui-lzyvqe ui-14pnk2 ui-8vfdiz ui-87ps6o",
    children: qFi(ki, {
      "aria-hidden": !0,
      name: y,
      style: vX
    })
  }), t[2] = y, t[3] = w) : w = t[3];
  let E;
  t[4] !== i || t[5] !== w ? (E = eGf(tGf, {
    children: [w, i]
  }), t[4] = i, t[5] = w, t[6] = E) : E = t[6];
  const x = b ? c : void 0;
  let A;
  t[7] !== g || t[8] !== v ? (A = v ? qFi("div", {
    className: "ui-4b2ntj ui-hwpfco ui-1bcdmom ui-126k92a ui-j0a0fe ui-1hx0egp",
    children: g
  }) : void 0, t[7] = g, t[8] = v, t[9] = A) : A = t[9];
  let M;
  return t[10] !== p || t[11] !== v || t[12] !== s || t[13] !== l || t[14] !== u || t[15] !== E || t[16] !== x || t[17] !== A ? (M = qFi(Qee, {
    action: p,
    details: E,
    expandable: v,
    loading: s,
    onDetailsClick: x,
    onOpenChange: u,
    open: l,
    children: A
  }), t[10] = p, t[11] = v, t[12] = s, t[13] = l, t[14] = u, t[15] = E, t[16] = x, t[17] = A, t[18] = M) : M = t[18], M;
}
var oeu,
  iGf = W({
    "AgentToolCallLine.js"() {
      "use strict";

      I(), WEn(), M_e(), ip(), P_e(), oeu = {
        createAgentToolCall: {
          loading: "Creating",
          done: "Created",
          error: "Failed to create"
        },
        sendToAgentToolCall: {
          loading: "Messaging",
          done: "Messaged",
          error: "Failed to message"
        },
        stopAgentToolCall: {
          loading: "Stopping",
          done: "Stopped",
          error: "Failed to stop"
        },
        agentUpdateNotification: {
          loading: "Update from",
          done: "Update from",
          error: "Update from"
        }
      };
    }
  });
function rGf(e, t) {
  if (!t) return [];
  const n = new Map(e.map(r => [r.id, r])),
    i = [];
  for (const r of t) {
    const s = n.get(r.questionId);
    if (!s) continue;
    const o = [];
    for (const c of r.selectedOptionIds ?? []) {
      const l = s.options.find(u => u.id === c);
      l && o.push(l.label);
    }
    const a = r.freeformText?.trim();
    a && o.push(a), o.length > 0 && i.push({
      questionPrompt: s.prompt,
      selectedAnswers: o
    });
  }
  return i;
}
var sGf = W({
    "ask-question-display.js"() {
      "use strict";

      I();
    }
  }),
  aeu,
  oGf = W({
    "background-nudge-defaults.js"() {
      "use strict";

      I(), aeu = "Run in background";
    }
  });
import { jsx as xxn, jsxs as zFi, Fragment as aGf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cGf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as lGf, useState as ceu, useEffect as leu } from "./react-runtime/react/esm-index-production.js";
function uGf(e) {
  return [b1e.stack, e.withTab ? b1e.stackWithTab : null];
}
function dGf(e) {
  return [b1e.shell, e.withTab ? b1e.shellWithTab : null];
}
function hGf() {
  return b1e.tabGap;
}
function pGf() {
  return b1e.root;
}
function mGf() {
  return b1e.inner;
}
function gGf() {
  return b1e.row;
}
function fGf() {
  return b1e.text;
}
function vGf() {
  return b1e.button;
}
function _Gf(e) {
  const t = cGf(37),
    {
      show: n,
      delayMs: i,
      startedAtMs: r,
      onBackground: s,
      children: o,
      text: a,
      actionLabel: c
    } = e,
    l = i === void 0 ? 0 : i,
    u = c === void 0 ? aeu : c;
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = Date.now(), t[0] = h) : h = t[0];
  const p = lGf(h);
  let g;
  t[1] !== l ? (g = () => l <= 0, t[1] = l, t[2] = g) : g = t[2];
  const [f, v] = ceu(g),
    [b, y] = ceu(!1);
  let w, E;
  t[3] !== l || t[4] !== n || t[5] !== r ? (w = () => {
    if (!n) {
      v(!1);
      return;
    }
    if (l <= 0) {
      v(!0);
      return;
    }
    const ue = r ?? p.current,
      de = Math.max(0, ue + l - Date.now());
    if (de === 0) {
      v(!0);
      return;
    }
    v(!1);
    const pe = window.setTimeout(() => {
      v(!0);
    }, de);
    return () => window.clearTimeout(pe);
  }, E = [l, n, r], t[3] = l, t[4] = n, t[5] = r, t[6] = w, t[7] = E) : (w = t[6], E = t[7]), leu(w, E);
  let x, A;
  t[8] !== n ? (x = () => {
    n || y(!1);
  }, A = [n], t[8] = n, t[9] = x, t[10] = A) : (x = t[9], A = t[10]), leu(x, A);
  const M = n && f && !b;
  let D;
  t[11] !== M ? (D = qr({
    rootClass: "ui-background-nudge-stack",
    stylexStyles: uGf({
      withTab: M
    }),
    className: M ? "ui-background-nudge-stack--with-tab" : void 0
  }), t[11] = M, t[12] = D) : D = t[12];
  const L = D;
  let O;
  t[13] !== M ? (O = qr({
    rootClass: "ui-background-nudge-stack__shell",
    stylexStyles: dGf({
      withTab: M
    })
  }), t[13] = M, t[14] = O) : O = t[14];
  const F = O;
  let H;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (H = qr({
    rootClass: "ui-background-nudge",
    stylexStyles: pGf()
  }), t[15] = H) : H = t[15];
  const B = H;
  let G;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (G = qr({
    rootClass: "ui-background-nudge__inner",
    stylexStyles: mGf()
  }), t[16] = G) : G = t[16];
  const j = G;
  let q;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (q = qr({
    rootClass: "ui-background-nudge__row",
    stylexStyles: gGf()
  }), t[17] = q) : q = t[17];
  const z = q;
  let Y;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (Y = qr({
    rootClass: "ui-background-nudge__text",
    stylexStyles: fGf()
  }), t[18] = Y) : Y = t[18];
  const Z = Y;
  let X;
  t[19] === Symbol.for("react.memo_cache_sentinel") ? (X = qr({
    rootClass: "ui-background-nudge__button",
    stylexStyles: vGf()
  }), t[19] = X) : X = t[19];
  const K = X;
  let Q;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (Q = qr({
    rootClass: "ui-background-nudge-stack__tab-gap",
    stylexStyles: hGf()
  }), t[20] = Q) : Q = t[20];
  const te = Q;
  let ee;
  t[21] !== s ? (ee = async ue => {
    ue.stopPropagation(), y(!0);
    try {
      (await s()) === !1 && y(!1);
    } catch {
      y(!1);
    }
  }, t[21] = s, t[22] = ee) : ee = t[22];
  const ne = ee;
  let oe;
  t[23] !== o || t[24] !== F.className || t[25] !== F.style ? (oe = xxn("div", {
    className: F.className,
    style: F.style,
    children: o
  }), t[23] = o, t[24] = F.className, t[25] = F.style, t[26] = oe) : oe = t[26];
  let ce;
  t[27] !== u || t[28] !== ne || t[29] !== M || t[30] !== a ? (ce = M && zFi(aGf, {
    children: [xxn("div", {
      className: B.className,
      style: B.style,
      children: xxn("div", {
        className: j.className,
        style: j.style,
        children: zFi("div", {
          className: z.className,
          style: z.style,
          children: [a != null && a !== "" && zFi("span", {
            className: Z.className,
            style: Z.style,
            children: ["\u2570 ", a]
          }), xxn("button", {
            type: "button",
            className: K.className,
            style: K.style,
            onClick: ne,
            children: u
          })]
        })
      })
    }), xxn("div", {
      className: te.className,
      style: te.style,
      "aria-hidden": !0
    })]
  }), t[27] = u, t[28] = ne, t[29] = M, t[30] = a, t[31] = ce) : ce = t[31];
  let le;
  return t[32] !== L.className || t[33] !== L.style || t[34] !== oe || t[35] !== ce ? (le = zFi("div", {
    className: L.className,
    style: L.style,
    children: [oe, ce]
  }), t[32] = L.className, t[33] = L.style, t[34] = oe, t[35] = ce, t[36] = le) : le = t[36], le;
}