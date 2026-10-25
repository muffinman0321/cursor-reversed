function Zh_(t) {
  const e = zFC(21),
    {
      label: n,
      onClick: i,
      icon: r,
      treatment: s,
      disabled: o,
      loading: a,
      keyboardHint: l,
      tooltipContent: c,
      tooltipIsPreviewCard: u,
      previewCardContentStyle: d,
      dataComponent: h
    } = t,
    p = s === void 0 ? "default" : s,
    f = p === "success" ? "success" : void 0,
    g = p !== "default" ? p : void 0,
    _ = a ? void 0 : r;
  let b;
  e[0] !== a ? (b = a ? D4s(Ig, {
    "aria-label": "Starting environment setup",
    indeterminate: !0,
    size: "sm",
    variant: "ring"
  }) : void 0, e[0] = a, e[1] = b) : b = e[1];
  const y = p === "primary" ? o ? syc.primaryDisabled : syc.primaryInteractive : void 0;
  let S;
  e[2] !== h || e[3] !== o || e[4] !== l || e[5] !== n || e[6] !== i || e[7] !== f || e[8] !== g || e[9] !== _ || e[10] !== b || e[11] !== y ? (S = D4s(DD, {
    appearance: f,
    "data-component": h,
    "data-empty-state-action-treatment": g,
    disabled: o,
    icon: _,
    keyboardHint: l,
    leadingContent: b,
    onClick: i,
    rootStyle: y,
    variant: "ghost",
    children: n
  }), e[2] = h, e[3] = o, e[4] = l, e[5] = n, e[6] = i, e[7] = f, e[8] = g, e[9] = _, e[10] = b, e[11] = y, e[12] = S) : S = e[12];
  const k = S;
  if (c === void 0) return k;
  if (u) {
    const T = `${n} details`;
    let I;
    return e[13] !== k || e[14] !== d || e[15] !== T || e[16] !== c ? (I = D4s(vB, {
      "aria-label": T,
      content: c,
      contentStyle: d,
      placement: "bottom-start",
      children: k
    }), e[13] = k, e[14] = d, e[15] = T, e[16] = c, e[17] = I) : I = e[17], I;
  }
  let w;
  return e[18] !== k || e[19] !== c ? (w = D4s(Cs, {
    content: c,
    openDelay: 400,
    placement: "bottom-start",
    children: k
  }), e[18] = k, e[19] = c, e[20] = w) : w = e[20], w;
}
var syc,
  Jh_ = L({
    "glass-action-pill.react.js"() {
      "use strict";

      E(), Rt(), syc = {
        primaryInteractive: {
          kWkggS: "glass-mak4db glass-avwfg3",
          kLZC3w: "glass-1v8p93f glass-1mys3cw",
          k26BEO: "glass-he5wa1 glass-3juqzo",
          kL6WhQ: "glass-16stqrj glass-1hhos8t",
          kaZRDh: "glass-1g4hjc glass-p0bt7o",
          kMwMTN: "glass-1tc92z3 glass-1n02auv",
          $$css: !0
        },
        primaryDisabled: {
          kWkggS: "glass-mak4db",
          kLZC3w: "glass-1v8p93f",
          k26BEO: "glass-he5wa1",
          kL6WhQ: "glass-16stqrj",
          kaZRDh: "glass-1g4hjc",
          kMwMTN: "glass-1tc92z3",
          $$css: !0
        }
      };
    }
  });
