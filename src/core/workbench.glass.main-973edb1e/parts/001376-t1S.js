function t1S() {
  const t = afp.useContext(kjr);
  if (!t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>." : N1(46));
  return t;
}
var kjr,
  lfp = L({
    "PopoverPositionerContext.js"() {
      E(), Mk(), kjr = afp.createContext(void 0), process.env.NODE_ENV !== "production" && (kjr.displayName = "PopoverPositionerContext");
    }
  });
import * as cfp from "./react-runtime/react/esm-index-production.js";
import { jsxs as n1S, jsx as ufp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Gxa,
  i1S = L({
    "PopoverPositioner.js"() {
      E(), A1n(), Kv(), $0t(), lfp(), N1n(), sfp(), jhi(), l_e(), ghi(), O1n(), bLr(), whe(), Kb(), Gxa = cfp.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            anchor: o,
            positionMethod: a,
            side: l,
            align: c,
            sideOffset: u,
            alignOffset: d,
            collisionBoundary: h = "clipping-ancestors",
            collisionPadding: p,
            arrowPadding: f,
            sticky: g,
            disableAnchorTracking: _ = !1,
            collisionAvoidance: b = shi,
            ...y
          } = e,
          S = j0t(),
          k = ZyS(),
          w = PNr(),
          T = S.useState("floatingRootContext"),
          I = S.useState("mounted"),
          A = S.useState("open"),
          P = S.useState("openChangeReason"),
          M = S.useState("activeTriggerElement"),
          N = S.useState("modal"),
          O = S.useState("openMethod"),
          U = S.useState("positionerElement"),
          j = S.useState("instantType"),
          $ = S.useState("transitionStatus"),
          H = S.useState("adaptiveOrigin"),
          W = cfp.useRef(null),
          z = mhi(U),
          K = D1n({
            anchor: o,
            floatingRootContext: T,
            positionMethod: a,
            mounted: I,
            side: l,
            sideOffset: u,
            align: c,
            alignOffset: d,
            arrowPadding: f,
            collisionBoundary: h,
            collisionPadding: p,
            sticky: g,
            disableAnchorTracking: _,
            keepMounted: k,
            nodeId: w,
            collisionAvoidance: b,
            adaptiveOrigin: H
          }),
          G = T.useState("domReferenceElement");
        Ru(() => {
          const te = G,
            ie = W.current;
          if (te && (W.current = te), ie && te && te !== ie) {
            S.set("instantType", void 0);
            const re = new AbortController();
            return z(() => {
              S.set("instantType", "trigger-change");
            }, re.signal), () => {
              re.abort();
            };
          }
        }, [G, z, S]);
        const Y = N === !0 && P !== C4;
        _Lr(A && Y, O === "touch", U, M);
        const Q = S.useStateSetter("positionerElement"),
          X = {
            open: A,
            side: K.side,
            align: K.align,
            anchorHidden: K.anchorHidden,
            instant: j
          },
          ee = L1n(e, X, {
            styles: K.positionerStyles,
            transitionStatus: $,
            props: y,
            refs: [n, Q],
            hidden: !I,
            inert: !A
          });
        return n1S(kjr.Provider, {
          value: K,
          children: [I && Y && ufp(njt, {
            inert: x1n(!A),
            cutout: M
          }), ufp(sla, {
            id: w,
            children: ee
          })]
        });
      }), process.env.NODE_ENV !== "production" && (Gxa.displayName = "PopoverPositioner");
    }
  });
import * as wjr from "./react-runtime/react/esm-index-production.js";
function r1S() {
  const [t, e] = wjr.useState(0),
    n = Uc(() => (e(r => r + 1), () => {
      e(r => Math.max(0, r - 1));
    }));
  return {
    context: wjr.useMemo(() => ({
      register: n
    }), [n]),
    hasClosePart: t > 0
  };
}
function s1S() {
  const t = wjr.useContext(Cjr);
  Ru(() => t?.register(), [t]);
}
var Cjr,
  dfp = L({
    "closePart.js"() {
      E(), Kv(), L1(), Cjr = wjr.createContext(void 0), process.env.NODE_ENV !== "production" && (Cjr.displayName = "ClosePartContext");
    }
  });
