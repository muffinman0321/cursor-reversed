function hCv(e) {
  const t = $St(32),
    {
      children: n,
      isOpen: i,
      modelSelectionOpen: r,
      onOpenChange: s,
      onClose: o,
      selectionFocusTarget: a,
      triggerOptions: c,
      placement: l,
      offset: u
    } = e,
    [h, p] = w6s(!1),
    g = a === "host",
    f = D1e(null),
    v = D1e(null);
  let b;
  t[0] !== s ? (b = () => s(!1), t[0] = s, t[1] = b) : b = t[1];
  let y;
  t[2] !== i || t[3] !== u || t[4] !== l || t[5] !== b ? (y = {
    isOpen: i,
    placement: l,
    offset: u,
    modelFlyoutFocusRef: v,
    close: b
  }, t[2] = i, t[3] = u, t[4] = l, t[5] = b, t[6] = y) : y = t[6];
  const w = y;
  let E;
  t[7] !== g || t[8] !== r || t[9] !== o ? (E = j => {
    p(j), j && r && requestAnimationFrame(() => v.current?.focus({
      preventScroll: !0
    }));
    const q = f.current;
    f.current = null, !(j || !g || q?.reason === "focus-out" || q?.reason === "escape-key") && queueMicrotask(() => {
      const z = nxn(q?.ownerDocument ?? null);
      z !== null && z.closest('[role="menu"]') === null || o?.();
    });
  }, t[7] = g, t[8] = r, t[9] = o, t[10] = E) : E = t[10];
  const x = E;
  let A;
  t[11] !== s ? (A = (j, q) => {
    f.current = j ? null : {
      reason: q.reason,
      ownerDocument: SYl(q.event)
    }, s(j);
  }, t[11] = s, t[12] = A) : A = t[12];
  const M = !g,
    D = i || h,
    L = g ? void 0 : o;
  let O;
  t[13] !== i || t[14] !== D || t[15] !== L ? (O = ite(W_u, {
    isOpen: i,
    isMounted: D,
    notifyCloseOnTeardown: !1,
    onClose: L
  }), t[13] = i, t[14] = D, t[15] = L, t[16] = O) : O = t[16];
  let F;
  t[17] !== c ? (F = ite(Pi.Trigger, {
    children: ite(dCv, {
      options: c
    })
  }), t[17] = c, t[18] = F) : F = t[18];
  let H;
  t[19] !== n ? (H = n ?? ite(a_u, {}), t[19] = n, t[20] = H) : H = t[20];
  let B;
  t[21] !== w || t[22] !== H ? (B = ite(_6s.Provider, {
    value: w,
    children: H
  }), t[21] = w, t[22] = H, t[23] = B) : B = t[23];
  let G;
  return t[24] !== x || t[25] !== i || t[26] !== B || t[27] !== A || t[28] !== M || t[29] !== O || t[30] !== F ? (G = H_u(Pi, {
    open: i,
    onOpenChange: A,
    onOpenChangeComplete: x,
    returnFocusOnSelect: M,
    children: [O, F, B]
  }), t[24] = x, t[25] = i, t[26] = B, t[27] = A, t[28] = M, t[29] = O, t[30] = F, t[31] = G) : G = t[31], G;
}
function pCv(e, t) {
  const n = $St(133),
    {
      children: i,
      placement: r,
      offset: s,
      menuWidth: o,
      menuMaxHeight: a,
      models: c,
      initialSelections: l,
      initialAutoMode: u,
      initialMaxMode: h,
      initialMultiModelMode: p,
      onSelectionChange: g,
      onAutoModeChange: f,
      onMaxModeChange: v,
      onMultiModelModeChange: b,
      interceptBeforeSetMultiModel: y,
      onParameterPreferencesChange: w,
      savedModelParameters: E,
      seenNewParameterValueKeys: x,
      onMarkNewParameterValueSeen: A,
      selectedDismissibleModelBadgeKeys: M,
      onMarkDismissibleModelBadgeSelected: D,
      showNewModelsDot: L,
      onMarkNewModelBadgesSeen: O,
      additionalVisibleModelIds: F,
      trigger: H,
      open: B,
      onOpenChange: G,
      onClose: j,
      maxModelCount: q,
      maxSelectedModelCount: z,
      onAddModels: Y,
      tooltipTitle: Z,
      tooltipShortcut: X,
      tooltipShortcutRows: K,
      tooltipPlacement: Q,
      defaultVisibleModelIds: te,
      promotedSectionLayout: ee,
      onClearParameterPreferences: ne,
      useBaseModelDisplayNameInTrigger: oe,
      showChevronInTrigger: ce,
      splitVariantDetailInTrigger: le,
      triggerSize: ue,
      triggerAppearance: de,
      triggerStyle: pe,
      triggerTextStyle: fe,
      disableNamedModelSelection: me,
      namedModelSelectionDisabledTooltipMarkdown: Ce,
      disableModelParameterEditing: ye,
      maxModeActionMode: ke,
      showModelOptionsOnHover: Re,
      displayConfiguration: Ne,
      labels: Ke,
      hideAutoToggle: qe,
      hideMaxToggle: je,
      hideSearchBar: it,
      maxModeToggleDisabled: Ge,
      maxModeToggleDisabledTooltip: Xe,
      hideMultiModelToggle: Be,
      onInteraction: dt,
      multiModelToggleDisabled: et,
      multiModelToggleDisabledTooltip: Qe,
      selectionFocusTarget: lt,
      menuPresentation: xe
    } = e,
    rt = r === void 0 ? "bottom-start" : r,
    Ue = s === void 0 ? 4 : s;
  let mt;
  n[0] !== c ? (mt = c === void 0 ? [] : c, n[0] = c, n[1] = mt) : mt = n[1];
  const at = mt;
  let Je;
  n[2] !== l ? (Je = l === void 0 ? [] : l, n[2] = l, n[3] = Je) : Je = n[3];
  const ht = Je,
    Ot = h === void 0 ? !1 : h,
    Tt = lt === void 0 ? "trigger" : lt,
    Wt = xe === void 0 ? "default" : xe,
    [Ht, Pt] = w6s(!1);
  let Kt;
  n[4] === Symbol.for("react.memo_cache_sentinel") ? (Kt = {
    kind: "closed"
  }, n[4] = Kt) : Kt = n[4];
  const [gt, st] = w6s(Kt),
    tt = B !== void 0,
    St = tt ? G ?? j_u : Pt,
    kt = D1e(!1);
  let bt;
  n[5] !== Ne || n[6] !== at ? (bt = U_u(Ne, at), n[5] = Ne, n[6] = at, n[7] = bt) : bt = n[7];
  const Bt = bt,
    Xt = tt ? B : Ht,
    tn = Xt === !0 && Bt === void 0,
    ln = tn && gt.kind === "model",
    an = gt.kind === "model" && gt.sticky,
    pn = tn && gt.kind === "parameter" ? gt.parameterId : void 0,
    In = gt.kind === "parameter" && gt.sticky;
  let Nn;
  n[8] !== Bt || n[9] !== St ? (Nn = ta => {
    !ta && kt.current || ta && Bt !== void 0 || St(ta);
  }, n[8] = Bt, n[9] = St, n[10] = Nn) : Nn = n[10];
  const Ln = Nn;
  let Ni, Hi;
  n[11] !== Bt || n[12] !== St || n[13] !== Xt ? (Ni = () => {
    Bt !== void 0 && Xt === !0 && St(!1);
  }, Hi = [Bt, St, Xt], n[11] = Bt, n[12] = St, n[13] = Xt, n[14] = Ni, n[15] = Hi) : (Ni = n[14], Hi = n[15]), r6i(Ni, Hi);
  let Qn, Bn;
  n[16] !== tn || n[17] !== gt.kind ? (Qn = () => {
    !tn && gt.kind !== "closed" && st({
      kind: "closed"
    });
  }, Bn = [tn, gt.kind], n[16] = tn, n[17] = gt.kind, n[18] = Qn, n[19] = Bn) : (Qn = n[18], Bn = n[19]), r6i(Qn, Bn);
  let Ti, cr;
  n[20] !== Ln ? (Ti = () => ({
    open: ta => {
      st((ta === void 0 ? "parameters" : ta) === "model-selection" ? {
        kind: "model",
        sticky: !0
      } : {
        kind: "closed"
      }), Ln(!0);
    }
  }), cr = [Ln], n[20] = Ln, n[21] = Ti, n[22] = cr) : (Ti = n[21], cr = n[22]), sCv(t, Ti, cr);
  let _r;
  n[23] !== Ln ? (_r = ta => {
    st({
      kind: "closed"
    }), Ln(ta);
  }, n[23] = Ln, n[24] = _r) : _r = n[24];
  const Qr = _r;
  let Dr;
  n[25] === Symbol.for("react.memo_cache_sentinel") ? (Dr = ta => {
    st(Ss => ta ? Ss.kind === "model" ? Ss : {
      kind: "model",
      sticky: !1
    } : Ss.kind === "model" ? {
      kind: "closed"
    } : Ss);
  }, n[25] = Dr) : Dr = n[25];
  const si = Dr;
  let Pr;
  n[26] === Symbol.for("react.memo_cache_sentinel") ? (Pr = () => {
    st(gCv);
  }, n[26] = Pr) : Pr = n[26];
  const Tr = Pr;
  let wr;
  n[27] === Symbol.for("react.memo_cache_sentinel") ? (wr = () => {
    st(mCv);
  }, n[27] = wr) : wr = n[27];
  const gs = wr;
  let Er;
  n[28] === Symbol.for("react.memo_cache_sentinel") ? (Er = (ta, Ss) => {
    st(la => Ss ? la.kind === "parameter" && la.parameterId === ta ? la : {
      kind: "parameter",
      parameterId: ta,
      sticky: !1
    } : la.kind === "parameter" && la.parameterId === ta ? {
      kind: "closed"
    } : la);
  }, n[28] = Er) : Er = n[28];
  const so = Er;
  let ss;
  n[29] === Symbol.for("react.memo_cache_sentinel") ? (ss = ta => {
    st(Ss => Ss.kind === "parameter" && Ss.parameterId === ta && !Ss.sticky ? {
      ...Ss,
      sticky: !0
    } : Ss);
  }, n[29] = ss) : ss = n[29];
  const ra = ss,
    Vo = Bt ?? Z;
  let li;
  n[30] !== i || n[31] !== Vo || n[32] !== Qr || n[33] !== tn || n[34] !== Wt || n[35] !== ln || n[36] !== Ue || n[37] !== j || n[38] !== Bt || n[39] !== rt || n[40] !== Tt || n[41] !== ce || n[42] !== le || n[43] !== Q || n[44] !== X || n[45] !== K || n[46] !== H || n[47] !== de || n[48] !== ue || n[49] !== pe || n[50] !== fe || n[51] !== oe ? (li = Wt === "selected-model-parameters-submenu" ? ite(hCv, {
    isOpen: tn,
    modelSelectionOpen: ln,
    onOpenChange: Qr,
    onClose: j,
    selectionFocusTarget: Tt,
    placement: rt,
    offset: Ue,
    triggerOptions: {
      trigger: H,
      tooltipPlacement: Q,
      tooltipShortcut: Bt !== void 0 ? void 0 : X,
      tooltipShortcutRows: Bt !== void 0 ? void 0 : K,
      tooltipTitle: Vo,
      useBaseModelDisplayNameInTrigger: oe,
      showChevronInTrigger: ce,
      splitVariantDetailInTrigger: le,
      triggerAppearance: de,
      triggerSize: ue,
      triggerStyle: pe,
      triggerTextStyle: fe
    },
    children: i
  }) : void 0, n[30] = i, n[31] = Vo, n[32] = Qr, n[33] = tn, n[34] = Wt, n[35] = ln, n[36] = Ue, n[37] = j, n[38] = Bt, n[39] = rt, n[40] = Tt, n[41] = ce, n[42] = le, n[43] = Q, n[44] = X, n[45] = K, n[46] = H, n[47] = de, n[48] = ue, n[49] = pe, n[50] = fe, n[51] = oe, n[52] = li) : li = n[52];
  const gr = Re ? "hover-options" : "legacy";
  let es;
  n[53] !== qe || n[54] !== je || n[55] !== Be || n[56] !== it || n[57] !== an || n[58] !== In || n[59] !== a || n[60] !== o || n[61] !== ln || n[62] !== Y || n[63] !== pn || n[64] !== gr ? (es = {
    hideAutoToggle: qe,
    hideMaxToggle: je,
    hideSearchBar: it,
    hideMultiModelToggle: Be,
    onAddModels: Y,
    rowMode: gr,
    menuWidth: o,
    menuMaxHeight: a,
    modelSelectionOpen: ln,
    keepModelSelectionOpenOnHoverOut: an,
    onModelSelectionOpenChange: si,
    openParameterFlyoutId: pn,
    keepParameterFlyoutOpenOnHoverOut: In,
    onParameterFlyoutOpenChange: so,
    onParameterFlyoutPointerEnter: ra,
    onModelParametersPointerEnter: gs,
    onModelSelectionPointerEnter: Tr
  }, n[53] = qe, n[54] = je, n[55] = Be, n[56] = it, n[57] = an, n[58] = In, n[59] = a, n[60] = o, n[61] = ln, n[62] = Y, n[63] = pn, n[64] = gr, n[65] = es) : es = n[65];
  const Ra = Tt === "trigger";
  let _c;
  n[66] !== tn || n[67] !== j ? (_c = ite(lCv, {
    isOpen: tn,
    notifyCloseOnTeardown: !1,
    onClose: j
  }), n[66] = tn, n[67] = j, n[68] = _c) : _c = n[68];
  const ji = Bt !== void 0 ? void 0 : X,
    hr = Bt !== void 0 ? void 0 : K;
  let Gi;
  n[69] !== Vo || n[70] !== ce || n[71] !== le || n[72] !== ji || n[73] !== hr || n[74] !== Q || n[75] !== H || n[76] !== de || n[77] !== ue || n[78] !== pe || n[79] !== fe || n[80] !== oe ? (Gi = ite(uCv, {
    trigger: H,
    tooltipPlacement: Q,
    tooltipShortcut: ji,
    tooltipShortcutRows: hr,
    tooltipTitle: Vo,
    useBaseModelDisplayNameInTrigger: oe,
    showChevronInTrigger: ce,
    splitVariantDetailInTrigger: le,
    triggerAppearance: de,
    triggerSize: ue,
    triggerStyle: pe,
    triggerTextStyle: fe
  }), n[69] = Vo, n[70] = ce, n[71] = le, n[72] = ji, n[73] = hr, n[74] = Q, n[75] = H, n[76] = de, n[77] = ue, n[78] = pe, n[79] = fe, n[80] = oe, n[81] = Gi) : Gi = n[81];
  let bs;
  n[82] !== i ? (bs = i === void 0 ? ite(y6s, {}) : i, n[82] = i, n[83] = bs) : bs = n[83];
  let qo;
  n[84] !== Qr || n[85] !== tn || n[86] !== ln || n[87] !== Ue || n[88] !== rt || n[89] !== Ra || n[90] !== _c || n[91] !== Gi || n[92] !== bs ? (qo = H_u(vl, {
    open: tn,
    onOpenChange: Qr,
    placement: rt,
    offset: Ue,
    returnFocusOnSelect: Ra,
    instantTransitions: ln,
    children: [_c, Gi, bs]
  }), n[84] = Qr, n[85] = tn, n[86] = ln, n[87] = Ue, n[88] = rt, n[89] = Ra, n[90] = _c, n[91] = Gi, n[92] = bs, n[93] = qo) : qo = n[93];
  let Fa;
  return n[94] !== F || n[95] !== te || n[96] !== ye || n[97] !== me || n[98] !== Ne || n[99] !== u || n[100] !== Ot || n[101] !== p || n[102] !== ht || n[103] !== y || n[104] !== Ke || n[105] !== ke || n[106] !== Ge || n[107] !== Xe || n[108] !== q || n[109] !== z || n[110] !== at || n[111] !== et || n[112] !== Qe || n[113] !== Ce || n[114] !== f || n[115] !== ne || n[116] !== dt || n[117] !== D || n[118] !== O || n[119] !== A || n[120] !== v || n[121] !== b || n[122] !== w || n[123] !== g || n[124] !== ee || n[125] !== E || n[126] !== x || n[127] !== M || n[128] !== L || n[129] !== li || n[130] !== es || n[131] !== qo ? (Fa = ite(cCv, {
    models: at,
    initialSelections: ht,
    initialAutoMode: u,
    initialMaxMode: Ot,
    initialMultiModelMode: p,
    maxModelCount: q,
    maxSelectedModelCount: z,
    onSelectionChange: g,
    onAutoModeChange: f,
    onMaxModeChange: v,
    onMultiModelModeChange: b,
    interceptBeforeSetMultiModel: y,
    onParameterPreferencesChange: w,
    savedModelParameters: E,
    seenNewParameterValueKeys: x,
    onMarkNewParameterValueSeen: A,
    selectedDismissibleModelBadgeKeys: M,
    onMarkDismissibleModelBadgeSelected: D,
    showNewModelsDot: L,
    onMarkNewModelBadgesSeen: O,
    additionalVisibleModelIds: F,
    defaultVisibleModelIds: te,
    promotedSectionLayout: ee,
    onClearParameterPreferences: ne,
    disableNamedModelSelection: me,
    namedModelSelectionDisabledTooltipMarkdown: Ce,
    disableModelParameterEditing: ye,
    maxModeActionMode: ke,
    preventCloseRef: kt,
    displayConfiguration: Ne,
    labels: Ke,
    onInteraction: dt,
    maxModeToggleDisabled: Ge,
    maxModeToggleDisabledTooltip: Xe,
    multiModelToggleDisabled: et,
    multiModelToggleDisabledTooltip: Qe,
    compactRoot: li,
    contentConfiguration: es,
    children: qo
  }), n[94] = F, n[95] = te, n[96] = ye, n[97] = me, n[98] = Ne, n[99] = u, n[100] = Ot, n[101] = p, n[102] = ht, n[103] = y, n[104] = Ke, n[105] = ke, n[106] = Ge, n[107] = Xe, n[108] = q, n[109] = z, n[110] = at, n[111] = et, n[112] = Qe, n[113] = Ce, n[114] = f, n[115] = ne, n[116] = dt, n[117] = D, n[118] = O, n[119] = A, n[120] = v, n[121] = b, n[122] = w, n[123] = g, n[124] = ee, n[125] = E, n[126] = x, n[127] = M, n[128] = L, n[129] = li, n[130] = es, n[131] = qo, n[132] = Fa) : Fa = n[132], Fa;
}
function mCv(e) {
  return e.kind === "model" && !e.sticky ? {
    kind: "closed"
  } : e;
}
function gCv(e) {
  return e.kind === "model" && !e.sticky ? {
    kind: "model",
    sticky: !0
  } : e;
}
var j_u,
  zde,
  V_u = W({
    "ModelPicker.js"() {
      "use strict";

      I(), I8t(), p_u(), Xwv(), B_u(), d8(), $_u(), w1e(), AJe(), IG(), $$(), j_u = () => {}, zde = Object.assign(oCv(pCv), {
        getSelectionDisplayName: HOs,
        Content: y6s,
        SelectedModelParametersContent: zwv,
        SelectedModelParametersSubmenuContent: Kwv,
        ControlsContent: Gwv,
        Control: I_u,
        Footer: x_u,
        CompactContent: a_u
      });
    }
  });
