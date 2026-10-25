var SWe,
  a2h,
  l2h,
  Q1n,
  BOr,
  Xda,
  c2h,
  Qda,
  u2h,
  jpi = L({
    "kbd.js"() {
      "use strict";

      E(), Za(), Zu(), SWe = {
        base: {
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        },
        inline: {
          k1xSpc: "ui-t0psk2",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          $$css: !0
        },
        sizeSm: {
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-1ja60sm",
          $$css: !0
        },
        sizeMd: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          $$css: !0
        },
        sizeLg: {
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-dod15v",
          $$css: !0
        },
        variantSecondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        variantTertiary: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        variantQuaternary: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, a2h = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-137clkk",
          $$css: !0
        }
      }, l2h = {
        root: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-1u7k74",
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, Q1n = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          krdFHd: "ui-1fqc64z",
          kfmiAY: "ui-s83zq4",
          kT0f0o: "ui-t6ovg4",
          kVL7Gh: "ui-1ru8ea5",
          kLKAdn: "ui-exx8yu",
          kGO01o: "ui-18d9i69",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          kMwMTN: "ui-19aaqeu",
          kWkggS: "ui-flfp0o",
          $$css: !0
        },
        colorTertiary: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        sizeSm: {
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-1ja60sm",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-q08q9o",
          kZKoxP: "ui-jmh96e",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          $$css: !0
        },
        sizeLg: {
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-dod15v",
          $$css: !0
        }
      }, BOr = {
        sizeSm: {
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-80aoqz",
          kZCmMZ: "ui-149t747",
          kwRFfy: "ui-1hcev8z",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-aonyeg",
          kZCmMZ: "ui-ms6hlh",
          kwRFfy: "ui-1msowdo",
          $$css: !0
        },
        sizeLg: {
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-cbmsab",
          kZCmMZ: "ui-1uxnm1j",
          kwRFfy: "ui-spvr14",
          $$css: !0
        }
      }, Xda = new Set(["\u2303", "\u21E7", "\u2325", "\u2318"]), c2h = {
        delete: "Del",
        del: "Del",
        insert: "Ins",
        ins: "Ins",
        pageup: "PgUp",
        pagedown: "PgDn"
      }, Qda = {
        up: "\u2191",
        uparrow: "\u2191",
        down: "\u2193",
        downarrow: "\u2193",
        left: "\u2190",
        leftarrow: "\u2190",
        right: "\u2192",
        rightarrow: "\u2192",
        tab: "\u21E5",
        backspace: "\u232B",
        enter: "\u23CE",
        return: "\u23CE",
        space: "\u2423"
      }, u2h = new Set([...Xda, ...Object.values(Qda)]);
    }
  });
