function nmv(e) {
  const t = Zpv(166);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le;
  t[0] !== e ? ({
    ref: X,
    leading: M,
    label: y,
    labelText: A,
    labelSuffix: x,
    description: c,
    contentLayout: o,
    animateDescription: i,
    descriptionShimmer: h,
    descriptionColor: u,
    contentStyle: a,
    labelStyle: E,
    mainStyle: L,
    labelClassName: w,
    descriptionClassName: l,
    mainClassName: D,
    trailingIcon: le,
    onTrailingIconClick: Y,
    actionButton: n,
    hoverActions: v,
    actionsVisibility: ne,
    hoverActionsPlacement: oe,
    hoverActionsStyle: b,
    meta: O,
    metaClassName: F,
    highlighted: f,
    disabled: p,
    statusText: Q,
    editable: g,
    onLabelChange: q,
    onEditComplete: G,
    onEditCancel: B,
    className: s,
    onClick: H,
    onKeyDown: j,
    onPointerMove: z,
    role: K,
    tabIndex: ce,
    "aria-disabled": r,
    stylexStyles: ee,
    style: te,
    ...Z
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D, t[23] = L, t[24] = O, t[25] = F, t[26] = H, t[27] = B, t[28] = G, t[29] = j, t[30] = q, t[31] = z, t[32] = Y, t[33] = Z, t[34] = X, t[35] = K, t[36] = Q, t[37] = te, t[38] = ee, t[39] = ne, t[40] = oe, t[41] = ce, t[42] = le) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22], L = t[23], O = t[24], F = t[25], H = t[26], B = t[27], G = t[28], j = t[29], q = t[30], z = t[31], Y = t[32], Z = t[33], X = t[34], K = t[35], Q = t[36], te = t[37], ee = t[38], ne = t[39], oe = t[40], ce = t[41], le = t[42]);
  const ue = ne === void 0 ? "hover" : ne,
    de = oe === void 0 ? "separate" : oe,
    pe = xhu(!1);
  let fe;
  t[43] === Symbol.for("react.memo_cache_sentinel") ? (fe = Tr => {
    Tr !== null && (pe.current = !1, Tr.focus());
  }, t[43] = fe) : fe = t[43];
  const me = fe;
  let Ce;
  t[44] !== B || t[45] !== G ? (Ce = Tr => {
    Tr.key === "Enter" ? (Tr.preventDefault(), G?.(Tr.currentTarget.value)) : Tr.key === "Escape" && (Tr.preventDefault(), pe.current = !0, B?.());
  }, t[44] = B, t[45] = G, t[46] = Ce) : Ce = t[46];
  const ye = Ce;
  let ke;
  t[47] !== G ? (ke = Tr => {
    pe.current || G?.(Tr.currentTarget.value);
  }, t[47] = G, t[48] = ke) : ke = t[48];
  const Re = ke;
  let Ne;
  t[49] !== q ? (Ne = Tr => {
    q?.(Tr.target.value);
  }, t[49] = q, t[50] = Ne) : Ne = t[50];
  const Ke = Ne,
    qe = v !== void 0 && v.length > 0,
    je = O != null,
    it = qe && de === "replace-meta",
    Ge = it && !je && ue === "hover",
    Xe = H !== void 0,
    Be = Xe && !g,
    dt = Qpv(UBs),
    et = Jpv(),
    Qe = Z.id ?? et,
    lt = dt !== null && p !== !0 && g !== !0 && (Xe || qe),
    xe = lt && dt.highlightedRowId === Qe,
    rt = xhu(null);
  let Ue;
  t[51] !== X ? (Ue = Tr => {
    rt.current = Tr, typeof X == "function" ? X(Tr) : X && (X.current = Tr);
  }, t[51] = X, t[52] = Ue) : Ue = t[52];
  const mt = Ue,
    at = lt ? dt.rowLeaving : void 0;
  let Je, ht;
  t[53] !== at ? (Je = () => {
    if (at !== void 0) return () => {
      rt.current !== null && at(rt.current);
    };
  }, ht = [at], t[53] = at, t[54] = Je, t[55] = ht) : (Je = t[54], ht = t[55]), emv(Je, ht);
  let Ot;
  t[56] !== xe || t[57] !== lt || t[58] !== dt || t[59] !== z || t[60] !== Qe ? (Ot = lt ? Tr => {
    if (z?.(Tr), xe) return;
    dt.highlightRow(Qe);
    const wr = Tr.currentTarget;
    Chu(wr)?.contains(wr.ownerDocument.activeElement) === !0 && BBs(wr);
  } : z, t[56] = xe, t[57] = lt, t[58] = dt, t[59] = z, t[60] = Qe, t[61] = Ot) : Ot = t[61];
  const Tt = Ot,
    Wt = c !== void 0 && c.trim().length > 0,
    Pt = (o ?? (Wt || x !== void 0 || D !== void 0 ? "inline-description" : "label")) === "inline-description",
    Kt = typeof y == "string" ? y : A,
    gt = p === !0 || g === !0;
  let st;
  t[62] !== Xe || t[63] !== gt || t[64] !== H ? (st = Xe ? Tr => {
    if (gt) {
      Tr.preventDefault(), Tr.stopPropagation();
      return;
    }
    H(Tr);
  } : void 0, t[62] = Xe, t[63] = gt, t[64] = H, t[65] = st) : st = t[65];
  const tt = st;
  let St;
  t[66] !== Xe || t[67] !== gt || t[68] !== j ? (St = Xe || j ? Tr => {
    j?.(Tr), !(Tr.defaultPrevented || !Xe || gt || Tr.currentTarget !== Tr.target) && (Tr.key === "Enter" || Tr.key === " ") && (Tr.preventDefault(), Tr.currentTarget.click());
  } : void 0, t[66] = Xe, t[67] = gt, t[68] = j, t[69] = St) : St = t[69];
  const kt = St;
  let bt;
  t[70] !== p || t[71] !== tt || t[72] !== kt || t[73] !== Be || t[74] !== Xe || t[75] !== lt || t[76] !== K || t[77] !== ce ? (bt = Xe ? {
    onClick: tt,
    onKeyDown: kt,
    role: K ?? (Be ? "button" : void 0),
    tabIndex: ce ?? (Be && !p ? 0 : void 0)
  } : {
    onKeyDown: kt,
    role: K,
    tabIndex: ce ?? (lt ? -1 : void 0)
  }, t[70] = p, t[71] = tt, t[72] = kt, t[73] = Be, t[74] = Xe, t[75] = lt, t[76] = K, t[77] = ce, t[78] = bt) : bt = t[78];
  const Bt = bt;
  let Xt, tn, ln, an, pn, In, Nn, Ln, Ni, Hi, Qn, Bn, Ti, cr, _r, Qr, Dr;
  if (t[79] !== ue || t[80] !== i || t[81] !== r || t[82] !== mt || t[83] !== s || t[84] !== a || t[85] !== c || t[86] !== l || t[87] !== u || t[88] !== h || t[89] !== p || t[90] !== g || t[91] !== Re || t[92] !== Ke || t[93] !== ye || t[94] !== Tt || t[95] !== qe || t[96] !== je || t[97] !== Be || t[98] !== f || t[99] !== v || t[100] !== b || t[101] !== y || t[102] !== w || t[103] !== E || t[104] !== x || t[105] !== M || t[106] !== D || t[107] !== L || t[108] !== O || t[109] !== F || t[110] !== xe || t[111] !== lt || t[112] !== Y || t[113] !== Z || t[114] !== Kt || t[115] !== it || t[116] !== Ge || t[117] !== Qe || t[118] !== Bt || t[119] !== Q || t[120] !== te || t[121] !== ee || t[122] !== le || t[123] !== Pt) {
    const Tr = Fdu(),
      wr = qr({
        rootClass: "ui-tray-row",
        stylexStyles: [Tr.root, ee ?? null],
        className: s,
        style: te
      }),
      gs = Pn(Tr.content, a),
      Er = Pn(Tr.leading),
      so = Pn(Tr.label, E),
      ss = Pn(Tr.input),
      ra = Pn(Tr.trailingIcon),
      Vo = Pn(Tr.status),
      li = Pn(Tr.trailing, it && je ? CSt.trailingWithMeta : null, Ge ? CSt.trailingWithoutMeta : null),
      gr = Pn(Tr.meta, it && ue === "always" ? CSt.hiddenMeta : null, it && ue === "hover" ? CSt.metaAtRest : null),
      es = it && je ? CSt.actionsWithMeta : Ge ? CSt.actionsWithoutMeta : null;
    Xt = mt, tn = wr.className, ln = f || void 0, an = g || void 0, pn = Be || void 0, In = p || void 0, Nn = qe || void 0, Ln = xe || void 0, t[141] !== lt || t[142] !== Qe ? (Ni = lt ? {
      id: Qe,
      ...qpv()
    } : null, t[141] = lt, t[142] = Qe, t[143] = Ni) : Ni = t[143], Hi = p ? !0 : r, Qn = Bt, Bn = Tt, Ti = wr.style, cr = Z, _r = S5i("div", {
      className: ri("ui-tray-row__content", gs.className),
      style: gs.style,
      children: [M ? Z6("span", {
        className: ri("ui-tray-row__leading", Er.className),
        style: Er.style,
        children: M
      }) : null, g ? Z6("input", {
        ref: me,
        type: "text",
        className: ri("ui-tray-row__input", ss.className),
        style: ss.style,
        value: typeof y == "string" ? y : "",
        onChange: Ke,
        onKeyDown: ye,
        onBlur: Re
      }) : Pt ? Z6(Hpv, {
        animateDescription: i,
        description: c,
        descriptionClassName: l,
        descriptionColor: u,
        descriptionShimmer: h,
        label: y,
        labelClassName: w,
        labelStyle: E,
        labelSuffix: x,
        mainClassName: D,
        mainStyle: L
      }) : Kt !== void 0 ? Z6(Zh, {
        content: Z6(cy, {
          title: Kt
        }),
        maxWidth: 360,
        placement: "top",
        children: Z6("span", {
          className: ri("ui-tray-row__label", so.className, w),
          style: so.style,
          children: y
        })
      }) : Z6("span", {
        className: ri("ui-tray-row__label", so.className, w),
        style: so.style,
        children: y
      }), le && !g && Z6("button", {
        type: "button",
        className: ri("ui-tray-row__trailing-icon", ra.className),
        style: ra.style,
        onClick: Ra => {
          Ra.stopPropagation(), Y?.();
        },
        "aria-label": "More info",
        children: Z6(ki, {
          name: le,
          size: "sm"
        })
      })]
    }), Qr = Q && !g && Z6("span", {
      className: ri("ui-tray-row__status", Vo.className),
      style: Vo.style,
      children: Q
    }), Dr = (je || qe) && !g && S5i("div", {
      className: ri("ui-tray-row__trailing", li.className),
      "data-component": "tray-row-trailing",
      style: li.style,
      children: [je && Z6("span", {
        className: ri("ui-tray-row__meta", gr.className, F),
        "data-component": "tray-row-meta",
        style: gr.style,
        children: O
      }), qe && Z6(N4t, {
        children: Z6(khu, {
          rootStyle: [es, b],
          visibility: ue,
          children: v.map(imv)
        })
      })]
    }), t[79] = ue, t[80] = i, t[81] = r, t[82] = mt, t[83] = s, t[84] = a, t[85] = c, t[86] = l, t[87] = u, t[88] = h, t[89] = p, t[90] = g, t[91] = Re, t[92] = Ke, t[93] = ye, t[94] = Tt, t[95] = qe, t[96] = je, t[97] = Be, t[98] = f, t[99] = v, t[100] = b, t[101] = y, t[102] = w, t[103] = E, t[104] = x, t[105] = M, t[106] = D, t[107] = L, t[108] = O, t[109] = F, t[110] = xe, t[111] = lt, t[112] = Y, t[113] = Z, t[114] = Kt, t[115] = it, t[116] = Ge, t[117] = Qe, t[118] = Bt, t[119] = Q, t[120] = te, t[121] = ee, t[122] = le, t[123] = Pt, t[124] = Xt, t[125] = tn, t[126] = ln, t[127] = an, t[128] = pn, t[129] = In, t[130] = Nn, t[131] = Ln, t[132] = Ni, t[133] = Hi, t[134] = Qn, t[135] = Bn, t[136] = Ti, t[137] = cr, t[138] = _r, t[139] = Qr, t[140] = Dr;
  } else Xt = t[124], tn = t[125], ln = t[126], an = t[127], pn = t[128], In = t[129], Nn = t[130], Ln = t[131], Ni = t[132], Hi = t[133], Qn = t[134], Bn = t[135], Ti = t[136], cr = t[137], _r = t[138], Qr = t[139], Dr = t[140];
  let si;
  t[144] !== n || t[145] !== g ? (si = n && !g && Z6(Sr, {
    rootStyle: Ahu.root,
    size: n.size ?? "sm",
    variant: n.variant ?? "text",
    onClick: Tr => {
      Tr.stopPropagation(), n.onClick();
    },
    children: n.label
  }), t[144] = n, t[145] = g, t[146] = si) : si = t[146];
  let Pr;
  return t[147] !== Xt || t[148] !== tn || t[149] !== ln || t[150] !== an || t[151] !== pn || t[152] !== In || t[153] !== Nn || t[154] !== Ln || t[155] !== Ni || t[156] !== Hi || t[157] !== Qn || t[158] !== Bn || t[159] !== Ti || t[160] !== cr || t[161] !== _r || t[162] !== Qr || t[163] !== Dr || t[164] !== si ? (Pr = S5i("div", {
    ref: Xt,
    className: tn,
    "data-highlighted": ln,
    "data-editable": an,
    "data-clickable": pn,
    "data-disabled": In,
    "data-has-hover-actions": Nn,
    "data-nav-highlighted": Ln,
    ...Ni,
    "aria-disabled": Hi,
    ...Qn,
    onPointerMove: Bn,
    style: Ti,
    ...cr,
    children: [_r, Qr, Dr, si]
  }), t[147] = Xt, t[148] = tn, t[149] = ln, t[150] = an, t[151] = pn, t[152] = In, t[153] = Nn, t[154] = Ln, t[155] = Ni, t[156] = Hi, t[157] = Qn, t[158] = Bn, t[159] = Ti, t[160] = cr, t[161] = _r, t[162] = Qr, t[163] = Dr, t[164] = si, t[165] = Pr) : Pr = t[165], Pr;
}
function imv(e) {
  if ("render" in e) return Z6(tmv, {
    children: e.render
  }, e.key);
  if ("label" in e) {
    const r = `label-${e.label}-${e["aria-label"] ?? ""}`,
      s = S5i(Sr, {
        size: "sm",
        variant: e.variant ?? "text",
        disabled: e.disabled,
        "aria-label": e["aria-label"],
        onClick: o => {
          o.stopPropagation(), e.onClick();
        },
        ...e.dataAttributes,
        children: [e.icon !== void 0 && Z6(ki, {
          name: e.icon
        }), e.label]
      }, r);
    return e.tooltip === void 0 ? s : Z6(Zh, {
      content: Z6(cy, {
        title: e.tooltip
      }),
      children: s
    }, r);
  }
  const t = `icon-${e.icon}-${e["aria-label"]}`,
    n = e.variant === "text" ? {
      tone: e.tone,
      variant: "text"
    } : {
      tone: e.tone,
      variant: "ghost"
    },
    i = Z6(rp, {
      icon: e.icon,
      size: "sm",
      ...n,
      onClick: r => {
        r.stopPropagation(), e.onClick();
      },
      "aria-label": e["aria-label"],
      ...e.dataAttributes
    }, t);
  return !e.tooltip && !e.shortcut ? i : Z6(Zh, {
    content: Z6(cy, {
      title: e.tooltip ?? e["aria-label"],
      shortcut: e.shortcut
    }),
    children: i
  }, t);
}
var Ahu,
  CSt,
  rmv = W({
    "TrayRow.js"() {
      "use strict";

      I(), Ac(), Tf(), Wpv(), SSt(), whu(), Ihu(), yh(), C2(), ip(), O4t(), pw(), pF(), Ahu = {
        root: {
          kmuXW: "ui-2lah0s",
          k71WvV: "ui-obpz5z",
          $$css: !0
        }
      }, CSt = {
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
import { jsx as $Bs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as smv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Rhu, useRef as omv, useLayoutEffect as amv } from "./react-runtime/react/esm-index-production.js";
function cmv({
  key: e,
  currentIndex: t,
  rowCount: n
}) {
  switch (e) {
    case "ArrowDown":
      return Math.min(t + 1, n - 1);
    case "ArrowUp":
      return Math.max(t - 1, 0);
    case "Home":
      return 0;
    case "End":
      return n - 1;
    default:
      return;
  }
}
function lmv(e) {
  const t = smv(57);
  let n, i, r, s, o, a, c, l, u, h, p;
  t[0] !== e ? ({
    className: i,
    children: n,
    navigable: p,
    onBlur: r,
    onFocus: s,
    onKeyDown: o,
    onPointerLeave: a,
    ref: l,
    rootStyle: u,
    style: h,
    ...c
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11]);
  const g = p === void 0 ? !1 : p,
    [f, v] = Rhu(null),
    [b, y] = Rhu(null),
    w = omv(null);
  let E;
  t[12] !== l ? (E = ce => {
    w.current = ce, typeof l == "function" ? l(ce) : l && (l.current = ce);
  }, t[12] = l, t[13] = E) : E = t[13];
  const x = E;
  let A;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (A = ce => {
    const le = Chu(ce);
    le !== null && ce.contains(ce.ownerDocument.activeElement) && y(FBs(le).indexOf(ce));
  }, t[14] = A) : A = t[14];
  const M = A;
  let D, L;
  t[15] !== b ? (D = () => {
    if (b === null || w.current === null) return;
    y(null);
    const ce = FBs(w.current),
      le = ce[Math.min(b, ce.length - 1)];
    le !== void 0 && (v(le.id), BBs(le));
  }, L = [b], t[15] = b, t[16] = D, t[17] = L) : (D = t[16], L = t[17]), amv(D, L);
  let O;
  t[18] !== f || t[19] !== g ? (O = g ? {
    highlightedRowId: f,
    highlightRow: v,
    rowLeaving: M
  } : null, t[18] = f, t[19] = g, t[20] = O) : O = t[20];
  const F = O;
  let H;
  t[21] !== i || t[22] !== u || t[23] !== h ? (H = qr({
    rootClass: "ui-tray-rows",
    stylexStyles: [Bdv(), u],
    className: i,
    style: h
  }), t[21] = i, t[22] = u, t[23] = h, t[24] = H) : H = t[24];
  const B = H;
  if (F === null) {
    let ce;
    return t[25] !== n || t[26] !== r || t[27] !== s || t[28] !== o || t[29] !== a || t[30] !== c || t[31] !== l || t[32] !== B.className || t[33] !== B.style ? (ce = $Bs("div", {
      ref: l,
      className: B.className,
      onBlur: r,
      onFocus: s,
      onKeyDown: o,
      onPointerLeave: a,
      style: B.style,
      ...c,
      children: n
    }), t[25] = n, t[26] = r, t[27] = s, t[28] = o, t[29] = a, t[30] = c, t[31] = l, t[32] = B.className, t[33] = B.style, t[34] = ce) : ce = t[34], ce;
  }
  let G;
  t[35] !== o ? (G = ce => {
    if (o?.(ce), ce.defaultPrevented || ce.metaKey || ce.ctrlKey || ce.altKey || ce.shiftKey || !Kpv(ce.target)) return;
    if (ce.key === " ") {
      ce.preventDefault();
      return;
    }
    const le = FBs(ce.currentTarget),
      ue = cmv({
        key: ce.key,
        currentIndex: le.indexOf(ce.target),
        rowCount: le.length
      }),
      de = ue === void 0 ? void 0 : le[ue];
    de !== void 0 && (ce.preventDefault(), ce.stopPropagation(), v(de.id), BBs(de));
  }, t[35] = o, t[36] = G) : G = t[36];
  const j = G;
  let q;
  t[37] !== s ? (q = ce => {
    s?.(ce);
    const le = Ypv(ce.target);
    le !== null && le.id !== "" && ce.currentTarget.contains(le) && v(le.id);
  }, t[37] = s, t[38] = q) : q = t[38];
  const z = q;
  let Y;
  t[39] !== r ? (Y = ce => {
    r?.(ce), ce.currentTarget.contains(ce.relatedTarget) || v(null);
  }, t[39] = r, t[40] = Y) : Y = t[40];
  const Z = Y;
  let X;
  t[41] !== a ? (X = ce => {
    a?.(ce), ce.currentTarget.contains(ce.currentTarget.ownerDocument.activeElement) || v(null);
  }, t[41] = a, t[42] = X) : X = t[42];
  const K = X,
    Q = B.className,
    te = B.style;
  let ee;
  t[43] === Symbol.for("react.memo_cache_sentinel") ? (ee = zpv(), t[43] = ee) : ee = t[43];
  let ne;
  t[44] !== x || t[45] !== n || t[46] !== Z || t[47] !== z || t[48] !== j || t[49] !== K || t[50] !== c || t[51] !== B.className || t[52] !== B.style ? (ne = $Bs("div", {
    ref: x,
    className: Q,
    onBlur: Z,
    onFocus: z,
    onKeyDown: j,
    onPointerLeave: K,
    style: te,
    ...ee,
    ...c,
    children: n
  }), t[44] = x, t[45] = n, t[46] = Z, t[47] = z, t[48] = j, t[49] = K, t[50] = c, t[51] = B.className, t[52] = B.style, t[53] = ne) : ne = t[53];
  let oe;
  return t[54] !== F || t[55] !== ne ? (oe = $Bs(UBs.Provider, {
    value: F,
    children: ne
  }), t[54] = F, t[55] = ne, t[56] = oe) : oe = t[56], oe;
}
var umv = W({
  "TrayRows.js"() {
    "use strict";

    I(), SSt(), Ihu(), yh();
  }
});
function dmv(e, t) {
  return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
var hmv = W({
  "format-error-message.mjs"() {
    I();
  }
});
function pmv(e, t, n) {
  e || HBs.has(t) || (console.warn(dmv(t, n)), HBs.add(t));
}
var HBs,
  mmv = W({
    "warn-once.mjs"() {
      I(), hmv(), HBs = new Set();
    }
  }),
  WBs = W({
    "index.mjs"() {
      I(), mmv();
    }
  }),
  k5i,
  GBs,
  Mhu = W({
    "state.mjs"() {
      I(), k5i = {
        current: null
      }, GBs = {
        current: !1
      };
    }
  });
function gmv() {
  if (GBs.current = !0, !!Dhu) if (window.matchMedia) {
    const e = window.matchMedia("(prefers-reduced-motion)"),
      t = () => k5i.current = e.matches;
    e.addEventListener("change", t), t();
  } else k5i.current = !1;
}
var Dhu,
  fmv = W({
    "index.mjs"() {
      I(), Mhu(), Dhu = typeof window < "u";
    }
  }),
  jBs = W({
    "index.mjs"() {
      I(), fmv(), Mhu();
    }
  });
import { createContext as vmv } from "./react-runtime/react/esm-index-production.js";
var Phu,
  _mv = W({
    "MotionConfigContext.mjs"() {
      "use client";

      I(), Phu = vmv({
        transformPagePoint: e => e,
        isStatic: !1,
        reducedMotion: "never"
      });
    }
  });
import { useState as bmv } from "./react-runtime/react/esm-index-production.js";
function ymv() {
  !GBs.current && gmv();
  const [e] = bmv(k5i.current);
  return process.env.NODE_ENV !== "production" && pmv(e !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled"), e;
}
var Smv = W({
  "use-reduced-motion.mjs"() {
    "use client";

    I(), jBs(), WBs();
  }
});
import { useContext as kmv } from "./react-runtime/react/esm-index-production.js";
function wmv() {
  const e = ymv(),
    {
      reducedMotion: t
    } = kmv(Phu);
  return t === "never" ? !1 : t === "always" ? !0 : e;
}
var Cmv = W({
    "use-reduced-motion-config.mjs"() {
      "use client";

      I(), _mv(), Smv();
    }
  }),
  Lhu = W({
    "index.mjs"() {
      I(), jBs(), jBs(), Cmv(), WBs(), WBs();
    }
  }),
  Tmv = W({
    "react.mjs"() {
      I(), Lhu(), Lhu();
    }
  });
import { jsx as VBs, jsxs as Emv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Imv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as xmv, useId as Amv, useEffectEvent as Rmv, useEffect as Mmv } from "./react-runtime/react/esm-index-production.js";
function Nhu(e) {
  const t = Imv(56);
  let n, i, r, s, o, a, c, l;
  t[0] !== e ? ({
    id: r,
    stepIndex: o,
    title: l,
    children: n,
    scrollBlock: c,
    className: i,
    style: a,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8]);
  const u = c === void 0 ? "nearest" : c;
  D7t("Tray.Step");
  const {
      currentStepIndex: h,
      scrollViewportRef: p
    } = UAn("Tray.Step"),
    g = xmv(null),
    f = h === o,
    v = `${Amv()}-title`,
    b = wmv();
  let y;
  t[9] !== b ? (y = () => b ? "auto" : "smooth", t[9] = b, t[10] = y) : y = t[10];
  const w = Rmv(y);
  let E;
  t[11] !== w || t[12] !== f || t[13] !== u || t[14] !== p ? (E = () => {
    if (f && g.current && p.current) {
      const X = p.current,
        K = g.current,
        Q = K.offsetTop,
        te = K.offsetHeight,
        ee = X.clientHeight;
      let ne;
      e: switch (u) {
        case "start":
          {
            ne = Q;
            break e;
          }
        case "center":
          {
            ne = Q - ee / 2 + te / 2;
            break e;
          }
        case "end":
          {
            ne = Q - ee + te;
            break e;
          }
        default:
          {
            const oe = X.scrollTop,
              ce = oe + ee;
            if (Q >= oe && Q + te <= ce) return;
            Q < oe ? ne = Q : ne = Q - ee + te;
          }
      }
      X.scrollTo({
        top: ne,
        behavior: w()
      });
    }
  }, t[11] = w, t[12] = f, t[13] = u, t[14] = p, t[15] = E) : E = t[15];
  let x;
  t[16] !== f || t[17] !== u || t[18] !== p ? (x = [f, u, p], t[16] = f, t[17] = u, t[18] = p, t[19] = x) : x = t[19], Mmv(E, x);
  let A, M, D, L, O, F, H, B, G, j, q, z;
  if (t[20] !== i || t[21] !== r || t[22] !== f || t[23] !== s || t[24] !== a || t[25] !== l || t[26] !== v) {
    const X = Ndv(),
      K = qr({
        rootClass: "ui-tray-step",
        stylexStyles: X.root,
        className: i,
        style: a
      }),
      Q = Pn(X.header),
      te = Pn(X.title);
    A = Pn(X.options), G = g, j = r, q = "group", z = v, M = K.className, t[39] === Symbol.for("react.memo_cache_sentinel") ? (D = Ipv(), t[39] = D) : D = t[39], L = f || void 0, O = K.style, F = s, H = VBs("div", {
      className: ri("ui-tray-step__header", Q.className),
      style: Q.style,
      children: VBs("div", {
        id: v,
        className: ri("ui-tray-step__title", te.className),
        style: te.style,
        children: l
      })
    }), B = ri("ui-tray-step__options", A.className), t[20] = i, t[21] = r, t[22] = f, t[23] = s, t[24] = a, t[25] = l, t[26] = v, t[27] = A, t[28] = M, t[29] = D, t[30] = L, t[31] = O, t[32] = F, t[33] = H, t[34] = B, t[35] = G, t[36] = j, t[37] = q, t[38] = z;
  } else A = t[27], M = t[28], D = t[29], L = t[30], O = t[31], F = t[32], H = t[33], B = t[34], G = t[35], j = t[36], q = t[37], z = t[38];
  let Y;
  t[40] !== n || t[41] !== A.style || t[42] !== B ? (Y = VBs("div", {
    className: B,
    style: A.style,
    children: n
  }), t[40] = n, t[41] = A.style, t[42] = B, t[43] = Y) : Y = t[43];
  let Z;
  return t[44] !== M || t[45] !== D || t[46] !== L || t[47] !== O || t[48] !== F || t[49] !== H || t[50] !== Y || t[51] !== G || t[52] !== j || t[53] !== q || t[54] !== z ? (Z = Emv("div", {
    ref: G,
    id: j,
    role: q,
    "aria-labelledby": z,
    className: M,
    ...D,
    "data-active": L,
    style: O,
    ...F,
    children: [H, Y]
  }), t[44] = M, t[45] = D, t[46] = L, t[47] = O, t[48] = F, t[49] = H, t[50] = Y, t[51] = G, t[52] = j, t[53] = q, t[54] = z, t[55] = Z) : Z = t[55], Z;
}
var Ohu = W({
  "TrayStep.js"() {
    "use strict";

    I(), Ac(), Tmv(), Tf(), SSt(), BAn(), P7t(), _5i(), yh();
  }
});
import { jsx as Dmv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as Fhu, useState as Pmv, useLayoutEffect as Lmv, Children as Nmv, isValidElement as Omv } from "./react-runtime/react/esm-index-production.js";
function Fmv({
  children: e
}) {
  D7t("Tray.Steps");
  const {
      currentStepIndex: t
    } = UAn("Tray.Steps"),
    n = Fhu(null),
    i = Fhu(!1),
    [r, s] = Pmv({
      index: t,
      direction: "idle"
    });
  if (r.index !== t) {
    const l = n.current;
    i.current = l?.contains(l.ownerDocument.activeElement) ?? !1, s({
      index: t,
      direction: t > r.index ? "forward" : "back"
    });
  }
  Lmv(() => {
    i.current && (i.current = !1, Apv(n.current)?.focus());
  });
  const a = Nmv.toArray(e).filter(l => Omv(l) && l.type === Nhu).find(l => l.props.stepIndex === r.index);
  if (a === void 0) return null;
  const c = Pn(w5i.slide, r.direction === "forward" ? w5i.forward : r.direction === "back" ? w5i.back : null);
  return Dmv("div", {
    ref: n,
    className: c.className,
    "data-component": "tray-steps-slide",
    style: c.style,
    children: a
  }, r.index);
}
var w5i,
  Bmv = W({
    "TraySteps.js"() {
      "use strict";

      I(), Ac(), BAn(), P7t(), Ohu(), _5i(), w5i = {
        slide: {
          kzqmXN: "ui-h8yej3",
          k44tkh: "ui-gyzkii",
          kyAemX: "ui-2564zg",
          kWV6AL: "ui-skzprw",
          $$css: !0
        },
        forward: {
          kKVMdj: "ui-12ja3x5 ui-1aquc0h",
          $$css: !0
        },
        back: {
          kKVMdj: "ui-1czni7b ui-1aquc0h",
          $$css: !0
        }
      };
    }
  });
import { jsx as C5i, jsxs as Umv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Bhu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as $mv, useContext as Uhu, useRef as $hu, useEffect as Hmv, Children as Wmv, isValidElement as qBs } from "./react-runtime/react/esm-index-production.js";
function Gmv(e) {
  const t = Bhu(3),
    {
      children: n,
      motion: i
    } = e,
    r = i === void 0 ? "suppressed" : i,
    s = Uhu(E5i),
    o = s === "suppressed" ? s : r;
  let a;
  return t[0] !== n || t[1] !== o ? (a = C5i(E5i.Provider, {
    value: o,
    children: n
  }), t[0] = n, t[1] = o, t[2] = a) : a = t[2], a;
}
function Hhu(e) {
  const t = Bhu(89);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x;
  t[0] !== e ? ({
    children: n,
    currentStepIndex: r,
    onStepChange: o,
    totalSteps: f,
    enableKeyboardNavigation: v,
    onSubmit: a,
    onCancel: s,
    maxHeight: b,
    visible: y,
    placement: w,
    motion: u,
    size: E,
    surface: x,
    scrollAreaCollapsed: p,
    className: i,
    style: g,
    rootStyle: h,
    ref: l,
    ...c
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19]);
  const A = f === void 0 ? 1 : f,
    M = v === void 0 ? !1 : v,
    D = b === void 0 ? 220 : b,
    L = y === void 0 ? !0 : y,
    O = w === void 0 ? "bottom" : w,
    F = E === void 0 ? "fill" : E,
    H = x === void 0 ? "elevated" : x,
    B = Uhu(E5i),
    G = u ?? B ?? "default",
    [j, q] = iq(r, 0, o, "Tray.Root"),
    z = $hu(null);
  let Y;
  t[20] !== l ? (Y = et => {
    z.current = et, typeof l == "function" ? l(et) : l && (l.current = et);
  }, t[20] = l, t[21] = Y) : Y = t[21];
  const Z = Y,
    X = $hu(null);
  let K;
  t[22] === Symbol.for("react.memo_cache_sentinel") ? (K = et => {
    X.current = et?.viewportElement ?? null;
  }, t[22] = K) : K = t[22];
  const Q = K,
    te = j === 0,
    ee = j === A - 1;
  let ne;
  t[23] !== j || t[24] !== ee || t[25] !== q ? (ne = () => {
    ee || q(j + 1);
  }, t[23] = j, t[24] = ee, t[25] = q, t[26] = ne) : ne = t[26];
  const oe = ne;
  let ce;
  t[27] !== j || t[28] !== te || t[29] !== q ? (ce = () => {
    te || q(j - 1);
  }, t[27] = j, t[28] = te, t[29] = q, t[30] = ce) : ce = t[30];
  const le = ce;
  let ue, de;
  t[31] !== M || t[32] !== oe || t[33] !== le || t[34] !== ee || t[35] !== s || t[36] !== a || t[37] !== L ? (ue = () => {
    if (!M || !L) return;
    const et = xe => {
        const rt = z.current;
        if (!rt) return;
        const mt = rt.ownerDocument.activeElement;
        if (!(mt instanceof HTMLElement) || !rt.contains(mt) || mt.tagName === "INPUT" || mt.tagName === "TEXTAREA" || mt.isContentEditable || xe.metaKey || xe.ctrlKey || xe.altKey) return;
        const Je = vhu(rt) ?? rt,
          ht = _hu(Je);
        if ((xe.key === "ArrowDown" || xe.key === "ArrowUp") && ht.length > 0) {
          xe.preventDefault();
          const Ot = ht.indexOf(mt),
            Tt = xe.key === "ArrowDown" ? 1 : -1,
            Wt = Ot < 0 ? 0 : (Ot + Tt + ht.length) % ht.length;
          ht[Wt]?.focus(T5i);
          return;
        }
        if (xe.key.length === 1) {
          const Ot = xe.key.toUpperCase().charCodeAt(0) - 65;
          if (Ot >= 0 && Ot < ht.length) {
            xe.preventDefault();
            const Tt = ht[Ot];
            Tt.click(), Tt.focus(T5i);
            return;
          }
        }
        e: switch (xe.key) {
          case "ArrowDown":
          case "ArrowRight":
            {
              xe.preventDefault(), oe();
              break e;
            }
          case "ArrowUp":
          case "ArrowLeft":
            {
              xe.preventDefault(), le();
              break e;
            }
          case "Home":
          case "End":
            {
              if (ht.length === 0 || bhu(mt) !== mt) break e;
              xe.preventDefault(), (xe.key === "Home" ? ht[0] : ht[ht.length - 1])?.focus(T5i);
              break e;
            }
          case "Enter":
            {
              const Ot = bhu(mt);
              if (!Ot || !Rpv(Ot)) return;
              xe.preventDefault(), a ? a() : ee || oe();
              break e;
            }
          case "Escape":
            {
              xe.preventDefault(), s?.();
              break e;
            }
          default:
        }
      },
      Qe = xe => {
        if (xe.key !== "Escape" || xe.defaultPrevented || !s) return;
        const rt = z.current;
        if (!rt) return;
        const Ue = rt.ownerDocument.activeElement;
        !(Ue instanceof HTMLElement) || !rt.contains(Ue) || Ue.tagName !== "INPUT" && Ue.tagName !== "TEXTAREA" && !Ue.isContentEditable || (xe.preventDefault(), s());
      },
      lt = z.current?.ownerDocument.defaultView ?? window;
    return lt.addEventListener("keydown", et, !0), lt.addEventListener("keydown", Qe), () => {
      lt.removeEventListener("keydown", et, !0), lt.removeEventListener("keydown", Qe);
    };
  }, de = [M, oe, le, ee, s, a, L], t[31] = M, t[32] = oe, t[33] = le, t[34] = ee, t[35] = s, t[36] = a, t[37] = L, t[38] = ue, t[39] = de) : (ue = t[38], de = t[39]), Hmv(ue, de);
  let pe;
  t[40] !== j || t[41] !== oe || t[42] !== le || t[43] !== te || t[44] !== ee || t[45] !== s || t[46] !== a || t[47] !== F || t[48] !== A ? (pe = {
    currentStepIndex: j,
    totalSteps: A,
    goToNextStep: oe,
    goToPrevStep: le,
    isFirstStep: te,
    isLastStep: ee,
    onSubmit: a,
    onCancel: s,
    scrollViewportRef: X,
    size: F
  }, t[40] = j, t[41] = oe, t[42] = le, t[43] = te, t[44] = ee, t[45] = s, t[46] = a, t[47] = F, t[48] = A, t[49] = pe) : pe = t[49];
  const fe = pe;
  let me, Ce, ye, ke, Re;
  if (t[50] !== n) {
    const et = Wmv.toArray(n);
    Re = [], me = [], ye = [];
    for (const Qe of et) qBs(Qe) && Qe.type === ohu ? me.push(Qe) : qBs(Qe) && (Qe.type === lhu || Qe.type === thu) ? Re.push(Qe) : ye.push(Qe);
    Ce = ye.length > 0, ke = et.some(jmv), t[50] = n, t[51] = me, t[52] = Ce, t[53] = ye, t[54] = ke, t[55] = Re;
  } else me = t[51], Ce = t[52], ye = t[53], ke = t[54], Re = t[55];
  const Ne = ke;
  let Ke;
  if (t[56] !== Ne || t[57] !== Ce || t[58] !== te || t[59] !== ee || t[60] !== D || t[61] !== ye) {
    const et = Pn(Ldv());
    Ke = Ce ? Ne ? ye : C5i(n0, {
      ref: Q,
      maxHeight: D,
      topFadeSize: 24,
      bottomFadeSize: 24,
      topFadeStartOpacity: te ? 0 : 1,
      bottomFadeStartOpacity: ee ? 0 : 1,
      direction: "vertical",
      className: ri("ui-tray__scroll-area", et.className),
      contentStyle: Whu.content,
      style: et.style,
      children: ye
    }) : null, t[56] = Ne, t[57] = Ce, t[58] = te, t[59] = ee, t[60] = D, t[61] = ye, t[62] = Ke;
  } else Ke = t[62];
  const qe = Ke;
  let je;
  t[63] !== i || t[64] !== G || t[65] !== h || t[66] !== g || t[67] !== L ? (je = qr({
    rootClass: "ui-tray",
    stylexStyles: [Ddv({
      visible: L,
      motion: G
    }), h, G === "suppressed" ? Pdv() : null],
    className: i,
    style: g
  }), t[63] = i, t[64] = G, t[65] = h, t[66] = g, t[67] = L, t[68] = je) : je = t[68];
  const it = je,
    Ge = L ? c.inert : !0;
  let Xe;
  t[69] !== qe || t[70] !== p ? (Xe = qe && (p !== void 0 ? C5i(mFs, {
    "aria-hidden": p ? !0 : void 0,
    collapsed: p,
    className: "ui-tray__collapsible-scroll-area",
    inert: p ? !0 : void 0,
    children: qe
  }) : qe), t[69] = qe, t[70] = p, t[71] = Xe) : Xe = t[71];
  let Be;
  t[72] !== Z || t[73] !== me || t[74] !== G || t[75] !== O || t[76] !== c || t[77] !== F || t[78] !== H || t[79] !== Ge || t[80] !== Xe || t[81] !== Re || t[82] !== it.className || t[83] !== it.style || t[84] !== L ? (Be = Umv("div", {
    ref: Z,
    className: it.className,
    "data-tray-motion": G,
    "data-placement": O,
    "data-size": F,
    "data-surface": H,
    "data-visible": L,
    style: it.style,
    ...c,
    inert: Ge,
    children: [Re, Xe, me]
  }), t[72] = Z, t[73] = me, t[74] = G, t[75] = O, t[76] = c, t[77] = F, t[78] = H, t[79] = Ge, t[80] = Xe, t[81] = Re, t[82] = it.className, t[83] = it.style, t[84] = L, t[85] = Be) : Be = t[85];
  let dt;
  return t[86] !== fe || t[87] !== Be ? (dt = C5i(wBs.Provider, {
    value: fe,
    children: Be
  }), t[86] = fe, t[87] = Be, t[88] = dt) : dt = t[88], dt;
}
function jmv(e) {
  return qBs(e) && e.type === ihu;
}