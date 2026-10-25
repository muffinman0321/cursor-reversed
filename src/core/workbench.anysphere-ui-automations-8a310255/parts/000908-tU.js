function tU(r, e) {
  const {
    variants: a
  } = r;
  if (a.length === 0) return;
  const s = e?.maxMode === !0,
    l = i(m => s ? m.isMaxMode === !0 : m.isMaxMode !== !0, "matchesMode"),
    u = i(m => s ? m.isDefaultMaxConfig === !0 : m.isDefaultNonMaxConfig === !0, "primaryDefault");
  return a.find(u) ?? a.find(l) ?? a[0];
}
i(tU, "getDefaultVariant");
function Zrn(r, e, a) {
  const s = r.find(u => u.name === e),
    l = s?.variants.find(u => q0e(u, a));
  return s && l ? {
    model: s,
    variant: l
  } : void 0;
}
i(Zrn, "findModelVariant");
function W0e(r, e, a, s) {
  const l = r.find(B => B.name === e);
  if (!l) return;
  const u = PFi(l, a),
    p = cai(l),
    m = MFi(l),
    b = tU(l, {
      maxMode: s?.maxMode
    }),
    g = new Map((b?.parameterValues ?? []).map(B => [B.id, B.value])),
    _ = new Map(l.parameterDefinitions.map(B => [B.id, B])),
    k = [],
    x = new Set(),
    C = [],
    E = [],
    A = [];
  for (const B of u) {
    const F = _.get(B.id);
    if (!F) {
      if (p !== void 0 && B.id === p) {
        k.push({
          id: B.id,
          value: B.value
        }), x.add(B.id);
        continue;
      }
      if (s?.forbidExtraParams) return;
      C.push(B.id);
      continue;
    }
    if (Wrn(F, B.value) || RFi(B) && oai(F) === void 0) {
      k.push({
        id: B.id,
        value: B.value
      }), x.add(B.id);
      continue;
    }
    if (s?.disableParameterHealing) return;
    const q = g.get(B.id) ?? Hrn(F);
    q !== void 0 && (k.push({
      id: B.id,
      value: q
    }), E.push(B.id), x.add(B.id));
  }
  const $ = l.variants.filter(B => k.every(F => B.parameterValues.some(q => q.id === F.id && q.value === F.value))),
    I = b?.parameterValues ?? [],
    R = $.length > 0 ? $.reduce((B, F) => {
      const q = U0e(F, I),
        H = U0e(B, I);
      return q > H || q === H && F === b ? F : B;
    }) : b,
    M = new Map((R?.parameterValues ?? []).map(B => [B.id, B.value]));
  for (const B of l.parameterDefinitions) {
    if (x.has(B.id) || Vrn(B.id) && !m.has(B.id)) continue;
    if (s?.forbidMissingParams) return;
    const F = M.get(B.id) ?? Hrn(B);
    F !== void 0 && (k.push({
      id: B.id,
      value: F
    }), A.push(B.id));
  }
  const P = l.variants.find(B => q0e(B, k));
  if (P) return {
    model: l,
    variant: P,
    explanation: Krn({
      extraParams: C,
      healedParams: E,
      missingParams: A,
      variantChangedParams: []
    })
  };
  if (!b) return;
  const j = [],
    L = new Map(k.map(B => [B.id, B.value])),
    z = new Set([...E, ...A]);
  for (const B of b.parameterValues) {
    if (z.has(B.id)) continue;
    const F = L.get(B.id);
    F !== void 0 && F !== B.value && j.push(B.id);
  }
  return {
    model: l,
    variant: b,
    explanation: Krn({
      extraParams: C,
      healedParams: E,
      missingParams: A,
      variantChangedParams: j
    })
  };
}
i(W0e, "findModelVariantLenient");
function Krn({
  extraParams: r,
  healedParams: e,
  missingParams: a,
  variantChangedParams: s
}) {
  if (!(r.length === 0 && e.length === 0 && a.length === 0 && s.length === 0)) return {
    ...(r.length > 0 ? {
      extraParams: r
    } : void 0),
    ...(e.length > 0 ? {
      healedParams: e
    } : void 0),
    ...(a.length > 0 ? {
      missingParams: a
    } : void 0),
    ...(s.length > 0 ? {
      variantChangedParams: s
    } : void 0)
  };
}
i(Krn, "buildExplanation");
function H0e(r, e) {
  return r.supportsNonMaxMode === !1 || e?.isMaxMode === !0;
}
i(H0e, "requiresMaxMode");
function lai(r, e, a) {
  const s = r.find(p => p.name === e.modelId);
  if (!s) return {
    kind: "fallback",
    modelId: e.modelId
  };
  const u = W0e([s], s.name, e.parameters ?? [], {
    maxMode: a?.maxMode
  })?.variant.legacySlug?.trim();
  return u ? {
    kind: "legacy",
    modelId: e.modelId,
    value: u
  } : {
    kind: "fallback",
    modelId: e.modelId
  };
}
i(lai, "resolveHookModelName");
function uai(r) {
  return r?.split(",")[0]?.trim() ?? "";
}
i(uai, "normalizeModelNameForSelectionLookup");
function dai(r, e, a) {
  const s = r.variants.filter(m => m.legacySlug === e);
  if (s.length <= 1) return s[0];
  const l = a === void 0 ? [] : s.filter(m => m.isMaxMode === !0 === a),
    u = l.length > 0 ? l : s,
    p = a === void 0 ? u : pai(r, u, a);
  return p.length === 1 ? p[0] : p.find(m => m.isDefaultNonMaxConfig === !0) ?? p.find(m => m.isDefaultMaxConfig === !0) ?? p[0];
}
i(dai, "pickVariantForLegacySlug");
function pai(r, e, a) {
  const s = tU(r, {
    maxMode: a
  });
  if (s === void 0) return e;
  const l = new Map(s.parameterValues.map(({
      id: m,
      value: b
    }) => [m, b])),
    u = e.map(m => m.parameterValues.filter(({
      id: b,
      value: g
    }) => l.get(b) === g).length),
    p = Math.max(...u);
  return e.filter((m, b) => u[b] === p);
}
i(pai, "closestToModeDefault");
function mai(r, e, a) {
  const s = uai(e);
  if (s) for (const l of r) {
    const u = dai(l, s, a?.maxMode);
    if (u) return {
      modelId: l.name,
      parameters: [...u.parameterValues]
    };
    if (l.name === s || l.legacySlugs?.includes(s) || l.idAliases?.includes(s)) return {
      modelId: l.name,
      parameters: []
    };
  }
}
i(mai, "resolveModelSelectionFromModelName");
function fai(r, e) {
  if (e.length === 0) return [];
  const a = new Map(r.map(l => [l.id, l])),
    s = [];
  for (const l of e) {
    const u = a.get(l.id);
    !u || !Wrn(u, l.value) || s.push(l);
  }
  return s;
}
i(fai, "sanitizeParameters");
function hai(r, e, a) {
  if (r.parameterDefinitions.length === 0) return [...e];
  const s = W0e([r], r.name, e, {
    maxMode: a?.maxMode
  });
  return s ? [...s.variant.parameterValues] : fai(r.parameterDefinitions, e);
}
i(hai, "completeModelParameters");
function gai(r, e) {
  const a = r.findIndex(l => l.id === e.id);
  if (a < 0) return [...r, e];
  const s = r.slice();
  return s[a] = e, s;
}
i(gai, "mergeParam");
function Zze(r, e) {
  return {
    model: r,
    variant: e,
    parameters: e.parameterValues,
    requiresMaxMode: H0e(r, e)
  };
}
i(Zze, "buildResult");
function bai(r, e, a, s) {
  if (r.variants.length === 0) return;
  const l = gai(e, a),
    u = r.variants.find(b => q0e(b, l));
  if (u) return Zze(r, u);
  const p = r.variants.filter(b => b.parameterValues.some(g => g.id === a.id && g.value === a.value));
  if (p.length > 0) {
    const b = tU(r, {
        maxMode: s?.currentMaxMode
      })?.parameterValues ?? [],
      g = p.map(_ => ({
        v: _,
        score: U0e(_, l),
        tie: U0e(_, b)
      })).reduce((_, k) => k.score > _.score || k.score === _.score && k.tie > _.tie ? k : _);
    return Zze(r, g.v);
  }
  const m = tU(r, {
    maxMode: s?.currentMaxMode
  });
  return m ? Zze(r, m) : void 0;
}
i(bai, "solveParameterChange");
function yai(r, e, a) {
  if (r.variants.length === 0 || !a && r.supportsNonMaxMode === !1) return;
  const s = r.variants.find(p => q0e(p, e)),
    u = s !== void 0 && s.isMaxMode === !0 === a ? s : tU(r, {
      maxMode: a
    });
  if (u && !(!a && u.isMaxMode === !0)) return {
    model: r,
    variant: u,
    parameters: u.parameterValues
  };
}
i(yai, "solveMaxModeToggle");
function og(r) {
  const e = Wvi(7),
    {
      children: a,
      className: s,
      customComponents: l,
      generatedChildStyles: u,
      singleLine: p,
      stylexStyles: m
    } = r;
  let b;
  return e[0] !== a || e[1] !== s || e[2] !== l || e[3] !== u || e[4] !== p || e[5] !== m ? (b = Hvi(sYt, {
    size: "sm",
    gfm: !1,
    allowHtml: !0,
    allowIcons: !0,
    dangerouslySkipSanitization: !0,
    singleLine: p,
    className: s,
    customComponents: l,
    generatedChildStyles: u,
    stylexStyles: m,
    children: a
  }), e[0] = a, e[1] = s, e[2] = l, e[3] = u, e[4] = p, e[5] = m, e[6] = b) : b = e[6], b;
}
i(og, "ModelPickerMarkdown"), Aa(), Li();
var wai = "Your team has disabled this option.";
function nU(r) {
  return r.blockedByAdminAllowlist === !0;
}
i(nU, "isEnumValueBlockedByAdminAllowlist");
var Xrn = 230,
  Xee = 220,
  Yrn = 320;
