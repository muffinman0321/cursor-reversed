function ZIS(t) {
  const e = VIS(166);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re;
  e[0] !== t ? ({
    ref: K,
    leading: T,
    label: b,
    labelText: w,
    labelSuffix: k,
    description: l,
    contentLayout: o,
    animateDescription: i,
    descriptionShimmer: d,
    descriptionColor: u,
    contentStyle: a,
    labelStyle: S,
    mainStyle: A,
    labelClassName: y,
    descriptionClassName: c,
    mainClassName: I,
    trailingIcon: re,
    onTrailingIconClick: W,
    actionButton: n,
    hoverActions: g,
    actionsVisibility: ee,
    hoverActionsPlacement: te,
    hoverActionsStyle: _,
    meta: P,
    metaClassName: M,
    highlighted: f,
    disabled: h,
    statusText: Y,
    editable: p,
    onLabelChange: $,
    onEditComplete: U,
    onEditCancel: O,
    className: s,
    onClick: N,
    onKeyDown: j,
    onPointerMove: H,
    role: G,
    tabIndex: ie,
    "aria-disabled": r,
    stylexStyles: X,
    style: Q,
    ...z
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I, e[23] = A, e[24] = P, e[25] = M, e[26] = N, e[27] = O, e[28] = U, e[29] = j, e[30] = $, e[31] = H, e[32] = W, e[33] = z, e[34] = K, e[35] = G, e[36] = Y, e[37] = Q, e[38] = X, e[39] = ee, e[40] = te, e[41] = ie, e[42] = re) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22], A = e[23], P = e[24], M = e[25], N = e[26], O = e[27], U = e[28], j = e[29], $ = e[30], H = e[31], W = e[32], z = e[33], K = e[34], G = e[35], Y = e[36], Q = e[37], X = e[38], ee = e[39], te = e[40], ie = e[41], re = e[42]);
  const se = ee === void 0 ? "hover" : ee,
    oe = te === void 0 ? "separate" : te,
    le = Uyp(!1);
  let ce;
  e[43] === Symbol.for("react.memo_cache_sentinel") ? (ce = fn => {
    fn !== null && (le.current = !1, fn.focus());
  }, e[43] = ce) : ce = e[43];
  const ae = ce;
  let de;
  e[44] !== O || e[45] !== U ? (de = fn => {
    fn.key === "Enter" ? (fn.preventDefault(), U?.(fn.currentTarget.value)) : fn.key === "Escape" && (fn.preventDefault(), le.current = !0, O?.());
  }, e[44] = O, e[45] = U, e[46] = de) : de = e[46];
  const ue = de;
  let pe;
  e[47] !== U ? (pe = fn => {
    le.current || U?.(fn.currentTarget.value);
  }, e[47] = U, e[48] = pe) : pe = e[48];
  const me = pe;
  let fe;
  e[49] !== $ ? (fe = fn => {
    $?.(fn.target.value);
  }, e[49] = $, e[50] = fe) : fe = e[50];
  const be = fe,
    ge = g !== void 0 && g.length > 0,
    _e = P != null,
    Ee = ge && oe === "replace-meta",
    ye = Ee && !_e && se === "hover",
    Te = N !== void 0,
    Ce = Te && !p,
    De = KIS(_2a),
    Re = YIS(),
    Me = z.id ?? Re,
    Fe = De !== null && h !== !0 && p !== !0 && (Te || ge),
    we = Fe && De.highlightedRowId === Me,
    $e = Uyp(null);
  let Le;
  e[51] !== K ? (Le = fn => {
    $e.current = fn, typeof K == "function" ? K(fn) : K && (K.current = fn);
  }, e[51] = K, e[52] = Le) : Le = e[52];
  const qe = Le,
    Ue = Fe ? De.rowLeaving : void 0;
  let Pe, Oe;
  e[53] !== Ue ? (Pe = () => {
    if (Ue !== void 0) return () => {
      $e.current !== null && Ue($e.current);
    };
  }, Oe = [Ue], e[53] = Ue, e[54] = Pe, e[55] = Oe) : (Pe = e[54], Oe = e[55]), XIS(Pe, Oe);
  let Je;
  e[56] !== we || e[57] !== Fe || e[58] !== De || e[59] !== H || e[60] !== Me ? (Je = Fe ? fn => {
    if (H?.(fn), we) return;
    De.highlightRow(Me);
    const xn = fn.currentTarget;
    Oyp(xn)?.contains(xn.ownerDocument.activeElement) === !0 && G$r(xn);
  } : H, e[56] = we, e[57] = Fe, e[58] = De, e[59] = H, e[60] = Me, e[61] = Je) : Je = e[61];
  const it = Je,
    rt = l !== void 0 && l.trim().length > 0,
    nt = (o ?? (rt || k !== void 0 || I !== void 0 ? "inline-description" : "label")) === "inline-description",
    ze = typeof b == "string" ? b : w,
    ct = h === !0 || p === !0;
  let ht;
  e[62] !== Te || e[63] !== ct || e[64] !== N ? (ht = Te ? fn => {
    if (ct) {
      fn.preventDefault(), fn.stopPropagation();
      return;
    }
    N(fn);
  } : void 0, e[62] = Te, e[63] = ct, e[64] = N, e[65] = ht) : ht = e[65];
  const xe = ht;
  let lt;
  e[66] !== Te || e[67] !== ct || e[68] !== j ? (lt = Te || j ? fn => {
    j?.(fn), !(fn.defaultPrevented || !Te || ct || fn.currentTarget !== fn.target) && (fn.key === "Enter" || fn.key === " ") && (fn.preventDefault(), fn.currentTarget.click());
  } : void 0, e[66] = Te, e[67] = ct, e[68] = j, e[69] = lt) : lt = e[69];
  const He = lt;
  let Ne;
  e[70] !== h || e[71] !== xe || e[72] !== He || e[73] !== Ce || e[74] !== Te || e[75] !== Fe || e[76] !== G || e[77] !== ie ? (Ne = Te ? {
    onClick: xe,
    onKeyDown: He,
    role: G ?? (Ce ? "button" : void 0),
    tabIndex: ie ?? (Ce && !h ? 0 : void 0)
  } : {
    onKeyDown: He,
    role: G,
    tabIndex: ie ?? (Fe ? -1 : void 0)
  }, e[70] = h, e[71] = xe, e[72] = He, e[73] = Ce, e[74] = Te, e[75] = Fe, e[76] = G, e[77] = ie, e[78] = Ne) : Ne = e[78];
  const tt = Ne;
  let ot, gt, pt, mt, bt, It, Et, Tt, Gt, jt, Ft, Wt, nn, tn, gn, Tn, In;
  if (e[79] !== se || e[80] !== i || e[81] !== r || e[82] !== qe || e[83] !== s || e[84] !== a || e[85] !== l || e[86] !== c || e[87] !== u || e[88] !== d || e[89] !== h || e[90] !== p || e[91] !== me || e[92] !== be || e[93] !== ue || e[94] !== it || e[95] !== ge || e[96] !== _e || e[97] !== Ce || e[98] !== f || e[99] !== g || e[100] !== _ || e[101] !== b || e[102] !== y || e[103] !== S || e[104] !== k || e[105] !== T || e[106] !== I || e[107] !== A || e[108] !== P || e[109] !== M || e[110] !== we || e[111] !== Fe || e[112] !== W || e[113] !== z || e[114] !== ze || e[115] !== Ee || e[116] !== ye || e[117] !== Me || e[118] !== tt || e[119] !== Y || e[120] !== Q || e[121] !== X || e[122] !== re || e[123] !== nt) {
    const fn = Vbp(),
      xn = yr({
        rootClass: "ui-tray-row",
        stylexStyles: [fn.root, X ?? null],
        className: s,
        style: Q
      }),
      di = yn(fn.content, a),
      Vn = yn(fn.leading),
      Ti = yn(fn.label, S),
      hi = yn(fn.input),
      Ai = yn(fn.trailingIcon),
      Ci = yn(fn.status),
      un = yn(fn.trailing, Ee && _e ? aWt.trailingWithMeta : null, ye ? aWt.trailingWithoutMeta : null),
      Ln = yn(fn.meta, Ee && se === "always" ? aWt.hiddenMeta : null, Ee && se === "hover" ? aWt.metaAtRest : null),
      Jn = Ee && _e ? aWt.actionsWithMeta : ye ? aWt.actionsWithoutMeta : null;
    ot = qe, gt = xn.className, pt = f || void 0, mt = p || void 0, bt = Ce || void 0, It = h || void 0, Et = ge || void 0, Tt = we || void 0, e[141] !== Fe || e[142] !== Me ? (Gt = Fe ? {
      id: Me,
      ...HIS()
    } : null, e[141] = Fe, e[142] = Me, e[143] = Gt) : Gt = e[143], jt = h ? !0 : r, Ft = tt, Wt = it, nn = xn.style, tn = z, gn = z$r("div", {
      className: pi("ui-tray-row__content", di.className),
      style: di.style,
      children: [T ? ZW("span", {
        className: pi("ui-tray-row__leading", Vn.className),
        style: Vn.style,
        children: T
      }) : null, p ? ZW("input", {
        ref: ae,
        type: "text",
        className: pi("ui-tray-row__input", hi.className),
        style: hi.style,
        value: typeof b == "string" ? b : "",
        onChange: be,
        onKeyDown: ue,
        onBlur: me
      }) : nt ? ZW(Myp, {
        animateDescription: i,
        description: l,
        descriptionClassName: c,
        descriptionColor: u,
        descriptionShimmer: d,
        label: b,
        labelClassName: y,
        labelStyle: S,
        labelSuffix: k,
        mainClassName: I,
        mainStyle: A
      }) : ze !== void 0 ? ZW(Cs, {
        content: ZW(to, {
          title: ze
        }),
        maxWidth: 360,
        placement: "top",
        children: ZW("span", {
          className: pi("ui-tray-row__label", Ti.className, y),
          style: Ti.style,
          children: b
        })
      }) : ZW("span", {
        className: pi("ui-tray-row__label", Ti.className, y),
        style: Ti.style,
        children: b
      }), re && !p && ZW("button", {
        type: "button",
        className: pi("ui-tray-row__trailing-icon", Ai.className),
        style: Ai.style,
        onClick: Pi => {
          Pi.stopPropagation(), W?.();
        },
        "aria-label": "More info",
        children: ZW($t, {
          name: re,
          size: "sm"
        })
      })]
    }), Tn = Y && !p && ZW("span", {
      className: pi("ui-tray-row__status", Ci.className),
      style: Ci.style,
      children: Y
    }), In = (_e || ge) && !p && z$r("div", {
      className: pi("ui-tray-row__trailing", un.className),
      "data-component": "tray-row-trailing",
      style: un.style,
      children: [_e && ZW("span", {
        className: pi("ui-tray-row__meta", Ln.className, M),
        "data-component": "tray-row-meta",
        style: Ln.style,
        children: P
      }), ge && ZW(bne, {
        children: ZW(Nyp, {
          rootStyle: [Jn, _],
          visibility: se,
          children: g.map(JIS)
        })
      })]
    }), e[79] = se, e[80] = i, e[81] = r, e[82] = qe, e[83] = s, e[84] = a, e[85] = l, e[86] = c, e[87] = u, e[88] = d, e[89] = h, e[90] = p, e[91] = me, e[92] = be, e[93] = ue, e[94] = it, e[95] = ge, e[96] = _e, e[97] = Ce, e[98] = f, e[99] = g, e[100] = _, e[101] = b, e[102] = y, e[103] = S, e[104] = k, e[105] = T, e[106] = I, e[107] = A, e[108] = P, e[109] = M, e[110] = we, e[111] = Fe, e[112] = W, e[113] = z, e[114] = ze, e[115] = Ee, e[116] = ye, e[117] = Me, e[118] = tt, e[119] = Y, e[120] = Q, e[121] = X, e[122] = re, e[123] = nt, e[124] = ot, e[125] = gt, e[126] = pt, e[127] = mt, e[128] = bt, e[129] = It, e[130] = Et, e[131] = Tt, e[132] = Gt, e[133] = jt, e[134] = Ft, e[135] = Wt, e[136] = nn, e[137] = tn, e[138] = gn, e[139] = Tn, e[140] = In;
  } else ot = e[124], gt = e[125], pt = e[126], mt = e[127], bt = e[128], It = e[129], Et = e[130], Tt = e[131], Gt = e[132], jt = e[133], Ft = e[134], Wt = e[135], nn = e[136], tn = e[137], gn = e[138], Tn = e[139], In = e[140];
  let en;
  e[144] !== n || e[145] !== p ? (en = n && !p && ZW(Fn, {
    rootStyle: jyp.root,
    size: n.size ?? "sm",
    variant: n.variant ?? "text",
    onClick: fn => {
      fn.stopPropagation(), n.onClick();
    },
    children: n.label
  }), e[144] = n, e[145] = p, e[146] = en) : en = e[146];
  let wn;
  return e[147] !== ot || e[148] !== gt || e[149] !== pt || e[150] !== mt || e[151] !== bt || e[152] !== It || e[153] !== Et || e[154] !== Tt || e[155] !== Gt || e[156] !== jt || e[157] !== Ft || e[158] !== Wt || e[159] !== nn || e[160] !== tn || e[161] !== gn || e[162] !== Tn || e[163] !== In || e[164] !== en ? (wn = z$r("div", {
    ref: ot,
    className: gt,
    "data-highlighted": pt,
    "data-editable": mt,
    "data-clickable": bt,
    "data-disabled": It,
    "data-has-hover-actions": Et,
    "data-nav-highlighted": Tt,
    ...Gt,
    "aria-disabled": jt,
    ...Ft,
    onPointerMove: Wt,
    style: nn,
    ...tn,
    children: [gn, Tn, In, en]
  }), e[147] = ot, e[148] = gt, e[149] = pt, e[150] = mt, e[151] = bt, e[152] = It, e[153] = Et, e[154] = Tt, e[155] = Gt, e[156] = jt, e[157] = Ft, e[158] = Wt, e[159] = nn, e[160] = tn, e[161] = gn, e[162] = Tn, e[163] = In, e[164] = en, e[165] = wn) : wn = e[165], wn;
}
function JIS(t) {
  if ("render" in t) return ZW(QIS, {
    children: t.render
  }, t.key);
  if ("label" in t) {
    const r = `label-${t.label}-${t["aria-label"] ?? ""}`,
      s = z$r(Fn, {
        size: "sm",
        variant: t.variant ?? "text",
        disabled: t.disabled,
        "aria-label": t["aria-label"],
        onClick: o => {
          o.stopPropagation(), t.onClick();
        },
        ...t.dataAttributes,
        children: [t.icon !== void 0 && ZW($t, {
          name: t.icon
        }), t.label]
      }, r);
    return t.tooltip === void 0 ? s : ZW(Cs, {
      content: ZW(to, {
        title: t.tooltip
      }),
      children: s
    }, r);
  }
  const e = `icon-${t.icon}-${t["aria-label"]}`,
    n = t.variant === "text" ? {
      tone: t.tone,
      variant: "text"
    } : {
      tone: t.tone,
      variant: "ghost"
    },
    i = ZW(co, {
      icon: t.icon,
      size: "sm",
      ...n,
      onClick: r => {
        r.stopPropagation(), t.onClick();
      },
      "aria-label": t["aria-label"],
      ...t.dataAttributes
    }, e);
  return !t.tooltip && !t.shortcut ? i : ZW(Cs, {
    content: ZW(to, {
      title: t.tooltip ?? t["aria-label"],
      shortcut: t.shortcut
    }),
    children: i
  }, e);
}
var jyp,
  aWt,
  exS = L({
    "TrayRow.js"() {
      "use strict";

      E(), Za(), rv(), Dyp(), iWt(), Lyp(), y2a(), Zu(), tL(), xd(), Cjt(), Sw(), nL(), jyp = {
        root: {
          kmuXW: "ui-2lah0s",
          k71WvV: "ui-obpz5z",
          $$css: !0
        }
      }, aWt = {
        trailingWithMeta: {
          k1xSpc: "ui-rvj5dj",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        trailingWithoutMeta: {
          k1xSpc: "ui-3nfvp2",
          kVAEAm: "ui-1n2onr6",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          koQZXg: "ui-1bitjok ui-o2ovre ui-1017pp1 ui-qde4rt",
          $$css: !0
        },
        metaAtRest: {
          kJuA4N: "ui-175mniq",
          kFhvOy: "ui-1qab1bc",
          kSiTet: "ui-1hc1fzr ui-x20mzi ui-1kd23gy ui-x44tyj",
          $$css: !0
        },
        hiddenMeta: {
          kJuA4N: "ui-175mniq",
          kFhvOy: "ui-1qab1bc",
          kSiTet: "ui-g01cxk",
          $$css: !0
        },
        actionsWithMeta: {
          kJuA4N: "ui-175mniq",
          kFhvOy: "ui-1qab1bc",
          kIyJzY: "ui-1mq3mr6",
          $$css: !0
        },
        actionsWithoutMeta: {
          kVAEAm: "ui-10l6tqk ui-h35aey ui-19nzk0l ui-yq06o7",
          kCIrl2: "ui-3m8u43",
          kIyJzY: "ui-1mq3mr6",
          $$css: !0
        }
      };
    }
  });
import { jsx as S2a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as txS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as $yp, useRef as nxS, useLayoutEffect as ixS } from "./react-runtime/react/esm-index-production.js";
function rxS({
  key: t,
  currentIndex: e,
  rowCount: n
}) {
  switch (t) {
    case "ArrowDown":
      return Math.min(e + 1, n - 1);
    case "ArrowUp":
      return Math.max(e - 1, 0);
    case "Home":
      return 0;
    case "End":
      return n - 1;
    default:
      return;
  }
}
function sxS(t) {
  const e = txS(57);
  let n, i, r, s, o, a, l, c, u, d, h;
  e[0] !== t ? ({
    className: i,
    children: n,
    navigable: h,
    onBlur: r,
    onFocus: s,
    onKeyDown: o,
    onPointerLeave: a,
    ref: c,
    rootStyle: u,
    style: d,
    ...l
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11]);
  const p = h === void 0 ? !1 : h,
    [f, g] = $yp(null),
    [_, b] = $yp(null),
    y = nxS(null);
  let S;
  e[12] !== c ? (S = ie => {
    y.current = ie, typeof c == "function" ? c(ie) : c && (c.current = ie);
  }, e[12] = c, e[13] = S) : S = e[13];
  const k = S;
  let w;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (w = ie => {
    const re = Oyp(ie);
    re !== null && ie.contains(ie.ownerDocument.activeElement) && b(W$r(re).indexOf(ie));
  }, e[14] = w) : w = e[14];
  const T = w;
  let I, A;
  e[15] !== _ ? (I = () => {
    if (_ === null || y.current === null) return;
    b(null);
    const ie = W$r(y.current),
      re = ie[Math.min(_, ie.length - 1)];
    re !== void 0 && (g(re.id), G$r(re));
  }, A = [_], e[15] = _, e[16] = I, e[17] = A) : (I = e[16], A = e[17]), ixS(I, A);
  let P;
  e[18] !== f || e[19] !== p ? (P = p ? {
    highlightedRowId: f,
    highlightRow: g,
    rowLeaving: T
  } : null, e[18] = f, e[19] = p, e[20] = P) : P = e[20];
  const M = P;
  let N;
  e[21] !== i || e[22] !== u || e[23] !== d ? (N = yr({
    rootClass: "ui-tray-rows",
    stylexStyles: [$TS(), u],
    className: i,
    style: d
  }), e[21] = i, e[22] = u, e[23] = d, e[24] = N) : N = e[24];
  const O = N;
  if (M === null) {
    let ie;
    return e[25] !== n || e[26] !== r || e[27] !== s || e[28] !== o || e[29] !== a || e[30] !== l || e[31] !== c || e[32] !== O.className || e[33] !== O.style ? (ie = S2a("div", {
      ref: c,
      className: O.className,
      onBlur: r,
      onFocus: s,
      onKeyDown: o,
      onPointerLeave: a,
      style: O.style,
      ...l,
      children: n
    }), e[25] = n, e[26] = r, e[27] = s, e[28] = o, e[29] = a, e[30] = l, e[31] = c, e[32] = O.className, e[33] = O.style, e[34] = ie) : ie = e[34], ie;
  }
  let U;
  e[35] !== o ? (U = ie => {
    if (o?.(ie), ie.defaultPrevented || ie.metaKey || ie.ctrlKey || ie.altKey || ie.shiftKey || !GIS(ie.target)) return;
    if (ie.key === " ") {
      ie.preventDefault();
      return;
    }
    const re = W$r(ie.currentTarget),
      se = rxS({
        key: ie.key,
        currentIndex: re.indexOf(ie.target),
        rowCount: re.length
      }),
      oe = se === void 0 ? void 0 : re[se];
    oe !== void 0 && (ie.preventDefault(), ie.stopPropagation(), g(oe.id), G$r(oe));
  }, e[35] = o, e[36] = U) : U = e[36];
  const j = U;
  let $;
  e[37] !== s ? ($ = ie => {
    s?.(ie);
    const re = qIS(ie.target);
    re !== null && re.id !== "" && ie.currentTarget.contains(re) && g(re.id);
  }, e[37] = s, e[38] = $) : $ = e[38];
  const H = $;
  let W;
  e[39] !== r ? (W = ie => {
    r?.(ie), ie.currentTarget.contains(ie.relatedTarget) || g(null);
  }, e[39] = r, e[40] = W) : W = e[40];
  const z = W;
  let K;
  e[41] !== a ? (K = ie => {
    a?.(ie), ie.currentTarget.contains(ie.currentTarget.ownerDocument.activeElement) || g(null);
  }, e[41] = a, e[42] = K) : K = e[42];
  const G = K,
    Y = O.className,
    Q = O.style;
  let X;
  e[43] === Symbol.for("react.memo_cache_sentinel") ? (X = WIS(), e[43] = X) : X = e[43];
  let ee;
  e[44] !== k || e[45] !== n || e[46] !== z || e[47] !== H || e[48] !== j || e[49] !== G || e[50] !== l || e[51] !== O.className || e[52] !== O.style ? (ee = S2a("div", {
    ref: k,
    className: Y,
    onBlur: z,
    onFocus: H,
    onKeyDown: j,
    onPointerLeave: G,
    style: Q,
    ...X,
    ...l,
    children: n
  }), e[44] = k, e[45] = n, e[46] = z, e[47] = H, e[48] = j, e[49] = G, e[50] = l, e[51] = O.className, e[52] = O.style, e[53] = ee) : ee = e[53];
  let te;
  return e[54] !== M || e[55] !== ee ? (te = S2a(_2a.Provider, {
    value: M,
    children: ee
  }), e[54] = M, e[55] = ee, e[56] = te) : te = e[56], te;
}
var oxS = L({
  "TrayRows.js"() {
    "use strict";

    E(), iWt(), y2a(), Zu();
  }
});
import { createContext as axS } from "./react-runtime/react/esm-index-production.js";
var k2a,
  Hyp = L({
    "LayoutGroupContext.mjs"() {
      "use client";

      E(), k2a = axS({});
    }
  });
import { useRef as lxS } from "./react-runtime/react/esm-index-production.js";
function V$r(t) {
  const e = lxS(null);
  return e.current === null && (e.current = t()), e.current;
}
var K$r = L({
    "use-constant.mjs"() {
      "use client";

      E();
    }
  }),
  Wyp,
  cxS = L({
    "is-browser.mjs"() {
      E(), Wyp = typeof window < "u";
    }
  });
import { useLayoutEffect as uxS, useEffect as dxS } from "./react-runtime/react/esm-index-production.js";
var Y$r,
  w2a = L({
    "use-isomorphic-effect.mjs"() {
      "use client";

      E(), cxS(), Y$r = Wyp ? uxS : dxS;
    }
  });
import { createContext as hxS } from "./react-runtime/react/esm-index-production.js";
var _wn,
  X$r = L({
    "PresenceContext.mjs"() {
      "use client";

      E(), _wn = hxS(null);
    }
  });
function pxS(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function mxS(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
var fxS = L({
    "array.mjs"() {
      E();
    }
  }),
  dst,
  gxS = L({
    "clamp.mjs"() {
      E(), dst = (t, e, n) => n > e ? e : n < t ? t : n;
    }
  });
function C2a(t, e) {
  return e ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${e}` : t;
}
var Gyp = L({
    "format-error-message.mjs"() {
      E();
    }
  }),
  lWt,
  wGe,
  qyp = L({
    "errors.mjs"() {
      E(), Gyp(), lWt = () => {}, wGe = () => {}, typeof process < "u" && process.env?.NODE_ENV !== "production" && (lWt = (t, e, n) => {
        !t && typeof console < "u" && console.warn(C2a(e, n));
      }, wGe = (t, e, n) => {
        if (!t) throw new Error(C2a(e, n));
      });
    }
  }),
  hst,
  vxS = L({
    "global-config.mjs"() {
      E(), hst = {};
    }
  }),
  T2a,
  _xS = L({
    "is-numerical-string.mjs"() {
      E(), T2a = t => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);
    }
  }),
  zyp,
  bxS = L({
    "is-object.mjs"() {
      E(), zyp = t => typeof t == "object" && t !== null;
    }
  }),
  E2a,
  yxS = L({
    "is-zero-value-string.mjs"() {
      E(), E2a = t => /^0[^.\s]+$/u.test(t);
    }
  });
function Vyp(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
var SxS = L({
    "memo.mjs"() {
      E();
    }
  }),
  cWt,
  I2a = L({
    "noop.mjs"() {
      E(), cWt = t => t;
    }
  }),
  ubi,
  kxS = L({
    "pipe.mjs"() {
      E(), ubi = (...t) => t.reduce((e, n) => i => n(e(i)));
    }
  }),
  x2a,
  wxS = L({
    "progress.mjs"() {
      E(), x2a = (t, e, n) => {
        const i = e - t;
        return i ? (n - t) / i : 1;
      };
    }
  }),
  A2a,
  CxS = L({
    "subscription-manager.mjs"() {
      E(), fxS(), A2a = class {
        constructor() {
          this.subscriptions = [];
        }
        add(t) {
          return pxS(this.subscriptions, t), () => mxS(this.subscriptions, t);
        }
        notify(t, e, n) {
          const i = this.subscriptions.length;
          if (i) if (i === 1) this.subscriptions[0](t, e, n);else for (let r = 0; r < i; r++) {
            const s = this.subscriptions[r];
            s && s(t, e, n);
          }
        }
        getSize() {
          return this.subscriptions.length;
        }
        clear() {
          this.subscriptions.length = 0;
        }
      };
    }
  }),
  Awe,
  D2e,
  TxS = L({
    "time-conversion.mjs"() {
      E(), Awe = t => t * 1e3, D2e = t => t / 1e3;
    }
  }),
  R2a,
  ExS = L({
    "velocity-per-second.mjs"() {
      E(), R2a = (t, e) => e ? t * (1e3 / e) : 0;
    }
  });
function Q$r(t, e, n) {
  t || P2a.has(e) || (console.warn(C2a(e, n)), P2a.add(e));
}
var P2a,
  IxS = L({
    "warn-once.mjs"() {
      E(), Gyp(), P2a = new Set();
    }
  });
function xxS(t, e, n, i, r) {
  let s,
    o,
    a = 0;
  do o = e + (n - e) / 2, s = M2a(o, i, r) - t, s > 0 ? n = o : e = o; while (Math.abs(s) > Kyp && ++a < Yyp);
  return o;
}
function dbi(t, e, n, i) {
  if (t === e && n === i) return cWt;
  const r = s => xxS(s, 0, 1, t, n);
  return s => s === 0 || s === 1 ? s : M2a(r(s), e, i);
}
var M2a,
  Kyp,
  Yyp,
  D2a = L({
    "cubic-bezier.mjs"() {
      E(), I2a(), M2a = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, Kyp = 1e-7, Yyp = 12;
    }
  }),
  N2a,
  Xyp = L({
    "mirror.mjs"() {
      E(), N2a = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2;
    }
  }),
  L2a,
  Qyp = L({
    "reverse.mjs"() {
      E(), L2a = t => e => 1 - t(1 - e);
    }
  }),
  O2a,
  Z$r,
  F2a,
  B2a = L({
    "back.mjs"() {
      E(), D2a(), Xyp(), Qyp(), O2a = dbi(.33, 1.53, .69, .99), Z$r = L2a(O2a), F2a = N2a(Z$r);
    }
  }),
  U2a,
  Zyp = L({
    "anticipate.mjs"() {
      E(), B2a(), U2a = t => t >= 1 ? 1 : (t *= 2) < 1 ? .5 * Z$r(t) : .5 * (2 - Math.pow(2, -10 * (t - 1)));
    }
  }),
  J$r,
  Jyp,
  j2a,
  e1p = L({
    "circ.mjs"() {
      E(), Xyp(), Qyp(), J$r = t => 1 - Math.sin(Math.acos(t)), Jyp = L2a(J$r), j2a = N2a(J$r);
    }
  }),
  t1p,
  n1p,
  $2a,
  i1p = L({
    "ease.mjs"() {
      E(), D2a(), t1p = dbi(.42, 0, 1, 1), n1p = dbi(0, 0, .58, 1), $2a = dbi(.42, 0, .58, 1);
    }
  }),
  r1p,
  AxS = L({
    "is-easing-array.mjs"() {
      E(), r1p = t => Array.isArray(t) && typeof t[0] != "number";
    }
  }),
  H2a,
  s1p = L({
    "is-bezier-definition.mjs"() {
      E(), H2a = t => Array.isArray(t) && typeof t[0] == "number";
    }
  }),
  W2a,
  o1p,
  G2a,
  RxS = L({
    "map.mjs"() {
      E(), qyp(), I2a(), Zyp(), B2a(), e1p(), D2a(), i1p(), s1p(), W2a = {
        linear: cWt,
        easeIn: t1p,
        easeInOut: $2a,
        easeOut: n1p,
        circIn: J$r,
        circInOut: j2a,
        circOut: Jyp,
        backIn: Z$r,
        backInOut: F2a,
        backOut: O2a,
        anticipate: U2a
      }, o1p = t => typeof t == "string", G2a = t => {
        if (H2a(t)) {
          wGe(t.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
          const [e, n, i, r] = t;
          return dbi(e, n, i, r);
        } else if (o1p(t)) return wGe(W2a[t] !== void 0, `Invalid easing type '${t}'`, "invalid-easing-type"), W2a[t];
        return t;
      };
    }
  }),
  CA = L({
    "index.mjs"() {
      E(), gxS(), qyp(), vxS(), _xS(), bxS(), yxS(), SxS(), I2a(), kxS(), wxS(), CxS(), TxS(), ExS(), IxS(), Zyp(), B2a(), e1p(), i1p(), s1p(), AxS(), RxS();
    }
  }),
  hbi,
  PxS = L({
    "order.mjs"() {
      E(), hbi = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
    }
  });
function MxS(t) {
  let e = new Set(),
    n = new Set(),
    i = !1,
    r = !1;
  const s = new WeakSet();
  let o = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function a(c) {
    s.has(c) && (l.schedule(c), t()), c(o);
  }
  const l = {
    schedule: (c, u = !1, d = !1) => {
      const p = d && i ? e : n;
      return u && s.add(c), p.add(c), c;
    },
    cancel: c => {
      n.delete(c), s.delete(c);
    },
    process: c => {
      if (o = c, i) {
        r = !0;
        return;
      }
      i = !0;
      const u = e;
      e = n, n = u, e.forEach(a), e.clear(), i = !1, r && (r = !1, l.process(c));
    }
  };
  return l;
}
var DxS = L({
  "render-step.mjs"() {
    E();
  }
});
function a1p(t, e) {
  let n = !1,
    i = !0;
  const r = {
      delta: 0,
      timestamp: 0,
      isProcessing: !1
    },
    s = () => n = !0,
    o = hbi.reduce((S, k) => (S[k] = MxS(s), S), {}),
    {
      setup: a,
      read: l,
      resolveKeyframes: c,
      preUpdate: u,
      update: d,
      preRender: h,
      render: p,
      postRender: f
    } = o,
    g = () => {
      const S = hst.useManualTiming,
        k = S ? r.timestamp : performance.now();
      n = !1, S || (r.delta = i ? 1e3 / 60 : Math.max(Math.min(k - r.timestamp, l1p), 1)), r.timestamp = k, r.isProcessing = !0, a.process(r), l.process(r), c.process(r), u.process(r), d.process(r), h.process(r), p.process(r), f.process(r), r.isProcessing = !1, n && e && (i = !1, t(g));
    },
    _ = () => {
      n = !0, i = !0, r.isProcessing || t(g);
    };
  return {
    schedule: hbi.reduce((S, k) => {
      const w = o[k];
      return S[k] = (T, I = !1, A = !1) => (n || _(), w.schedule(T, I, A)), S;
    }, {}),
    cancel: S => {
      for (let k = 0; k < hbi.length; k++) o[hbi[k]].cancel(S);
    },
    state: r,
    steps: o
  };
}
var l1p,
  c1p = L({
    "batcher.mjs"() {
      E(), CA(), PxS(), DxS(), l1p = 40;
    }
  }),
  Rwe,
  eHr,
  pbi,
  NxS,
  Q0t = L({
    "frame.mjs"() {
      E(), CA(), c1p(), {
        schedule: Rwe,
        cancel: eHr,
        state: pbi,
        steps: NxS
      } = a1p(typeof requestAnimationFrame < "u" ? requestAnimationFrame : cWt, !0);
    }
  });
function LxS() {
  tHr = void 0;
}
var tHr,
  N_e,
  bwn = L({
    "sync-time.mjs"() {
      E(), CA(), Q0t(), N_e = {
        now: () => (tHr === void 0 && N_e.set(pbi.isProcessing || hst.useManualTiming ? pbi.timestamp : performance.now()), tHr),
        set: t => {
          tHr = t, queueMicrotask(LxS);
        }
      };
    }
  });
function u1p(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
var q2a,
  z2a,
  d1p,
  nHr,
  h1p,
  mbi = L({
    "is-css-variable.mjs"() {
      E(), q2a = t => e => typeof e == "string" && e.startsWith(t), z2a = q2a("--"), d1p = q2a("var(--"), nHr = t => d1p(t) ? h1p.test(t.split("/*")[0].trim()) : !1, h1p = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
    }
  }),
  uWt,
  ywn,
  fbi,
  dWt = L({
    "index.mjs"() {
      E(), CA(), uWt = {
        test: t => typeof t == "number",
        parse: parseFloat,
        transform: t => t
      }, ywn = {
        ...uWt,
        transform: t => dst(0, 1, t)
      }, fbi = {
        ...uWt,
        default: 1
      };
    }
  }),
  Swn,
  V2a = L({
    "sanitize.mjs"() {
      E(), Swn = t => Math.round(t * 1e5) / 1e5;
    }
  }),
  iHr,
  K2a = L({
    "float-regex.mjs"() {
      E(), iHr = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
    }
  });
function OxS(t) {
  return t == null;
}
var FxS = L({
    "is-nullish.mjs"() {
      E();
    }
  }),
  p1p,
  BxS = L({
    "single-color-regex.mjs"() {
      E(), p1p = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;
    }
  }),
  rHr,
  Y2a,
  X2a = L({
    "utils.mjs"() {
      E(), K2a(), FxS(), BxS(), rHr = (t, e) => n => !!(typeof n == "string" && p1p.test(n) && n.startsWith(t) || e && !OxS(n) && Object.prototype.hasOwnProperty.call(n, e)), Y2a = (t, e, n) => i => {
        if (typeof i != "string") return i;
        const [r, s, o, a] = i.match(iHr);
        return {
          [t]: parseFloat(r),
          [e]: parseFloat(s),
          [n]: parseFloat(o),
          alpha: a !== void 0 ? parseFloat(a) : 1
        };
      };
    }
  }),
  m1p,
  sHr,
  Z0t,
  Q2a = L({
    "rgba.mjs"() {
      E(), CA(), dWt(), V2a(), X2a(), m1p = t => dst(0, 255, t), sHr = {
        ...uWt,
        transform: t => Math.round(m1p(t))
      }, Z0t = {
        test: rHr("rgb", "red"),
        parse: Y2a("red", "green", "blue"),
        transform: ({
          red: t,
          green: e,
          blue: n,
          alpha: i = 1
        }) => "rgba(" + sHr.transform(t) + ", " + sHr.transform(e) + ", " + sHr.transform(n) + ", " + Swn(ywn.transform(i)) + ")"
      };
    }
  });
function UxS(t) {
  let e = "",
    n = "",
    i = "",
    r = "";
  return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), i = t.substring(5, 7), r = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), i = t.substring(3, 4), r = t.substring(4, 5), e += e, n += n, i += i, r += r), {
    red: parseInt(e, 16),
    green: parseInt(n, 16),
    blue: parseInt(i, 16),
    alpha: r ? parseInt(r, 16) / 255 : 1
  };
}
var oHr,
  f1p = L({
    "hex.mjs"() {
      E(), Q2a(), X2a(), oHr = {
        test: rHr("#"),
        parse: UxS,
        transform: Z0t.transform
      };
    }
  }),
  kwn,
  CGe,
  hWt,
  X_,
  g1p,
  v1p,
  Z2a,
  wwn = L({
    "units.mjs"() {
      E(), kwn = t => ({
        test: e => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
        parse: parseFloat,
        transform: e => `${e}${t}`
      }), CGe = kwn("deg"), hWt = kwn("%"), X_ = kwn("px"), g1p = kwn("vh"), v1p = kwn("vw"), Z2a = {
        ...hWt,
        parse: t => hWt.parse(t) / 100,
        transform: t => hWt.transform(t * 100)
      };
    }
  }),
  pWt,
  _1p = L({
    "hsla.mjs"() {
      E(), dWt(), wwn(), V2a(), X2a(), pWt = {
        test: rHr("hsl", "hue"),
        parse: Y2a("hue", "saturation", "lightness"),
        transform: ({
          hue: t,
          saturation: e,
          lightness: n,
          alpha: i = 1
        }) => "hsla(" + Math.round(t) + ", " + hWt.transform(Swn(e)) + ", " + hWt.transform(Swn(n)) + ", " + Swn(ywn.transform(i)) + ")"
      };
    }
  }),
  JW,
  aHr = L({
    "index.mjs"() {
      E(), f1p(), _1p(), Q2a(), JW = {
        test: t => Z0t.test(t) || oHr.test(t) || pWt.test(t),
        parse: t => Z0t.test(t) ? Z0t.parse(t) : pWt.test(t) ? pWt.parse(t) : oHr.parse(t),
        transform: t => typeof t == "string" ? t : t.hasOwnProperty("red") ? Z0t.transform(t) : pWt.transform(t),
        getAnimatableNone: t => {
          const e = JW.parse(t);
          return e.alpha = 0, JW.transform(e);
        }
      };
    }
  }),
  b1p,
  jxS = L({
    "color-regex.mjs"() {
      E(), b1p = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
    }
  });
function $xS(t) {
  return isNaN(t) && typeof t == "string" && (t.match(iHr)?.length || 0) + (t.match(b1p)?.length || 0) > 0;
}
function Cwn(t) {
  const e = t.toString(),
    n = [],
    i = {
      color: [],
      number: [],
      var: []
    },
    r = [];
  let s = 0;
  const a = e.replace(w1p, l => (JW.test(l) ? (i.color.push(s), r.push(ePa), n.push(JW.parse(l))) : l.startsWith(k1p) ? (i.var.push(s), r.push(S1p), n.push(l)) : (i.number.push(s), r.push(J2a), n.push(parseFloat(l))), ++s, tPa)).split(tPa);
  return {
    values: n,
    split: a,
    indexes: i,
    types: r
  };
}
function HxS(t) {
  return Cwn(t).values;
}
function y1p({
  split: t,
  types: e
}) {
  const n = t.length;
  return i => {
    let r = "";
    for (let s = 0; s < n; s++) if (r += t[s], i[s] !== void 0) {
      const o = e[s];
      o === J2a ? r += Swn(i[s]) : o === ePa ? r += JW.transform(i[s]) : r += i[s];
    }
    return r;
  };
}
function WxS(t) {
  return y1p(Cwn(t));
}
function GxS(t) {
  const e = Cwn(t);
  return y1p(e)(e.values.map((i, r) => T1p(i, e.split[r])));
}
var J2a,
  ePa,
  S1p,
  k1p,
  tPa,
  w1p,
  C1p,
  T1p,
  N2e,
  pst = L({
    "index.mjs"() {
      E(), aHr(), jxS(), K2a(), V2a(), J2a = "number", ePa = "color", S1p = "var", k1p = "var(", tPa = "${}", w1p = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu, C1p = t => typeof t == "number" ? 0 : JW.test(t) ? JW.getAnimatableNone(t) : t, T1p = (t, e) => typeof t == "number" ? e?.trim().endsWith("/") ? t : 0 : C1p(t), N2e = {
        test: $xS,
        parse: HxS,
        createTransformer: WxS,
        getAnimatableNone: GxS
      };
    }
  });
function nPa(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function qxS({
  hue: t,
  saturation: e,
  lightness: n,
  alpha: i
}) {
  t /= 360, e /= 100, n /= 100;
  let r = 0,
    s = 0,
    o = 0;
  if (!e) r = s = o = n;else {
    const a = n < .5 ? n * (1 + e) : n + e - n * e,
      l = 2 * n - a;
    r = nPa(l, a, t + 1 / 3), s = nPa(l, a, t), o = nPa(l, a, t - 1 / 3);
  }
  return {
    red: Math.round(r * 255),
    green: Math.round(s * 255),
    blue: Math.round(o * 255),
    alpha: i
  };
}
var zxS = L({
  "hsla-to-rgba.mjs"() {
    E();
  }
});
function lHr(t, e) {
  return n => n > 0 ? e : t;
}
var E1p = L({
    "immediate.mjs"() {
      E();
    }
  }),
  Twn,
  gbi = L({
    "number.mjs"() {
      E(), Twn = (t, e, n) => t + (e - t) * n;
    }
  });
function I1p(t) {
  const e = A1p(t);
  if (lWt(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e) return !1;
  let n = e.parse(t);
  return e === pWt && (n = qxS(n)), n;
}
var cHr,
  x1p,
  A1p,
  iPa,
  VxS = L({
    "color.mjs"() {
      E(), CA(), f1p(), _1p(), zxS(), Q2a(), E1p(), gbi(), cHr = (t, e, n) => {
        const i = t * t,
          r = n * (e * e - i) + i;
        return r < 0 ? 0 : Math.sqrt(r);
      }, x1p = [oHr, Z0t, pWt], A1p = t => x1p.find(e => e.test(t)), iPa = (t, e) => {
        const n = I1p(t),
          i = I1p(e);
        if (!n || !i) return lHr(t, e);
        const r = {
          ...n
        };
        return s => (r.red = cHr(n.red, i.red, s), r.green = cHr(n.green, i.green, s), r.blue = cHr(n.blue, i.blue, s), r.alpha = Twn(n.alpha, i.alpha, s), Z0t.transform(r));
      };
    }
  });
function KxS(t, e) {
  return uHr.has(t) ? n => n <= 0 ? t : e : n => n >= 1 ? e : t;
}
var uHr,
  YxS = L({
    "visibility.mjs"() {
      E(), uHr = new Set(["none", "hidden"]);
    }
  });
function XxS(t, e) {
  return n => Twn(t, e, n);
}