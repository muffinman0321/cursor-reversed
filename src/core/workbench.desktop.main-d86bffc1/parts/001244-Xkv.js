function Xkv(e) {
  const t = e_u(43),
    {
      model: n
    } = e,
    {
      state: i,
      maxSelectedModelCount: r,
      namedModelSelectionDisabledTooltipMarkdown: s
    } = uy();
  let o;
  if (t[0] !== n.name || t[1] !== i.selections) {
    let B;
    t[3] !== n.name ? (B = G => G.modelId === n.name, t[3] = n.name, t[4] = B) : B = t[4], o = i.selections.find(B), t[0] = n.name, t[1] = i.selections, t[2] = o;
  } else o = t[2];
  const a = o;
  let c;
  t[5] !== r || t[6] !== i.selections ? (c = m9s(i.selections, r), t[5] = r, t[6] = i.selections, t[7] = c) : c = t[7];
  let l;
  t[8] !== n || t[9] !== a || t[10] !== c ? (l = {
    model: n,
    selection: a,
    isAtSelectionLimit: c,
    searchQuery: ""
  }, t[8] = n, t[9] = a, t[10] = c, t[11] = l) : l = t[11];
  const {
      variant: u,
      isModelDisabled: h,
      disabledBySelectionLimit: p,
      handleModelSelect: g
    } = p9s(l),
    f = s !== void 0;
  let v;
  t[12] !== n || t[13] !== s || t[14] !== i.maxMode || t[15] !== u ? (v = h5s({
    model: n,
    variant: u,
    maxMode: i.maxMode,
    override: s
  }), t[12] = n, t[13] = s, t[14] = i.maxMode, t[15] = u, t[16] = v) : v = t[16];
  const b = v,
    y = `model-item-${n.name}`,
    w = i.multiModelMode ? void 0 : a !== void 0,
    E = (f ? !1 : h) || p;
  let x;
  t[17] !== b ? (x = b ? () => toe(R2, {
    children: b
  }) : void 0, t[17] = b, t[18] = x) : x = t[18];
  let A;
  t[19] !== g || t[20] !== i.multiModelMode ? (A = B => {
    i.multiModelMode && B.preventDefault(), g();
  }, t[19] = g, t[20] = i.multiModelMode, t[21] = A) : A = t[21];
  let M;
  t[22] !== a || t[23] !== i.multiModelMode ? (M = i.multiModelMode ? toe(_1e, {
    checked: a !== void 0,
    variant: "neutral"
  }) : void 0, t[22] = a, t[23] = i.multiModelMode, t[24] = M) : M = t[24];
  const D = a !== void 0,
    L = a?.count ?? 1;
  let O;
  t[25] !== i.multiModelMode || t[26] !== D || t[27] !== L ? (O = toe(t9s, {
    isSelected: D,
    multiModelMode: i.multiModelMode,
    count: L
  }), t[25] = i.multiModelMode, t[26] = D, t[27] = L, t[28] = O) : O = t[28];
  let F;
  t[29] !== h || t[30] !== n || t[31] !== i.multiModelMode || t[32] !== u ? (F = toe(sRn, {
    model: n,
    variant: u,
    multiModelMode: i.multiModelMode,
    isDisabled: h
  }), t[29] = h, t[30] = n, t[31] = i.multiModelMode, t[32] = u, t[33] = F) : F = t[33];
  let H;
  return t[34] !== M || t[35] !== O || t[36] !== F || t[37] !== y || t[38] !== w || t[39] !== E || t[40] !== x || t[41] !== A ? (H = toe(Pi.Item, {
    "data-testid": y,
    radioChecked: w,
    disabled: E,
    tooltip: x,
    onSelect: A,
    leading: M,
    trailing: O,
    children: F
  }), t[34] = M, t[35] = O, t[36] = F, t[37] = y, t[38] = w, t[39] = E, t[40] = x, t[41] = A, t[42] = H) : H = t[42], H;
}
function Zkv(e) {
  const t = e_u(42),
    {
      open: n,
      onOpenChange: i,
      caption: r,
      hostControls: s,
      focusRef: o,
      focusFirstRowOnMountRef: a,
      width: c,
      maxHeight: l
    } = e,
    {
      models: u,
      labels: h,
      displayConfiguration: p,
      enterNamedModelsView: g,
      onInteraction: f
    } = uy(),
    v = Ykv(null);
  let b;
  t[0] !== u ? (b = u.filter(ewv), t[0] = u, t[1] = b) : b = t[1];
  const y = b;
  let w;
  t[2] !== p ? (w = Vpu(p), t[2] = p, t[3] = w) : w = t[3];
  const E = w;
  let x;
  t[4] !== p ? (x = Zpu(p), t[4] = p, t[5] = x) : x = t[5];
  const A = x;
  let M;
  t[6] !== p ? (M = V5i(p), t[6] = p, t[7] = M) : M = t[7];
  const D = M;
  let L;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (L = ee => {
    v.current?.querySelector(n_u)?.focus(ee);
  }, t[8] = L) : L = t[8];
  const O = L;
  let F, H;
  t[9] !== o ? (F = () => {
    const ee = {
      focus: ne => v.current?.focus(ne)
    };
    return o.current = ee, () => {
      o.current === ee && (o.current = null);
    };
  }, H = [o], t[9] = o, t[10] = F, t[11] = H) : (F = t[10], H = t[11]), t_u(F, H);
  let B, G;
  t[12] !== a ? (B = () => {
    if (!a.current) return;
    const ee = requestAnimationFrame(() => {
      a.current = !1, O({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(ee);
  }, G = [O, a], t[12] = a, t[13] = B, t[14] = G) : (B = t[13], G = t[14]), t_u(B, G);
  let j;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (j = toe(J9i, {
    children: "Model"
  }), t[15] = j) : j = t[15];
  let q;
  t[16] !== r ? (q = toe(Pi.SubMenuTrigger, {
    trailing: r,
    children: j
  }), t[16] = r, t[17] = q) : q = t[17];
  const z = h.modelSelection;
  let Y;
  t[18] !== s ? (Y = s.map(Jkv), t[18] = s, t[19] = Y) : Y = t[19];
  let Z;
  t[20] !== y || t[21] !== E ? (Z = y.length === 0 ? null : toe(Pi.Section, {
    title: E,
    children: y.map(Qkv)
  }), t[20] = y, t[21] = E, t[22] = Z) : Z = t[22];
  let X;
  t[23] !== D ? (X = D === void 0 ? null : toe("div", {
    "data-testid": "model-selection-restriction-notice",
    className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
    children: D
  }), t[23] = D, t[24] = X) : X = t[24];
  let K;
  t[25] !== g || t[26] !== A || t[27] !== f ? (K = A === void 0 ? null : toe(Pi.Section, {
    children: toe(Pi.Item, {
      "data-testid": "routed-model-to-named-view-button",
      onSelect: ee => {
        ee.preventDefault(), g(), f?.({
          kind: "viewChanged",
          from: "routed",
          to: "named"
        });
      },
      children: toe(R2, {
        children: A
      })
    })
  }), t[25] = g, t[26] = A, t[27] = f, t[28] = K) : K = t[28];
  let Q;
  t[29] !== h.modelSelection || t[30] !== l || t[31] !== Y || t[32] !== Z || t[33] !== X || t[34] !== K || t[35] !== c ? (Q = Jvu(Pi.SubMenuContent, {
    ref: v,
    "aria-label": z,
    minWidth: c,
    maxWidth: c,
    maxHeight: l,
    children: [Y, Z, X, K]
  }), t[29] = h.modelSelection, t[30] = l, t[31] = Y, t[32] = Z, t[33] = X, t[34] = K, t[35] = c, t[36] = Q) : Q = t[36];
  let te;
  return t[37] !== i || t[38] !== n || t[39] !== q || t[40] !== Q ? (te = Jvu(Pi.SubMenu, {
    open: n,
    onOpenChange: i,
    children: [q, Q]
  }), t[37] = i, t[38] = n, t[39] = q, t[40] = Q, t[41] = te) : te = t[41], te;
}
function Qkv(e) {
  return toe(Xkv, {
    model: e
  }, e.name);
}
function Jkv(e) {
  return toe(Pi.SwitchItem, {
    checked: e.checked,
    onChange: t => e.onCheckedChange(t),
    children: e.label
  }, e.id);
}
function ewv(e) {
  return e.visibleInRoutedModelView === !0 && e.defaultOn !== !1;
}
var n_u,
  twv = W({
    "CompactRoutedModelFlyout.js"() {
      "use strict";

      I(), d8(), LPe(), q5i(), l9i(), p9i(), e6i(), UX(), qse(), $$(), n_u = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
    }
  });
import { useRef as i_u, useLayoutEffect as nwv } from "./react-runtime/react/esm-index-production.js";
function iwv({
  isOpen: e,
  shouldPin: t,
  liveSelection: n,
  liveModel: i
}) {
  const r = i_u({
      selection: n,
      model: i
    }),
    s = i_u(!1),
    o = e && !s.current,
    a = r.current,
    c = e && s.current && t && a.model === void 0 && i !== void 0 && n?.modelId === i.name && (a.selection === void 0 || a.selection.modelId === i.name);
  return nwv(() => {
    (o || c) && (r.current = {
      selection: n,
      model: i
    }), s.current = e;
  }, [c, e, o, i, n]), t && !o && !c ? a : {
    selection: n,
    model: i
  };
}
var rwv = W({
  "use-pinned-model-picker-frame.js"() {
    "use strict";

    I();
  }
});
import { c as swv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function m6s(e) {
  const t = swv(26),
    {
      state: n,
      models: i,
      closeMenuOnModelSelect: r,
      displayConfiguration: s
    } = uy(),
    o = n.selections.length === 1 ? n.selections[0] : void 0;
  let a;
  if (t[0] !== o?.modelId || t[1] !== i) {
    let w;
    t[3] !== o?.modelId ? (w = E => E.name === o?.modelId, t[3] = o?.modelId, t[4] = w) : w = t[4], a = i.find(w), t[0] = o?.modelId, t[1] = i, t[2] = a;
  } else a = t[2];
  const c = a,
    l = r && !n.multiModelMode;
  let u;
  t[5] !== e || t[6] !== c || t[7] !== o || t[8] !== l ? (u = {
    isOpen: e,
    shouldPin: l,
    liveSelection: o,
    liveModel: c
  }, t[5] = e, t[6] = c, t[7] = o, t[8] = l, t[9] = u) : u = t[9];
  const h = iwv(u),
    p = h.model,
    f = o?.modelId === p?.name ? o : h.selection;
  if (owv(f, s)) {
    let w;
    t[10] !== s ? (w = zpu(s) ?? "Auto", t[10] = s, t[11] = w) : w = t[11];
    let E;
    t[12] !== s ? (E = qpu(s), t[12] = s, t[13] = E) : E = t[13];
    let x;
    return t[14] !== w || t[15] !== E ? (x = {
      kind: "auto",
      titleMarkdown: w,
      subtitle: E
    }, t[14] = w, t[15] = E, t[16] = x) : x = t[16], x;
  }
  if (f === void 0 || p === void 0) {
    let w;
    return t[17] === Symbol.for("react.memo_cache_sentinel") ? (w = {
      kind: "fallback"
    }, t[17] = w) : w = t[17], w;
  }
  if (!(cRn(p.parameterDefinitions).length > 0)) {
    let w;
    return t[18] === Symbol.for("react.memo_cache_sentinel") ? (w = {
      kind: "fallback"
    }, t[18] = w) : w = t[18], w;
  }
  let b;
  t[19] !== p || t[20] !== f.parameters || t[21] !== n.maxMode ? (b = k1e(p, f.parameters, n.maxMode), t[19] = p, t[20] = f.parameters, t[21] = n.maxMode, t[22] = b) : b = t[22];
  let y;
  return t[23] !== p || t[24] !== b ? (y = {
    kind: "model",
    model: p,
    parameters: b
  }, t[23] = p, t[24] = b, t[25] = y) : y = t[25], y;
}
function owv(e, t) {
  return e !== void 0 && xSt([e]) && l5s(t) === !0;
}
var g6s = W({
  "use-selected-model-parameters-view.js"() {
    "use strict";

    I(), d8(), LPe(), w1e(), e$t(), rwv();
  }
});
import { jsx as IA, jsxs as t6i, Fragment as r_u } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as p$t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as awv, useContext as cwv, useState as lwv, useEffect as f6s, useRef as s_u } from "./react-runtime/react/esm-index-production.js";
function o_u() {
  const e = cwv(_6s);
  if (e === null) throw new Error("ModelPicker.CompactContent must render inside the compact ModelPicker root");
  return e;
}
function uwv() {
  const e = p$t(2),
    {
      close: t
    } = o_u();
  let n;
  return e[0] !== t ? (n = {
    close: t
  }, e[0] = t, e[1] = n) : n = e[1], n;
}
function dwv(e) {
  return u_u.has(e);
}
function hwv(e, t) {
  const n = p$t(19),
    {
      promotedSectionLayout: i,
      contentConfiguration: r
    } = uy(),
    s = Okv(e, t),
    {
      hasHiddenModels: o,
      showModelsSection: a,
      promotedGrouping: c,
      visibleModelSections: l,
      additionalVisibleModels: u,
      pinnedOtherModels: h,
      drawerModels: p
    } = Kgu(e, !0),
    {
      otherModelsExpanded: g,
      isFlatOtherModels: f,
      handleAddModels: v
    } = g9s(r.onAddModels),
    b = v !== void 0;
  let y;
  if (n[0] !== u || n[1] !== b || n[2] !== s || n[3] !== p || n[4] !== o || n[5] !== f || n[6] !== g || n[7] !== h || n[8] !== c || n[9] !== i?.groupPinnedModelsWithDrawer || n[10] !== i?.otherModelsSectionTitle || n[11] !== i?.promotedSectionTitle || n[12] !== a || n[13] !== l) {
    const w = o ? ["show-all-models"] : [],
      E = b ? ["add-models"] : [],
      x = [...s];
    if (a && c !== void 0) {
      const A = i?.groupPinnedModelsWithDrawer === !0;
      x.push({
        id: "leading",
        items: c.leading
      }, {
        id: "promoted",
        items: c.promoted,
        title: i?.promotedSectionTitle
      }, {
        id: "pinned-others",
        items: A ? [] : h
      }), c.others.length === 0 ? x.push({
        id: "add-models",
        items: E
      }) : f ? x.push({
        id: "others",
        items: [...c.others, ...w],
        title: i?.otherModelsSectionTitle
      }, {
        id: "add-models",
        items: E
      }) : x.push({
        id: "others",
        items: [...(A ? h : []), "other-models", ...(g ? [...p, ...w, ...E] : [])]
      });
    } else {
      if (a) {
        let M;
        n[15] !== u ? (M = {
          id: "additional",
          items: u
        }, n[15] = u, n[16] = M) : M = n[16], x.push(...l.map((D, L) => ({
          id: `section-${L}`,
          items: L === l.length - 1 ? [...D, ...w] : D
        })), M);
      }
      let A;
      n[17] !== E ? (A = {
        id: "add-models",
        items: E
      }, n[17] = E, n[18] = A) : A = n[18], x.push(A);
    }
    y = x.filter(pwv), n[0] = u, n[1] = b, n[2] = s, n[3] = p, n[4] = o, n[5] = f, n[6] = g, n[7] = h, n[8] = c, n[9] = i?.groupPinnedModelsWithDrawer, n[10] = i?.otherModelsSectionTitle, n[11] = i?.promotedSectionTitle, n[12] = a, n[13] = l, n[14] = y;
  } else y = n[14];
  return y;
}
function pwv(e) {
  return e.items.length > 0;
}
function v6s(e, t) {
  return (n, i) => {
    if (!n && e && (i.reason === "trigger-hover" || i.reason === "sibling-open")) {
      i.cancel();
      return;
    }
    t(n);
  };
}
function mwv(e) {
  const t = p$t(43),
    {
      model: n,
      searchQuery: i
    } = e,
    {
      state: r,
      maxSelectedModelCount: s,
      namedModelSelectionDisabledTooltipMarkdown: o
    } = uy();
  let a;
  if (t[0] !== n || t[1] !== r.selections) {
    let O;
    t[3] !== n ? (O = F => F.modelId === n.name, t[3] = n, t[4] = O) : O = t[4], a = r.selections.find(O), t[0] = n, t[1] = r.selections, t[2] = a;
  } else a = t[2];
  const c = a;
  let l;
  t[5] !== s || t[6] !== r.selections ? (l = m9s(r.selections, s), t[5] = s, t[6] = r.selections, t[7] = l) : l = t[7];
  let u;
  t[8] !== n || t[9] !== i || t[10] !== c || t[11] !== l ? (u = {
    model: n,
    selection: c,
    isAtSelectionLimit: l,
    searchQuery: i
  }, t[8] = n, t[9] = i, t[10] = c, t[11] = l, t[12] = u) : u = t[12];
  const {
      variant: h,
      isModelDisabled: p,
      disabledBySelectionLimit: g,
      handleModelSelect: f
    } = p9s(u),
    v = o !== void 0;
  let b;
  t[13] !== n || t[14] !== o || t[15] !== r.maxMode || t[16] !== h ? (b = h5s({
    model: n,
    variant: h,
    maxMode: r.maxMode,
    override: o
  }), t[13] = n, t[14] = o, t[15] = r.maxMode, t[16] = h, t[17] = b) : b = t[17];
  const y = b,
    w = (v ? !1 : p) || g;
  let E;
  t[18] !== y ? (E = y ? () => IA(R2, {
    children: y
  }) : void 0, t[18] = y, t[19] = E) : E = t[19];
  let x;
  t[20] !== f || t[21] !== r.multiModelMode ? (x = O => {
    r.multiModelMode && O.preventDefault(), f();
  }, t[20] = f, t[21] = r.multiModelMode, t[22] = x) : x = t[22];
  let A;
  t[23] !== c || t[24] !== r.multiModelMode ? (A = r.multiModelMode ? IA(_1e, {
    checked: c !== void 0,
    variant: "neutral"
  }) : void 0, t[23] = c, t[24] = r.multiModelMode, t[25] = A) : A = t[25];
  let M;
  t[26] !== c || t[27] !== r.multiModelMode ? (M = r.multiModelMode ? IA(t9s, {
    isSelected: c !== void 0,
    multiModelMode: !0,
    count: c?.count ?? 1
  }) : IA(Hk.ItemIndicator, {}), t[26] = c, t[27] = r.multiModelMode, t[28] = M) : M = t[28];
  let D;
  t[29] !== p || t[30] !== n || t[31] !== i || t[32] !== r.multiModelMode || t[33] !== h ? (D = IA(sRn, {
    model: n,
    variant: h,
    multiModelMode: r.multiModelMode,
    isDisabled: p,
    searchQuery: i
  }), t[29] = p, t[30] = n, t[31] = i, t[32] = r.multiModelMode, t[33] = h, t[34] = D) : D = t[34];
  let L;
  return t[35] !== n || t[36] !== D || t[37] !== w || t[38] !== E || t[39] !== x || t[40] !== A || t[41] !== M ? (L = IA(Hk.Item, {
    value: n,
    disabled: w,
    tooltip: E,
    onSelect: x,
    leading: A,
    trailing: M,
    children: D
  }), t[35] = n, t[36] = D, t[37] = w, t[38] = E, t[39] = x, t[40] = A, t[41] = M, t[42] = L) : L = t[42], L;
}
function gwv(e) {
  const t = p$t(70),
    {
      caption: n,
      selectedModel: i,
      focusRef: r,
      hostControls: s,
      width: o,
      maxHeight: a,
      onEnterRoutedModelView: c
    } = e,
    {
      state: l,
      labels: u,
      contentConfiguration: h,
      displayConfiguration: p,
      promotedSectionLayout: g,
      showNewModelsDot: f,
      markNewModelBadgesSeen: v,
      onInteraction: b
    } = uy(),
    y = h.modelSelectionOpen ?? !1,
    [w, E] = lwv("");
  let x;
  t[0] !== b || t[1] !== w ? (x = ke => {
    w.trim() === "" && ke.trim() !== "" && b?.({
      kind: "searchStarted"
    }), E(ke);
  }, t[0] = b, t[1] = w, t[2] = x) : x = t[2];
  const A = x;
  let M, D;
  t[3] !== v || t[4] !== y || t[5] !== f ? (M = () => {
    y && f && v();
  }, D = [y, f, v], t[3] = v, t[4] = y, t[5] = f, t[6] = M, t[7] = D) : (M = t[6], D = t[7]), f6s(M, D);
  let L;
  t[8] !== w ? (L = w.toLowerCase().trim(), t[8] = w, t[9] = L) : L = t[9];
  const O = L,
    F = hwv(O, s);
  let H;
  t[10] !== F || t[11] !== O ? (H = O !== "" && F.length > 0 && F.every(vwv), t[10] = F, t[11] = O, t[12] = H) : H = t[12];
  const B = H;
  let G;
  t[13] !== p ? (G = V5i(p), t[13] = p, t[14] = G) : G = t[14];
  const j = G;
  let q;
  t[15] !== r ? (q = ke => (r.current = ke, () => {
    r.current === ke && (r.current = null);
  }), t[15] = r, t[16] = q) : q = t[16];
  const z = q,
    Y = h.keepModelSelectionOpenOnHoverOut === !0;
  let Z;
  t[17] !== h ? (Z = ke => h.onModelSelectionOpenChange?.(ke), t[17] = h, t[18] = Z) : Z = t[18];
  let X;
  t[19] !== Y || t[20] !== Z ? (X = v6s(Y, Z), t[19] = Y, t[20] = Z, t[21] = X) : X = t[21];
  let K;
  t[22] === Symbol.for("react.memo_cache_sentinel") ? (K = IA(J9i, {
    children: "Model"
  }), t[22] = K) : K = t[22];
  let Q;
  t[23] !== n ? (Q = IA(Pi.SubMenuTrigger, {
    trailing: n,
    children: K
  }), t[23] = n, t[24] = Q) : Q = t[24];
  const te = xSt(l.selections) ? "auto" : i ?? null,
    ee = u.modelSelection;
  let ne;
  t[25] !== u.searchPlaceholder || t[26] !== z ? (ne = IA(Hk.Input, {
    ref: z,
    placeholder: u.searchPlaceholder,
    "aria-label": u.searchPlaceholder
  }), t[25] = u.searchPlaceholder, t[26] = z, t[27] = ne) : ne = t[27];
  const oe = B ? u.noModelsFound : null;
  let ce;
  t[28] !== oe ? (ce = IA(Hk.Status, {
    children: oe
  }), t[28] = oe, t[29] = ce) : ce = t[29];
  let le;
  t[30] !== B ? (le = B ? IA(Hk.SectionDivider, {}) : null, t[30] = B, t[31] = le) : le = t[31];
  let ue;
  if (t[32] !== F || t[33] !== c || t[34] !== g?.otherModelsSectionUsageLabel || t[35] !== g?.promotedSectionUsageLabel || t[36] !== O) {
    let ke;
    t[38] !== c || t[39] !== g?.otherModelsSectionUsageLabel || t[40] !== g?.promotedSectionUsageLabel || t[41] !== O ? (ke = Re => IA(Hk.Section, {
      group: Re,
      trailing: Re.id === "promoted" ? g?.promotedSectionUsageLabel : Re.id === "others" ? g?.otherModelsSectionUsageLabel : void 0,
      children: Ne => typeof Ne == "string" ? IA(jkv, {
        row: Ne,
        onEnterRoutedModelView: c
      }, Ne) : Zvu(Ne) ? IA(Bkv, {
        row: Ne
      }, Ne.control.id) : IA(mwv, {
        model: Ne,
        searchQuery: O
      }, Ne.name)
    }, Re.id), t[38] = c, t[39] = g?.otherModelsSectionUsageLabel, t[40] = g?.promotedSectionUsageLabel, t[41] = O, t[42] = ke) : ke = t[42], ue = F.map(ke), t[32] = F, t[33] = c, t[34] = g?.otherModelsSectionUsageLabel, t[35] = g?.promotedSectionUsageLabel, t[36] = O, t[37] = ue;
  } else ue = t[37];
  let de;
  t[43] !== ue ? (de = IA(Hk.List, {
    children: ue
  }), t[43] = ue, t[44] = de) : de = t[44];
  let pe;
  t[45] !== j ? (pe = j === void 0 ? null : IA("div", {
    "data-testid": "model-selection-restriction-notice",
    className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
    children: j
  }), t[45] = j, t[46] = pe) : pe = t[46];
  let fe;
  t[47] !== u.noModelsFound ? (fe = IA(Hk.EmptyState, {
    children: u.noModelsFound
  }), t[47] = u.noModelsFound, t[48] = fe) : fe = t[48];
  let me;
  t[49] !== u.modelSelection || t[50] !== a || t[51] !== ne || t[52] !== ce || t[53] !== le || t[54] !== de || t[55] !== pe || t[56] !== fe || t[57] !== o ? (me = t6i(Hk.SubMenuSearchContent, {
    "aria-label": ee,
    minWidth: o,
    maxWidth: o,
    maxHeight: a,
    children: [ne, ce, le, de, pe, fe]
  }), t[49] = u.modelSelection, t[50] = a, t[51] = ne, t[52] = ce, t[53] = le, t[54] = de, t[55] = pe, t[56] = fe, t[57] = o, t[58] = me) : me = t[58];
  let Ce;
  t[59] !== F || t[60] !== A || t[61] !== w || t[62] !== te || t[63] !== me ? (Ce = IA(Hk.Root, {
    mode: "selection",
    groups: F,
    filteredItems: F,
    inputValue: w,
    onInputValueChange: A,
    itemToStringLabel: fwv,
    value: te,
    children: me
  }), t[59] = F, t[60] = A, t[61] = w, t[62] = te, t[63] = me, t[64] = Ce) : Ce = t[64];
  let ye;
  return t[65] !== y || t[66] !== X || t[67] !== Q || t[68] !== Ce ? (ye = t6i(Hk.MenuSubMenu, {
    open: y,
    onOpenChange: X,
    children: [Q, Ce]
  }), t[65] = y, t[66] = X, t[67] = Q, t[68] = Ce, t[69] = ye) : ye = t[69], ye;
}
function fwv(e) {
  return typeof e == "string" ? e : Zvu(e) ? e.control.label : Qyt(e);
}
function vwv(e) {
  return e.items.every(_wv);
}
function _wv(e) {
  return dwv(e);
}
function bwv(e) {
  if (e.key !== "Tab") return;
  const t = Array.from(e.currentTarget.querySelectorAll(h_u));
  if (t.length === 0) return;
  const n = t.findIndex(r => r === e.currentTarget.ownerDocument.activeElement),
    i = e.shiftKey ? (n <= 0 ? t.length : n) - 1 : (n + 1) % t.length;
  e.preventDefault(), e.stopPropagation(), t[i]?.focus();
}
function a_u(e) {
  const t = p$t(39),
    {
      panel: n,
      flyoutControls: i
    } = e,
    r = i === void 0 ? d_u : i,
    {
      isOpen: s,
      placement: o,
      offset: a,
      modelFlyoutFocusRef: c
    } = o_u(),
    {
      state: l,
      models: u,
      labels: h,
      contentConfiguration: p,
      displayConfiguration: g
    } = uy(),
    f = n !== void 0,
    v = m6s(s && !f),
    b = s_u(null);
  let y, w;
  t[0] !== f ? (y = () => {
    const Q = b.current;
    if (!f || Q === null) return;
    const te = Q.ownerDocument,
      ee = nxn(te),
      ne = ee !== null && Q.contains(ee) ? ee : null,
      oe = requestAnimationFrame(() => {
        if (ne !== null) {
          ne.isConnected && te.activeElement !== ne && ne.focus({
            preventScroll: !0
          });
          return;
        }
        Q.isConnected && !Q.contains(te.activeElement) && Q.focus({
          preventScroll: !0
        });
      });
    return () => cancelAnimationFrame(oe);
  }, w = [f], t[0] = f, t[1] = y, t[2] = w) : (y = t[1], w = t[2]), f6s(y, w);
  const E = l.selections.length === 1 ? u.find(Q => Q.name === l.selections[0]?.modelId) : void 0,
    x = p.menuWidth ?? B5i,
    A = (p.menuMaxHeight ?? U5i) + c_u;
  let M;
  t[3] !== p.hideAutoToggle || t[4] !== g || t[5] !== u || t[6] !== l.viewWhileOpened ? (M = rfu({
    viewWhileOpened: l.viewWhileOpened,
    models: u,
    displayConfiguration: g,
    effortFirstSubmenu: !0,
    hideAutoToggle: p.hideAutoToggle
  }), t[3] = p.hideAutoToggle, t[4] = g, t[5] = u, t[6] = l.viewWhileOpened, t[7] = M) : M = t[7];
  const D = M,
    L = s_u(!1);
  let O;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (O = () => {
    L.current = !0;
  }, t[8] = O) : O = t[8];
  const F = O;
  let H, B;
  t[9] !== s ? (H = () => {
    s || (L.current = !1);
  }, B = [s], t[9] = s, t[10] = H, t[11] = B) : (H = t[10], B = t[11]), f6s(H, B);
  let G = null,
    j,
    q;
  e: switch (v.kind) {
    case "model":
      {
        let Q;
        t[12] !== v ? (Q = IA(ywv, {
          view: v
        }), t[12] = v, t[13] = Q) : Q = t[13], G = Q;
        let te;
        t[14] !== v.model ? (te = Qyt(v.model), t[14] = v.model, t[15] = te) : te = t[15], j = te, q = `${v.model.name} parameters`;
        break e;
      }
    case "auto":
      {
        let Q;
        t[16] !== v.subtitle ? (Q = v.subtitle === void 0 ? null : IA("div", {
          "data-testid": "selected-auto-description",
          className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
          children: v.subtitle
        }), t[16] = v.subtitle, t[17] = Q) : Q = t[17], G = Q;
        let te;
        t[18] !== v.titleMarkdown ? (te = IA(R2, {
          stylexStyles: l_u.markdownCaption,
          children: v.titleMarkdown
        }), t[18] = v.titleMarkdown, t[19] = te) : te = t[19], j = te, q = "Auto";
        break e;
      }
    case "fallback":
      {
        j = E === void 0 ? void 0 : Qyt(E), q = h.modelSelection;
        break e;
      }
    default:
      return v;
  }
  const z = n?.["aria-label"] ?? q,
    Y = n?.width ?? x,
    Z = n === void 0 ? x : n.width;
  let X;
  t[20] !== G || t[21] !== j || t[22] !== p || t[23] !== r || t[24] !== A || t[25] !== D || t[26] !== F || t[27] !== x || t[28] !== c || t[29] !== n || t[30] !== E ? (X = n === void 0 ? t6i(r_u, {
    children: [G, G === null ? null : IA(Pi.Separator, {}), D === "routed-model" ? IA(Zkv, {
      open: p.modelSelectionOpen ?? !1,
      onOpenChange: v6s(p.keepModelSelectionOpenOnHoverOut === !0, Q => p.onModelSelectionOpenChange?.(Q)),
      caption: j,
      hostControls: r,
      focusRef: c,
      focusFirstRowOnMountRef: L,
      width: x,
      maxHeight: A
    }) : IA(gwv, {
      caption: j,
      selectedModel: E,
      focusRef: c,
      hostControls: r,
      width: x,
      maxHeight: A,
      onEnterRoutedModelView: F
    })]
  }) : n.trapFocus === !0 ? IA("div", {
    onKeyDown: bwv,
    children: n.content
  }) : n.content, t[20] = G, t[21] = j, t[22] = p, t[23] = r, t[24] = A, t[25] = D, t[26] = F, t[27] = x, t[28] = c, t[29] = n, t[30] = E, t[31] = X) : X = t[31];
  let K;
  return t[32] !== a || t[33] !== o || t[34] !== Z || t[35] !== X || t[36] !== z || t[37] !== Y ? (K = IA("div", {
    onClick: Wgv,
    className: "ui-jp7ctv",
    children: IA(Pi.Content, {
      ref: b,
      "aria-label": z,
      placement: o,
      offset: a,
      minWidth: Y,
      maxWidth: Z,
      children: X
    })
  }), t[32] = a, t[33] = o, t[34] = Z, t[35] = X, t[36] = z, t[37] = Y, t[38] = K) : K = t[38], K;
}
function ywv(e) {
  const t = p$t(22),
    {
      view: n
    } = e,
    {
      contentConfiguration: i
    } = uy(),
    r = o9s(n.model.name);
  let s, o;
  if (t[0] !== i || t[1] !== r || t[2] !== n.model.name || t[3] !== n.model.parameterDefinitions || t[4] !== n.parameters) {
    const c = cRn(n.model.parameterDefinitions);
    let l;
    t[7] !== n.parameters ? (l = v => n.parameters.find(b => b.id === v)?.value, t[7] = n.parameters, t[8] = l) : l = t[8];
    const u = l;
    let h;
    t[9] !== r ? (h = (v, b) => r({
      parameterId: v,
      value: b
    }), t[9] = r, t[10] = h) : h = t[10];
    const p = h;
    let g;
    t[11] !== p || t[12] !== u ? (g = v => {
      const {
        isEnabled: b,
        nextValue: y,
        isBlocked: w,
        paramTooltip: E
      } = Ogu(v, u(v.id));
      return IA(Pi.SwitchItem, {
        checked: b,
        disabled: w,
        onChange: () => p(v.id, y),
        tooltip: E === void 0 ? void 0 : () => IA(R2, {
          children: E
        }),
        children: v.name
      }, v.id);
    }, t[11] = p, t[12] = u, t[13] = g) : g = t[13], s = c.filter(kwv).map(g);
    let f;
    t[14] !== p || t[15] !== i || t[16] !== u || t[17] !== n.model.name ? (f = v => IA(Z_v, {
      modelId: n.model.name,
      parameter: v,
      currentValue: u(v.id),
      onValueChange: b => p(v.id, b),
      open: i.openParameterFlyoutId === v.id,
      onOpenChange: v6s(i.openParameterFlyoutId === v.id && i.keepParameterFlyoutOpenOnHoverOut === !0, b => i.onParameterFlyoutOpenChange?.(v.id, b))
    }, v.id), t[14] = p, t[15] = i, t[16] = u, t[17] = n.model.name, t[18] = f) : f = t[18], o = c.filter(Swv).map(f), t[0] = i, t[1] = r, t[2] = n.model.name, t[3] = n.model.parameterDefinitions, t[4] = n.parameters, t[5] = s, t[6] = o;
  } else s = t[5], o = t[6];
  let a;
  return t[19] !== s || t[20] !== o ? (a = t6i(r_u, {
    children: [s, o]
  }), t[19] = s, t[20] = o, t[21] = a) : a = t[21], a;
}
function Swv(e) {
  return e.kind === "enum";
}
function kwv(e) {
  return e.kind === "boolean";
}
var c_u,
  l_u,
  _6s,
  u_u,
  d_u,
  h_u,
  p_u = W({
    "CompactModelPickerContent.js"() {
      "use strict";

      I(), I8t(), Mpu(), $5i(), d8(), LPe(), q5i(), w1e(), Vkv(), twv(), l9i(), p9i(), e6i(), e$t(), UX(), w9s(), g6s(), qse(), d6s(), $$(), c_u = 72, l_u = {
        markdownCaption: {
          kMwMTN: "ui-4b2ntj",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        }
      }, _6s = awv(null), u_u = new Set(["add-models", "show-all-models", "other-models"]), d_u = [], h_u = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
    }
  });
import { jsx as wwv, jsxs as Cwv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Twv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function m_u(e) {
  const t = Twv(13),
    {
      trigger: n,
      children: i,
      keepOpenOnHoverOut: r,
      open: s,
      onOpenChange: o,
      onPointerEnter: a,
      contentKey: c,
      maxHeight: l,
      width: u
    } = e,
    {
      labels: h
    } = uy();
  let p;
  t[0] !== i || t[1] !== c || t[2] !== h.modelSelection || t[3] !== l || t[4] !== a || t[5] !== u ? (p = wwv(vl.SubMenuContent, {
    "aria-label": h.modelSelection,
    "data-testid": "selected-model-list-submenu",
    keepSearchFocus: !0,
    onPointerEnter: a,
    maxHeight: l,
    minWidth: u,
    maxWidth: u,
    children: i
  }, c), t[0] = i, t[1] = c, t[2] = h.modelSelection, t[3] = l, t[4] = a, t[5] = u, t[6] = p) : p = t[6];
  let g;
  return t[7] !== r || t[8] !== o || t[9] !== s || t[10] !== p || t[11] !== n ? (g = Cwv(vl.SubMenu, {
    trigger: "hover",
    keepOpenOnHoverOut: r,
    suppressSiblingPointerGuard: r,
    placement: "right",
    offset: 6,
    virtualFocus: !0,
    open: s,
    onOpenChange: o,
    children: [n, p]
  }), t[7] = r, t[8] = o, t[9] = s, t[10] = p, t[11] = n, t[12] = g) : g = t[12], g;
}
var g_u = W({
  "NestedModelListSubmenu.js"() {
    "use strict";

    I(), d8(), IG();
  }
});
import { jsx as SUe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ewv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Iwv(e) {
  const t = Ewv(39),
    {
      fallback: n,
      menuWidth: i,
      menuMaxHeight: r,
      menuStyle: s,
      keepModelSelectionOpenOnHoverOut: o,
      modelSelectionOpen: a,
      onModelSelectionOpenChange: c,
      onModelParametersPointerEnter: l,
      onModelSelectionPointerEnter: u,
      nestedModelList: h,
      nestedModelListKey: p
    } = e,
    g = m6s(vl.useContext().isOpen);
  if (g.kind === "fallback") return n;
  let f;
  t[0] !== s ? (f = qr({
    rootClass: "ui-model-picker__menu",
    stylexStyles: s
  }), t[0] = s, t[1] = f) : f = t[1];
  const v = f,
    b = g.kind === "auto";
  let y;
  t[2] !== b || t[3] !== g.model || t[4] !== g.titleMarkdown ? (y = b ? g.titleMarkdown : Qyt(g.model), t[2] = b, t[3] = g.model, t[4] = g.titleMarkdown, t[5] = y) : y = t[5];
  const w = y,
    E = b ? "Auto" : `${g.model.name} parameters`,
    x = b ? "selected-auto-menu" : "selected-model-parameters-menu";
  let A;
  t[6] !== w || t[7] !== b || t[8] !== g.titleMarkdown ? (A = b ? SUe(R2, {
    children: g.titleMarkdown
  }) : w, t[6] = w, t[7] = b, t[8] = g.titleMarkdown, t[9] = A) : A = t[9];
  let M;
  t[10] !== A ? (M = SUe(J9i, {
    children: A
  }), t[10] = A, t[11] = M) : M = t[11];
  let D;
  t[12] !== w || t[13] !== M ? (D = SUe(vl.SubMenuTrigger, {
    label: w,
    children: M
  }), t[12] = w, t[13] = M, t[14] = D) : D = t[14];
  let L;
  t[15] !== o || t[16] !== r || t[17] !== i || t[18] !== a || t[19] !== h || t[20] !== p || t[21] !== c || t[22] !== u || t[23] !== D ? (L = SUe(vl.Section, {
    title: "Model",
    noDivider: !0,
    children: SUe(m_u, {
      keepOpenOnHoverOut: o,
      open: a,
      onOpenChange: c,
      onPointerEnter: u,
      contentKey: p,
      maxHeight: r,
      width: i,
      trigger: D,
      children: h
    })
  }), t[15] = o, t[16] = r, t[17] = i, t[18] = a, t[19] = h, t[20] = p, t[21] = c, t[22] = u, t[23] = D, t[24] = L) : L = t[24];
  let O;
  t[25] !== b || t[26] !== g.model || t[27] !== g.parameters || t[28] !== g.subtitle ? (O = b ? g.subtitle === void 0 ? null : SUe(vl.Section, {
    noDivider: !0,
    rootStyle: f_u.description,
    children: SUe("div", {
      "data-testid": "selected-auto-description",
      children: g.subtitle
    })
  }) : SUe(Wgu, {
    model: g.model,
    parameters: g.parameters
  }), t[25] = b, t[26] = g.model, t[27] = g.parameters, t[28] = g.subtitle, t[29] = O) : O = t[29];
  let F;
  return t[30] !== v.className || t[31] !== v.style || t[32] !== i || t[33] !== l || t[34] !== E || t[35] !== x || t[36] !== L || t[37] !== O ? (F = SUe(vl.Content, {
    "aria-label": E,
    className: v.className,
    style: v.style,
    "data-testid": x,
    maxHeight: "100vh",
    minWidth: i,
    maxWidth: i,
    onBodyPointerEnter: l,
    footer: L,
    children: O
  }), t[30] = v.className, t[31] = v.style, t[32] = i, t[33] = l, t[34] = E, t[35] = x, t[36] = L, t[37] = O, t[38] = F) : F = t[38], F;
}
var f_u,
  xwv = W({
    "SelectedModelParametersMenuContent.js"() {
      "use strict";

      I(), w1e(), e6i(), Ggu(), UX(), g_u(), g6s(), IG(), yh(), f_u = {
        description: {
          kLKAdn: "ui-1xgckd",
          kwRFfy: "ui-yupq46",
          kGO01o: "ui-1mv37q2",
          kZCmMZ: "ui-1xc7y5k",
          khDVqt: "ui-eaf4i8",
          $$css: !0
        }
      };
    }
  });
import { jsx as pRn, jsxs as v_u, Fragment as Awv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Rwv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Mwv(e) {
  const t = Rwv(31),
    {
      modelId: n,
      parameter: i,
      currentValue: r,
      onValueChange: s,
      open: o,
      keepOpenOnHoverOut: a,
      onOpenChange: c,
      onPointerEnter: l
    } = e;
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, t[0] = u) : u = t[0];
  const h = u;
  let p;
  if (t[1] !== r || t[2] !== i.values) {
    let L;
    t[4] !== r ? (L = O => O.value === r, t[4] = r, t[5] = L) : L = t[5], p = i.values.find(L), t[1] = r, t[2] = i.values, t[3] = p;
  } else p = t[3];
  const g = p,
    f = g?.displayName ?? g?.value;
  let v;
  t[6] !== f ? (v = f === void 0 ? null : pRn("span", {
    className: h.className,
    style: h.style,
    children: f
  }), t[6] = f, t[7] = v) : v = t[7];
  let b;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (b = pRn(ki, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), t[8] = b) : b = t[8];
  let y;
  t[9] !== v ? (y = v_u(Awv, {
    children: [v, b]
  }), t[9] = v, t[10] = y) : y = t[10];
  let w;
  t[11] !== i.name || t[12] !== y ? (w = pRn(vl.SubMenuTrigger, {
    label: i.name,
    trailing: y,
    children: i.name
  }), t[11] = i.name, t[12] = y, t[13] = w) : w = t[13];
  const E = `${i.name} options`,
    x = `parameter-submenu-${i.id}`;
  let A;
  t[14] !== r || t[15] !== n || t[16] !== s || t[17] !== i.id || t[18] !== i.values ? (A = pRn(s9s, {
    modelId: n,
    parameterId: i.id,
    values: i.values,
    currentValue: r,
    onValueChange: s,
    closeOnSelect: !1
  }), t[14] = r, t[15] = n, t[16] = s, t[17] = i.id, t[18] = i.values, t[19] = A) : A = t[19];
  let M;
  t[20] !== l || t[21] !== E || t[22] !== x || t[23] !== A ? (M = pRn(vl.SubMenuContent, {
    "aria-label": E,
    "data-testid": x,
    onPointerEnter: l,
    children: A
  }), t[20] = l, t[21] = E, t[22] = x, t[23] = A, t[24] = M) : M = t[24];
  let D;
  return t[25] !== a || t[26] !== c || t[27] !== o || t[28] !== M || t[29] !== w ? (D = v_u(vl.SubMenu, {
    open: o,
    onOpenChange: c,
    trigger: "hover",
    keepOpenOnHoverOut: a,
    placement: "right",
    offset: 6,
    suppressSiblingPointerGuard: a,
    closeOnSelect: !1,
    children: [w, M]
  }), t[25] = a, t[26] = c, t[27] = o, t[28] = M, t[29] = w, t[30] = D) : D = t[30], D;
}
var Dwv = W({
  "EnumParameterSubMenu.js"() {
    "use strict";

    I(), e$t(), ip(), IG();
  }
});
import { jsx as q_e, jsxs as __u, Fragment as b_u } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as y_u } from "./react-runtime/react/esm-compiler-runtime-production.js";