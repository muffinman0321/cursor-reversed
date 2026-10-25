function qD_(e, t, n, i) {
  const r = e.find(L => L.name === t);
  if (!r) return;
  const s = V3h(r, n),
    o = sPo(r),
    a = j3h(r),
    c = VD_(r, {
      maxMode: i?.maxMode
    }),
    l = new Map((c?.parameterValues ?? []).map(L => [L.id, L.value])),
    u = new Map(r.parameterDefinitions.map(L => [L.id, L])),
    h = [],
    p = new Set(),
    g = [],
    f = [],
    v = [];
  for (const L of s) {
    const O = u.get(L.id);
    if (!O) {
      if (o !== void 0 && L.id === o) {
        h.push({
          id: L.id,
          value: L.value
        }), p.add(L.id);
        continue;
      }
      if (i?.forbidExtraParams) return;
      g.push(L.id);
      continue;
    }
    if (GD_(O, L.value) || G3h(L) && HD_(O) === void 0) {
      h.push({
        id: L.id,
        value: L.value
      }), p.add(L.id);
      continue;
    }
    if (i?.disableParameterHealing) return;
    const F = l.get(L.id) ?? U3h(O);
    F !== void 0 && (h.push({
      id: L.id,
      value: F
    }), f.push(L.id), p.add(L.id));
  }
  const b = r.variants.filter(L => h.every(O => L.parameterValues.some(F => F.id === O.id && F.value === O.value))),
    y = c?.parameterValues ?? [],
    w = b.length > 0 ? b.reduce((L, O) => {
      const F = $3h(O, y),
        H = $3h(L, y);
      return F > H || F === H && O === c ? O : L;
    }) : c,
    E = new Map((w?.parameterValues ?? []).map(L => [L.id, L.value]));
  for (const L of r.parameterDefinitions) {
    if (p.has(L.id) || err(L.id) && !a.has(L.id)) continue;
    if (i?.forbidMissingParams) return;
    const O = E.get(L.id) ?? U3h(L);
    O !== void 0 && (h.push({
      id: L.id,
      value: O
    }), v.push(L.id));
  }
  const x = r.variants.find(L => WD_(L, h));
  if (x) return {
    model: r,
    variant: x,
    explanation: q3h({
      extraParams: g,
      healedParams: f,
      missingParams: v,
      variantChangedParams: []
    })
  };
  if (!c) return;
  const A = [],
    M = new Map(h.map(L => [L.id, L.value])),
    D = new Set([...f, ...v]);
  for (const L of c.parameterValues) {
    if (D.has(L.id)) continue;
    const O = M.get(L.id);
    O !== void 0 && O !== L.value && A.push(L.id);
  }
  return {
    model: r,
    variant: c,
    explanation: q3h({
      extraParams: g,
      healedParams: f,
      missingParams: v,
      variantChangedParams: A
    })
  };
}
function q3h({
  extraParams: e,
  healedParams: t,
  missingParams: n,
  variantChangedParams: i
}) {
  if (!(e.length === 0 && t.length === 0 && n.length === 0 && i.length === 0)) return {
    ...(e.length > 0 ? {
      extraParams: e
    } : void 0),
    ...(t.length > 0 ? {
      healedParams: t
    } : void 0),
    ...(n.length > 0 ? {
      missingParams: n
    } : void 0),
    ...(i.length > 0 ? {
      variantChangedParams: i
    } : void 0)
  };
}
var nrr = W({
  "find-model-variant.ts"() {
    "use strict";

    I(), iPo(), jD_(), trr();
  }
});
function zD_(e, t) {
  return e.supportsNonMaxMode === !1 || t?.isMaxMode === !0;
}
var oPo = W({
  "mode.ts"() {
    "use strict";

    I();
  }
});
function KD_(e, t) {
  return e === z3h && (t ?? []).some(n => n.id === K3h && n.value === Y3h);
}
function YD_(e) {
  return e !== !0;
}
function XD_(e) {
  return ZD_({
    modelId: e.modelId,
    parameters: e.parameters,
    defaultMaxMode: YD_(e.hasTokenBasedPricing),
    parameterizedModels: e.parameterizedModels
  });
}
function ZD_(e) {
  if (KD_(e.modelId, e.parameters)) return !1;
  if (e.defaultMaxMode) return !0;
  if (e.modelId === void 0) return !1;
  const t = e.parameterizedModels.find(i => i.name === e.modelId);
  if (t === void 0) return !1;
  const n = qD_(e.parameterizedModels, e.modelId, e.parameters ?? [], {
    maxMode: !1
  });
  return zD_(t, n?.variant);
}
var z3h,
  K3h,
  Y3h,
  QD_ = W({
    "cloud-max-mode.ts"() {
      "use strict";

      I(), nrr(), oPo(), z3h = "auto-smart", K3h = "optimize_for", Y3h = "cost";
    }
  }),
  JD_ = W({
    "hook-model-name.ts"() {
      "use strict";

      I(), nrr();
    }
  }),
  eP_ = W({
    "model-id-params-string.ts"() {
      "use strict";

      I();
    }
  }),
  tP_ = W({
    "model-name-selection.ts"() {
      "use strict";

      I(), trr();
    }
  }),
  nP_ = W({
    "params.ts"() {
      "use strict";

      I(), nrr(), iPo();
    }
  }),
  iP_ = W({
    "solve.ts"() {
      "use strict";

      I(), trr(), iPo(), oPo();
    }
  }),
  irr = W({
    "index.ts"() {
      I(), UD_(), $D_(), nrr(), trr(), QD_(), JD_(), oPo(), eP_(), tP_(), nP_(), iP_();
    }
  });
