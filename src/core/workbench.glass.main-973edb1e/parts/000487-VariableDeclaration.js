var fOr,
  lRh = L({
    "PreviewCardTrigger.js"() {
      E(), Mk(), t5e(), Mpi(), OW(), Nm(), b2(), zAh(), Ehi(), Xj(), Rhi(), Dhi(), Cla(), bla(), fOr = Zdi(function (e, n) {
        const {
            render: i,
            className: r,
            delay: s,
            closeDelay: o,
            id: a,
            payload: l,
            handle: c,
            style: u,
            ...d
          } = e,
          h = Ppi(!0),
          f = Thi(c) ?? h;
        if (!f) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle." : N1(89));
        const g = pR(a),
          _ = f.useState("isTriggerActive", g),
          b = f.useState("isOpenedByTrigger", g),
          y = f.useState("floatingRootContext"),
          S = f.context.inlineRectCoordsRef,
          k = PA1.useRef(null),
          w = s ?? qAh,
          T = o ?? Tda,
          {
            registerTrigger: I,
            isMountedByThisTrigger: A
          } = _hi(g, k, f, {
            payload: l,
            closeDelay: T
          }),
          P = Ahi(y, {
            mouseOnly: !0,
            move: !1,
            handleClose: Mhi(),
            delay: () => ({
              open: w,
              close: T
            }),
            triggerElementRef: k,
            isActiveTrigger: _,
            isClosing: () => f.select("transitionStatus") === "ending"
          }),
          M = wla(y, {
            delay: w
          }),
          N = {
            open: b
          },
          O = f.useState("triggerProps", A),
          U = KT1(S, b);
        return Dm("a", e, {
          state: N,
          ref: [n, I, k],
          props: [P, M.reference, O, U, {
            id: g
          }, d],
          stateAttributesMapping: c1n
        });
      }), process.env.NODE_ENV !== "production" && (fOr.displayName = "PreviewCardTrigger");
    }
  });
import * as cRh from "./react-runtime/react/esm-index-production.js";
function MA1() {
  const t = cRh.useContext(gOr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>." : N1(49));
  return t;
}
var gOr,
  uRh = L({
    "PreviewCardPositionerContext.js"() {
      E(), Mk(), gOr = cRh.createContext(void 0), process.env.NODE_ENV !== "production" && (gOr.displayName = "PreviewCardPositionerContext");
    }
  });
import * as DA1 from "./react-runtime/react/esm-index-production.js";
import { jsx as dRh } from "./react-runtime/react/esm-jsx-runtime-production.js";
var vOr,
  hRh = L({
    "PreviewCardPositioner.js"() {
      E(), Kv(), Mpi(), uRh(), N1n(), iRh(), l_e(), O1n(), whe(), bla(), vOr = DA1.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            anchor: s,
            positionMethod: o = "absolute",
            side: a = "bottom",
            align: l = "center",
            sideOffset: c = 0,
            alignOffset: u = 0,
            collisionBoundary: d = "clipping-ancestors",
            collisionPadding: h = 5,
            arrowPadding: p = 5,
            sticky: f = !1,
            disableAnchorTracking: g = !1,
            collisionAvoidance: _ = shi,
            style: b,
            ...y
          } = e,
          S = Ppi(),
          k = IA1(),
          w = PNr(),
          T = S.useState("open"),
          I = S.useState("mounted"),
          A = S.useState("floatingRootContext"),
          P = S.useState("instantType"),
          M = S.useState("transitionStatus"),
          N = S.useState("adaptiveOrigin"),
          O = S.context.inlineRectCoordsRef,
          U = D1n({
            anchor: s,
            floatingRootContext: A,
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
            disableAnchorTracking: g,
            keepMounted: k,
            nodeId: w,
            collisionAvoidance: _,
            adaptiveOrigin: N,
            inline: YT1(O)
          }),
          j = U.update;
        Ru(() => {
          T && I && j();
        }, [T, I, j]);
        const $ = {
            open: T,
            side: U.side,
            align: U.align,
            anchorHidden: U.anchorHidden,
            instant: P
          },
          H = L1n(e, $, {
            styles: U.positionerStyles,
            transitionStatus: M,
            props: y,
            refs: [n, S.useStateSetter("positionerElement")],
            hidden: !I,
            inert: !T
          });
        return dRh(gOr.Provider, {
          value: U,
          children: dRh(sla, {
            id: w,
            children: H
          })
        });
      }), process.env.NODE_ENV !== "production" && (vOr.displayName = "PreviewCardPositioner");
    }
  });