function VFC(t) {
  t.openModelsSettings(), t.closeCreateProject();
}
var KFC = L({
  "create-project-add-models.js"() {
    "use strict";

    E();
  }
});
import { c as YFC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as XFC, useRef as oyc, useState as N4s } from "./react-runtime/react/esm-index-production.js";
import { jsx as W4n, jsxs as QFC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZFC(t) {
  const e = YFC(99),
    {
      agentReference: n,
      placement: i,
      triggerAppearance: r,
      triggerSize: s,
      onLeaveForAddModels: o
    } = t,
    a = i === void 0 ? "top-start" : i,
    l = s === void 0 ? "md" : s,
    c = Qe(Vu),
    u = Qe(Zr),
    d = Qe(ts),
    h = Qe(Lc),
    p = Qe(el),
    f = Qe(ia),
    g = Qe(RV),
    _ = Qe(v$),
    b = Qe(LG),
    [y, S] = N4s(!1),
    [k, w] = N4s(!1),
    [T] = N4s(e4C),
    [I, A] = N4s();
  let P;
  e[0] !== n || e[1] !== y ? (P = {
    agentReference: n,
    isPickerOpen: y
  }, e[0] = n, e[1] = y, e[2] = P) : P = e[2];
  const M = CYv(P);
  let N;
  e[3] !== M.experimentalModelToggle.catalog || e[4] !== M.experimentalModelToggle.isEnabled || e[5] !== M.experimentalModelToggle.setEnabled || e[6] !== M.experimentalModelToggle.showToggle ? (N = M.experimentalModelToggle.showToggle ? {
    enabled: M.experimentalModelToggle.isEnabled,
    displayName: M.experimentalModelToggle.catalog.displayName ?? M.experimentalModelToggle.catalog.modelId,
    onEnabledChange: M.experimentalModelToggle.setEnabled
  } : void 0, e[3] = M.experimentalModelToggle.catalog, e[4] = M.experimentalModelToggle.isEnabled, e[5] = M.experimentalModelToggle.setEnabled, e[6] = M.experimentalModelToggle.showToggle, e[7] = N) : N = e[7];
  const O = N,
    U = oyc(null),
    j = oyc(null),
    $ = oyc(void 0);
  let H;
  e[8] !== n || e[9] !== T ? (H = {
    agentReference: n,
    composerDataHandle: n.composerDataHandle,
    promptInputRef: U,
    modelPickerHandleRef: j,
    hideModelControls: !1,
    modelSelectionOpenBlockedTooltipRef: $,
    postPickerModelWarningController: T,
    setModelPickerOpen: S,
    setPostPickerModelWarning: A
  }, e[8] = n, e[9] = T, e[10] = H) : H = e[10];
  const {
    handleModelPickerOpenChange: W
  } = xXv(H);
  let z;
  e[11] !== n.composerDataHandle || e[12] !== M || e[13] !== T ? (z = {
    composerDataHandle: n.composerDataHandle,
    postPickerModelWarningController: T,
    modelPickerProps: M
  }, e[11] = n.composerDataHandle, e[12] = M, e[13] = T, e[14] = z) : z = e[14];
  const K = AXv(z);
  let G;
  e: {
    if (M.handleAddModels === void 0) {
      G = void 0;
      break e;
    }
    const ge = M.handleAddModels;
    if (o === void 0) {
      G = ge;
      break e;
    }
    let _e;
    e[15] !== o || e[16] !== ge ? (_e = () => VFC({
      openModelsSettings: ge,
      closeCreateProject: o
    }), e[15] = o, e[16] = ge, e[17] = _e) : _e = e[17], G = _e;
  }
  const Y = G;
  let Q;
  e[18] !== c || e[19] !== I ? (Q = () => {
    I && f0s(c, I.key), A(void 0);
  }, e[18] = c, e[19] = I, e[20] = Q) : Q = e[20];
  const X = Q;
  let ee;
  e[21] !== u ? (ee = ge => {
    U3n(u, "glass_project_creation", ge);
  }, e[21] = u, e[22] = ee) : ee = e[22];
  const te = ee;
  let ie, re;
  e[23] !== M.limitHitStatusForModelPicker || e[24] !== g ? (ie = () => {
    if (M.limitHitStatusForModelPicker) return g.addConsumer(), g.refetch(!1), () => {
      g.removeConsumer();
    };
  }, re = [M.limitHitStatusForModelPicker, g], e[23] = M.limitHitStatusForModelPicker, e[24] = g, e[25] = ie, e[26] = re) : (ie = e[25], re = e[26]), XFC(ie, re);
  const se = zl(g, JFC);
  let oe;
  e[27] !== d || e[28] !== se ? (oe = zks(se, d.membershipType()), e[27] = d, e[28] = se, e[29] = oe) : oe = e[29];
  const le = oe;
  let ce;
  e[30] !== d ? (ce = oLi(d.membershipType()), e[30] = d, e[31] = ce) : ce = e[31];
  const ae = ce;
  let de;
  e[32] !== ae || e[33] !== le || e[34] !== M.limitHitStatusForModelPicker ? (de = M.limitHitStatusForModelPicker ? {
    title: XOl(le),
    description: YOl(le, ae),
    ctaLabel: "Get More Usage",
    onGetMoreUsage: () => w(!0)
  } : void 0, e[32] = ae, e[33] = le, e[34] = M.limitHitStatusForModelPicker, e[35] = de) : de = e[35];
  const ue = de;
  let pe;
  e[36] !== Y || e[37] !== te || e[38] !== W || e[39] !== K || e[40] !== ue || e[41] !== y || e[42] !== M.disableModelParameterEditing || e[43] !== M.displayConfiguration || e[44] !== M.handleAutoModeChange || e[45] !== M.handleClearParameterPreferences || e[46] !== M.handleMaxModeChange || e[47] !== M.handleParameterPreferencesChange || e[48] !== M.handleUpgradeClick || e[49] !== M.hideAutoToggle || e[50] !== M.hideMultiModelToggle || e[51] !== M.hideSearchBar || e[52] !== M.initialAutoMode || e[53] !== M.initialMaxMode || e[54] !== M.initialSelections || e[55] !== M.isModelCatalogLoading || e[56] !== M.lockedModelPicker || e[57] !== M.maxModeControlPolicy || e[58] !== M.maxModelCount || e[59] !== M.maxSelectedModelCount || e[60] !== M.modelPickerPresentation || e[61] !== M.models || e[62] !== M.onMarkDismissibleModelBadgeSelected || e[63] !== M.onMarkNewModelBadgesSeen || e[64] !== M.onMarkNewParameterValueSeen || e[65] !== M.onMaxModeConfirmed || e[66] !== M.onViewPricing || e[67] !== M.promotedSectionLayout || e[68] !== M.savedModelParameters || e[69] !== M.seenNewParameterValueKeys || e[70] !== M.selectedDismissibleModelBadgeKeys || e[71] !== M.showMaxBadgeInTrigger || e[72] !== M.showModelOptionsOnHover || e[73] !== M.showNewModelsDotInTrigger || e[74] !== M.showTriggerAlertIcon || e[75] !== M.triggerAlertLabel || e[76] !== a || e[77] !== O || e[78] !== r || e[79] !== l ? (pe = M.lockedModelPicker ? W4n(O6l, {
    buttonLabel: M.lockedModelPicker.buttonLabel,
    displayName: M.lockedModelPicker.displayName,
    onOpenChange: W,
    onUpgradeClick: M.handleUpgradeClick,
    open: y,
    placement: a,
    showLockIcon: M.lockedModelPicker.showLockIcon,
    subtitle: M.lockedModelPicker.subtitle,
    title: M.lockedModelPicker.title,
    triggerSize: l,
    triggerStyle: L4s.trigger,
    triggerTextClassName: "glass-1lliihq glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-193iq5w glass-euugli glass-6ikm8r glass-10wlt62"
  }) : W4n(iX, {
    ref: j,
    disableNamedModelSelection: O?.enabled === !0,
    disableModelParameterEditing: M.disableModelParameterEditing,
    displayConfiguration: M.displayConfiguration,
    hideAutoToggle: M.hideAutoToggle,
    hideMaxToggle: M.maxModeControlPolicy.hideMaxToggle,
    hideMultiModelToggle: M.hideMultiModelToggle,
    hideSearchBar: M.hideSearchBar || O?.enabled === !0,
    initialAutoMode: M.initialAutoMode,
    initialMaxMode: M.initialMaxMode,
    initialSelections: M.initialSelections,
    maxModelCount: M.maxModelCount,
    maxModeActionMode: M.maxModeControlPolicy.maxModeActionMode,
    maxModeToggleDisabled: M.maxModeControlPolicy.toggle.kind === "disabled",
    maxModeToggleDisabledTooltip: M.maxModeControlPolicy.toggle.kind === "disabled" ? M.maxModeControlPolicy.toggle.maxModeToggleDisabledTooltip : void 0,
    maxSelectedModelCount: M.maxSelectedModelCount,
    models: M.models,
    onAddModels: Y,
    onAutoModeChange: M.handleAutoModeChange,
    onClearParameterPreferences: M.handleClearParameterPreferences,
    onInteraction: te,
    onMaxModeChange: M.handleMaxModeChange,
    onOpenChange: W,
    onParameterPreferencesChange: M.handleParameterPreferencesChange,
    onSelectionChange: K,
    open: y,
    placement: a,
    promotedSectionLayout: M.promotedSectionLayout,
    savedModelParameters: M.savedModelParameters,
    seenNewParameterValueKeys: M.seenNewParameterValueKeys,
    selectedDismissibleModelBadgeKeys: M.selectedDismissibleModelBadgeKeys,
    showModelOptionsOnHover: M.showModelOptionsOnHover,
    onMarkDismissibleModelBadgeSelected: M.onMarkDismissibleModelBadgeSelected,
    onMarkNewModelBadgesSeen: M.onMarkNewModelBadgesSeen,
    showNewModelsDot: M.showNewModelsDotInTrigger,
    onMarkNewParameterValueSeen: M.onMarkNewParameterValueSeen,
    trigger: ge => {
      const {
          isMaxMode: _e,
          models: Ee,
          selections: ye,
          triggerProps: Te
        } = ge,
        Ce = ye.length === 1 ? ye[0] : void 0,
        De = hLi(M.modelPickerPresentation) && Ce !== void 0 && M.modelPickerPresentation.compactTrigger.modelIds.includes(Ce.modelId) ? M.modelPickerPresentation.compactTrigger.formatLabel({
          selection: Ce,
          models: Ee,
          maxMode: _e
        }) : void 0;
      return W4n(H3n, {
        displayNameOverride: O?.enabled === !0 ? O.displayName : De,
        isMaxMode: _e,
        loading: M.isModelCatalogLoading,
        models: Ee,
        open: y,
        selections: ye,
        showMaxBadge: M.showMaxBadgeInTrigger,
        showNewModelsDot: M.showNewModelsDotInTrigger,
        showTriggerAlertIcon: M.showTriggerAlertIcon,
        appearance: r,
        rounded: !0,
        size: l,
        tooltipTitle: "Select Model",
        triggerAlertLabel: M.triggerAlertLabel,
        triggerProps: Te,
        triggerStyle: L4s.trigger,
        triggerTextStyle: L4s.triggerText
      });
    },
    children: W4n(yLi, {
      experimentalModelToggle: O,
      limitHitViewModel: ue,
      onInteraction: te,
      onMaxModeConfirmed: M.onMaxModeConfirmed,
      onViewPricing: M.onViewPricing,
      presentation: M.modelPickerPresentation
    })
  }), e[36] = Y, e[37] = te, e[38] = W, e[39] = K, e[40] = ue, e[41] = y, e[42] = M.disableModelParameterEditing, e[43] = M.displayConfiguration, e[44] = M.handleAutoModeChange, e[45] = M.handleClearParameterPreferences, e[46] = M.handleMaxModeChange, e[47] = M.handleParameterPreferencesChange, e[48] = M.handleUpgradeClick, e[49] = M.hideAutoToggle, e[50] = M.hideMultiModelToggle, e[51] = M.hideSearchBar, e[52] = M.initialAutoMode, e[53] = M.initialMaxMode, e[54] = M.initialSelections, e[55] = M.isModelCatalogLoading, e[56] = M.lockedModelPicker, e[57] = M.maxModeControlPolicy, e[58] = M.maxModelCount, e[59] = M.maxSelectedModelCount, e[60] = M.modelPickerPresentation, e[61] = M.models, e[62] = M.onMarkDismissibleModelBadgeSelected, e[63] = M.onMarkNewModelBadgesSeen, e[64] = M.onMarkNewParameterValueSeen, e[65] = M.onMaxModeConfirmed, e[66] = M.onViewPricing, e[67] = M.promotedSectionLayout, e[68] = M.savedModelParameters, e[69] = M.seenNewParameterValueKeys, e[70] = M.selectedDismissibleModelBadgeKeys, e[71] = M.showMaxBadgeInTrigger, e[72] = M.showModelOptionsOnHover, e[73] = M.showNewModelsDotInTrigger, e[74] = M.showTriggerAlertIcon, e[75] = M.triggerAlertLabel, e[76] = a, e[77] = O, e[78] = r, e[79] = l, e[80] = pe) : pe = e[80];
  let me;
  e[81] !== X || e[82] !== I ? (me = I ? W4n(c4a, {
    body: I.body || void 0,
    onConfirm: () => A(void 0),
    onDismissForever: X,
    title: I.title,
    visible: !0
  }) : null, e[81] = X, e[82] = I, e[83] = me) : me = e[83];
  let fe;
  e[84] !== u || e[85] !== d || e[86] !== k || e[87] !== se || e[88] !== h || e[89] !== p || e[90] !== M.limitHitStatusForModelPicker || e[91] !== f || e[92] !== b || e[93] !== _ ? (fe = M.limitHitStatusForModelPicker ? W4n(Vks, {
    analyticsService: u,
    cursorAuthenticationService: d,
    logService: h,
    notificationService: p,
    onOpenChange: w,
    open: k,
    reactiveStorageService: f,
    unifiedSkuBilling: b,
    status: M.limitHitStatusForModelPicker,
    surface: "glass",
    upgradeTarget: se,
    usageLimitPolicyStatusService: _
  }) : null, e[84] = u, e[85] = d, e[86] = k, e[87] = se, e[88] = h, e[89] = p, e[90] = M.limitHitStatusForModelPicker, e[91] = f, e[92] = b, e[93] = _, e[94] = fe) : fe = e[94];
  let be;
  return e[95] !== pe || e[96] !== me || e[97] !== fe ? (be = QFC("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-euugli",
    children: [pe, me, fe]
  }), e[95] = pe, e[96] = me, e[97] = fe, e[98] = be) : be = e[98], be;
}
function JFC(t) {
  return BQt(t.nextUpgrade());
}
function e4C() {
  return new b0s();
}
var L4s,
  t4C = L({
    "create-project-model-picker.react.js"() {
      "use strict";

      E(), Rt(), Ja(), zct(), F6l(), vLi(), j3n(), Kle(), K6l(), SLi(), kLi(), xie(), pG(), Ss(), Rs(), EYv(), LV(), Yn(), zf(), Cu(), xc(), fu(), RXv(), KFC(), L4s = {
        trigger: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          ks0D6T: "glass-193iq5w",
          k7Eaqz: "glass-euugli",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          $$css: !0
        },
        triggerText: {
          k1xSpc: "glass-1lliihq",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-dl72j9",
          ks0D6T: "glass-193iq5w",
          k7Eaqz: "glass-euugli",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          $$css: !0
        }
      };
    }
  });