import { jsx as l5e, Fragment as JR1, jsxs as UOr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as d2h } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as e21, isValidElement as t21 } from "./react-runtime/react/esm-index-production.js";
function Cs(t) {
  const e = d2h(47);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S;
  e[0] !== t ? ({
    children: i,
    content: s,
    placement: _,
    offset: d,
    openDelay: g,
    closeDelay: r,
    disabled: a,
    defaultOpen: o,
    open: f,
    "aria-label": n,
    width: S,
    minWidth: u,
    maxWidth: c,
    sameAxisOnly: b,
    onOpenChange: h,
    onOpenChangeComplete: p,
    ref: l,
    ...y
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18]);
  let k, w;
  if (e[19] !== i ? (k = e21.only(i), w = t21(k), e[19] = i, e[20] = k, e[21] = w) : (k = e[20], w = e[21]), !w) {
    let P;
    return e[22] !== i ? (P = l5e(JR1, {
      children: i
    }), e[22] = i, e[23] = P) : P = e[23], P;
  }
  let T;
  e[24] !== k || e[25] !== l || e[26] !== y ? (T = l5e(t2h, {
    ...y,
    ref: l,
    children: k
  }), e[24] = k, e[25] = l, e[26] = y, e[27] = T) : T = e[27];
  let I;
  e[28] !== n || e[29] !== s || e[30] !== c || e[31] !== u || e[32] !== S ? (I = l5e(i2h, {
    ariaLabel: n,
    content: s,
    maxWidth: c,
    minWidth: u,
    width: S
  }), e[28] = n, e[29] = s, e[30] = c, e[31] = u, e[32] = S, e[33] = I) : I = e[33];
  let A;
  return e[34] !== r || e[35] !== o || e[36] !== a || e[37] !== d || e[38] !== h || e[39] !== p || e[40] !== f || e[41] !== g || e[42] !== _ || e[43] !== b || e[44] !== T || e[45] !== I ? (A = UOr(e2h, {
    closeDelay: r,
    defaultOpen: o,
    disabled: a,
    offset: d,
    onOpenChange: h,
    onOpenChangeComplete: p,
    open: f,
    openDelay: g,
    placement: _,
    sameAxisOnly: b,
    children: [T, I]
  }), e[34] = r, e[35] = o, e[36] = a, e[37] = d, e[38] = h, e[39] = p, e[40] = f, e[41] = g, e[42] = _, e[43] = b, e[44] = T, e[45] = I, e[46] = A) : A = e[46], A;
}
function to(t) {
  const e = d2h(26),
    {
      title: n,
      subtitle: i,
      shortcut: r,
      shortcutRows: s,
      layout: o,
      children: a
    } = t,
    l = (s?.length ?? 0) > 0,
    u = (o ?? (n && r && !l ? "inline" : "stacked")) === "inline";
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-193iq5w ui-dj266r ui-1j8vncd"
  }, e[0] = d) : d = e[0];
  const h = d;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-78zum5 ui-dt5ytf ui-137clkk"
  }, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    0: {
      className: "ui-78zum5 ui-1pha0wt ui-euugli ui-j0a0fe"
    },
    1: {
      className: "ui-78zum5 ui-euugli ui-j0a0fe ui-6s0dn4 ui-1qughib ui-1oot3zn"
    }
  }, e[2] = g) : g = e[2];
  const _ = g[!!u << 0];
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-78zum5 ui-euugli ui-j0a0fe ui-6s0dn4 ui-1qughib ui-1oot3zn"
  }, e[3] = b) : b = e[3];
  const y = b;
  let S, k, w;
  if (e[4] !== l || e[5] !== r || e[6] !== s) {
    const N = {
      className: "ui-1wm8ruf ui-4b2ntj ui-ss6m8b ui-jlip5 ui-kyw5k8 ui-2lah0s"
    };
    let O;
    e[10] === Symbol.for("react.memo_cache_sentinel") ? (O = {
      className: "ui-euugli ui-j0a0fe"
    }, e[10] = O) : O = e[10], w = O;
    let U;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (U = {
      className: "ui-78zum5 ui-dt5ytf ui-11twubx"
    }, e[11] = U) : U = e[11];
    const j = U;
    S = h2h(r, N.className, N.style), k = l ? l5e("div", {
      className: j.className,
      style: j.style,
      children: s?.map($ => UOr("div", {
        "data-component": "tooltip-title-row",
        className: y.className,
        "data-inline": !0,
        style: y.style,
        children: [l5e(Jt, {
          size: "md",
          weight: "regular",
          color: "primary",
          children: $.label
        }), h2h($.shortcut, N.className, N.style)]
      }, $.id))
    }) : null, e[4] = l, e[5] = r, e[6] = s, e[7] = S, e[8] = k, e[9] = w;
  } else S = e[7], k = e[8], w = e[9];
  const T = k;
  let I;
  e[12] !== u || e[13] !== S || e[14] !== n || e[15] !== _ || e[16] !== w ? (I = n && UOr("div", {
    "data-component": "tooltip-title-row",
    className: _.className,
    "data-inline": u || void 0,
    style: _.style,
    children: [l5e(Jt, {
      className: w.className,
      color: "primary",
      size: "md",
      style: w.style,
      weight: "regular",
      children: n
    }), u && S]
  }), e[12] = u, e[13] = S, e[14] = n, e[15] = _, e[16] = w, e[17] = I) : I = e[17];
  let A;
  e[18] !== i ? (A = i && l5e(Jt, {
    size: "sm",
    color: "secondary",
    children: i
  }), e[18] = i, e[19] = A) : A = e[19];
  const P = !u && !l && S;
  let M;
  return e[20] !== a || e[21] !== T || e[22] !== I || e[23] !== A || e[24] !== P ? (M = l5e("div", {
    "data-component": "tooltip-content",
    className: h.className,
    style: h.style,
    children: UOr("div", {
      "data-component": "tooltip-body",
      className: f.className,
      style: f.style,
      children: [I, A, T, P, a]
    })
  }), e[20] = a, e[21] = T, e[22] = I, e[23] = A, e[24] = P, e[25] = M) : M = e[25], M;
}
function h2h(t, e, n) {
  return t ? typeof t == "string" ? n21(t) ? l5e(yWe, {
    className: e,
    shortcut: t,
    size: "sm"
  }) : l5e(Jt, {
    className: e,
    size: "sm",
    color: "tertiary",
    style: n,
    children: t
  }) : e ? l5e(Jt, {
    className: e,
    size: "sm",
    color: "tertiary",
    style: n,
    children: t
  }) : t : null;
}
function n21(t) {
  const e = t.trim();
  return e.length === 0 || /\sor\s/i.test(e) ? !1 : /[+\u2303\u21E7\u2325\u2318\u2190\u2192\u2191\u2193\u21E5\u232B\u23CE\u2423]/.test(e) || /^[a-z0-9]$/i.test(e) || /^[^\w\s]$/.test(e) ? !0 : /\b(ctrl|cmd|alt|option|shift|esc|escape|enter|return|tab|delete|del|insert|ins|pgup|pagedown|pgdn|up|down|left|right|space|win|windows|f\d{1,2})\b/i.test(e);
}
var tL = L({
  "tooltip.js"() {
    "use strict";

    E(), Ob(), NR1(), jpi(), (function (t) {
      t.Root = e2h, t.Trigger = t2h, t.Popup = DR1;
    })(Cs || (Cs = {}));
  }
});
import { jsx as rkt, Fragment as i21, jsxs as r21 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as p2h } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Zda, useId as s21, Children as o21, isValidElement as a21 } from "./react-runtime/react/esm-index-production.js";
function m2h(t) {
  return [...t.querySelectorAll(g2h)].filter(e => e.tabIndex >= 0 && !e.hasAttribute("disabled") && e.closest("[inert]") === null);
}
function l21(t, e) {
  if (e === null || !("relatedTarget" in t)) return !1;
  const n = t.relatedTarget;
  return n !== null && typeof n.nodeType == "number" ? e.contains(n) : !1;
}
function c21(t) {
  const e = p2h(81),
    {
      ariaLabel: n,
      labelledBy: i,
      close: r,
      onKeyDown: s,
      popupRef: o,
      content: a,
      contentStyle: l,
      isOpen: c,
      maxHeight: u,
      maxWidth: d,
      offset: h,
      placement: p,
      sameAxisOnly: f,
      scrollbarVisibility: g,
      surfaceClassName: _,
      surfaceStyle: b,
      width: y
    } = t,
    {
      portalLayerStyles: S
    } = Zj("tooltip", !0),
    {
      side: k,
      align: w,
      sideOffset: T,
      alignOffset: I,
      collisionAvoidance: A,
      positionMethod: P
    } = fWe(p ?? B1n, h, f);
  let M;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (M = Hit(Eca), e[0] = M) : M = e[0];
  const N = M;
  let O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe, le, ce, ae, de, ue, pe;
  if (e[1] !== w || e[2] !== I || e[3] !== n || e[4] !== A || e[5] !== l || e[6] !== c || e[7] !== i || e[8] !== u || e[9] !== d || e[10] !== s || e[11] !== o || e[12] !== S || e[13] !== P || e[14] !== g || e[15] !== k || e[16] !== T || e[17] !== _ || e[18] !== b || e[19] !== y) {
    const Ee = yn(ujt, jOr.base, pWe, jOr.width(y), d !== void 0 && jOr.maxWidth(d), b);
    $ = yn(Aca, f2h.base, l), j = vOr, K = w, G = I, Y = N.className, Q = A, X = 8, ee = P, te = k, re = T, e[44] !== S ? (se = {
      ...N.style,
      ...S
    }, e[44] = S, e[45] = se) : se = e[45], U = _Or, ce = n, ae = i, de = pi("ui-preview-card", _, Ee.className), ue = c ? "Escape" : void 0, pe = s, H = o, W = "dialog", z = Ee.style, O = Uf, oe = u, le = g, ie = pi("ui-preview-card__content", $.className), e[1] = w, e[2] = I, e[3] = n, e[4] = A, e[5] = l, e[6] = c, e[7] = i, e[8] = u, e[9] = d, e[10] = s, e[11] = o, e[12] = S, e[13] = P, e[14] = g, e[15] = k, e[16] = T, e[17] = _, e[18] = b, e[19] = y, e[20] = O, e[21] = U, e[22] = j, e[23] = $, e[24] = H, e[25] = W, e[26] = z, e[27] = K, e[28] = G, e[29] = Y, e[30] = Q, e[31] = X, e[32] = ee, e[33] = te, e[34] = ie, e[35] = re, e[36] = se, e[37] = oe, e[38] = le, e[39] = ce, e[40] = ae, e[41] = de, e[42] = ue, e[43] = pe;
  } else O = e[20], U = e[21], j = e[22], $ = e[23], H = e[24], W = e[25], z = e[26], K = e[27], G = e[28], Y = e[29], Q = e[30], X = e[31], ee = e[32], te = e[33], ie = e[34], re = e[35], se = e[36], oe = e[37], le = e[38], ce = e[39], ae = e[40], de = e[41], ue = e[42], pe = e[43];
  let me;
  e[46] !== r || e[47] !== a ? (me = typeof a == "function" ? a(r) : a, e[46] = r, e[47] = a, e[48] = me) : me = e[48];
  let fe;
  e[49] !== $.style || e[50] !== ie || e[51] !== me ? (fe = rkt("div", {
    className: ie,
    style: $.style,
    children: me
  }), e[49] = $.style, e[50] = ie, e[51] = me, e[52] = fe) : fe = e[52];
  let be;
  e[53] !== O || e[54] !== fe || e[55] !== oe || e[56] !== le ? (be = rkt(O, {
    maxHeight: oe,
    scrollbarVisibility: le,
    children: fe
  }), e[53] = O, e[54] = fe, e[55] = oe, e[56] = le, e[57] = be) : be = e[57];
  let ge;
  e[58] !== U || e[59] !== H || e[60] !== W || e[61] !== z || e[62] !== be || e[63] !== ce || e[64] !== ae || e[65] !== de || e[66] !== ue || e[67] !== pe ? (ge = rkt(U, {
    "aria-label": ce,
    "aria-labelledby": ae,
    className: de,
    "data-block-global-shortcuts": ue,
    onKeyDown: pe,
    ref: H,
    role: W,
    style: z,
    children: be
  }), e[58] = U, e[59] = H, e[60] = W, e[61] = z, e[62] = be, e[63] = ce, e[64] = ae, e[65] = de, e[66] = ue, e[67] = pe, e[68] = ge) : ge = e[68];
  let _e;
  return e[69] !== j || e[70] !== K || e[71] !== G || e[72] !== Y || e[73] !== Q || e[74] !== X || e[75] !== ee || e[76] !== te || e[77] !== re || e[78] !== se || e[79] !== ge ? (_e = rkt(j, {
    align: K,
    alignOffset: G,
    className: Y,
    collisionAvoidance: Q,
    collisionPadding: X,
    positionMethod: ee,
    side: te,
    sideOffset: re,
    style: se,
    children: ge
  }), e[69] = j, e[70] = K, e[71] = G, e[72] = Y, e[73] = Q, e[74] = X, e[75] = ee, e[76] = te, e[77] = re, e[78] = se, e[79] = ge, e[80] = _e) : _e = e[80], _e;
}
function vB(t) {
  const e = p2h(85);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I;
  e[0] !== t ? ({
    children: i,
    content: s,
    placement: p,
    sameAxisOnly: g,
    offset: _,
    openDelay: b,
    closeDelay: y,
    disabled: S,
    maxHeight: k,
    maxWidth: a,
    scrollbarVisibility: w,
    width: T,
    className: r,
    surfaceStyle: h,
    contentStyle: o,
    "aria-label": n,
    ref: d,
    defaultOpen: f,
    open: u,
    onOpenChange: l,
    onOpenChangeComplete: c,
    ...I
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22]);
  const A = p === void 0 ? B1n : p,
    P = g === void 0 ? !1 : g,
    M = _ === void 0 ? 8 : _,
    N = b === void 0 ? kjt : b,
    O = y === void 0 ? gWe : y,
    U = S === void 0 ? !1 : S,
    j = k === void 0 ? 300 : k,
    $ = w === void 0 ? Ada : w,
    H = T === void 0 ? 280 : T,
    W = f === void 0 ? !1 : f,
    z = Zda(null),
    K = Zda(null),
    G = Zda(!1),
    [Y, Q] = UW(u, W, void 0, "PreviewCard"),
    X = s21();
  let ee, te;
  e[23] !== i ? (ee = o21.only(i), te = a21(ee), e[23] = i, e[24] = ee, e[25] = te) : (ee = e[24], te = e[25]);
  const ie = te,
    re = ie ? ee.props.id : void 0,
    se = typeof re == "string" ? re : X;
  let oe;
  e[26] !== u ? (oe = Le => {
    Le !== null && (z.current?.close(), u === void 0 && z.current?.unmount());
  }, e[26] = u, e[27] = oe) : oe = e[27];
  const le = oe;
  let ce;
  e[28] !== d || e[29] !== le ? (ce = [d, le], e[28] = d, e[29] = le, e[30] = ce) : ce = e[30];
  const ae = ie ? ee : void 0;
  let de;
  e[31] !== ce || e[32] !== ae || e[33] !== I ? (de = {
    defaultTagName: "span",
    props: I,
    ref: ce,
    render: ae
  }, e[31] = ce, e[32] = ae, e[33] = I, e[34] = de) : de = e[34];
  const ue = Z8t(de),
    pe = eL();
  let me;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (me = Le => {
    Le !== null && (K.current = Le);
  }, e[35] = me) : me = e[35];
  const fe = me;
  let be;
  e[36] !== se ? (be = () => {
    K.current?.ownerDocument.getElementById(se)?.focus({
      preventScroll: !0
    });
  }, e[36] = se, e[37] = be) : be = e[37];
  const ge = be;
  let _e;
  e[38] !== U || e[39] !== ge || e[40] !== l || e[41] !== Q ? (_e = (Le, qe) => {
    if (U) {
      Le && qe.cancel();
      return;
    }
    if (qe.reason === "outside-press" || qe.reason === "trigger-press") {
      qe.cancel();
      return;
    }
    if (Le && qe.reason === "trigger-focus" && l21(qe.event, K.current)) {
      qe.cancel();
      return;
    }
    if (l?.(Le, qe), !qe.isCanceled) {
      if (Le) G.current = qe.reason === "trigger-focus" && qe.trigger?.closest(v2h) == null;else {
        G.current = !1;
        const Ue = K.current;
        Ue?.contains(Ue.ownerDocument.activeElement) === !0 && ge();
      }
      Q(Le);
    }
  }, e[38] = U, e[39] = ge, e[40] = l, e[41] = Q, e[42] = _e) : _e = e[42];
  const Ee = _e;
  let ye;
  e[43] !== c || e[44] !== se ? (ye = Le => {
    const qe = K.current;
    Le && G.current && qe !== null && qe.ownerDocument.activeElement === qe.ownerDocument.getElementById(se) && m2h(qe).length > 0 && qe.focus({
      preventScroll: !0
    }), c?.(Le);
  }, e[43] = c, e[44] = se, e[45] = ye) : ye = e[45];
  const Te = ye;
  let Ce;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (Ce = () => z.current?.close(), e[46] = Ce) : Ce = e[46];
  const De = Ce;
  let Re;
  e[47] !== ge ? (Re = Le => {
    if (Le.key !== "Tab" || Le.defaultPrevented) return;
    const qe = Le.currentTarget,
      Ue = qe.ownerDocument.activeElement,
      Pe = m2h(qe);
    (Le.shiftKey ? Ue === qe || Ue === Pe[0] : Pe.length === 0 || Ue === Pe[Pe.length - 1]) && (Le.shiftKey && Le.preventDefault(), ge(), De());
  }, e[47] = ge, e[48] = Re) : Re = e[48];
  const Me = Re;
  if (!ie) {
    let Le;
    return e[49] !== i ? (Le = rkt(i21, {
      children: i
    }), e[49] = i, e[50] = Le) : Le = e[50], Le;
  }
  let Fe;
  e[51] !== ee || e[52] !== O || e[53] !== U || e[54] !== ue || e[55] !== N || e[56] !== d || e[57] !== se || e[58] !== I ? (Fe = U ? ue : rkt(fOr, {
    ...I,
    closeDelay: O,
    delay: N,
    id: se,
    ref: d,
    render: ee
  }), e[51] = ee, e[52] = O, e[53] = U, e[54] = ue, e[55] = N, e[56] = d, e[57] = se, e[58] = I, e[59] = Fe) : Fe = e[59];
  let we;
  e[60] !== n || e[61] !== r || e[62] !== s || e[63] !== o || e[64] !== U || e[65] !== Me || e[66] !== Y || e[67] !== j || e[68] !== a || e[69] !== M || e[70] !== A || e[71] !== pe || e[72] !== P || e[73] !== $ || e[74] !== h || e[75] !== se || e[76] !== H ? (we = U ? null : rkt(mOr, {
    container: pe ?? void 0,
    children: rkt(c21, {
      ariaLabel: n,
      labelledBy: n === void 0 ? se : void 0,
      close: De,
      onKeyDown: Me,
      popupRef: fe,
      content: s,
      contentStyle: o,
      isOpen: Y,
      maxHeight: j,
      maxWidth: a,
      offset: M,
      placement: A,
      sameAxisOnly: P,
      scrollbarVisibility: $,
      surfaceClassName: r,
      surfaceStyle: h,
      width: H
    })
  }), e[60] = n, e[61] = r, e[62] = s, e[63] = o, e[64] = U, e[65] = Me, e[66] = Y, e[67] = j, e[68] = a, e[69] = M, e[70] = A, e[71] = pe, e[72] = P, e[73] = $, e[74] = h, e[75] = se, e[76] = H, e[77] = we) : we = e[77];
  let $e;
  return e[78] !== W || e[79] !== Ee || e[80] !== Te || e[81] !== u || e[82] !== Fe || e[83] !== we ? ($e = r21(dOr, {
    actionsRef: z,
    defaultOpen: W,
    onOpenChange: Ee,
    onOpenChangeComplete: Te,
    open: u,
    children: [Fe, we]
  }), e[78] = W, e[79] = Ee, e[80] = Te, e[81] = u, e[82] = Fe, e[83] = we, e[84] = $e) : $e = e[84], $e;
}
var jOr,
  f2h,
  g2h,
  v2h,
  skt = L({
    "PreviewCard.js"() {
      "use strict";

      E(), Za(), mWe(), d_e(), rv(), Ihe(), xhe(), bOr(), joe(), hRh(), pRh(), y2(), J8t(), gB(), lRh(), aRh(), tRh(), jOr = {
        base: {
          kVAEAm: "ui-1n2onr6",
          kfSwDN: "ui-1hx0egp",
          kfzvcC: "ui-67bb7w",
          k3XXqK: "ui-1t137rt",
          $$css: !0
        },
        width: t => [{
          kzqmXN: t != null ? "ui-5lhr3w" : t,
          $$css: !0
        }, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        maxWidth: t => [{
          ks0D6T: t != null ? "ui-f68679" : t,
          $$css: !0
        }, {
          "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      }, f2h = {
        base: {
          kB7OPa: "ui-9f619",
          $$css: !0
        }
      }, g2h = 'a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]', v2h = '[role="menu"], [role="menubar"], [role="listbox"], [role="grid"], [role="tree"], [role="treegrid"], [role="toolbar"], [role="tablist"], [role="radiogroup"]';
    }
  });
import { jsx as Jda } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as u21 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ejt(t) {
  const e = u21(27),
    {
      children: n,
      content: i,
      contentKey: r,
      targetId: s,
      disabled: o,
      openDelay: a,
      closeDelay: l,
      interactive: c,
      surfaceStyle: u
    } = t,
    d = o === void 0 ? !1 : o,
    h = a === void 0 ? 0 : a,
    p = l === void 0 ? 0 : l,
    f = c === void 0 ? !0 : c;
  if (Oda() != null) {
    let k;
    return e[0] !== n || e[1] !== p || e[2] !== i || e[3] !== r || e[4] !== d || e[5] !== h || e[6] !== u || e[7] !== s ? (k = Jda(bRh, {
      closeDelay: p,
      content: i,
      contentKey: r,
      targetId: s,
      disabled: d,
      openDelay: h,
      surfaceStyle: u,
      children: n
    }), e[0] = n, e[1] = p, e[2] = i, e[3] = r, e[4] = d, e[5] = h, e[6] = u, e[7] = s, e[8] = k) : k = e[8], k;
  }
  if (!f) {
    let k;
    return e[9] !== n || e[10] !== p || e[11] !== i || e[12] !== d || e[13] !== h ? (k = Jda(Cs, {
      closeDelay: p,
      content: i,
      disabled: d,
      offset: 6,
      openDelay: h,
      placement: "right",
      sameAxisOnly: !0,
      children: n
    }), e[9] = n, e[10] = p, e[11] = i, e[12] = d, e[13] = h, e[14] = k) : k = e[14], k;
  }
  let _;
  e[15] !== p ? (_ = Lda(p), e[15] = p, e[16] = _) : _ = e[16];
  let b;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (b = _ua(), e[17] = b) : b = e[17];
  let y;
  e[18] !== u ? (y = [b, u], e[18] = u, e[19] = y) : y = e[19];
  let S;
  return e[20] !== n || e[21] !== i || e[22] !== d || e[23] !== h || e[24] !== _ || e[25] !== y ? (S = Jda(vB, {
    closeDelay: _,
    content: i,
    disabled: d,
    offset: 6,
    openDelay: h,
    placement: "right",
    sameAxisOnly: !0,
    surfaceStyle: y,
    children: n
  }), e[20] = n, e[21] = i, e[22] = d, e[23] = h, e[24] = _, e[25] = y, e[26] = S) : S = e[26], S;
}
var Ijt = L({
  "menu-item-tooltip-wrap.js"() {
    "use strict";

    E(), fjt(), Y1n(), tL(), skt();
  }
});
import { jsx as q8, jsxs as Z1n } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $Or } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as d21, useContext as h21, useId as p21 } from "./react-runtime/react/esm-index-production.js";
function eha() {
  const t = h21(tha);
  if (!t) throw new Error("Select internals must be used within Select");
  return t;
}
function m21() {
  const t = $Or(28),
    e = eha();
  let n;
  t[0] !== e.hasValue ? (n = e.hasValue ? q8(Yla, {}) : void 0, t[0] = e.hasValue, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e.ariaLabel ? (r = e.ariaLabel !== void 0 ? {
    "aria-label": e.ariaLabel
  } : {}, t[2] = e.ariaLabel, t[3] = r) : r = t[3];
  let s;
  t[4] !== e.ariaLabelledBy ? (s = e.ariaLabelledBy !== void 0 ? {
    "aria-labelledby": e.ariaLabelledBy
  } : {}, t[4] = e.ariaLabelledBy, t[5] = s) : s = t[5];
  let o;
  t[6] !== e.className || t[7] !== e.disabled || t[8] !== e.frame || t[9] !== e.hideChevron || t[10] !== e.hug || t[11] !== e.labelStyle || t[12] !== e.leading || t[13] !== e.placeholder || t[14] !== e.renderTrigger || t[15] !== e.rootStyle || t[16] !== e.shape || t[17] !== e.size || t[18] !== e.trailing || t[19] !== e.variant ? (o = e.renderTrigger ?? ((l, c) => q8(gne, {
    ...l,
    className: pi(l.className, e.className),
    disabled: e.disabled,
    frame: e.frame,
    hug: e.hug,
    hideChevron: e.hideChevron,
    leading: e.leading,
    labelStyle: e.labelStyle,
    open: c.open,
    placeholder: e.placeholder,
    rootStyle: e.rootStyle,
    trailing: e.trailing,
    shape: e.shape,
    size: e.size,
    variant: e.variant
  })), t[6] = e.className, t[7] = e.disabled, t[8] = e.frame, t[9] = e.hideChevron, t[10] = e.hug, t[11] = e.labelStyle, t[12] = e.leading, t[13] = e.placeholder, t[14] = e.renderTrigger, t[15] = e.rootStyle, t[16] = e.shape, t[17] = e.size, t[18] = e.trailing, t[19] = e.variant, t[20] = o) : o = t[20];
  let a;
  return t[21] !== i || t[22] !== e.disabled || t[23] !== e.id || t[24] !== r || t[25] !== s || t[26] !== o ? (a = q8(Kla, {
    disabled: e.disabled,
    id: e.id,
    ...r,
    ...s,
    render: o,
    children: i
  }), t[21] = i, t[22] = e.disabled, t[23] = e.id, t[24] = r, t[25] = s, t[26] = o, t[27] = a) : a = t[27], a;
}
function f21(t) {
  const e = $Or(35),
    {
      children: n
    } = t,
    i = eha(),
    {
      labelId: r
    } = Fz(),
    s = i.ariaLabelledBy ?? r,
    o = eL(),
    {
      zIndex: a,
      portalLayerStyles: l
    } = Zj("popover", i.open),
    c = fWe(i.placement, i.offset, !1, i.collisionSide),
    u = i.matchAnchorWidth ? "var(--anchor-width)" : i.contentWidth,
    d = o ?? void 0;
  let h;
  e[0] !== a ? (h = yn(epi, a !== null && tpi(a - 1)), e[0] = a, e[1] = h) : h = e[1];
  let p;
  e[2] !== h ? (p = q8(Qla, {
    "data-component": "select-backdrop",
    ...h
  }), e[2] = h, e[3] = p) : p = e[3];
  const f = c.align,
    g = c.alignOffset,
    _ = c.collisionAvoidance,
    b = c.positionMethod,
    y = c.side,
    S = c.sideOffset;
  let k;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (k = Hit(ZSt, JSt), e[4] = k) : k = e[4];
  const w = i.open ? "Escape" : void 0,
    T = i.menuSize;
  let I;
  e[5] !== i.contentStyle || e[6] !== i.menuSize || e[7] !== u ? (I = yn(Vca, pWe, aIh[i.menuSize], u !== void 0 ? lIh(u) : cIh, i.contentStyle), e[5] = i.contentStyle, e[6] = i.menuSize, e[7] = u, e[8] = I) : I = e[8];
  const A = i.menuSize,
    P = i.ariaLabel ?? (s === void 0 ? "Select an option" : void 0);
  let M;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (M = yn(PLr), e[9] = M) : M = e[9];
  let N;
  e[10] !== n || e[11] !== s || e[12] !== P ? (N = q8(lpi, {
    children: q8(vca, {
      "aria-label": P,
      "aria-labelledby": s,
      ...M,
      children: n
    })
  }), e[10] = n, e[11] = s, e[12] = P, e[13] = N) : N = e[13];
  let O;
  e[14] !== i.menuSize || e[15] !== N ? (O = q8(yw, {
    menuSize: A,
    children: N
  }), e[14] = i.menuSize, e[15] = N, e[16] = O) : O = e[16];
  let U;
  e[17] !== i.menuSize || e[18] !== w || e[19] !== I || e[20] !== O ? (U = q8(fca, {
    "data-block-global-shortcuts": w,
    "data-component": "select-popup",
    "data-size": T,
    ...I,
    children: O
  }), e[17] = i.menuSize, e[18] = w, e[19] = I, e[20] = O, e[21] = U) : U = e[21];
  let j;
  e[22] !== c.align || e[23] !== c.alignOffset || e[24] !== c.collisionAvoidance || e[25] !== c.positionMethod || e[26] !== c.side || e[27] !== c.sideOffset || e[28] !== U ? (j = q8(oca, {
    align: f,
    alignItemWithTrigger: !1,
    alignOffset: g,
    collisionAvoidance: _,
    "data-component": "select-positioner",
    positionMethod: b,
    side: y,
    sideOffset: S,
    ...k,
    children: U
  }), e[22] = c.align, e[23] = c.alignOffset, e[24] = c.collisionAvoidance, e[25] = c.positionMethod, e[26] = c.side, e[27] = c.sideOffset, e[28] = U, e[29] = j) : j = e[29];
  let $;
  return e[30] !== l || e[31] !== d || e[32] !== j || e[33] !== p ? ($ = Z1n(Xla, {
    container: d,
    style: l,
    children: [p, j]
  }), e[30] = l, e[31] = d, e[32] = j, e[33] = p, e[34] = $) : $ = e[34], $;
}
function g21(t) {
  const e = $Or(44),
    {
      option: n
    } = t;
  eha();
  const i = n.description !== void 0,
    r = p21(),
    s = `${r}-label`,
    o = `${r}-description`,
    a = i ? s : void 0,
    l = i ? o : void 0,
    c = n.disabled,
    u = typeof n.label == "string" ? n.label : void 0,
    d = n.value,
    h = i || void 0;
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = yn(Kca), e[0] = p) : p = e[0];
  let f;
  e[1] !== i || e[2] !== n.leading ? (f = n.leading != null ? q8("span", {
    ...yn(hjt, Zca, i && pjt),
    children: n.leading
  }) : null, e[1] = i, e[2] = n.leading, e[3] = f) : f = e[3];
  let g;
  e[4] !== i ? (g = yn(Yca, i && Xca), e[4] = i, e[5] = g) : g = e[5];
  let _;
  e[6] !== n.labelMeta ? (_ = yn(n.labelMeta != null && dIh), e[6] = n.labelMeta, e[7] = _) : _ = e[7];
  let b;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (b = yn(uIh), e[8] = b) : b = e[8];
  let y;
  e[9] !== n.label ? (y = q8("span", {
    ...b,
    children: n.label
  }), e[9] = n.label, e[10] = y) : y = e[10];
  let S;
  e[11] !== n.labelMeta ? (S = n.labelMeta != null ? q8("span", {
    ...yn(hIh),
    children: n.labelMeta
  }) : null, e[11] = n.labelMeta, e[12] = S) : S = e[12];
  let k;
  e[13] !== s || e[14] !== _ || e[15] !== y || e[16] !== S ? (k = Z1n(wca, {
    id: s,
    ..._,
    children: [y, S]
  }), e[13] = s, e[14] = _, e[15] = y, e[16] = S, e[17] = k) : k = e[17];
  let w;
  e[18] !== o || e[19] !== i || e[20] !== n.description ? (w = i ? q8("span", {
    id: o,
    "data-component": "select-item-description",
    ...yn(Qca, j8.root),
    children: n.description
  }) : null, e[18] = o, e[19] = i, e[20] = n.description, e[21] = w) : w = e[21];
  let T;
  e[22] !== k || e[23] !== w || e[24] !== g ? (T = Z1n("span", {
    ...g,
    children: [k, w]
  }), e[22] = k, e[23] = w, e[24] = g, e[25] = T) : T = e[25];
  let I;
  e[26] !== i || e[27] !== n.trailing ? (I = n.trailing != null ? Z1n("span", {
    "data-component": "select-item-end",
    ...yn(hjt, ipi, Jca, i && pjt),
    children: [n.trailing, q8(ELr, {
      "data-component": "select-item-indicator",
      children: q8($t, {
        color: "primary",
        name: "check",
        "aria-hidden": !0
      })
    })]
  }) : q8(ELr, {
    "data-component": "select-item-indicator",
    ...yn(hjt, ipi, i && pjt),
    children: q8($t, {
      color: "primary",
      name: "check",
      "aria-hidden": !0
    })
  }), e[26] = i, e[27] = n.trailing, e[28] = I) : I = e[28];
  let A;
  e[29] !== n.disabled || e[30] !== n.value || e[31] !== a || e[32] !== T || e[33] !== I || e[34] !== l || e[35] !== u || e[36] !== h || e[37] !== f ? (A = Z1n(yca, {
    "aria-labelledby": a,
    "aria-describedby": l,
    disabled: c,
    label: u,
    value: d,
    "data-component": "select-item",
    "data-has-description": h,
    ...p,
    children: [f, T, I]
  }), e[29] = n.disabled, e[30] = n.value, e[31] = a, e[32] = T, e[33] = I, e[34] = l, e[35] = u, e[36] = h, e[37] = f, e[38] = A) : A = e[38];
  const P = A;
  if (n.tooltip == null) return P;
  let M;
  return e[39] !== P || e[40] !== n.tooltip || e[41] !== n.tooltipCloseDelay || e[42] !== n.tooltipOpenDelay ? (M = q8(Ejt, {
    closeDelay: n.tooltipCloseDelay,
    content: n.tooltip,
    openDelay: n.tooltipOpenDelay,
    children: P
  }), e[39] = P, e[40] = n.tooltip, e[41] = n.tooltipCloseDelay, e[42] = n.tooltipOpenDelay, e[43] = M) : M = e[43], M;
}