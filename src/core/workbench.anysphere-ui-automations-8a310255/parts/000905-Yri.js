function Yri() {
  const r = E$e(28),
    e = Bze();
  let a;
  r[0] !== e.hasValue ? (a = e.hasValue ? Tf(I3.Value, {}) : void 0, r[0] = e.hasValue, r[1] = a) : a = r[1];
  const s = a;
  let l;
  r[2] !== e.ariaLabel ? (l = e.ariaLabel !== void 0 ? {
    "aria-label": e.ariaLabel
  } : {}, r[2] = e.ariaLabel, r[3] = l) : l = r[3];
  let u;
  r[4] !== e.ariaLabelledBy ? (u = e.ariaLabelledBy !== void 0 ? {
    "aria-labelledby": e.ariaLabelledBy
  } : {}, r[4] = e.ariaLabelledBy, r[5] = u) : u = r[5];
  let p;
  r[6] !== e.className || r[7] !== e.disabled || r[8] !== e.frame || r[9] !== e.hideChevron || r[10] !== e.hug || r[11] !== e.labelStyle || r[12] !== e.leading || r[13] !== e.placeholder || r[14] !== e.renderTrigger || r[15] !== e.rootStyle || r[16] !== e.shape || r[17] !== e.size || r[18] !== e.trailing || r[19] !== e.variant ? (p = e.renderTrigger ?? ((b, g) => Tf(Kri, {
    ...b,
    className: Wr(b.className, e.className),
    disabled: e.disabled,
    frame: e.frame,
    hug: e.hug,
    hideChevron: e.hideChevron,
    leading: e.leading,
    labelStyle: e.labelStyle,
    open: g.open,
    placeholder: e.placeholder,
    rootStyle: e.rootStyle,
    trailing: e.trailing,
    shape: e.shape,
    size: e.size,
    variant: e.variant
  })), r[6] = e.className, r[7] = e.disabled, r[8] = e.frame, r[9] = e.hideChevron, r[10] = e.hug, r[11] = e.labelStyle, r[12] = e.leading, r[13] = e.placeholder, r[14] = e.renderTrigger, r[15] = e.rootStyle, r[16] = e.shape, r[17] = e.size, r[18] = e.trailing, r[19] = e.variant, r[20] = p) : p = r[20];
  let m;
  return r[21] !== s || r[22] !== e.disabled || r[23] !== e.id || r[24] !== l || r[25] !== u || r[26] !== p ? (m = Tf(I3.Trigger, {
    disabled: e.disabled,
    id: e.id,
    ...l,
    ...u,
    render: p,
    children: s
  }), r[21] = s, r[22] = e.disabled, r[23] = e.id, r[24] = l, r[25] = u, r[26] = p, r[27] = m) : m = r[27], m;
}
i(Yri, "SelectTrigger");
function Jri(r) {
  const e = E$e(35),
    {
      children: a
    } = r,
    s = Bze(),
    {
      labelId: l
    } = Ky(),
    u = s.ariaLabelledBy ?? l,
    p = a3(),
    {
      zIndex: m,
      portalLayerStyles: b
    } = o3("popover", s.open),
    g = KP(s.placement, s.offset, !1, s.collisionSide),
    _ = s.matchAnchorWidth ? "var(--anchor-width)" : s.contentWidth,
    k = p ?? void 0;
  let x;
  e[0] !== m ? (x = _n(pZt, m !== null && mZt(m - 1)), e[0] = m, e[1] = x) : x = e[1];
  let C;
  e[2] !== x ? (C = Tf(I3.Backdrop, {
    "data-component": "select-backdrop",
    ...x
  }), e[2] = x, e[3] = C) : C = e[3];
  const E = g.align,
    A = g.alignOffset,
    $ = g.collisionAvoidance,
    I = g.positionMethod,
    R = g.side,
    M = g.sideOffset;
  let P;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (P = $q(Obe, Ybe), e[4] = P) : P = e[4];
  const j = s.open ? "Escape" : void 0,
    L = s.menuSize;
  let z;
  e[5] !== s.contentStyle || e[6] !== s.menuSize || e[7] !== _ ? (z = _n(LDi, GQ, DDi[s.menuSize], _ !== void 0 ? FDi(_) : ODi, s.contentStyle), e[5] = s.contentStyle, e[6] = s.menuSize, e[7] = _, e[8] = z) : z = e[8];
  const B = s.menuSize,
    F = s.ariaLabel ?? (u === void 0 ? "Select an option" : void 0);
  let q;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (q = _n(zDi), e[9] = q) : q = e[9];
  let H;
  e[10] !== a || e[11] !== u || e[12] !== F ? (H = Tf(Qbe, {
    children: Tf(I3.List, {
      "aria-label": F,
      "aria-labelledby": u,
      ...q,
      children: a
    })
  }), e[10] = a, e[11] = u, e[12] = F, e[13] = H) : H = e[13];
  let Z;
  e[14] !== s.menuSize || e[15] !== H ? (Z = Tf(t3, {
    menuSize: B,
    children: H
  }), e[14] = s.menuSize, e[15] = H, e[16] = Z) : Z = e[16];
  let V;
  e[17] !== s.menuSize || e[18] !== j || e[19] !== z || e[20] !== Z ? (V = Tf(I3.Popup, {
    "data-block-global-shortcuts": j,
    "data-component": "select-popup",
    "data-size": L,
    ...z,
    children: Z
  }), e[17] = s.menuSize, e[18] = j, e[19] = z, e[20] = Z, e[21] = V) : V = e[21];
  let K;
  e[22] !== g.align || e[23] !== g.alignOffset || e[24] !== g.collisionAvoidance || e[25] !== g.positionMethod || e[26] !== g.side || e[27] !== g.sideOffset || e[28] !== V ? (K = Tf(I3.Positioner, {
    align: E,
    alignItemWithTrigger: !1,
    alignOffset: A,
    collisionAvoidance: $,
    "data-component": "select-positioner",
    positionMethod: I,
    side: R,
    sideOffset: M,
    ...P,
    children: V
  }), e[22] = g.align, e[23] = g.alignOffset, e[24] = g.collisionAvoidance, e[25] = g.positionMethod, e[26] = g.side, e[27] = g.sideOffset, e[28] = V, e[29] = K) : K = e[29];
  let X;
  return e[30] !== b || e[31] !== k || e[32] !== K || e[33] !== C ? (X = wY(I3.Portal, {
    container: k,
    style: b,
    children: [C, K]
  }), e[30] = b, e[31] = k, e[32] = K, e[33] = C, e[34] = X) : X = e[34], X;
}
i(Jri, "SelectContent");
function Qri(r) {
  const e = E$e(44),
    {
      option: a
    } = r;
  Bze();
  const s = a.description !== void 0,
    l = Dvi(),
    u = `${l}-label`,
    p = `${l}-description`,
    m = s ? u : void 0,
    b = s ? p : void 0,
    g = a.disabled,
    _ = typeof a.label == "string" ? a.label : void 0,
    k = a.value,
    x = s || void 0;
  let C;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (C = _n(BDi), e[0] = C) : C = e[0];
  let E;
  e[1] !== s || e[2] !== a.leading ? (E = a.leading != null ? Tf("span", {
    ..._n(_rn, ZDi, s && vrn),
    children: a.leading
  }) : null, e[1] = s, e[2] = a.leading, e[3] = E) : E = e[3];
  let A;
  e[4] !== s ? (A = _n(qDi, s && WDi), e[4] = s, e[5] = A) : A = e[5];
  let $;
  e[6] !== a.labelMeta ? ($ = _n(a.labelMeta != null && GDi), e[6] = a.labelMeta, e[7] = $) : $ = e[7];
  let I;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (I = _n(UDi), e[8] = I) : I = e[8];
  let R;
  e[9] !== a.label ? (R = Tf("span", {
    ...I,
    children: a.label
  }), e[9] = a.label, e[10] = R) : R = e[10];
  let M;
  e[11] !== a.labelMeta ? (M = a.labelMeta != null ? Tf("span", {
    ..._n(VDi),
    children: a.labelMeta
  }) : null, e[11] = a.labelMeta, e[12] = M) : M = e[12];
  let P;
  e[13] !== u || e[14] !== $ || e[15] !== R || e[16] !== M ? (P = wY(I3.ItemText, {
    id: u,
    ...$,
    children: [R, M]
  }), e[13] = u, e[14] = $, e[15] = R, e[16] = M, e[17] = P) : P = e[17];
  let j;
  e[18] !== p || e[19] !== s || e[20] !== a.description ? (j = s ? Tf("span", {
    id: p,
    "data-component": "select-item-description",
    ..._n(HDi, Fy.root),
    children: a.description
  }) : null, e[18] = p, e[19] = s, e[20] = a.description, e[21] = j) : j = e[21];
  let L;
  e[22] !== P || e[23] !== j || e[24] !== A ? (L = wY("span", {
    ...A,
    children: [P, j]
  }), e[22] = P, e[23] = j, e[24] = A, e[25] = L) : L = e[25];
  let z;
  e[26] !== s || e[27] !== a.trailing ? (z = a.trailing != null ? wY("span", {
    "data-component": "select-item-end",
    ..._n(_rn, Wri, KDi, s && vrn),
    children: [a.trailing, Tf(I3.ItemIndicator, {
      "data-component": "select-item-indicator",
      children: Tf(Mn, {
        color: "primary",
        name: "check",
        "aria-hidden": !0
      })
    })]
  }) : Tf(I3.ItemIndicator, {
    "data-component": "select-item-indicator",
    ..._n(_rn, Wri, s && vrn),
    children: Tf(Mn, {
      color: "primary",
      name: "check",
      "aria-hidden": !0
    })
  }), e[26] = s, e[27] = a.trailing, e[28] = z) : z = e[28];
  let B;
  e[29] !== a.disabled || e[30] !== a.value || e[31] !== m || e[32] !== L || e[33] !== z || e[34] !== b || e[35] !== _ || e[36] !== x || e[37] !== E ? (B = wY(I3.Item, {
    "aria-labelledby": m,
    "aria-describedby": b,
    disabled: g,
    label: _,
    value: k,
    "data-component": "select-item",
    "data-has-description": x,
    ...C,
    children: [E, L, z]
  }), e[29] = a.disabled, e[30] = a.value, e[31] = m, e[32] = L, e[33] = z, e[34] = b, e[35] = _, e[36] = x, e[37] = E, e[38] = B) : B = e[38];
  const F = B;
  if (a.tooltip == null) return F;
  let q;
  return e[39] !== F || e[40] !== a.tooltip || e[41] !== a.tooltipCloseDelay || e[42] !== a.tooltipOpenDelay ? (q = Tf(See, {
    closeDelay: a.tooltipCloseDelay,
    content: a.tooltip,
    openDelay: a.tooltipOpenDelay,
    children: F
  }), e[39] = F, e[40] = a.tooltip, e[41] = a.tooltipCloseDelay, e[42] = a.tooltipOpenDelay, e[43] = q) : q = e[43], q;
}
i(Qri, "SelectOptionItem");
function eii(r) {
  const e = E$e(91);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M, P, j, L, z, B, F, q, H, Z, V, K, X, J, te;
  e[0] !== r ? ({
    value: b,
    defaultValue: _,
    onValueChange: $,
    open: I,
    defaultOpen: g,
    onOpenChange: A,
    options: R,
    placeholder: M,
    variant: L,
    frame: F,
    shape: q,
    size: H,
    menuSize: E,
    contentWidth: m,
    matchAnchorWidth: Z,
    hug: V,
    disabled: K,
    className: u,
    renderTrigger: P,
    placement: X,
    offset: J,
    collisionSide: z,
    "aria-label": a,
    "aria-labelledby": s,
    id: k,
    leading: C,
    trailing: te,
    labelStyle: x,
    rootStyle: j,
    hideChevron: B,
    contentStyle: p,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P, e[20] = j, e[21] = L, e[22] = z, e[23] = B, e[24] = F, e[25] = q, e[26] = H, e[27] = Z, e[28] = V, e[29] = K, e[30] = X, e[31] = J, e[32] = te) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19], j = e[20], L = e[21], z = e[22], B = e[23], F = e[24], q = e[25], H = e[26], Z = e[27], V = e[28], K = e[29], X = e[30], J = e[31], te = e[32]);
  const ne = L === void 0 ? Vri : L,
    ie = F === void 0 ? "container" : F,
    W = q === void 0 ? "rounded" : q,
    oe = H === void 0 ? Hri : H,
    le = Z === void 0 ? !1 : Z,
    Q = V === void 0 ? !0 : V,
    ce = K === void 0 ? !1 : K,
    de = X === void 0 ? "bottom-start" : X,
    pe = J === void 0 ? 4 : J,
    ye = z === void 0 ? "flip" : z,
    ue = B === void 0 ? !1 : B,
    [ge, we] = k3(b, _, void 0, "Select.Root (value)");
  let Ce;
  e[33] !== R || e[34] !== ge ? (Ce = ge != null && R.some(Je => Je.value === ge), e[33] = R, e[34] = ge, e[35] = Ce) : Ce = e[35];
  const Ae = Ce,
    [Se, je] = k3(I, g ?? !1, void 0, "Select.Root (open)"),
    He = E ?? "sm";
  let Ue;
  e[36] !== $ || e[37] !== we ? (Ue = i((Je, rt) => {
    $?.(Je, rt), !rt.isCanceled && we(Je);
  }, "t13"), e[36] = $, e[37] = we, e[38] = Ue) : Ue = e[38];
  const et = Ue;
  let ut;
  e[39] !== A || e[40] !== je ? (ut = i((Je, rt) => {
    A?.(Je, rt), !rt.isCanceled && je(Je);
  }, "t14"), e[39] = A, e[40] = je, e[41] = ut) : ut = e[41];
  const nt = ut;
  let Ve;
  e[42] !== a || e[43] !== s || e[44] !== u || e[45] !== ye || e[46] !== p || e[47] !== m || e[48] !== ce || e[49] !== ie || e[50] !== Ae || e[51] !== ue || e[52] !== Q || e[53] !== k || e[54] !== Se || e[55] !== x || e[56] !== C || e[57] !== le || e[58] !== pe || e[59] !== M || e[60] !== de || e[61] !== P || e[62] !== He || e[63] !== j || e[64] !== W || e[65] !== oe || e[66] !== te || e[67] !== ne ? (Ve = {
    hasValue: Ae,
    variant: ne,
    frame: ie,
    shape: W,
    size: oe,
    menuSize: He,
    hug: Q,
    disabled: ce,
    open: Se,
    placement: de,
    offset: pe,
    collisionSide: ye,
    id: k,
    ariaLabel: a,
    ariaLabelledBy: s,
    placeholder: M,
    leading: C,
    trailing: te,
    labelStyle: x,
    rootStyle: j,
    hideChevron: ue,
    contentStyle: p,
    className: u,
    renderTrigger: P,
    contentWidth: m,
    matchAnchorWidth: le
  }, e[42] = a, e[43] = s, e[44] = u, e[45] = ye, e[46] = p, e[47] = m, e[48] = ce, e[49] = ie, e[50] = Ae, e[51] = ue, e[52] = Q, e[53] = k, e[54] = Se, e[55] = x, e[56] = C, e[57] = le, e[58] = pe, e[59] = M, e[60] = de, e[61] = P, e[62] = He, e[63] = j, e[64] = W, e[65] = oe, e[66] = te, e[67] = ne, e[68] = Ve) : Ve = e[68];
  const Ie = Ve;
  let De;
  e[69] !== R ? (De = R.map(nii), e[69] = R, e[70] = De) : De = e[70];
  const Ze = De;
  let Ge;
  e[71] === Symbol.for("react.memo_cache_sentinel") ? (Ge = Tf(Yri, {}), e[71] = Ge) : Ge = e[71];
  let at;
  e[72] !== R ? (at = R.map(tii), e[72] = R, e[73] = at) : at = e[73];
  let Me;
  e[74] !== at ? (Me = Tf(Jri, {
    children: at
  }), e[74] = at, e[75] = Me) : Me = e[75];
  let We;
  e[76] !== l || e[77] !== b || e[78] !== g || e[79] !== _ || e[80] !== ce || e[81] !== nt || e[82] !== et || e[83] !== k || e[84] !== I || e[85] !== Ze || e[86] !== Me ? (We = Tf(t3, {
    iconSize: YDi,
    children: wY(I3.Root, {
      ...l,
      defaultOpen: g,
      defaultValue: _,
      disabled: ce,
      id: k,
      items: Ze,
      onOpenChange: nt,
      onValueChange: et,
      open: I,
      value: b,
      children: [Ge, Me]
    })
  }), e[76] = l, e[77] = b, e[78] = g, e[79] = _, e[80] = ce, e[81] = nt, e[82] = et, e[83] = k, e[84] = I, e[85] = Ze, e[86] = Me, e[87] = We) : We = e[87];
  let re;
  return e[88] !== Ie || e[89] !== We ? (re = Tf(Xri.Provider, {
    value: Ie,
    children: We
  }), e[88] = Ie, e[89] = We, e[90] = re) : re = e[90], re;
}
i(eii, "Select");
function tii(r, e) {
  return Tf(Qri, {
    option: r
  }, typeof r.value == "string" || typeof r.value == "number" ? String(r.value) : e);
}
i(tii, "_temp2");
function nii(r) {
  return {
    label: r.label,
    value: r.value
  };
}
i(nii, "_temp"), Li(), Li();
var tFi = {
    base: {
      kzqmXN: "ui-h8yej3",
      kAzted: "ui-1edz59j",
      kHenm0: "ui-tt52l0",
      kORKVm: "ui-1odjw0f",
      khDVqt: "ui-126k92a",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-1w002xl",
      kWqL5O: "ui-s1s249",
      kSWEuD: "ui-32b0ac",
      k26BEO: "ui-1ppb01f",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-1g95lbd",
      kZ1KPB: "ui-e0pwq",
      k4WBpm: "ui-19ypqd9",
      kaZRDh: "ui-fektcw",
      kaIpWk: "ui-1043rbw",
      kWkggS: "ui-f1vpex",
      kLKAdn: "ui-1gv78wz",
      kpe85a: "ui-17v7654",
      kGO01o: "ui-1cea8gx",
      kE3dHu: "ui-1lfpczk",
      kMwMTN: "ui-1wd3ewq",
      knGrYV: "ui-zx44go",
      kGuDYH: "ui-if65rj",
      kKX8nH: "ui-1j61x8r",
      k63SB2: "ui-20ajya",
      kLWn49: "ui-1fc57z9",
      kI3sdo: "ui-1a2a7pz",
      k4yf7T: "ui-255j1c",
      kBXNf: "ui-l3b30t",
      kaqVib: "ui-n37v8a",
      kFbreh: "ui-1yle75m",
      k4mVRr: "ui-vmrr65",
      kL3a3j: "ui-1a9ecnp",
      $$css: !0
    }
  },
  nFi = {
    base: {
      kVAEAm: "ui-1n2onr6",
      $$css: !0
    }
  },
  rFi = {
    base: {
      kMwMTN: "ui-r0puq2",
      $$css: !0
    }
  },
  iFi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-137clkk",
      keoZOQ: "ui-dj266r",
      km5ZXQ: "ui-16gtfvg",
      k1K539: "ui-at24cr",
      koQZXg: "ui-a5n6uc",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-1aeic0j",
      kWqL5O: "ui-s1s249",
      kSWEuD: "ui-32b0ac",
      k26BEO: "ui-141kqco",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-17fyfba",
      kZ1KPB: "ui-e0pwq",
      k4WBpm: "ui-19ypqd9",
      kaZRDh: "ui-1arpupx",
      kaIpWk: "ui-1e1y6u3",
      kWkggS: "ui-i07v4r",
      kLKAdn: "ui-493x5y",
      kpe85a: "ui-17v7654",
      kGO01o: "ui-b6dno7",
      kE3dHu: "ui-1lfpczk",
      kMwMTN: "ui-1wd3ewq",
      kGuDYH: "ui-fifm61",
      k63SB2: "ui-1yl5bsf",
      kLWn49: "ui-1d3mw78",
      kkrTdU: "ui-1ypdohk",
      kfSwDN: "ui-87ps6o",
      $$css: !0
    }
  },
  aFi = {
    base: {
      kfSwDN: "ui-1hx0egp",
      $$css: !0
    }
  },
  rii = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      keoZOQ: "ui-dj266r",
      km5ZXQ: "ui-16gtfvg",
      k1K539: "ui-at24cr",
      koQZXg: "ui-a5n6uc",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-1aeic0j",
      kWqL5O: "ui-s1s249",
      kSWEuD: "ui-32b0ac",
      k26BEO: "ui-141kqco",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-17fyfba",
      kZ1KPB: "ui-e0pwq",
      k4WBpm: "ui-19ypqd9",
      kaZRDh: "ui-1arpupx",
      kaIpWk: "ui-1e1y6u3",
      kWkggS: "ui-i07v4r",
      kLKAdn: "ui-493x5y",
      kpe85a: "ui-17v7654",
      kGO01o: "ui-b6dno7",
      kE3dHu: "ui-1lfpczk",
      kMwMTN: "ui-1wd3ewq",
      kGuDYH: "ui-fifm61",
      k63SB2: "ui-1yl5bsf",
      kLWn49: "ui-1d3mw78",
      kfSwDN: "ui-87ps6o",
      $$css: !0
    }
  };
