function UQt({
  hideMaxToggle: t,
  isLocalMode: e,
  isMaxModeRequired: n,
  shouldConfirmMaxMode: i
}) {
  let r;
  return e ? r = {
    kind: "hidden"
  } : n ? r = {
    kind: "disabled",
    maxModeToggleDisabled: !0,
    maxModeToggleDisabledTooltip: jNg
  } : r = {
    kind: "enabled"
  }, {
    hideMaxToggle: t || e,
    toggle: r,
    maxModeActionMode: i ? "deferred" : "immediate"
  };
}
function hLi(t) {
  return t?.type === "selected-model-parameters-flat" || t?.type === "selected-model-parameters-submenu";
}
function LNg(t) {
  return t === "treatment";
}
function ONg(t, e, n, i) {
  const r = e.find(a => a.id === n)?.value;
  if (r === void 0 || i?.hideFalse === !0 && r === "false") return;
  const s = t.parameterDefinitions.find(a => a.id === n);
  if (s === void 0) return;
  const o = [...(s.parameterType?.enumParameter?.values ?? []), ...(s.parameterType?.booleanParameter?.values ?? [])].find(a => a.value === r);
  return o?.displayName !== void 0 && o.displayName.trim() !== "" ? o.displayName : r === "true" ? s.name : r;
}
function H30({
  selection: t,
  models: e,
  maxMode: n
}) {
  const i = e.find(l => l.name === t.modelId);
  if (i === void 0) return;
  const r = _we(i, t.parameters, n),
    s = ["effort", "reasoning"].map(l => ONg(i, r, l)).find(l => l !== void 0),
    o = ONg(i, r, "fast", {
      hideFalse: !0
    }),
    a = [s, o].filter(l => l !== void 0);
  return a.length > 0 ? a.join(" ") : void 0;
}
function FNg({
  active: t,
  compactModelIds: e
}) {
  return t ? {
    type: "selected-model-parameters-submenu",
    compactTrigger: {
      modelIds: e,
      formatLabel: H30
    }
  } : {
    type: "default"
  };
}
function BNg(t, e) {
  if (e === void 0) return;
  const n = e.isPriorityOtherModel === void 0 ? void 0 : t.filter(i => e.isPriorityOtherModel?.(i) === !0).map(i => i.name);
  return {
    promotedModelIds: t.filter(i => e.isPromoted(i)).map(i => i.name),
    promotedSectionTitle: e.promotedSectionTitle,
    otherModelsSectionTitle: e.otherModelsSectionTitle,
    selectedOtherModelsBehavior: e.selectedOtherModelsBehavior,
    mergeLeadingIntoPromotedSection: e.mergeLeadingIntoPromotedSection,
    priorityOtherModelIds: n,
    groupPinnedModelsWithDrawer: e.groupPinnedModelsWithDrawer,
    promotedSectionUsageLabel: e.promotedSectionUsageLabel,
    otherModelsSectionUsageLabel: e.otherModelsSectionUsageLabel
  };
}
function W30(t, e) {
  if (e !== void 0) return t.filter(n => e(n)).map(n => n.name);
}
function UNg(t, e) {
  return (e === !0 ? t.tooltipDataForMaxMode ?? t.tooltipData : t.tooltipData)?.markdownContent;
}
var P6l,
  M6l,
  jNg,
  Kle = L({
    "modelPickerProductPolicy.js"() {
      "use strict";

      E(), Rt(), P6l = "More models are only available on paid plans.", M6l = "Upgrade to Pro", jNg = "Max mode is required for cloud agents.";
    }
  });
function $Ng({
  isRestrictedModelPicker: t = () => !1
}) {
  const e = as(),
    n = xC(e.effortFirstModelPickerAssignmentService.variant),
    i = xEl("model_picker_experiments", "effort_first_compact_model_ids"),
    r = vt(() => LNg(n())),
    s = vt(() => FNg({
      active: r() && !t(),
      compactModelIds: i()
    }));
  return {
    isEffortFirstActive: r,
    presentation: s
  };
}
var HNg = L({
  "effortFirstPicker.js"() {
    "use strict";

    E(), _i(), Xk(), c5(), Vo(), Kle();
  }
});
function D6l(t) {
  switch (t) {
    case "composer_2_5_fast":
      return WNg;
    case "composer_2_5":
      return GNg;
    case "grok_4_6":
      return qNg;
    case "control":
      return N6l;
    default:
      return N6l;
  }
}
var N6l,
  WNg,
  GNg,
  qNg,
  zNg = L({
    "freeUserLockedModel.js"() {
      "use strict";

      E(), N6l = {
        modelId: "default",
        parameters: [],
        legacyModelName: "default",
        displayName: "Auto",
        maxMode: !1
      }, WNg = {
        modelId: "composer-2.5",
        parameters: [{
          id: "fast",
          value: "true"
        }],
        legacyModelName: "composer-2.5-fast",
        displayName: "Composer 2.5 Fast",
        maxMode: !1
      }, GNg = {
        modelId: "composer-2.5",
        parameters: [{
          id: "fast",
          value: "false"
        }],
        legacyModelName: "composer-2.5",
        displayName: "Composer 2.5",
        maxMode: !1
      }, qNg = {
        modelId: "grok-4.6",
        parameters: [{
          id: "effort",
          value: "medium"
        }, {
          id: "fast",
          value: "false"
        }],
        legacyModelName: "cursor-grok-4.6-medium",
        displayName: "Cursor Grok 4.6 Medium",
        maxMode: !1
      };
    }
  });