import * as NA1 from "./react-runtime/react/esm-index-production.js";
var _Or,
  pRh = L({
    "PreviewCardPopup.js"() {
      E(), Mpi(), uRh(), OW(), FZ(), Nm(), rjt(), JNr(), Xj(), _Or = NA1.forwardRef(function (e, n) {
        const {
            className: i,
            render: r,
            style: s,
            ...o
          } = e,
          a = Ppi(),
          {
            side: l,
            align: c
          } = MA1(),
          u = a.useState("open"),
          d = a.useState("instantType"),
          h = a.useState("transitionStatus"),
          p = a.useState("popupProps"),
          f = a.useState("floatingRootContext"),
          g = a.useState("closeDelay");
        return OZ({
          open: u,
          ref: a.context.popupRef,
          onComplete() {
            u && a.context.onOpenChangeComplete?.(!0);
          }
        }), ZNr(f, {
          closeDelay: g
        }), Dm("div", e, {
          state: {
            open: u,
            side: l,
            align: c,
            instant: d,
            transitionStatus: h
          },
          ref: [n, a.context.popupRef, a.useStateSetter("popupElement")],
          props: [YSt, p, ijt(h), o],
          stateAttributesMapping: jUt
        });
      }), process.env.NODE_ENV !== "production" && (_Or.displayName = "PreviewCardPopup");
    }
  });
function mRh(t) {
  const e = Roe(t);
  let n = parseFloat(e.width) || 0,
    i = parseFloat(e.height) || 0;
  const r = MC(t),
    s = r ? t.offsetWidth : n,
    o = r ? t.offsetHeight : i;
  return ($Ut(n) !== s || $Ut(i) !== o) && (n = s, i = o), {
    width: n,
    height: i
  };
}
var LA1 = L({
  "getCssDimensions.js"() {
    E(), WSt(), tC();
  }
});
function OA1() {
  return new fRh();
}
var fRh,
  FA1 = L({
    "PreviewCardHandle.js"() {
      E(), JAh(), GNr(), fRh = class extends phi {
        constructor() {
          super(wA1(), "PreviewCard");
        }
        open(t) {
          this.openByTrigger(t);
        }
        close() {
          this.closePopup();
        }
        get isOpen() {
          return this.attachedStore?.select("open") ?? !1;
        }
      };
    }
  });
