function ran(r) {
  const e = sB(19),
    {
      trigger: a,
      useBaseModelDisplayNameInTrigger: s,
      showChevronInTrigger: l,
      splitVariantDetailInTrigger: u,
      triggerSize: p,
      triggerAppearance: m,
      triggerStyle: b,
      triggerTextStyle: g,
      tooltipTitle: _,
      tooltipShortcut: k,
      tooltipShortcutRows: x,
      tooltipPlacement: C,
      triggerProps: E
    } = r,
    {
      state: A,
      models: $
    } = Ms();
  if (typeof a == "function") {
    let R;
    return e[0] !== $ || e[1] !== A.maxMode || e[2] !== A.selections || e[3] !== a || e[4] !== E ? (R = a({
      selections: A.selections,
      autoMode: yj(A.selections),
      isMaxMode: A.maxMode,
      models: $,
      triggerProps: E
    }), e[0] = $, e[1] = A.maxMode, e[2] = A.selections, e[3] = a, e[4] = E, e[5] = R) : R = e[5], R;
  }
  if (a) return a;
  let I;
  return e[6] !== l || e[7] !== u || e[8] !== C || e[9] !== k || e[10] !== x || e[11] !== _ || e[12] !== m || e[13] !== E || e[14] !== p || e[15] !== b || e[16] !== g || e[17] !== s ? (I = mw(Z0e, {
    appearance: m,
    triggerStyle: b,
    triggerTextStyle: g,
    triggerProps: E,
    size: p,
    tooltipPlacement: C,
    tooltipShortcut: k,
    tooltipShortcutRows: x,
    tooltipTitle: _,
    useBaseModelDisplayName: s,
    showChevron: l,
    splitVariantDetail: u
  }), e[6] = l, e[7] = u, e[8] = C, e[9] = k, e[10] = x, e[11] = _, e[12] = m, e[13] = E, e[14] = p, e[15] = b, e[16] = g, e[17] = s, e[18] = I) : I = e[18], I;
}
i(ran, "PickerTrigger");
function Osi(r) {
  const e = sB(5),
    {
      getTriggerProps: a
    } = Bi.useContext();
  let s;
  e[0] !== a ? (s = a(), e[0] = a, e[1] = s) : s = e[1];
  let l;
  return e[2] !== r || e[3] !== s ? (l = mw(ran, {
    ...r,
    triggerProps: s
  }), e[2] = r, e[3] = s, e[4] = l) : l = e[4], l;
}
i(Osi, "TriggerWrapper");
function zsi(r) {
  const e = sB(6);
  let a, s;
  e[0] !== r ? ({
    options: a,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s) : (a = e[1], s = e[2]);
  let l;
  return e[3] !== a || e[4] !== s ? (l = mw(ran, {
    ...a,
    triggerProps: s
  }), e[3] = a, e[4] = s, e[5] = l) : l = e[5], l;
}
i(zsi, "MenuTriggerSlot");
function Bsi(r) {
  const e = sB(32),
    {
      children: a,
      isOpen: s,
      modelSelectionOpen: l,
      onOpenChange: u,
      onClose: p,
      selectionFocusTarget: m,
      triggerOptions: b,
      placement: g,
      offset: _
    } = r,
    [k, x] = LAt(!1),
    C = m === "host",
    E = hC(null),
    A = hC(null);
  let $;
  e[0] !== u ? ($ = i(() => u(!1), "t1"), e[0] = u, e[1] = $) : $ = e[1];
  let I;
  e[2] !== s || e[3] !== _ || e[4] !== g || e[5] !== $ ? (I = {
    isOpen: s,
    placement: g,
    offset: _,
    modelFlyoutFocusRef: A,
    close: $
  }, e[2] = s, e[3] = _, e[4] = g, e[5] = $, e[6] = I) : I = e[6];
  const R = I;
  let M;
  e[7] !== C || e[8] !== l || e[9] !== p ? (M = i(K => {
    x(K), K && l && requestAnimationFrame(() => A.current?.focus({
      preventScroll: !0
    }));
    const X = E.current;
    E.current = null, !(K || !C || X?.reason === "focus-out" || X?.reason === "escape-key") && queueMicrotask(() => {
      const J = HQ(X?.ownerDocument ?? null);
      J !== null && J.closest('[role="menu"]') === null || p?.();
    });
  }, "t3"), e[7] = C, e[8] = l, e[9] = p, e[10] = M) : M = e[10];
  const P = M;
  let j;
  e[11] !== u ? (j = i((K, X) => {
    E.current = K ? null : {
      reason: X.reason,
      ownerDocument: VVt(X.event)
    }, u(K);
  }, "t4"), e[11] = u, e[12] = j) : j = e[12];
  const L = !C,
    z = s || k,
    B = C ? void 0 : p;
  let F;
  e[13] !== s || e[14] !== z || e[15] !== B ? (F = mw(nan, {
    isOpen: s,
    isMounted: z,
    notifyCloseOnTeardown: !1,
    onClose: B
  }), e[13] = s, e[14] = z, e[15] = B, e[16] = F) : F = e[16];
  let q;
  e[17] !== b ? (q = mw(ln.Trigger, {
    children: mw(zsi, {
      options: b
    })
  }), e[17] = b, e[18] = q) : q = e[18];
  let H;
  e[19] !== a ? (H = a ?? mw(Hin, {}), e[19] = a, e[20] = H) : H = e[20];
  let Z;
  e[21] !== R || e[22] !== H ? (Z = mw(asi.Provider, {
    value: R,
    children: H
  }), e[21] = R, e[22] = H, e[23] = Z) : Z = e[23];
  let V;
  return e[24] !== P || e[25] !== s || e[26] !== Z || e[27] !== j || e[28] !== L || e[29] !== F || e[30] !== q ? (V = dJn(ln, {
    open: s,
    onOpenChange: j,
    onOpenChangeComplete: P,
    returnFocusOnSelect: L,
    children: [F, q, Z]
  }), e[24] = P, e[25] = s, e[26] = Z, e[27] = j, e[28] = L, e[29] = F, e[30] = q, e[31] = V) : V = e[31], V;
}
i(Bsi, "CompactModelPickerRoot");
function qsi(r, e) {
  const a = sB(133),
    {
      children: s,
      placement: l,
      offset: u,
      menuWidth: p,
      menuMaxHeight: m,
      models: b,
      initialSelections: g,
      initialAutoMode: _,
      initialMaxMode: k,
      initialMultiModelMode: x,
      onSelectionChange: C,
      onAutoModeChange: E,
      onMaxModeChange: A,
      onMultiModelModeChange: $,
      interceptBeforeSetMultiModel: I,
      onParameterPreferencesChange: R,
      savedModelParameters: M,
      seenNewParameterValueKeys: P,
      onMarkNewParameterValueSeen: j,
      selectedDismissibleModelBadgeKeys: L,
      onMarkDismissibleModelBadgeSelected: z,
      showNewModelsDot: B,
      onMarkNewModelBadgesSeen: F,
      additionalVisibleModelIds: q,
      trigger: H,
      open: Z,
      onOpenChange: V,
      onClose: K,
      maxModelCount: X,
      maxSelectedModelCount: J,
      onAddModels: te,
      tooltipTitle: ne,
      tooltipShortcut: ie,
      tooltipShortcutRows: W,
      tooltipPlacement: oe,
      defaultVisibleModelIds: le,
      promotedSectionLayout: Q,
      onClearParameterPreferences: ce,
      useBaseModelDisplayNameInTrigger: de,
      showChevronInTrigger: pe,
      splitVariantDetailInTrigger: ye,
      triggerSize: ue,
      triggerAppearance: ge,
      triggerStyle: we,
      triggerTextStyle: Ce,
      disableNamedModelSelection: Ae,
      namedModelSelectionDisabledTooltipMarkdown: Se,
      disableModelParameterEditing: je,
      maxModeActionMode: He,
      showModelOptionsOnHover: Ue,
      displayConfiguration: et,
      labels: ut,
      hideAutoToggle: nt,
      hideMaxToggle: Ve,
      hideSearchBar: Ie,
      maxModeToggleDisabled: De,
      maxModeToggleDisabledTooltip: Ze,
      hideMultiModelToggle: Ge,
      onInteraction: at,
      multiModelToggleDisabled: Me,
      multiModelToggleDisabledTooltip: We,
      selectionFocusTarget: re,
      menuPresentation: Je
    } = r,
    rt = l === void 0 ? "bottom-start" : l,
    lt = u === void 0 ? 4 : u;
  let Fe;
  a[0] !== b ? (Fe = b === void 0 ? [] : b, a[0] = b, a[1] = Fe) : Fe = a[1];
  const ze = Fe;
  let Re;
  a[2] !== g ? (Re = g === void 0 ? [] : g, a[2] = g, a[3] = Re) : Re = a[3];
  const vt = Re,
    Rt = k === void 0 ? !1 : k,
    ht = re === void 0 ? "trigger" : re,
    wt = Je === void 0 ? "default" : Je,
    [dn, Vt] = LAt(!1);
  let bn;
  a[4] === Symbol.for("react.memo_cache_sentinel") ? (bn = {
    kind: "closed"
  }, a[4] = bn) : bn = a[4];
  const [St, qt] = LAt(bn),
    fn = Z !== void 0,
    Rn = fn ? V ?? aOi : Vt,
    Hn = hC(!1);
  let Gt;
  a[5] !== et || a[6] !== ze ? (Gt = jsi(et, ze), a[5] = et, a[6] = ze, a[7] = Gt) : Gt = a[7];
  const vn = Gt,
    On = fn ? Z : dn,
    Bn = On === !0 && vn === void 0,
    pr = Bn && St.kind === "model",
    on = St.kind === "model" && St.sticky,
    zn = Bn && St.kind === "parameter" ? St.parameterId : void 0,
    gn = St.kind === "parameter" && St.sticky;
  let Ke;
  a[8] !== vn || a[9] !== Rn ? (Ke = i(so => {
    !so && Hn.current || so && vn !== void 0 || Rn(so);
  }, "t12"), a[8] = vn, a[9] = Rn, a[10] = Ke) : Ke = a[10];
  const $r = Ke;
  let Dr, Hi;
  a[11] !== vn || a[12] !== Rn || a[13] !== On ? (Dr = i(() => {
    vn !== void 0 && On === !0 && Rn(!1);
  }, "t13"), Hi = [vn, Rn, On], a[11] = vn, a[12] = Rn, a[13] = On, a[14] = Dr, a[15] = Hi) : (Dr = a[14], Hi = a[15]), j$e(Dr, Hi);
  let Vn, mr;
  a[16] !== Bn || a[17] !== St.kind ? (Vn = i(() => {
    !Bn && St.kind !== "closed" && qt({
      kind: "closed"
    });
  }, "t15"), mr = [Bn, St.kind], a[16] = Bn, a[17] = St.kind, a[18] = Vn, a[19] = mr) : (Vn = a[18], mr = a[19]), j$e(Vn, mr);
  let Ji, Ca;
  a[20] !== $r ? (Ji = i(() => ({
    open: i(so => {
      qt((so === void 0 ? "parameters" : so) === "model-selection" ? {
        kind: "model",
        sticky: !0
      } : {
        kind: "closed"
      }), $r(!0);
    }, "open")
  }), "t17"), Ca = [$r], a[20] = $r, a[21] = Ji, a[22] = Ca) : (Ji = a[21], Ca = a[22]), tki(e, Ji, Ca);
  let fa;
  a[23] !== $r ? (fa = i(so => {
    qt({
      kind: "closed"
    }), $r(so);
  }, "t19"), a[23] = $r, a[24] = fa) : fa = a[24];
  const po = fa;
  let fs;
  a[25] === Symbol.for("react.memo_cache_sentinel") ? (fs = i(so => {
    qt(Ts => so ? Ts.kind === "model" ? Ts : {
      kind: "model",
      sticky: !1
    } : Ts.kind === "model" ? {
      kind: "closed"
    } : Ts);
  }, "t20"), a[25] = fs) : fs = a[25];
  const to = fs;
  let Dc;
  a[26] === Symbol.for("react.memo_cache_sentinel") ? (Dc = i(() => {
    qt(Gsi);
  }, "t21"), a[26] = Dc) : Dc = a[26];
  const Zo = Dc;
  let bo;
  a[27] === Symbol.for("react.memo_cache_sentinel") ? (bo = i(() => {
    qt(Usi);
  }, "t22"), a[27] = bo) : bo = a[27];
  const yo = bo;
  let xn;
  a[28] === Symbol.for("react.memo_cache_sentinel") ? (xn = i((so, Ts) => {
    qt(hs => Ts ? hs.kind === "parameter" && hs.parameterId === so ? hs : {
      kind: "parameter",
      parameterId: so,
      sticky: !1
    } : hs.kind === "parameter" && hs.parameterId === so ? {
      kind: "closed"
    } : hs);
  }, "t23"), a[28] = xn) : xn = a[28];
  const ca = xn;
  let pi;
  a[29] === Symbol.for("react.memo_cache_sentinel") ? (pi = i(so => {
    qt(Ts => Ts.kind === "parameter" && Ts.parameterId === so && !Ts.sticky ? {
      ...Ts,
      sticky: !0
    } : Ts);
  }, "t24"), a[29] = pi) : pi = a[29];
  const Pr = pi,
    qa = vn ?? ne;
  let Na;
  a[30] !== s || a[31] !== qa || a[32] !== po || a[33] !== Bn || a[34] !== wt || a[35] !== pr || a[36] !== lt || a[37] !== K || a[38] !== vn || a[39] !== rt || a[40] !== ht || a[41] !== pe || a[42] !== ye || a[43] !== oe || a[44] !== ie || a[45] !== W || a[46] !== H || a[47] !== ge || a[48] !== ue || a[49] !== we || a[50] !== Ce || a[51] !== de ? (Na = wt === "selected-model-parameters-submenu" ? mw(Bsi, {
    isOpen: Bn,
    modelSelectionOpen: pr,
    onOpenChange: po,
    onClose: K,
    selectionFocusTarget: ht,
    placement: rt,
    offset: lt,
    triggerOptions: {
      trigger: H,
      tooltipPlacement: oe,
      tooltipShortcut: vn !== void 0 ? void 0 : ie,
      tooltipShortcutRows: vn !== void 0 ? void 0 : W,
      tooltipTitle: qa,
      useBaseModelDisplayNameInTrigger: de,
      showChevronInTrigger: pe,
      splitVariantDetailInTrigger: ye,
      triggerAppearance: ge,
      triggerSize: ue,
      triggerStyle: we,
      triggerTextStyle: Ce
    },
    children: s
  }) : void 0, a[30] = s, a[31] = qa, a[32] = po, a[33] = Bn, a[34] = wt, a[35] = pr, a[36] = lt, a[37] = K, a[38] = vn, a[39] = rt, a[40] = ht, a[41] = pe, a[42] = ye, a[43] = oe, a[44] = ie, a[45] = W, a[46] = H, a[47] = ge, a[48] = ue, a[49] = we, a[50] = Ce, a[51] = de, a[52] = Na) : Na = a[52];
  const Jo = Ue ? "hover-options" : "legacy";
  let xs;
  a[53] !== nt || a[54] !== Ve || a[55] !== Ge || a[56] !== Ie || a[57] !== on || a[58] !== gn || a[59] !== m || a[60] !== p || a[61] !== pr || a[62] !== te || a[63] !== zn || a[64] !== Jo ? (xs = {
    hideAutoToggle: nt,
    hideMaxToggle: Ve,
    hideSearchBar: Ie,
    hideMultiModelToggle: Ge,
    onAddModels: te,
    rowMode: Jo,
    menuWidth: p,
    menuMaxHeight: m,
    modelSelectionOpen: pr,
    keepModelSelectionOpenOnHoverOut: on,
    onModelSelectionOpenChange: to,
    openParameterFlyoutId: zn,
    keepParameterFlyoutOpenOnHoverOut: gn,
    onParameterFlyoutOpenChange: ca,
    onParameterFlyoutPointerEnter: Pr,
    onModelParametersPointerEnter: yo,
    onModelSelectionPointerEnter: Zo
  }, a[53] = nt, a[54] = Ve, a[55] = Ge, a[56] = Ie, a[57] = on, a[58] = gn, a[59] = m, a[60] = p, a[61] = pr, a[62] = te, a[63] = zn, a[64] = Jo, a[65] = xs) : xs = a[65];
  const Fc = ht === "trigger";
  let kc;
  a[66] !== Bn || a[67] !== K ? (kc = mw(Fsi, {
    isOpen: Bn,
    notifyCloseOnTeardown: !1,
    onClose: K
  }), a[66] = Bn, a[67] = K, a[68] = kc) : kc = a[68];
  const Ud = vn !== void 0 ? void 0 : ie,
    mc = vn !== void 0 ? void 0 : W;
  let as;
  a[69] !== qa || a[70] !== pe || a[71] !== ye || a[72] !== Ud || a[73] !== mc || a[74] !== oe || a[75] !== H || a[76] !== ge || a[77] !== ue || a[78] !== we || a[79] !== Ce || a[80] !== de ? (as = mw(Osi, {
    trigger: H,
    tooltipPlacement: oe,
    tooltipShortcut: Ud,
    tooltipShortcutRows: mc,
    tooltipTitle: qa,
    useBaseModelDisplayNameInTrigger: de,
    showChevronInTrigger: pe,
    splitVariantDetailInTrigger: ye,
    triggerAppearance: ge,
    triggerSize: ue,
    triggerStyle: we,
    triggerTextStyle: Ce
  }), a[69] = qa, a[70] = pe, a[71] = ye, a[72] = Ud, a[73] = mc, a[74] = oe, a[75] = H, a[76] = ge, a[77] = ue, a[78] = we, a[79] = Ce, a[80] = de, a[81] = as) : as = a[81];
  let fc;
  a[82] !== s ? (fc = s === void 0 ? mw(_Be, {}) : s, a[82] = s, a[83] = fc) : fc = a[83];
  let af;
  a[84] !== po || a[85] !== Bn || a[86] !== pr || a[87] !== lt || a[88] !== rt || a[89] !== Fc || a[90] !== kc || a[91] !== as || a[92] !== fc ? (af = dJn(Bi, {
    open: Bn,
    onOpenChange: po,
    placement: rt,
    offset: lt,
    returnFocusOnSelect: Fc,
    instantTransitions: pr,
    children: [kc, as, fc]
  }), a[84] = po, a[85] = Bn, a[86] = pr, a[87] = lt, a[88] = rt, a[89] = Fc, a[90] = kc, a[91] = as, a[92] = fc, a[93] = af) : af = a[93];
  let Cr;
  return a[94] !== q || a[95] !== le || a[96] !== je || a[97] !== Ae || a[98] !== et || a[99] !== _ || a[100] !== Rt || a[101] !== x || a[102] !== vt || a[103] !== I || a[104] !== ut || a[105] !== He || a[106] !== De || a[107] !== Ze || a[108] !== X || a[109] !== J || a[110] !== ze || a[111] !== Me || a[112] !== We || a[113] !== Se || a[114] !== E || a[115] !== ce || a[116] !== at || a[117] !== z || a[118] !== F || a[119] !== j || a[120] !== A || a[121] !== $ || a[122] !== R || a[123] !== C || a[124] !== Q || a[125] !== M || a[126] !== P || a[127] !== L || a[128] !== B || a[129] !== Na || a[130] !== xs || a[131] !== af ? (Cr = mw(Dsi, {
    models: ze,
    initialSelections: vt,
    initialAutoMode: _,
    initialMaxMode: Rt,
    initialMultiModelMode: x,
    maxModelCount: X,
    maxSelectedModelCount: J,
    onSelectionChange: C,
    onAutoModeChange: E,
    onMaxModeChange: A,
    onMultiModelModeChange: $,
    interceptBeforeSetMultiModel: I,
    onParameterPreferencesChange: R,
    savedModelParameters: M,
    seenNewParameterValueKeys: P,
    onMarkNewParameterValueSeen: j,
    selectedDismissibleModelBadgeKeys: L,
    onMarkDismissibleModelBadgeSelected: z,
    showNewModelsDot: B,
    onMarkNewModelBadgesSeen: F,
    additionalVisibleModelIds: q,
    defaultVisibleModelIds: le,
    promotedSectionLayout: Q,
    onClearParameterPreferences: ce,
    disableNamedModelSelection: Ae,
    namedModelSelectionDisabledTooltipMarkdown: Se,
    disableModelParameterEditing: je,
    maxModeActionMode: He,
    preventCloseRef: Hn,
    displayConfiguration: et,
    labels: ut,
    onInteraction: at,
    maxModeToggleDisabled: De,
    maxModeToggleDisabledTooltip: Ze,
    multiModelToggleDisabled: Me,
    multiModelToggleDisabledTooltip: We,
    compactRoot: Na,
    contentConfiguration: xs,
    children: af
  }), a[94] = q, a[95] = le, a[96] = je, a[97] = Ae, a[98] = et, a[99] = _, a[100] = Rt, a[101] = x, a[102] = vt, a[103] = I, a[104] = ut, a[105] = He, a[106] = De, a[107] = Ze, a[108] = X, a[109] = J, a[110] = ze, a[111] = Me, a[112] = We, a[113] = Se, a[114] = E, a[115] = ce, a[116] = at, a[117] = z, a[118] = F, a[119] = j, a[120] = A, a[121] = $, a[122] = R, a[123] = C, a[124] = Q, a[125] = M, a[126] = P, a[127] = L, a[128] = B, a[129] = Na, a[130] = xs, a[131] = af, a[132] = Cr) : Cr = a[132], Cr;
}
i(qsi, "ModelPickerInner");
function Usi(r) {
  return r.kind === "model" && !r.sticky ? {
    kind: "closed"
  } : r;
}
i(Usi, "_temp2");
function Gsi(r) {
  return r.kind === "model" && !r.sticky ? {
    kind: "model",
    sticky: !0
  } : r;
}
i(Gsi, "_temp");
var Wsi = Object.assign(eki(qsi), {
  getSelectionDisplayName: xai,
  Content: _Be,
  SelectedModelParametersContent: $si,
  SelectedModelParametersSubmenuContent: Isi,
  ControlsContent: Ssi,
  Control: Qin,
  Footer: ean,
  CompactContent: Hin
});
function ian({
  presentation: r,
  selections: e,
  models: a,
  maxMode: s
}) {
  const l = e.length === 1 ? e[0] : void 0;
  if (!(r === void 0 || r.type === "default" || l === void 0 || !r.compactTrigger.modelIds.includes(l.modelId))) return r.compactTrigger.formatLabel({
    selection: l,
    models: a,
    maxMode: s
  });
}
i(ian, "getCompactTriggerDisplayName");
function aan(r) {
  const e = M$e(6),
    {
      presentation: a,
      modelPicker: s
    } = r,
    l = s === void 0 ? Wsi : s,
    {
      Content: u,
      SelectedModelParametersContent: p,
      SelectedModelParametersSubmenuContent: m
    } = l;
  if (a?.type === "selected-model-parameters-flat") {
    let g;
    return e[0] !== p ? (g = y0(p, {}), e[0] = p, e[1] = g) : g = e[1], g;
  }
  if (a?.type === "selected-model-parameters-submenu") {
    let g;
    return e[2] !== m ? (g = y0(m, {}), e[2] = m, e[3] = g) : g = e[3], g;
  }
  let b;
  return e[4] !== u ? (b = y0(u, {}), e[4] = u, e[5] = b) : b = e[5], b;
}
i(aan, "AutomationsModelPickerContent");
function Hsi(r) {
  const e = M$e(9);
  let a, s;
  e[0] !== r ? ({
    displayName: a,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s) : (a = e[1], s = e[2]);
  let l;
  e[3] !== a || e[4] !== s ? (l = {
    ...s,
    "aria-label": a
  }, e[3] = a, e[4] = s, e[5] = l) : l = e[5];
  let u;
  return e[6] !== a || e[7] !== l ? (u = y0(Z0e, {
    appearance: "prompt",
    displayName: a,
    size: "sm",
    triggerProps: l
  }), e[6] = a, e[7] = l, e[8] = u) : u = e[8], u;
}
i(Hsi, "AutomationsModelTriggerButton");
function oan(r, e) {
  return e === 0 || r.runMode === "sameChat" ? "sameChat" : "newAgent";
}
i(oan, "resolvePromptRunMode");
function Vsi({
  selectedModelId: r,
  standardModels: e
}) {
  return r === "" || e.some(a => a.id === r) ? e : [{
    id: r,
    displayName: r
  }, ...e];
}
i(Vsi, "getPickerModelsWithSelectedSlug");
function Zsi(r) {
  return {
    name: r,
    defaultOn: !1,
    clientDisplayName: r,
    parameterDefinitions: [],
    variants: [{
      parameterValues: [],
      displayName: r,
      displayNameOutsidePicker: r,
      isMaxMode: !0,
      isDefaultMaxConfig: !0,
      legacySlug: r
    }]
  };
}
i(Zsi, "createUnavailableParameterizedModel");
function vBe({
  modelId: r,
  modelSelection: e,
  parameterizedModels: a
}) {
  if (r === "") return null;
  if (e !== void 0 && e.modelId !== "" && a.some(l => l.name === e.modelId)) return {
    modelId: e.modelId,
    count: 1,
    parameters: e.parameters.map(l => ({
      id: l.id,
      value: l.value
    }))
  };
  const s = mai(a, r);
  return {
    modelId: s?.modelId ?? r,
    count: 1,
    parameters: s?.parameters ?? []
  };
}
i(vBe, "resolveAutomationModelSelection");
function san(r, e) {
  const a = e.find(l => l.name === r.modelId),
    s = a === void 0 ? void 0 : Xze(a, r.parameters, !0);
  return {
    modelId: r.modelId,
    parameters: (s?.parameterValues ?? r.parameters).map(l => ({
      id: l.id,
      value: l.value
    })),
    maxMode: !0
  };
}
i(san, "modelSelectionDraftFromPickerSelection");
function Ksi({
  selectedModelId: r,
  parameterizedModels: e
}) {
  const a = vBe({
    modelId: r,
    parameterizedModels: e
  });
  return a === null || e.some(s => s.name === a.modelId) ? [...e] : [Zsi(a.modelId), ...e];
}
i(Ksi, "getParameterizedModelsWithSelectedSlug");
function can({
  selections: r,
  models: e,
  isMaxMode: a,
  fallbackDisplayName: s
}) {
  const l = r[0];
  return l === void 0 ? s : Jze(l, e, a);
}
i(can, "getParameterizedSelectionDisplayName");
function lan({
  selection: r,
  parameterizedModels: e
}) {
  const a = lai(e, {
    modelId: r.modelId,
    parameters: r.parameters
  }, {
    maxMode: !0
  });
  switch (a.kind) {
    case "legacy":
      return a.value;
    case "fallback":
      return a.modelId;
  }
}
i(lan, "getPersistedModelSlugFromSelection");
function uan(r) {
  const e = M$e(51),
    {
      modelId: a,
      modelSelection: s,
      displayName: l,
      standardModels: u,
      parameterizedModels: p,
      modelPickerDisplayConfiguration: m,
      presentation: b,
      readOnly: g,
      onSelect: _
    } = r;
  if (p !== void 0 && p.length > 0) {
    let z, B, F;
    if (e[0] !== l || e[1] !== a || e[2] !== s || e[3] !== p) {
      B = Ksi({
        selectedModelId: a,
        parameterizedModels: p
      });
      const X = vBe({
        modelId: a,
        modelSelection: s,
        parameterizedModels: B
      });
      z = X === null ? [] : [X], F = can({
        selections: z,
        models: B,
        isMaxMode: !0,
        fallbackDisplayName: l
      }), e[0] = l, e[1] = a, e[2] = s, e[3] = p, e[4] = z, e[5] = B, e[6] = F;
    } else z = e[4], B = e[5], F = e[6];
    const q = F;
    if (g) {
      let X;
      e[7] === Symbol.for("react.memo_cache_sentinel") ? (X = {
        disabled: !0
      }, e[7] = X) : X = e[7];
      let J;
      return e[8] !== q ? (J = y0(Z0e, {
        appearance: "prompt",
        displayName: q,
        showChevron: !1,
        size: "sm",
        triggerProps: X
      }), e[8] = q, e[9] = J) : J = e[9], J;
    }
    let H;
    e[10] !== _ || e[11] !== B ? (H = i(X => {
      const J = X[0];
      J !== void 0 && _(lan({
        selection: J,
        parameterizedModels: B
      }), san(J, B));
    }, "t2"), e[10] = _, e[11] = B, e[12] = H) : H = e[12];
    let Z;
    e[13] !== b || e[14] !== q ? (Z = i(X => {
      const {
        triggerProps: J,
        selections: te,
        models: ne,
        isMaxMode: ie
      } = X;
      return y0(Z0e, {
        appearance: "prompt",
        displayName: ian({
          presentation: b,
          selections: te,
          models: ne,
          maxMode: ie
        }) ?? can({
          selections: te,
          models: ne,
          isMaxMode: ie,
          fallbackDisplayName: q
        }),
        size: "sm",
        triggerProps: J
      });
    }, "t3"), e[13] = b, e[14] = q, e[15] = Z) : Z = e[15];
    let V;
    e[16] !== b ? (V = y0(aan, {
      presentation: b
    }), e[16] = b, e[17] = V) : V = e[17];
    let K;
    return e[18] !== z || e[19] !== m || e[20] !== B || e[21] !== H || e[22] !== Z || e[23] !== V ? (K = y0(Wsi, {
      models: B,
      initialSelections: z,
      initialMaxMode: !0,
      initialMultiModelMode: !1,
      maxModelCount: 1,
      displayConfiguration: m,
      hideAutoToggle: !0,
      hideMaxToggle: !0,
      hideMultiModelToggle: !0,
      menuWidth: 248,
      placement: "bottom-start",
      onSelectionChange: H,
      trigger: Z,
      children: V
    }), e[18] = z, e[19] = m, e[20] = B, e[21] = H, e[22] = Z, e[23] = V, e[24] = K) : K = e[24], K;
  }
  if (g) {
    let z;
    e[25] === Symbol.for("react.memo_cache_sentinel") ? (z = {
      disabled: !0
    }, e[25] = z) : z = e[25];
    let B;
    return e[26] !== l ? (B = y0(Z0e, {
      appearance: "prompt",
      displayName: l,
      showChevron: !1,
      size: "sm",
      triggerProps: z
    }), e[26] = l, e[27] = B) : B = e[27], B;
  }
  let k, x;
  e[28] !== a || e[29] !== u ? (k = Vsi({
    selectedModelId: a,
    standardModels: u
  }), x = k.map(Xsi), e[28] = a, e[29] = u, e[30] = k, e[31] = x) : (k = e[30], x = e[31]);
  const C = x;
  let E;
  e[32] !== k ? (E = i(z => k.find(B => B.id === z)?.displayName ?? z, "t2"), e[32] = k, e[33] = E) : E = e[33];
  let A;
  e[34] !== _ ? (A = i(z => {
    z != null && _(z, void 0);
  }, "t3"), e[34] = _, e[35] = A) : A = e[35];
  const $ = a === "" ? null : a;
  let I;
  e[36] !== l ? (I = y0(mn.Trigger, {
    children: y0(Hsi, {
      displayName: l
    })
  }), e[36] = l, e[37] = I) : I = e[37];
  let R;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (R = y0(mn.Input, {
    "aria-label": "Search models",
    placeholder: "Search models..."
  }), e[38] = R) : R = e[38];
  let M;
  e[39] !== k ? (M = y0(mn.List, {
    children: z => y0(mn.Item, {
      value: z,
      trailing: y0(mn.ItemIndicator, {}),
      children: k.find(B => B.id === z)?.displayName ?? z
    }, z)
  }), e[39] = k, e[40] = M) : M = e[40];
  let P;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (P = y0(mn.EmptyState, {
    children: "No matching models"
  }), e[41] = P) : P = e[41];
  let j;
  e[42] !== M ? (j = pJn(mn.Content, {
    "aria-label": "Prompt model",
    maxHeight: eDi,
    children: [R, M, P]
  }), e[42] = M, e[43] = j) : j = e[43];
  let L;
  return e[44] !== C || e[45] !== E || e[46] !== A || e[47] !== $ || e[48] !== I || e[49] !== j ? (L = pJn(mn.Root, {
    items: C,
    itemToStringLabel: E,
    mode: "selection",
    onValueChange: A,
    value: $,
    children: [I, j]
  }), e[44] = C, e[45] = E, e[46] = A, e[47] = $, e[48] = I, e[49] = j, e[50] = L) : L = e[50], L;
}
i(uan, "PromptModelPicker");
function Xsi(r) {
  return r.id;
}
i(Xsi, "_temp");
function Ysi(r) {
  const e = M$e(17),
    {
      prompt: a,
      index: s,
      workflowSelectedModel: l,
      workflowSelectedModelSelection: u,
      workflowModelDisplayName: p,
      standardModels: m,
      allAvailableAndMigratedModels: b,
      parameterizedModels: g,
      modelPickerDisplayConfiguration: _,
      presentation: k,
      readOnly: x,
      onSelect: C
    } = r;
  let E;
  e[0] !== s || e[1] !== a ? (E = oan(a, s), e[0] = s, e[1] = a, e[2] = E) : E = e[2];
  const $ = s === 0 || E === "newAgent",
    I = $ && a.model !== void 0 && a.model !== "" ? a.model : void 0,
    R = I ?? l,
    M = I !== void 0 ? a.modelSelection : u;
  let P;
  e[3] !== b || e[4] !== R || e[5] !== p ? (P = b.find(B => B.id === R)?.displayName ?? (R !== "" ? R : p), e[3] = b, e[4] = R, e[5] = p, e[6] = P) : P = e[6];
  const j = P,
    L = x || !$;
  let z;
  return e[7] !== _ || e[8] !== C || e[9] !== g || e[10] !== k || e[11] !== j || e[12] !== R || e[13] !== M || e[14] !== m || e[15] !== L ? (z = y0(uan, {
    modelId: R,
    modelSelection: M,
    displayName: j,
    standardModels: m,
    parameterizedModels: g,
    modelPickerDisplayConfiguration: _,
    presentation: k,
    readOnly: L,
    onSelect: C
  }), e[7] = _, e[8] = C, e[9] = g, e[10] = k, e[11] = j, e[12] = R, e[13] = M, e[14] = m, e[15] = L, e[16] = z) : z = e[16], z;
}
i(Ysi, "ChainPromptModelPicker"), Li(), Aa(), Li();
var oOi = {
    base: {
      kysU6D: "ui-jyslct",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kWkggS: "ui-jbqb8w",
      kMwMTN: "ui-1heor9g",
      kVVagm: "ui-ln7xf2",
      k9WMMc: "ui-16tdsg8",
      kkrTdU: "ui-1ypdohk",
      kYPGJ8: "ui-tgyt42",
      $$css: !0
    }
  },
  sOi = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      kLKAdn: "ui-f6zju3",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-cnij5n",
      kE3dHu: "ui-yab65l",
      kGuDYH: "ui-11wthnw",
      kLWn49: "ui-1ja60sm",
      $$css: !0
    }
  };