function Zee(r) {
  return r instanceof HTMLElement && (r.dataset.actionType !== void 0 || r.dataset.slashCommand !== void 0 || r.dataset.agentStoreMountPath !== void 0);
}
i(Zee, "isPill");
function iii(r, e) {
  const s = (r instanceof HTMLElement ? r : r.parentElement ?? null)?.closest("[data-action-type], [data-slash-command], [data-agent-store-mount-path]");
  return s instanceof HTMLElement && e.contains(s) && Zee(s) ? s : null;
}
i(iii, "getContainingPill");
function aii(r) {
  const e = window.getSelection();
  if (!e) return null;
  if (e.rangeCount === 0) {
    const s = document.createRange();
    s.selectNodeContents(r), s.collapse(!1), e.removeAllRanges(), e.addRange(s);
  }
  let a = e.getRangeAt(0);
  if (!r.contains(a.commonAncestorContainer)) {
    const s = document.createRange();
    s.selectNodeContents(r), s.collapse(!1), e.removeAllRanges(), e.addRange(s), a = s;
  }
  if (a.collapsed) {
    const s = iii(a.startContainer, r);
    if (s !== null) {
      const l = document.createRange();
      l.setStartAfter(s), l.collapse(!0), e.removeAllRanges(), e.addRange(l), a = l;
    }
  }
  return a;
}
i(aii, "getPasteRange");
function oii(r, e) {
  if (e === "") return !1;
  const a = aii(r);
  if (a === null) return !1;
  a.deleteContents();
  const s = document.createDocumentFragment();
  for (const [u, p] of e.split(/\r\n|\r|\n/).entries()) u > 0 && s.appendChild(document.createElement("br")), p.length > 0 && s.appendChild(document.createTextNode(p));
  const l = s.lastChild;
  if (a.insertNode(s), l !== null) {
    const u = document.createRange();
    u.setStartAfter(l), u.collapse(!0);
    const p = window.getSelection();
    p?.removeAllRanges(), p?.addRange(u);
  }
  return !0;
}
i(oii, "insertPlainTextAtSelection");
function sii(r, e) {
  const a = document.getElementById(`action-card-${r}`);
  if (a === null) return;
  const s = ++e.current,
    l = a.getBoundingClientRect(),
    u = window.innerHeight * .75;
  (l.top < 0 || l.top > u) && a.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
  let p = 0;
  const m = i(() => {
    s === e.current && (a.style.boxShadow = "0 0 0 2px rgba(96, 165, 250, 0.9)", a.style.backgroundColor = "rgba(96, 165, 250, 0.08)", a.style.borderRadius = "6px", setTimeout(() => {
      s === e.current && (a.style.boxShadow = "", a.style.backgroundColor = "", a.style.borderRadius = "", p++, p < 2 && setTimeout(m, 180));
    }, 350));
  }, "flash");
  m();
}
i(sii, "scrollToAndHighlightAction");
function krn(r, e, a) {
  const s = document.createElement("span");
  return s.contentEditable = "false", s.dataset.actionType = e, s.className = Ne({
    rootClass: "ui-automations-mentioned-action-pill",
    stylexStyles: iFi.base,
    className: "automations-mentioned-action-pill"
  }).className, s.textContent = `@${r}`, s.addEventListener("click", l => {
    l.preventDefault(), l.stopPropagation(), a(e);
  }), s;
}
i(krn, "createActionPillElement");
function xrn(r) {
  const e = document.createElement("span");
  return e.contentEditable = "false", e.dataset.slashCommand = r, e.className = Ne({
    rootClass: "ui-automations-slash-command-pill",
    stylexStyles: rii.base,
    className: "automations-slash-command-pill"
  }).className, e.textContent = `/${r}`, e;
}
i(xrn, "createSlashCommandPillElement");
function cii(r) {
  const e = r.split("/").filter(s => s.length > 0),
    a = e[e.length - 1] ?? r;
  return a.length <= 24 ? a : `${a.slice(0, 21)}...`;
}
i(cii, "agentStoreLabelForMountPath");
function lii(r, e) {
  const a = document.createElement("span");
  return a.contentEditable = "false", a.dataset.agentStoreMountPath = e, a.className = Ne({
    rootClass: "ui-automations-agent-store-pill",
    stylexStyles: rii.base,
    className: "automations-agent-store-pill"
  }).className, a.textContent = `@${r}`, a;
}
i(lii, "createAgentStorePillElement");
function qze(r, e) {
  const a = e.split(`
`);
  for (let s = 0; s < a.length; s++) s > 0 && r.appendChild(document.createElement("br")), a[s].length > 0 && r.appendChild(document.createTextNode(a[s]));
}
i(qze, "appendTextWithLineBreaks");
function uii(r, e, a, s) {
  r.replaceChildren();
  const l = /@\[([^\]]+)\]\(action:([^)]+)\)/g,
    u = /(^|[\s])\/([A-Za-z0-9_-]+)(?=$|[\s])/g,
    p = /@agentstore\(([^()\s]+)\)/g,
    m = [];
  let b = l.exec(e);
  for (; b !== null;) m.push({
    index: b.index,
    length: b[0].length,
    type: "action",
    data: {
      label: b[1] ?? "",
      actionType: b[2] ?? ""
    }
  }), b = l.exec(e);
  let g = u.exec(e);
  for (; g !== null;) {
    const x = g[1] ?? "",
      C = g[2] ?? "";
    a.has(C.toLowerCase()) && m.push({
      index: g.index,
      length: g[0].length,
      type: "slashCommand",
      data: {
        prefix: x,
        commandName: C
      }
    }), g = u.exec(e);
  }
  let _ = p.exec(e);
  for (; _ !== null;) m.push({
    index: _.index,
    length: _[0].length,
    type: "agentStore",
    data: {
      mountPath: _[1] ?? ""
    }
  }), _ = p.exec(e);
  m.sort((x, C) => x.index - C.index);
  let k = 0;
  for (const x of m) if (!(x.index < k)) {
    if (x.index > k) {
      const C = e.substring(k, x.index);
      qze(r, C);
    }
    if (x.type === "action") {
      const C = x.data;
      r.appendChild(krn(C.label, C.actionType, s));
    } else if (x.type === "agentStore") {
      const C = x.data;
      r.appendChild(lii(cii(C.mountPath), C.mountPath));
    } else {
      const C = x.data;
      C.prefix.length > 0 && qze(r, C.prefix), r.appendChild(xrn(C.commandName));
    }
    k = x.index + x.length;
  }
  k < e.length && qze(r, e.substring(k));
}
i(uii, "populateEditorFromValue");
function eU(r) {
  let e = "";
  return r.childNodes.forEach(a => {
    if (a.nodeType === Node.TEXT_NODE) e += a.textContent || "";else if (a.nodeType === Node.ELEMENT_NODE) {
      const s = a;
      if (s.dataset.actionType) {
        const l = s.textContent?.replace(/^@/, "") || "",
          u = s.dataset.actionType;
        e += `@[${l}](action:${u})`;
      } else if (s.dataset.agentStoreMountPath) e += `@agentstore(${s.dataset.agentStoreMountPath})`;else if (s.dataset.slashCommand) {
        const l = s.dataset.slashCommand;
        e += `/${l}`;
      } else s.tagName === "BR" ? e += `
` : ((s.tagName === "DIV" || s.tagName === "P") && e.length > 0 && !e.endsWith(`
`) && (e += `
`), e += eU(s));
    }
  }), e;
}
i(eU, "htmlToValue");
function Uze(r) {
  const e = Array.from(r.querySelectorAll("[data-evidence-highlight]"));
  for (const a of e) {
    const s = a.parentNode;
    if (s !== null) {
      for (; a.firstChild !== null;) s.insertBefore(a.firstChild, a);
      s.removeChild(a);
    }
  }
  r.normalize();
}
i(Uze, "stripEvidenceHighlights");
function Crn(r, e) {
  if (e.length === 0) return;
  const a = document.createTreeWalker(r, NodeFilter.SHOW_TEXT),
    s = [];
  let l = a.nextNode();
  for (; l !== null;) {
    const u = l;
    l = a.nextNode();
    const p = u.parentElement;
    p?.contentEditable !== "false" && p?.dataset.evidenceHighlight === void 0 && s.push(u);
  }
  for (const u of s) {
    const p = u.textContent ?? "";
    if (p === "") continue;
    const m = [];
    for (const x of e) {
      if (x === "") continue;
      let C = p.indexOf(x);
      C === -1 && (C = p.toLowerCase().indexOf(x.toLowerCase())), C !== -1 && m.push({
        start: C,
        end: C + x.length
      });
    }
    if (m.length === 0) continue;
    m.sort((x, C) => x.start - C.start);
    const b = [m[0]];
    for (let x = 1; x < m.length; x++) {
      const C = b[b.length - 1],
        E = m[x];
      E.start <= C.end ? C.end = Math.max(C.end, E.end) : b.push(E);
    }
    const g = u.parentNode;
    if (g === null) continue;
    const _ = document.createDocumentFragment();
    let k = 0;
    for (const x of b) {
      x.start > k && _.appendChild(document.createTextNode(p.substring(k, x.start)));
      const C = document.createElement("span");
      C.dataset.evidenceHighlight = "true", C.className = Ne({
        rootClass: "ui-automations-evidence-highlight",
        stylexStyles: rFi.base,
        className: "automations-evidence-highlight"
      }).className, C.textContent = p.substring(x.start, x.end), _.appendChild(C), k = x.end;
    }
    k < p.length && _.appendChild(document.createTextNode(p.substring(k))), g.replaceChild(_, u);
  }
}
i(Crn, "applyEvidenceHighlights");
function Srn(r) {
  return r !== void 0 && r.length > 0;
}
i(Srn, "hasEvidenceHighlights");
function Gze(r, e) {
  return r.menuIdentity !== e.menuIdentity || r.query !== e.query || r.orderedVisibleOptionIds.length !== e.orderedVisibleOptionIds.length ? !1 : r.orderedVisibleOptionIds.every((a, s) => a === e.orderedVisibleOptionIds[s]);
}
i(Gze, "menuSelectionBasisMatches");
function dii(r) {
  const e = zvi(5),
    {
      position: a
    } = r,
    {
      refs: s
    } = Bi.useContext();
  let l, u;
  return e[0] !== a.x || e[1] !== a.y || e[2] !== s ? (l = i(() => {
    s.setPositionReference({
      getBoundingClientRect: i(() => ({
        x: a.x,
        y: a.y,
        width: 0,
        height: 0,
        top: a.y,
        right: a.x,
        bottom: a.y,
        left: a.x
      }), "getBoundingClientRect")
    });
  }, "t1"), u = [a.x, a.y, s], e[0] = a.x, e[1] = a.y, e[2] = s, e[3] = l, e[4] = u) : (l = e[3], u = e[4]), I$e(l, u), null;
}
i(dii, "MenuCaretAnchor");
function Ern(r, e) {
  e === "" ? r.dataset.empty = "true" : delete r.dataset.empty;
}
i(Ern, "syncDataEmpty");