import { c as n4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as i4C, useLayoutEffect as r4C, useRef as s4C, useState as o4C } from "./react-runtime/react/esm-index-production.js";
function ep_(t, e) {
  t.hardDeleteAgents([e]).catch(Sr);
}
function a4C(t) {
  const e = n4C(16),
    {
      onDraftId: n,
      retainedDraftId: i,
      retainOnUnmount: r,
      targetEnvironment: s
    } = t,
    o = r === void 0 ? !1 : r,
    a = Qe(oa);
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    status: "loading"
  }, e[0] = l) : l = e[0];
  const [c, u] = o4C(l),
    d = s4C(s);
  let h, p;
  e[1] !== a || e[2] !== n || e[3] !== o || e[4] !== i ? (h = () => {
    const _ = i ?? GEt(),
      b = d.current;
    let y = !0,
      S;
    return a.getOrCreateTileDraft(_, b !== void 0 ? {
      targetEnvironment: b
    } : void 0).then(k => {
      if (!y) {
        k.dispose(), (!o || i === void 0) && ep_(a, _);
        return;
      }
      S = k, n?.(_), u({
        status: "ready",
        draftId: _,
        agentReference: k
      });
    }).catch(k => {
      Sr(k), y && u({
        status: "error"
      });
    }), () => {
      y = !1, S && (S.dispose(), o || ep_(a, _));
    };
  }, p = [a, n, o, i], e[1] = a, e[2] = n, e[3] = o, e[4] = i, e[5] = h, e[6] = p) : (h = e[5], p = e[6]), i4C(h, p);
  let f;
  e[7] !== a || e[8] !== c.draftId || e[9] !== c.status || e[10] !== s ? (f = () => {
    c.status === "ready" && a.updateDraftHeader(c.draftId, s ?? tp_, {
      persistTarget: !1,
      reseedModelConfigOnSurfaceChange: !0
    });
  }, e[7] = a, e[8] = c.draftId, e[9] = c.status, e[10] = s, e[11] = f) : f = e[11];
  let g;
  return e[12] !== a || e[13] !== c || e[14] !== s ? (g = [a, c, s], e[12] = a, e[13] = c, e[14] = s, e[15] = g) : g = e[15], r4C(f, g), c;
}
var tp_,
  l4C = L({
    "use-new-project-model-picker-draft.react.js"() {
      "use strict";

      E(), bi(), ul(), oS(), Yn(), mm(), tp_ = tce(pKe());
    }
  });