function dan() {
  return sOi.base;
}
i(dan, "automationsToolValidationStatusStyleForProps");
var cOi = {
  base: {
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function Jsi() {
  return cOi.base;
}
i(Jsi, "automationsToolValidationStatusLoadingStyleForProps");
var lOi = {
  base: {
    kMwMTN: "ui-r0puq2",
    $$css: !0
  }
};
function Qsi() {
  return lOi.base;
}
i(Qsi, "automationsToolValidationStatusWarningStyleForProps");
var uOi = {
  base: {
    koQZXg: "ui-7cu23a",
    kMwMTN: "ui-1e4uaio",
    kGuDYH: "ui-1qlqyl8",
    kLWn49: "ui-15bjb6t",
    kkrTdU: "ui-1ypdohk",
    kDPRdz: "ui-1imywvh",
    $$css: !0
  }
};
function eci() {
  return uOi.base;
}
i(eci, "automationsToolValidationStatusDevStyleForProps");
var dOi = {
  base: {
    kzqmXN: "ui-6jxa94",
    kZKoxP: "ui-1v9usgg",
    kmuXW: "ui-2lah0s",
    kKVMdj: "ui-1cpg8ea",
    k44tkh: "ui-1q3qbx4",
    kyAemX: "ui-1esw782",
    ko0y90: "ui-a4qsjk",
    $$css: !0
  }
};
function tci() {
  return dOi.base;
}
i(tci, "automationsToolValidationStatusSpinnerStyleForProps");
function nci(r) {
  if (r.length === 0) return "Some tools might not be configured yet";
  if (r.length === 1) return `${r[0]} tool is missing`;
  if (r.length === 2) return `${r[0]} and ${r[1]} tools are missing`;
  const e = r.slice(0, -1).join(", "),
    a = r[r.length - 1];
  return `${e}, and ${a} tools are missing`;
}
i(nci, "formatMissingToolsMessage");
function pan(r) {
  const e = Uki(28),
    {
      state: a,
      activeSuggestionCount: s,
      activeSuggestionLabels: l,
      showWarningOverride: u,
      showDeveloperRequestId: p
    } = r,
    m = u === void 0 ? !1 : u,
    b = p === void 0 ? !1 : p,
    [g, _] = Hki(!1),
    k = Wki(null);
  let x, C;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (x = i(() => () => {
    k.current !== null && clearTimeout(k.current);
  }, "t3"), C = [], e[0] = x, e[1] = C) : (x = e[0], C = e[1]), Gki(x, C);
  const E = m || a.status === "success" && s > 0,
    A = E && b && a.result?.requestId !== void 0 ? a.result.requestId : void 0;
  let $;
  e[2] !== A ? ($ = i(() => {
    A !== void 0 && navigator.clipboard.writeText(A).then(() => {
      _(!0), k.current !== null && clearTimeout(k.current), k.current = setTimeout(() => {
        _(!1);
      }, 2e3);
    }).catch(rci);
  }, "t5"), e[2] = A, e[3] = $) : $ = e[3];
  const I = $;
  if (a.status === "loading") {
    let q;
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (q = Ne({
      rootClass: "ui-automations-tool-validation-status",
      stylexStyles: [dan(), Jsi()],
      className: "automations-tool-validation-status automations-tool-validation-status--loading"
    }), e[4] = q) : q = e[4];
    const H = q.className;
    let Z;
    e[5] === Symbol.for("react.memo_cache_sentinel") ? (Z = Ne({
      rootClass: "ui-automations-tool-validation-status__spinner",
      stylexStyles: tci(),
      className: "automations-tool-validation-status__spinner"
    }), e[5] = Z) : Z = e[5];
    let V;
    e[6] !== Z.className ? (V = gme(Mn, {
      name: "spinner",
      size: "sm",
      className: Z.className
    }), e[6] = Z.className, e[7] = V) : V = e[7];
    let K;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (K = gme("span", {
      children: "Validating your prompt..."
    }), e[8] = K) : K = e[8];
    let X;
    return e[9] !== q.className || e[10] !== V ? (X = hJn("div", {
      className: H,
      children: [V, K]
    }), e[9] = q.className, e[10] = V, e[11] = X) : X = e[11], X;
  }
  if (!E) return null;
  let R;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (R = Ne({
    rootClass: "ui-automations-tool-validation-status",
    stylexStyles: [dan(), Qsi()],
    className: "automations-tool-validation-status automations-tool-validation-status--warning"
  }), e[12] = R) : R = e[12];
  const M = R.className;
  let P;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (P = gme(Mn, {
    name: "warning",
    size: "base",
    "aria-hidden": !0
  }), e[13] = P) : P = e[13];
  let j;
  e[14] !== l ? (j = l ?? [], e[14] = l, e[15] = j) : j = e[15];
  let L;
  e[16] !== j ? (L = nci(j), e[16] = j, e[17] = L) : L = e[17];
  let z;
  e[18] !== L ? (z = gme("span", {
    children: L
  }), e[18] = L, e[19] = z) : z = e[19];
  let B;
  e[20] !== g || e[21] !== A || e[22] !== I ? (B = A !== void 0 && gme("button", {
    type: "button",
    onClick: I,
    className: Ne({
      rootClass: "ui-automations-button-reset",
      stylexStyles: [oOi.base, eci()],
      className: "automations-button-reset automations-tool-validation-status__dev"
    }).className,
    "aria-label": "Copy Request ID",
    children: g ? "Copied" : "Copy Request ID"
  }), e[20] = g, e[21] = A, e[22] = I, e[23] = B) : B = e[23];
  let F;
  return e[24] !== z || e[25] !== B || e[26] !== R.className ? (F = hJn("div", {
    className: M,
    children: [P, z, B]
  }), e[24] = z, e[25] = B, e[26] = R.className, e[27] = F) : F = e[27], F;
}
i(pan, "ToolValidationStatus");
function rci() {}
i(rci, "_temp");
var pOi = {
    base: {
      k1xSpc: "ui-78zum5",
      kwnvtZ: "ui-1a02dak",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-1oot3zn",
      kLKAdn: "ui-13ly8rp",
      kpe85a: "ui-1jkygx",
      kGO01o: "ui-1xlntvz",
      kE3dHu: "ui-1o7kk3e",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-1w002xl",
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-fifm61",
      $$css: !0
    }
  },
  mOi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      kkrTdU: "ui-1ypdohk",
      kfSwDN: "ui-87ps6o",
      $$css: !0
    }
  },
  fOi = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      $$css: !0
    }
  },
  hOi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-11twubx",
      $$css: !0
    }
  },
  gOi = {
    base: {
      k1xSpc: "ui-78zum5",
      kLKAdn: "ui-13ly8rp",
      kpe85a: "ui-1xpa7k",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-1uhho1l",
      $$css: !0
    }
  },
  bOi = {
    base: {
      kskxy: "ui-1sslpiy",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kaIpWk: "ui-2u8bby",
      kWkggS: "ui-jbqb8w",
      kLKAdn: "ui-1t8xvyj",
      kpe85a: "ui-10cfkro",
      kGO01o: "ui-1ydvtx5",
      kE3dHu: "ui-193t4r6",
      kL3a3j: "ui-yc4ar7",
      k711Cj: "ui-115j0jd",
      kq9LW3: "ui-7aw5is",
      $$css: !0
    }
  };
