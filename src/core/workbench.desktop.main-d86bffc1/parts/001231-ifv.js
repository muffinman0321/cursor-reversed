function ifv({
  children: e,
  models: t,
  initialState: n,
  maxModelCount: i,
  maxSelectedModelCount: r,
  onSelectionChange: s,
  onAutoModeChange: o,
  onMaxModeChange: a,
  onMultiModelModeChange: c,
  interceptBeforeSetMultiModel: l,
  onParameterPreferencesChange: u,
  savedModelParameters: h,
  seenNewParameterValueKeys: p = c5s,
  onMarkNewParameterValueSeen: g,
  selectedDismissibleModelBadgeKeys: f = c5s,
  onMarkDismissibleModelBadgeSelected: v,
  showNewModelsDot: b = !1,
  onMarkNewModelBadgesSeen: y = Wpu,
  additionalVisibleModelIds: w = Hpu,
  defaultVisibleModelIds: E,
  promotedSectionLayout: x,
  onClearParameterPreferences: A,
  disableNamedModelSelection: M = !1,
  namedModelSelectionDisabledTooltipMarkdown: D,
  disableModelParameterEditing: L = !1,
  maxModeToggleDisabled: O = !1,
  maxModeToggleDisabledTooltip: F,
  maxModeActionMode: H,
  preventCloseRef: B,
  displayConfiguration: G,
  labels: j,
  closeMenuOnModelSelect: q = !0,
  onInteraction: z,
  multiModelToggleDisabled: Y = !1,
  multiModelToggleDisabledTooltip: Z,
  contentConfiguration: X = Gpu
}) {
  const [K, Q] = Xgv(tfv, {
      ...$pu,
      ...n
    }),
    te = YAn(() => ({
      ...jpu,
      ...j
    }), [j]),
    ee = H === "deferred",
    [ne, oe] = H7t(!1),
    [ce, le] = H7t(void 0),
    [ue, de] = H7t(null),
    [pe, fe] = H7t(() => new Set()),
    me = YAn(() => new Set(p), [p]),
    [Ce, ye] = H7t(() => new Set()),
    ke = YAn(() => new Set(f), [f]),
    Re = J6((bt, Bt, Xt, tn) => {
      const ln = Ppu(bt, Bt, Xt, tn);
      return pe.has(ln) || me.has(ln);
    }, [me, pe]),
    Ne = J6((bt, Bt, Xt, tn) => {
      const ln = zAn(tn).filter($7t).map(an => Ppu(bt, Bt, Xt, an)).filter(an => !pe.has(an) && !me.has(an));
      if (ln.length !== 0) {
        fe(an => {
          const pn = new Set(an);
          for (const In of ln) pn.add(In);
          return pn;
        });
        for (const an of ln) g?.(an);
      }
    }, [g, me, pe]),
    Ke = J6(bt => H5i(Ce, bt) || H5i(ke, bt), [ke, Ce]),
    qe = J6(bt => {
      const Bt = t.find(tn => tn.name === bt);
      !zAn(Bt?.modelPickerBadges).some($7t) || H5i(Ce, bt) || H5i(ke, bt) || (ye(tn => {
        const ln = new Set(tn);
        return ln.add(bt), ln;
      }), v?.(bt));
    }, [t, v, ke, Ce]),
    je = J6((bt, Bt) => {
      if (!$7t(Bt) || !Ke(bt.name)) return !0;
      const Xt = U7t(Bt);
      return bt.parameterDefinitions.some(tn => (tn.parameterType?.enumParameter?.values ?? []).some(ln => !B7t(ln) && ln.modelPickerBadges?.some(an => U7t(an) === Xt && !Re(bt.name, tn.id, ln.value, an))));
    }, [Re, Ke]),
    [it, Ge] = H7t(null),
    Xe = W5i(null),
    Be = W5i(!1),
    dt = J6(bt => {
      Xe.current = bt, B && (B.current = bt !== null), Ge(bt === null ? null : () => bt);
    }, [B]);
  Zgv(() => () => {
    Xe.current = null, Be.current = !1, B && (B.current = !1);
  }, [B]);
  const et = t,
    Qe = W5i({
      selections: K.selections,
      models: et,
      promotedSectionLayout: x
    });
  Qe.current = {
    selections: K.selections,
    models: et,
    promotedSectionLayout: x
  };
  const lt = W5i(null);
  Qgv(() => {
    const bt = lt.current;
    if (lt.current = {
      selections: n?.selections,
      maxMode: n?.maxMode,
      multiModelMode: n?.multiModelMode
    }, bt === null) return;
    const Bt = xSt(n?.selections ?? []),
      Xt = K.multiModelMode && K.selections.length === 0 && Bt && n?.selections !== void 0;
    n?.selections !== void 0 && !Npu(bt.selections, n.selections) && !Xt && Q({
      type: "SET_SELECTIONS",
      selections: n.selections
    }), n?.maxMode !== void 0 && n.maxMode !== bt.maxMode && Q({
      type: "SET_MAX_MODE",
      enabled: n.maxMode
    }), n?.multiModelMode !== void 0 && n.multiModelMode !== bt.multiModelMode && Q({
      type: "SET_MULTI_MODEL_MODE",
      enabled: n.multiModelMode
    });
  }, [n?.selections, n?.maxMode, n?.multiModelMode, K.multiModelMode, K.selections.length]);
  const xe = J6(bt => {
      const Bt = h?.[bt];
      if (Bt && Bt.length > 0) {
        const Xt = et.find(tn => tn.name === bt);
        return Xt ? k1e(Xt, Bt, K.maxMode) : Bt;
      }
      return [];
    }, [h, et, K.maxMode]),
    rt = J6((bt, Bt) => {
      const Xt = Bt ?? xe(bt),
        tn = et.find(an => an.name === bt);
      let ln = K.maxMode;
      if (tn && Yru(tn, Xt) && !K.maxMode) {
        if (ee) {
          dt(() => {
            Q({
              type: "SET_MAX_MODE",
              enabled: !0
            }), a?.(!0), Q({
              type: "SELECT_MODEL",
              modelId: bt,
              parameters: Xt
            }), qe(bt), s?.([{
              modelId: bt,
              count: 1,
              parameters: Xt
            }], !0);
          });
          return;
        }
        ln = !0, Q({
          type: "SET_MAX_MODE",
          enabled: !0
        }), a?.(!0);
      }
      Q({
        type: "SELECT_MODEL",
        modelId: bt,
        parameters: Xt
      }), qe(bt), s?.([{
        modelId: bt,
        count: 1,
        parameters: Xt
      }], ln);
    }, [xe, et, K.maxMode, ee, dt, qe, a, s]),
    Ue = J6((bt, Bt) => {
      const Xt = Bt ?? xe(bt),
        tn = K.selections.some(pn => pn.modelId === bt);
      let ln = K.maxMode;
      if (tn && K.selections.length <= 1 || !tn && r !== void 0 && Fpu(K.selections) >= r) return;
      if (!tn) {
        const pn = et.find(In => In.name === bt);
        if (pn && Yru(pn, Xt) && !K.maxMode) {
          if (ee) {
            dt(() => {
              Q({
                type: "SET_MAX_MODE",
                enabled: !0
              }), a?.(!0);
              const In = [...K.selections, {
                modelId: bt,
                count: 1,
                parameters: Xt
              }];
              Q({
                type: "TOGGLE_MODEL",
                modelId: bt,
                parameters: Xt
              }), qe(bt), s?.(In, !0);
            });
            return;
          }
          ln = !0, Q({
            type: "SET_MAX_MODE",
            enabled: !0
          }), a?.(!0);
        }
      }
      const an = tn ? K.selections.filter(pn => pn.modelId !== bt) : [...K.selections, {
        modelId: bt,
        count: 1,
        parameters: Xt
      }];
      Q({
        type: "TOGGLE_MODEL",
        modelId: bt,
        parameters: Xt
      }), tn || qe(bt), s?.(an, ln);
    }, [xe, et, K.selections, K.maxMode, r, ee, dt, qe, a, s]),
    mt = J6((bt, Bt) => {
      let Xt = Bt;
      if (r !== void 0) {
        const ln = K.selections.reduce((pn, In) => In.modelId === bt ? pn : pn + (In.count ?? 1), 0),
          an = Math.max(1, r - ln);
        Xt = Math.min(Xt, an);
      }
      Q({
        type: "SET_MODEL_COUNT",
        modelId: bt,
        count: Xt
      });
      const tn = K.selections.map(ln => ln.modelId === bt ? {
        ...ln,
        count: Xt
      } : ln);
      s?.(tn, K.maxMode);
    }, [r, K.selections, K.maxMode, s]),
    at = J6((bt, Bt, Xt, tn) => {
      const ln = et.find(Ti => Ti.name === bt);
      if (!ln) return;
      const an = K.selections.find(Ti => Ti.modelId === bt),
        pn = an !== void 0,
        In = !pn && tn?.selectModelIfNeeded === !0;
      if (In && K.multiModelMode && r !== void 0 && Fpu(K.selections) >= r) return;
      const Nn = an ? an.parameters : xe(bt),
        Ln = dQf(ln, Nn, Bt, Xt, K.maxMode),
        Ni = Ln.parameters,
        Hi = pn ? K.selections.map(Ti => Ti.modelId === bt ? {
          ...Ti,
          parameters: Ni
        } : Ti) : K.multiModelMode ? [...K.selections, {
          modelId: bt,
          count: 1,
          parameters: Ni
        }] : [{
          modelId: bt,
          count: 1,
          parameters: Ni
        }],
        Qn = Ti => {
          pn ? (Q({
            type: "SET_MODEL_PARAMETERS",
            modelId: bt,
            parameters: Ni
          }), s?.(Hi, Ti)) : In && (Q({
            type: "SET_SELECTIONS",
            selections: Hi
          }), qe(bt), s?.(Hi, Ti)), u?.(bt, Ni), tn?.onApplied?.();
        };
      let Bn = Ln.maxMode;
      if (Ln.variant.isMaxMode && !K.maxMode) {
        if (ee) {
          dt(() => {
            Q({
              type: "SET_MAX_MODE",
              enabled: !0
            }), a?.(!0), Qn(!0);
          });
          return;
        }
        Q({
          type: "SET_MAX_MODE",
          enabled: !0
        }), a?.(!0);
      } else !Ln.maxMode && K.maxMode && (Q({
        type: "SET_MAX_MODE",
        enabled: !1
      }), a?.(!1));
      Qn(Bn);
    }, [et, K.selections, K.maxMode, K.multiModelMode, xe, r, ee, dt, qe, a, s, u]),
    Je = J6(bt => {
      const Bt = xSt(K.selections);
      if (bt === Bt) return;
      if (bt) {
        const ln = Opu(K.selections),
          pn = [{
            modelId: "default",
            count: 1,
            parameters: xe("default")
          }],
          In = K.multiModelMode;
        Q({
          type: "APPLY_AUTO_MODE_TRANSITION",
          selections: pn,
          selectionWhenAutoIsUnselected: ln,
          multiModelMode: In ? !1 : void 0
        }), s?.(pn, K.maxMode), In && c?.(!1), o?.(!0);
        return;
      }
      const Xt = K.selectionWhenAutoIsUnselected;
      let tn;
      if (Xt !== void 0 && Xt.length > 0) tn = Opu(Xt), Q({
        type: "APPLY_AUTO_MODE_TRANSITION",
        selections: tn,
        selectionWhenAutoIsUnselected: void 0
      });else if (et.length > 0) {
        const ln = et[0],
          an = xe(ln.name);
        tn = [{
          modelId: ln.name,
          count: 1,
          parameters: an
        }], Q({
          type: "APPLY_AUTO_MODE_TRANSITION",
          selections: tn,
          selectionWhenAutoIsUnselected: void 0
        });
      } else tn = [], Q({
        type: "APPLY_AUTO_MODE_TRANSITION",
        selections: [],
        selectionWhenAutoIsUnselected: void 0
      });
      s?.(tn, K.maxMode), o?.(!1);
    }, [K.selections, K.selectionWhenAutoIsUnselected, K.multiModelMode, K.maxMode, et, xe, o, c, s]),
    ht = J6(() => {
      Q({
        type: "ENTER_NAMED_MODELS_VIEW"
      });
    }, []),
    Ot = J6(() => {
      Q({
        type: "ENTER_ROUTED_MODEL_VIEW"
      });
    }, []),
    Tt = J6(() => {
      const {
          selections: bt,
          models: Bt
        } = Qe.current,
        Xt = efv(bt, ln => Jgv(ln, Bt)),
        tn = G.routedModelViewConfig?.hideRoutedModelView && Xt === "routed-model" ? "named-model" : Xt;
      Q({
        type: "SET_VIEW_WHILE_OPENED",
        view: tn
      });
    }, [G.routedModelViewConfig?.hideRoutedModelView]),
    Wt = J6(bt => {
      if (bt && !K.maxMode && ee) {
        dt(() => {
          Q({
            type: "SET_MAX_MODE",
            enabled: !0
          }), a?.(!0);
        });
        return;
      }
      let Bt = null;
      if (K.selections.length > 0) {
        const Xt = K.selections.map(tn => {
          const ln = et.find(In => In.name === tn.modelId);
          if (!ln) return tn;
          const an = tn.parameters,
            pn = Kxn(ln, an);
          if (!bt && pn?.isMaxMode) {
            const In = Kru(ln, an, bt);
            return In ? {
              ...tn,
              parameters: In.parameters
            } : tn;
          }
          return tn;
        });
        Npu(K.selections, Xt) || (Bt = Xt, Q({
          type: "SET_SELECTIONS",
          selections: Xt
        }));
      }
      Q({
        type: "SET_MAX_MODE",
        enabled: bt
      }), a?.(bt), Bt && s?.(Bt, bt);
    }, [et, K.selections, K.maxMode, ee, dt, a, s]),
    Ht = J6(bt => {
      if ((l?.(bt) ?? !0) && (Q({
        type: "SET_MULTI_MODEL_MODE",
        enabled: bt
      }), c?.(bt), bt && xSt(K.selections) && o?.(!1), !bt && K.selections.length > 0)) {
        const Xt = K.selections[0],
          tn = {
            ...Xt,
            count: 1
          };
        (K.selections.length > 1 || (Xt.count ?? 1) > 1) && (Q({
          type: "SET_SELECTIONS",
          selections: [tn]
        }), s?.([tn], K.maxMode));
      }
    }, [K.selections, K.maxMode, c, l, o, s]),
    Pt = J6(bt => {
      const Bt = K.selections.some(Xt => Xt.modelId === bt);
      if (A?.(bt), Bt) {
        Q({
          type: "SET_MODEL_PARAMETERS",
          modelId: bt,
          parameters: []
        });
        const Xt = K.selections.map(tn => tn.modelId === bt ? {
          ...tn,
          parameters: []
        } : tn);
        s?.(Xt, K.maxMode);
      }
    }, [K.selections, K.maxMode, s, A]),
    Kt = J6(() => {
      const bt = Xe.current;
      if (bt === null || Be.current) return !1;
      Be.current = !0;
      try {
        return bt(), !0;
      } finally {
        dt(null), Be.current = !1;
      }
    }, [dt]),
    gt = J6(() => {
      dt(null);
    }, [dt]),
    st = YAn(() => it === null ? {
      status: "idle"
    } : {
      status: "pending",
      confirm: Kt,
      cancel: gt
    }, [it, Kt, gt]),
    tt = J6(() => {
      Tt(), oe(!1), le(void 0), gt();
      const {
        selections: bt,
        models: Bt,
        promotedSectionLayout: Xt
      } = Qe.current;
      de(Xt === void 0 ? null : qgv(bt, Bt, Xt));
    }, [Tt, gt]),
    St = M,
    kt = YAn(() => ({
      state: K,
      models: et,
      maxModelCount: i,
      maxSelectedModelCount: r,
      hasSeenDismissibleParameterBadge: Re,
      markDismissibleParameterBadgesSeen: Ne,
      markDismissibleModelBadgesSelected: qe,
      shouldShowModelPickerBadge: je,
      showNewModelsDot: b,
      markNewModelBadgesSeen: y,
      selectModel: rt,
      toggleModelSelection: Ue,
      setModelCount: mt,
      setModelParameter: at,
      setAutoMode: Je,
      enterNamedModelsView: ht,
      enterRoutedModelView: Ot,
      syncPickerView: Tt,
      setMaxMode: Wt,
      setMultiModelMode: Ht,
      getParametersForModel: xe,
      showAllModels: ne,
      setShowAllModels: oe,
      defaultVisibleModelIds: E,
      promotedSectionLayout: x,
      otherModelsExpandedOverride: ce,
      setOtherModelsExpandedOverride: le,
      promotedLayoutPlan: ue,
      beginPickerSession: tt,
      savedModelParameters: h,
      additionalVisibleModelIds: w,
      clearParameterPreferences: Pt,
      disableModelParameterEditing: L,
      areNamedModelsDisabled: St,
      namedModelSelectionDisabledTooltipMarkdown: D,
      maxModeToggleDisabled: O,
      maxModeToggleDisabledTooltip: F,
      pendingMaxModeAction: st,
      confirmMaxMode: Kt,
      cancelMaxModeConfirmation: gt,
      displayConfiguration: G,
      labels: te,
      closeMenuOnModelSelect: q,
      onInteraction: z,
      multiModelToggleDisabled: Y,
      multiModelToggleDisabledTooltip: Z,
      contentConfiguration: X
    }), [K, et, i, r, Re, Ne, qe, je, b, y, rt, Ue, mt, at, Je, ht, Ot, Tt, Wt, Ht, xe, ne, E, x, ce, ue, tt, h, w, Pt, L, St, D, O, F, st, Kt, gt, G, te, q, z, Y, Z, X]);
  return Kgv(G5i.Provider, {
    value: kt,
    children: e
  });
}
var G5i,
  $pu,
  Hpu,
  c5s,
  Wpu,
  Gpu,
  jpu,
  d8 = W({
    "ModelPickerContext.js"() {
      "use strict";

      I(), a5s(), KAn(), Vgv(), zgv(), w1e(), G5i = Ygv(null), $pu = {
        selections: [],
        selectionWhenAutoIsUnselected: void 0,
        viewWhileOpened: "named-model",
        maxMode: !1,
        multiModelMode: !1
      }, Hpu = Object.freeze([]), c5s = Object.freeze([]), Wpu = () => {}, Gpu = {
        rowMode: "legacy"
      }, jpu = {
        searchPlaceholder: "Search models",
        noModelsFound: "No models found",
        modelSelection: "Model selection",
        countOptions: "Count options",
        restoreDefaultParameters: "Restore default parameters",
        editParameters: "Edit"
      };
    }
  });