import { c as np_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as c4C, useImperativeHandle as u4C } from "./react-runtime/react/esm-index-production.js";
import { jsx as G4n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ip_(t) {
  const e = np_(8),
    {
      displayName: n,
      state: i,
      triggerSize: r
    } = t,
    s = i === "loading" || void 0;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    disabled: !0
  }, e[0] = o) : o = e[0];
  let a;
  e[1] !== n || e[2] !== r ? (a = G4n(_Cn, {
    appearance: "prompt",
    displayName: n,
    size: r,
    triggerProps: o
  }), e[1] = n, e[2] = r, e[3] = a) : a = e[3];
  let l;
  return e[4] !== i || e[5] !== s || e[6] !== a ? (l = G4n("div", {
    "aria-busy": s,
    "aria-live": "polite",
    "data-component": "new-project-model-picker",
    "data-state": i,
    role: "status",
    children: a
  }), e[4] = i, e[5] = s, e[6] = a, e[7] = l) : l = e[7], l;
}
function d4C(t) {
  const e = np_(29),
    {
      handleRef: n,
      onDraftId: i,
      onLeaveForAddModels: r,
      onStatusChange: s,
      placement: o,
      retainedDraftId: a,
      retainOnUnmount: l,
      targetEnvironment: c,
      triggerSize: u
    } = t,
    d = o === void 0 ? "bottom-start" : o,
    h = u === void 0 ? "sm" : u,
    p = Qe(Om);
  let f;
  e[0] !== i || e[1] !== l || e[2] !== a || e[3] !== c ? (f = {
    onDraftId: i,
    retainedDraftId: a,
    retainOnUnmount: l,
    targetEnvironment: c
  }, e[0] = i, e[1] = l, e[2] = a, e[3] = c, e[4] = f) : f = e[4];
  const g = a4C(f);
  let _;
  if (e[5] !== p) {
    e: {
      const I = p.getModelConfig("background-composer"),
        A = p.getSelectedModels("background-composer")[0];
      if (!A) {
        _ = "Model";
        break e;
      }
      const P = p.resolveModelParametersForSubmission(A.modelId, A.parameters, I.maxMode);
      _ = R0n({
        modelId: A.modelId,
        parameters: P
      }, p.getAvailableDefaultModels(), I.maxMode);
    }
    e[5] = p, e[6] = _;
  } else _ = e[6];
  const b = _;
  let y, S;
  e[7] !== s || e[8] !== g.status ? (y = () => {
    s?.(g.status);
  }, S = [s, g.status], e[7] = s, e[8] = g.status, e[9] = y, e[10] = S) : (y = e[9], S = e[10]), c4C(y, S);
  let k;
  e[11] !== p || e[12] !== g.agentReference || e[13] !== g.status ? (k = () => ({
    status: g.status,
    getSubmitModelConfig: () => {
      if (g.status === "ready") return QX(g.agentReference.composerDataHandle, p);
    }
  }), e[11] = p, e[12] = g.agentReference, e[13] = g.status, e[14] = k) : k = e[14];
  let w;
  if (e[15] !== p || e[16] !== g ? (w = [p, g], e[15] = p, e[16] = g, e[17] = w) : w = e[17], u4C(n, k, w), g.status === "loading") {
    let I;
    return e[18] !== b || e[19] !== h ? (I = G4n(ip_, {
      displayName: b,
      state: "loading",
      triggerSize: h
    }), e[18] = b, e[19] = h, e[20] = I) : I = e[20], I;
  }
  if (g.status === "error") {
    let I;
    return e[21] !== b || e[22] !== h ? (I = G4n(ip_, {
      displayName: b,
      state: "error",
      triggerSize: h
    }), e[21] = b, e[22] = h, e[23] = I) : I = e[23], I;
  }
  let T;
  return e[24] !== r || e[25] !== d || e[26] !== g.agentReference || e[27] !== h ? (T = G4n("div", {
    "data-component": "new-project-model-picker",
    "data-state": "ready",
    children: G4n(ZFC, {
      agentReference: g.agentReference,
      onLeaveForAddModels: r,
      placement: d,
      triggerAppearance: "prompt",
      triggerSize: h
    })
  }), e[24] = r, e[25] = d, e[26] = g.agentReference, e[27] = h, e[28] = T) : T = e[28], T;
}
var h4C = L({
  "new-project-model-picker.react.js"() {
    "use strict";

    E(), Rt(), qf(), Yn(), wce(), t4C(), l4C();
  }
});
import { c as p4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as rp_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sp_(t) {
  const e = p4C(6),
    {
      label: n,
      state: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    disabled: !0
  }, e[0] = r) : r = e[0];
  let s;
  e[1] !== n ? (s = rp_(_Cn, {
    appearance: "prompt",
    displayName: n,
    size: "sm",
    triggerProps: r
  }), e[1] = n, e[2] = s) : s = e[2];
  let o;
  return e[3] !== i || e[4] !== s ? (o = rp_("div", {
    "aria-live": "polite",
    "data-component": "new-project-repository-picker",
    "data-state": i,
    role: "status",
    children: s
  }), e[3] = i, e[4] = s, e[5] = o) : o = e[5], o;
}
var m4C = L({
  "new-project-picker-status-trigger.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function f4C(t) {
  if (!k7e(t.selectedTarget)) return {
    kind: "ready",
    target: t.selectedTarget
  };
  const e = bHg({
    runtime: "cloud"
  }, t.availability);
  switch (e.kind) {
    case "ogNoRepoLocal":
      return {
        kind: "originUnavailable"
      };
    case "ogNoRepoCloud":
    case "originMint":
    case "blocked":
      return {
        kind: "ready",
        target: pKe()
      };
    default:
      return e;
  }
}
var g4C = L({
  "project-submit-target.js"() {
    "use strict";

    E(), m7(), mm(), $4n();
  }
});
import { c as v4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _4C } from "./react-runtime/react/esm-index-production.js";
function b4C(t) {
  const e = v4C(29),
    {
      cloudEnvService: n,
      newProjectActive: i,
      projectSelectorOpen: r
    } = t,
    s = i || r;
  let o;
  e[0] !== n || e[1] !== i || e[2] !== s ? (o = {
    allowCachedGitRepoProjects: i,
    cloudEnvService: n,
    includeGitRepoProjects: s
  }, e[0] = n, e[1] = i, e[2] = s, e[3] = o) : o = e[3];
  const {
      cloudProjects: a,
      githubConnected: l,
      isLoadingGitRepoProjects: c
    } = e1e(o),
    u = _l("cloud_agent_origin_repos");
  let d;
  e[4] !== i ? (d = {
    enabled: i
  }, e[4] = i, e[5] = d) : d = e[5];
  const h = jtn(d),
    {
      preferredRepoSource: p
    } = B6n();
  let f;
  e[6] !== a || e[7] !== i || e[8] !== h.data || e[9] !== u || e[10] !== p ? (f = i ? PPs({
    cloudProjects: a,
    originProjects: h.data,
    originReposEnabled: u,
    preferredRepoSource: p
  }) ?? [] : a, e[6] = a, e[7] = i, e[8] = h.data, e[9] = u, e[10] = p, e[11] = f) : f = e[11];
  const g = f;
  let _;
  e[12] !== i || e[13] !== h.canFetchNextPage || e[14] !== h.loadedPageCount ? (_ = i && b_c({
    canFetchNextPage: h.canFetchNextPage,
    loadedPageCount: h.loadedPageCount,
    search: ""
  }), e[12] = i, e[13] = h.canFetchNextPage, e[14] = h.loadedPageCount, e[15] = _) : _ = e[15];
  const b = _,
    y = h.fetchNextPage;
  let S, k;
  e[16] !== y || e[17] !== b ? (S = () => {
    b && y();
  }, k = [y, b], e[16] = y, e[17] = b, e[18] = S, e[19] = k) : (S = e[18], k = e[19]), _4C(S, k);
  const w = !h.isSettled && h.data.length === 0,
    T = g.length > 0;
  let I;
  e[20] !== l || e[21] !== c || e[22] !== w || e[23] !== T ? (I = mFC({
    githubConnected: l,
    hasCachedCloudProjects: T,
    isLoadingGitRepoProjects: c,
    isLoadingOriginProjects: w
  }), e[20] = l, e[21] = c, e[22] = w, e[23] = T, e[24] = I) : I = e[24];
  const A = I;
  let P;
  return e[25] !== g || e[26] !== l || e[27] !== A ? (P = {
    cloudProjects: g,
    githubConnected: l,
    isLoading: A
  }, e[25] = g, e[26] = l, e[27] = A, e[28] = P) : P = e[28], P;
}
var y4C = L({
  "use-new-project-cloud-projects.react.js"() {
    "use strict";

    E(), t1e(), pu(), $tn(), zYe(), d2t(), VKe(), $4n();
  }
});
import { c as S4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as k4C, useRef as w4C } from "./react-runtime/react/esm-index-production.js";
function C4C(t) {
  const e = S4C(12),
    {
      cloudProjects: n,
      cloudProjectsSettled: i,
      logicalEnvironments: r,
      logicalEnvironmentsSettled: s,
      newRepositoryFallback: o,
      onResolveDefaultTarget: a,
      preferredSelections: l,
      preferredTargets: c,
      recentProjects: u
    } = t,
    d = o === void 0 ? !1 : o,
    h = Qe(YPt),
    p = zu(h.recentCloudSelections),
    f = w4C(!1);
  let g, _;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== d || e[5] !== a || e[6] !== l || e[7] !== c || e[8] !== u || e[9] !== p ? (g = () => {
    if (f.current || !i) return;
    const b = l?.length ?? 0,
      y = [...(l ?? []).map(T4C), ...(c ?? []).flatMap((k, w) => {
        const T = _FC(k, Number.MAX_SAFE_INTEGER - b - w);
        return T === void 0 ? [] : [T];
      })],
      S = uFC({
        logicalEnvironmentsSettled: s,
        newRepositoryFallback: d,
        ranked: lFC({
          cloudProjects: n,
          logicalEnvironments: r,
          recentProjects: u,
          recentSelections: [...y, ...p]
        })
      });
    S.status === "apply" && (f.current = !0, a(S.target));
  }, _ = [n, i, r, s, d, a, l, c, u, p], e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = d, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = p, e[10] = g, e[11] = _) : (g = e[10], _ = e[11]), k4C(g, _);
}
function T4C(t, e) {
  return {
    ...t,
    lastSelectedAt: Number.MAX_SAFE_INTEGER - e
  };
}
var E4C = L({
    "use-new-project-default-repo.react.js"() {
      "use strict";

      E(), kd(), Yn(), Ktn(), $4n();
    }
  }),
  ayc,
  op_ = L({
    "glass-projects-create-flow-analytics.js"() {
      "use strict";

      E(), ta(), ayc = class {
        constructor(t, e) {
          this.analyticsService = t, this.opened = {
            claimed: !1
          }, this.dismissed = {
            claimed: !1
          }, this.submitted = {
            claimed: !1
          }, this.created = {
            claimed: !1
          }, this.steps = new Set(), this.fields = new Set(), this.validationReasons = new Set(), this.blockedReasons = new Set(), this.completed = !1, this.now = e.now ?? Date.now, this.createAttemptId = e.createAttemptId ?? xi(), this.startedAtMs = e.startedAtMs ?? this.now(), this.projectCount = e.projectCount;
        }
        markCompleted() {
          this.completed = !0;
        }
        trackFlowOpened(t) {
          this.opened.claimed || (this.opened.claimed = !0, this.analyticsService.trackEvent("glass.projects.create_flow_opened", {
            ...this.flowProps(),
            restoredDraft: t,
            projectCount: this.projectCount
          }));
        }
        trackDismissed(t) {
          this.completed || this.dismissed.claimed || (this.dismissed.claimed = !0, this.analyticsService.trackEvent("glass.projects.create_flow_dismissed", {
            ...this.flowProps(),
            dismissMethod: t
          }));
        }
        trackStepViewed(t) {
          this.steps.has(t) || (this.steps.add(t), this.analyticsService.trackEvent("glass.projects.create_step_viewed", {
            ...this.flowProps(),
            step: t
          }));
        }
        trackFieldCompleted(t) {
          this.fields.has(t) || (this.fields.add(t), this.analyticsService.trackEvent("glass.projects.create_field_completed", {
            ...this.flowProps(),
            field: t
          }));
        }
        trackValidationFailed(t) {
          this.validationReasons.has(t) || (this.validationReasons.add(t), this.analyticsService.trackEvent("glass.projects.create_validation_failed", {
            ...this.flowProps(),
            reason: t,
            field: "workspace"
          }));
        }
        trackBlocked(t) {
          this.blockedReasons.has(t) || (this.blockedReasons.add(t), this.analyticsService.trackEvent("glass.projects.create_blocked", {
            ...this.flowProps(),
            reason: t
          }));
        }
        trackCreateSubmitted(t) {
          this.submitted.claimed || (this.submitted.claimed = !0, this.analyticsService.trackEvent("glass.projects.create_submitted", {
            ...this.flowProps(),
            ...t
          }));
        }
        trackCreated(t) {
          this.created.claimed || (this.created.claimed = !0, this.completed = !0, this.analyticsService.trackEvent("glass.projects.created", {
            ...t,
            createAttemptId: this.createAttemptId
          }));
        }
        flowProps() {
          return {
            createAttemptId: this.createAttemptId,
            durationMs: Math.max(0, this.now() - this.startedAtMs)
          };
        }
      };
    }
  });
import { c as I4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as x4C } from "./react-runtime/react/esm-index-production.js";
function A4C(t) {
  const e = I4C(9),
    {
      analyticsService: n,
      createAttemptId: i,
      createAttemptStartedAtMs: r,
      projectCount: s
    } = t;
  let o;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s ? (o = new ayc(n, {
    createAttemptId: i,
    startedAtMs: r,
    projectCount: s
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o) : o = e[4];
  const a = o,
    l = t.restoredDraft;
  let c, u;
  return e[5] !== a || e[6] !== l ? (c = () => (a.trackFlowOpened(l), () => a.trackDismissed("unmount")), u = [a, l], e[5] = a, e[6] = l, e[7] = c, e[8] = u) : (c = e[7], u = e[8]), x4C(c, u), a;
}
var R4C = L({
  "use-create-project-flow-analytics.react.js"() {
    "use strict";

    E(), op_();
  }
});
import { c as O4s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as P4C, useState as M4C } from "./react-runtime/react/esm-index-production.js";
function ap_(t, e) {
  return {
    canUseCloud: t.status === "available",
    cloudAvailability: t,
    selectedTarget: e
  };
}
function D4C(t, e) {
  return t.status !== e.status ? !1 : "repoUrl" in t && "repoUrl" in e ? t.repoUrl === e.repoUrl : !0;
}
function lp_(t) {
  const e = O4s(6),
    n = Qe(Qbe),
    i = Qe($1);
  let r;
  e[0] !== i.data ? (r = a => i.data.onChange(a), e[0] = i.data, e[1] = r) : r = e[1];
  let s;
  e[2] !== n || e[3] !== t ? (s = () => t ? n.getProjectSiblingSections({
    selectedTarget: pDe(t)
  }).cloudAvailability : cyc.cloudAvailability, e[2] = n, e[3] = t, e[4] = s) : s = e[4];
  let o;
  return e[5] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    isEqual: D4C
  }, e[5] = o) : o = e[5], Lp(r, s, o);
}
function cp_({
  cloudAvailability: t,
  exactGithubRepoAccessCheck: e
}) {
  if (!foc(t)) return t;
  const {
    repoUrl: n
  } = t;
  return e.kind === "resolved" && e.repoUrl === n ? e.cloudAvailability : {
    status: "checking_github_access",
    repoUrl: n
  };
}
function up_(t) {
  return foc(t) ? t.repoUrl : void 0;
}
function dp_(t) {
  const e = O4s(10),
    n = Qe(XS),
    i = Qe($1),
    r = Qe(Lc);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    kind: "idle"
  }, e[0] = s) : s = e[0];
  const [o, a] = M4C(s);
  let l, c;
  if (e[1] !== n || e[2] !== i || e[3] !== r || e[4] !== t ? (l = () => {
    if (t === void 0) return;
    let d = !1;
    const h = new AbortController();
    return l4v({
      backgroundComposerService: n,
      onAccessGranted: p => i.markGithubRepoAccessible(p),
      repoUrl: t,
      signal: h.signal
    }).then(p => {
      d || a({
        kind: "resolved",
        repoUrl: t,
        cloudAvailability: p
      });
    }).catch(p => {
      d || (r.warn("[Glass] Failed to check exact GitHub repo access", p), a({
        kind: "resolved",
        repoUrl: t,
        cloudAvailability: {
          status: "github_access_check_failed",
          repoUrl: t
        }
      }));
    }), () => {
      d = !0, h.abort();
    };
  }, c = [n, i, r, t], e[1] = n, e[2] = i, e[3] = r, e[4] = t, e[5] = l, e[6] = c) : (l = e[5], c = e[6]), P4C(l, c), t === void 0) {
    let d;
    return e[7] === Symbol.for("react.memo_cache_sentinel") ? (d = {
      kind: "idle"
    }, e[7] = d) : d = e[7], d;
  }
  if (o.kind !== "idle" && o.repoUrl === t) return o;
  let u;
  return e[8] !== t ? (u = {
    kind: "checking",
    repoUrl: t
  }, e[8] = t, e[9] = u) : u = e[9], u;
}
function lyc(t) {
  const e = O4s(6),
    n = lp_(t);
  let i;
  e[0] !== n ? (i = up_(n), e[0] = n, e[1] = i) : i = e[1];
  const r = dp_(i);
  let s;
  return e[2] !== r || e[3] !== n || e[4] !== t ? (s = ap_(cp_({
    cloudAvailability: n,
    exactGithubRepoAccessCheck: r
  }), t), e[2] = r, e[3] = n, e[4] = t, e[5] = s) : s = e[5], s;
}
function hp_(t) {
  const e = O4s(9),
    {
      repoUrls: n
    } = G$(t?.header),
    r = t?.header.source === "local" ? t?.header.targetEnvironment : void 0;
  let s;
  e[0] !== r || e[1] !== n ? (s = r?.type === "existing" ? {
    type: "workspace",
    id: r.environment,
    displayName: "",
    repoUrls: n
  } : void 0, e[0] = r, e[1] = n, e[2] = s) : s = e[2];
  const o = s,
    a = lp_(o);
  let l;
  e[3] !== a ? (l = up_(a), e[3] = a, e[4] = l) : l = e[4];
  const c = dp_(l);
  if (!o) return cyc;
  let u;
  return e[5] !== c || e[6] !== a || e[7] !== o ? (u = ap_(cp_({
    cloudAvailability: a,
    exactGithubRepoAccessCheck: c
  }), o), e[5] = c, e[6] = a, e[7] = o, e[8] = u) : u = e[8], u;
}
var cyc,
  FUi = L({
    "use-cloud-eligibility.react.js"() {
      "use strict";

      E(), mI(), xS(), O_(), Cu(), k2t(), mm(), GG(), Yn(), w_(), cyc = {
        canUseCloud: !1,
        cloudAvailability: {
          status: "no_repo"
        },
        selectedTarget: void 0
      };
    }
  });