function Jrn(r) {
  switch (r) {
    case Vze.ACCENT:
      return "accent";
    case Vze.SUCCESS:
      return "success";
    case Vze.WARN:
      return "warn";
    case Vze.DANGER:
      return "danger";
    default:
      return "neutral";
  }
}
i(Jrn, "modelPickerBadgeVariantToBadgeVariant");
function rU(r) {
  return JSON.stringify([r.variant, r.label, r.dismissOnSelection === !0]);
}
i(rU, "modelPickerBadgeKey");
function Yee(r) {
  const e = new Map();
  for (const a of r ?? []) {
    const s = rU(a);
    e.has(s) || e.set(s, a);
  }
  return [...e.values()];
}
i(Yee, "dedupeModelPickerBadges");
function iU(r) {
  return r.dismissOnSelection === !0;
}
i(iU, "isModelPickerBadgeDismissible");
function V0e(r, e) {
  for (const a of r) {
    if (a === e) return !0;
    try {
      const s = JSON.parse(a);
      if (Array.isArray(s) && s[0] === e) return !0;
    } catch {}
  }
  return !1;
}
i(V0e, "isDismissibleModelBadgeAcknowledged");
function Qrn(r, e, a, s) {
  return JSON.stringify([r, e, a, rU(s)]);
}
i(Qrn, "dismissibleParameterBadgeSelectionKey");
function ein(r, e) {
  return r === e ? !0 : !r || !e || r.length !== e.length ? !1 : r.every((a, s) => {
    const l = e[s];
    if (!l) return !1;
    const u = a.modelId === l.modelId,
      p = a.count === l.count,
      m = a.parameters.length === l.parameters.length,
      b = a.parameters.every((g, _) => l.parameters[_]?.id === g.id && l.parameters[_]?.value === g.value);
    return u && p && m && b;
  });
}
i(ein, "selectionsEqual");
function tin(r) {
  return r.map(e => ({
    ...e,
    parameters: e.parameters.map(a => ({
      ...a
    }))
  }));
}
i(tin, "cloneSelections");
function nin(r) {
  return r.reduce((e, a) => e + (a.count ?? 1), 0);
}
i(nin, "getTotalSelectedCount");
function _ai(r, e, a) {
  if (a.selectedOtherModelsBehavior === "flat") return {
    pinnedAboveDrawer: [],
    startExpanded: !0
  };
  const s = new Set(r.map(m => m.modelId)),
    l = new Set(a.promotedModelIds);
  let u = Number.POSITIVE_INFINITY;
  for (const m of e) l.has(m.name) && m.namedModelSectionIndex !== void 0 && m.namedModelSectionIndex < u && (u = m.namedModelSectionIndex);
  const p = e.filter(m => s.has(m.name) && m.namedModelSectionIndex !== void 0 && m.namedModelSectionIndex >= u && !l.has(m.name)).map(m => m.name);
  return a.selectedOtherModelsBehavior === "pin-above-drawer" ? {
    pinnedAboveDrawer: p,
    startExpanded: !1
  } : {
    pinnedAboveDrawer: [],
    startExpanded: p.length > 0
  };
}
i(_ai, "buildPromotedLayoutPlan");
function rin(r, e) {
  return Zrn([r], r.name, e)?.variant;
}
i(rin, "findVariantByParameters");
function iin(r, e, a) {
  return W0e([r], r.name, e, {
    maxMode: a
  })?.variant;
}
i(iin, "findVariantByParametersLenient");
function Kze(r, e, a) {
  return hai(r, e, {
    maxMode: a
  });
}
i(Kze, "completeParameters");
function Xze(r, e, a) {
  if (r.variants.length !== 0) return iin(r, e, a);
}
i(Xze, "resolveSelectionVariant");
function Yze(r, e) {
  return tU(r, e === void 0 ? void 0 : {
    maxMode: e
  });
}
i(Yze, "getDefaultVariant");
function ain(r, e) {
  const a = Yze(r, e);
  return a || {
    displayName: r.inputboxShortModelName ?? r.clientDisplayName ?? r.name,
    parameterValues: [],
    isMaxMode: !1,
    isDefaultNonMaxConfig: !0,
    isDefaultMaxConfig: !1
  };
}
i(ain, "getDisplayVariant");
function vai(r, e, a, s, l) {
  const u = Zrn([r], r.name, e)?.variant,
    p = u !== void 0 && H0e(r, u),
    m = i(g => g || l && !p, "resolveMaxMode"),
    b = bai(r, e, {
      id: a,
      value: s
    }, {
      currentMaxMode: l
    });
  if (!b) {
    const g = Yze(r, l) ?? r.variants[0];
    return {
      variant: g,
      maxMode: m(H0e(r, g)),
      parameters: g.parameterValues
    };
  }
  return {
    variant: b.variant,
    maxMode: m(b.requiresMaxMode),
    parameters: [...b.parameters]
  };
}
i(vai, "solveForValidVariant");
function kai(r, e, a) {
  if (r.variants.length === 0) return;
  const s = yai(r, e, a);
  if (s) return {
    variant: s.variant,
    maxMode: a,
    parameters: [...s.parameters]
  };
  if (a) {
    const p = r.variants[0];
    return p ? {
      variant: p,
      maxMode: !0,
      parameters: p.parameterValues
    } : void 0;
  }
  const u = rin(r, e) ?? Yze(r, !0) ?? r.variants[0];
  if (u) return {
    variant: u,
    maxMode: !0,
    parameters: u.parameterValues
  };
}
i(kai, "solveForMaxModeToggle");
function oin(r, e) {
  const a = W0e([r], r.name, e);
  return a ? H0e(r, a.variant) : r.supportsNonMaxMode === !1;
}
i(oin, "selectionRequiresMaxMode");
function xai(r, e, a) {
  const s = e.find(u => u.name === r.modelId);
  return s ? Xze(s, r.parameters, a)?.displayName ?? s.clientDisplayName ?? s.name : r.modelId;
}
i(xai, "getSelectionDisplayName");
function Jze(r, e, a) {
  const s = e.find(u => u.name === r.modelId);
  if (!s) return r.modelId;
  const l = Xze(s, r.parameters, a);
  return l?.displayNameOutsidePicker ?? l?.displayName ?? s.inputboxShortModelName ?? s.clientDisplayName ?? s.name;
}
i(Jze, "getSelectionTriggerDisplayName");
function bj(r) {
  return r.clientDisplayName ?? r.name;
}
i(bj, "getModelBaseDisplayName");
function Qze(r, e) {
  const a = e.find(s => s.name === r.modelId);
  return a ? bj(a) : r.modelId;
}
i(Qze, "getSelectionBaseModelName");
function Cai(r, e) {
  return r === "default" ? !0 : e.find(s => s.name === r)?.visibleInRoutedModelView === !0;
}
i(Cai, "isDefaultOrRoutedModel");
function yj(r) {
  return r.length === 1 && r[0]?.modelId === "default";
}
i(yj, "isDefaultRoutedModelSelection");
function Sai(r, e) {
  return r.some(a => !e(a.modelId)) ? "named-model" : "routed-model";
}
i(Sai, "deriveViewFromSelections");
function Eai(r, e) {
  switch (e.type) {
    case "SET_SELECTIONS":
      return {
        ...r,
        selections: e.selections
      };
    case "SELECT_MODEL":
      {
        const a = {
          modelId: e.modelId,
          count: 1,
          parameters: e.parameters
        };
        return {
          ...r,
          selections: [a]
        };
      }
    case "TOGGLE_MODEL":
      return r.selections.some(s => s.modelId === e.modelId) ? {
        ...r,
        selections: r.selections.filter(s => s.modelId !== e.modelId)
      } : {
        ...r,
        selections: [...r.selections, {
          modelId: e.modelId,
          count: 1,
          parameters: e.parameters
        }]
      };
    case "SET_MODEL_COUNT":
      return {
        ...r,
        selections: r.selections.map(a => a.modelId === e.modelId ? {
          ...a,
          count: e.count
        } : a)
      };
    case "SET_MODEL_PARAMETERS":
      return {
        ...r,
        selections: r.selections.map(a => a.modelId === e.modelId ? {
          ...a,
          parameters: e.parameters
        } : a)
      };
    case "APPLY_AUTO_MODE_TRANSITION":
      return {
        ...r,
        selections: e.selections,
        selectionWhenAutoIsUnselected: e.selectionWhenAutoIsUnselected,
        multiModelMode: e.multiModelMode !== void 0 ? e.multiModelMode : r.multiModelMode
      };
    case "ENTER_NAMED_MODELS_VIEW":
      return {
        ...r,
        viewWhileOpened: "named-model"
      };
    case "ENTER_ROUTED_MODEL_VIEW":
      return {
        ...r,
        viewWhileOpened: "routed-model"
      };
    case "SET_VIEW_WHILE_OPENED":
      return e.view === r.viewWhileOpened ? r : {
        ...r,
        viewWhileOpened: e.view
      };
    case "SET_MAX_MODE":
      return {
        ...r,
        maxMode: e.enabled
      };
    case "SET_MULTI_MODEL_MODE":
      {
        const a = e.enabled;
        return {
          ...r,
          multiModelMode: a
        };
      }
    default:
      {
        const a = e;
        return r;
      }
  }
}
i(Eai, "reducer");
var sin = Zvi(null);
function Ms() {
  const r = XYn(sin);
  if (!r) throw new Error("useModelPickerContext must be used within ModelPickerProvider");
  return r;
}
i(Ms, "useModelPickerContext");
function Aai() {
  return XYn(sin);
}
i(Aai, "useOptionalModelPickerContext");
var jFi = {
    selections: [],
    selectionWhenAutoIsUnselected: void 0,
    viewWhileOpened: "named-model",
    maxMode: !1,
    multiModelMode: !1
  },
  LFi = Object.freeze([]),
  Tai = Object.freeze([]),
  DFi = i(() => {}, "NOOP"),
  FFi = {
    rowMode: "legacy"
  },
  OFi = {
    searchPlaceholder: "Search models",
    noModelsFound: "No models found",
    modelSelection: "Model selection",
    countOptions: "Count options",
    restoreDefaultParameters: "Restore default parameters",
    editParameters: "Edit"
  };