function gUe(e) {
  return e?.routedModelViewConfig;
}
function Vpu(e) {
  const t = gUe(e)?.title?.trim();
  return t || void 0;
}
function qpu(e) {
  const n = gUe(e)?.routedModelViewToNamedViewToggle?.subtitle?.trim();
  if (n !== void 0 && n !== "") return n;
}
function l5s(e) {
  return gUe(e)?.routedModelViewToNamedViewToggle?.setToLastNamedModel;
}
function zpu(e) {
  const n = gUe(e)?.routedModelViewToNamedViewToggle?.titleMarkdown?.trim();
  return n || void 0;
}
function Kpu(e) {
  return gUe(e)?.routedModelViewToNamedViewButton !== void 0;
}
function j5i(e) {
  return gUe(e)?.routedModelViewToNamedViewToggle !== void 0;
}
function rfv(e) {
  return gUe(e)?.hideSearchBar === !0;
}
function sfv(e) {
  return e?.hideSearchBar === !0;
}
function Ypu(e) {
  return e?.hideAddModels === !0;
}
function V5i(e) {
  const t = e?.modelSelectionRestrictionMessage?.trim();
  return t || void 0;
}
function Xpu(e) {
  return gUe(e)?.hideRoutedModelView === !0;
}
function Zpu(e) {
  const n = gUe(e)?.routedModelViewToNamedViewButton?.markdown?.trim();
  return n || void 0;
}
function u5s(e) {
  return e?.namedModelsViewConfig;
}
function ofv(e) {
  return u5s(e)?.namedViewToRoutedModelViewButton !== void 0;
}
function d5s(e, t) {
  return t !== !0 && ofv(e);
}
function afv(e) {
  return u5s(e)?.namedViewToRoutedModelViewToggle !== void 0;
}
function cfv(e) {
  const n = u5s(e)?.namedViewToRoutedModelViewButton?.markdown?.trim();
  return n || void 0;
}
var LPe = W({
  "displayConfiguration.js"() {
    "use strict";

    I();
  }
});
function Qpu(e, t) {
  return (t ? e.tooltipDataForMaxMode ?? e.tooltipData : e.tooltipData)?.markdownContent;
}
function h5s({
  model: e,
  variant: t,
  maxMode: n,
  override: i
}) {
  return i ?? (e.parameterDefinitions.length > 0 ? t.tooltipData?.markdownContent : void 0) ?? Qpu(e, n);
}
var q5i = W({
  "modelTooltip.js"() {
    "use strict";

    I();
  }
});
import { jsx as Jpu, Fragment as lfv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function p5s(e, t) {
  const n = e.length,
    i = t.map(s => ({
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
function emu(e) {
  const t = [],
    n = [];
  let i = "",
    r = 0;
  for (; r < e.length;) {
    const s = e.codePointAt(r),
      o = s !== void 0 && s > 65535 ? 2 : 1,
      a = r + o,
      c = e.slice(r, a).toLocaleLowerCase();
    for (let l = 0; l < c.length; l++) t.push(r), n.push(a);
    i += c, r = a;
  }
  return {
    folded: i,
    originStart: t,
    originEnd: n
  };
}
function tmu(e) {
  const t = new Uint8Array(e.length + 1);
  let n = 0;
  for (const i of cOs(e)) t[n] = 1, n += i.length;
  return t[e.length] = 1, t;
}
function nmu(e, t, n, i, r) {
  let s = Math.max(0, Math.min(i, t.length)),
    o = Math.max(0, Math.min(r, t.length));
  for (; s > 0 && n[s] === 0;) s--;
  for (; o < t.length && n[o] === 0;) o++;
  if (o <= s) return;
  const a = e[e.length - 1];
  a !== void 0 && a.start === s && a.end === o || e.push({
    start: s,
    end: o
  });
}
function imu({
  text: e,
  query: t
}) {
  if (!t) return [];
  const n = t.toLocaleLowerCase();
  if (n.length === 0) return [];
  const i = tmu(e),
    r = [],
    s = e.toLocaleLowerCase();
  if (s.length === e.length) {
    let l = 0;
    for (; l <= s.length;) {
      const u = s.indexOf(n, l);
      if (u === -1) break;
      nmu(r, e, i, u, u + n.length), l = u + 1;
    }
    return r;
  }
  const o = emu(e),
    a = emu(t).folded;
  if (a.length === 0) return [];
  let c = 0;
  for (; c <= o.folded.length;) {
    const l = o.folded.indexOf(a, c);
    if (l === -1) break;
    const u = l + a.length,
      h = o.originStart[l],
      p = o.originEnd[u - 1];
    h !== void 0 && p !== void 0 && nmu(r, e, i, h, p), c = l + 1;
  }
  return r;
}
function ufv(e) {
  const {
      text: t,
      query: n
    } = e,
    i = n.trim().toLocaleLowerCase();
  if (i.length === 0) return [];
  const r = Array.from(new Set(i.split(/\s+/).filter(s => s.length > 0))).sort((s, o) => o.length - s.length);
  return r.length === 0 ? [] : r.flatMap(s => imu({
    text: t,
    query: s
  }));
}
function XAn(e, t, n = 20) {
  if (t.length === 0) return {
    text: e,
    matches: []
  };
  const i = p5s(e, t),
    r = i[0];
  if (!r || r.start <= n) return {
    text: e,
    matches: i
  };
  const s = tmu(e);
  let o = Math.max(r.start - n, 0);
  for (; o > 0 && s[o] === 0;) o--;
  if (o === 0) return {
    text: e,
    matches: i
  };
  const a = `...${e.slice(o)}`,
    c = o - 3,
    l = i.map(u => ({
      start: u.start - c,
      end: u.end - c
    })).map(u => ({
      start: Math.max(0, Math.min(u.start, a.length)),
      end: Math.max(0, Math.min(u.end, a.length))
    })).filter(u => u.end > u.start);
  return {
    text: a,
    matches: l
  };
}
function W7t(e, t, n) {
  if (!t || t.length === 0) return e;
  const i = p5s(e, t);
  if (i.length === 0) return e;
  const r = [];
  let s = 0;
  return i.forEach(o => {
    o.start > s && r.push(e.slice(s, o.start)), r.push(Jpu("span", {
      className: n,
      children: e.slice(o.start, o.end)
    }, `highlight-${o.start}-${o.end}`)), s = o.end;
  }), s < e.length && r.push(e.slice(s)), Jpu(lfv, {
    children: r
  });
}
var rmu = W({
  "search-highlighting.js"() {
    "use strict";

    I(), uOs();
  }
});
function dfv(e) {
  return e.replace(/<[^>]*>/g, "");
}
function m5s(e) {
  return dfv(e).replace(smu, "");
}
function hfv(e, t) {
  return imu({
    text: e,
    query: t
  });
}
function pfv(e, t, n) {
  if (t.length === 0) return e;
  const i = p5s(m5s(e), t);
  if (i.length === 0) return e;
  let r = "",
    s = 0,
    o = 0,
    a = 0,
    c = !1;
  for (; s < e.length;) {
    if (e[s] === "<") {
      c && (r += "</span>", c = !1);
      const u = e.indexOf(">", s);
      if (u === -1) {
        r += e.slice(s);
        break;
      }
      r += e.slice(s, u + 1), s = u + 1;
      continue;
    }
    if (e[s] === ":") {
      const u = e.slice(s).match(/^:icon-[a-z0-9-]+:/);
      if (u) {
        c && (r += "</span>", c = !1), r += u[0], s += u[0].length;
        continue;
      }
    }
    const l = i[a];
    if (l && o >= l.start && o < l.end && !c && (r += `<span class="${n}">`, c = !0), c && l && o >= l.end) {
      r += "</span>", c = !1, a++;
      const u = i[a];
      u && o >= u.start && o < u.end && (r += `<span class="${n}">`, c = !0);
    }
    r += e[s], s++, o++;
  }
  return c && (r += "</span>"), r;
}
var smu,
  omu = W({
    "searchHighlighting.js"() {
      "use strict";

      I(), rmu(), smu = /:icon-[a-z0-9-]+:/g;
    }
  });
function VX(e) {
  return e ? m5s(e).replace(/\s+/g, " ").trim().toLowerCase() : "";
}
function amu(e) {
  return e !== dmu && (g5s = VX(e), dmu = e), g5s;
}
function mfv(e) {
  let t = f5s.get(e);
  return t === void 0 && (t = VX(e.displayName), f5s.set(e, t)), t;
}
function cmu(e) {
  let t = v5s.get(e);
  if (t === void 0) {
    const n = e.visibleInRoutedModelView === !0 ? [] : e.variants.map(mfv),
      i = VX(e.clientDisplayName);
    t = {
      searchableText: [VX(e.name), VX(e.name.replace(/-/g, " ")), i, ...n].filter(Boolean).join(" "),
      variantNames: n,
      clientName: i
    }, v5s.set(e, t);
  }
  return t;
}
function lmu(e, t) {
  const n = amu(t);
  return n ? cmu(e).searchableText.includes(n) : !0;
}
function umu(e, t) {
  const n = amu(t);
  if (!n) return 4;
  const {
    variantNames: i,
    clientName: r
  } = cmu(e);
  return i.some(s => s.startsWith(n)) ? 0 : i.some(s => s.includes(n)) ? 1 : r.startsWith(n) ? 2 : r.includes(n) ? 3 : 4;
}
var dmu,
  g5s,
  f5s,
  v5s,
  G7t = W({
    "modelSearch.js"() {
      "use strict";

      I(), omu(), g5s = "", f5s = new WeakMap(), v5s = new WeakMap();
    }
  });
import { jsx as gfv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hmu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as ffv, useContext as vfv, useSyncExternalStore as _fv, useState as bfv, useLayoutEffect as yfv } from "./react-runtime/react/esm-index-production.js";
function Sfv(e) {
  let t = e;
  const n = new Set();
  return {
    get: () => t,
    set: i => {
      if (i !== t) {
        t = i;
        for (const r of n) r();
      }
    },
    subscribe: i => (n.add(i), () => {
      n.delete(i);
    })
  };
}
function ZAn(e) {
  const t = vfv(_5s);
  if (!t) throw new Error(`${e} must be used within LegacyMenu.Content or LegacyMenu.SubMenuContent`);
  return t;
}
function z5i(e, t) {
  const n = hmu(3);
  let i;
  n[0] !== e || n[1] !== t ? (i = () => e.get() === t, n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  return _fv(e.subscribe, r, r);
}
function pmu(e) {
  const t = hmu(19),
    {
      children: n,
      activeIndex: i,
      setIsOpen: r,
      getItemProps: s,
      searchValue: o,
      closeOnSelect: a,
      virtualFocus: c,
      activeDescendantIdPrefix: l,
      shouldAllowPointerInteraction: u,
      closeMenuLayersOnSelect: h
    } = e,
    p = c === void 0 ? !1 : c;
  let g;
  t[0] !== i ? (g = () => Sfv(i), t[0] = i, t[1] = g) : g = t[1];
  const [f] = bfv(g);
  let v, b;
  t[2] !== i || t[3] !== f ? (v = () => {
    f.set(i);
  }, b = [f, i], t[2] = i, t[3] = f, t[4] = v, t[5] = b) : (v = t[4], b = t[5]), yfv(v, b);
  let y;
  t[6] !== l || t[7] !== f || t[8] !== h || t[9] !== a || t[10] !== s || t[11] !== o || t[12] !== r || t[13] !== u || t[14] !== p ? (y = {
    activeIndexStore: f,
    setIsOpen: r,
    getItemProps: s,
    searchValue: o,
    closeOnSelect: a,
    virtualFocus: p,
    activeDescendantIdPrefix: l,
    shouldAllowPointerInteraction: u,
    closeMenuLayersOnSelect: h
  }, t[6] = l, t[7] = f, t[8] = h, t[9] = a, t[10] = s, t[11] = o, t[12] = r, t[13] = u, t[14] = p, t[15] = y) : y = t[15];
  const w = y;
  let E;
  return t[16] !== n || t[17] !== w ? (E = gfv(_5s.Provider, {
    value: w,
    children: n
  }), t[16] = n, t[17] = w, t[18] = E) : E = t[18], E;
}
var _5s,
  j7t = W({
    "menu-item-context.js"() {
      "use strict";

      I(), _5s = ffv(null);
    }
  });
import { jsx as kfv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wfv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Cfv, useContext as Tfv } from "./react-runtime/react/esm-index-production.js";
function fUe(e) {
  const t = wfv(3),
    {
      value: n,
      children: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = kfv(b5s.Provider, {
    value: n,
    children: i
  }), t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function QAn() {
  return Tfv(b5s);
}
var ASt,
  b5s,
  vUe = W({
    "menu-list-region-context.js"() {
      "use strict";

      I(), ASt = "data-ui-menu-item-region", b5s = Cfv("body");
    }
  });
import { c as mmu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Efv } from "./react-runtime/react/esm-index-production.js";
function gmu(e) {
  if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Home" || e.key === "End") return !0;
  if (!e.ctrlKey || e.metaKey) return !1;
  const t = e.key.toLowerCase();
  return t === "n" || t === "p" || t === "j" || t === "k";
}
function fmu(e, t) {
  if (!(e === void 0 || t === null || t < 0)) return `${e}-item-${t}`;
}
function JAn(e, t) {
  const n = fmu(e, t);
  return n === void 0 ? {} : {
    id: n
  };
}
function vmu(e) {
  const {
    "aria-activedescendant": t,
    ...n
  } = e;
  return n;
}
function Ifv(e, t) {
  if (t == null) return null;
  const n = e.current[t];
  return n instanceof HTMLElement ? n : null;
}
function xfv(e, t) {
  const n = e.current;
  for (let i = 0; i < n.length; i++) if (n[i]?.getAttribute(ASt) === t) return i;
  return null;
}
function _mu(e, t, n) {
  queueMicrotask(() => {
    const i = xfv(e, t);
    n(i ?? null);
  });
}
function bmu(e, t) {
  if (!(e instanceof Element)) return null;
  const n = e.closest(kmu);
  if (!n) return null;
  const i = t.current.indexOf(n);
  return i >= 0 ? i : null;
}
function Afv(e, t) {
  if (!e) return () => {};
  for (const n of y5s) e.addEventListener(n, t, {
    passive: !0
  });
  return () => {
    for (const n of y5s) e.removeEventListener(n, t);
  };
}
function Rfv({
  event: e,
  direction: t,
  activeIndex: n,
  listRef: i,
  restoreFocus: r
}) {
  const s = Ifv(i, n);
  if (!s) return !1;
  e.preventDefault(), e.stopPropagation();
  const o = document.activeElement === e.currentTarget;
  return s.focus(), s.dispatchEvent(new KeyboardEvent("keydown", {
    key: t,
    bubbles: !0,
    cancelable: !0
  })), o && document.activeElement === s && r?.(), !0;
}
function ymu(e, t) {
  const n = mmu(3);
  let i;
  return n[0] !== e || n[1] !== t ? (i = r => {
    const s = e(r);
    if (t) return s;
    const {
      onPointerLeave: o,
      ...a
    } = s;
    return a;
  }, n[0] = e, n[1] = t, n[2] = i) : i = n[2], i;
}
function Smu() {
  const e = mmu(5),
    [t, n] = Efv(!0);
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
    n(!1);
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = () => {
    n(!0);
  }, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = () => {
    n(!0);
  }, e[2] = a) : a = e[2];
  const c = a;
  let l;
  return e[3] !== t ? (l = {
    focusItemOnHoverEnabled: t,
    markKeyboardNavigation: r,
    markPointerNavigation: o,
    resetFocusItemOnHover: c
  }, e[3] = t, e[4] = l) : l = e[4], l;
}
var kmu,
  y5s,
  EJe = W({
    "menu-navigation-utils.js"() {
      "use strict";

      I(), vUe(), kmu = '[role="menuitem"]', y5s = ["pointermove", "mousemove"];
    }
  });
import { jsx as wmu, jsxs as Cmu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Mfv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function RSt(e) {
  const t = Mfv(25),
    {
      children: n,
      disabled: i,
      leading: r,
      trailing: s,
      rightFallback: o,
      trailingAccessory: a,
      trailingHidden: c,
      wideLeft: l,
      leadingStyle: u,
      contentStyle: h,
      trailingStyle: p
    } = e,
    g = i === void 0 ? !1 : i,
    f = c === void 0 ? !1 : c,
    v = l === void 0 ? !1 : l,
    b = s ?? o,
    y = b != null || a != null;
  let w;
  t[0] !== u || t[1] !== v ? (w = $df({
    wideLeft: v
  }, u), t[0] = u, t[1] = v, t[2] = w) : w = t[2];
  const E = w;
  let x;
  t[3] !== h ? (x = Hdf(h), t[3] = h, t[4] = x) : x = t[4];
  const A = x;
  let M;
  t[5] !== g || t[6] !== f || t[7] !== p ? (M = Wdf({
    disabled: g,
    trailingHidden: f
  }, p), t[5] = g, t[6] = f, t[7] = p, t[8] = M) : M = t[8];
  const D = M;
  let L;
  t[9] !== r || t[10] !== E ? (L = r != null ? wmu("span", {
    className: E.className,
    style: E.style,
    "data-component": "menu-item-left",
    children: r
  }) : null, t[9] = r, t[10] = E, t[11] = L) : L = t[11];
  let O;
  t[12] !== n || t[13] !== A.className || t[14] !== A.style ? (O = wmu("div", {
    className: A.className,
    style: A.style,
    "data-component": "menu-item-content",
    children: n
  }), t[12] = n, t[13] = A.className, t[14] = A.style, t[15] = O) : O = t[15];
  let F;
  t[16] !== y || t[17] !== b || t[18] !== D || t[19] !== a ? (F = y ? Cmu("span", {
    className: D.className,
    style: D.style,
    "data-component": "menu-item-right",
    children: [b, a]
  }) : null, t[16] = y, t[17] = b, t[18] = D, t[19] = a, t[20] = F) : F = t[20];
  let H;
  return t[21] !== L || t[22] !== O || t[23] !== F ? (H = Cmu(LI, {
    iconSize: "base",
    children: [L, O, F]
  }), t[21] = L, t[22] = O, t[23] = F, t[24] = H) : H = t[24], H;
}
var V7t = W({
  "menu-row-layout.js"() {
    "use strict";

    I(), cX(), xM();
  }
});
import { createContext as Dfv, useContext as Pfv } from "./react-runtime/react/esm-index-production.js";
function eRn() {
  return Pfv(S5s);
}
var S5s,
  q7t = W({
    "menu-sublayer-context.js"() {
      "use strict";

      I(), S5s = Dfv(!1);
    }
  });
import { c as Lfv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function k5s(e, t, n) {
  const i = Lfv(3),
    {
      searchValue: r
    } = ZAn(n);
  if (t || !r || !e) return !0;
  let s;
  return i[0] !== e || i[1] !== r ? (s = e.toLowerCase().includes(r.toLowerCase()), i[0] = e, i[1] = r, i[2] = s) : s = i[2], s;
}
var w5s = W({
  "use-menu-item-search.js"() {
    "use strict";

    I(), j7t();
  }
});
import { jsx as IJe, jsxs as C5s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Nfv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Ofv, useContext as Ffv, useState as Tmu, useRef as z7t, useId as Bfv, useSyncExternalStore as Ufv, useCallback as K7t, useMemo as $fv, useEffect as Hfv } from "./react-runtime/react/esm-index-production.js";
import { createPortal as Wfv } from "./react-runtime/react-dom/esm-index-production.js";
function Gfv() {
  return Ffv(T5s);
}
function Emu(e) {
  const t = Nfv(9);
  let n, i, r, s;
  t[0] !== e ? ({
    children: n,
    label: i,
    ignoreSearch: s,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = s === void 0 ? !1 : s,
    a = i ?? (typeof n == "string" ? n : "");
  if (!k5s(a, o, "LegacyMenu.Item")) return null;
  let l;
  return t[5] !== n || t[6] !== a || t[7] !== r ? (l = IJe(Imu, {
    ...r,
    contextPart: "LegacyMenu.Item",
    itemLabel: a,
    children: n
  }), t[5] = n, t[6] = a, t[7] = r, t[8] = l) : l = t[8], l;
}