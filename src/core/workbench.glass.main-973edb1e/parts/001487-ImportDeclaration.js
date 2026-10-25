import { jsx as Dae, jsxs as tEn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pmk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mmk(t) {
  switch (t) {
    case "success":
      return nEn.success;
    case "error":
      return nEn.error;
    case "warning":
      return nEn.warning;
    case "info":
      return nEn.info;
    case "default":
      return null;
  }
}
function fmk(t) {
  switch (t) {
    case "success":
      return Dae($t, {
        name: "check-circle",
        color: "green",
        size: "base"
      });
    case "error":
      return Dae($t, {
        name: "exclamation-circle",
        color: "red",
        size: "base"
      });
    case "warning":
      return Dae($t, {
        name: "exclamation-triangle",
        color: "yellow",
        size: "base"
      });
    case "info":
      return Dae($t, {
        name: "i-circle",
        color: "secondary",
        size: "base"
      });
    default:
      return Dae($t, {
        name: "i-circle",
        color: "secondary",
        size: "base"
      });
  }
}
function gmk(t) {
  const e = pmk(50),
    {
      title: n,
      wrapTitle: i,
      description: r,
      variant: s,
      icon: o,
      action: a,
      inlineAction: l,
      secondaryAction: c,
      closable: u,
      source: d,
      onDismiss: h
    } = t,
    p = i === void 0 ? !1 : i,
    f = s === void 0 ? "default" : s,
    g = u === void 0 ? !0 : u,
    _ = o !== void 0 || f !== "default";
  let b;
  e[0] !== o || e[1] !== _ || e[2] !== f ? (b = _ ? o ?? fmk(f) : null, e[0] = o, e[1] = _, e[2] = f, e[3] = b) : b = e[3];
  const y = b,
    S = n === "" ? null : n,
    k = d === "" ? null : d,
    w = r === "" ? null : r,
    T = S != null || g,
    I = T || k != null || w != null,
    A = a != null || c != null;
  let P;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-h8yej3 ui-b3r6kr ui-67bb7w ui-f1vpex ui-1pkpdue ui-7pqlpz ui-1s928wv ui-1j6awrg ui-1m1drc7 ui-nbfe2x ui-1xrz1ek ui-17cx49 ui-itxdhh ui-1k48kgn ui-ldcgda ui-2q1x1w ui-1xbrt40 ui-1aquc0h ui-xkxylk ui-rjyh25"
  }, e[4] = P) : P = e[4];
  const M = P;
  let N;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (N = {
    className: "ui-78zum5 ui-1q0g3np ui-1cy8zhl ui-ehausa ui-15wvsb0"
  }, e[5] = N) : N = e[5];
  const O = N;
  let U;
  e[6] !== f ? (U = yn(nEn.base, mmk(f)), e[6] = f, e[7] = U) : U = e[7];
  const j = U;
  let $;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    0: {
      className: "ui-78zum5 ui-dt5ytf ui-98rzlu ui-euugli ui-1oot3zn"
    },
    1: {
      className: "ui-78zum5 ui-dt5ytf ui-98rzlu ui-euugli ui-ehausa"
    }
  }, e[8] = $) : $ = e[8];
  const H = $[(k == null && w == null) << 0];
  let W;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (W = {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-11twubx"
  }, e[9] = W) : W = e[9];
  const z = W;
  let K;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    0: {
      className: "ui-78zum5 ui-1q0g3np ui-1cy8zhl ui-ehausa ui-4jlmx6 ui-euugli"
    },
    1: {
      className: "ui-78zum5 ui-1q0g3np ui-ehausa ui-4jlmx6 ui-euugli ui-6s0dn4"
    }
  }, e[10] = K) : K = e[10];
  const G = K[(l != null) << 0];
  let Y;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
    className: "ui-78zum5 ui-6s0dn4 ui-98rzlu ui-euugli ui-4jlmx6 ui-1ja60sm"
  }, e[11] = Y) : Y = e[11];
  const Q = Y;
  let X;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (X = {
    className: "ui-1lliihq ui-98rzlu ui-euugli ui-1wd3ewq ui-1ja60sm"
  }, e[12] = X) : X = e[12];
  const ee = X;
  let te;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (te = yr({
    rootClass: "ui-toast-title",
    stylexStyles: [LW.root, AYr.title]
  }), e[13] = te) : te = e[13];
  const ie = te;
  let re;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (re = yn(j8.root, AYr.source), e[14] = re) : re = e[14];
  const se = re;
  let oe;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (oe = yn(LW.root, AYr.description), e[15] = oe) : oe = e[15];
  const le = oe;
  let ce;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (ce = {
    className: "ui-78zum5 ui-6s0dn4 ui-1nhvcw1 ui-ehausa"
  }, e[16] = ce) : ce = e[16];
  const ae = ce;
  let de;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (de = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-ek66a6 ui-1q5geii ui-1d2a5kk ui-o5v014"
  }, e[17] = de) : de = e[17];
  const ue = de;
  let pe;
  e[18] !== y || e[19] !== j || e[20] !== _ || e[21] !== f ? (pe = _ && Dae("div", {
    className: j.className,
    "data-variant": f,
    style: j.style,
    children: y
  }), e[18] = y, e[19] = j, e[20] = _, e[21] = f, e[22] = pe) : pe = e[22];
  let me;
  e[23] !== g || e[24] !== w || e[25] !== l || e[26] !== h || e[27] !== I || e[28] !== T || e[29] !== k || e[30] !== S || e[31] !== G || e[32] !== p ? (me = I && tEn("div", {
    className: z.className,
    style: z.style,
    children: [T && tEn("div", {
      className: G.className,
      style: G.style,
      children: [Dae("div", {
        className: Q.className,
        style: Q.style,
        children: typeof S == "string" ? Dae(Jt, {
          size: "md",
          weight: "medium",
          color: "primary",
          truncate: !p && l == null,
          className: ie.className,
          style: ie.style,
          children: S
        }) : Dae("div", {
          className: ee.className,
          style: ee.style,
          children: S
        })
      }), l != null && Dae(Fn, {
        variant: "secondary",
        size: "md",
        rootStyle: fYp.base,
        onClick: () => {
          l.onClick(), h();
        },
        children: l.label
      }), g && Dae(co, {
        icon: "x",
        rounded: !0,
        size: "sm",
        variant: "ghost",
        "aria-label": "Close toast",
        onClick: h
      })]
    }), k != null && Dae(Jt, {
      size: "sm",
      weight: "regular",
      color: "tertiary",
      className: se.className,
      style: se.style,
      children: k
    }), typeof w == "string" ? Dae(Jt, {
      size: "sm",
      weight: "regular",
      color: "secondary",
      className: le.className,
      style: le.style,
      children: w
    }) : w]
  }), e[23] = g, e[24] = w, e[25] = l, e[26] = h, e[27] = I, e[28] = T, e[29] = k, e[30] = S, e[31] = G, e[32] = p, e[33] = me) : me = e[33];
  let fe;
  e[34] !== a || e[35] !== h || e[36] !== c || e[37] !== A ? (fe = A && tEn("div", {
    className: ae.className,
    style: ae.style,
    children: [a && Dae(Fn, {
      variant: "secondary",
      size: "md",
      onClick: () => {
        a.onClick(), h();
      },
      children: a.label
    }), c && tEn(Fn, {
      variant: "text",
      size: "md",
      onClick: () => {
        c.onClick(), h();
      },
      children: [c.label, c.icon !== void 0 && Dae("span", {
        className: ue.className,
        style: ue.style,
        children: c.icon
      })]
    })]
  }), e[34] = a, e[35] = h, e[36] = c, e[37] = A, e[38] = fe) : fe = e[38];
  let be;
  e[39] !== H.className || e[40] !== H.style || e[41] !== me || e[42] !== fe ? (be = tEn("div", {
    className: H.className,
    style: H.style,
    children: [me, fe]
  }), e[39] = H.className, e[40] = H.style, e[41] = me, e[42] = fe, e[43] = be) : be = e[43];
  let ge;
  e[44] !== pe || e[45] !== be ? (ge = tEn("div", {
    className: O.className,
    style: O.style,
    children: [pe, be]
  }), e[44] = pe, e[45] = be, e[46] = ge) : ge = e[46];
  let _e;
  return e[47] !== ge || e[48] !== f ? (_e = Dae("div", {
    className: M.className,
    "data-variant": f,
    style: M.style,
    children: ge
  }), e[47] = ge, e[48] = f, e[49] = _e) : _e = e[49], _e;
}
var nEn,
  fYp,
  AYr,
  vmk = L({
    "ToastContent.js"() {
      "use strict";

      E(), Za(), $8(), Sw(), xd(), nL(), Ob(), Zu(), nEn = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kLWn49: "ui-o5v014",
          k3aq6I: "ui-avs3du",
          kMwMTN: "ui-1mh7f6w",
          $$css: !0
        },
        success: {
          kMwMTN: "ui-1w5rjie",
          $$css: !0
        },
        error: {
          kMwMTN: "ui-1jh5svw",
          $$css: !0
        },
        warning: {
          kMwMTN: "ui-1izesbo",
          $$css: !0
        },
        info: {
          kMwMTN: "ui-1d0l12",
          $$css: !0
        }
      }, fYp = {
        base: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, AYr = {
        title: {
          kMwMTN: "ui-1wd3ewq",
          kogj98: "ui-1ghz6dp",
          $$css: !0
        },
        source: {
          kMwMTN: "ui-4b2ntj",
          kogj98: "ui-1ghz6dp",
          $$css: !0
        },
        description: {
          kMwMTN: "ui-19aaqeu",
          kogj98: "ui-1ghz6dp",
          $$css: !0
        }
      };
    }
  });
