var HMi,
  GTl = W({
    "PreviewCardTrigger.js"() {
      I(), Ey(), P0e(), z1n(), F6(), mp(), TR(), ITl(), X0n(), W5(), e1n(), i1n(), hSs(), aSs(), HMi = w0n(function (t, n) {
        const {
            render: i,
            className: r,
            delay: s,
            closeDelay: o,
            id: a,
            payload: c,
            handle: l,
            style: u,
            ...h
          } = t,
          p = q1n(!0),
          f = Y0n(l) ?? p;
        if (!f) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle." : G_(89));
        const v = CR(a),
          b = f.useState("isTriggerActive", v),
          y = f.useState("isOpenedByTrigger", v),
          w = f.useState("floatingRootContext"),
          E = f.context.inlineRectCoordsRef,
          x = lhf.useRef(null),
          A = s ?? ETl,
          M = o ?? Xws,
          {
            registerTrigger: D,
            isMountedByThisTrigger: L
          } = W0n(v, x, f, {
            payload: c,
            closeDelay: M
          }),
          O = J0n(w, {
            mouseOnly: !0,
            move: !1,
            handleClose: n1n(),
            delay: () => ({
              open: A,
              close: M
            }),
            triggerElementRef: x,
            isActiveTrigger: b,
            isClosing: () => f.select("transitionStatus") === "ending"
          }),
          F = dSs(w, {
            delay: A
          }),
          H = {
            open: y
          },
          B = f.useState("triggerProps", L),
          G = kcf(E, y);
        return pp("a", t, {
          state: H,
          ref: [n, D, x],
          props: [O, F.reference, B, G, {
            id: v
          }, h],
          stateAttributesMapping: Z6t
        });
      }), process.env.NODE_ENV !== "production" && (HMi.displayName = "PreviewCardTrigger");
    }
  });
import * as jTl from "./react-runtime/react/esm-index-production.js";
function uhf() {
  const e = jTl.useContext(WMi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>." : G_(49));
  return e;
}
var WMi,
  VTl = W({
    "PreviewCardPositionerContext.js"() {
      I(), Ey(), WMi = jTl.createContext(void 0), process.env.NODE_ENV !== "production" && (WMi.displayName = "PreviewCardPositionerContext");
    }
  });
import * as dhf from "./react-runtime/react/esm-index-production.js";
import { jsx as qTl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var GMi,
  zTl = W({
    "PreviewCardPositioner.js"() {
      I(), of(), z1n(), VTl(), S4t(), BTl(), Lse(), w4t(), Oee(), aSs(), GMi = dhf.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            anchor: s,
            positionMethod: o = "absolute",
            side: a = "bottom",
            align: c = "center",
            sideOffset: l = 0,
            alignOffset: u = 0,
            collisionBoundary: h = "clipping-ancestors",
            collisionPadding: p = 5,
            arrowPadding: g = 5,
            sticky: f = !1,
            disableAnchorTracking: v = !1,
            collisionAvoidance: b = R0n,
            style: y,
            ...w
          } = t,
          E = q1n(),
          x = shf(),
          A = zAi(),
          M = E.useState("open"),
          D = E.useState("mounted"),
          L = E.useState("floatingRootContext"),
          O = E.useState("instantType"),
          F = E.useState("transitionStatus"),
          H = E.useState("adaptiveOrigin"),
          B = E.context.inlineRectCoordsRef,
          G = y4t({
            anchor: s,
            floatingRootContext: L,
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
            disableAnchorTracking: v,
            keepMounted: x,
            nodeId: A,
            collisionAvoidance: b,
            adaptiveOrigin: H,
            inline: wcf(B)
          }),
          j = G.update;
        Bl(() => {
          M && D && j();
        }, [M, D, j]);
        const q = {
            open: M,
            side: G.side,
            align: G.align,
            anchorHidden: G.anchorHidden,
            instant: O
          },
          z = k4t(t, q, {
            styles: G.positionerStyles,
            transitionStatus: F,
            props: w,
            refs: [n, E.useStateSetter("positionerElement")],
            hidden: !D,
            inert: !M
          });
        return qTl(WMi.Provider, {
          value: G,
          children: qTl(zys, {
            id: A,
            children: z
          })
        });
      }), process.env.NODE_ENV !== "production" && (GMi.displayName = "PreviewCardPositioner");
    }
  });