import { c as BA1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as UA1, useLayoutEffect as jA1 } from "./react-runtime/react/esm-index-production.js";
function jo(t) {
  const e = BA1(3),
    n = UA1(t);
  let i, r;
  return e[0] !== t ? (i = () => {
    n.current = t;
  }, r = [t], e[0] = t, e[1] = i, e[2] = r) : (i = e[1], r = e[2]), jA1(i, r), n;
}
var Goe = L({
  "use-latest-ref.js"() {
    "use strict";

    E();
  }
});
import { c as $A1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ida(t, e) {
  const n = $A1(3),
    i = jo(t),
    r = jo(e);
  let s;
  return n[0] !== i || n[1] !== r ? (s = o => {
    if (o == null) return;
    const {
        ownerDocument: a
      } = o,
      l = c => {
        const u = c.target,
          d = a.defaultView?.Element;
        if (d === void 0 || !(u instanceof d)) return;
        const h = r.current;
        if (h == null) return;
        const p = a.getElementById(h);
        p != null && u.contains(p) && i.current.close();
      };
    return a.addEventListener("scroll", l, {
      capture: !0,
      passive: !0
    }), () => {
      a.removeEventListener("scroll", l, !0);
    };
  }, n[0] = i, n[1] = r, n[2] = s) : s = n[2], s;
}
var xda = L({
  "floating-scroll-dismiss.js"() {
    "use strict";

    E(), Goe();
  }
});
import { jsx as HA1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WA1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as GA1, use as qA1 } from "./react-runtime/react/esm-index-production.js";
function Lpi(t) {
  const e = WA1(3),
    {
      children: n,
      dismiss: i
    } = t,
    s = qA1(V1n) || i;
  let o;
  return e[0] !== n || e[1] !== s ? (o = HA1(V1n.Provider, {
    value: s,
    children: n
  }), e[0] = n, e[1] = s, e[2] = o) : o = e[2], o;
}
var V1n,
  ikt = L({
    "tooltip-instant-dismiss.js"() {
      "use strict";

      E(), V1n = GA1(!1);
    }
  }),
  Ada,
  kjt,
  bOr = L({
    "PreviewCard.types.js"() {
      "use strict";

      E(), Ada = "never", kjt = 250;
    }
  });
import { jsx as bWe, jsxs as zA1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yOr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Rda, use as SOr, useRef as wjt, useState as VA1, useLayoutEffect as Pda, useId as KA1 } from "./react-runtime/react/esm-index-production.js";
function YA1(t) {
  t.button === 0 && t.currentTarget.setAttribute(kOr, "");
}
function XA1(t) {
  t.currentTarget.removeAttribute(kOr);
}
function gRh(t) {
  const e = SOr(Mda);
  if (e === null) throw new Error(`${t} must be used within PreviewCardLayer`);
  return e;
}
function QA1() {
  const t = SOr(Dda);
  if (t === null) throw new Error("PreviewCardLayer.Popup must be inside an open PreviewCardLayer");
  return t;
}
function ZA1() {
  const t = SOr(Nda);
  if (t === null) throw new Error("PreviewCardLayer.Popup must be inside an open PreviewCardLayer");
  return t;
}
function JA1(t) {
  const e = yOr(5),
    {
      children: n
    } = t,
    i = Nua();
  let r;
  e[0] !== i ? (r = {
    nodeId: i,
    open: !0
  }, e[0] = i, e[1] = r) : r = e[1], kpi(r);
  let s;
  return e[2] !== n || e[3] !== i ? (s = bWe(Lua, {
    id: i,
    children: n
  }), e[2] = n, e[3] = i, e[4] = s) : s = e[4], s;
}
function zY(t) {
  const e = yOr(26),
    {
      children: n,
      placement: i,
      offset: r,
      sameAxisOnly: s,
      openDelay: o,
      closeDelay: a,
      controlledTargetId: l,
      dismissOnScroll: c
    } = t,
    u = i === void 0 ? B1n : i,
    d = r === void 0 ? 8 : r,
    h = s === void 0 ? !1 : s,
    p = o === void 0 ? kjt : o,
    f = a === void 0 ? gWe : a,
    g = c === void 0 ? !0 : c;
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = OA1(), e[0] = _) : _ = e[0];
  const b = _,
    y = wjt(null),
    S = wjt(null),
    k = wjt(null),
    w = wjt(!1);
  let T;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (T = new Map(), e[1] = T) : T = e[1];
  const I = wjt(T),
    A = wjt(l),
    [P, M] = VA1(!1),
    N = wjt(null),
    O = SOr(V1n),
    U = fWe(u, d, h);
  let j, $;
  e[2] !== P ? ($ = () => {
    P || N.current?.unmount();
  }, j = [P], e[2] = P, e[3] = j, e[4] = $) : (j = e[3], $ = e[4]), Pda($, j);
  let H;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (H = ae => {
    y.current === ae && (y.current = null, b.close());
  }, e[5] = H) : H = e[5];
  const W = H;
  let z;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (z = () => {
    const ae = A.current;
    if (ae === void 0) return;
    const de = ae === null ? void 0 : I.current.get(ae);
    if (ae === null || de === void 0 || de.suppressed) {
      y.current = null, b.close();
      return;
    }
    y.current = de.triggerId, b.open(de.triggerId);
  }, e[6] = z) : z = e[6];
  const K = z;
  let G;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (G = () => {
    const ae = w.current;
    w.current = !1;
    const de = S.current;
    if (de === null) return;
    const ue = k.current;
    ue === null || ue.id !== de || !ue.isConnected || ue.hasAttribute("data-preview-card-layer-trigger-suppressed") || !ae && ue !== ue.ownerDocument.activeElement && !ue.matches(":hover") || (y.current = de, b.open(de));
  }, e[7] = G) : G = e[7];
  const Y = G;
  let Q;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (Q = (ae, de) => (I.current.set(ae, de), K(), () => {
    I.current.get(ae) === de && (I.current.delete(ae), K());
  }), e[8] = Q) : Q = e[8];
  const X = Q;
  let ee, te;
  e[9] !== l ? (ee = () => {
    const ae = A.current;
    if (ae === void 0 && l !== void 0 && (S.current = y.current), A.current = l, l === void 0) {
      ae !== void 0 && Y();
      return;
    }
    ae !== l && (w.current = !1), K();
  }, te = [l, K, Y], e[9] = l, e[10] = ee, e[11] = te) : (ee = e[10], te = e[11]), Pda(ee, te);
  let ie;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (ie = (ae, de) => {
    if (A.current !== void 0 && de.reason !== "imperative-action") {
      ae && de.trigger !== void 0 && !de.trigger.hasAttribute("data-preview-card-layer-trigger-suppressed") ? (S.current = de.trigger.id, k.current = de.trigger, w.current = !0) : !ae && de.trigger?.id === S.current && (S.current = null, k.current = null, w.current = !1), de.cancel(), K();
      return;
    }
    if (ae && de.trigger?.hasAttribute("data-preview-card-layer-trigger-suppressed")) {
      if (de.cancel(), A.current !== void 0) {
        K();
        return;
      }
      y.current = null, S.current = null, b.close();
      return;
    }
    if (!ae && de.reason === "trigger-focus" && de.event instanceof FocusEvent && de.event.relatedTarget === null && de.event.target instanceof Element && de.event.target.matches(":hover")) {
      de.cancel();
      return;
    }
    if (!ae && de.reason === "trigger-focus" && de.event instanceof FocusEvent && de.event.target instanceof Element && de.event.target.closest(`[${kOr}]`) !== null) {
      de.cancel();
      return;
    }
    !ae && de.reason !== "imperative-action" && de.trigger?.id === S.current && (S.current = null, k.current = null, w.current = !1), y.current = ae ? de.trigger?.id ?? y.current : null, A.current === void 0 && (S.current = y.current), M(ae), A.current === void 0 && de.trigger !== void 0 && (k.current = ae ? de.trigger : null);
  }, e[12] = ie) : ie = e[12];
  const re = ie;
  let se;
  e[13] !== f || e[14] !== g || e[15] !== O || e[16] !== p || e[17] !== U ? (se = {
    handle: b,
    instantDismiss: O,
    openDelay: p,
    closeDelay: f,
    dismissOnScroll: g,
    positioner: U,
    closeIfActive: W,
    registerTarget: X
  }, e[13] = f, e[14] = g, e[15] = O, e[16] = p, e[17] = U, e[18] = se) : se = e[18];
  const oe = se;
  let le;
  e[19] !== O || e[20] !== P ? (le = bWe(dOr, {
    actionsRef: N,
    handle: b,
    onOpenChange: re,
    children: ae => {
      const {
        payload: de
      } = ae;
      return !O && P && de !== void 0 ? bWe(Dda.Provider, {
        value: de.triggerId,
        children: bWe(Nda.Provider, {
          value: de.contentKey,
          children: bWe(JA1, {
            children: de.content
          })
        })
      }) : null;
    }
  }), e[19] = O, e[20] = P, e[21] = le) : le = e[21];
  let ce;
  return e[22] !== n || e[23] !== oe || e[24] !== le ? (ce = zA1(Mda.Provider, {
    value: oe,
    children: [n, le]
  }), e[22] = n, e[23] = oe, e[24] = le, e[25] = ce) : ce = e[25], ce;
}
function eR1(t) {
  const e = yOr(21),
    {
      children: n,
      content: i,
      targetId: r,
      contentKey: s,
      disabled: o,
      openDelay: a,
      closeDelay: l,
      keepOpenOnPress: c
    } = t,
    u = o === void 0 ? !1 : o,
    d = c === void 0 ? !1 : c,
    {
      handle: h,
      instantDismiss: p,
      openDelay: f,
      closeDelay: g,
      closeIfActive: _,
      registerTarget: b
    } = gRh("PreviewCardLayer.Trigger"),
    y = KA1(),
    S = n.props.id,
    k = typeof S == "string" ? S : y,
    w = u || p,
    T = s ?? k;
  let I;
  e[0] !== i || e[1] !== T || e[2] !== k ? (I = {
    content: i,
    contentKey: T,
    triggerId: k
  }, e[0] = i, e[1] = T, e[2] = k, e[3] = I) : I = e[3];
  const A = I;
  let P, M;
  e[4] !== _ || e[5] !== b || e[6] !== w || e[7] !== r || e[8] !== k ? (P = () => {
    const W = r === void 0 ? void 0 : b(r, {
      triggerId: k,
      suppressed: w
    });
    return w && _(k), () => {
      W?.(), _(k);
    };
  }, M = [_, b, w, r, k], e[4] = _, e[5] = b, e[6] = w, e[7] = r, e[8] = k, e[9] = P, e[10] = M) : (P = e[9], M = e[10]), Pda(P, M);
  const N = l ?? g,
    O = a ?? f,
    U = w ? "" : void 0,
    j = d ? YA1 : void 0,
    $ = d ? XA1 : void 0;
  let H;
  return e[11] !== n || e[12] !== h || e[13] !== A || e[14] !== j || e[15] !== $ || e[16] !== N || e[17] !== O || e[18] !== U || e[19] !== k ? (H = bWe(fOr, {
    closeDelay: N,
    delay: O,
    handle: h,
    id: k,
    payload: A,
    "data-preview-card-layer-trigger-suppressed": U,
    onPointerDown: j,
    onPointerLeave: $,
    render: n
  }), e[11] = n, e[12] = h, e[13] = A, e[14] = j, e[15] = $, e[16] = N, e[17] = O, e[18] = U, e[19] = k, e[20] = H) : H = e[20], H;
}
function tR1(t) {
  const e = yOr(64),
    {
      ariaLabel: n,
      children: i,
      maxHeight: r,
      surfaceClassName: s,
      surfaceStyle: o
    } = t,
    {
      dismissOnScroll: a,
      handle: l,
      positioner: c
    } = gRh("PreviewCardLayer.Popup"),
    u = QA1(),
    d = ZA1(),
    h = eL(),
    p = Ida(l, a ? u : void 0),
    {
      portalLayerStyles: f
    } = Zj("tooltip", !0);
  let g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = Hit(Eca), e[0] = g) : g = e[0];
  const _ = g;
  let b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K;
  e[1] !== n || e[2] !== d || e[3] !== f || e[4] !== h || e[5] !== c.align || e[6] !== c.alignOffset || e[7] !== c.collisionAvoidance || e[8] !== c.positionMethod || e[9] !== c.side || e[10] !== c.sideOffset || e[11] !== s || e[12] !== o || e[13] !== u ? (k = yn(ujt, Xhi, Aca, pWe, Rca, o), S = mOr, N = h ?? void 0, y = vOr, W = c.align, z = c.alignOffset, K = _.className, w = c.collisionAvoidance, T = 8, I = c.positionMethod, A = c.side, P = c.sideOffset, e[33] !== f ? (M = {
    ..._.style,
    ...f
  }, e[33] = f, e[34] = M) : M = e[34], b = _Or, O = n, U = n === void 0 ? u : void 0, j = "preview-card-layer-popup", $ = d, H = pi("ui-preview-card-layer", s, k.className), e[1] = n, e[2] = d, e[3] = f, e[4] = h, e[5] = c.align, e[6] = c.alignOffset, e[7] = c.collisionAvoidance, e[8] = c.positionMethod, e[9] = c.side, e[10] = c.sideOffset, e[11] = s, e[12] = o, e[13] = u, e[14] = b, e[15] = y, e[16] = S, e[17] = k, e[18] = w, e[19] = T, e[20] = I, e[21] = A, e[22] = P, e[23] = M, e[24] = N, e[25] = O, e[26] = U, e[27] = j, e[28] = $, e[29] = H, e[30] = W, e[31] = z, e[32] = K) : (b = e[14], y = e[15], S = e[16], k = e[17], w = e[18], T = e[19], I = e[20], A = e[21], P = e[22], M = e[23], N = e[24], O = e[25], U = e[26], j = e[27], $ = e[28], H = e[29], W = e[30], z = e[31], K = e[32]);
  let G;
  e[35] !== i || e[36] !== r ? (G = r === void 0 ? i : bWe(Uf, {
    maxHeight: `min(${typeof r == "number" ? `${r}px` : r}, var(--available-height, 100vh))`,
    scrollbarVisibility: Ada,
    children: i
  }), e[35] = i, e[36] = r, e[37] = G) : G = e[37];
  let Y;
  e[38] !== b || e[39] !== k.style || e[40] !== p || e[41] !== G || e[42] !== O || e[43] !== U || e[44] !== j || e[45] !== $ || e[46] !== H ? (Y = bWe(b, {
    "aria-label": O,
    "aria-labelledby": U,
    "data-component": j,
    className: H,
    ref: p,
    role: "dialog",
    style: k.style,
    children: G
  }, $), e[38] = b, e[39] = k.style, e[40] = p, e[41] = G, e[42] = O, e[43] = U, e[44] = j, e[45] = $, e[46] = H, e[47] = Y) : Y = e[47];
  let Q;
  e[48] !== y || e[49] !== w || e[50] !== T || e[51] !== I || e[52] !== A || e[53] !== P || e[54] !== M || e[55] !== Y || e[56] !== W || e[57] !== z || e[58] !== K ? (Q = bWe(y, {
    align: W,
    alignOffset: z,
    className: K,
    collisionAvoidance: w,
    collisionPadding: T,
    positionMethod: I,
    side: A,
    sideOffset: P,
    style: M,
    children: Y
  }), e[48] = y, e[49] = w, e[50] = T, e[51] = I, e[52] = A, e[53] = P, e[54] = M, e[55] = Y, e[56] = W, e[57] = z, e[58] = K, e[59] = Q) : Q = e[59];
  let X;
  return e[60] !== S || e[61] !== N || e[62] !== Q ? (X = bWe(S, {
    container: N,
    children: Q
  }), e[60] = S, e[61] = N, e[62] = Q, e[63] = X) : X = e[63], X;
}
var kOr,
  Mda,
  Dda,
  Nda,
  wOr = L({
    "PreviewCardLayer.js"() {
      "use strict";

      E(), W6(), Za(), mWe(), d_e(), rv(), xhe(), xda(), ikt(), bOr(), FA1(), tRh(), lRh(), gB(), joe(), aRh(), hRh(), pRh(), y2(), kOr = "data-preview-card-layer-trigger-pressed", Mda = Rda(null), Dda = Rda(null), Nda = Rda(null), (function (t) {
        t.Trigger = eR1, t.Popup = tR1;
      })(zY || (zY = {}));
    }
  });