function VNg(t, e) {
  const n = t.filter(o => o.name !== "default"),
    r = e.map(o => n.find(a => a.name === o || a.variants.some(l => l.legacySlug === o))).find(o => o !== void 0) ?? n[0];
  if (r === void 0) return;
  const s = r.variants[0];
  return {
    modelId: r.name,
    legacyModelName: s?.legacySlug ?? r.name,
    parameters: s?.parameterValues ?? []
  };
}
function G30(t, e) {
  const n = e?.selectedModels ?? [];
  if (n.length !== 1) return !1;
  const i = n[0];
  if (i?.modelId !== t.modelId) return !1;
  const r = i.parameters ?? [];
  return r.length === t.parameters.length && t.parameters.every(s => r.some(o => o.id === s.id && o.value === s.value));
}
function KNg(t) {
  return !G30(t.selection, t.currentModelConfig);
}
function u0s(t) {
  return {
    modelName: t.legacyModelName,
    selectedModels: [{
      modelId: t.modelId,
      parameters: t.parameters.map(e => ({
        id: e.id,
        value: e.value
      }))
    }]
  };
}
var L6l = L({
  "expressModelPickerConfig.js"() {
    "use strict";

    E();
  }
});
function YNg({
  membershipType: t,
  hasResolvedTeamMembership: e,
  teamId: n
}) {
  return t === Ur.FREE && e && n === void 0;
}
function XNg({
  group: t,
  isConfirmedFreeUser: e,
  isStatsigIdentityReady: n
}) {
  return e && n && t === "treatment";
}
function QNg({
  isAuthSettling: t,
  isPotentiallyFreeUserModelPickerLocked: e,
  isFreeUserMembershipConfirmedToAllowFullPicker: n,
  isRestrictedModelPicker: i
}) {
  return !t && !i && (!e || n);
}
function q30(t) {
  return {
    ...u0s(t),
    maxMode: !1
  };
}
function ZNg({
  selection: t,
  shouldApplySelection: e,
  shouldDisableStaleMaxMode: n,
  shouldLockMaxMode: i
}) {
  if (e) return i ? u0s(t) : q30(t);
  if (n && !i) return {
    maxMode: !1
  };
}
var JNg = L({
    "freeUserComposerGrokPicker.js"() {
      "use strict";

      E(), Hm(), L6l();
    }
  }),
  pLi = L({
    "LockedModelPicker.css"() {}
  });