import { jsx as q_u } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fCv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vCv(e) {
  const t = fCv(9);
  let n, i, r;
  t[0] !== e ? ({
    size: i,
    title: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? 18 : i,
    o = r === void 0 ? "Plugin" : r;
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = q_u("path", {
    d: "M12.6488 5.52594L5.07534 1.28069L6.5932 0.426892C7.09125 0.142294 7.58929 -5.1707e-06 8.08734 -5.1707e-06C8.57748 -5.1707e-06 9.08343 0.142294 9.57358 0.426892L15.1153 3.54166C15.3051 3.64443 15.4553 3.7472 15.5897 3.87369L12.6488 5.52594ZM8.08734 8.07942L0.585016 3.87369C0.711505 3.7472 0.869615 3.64443 1.05144 3.54166L3.90533 1.93684L11.4472 6.19791L8.08734 8.07942ZM8.66444 17.2814V9.10714L16.1193 4.8935C16.151 5.05161 16.1668 5.21763 16.1668 5.42317V11.7318C16.1668 12.8623 15.7715 13.3129 15.0126 13.7477L8.8858 17.1866C8.81465 17.2261 8.73559 17.2656 8.66444 17.2814ZM7.51024 17.2814C7.43118 17.2656 7.36003 17.2261 7.28098 17.1866L1.16212 13.7477C0.395284 13.3129 9.03755e-06 12.8623 9.03755e-06 11.7318V5.42317C9.03755e-06 5.21763 0.01582 5.05161 0.0553476 4.8935L7.51024 9.10714V17.2814Z"
  }), t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== s || t[7] !== o ? (c = q_u("svg", {
    width: s,
    height: s,
    viewBox: "-0.9166 -0.3593 18 18",
    preserveAspectRatio: "xMidYMid meet",
    xmlns: "http://www.w3.org/2000/svg",
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = c) : c = t[8], c;
}
var _Cv = W({
  "PluginDefaultIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as HSt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as z_u } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as K_u, useState as bCv } from "./react-runtime/react/esm-index-production.js";
function Y_u(e, ...t) {
  const n = Pn(...t);
  return {
    className: ri(e, n.className),
    style: n.style
  };
}
function X_u(e) {
  return v1f([e]);
}
function yCv(e) {
  return YOl([e]);
}
function Z_u(e, t) {
  if (X_u(e) !== void 0 || e.mcpServers.length !== 1) return e;
  const n = t(e.mcpServers[0].name);
  return n ? {
    ...e,
    logoUrl: n
  } : e;
}
function SCv(e) {
  const t = z_u(28),
    {
      logoUrls: n,
      displayName: i,
      size: r,
      onReady: s,
      extraIconStyle: o,
      shape: a
    } = e,
    c = a === void 0 ? "rounded" : a,
    l = K_u(!1),
    [u, h] = bCv(0),
    p = n[u];
  let g;
  t[0] !== p || t[1] !== n ? (g = () => {
    h(D => n[D] === p ? D + 1 : D);
  }, t[0] = p, t[1] = n, t[2] = g) : g = t[2];
  const f = g;
  let v;
  t[3] !== s ? (v = () => {
    l.current || (l.current = !0, s?.());
  }, t[3] = s, t[4] = v) : v = t[4];
  const b = v;
  if (p === void 0) {
    let D;
    return t[5] !== o || t[6] !== b || t[7] !== c || t[8] !== r ? (D = HSt(Q_u, {
      size: r,
      onReady: b,
      extraIconStyle: o,
      shape: c
    }), t[5] = o, t[6] = b, t[7] = c, t[8] = r, t[9] = D) : D = t[9], D;
  }
  const y = c === "squircle" ? g$t.iconSquircle : g$t.iconRounded;
  let w;
  t[10] !== o || t[11] !== y ? (w = Y_u("ui-plugin-item__icon", g$t.pluginItemIcon, y, o), t[10] = o, t[11] = y, t[12] = w) : w = t[12];
  let E;
  t[13] !== r ? (E = {
    width: r,
    height: r
  }, t[13] = r, t[14] = E) : E = t[14];
  let x;
  t[15] !== p || t[16] !== b || t[17] !== f ? (x = D => {
    if ($3i({
      src: p,
      naturalWidth: D.currentTarget.naturalWidth,
      naturalHeight: D.currentTarget.naturalHeight
    })) {
      f();
      return;
    }
    b();
  }, t[15] = p, t[16] = b, t[17] = f, t[18] = x) : x = t[18];
  let A;
  t[19] !== i || t[20] !== p || t[21] !== x || t[22] !== f ? (A = HSt("img", {
    src: p,
    alt: i,
    className: "ui-h8yej3 ui-5yr21d",
    onLoad: x,
    onError: f
  }), t[19] = i, t[20] = p, t[21] = x, t[22] = f, t[23] = A) : A = t[23];
  let M;
  return t[24] !== w || t[25] !== E || t[26] !== A ? (M = HSt("div", {
    ...w,
    style: E,
    children: A
  }), t[24] = w, t[25] = E, t[26] = A, t[27] = M) : M = t[27], M;
}
function Q_u(e) {
  const t = z_u(16),
    {
      size: n,
      onReady: i,
      extraIconStyle: r,
      shape: s
    } = e,
    o = s === void 0 ? "rounded" : s,
    a = pu(i),
    c = K_u(!1);
  let l;
  t[0] !== a ? (l = y => {
    y === null || c.current || (c.current = !0, a.current?.());
  }, t[0] = a, t[1] = l) : l = t[1];
  const u = l,
    h = o === "squircle" && g$t.iconSquircle;
  let p;
  t[2] !== r || t[3] !== h ? (p = Y_u("ui-plugin-item__icon ui-plugin-item__icon-fallback", g$t.pluginItemIconFallback, h, r), t[2] = r, t[3] = h, t[4] = p) : p = t[4];
  let g;
  t[5] !== n ? (g = {
    width: n,
    height: n
  }, t[5] = n, t[6] = g) : g = t[6];
  let f;
  t[7] !== n ? (f = Math.round(n * .6), t[7] = n, t[8] = f) : f = t[8];
  let v;
  t[9] !== f ? (v = HSt(vCv, {
    size: f,
    className: "ui-117rol3"
  }), t[9] = f, t[10] = v) : v = t[10];
  let b;
  return t[11] !== u || t[12] !== p || t[13] !== g || t[14] !== v ? (b = HSt("div", {
    ref: u,
    ...p,
    style: g,
    children: v
  }), t[11] = u, t[12] = p, t[13] = g, t[14] = v, t[15] = b) : b = t[15], b;
}
function AG(e, t = 32, n, i, r) {
  const s = yCv(e);
  return s.length > 0 ? HSt(SCv, {
    logoUrls: s,
    displayName: e.displayName,
    size: t,
    onReady: n,
    extraIconStyle: i,
    shape: r
  }, s.join("\0")) : HSt(Q_u, {
    size: t,
    onReady: n,
    extraIconStyle: i,
    shape: r
  });
}
function kCv(e) {
  const t = e.toLowerCase();
  return t.includes("gitea") || t.includes("codeberg") || t.includes("bitbucket") && !XPi(e) || t.includes("azure") && t.includes("dev") && !uIs(e);
}
function wCv(e) {
  const t = e.pathname.split("/");
  return t[0] === "" && t.shift(), t[t.length - 1] === "" && t.pop(), t;
}
function J_u(e) {
  return XPi(e.hostname) && I1f(wCv(e)) !== void 0;
}
function CCv(e) {
  const t = e.trim();
  if (!t) return !1;
  try {
    const n = new URL(t);
    if (/^(github\.com|gitlab\.com)$/.test(n.hostname)) return !0;
    if (!["http:", "https:", "ssh:"].includes(n.protocol)) return !1;
    const i = n.pathname.split("/").filter(Boolean);
    return XPi(n.hostname) ? J_u(n) : uIs(n.hostname) ? x1f(i) !== void 0 : gFl(n.hostname) ? E1f(i) !== void 0 : i.length >= 2 && n.pathname.endsWith(".git") && !kCv(n.hostname);
  } catch {
    if (iIs(t)) {
      let n;
      try {
        n = new URL(rIs(t));
      } catch {
        return !1;
      }
      if (n.hostname.toLowerCase().includes("bitbucket")) return J_u(n);
    }
    return t.startsWith("git@") || t.endsWith(".git");
  }
}
function m$t(e) {
  return {
    displayName: e.displayName || e.name,
    logoUrl: e.logoUrl ?? void 0,
    publisher: e.publisher ? {
      logoUrl: e.publisher.logoUrl ?? void 0
    } : void 0
  };
}
function ebu(e) {
  return e.teamId === void 0 ? !1 : e.isDefault === !0 || e.name === tbu;
}
function TCv(e) {
  return bFl(e.gitUrl) || bFl(e.repositoryUrl);
}
function s6i(e) {
  const t = e.trim();
  if (t.length === 0) return !1;
  try {
    const i = new URL(t).protocol.toLowerCase();
    return i === "http:" || i === "https:";
  } catch {
    return !1;
  }
}
var g$t,
  o6i,
  tbu,
  LJe = W({
    "Plugins.utils.js"() {
      "use strict";

      I(), Ac(), lX(), Tf(), H3i(), _1f(), _Cv(), _Fl(), ZOl(), F1f(), g$t = {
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
      }, o6i = {
        canvas: {
          label: "Canvas",
          description: "Produces canvases"
        }
      }, tbu = "__DEFAULT__";
    }
  });
function mRn(e) {
  const t = e.trim().toLowerCase();
  if (t.length === 0) return {
    normalized: "",
    spaced: "",
    collapsed: ""
  };
  const n = t.replace(C6s, " ").replace(/\s+/g, " ").trim(),
    i = t.replace(C6s, "");
  return {
    normalized: t,
    spaced: n,
    collapsed: i
  };
}
function gRn(e) {
  return e.normalized.length > 0;
}
function wUe(e, t) {
  if (e === void 0) return !1;
  if (!gRn(t)) return !0;
  const n = mRn(e);
  return !!(t.normalized.length > 0 && n.normalized.includes(t.normalized) || t.spaced.length > 0 && n.spaced.includes(t.spaced) || t.collapsed.length > 0 && n.collapsed.includes(t.collapsed));
}
function nbu(e, t) {
  return !gRn(t) || wUe(e.publisher?.displayName, t);
}
function ibu(e, t) {
  return gRn(t) ? wUe(e.displayName, t) || wUe(e.name, t) : !0;
}
function ECv(e, t) {
  return [e.skills, e.mcpServers, e.subagents, e.commands, e.hooks, e.rules].some(n => n.some(i => wUe(i.name, t) || wUe(i.description, t)));
}
function rbu(e, t) {
  const n = mRn(t);
  return gRn(n) ? e.some(i => wUe(i, n)) : !0;
}
function ICv(e, t) {
  const n = mRn(t);
  return !gRn(n) || ibu(e, n) || wUe(e.description, n) || e.tags?.some(i => wUe(i, n)) || e.keywords?.some(i => wUe(i, n)) || ECv(e, n) ? !0 : nbu(e, n);
}
function FPe(e, t) {
  const n = t.trim();
  if (n.length === 0) return e;
  const i = n.indexOf("/");
  if (i !== -1) {
    const r = n.slice(0, i),
      s = n.slice(i + 1),
      o = mRn(r),
      a = mRn(s);
    return e.filter(c => nbu(c, o) && ibu(c, a));
  }
  return e.filter(r => ICv(r, n));
}
var C6s,
  a6i = W({
    "Plugins.search.js"() {
      "use strict";

      I(), C6s = /[\s_-]+/g;
    }
  });
import { jsx as sbu, jsxs as xCv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ACv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function RCv(e) {
  const t = ACv(4);
  let n, i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = sbu("title", {
    children: "Enter"
  }), i = sbu("path", {
    opacity: "0.4",
    d: "M2.66406 7.17188C2.56771 7.17188 2.48438 7.13672 2.41406 7.06641L0.117188 4.8125C0.078125 4.77344 0.0481771 4.73177 0.0273438 4.6875C0.00911458 4.64323 0 4.59766 0 4.55078C0 4.5013 0.00911458 4.45443 0.0273438 4.41016C0.0481771 4.36589 0.078125 4.32552 0.117188 4.28906L2.41406 2.03516C2.48438 1.96224 2.56771 1.92578 2.66406 1.92578C2.76823 1.92578 2.85156 1.95833 2.91406 2.02344C2.97917 2.08854 3.01172 2.17057 3.01172 2.26953C3.01172 2.32161 3.0026 2.36719 2.98438 2.40625C2.96875 2.44531 2.94661 2.48047 2.91797 2.51172L1.78906 3.60938L0.824219 4.43359L0.753906 4.25391L1.96484 4.20312H6.95312C7.15885 4.20312 7.30859 4.15625 7.40234 4.0625C7.49609 3.96615 7.54297 3.8112 7.54297 3.59766V1.28906C7.54297 1.08073 7.49609 0.929688 7.40234 0.835938C7.30859 0.742188 7.15885 0.695312 6.95312 0.695312H4.76562C4.65625 0.695312 4.56901 0.661458 4.50391 0.59375C4.44141 0.526042 4.41016 0.44401 4.41016 0.347656C4.41016 0.251302 4.44271 0.169271 4.50781 0.101562C4.57292 0.0338542 4.65885 0 4.76562 0H6.95312C7.40885 0 7.73698 0.101562 7.9375 0.304688C8.14062 0.505208 8.24219 0.833333 8.24219 1.28906V3.59766C8.24219 4.04036 8.14062 4.36849 7.9375 4.58203C7.73698 4.79297 7.40885 4.89844 6.95312 4.89844H1.96484L0.753906 4.84375L0.824219 4.66406L1.78906 5.49219L2.91797 6.58984C2.94661 6.62109 2.96875 6.65625 2.98438 6.69531C3.0026 6.73438 3.01172 6.77865 3.01172 6.82812C3.01172 6.92969 2.97917 7.01172 2.91406 7.07422C2.85156 7.13932 2.76823 7.17188 2.66406 7.17188Z",
    fill: "currentColor"
  }), t[0] = n, t[1] = i) : (n = t[0], i = t[1]);
  let r;
  return t[2] !== e ? (r = xCv("svg", {
    width: "9",
    height: "8",
    viewBox: "0 0 9 8",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    ...e,
    children: [n, i]
  }), t[2] = e, t[3] = r) : r = t[3], r;
}
var MCv = W({
  "EnterIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as wq, jsxs as WSt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as T6s } from "./react-runtime/react/esm-compiler-runtime-production.js";
function DCv(e, t) {
  const n = T6s(3);
  let i;
  return n[0] !== e || n[1] !== t ? (i = FPe(e, t), n[0] = e, n[1] = t, n[2] = i) : i = n[2], i;
}
function PCv(e) {
  const t = T6s(23),
    {
      plugin: n,
      trailing: i,
      className: r
    } = e;
  let s, o;
  t[0] !== r ? (s = {
    className: "ui-78zum5 ui-1nn3v0j ui-w7nc43 ui-1120s5i ui-yms1uu ui-6s0dn4 ui-98rzlu ui-euugli ui-167g77z"
  }, o = ri(s.className, r), t[0] = r, t[1] = s, t[2] = o) : (s = t[1], o = t[2]);
  const a = s.style;
  let c;
  t[3] !== n ? (c = AG(n, 28), t[3] = n, t[4] = c) : c = t[4];
  let l;
  t[5] !== n.displayName ? (l = wq("span", {
    className: "ui-euugli ui-b3r6kr ui-lyipyv",
    children: n.displayName
  }), t[5] = n.displayName, t[6] = l) : l = t[6];
  let u;
  t[7] !== n.name ? (u = wq("span", {
    className: "ui-2lah0s ui-4b2ntj",
    children: n.name
  }), t[7] = n.name, t[8] = u) : u = t[8];
  let h;
  t[9] !== l || t[10] !== u ? (h = WSt("span", {
    className: "ui-78zum5 ui-1pha0wt ui-11twubx ui-1wm8ruf ui-spwq11 ui-1wd3ewq ui-b3r6kr ui-lyipyv ui-uxw1ft",
    children: [l, u]
  }), t[9] = l, t[10] = u, t[11] = h) : h = t[11];
  let p;
  t[12] !== n.description ? (p = wq("span", {
    className: "ui-y5h43f ui-19ji09o ui-18cvvyg ui-19aaqeu ui-b3r6kr ui-lyipyv ui-uxw1ft",
    children: n.description
  }), t[12] = n.description, t[13] = p) : p = t[13];
  let g;
  t[14] !== h || t[15] !== p ? (g = WSt("div", {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-98rzlu",
    children: [h, p]
  }), t[14] = h, t[15] = p, t[16] = g) : g = t[16];
  let f;
  return t[17] !== s.style || t[18] !== o || t[19] !== c || t[20] !== g || t[21] !== i ? (f = WSt("div", {
    className: o,
    style: a,
    children: [c, g, i]
  }), t[17] = s.style, t[18] = o, t[19] = c, t[20] = g, t[21] = i, t[22] = f) : f = t[22], f;
}
function LCv(e) {
  const t = T6s(38),
    {
      plugins: n,
      isLoading: i,
      hasLoaded: r,
      loadingText: s,
      onSelectPlugin: o,
      onBrowseMarketplace: a,
      stickyBrowseMarketplace: c,
      onImportMarketplace: l,
      onManagePlugins: u,
      menuContentRef: h,
      externalSearchValue: p,
      action: g
    } = e,
    f = i === void 0 ? !1 : i,
    v = r === void 0 ? !0 : r,
    b = s === void 0 ? "Loading plugins..." : s,
    y = c === void 0 ? !1 : c,
    w = g === "add" ? "Add Plugin" : "Remove Plugin",
    {
      searchValue: E
    } = t9i();
  let x;
  if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
    const te = {
      className: "ui-8x9d4c ui-2lah0s ui-19aaqeu ui-1s85apg ui-1qse2nd"
    };
    x = wq(RCv, {
      className: te.className,
      style: te.style
    }), t[0] = x;
  } else x = t[0];
  const A = x,
    M = p ?? E,
    D = DCv(n, M);
  let L;
  t[1] !== D ? (L = Fhl(D), t[1] = D, t[2] = L) : L = t[2];
  const O = L,
    F = f || !v,
    H = y && a != null,
    B = `${w}s from marketplace`;
  let G;
  t[3] !== p ? (G = p === void 0 && wq(vl.SearchInput, {
    placeholder: "Search the marketplace"
  }), t[3] = p, t[4] = G) : G = t[4];
  let j;
  t[5] !== b || t[6] !== F ? (j = F && wq(vl.LoadingState, {
    children: b
  }), t[5] = b, t[6] = F, t[7] = j) : j = t[7];
  let q;
  t[8] !== o || t[9] !== F || t[10] !== O ? (q = !F && O.length > 0 && O.map(te => wq(vl.Item, {
    rootStyle: z_e.menuRow,
    onSelect: () => o(te),
    trailing: A,
    children: wq(PCv, {
      plugin: te
    })
  }, te.id)), t[8] = o, t[9] = F, t[10] = O, t[11] = q) : q = t[11];
  let z;
  t[12] !== F || t[13] !== O ? (z = !F && O.length === 0 && wq(vl.EmptyState, {
    children: WSt("div", {
      className: "ui-r931m4 ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-1jnr06f",
      children: [wq("span", {
        children: "No result"
      }), wq("span", {
        children: "Try changing your search query"
      })]
    })
  }), t[12] = F, t[13] = O, t[14] = z) : z = t[14];
  let Y;
  t[15] !== w || t[16] !== q || t[17] !== z || t[18] !== j ? (Y = WSt(vl.Section, {
    title: w,
    rootStyle: z_e.menuSection,
    children: [j, q, z]
  }), t[15] = w, t[16] = q, t[17] = z, t[18] = j, t[19] = Y) : Y = t[19];
  let Z;
  t[20] !== M || t[21] !== a || t[22] !== l || t[23] !== H ? (Z = (l || a && !H) && !M.trim() && WSt(vl.Section, {
    rootStyle: z_e.menuSection,
    children: [l && wq(vl.Item, {
      rootStyle: z_e.menuRow,
      onSelect: l,
      trailing: A,
      children: "Import Marketplace..."
    }), a && !H && wq(vl.Item, {
      rootStyle: z_e.menuRow,
      onSelect: a,
      trailing: A,
      children: "Browse Marketplace"
    })]
  }), t[20] = M, t[21] = a, t[22] = l, t[23] = H, t[24] = Z) : Z = t[24];
  let X;
  t[25] !== u ? (X = u && wq(vl.Section, {
    rootStyle: z_e.menuSection,
    children: wq(vl.Item, {
      rootStyle: z_e.menuRow,
      onSelect: u,
      variant: "muted",
      ignoreSearch: !0,
      trailing: A,
      children: "Manage plugins"
    })
  }), t[25] = u, t[26] = X) : X = t[26];
  let K;
  t[27] !== a || t[28] !== H ? (K = H && wq(vl.Section, {
    noDivider: !0,
    rootStyle: [z_e.menuSection, z_e.menuStickySection],
    children: wq(vl.Item, {
      rootStyle: z_e.menuRow,
      "data-testid": "add-plugin-search-browse-marketplace-sticky",
      onSelect: a,
      trailing: A,
      ignoreSearch: !0,
      children: "Browse Marketplace"
    })
  }), t[27] = a, t[28] = H, t[29] = K) : K = t[29];
  let Q;
  return t[30] !== h || t[31] !== Y || t[32] !== Z || t[33] !== X || t[34] !== K || t[35] !== B || t[36] !== G ? (Q = WSt(vl.Content, {
    ref: h,
    "aria-label": B,
    width: 260,
    maxHeight: 230,
    size: "sm",
    contentStyle: z_e.menuContentFlush,
    children: [G, Y, Z, X, K]
  }), t[30] = h, t[31] = Y, t[32] = Z, t[33] = X, t[34] = K, t[35] = B, t[36] = G, t[37] = Q) : Q = t[37], Q;
}
var z_e,
  NCv = W({
    "AddPluginSearch.js"() {
      "use strict";

      I(), Tf(), jhl(), a6i(), LJe(), IG(), bUe(), MCv(), z_e = {
        trigger: {
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kjBf7l: "ui-1uczgqu",
          kInvED: "ui-1wfwxd8",
          $$css: !0
        },
        menuContentFlush: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          $$css: !0
        },
        menuSection: {
          kLKAdn: "ui-f6zju3",
          kwRFfy: "ui-1tlft3r",
          kGO01o: "ui-cnij5n",
          kZCmMZ: "ui-tw3t59",
          $$css: !0
        },
        menuStickySection: {
          kVAEAm: "ui-7wzq59",
          krVfgx: "ui-19ip775",
          kWkggS: "ui-f1vpex",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kVL7Gh: "ui-1pczhz8",
          kT0f0o: "ui-1wcsgtt",
          $$css: !0
        },
        menuRow: {
          kaIpWk: "ui-1kogg8i",
          $$css: !0
        }
      };
    }
  });
import { jsx as E6s, jsxs as OCv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FCv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function BCv(e, t) {
  const n = e * .875,
    i = n / 2,
    r = n * .25,
    s = n * .417,
    o = t === "none";
  let a;
  switch (t) {
    case "slow":
      a = .3;
      break;
    case "regular":
      a = .2;
      break;
    case "fast":
      a = .125;
      break;
    case "very-fast":
      a = .06;
      break;
    case "none":
      a = 0;
      break;
    default:
      a = .2;
      break;
  }
  const c = [];
  for (let l = 0; l < abu; l++) {
    const h = (l * cbu + lbu) * Math.PI / 180,
      p = Math.cos(h),
      g = Math.sin(h);
    c.push({
      x1: i + p * r,
      y1: i + g * r,
      x2: i + p * s,
      y2: i + g * s,
      animationDelay: `${l * a}s`,
      opacity: o ? 1 : void 0
    });
  }
  return c;
}