import * as o1S from "./react-runtime/react/esm-index-production.js";
import { jsx as hfp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var qxa,
  a1S = L({
    "PopoverPopup.js"() {
      E(), tC(), $0t(), lfp(), OW(), FZ(), Nm(), ajt(), cca(), rjt(), dfp(), JNr(), Xj(), lhi(), Kb(), qxa = o1S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            initialFocus: o,
            finalFocus: a,
            ...l
          } = e,
          c = j0t(),
          u = t1S(),
          d = aca(!0) != null,
          {
            context: h,
            hasClosePart: p
          } = r1S(),
          f = c.useState("open"),
          g = c.useState("openMethod"),
          _ = c.useState("instantType"),
          b = c.useState("transitionStatus"),
          y = c.useState("popupProps"),
          S = c.useState("titleElementId"),
          k = c.useState("descriptionElementId"),
          w = c.useState("modal"),
          T = c.useState("mounted"),
          I = c.useState("openChangeReason"),
          A = c.useState("activeTriggerElement"),
          P = c.useState("floatingRootContext"),
          M = P.useState("floatingId"),
          N = c.useState("disabled"),
          O = c.useState("openOnHover"),
          U = c.useState("closeDelay");
        OZ({
          open: f,
          ref: c.context.popupRef,
          onComplete() {
            f && c.context.onOpenChangeComplete?.(!0);
          }
        }), ZNr(P, {
          enabled: O && !N,
          closeDelay: U
        });
        const j = o === void 0 ? bTh(c.context.popupRef) : o,
          $ = w !== !1 && p;
        c.useSyncedValue("focusManagerModal", $);
        const H = c.useStateSetter("popupElement"),
          W = {
            open: f,
            side: u.side,
            align: u.align,
            instant: _,
            transitionStatus: b
          },
          z = Dm("div", e, {
            state: W,
            ref: [n, c.context.popupRef, H],
            props: [y, {
              id: M,
              role: "dialog",
              ...YSt,
              "aria-labelledby": S,
              "aria-describedby": k,
              onKeyDown(K) {
                d && QSt.has(K.key) && K.stopPropagation();
              }
            }, ijt(b), l],
            stateAttributesMapping: jUt
          });
        return hfp(ahi, {
          context: P,
          openInteractionType: g,
          modal: $,
          disabled: !T || I === C4,
          initialFocus: j,
          returnFocus: a,
          restoreFocus: "popup",
          previousFocusableElement: MC(A) ? A : void 0,
          nextFocusableElement: c.context.triggerFocusTargetRef,
          beforeContentFocusGuardRef: c.context.beforeContentFocusGuardRef,
          children: hfp(Cjr.Provider, {
            value: h,
            children: z
          })
        });
      }), process.env.NODE_ENV !== "production" && (qxa.displayName = "PopoverPopup");
    }
  });