function $ai({
  children: r,
  models: e,
  initialState: a,
  maxModelCount: s,
  maxSelectedModelCount: l,
  onSelectionChange: u,
  onAutoModeChange: p,
  onMaxModeChange: m,
  onMultiModelModeChange: b,
  interceptBeforeSetMultiModel: g,
  onParameterPreferencesChange: _,
  savedModelParameters: k,
  seenNewParameterValueKeys: x = Tai,
  onMarkNewParameterValueSeen: C,
  selectedDismissibleModelBadgeKeys: E = Tai,
  onMarkDismissibleModelBadgeSelected: A,
  showNewModelsDot: $ = !1,
  onMarkNewModelBadgesSeen: I = DFi,
  additionalVisibleModelIds: R = LFi,
  defaultVisibleModelIds: M,
  promotedSectionLayout: P,
  onClearParameterPreferences: j,
  disableNamedModelSelection: L = !1,
  namedModelSelectionDisabledTooltipMarkdown: z,
  disableModelParameterEditing: B = !1,
  maxModeToggleDisabled: F = !1,
  maxModeToggleDisabledTooltip: q,
  maxModeActionMode: H,
  preventCloseRef: Z,
  displayConfiguration: V,
  labels: K,
  closeMenuOnModelSelect: X = !0,
  onInteraction: J,
  multiModelToggleDisabled: te = !1,
  multiModelToggleDisabledTooltip: ne,
  contentConfiguration: ie = FFi
}) {
  const [W, oe] = Yvi(Eai, {
      ...jFi,
      ...a
    }),
    le = ume(() => ({
      ...OFi,
      ...K
    }), [K]),
    Q = H === "deferred",
    [ce, de] = CY(!1),
    [pe, ye] = CY(void 0),
    [ue, ge] = CY(null),
    [we, Ce] = CY(() => new Set()),
    Ae = ume(() => new Set(x), [x]),
    [Se, je] = CY(() => new Set()),
    He = ume(() => new Set(E), [E]),
    Ue = Vh((Gt, vn, On, Bn) => {
      const pr = Qrn(Gt, vn, On, Bn);
      return we.has(pr) || Ae.has(pr);
    }, [Ae, we]),
    et = Vh((Gt, vn, On, Bn) => {
      const pr = Yee(Bn).filter(iU).map(on => Qrn(Gt, vn, On, on)).filter(on => !we.has(on) && !Ae.has(on));
      if (pr.length !== 0) {
        Ce(on => {
          const zn = new Set(on);
          for (const gn of pr) zn.add(gn);
          return zn;
        });
        for (const on of pr) C?.(on);
      }
    }, [C, Ae, we]),
    ut = Vh(Gt => V0e(Se, Gt) || V0e(He, Gt), [He, Se]),
    nt = Vh(Gt => {
      const vn = e.find(Bn => Bn.name === Gt);
      !Yee(vn?.modelPickerBadges).some(iU) || V0e(Se, Gt) || V0e(He, Gt) || (je(Bn => {
        const pr = new Set(Bn);
        return pr.add(Gt), pr;
      }), A?.(Gt));
    }, [e, A, He, Se]),
    Ve = Vh((Gt, vn) => {
      if (!iU(vn) || !ut(Gt.name)) return !0;
      const On = rU(vn);
      return Gt.parameterDefinitions.some(Bn => (Bn.parameterType?.enumParameter?.values ?? []).some(pr => !nU(pr) && pr.modelPickerBadges?.some(on => rU(on) === On && !Ue(Gt.name, Bn.id, pr.value, on))));
    }, [Ue, ut]),
    [Ie, De] = CY(null),
    Ze = P$e(null),
    Ge = P$e(!1),
    at = Vh(Gt => {
      Ze.current = Gt, Z && (Z.current = Gt !== null), De(Gt === null ? null : () => Gt);
    }, [Z]);
  Kvi(() => () => {
    Ze.current = null, Ge.current = !1, Z && (Z.current = !1);
  }, [Z]);
  const Me = e,
    We = P$e({
      selections: W.selections,
      models: Me,
      promotedSectionLayout: P
    });
  We.current = {
    selections: W.selections,
    models: Me,
    promotedSectionLayout: P
  };
  const re = P$e(null);
  Xvi(() => {
    const Gt = re.current;
    if (re.current = {
      selections: a?.selections,
      maxMode: a?.maxMode,
      multiModelMode: a?.multiModelMode
    }, Gt === null) return;
    const vn = yj(a?.selections ?? []),
      On = W.multiModelMode && W.selections.length === 0 && vn && a?.selections !== void 0;
    a?.selections !== void 0 && !ein(Gt.selections, a.selections) && !On && oe({
      type: "SET_SELECTIONS",
      selections: a.selections
    }), a?.maxMode !== void 0 && a.maxMode !== Gt.maxMode && oe({
      type: "SET_MAX_MODE",
      enabled: a.maxMode
    }), a?.multiModelMode !== void 0 && a.multiModelMode !== Gt.multiModelMode && oe({
      type: "SET_MULTI_MODEL_MODE",
      enabled: a.multiModelMode
    });
  }, [a?.selections, a?.maxMode, a?.multiModelMode, W.multiModelMode, W.selections.length]);
  const Je = Vh(Gt => {
      const vn = k?.[Gt];
      if (vn && vn.length > 0) {
        const On = Me.find(Bn => Bn.name === Gt);
        return On ? Kze(On, vn, W.maxMode) : vn;
      }
      return [];
    }, [k, Me, W.maxMode]),
    rt = Vh((Gt, vn) => {
      const On = vn ?? Je(Gt),
        Bn = Me.find(on => on.name === Gt);
      let pr = W.maxMode;
      if (Bn && oin(Bn, On) && !W.maxMode) {
        if (Q) {
          at(() => {
            oe({
              type: "SET_MAX_MODE",
              enabled: !0
            }), m?.(!0), oe({
              type: "SELECT_MODEL",
              modelId: Gt,
              parameters: On
            }), nt(Gt), u?.([{
              modelId: Gt,
              count: 1,
              parameters: On
            }], !0);
          });
          return;
        }
        pr = !0, oe({
          type: "SET_MAX_MODE",
          enabled: !0
        }), m?.(!0);
      }
      oe({
        type: "SELECT_MODEL",
        modelId: Gt,
        parameters: On
      }), nt(Gt), u?.([{
        modelId: Gt,
        count: 1,
        parameters: On
      }], pr);
    }, [Je, Me, W.maxMode, Q, at, nt, m, u]),
    lt = Vh((Gt, vn) => {
      const On = vn ?? Je(Gt),
        Bn = W.selections.some(zn => zn.modelId === Gt);
      let pr = W.maxMode;
      if (Bn && W.selections.length <= 1 || !Bn && l !== void 0 && nin(W.selections) >= l) return;
      if (!Bn) {
        const zn = Me.find(gn => gn.name === Gt);
        if (zn && oin(zn, On) && !W.maxMode) {
          if (Q) {
            at(() => {
              oe({
                type: "SET_MAX_MODE",
                enabled: !0
              }), m?.(!0);
              const gn = [...W.selections, {
                modelId: Gt,
                count: 1,
                parameters: On
              }];
              oe({
                type: "TOGGLE_MODEL",
                modelId: Gt,
                parameters: On
              }), nt(Gt), u?.(gn, !0);
            });
            return;
          }
          pr = !0, oe({
            type: "SET_MAX_MODE",
            enabled: !0
          }), m?.(!0);
        }
      }
      const on = Bn ? W.selections.filter(zn => zn.modelId !== Gt) : [...W.selections, {
        modelId: Gt,
        count: 1,
        parameters: On
      }];
      oe({
        type: "TOGGLE_MODEL",
        modelId: Gt,
        parameters: On
      }), Bn || nt(Gt), u?.(on, pr);
    }, [Je, Me, W.selections, W.maxMode, l, Q, at, nt, m, u]),
    Fe = Vh((Gt, vn) => {
      let On = vn;
      if (l !== void 0) {
        const pr = W.selections.reduce((zn, gn) => gn.modelId === Gt ? zn : zn + (gn.count ?? 1), 0),
          on = Math.max(1, l - pr);
        On = Math.min(On, on);
      }
      oe({
        type: "SET_MODEL_COUNT",
        modelId: Gt,
        count: On
      });
      const Bn = W.selections.map(pr => pr.modelId === Gt ? {
        ...pr,
        count: On
      } : pr);
      u?.(Bn, W.maxMode);
    }, [l, W.selections, W.maxMode, u]),
    ze = Vh((Gt, vn, On, Bn) => {
      const pr = Me.find(Ji => Ji.name === Gt);
      if (!pr) return;
      const on = W.selections.find(Ji => Ji.modelId === Gt),
        zn = on !== void 0,
        gn = !zn && Bn?.selectModelIfNeeded === !0;
      if (gn && W.multiModelMode && l !== void 0 && nin(W.selections) >= l) return;
      const Ke = on ? on.parameters : Je(Gt),
        $r = vai(pr, Ke, vn, On, W.maxMode),
        Dr = $r.parameters,
        Hi = zn ? W.selections.map(Ji => Ji.modelId === Gt ? {
          ...Ji,
          parameters: Dr
        } : Ji) : W.multiModelMode ? [...W.selections, {
          modelId: Gt,
          count: 1,
          parameters: Dr
        }] : [{
          modelId: Gt,
          count: 1,
          parameters: Dr
        }],
        Vn = i(Ji => {
          zn ? (oe({
            type: "SET_MODEL_PARAMETERS",
            modelId: Gt,
            parameters: Dr
          }), u?.(Hi, Ji)) : gn && (oe({
            type: "SET_SELECTIONS",
            selections: Hi
          }), nt(Gt), u?.(Hi, Ji)), _?.(Gt, Dr), Bn?.onApplied?.();
        }, "applyParameterChange");
      let mr = $r.maxMode;
      if ($r.variant.isMaxMode && !W.maxMode) {
        if (Q) {
          at(() => {
            oe({
              type: "SET_MAX_MODE",
              enabled: !0
            }), m?.(!0), Vn(!0);
          });
          return;
        }
        oe({
          type: "SET_MAX_MODE",
          enabled: !0
        }), m?.(!0);
      } else !$r.maxMode && W.maxMode && (oe({
        type: "SET_MAX_MODE",
        enabled: !1
      }), m?.(!1));
      Vn(mr);
    }, [Me, W.selections, W.maxMode, W.multiModelMode, Je, l, Q, at, nt, m, u, _]),
    Re = Vh(Gt => {
      const vn = yj(W.selections);
      if (Gt === vn) return;
      if (Gt) {
        const pr = tin(W.selections),
          zn = [{
            modelId: "default",
            count: 1,
            parameters: Je("default")
          }],
          gn = W.multiModelMode;
        oe({
          type: "APPLY_AUTO_MODE_TRANSITION",
          selections: zn,
          selectionWhenAutoIsUnselected: pr,
          multiModelMode: gn ? !1 : void 0
        }), u?.(zn, W.maxMode), gn && b?.(!1), p?.(!0);
        return;
      }
      const On = W.selectionWhenAutoIsUnselected;
      let Bn;
      if (On !== void 0 && On.length > 0) Bn = tin(On), oe({
        type: "APPLY_AUTO_MODE_TRANSITION",
        selections: Bn,
        selectionWhenAutoIsUnselected: void 0
      });else if (Me.length > 0) {
        const pr = Me[0],
          on = Je(pr.name);
        Bn = [{
          modelId: pr.name,
          count: 1,
          parameters: on
        }], oe({
          type: "APPLY_AUTO_MODE_TRANSITION",
          selections: Bn,
          selectionWhenAutoIsUnselected: void 0
        });
      } else Bn = [], oe({
        type: "APPLY_AUTO_MODE_TRANSITION",
        selections: [],
        selectionWhenAutoIsUnselected: void 0
      });
      u?.(Bn, W.maxMode), p?.(!1);
    }, [W.selections, W.selectionWhenAutoIsUnselected, W.multiModelMode, W.maxMode, Me, Je, p, b, u]),
    vt = Vh(() => {
      oe({
        type: "ENTER_NAMED_MODELS_VIEW"
      });
    }, []),
    Rt = Vh(() => {
      oe({
        type: "ENTER_ROUTED_MODEL_VIEW"
      });
    }, []),
    ht = Vh(() => {
      const {
          selections: Gt,
          models: vn
        } = We.current,
        On = Sai(Gt, pr => Cai(pr, vn)),
        Bn = V.routedModelViewConfig?.hideRoutedModelView && On === "routed-model" ? "named-model" : On;
      oe({
        type: "SET_VIEW_WHILE_OPENED",
        view: Bn
      });
    }, [V.routedModelViewConfig?.hideRoutedModelView]),
    wt = Vh(Gt => {
      if (Gt && !W.maxMode && Q) {
        at(() => {
          oe({
            type: "SET_MAX_MODE",
            enabled: !0
          }), m?.(!0);
        });
        return;
      }
      let vn = null;
      if (W.selections.length > 0) {
        const On = W.selections.map(Bn => {
          const pr = Me.find(gn => gn.name === Bn.modelId);
          if (!pr) return Bn;
          const on = Bn.parameters,
            zn = rin(pr, on);
          if (!Gt && zn?.isMaxMode) {
            const gn = kai(pr, on, Gt);
            return gn ? {
              ...Bn,
              parameters: gn.parameters
            } : Bn;
          }
          return Bn;
        });
        ein(W.selections, On) || (vn = On, oe({
          type: "SET_SELECTIONS",
          selections: On
        }));
      }
      oe({
        type: "SET_MAX_MODE",
        enabled: Gt
      }), m?.(Gt), vn && u?.(vn, Gt);
    }, [Me, W.selections, W.maxMode, Q, at, m, u]),
    dn = Vh(Gt => {
      if ((g?.(Gt) ?? !0) && (oe({
        type: "SET_MULTI_MODEL_MODE",
        enabled: Gt
      }), b?.(Gt), Gt && yj(W.selections) && p?.(!1), !Gt && W.selections.length > 0)) {
        const On = W.selections[0],
          Bn = {
            ...On,
            count: 1
          };
        (W.selections.length > 1 || (On.count ?? 1) > 1) && (oe({
          type: "SET_SELECTIONS",
          selections: [Bn]
        }), u?.([Bn], W.maxMode));
      }
    }, [W.selections, W.maxMode, b, g, p, u]),
    Vt = Vh(Gt => {
      const vn = W.selections.some(On => On.modelId === Gt);
      if (j?.(Gt), vn) {
        oe({
          type: "SET_MODEL_PARAMETERS",
          modelId: Gt,
          parameters: []
        });
        const On = W.selections.map(Bn => Bn.modelId === Gt ? {
          ...Bn,
          parameters: []
        } : Bn);
        u?.(On, W.maxMode);
      }
    }, [W.selections, W.maxMode, u, j]),
    bn = Vh(() => {
      const Gt = Ze.current;
      if (Gt === null || Ge.current) return !1;
      Ge.current = !0;
      try {
        return Gt(), !0;
      } finally {
        at(null), Ge.current = !1;
      }
    }, [at]),
    St = Vh(() => {
      at(null);
    }, [at]),
    qt = ume(() => Ie === null ? {
      status: "idle"
    } : {
      status: "pending",
      confirm: bn,
      cancel: St
    }, [Ie, bn, St]),
    fn = Vh(() => {
      ht(), de(!1), ye(void 0), St();
      const {
        selections: Gt,
        models: vn,
        promotedSectionLayout: On
      } = We.current;
      ge(On === void 0 ? null : _ai(Gt, vn, On));
    }, [ht, St]),
    Rn = L,
    Hn = ume(() => ({
      state: W,
      models: Me,
      maxModelCount: s,
      maxSelectedModelCount: l,
      hasSeenDismissibleParameterBadge: Ue,
      markDismissibleParameterBadgesSeen: et,
      markDismissibleModelBadgesSelected: nt,
      shouldShowModelPickerBadge: Ve,
      showNewModelsDot: $,
      markNewModelBadgesSeen: I,
      selectModel: rt,
      toggleModelSelection: lt,
      setModelCount: Fe,
      setModelParameter: ze,
      setAutoMode: Re,
      enterNamedModelsView: vt,
      enterRoutedModelView: Rt,
      syncPickerView: ht,
      setMaxMode: wt,
      setMultiModelMode: dn,
      getParametersForModel: Je,
      showAllModels: ce,
      setShowAllModels: de,
      defaultVisibleModelIds: M,
      promotedSectionLayout: P,
      otherModelsExpandedOverride: pe,
      setOtherModelsExpandedOverride: ye,
      promotedLayoutPlan: ue,
      beginPickerSession: fn,
      savedModelParameters: k,
      additionalVisibleModelIds: R,
      clearParameterPreferences: Vt,
      disableModelParameterEditing: B,
      areNamedModelsDisabled: Rn,
      namedModelSelectionDisabledTooltipMarkdown: z,
      maxModeToggleDisabled: F,
      maxModeToggleDisabledTooltip: q,
      pendingMaxModeAction: qt,
      confirmMaxMode: bn,
      cancelMaxModeConfirmation: St,
      displayConfiguration: V,
      labels: le,
      closeMenuOnModelSelect: X,
      onInteraction: J,
      multiModelToggleDisabled: te,
      multiModelToggleDisabledTooltip: ne,
      contentConfiguration: ie
    }), [W, Me, s, l, Ue, et, nt, Ve, $, I, rt, lt, Fe, ze, Re, vt, Rt, ht, wt, dn, Je, ce, M, P, pe, ue, fn, k, R, Vt, B, Rn, z, F, q, qt, bn, St, V, le, X, J, te, ne, ie]);
  return Jvi(sin.Provider, {
    value: Hn,
    children: r
  });
}
i($ai, "ModelPickerProvider");
var cin = {
    root: {
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kIyJzY: "ui-1mq3mr6",
      kUc0BD: "ui-dkle49",
      kTfgSJ: "ui-16luo3s",
      kOU3i8: "ui-vozgur",
      kUFls1: "ui-d4rl0y",
      kutJ1w: "ui-1kdf429",
      keymZJ: "ui-axczk3",
      $$css: !0
    },
    prompt: {
      kZKoxP: "ui-1m1144u",
      kZCmMZ: "ui-22095l",
      kwRFfy: "ui-19bzwdx",
      kaIpWk: "ui-1i4c3av",
      $$css: !0
    },
    inputShell: {
      kzqmXN: "ui-h8yej3",
      kZKoxP: "ui-5yr21d",
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-1fg0g13",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-1tajz9i",
      kMzoRj: "ui-c342km",
      kaIpWk: "ui-2u8bby",
      kWkggS: "ui-jbqb8w",
      kMwMTN: "ui-15rks2t",
      kGuDYH: "ui-1qlqyl8",
      kjj79g: "ui-1qughib",
      kMeerF: "ui-1k57tk5",
      k3XXqK: "ui-1t137rt",
      kInvED: "ui-1wfwxd8",
      kjBf7l: "ui-1uczgqu",
      kTfgSJ: "ui-zc49ma",
      $$css: !0
    }
  },
  Q$ = {
    text: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      $$css: !0
    },
    textInputShell: {
      kzQI83: "ui-1iyjqo2",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-1t1x2f9",
      k7Eaqz: "ui-euugli",
      k9WMMc: "ui-1yc453h",
      khDVqt: "ui-uxw1ft",
      kg5iWk: "ui-lyipyv",
      $$css: !0
    },
    variantSuffix: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kmuXW: "ui-2lah0s",
      khDVqt: "ui-uxw1ft",
      $$css: !0
    },
    chevron: {
      kmuXW: "ui-2lah0s",
      kSiTet: "ui-1ks1olk ui-14o0w9m",
      k1ekBW: "ui-19991ni",
      kIyJzY: "ui-x6bhzk",
      kAMwcw: "ui-wji4o3",
      keTefX: "ui-mtumec",
      $$css: !0
    },
    chevronInputShell: {
      kSiTet: "ui-1ks1olk",
      keTefX: "ui-1gk5ko7",
      $$css: !0
    },
    nonSelectableLabel: {
      kfSwDN: "ui-87ps6o",
      $$css: !0
    },
    markdownFill: {
      kzqmXN: "ui-h8yej3",
      $$css: !0
    },
    markdownInheritColor: {
      kMwMTN: "ui-1heor9g",
      $$css: !0
    },
    markdownLabelParagraph: {
      keoZOQ: "ui-dj266r",
      k71WvV: "ui-14z9mp",
      k1K539: "ui-at24cr",
      keTefX: "ui-1lziwak",
      $$css: !0
    }
  };
function lin() {
  return cin.root;
}
i(lin, "modelPickerTriggerStyleForProps");
function Iai(r) {
  return r === "prompt" ? cin.prompt : r === "input-shell" ? cin.inputShell : !1;
}
i(Iai, "modelPickerTriggerAppearanceStyleForProps");
var zFi = {
  p: Q$.markdownLabelParagraph
};
function Nai(r, e) {
  if (!r.startsWith(`${e} `) || /[<>]/.test(r)) return;
  const a = r.slice(e.length + 1).trim();
  return a.length === 0 ? void 0 : {
    name: e,
    detail: a
  };
}
i(Nai, "splitTrailingVariantDetail");
function Rai(r, e, a) {
  if (r.selections.length === 0) return "Select model";
  const s = r.selections.reduce((u, p) => u + (p.count ?? 1), 0);
  return s <= 1 ? a ? Qze(r.selections[0], e) : Jze(r.selections[0], e, r.maxMode) : `${a ? Qze(r.selections[0], e) : Jze(r.selections[0], e, r.maxMode)} + ${s - 1}`;
}
i(Rai, "computeDisplayNameFromContext");