function aPo(e, t) {
  return e.some(n => n.name === t) ? t : e[0]?.name;
}
function rP_(e, t = X3h) {
  return {
    routedModelViewConfig: {
      hideRoutedModelView: !0,
      hideSearchBar: !1
    },
    namedModelsViewConfig: {
      namedViewToRoutedModelViewNoButton: {}
    },
    hideAddModels: !0,
    ...(e ? {
      modelSelectionRestrictionMessage: t
    } : {})
  };
}
function sP_(e) {
  if (e === void 0) return;
  let t = {
    ...e
  };
  t.hideSearchBar = e.hideSearchBar ?? null, t.hideAddModels = e.hideAddModels ?? null, t.modelSelectionRestrictionMessage = e.modelSelectionRestrictionMessage ?? null;
  const n = e.routedModelViewConfig;
  if (n !== void 0) {
    const r = n.routedModelViewToNamedViewToggle !== void 0,
      s = n.routedModelViewToNamedViewButton !== void 0;
    if (r || s) {
      const o = {
        ...n
      };
      r ? o.routedModelViewToNamedViewButton = null : s && (o.routedModelViewToNamedViewToggle = null), t = {
        ...t,
        routedModelViewConfig: o
      };
    }
  }
  const i = t.namedModelsViewConfig;
  if (i !== void 0) {
    const r = i.namedViewToRoutedModelViewToggle !== void 0,
      s = i.namedViewToRoutedModelViewButton !== void 0,
      o = i.namedViewToRoutedModelViewNoButton !== void 0;
    if (r || s || o) {
      const a = {
        ...i
      };
      r ? (a.namedViewToRoutedModelViewButton = null, a.namedViewToRoutedModelViewNoButton = null) : s ? (a.namedViewToRoutedModelViewToggle = null, a.namedViewToRoutedModelViewNoButton = null) : o && (a.namedViewToRoutedModelViewToggle = null, a.namedViewToRoutedModelViewButton = null), t = {
        ...t,
        namedModelsViewConfig: a
      };
    }
  }
  return t;
}
function oP_(e) {
  let t = e;
  const n = e.hideSearchBar === null,
    i = e.hideAddModels === null,
    r = e.modelSelectionRestrictionMessage === null;
  (n || i || r) && (t = {
    ...t
  }, n && delete t.hideSearchBar, i && delete t.hideAddModels, r && delete t.modelSelectionRestrictionMessage);
  const s = e.routedModelViewConfig;
  if (s !== void 0) {
    const a = s.routedModelViewToNamedViewButton === null,
      c = s.routedModelViewToNamedViewToggle === null;
    if (a || c) {
      const l = {
        ...s
      };
      a && delete l.routedModelViewToNamedViewButton, c && delete l.routedModelViewToNamedViewToggle, t = {
        ...t,
        routedModelViewConfig: l
      };
    }
  }
  const o = t.namedModelsViewConfig;
  if (o !== void 0) {
    const a = o.namedViewToRoutedModelViewButton === null,
      c = o.namedViewToRoutedModelViewToggle === null,
      l = o.namedViewToRoutedModelViewNoButton === null;
    if (a || c || l) {
      const u = {
        ...o
      };
      a && delete u.namedViewToRoutedModelViewButton, c && delete u.namedViewToRoutedModelViewToggle, l && delete u.namedViewToRoutedModelViewNoButton, t = {
        ...t,
        namedModelsViewConfig: u
      };
    }
  }
  return t;
}
var cPo,
  X3h,
  Z3h,
  Q3h,
  J3h,
  rrr = W({
    "modelPickerDisplayConfiguration.js"() {
      "use strict";

      I(), cPo = {
        routedModelViewConfig: {
          routedModelViewToNamedViewToggle: {
            titleMarkdown: "Auto",
            subtitle: "Balanced quality and speed, recommended for most tasks",
            setToLastNamedModel: !0
          },
          hideSearchBar: !1
        },
        namedModelsViewConfig: {
          namedViewToRoutedModelViewToggle: {
            markdown: "Auto"
          }
        }
      }, X3h = "Your private inference configuration lists no models yet.", Z3h = "Loading private inference models", Q3h = "Waiting for your private inference gateway", J3h = "Could not load private inference models. Reload the window to try again.";
    }
  });
function eBh(e) {
  return e.some(t => t.name !== "default");
}
function aP_(e, t, n) {
  if (!n) return e;
  t[kue];
  const i = yr(() => [...t]);
  if (i.length === 0) return e;
  const r = new Set(tVt(e, i));
  return e.filter(s => r.has(s.name));
}
function cP_(e, t, n) {
  if (!e) return "";
  const i = e.selectedModels;
  if (!i || i.length === 0) return e.modelName ?? "";
  const r = e.maxMode ?? !1;
  return i.map(o => {
    const a = eQf(t, o, {
      maxMode: r
    });
    return a.kind === "legacy" ? a.value : (n?.(o), "unknown");
  }).join(",");
}
function lPo(e) {
  if (Array.isArray(e)) return e.map(lPo);
  if (e !== null && typeof e == "object") {
    const t = {};
    for (const n of Object.keys(e)) t[n] = lPo(e[n]);
    return t;
  }
  return e;
}
function tBh(e) {
  const t = lPo(e);
  return t.variants = t.variants ?? [], t.parameterDefinitions = t.parameterDefinitions ?? [], t;
}
function W6n(e) {
  if (!e) return !0;
  const t = e.selectedModels;
  return e.modelName === "default" && e.maxMode !== !0 && (t == null || t.length === 0 || t.length === 1 && t[0]?.modelId === "default");
}
function Hit(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Map(e.map(i => [i.id, i.value]));
  for (const i of t) if (n.get(i.id) !== i.value) return !1;
  return !0;
}