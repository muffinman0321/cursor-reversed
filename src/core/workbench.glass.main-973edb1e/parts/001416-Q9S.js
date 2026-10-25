function Q9S(t) {
  const e = Est(5),
    {
      getTriggerProps: n
    } = Cl.useContext();
  let i;
  e[0] !== n ? (i = n(), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== t || e[3] !== i ? (r = eJ(kRp, {
    ...t,
    triggerProps: i
  }), e[2] = t, e[3] = i, e[4] = r) : r = e[4], r;
}
function Z9S(t) {
  const e = Est(6);
  let n, i;
  e[0] !== t ? ({
    options: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  return e[3] !== n || e[4] !== i ? (r = eJ(kRp, {
    ...n,
    triggerProps: i
  }), e[3] = n, e[4] = i, e[5] = r) : r = e[5], r;
}
function J9S(t) {
  const e = Est(32),
    {
      children: n,
      isOpen: i,
      modelSelectionOpen: r,
      onOpenChange: s,
      onClose: o,
      selectionFocusTarget: a,
      triggerOptions: l,
      placement: c,
      offset: u
    } = t,
    [d, h] = INa(!1),
    p = a === "host",
    f = Uwe(null),
    g = Uwe(null);
  let _;
  e[0] !== s ? (_ = () => s(!1), e[0] = s, e[1] = _) : _ = e[1];
  let b;
  e[2] !== i || e[3] !== u || e[4] !== c || e[5] !== _ ? (b = {
    isOpen: i,
    placement: c,
    offset: u,
    modelFlyoutFocusRef: g,
    close: _
  }, e[2] = i, e[3] = u, e[4] = c, e[5] = _, e[6] = b) : b = e[6];
  const y = b;
  let S;
  e[7] !== p || e[8] !== r || e[9] !== o ? (S = j => {
    h(j), j && r && requestAnimationFrame(() => g.current?.focus({
      preventScroll: !0
    }));
    const $ = f.current;
    f.current = null, !(j || !p || $?.reason === "focus-out" || $?.reason === "escape-key") && queueMicrotask(() => {
      const H = Kgi($?.ownerDocument ?? null);
      H !== null && H.closest('[role="menu"]') === null || o?.();
    });
  }, e[7] = p, e[8] = r, e[9] = o, e[10] = S) : S = e[10];
  const k = S;
  let w;
  e[11] !== s ? (w = (j, $) => {
    f.current = j ? null : {
      reason: $.reason,
      ownerDocument: JJh($.event)
    }, s(j);
  }, e[11] = s, e[12] = w) : w = e[12];
  const T = !p,
    I = i || d,
    A = p ? void 0 : o;
  let P;
  e[13] !== i || e[14] !== I || e[15] !== A ? (P = eJ(SRp, {
    isOpen: i,
    isMounted: I,
    notifyCloseOnTeardown: !1,
    onClose: A
  }), e[13] = i, e[14] = I, e[15] = A, e[16] = P) : P = e[16];
  let M;
  e[17] !== l ? (M = eJ(mn.Trigger, {
    children: eJ(Z9S, {
      options: l
    })
  }), e[17] = l, e[18] = M) : M = e[18];
  let N;
  e[19] !== n ? (N = n ?? eJ(jAp, {}), e[19] = n, e[20] = N) : N = e[20];
  let O;
  e[21] !== y || e[22] !== N ? (O = eJ(SNa.Provider, {
    value: y,
    children: N
  }), e[21] = y, e[22] = N, e[23] = O) : O = e[23];
  let U;
  return e[24] !== k || e[25] !== i || e[26] !== O || e[27] !== w || e[28] !== T || e[29] !== P || e[30] !== M ? (U = ENa(mn, {
    open: i,
    onOpenChange: w,
    onOpenChangeComplete: k,
    returnFocusOnSelect: T,
    children: [P, M, O]
  }), e[24] = k, e[25] = i, e[26] = O, e[27] = w, e[28] = T, e[29] = P, e[30] = M, e[31] = U) : U = e[31], U;
}
function eBS(t, e) {
  const n = Est(133),
    {
      children: i,
      placement: r,
      offset: s,
      menuWidth: o,
      menuMaxHeight: a,
      models: l,
      initialSelections: c,
      initialAutoMode: u,
      initialMaxMode: d,
      initialMultiModelMode: h,
      onSelectionChange: p,
      onAutoModeChange: f,
      onMaxModeChange: g,
      onMultiModelModeChange: _,
      interceptBeforeSetMultiModel: b,
      onParameterPreferencesChange: y,
      savedModelParameters: S,
      seenNewParameterValueKeys: k,
      onMarkNewParameterValueSeen: w,
      selectedDismissibleModelBadgeKeys: T,
      onMarkDismissibleModelBadgeSelected: I,
      showNewModelsDot: A,
      onMarkNewModelBadgesSeen: P,
      additionalVisibleModelIds: M,
      trigger: N,
      open: O,
      onOpenChange: U,
      onClose: j,
      maxModelCount: $,
      maxSelectedModelCount: H,
      onAddModels: W,
      tooltipTitle: z,
      tooltipShortcut: K,
      tooltipShortcutRows: G,
      tooltipPlacement: Y,
      defaultVisibleModelIds: Q,
      promotedSectionLayout: X,
      onClearParameterPreferences: ee,
      useBaseModelDisplayNameInTrigger: te,
      showChevronInTrigger: ie,
      splitVariantDetailInTrigger: re,
      triggerSize: se,
      triggerAppearance: oe,
      triggerStyle: le,
      triggerTextStyle: ce,
      disableNamedModelSelection: ae,
      namedModelSelectionDisabledTooltipMarkdown: de,
      disableModelParameterEditing: ue,
      maxModeActionMode: pe,
      showModelOptionsOnHover: me,
      displayConfiguration: fe,
      labels: be,
      hideAutoToggle: ge,
      hideMaxToggle: _e,
      hideSearchBar: Ee,
      maxModeToggleDisabled: ye,
      maxModeToggleDisabledTooltip: Te,
      hideMultiModelToggle: Ce,
      onInteraction: De,
      multiModelToggleDisabled: Re,
      multiModelToggleDisabledTooltip: Me,
      selectionFocusTarget: Fe,
      menuPresentation: we
    } = t,
    $e = r === void 0 ? "bottom-start" : r,
    Le = s === void 0 ? 4 : s;
  let qe;
  n[0] !== l ? (qe = l === void 0 ? [] : l, n[0] = l, n[1] = qe) : qe = n[1];
  const Ue = qe;
  let Pe;
  n[2] !== c ? (Pe = c === void 0 ? [] : c, n[2] = c, n[3] = Pe) : Pe = n[3];
  const Oe = Pe,
    Je = d === void 0 ? !1 : d,
    it = Fe === void 0 ? "trigger" : Fe,
    rt = we === void 0 ? "default" : we,
    [Ke, nt] = INa(!1);
  let ze;
  n[4] === Symbol.for("react.memo_cache_sentinel") ? (ze = {
    kind: "closed"
  }, n[4] = ze) : ze = n[4];
  const [ct, ht] = INa(ze),
    xe = O !== void 0,
    lt = xe ? U ?? wRp : nt,
    He = Uwe(!1);
  let Ne;
  n[5] !== fe || n[6] !== Ue ? (Ne = BGr(fe, Ue), n[5] = fe, n[6] = Ue, n[7] = Ne) : Ne = n[7];
  const tt = Ne,
    ot = xe ? O : Ke,
    gt = ot === !0 && tt === void 0,
    pt = gt && ct.kind === "model",
    mt = ct.kind === "model" && ct.sticky,
    bt = gt && ct.kind === "parameter" ? ct.parameterId : void 0,
    It = ct.kind === "parameter" && ct.sticky;
  let Et;
  n[8] !== tt || n[9] !== lt ? (Et = zn => {
    !zn && He.current || zn && tt !== void 0 || lt(zn);
  }, n[8] = tt, n[9] = lt, n[10] = Et) : Et = n[10];
  const Tt = Et;
  let Gt, jt;
  n[11] !== tt || n[12] !== lt || n[13] !== ot ? (Gt = () => {
    tt !== void 0 && ot === !0 && lt(!1);
  }, jt = [tt, lt, ot], n[11] = tt, n[12] = lt, n[13] = ot, n[14] = Gt, n[15] = jt) : (Gt = n[14], jt = n[15]), myi(Gt, jt);
  let Ft, Wt;
  n[16] !== gt || n[17] !== ct.kind ? (Ft = () => {
    !gt && ct.kind !== "closed" && ht({
      kind: "closed"
    });
  }, Wt = [gt, ct.kind], n[16] = gt, n[17] = ct.kind, n[18] = Ft, n[19] = Wt) : (Ft = n[18], Wt = n[19]), myi(Ft, Wt);
  let nn, tn;
  n[20] !== Tt ? (nn = () => ({
    open: zn => {
      ht((zn === void 0 ? "parameters" : zn) === "model-selection" ? {
        kind: "model",
        sticky: !0
      } : {
        kind: "closed"
      }), Tt(!0);
    }
  }), tn = [Tt], n[20] = Tt, n[21] = nn, n[22] = tn) : (nn = n[21], tn = n[22]), K9S(e, nn, tn);
  let gn;
  n[23] !== Tt ? (gn = zn => {
    ht({
      kind: "closed"
    }), Tt(zn);
  }, n[23] = Tt, n[24] = gn) : gn = n[24];
  const Tn = gn;
  let In;
  n[25] === Symbol.for("react.memo_cache_sentinel") ? (In = zn => {
    ht(kn => zn ? kn.kind === "model" ? kn : {
      kind: "model",
      sticky: !1
    } : kn.kind === "model" ? {
      kind: "closed"
    } : kn);
  }, n[25] = In) : In = n[25];
  const en = In;
  let wn;
  n[26] === Symbol.for("react.memo_cache_sentinel") ? (wn = () => {
    ht(nBS);
  }, n[26] = wn) : wn = n[26];
  const fn = wn;
  let xn;
  n[27] === Symbol.for("react.memo_cache_sentinel") ? (xn = () => {
    ht(tBS);
  }, n[27] = xn) : xn = n[27];
  const di = xn;
  let Vn;
  n[28] === Symbol.for("react.memo_cache_sentinel") ? (Vn = (zn, kn) => {
    ht(Di => kn ? Di.kind === "parameter" && Di.parameterId === zn ? Di : {
      kind: "parameter",
      parameterId: zn,
      sticky: !1
    } : Di.kind === "parameter" && Di.parameterId === zn ? {
      kind: "closed"
    } : Di);
  }, n[28] = Vn) : Vn = n[28];
  const Ti = Vn;
  let hi;
  n[29] === Symbol.for("react.memo_cache_sentinel") ? (hi = zn => {
    ht(kn => kn.kind === "parameter" && kn.parameterId === zn && !kn.sticky ? {
      ...kn,
      sticky: !0
    } : kn);
  }, n[29] = hi) : hi = n[29];
  const Ai = hi,
    Ci = tt ?? z;
  let un;
  n[30] !== i || n[31] !== Ci || n[32] !== Tn || n[33] !== gt || n[34] !== rt || n[35] !== pt || n[36] !== Le || n[37] !== j || n[38] !== tt || n[39] !== $e || n[40] !== it || n[41] !== ie || n[42] !== re || n[43] !== Y || n[44] !== K || n[45] !== G || n[46] !== N || n[47] !== oe || n[48] !== se || n[49] !== le || n[50] !== ce || n[51] !== te ? (un = rt === "selected-model-parameters-submenu" ? eJ(J9S, {
    isOpen: gt,
    modelSelectionOpen: pt,
    onOpenChange: Tn,
    onClose: j,
    selectionFocusTarget: it,
    placement: $e,
    offset: Le,
    triggerOptions: {
      trigger: N,
      tooltipPlacement: Y,
      tooltipShortcut: tt !== void 0 ? void 0 : K,
      tooltipShortcutRows: tt !== void 0 ? void 0 : G,
      tooltipTitle: Ci,
      useBaseModelDisplayNameInTrigger: te,
      showChevronInTrigger: ie,
      splitVariantDetailInTrigger: re,
      triggerAppearance: oe,
      triggerSize: se,
      triggerStyle: le,
      triggerTextStyle: ce
    },
    children: i
  }) : void 0, n[30] = i, n[31] = Ci, n[32] = Tn, n[33] = gt, n[34] = rt, n[35] = pt, n[36] = Le, n[37] = j, n[38] = tt, n[39] = $e, n[40] = it, n[41] = ie, n[42] = re, n[43] = Y, n[44] = K, n[45] = G, n[46] = N, n[47] = oe, n[48] = se, n[49] = le, n[50] = ce, n[51] = te, n[52] = un) : un = n[52];
  const Ln = me ? "hover-options" : "legacy";
  let Jn;
  n[53] !== ge || n[54] !== _e || n[55] !== Ce || n[56] !== Ee || n[57] !== mt || n[58] !== It || n[59] !== a || n[60] !== o || n[61] !== pt || n[62] !== W || n[63] !== bt || n[64] !== Ln ? (Jn = {
    hideAutoToggle: ge,
    hideMaxToggle: _e,
    hideSearchBar: Ee,
    hideMultiModelToggle: Ce,
    onAddModels: W,
    rowMode: Ln,
    menuWidth: o,
    menuMaxHeight: a,
    modelSelectionOpen: pt,
    keepModelSelectionOpenOnHoverOut: mt,
    onModelSelectionOpenChange: en,
    openParameterFlyoutId: bt,
    keepParameterFlyoutOpenOnHoverOut: It,
    onParameterFlyoutOpenChange: Ti,
    onParameterFlyoutPointerEnter: Ai,
    onModelParametersPointerEnter: di,
    onModelSelectionPointerEnter: fn
  }, n[53] = ge, n[54] = _e, n[55] = Ce, n[56] = Ee, n[57] = mt, n[58] = It, n[59] = a, n[60] = o, n[61] = pt, n[62] = W, n[63] = bt, n[64] = Ln, n[65] = Jn) : Jn = n[65];
  const Pi = it === "trigger";
  let Mi;
  n[66] !== gt || n[67] !== j ? (Mi = eJ(X9S, {
    isOpen: gt,
    notifyCloseOnTeardown: !1,
    onClose: j
  }), n[66] = gt, n[67] = j, n[68] = Mi) : Mi = n[68];
  const $n = tt !== void 0 ? void 0 : K,
    Nn = tt !== void 0 ? void 0 : G;
  let Gn;
  n[69] !== Ci || n[70] !== ie || n[71] !== re || n[72] !== $n || n[73] !== Nn || n[74] !== Y || n[75] !== N || n[76] !== oe || n[77] !== se || n[78] !== le || n[79] !== ce || n[80] !== te ? (Gn = eJ(Q9S, {
    trigger: N,
    tooltipPlacement: Y,
    tooltipShortcut: $n,
    tooltipShortcutRows: Nn,
    tooltipTitle: Ci,
    useBaseModelDisplayNameInTrigger: te,
    showChevronInTrigger: ie,
    splitVariantDetailInTrigger: re,
    triggerAppearance: oe,
    triggerSize: se,
    triggerStyle: le,
    triggerTextStyle: ce
  }), n[69] = Ci, n[70] = ie, n[71] = re, n[72] = $n, n[73] = Nn, n[74] = Y, n[75] = N, n[76] = oe, n[77] = se, n[78] = le, n[79] = ce, n[80] = te, n[81] = Gn) : Gn = n[81];
  let Ei;
  n[82] !== i ? (Ei = i === void 0 ? eJ(OGr, {}) : i, n[82] = i, n[83] = Ei) : Ei = n[83];
  let Pn;
  n[84] !== Tn || n[85] !== gt || n[86] !== pt || n[87] !== Le || n[88] !== $e || n[89] !== Pi || n[90] !== Mi || n[91] !== Gn || n[92] !== Ei ? (Pn = ENa(Cl, {
    open: gt,
    onOpenChange: Tn,
    placement: $e,
    offset: Le,
    returnFocusOnSelect: Pi,
    instantTransitions: pt,
    children: [Mi, Gn, Ei]
  }), n[84] = Tn, n[85] = gt, n[86] = pt, n[87] = Le, n[88] = $e, n[89] = Pi, n[90] = Mi, n[91] = Gn, n[92] = Ei, n[93] = Pn) : Pn = n[93];
  let An;
  return n[94] !== M || n[95] !== Q || n[96] !== ue || n[97] !== ae || n[98] !== fe || n[99] !== u || n[100] !== Je || n[101] !== h || n[102] !== Oe || n[103] !== b || n[104] !== be || n[105] !== pe || n[106] !== ye || n[107] !== Te || n[108] !== $ || n[109] !== H || n[110] !== Ue || n[111] !== Re || n[112] !== Me || n[113] !== de || n[114] !== f || n[115] !== ee || n[116] !== De || n[117] !== I || n[118] !== P || n[119] !== w || n[120] !== g || n[121] !== _ || n[122] !== y || n[123] !== p || n[124] !== X || n[125] !== S || n[126] !== k || n[127] !== T || n[128] !== A || n[129] !== un || n[130] !== Jn || n[131] !== Pn ? (An = eJ(yRp, {
    models: Ue,
    initialSelections: Oe,
    initialAutoMode: u,
    initialMaxMode: Je,
    initialMultiModelMode: h,
    maxModelCount: $,
    maxSelectedModelCount: H,
    onSelectionChange: p,
    onAutoModeChange: f,
    onMaxModeChange: g,
    onMultiModelModeChange: _,
    interceptBeforeSetMultiModel: b,
    onParameterPreferencesChange: y,
    savedModelParameters: S,
    seenNewParameterValueKeys: k,
    onMarkNewParameterValueSeen: w,
    selectedDismissibleModelBadgeKeys: T,
    onMarkDismissibleModelBadgeSelected: I,
    showNewModelsDot: A,
    onMarkNewModelBadgesSeen: P,
    additionalVisibleModelIds: M,
    defaultVisibleModelIds: Q,
    promotedSectionLayout: X,
    onClearParameterPreferences: ee,
    disableNamedModelSelection: ae,
    namedModelSelectionDisabledTooltipMarkdown: de,
    disableModelParameterEditing: ue,
    maxModeActionMode: pe,
    preventCloseRef: He,
    displayConfiguration: fe,
    labels: be,
    onInteraction: De,
    maxModeToggleDisabled: ye,
    maxModeToggleDisabledTooltip: Te,
    multiModelToggleDisabled: Re,
    multiModelToggleDisabledTooltip: Me,
    compactRoot: un,
    contentConfiguration: Jn,
    children: Pn
  }), n[94] = M, n[95] = Q, n[96] = ue, n[97] = ae, n[98] = fe, n[99] = u, n[100] = Je, n[101] = h, n[102] = Oe, n[103] = b, n[104] = be, n[105] = pe, n[106] = ye, n[107] = Te, n[108] = $, n[109] = H, n[110] = Ue, n[111] = Re, n[112] = Me, n[113] = de, n[114] = f, n[115] = ee, n[116] = De, n[117] = I, n[118] = P, n[119] = w, n[120] = g, n[121] = _, n[122] = y, n[123] = p, n[124] = X, n[125] = S, n[126] = k, n[127] = T, n[128] = A, n[129] = un, n[130] = Jn, n[131] = Pn, n[132] = An) : An = n[132], An;
}
function tBS(t) {
  return t.kind === "model" && !t.sticky ? {
    kind: "closed"
  } : t;
}
function nBS(t) {
  return t.kind === "model" && !t.sticky ? {
    kind: "model",
    sticky: !0
  } : t;
}
function iBS() {
  const t = Est(12),
    {
      state: e,
      setAutoMode: n,
      beginPickerSession: i,
      setMultiModelMode: r,
      cancelMaxModeConfirmation: s
    } = zS(),
    {
      isMounted: o
    } = nFe(),
    a = Uwe(!1),
    l = Uwe(!1);
  let c, u;
  t[0] !== i || t[1] !== o ? (c = () => {
    const p = a.current;
    a.current = o, !p && o && i();
  }, u = [o, i], t[0] = i, t[1] = o, t[2] = c, t[3] = u) : (c = t[2], u = t[3]), _Rp(c, u);
  let d, h;
  return t[4] !== s || t[5] !== o || t[6] !== n || t[7] !== r || t[8] !== e.multiModelMode || t[9] !== e.selections ? (d = () => {
    const p = l.current;
    if (l.current = o, p && !o) {
      s();
      const f = bRp(e.multiModelMode, e.selections);
      f.shouldDisableMultiModel && r(!1), f.shouldEnableAuto && n(!0);
    }
  }, h = [o, e.multiModelMode, e.selections, s, r, n], t[4] = s, t[5] = o, t[6] = n, t[7] = r, t[8] = e.multiModelMode, t[9] = e.selections, t[10] = d, t[11] = h) : (d = t[10], h = t[11]), myi(d, h), null;
}
function rBS(t) {
  const e = Est(28);
  let n, i, r, s, o, a, l, c, u, d;
  e[0] !== t ? ({
    children: n,
    hideAutoToggle: i,
    hideMaxToggle: r,
    hideSearchBar: o,
    hideMultiModelToggle: s,
    menuWidth: l,
    menuMaxHeight: a,
    onAddModels: c,
    showModelOptionsOnHover: d,
    ...u
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10]);
  const h = d ? "hover-options" : "legacy";
  let p;
  e[11] !== i || e[12] !== r || e[13] !== s || e[14] !== o || e[15] !== a || e[16] !== l || e[17] !== c || e[18] !== h ? (p = {
    hideAutoToggle: i,
    hideMaxToggle: r,
    hideSearchBar: o,
    hideMultiModelToggle: s,
    onAddModels: c,
    rowMode: h,
    menuWidth: l,
    menuMaxHeight: a
  }, e[11] = i, e[12] = r, e[13] = s, e[14] = o, e[15] = a, e[16] = l, e[17] = c, e[18] = h, e[19] = p) : p = e[19];
  let f, g;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (f = eJ(iBS, {}), g = eJ(cRp, {}), e[20] = f, e[21] = g) : (f = e[20], g = e[21]);
  let _;
  e[22] !== n ? (_ = n === void 0 ? eJ(OGr, {}) : n, e[22] = n, e[23] = _) : _ = e[23];
  let b;
  return e[24] !== u || e[25] !== p || e[26] !== _ ? (b = ENa(yRp, {
    ...u,
    closeMenuOnModelSelect: !1,
    contentConfiguration: p,
    children: [f, g, _]
  }), e[24] = u, e[25] = p, e[26] = _, e[27] = b) : b = e[27], b;
}
var wRp,
  iX,
  CRp = L({
    "ModelPicker.js"() {
      "use strict";

      E(), Fkn(), zAp(), $9S(), fRp(), Xz(), vRp(), z5e(), uwt(), ZZ(), n$(), wRp = () => {}, iX = Object.assign(Y9S(eBS), {
        getSelectionDisplayName: A0n,
        Content: OGr,
        SelectedModelParametersContent: U9S,
        SelectedModelParametersSubmenuContent: j9S,
        ControlsContent: L9S,
        Control: oRp,
        Footer: aRp,
        CompactContent: jAp
      });
    }
  }),
  TRp,
  ERp,
  IRp,
  xRp,
  ARp,
  sBS = L({
    "notification-tray-constants.js"() {
      "use strict";

      E(), TRp = !0, ERp = !1, IRp = 200, xRp = "bottom", ARp = "radio";
    }
  });
import { jsx as Vhe, jsxs as WWt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as oBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function aBS() {
  return {
    root: RRp.base,
    body: PRp.base,
    additionalContent: MRp.base
  };
}
function bCn(t) {
  const e = oBS(87);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b;
  e[0] !== t ? ({
    title: _,
    body: i,
    dismissAction: o,
    options: c,
    onOptionSelect: l,
    additionalContent: n,
    leadingAction: a,
    cancelAction: r,
    submitAction: d,
    visible: h,
    enableKeyboardNavigation: p,
    maxHeight: f,
    placement: g,
    className: s,
    style: u,
    ...b
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16]);
  const y = h === void 0 ? TRp : h,
    S = p === void 0 ? ERp : p,
    k = f === void 0 ? IRp : f,
    w = g === void 0 ? xRp : g;
  let T, I, A;
  if (e[17] !== s || e[18] !== u) {
    const Q = aBS();
    I = yr({
      rootClass: "ui-notification-tray",
      stylexStyles: Q.root,
      className: s,
      style: u
    }), T = yn(Q.body), A = yn(Q.additionalContent), e[17] = s, e[18] = u, e[19] = T, e[20] = I, e[21] = A;
  } else T = e[19], I = e[20], A = e[21];
  const P = A,
    M = c != null && c.length > 0,
    N = n != null,
    O = M || N,
    U = !!(a || r || d);
  if (!O) {
    let Q;
    e[22] !== _ ? (Q = _ != null && _ !== "" ? Vhe(gi.BannerTitle, {
      children: _
    }) : null, e[22] = _, e[23] = Q) : Q = e[23];
    let X;
    e[24] !== i || e[25] !== T ? (X = i ? Vhe(gi.BannerDescription, {
      children: Vhe("div", {
        className: T.className,
        style: T.style,
        children: i
      })
    }) : null, e[24] = i, e[25] = T, e[26] = X) : X = e[26];
    let ee;
    e[27] !== Q || e[28] !== X ? (ee = WWt(gi.BannerContent, {
      children: [Q, X]
    }), e[27] = Q, e[28] = X, e[29] = ee) : ee = e[29];
    let te;
    e[30] !== r || e[31] !== U || e[32] !== a || e[33] !== d ? (te = U ? WWt(gi.BannerActions, {
      children: [a, r ? Vhe(yw, {
        buttonVariant: "ghost",
        children: r
      }) : null, d ? Vhe(yw, {
        buttonRounded: !0,
        buttonTone: "monochrome",
        children: d
      }) : null]
    }) : null, e[30] = r, e[31] = U, e[32] = a, e[33] = d, e[34] = te) : te = e[34];
    let ie;
    e[35] !== o ? (ie = o ? Vhe(gi.BannerCloseButton, {
      ...o
    }) : null, e[35] = o, e[36] = ie) : ie = e[36];
    let re;
    e[37] !== ie || e[38] !== ee || e[39] !== te ? (re = WWt(gi.Banner, {
      children: [ee, te, ie]
    }), e[37] = ie, e[38] = ee, e[39] = te, e[40] = re) : re = e[40];
    let se;
    return e[41] !== S || e[42] !== k || e[43] !== w || e[44] !== I.className || e[45] !== I.style || e[46] !== re || e[47] !== b || e[48] !== y ? (se = Vhe(gi.Root, {
      ...b,
      className: I.className,
      enableKeyboardNavigation: S,
      maxHeight: k,
      placement: w,
      style: I.style,
      visible: y,
      children: re
    }), e[41] = S, e[42] = k, e[43] = w, e[44] = I.className, e[45] = I.style, e[46] = re, e[47] = b, e[48] = y, e[49] = se) : se = e[49], se;
  }
  let j;
  e[50] !== _ ? (j = _ != null && _ !== "" ? Vhe(gi.HeaderTitle, {
    children: _
  }) : null, e[50] = _, e[51] = j) : j = e[51];
  let $;
  e[52] !== i || e[53] !== T ? ($ = i ? Vhe(gi.HeaderDescription, {
    children: Vhe("div", {
      className: T.className,
      style: T.style,
      children: i
    })
  }) : null, e[52] = i, e[53] = T, e[54] = $) : $ = e[54];
  let H;
  e[55] !== j || e[56] !== $ ? (H = WWt(gi.HeaderContent, {
    children: [j, $]
  }), e[55] = j, e[56] = $, e[57] = H) : H = e[57];
  let W;
  e[58] !== o ? (W = o ? Vhe(gi.HeaderTrailing, {
    children: Vhe(gi.HeaderCloseButton, {
      ...o
    })
  }) : null, e[58] = o, e[59] = W) : W = e[59];
  let z;
  e[60] !== H || e[61] !== W ? (z = WWt(gi.Header, {
    children: [H, W]
  }), e[60] = H, e[61] = W, e[62] = z) : z = e[62];
  let K;
  e[63] !== n || e[64] !== P || e[65] !== N || e[66] !== O || e[67] !== M || e[68] !== l || e[69] !== c ? (K = O ? WWt(gi.Body, {
    children: [M ? c.map((Q, X) => Vhe(gi.Option, {
      description: Q.description,
      id: Q.id,
      index: X,
      label: Q.label,
      labelStyle: Q.labelStyle,
      onSelect: l,
      selected: Q.selected,
      variant: Q.variant ?? ARp
    }, Q.id)) : null, N ? Vhe("div", {
      className: P.className,
      style: P.style,
      children: n
    }) : null]
  }) : null, e[63] = n, e[64] = P, e[65] = N, e[66] = O, e[67] = M, e[68] = l, e[69] = c, e[70] = K) : K = e[70];
  let G;
  e[71] !== r || e[72] !== U || e[73] !== a || e[74] !== d ? (G = U ? Vhe(gi.Footer, {
    primaryAction: d,
    secondaryAction: r,
    tertiaryAction: a
  }) : null, e[71] = r, e[72] = U, e[73] = a, e[74] = d, e[75] = G) : G = e[75];
  let Y;
  return e[76] !== S || e[77] !== k || e[78] !== w || e[79] !== I.className || e[80] !== I.style || e[81] !== z || e[82] !== K || e[83] !== G || e[84] !== b || e[85] !== y ? (Y = WWt(gi.Root, {
    ...b,
    className: I.className,
    enableKeyboardNavigation: S,
    maxHeight: k,
    placement: w,
    style: I.style,
    visible: y,
    children: [z, K, G]
  }), e[76] = S, e[77] = k, e[78] = w, e[79] = I.className, e[80] = I.style, e[81] = z, e[82] = K, e[83] = G, e[84] = b, e[85] = y, e[86] = Y) : Y = e[86], Y;
}
var RRp,
  PRp,
  MRp,
  lBS = L({
    "notification-tray.js"() {
      "use strict";

      E(), Za(), yWt(), sBS(), Zu(), uR(), RRp = {
        base: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        }
      }, PRp = {
        base: {
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        }
      }, MRp = {
        base: {
          k1xSpc: "ui-78zum5",
          kwnvtZ: "ui-1a02dak",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1oot3zn",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        }
      };
    }
  });
import { jsx as DRp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function NRp(t) {
  const e = cBS(9);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 18 : i,
    o = r === void 0 ? "Plugin" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = DRp("path", {
    d: "M12.6488 5.52594L5.07534 1.28069L6.5932 0.426892C7.09125 0.142294 7.58929 -5.1707e-06 8.08734 -5.1707e-06C8.57748 -5.1707e-06 9.08343 0.142294 9.57358 0.426892L15.1153 3.54166C15.3051 3.64443 15.4553 3.7472 15.5897 3.87369L12.6488 5.52594ZM8.08734 8.07942L0.585016 3.87369C0.711505 3.7472 0.869615 3.64443 1.05144 3.54166L3.90533 1.93684L11.4472 6.19791L8.08734 8.07942ZM8.66444 17.2814V9.10714L16.1193 4.8935C16.151 5.05161 16.1668 5.21763 16.1668 5.42317V11.7318C16.1668 12.8623 15.7715 13.3129 15.0126 13.7477L8.8858 17.1866C8.81465 17.2261 8.73559 17.2656 8.66444 17.2814ZM7.51024 17.2814C7.43118 17.2656 7.36003 17.2261 7.28098 17.1866L1.16212 13.7477C0.395284 13.3129 9.03755e-06 12.8623 9.03755e-06 11.7318V5.42317C9.03755e-06 5.21763 0.01582 5.05161 0.0553476 4.8935L7.51024 9.10714V17.2814Z"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== s || e[7] !== o ? (l = DRp("svg", {
    width: s,
    height: s,
    viewBox: "-0.9166 -0.3593 18 18",
    preserveAspectRatio: "xMidYMid meet",
    xmlns: "http://www.w3.org/2000/svg",
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var LRp = L({
  "PluginDefaultIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as GWt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ORp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as FRp, useState as uBS } from "./react-runtime/react/esm-index-production.js";
function BRp(t, ...e) {
  const n = yn(...e);
  return {
    className: pi(t, n.className),
    style: n.style
  };
}
function xNa(t) {
  return f91([t]);
}
function URp(t) {
  return b4h([t]);
}
function ANa(t, e) {
  if (xNa(t) !== void 0 || t.mcpServers.length !== 1) return t;
  const n = e(t.mcpServers[0].name);
  return n ? {
    ...t,
    logoUrl: n
  } : t;
}
function dBS(t) {
  const e = ORp(28),
    {
      logoUrls: n,
      displayName: i,
      size: r,
      onReady: s,
      extraIconStyle: o,
      shape: a
    } = t,
    l = a === void 0 ? "rounded" : a,
    c = FRp(!1),
    [u, d] = uBS(0),
    h = n[u];
  let p;
  e[0] !== h || e[1] !== n ? (p = () => {
    d(I => n[I] === h ? I + 1 : I);
  }, e[0] = h, e[1] = n, e[2] = p) : p = e[2];
  const f = p;
  let g;
  e[3] !== s ? (g = () => {
    c.current || (c.current = !0, s?.());
  }, e[3] = s, e[4] = g) : g = e[4];
  const _ = g;
  if (h === void 0) {
    let I;
    return e[5] !== o || e[6] !== _ || e[7] !== l || e[8] !== r ? (I = GWt(jRp, {
      size: r,
      onReady: _,
      extraIconStyle: o,
      shape: l
    }), e[5] = o, e[6] = _, e[7] = l, e[8] = r, e[9] = I) : I = e[9], I;
  }
  const b = l === "squircle" ? yCn.iconSquircle : yCn.iconRounded;
  let y;
  e[10] !== o || e[11] !== b ? (y = BRp("ui-plugin-item__icon", yCn.pluginItemIcon, b, o), e[10] = o, e[11] = b, e[12] = y) : y = e[12];
  let S;
  e[13] !== r ? (S = {
    width: r,
    height: r
  }, e[13] = r, e[14] = S) : S = e[14];
  let k;
  e[15] !== h || e[16] !== _ || e[17] !== f ? (k = I => {
    if (i_i({
      src: h,
      naturalWidth: I.currentTarget.naturalWidth,
      naturalHeight: I.currentTarget.naturalHeight
    })) {
      f();
      return;
    }
    _();
  }, e[15] = h, e[16] = _, e[17] = f, e[18] = k) : k = e[18];
  let w;
  e[19] !== i || e[20] !== h || e[21] !== k || e[22] !== f ? (w = GWt("img", {
    src: h,
    alt: i,
    className: "ui-h8yej3 ui-5yr21d",
    onLoad: k,
    onError: f
  }), e[19] = i, e[20] = h, e[21] = k, e[22] = f, e[23] = w) : w = e[23];
  let T;
  return e[24] !== y || e[25] !== S || e[26] !== w ? (T = GWt("div", {
    ...y,
    style: S,
    children: w
  }), e[24] = y, e[25] = S, e[26] = w, e[27] = T) : T = e[27], T;
}
function jRp(t) {
  const e = ORp(16),
    {
      size: n,
      onReady: i,
      extraIconStyle: r,
      shape: s
    } = t,
    o = s === void 0 ? "rounded" : s,
    a = jo(i),
    l = FRp(!1);
  let c;
  e[0] !== a ? (c = b => {
    b === null || l.current || (l.current = !0, a.current?.());
  }, e[0] = a, e[1] = c) : c = e[1];
  const u = c,
    d = o === "squircle" && yCn.iconSquircle;
  let h;
  e[2] !== r || e[3] !== d ? (h = BRp("ui-plugin-item__icon ui-plugin-item__icon-fallback", yCn.pluginItemIconFallback, d, r), e[2] = r, e[3] = d, e[4] = h) : h = e[4];
  let p;
  e[5] !== n ? (p = {
    width: n,
    height: n
  }, e[5] = n, e[6] = p) : p = e[6];
  let f;
  e[7] !== n ? (f = Math.round(n * .6), e[7] = n, e[8] = f) : f = e[8];
  let g;
  e[9] !== f ? (g = GWt(NRp, {
    size: f,
    className: "ui-117rol3"
  }), e[9] = f, e[10] = g) : g = e[10];
  let _;
  return e[11] !== u || e[12] !== h || e[13] !== p || e[14] !== g ? (_ = GWt("div", {
    ref: u,
    ...h,
    style: p,
    children: g
  }), e[11] = u, e[12] = h, e[13] = p, e[14] = g, e[15] = _) : _ = e[15], _;
}
function Z8(t, e = 32, n, i, r) {
  const s = URp(t);
  return s.length > 0 ? GWt(dBS, {
    logoUrls: s,
    displayName: t.displayName,
    size: e,
    onReady: n,
    extraIconStyle: i,
    shape: r
  }, s.join("\0")) : GWt(jRp, {
    size: e,
    onReady: n,
    extraIconStyle: i,
    shape: r
  });
}
function hBS(t) {
  const e = t.toLowerCase();
  return e.includes("gitea") || e.includes("codeberg") || e.includes("bitbucket") && !D5r(t) || e.includes("azure") && e.includes("dev") && !Kga(t);
}
function pBS(t) {
  const e = t.pathname.split("/");
  return e[0] === "" && e.shift(), e[e.length - 1] === "" && e.pop(), e;
}
function $Rp(t) {
  return D5r(t.hostname) && T91(pBS(t)) !== void 0;
}
function HRp(t) {
  const e = t.trim();
  if (!e) return !1;
  try {
    const n = new URL(e);
    if (/^(github\.com|gitlab\.com)$/.test(n.hostname)) return !0;
    if (!["http:", "https:", "ssh:"].includes(n.protocol)) return !1;
    const i = n.pathname.split("/").filter(Boolean);
    return D5r(n.hostname) ? $Rp(n) : Kga(n.hostname) ? E91(i) !== void 0 : B4h(n.hostname) ? C91(i) !== void 0 : i.length >= 2 && n.pathname.endsWith(".git") && !hBS(n.hostname);
  } catch {
    if (jga(e)) {
      let n;
      try {
        n = new URL($ga(e));
      } catch {
        return !1;
      }
      if (n.hostname.toLowerCase().includes("bitbucket")) return $Rp(n);
    }
    return e.startsWith("git@") || e.endsWith(".git");
  }
}
function qWt(t) {
  return {
    displayName: t.displayName || t.name,
    logoUrl: t.logoUrl ?? void 0,
    publisher: t.publisher ? {
      logoUrl: t.publisher.logoUrl ?? void 0
    } : void 0
  };
}
function mBS(t) {
  return [...(t.capabilities ?? [])].sort();
}
function RNa(t) {
  return t.teamId === void 0 ? !1 : t.isDefault === !0 || t.name === PNa;
}
function WRp(t) {
  return H4h(t.gitUrl) || H4h(t.repositoryUrl);
}
function fyi(t) {
  const e = t.trim();
  if (e.length === 0) return !1;
  try {
    const i = new URL(e).protocol.toLowerCase();
    return i === "http:" || i === "https:";
  } catch {
    return !1;
  }
}
var yCn,
  gyi,
  PNa,
  Ist = L({
    "Plugins.utils.js"() {
      "use strict";

      E(), Za(), Goe(), rv(), hUr(), g91(), LRp(), $4h(), S4h(), L91(), yCn = {
        pluginItemIcon: {
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1tsk5d4",
          kZKoxP: "ui-tsj531",
          kVQacm: "ui-b3r6kr",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          $$css: !0
        },
        pluginItemIconFallback: {
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-1aeic0j",
          k26BEO: "ui-141kqco",
          kL6WhQ: "ui-17fyfba",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-ur7f20",
          kMwMTN: "ui-1mh7f6w",
          $$css: !0
        },
        iconSquircle: {
          kaIpWk: "ui-120w5o1",
          $$css: !0
        },
        iconRounded: {
          kaIpWk: "ui-1kogg8i",
          $$css: !0
        }
      }, gyi = {
        canvas: {
          label: "Canvas",
          description: "Produces canvases"
        }
      }, PNa = "__DEFAULT__";
    }
  });
import { jsxs as xst, jsx as U_e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as gBS, useEffect as GRp } from "./react-runtime/react/esm-index-production.js";
function vBS(t) {
  if (t.kind === "project") return "Add to Project";
  switch (t.scope) {
    case "user":
      return "Add for Myself";
    case "team":
      return "Add to Team";
    case "project":
      return "Add to Project";
  }
}
function _BS({
  scopeOptions: t,
  localProjects: e,
  userEmail: n,
  workspaceName: i,
  teamName: r
}) {
  const s = e != null && e.length > 0,
    o = [];
  for (const a of t) {
    if (a === "project" && s) {
      for (const c of e) o.push({
        kind: "project",
        project: c
      });
      continue;
    }
    const l = a === "user" ? n : a === "project" ? i : a === "team" ? r : void 0;
    o.push({
      kind: "scope",
      scope: a,
      subtitle: l
    });
  }
  return o;
}