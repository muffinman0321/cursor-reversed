function eZp(e) {
  switch (e) {
    case "composer_2_5_fast":
      return V9y;
    case "composer_2_5":
      return q9y;
    case "grok_4_6":
      return z9y;
    case "control":
      return JXp;
    default:
      return JXp;
  }
}
I();
function K9y(e, t) {
  const n = e.filter(o => o.name !== "default"),
    r = t.map(o => n.find(a => a.name === o || a.variants.some(c => c.legacySlug === o))).find(o => o !== void 0) ?? n[0];
  if (r === void 0) return;
  const s = r.variants[0];
  return {
    modelId: r.name,
    legacyModelName: s?.legacySlug ?? r.name,
    parameters: s?.parameterValues ?? []
  };
}
function Y9y(e, t) {
  const n = t?.selectedModels ?? [];
  if (n.length !== 1) return !1;
  const i = n[0];
  if (i?.modelId !== e.modelId) return !1;
  const r = i.parameters ?? [];
  return r.length === e.parameters.length && e.parameters.every(s => r.some(o => o.id === s.id && o.value === s.value));
}
function X9y(e) {
  return !Y9y(e.selection, e.currentModelConfig);
}
function wsa(e) {
  return {
    modelName: e.legacyModelName,
    selectedModels: [{
      modelId: e.modelId,
      parameters: e.parameters.map(t => ({
        id: t.id,
        value: t.value
      }))
    }]
  };
}
I(), qp();
function Z9y({
  membershipType: e,
  hasResolvedTeamMembership: t,
  teamId: n
}) {
  return e === Ji.FREE && t && n === void 0;
}
function Q9y({
  group: e,
  isConfirmedFreeUser: t,
  isStatsigIdentityReady: n
}) {
  return t && n && e === "treatment";
}
function J9y({
  isAuthSettling: e,
  isPotentiallyFreeUserModelPickerLocked: t,
  isFreeUserMembershipConfirmedToAllowFullPicker: n,
  isRestrictedModelPicker: i
}) {
  return !e && !i && (!t || n);
}
function e6y(e) {
  return {
    ...wsa(e),
    maxMode: !1
  };
}
function t6y({
  selection: e,
  shouldApplySelection: t,
  shouldDisableStaleMaxMode: n,
  shouldLockMaxMode: i
}) {
  if (t) return i ? wsa(e) : e6y(e);
  if (n && !i) return {
    maxMode: !1
  };
}
I(), mi(), nIe();
import { useEffect as n6y, useRef as i6y, useState as r6y } from "./react-runtime/react/esm-index-production.js";
import { jsx as HWe, jsxs as GSr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function s6y({
  onCloseComplete: e
}) {
  const {
      isMounted: t
    } = yUe(),
    n = i6y(t);
  return n6y(() => {
    const i = n.current;
    n.current = t, i && !t && e();
  }, [t, e]), null;
}
function o6y({
  displayName: e,
  showLockIcon: t,
  triggerStyle: n,
  triggerTextClassName: i,
  triggerSize: r
}) {
  const {
    getTriggerProps: s
  } = vl.useContext();
  return GSr(Sr, {
    className: "ui-model-picker__trigger ui-model-picker__trigger--locked",
    rootStyle: n,
    size: r ?? "sm",
    variant: "ghost",
    ...s(),
    children: [HWe(R2, {
      className: ri("ui-model-picker__trigger-text", i),
      children: e
    }), t && HWe(ki, {
      className: "ui-model-picker__trigger-lock",
      name: "lock",
      size: 9
    })]
  });
}
function a6y({
  onUpgradeClick: e,
  placement: t,
  open: n,
  onOpenChange: i,
  onCloseComplete: r,
  displayName: s,
  title: o = "Upgrade to unlock more models",
  subtitle: a = qUo,
  buttonLabel: c = zUo,
  showLockIcon: l = !0,
  triggerStyle: u,
  triggerTextClassName: h,
  triggerSize: p
}) {
  const [g, f] = r6y(!1),
    v = n !== void 0,
    b = v ? n : g,
    y = E => {
      v || f(E), i?.(E);
    },
    w = () => {
      y(!1), e();
    };
  return GSr(vl, {
    offset: 8,
    onOpenChange: y,
    open: b,
    placement: t ?? "top-start",
    children: [r !== void 0 && HWe(s6y, {
      onCloseComplete: r
    }), HWe(o6y, {
      displayName: s ?? "Auto",
      showLockIcon: l,
      triggerSize: p,
      triggerStyle: u,
      triggerTextClassName: h
    }), HWe(vl.Content, {
      "aria-label": "Upgrade plan",
      className: "ui-model-picker__menu ui-model-picker__menu--locked",
      "data-testid": "model-picker-menu",
      returnFocus: r !== void 0 ? !1 : void 0,
      size: "sm",
      children: GSr("div", {
        className: "ui-model-picker__locked-content",
        children: [GSr("div", {
          className: "ui-model-picker__locked-copy",
          children: [HWe("div", {
            className: "ui-model-picker__locked-title",
            children: o
          }), HWe("div", {
            className: "ui-model-picker__locked-subtitle",
            children: a
          })]
        }), HWe("div", {
          className: "ui-model-picker__locked-actions",
          children: HWe(Sr, {
            onClick: w,
            rounded: !0,
            size: "md",
            tone: "monochrome",
            variant: "primary",
            children: c
          })
        })]
      })
    })]
  });
}
I();
function Csa(e, t, n, i) {
  const r = s => ({
    action: s,
    pickerSource: t,
    useModelParameters: !0
  });
  switch (n.kind) {
    case "modelSelected":
      {
        e.trackEvent("model_picker.interaction", {
          ...r("model_selected"),
          modelId: n.modelId,
          parameters: JSON.stringify(n.parameters)
        }), i !== void 0 && n.previousModelId !== void 0 && e.trackEvent("composer.model_selected", {
          fromModel: n.previousModelId,
          toModel: n.modelId,
          maxMode: i.maxMode,
          chatGenerationUUID: i.chatGenerationUUID
        });
        break;
      }
    case "variantSelected":
      e.trackEvent("model_picker.interaction", {
        ...r("variant_selected"),
        modelId: n.modelId,
        parameterId: n.parameterId,
        value: n.value
      });
      break;
    case "toggleChanged":
      e.trackEvent("model_picker.interaction", {
        ...r("toggle_changed"),
        toggle: n.toggle === "multiModel" ? "multi_model" : n.toggle,
        enabled: n.enabled
      });
      break;
    case "modelOptionsOpened":
      e.trackEvent("model_picker.interaction", {
        ...r("model_edit_clicked"),
        modelId: n.modelId
      });
      break;
    case "modelParametersReset":
      e.trackEvent("model_picker.interaction", {
        ...r("model_reset_clicked"),
        modelId: n.modelId
      });
      break;
    case "viewChanged":
      e.trackEvent("model_picker.interaction", {
        ...r("view_transition"),
        fromView: n.from,
        toView: n.to
      });
      break;
    case "addModelsRequested":
      e.trackEvent("model_picker.interaction", r("add_models_clicked"));
      break;
    case "showAllModelsRequested":
      e.trackEvent("model_picker.interaction", r("show_all_models_clicked"));
      break;
    case "searchStarted":
      e.trackEvent("model_picker.interaction", r("search_started"));
      break;
    case "viewPricingRequested":
      e.trackEvent("model_picker.interaction", r("view_pricing_clicked"));
      break;
    case "maxModeConfirmed":
      e.trackEvent("model_picker.interaction", r("max_mode_confirmed"));
      break;
    case "maxModeConfirmationCancelled":
      e.trackEvent("model_picker.interaction", r("max_mode_confirmation_cancelled"));
      break;
    case "otherModelsExpandedChanged":
      e.trackEvent("model_picker.interaction", {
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
nIe(), I(), mi(), RA(), qp();
function jSr(e) {
  const t = new Map();
  for (const i of e) {
    const r = t.get(i.modelId);
    r ? r.count++ : t.set(i.modelId, {
      count: 1,
      parameters: i.parameters
    });
  }
  const n = [];
  for (const [i, r] of t) n.push({
    modelId: i,
    count: r.count,
    parameters: r.parameters
  });
  return n;
}
function VSr(e) {
  const t = [];
  for (const n of e) for (let i = 0; i < n.count; i++) t.push({
    modelId: n.modelId,
    parameters: n.parameters
  });
  return t;
}
function tZp(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) {
    const i = e[n],
      r = t[n];
    if (!i || !r || i.modelId !== r.modelId || i.count !== r.count || i.parameters.length !== r.parameters.length) return !1;
    for (let s = 0; s < i.parameters.length; s++) {
      const o = i.parameters[s],
        a = r.parameters[s];
      if (!o || !a || o.id !== a.id || o.value !== a.value) return !1;
    }
  }
  return !0;
}
function nZp(e, t, n = !1) {
  if (e.length !== t.length) return !1;
  for (let i = 0; i < e.length; i++) if (e[i]?.name !== t[i]?.name || e[i]?.defaultOn !== t[i]?.defaultOn || n && i === 0 && e[i]?.clientDisplayName !== t[i]?.clientDisplayName) return !1;
  return !0;
}
function iZp(e, t, n, i, r) {
  if (i?.has(e)) return [];
  const s = n(e) ?? [],
    o = t.find(a => a.name === e);
  return o ? k1e(o, s, r ?? !1) : s;
}
function Tsa(e, t, n, i = !0) {
  return e.filter(r => !i || r.name !== "default").map(r => {
    let s = r.defaultOn;
    return t.includes(r.name) ? s = !0 : n.includes(r.name) && (s = !1), s !== r.defaultOn ? {
      ...r,
      defaultOn: s
    } : r;
  });
}
function c6y(e) {
  return e.slice();
}
var rZp = 4,
  sZp = 8,
  WWe = "use-chat-model",
  l6y = "grok-4.5";
function qSr(e) {
  return e.vendor?.id === rjt.CURSOR;
}
function oZp(e) {
  return e.name === l6y;
}
function u6y(e) {
  return e.name === "composer-2.5";
}
function d6y(e, t) {
  return e.some(n => oZp(n) && n.defaultOn !== !1 && n.namedModelSectionIndex !== void 0 && (t === void 0 || t(n)));
}
function h6y(e, t) {
  return e.some(n => qSr(n) && n.defaultOn !== !1 && n.namedModelSectionIndex !== void 0 && (t === void 0 || t(n)));
}
function aZp(e) {
  const t = e.namedModelsViewConfig,
    n = e.routedModelViewConfig,
    i = t?.namedViewToRoutedModelViewButton !== void 0 || n?.routedModelViewToNamedViewButton !== void 0,
    r = n?.hideRoutedModelView === !0 || t?.namedViewToRoutedModelViewToggle !== void 0 || t?.namedViewToRoutedModelViewNoButton !== void 0 && n?.routedModelViewToNamedViewToggle !== void 0;
  return !i && r;
}
function p6y(e, t, n) {
  return h6y(e, n) && aZp(t);
}
function m6y(e, t, n) {
  return d6y(e, n) && aZp(t);
}
function Esa(e) {
  return e === "grouped_auto_expand";
}
var g6y = "model_picker_usage_display_2026_08";
function f6y(e) {
  return e === "show_labels";
}
function v6y(e) {
  return e === "grok_primary" || e === "pinned_selection" || Esa(e);
}
var _6y = {
    isPromoted: qSr,
    promotedSectionTitle: "Cursor Models",
    otherModelsSectionTitle: "Other Models",
    selectedOtherModelsBehavior: "pin-above-drawer"
  },
  cZp = {
    isPromoted: qSr,
    promotedSectionTitle: "Cursor Models",
    otherModelsSectionTitle: "Other Models",
    selectedOtherModelsBehavior: "auto-expand"
  },
  Isa = {
    isPromoted: qSr,
    promotedSectionTitle: "Cursor Models",
    otherModelsSectionTitle: "Other Models",
    selectedOtherModelsBehavior: "flat"
  },
  b6y = {
    isPromoted: oZp,
    otherModelsSectionTitle: "More models",
    selectedOtherModelsBehavior: "pin-above-drawer",
    mergeLeadingIntoPromotedSection: !0,
    isPriorityOtherModel: u6y,
    groupPinnedModelsWithDrawer: !0
  },
  y6y = 90,
  S6y = 80;
function k6y(e) {
  return e.membershipType === Ji.FREE ? !1 : Xgo(e);
}
function lZp(e) {
  return e.thirdPartyPercentUsed !== void 0 && e.firstPartyPercentUsed !== void 0 && e.thirdPartyPercentUsed >= y6y && e.firstPartyPercentUsed <= S6y;
}
function w6y(e) {
  return e > 0 && e < 1 ? 1 : Math.round(Math.min(Math.max(e, 0), 100));
}
function uZp(e) {
  return `${w6y(e)}% used`;
}
function dZp(e, t) {
  return t.firstPartyPercentUsed === void 0 || t.thirdPartyPercentUsed === void 0 ? e : {
    ...e,
    promotedSectionUsageLabel: uZp(t.firstPartyPercentUsed),
    otherModelsSectionUsageLabel: uZp(t.thirdPartyPercentUsed)
  };
}
function C6y(e) {
  return dZp(cZp, e);
}
function T6y(e) {
  return lZp(e) ? dZp(Isa, e) : Isa;
}
function E6y(e) {
  return [...e].sort((t, n) => {
    const i = t,
      r = n,
      s = i.backgroundComposerSortOrder !== void 0,
      o = r.backgroundComposerSortOrder !== void 0;
    return s && o ? i.backgroundComposerSortOrder - r.backgroundComposerSortOrder : s !== o ? s ? -1 : 1 : 0;
  });
}
function I6y(e) {
  return e.isRecommendedForBackgroundComposer === !0;
}
I(), sd();
var x6y = 100;
function xsa(e) {
  return ph(e, "confirmedModelDialogueKeys");
}
function hZp(e, t) {
  const n = xsa(e);
  n.includes(t) || Lv(e, "confirmedModelDialogueKeys", [...n, t]);
}
function A6y(e, t) {
  return ph(e, "shownPostPickerModelWarningKeysByConversation")[t] ?? [];
}
function R6y(e, {
  conversationId: t,
  warningKey: n
}) {
  const i = ph(e, "shownPostPickerModelWarningKeysByConversation"),
    r = i[t] ?? [];
  if (r.includes(n)) return;
  const o = Object.entries(i).filter(([a]) => a !== t).slice(-(x6y - 1));
  Lv(e, "shownPostPickerModelWarningKeysByConversation", Object.fromEntries([...o, [t, [...r, n]]]));
}
I(), mi();
import { useCallback as pZp, useEffect as Asa, useRef as M6y, useState as Rsa } from "./react-runtime/react/esm-index-production.js";
nIe(), I(), mi(), nIe();
import { useMemo as D6y } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { jsx as qjn, jsxs as P6y } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mZp({
  onDismiss: e,
  viewModel: t,
  wrapAction: n
}) {
  const i = () => {
      e?.(), t.onGetMoreUsage();
    },
    r = qjn(Sr, {
      onClick: s => {
        s.stopPropagation(), i();
      },
      size: "md",
      tone: "monochrome",
      variant: "primary",
      children: t.ctaLabel
    });
  return P6y("div", {
    className: "vscode-model-picker__limit-hit",
    children: [qjn("div", {
      className: "vscode-model-picker__limit-hit-header",
      children: qjn("h3", {
        className: "vscode-model-picker__limit-hit-title",
        children: t.title
      })
    }), qjn("p", {
      className: "vscode-model-picker__limit-hit-description",
      children: t.description
    }), qjn("div", {
      className: "vscode-model-picker__limit-hit-footer",
      children: n === void 0 ? r : n(r, i)
    })]
  });
}
I(), mi();
import { useEffect as L6y, useRef as N6y } from "./react-runtime/react/esm-index-production.js";
import { jsx as cAt, jsxs as zjn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gZp({
  onCancelMaxMode: e,
  onConfirmMaxMode: t,
  onInteraction: n,
  onMaxModeConfirmed: i,
  onViewPricing: r
}) {
  const s = N6y(null);
  L6y(() => {
    s.current?.focus();
  }, []);
  const o = () => {
      t() && (i?.(), n?.({
        kind: "maxModeConfirmed"
      }));
    },
    a = () => {
      e(), n?.({
        kind: "maxModeConfirmationCancelled"
      });
    };
  return zjn("div", {
    "aria-label": "Enable MAX Mode",
    className: "vscode-model-picker__max-confirm",
    onKeyDown: l => {
      if (!l.repeat) if (l.key === "Enter") {
        if (l.target instanceof HTMLElement && l.target.closest('button, a, [role="button"]')) return;
        o();
      } else (l.key === "Backspace" || l.key === "Escape") && a();
    },
    ref: s,
    role: "dialog",
    tabIndex: -1,
    children: [zjn("div", {
      className: "vscode-model-picker__max-confirm-header",
      children: [cAt("button", {
        "aria-label": "Go back",
        className: "vscode-model-picker__max-confirm-back",
        onClick: a,
        type: "button",
        children: cAt(ki, {
          name: "arrow-left",
          size: "lg"
        })
      }), cAt("div", {
        className: "vscode-model-picker__max-confirm-badge",
        children: cAt("span", {
          className: "vscode-model-picker__max-confirm-badge-text",
          children: "MAX MODE"
        })
      })]
    }), zjn("div", {
      className: "vscode-model-picker__max-confirm-body",
      children: ["Maxes out context windows and tool calls. For advanced users that are cost insensitive.", cAt("br", {}), "Billed at API-pricing."]
    }), zjn("div", {
      className: "vscode-model-picker__max-confirm-footer",
      children: [cAt(Sr, {
        className: "vscode-model-picker__max-confirm-enable-btn",
        onClick: o,
        size: "sm",
        variant: "primary",
        children: "Enable MAX Mode"
      }), r ? zjn("button", {
        className: "vscode-model-picker__max-confirm-pricing-btn",
        onClick: () => {
          r(), n?.({
            kind: "viewPricingRequested"
          });
        },
        type: "button",
        children: ["View Pricing ", cAt(ki, {
          name: "arrow-right-up",
          size: "sm"
        })]
      }) : null]
    })]
  });
}
import { jsx as XR } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ren = "Use Latest Training Model",
  fZp = 320;
function Msa({
  children: e,
  embedded: t,
  width: n
}) {
  return t ? e : XR(vl.Content, {
    "aria-label": "Model selection",
    "data-testid": "model-picker-menu",
    maxHeight: 320,
    maxWidth: n,
    minWidth: n,
    children: e
  });
}
function O6y({
  viewModel: e
}) {
  const {
    setIsOpen: t
  } = vl.useLayerContext();
  return XR(mZp, {
    onDismiss: () => {
      t(!1);
    },
    viewModel: e
  });
}
function vZp({
  onUpgradeClick: e
}) {
  return XR("div", {
    className: "vscode-model-picker__free-footer",
    children: XR(vl.Item, {
      onSelect: e,
      children: XR("div", {
        className: "vscode-model-picker__free-footer-content",
        children: XR(Sr, {
          className: "vscode-model-picker__free-footer-button",
          size: "sm",
          variant: "primary",
          children: zUo
        })
      })
    })
  });
}
function F6y({
  viewModel: e
}) {
  const {
    close: t
  } = uwv();
  return XR(mZp, {
    onDismiss: t,
    viewModel: e,
    wrapAction: (n, i) => XR(Pi.Item, {
      onSelect: i,
      children: n
    })
  });
}
function B6y({
  experimentalModelToggle: e,
  limitHitViewModel: t,
  onInteraction: n,
  onMaxModeConfirmed: i,
  onViewPricing: r
}) {
  const s = Upu(),
    o = D6y(() => e === void 0 ? [] : [{
      id: "use-experimental-model",
      label: Ren,
      checked: e.enabled,
      onCheckedChange: e.onEnabledChange
    }], [e]);
  return e?.enabled === !0 ? XR(zde.CompactContent, {
    panel: {
      "aria-label": "Model selection",
      content: XR(Pi.SwitchItem, {
        checked: !0,
        "data-testid": "use-experimental-model-toggle",
        label: Ren,
        onChange: () => e.onEnabledChange(!1),
        children: Ren
      })
    }
  }) : t !== void 0 ? XR(zde.CompactContent, {
    panel: {
      "aria-label": "Model selection",
      width: fZp,
      content: XR(F6y, {
        viewModel: t
      })
    }
  }) : s.status === "pending" ? XR(zde.CompactContent, {
    panel: {
      "aria-label": "Model selection",
      width: fZp,
      trapFocus: !0,
      content: XR(gZp, {
        onCancelMaxMode: () => s.cancel(),
        onConfirmMaxMode: () => s.confirm(),
        onInteraction: n,
        onMaxModeConfirmed: i,
        onViewPricing: r
      })
    }
  }) : XR(zde.CompactContent, {
    flyoutControls: o
  });
}
function _Zp({
  embedded: e = !1,
  experimentalModelToggle: t,
  freeUserPolicy: n,
  limitHitViewModel: i,
  menuPresentation: r,
  onInteraction: s,
  onMaxModeConfirmed: o,
  onViewPricing: a,
  presentation: c
}) {
  const l = Upu();
  if (r === "selected-model-parameters-submenu") return XR(B6y, {
    experimentalModelToggle: t,
    limitHitViewModel: i,
    onInteraction: s,
    onMaxModeConfirmed: o,
    onViewPricing: a
  });
  const u = () => {
      l.status === "pending" && l.cancel();
    },
    h = () => l.status === "pending" ? l.confirm() : !1,
    p = () => {
      (n?.kind === "locked" || n?.kind === "models-disabled") && n.onUpgradeClick();
    },
    g = () => {
      t !== void 0 && t.onEnabledChange(!t.enabled);
    },
    f = t === void 0 ? null : XR(zde.Control, {
      id: "use-experimental-model",
      searchText: Ren,
      children: XR(vl.SwitchItem, {
        checked: t.enabled,
        "data-testid": "use-experimental-model-toggle",
        label: Ren,
        onChange: g,
        children: Ren
      })
    }, "use-experimental-model");
  if (t?.enabled === !0) return XR(zde.ControlsContent, {
    children: f
  });
  if (i !== void 0) return XR(Msa, {
    embedded: e,
    width: 320,
    children: XR(O6y, {
      viewModel: i
    })
  });
  if (l.status === "pending") return XR(Msa, {
    embedded: e,
    width: 320,
    children: XR(gZp, {
      onCancelMaxMode: u,
      onConfirmMaxMode: h,
      onInteraction: s,
      onMaxModeConfirmed: o,
      onViewPricing: a
    })
  });
  if (n?.kind === "locked") return XR(Msa, {
    embedded: e,
    width: 230,
    children: XR(vZp, {
      onUpgradeClick: p
    })
  });
  const v = [f, n?.kind === "models-disabled" ? XR(zde.Footer, {
    children: XR(vZp, {
      onUpgradeClick: p
    })
  }, "free-user-upgrade") : null];
  return c?.type === "selected-model-parameters-flat" ? XR(zde.SelectedModelParametersContent, {
    children: v
  }) : c?.type === "selected-model-parameters-submenu" ? XR(zde.SelectedModelParametersSubmenuContent, {
    children: v
  }) : XR(zde.Content, {
    children: v
  });
}
I(), mi();
import { memo as bZp, useCallback as yZp, useEffect as U6y, useRef as SZp, useState as $6y } from "./react-runtime/react/esm-index-production.js";
import { jsx as bj, jsxs as H6y } from "./react-runtime/react/esm-jsx-runtime-production.js";
function W6y(e, t) {
  if (!e.startsWith(`${t} `) || /[<>]/.test(e)) return;
  const n = e.slice(t.length + 1).trim();
  return n.length === 0 ? void 0 : {
    name: t,
    detail: n
  };
}
function G6y(e, t, n, i) {
  if (e.length === 0) return "Select model";
  const r = e[0];
  if (r === void 0) return "Select model";
  const s = e.reduce((a, c) => a + (c.count ?? 1), 0),
    o = n ? Zxn(r, t) : B3i(r, t, i);
  return s <= 1 ? o : `${o} + ${s - 1}`;
}
var kZp = bZp(function ({
    displayName: t,
    inheritColor: n = !1,
    stylexStyles: i
  }) {
    return bj(R2, {
      className: n ? "vscode-model-picker__trigger-markdown vscode-model-picker__trigger-markdown--inherit" : "vscode-model-picker__trigger-markdown",
      singleLine: !0,
      stylexStyles: [N_u(), i],
      children: t
    });
  }),
  wZp = bZp(function ({
    appearance: t = "default",
    buttonVariant: n = "ghost",
    chevronSize: i = 9,
    displayNameOverride: r,
    freeUserPolicy: s,
    isMaxMode: o,
    loading: a = !1,
    modelPickerNudge: c,
    models: l,
    onMarkNudgeAsSeen: u,
    open: h = !1,
    ref: p,
    selections: g,
    rounded: f,
    showChevron: v = !0,
    showMaxBadge: b = !1,
    showNewModelsDot: y = !1,
    showTriggerAlertIcon: w = !1,
    size: E = "sm",
    splitVariantDetail: x = !1,
    tooltipPlacement: A = "bottom",
    tooltipShortcut: M,
    tooltipShortcutRows: D,
    tooltipTitle: L,
    triggerAlertLabel: O,
    triggerProps: F,
    triggerStyle: H,
    triggerTextStyle: B,
    useBaseModelDisplayName: G = !1
  }) {
    const j = s?.kind === "models-disabled",
      q = O?.trim(),
      z = w || q !== void 0 && q.length > 0,
      Y = a ? "Loading models" : r ?? G6y(g, l, G, o),
      Z = q !== void 0 && q.length > 0 ? q : j ? "Auto" : Y,
      X = b && o && !j && !z,
      K = y && !j && !z,
      Q = g[0],
      te = x && Z === Y && c === void 0 && Q !== void 0 ? W6y(Y, Zxn(Q, l)) : void 0,
      ee = te ? `${Y}${X ? " MAX" : ""}` : void 0,
      ne = SZp(h),
      oe = SZp(!1);
    U6y(() => {
      const ke = ne.current;
      ne.current = h, !ke && h && (oe.current = c !== void 0 && c.length > 0), ke && !h && oe.current && u && (u(), oe.current = !1);
    }, [c, u, h]);
    const ce = t === "prompt" ? "vscode-model-picker__trigger--prompt" : t === "input-shell" ? "vscode-model-picker__trigger--input-shell" : void 0,
      [le, ue] = $6y(!1),
      de = F?.onPointerMove,
      pe = F?.onPointerLeave,
      fe = yZp(ke => {
        de?.(ke), ue(!0);
      }, [de]),
      me = yZp(ke => {
        pe?.(ke), ue(!1);
      }, [pe]),
      Ce = H6y(Sr, {
        "aria-busy": a || void 0,
        "aria-label": ee,
        className: ri("vscode-model-picker__trigger", ce),
        ref: p,
        ...F,
        "data-pointer-hover-intent": le ? !0 : void 0,
        onPointerLeave: me,
        onPointerMove: fe,
        rootStyle: [L_u(t), H],
        rounded: f,
        size: E,
        variant: n,
        children: [z ? bj(ki, {
          "aria-hidden": !0,
          className: "vscode-model-picker__trigger-alert",
          color: "red",
          name: "exclamation-triangle",
          size: 12
        }) : null, K ? bj("span", {
          "aria-hidden": !0,
          className: "vscode-model-picker__trigger-new-models-dot",
          "data-testid": "model-picker-new-models-dot"
        }) : null, a ? bj(ki, {
          "aria-hidden": !0,
          className: "vscode-model-picker__trigger-loading",
          modifier: "spin",
          name: "loading",
          size: 12
        }) : null, bj("span", {
          className: ri("vscode-model-picker__trigger-text", t === "input-shell" && "vscode-model-picker__trigger-text--input-shell"),
          children: bj(kZp, {
            displayName: te?.name ?? Z,
            inheritColor: !0,
            stylexStyles: B
          }, te?.name ?? Z)
        }), te ? bj("span", {
          className: "vscode-model-picker__trigger-variant-suffix",
          children: bj(kZp, {
            displayName: te.detail
          }, te.detail)
        }) : null, X ? bj("span", {
          className: "vscode-model-picker__trigger-max-badge",
          children: bj("span", {
            className: "vscode-model-picker__trigger-max-badge-text",
            children: "MAX"
          })
        }) : null, c && !j && !z ? bj("span", {
          children: bj(R2, {
            className: "vscode-model-picker__trigger-markdown",
            stylexStyles: N_u(),
            children: c
          })
        }) : null, j && !z ? bj(ki, {
          className: "vscode-model-picker__trigger-lock",
          name: "lock",
          size: i
        }) : null, v ? bj(ki, {
          className: ri("vscode-model-picker__trigger-chevron", t === "input-shell" && "vscode-model-picker__trigger-chevron--input-shell"),
          name: "chevron-down",
          size: i
        }) : null]
      });
    if (!L && !M && !D?.length) return Ce;
    const ye = D?.length ? bj(cy, {
      shortcutRows: D,
      title: L
    }) : M ? bj(cy, {
      shortcut: M,
      title: L
    }) : bj(cy, {
      title: L
    });
    return bj(Zh, {
      content: ye,
      offset: 6,
      placement: A,
      sameAxisOnly: !0,
      children: Ce
    });
  });
import { jsx as zSr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KSr({
  defaultVisibleModelIds: e,
  disabled: t,
  disableModelParameterEditing: n,
  displayConfiguration: i,
  enableMultiModel: r,
  experimentalModelToggle: s,
  freeUserPolicy: o,
  hideAutoToggle: a,
  hideSearchBar: c,
  initialAutoMode: l,
  initialMaxMode: u,
  initialMultiModelMode: h,
  initialSelections: p,
  interceptBeforeSetMultiModel: g,
  isModelCatalogLoading: f,
  limitHitViewModel: v,
  maxModelCount: b,
  maxModeControlPolicy: y,
  modelPickerNudge: w,
  models: E,
  onAddModels: x,
  onAutoModeChange: A,
  onClearParameterPreferences: M,
  onClose: D,
  onHandleReady: L,
  onInteraction: O,
  onMarkDismissibleModelBadgeSelected: F,
  onMarkNewParameterValueSeen: H,
  onMarkNudgeAsSeen: B,
  onMaxModeChange: G,
  onMaxModeConfirmed: j,
  onMultiModelModeChange: q,
  onOpenChange: z,
  onParameterPreferencesChange: Y,
  onSelectionChange: Z,
  onViewPricing: X,
  pickerResetKey: K,
  placement: Q,
  presentation: te,
  promotedSectionLayout: ee,
  savedModelParameters: ne,
  seenNewParameterValueKeys: oe,
  selectedDismissibleModelBadgeKeys: ce,
  selectionFocusTarget: le,
  showChevronInTrigger: ue,
  showMaxBadgeInTrigger: de,
  showModelOptionsOnHover: pe,
  showNewModelsDotInTrigger: fe,
  showTriggerAlertIcon: me,
  splitVariantDetailInTrigger: Ce,
  tooltipContent: ye,
  triggerAlertLabel: ke,
  triggerAppearance: Re,
  useBaseModelDisplayNameInTrigger: Ne
}) {
  const Ke = M6y(null),
    [qe, je] = Rsa(!1),
    [it, Ge] = Rsa(K),
    [Xe, Be] = Rsa(h);
  Asa(() => {
    L?.(Ke.current);
  }, [L]), Asa(() => {
    qe || Ge(K);
  }, [qe, K]), Asa(() => {
    qe || Be(h);
  }, [h, qe]);
  const dt = pZp(lt => {
      t && lt || (je(lt), z?.(lt));
    }, [t, z]),
    et = pZp(({
      isMaxMode: lt,
      models: xe,
      selections: rt,
      triggerProps: Ue
    }) => {
      const mt = rt.length === 1 ? rt[0] : void 0,
        at = Uup(te) && mt !== void 0 && te.compactTrigger.modelIds.includes(mt.modelId) ? te.compactTrigger.formatLabel({
          selection: mt,
          models: xe,
          maxMode: lt
        }) : void 0;
      return zSr(wZp, {
        appearance: Re,
        displayNameOverride: s?.enabled === !0 ? s.displayName : at,
        freeUserPolicy: o,
        isMaxMode: lt,
        loading: f,
        modelPickerNudge: w,
        models: xe,
        onMarkNudgeAsSeen: B,
        open: qe,
        selections: rt,
        showChevron: ue,
        showMaxBadge: de,
        showNewModelsDot: fe,
        showTriggerAlertIcon: me,
        splitVariantDetail: Ce,
        triggerAlertLabel: ke,
        triggerProps: {
          ...Ue,
          disabled: t
        },
        useBaseModelDisplayName: Ne
      });
    }, [t, s, o, f, qe, w, B, te, ue, de, fe, me, Ce, ke, Re, Ne]),
    Qe = zSr(zde, {
      defaultVisibleModelIds: e,
      disableModelParameterEditing: n,
      disableNamedModelSelection: o?.kind === "models-disabled" || o?.kind === "locked" || s?.enabled === !0,
      displayConfiguration: i,
      hideAutoToggle: a,
      hideMaxToggle: y.hideMaxToggle,
      hideMultiModelToggle: r === !1,
      hideSearchBar: c || s?.enabled === !0,
      initialAutoMode: l,
      initialMaxMode: u,
      initialMultiModelMode: Xe,
      initialSelections: p,
      interceptBeforeSetMultiModel: g,
      maxModeActionMode: y.maxModeActionMode,
      maxModeToggleDisabled: y.toggle.kind === "disabled",
      maxModeToggleDisabledTooltip: y.toggle.kind === "disabled" ? y.toggle.maxModeToggleDisabledTooltip : void 0,
      maxModelCount: b ?? rZp,
      maxSelectedModelCount: r ? sZp : void 0,
      models: E,
      namedModelSelectionDisabledTooltipMarkdown: o?.kind === "models-disabled" ? qUo : void 0,
      onAddModels: x,
      onAutoModeChange: A,
      onClearParameterPreferences: M,
      onClose: D,
      onInteraction: O,
      onMarkDismissibleModelBadgeSelected: F,
      onMarkNewParameterValueSeen: H,
      onMaxModeChange: G,
      onMultiModelModeChange: q,
      onOpenChange: dt,
      onParameterPreferencesChange: Y,
      onSelectionChange: Z,
      open: qe,
      placement: Q ?? "bottom-start",
      promotedSectionLayout: ee,
      ref: Ke,
      savedModelParameters: ne,
      seenNewParameterValueKeys: oe,
      selectedDismissibleModelBadgeKeys: ce,
      selectionFocusTarget: le,
      showModelOptionsOnHover: pe,
      trigger: et,
      children: zSr(_Zp, {
        experimentalModelToggle: s,
        freeUserPolicy: o,
        limitHitViewModel: v,
        onInteraction: O,
        onMaxModeConfirmed: j,
        onViewPricing: X,
        presentation: te
      })
    }, it);
  return ye ? zSr(Zh, {
    content: ye,
    placement: "top",
    children: Qe
  }) : Qe;
}
I(), irr(), mi();
function j6y(e, t, n, i) {
  for (const r of t) {
    const s = e.find(a => a.name === r.modelId);
    if (s === void 0) continue;
    const o = Kxn(s, r.parameters)?.confirmationDialogue;
    if (!(o?.presentation !== nPo.POST_PICKER_WARNING || n.has(o.key) || i.has(o.key))) return {
      title: o.title,
      body: o.body,
      key: o.key
    };
  }
}
var V6y = class {
    constructor() {
      this.openPickerIds = new Set();
    }
    onPickerOpened(e = "default") {
      this.openPickerIds.size === 0 && (this.pendingWarning = void 0), this.openPickerIds.add(e);
    }
    onSelectionChanged(e, t, n, i) {
      this.openPickerIds.size !== 0 && (this.pendingWarning = j6y(e, t, n, i));
    }
    onPickerClosed(e = "default") {
      if (!this.openPickerIds.delete(e) || this.openPickerIds.size > 0) return;
      const t = this.pendingWarning;
      return this.pendingWarning = void 0, t;
    }
  },
  q6y = Et("<div>");
function CZp(e, t) {
  return e === "composer" && t ? "composer-ensemble" : e;
}
function z6y(e) {
  return e.length === 0 ? "" : e.map(({
    modelId: t
  }) => t).join(",");
}
var K6y = 1500;