import * as l1S from "./react-runtime/react/esm-index-production.js";
var zxa,
  c1S = L({
    "PopoverTitle.js"() {
      E(), $0t(), Nm(), b2(), zxa = l1S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = j0t(),
          l = pR(o.id);
        return a.useSyncedValueWithCleanup("titleElementId", l), Dm("h2", e, {
          ref: n,
          props: [{
            id: l
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (zxa.displayName = "PopoverTitle");
    }
  });
import * as u1S from "./react-runtime/react/esm-index-production.js";
var Vxa,
  d1S = L({
    "PopoverDescription.js"() {
      E(), $0t(), b2(), Nm(), Vxa = u1S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = j0t(),
          l = pR(o.id);
        return a.useSyncedValueWithCleanup("descriptionElementId", l), Dm("p", e, {
          ref: n,
          props: [{
            id: l
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (Vxa.displayName = "PopoverDescription");
    }
  });
import * as h1S from "./react-runtime/react/esm-index-production.js";
var Kxa,
  p1S = L({
    "PopoverClose.js"() {
      E(), $0t(), Nm(), WS(), dfp(), Lz(), Kb(), Kxa = h1S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            ...l
          } = e,
          {
            buttonRef: c,
            getButtonProps: u
          } = Nz({
            disabled: o,
            focusableWhenDisabled: !1,
            native: a
          }),
          d = j0t();
        return s1S(), Dm("button", e, {
          ref: [n, c],
          props: [{
            onClick(p) {
              d.setOpen(!1, fp(thi, p.nativeEvent));
            }
          }, l, u]
        });
      }), process.env.NODE_ENV !== "production" && (Kxa.displayName = "PopoverClose");
    }
  });
import { jsx as mGe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as VHt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as m1S, useContext as f1S } from "./react-runtime/react/esm-index-production.js";
function g1S(t) {
  const e = VHt(16);
  let n, i, r, s;
  e[0] !== t ? ({
    open: i,
    defaultOpen: s,
    onOpenChange: n,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? !1 : s,
    [a, l] = UW(i, o, void 0, "Popover.Root");
  let c;
  e[5] !== n || e[6] !== l ? (c = (p, f) => {
    n?.(p, f), f.isCanceled || l(p);
  }, e[5] = n, e[6] = l, e[7] = c) : c = e[7];
  const u = c;
  let d;
  e[8] !== o || e[9] !== u || e[10] !== i || e[11] !== r ? (d = mGe(qyS, {
    modal: !1,
    ...r,
    defaultOpen: o,
    onOpenChange: u,
    open: i
  }), e[8] = o, e[9] = u, e[10] = i, e[11] = r, e[12] = d) : d = e[12];
  let h;
  return e[13] !== a || e[14] !== d ? (h = mGe(Yxa.Provider, {
    value: a,
    children: d
  }), e[13] = a, e[14] = d, e[15] = h) : h = e[15], h;
}
function v1S(t) {
  const e = VHt(2);
  let n;
  return e[0] !== t ? (n = mGe(Hxa, {
    "data-component": "popover-trigger",
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function _1S(t) {
  const e = VHt(14),
    {
      anchor: n,
      children: i,
      placement: r,
      offset: s,
      surfaceStyle: o,
      positionerStyle: a,
      surfaceName: l,
      finalFocus: c,
      initialFocus: u,
      "aria-label": d
    } = t,
    h = r === void 0 ? "bottom" : r,
    p = s === void 0 ? 8 : s,
    g = eL() ?? void 0;
  let _;
  e[0] !== n || e[1] !== d || e[2] !== i || e[3] !== c || e[4] !== u || e[5] !== p || e[6] !== h || e[7] !== a || e[8] !== l || e[9] !== o ? (_ = mGe(b1S, {
    anchor: n,
    ariaLabel: d,
    finalFocus: c,
    initialFocus: u,
    offset: p,
    placement: h,
    positionerStyle: a,
    surfaceName: l,
    surfaceStyle: o,
    children: i
  }), e[0] = n, e[1] = d, e[2] = i, e[3] = c, e[4] = u, e[5] = p, e[6] = h, e[7] = a, e[8] = l, e[9] = o, e[10] = _) : _ = e[10];
  let b;
  return e[11] !== g || e[12] !== _ ? (b = mGe(Wxa, {
    container: g,
    children: _
  }), e[11] = g, e[12] = _, e[13] = b) : b = e[13], b;
}
function b1S(t) {
  const e = VHt(64),
    {
      anchor: n,
      children: i,
      placement: r,
      offset: s,
      surfaceStyle: o,
      positionerStyle: a,
      surfaceName: l,
      ariaLabel: c,
      finalFocus: u,
      initialFocus: d
    } = t,
    h = f1S(Yxa),
    p = fWe(r, s, !1),
    {
      zIndex: f,
      portalLayerStyles: g
    } = Zj("popover", !0);
  let _;
  e[0] !== a ? (_ = Hit(ZSt, JSt, a), e[0] = a, e[1] = _) : _ = e[1];
  const b = _;
  let y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z;
  if (e[2] !== n || e[3] !== c || e[4] !== g || e[5] !== f || e[6] !== p.align || e[7] !== p.alignOffset || e[8] !== p.collisionAvoidance || e[9] !== p.positionMethod || e[10] !== p.side || e[11] !== p.sideOffset || e[12] !== b.className || e[13] !== b.style || e[14] !== l || e[15] !== o) {
    k = yn(ujt, Xhi, pWe, Rca, o), S = Gxa, U = p.align, j = p.alignOffset, $ = n, H = b.className, W = p.collisionAvoidance, z = 8, w = "popover-positioner", T = l, I = p.positionMethod, A = p.side, P = p.sideOffset;
    let Q;
    e[33] !== f ? (Q = f !== null ? {
      zIndex: f
    } : {}, e[33] = f, e[34] = Q) : Q = e[34], e[35] !== g || e[36] !== b.style || e[37] !== Q ? (M = {
      ...b.style,
      ...g,
      ...Q
    }, e[35] = g, e[36] = b.style, e[37] = Q, e[38] = M) : M = e[38], y = qxa, N = c, O = pi("ui-popover", k.className), e[2] = n, e[3] = c, e[4] = g, e[5] = f, e[6] = p.align, e[7] = p.alignOffset, e[8] = p.collisionAvoidance, e[9] = p.positionMethod, e[10] = p.side, e[11] = p.sideOffset, e[12] = b.className, e[13] = b.style, e[14] = l, e[15] = o, e[16] = y, e[17] = S, e[18] = k, e[19] = w, e[20] = T, e[21] = I, e[22] = A, e[23] = P, e[24] = M, e[25] = N, e[26] = O, e[27] = U, e[28] = j, e[29] = $, e[30] = H, e[31] = W, e[32] = z;
  } else y = e[16], S = e[17], k = e[18], w = e[19], T = e[20], I = e[21], A = e[22], P = e[23], M = e[24], N = e[25], O = e[26], U = e[27], j = e[28], $ = e[29], H = e[30], W = e[31], z = e[32];
  const K = h ? "Escape" : void 0;
  let G;
  e[39] !== y || e[40] !== i || e[41] !== u || e[42] !== d || e[43] !== k.style || e[44] !== l || e[45] !== K || e[46] !== N || e[47] !== O ? (G = mGe(y, {
    "aria-label": N,
    className: O,
    "data-block-global-shortcuts": K,
    "data-component": "popover-popup",
    "data-surface-name": l,
    finalFocus: u,
    initialFocus: d,
    style: k.style,
    children: i
  }), e[39] = y, e[40] = i, e[41] = u, e[42] = d, e[43] = k.style, e[44] = l, e[45] = K, e[46] = N, e[47] = O, e[48] = G) : G = e[48];
  let Y;
  return e[49] !== S || e[50] !== w || e[51] !== T || e[52] !== I || e[53] !== A || e[54] !== P || e[55] !== M || e[56] !== G || e[57] !== U || e[58] !== j || e[59] !== $ || e[60] !== H || e[61] !== W || e[62] !== z ? (Y = mGe(S, {
    align: U,
    alignOffset: j,
    anchor: $,
    className: H,
    collisionAvoidance: W,
    collisionPadding: z,
    "data-component": w,
    "data-surface-name": T,
    positionMethod: I,
    side: A,
    sideOffset: P,
    style: M,
    children: G
  }), e[49] = S, e[50] = w, e[51] = T, e[52] = I, e[53] = A, e[54] = P, e[55] = M, e[56] = G, e[57] = U, e[58] = j, e[59] = $, e[60] = H, e[61] = W, e[62] = z, e[63] = Y) : Y = e[63], Y;
}
function y1S(t) {
  const e = VHt(3);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    className: "ui-dj266r ui-14z9mp ui-fynt6u ui-1lziwak ui-1qlqyl8 ui-k50ysn"
  }, e[0] = n) : n = e[0];
  const i = n;
  let r;
  return e[1] !== t ? (r = mGe(zxa, {
    className: i.className,
    "data-component": "popover-title",
    style: i.style,
    ...t
  }), e[1] = t, e[2] = r) : r = e[2], r;
}
function S1S(t) {
  const e = VHt(3);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    className: "ui-dj266r ui-14z9mp ui-at24cr ui-1lziwak ui-1wm8ruf ui-19aaqeu"
  }, e[0] = n) : n = e[0];
  const i = n;
  let r;
  return e[1] !== t ? (r = mGe(Vxa, {
    className: i.className,
    "data-component": "popover-description",
    style: i.style,
    ...t
  }), e[1] = t, e[2] = r) : r = e[2], r;
}
function k1S(t) {
  const e = VHt(2);
  let n;
  return e[0] !== t ? (n = mGe(Kxa, {
    "data-component": "popover-close",
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
var Yxa,
  fR,
  X0n = L({
    "Popover.js"() {
      "use strict";

      E(), Za(), mWe(), d_e(), h_e(), rv(), Ihe(), xhe(), KyS(), QyS(), gB(), e1S(), joe(), i1S(), a1S(), c1S(), d1S(), p1S(), Yxa = m1S(!1), (function (t) {
        t.Root = g1S, t.Trigger = v1S, t.Popup = _1S, t.Title = y1S, t.Description = S1S, t.Close = k1S;
      })(fR || (fR = {}));
    }
  });
import { jsx as eN, jsxs as Xxa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as H0t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Qxa, useDeferredValue as w1S, useRef as Zxa, useEffect as pfp, forwardRef as C1S } from "./react-runtime/react/esm-index-production.js";
function Jxa(t) {
  return bfp.includes(t);
}
function mfp(t) {
  return yfp.includes(t);
}
function fGe(t) {
  if (typeof t != "object" || t === null) return;
  const e = "icon" in t ? t.icon : void 0,
    n = "colorId" in t ? t.colorId : void 0;
  if (!(typeof e != "string" || typeof n != "string")) return Jxa(e) && mfp(n) ? {
    icon: e,
    colorId: n
  } : void 0;
}
function Tjr(t) {
  const {
    icon: e,
    colorId: n
  } = t;
  if (e === void 0 && n === void 0) return;
  const i = typeof e == "string" && Jxa(e) ? e : Sfp,
    r = typeof n == "string" && mfp(n) ? n : kfp;
  return {
    icon: i,
    colorId: r
  };
}
function Ejr(t) {
  return lit[t];
}
function ffp(t) {
  return !t.toLowerCase().includes("legacy") && !t.includes("filled");
}
function T1S(t) {
  if (iAa === void 0) {
    const e = new Map();
    for (const n of UHe) {
      if (!ffp(n)) continue;
      const i = Ejr(n),
        r = e.get(i);
      r === void 0 ? e.set(i, [n.toLowerCase()]) : r.push(n.toLowerCase());
    }
    iAa = new Map(Array.from(e, ([n, i]) => [n, i.join(" ")]));
  }
  return iAa.get(Ejr(t)) ?? t.toLowerCase();
}
function E1S({
  candidate: t,
  incumbent: e
}) {
  const n = Q0n.includes(t) ? 0 : 1,
    i = Q0n.includes(e) ? 0 : 1;
  return n !== i ? n - i : t.length !== e.length ? t.length - e.length : t.localeCompare(e);
}
function eAa(t) {
  const e = new Map();
  for (const n of t) {
    const i = Ejr(n),
      r = e.get(i);
    (r === void 0 || E1S({
      candidate: n,
      incumbent: r
    }) < 0) && e.set(i, n);
  }
  return t.filter(n => e.get(Ejr(n)) === n);
}
function tAa(t = Ajr) {
  return {
    icon: t[Math.floor(Math.random() * t.length)],
    colorId: gfp()
  };
}
function gfp() {
  const t = x_i;
  return t[Math.floor(Math.random() * t.length)];
}
function I1S(t, e) {
  const n = T1S(t);
  return e.every(i => n.includes(i));
}
function x1S(t) {
  return t !== null && "closest" in t && typeof t.closest == "function";
}
function Lne(t) {
  const e = H0t(6),
    {
      value: n,
      size: i,
      "aria-label": r,
      placeholder: s,
      muted: o
    } = t,
    a = i === void 0 ? "base" : i,
    l = s === void 0 ? !1 : s,
    c = o === void 0 ? !1 : o,
    u = l ? void 0 : n.colorId === "default" ? "secondary" : n.colorId,
    d = l || !c ? null : Ifp[n.colorId];
  let h;
  return e[0] !== r || e[1] !== a || e[2] !== u || e[3] !== d || e[4] !== n.icon ? (h = eN("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-xymvpz",
    children: eN($t, {
      name: n.icon,
      size: a,
      color: u,
      rootStyle: d,
      "aria-label": r
    })
  }), e[0] = r, e[1] = a, e[2] = u, e[3] = d, e[4] = n.icon, e[5] = h) : h = e[5], h;
}
function vfp(t) {
  const e = H0t(58),
    {
      value: n,
      onChange: i,
      onClear: r,
      onDone: s,
      icons: o
    } = t,
    a = o === void 0 ? Ajr : o,
    [l, c] = Qxa(""),
    [u, d] = Qxa(n?.colorId ?? "default"),
    h = w1S(l),
    p = Zxa(null),
    f = Zxa(h),
    g = Zxa(null),
    _ = n?.colorId ?? u;
  let b, y;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    g.current?.focus();
  }, y = [], e[0] = b, e[1] = y) : (b = e[0], y = e[1]), pfp(b, y);
  let S;
  e[2] !== h ? (S = h.trim().toLowerCase().split(/[\s/_]+/).filter(Boolean), e[2] = h, e[3] = S) : S = e[3];
  const k = S;
  let w;
  e[4] !== a || e[5] !== r || e[6] !== n?.icon ? (w = () => {
    const ce = eAa(a).filter(pe => r === void 0 || pe !== vjr),
      ae = n?.icon,
      de = ae !== void 0 && ce.some(pe => Nxa(pe, ae));
    return ae !== void 0 && !de && (r === void 0 || ae !== vjr) ? [ae, ...ce] : ce;
  }, e[4] = a, e[5] = r, e[6] = n?.icon, e[7] = w) : w = e[7], n?.icon;
  let T;
  e[8] !== w ? (T = w(), e[8] = w, e[9] = T) : T = e[9];
  const I = T;
  let A;
  e[10] !== I || e[11] !== k ? (A = k.length === 0 ? I : I.filter(ce => I1S(ce, k)), e[10] = I, e[11] = k, e[12] = A) : A = e[12];
  const P = A;
  let M;
  e[13] !== P || e[14] !== r ? (M = r === void 0 ? P : [gjr, ...P], e[13] = P, e[14] = r, e[15] = M) : M = e[15];
  const N = M;
  let O;
  e[16] !== N.length ? (O = ByS(N.length, Cfp), e[16] = N.length, e[17] = O) : O = e[17];
  const U = O;
  let j, $;
  e[18] !== h || e[19] !== N.length ? (j = () => {
    if (f.current === h || (f.current = h, N.length === 0)) return;
    const ce = p.current;
    ce?.scrollToRow({
      index: 0,
      align: "start",
      behavior: "instant"
    });
    const ae = ce?.element;
    ae != null && (ae.scrollTop = 0);
  }, $ = [N.length, h], e[18] = h, e[19] = N.length, e[20] = j, e[21] = $) : (j = e[20], $ = e[21]), pfp(j, $);
  let H;
  e[22] !== _ || e[23] !== i || e[24] !== r || e[25] !== s || e[26] !== n ? (H = ce => {
    if (!x1S(ce)) return;
    const ae = ce.closest("[data-icon-color-picker-option]");
    if (ae === null) return;
    const de = ae.dataset.iconColorPickerOption;
    if (de === gjr) {
      n !== void 0 && r !== void 0 && r(), s?.();
      return;
    }
    de === void 0 || !Jxa(de) || (i({
      icon: de,
      colorId: _
    }), s?.());
  }, e[22] = _, e[23] = i, e[24] = r, e[25] = s, e[26] = n, e[27] = H) : H = e[27];
  const W = H;
  let z;
  e[28] !== W ? (z = ce => {
    W(ce.target);
  }, e[28] = W, e[29] = z) : z = e[29];
  const K = z;
  let G;
  e[30] !== W ? (G = ce => {
    ce.key !== "Enter" && ce.key !== " " || (ce.preventDefault(), W(ce.target));
  }, e[30] = W, e[31] = G) : G = e[31];
  const Y = G;
  let Q;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (Q = ce => c(ce.target.value), e[32] = Q) : Q = e[32];
  let X;
  e[33] !== l ? (X = eN("div", {
    className: "ui-1qhh985 ui-1sy0etr ui-uve7l6 ui-1yxiud8 ui-1rgtt3y ui-yab65l ui-umbfn",
    children: eN("input", {
      ref: g,
      className: "ui-9f619 ui-1lliihq ui-h8yej3 ui-euugli ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-1wd3ewq ui-1acoasx ui-11wthnw ui-1sqdly8 ui-12oo3zp ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-493x5y ui-g31tg3 ui-b6dno7 ui-43mhey ui-ompknl",
      type: "text",
      "aria-label": "Search icons",
      placeholder: "Search icons...",
      value: l,
      onChange: Q,
      onKeyDown: A1S
    })
  }), e[33] = l, e[34] = X) : X = e[34];
  let ee;
  e[35] !== _ || e[36] !== i || e[37] !== n ? (ee = Tfp.map(ce => {
    const ae = ce.id === _;
    return eN(Cs, {
      content: ce.label,
      children: Xxa("button", {
        type: "button",
        ...yn(Ymp.cell, rAa[ce.id], ae ? sAa[ce.id] : null),
        "aria-label": ce.label,
        "aria-pressed": ae,
        "data-selected": ae || void 0,
        onClick: () => {
          d(ce.id), n !== void 0 && i({
            icon: n.icon,
            colorId: ce.id
          });
        },
        children: [eN("span", {
          ...yn(nst.swatch, Efp[ce.id])
        }), ae ? eN("span", {
          className: "ui-47corl ui-10l6tqk ui-10a8y8t ui-78zum5 ui-6s0dn4 ui-l56j7k ui-70xvah",
          children: eN($t, {
            name: "check",
            size: "xs"
          })
        }) : null]
      })
    }, ce.id);
  }), e[35] = _, e[36] = i, e[37] = n, e[38] = ee) : ee = e[38];
  let te;
  e[39] !== ee ? (te = eN("fieldset", {
    className: "ui-rvj5dj ui-1is1m60 ui-6s0dn4 ui-5cdhqx ui-euugli ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l",
    "aria-label": "Icon color",
    children: eN(bne, {
      children: ee
    })
  }), e[39] = ee, e[40] = te) : te = e[40];
  let ie;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (ie = eN("div", {
    className: "ui-jm9jq1 ui-2lah0s ui-8nignz ui-v5sl7z ui-1qmjd7y",
    "aria-hidden": !0
  }), e[41] = ie) : ie = e[41];
  let re;
  e[42] !== _ ? (re = yn(nst.iconScroll, A_i[_]), e[42] = _, e[43] = re) : re = e[43];
  let se;
  e[44] !== N || e[45] !== K || e[46] !== Y || e[47] !== U || e[48] !== n?.icon ? (se = N.length > 0 ? eN("div", {
    role: "listbox",
    "aria-label": "Icons",
    onClick: K,
    onKeyDown: Y,
    style: {
      height: U
    },
    children: eN(Xmp, {
      height: U,
      icons: N,
      listRef: p,
      selectedIcon: n?.icon
    })
  }) : eN("div", {
    className: "ui-78zum5 ui-1lfmsv0 ui-6s0dn4 ui-l56j7k ui-4b2ntj",
    children: eN(Jt, {
      size: "sm",
      color: "tertiary",
      children: "No icons found"
    })
  }), e[44] = N, e[45] = K, e[46] = Y, e[47] = U, e[48] = n?.icon, e[49] = se) : se = e[49];
  let oe;
  e[50] !== _ || e[51] !== re || e[52] !== se ? (oe = eN("div", {
    "data-icon-color-picker-tint": _,
    ...re,
    children: se
  }), e[50] = _, e[51] = re, e[52] = se, e[53] = oe) : oe = e[53];
  let le;
  return e[54] !== X || e[55] !== te || e[56] !== oe ? (le = Xxa("div", {
    className: "ui-78zum5 ui-h8yej3 ui-dt5ytf ui-6ikm8r ui-10wlt62",
    children: [X, te, ie, oe]
  }), e[54] = X, e[55] = te, e[56] = oe, e[57] = le) : le = e[57], le;
}
function A1S(t) {
  t.key !== "Escape" && t.key !== "Tab" && t.stopPropagation();
}
function Ijr(t) {
  const e = H0t(2);
  let n;
  return e[0] !== t ? (n = eN("div", {
    className: "ui-78zum5 ui-dt5ytf ui-6ikm8r ui-10wlt62 ui-165vjil",
    children: eN(vfp, {
      ...t
    })
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function _fp(t) {
  const e = H0t(2);
  let n;
  return e[0] !== t ? (n = eN("div", {
    className: "ui-78zum5 ui-dt5ytf ui-6ikm8r ui-10wlt62 ui-165vjil",
    children: eN(vfp, {
      ...t
    })
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function R1S(t) {
  const e = H0t(6),
    {
      value: n,
      triggerSize: i,
      triggerVariant: r,
      placeholder: s,
      "aria-label": o
    } = t,
    a = o === void 0 ? "Edit icon color" : o;
  let l;
  return e[0] !== a || e[1] !== s || e[2] !== i || e[3] !== r || e[4] !== n ? (l = eN(oAa, {
    value: n,
    triggerSize: i,
    triggerVariant: r,
    placeholder: s,
    "aria-label": a,
    disabled: !0
  }), e[0] = a, e[1] = s, e[2] = i, e[3] = r, e[4] = n, e[5] = l) : l = e[5], l;
}
function P1S(t) {
  const e = H0t(25),
    {
      value: n,
      onChange: i,
      onDone: r,
      icons: s,
      "aria-label": o,
      popoverLabel: a,
      finalFocus: l,
      placement: c,
      offset: u,
      triggerSize: d,
      triggerVariant: h,
      placeholder: p
    } = t,
    f = o === void 0 ? "Edit icon color" : o,
    g = a === void 0 ? "Icon color picker" : a,
    _ = c === void 0 ? "bottom-start" : c,
    b = u === void 0 ? 4 : u,
    y = d === void 0 ? "default" : d,
    S = h === void 0 ? "default" : h,
    k = p === void 0 ? !1 : p,
    [w, T] = Qxa(!1);
  let I;
  e[0] !== f || e[1] !== k || e[2] !== y || e[3] !== S || e[4] !== n ? (I = eN(fR.Trigger, {
    render: eN(oAa, {
      value: n,
      triggerSize: y,
      triggerVariant: S,
      placeholder: k,
      "aria-label": f
    })
  }), e[0] = f, e[1] = k, e[2] = y, e[3] = S, e[4] = n, e[5] = I) : I = e[5];
  let A, P;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (P = [nst.popover, Wit.border], A = {
    [nAa]: !0
  }, e[6] = A, e[7] = P) : (A = e[6], P = e[7]);
  let M;
  e[8] !== r ? (M = () => {
    r?.(), T(!1);
  }, e[8] = r, e[9] = M) : M = e[9];
  let N;
  e[10] !== s || e[11] !== i || e[12] !== M || e[13] !== n ? (N = eN("div", {
    ...A,
    children: eN(Ijr, {
      value: n,
      icons: s,
      onChange: i,
      onDone: M
    })
  }), e[10] = s, e[11] = i, e[12] = M, e[13] = n, e[14] = N) : N = e[14];
  let O;
  e[15] !== l || e[16] !== b || e[17] !== _ || e[18] !== g || e[19] !== N ? (O = eN(fR.Popup, {
    "aria-label": g,
    finalFocus: l,
    offset: b,
    placement: _,
    surfaceStyle: P,
    children: N
  }), e[15] = l, e[16] = b, e[17] = _, e[18] = g, e[19] = N, e[20] = O) : O = e[20];
  let U;
  return e[21] !== w || e[22] !== O || e[23] !== I ? (U = Xxa(fR.Root, {
    onOpenChange: T,
    open: w,
    children: [I, O]
  }), e[21] = w, e[22] = O, e[23] = I, e[24] = U) : U = e[24], U;
}
function xjr(t) {
  const e = H0t(11);
  let n, i;
  if (e[0] !== t ? ({
    disabled: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]), i === void 0 ? !1 : i) {
    const o = n["aria-label"];
    let a;
    return e[3] !== n.placeholder || e[4] !== n.triggerSize || e[5] !== n.triggerVariant || e[6] !== n.value || e[7] !== o ? (a = eN(R1S, {
      value: n.value,
      triggerSize: n.triggerSize,
      triggerVariant: n.triggerVariant,
      placeholder: n.placeholder,
      "aria-label": o
    }), e[3] = n.placeholder, e[4] = n.triggerSize, e[5] = n.triggerVariant, e[6] = n.value, e[7] = o, e[8] = a) : a = e[8], a;
  }
  let s;
  return e[9] !== n ? (s = eN(P1S, {
    ...n
  }), e[9] = n, e[10] = s) : s = e[10], s;
}