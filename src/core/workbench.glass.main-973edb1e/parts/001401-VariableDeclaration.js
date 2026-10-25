var oDa,
  JCp = L({
    "prompt-input-interactive-click.js"() {
      "use strict";

      E(), oDa = new WeakSet();
    }
  }),
  dWr,
  EWt,
  hWr,
  pWr = L({
    "ModelPicker.types.js"() {
      "use strict";

      E(), VEa(), dWr = 230, EWt = 220, hWr = 320;
    }
  });
function Fwn(t) {
  return t.blockedByAdminAllowlist === !0;
}
var aDa,
  lDa = L({
    "enum-parameter-allowlist.js"() {
      "use strict";

      E(), aDa = "Your team has disabled this option.";
    }
  });
function eTp(t) {
  switch (t) {
    case S0n.ACCENT:
      return "accent";
    case S0n.SUCCESS:
      return "success";
    case S0n.WARN:
      return "warn";
    case S0n.DANGER:
      return "danger";
    default:
      return "neutral";
  }
}
function IWt(t) {
  return JSON.stringify([t.variant, t.label, t.dismissOnSelection === !0]);
}
function Hbi(t) {
  const e = new Map();
  for (const n of t ?? []) {
    const i = IWt(n);
    e.has(i) || e.set(i, n);
  }
  return [...e.values()];
}
function tTp(t) {
  return t?.some(owt) ?? !1;
}
function owt(t) {
  return t.dismissOnSelection === !0;
}
function Bwn(t, e) {
  for (const n of t) {
    if (n === e) return !0;
    try {
      const i = JSON.parse(n);
      if (Array.isArray(i) && i[0] === e) return !0;
    } catch {}
  }
  return !1;
}
function cDa(t, e, n, i) {
  return JSON.stringify([t, e, n, IWt(i)]);
}
function uDa(t, e) {
  if (!t.includes(e)) return [...t, e];
}
function nTp(t, e) {
  return uDa(t, e);
}
var Wbi = L({
  "model-picker-badges.js"() {
    "use strict";

    E(), FEa();
  }
});
function iTp(t, e) {
  return t === e ? !0 : !t || !e || t.length !== e.length ? !1 : t.every((n, i) => {
    const r = e[i];
    if (!r) return !1;
    const s = n.modelId === r.modelId,
      o = n.count === r.count,
      a = n.parameters.length === r.parameters.length,
      l = n.parameters.every((c, u) => r.parameters[u]?.id === c.id && r.parameters[u]?.value === c.value);
    return s && o && a && l;
  });
}
function rTp(t) {
  return t.map(e => ({
    ...e,
    parameters: e.parameters.map(n => ({
      ...n
    }))
  }));
}
function sTp(t) {
  return t.reduce((e, n) => e + (n.count ?? 1), 0);
}
var J3S = L({
  "modelPickerTransitions.js"() {
    "use strict";

    E();
  }
});
function eNS(t, e, n) {
  if (n.selectedOtherModelsBehavior === "flat") return {
    pinnedAboveDrawer: [],
    startExpanded: !0
  };
  const i = new Set(t.map(a => a.modelId)),
    r = new Set(n.promotedModelIds);
  let s = Number.POSITIVE_INFINITY;
  for (const a of e) r.has(a.name) && a.namedModelSectionIndex !== void 0 && a.namedModelSectionIndex < s && (s = a.namedModelSectionIndex);
  const o = e.filter(a => i.has(a.name) && a.namedModelSectionIndex !== void 0 && a.namedModelSectionIndex >= s && !r.has(a.name)).map(a => a.name);
  return n.selectedOtherModelsBehavior === "pin-above-drawer" ? {
    pinnedAboveDrawer: o,
    startExpanded: !1
  } : {
    pinnedAboveDrawer: [],
    startExpanded: o.length > 0
  };
}
var tNS = L({
  "promotedLayoutPlan.js"() {
    "use strict";

    E();
  }
});
import { jsx as nNS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createContext as iNS, useContext as oTp, useReducer as rNS, useMemo as Gbi, useState as Uwn, useCallback as tG, useRef as mWr, useEffect as sNS, useLayoutEffect as oNS } from "./react-runtime/react/esm-index-production.js";
function aNS(t, e) {
  return t === "default" ? !0 : e.find(i => i.name === t)?.visibleInRoutedModelView === !0;
}
function xWt(t) {
  return t.length === 1 && t[0]?.modelId === "default";
}
function lNS(t, e) {
  return t.some(n => !e(n.modelId)) ? "named-model" : "routed-model";
}
function cNS(t, e) {
  switch (e.type) {
    case "SET_SELECTIONS":
      return {
        ...t,
        selections: e.selections
      };
    case "SELECT_MODEL":
      {
        const n = {
          modelId: e.modelId,
          count: 1,
          parameters: e.parameters
        };
        return {
          ...t,
          selections: [n]
        };
      }
    case "TOGGLE_MODEL":
      return t.selections.some(i => i.modelId === e.modelId) ? {
        ...t,
        selections: t.selections.filter(i => i.modelId !== e.modelId)
      } : {
        ...t,
        selections: [...t.selections, {
          modelId: e.modelId,
          count: 1,
          parameters: e.parameters
        }]
      };
    case "SET_MODEL_COUNT":
      return {
        ...t,
        selections: t.selections.map(n => n.modelId === e.modelId ? {
          ...n,
          count: e.count
        } : n)
      };
    case "SET_MODEL_PARAMETERS":
      return {
        ...t,
        selections: t.selections.map(n => n.modelId === e.modelId ? {
          ...n,
          parameters: e.parameters
        } : n)
      };
    case "APPLY_AUTO_MODE_TRANSITION":
      return {
        ...t,
        selections: e.selections,
        selectionWhenAutoIsUnselected: e.selectionWhenAutoIsUnselected,
        multiModelMode: e.multiModelMode !== void 0 ? e.multiModelMode : t.multiModelMode
      };
    case "ENTER_NAMED_MODELS_VIEW":
      return {
        ...t,
        viewWhileOpened: "named-model"
      };
    case "ENTER_ROUTED_MODEL_VIEW":
      return {
        ...t,
        viewWhileOpened: "routed-model"
      };
    case "SET_VIEW_WHILE_OPENED":
      return e.view === t.viewWhileOpened ? t : {
        ...t,
        viewWhileOpened: e.view
      };
    case "SET_MAX_MODE":
      return {
        ...t,
        maxMode: e.enabled
      };
    case "SET_MULTI_MODEL_MODE":
      {
        const n = e.enabled;
        return {
          ...t,
          multiModelMode: n
        };
      }
    default:
      {
        const n = e;
        return t;
      }
  }
}
function zS() {
  const t = oTp(fWr);
  if (!t) throw new Error("useModelPickerContext must be used within ModelPickerProvider");
  return t;
}
function aTp() {
  return oTp(fWr);
}
function dDa() {
  return zS().pendingMaxModeAction;
}
function lTp({
  children: t,
  models: e,
  initialState: n,
  maxModelCount: i,
  maxSelectedModelCount: r,
  onSelectionChange: s,
  onAutoModeChange: o,
  onMaxModeChange: a,
  onMultiModelModeChange: l,
  interceptBeforeSetMultiModel: c,
  onParameterPreferencesChange: u,
  savedModelParameters: d,
  seenNewParameterValueKeys: h = hDa,
  onMarkNewParameterValueSeen: p,
  selectedDismissibleModelBadgeKeys: f = hDa,
  onMarkDismissibleModelBadgeSelected: g,
  showNewModelsDot: _ = !1,
  onMarkNewModelBadgesSeen: b = dTp,
  additionalVisibleModelIds: y = uTp,
  defaultVisibleModelIds: S,
  promotedSectionLayout: k,
  onClearParameterPreferences: w,
  disableNamedModelSelection: T = !1,
  namedModelSelectionDisabledTooltipMarkdown: I,
  disableModelParameterEditing: A = !1,
  maxModeToggleDisabled: P = !1,
  maxModeToggleDisabledTooltip: M,
  maxModeActionMode: N,
  preventCloseRef: O,
  displayConfiguration: U,
  labels: j,
  closeMenuOnModelSelect: $ = !0,
  onInteraction: H,
  multiModelToggleDisabled: W = !1,
  multiModelToggleDisabledTooltip: z,
  contentConfiguration: K = hTp
}) {
  const [G, Y] = rNS(cNS, {
      ...cTp,
      ...n
    }),
    Q = Gbi(() => ({
      ...pTp,
      ...j
    }), [j]),
    X = N === "deferred",
    [ee, te] = Uwn(!1),
    [ie, re] = Uwn(void 0),
    [se, oe] = Uwn(null),
    [le, ce] = Uwn(() => new Set()),
    ae = Gbi(() => new Set(h), [h]),
    [de, ue] = Uwn(() => new Set()),
    pe = Gbi(() => new Set(f), [f]),
    me = tG((Ne, tt, ot, gt) => {
      const pt = cDa(Ne, tt, ot, gt);
      return le.has(pt) || ae.has(pt);
    }, [ae, le]),
    fe = tG((Ne, tt, ot, gt) => {
      const pt = Hbi(gt).filter(owt).map(mt => cDa(Ne, tt, ot, mt)).filter(mt => !le.has(mt) && !ae.has(mt));
      if (pt.length !== 0) {
        ce(mt => {
          const bt = new Set(mt);
          for (const It of pt) bt.add(It);
          return bt;
        });
        for (const mt of pt) p?.(mt);
      }
    }, [p, ae, le]),
    be = tG(Ne => Bwn(de, Ne) || Bwn(pe, Ne), [pe, de]),
    ge = tG(Ne => {
      const tt = e.find(gt => gt.name === Ne);
      !Hbi(tt?.modelPickerBadges).some(owt) || Bwn(de, Ne) || Bwn(pe, Ne) || (ue(gt => {
        const pt = new Set(gt);
        return pt.add(Ne), pt;
      }), g?.(Ne));
    }, [e, g, pe, de]),
    _e = tG((Ne, tt) => {
      if (!owt(tt) || !be(Ne.name)) return !0;
      const ot = IWt(tt);
      return Ne.parameterDefinitions.some(gt => (gt.parameterType?.enumParameter?.values ?? []).some(pt => !Fwn(pt) && pt.modelPickerBadges?.some(mt => IWt(mt) === ot && !me(Ne.name, gt.id, pt.value, mt))));
    }, [me, be]),
    [Ee, ye] = Uwn(null),
    Te = mWr(null),
    Ce = mWr(!1),
    De = tG(Ne => {
      Te.current = Ne, O && (O.current = Ne !== null), ye(Ne === null ? null : () => Ne);
    }, [O]);
  sNS(() => () => {
    Te.current = null, Ce.current = !1, O && (O.current = !1);
  }, [O]);
  const Re = e,
    Me = mWr({
      selections: G.selections,
      models: Re,
      promotedSectionLayout: k
    });
  Me.current = {
    selections: G.selections,
    models: Re,
    promotedSectionLayout: k
  };
  const Fe = mWr(null);
  oNS(() => {
    const Ne = Fe.current;
    if (Fe.current = {
      selections: n?.selections,
      maxMode: n?.maxMode,
      multiModelMode: n?.multiModelMode
    }, Ne === null) return;
    const tt = xWt(n?.selections ?? []),
      ot = G.multiModelMode && G.selections.length === 0 && tt && n?.selections !== void 0;
    n?.selections !== void 0 && !iTp(Ne.selections, n.selections) && !ot && Y({
      type: "SET_SELECTIONS",
      selections: n.selections
    }), n?.maxMode !== void 0 && n.maxMode !== Ne.maxMode && Y({
      type: "SET_MAX_MODE",
      enabled: n.maxMode
    }), n?.multiModelMode !== void 0 && n.multiModelMode !== Ne.multiModelMode && Y({
      type: "SET_MULTI_MODEL_MODE",
      enabled: n.multiModelMode
    });
  }, [n?.selections, n?.maxMode, n?.multiModelMode, G.multiModelMode, G.selections.length]);
  const we = tG(Ne => {
      const tt = d?.[Ne];
      if (tt && tt.length > 0) {
        const ot = Re.find(gt => gt.name === Ne);
        return ot ? _we(ot, tt, G.maxMode) : tt;
      }
      return [];
    }, [d, Re, G.maxMode]),
    $e = tG((Ne, tt) => {
      const ot = tt ?? we(Ne),
        gt = Re.find(mt => mt.name === Ne);
      let pt = G.maxMode;
      if (gt && XEa(gt, ot) && !G.maxMode) {
        if (X) {
          De(() => {
            Y({
              type: "SET_MAX_MODE",
              enabled: !0
            }), a?.(!0), Y({
              type: "SELECT_MODEL",
              modelId: Ne,
              parameters: ot
            }), ge(Ne), s?.([{
              modelId: Ne,
              count: 1,
              parameters: ot
            }], !0);
          });
          return;
        }
        pt = !0, Y({
          type: "SET_MAX_MODE",
          enabled: !0
        }), a?.(!0);
      }
      Y({
        type: "SELECT_MODEL",
        modelId: Ne,
        parameters: ot
      }), ge(Ne), s?.([{
        modelId: Ne,
        count: 1,
        parameters: ot
      }], pt);
    }, [we, Re, G.maxMode, X, De, ge, a, s]),
    Le = tG((Ne, tt) => {
      const ot = tt ?? we(Ne),
        gt = G.selections.some(bt => bt.modelId === Ne);
      let pt = G.maxMode;
      if (gt && G.selections.length <= 1 || !gt && r !== void 0 && sTp(G.selections) >= r) return;
      if (!gt) {
        const bt = Re.find(It => It.name === Ne);
        if (bt && XEa(bt, ot) && !G.maxMode) {
          if (X) {
            De(() => {
              Y({
                type: "SET_MAX_MODE",
                enabled: !0
              }), a?.(!0);
              const It = [...G.selections, {
                modelId: Ne,
                count: 1,
                parameters: ot
              }];
              Y({
                type: "TOGGLE_MODEL",
                modelId: Ne,
                parameters: ot
              }), ge(Ne), s?.(It, !0);
            });
            return;
          }
          pt = !0, Y({
            type: "SET_MAX_MODE",
            enabled: !0
          }), a?.(!0);
        }
      }
      const mt = gt ? G.selections.filter(bt => bt.modelId !== Ne) : [...G.selections, {
        modelId: Ne,
        count: 1,
        parameters: ot
      }];
      Y({
        type: "TOGGLE_MODEL",
        modelId: Ne,
        parameters: ot
      }), gt || ge(Ne), s?.(mt, pt);
    }, [we, Re, G.selections, G.maxMode, r, X, De, ge, a, s]),
    qe = tG((Ne, tt) => {
      let ot = tt;
      if (r !== void 0) {
        const pt = G.selections.reduce((bt, It) => It.modelId === Ne ? bt : bt + (It.count ?? 1), 0),
          mt = Math.max(1, r - pt);
        ot = Math.min(ot, mt);
      }
      Y({
        type: "SET_MODEL_COUNT",
        modelId: Ne,
        count: ot
      });
      const gt = G.selections.map(pt => pt.modelId === Ne ? {
        ...pt,
        count: ot
      } : pt);
      s?.(gt, G.maxMode);
    }, [r, G.selections, G.maxMode, s]),
    Ue = tG((Ne, tt, ot, gt) => {
      const pt = Re.find(nn => nn.name === Ne);
      if (!pt) return;
      const mt = G.selections.find(nn => nn.modelId === Ne),
        bt = mt !== void 0,
        It = !bt && gt?.selectModelIfNeeded === !0;
      if (It && G.multiModelMode && r !== void 0 && sTp(G.selections) >= r) return;
      const Et = mt ? mt.parameters : we(Ne),
        Tt = Qup(pt, Et, tt, ot, G.maxMode),
        Gt = Tt.parameters,
        jt = bt ? G.selections.map(nn => nn.modelId === Ne ? {
          ...nn,
          parameters: Gt
        } : nn) : G.multiModelMode ? [...G.selections, {
          modelId: Ne,
          count: 1,
          parameters: Gt
        }] : [{
          modelId: Ne,
          count: 1,
          parameters: Gt
        }],
        Ft = nn => {
          bt ? (Y({
            type: "SET_MODEL_PARAMETERS",
            modelId: Ne,
            parameters: Gt
          }), s?.(jt, nn)) : It && (Y({
            type: "SET_SELECTIONS",
            selections: jt
          }), ge(Ne), s?.(jt, nn)), u?.(Ne, Gt), gt?.onApplied?.();
        };
      let Wt = Tt.maxMode;
      if (Tt.variant.isMaxMode && !G.maxMode) {
        if (X) {
          De(() => {
            Y({
              type: "SET_MAX_MODE",
              enabled: !0
            }), a?.(!0), Ft(!0);
          });
          return;
        }
        Y({
          type: "SET_MAX_MODE",
          enabled: !0
        }), a?.(!0);
      } else !Tt.maxMode && G.maxMode && (Y({
        type: "SET_MAX_MODE",
        enabled: !1
      }), a?.(!1));
      Ft(Wt);
    }, [Re, G.selections, G.maxMode, G.multiModelMode, we, r, X, De, ge, a, s, u]),
    Pe = tG(Ne => {
      const tt = xWt(G.selections);
      if (Ne === tt) return;
      if (Ne) {
        const pt = rTp(G.selections),
          bt = [{
            modelId: "default",
            count: 1,
            parameters: we("default")
          }],
          It = G.multiModelMode;
        Y({
          type: "APPLY_AUTO_MODE_TRANSITION",
          selections: bt,
          selectionWhenAutoIsUnselected: pt,
          multiModelMode: It ? !1 : void 0
        }), s?.(bt, G.maxMode), It && l?.(!1), o?.(!0);
        return;
      }
      const ot = G.selectionWhenAutoIsUnselected;
      let gt;
      if (ot !== void 0 && ot.length > 0) gt = rTp(ot), Y({
        type: "APPLY_AUTO_MODE_TRANSITION",
        selections: gt,
        selectionWhenAutoIsUnselected: void 0
      });else if (Re.length > 0) {
        const pt = Re[0],
          mt = we(pt.name);
        gt = [{
          modelId: pt.name,
          count: 1,
          parameters: mt
        }], Y({
          type: "APPLY_AUTO_MODE_TRANSITION",
          selections: gt,
          selectionWhenAutoIsUnselected: void 0
        });
      } else gt = [], Y({
        type: "APPLY_AUTO_MODE_TRANSITION",
        selections: [],
        selectionWhenAutoIsUnselected: void 0
      });
      s?.(gt, G.maxMode), o?.(!1);
    }, [G.selections, G.selectionWhenAutoIsUnselected, G.multiModelMode, G.maxMode, Re, we, o, l, s]),
    Oe = tG(() => {
      Y({
        type: "ENTER_NAMED_MODELS_VIEW"
      });
    }, []),
    Je = tG(() => {
      Y({
        type: "ENTER_ROUTED_MODEL_VIEW"
      });
    }, []),
    it = tG(() => {
      const {
          selections: Ne,
          models: tt
        } = Me.current,
        ot = lNS(Ne, pt => aNS(pt, tt)),
        gt = U.routedModelViewConfig?.hideRoutedModelView && ot === "routed-model" ? "named-model" : ot;
      Y({
        type: "SET_VIEW_WHILE_OPENED",
        view: gt
      });
    }, [U.routedModelViewConfig?.hideRoutedModelView]),
    rt = tG(Ne => {
      if (Ne && !G.maxMode && X) {
        De(() => {
          Y({
            type: "SET_MAX_MODE",
            enabled: !0
          }), a?.(!0);
        });
        return;
      }
      let tt = null;
      if (G.selections.length > 0) {
        const ot = G.selections.map(gt => {
          const pt = Re.find(It => It.name === gt.modelId);
          if (!pt) return gt;
          const mt = gt.parameters,
            bt = T0n(pt, mt);
          if (!Ne && bt?.isMaxMode) {
            const It = YEa(pt, mt, Ne);
            return It ? {
              ...gt,
              parameters: It.parameters
            } : gt;
          }
          return gt;
        });
        iTp(G.selections, ot) || (tt = ot, Y({
          type: "SET_SELECTIONS",
          selections: ot
        }));
      }
      Y({
        type: "SET_MAX_MODE",
        enabled: Ne
      }), a?.(Ne), tt && s?.(tt, Ne);
    }, [Re, G.selections, G.maxMode, X, De, a, s]),
    Ke = tG(Ne => {
      if ((c?.(Ne) ?? !0) && (Y({
        type: "SET_MULTI_MODEL_MODE",
        enabled: Ne
      }), l?.(Ne), Ne && xWt(G.selections) && o?.(!1), !Ne && G.selections.length > 0)) {
        const ot = G.selections[0],
          gt = {
            ...ot,
            count: 1
          };
        (G.selections.length > 1 || (ot.count ?? 1) > 1) && (Y({
          type: "SET_SELECTIONS",
          selections: [gt]
        }), s?.([gt], G.maxMode));
      }
    }, [G.selections, G.maxMode, l, c, o, s]),
    nt = tG(Ne => {
      const tt = G.selections.some(ot => ot.modelId === Ne);
      if (w?.(Ne), tt) {
        Y({
          type: "SET_MODEL_PARAMETERS",
          modelId: Ne,
          parameters: []
        });
        const ot = G.selections.map(gt => gt.modelId === Ne ? {
          ...gt,
          parameters: []
        } : gt);
        s?.(ot, G.maxMode);
      }
    }, [G.selections, G.maxMode, s, w]),
    ze = tG(() => {
      const Ne = Te.current;
      if (Ne === null || Ce.current) return !1;
      Ce.current = !0;
      try {
        return Ne(), !0;
      } finally {
        De(null), Ce.current = !1;
      }
    }, [De]),
    ct = tG(() => {
      De(null);
    }, [De]),
    ht = Gbi(() => Ee === null ? {
      status: "idle"
    } : {
      status: "pending",
      confirm: ze,
      cancel: ct
    }, [Ee, ze, ct]),
    xe = tG(() => {
      it(), te(!1), re(void 0), ct();
      const {
        selections: Ne,
        models: tt,
        promotedSectionLayout: ot
      } = Me.current;
      oe(ot === void 0 ? null : eNS(Ne, tt, ot));
    }, [it, ct]),
    lt = T,
    He = Gbi(() => ({
      state: G,
      models: Re,
      maxModelCount: i,
      maxSelectedModelCount: r,
      hasSeenDismissibleParameterBadge: me,
      markDismissibleParameterBadgesSeen: fe,
      markDismissibleModelBadgesSelected: ge,
      shouldShowModelPickerBadge: _e,
      showNewModelsDot: _,
      markNewModelBadgesSeen: b,
      selectModel: $e,
      toggleModelSelection: Le,
      setModelCount: qe,
      setModelParameter: Ue,
      setAutoMode: Pe,
      enterNamedModelsView: Oe,
      enterRoutedModelView: Je,
      syncPickerView: it,
      setMaxMode: rt,
      setMultiModelMode: Ke,
      getParametersForModel: we,
      showAllModels: ee,
      setShowAllModels: te,
      defaultVisibleModelIds: S,
      promotedSectionLayout: k,
      otherModelsExpandedOverride: ie,
      setOtherModelsExpandedOverride: re,
      promotedLayoutPlan: se,
      beginPickerSession: xe,
      savedModelParameters: d,
      additionalVisibleModelIds: y,
      clearParameterPreferences: nt,
      disableModelParameterEditing: A,
      areNamedModelsDisabled: lt,
      namedModelSelectionDisabledTooltipMarkdown: I,
      maxModeToggleDisabled: P,
      maxModeToggleDisabledTooltip: M,
      pendingMaxModeAction: ht,
      confirmMaxMode: ze,
      cancelMaxModeConfirmation: ct,
      displayConfiguration: U,
      labels: Q,
      closeMenuOnModelSelect: $,
      onInteraction: H,
      multiModelToggleDisabled: W,
      multiModelToggleDisabledTooltip: z,
      contentConfiguration: K
    }), [G, Re, i, r, me, fe, ge, _e, _, b, $e, Le, qe, Ue, Pe, Oe, Je, it, rt, Ke, we, ee, S, k, ie, se, xe, d, y, nt, A, lt, I, P, M, ht, ze, ct, U, Q, $, H, W, z, K]);
  return nNS(fWr.Provider, {
    value: He,
    children: t
  });
}
var fWr,
  cTp,
  uTp,
  hDa,
  dTp,
  hTp,
  pTp,
  Xz = L({
    "ModelPickerContext.js"() {
      "use strict";

      E(), lDa(), Wbi(), J3S(), tNS(), z5e(), fWr = iNS(null), cTp = {
        selections: [],
        selectionWhenAutoIsUnselected: void 0,
        viewWhileOpened: "named-model",
        maxMode: !1,
        multiModelMode: !1
      }, uTp = Object.freeze([]), hDa = Object.freeze([]), dTp = () => {}, hTp = {
        rowMode: "legacy"
      }, pTp = {
        searchPlaceholder: "Search models",
        noModelsFound: "No models found",
        modelSelection: "Model selection",
        countOptions: "Count options",
        restoreDefaultParameters: "Restore default parameters",
        editParameters: "Edit"
      };
    }
  });