import { useEffect as z30, useRef as V30, useState as K30 } from "./react-runtime/react/esm-index-production.js";
import { jsx as Xct, jsxs as d0s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Y30({
  onCloseComplete: t
}) {
  const {
      isMounted: e
    } = nFe(),
    n = V30(e);
  return z30(() => {
    const i = n.current;
    n.current = e, i && !e && t();
  }, [e, t]), null;
}
function X30({
  displayName: t,
  showLockIcon: e,
  triggerStyle: n,
  triggerTextClassName: i,
  triggerSize: r
}) {
  const {
    getTriggerProps: s
  } = Cl.useContext();
  return d0s(Fn, {
    className: "ui-model-picker__trigger ui-model-picker__trigger--locked",
    rootStyle: n,
    size: r ?? "sm",
    variant: "ghost",
    ...s(),
    children: [Xct(V6, {
      className: pi("ui-model-picker__trigger-text", i),
      children: t
    }), e && Xct($t, {
      className: "ui-model-picker__trigger-lock",
      name: "lock",
      size: 9
    })]
  });
}
function O6l({
  onUpgradeClick: t,
  placement: e,
  open: n,
  onOpenChange: i,
  onCloseComplete: r,
  displayName: s,
  title: o = "Upgrade to unlock more models",
  subtitle: a = P6l,
  buttonLabel: l = M6l,
  showLockIcon: c = !0,
  triggerStyle: u,
  triggerTextClassName: d,
  triggerSize: h
}) {
  const [p, f] = K30(!1),
    g = n !== void 0,
    _ = g ? n : p,
    b = S => {
      g || f(S), i?.(S);
    },
    y = () => {
      b(!1), t();
    };
  return d0s(Cl, {
    offset: 8,
    onOpenChange: b,
    open: _,
    placement: e ?? "top-start",
    children: [r !== void 0 && Xct(Y30, {
      onCloseComplete: r
    }), Xct(X30, {
      displayName: s ?? "Auto",
      showLockIcon: c,
      triggerSize: h,
      triggerStyle: u,
      triggerTextClassName: d
    }), Xct(Cl.Content, {
      "aria-label": "Upgrade plan",
      className: "ui-model-picker__menu ui-model-picker__menu--locked",
      "data-testid": "model-picker-menu",
      returnFocus: r !== void 0 ? !1 : void 0,
      size: "sm",
      children: d0s("div", {
        className: "ui-model-picker__locked-content",
        children: [d0s("div", {
          className: "ui-model-picker__locked-copy",
          children: [Xct("div", {
            className: "ui-model-picker__locked-title",
            children: o
          }), Xct("div", {
            className: "ui-model-picker__locked-subtitle",
            children: a
          })]
        }), Xct("div", {
          className: "ui-model-picker__locked-actions",
          children: Xct(Fn, {
            onClick: y,
            rounded: !0,
            size: "md",
            tone: "monochrome",
            variant: "primary",
            children: l
          })
        })]
      })
    })]
  });
}
var F6l = L({
  "LockedModelPicker.react.js"() {
    "use strict";

    E(), Rt(), Kle(), pLi();
  }
});
function U3n(t, e, n, i) {
  const r = s => ({
    action: s,
    pickerSource: e,
    useModelParameters: !0
  });
  switch (n.kind) {
    case "modelSelected":
      {
        t.trackEvent("model_picker.interaction", {
          ...r("model_selected"),
          modelId: n.modelId,
          parameters: JSON.stringify(n.parameters)
        }), i !== void 0 && n.previousModelId !== void 0 && t.trackEvent("composer.model_selected", {
          fromModel: n.previousModelId,
          toModel: n.modelId,
          maxMode: i.maxMode,
          chatGenerationUUID: i.chatGenerationUUID
        });
        break;
      }
    case "variantSelected":
      t.trackEvent("model_picker.interaction", {
        ...r("variant_selected"),
        modelId: n.modelId,
        parameterId: n.parameterId,
        value: n.value
      });
      break;
    case "toggleChanged":
      t.trackEvent("model_picker.interaction", {
        ...r("toggle_changed"),
        toggle: n.toggle === "multiModel" ? "multi_model" : n.toggle,
        enabled: n.enabled
      });
      break;
    case "modelOptionsOpened":
      t.trackEvent("model_picker.interaction", {
        ...r("model_edit_clicked"),
        modelId: n.modelId
      });
      break;
    case "modelParametersReset":
      t.trackEvent("model_picker.interaction", {
        ...r("model_reset_clicked"),
        modelId: n.modelId
      });
      break;
    case "viewChanged":
      t.trackEvent("model_picker.interaction", {
        ...r("view_transition"),
        fromView: n.from,
        toView: n.to
      });
      break;
    case "addModelsRequested":
      t.trackEvent("model_picker.interaction", r("add_models_clicked"));
      break;
    case "showAllModelsRequested":
      t.trackEvent("model_picker.interaction", r("show_all_models_clicked"));
      break;
    case "searchStarted":
      t.trackEvent("model_picker.interaction", r("search_started"));
      break;
    case "viewPricingRequested":
      t.trackEvent("model_picker.interaction", r("view_pricing_clicked"));
      break;
    case "maxModeConfirmed":
      t.trackEvent("model_picker.interaction", r("max_mode_confirmed"));
      break;
    case "maxModeConfirmationCancelled":
      t.trackEvent("model_picker.interaction", r("max_mode_confirmation_cancelled"));
      break;
    case "otherModelsExpandedChanged":
      t.trackEvent("model_picker.interaction", {
        ...r("other_models_toggled"),
        expanded: n.expanded
      });
      break;
    default:
      {
        const s = n;
      }
  }
}
var j3n = L({
  "modelPickerAnalytics.js"() {
    "use strict";

    E();
  }
});
function jQt(t) {
  const e = new Map();
  for (const i of t) {
    const r = e.get(i.modelId);
    r ? r.count++ : e.set(i.modelId, {
      count: 1,
      parameters: i.parameters
    });
  }
  const n = [];
  for (const [i, r] of e) n.push({
    modelId: i,
    count: r.count,
    parameters: r.parameters
  });
  return n;
}
function $Qt(t) {
  const e = [];
  for (const n of t) for (let i = 0; i < n.count; i++) e.push({
    modelId: n.modelId,
    parameters: n.parameters
  });
  return e;
}
function eLg(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      r = e[n];
    if (!i || !r || i.modelId !== r.modelId || i.count !== r.count || i.parameters.length !== r.parameters.length) return !1;
    for (let s = 0; s < i.parameters.length; s++) {
      const o = i.parameters[s],
        a = r.parameters[s];
      if (!o || !a || o.id !== a.id || o.value !== a.value) return !1;
    }
  }
  return !0;
}
function tLg(t, e, n = !1) {
  if (t.length !== e.length) return !1;
  for (let i = 0; i < t.length; i++) if (t[i]?.name !== e[i]?.name || t[i]?.defaultOn !== e[i]?.defaultOn || n && i === 0 && t[i]?.clientDisplayName !== e[i]?.clientDisplayName) return !1;
  return !0;
}
function nLg(t, e, n, i, r) {
  if (i?.has(t)) return [];
  const s = n(t) ?? [],
    o = e.find(a => a.name === t);
  return o ? _we(o, s, r ?? !1) : s;
}
function $3n(t, e, n, i = !0) {
  return t.filter(r => !i || r.name !== "default").map(r => {
    let s = r.defaultOn;
    return e.includes(r.name) ? s = !0 : n.includes(r.name) && (s = !1), s !== r.defaultOn ? {
      ...r,
      defaultOn: s
    } : r;
  });
}
function Q30(t) {
  return t.slice();
}
function h0s(t) {
  return t.vendor?.id === yvn.CURSOR;
}
function iLg(t) {
  return t.name === mLg;
}
function Z30(t) {
  return t.name === "composer-2.5";
}
function J30(t, e) {
  return t.some(n => iLg(n) && n.defaultOn !== !1 && n.namedModelSectionIndex !== void 0 && (e === void 0 || e(n)));
}
function eN0(t, e) {
  return t.some(n => h0s(n) && n.defaultOn !== !1 && n.namedModelSectionIndex !== void 0 && (e === void 0 || e(n)));
}
function rLg(t) {
  const e = t.namedModelsViewConfig,
    n = t.routedModelViewConfig,
    i = e?.namedViewToRoutedModelViewButton !== void 0 || n?.routedModelViewToNamedViewButton !== void 0,
    r = n?.hideRoutedModelView === !0 || e?.namedViewToRoutedModelViewToggle !== void 0 || e?.namedViewToRoutedModelViewNoButton !== void 0 && n?.routedModelViewToNamedViewToggle !== void 0;
  return !i && r;
}
function sLg(t, e, n) {
  return eN0(t, n) && rLg(e);
}
function oLg(t, e, n) {
  return J30(t, n) && rLg(e);
}
function mLi(t) {
  return t === "grouped_auto_expand";
}
function aLg(t) {
  return t === "show_labels";
}
function lLg(t) {
  return t === "grok_primary" || t === "pinned_selection" || mLi(t);
}
function cLg(t) {
  return t.membershipType === Ur.FREE ? !1 : kTi(t);
}
function B6l(t) {
  return t.thirdPartyPercentUsed !== void 0 && t.firstPartyPercentUsed !== void 0 && t.thirdPartyPercentUsed >= fLg && t.firstPartyPercentUsed <= gLg;
}
function tN0(t) {
  return t > 0 && t < 1 ? 1 : Math.round(Math.min(Math.max(t, 0), 100));
}
function uLg(t) {
  return `${tN0(t)}% used`;
}
function dLg(t, e) {
  return e.firstPartyPercentUsed === void 0 || e.thirdPartyPercentUsed === void 0 ? t : {
    ...t,
    promotedSectionUsageLabel: uLg(e.firstPartyPercentUsed),
    otherModelsSectionUsageLabel: uLg(e.thirdPartyPercentUsed)
  };
}
function hLg(t) {
  return dLg(p0s, t);
}
function pLg(t) {
  return B6l(t) ? dLg(gLi, t) : gLi;
}
function nN0(t) {
  return [...t].sort((e, n) => {
    const i = e,
      r = n,
      s = i.backgroundComposerSortOrder !== void 0,
      o = r.backgroundComposerSortOrder !== void 0;
    return s && o ? i.backgroundComposerSortOrder - r.backgroundComposerSortOrder : s !== o ? s ? -1 : 1 : 0;
  });
}
function iN0(t) {
  return t.isRecommendedForBackgroundComposer === !0;
}
var fLi,
  U6l,
  YJ,
  mLg,
  j6l,
  $6l,
  p0s,
  gLi,
  H6l,
  fLg,
  gLg,
  sKe = L({
    "modelPickerUtils.js"() {
      "use strict";

      E(), Rt(), cM(), Hm(), fLi = 4, U6l = 8, YJ = "use-chat-model", mLg = "grok-4.5", j6l = "model_picker_usage_display_2026_08", $6l = {
        isPromoted: h0s,
        promotedSectionTitle: "Cursor Models",
        otherModelsSectionTitle: "Other Models",
        selectedOtherModelsBehavior: "pin-above-drawer"
      }, p0s = {
        isPromoted: h0s,
        promotedSectionTitle: "Cursor Models",
        otherModelsSectionTitle: "Other Models",
        selectedOtherModelsBehavior: "auto-expand"
      }, gLi = {
        isPromoted: h0s,
        promotedSectionTitle: "Cursor Models",
        otherModelsSectionTitle: "Other Models",
        selectedOtherModelsBehavior: "flat"
      }, H6l = {
        isPromoted: iLg,
        otherModelsSectionTitle: "More models",
        selectedOtherModelsBehavior: "pin-above-drawer",
        mergeLeadingIntoPromotedSection: !0,
        isPriorityOtherModel: Z30,
        groupPinnedModelsWithDrawer: !0
      }, fLg = 90, gLg = 80;
    }
  });