import * as hhf from "./react-runtime/react/esm-index-production.js";
var jMi,
  KTl = W({
    "PreviewCardPopup.js"() {
      I(), z1n(), VTl(), F6(), pG(), mp(), G_t(), _Ri(), W5(), jMi = hhf.forwardRef(function (t, n) {
        const {
            className: i,
            render: r,
            style: s,
            ...o
          } = t,
          a = q1n(),
          {
            side: c,
            align: l
          } = uhf(),
          u = a.useState("open"),
          h = a.useState("instantType"),
          p = a.useState("transitionStatus"),
          g = a.useState("popupProps"),
          f = a.useState("floatingRootContext"),
          v = a.useState("closeDelay");
        return hG({
          open: u,
          ref: a.context.popupRef,
          onComplete() {
            u && a.context.onOpenChangeComplete?.(!0);
          }
        }), vRi(f, {
          closeDelay: v
        }), pp("div", t, {
          state: {
            open: u,
            side: c,
            align: l,
            instant: h,
            transitionStatus: p
          },
          ref: [n, a.context.popupRef, a.useStateSetter("popupElement")],
          props: [DZe, g, W_t(p), o],
          stateAttributesMapping: w_t
        });
      }), process.env.NODE_ENV !== "production" && (jMi.displayName = "PreviewCardPopup");
    }
  });