function _st(t) {
  return t?.routedModelViewConfig;
}
function mTp(t) {
  const e = _st(t)?.title?.trim();
  return e || void 0;
}
function fTp(t) {
  const n = _st(t)?.routedModelViewToNamedViewToggle?.subtitle?.trim();
  if (n !== void 0 && n !== "") return n;
}
function pDa(t) {
  return _st(t)?.routedModelViewToNamedViewToggle?.setToLastNamedModel;
}
function gTp(t) {
  const n = _st(t)?.routedModelViewToNamedViewToggle?.titleMarkdown?.trim();
  return n || void 0;
}
function vTp(t) {
  return _st(t)?.routedModelViewToNamedViewButton !== void 0;
}
function gWr(t) {
  return _st(t)?.routedModelViewToNamedViewToggle !== void 0;
}
function uNS(t) {
  return _st(t)?.hideSearchBar === !0;
}
function _Tp(t) {
  return t?.hideSearchBar === !0;
}
function mDa(t) {
  return t?.hideAddModels === !0;
}
function qbi(t) {
  const e = t?.modelSelectionRestrictionMessage?.trim();
  return e || void 0;
}
function bTp(t) {
  return _st(t)?.hideRoutedModelView === !0;
}
function yTp(t) {
  const n = _st(t)?.routedModelViewToNamedViewButton?.markdown?.trim();
  return n || void 0;
}
function fDa(t) {
  return t?.namedModelsViewConfig;
}
function dNS(t) {
  return fDa(t)?.namedViewToRoutedModelViewButton !== void 0;
}
function gDa(t, e) {
  return e !== !0 && dNS(t);
}
function hNS(t) {
  return fDa(t)?.namedViewToRoutedModelViewToggle !== void 0;
}
function pNS(t) {
  const n = fDa(t)?.namedViewToRoutedModelViewButton?.markdown?.trim();
  return n || void 0;
}
var eFe = L({
  "displayConfiguration.js"() {
    "use strict";

    E();
  }
});
function STp(t, e) {
  return (e ? t.tooltipDataForMaxMode ?? t.tooltipData : t.tooltipData)?.markdownContent;
}
function vDa({
  model: t,
  variant: e,
  maxMode: n,
  override: i
}) {
  return i ?? (t.parameterDefinitions.length > 0 ? e.tooltipData?.markdownContent : void 0) ?? STp(t, n);
}
var vWr = L({
  "modelTooltip.js"() {
    "use strict";

    E();
  }
});
import { jsx as kTp, Fragment as mNS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _Wr(t, e) {
  const n = t.length,
    i = e.map(s => ({
      start: Math.max(0, Math.min(s.start, n)),
      end: Math.max(0, Math.min(s.end, n))
    })).filter(s => s.end > s.start).sort((s, o) => s.start - o.start || s.end - o.end),
    r = [];
  for (const s of i) {
    const o = r[r.length - 1];
    if (!o) {
      r.push(s);
      continue;
    }
    s.start <= o.end ? o.end = Math.max(o.end, s.end) : r.push(s);
  }
  return r;
}
function wTp(t) {
  const e = [],
    n = [];
  let i = "",
    r = 0;
  for (; r < t.length;) {
    const s = t.codePointAt(r),
      o = s !== void 0 && s > 65535 ? 2 : 1,
      a = r + o,
      l = t.slice(r, a).toLocaleLowerCase();
    for (let c = 0; c < l.length; c++) e.push(r), n.push(a);
    i += l, r = a;
  }
  return {
    folded: i,
    originStart: e,
    originEnd: n
  };
}
function CTp(t) {
  const e = new Uint8Array(t.length + 1);
  let n = 0;
  for (const i of X8r(t)) e[n] = 1, n += i.length;
  return e[t.length] = 1, e;
}
function TTp(t, e, n, i, r) {
  let s = Math.max(0, Math.min(i, e.length)),
    o = Math.max(0, Math.min(r, e.length));
  for (; s > 0 && n[s] === 0;) s--;
  for (; o < e.length && n[o] === 0;) o++;
  if (o <= s) return;
  const a = t[t.length - 1];
  a !== void 0 && a.start === s && a.end === o || t.push({
    start: s,
    end: o
  });
}
function zbi({
  text: t,
  query: e
}) {
  if (!e) return [];
  const n = e.toLocaleLowerCase();
  if (n.length === 0) return [];
  const i = CTp(t),
    r = [],
    s = t.toLocaleLowerCase();
  if (s.length === t.length) {
    let c = 0;
    for (; c <= s.length;) {
      const u = s.indexOf(n, c);
      if (u === -1) break;
      TTp(r, t, i, u, u + n.length), c = u + 1;
    }
    return r;
  }
  const o = wTp(t),
    a = wTp(e).folded;
  if (a.length === 0) return [];
  let l = 0;
  for (; l <= o.folded.length;) {
    const c = o.folded.indexOf(a, l);
    if (c === -1) break;
    const u = c + a.length,
      d = o.originStart[c],
      h = o.originEnd[u - 1];
    d !== void 0 && h !== void 0 && TTp(r, t, i, d, h), l = c + 1;
  }
  return r;
}
function _Da(t) {
  const {
      text: e,
      query: n
    } = t,
    i = n.trim().toLocaleLowerCase();
  if (i.length === 0) return [];
  const r = Array.from(new Set(i.split(/\s+/).filter(s => s.length > 0))).sort((s, o) => o.length - s.length);
  return r.length === 0 ? [] : r.flatMap(s => zbi({
    text: e,
    query: s
  }));
}
function jwn(t, e, n = 20) {
  if (e.length === 0) return {
    text: t,
    matches: []
  };
  const i = _Wr(t, e),
    r = i[0];
  if (!r || r.start <= n) return {
    text: t,
    matches: i
  };
  const s = CTp(t);
  let o = Math.max(r.start - n, 0);
  for (; o > 0 && s[o] === 0;) o--;
  if (o === 0) return {
    text: t,
    matches: i
  };
  const a = `...${t.slice(o)}`,
    l = o - 3,
    c = i.map(u => ({
      start: u.start - l,
      end: u.end - l
    })).map(u => ({
      start: Math.max(0, Math.min(u.start, a.length)),
      end: Math.max(0, Math.min(u.end, a.length))
    })).filter(u => u.end > u.start);
  return {
    text: a,
    matches: c
  };
}
function tFe(t, e, n) {
  if (!e || e.length === 0) return t;
  const i = _Wr(t, e);
  if (i.length === 0) return t;
  const r = [];
  let s = 0;
  return i.forEach(o => {
    o.start > s && r.push(t.slice(s, o.start)), r.push(kTp("span", {
      className: n,
      children: t.slice(o.start, o.end)
    }, `highlight-${o.start}-${o.end}`)), s = o.end;
  }), s < t.length && r.push(t.slice(s)), kTp(mNS, {
    children: r
  });
}
var ETp = L({
  "search-highlighting.js"() {
    "use strict";

    E(), Q8r();
  }
});
function fNS(t) {
  return t.replace(/<[^>]*>/g, "");
}
function bDa(t) {
  return fNS(t).replace(ITp, "");
}
function gNS(t, e) {
  return zbi({
    text: t,
    query: e
  });
}
function vNS(t, e, n) {
  if (e.length === 0) return t;
  const i = _Wr(bDa(t), e);
  if (i.length === 0) return t;
  let r = "",
    s = 0,
    o = 0,
    a = 0,
    l = !1;
  for (; s < t.length;) {
    if (t[s] === "<") {
      l && (r += "</span>", l = !1);
      const u = t.indexOf(">", s);
      if (u === -1) {
        r += t.slice(s);
        break;
      }
      r += t.slice(s, u + 1), s = u + 1;
      continue;
    }
    if (t[s] === ":") {
      const u = t.slice(s).match(/^:icon-[a-z0-9-]+:/);
      if (u) {
        l && (r += "</span>", l = !1), r += u[0], s += u[0].length;
        continue;
      }
    }
    const c = i[a];
    if (c && o >= c.start && o < c.end && !l && (r += `<span class="${n}">`, l = !0), l && c && o >= c.end) {
      r += "</span>", l = !1, a++;
      const u = i[a];
      u && o >= u.start && o < u.end && (r += `<span class="${n}">`, l = !0);
    }
    r += t[s], s++, o++;
  }
  return l && (r += "</span>"), r;
}
var ITp,
  xTp = L({
    "searchHighlighting.js"() {
      "use strict";

      E(), ETp(), ITp = /:icon-[a-z0-9-]+:/g;
    }
  });
function wae(t) {
  return t ? bDa(t).replace(/\s+/g, " ").trim().toLowerCase() : "";
}
function ATp(t) {
  return t !== DTp && (yDa = wae(t), DTp = t), yDa;
}
function _NS(t) {
  let e = SDa.get(t);
  return e === void 0 && (e = wae(t.displayName), SDa.set(t, e)), e;
}
function RTp(t) {
  let e = kDa.get(t);
  if (e === void 0) {
    const n = t.visibleInRoutedModelView === !0 ? [] : t.variants.map(_NS),
      i = wae(t.clientDisplayName);
    e = {
      searchableText: [wae(t.name), wae(t.name.replace(/-/g, " ")), i, ...n].filter(Boolean).join(" "),
      variantNames: n,
      clientName: i
    }, kDa.set(t, e);
  }
  return e;
}
function PTp(t, e) {
  const n = ATp(e);
  return n ? RTp(t).searchableText.includes(n) : !0;
}
function MTp(t, e) {
  const n = ATp(e);
  if (!n) return 4;
  const {
    variantNames: i,
    clientName: r
  } = RTp(t);
  return i.some(s => s.startsWith(n)) ? 0 : i.some(s => s.includes(n)) ? 1 : r.startsWith(n) ? 2 : r.includes(n) ? 3 : 4;
}
var DTp,
  yDa,
  SDa,
  kDa,
  $wn = L({
    "modelSearch.js"() {
      "use strict";

      E(), xTp(), yDa = "", SDa = new WeakMap(), kDa = new WeakMap();
    }
  });
import { jsx as bNS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NTp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as yNS, useContext as SNS, useSyncExternalStore as kNS, useState as wNS, useLayoutEffect as CNS } from "./react-runtime/react/esm-index-production.js";
function TNS(t) {
  let e = t;
  const n = new Set();
  return {
    get: () => e,
    set: i => {
      if (i !== e) {
        e = i;
        for (const r of n) r();
      }
    },
    subscribe: i => (n.add(i), () => {
      n.delete(i);
    })
  };
}
function Vbi(t) {
  const e = SNS(wDa);
  if (!e) throw new Error(`${t} must be used within LegacyMenu.Content or LegacyMenu.SubMenuContent`);
  return e;
}
function bWr(t, e) {
  const n = NTp(3);
  let i;
  n[0] !== t || n[1] !== e ? (i = () => t.get() === e, n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const r = i;
  return kNS(t.subscribe, r, r);
}
function LTp(t) {
  const e = NTp(19),
    {
      children: n,
      activeIndex: i,
      setIsOpen: r,
      getItemProps: s,
      searchValue: o,
      closeOnSelect: a,
      virtualFocus: l,
      activeDescendantIdPrefix: c,
      shouldAllowPointerInteraction: u,
      closeMenuLayersOnSelect: d
    } = t,
    h = l === void 0 ? !1 : l;
  let p;
  e[0] !== i ? (p = () => TNS(i), e[0] = i, e[1] = p) : p = e[1];
  const [f] = wNS(p);
  let g, _;
  e[2] !== i || e[3] !== f ? (g = () => {
    f.set(i);
  }, _ = [f, i], e[2] = i, e[3] = f, e[4] = g, e[5] = _) : (g = e[4], _ = e[5]), CNS(g, _);
  let b;
  e[6] !== c || e[7] !== f || e[8] !== d || e[9] !== a || e[10] !== s || e[11] !== o || e[12] !== r || e[13] !== u || e[14] !== h ? (b = {
    activeIndexStore: f,
    setIsOpen: r,
    getItemProps: s,
    searchValue: o,
    closeOnSelect: a,
    virtualFocus: h,
    activeDescendantIdPrefix: c,
    shouldAllowPointerInteraction: u,
    closeMenuLayersOnSelect: d
  }, e[6] = c, e[7] = f, e[8] = d, e[9] = a, e[10] = s, e[11] = o, e[12] = r, e[13] = u, e[14] = h, e[15] = b) : b = e[15];
  const y = b;
  let S;
  return e[16] !== n || e[17] !== y ? (S = bNS(wDa.Provider, {
    value: y,
    children: n
  }), e[16] = n, e[17] = y, e[18] = S) : S = e[18], S;
}
var wDa,
  Hwn = L({
    "menu-item-context.js"() {
      "use strict";

      E(), wDa = yNS(null);
    }
  });
import { jsx as ENS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as INS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as xNS, useContext as ANS } from "./react-runtime/react/esm-index-production.js";
function bst(t) {
  const e = INS(3),
    {
      value: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = ENS(CDa.Provider, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function Kbi() {
  return ANS(CDa);
}
var AWt,
  CDa,
  yst = L({
    "menu-list-region-context.js"() {
      "use strict";

      E(), AWt = "data-ui-menu-item-region", CDa = xNS("body");
    }
  });
import { c as OTp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as RNS } from "./react-runtime/react/esm-index-production.js";
function FTp(t) {
  if (t.key === "ArrowDown" || t.key === "ArrowUp" || t.key === "ArrowLeft" || t.key === "ArrowRight" || t.key === "Home" || t.key === "End") return !0;
  if (!t.ctrlKey || t.metaKey) return !1;
  const e = t.key.toLowerCase();
  return e === "n" || e === "p" || e === "j" || e === "k";
}
function BTp(t, e) {
  if (!(t === void 0 || e === null || e < 0)) return `${t}-item-${e}`;
}
function Ybi(t, e) {
  const n = BTp(t, e);
  return n === void 0 ? {} : {
    id: n
  };
}
function UTp(t) {
  const {
    "aria-activedescendant": e,
    ...n
  } = t;
  return n;
}
function PNS(t, e) {
  if (e == null) return null;
  const n = t.current[e];
  return n instanceof HTMLElement ? n : null;
}
function MNS(t, e) {
  const n = t.current;
  for (let i = 0; i < n.length; i++) if (n[i]?.getAttribute(AWt) === e) return i;
  return null;
}
function jTp(t, e, n) {
  queueMicrotask(() => {
    const i = MNS(t, e);
    n(i ?? null);
  });
}
function $Tp(t, e) {
  if (!(t instanceof Element)) return null;
  const n = t.closest(GTp);
  if (!n) return null;
  const i = e.current.indexOf(n);
  return i >= 0 ? i : null;
}
function DNS(t, e) {
  if (!t) return () => {};
  for (const n of TDa) t.addEventListener(n, e, {
    passive: !0
  });
  return () => {
    for (const n of TDa) t.removeEventListener(n, e);
  };
}
function NNS({
  event: t,
  direction: e,
  activeIndex: n,
  listRef: i,
  restoreFocus: r
}) {
  const s = PNS(i, n);
  if (!s) return !1;
  t.preventDefault(), t.stopPropagation();
  const o = document.activeElement === t.currentTarget;
  return s.focus(), s.dispatchEvent(new KeyboardEvent("keydown", {
    key: e,
    bubbles: !0,
    cancelable: !0
  })), o && document.activeElement === s && r?.(), !0;
}
function HTp(t, e) {
  const n = OTp(3);
  let i;
  return n[0] !== t || n[1] !== e ? (i = r => {
    const s = t(r);
    if (e) return s;
    const {
      onPointerLeave: o,
      ...a
    } = s;
    return a;
  }, n[0] = t, n[1] = e, n[2] = i) : i = n[2], i;
}
function WTp() {
  const t = OTp(5),
    [e, n] = RNS(!0);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
    n(!1);
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = () => {
    n(!0);
  }, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = () => {
    n(!0);
  }, t[2] = a) : a = t[2];
  const l = a;
  let c;
  return t[3] !== e ? (c = {
    focusItemOnHoverEnabled: e,
    markKeyboardNavigation: r,
    markPointerNavigation: o,
    resetFocusItemOnHover: l
  }, t[3] = e, t[4] = c) : c = t[4], c;
}
var GTp,
  TDa,
  awt = L({
    "menu-navigation-utils.js"() {
      "use strict";

      E(), yst(), GTp = '[role="menuitem"]', TDa = ["pointermove", "mousemove"];
    }
  });
import { jsx as qTp, jsxs as zTp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as LNS } from "./react-runtime/react/esm-compiler-runtime-production.js";