import { jsx as gYp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _mk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vYp(t) {
  const e = _mk(9),
    {
      position: n,
      visibleToasts: i,
      expand: r,
      gap: s,
      offset: o,
      theme: a,
      duration: l
    } = t,
    c = n === void 0 ? "bottom-right" : n,
    u = i === void 0 ? 4 : i,
    d = r === void 0 ? !0 : r,
    h = s === void 0 ? 12 : s,
    p = o === void 0 ? 16 : o,
    f = a === void 0 ? "dark" : a,
    g = l === void 0 ? 5e3 : l;
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "ui-1acoasx ui-1699vnq ui-hz121h ui-1ett6ip"
  }, e[0] = _) : _ = e[0];
  const b = _;
  let y;
  return e[1] !== g || e[2] !== d || e[3] !== h || e[4] !== p || e[5] !== c || e[6] !== f || e[7] !== u ? (y = gYp(mYp, {
    position: c,
    visibleToasts: u,
    expand: d,
    gap: h,
    offset: p,
    className: b.className,
    style: b.style,
    theme: f,
    duration: g
  }), e[1] = g, e[2] = d, e[3] = h, e[4] = p, e[5] = c, e[6] = f, e[7] = u, e[8] = y) : y = e[8], y;
}
function bmk(t) {
  return typeof t == "string" ? {
    title: t
  } : t;
}
function ymk(t) {
  return typeof t == "string" ? {
    title: t
  } : t;
}
function _Yp(t, e) {
  const {
      duration: n,
      id: i,
      onDismiss: r
    } = t,
    s = yr({
      rootClass: "ui-toast-wrapper",
      stylexStyles: bYp.base
    });
  return wki.custom(o => gYp(gmk, {
    ...t,
    variant: e ?? t.variant,
    toastId: o,
    onDismiss: () => {
      r?.(), wki.dismiss(o);
    }
  }), {
    ...(i !== void 0 ? {
      id: i
    } : {}),
    duration: n,
    unstyled: !0,
    className: s.className,
    style: s.style
  });
}
function RYr(t, e) {
  const n = ymk(e);
  return _Yp(n, t);
}
var bYp,
  iCt,
  Smk = L({
    "Toast.js"() {
      "use strict";

      E(), hmk(), vmk(), Zu(), bYp = {
        base: {
          kmVPX3: "ui-1717udv",
          kWkggS: "ui-jbqb8w",
          kMzoRj: "ui-c342km",
          ksu8eU: "ui-ng3xce",
          kVAM5u: "ui-9r1u3d",
          kGVxlE: "ui-1gnnqk1",
          kaIpWk: "ui-2u8bby",
          kfzvcC: "ui-67bb7w",
          kzqmXN: "ui-1bl4301",
          $$css: !0
        }
      }, iCt = Object.assign(t => {
        const e = bmk(t);
        return _Yp(e);
      }, {
        success: t => RYr("success", t),
        error: t => RYr("error", t),
        warning: t => RYr("warning", t),
        info: t => RYr("info", t),
        dismiss: t => {
          wki.dismiss(t);
        },
        dismissAll: () => {
          wki.dismiss();
        }
      });
    }
  });