import { jsx as K1n, Fragment as nR1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as COr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as iR1, use as vRh, useState as rR1, useEffect as _Rh } from "./react-runtime/react/esm-index-production.js";
function Lda(t) {
  return Math.max(t, gWe);
}
function Oda() {
  return vRh(TOr);
}
function Fda(t) {
  const e = COr(15),
    {
      children: n,
      layerNodeId: i,
      placement: r,
      controlledTargetId: s
    } = t,
    o = r === void 0 ? "right-start" : r,
    a = qit();
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = new Set(), e[0] = l) : l = e[0];
  const [c, u] = rR1(l);
  let d, h;
  e[1] !== i || e[2] !== a ? (d = () => {
    if (!a) return;
    const S = k => {
      k.parentId === i && u(w => {
        const T = new Set(w);
        return k.isOpen ? T.add(k.nodeId) : T.delete(k.nodeId), T;
      });
    };
    return a.events.on(Opi, S), () => {
      a.events.off(Opi, S);
    };
  }, h = [a, i], e[1] = i, e[2] = a, e[3] = d, e[4] = h) : (d = e[3], h = e[4]), _Rh(d, h);
  const p = c.size > 0;
  let f;
  e[5] !== p ? (f = {
    hasOpenChild: p
  }, e[5] = p, e[6] = f) : f = e[6];
  const g = f,
    _ = s === void 0;
  let b;
  e[7] !== n || e[8] !== s || e[9] !== o || e[10] !== _ ? (b = K1n(zY, {
    controlledTargetId: s,
    dismissOnScroll: _,
    offset: 6,
    placement: o,
    sameAxisOnly: !0,
    children: n
  }), e[7] = n, e[8] = s, e[9] = o, e[10] = _, e[11] = b) : b = e[11];
  let y;
  return e[12] !== b || e[13] !== g ? (y = K1n(TOr.Provider, {
    value: g,
    children: b
  }), e[12] = b, e[13] = g, e[14] = y) : y = e[14], y;
}
function sR1(t) {
  const e = COr(8),
    {
      content: n,
      surfaceStyle: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = _ua(), e[0] = r) : r = e[0];
  let s;
  e[1] !== i ? (s = [r, i], e[1] = i, e[2] = s) : s = e[2];
  let o;
  e[3] !== n ? (o = typeof n == "function" ? n() : n, e[3] = n, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = K1n(zY.Popup, {
    surfaceClassName: FAh,
    surfaceStyle: s,
    children: o
  }), e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
function bRh(t) {
  const e = COr(15),
    {
      children: n,
      content: i,
      contentKey: r,
      targetId: s,
      disabled: o,
      openDelay: a,
      closeDelay: l,
      surfaceStyle: c
    } = t,
    u = o === void 0 ? !1 : o,
    d = a === void 0 ? 0 : a,
    h = l === void 0 ? 0 : l,
    p = vRh(TOr);
  if (p == null) {
    let y;
    return e[0] !== n ? (y = K1n(nR1, {
      children: n
    }), e[0] = n, e[1] = y) : y = e[1], y;
  }
  let f;
  e[2] !== h ? (f = Lda(h), e[2] = h, e[3] = f) : f = e[3];
  let g;
  e[4] !== i || e[5] !== c ? (g = K1n(sR1, {
    content: i,
    surfaceStyle: c
  }), e[4] = i, e[5] = c, e[6] = g) : g = e[6];
  const _ = u || p.hasOpenChild;
  let b;
  return e[7] !== n || e[8] !== r || e[9] !== d || e[10] !== f || e[11] !== g || e[12] !== _ || e[13] !== s ? (b = K1n(zY.Trigger, {
    closeDelay: f,
    content: g,
    contentKey: r,
    targetId: s,
    openDelay: d,
    disabled: _,
    children: n
  }), e[7] = n, e[8] = r, e[9] = d, e[10] = f, e[11] = g, e[12] = _, e[13] = s, e[14] = b) : b = e[14], b;
}
function oR1(t, e) {
  const n = COr(6),
    i = qit(),
    r = _We();
  let s, o;
  n[0] !== e || n[1] !== t || n[2] !== r || n[3] !== i ? (s = () => {
    if (!i || t === void 0) return;
    const a = {
      nodeId: t,
      parentId: r,
      isOpen: e
    };
    return i.events.emit(Opi, a), () => {
      e && i.events.emit(Opi, {
        nodeId: t,
        parentId: r,
        isOpen: !1
      });
    };
  }, o = [i, t, r, e], n[0] = e, n[1] = t, n[2] = r, n[3] = i, n[4] = s, n[5] = o) : (s = n[4], o = n[5]), _Rh(s, o);
}
var Opi,
  TOr,
  Y1n = L({
    "menu-layer-tooltip-context.js"() {
      "use strict";

      E(), W6(), xhe(), fjt(), _ne(), wOr(), Opi = "submenuOpenChange", TOr = iR1(null);
    }
  });
function Bda({
  color: t,
  numeric: e,
  size: n,
  truncate: i,
  variant: r,
  weight: s
}) {
  return [fO.base, cit.root, yRh[n], SRh[s], r === "code" ? fO.variantCode : null, t ? kRh[t] : null, e ? fO.numeric : null, i === "start" ? fO.truncateStart : null, i === "end" ? eUt.root : null];
}
var fO,
  yRh,
  SRh,
  kRh,
  Uda = L({
    "text.stylex.js"() {
      "use strict";

      E(), $8(), fO = {
        base: {
          kMv6JI: "ui-1acoasx",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          $$css: !0
        },
        sizeInherit: {
          kGuDYH: "ui-1qlqyl8",
          kLWn49: "ui-15bjb6t",
          kb6lSQ: "ui-4gjf66",
          $$css: !0
        },
        variantCode: {
          kMv6JI: "ui-ul7cyv",
          $$css: !0
        },
        weightRegular: {
          k63SB2: "ui-20ajya",
          $$css: !0
        },
        weightMedium: {
          k63SB2: "ui-1yl5bsf",
          $$css: !0
        },
        weightSemibold: {
          k63SB2: "ui-13ebx5f",
          $$css: !0
        },
        weightBold: {
          k63SB2: "ui-1v8v64w",
          $$css: !0
        },
        colorPrimary: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        colorSecondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        colorTertiary: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        colorQuaternary: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        },
        colorActive: {
          kMwMTN: "ui-7qsbfx",
          $$css: !0
        },
        colorFocused: {
          kMwMTN: "ui-zlszhr",
          $$css: !0
        },
        colorRed: {
          kMwMTN: "ui-1jh5svw",
          $$css: !0
        },
        colorRedSecondary: {
          kMwMTN: "ui-o7cye4",
          $$css: !0
        },
        colorYellow: {
          kMwMTN: "ui-1izesbo",
          $$css: !0
        },
        colorYellowSecondary: {
          kMwMTN: "ui-14nh9a",
          $$css: !0
        },
        colorGreen: {
          kMwMTN: "ui-1w5rjie",
          $$css: !0
        },
        colorGreenSecondary: {
          kMwMTN: "ui-dki84f",
          $$css: !0
        },
        colorMagenta: {
          kMwMTN: "ui-xjecij",
          $$css: !0
        },
        colorMagentaSecondary: {
          kMwMTN: "ui-29qggb",
          $$css: !0
        },
        colorCyan: {
          kMwMTN: "ui-1d0l12",
          $$css: !0
        },
        colorCyanSecondary: {
          kMwMTN: "ui-l34bp",
          $$css: !0
        },
        colorOrange: {
          kMwMTN: "ui-11pqmr",
          $$css: !0
        },
        colorOrangeSecondary: {
          kMwMTN: "ui-11nfuof",
          $$css: !0
        },
        numeric: {
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        truncateStart: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          ksoyAI: "ui-zyj77d",
          k9WMMc: "ui-dpxx8g",
          $$css: !0
        }
      }, yRh = {
        xs: gia.root,
        sm: j8.root,
        md: LW.root,
        lg: RMr.root,
        xl: PMr.root,
        "2xl": via.root,
        "3xl": ygh.root,
        inherit: fO.sizeInherit
      }, SRh = {
        regular: fO.weightRegular,
        medium: fO.weightMedium,
        semibold: fO.weightSemibold,
        bold: fO.weightBold
      }, kRh = {
        primary: fO.colorPrimary,
        secondary: fO.colorSecondary,
        tertiary: fO.colorTertiary,
        quaternary: fO.colorQuaternary,
        active: fO.colorActive,
        focused: fO.colorFocused,
        red: fO.colorRed,
        "red-secondary": fO.colorRedSecondary,
        yellow: fO.colorYellow,
        "yellow-secondary": fO.colorYellowSecondary,
        green: fO.colorGreen,
        "green-secondary": fO.colorGreenSecondary,
        magenta: fO.colorMagenta,
        "magenta-secondary": fO.colorMagentaSecondary,
        cyan: fO.colorCyan,
        "cyan-secondary": fO.colorCyanSecondary,
        orange: fO.colorOrange,
        "orange-secondary": fO.colorOrangeSecondary
      };
    }
  });
import { jsxs as aR1, Fragment as lR1, jsx as cR1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uR1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Jt(t) {
  const e = uR1(47);
  let n, i, r, s, o, a, l, c, u, d, h, p, f;
  e[0] !== t ? ({
    as: u,
    variant: d,
    size: h,
    weight: p,
    color: r,
    truncate: f,
    numeric: s,
    children: n,
    rootStyle: l,
    className: i,
    style: c,
    ref: a,
    ...o
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13]);
  const g = u === void 0 ? "span" : u,
    _ = d === void 0 ? "default" : d,
    b = h === void 0 ? "md" : h,
    y = p === void 0 ? "regular" : p,
    S = f === !0 ? "end" : f === !1 ? void 0 : f ?? void 0;
  let k, w, T, I;
  if (e[14] !== g || e[15] !== i || e[16] !== r || e[17] !== s || e[18] !== a || e[19] !== l || e[20] !== b || e[21] !== S || e[22] !== _ || e[23] !== y) {
    const {
      className: O,
      style: U
    } = yn(Bda({
      color: r,
      numeric: s,
      size: b,
      truncate: S,
      variant: _,
      weight: y
    }), l);
    w = U, k = g, T = a, I = pi("ui-text", O, i), e[14] = g, e[15] = i, e[16] = r, e[17] = s, e[18] = a, e[19] = l, e[20] = b, e[21] = S, e[22] = _, e[23] = y, e[24] = k, e[25] = w, e[26] = T, e[27] = I;
  } else k = e[24], w = e[25], T = e[26], I = e[27];
  let A;
  e[28] !== c || e[29] !== w ? (A = {
    ...w,
    ...c
  }, e[28] = c, e[29] = w, e[30] = A) : A = e[30];
  const P = s || void 0;
  let M;
  e[31] !== n || e[32] !== S ? (M = S === "start" ? aR1(lR1, {
    children: ["\u2066", n, "\u2069"]
  }) : n, e[31] = n, e[32] = S, e[33] = M) : M = e[33];
  let N;
  return e[34] !== k || e[35] !== r || e[36] !== o || e[37] !== b || e[38] !== T || e[39] !== I || e[40] !== A || e[41] !== P || e[42] !== M || e[43] !== S || e[44] !== _ || e[45] !== y ? (N = cR1(k, {
    ref: T,
    className: I,
    style: A,
    "data-variant": _,
    "data-size": b,
    "data-weight": y,
    "data-color": r,
    "data-truncate": S,
    "data-numeric": P,
    ...o,
    children: M
  }), e[34] = k, e[35] = r, e[36] = o, e[37] = b, e[38] = T, e[39] = I, e[40] = A, e[41] = P, e[42] = M, e[43] = S, e[44] = _, e[45] = y, e[46] = N) : N = e[46], N;
}
var Ob = L({
  "Text.js"() {
    "use strict";

    E(), Za(), rv(), Uda();
  }
});
import * as wRh from "./react-runtime/react/esm-index-production.js";
function EOr(t) {
  const e = wRh.useContext(IOr);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: TooltipRootContext is missing. Tooltip parts must be placed within <Tooltip.Root>." : N1(72));
  return e;
}
var IOr,
  Fpi = L({
    "TooltipRootContext.js"() {
      E(), Mk(), IOr = wRh.createContext(void 0), process.env.NODE_ENV !== "production" && (IOr.displayName = "TooltipRootContext");
    }
  });
import * as dR1 from "./react-runtime/react/esm-index-production.js";
function hR1() {
  const t = new n5e(),
    e = new Dpi(Object.freeze(CRh(void 0, t)), Object.freeze(TRh(t)), jda);
  return Object.assign(e, {
    setOpen: eC,
    cancelPendingOpen: eC
  });
}
function CRh(t, e, n, i = !1) {
  return {
    ...whi(e, n, i),
    disabled: !1,
    instantType: void 0,
    isInstantPhase: !1,
    trackCursorAxis: "none",
    disableHoverablePopup: !1,
    openChangeReason: null,
    closeOnClick: !0,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...t
  };
}
function TRh(t) {
  return {
    popupRef: dR1.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerElements: t
  };
}
var ERh,
  IRh,
  xRh,
  jda,
  ARh,
  RRh = L({
    "TooltipStore.js"() {
      E(), kE(), WS(), uOr(), Chi(), Ait(), w1n(), Xj(), Kb(), ERh = Object.defineProperty, IRh = (t, e, n) => e in t ? ERh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, xRh = (t, e, n) => IRh(t, typeof e != "symbol" ? e + "" : e, n), jda = {
        ...T1n,
        disabled: t => t.disabled,
        instantType: t => t.instantType,
        isInstantPhase: t => t.isInstantPhase,
        trackCursorAxis: t => t.trackCursorAxis,
        disableHoverablePopup: t => t.disableHoverablePopup,
        lastOpenChangeReason: t => t.openChangeReason,
        closeOnClick: t => t.closeOnClick,
        closeDelay: t => t.closeDelay,
        adaptiveOrigin: t => t.adaptiveOrigin
      }, ARh = class extends ZHe {
        constructor(t, e, n) {
          const i = new n5e();
          super(CRh(t, i, e, n), TRh(i), jda), xRh(this, "setOpen", (r, s) => {
            kTh(this, r, s, {
              extraState: {
                openChangeReason: s.reason
              }
            });
          });
        }
        cancelPendingOpen(t) {
          this.state.floatingRootContext.dispatchOpenChange(!1, fp(qRe, t));
        }
      };
    }
  });
import * as $da from "./react-runtime/react/esm-index-production.js";
import { jsxs as pR1, jsx as PRh } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mR1({
  store: t,
  disabled: e,
  trackCursorAxis: n
}) {
  const i = t.useState("floatingRootContext"),
    r = QUt(i, {
      enabled: !e,
      referencePress: () => t.select("closeOnClick")
    }),
    s = ST1(i, {
      enabled: !e && n !== "none",
      axis: n === "none" ? void 0 : n
    }),
    o = $da.useMemo(() => zj(s.reference, r.reference), [s.reference, r.reference]);
  return Shi(t, {
    activeTriggerProps: o,
    inactiveTriggerProps: o,
    popupProps: r.floating ?? SA
  }), null;
}