function m0s(t) {
  return Lh(t, "confirmedModelDialogueKeys");
}
function f0s(t, e) {
  const n = m0s(t);
  n.includes(e) || gg(t, "confirmedModelDialogueKeys", [...n, e]);
}
function vLg(t, e) {
  return Lh(t, "shownPostPickerModelWarningKeysByConversation")[e] ?? [];
}
function _Lg(t, {
  conversationId: e,
  warningKey: n
}) {
  const i = Lh(t, "shownPostPickerModelWarningKeysByConversation"),
    r = i[e] ?? [];
  if (r.includes(n)) return;
  const o = Object.entries(i).filter(([a]) => a !== e).slice(-(bLg - 1));
  gg(t, "shownPostPickerModelWarningKeysByConversation", Object.fromEntries([...o, [e, [...r, n]]]));
}
var bLg,
  vLi = L({
    "modelDialogueStorage.js"() {
      "use strict";

      E(), wu(), bLg = 100;
    }
  });
import { jsx as _Li, jsxs as rN0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yLg({
  onDismiss: t,
  viewModel: e,
  wrapAction: n
}) {
  const i = () => {
      t?.(), e.onGetMoreUsage();
    },
    r = _Li(Fn, {
      onClick: s => {
        s.stopPropagation(), i();
      },
      size: "md",
      tone: "monochrome",
      variant: "primary",
      children: e.ctaLabel
    });
  return rN0("div", {
    className: "vscode-model-picker__limit-hit",
    children: [_Li("div", {
      className: "vscode-model-picker__limit-hit-header",
      children: _Li("h3", {
        className: "vscode-model-picker__limit-hit-title",
        children: e.title
      })
    }), _Li("p", {
      className: "vscode-model-picker__limit-hit-description",
      children: e.description
    }), _Li("div", {
      className: "vscode-model-picker__limit-hit-footer",
      children: n === void 0 ? r : n(r, i)
    })]
  });
}
var sN0 = L({
  "VscodeLimitHitPickerContent.react.js"() {
    "use strict";

    E(), Rt(), pLi();
  }
});
import { useEffect as oN0, useRef as aN0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as HQt, jsxs as bLi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SLg({
  onCancelMaxMode: t,
  onConfirmMaxMode: e,
  onInteraction: n,
  onMaxModeConfirmed: i,
  onViewPricing: r
}) {
  const s = aN0(null);
  oN0(() => {
    s.current?.focus();
  }, []);
  const o = () => {
      e() && (i?.(), n?.({
        kind: "maxModeConfirmed"
      }));
    },
    a = () => {
      t(), n?.({
        kind: "maxModeConfirmationCancelled"
      });
    };
  return bLi("div", {
    "aria-label": "Enable MAX Mode",
    className: "vscode-model-picker__max-confirm",
    onKeyDown: c => {
      if (!c.repeat) if (c.key === "Enter") {
        if (c.target instanceof HTMLElement && c.target.closest('button, a, [role="button"]')) return;
        o();
      } else (c.key === "Backspace" || c.key === "Escape") && a();
    },
    ref: s,
    role: "dialog",
    tabIndex: -1,
    children: [bLi("div", {
      className: "vscode-model-picker__max-confirm-header",
      children: [HQt("button", {
        "aria-label": "Go back",
        className: "vscode-model-picker__max-confirm-back",
        onClick: a,
        type: "button",
        children: HQt($t, {
          name: "arrow-left",
          size: "lg"
        })
      }), HQt("div", {
        className: "vscode-model-picker__max-confirm-badge",
        children: HQt("span", {
          className: "vscode-model-picker__max-confirm-badge-text",
          children: "MAX MODE"
        })
      })]
    }), bLi("div", {
      className: "vscode-model-picker__max-confirm-body",
      children: ["Maxes out context windows and tool calls. For advanced users that are cost insensitive.", HQt("br", {}), "Billed at API-pricing."]
    }), bLi("div", {
      className: "vscode-model-picker__max-confirm-footer",
      children: [HQt(Fn, {
        className: "vscode-model-picker__max-confirm-enable-btn",
        onClick: o,
        size: "sm",
        variant: "primary",
        children: "Enable MAX Mode"
      }), r ? bLi("button", {
        className: "vscode-model-picker__max-confirm-pricing-btn",
        onClick: () => {
          r(), n?.({
            kind: "viewPricingRequested"
          });
        },
        type: "button",
        children: ["View Pricing ", HQt($t, {
          name: "arrow-right-up",
          size: "sm"
        })]
      }) : null]
    })]
  });
}
var lN0 = L({
  "VscodeMaxModeConfirmationContent.react.js"() {
    "use strict";

    E(), Rt(), pLi();
  }
});
import { useMemo as cN0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as hN } from "./react-runtime/react/esm-jsx-runtime-production.js";
function W6l({
  children: t,
  embedded: e,
  width: n
}) {
  return e ? t : hN(Cl.Content, {
    "aria-label": "Model selection",
    "data-testid": "model-picker-menu",
    maxHeight: 320,
    maxWidth: n,
    minWidth: n,
    children: t
  });
}
function uN0({
  viewModel: t
}) {
  const {
    setIsOpen: e
  } = Cl.useLayerContext();
  return hN(yLg, {
    onDismiss: () => {
      e(!1);
    },
    viewModel: t
  });
}
function kLg({
  onUpgradeClick: t
}) {
  return hN("div", {
    className: "vscode-model-picker__free-footer",
    children: hN(Cl.Item, {
      onSelect: t,
      children: hN("div", {
        className: "vscode-model-picker__free-footer-content",
        children: hN(Fn, {
          className: "vscode-model-picker__free-footer-button",
          size: "sm",
          variant: "primary",
          children: M6l
        })
      })
    })
  });
}
function dN0({
  viewModel: t
}) {
  const {
    close: e
  } = UAp();
  return hN(yLg, {
    onDismiss: e,
    viewModel: t,
    wrapAction: (n, i) => hN(mn.Item, {
      onSelect: i,
      children: n
    })
  });
}
function hN0({
  experimentalModelToggle: t,
  limitHitViewModel: e,
  onInteraction: n,
  onMaxModeConfirmed: i,
  onViewPricing: r
}) {
  const s = dDa(),
    o = cN0(() => t === void 0 ? [] : [{
      id: "use-experimental-model",
      label: WQt,
      checked: t.enabled,
      onCheckedChange: t.onEnabledChange
    }], [t]);
  return t?.enabled === !0 ? hN(iX.CompactContent, {
    panel: {
      "aria-label": "Model selection",
      content: hN(mn.SwitchItem, {
        checked: !0,
        "data-testid": "use-experimental-model-toggle",
        label: WQt,
        onChange: () => t.onEnabledChange(!1),
        children: WQt
      })
    }
  }) : e !== void 0 ? hN(iX.CompactContent, {
    panel: {
      "aria-label": "Model selection",
      width: G6l,
      content: hN(dN0, {
        viewModel: e
      })
    }
  }) : s.status === "pending" ? hN(iX.CompactContent, {
    panel: {
      "aria-label": "Model selection",
      width: G6l,
      trapFocus: !0,
      content: hN(SLg, {
        onCancelMaxMode: () => s.cancel(),
        onConfirmMaxMode: () => s.confirm(),
        onInteraction: n,
        onMaxModeConfirmed: i,
        onViewPricing: r
      })
    }
  }) : hN(iX.CompactContent, {
    flyoutControls: o
  });
}
function yLi({
  embedded: t = !1,
  experimentalModelToggle: e,
  freeUserPolicy: n,
  limitHitViewModel: i,
  menuPresentation: r,
  onInteraction: s,
  onMaxModeConfirmed: o,
  onViewPricing: a,
  presentation: l
}) {
  const c = dDa();
  if (r === "selected-model-parameters-submenu") return hN(hN0, {
    experimentalModelToggle: e,
    limitHitViewModel: i,
    onInteraction: s,
    onMaxModeConfirmed: o,
    onViewPricing: a
  });
  const u = () => {
      c.status === "pending" && c.cancel();
    },
    d = () => c.status === "pending" ? c.confirm() : !1,
    h = () => {
      (n?.kind === "locked" || n?.kind === "models-disabled") && n.onUpgradeClick();
    },
    p = () => {
      e !== void 0 && e.onEnabledChange(!e.enabled);
    },
    f = e === void 0 ? null : hN(iX.Control, {
      id: "use-experimental-model",
      searchText: WQt,
      children: hN(Cl.SwitchItem, {
        checked: e.enabled,
        "data-testid": "use-experimental-model-toggle",
        label: WQt,
        onChange: p,
        children: WQt
      })
    }, "use-experimental-model");
  if (e?.enabled === !0) return hN(iX.ControlsContent, {
    children: f
  });
  if (i !== void 0) return hN(W6l, {
    embedded: t,
    width: 320,
    children: hN(uN0, {
      viewModel: i
    })
  });
  if (c.status === "pending") return hN(W6l, {
    embedded: t,
    width: 320,
    children: hN(SLg, {
      onCancelMaxMode: u,
      onConfirmMaxMode: d,
      onInteraction: s,
      onMaxModeConfirmed: o,
      onViewPricing: a
    })
  });
  if (n?.kind === "locked") return hN(W6l, {
    embedded: t,
    width: 230,
    children: hN(kLg, {
      onUpgradeClick: h
    })
  });
  const g = [f, n?.kind === "models-disabled" ? hN(iX.Footer, {
    children: hN(kLg, {
      onUpgradeClick: h
    })
  }, "free-user-upgrade") : null];
  return l?.type === "selected-model-parameters-flat" ? hN(iX.SelectedModelParametersContent, {
    children: g
  }) : l?.type === "selected-model-parameters-submenu" ? hN(iX.SelectedModelParametersSubmenuContent, {
    children: g
  }) : hN(iX.Content, {
    children: g
  });
}
var WQt,
  G6l,
  SLi = L({
    "VscodeModelPickerProductContent.react.js"() {
      "use strict";

      E(), Rt(), Kle(), sN0(), lN0(), pLi(), WQt = "Use Latest Training Model", G6l = 320;
    }
  });
import { memo as wLg, useCallback as CLg, useEffect as pN0, useRef as TLg, useState as mN0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as XJ, jsxs as fN0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gN0(t, e) {
  if (!t.startsWith(`${e} `) || /[<>]/.test(t)) return;
  const n = t.slice(e.length + 1).trim();
  return n.length === 0 ? void 0 : {
    name: e,
    detail: n
  };
}
function vN0(t, e, n, i) {
  if (t.length === 0) return "Select model";
  const r = t[0];
  if (r === void 0) return "Select model";
  const s = t.reduce((a, l) => a + (l.count ?? 1), 0),
    o = n ? RHt(r, e) : R0n(r, e, i);
  return s <= 1 ? o : `${o} + ${s - 1}`;
}
var q6l,
  H3n,
  kLi = L({
    "VscodeModelPickerProductTrigger.react.js"() {
      "use strict";

      E(), Rt(), pLi(), q6l = wLg(function ({
        displayName: e,
        inheritColor: n = !1,
        stylexStyles: i
      }) {
        return XJ(V6, {
          className: n ? "vscode-model-picker__trigger-markdown vscode-model-picker__trigger-markdown--inherit" : "vscode-model-picker__trigger-markdown",
          singleLine: !0,
          stylexStyles: [CNa(), i],
          children: e
        });
      }), H3n = wLg(function ({
        appearance: e = "default",
        buttonVariant: n = "ghost",
        chevronSize: i = 9,
        displayNameOverride: r,
        freeUserPolicy: s,
        isMaxMode: o,
        loading: a = !1,
        modelPickerNudge: l,
        models: c,
        onMarkNudgeAsSeen: u,
        open: d = !1,
        ref: h,
        selections: p,
        rounded: f,
        showChevron: g = !0,
        showMaxBadge: _ = !1,
        showNewModelsDot: b = !1,
        showTriggerAlertIcon: y = !1,
        size: S = "sm",
        splitVariantDetail: k = !1,
        tooltipPlacement: w = "bottom",
        tooltipShortcut: T,
        tooltipShortcutRows: I,
        tooltipTitle: A,
        triggerAlertLabel: P,
        triggerProps: M,
        triggerStyle: N,
        triggerTextStyle: O,
        useBaseModelDisplayName: U = !1
      }) {
        const j = s?.kind === "models-disabled",
          $ = P?.trim(),
          H = y || $ !== void 0 && $.length > 0,
          W = a ? "Loading models" : r ?? vN0(p, c, U, o),
          z = $ !== void 0 && $.length > 0 ? $ : j ? "Auto" : W,
          K = _ && o && !j && !H,
          G = b && !j && !H,
          Y = p[0],
          Q = k && z === W && l === void 0 && Y !== void 0 ? gN0(W, RHt(Y, c)) : void 0,
          X = Q ? `${W}${K ? " MAX" : ""}` : void 0,
          ee = TLg(d),
          te = TLg(!1);
        pN0(() => {
          const pe = ee.current;
          ee.current = d, !pe && d && (te.current = l !== void 0 && l.length > 0), pe && !d && te.current && u && (u(), te.current = !1);
        }, [l, u, d]);
        const ie = e === "prompt" ? "vscode-model-picker__trigger--prompt" : e === "input-shell" ? "vscode-model-picker__trigger--input-shell" : void 0,
          [re, se] = mN0(!1),
          oe = M?.onPointerMove,
          le = M?.onPointerLeave,
          ce = CLg(pe => {
            oe?.(pe), se(!0);
          }, [oe]),
          ae = CLg(pe => {
            le?.(pe), se(!1);
          }, [le]),
          de = fN0(Fn, {
            "aria-busy": a || void 0,
            "aria-label": X,
            className: pi("vscode-model-picker__trigger", ie),
            ref: h,
            ...M,
            "data-pointer-hover-intent": re ? !0 : void 0,
            onPointerLeave: ae,
            onPointerMove: ce,
            rootStyle: [wNa(e), N],
            rounded: f,
            size: S,
            variant: n,
            children: [H ? XJ($t, {
              "aria-hidden": !0,
              className: "vscode-model-picker__trigger-alert",
              color: "red",
              name: "exclamation-triangle",
              size: 12
            }) : null, G ? XJ("span", {
              "aria-hidden": !0,
              className: "vscode-model-picker__trigger-new-models-dot",
              "data-testid": "model-picker-new-models-dot"
            }) : null, a ? XJ($t, {
              "aria-hidden": !0,
              className: "vscode-model-picker__trigger-loading",
              modifier: "spin",
              name: "loading",
              size: 12
            }) : null, XJ("span", {
              className: pi("vscode-model-picker__trigger-text", e === "input-shell" && "vscode-model-picker__trigger-text--input-shell"),
              children: XJ(q6l, {
                displayName: Q?.name ?? z,
                inheritColor: !0,
                stylexStyles: O
              }, Q?.name ?? z)
            }), Q ? XJ("span", {
              className: "vscode-model-picker__trigger-variant-suffix",
              children: XJ(q6l, {
                displayName: Q.detail
              }, Q.detail)
            }) : null, K ? XJ("span", {
              className: "vscode-model-picker__trigger-max-badge",
              children: XJ("span", {
                className: "vscode-model-picker__trigger-max-badge-text",
                children: "MAX"
              })
            }) : null, l && !j && !H ? XJ("span", {
              children: XJ(V6, {
                className: "vscode-model-picker__trigger-markdown",
                stylexStyles: CNa(),
                children: l
              })
            }) : null, j && !H ? XJ($t, {
              className: "vscode-model-picker__trigger-lock",
              name: "lock",
              size: i
            }) : null, g ? XJ($t, {
              className: pi("vscode-model-picker__trigger-chevron", e === "input-shell" && "vscode-model-picker__trigger-chevron--input-shell"),
              name: "chevron-down",
              size: i
            }) : null]
          });
        if (!A && !T && !I?.length) return de;
        const ue = I?.length ? XJ(to, {
          shortcutRows: I,
          title: A
        }) : T ? XJ(to, {
          shortcut: T,
          title: A
        }) : XJ(to, {
          title: A
        });
        return XJ(Cs, {
          content: ue,
          offset: 6,
          placement: w,
          sameAxisOnly: !0,
          children: de
        });
      });
    }
  });
import { useCallback as ELg, useEffect as z6l, useRef as _N0, useState as V6l } from "./react-runtime/react/esm-index-production.js";
import { jsx as g0s } from "./react-runtime/react/esm-jsx-runtime-production.js";