import { c as N4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as L4C } from "./react-runtime/react/esm-index-production.js";
function O4C(t) {
  const e = N4C(17);
  let n, i, r;
  e[0] !== t ? ({
    analyticsSlot: i,
    createAttemptId: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = Qe(Zr),
    o = Qe(hEe),
    a = Qe(Lc),
    l = Qe(el),
    c = PUi(n);
  let u, d;
  e[4] !== o ? (u = () => () => o.resetHandoffBusy(), d = [o], e[4] = o, e[5] = u, e[6] = d) : (u = e[5], d = e[6]), L4C(u, d);
  const {
    connect: h
  } = c;
  let p;
  e[7] !== s || e[8] !== i || e[9] !== h || e[10] !== r || e[11] !== a || e[12] !== l ? (p = () => {
    s.trackEvent("glass.new_project.connect_github_clicked", r === void 0 ? {
      slot: i
    } : {
      slot: i,
      createAttemptId: r
    }), h().catch(_ => {
      a.error(`[GithubConnectLauncher:${i}] Failed to start GitHub connect flow:`, _), l.notify({
        severity: ii.Error,
        message: pp_,
        toastDurationMs: 6e3,
        closeNotificationOnToastDismiss: !0
      });
    });
  }, e[7] = s, e[8] = i, e[9] = h, e[10] = r, e[11] = a, e[12] = l, e[13] = p) : p = e[13];
  const f = p;
  let g;
  return e[14] !== c || e[15] !== f ? (g = {
    ...c,
    launch: f
  }, e[14] = c, e[15] = f, e[16] = g) : g = e[16], g;
}
var pp_,
  F4C = L({
    "use-github-connect-launcher.react.js"() {
      "use strict";

      E(), Ss(), aYe(), Cu(), xc(), MUi(), Yn(), pp_ = "Could not start the GitHub connection. Please try again.";
    }
  });
import { c as B4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as U4C, useRef as j4C } from "./react-runtime/react/esm-index-production.js";