import { jsx as CFe, jsxs as kmk, Fragment as yYp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as iEn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as wmk, use as Cki, useId as S7a, useRef as SYp, useState as Cmk, useLayoutEffect as kYp, Children as Tmk, isValidElement as Emk, cloneElement as Imk } from "./react-runtime/react/esm-index-production.js";
function jGt(t) {
  const e = iEn(21),
    {
      children: n,
      placement: i,
      offset: r,
      openDelay: s,
      closeDelay: o,
      sameAxisOnly: a,
      disabled: l,
      maxWidth: c,
      onOpenChange: u
    } = t,
    d = i === void 0 ? B1n : i,
    h = r === void 0 ? 8 : r,
    p = a === void 0 ? !1 : a,
    f = l === void 0 ? !1 : l,
    g = Cki(LOr),
    _ = g?.open ?? s ?? rpi,
    b = g?.close ?? o ?? gWe;
  let y;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (y = KRh(), e[0] = y) : y = e[0];
  const S = y,
    k = S7a(),
    w = SYp(null),
    [T, I] = Cmk(!1),
    A = Cki(V1n);
  let P;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (P = G => {
    w.current = G, I(!1);
  }, e[1] = P) : P = e[1];
  const M = P;
  let N;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (N = G => {
    w.current === G && (I(!0), S.close(), w.current = null);
  }, e[2] = N) : N = e[2];
  const O = N;
  let U;
  e[3] !== u ? (U = G => {
    G || (w.current = null), u?.(G);
  }, e[3] = u, e[4] = U) : U = e[4];
  const j = U,
    $ = A || T;
  let H;
  e[5] !== k || e[6] !== b || e[7] !== _ ? (H = {
    handle: S,
    openDelay: _,
    closeDelay: b,
    markTriggerActive: M,
    closeIfTriggerActive: O,
    descriptionId: k
  }, e[5] = k, e[6] = b, e[7] = _, e[8] = H) : H = e[8];
  const W = H;
  let z;
  e[9] !== f || e[10] !== j || e[11] !== c || e[12] !== h || e[13] !== d || e[14] !== p || e[15] !== $ ? (z = CFe(xmk, {
    disabled: f,
    handle: S,
    offset: h,
    onOpenChange: j,
    placement: d,
    sameAxisOnly: p,
    maxWidth: c,
    suppressPopup: $
  }), e[9] = f, e[10] = j, e[11] = c, e[12] = h, e[13] = d, e[14] = p, e[15] = $, e[16] = z) : z = e[16];
  let K;
  return e[17] !== n || e[18] !== W || e[19] !== z ? (K = kmk(Tki.Provider, {
    value: W,
    children: [n, z]
  }), e[17] = n, e[18] = W, e[19] = z, e[20] = K) : K = e[20], K;
}
function xmk(t) {
  const e = iEn(11),
    {
      handle: n,
      placement: i,
      offset: r,
      sameAxisOnly: s,
      disabled: o,
      maxWidth: a,
      suppressPopup: l,
      onOpenChange: c
    } = t,
    u = eL(),
    d = fWe(i, r, s),
    h = o || l;
  let p;
  e[0] !== n || e[1] !== a || e[2] !== u || e[3] !== d || e[4] !== l ? (p = g => {
    const {
      payload: _
    } = g;
    return l || _?.content === null || _?.content === void 0 ? null : CFe(Rmk, {
      align: d.align,
      alignOffset: d.alignOffset,
      collisionAvoidance: d.collisionAvoidance,
      handle: n,
      payload: _,
      portalRoot: u,
      positionMethod: d.positionMethod,
      side: d.side,
      sideOffset: d.sideOffset,
      maxWidth: a
    });
  }, e[0] = n, e[1] = a, e[2] = u, e[3] = d, e[4] = l, e[5] = p) : p = e[5];
  let f;
  return e[6] !== n || e[7] !== c || e[8] !== h || e[9] !== p ? (f = CFe(Bpi, {
    disabled: h,
    disableHoverablePopup: !0,
    handle: n,
    onOpenChange: c,
    children: p
  }), e[6] = n, e[7] = c, e[8] = h, e[9] = p, e[10] = f) : f = e[10], f;
}
function Amk(t) {
  const e = iEn(5),
    {
      content: n,
      popupRef: i
    } = t;
  let r, s;
  e[0] !== i ? (r = () => {
    i.current !== null && (i.current.scrollTop = 0);
  }, s = [i], e[0] = i, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), kYp(r, s);
  let o;
  return e[3] !== n ? (o = typeof n == "function" ? n() : n, e[3] = n, e[4] = o) : o = e[4], o;
}
function Rmk(t) {
  const e = iEn(26),
    {
      payload: n,
      handle: i,
      portalRoot: r,
      maxWidth: s,
      side: o,
      align: a,
      sideOffset: l,
      alignOffset: c,
      collisionAvoidance: u,
      positionMethod: d
    } = t,
    h = Cki(Tki)?.descriptionId,
    p = SYp(null),
    f = Ida(i, n.triggerId);
  let g;
  e[0] !== f ? (g = N => {
    p.current = N;
    const O = f(N);
    if (N !== null) return () => {
      p.current === N && (p.current = null), O?.();
    };
  }, e[0] = f, e[1] = g) : g = e[1];
  const _ = g;
  let b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = Hit(Ica), e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (S = yn(ujt, Xhi, xca, wYp.base, pWe), e[3] = S) : S = e[3];
  const k = S,
    w = r ?? void 0;
  let T;
  e[4] !== s ? (T = s !== void 0 ? {
    ...k.style,
    maxWidth: s
  } : k.style, e[4] = s, e[5] = T) : T = e[5];
  let I;
  e[6] !== n.content || e[7] !== n.contentKey ? (I = CFe(Amk, {
    content: n.content,
    popupRef: p
  }, n.contentKey), e[6] = n.content, e[7] = n.contentKey, e[8] = I) : I = e[8];
  let A;
  e[9] !== h || e[10] !== n.ariaLabel || e[11] !== _ || e[12] !== T || e[13] !== I ? (A = CFe(NOr, {
    "aria-label": n.ariaLabel,
    className: k.className,
    "data-component": "tooltip-popup",
    id: h,
    ref: _,
    role: "tooltip",
    style: T,
    children: I
  }), e[9] = h, e[10] = n.ariaLabel, e[11] = _, e[12] = T, e[13] = I, e[14] = A) : A = e[14];
  let P;
  e[15] !== a || e[16] !== c || e[17] !== u || e[18] !== d || e[19] !== o || e[20] !== l || e[21] !== A ? (P = CFe(DOr, {
    align: a,
    alignOffset: c,
    className: y.className,
    collisionAvoidance: u,
    collisionPadding: 8,
    positionMethod: d,
    side: o,
    sideOffset: l,
    style: y.style,
    children: A
  }), e[15] = a, e[16] = c, e[17] = u, e[18] = d, e[19] = o, e[20] = l, e[21] = A, e[22] = P) : P = e[22];
  let M;
  return e[23] !== w || e[24] !== P ? (M = CFe(POr, {
    container: w,
    children: P
  }), e[23] = w, e[24] = P, e[25] = M) : M = e[25], M;
}
function Pmk(t) {
  const e = iEn(49);
  let n, i, r, s, o, a, l, c, u, d, h, p, f;
  e[0] !== t ? ({
    handle: a,
    children: i,
    content: s,
    contentKey: o,
    disabled: p,
    openDelay: h,
    closeDelay: r,
    "aria-label": n,
    id: l,
    onMouseEnter: u,
    onFocus: c,
    onPotentialActivate: d,
    ...f
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13]);
  const g = p === void 0 ? !1 : p,
    _ = S7a(),
    b = l ?? _,
    y = Cki(Tki)?.descriptionId;
  let S, k;
  e[14] !== i ? (S = Tmk.only(i), k = Emk(S), e[14] = i, e[15] = S, e[16] = k) : (S = e[15], k = e[16]);
  const w = k;
  let T;
  e[17] !== u || e[18] !== d || e[19] !== b ? (T = z => {
    d?.(b), u?.(z);
  }, e[17] = u, e[18] = d, e[19] = b, e[20] = T) : T = e[20];
  const I = T;
  let A;
  e[21] !== c || e[22] !== d || e[23] !== b ? (A = z => {
    d?.(b), c?.(z);
  }, e[21] = c, e[22] = d, e[23] = b, e[24] = A) : A = e[24];
  const P = A,
    M = w ? S.props.ref : void 0;
  let N;
  e[25] !== M ? (N = z => Mmk(M, z), e[25] = M, e[26] = N) : N = e[26];
  const O = N,
    U = o ?? b;
  let j;
  e[27] !== n || e[28] !== s || e[29] !== U || e[30] !== b ? (j = {
    ariaLabel: n,
    content: s,
    contentKey: U,
    triggerId: b
  }, e[27] = n, e[28] = s, e[29] = U, e[30] = b, e[31] = j) : j = e[31];
  const $ = j;
  if (!w) {
    let z;
    return e[32] !== i ? (z = CFe(yYp, {
      children: i
    }), e[32] = i, e[33] = z) : z = e[33], z;
  }
  let H;
  e[34] !== S || e[35] !== y ? (H = (z, K) => {
    const G = zj(z, S.props, {
      ref: z.ref
    });
    return K.open && y !== void 0 && (G["aria-describedby"] = [G["aria-describedby"], y].filter(Boolean).join(" ")), Imk(S, G);
  }, e[34] = S, e[35] = y, e[36] = H) : H = e[36];
  let W;
  return e[37] !== O || e[38] !== r || e[39] !== g || e[40] !== a || e[41] !== P || e[42] !== I || e[43] !== h || e[44] !== $ || e[45] !== H || e[46] !== b || e[47] !== f ? (W = CFe(AOr, {
    ...f,
    closeDelay: r,
    delay: h,
    disabled: g,
    handle: a,
    id: b,
    onFocus: P,
    onMouseEnter: I,
    payload: $,
    ref: O,
    render: H
  }), e[37] = O, e[38] = r, e[39] = g, e[40] = a, e[41] = P, e[42] = I, e[43] = h, e[44] = $, e[45] = H, e[46] = b, e[47] = f, e[48] = W) : W = e[48], W;
}
function Mmk(t, e) {
  if (typeof t == "function") return t(e);
  t != null && (t.current = e);
}
function Dmk(t) {
  const e = iEn(26);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    children: i,
    content: s,
    disabled: l,
    openDelay: a,
    closeDelay: r,
    "aria-label": n,
    id: o,
    ...c
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = l === void 0 ? !1 : l,
    d = Cki(Tki),
    h = S7a(),
    p = o ?? h;
  let f, g;
  if (e[9] !== d || e[10] !== p ? (f = () => {
    if (d == null) return;
    const S = d.closeIfTriggerActive;
    return () => {
      S(p);
    };
  }, g = [d, p], e[9] = d, e[10] = p, e[11] = f, e[12] = g) : (f = e[11], g = e[12]), kYp(f, g), d == null) {
    let S;
    return e[13] !== i ? (S = CFe(yYp, {
      children: i
    }), e[13] = i, e[14] = S) : S = e[14], S;
  }
  const _ = r ?? d.closeDelay ?? gWe,
    b = a ?? d.openDelay ?? rpi;
  let y;
  return e[15] !== n || e[16] !== i || e[17] !== s || e[18] !== u || e[19] !== d.handle || e[20] !== d.markTriggerActive || e[21] !== _ || e[22] !== b || e[23] !== p || e[24] !== c ? (y = CFe(Pmk, {
    ...c,
    "aria-label": n,
    closeDelay: _,
    content: s,
    disabled: u,
    handle: d.handle,
    id: p,
    onPotentialActivate: d.markTriggerActive,
    openDelay: b,
    children: i
  }), e[15] = n, e[16] = i, e[17] = s, e[18] = u, e[19] = d.handle, e[20] = d.markTriggerActive, e[21] = _, e[22] = b, e[23] = p, e[24] = c, e[25] = y) : y = e[25], y;
}
var wYp,
  Tki,
  Nmk = L({
    "tooltip-layer.js"() {
      "use strict";

      E(), Za(), mWe(), d_e(), xhe(), xda(), Cjt(), ikt(), XRh(), gB(), MRh(), zRh(), qRh(), $Rh(), xoe(), FRh(), wYp = {
        base: {
          kfSwDN: "ui-87ps6o",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, Tki = wmk(null), (function (t) {
        t.Trigger = Dmk;
      })(jGt || (jGt = {}));
    }
  });
function rCt(t) {
  const e = {};
  for (const n of sJ) {
    const i = t[n],
      r = $z(n);
    e[r] = i;
  }
  return e;
}
var sJ,
  k7a,
  PYr,
  $Gt = L({
    "shared.js"() {
      "use strict";

      E(), ykt(), sJ = ["sidebar", "chrome", "editor", "base", "accent", "accentForegroundBright", "onPrimary", "brand", "focus", "success", "successFill", "successFillHover", "successFillPressed", "successFillBright", "successForeground", "successForegroundHover", "successForegroundBright", "warn", "warnFill", "warnFillHover", "warnFillPressed", "warnFillBright", "warnForeground", "warnForegroundHover", "warnForegroundBright", "danger", "dangerFill", "dangerFillHover", "dangerFillPressed", "dangerFillBright", "dangerForeground", "dangerForegroundHover", "dangerForegroundBright", "added", "addedForegroundBright", "modified", "modifiedForegroundBright", "removed", "removedForegroundBright", "untracked", "untrackedForegroundBright", "terminalAnsiBlack", "terminalAnsiRed", "terminalAnsiYellow", "terminalAnsiGreen", "terminalAnsiCyan", "terminalAnsiBlue", "terminalAnsiMagenta", "terminalAnsiWhite", "terminalAnsiBrightBlack", "terminalAnsiBrightRed", "terminalAnsiBrightYellow", "terminalAnsiBrightGreen", "terminalAnsiBrightCyan", "terminalAnsiBrightBlue", "terminalAnsiBrightMagenta", "terminalAnsiBrightWhite", "red", "redFill", "redFillHover", "redFillPressed", "redFillBright", "redForeground", "redForegroundHover", "redForegroundBright", "orange", "orangeFill", "orangeFillHover", "orangeFillPressed", "orangeFillBright", "orangeForeground", "orangeForegroundHover", "orangeForegroundBright", "yellow", "yellowFill", "yellowFillHover", "yellowFillPressed", "yellowFillBright", "yellowForeground", "yellowForegroundHover", "yellowForegroundBright", "green", "greenFill", "greenFillHover", "greenFillPressed", "greenFillBright", "greenForeground", "greenForegroundHover", "greenForegroundBright", "cyan", "cyanFill", "cyanFillHover", "cyanFillPressed", "cyanFillBright", "cyanForeground", "cyanForegroundHover", "cyanForegroundBright", "blue", "blueFill", "blueFillHover", "blueFillPressed", "blueFillBright", "blueForeground", "blueForegroundHover", "blueForegroundBright", "magenta", "magentaFill", "magentaFillHover", "magentaFillPressed", "magentaFillBright", "magentaForeground", "magentaForegroundHover", "magentaForegroundBright", "purple", "purpleFill", "purpleFillHover", "purpleFillPressed", "purpleFillBright", "purpleForeground", "purpleForegroundHover", "purpleForegroundBright", "brown", "brownFill", "brownFillHover", "brownFillPressed", "brownFillBright", "brownForeground", "brownForegroundHover", "brownForegroundBright", "diffAddedLineBackground", "diffAddedTextBackground", "diffRemovedLineBackground", "diffRemovedTextBackground"], k7a = {
        onPrimary: "actionLabel"
      }, PYr = {
        accentForegroundBright: "accent",
        addedForegroundBright: "added",
        modifiedForegroundBright: "modified",
        removedForegroundBright: "removed",
        untrackedForegroundBright: "untracked",
        successFill: "success",
        successFillHover: "success",
        successFillPressed: "success",
        successFillBright: "success",
        successForeground: "success",
        successForegroundHover: "success",
        successForegroundBright: "success",
        warnFill: "warn",
        warnFillHover: "warn",
        warnFillPressed: "warn",
        warnFillBright: "warn",
        warnForeground: "warn",
        warnForegroundHover: "warn",
        warnForegroundBright: "warn",
        dangerFill: "danger",
        dangerFillHover: "danger",
        dangerFillPressed: "danger",
        dangerFillBright: "danger",
        dangerForeground: "danger",
        dangerForegroundHover: "danger",
        dangerForegroundBright: "danger",
        blueFill: "blue",
        blueFillHover: "blue",
        blueFillPressed: "blue",
        blueFillBright: "blue",
        blueForeground: "blue",
        blueForegroundHover: "blue",
        blueForegroundBright: "blue",
        redFill: "red",
        redFillHover: "red",
        redFillPressed: "red",
        redFillBright: "red",
        redForeground: "red",
        redForegroundHover: "red",
        redForegroundBright: "red",
        orangeFill: "orange",
        orangeFillHover: "orange",
        orangeFillPressed: "orange",
        orangeFillBright: "orange",
        orangeForeground: "orange",
        orangeForegroundHover: "orange",
        orangeForegroundBright: "orange",
        yellowFill: "yellow",
        yellowFillHover: "yellow",
        yellowFillPressed: "yellow",
        yellowFillBright: "yellow",
        yellowForeground: "yellow",
        yellowForegroundHover: "yellow",
        yellowForegroundBright: "yellow",
        greenFill: "green",
        greenFillHover: "green",
        greenFillPressed: "green",
        greenFillBright: "green",
        greenForeground: "green",
        greenForegroundHover: "green",
        greenForegroundBright: "green",
        cyanFill: "cyan",
        cyanFillHover: "cyan",
        cyanFillPressed: "cyan",
        cyanFillBright: "cyan",
        cyanForeground: "cyan",
        cyanForegroundHover: "cyan",
        cyanForegroundBright: "cyan",
        magentaFill: "magenta",
        magentaFillHover: "magenta",
        magentaFillPressed: "magenta",
        magentaFillBright: "magenta",
        magentaForeground: "magenta",
        magentaForegroundHover: "magenta",
        magentaForegroundBright: "magenta",
        purpleFill: "purple",
        purpleFillHover: "purple",
        purpleFillPressed: "purple",
        purpleFillBright: "purple",
        purpleForeground: "purple",
        purpleForegroundHover: "purple",
        purpleForegroundBright: "purple",
        brownFill: "brown",
        brownFillHover: "brown",
        brownFillPressed: "brown",
        brownFillBright: "brown",
        brownForeground: "brown",
        brownForegroundHover: "brown",
        brownForegroundBright: "brown"
      };
    }
  });
function CYp(t) {
  return t.split("-").map((e, n) => n === 0 ? e : e[0].toUpperCase() + e.slice(1)).join("");
}
function Eki(t) {
  return TYp.has(t);
}