function YTl(e) {
  const t = zY(e);
  let n = parseFloat(t.width) || 0,
    i = parseFloat(t.height) || 0;
  const r = Uk(e),
    s = r ? e.offsetWidth : n,
    o = r ? e.offsetHeight : i;
  return (C_t(n) !== s || C_t(i) !== o) && (n = s, i = o), {
    width: n,
    height: i
  };
}
var phf = W({
  "getCssDimensions.js"() {
    I(), TZe(), Uw();
  }
});
function mhf() {
  return new XTl();
}
var XTl,
  ghf = W({
    "PreviewCardHandle.js"() {
      I(), LTl(), lRi(), XTl = class extends F0n {
        constructor() {
          super(thf(), "PreviewCard");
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
    }
  });
import { c as fhf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as vhf, useLayoutEffect as _hf } from "./react-runtime/react/esm-index-production.js";
function pu(e) {
  const t = fhf(3),
    n = vhf(e);
  let i, r;
  return t[0] !== e ? (i = () => {
    n.current = e;
  }, r = [e], t[0] = e, t[1] = i, t[2] = r) : (i = t[1], r = t[2]), _hf(i, r), n;
}
var lX = W({
  "use-latest-ref.js"() {
    "use strict";

    I();
  }
});
import { c as bhf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZTl(e, t) {
  const n = bhf(3),
    i = pu(e),
    r = pu(t);
  let s;
  return n[0] !== i || n[1] !== r ? (s = o => {
    if (o == null) return;
    const {
        ownerDocument: a
      } = o,
      c = l => {
        const u = l.target,
          h = a.defaultView?.Element;
        if (h === void 0 || !(u instanceof h)) return;
        const p = r.current;
        if (p == null) return;
        const g = a.getElementById(p);
        g != null && u.contains(g) && i.current.close();
      };
    return a.addEventListener("scroll", c, {
      capture: !0,
      passive: !0
    }), () => {
      a.removeEventListener("scroll", c, !0);
    };
  }, n[0] = i, n[1] = r, n[2] = s) : s = n[2], s;
}
var QTl = W({
  "floating-scroll-dismiss.js"() {
    "use strict";

    I(), lX();
  }
});
import { jsx as yhf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Shf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as khf, use as whf } from "./react-runtime/react/esm-index-production.js";
function X1n(e) {
  const t = Shf(3),
    {
      children: n,
      dismiss: i
    } = e,
    s = whf(Z1n) || i;
  let o;
  return t[0] !== n || t[1] !== s ? (o = yhf(Z1n.Provider, {
    value: s,
    children: n
  }), t[0] = n, t[1] = s, t[2] = o) : o = t[2], o;
}
var Z1n,
  obt = W({
    "tooltip-instant-dismiss.js"() {
      "use strict";

      I(), Z1n = khf(!1);
    }
  }),
  Qws,
  Jws,
  JTl = W({
    "PreviewCard.types.js"() {
      "use strict";

      I(), Qws = "never", Jws = 250;
    }
  });
import { jsx as PDe, jsxs as Chf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as VMi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as eCs, use as qMi, useRef as abt, useState as Thf, useLayoutEffect as tCs, useId as Ehf } from "./react-runtime/react/esm-index-production.js";
function Ihf(e) {
  e.button === 0 && e.currentTarget.setAttribute(zMi, "");
}
function xhf(e) {
  e.currentTarget.removeAttribute(zMi);
}
function eEl(e) {
  const t = qMi(nCs);
  if (t === null) throw new Error(`${e} must be used within PreviewCardLayer`);
  return t;
}
function Ahf() {
  const e = qMi(iCs);
  if (e === null) throw new Error("PreviewCardLayer.Popup must be inside an open PreviewCardLayer");
  return e;
}
function Rhf() {
  const e = qMi(rCs);
  if (e === null) throw new Error("PreviewCardLayer.Popup must be inside an open PreviewCardLayer");
  return e;
}
function Mhf(e) {
  const t = VMi(5),
    {
      children: n
    } = e,
    i = dws();
  let r;
  t[0] !== i ? (r = {
    nodeId: i,
    open: !0
  }, t[0] = i, t[1] = r) : r = t[1], xMi(r);
  let s;
  return t[2] !== n || t[3] !== i ? (s = PDe(hws, {
    id: i,
    children: n
  }), t[2] = n, t[3] = i, t[4] = s) : s = t[4], s;
}
function U0e(e) {
  const t = VMi(26),
    {
      children: n,
      placement: i,
      offset: r,
      sameAxisOnly: s,
      openDelay: o,
      closeDelay: a,
      controlledTargetId: c,
      dismissOnScroll: l
    } = e,
    u = i === void 0 ? k1n : i,
    h = r === void 0 ? 8 : r,
    p = s === void 0 ? !1 : s,
    g = o === void 0 ? Jws : o,
    f = a === void 0 ? $Ze : a,
    v = l === void 0 ? !0 : l;
  let b;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (b = mhf(), t[0] = b) : b = t[0];
  const y = b,
    w = abt(null),
    E = abt(null),
    x = abt(null),
    A = abt(!1);
  let M;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (M = new Map(), t[1] = M) : M = t[1];
  const D = abt(M),
    L = abt(c),
    [O, F] = Thf(!1),
    H = abt(null),
    B = qMi(Z1n),
    G = UZe(u, h, p);
  let j, q;
  t[2] !== O ? (q = () => {
    O || H.current?.unmount();
  }, j = [O], t[2] = O, t[3] = j, t[4] = q) : (j = t[3], q = t[4]), tCs(q, j);
  let z;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (z = me => {
    w.current === me && (w.current = null, y.close());
  }, t[5] = z) : z = t[5];
  const Y = z;
  let Z;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (Z = () => {
    const me = L.current;
    if (me === void 0) return;
    const Ce = me === null ? void 0 : D.current.get(me);
    if (me === null || Ce === void 0 || Ce.suppressed) {
      w.current = null, y.close();
      return;
    }
    w.current = Ce.triggerId, y.open(Ce.triggerId);
  }, t[6] = Z) : Z = t[6];
  const X = Z;
  let K;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (K = () => {
    const me = A.current;
    A.current = !1;
    const Ce = E.current;
    if (Ce === null) return;
    const ye = x.current;
    ye === null || ye.id !== Ce || !ye.isConnected || ye.hasAttribute("data-preview-card-layer-trigger-suppressed") || !me && ye !== ye.ownerDocument.activeElement && !ye.matches(":hover") || (w.current = Ce, y.open(Ce));
  }, t[7] = K) : K = t[7];
  const Q = K;
  let te;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (te = (me, Ce) => (D.current.set(me, Ce), X(), () => {
    D.current.get(me) === Ce && (D.current.delete(me), X());
  }), t[8] = te) : te = t[8];
  const ee = te;
  let ne, oe;
  t[9] !== c ? (ne = () => {
    const me = L.current;
    if (me === void 0 && c !== void 0 && (E.current = w.current), L.current = c, c === void 0) {
      me !== void 0 && Q();
      return;
    }
    me !== c && (A.current = !1), X();
  }, oe = [c, X, Q], t[9] = c, t[10] = ne, t[11] = oe) : (ne = t[10], oe = t[11]), tCs(ne, oe);
  let ce;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (ce = (me, Ce) => {
    if (L.current !== void 0 && Ce.reason !== "imperative-action") {
      me && Ce.trigger !== void 0 && !Ce.trigger.hasAttribute("data-preview-card-layer-trigger-suppressed") ? (E.current = Ce.trigger.id, x.current = Ce.trigger, A.current = !0) : !me && Ce.trigger?.id === E.current && (E.current = null, x.current = null, A.current = !1), Ce.cancel(), X();
      return;
    }
    if (me && Ce.trigger?.hasAttribute("data-preview-card-layer-trigger-suppressed")) {
      if (Ce.cancel(), L.current !== void 0) {
        X();
        return;
      }
      w.current = null, E.current = null, y.close();
      return;
    }
    if (!me && Ce.reason === "trigger-focus" && Ce.event instanceof FocusEvent && Ce.event.relatedTarget === null && Ce.event.target instanceof Element && Ce.event.target.matches(":hover")) {
      Ce.cancel();
      return;
    }
    if (!me && Ce.reason === "trigger-focus" && Ce.event instanceof FocusEvent && Ce.event.target instanceof Element && Ce.event.target.closest(`[${zMi}]`) !== null) {
      Ce.cancel();
      return;
    }
    !me && Ce.reason !== "imperative-action" && Ce.trigger?.id === E.current && (E.current = null, x.current = null, A.current = !1), w.current = me ? Ce.trigger?.id ?? w.current : null, L.current === void 0 && (E.current = w.current), F(me), L.current === void 0 && Ce.trigger !== void 0 && (x.current = me ? Ce.trigger : null);
  }, t[12] = ce) : ce = t[12];
  const le = ce;
  let ue;
  t[13] !== f || t[14] !== v || t[15] !== B || t[16] !== g || t[17] !== G ? (ue = {
    handle: y,
    instantDismiss: B,
    openDelay: g,
    closeDelay: f,
    dismissOnScroll: v,
    positioner: G,
    closeIfActive: Y,
    registerTarget: ee
  }, t[13] = f, t[14] = v, t[15] = B, t[16] = g, t[17] = G, t[18] = ue) : ue = t[18];
  const de = ue;
  let pe;
  t[19] !== B || t[20] !== O ? (pe = PDe(FMi, {
    actionsRef: H,
    handle: y,
    onOpenChange: le,
    children: me => {
      const {
        payload: Ce
      } = me;
      return !B && O && Ce !== void 0 ? PDe(iCs.Provider, {
        value: Ce.triggerId,
        children: PDe(rCs.Provider, {
          value: Ce.contentKey,
          children: PDe(Mhf, {
            children: Ce.content
          })
        })
      }) : null;
    }
  }), t[19] = B, t[20] = O, t[21] = pe) : pe = t[21];
  let fe;
  return t[22] !== n || t[23] !== de || t[24] !== pe ? (fe = Chf(nCs.Provider, {
    value: de,
    children: [n, pe]
  }), t[22] = n, t[23] = de, t[24] = pe, t[25] = fe) : fe = t[25], fe;
}
function Dhf(e) {
  const t = VMi(21),
    {
      children: n,
      content: i,
      targetId: r,
      contentKey: s,
      disabled: o,
      openDelay: a,
      closeDelay: c,
      keepOpenOnPress: l
    } = e,
    u = o === void 0 ? !1 : o,
    h = l === void 0 ? !1 : l,
    {
      handle: p,
      instantDismiss: g,
      openDelay: f,
      closeDelay: v,
      closeIfActive: b,
      registerTarget: y
    } = eEl("PreviewCardLayer.Trigger"),
    w = Ehf(),
    E = n.props.id,
    x = typeof E == "string" ? E : w,
    A = u || g,
    M = s ?? x;
  let D;
  t[0] !== i || t[1] !== M || t[2] !== x ? (D = {
    content: i,
    contentKey: M,
    triggerId: x
  }, t[0] = i, t[1] = M, t[2] = x, t[3] = D) : D = t[3];
  const L = D;
  let O, F;
  t[4] !== b || t[5] !== y || t[6] !== A || t[7] !== r || t[8] !== x ? (O = () => {
    const Y = r === void 0 ? void 0 : y(r, {
      triggerId: x,
      suppressed: A
    });
    return A && b(x), () => {
      Y?.(), b(x);
    };
  }, F = [b, y, A, r, x], t[4] = b, t[5] = y, t[6] = A, t[7] = r, t[8] = x, t[9] = O, t[10] = F) : (O = t[9], F = t[10]), tCs(O, F);
  const H = c ?? v,
    B = a ?? f,
    G = A ? "" : void 0,
    j = h ? Ihf : void 0,
    q = h ? xhf : void 0;
  let z;
  return t[11] !== n || t[12] !== p || t[13] !== L || t[14] !== j || t[15] !== q || t[16] !== H || t[17] !== B || t[18] !== G || t[19] !== x ? (z = PDe(HMi, {
    closeDelay: H,
    delay: B,
    handle: p,
    id: x,
    payload: L,
    "data-preview-card-layer-trigger-suppressed": G,
    onPointerDown: j,
    onPointerLeave: q,
    render: n
  }), t[11] = n, t[12] = p, t[13] = L, t[14] = j, t[15] = q, t[16] = H, t[17] = B, t[18] = G, t[19] = x, t[20] = z) : z = t[20], z;
}
function Phf(e) {
  const t = VMi(64),
    {
      ariaLabel: n,
      children: i,
      maxHeight: r,
      surfaceClassName: s,
      surfaceStyle: o
    } = e,
    {
      dismissOnScroll: a,
      handle: c,
      positioner: l
    } = eEl("PreviewCardLayer.Popup"),
    u = Ahf(),
    h = Rhf(),
    p = U6(),
    g = ZTl(c, a ? u : void 0),
    {
      portalLayerStyles: f
    } = Uee("tooltip", !0);
  let v;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (v = K_t(lks), t[0] = v) : v = t[0];
  const b = v;
  let y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X;
  t[1] !== n || t[2] !== h || t[3] !== f || t[4] !== p || t[5] !== l.align || t[6] !== l.alignOffset || t[7] !== l.collisionAvoidance || t[8] !== l.positionMethod || t[9] !== l.side || t[10] !== l.sideOffset || t[11] !== s || t[12] !== o || t[13] !== u ? (x = Pn(T4t, ZRi, uks, OZe, dks, o), E = $Mi, H = p ?? void 0, w = GMi, Y = l.align, Z = l.alignOffset, X = b.className, A = l.collisionAvoidance, M = 8, D = l.positionMethod, L = l.side, O = l.sideOffset, t[33] !== f ? (F = {
    ...b.style,
    ...f
  }, t[33] = f, t[34] = F) : F = t[34], y = jMi, B = n, G = n === void 0 ? u : void 0, j = "preview-card-layer-popup", q = h, z = ri("ui-preview-card-layer", s, x.className), t[1] = n, t[2] = h, t[3] = f, t[4] = p, t[5] = l.align, t[6] = l.alignOffset, t[7] = l.collisionAvoidance, t[8] = l.positionMethod, t[9] = l.side, t[10] = l.sideOffset, t[11] = s, t[12] = o, t[13] = u, t[14] = y, t[15] = w, t[16] = E, t[17] = x, t[18] = A, t[19] = M, t[20] = D, t[21] = L, t[22] = O, t[23] = F, t[24] = H, t[25] = B, t[26] = G, t[27] = j, t[28] = q, t[29] = z, t[30] = Y, t[31] = Z, t[32] = X) : (y = t[14], w = t[15], E = t[16], x = t[17], A = t[18], M = t[19], D = t[20], L = t[21], O = t[22], F = t[23], H = t[24], B = t[25], G = t[26], j = t[27], q = t[28], z = t[29], Y = t[30], Z = t[31], X = t[32]);
  let K;
  t[35] !== i || t[36] !== r ? (K = r === void 0 ? i : PDe(n0, {
    maxHeight: `min(${typeof r == "number" ? `${r}px` : r}, var(--available-height, 100vh))`,
    scrollbarVisibility: Qws,
    children: i
  }), t[35] = i, t[36] = r, t[37] = K) : K = t[37];
  let Q;
  t[38] !== y || t[39] !== x.style || t[40] !== g || t[41] !== K || t[42] !== B || t[43] !== G || t[44] !== j || t[45] !== q || t[46] !== z ? (Q = PDe(y, {
    "aria-label": B,
    "aria-labelledby": G,
    "data-component": j,
    className: z,
    ref: g,
    role: "dialog",
    style: x.style,
    children: K
  }, q), t[38] = y, t[39] = x.style, t[40] = g, t[41] = K, t[42] = B, t[43] = G, t[44] = j, t[45] = q, t[46] = z, t[47] = Q) : Q = t[47];
  let te;
  t[48] !== w || t[49] !== A || t[50] !== M || t[51] !== D || t[52] !== L || t[53] !== O || t[54] !== F || t[55] !== Q || t[56] !== Y || t[57] !== Z || t[58] !== X ? (te = PDe(w, {
    align: Y,
    alignOffset: Z,
    className: X,
    collisionAvoidance: A,
    collisionPadding: M,
    positionMethod: D,
    side: L,
    sideOffset: O,
    style: F,
    children: Q
  }), t[48] = w, t[49] = A, t[50] = M, t[51] = D, t[52] = L, t[53] = O, t[54] = F, t[55] = Q, t[56] = Y, t[57] = Z, t[58] = X, t[59] = te) : te = t[59];
  let ee;
  return t[60] !== E || t[61] !== H || t[62] !== te ? (ee = PDe(E, {
    container: H,
    children: te
  }), t[60] = E, t[61] = H, t[62] = te, t[63] = ee) : ee = t[63], ee;
}
var zMi,
  nCs,
  iCs,
  rCs,
  sCs = W({
    "PreviewCardLayer.js"() {
      "use strict";

      I(), G5(), Ac(), FZe(), h_e(), Tf(), sde(), QTl(), obt(), JTl(), ghf(), OTl(), GTl(), $6(), $ee(), WTl(), zTl(), KTl(), RM(), zMi = "data-preview-card-layer-trigger-pressed", nCs = eCs(null), iCs = eCs(null), rCs = eCs(null), (function (e) {
        e.Trigger = Dhf, e.Popup = Phf;
      })(U0e || (U0e = {}));
    }
  });
import { jsx as P4t, Fragment as Lhf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as KMi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Nhf, use as tEl, useState as Ohf, useEffect as nEl } from "./react-runtime/react/esm-index-production.js";
function oCs(e) {
  return Math.max(e, $Ze);
}
function aCs() {
  return tEl(YMi);
}
function cCs(e) {
  const t = KMi(15),
    {
      children: n,
      layerNodeId: i,
      placement: r,
      controlledTargetId: s
    } = e,
    o = r === void 0 ? "right-start" : r,
    a = h4e();
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = new Set(), t[0] = c) : c = t[0];
  const [l, u] = Ohf(c);
  let h, p;
  t[1] !== i || t[2] !== a ? (h = () => {
    if (!a) return;
    const E = x => {
      x.parentId === i && u(A => {
        const M = new Set(A);
        return x.isOpen ? M.add(x.nodeId) : M.delete(x.nodeId), M;
      });
    };
    return a.events.on(Q1n, E), () => {
      a.events.off(Q1n, E);
    };
  }, p = [a, i], t[1] = i, t[2] = a, t[3] = h, t[4] = p) : (h = t[3], p = t[4]), nEl(h, p);
  const g = l.size > 0;
  let f;
  t[5] !== g ? (f = {
    hasOpenChild: g
  }, t[5] = g, t[6] = f) : f = t[6];
  const v = f,
    b = s === void 0;
  let y;
  t[7] !== n || t[8] !== s || t[9] !== o || t[10] !== b ? (y = P4t(U0e, {
    controlledTargetId: s,
    dismissOnScroll: b,
    offset: 6,
    placement: o,
    sameAxisOnly: !0,
    children: n
  }), t[7] = n, t[8] = s, t[9] = o, t[10] = b, t[11] = y) : y = t[11];
  let w;
  return t[12] !== y || t[13] !== v ? (w = P4t(YMi.Provider, {
    value: v,
    children: y
  }), t[12] = y, t[13] = v, t[14] = w) : w = t[14], w;
}
function Fhf(e) {
  const t = KMi(8),
    {
      content: n,
      surfaceStyle: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Yks(), t[0] = r) : r = t[0];
  let s;
  t[1] !== i ? (s = [r, i], t[1] = i, t[2] = s) : s = t[2];
  let o;
  t[3] !== n ? (o = typeof n == "function" ? n() : n, t[3] = n, t[4] = o) : o = t[4];
  let a;
  return t[5] !== s || t[6] !== o ? (a = P4t(U0e.Popup, {
    surfaceClassName: _Tl,
    surfaceStyle: s,
    children: o
  }), t[5] = s, t[6] = o, t[7] = a) : a = t[7], a;
}
function iEl(e) {
  const t = KMi(15),
    {
      children: n,
      content: i,
      contentKey: r,
      targetId: s,
      disabled: o,
      openDelay: a,
      closeDelay: c,
      surfaceStyle: l
    } = e,
    u = o === void 0 ? !1 : o,
    h = a === void 0 ? 0 : a,
    p = c === void 0 ? 0 : c,
    g = tEl(YMi);
  if (g == null) {
    let w;
    return t[0] !== n ? (w = P4t(Lhf, {
      children: n
    }), t[0] = n, t[1] = w) : w = t[1], w;
  }
  let f;
  t[2] !== p ? (f = oCs(p), t[2] = p, t[3] = f) : f = t[3];
  let v;
  t[4] !== i || t[5] !== l ? (v = P4t(Fhf, {
    content: i,
    surfaceStyle: l
  }), t[4] = i, t[5] = l, t[6] = v) : v = t[6];
  const b = u || g.hasOpenChild;
  let y;
  return t[7] !== n || t[8] !== r || t[9] !== h || t[10] !== f || t[11] !== v || t[12] !== b || t[13] !== s ? (y = P4t(U0e.Trigger, {
    closeDelay: f,
    content: v,
    contentKey: r,
    targetId: s,
    openDelay: h,
    disabled: b,
    children: n
  }), t[7] = n, t[8] = r, t[9] = h, t[10] = f, t[11] = v, t[12] = b, t[13] = s, t[14] = y) : y = t[14], y;
}
function Bhf(e, t) {
  const n = KMi(6),
    i = h4e(),
    r = DDe();
  let s, o;
  n[0] !== t || n[1] !== e || n[2] !== r || n[3] !== i ? (s = () => {
    if (!i || e === void 0) return;
    const a = {
      nodeId: e,
      parentId: r,
      isOpen: t
    };
    return i.events.emit(Q1n, a), () => {
      t && i.events.emit(Q1n, {
        nodeId: e,
        parentId: r,
        isOpen: !1
      });
    };
  }, o = [i, e, r, t], n[0] = t, n[1] = e, n[2] = r, n[3] = i, n[4] = s, n[5] = o) : (s = n[4], o = n[5]), nEl(s, o);
}
var Q1n,
  YMi,
  L4t = W({
    "menu-layer-tooltip-context.js"() {
      "use strict";

      I(), G5(), sde(), J_t(), cX(), sCs(), Q1n = "submenuOpenChange", YMi = Nhf(null);
    }
  });
function rEl({
  color: e,
  numeric: t,
  size: n,
  truncate: i,
  variant: r,
  weight: s
}) {
  return [MD.base, a6t.root, sEl[n], oEl[s], r === "code" ? MD.variantCode : null, e ? aEl[e] : null, t ? MD.numeric : null, i === "start" ? MD.truncateStart : null, i === "end" ? Ovt.root : null];
}
var MD,
  sEl,
  oEl,
  aEl,
  cEl = W({
    "text.stylex.js"() {
      "use strict";

      I(), cG(), MD = {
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
      }, sEl = {
        xs: ofs.root,
        sm: zV.root,
        md: qY.root,
        lg: ZEi.root,
        xl: afs.root,
        "2xl": cfs.root,
        "3xl": Jdl.root,
        inherit: MD.sizeInherit
      }, oEl = {
        regular: MD.weightRegular,
        medium: MD.weightMedium,
        semibold: MD.weightSemibold,
        bold: MD.weightBold
      }, aEl = {
        primary: MD.colorPrimary,
        secondary: MD.colorSecondary,
        tertiary: MD.colorTertiary,
        quaternary: MD.colorQuaternary,
        active: MD.colorActive,
        focused: MD.colorFocused,
        red: MD.colorRed,
        "red-secondary": MD.colorRedSecondary,
        yellow: MD.colorYellow,
        "yellow-secondary": MD.colorYellowSecondary,
        green: MD.colorGreen,
        "green-secondary": MD.colorGreenSecondary,
        magenta: MD.colorMagenta,
        "magenta-secondary": MD.colorMagentaSecondary,
        cyan: MD.colorCyan,
        "cyan-secondary": MD.colorCyanSecondary,
        orange: MD.colorOrange,
        "orange-secondary": MD.colorOrangeSecondary
      };
    }
  });
import { jsxs as Uhf, Fragment as $hf, jsx as Hhf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Whf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $s(e) {
  const t = Whf(47);
  let n, i, r, s, o, a, c, l, u, h, p, g, f;
  t[0] !== e ? ({
    as: u,
    variant: h,
    size: p,
    weight: g,
    color: r,
    truncate: f,
    numeric: s,
    children: n,
    rootStyle: c,
    className: i,
    style: l,
    ref: a,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13]);
  const v = u === void 0 ? "span" : u,
    b = h === void 0 ? "default" : h,
    y = p === void 0 ? "md" : p,
    w = g === void 0 ? "regular" : g,
    E = f === !0 ? "end" : f === !1 ? void 0 : f ?? void 0;
  let x, A, M, D;
  if (t[14] !== v || t[15] !== i || t[16] !== r || t[17] !== s || t[18] !== a || t[19] !== c || t[20] !== y || t[21] !== E || t[22] !== b || t[23] !== w) {
    const {
      className: B,
      style: G
    } = Pn(rEl({
      color: r,
      numeric: s,
      size: y,
      truncate: E,
      variant: b,
      weight: w
    }), c);
    A = G, x = v, M = a, D = ri("ui-text", B, i), t[14] = v, t[15] = i, t[16] = r, t[17] = s, t[18] = a, t[19] = c, t[20] = y, t[21] = E, t[22] = b, t[23] = w, t[24] = x, t[25] = A, t[26] = M, t[27] = D;
  } else x = t[24], A = t[25], M = t[26], D = t[27];
  let L;
  t[28] !== l || t[29] !== A ? (L = {
    ...A,
    ...l
  }, t[28] = l, t[29] = A, t[30] = L) : L = t[30];
  const O = s || void 0;
  let F;
  t[31] !== n || t[32] !== E ? (F = E === "start" ? Uhf($hf, {
    children: ["\u2066", n, "\u2069"]
  }) : n, t[31] = n, t[32] = E, t[33] = F) : F = t[33];
  let H;
  return t[34] !== x || t[35] !== r || t[36] !== o || t[37] !== y || t[38] !== M || t[39] !== D || t[40] !== L || t[41] !== O || t[42] !== F || t[43] !== E || t[44] !== b || t[45] !== w ? (H = Hhf(x, {
    ref: M,
    className: D,
    style: L,
    "data-variant": b,
    "data-size": y,
    "data-weight": w,
    "data-color": r,
    "data-truncate": E,
    "data-numeric": O,
    ...o,
    children: F
  }), t[34] = x, t[35] = r, t[36] = o, t[37] = y, t[38] = M, t[39] = D, t[40] = L, t[41] = O, t[42] = F, t[43] = E, t[44] = b, t[45] = w, t[46] = H) : H = t[46], H;
}
var mw = W({
  "Text.js"() {
    "use strict";

    I(), Ac(), Tf(), cEl();
  }
});
import * as lEl from "./react-runtime/react/esm-index-production.js";
function XMi(e) {
  const t = lEl.useContext(ZMi);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: TooltipRootContext is missing. Tooltip parts must be placed within <Tooltip.Root>." : G_(72));
  return t;
}
var ZMi,
  J1n = W({
    "TooltipRootContext.js"() {
      I(), Ey(), ZMi = lEl.createContext(void 0), process.env.NODE_ENV !== "production" && (ZMi.displayName = "TooltipRootContext");
    }
  });
import * as Ghf from "./react-runtime/react/esm-index-production.js";
function jhf() {
  const e = new L0e(),
    t = new K1n(Object.freeze(uEl(void 0, e)), Object.freeze(dEl(e)), lCs);
  return Object.assign(t, {
    setOpen: Bw,
    cancelPendingOpen: Bw
  });
}
function uEl(e, t, n, i = !1) {
  return {
    ...z0n(t, n, i),
    disabled: !1,
    instantType: void 0,
    isInstantPhase: !1,
    trackCursorAxis: "none",
    disableHoverablePopup: !1,
    openChangeReason: null,
    closeOnClick: !0,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...e
  };
}
function dEl(e) {
  return {
    popupRef: Ghf.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerElements: e
  };
}
var hEl,
  pEl,
  mEl,
  lCs,
  gEl,
  fEl = W({
    "TooltipStore.js"() {
      I(), e0(), Zy(), OMi(), K0n(), Q6e(), d4t(), W5(), i_(), hEl = Object.defineProperty, pEl = (e, t, n) => t in e ? hEl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, mEl = (e, t, n) => pEl(e, typeof t != "symbol" ? t + "" : t, n), lCs = {
        ...p4t,
        disabled: e => e.disabled,
        instantType: e => e.instantType,
        isInstantPhase: e => e.isInstantPhase,
        trackCursorAxis: e => e.trackCursorAxis,
        disableHoverablePopup: e => e.disableHoverablePopup,
        lastOpenChangeReason: e => e.openChangeReason,
        closeOnClick: e => e.closeOnClick,
        closeDelay: e => e.closeDelay,
        adaptiveOrigin: e => e.adaptiveOrigin
      }, gEl = class extends kDe {
        constructor(e, t, n) {
          const i = new L0e();
          super(uEl(e, i, t, n), dEl(i), lCs), mEl(this, "setOpen", (r, s) => {
            Nkl(this, r, s, {
              extraState: {
                openChangeReason: s.reason
              }
            });
          });
        }
        cancelPendingOpen(e) {
          this.state.floatingRootContext.dispatchOpenChange(!1, ih(r_e, e));
        }
      };
    }
  });
import * as uCs from "./react-runtime/react/esm-index-production.js";
import { jsxs as Vhf, jsx as vEl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qhf({
  store: e,
  disabled: t,
  trackCursorAxis: n
}) {
  const i = e.useState("floatingRootContext"),
    r = N_t(i, {
      enabled: !t,
      referencePress: () => e.select("closeOnClick")
    }),
    s = Yaf(i, {
      enabled: !t && n !== "none",
      axis: n === "none" ? void 0 : n
    }),
    o = uCs.useMemo(() => QU(s.reference, r.reference), [s.reference, r.reference]);
  return V0n(e, {
    activeTriggerProps: o,
    inactiveTriggerProps: o,
    popupProps: r.floating ?? BE
  }), null;
}