function ici(r) {
  const e = mJn(16),
    {
      runMode: a,
      disabled: s,
      onChange: l
    } = r,
    u = a === "newAgent" ? "new agent" : "same chat";
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = Ne({
    rootClass: "ui-automations-prompt-run-mode",
    stylexStyles: hOi.base,
    className: "automations-prompt-run-mode"
  }), e[0] = p) : p = e[0];
  let m;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (m = lm(oc, {
    children: "Run in"
  }), e[1] = m) : m = e[1];
  let b;
  e[2] !== s || e[3] !== u ? (b = lm(Rs, {
    label: u,
    disabled: s
  }), e[2] = s, e[3] = u, e[4] = b) : b = e[4];
  let g;
  e[5] !== s || e[6] !== b ? (g = lm(ln.Trigger, {
    disabled: s,
    children: b
  }), e[5] = s, e[6] = b, e[7] = g) : g = e[7];
  let _, k;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = lm(ln.RadioItem, {
    closeOnSelect: !0,
    value: "newAgent",
    children: "new agent"
  }), k = lm(ln.RadioItem, {
    closeOnSelect: !0,
    value: "sameChat",
    children: "same chat"
  }), e[8] = _, e[9] = k) : (_ = e[8], k = e[9]);
  let x;
  e[10] !== l || e[11] !== a ? (x = lm(ln.Content, {
    "aria-label": "Prompt run mode",
    children: pB(ln.RadioGroup, {
      "aria-label": "Prompt run mode",
      value: a,
      onValueChange: l,
      children: [_, k]
    })
  }), e[10] = l, e[11] = a, e[12] = x) : x = e[12];
  let C;
  return e[13] !== g || e[14] !== x ? (C = pB("span", {
    className: p.className,
    children: [m, pB(ln, {
      children: [g, x]
    })]
  }), e[13] = g, e[14] = x, e[15] = C) : C = e[15], C;
}
i(ici, "PromptRunModeMenu");