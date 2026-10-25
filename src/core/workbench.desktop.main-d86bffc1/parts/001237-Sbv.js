function Sbv(e) {
  const t = t$t(45),
    {
      model: n,
      variant: i,
      isSelected: r,
      multiModelMode: s,
      count: o,
      parameters: a,
      itemRef: c,
      anchorRef: l,
      isDisabled: u,
      disabled: h,
      onSelect: p,
      onEdit: g,
      tagline: f,
      hasSavedParameters: v,
      searchQuery: b,
      tooltipOverride: y,
      hideOptionsEdit: w
    } = e,
    E = h === void 0 ? !1 : h,
    x = v === void 0 ? !1 : v,
    A = w === void 0 ? !1 : w,
    {
      state: M,
      clearParameterPreferences: D,
      closeMenuOnModelSelect: L,
      disableModelParameterEditing: O,
      onInteraction: F
    } = uy(),
    H = IM(),
    G = n.parameterDefinitions.length > 0 && !A && !O;
  let j;
  t[0] !== n || t[1] !== M.maxMode || t[2] !== y || t[3] !== i ? (j = h5s({
    model: n,
    variant: i,
    maxMode: M.maxMode,
    override: y
  }), t[0] = n, t[1] = M.maxMode, t[2] = y, t[3] = i, t[4] = j) : j = t[4];
  const q = j,
    z = G || r;
  let Y;
  t[5] !== G || t[6] !== H || t[7] !== g ? (Y = oe => {
    GQe(oe.key, H) === "end" && G && g?.();
  }, t[5] = G, t[6] = H, t[7] = g, t[8] = Y) : Y = t[8];
  const Z = !s && L,
    X = `model-item-${n.name}`;
  let K;
  t[9] !== r || t[10] !== s ? (K = s ? W$(_1e, {
    checked: r,
    variant: "neutral"
  }) : void 0, t[9] = r, t[10] = s, t[11] = K) : K = t[11];
  let Q;
  t[12] !== l || t[13] !== G || t[14] !== D || t[15] !== o || t[16] !== z || t[17] !== x || t[18] !== r || t[19] !== n || t[20] !== s || t[21] !== g || t[22] !== F || t[23] !== a ? (Q = z ? l9s(Dgu, {
    modelId: n.name,
    anchorRef: l,
    isSelected: r,
    multiModelMode: s,
    count: o,
    replaceSelectionIndicatorOnRowActive: G,
    children: [x && G && W$(G_v, {
      onReset: () => {
        D(n.name), F?.({
          kind: "modelParametersReset",
          modelId: n.name
        });
      }
    }), G && l9s(vl.SubMenu, {
      trigger: "click",
      placement: "right",
      anchorRef: l,
      offset: 6,
      closeOnSelect: !1,
      dismissOnReferenceScroll: !0,
      children: [W$(bbv, {
        onEdit: g,
        rootStyle: r && s ? void 0 : J5s
      }), W$(ybv, {
        model: n,
        parameters: a
      })]
    })]
  }) : void 0, t[12] = l, t[13] = G, t[14] = D, t[15] = o, t[16] = z, t[17] = x, t[18] = r, t[19] = n, t[20] = s, t[21] = g, t[22] = F, t[23] = a, t[24] = Q) : Q = t[24];
  let te;
  t[25] !== q ? (te = q ? () => W$(R2, {
    children: q
  }) : void 0, t[25] = q, t[26] = te) : te = t[26];
  let ee;
  t[27] !== u || t[28] !== n || t[29] !== s || t[30] !== b || t[31] !== f || t[32] !== i ? (ee = W$(sRn, {
    model: n,
    variant: i,
    multiModelMode: s,
    isDisabled: u,
    searchQuery: b,
    tagline: f
  }), t[27] = u, t[28] = n, t[29] = s, t[30] = b, t[31] = f, t[32] = i, t[33] = ee) : ee = t[33];
  let ne;
  return t[34] !== E || t[35] !== c || t[36] !== p || t[37] !== te || t[38] !== ee || t[39] !== Y || t[40] !== Z || t[41] !== X || t[42] !== K || t[43] !== Q ? (ne = W$(vl.Item, {
    ref: c,
    onSelect: p,
    onKeyDown: Y,
    disabled: E,
    closeOnSelect: Z,
    "data-testid": X,
    leading: K,
    trailing: Q,
    tooltip: te,
    children: ee
  }), t[34] = E, t[35] = c, t[36] = p, t[37] = te, t[38] = ee, t[39] = Y, t[40] = Z, t[41] = X, t[42] = K, t[43] = Q, t[44] = ne) : ne = t[44], ne;
}
var Ggu = W({
  "LegacyModelItem.js"() {
    "use strict";

    I(), Tyt(), d8(), q5i(), l9i(), e$t(), UX(), IG(), pw(), JU(), qse(), Mgu();
  }
});
import { jsx as A1e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as u9i } from "./react-runtime/react/esm-compiler-runtime-production.js";
function u9s() {
  const e = u9i(4),
    {
      displayConfiguration: t
    } = uy();
  let n;
  e[0] !== t ? (n = V5i(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  if (i === void 0) return null;
  let r;
  return e[2] !== i ? (r = A1e(vl.Section, {
    children: A1e("div", {
      className: "ui-f6zju3 ui-yupq46 ui-cnij5n ui-1xc7y5k ui-4b2ntj ui-fifm61 ui-1d3mw78 ui-20ajya ui-eaf4i8",
      "data-testid": "model-selection-restriction-notice",
      children: i
    })
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
function d9i(e) {
  const t = u9i(6),
    {
      onAddModels: n
    } = e,
    {
      showAllModels: i,
      defaultVisibleModelIds: r,
      onInteraction: s,
      displayConfiguration: o
    } = uy();
  if (!(!!n && !Ypu(o) && !(r !== void 0 && !i))) return null;
  let c;
  t[0] !== n || t[1] !== s ? (c = () => {
    n?.(), s?.({
      kind: "addModelsRequested"
    });
  }, t[0] = n, t[1] = s, t[2] = c) : c = t[2];
  let l;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = A1e("span", {
    className: "ui-19aaqeu",
    children: "Add Models"
  }), t[3] = l) : l = t[3];
  let u;
  return t[4] !== c ? (u = A1e(vl.Section, {
    children: A1e(vl.Item, {
      onSelect: c,
      children: l
    })
  }), t[4] = c, t[5] = u) : u = t[5], u;
}
function kbv() {
  const e = u9i(12),
    {
      enterNamedModelsView: t,
      displayConfiguration: n,
      onInteraction: i
    } = uy();
  let r, s;
  e[0] !== n ? (r = Zpu(n), s = VX(r), e[0] = n, e[1] = r, e[2] = s) : (r = e[1], s = e[2]);
  const o = s;
  if (r == null) return null;
  let a;
  e[3] !== t || e[4] !== i ? (a = () => {
    t(), i?.({
      kind: "viewChanged",
      from: "routed",
      to: "named"
    });
  }, e[3] = t, e[4] = i, e[5] = a) : a = e[5];
  let c;
  e[6] !== r ? (c = A1e(R2, {
    children: r
  }), e[6] = r, e[7] = c) : c = e[7];
  let l;
  return e[8] !== o || e[9] !== a || e[10] !== c ? (l = A1e(vl.Section, {
    children: A1e(vl.Item, {
      label: o,
      onSelect: a,
      closeOnSelect: !1,
      "data-testid": "routed-model-to-named-view-button",
      children: c
    })
  }), e[8] = o, e[9] = a, e[10] = c, e[11] = l) : l = e[11], l;
}
function wbv() {
  const e = u9i(8),
    {
      enterRoutedModelView: t,
      displayConfiguration: n,
      onInteraction: i
    } = uy(),
    {
      listRef: r
    } = yUe(),
    s = cfv(n);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = VX("Auto"), e[0] = o) : o = e[0];
  const a = o;
  if (s == null) return null;
  let c;
  e[1] !== t || e[2] !== r || e[3] !== i ? (c = () => {
    t(), requestAnimationFrame(() => {
      r.current.find(Cbv)?.focus({
        preventScroll: !0
      });
    }), i?.({
      kind: "viewChanged",
      from: "named",
      to: "routed"
    });
  }, e[1] = t, e[2] = r, e[3] = i, e[4] = c) : c = e[4];
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = A1e(ki, {
    name: "chevron-right",
    color: "tertiary"
  }), e[5] = l) : l = e[5];
  let u;
  return e[6] !== c ? (u = A1e(vl.Section, {
    children: A1e(vl.Item, {
      label: a,
      onSelect: c,
      closeOnSelect: !1,
      trailing: l,
      "data-testid": "named-view-to-routed-model-view",
      children: "Auto"
    })
  }), e[6] = c, e[7] = u) : u = e[7], u;
}
function Cbv(e) {
  return e instanceof HTMLElement;
}
var jgu = W({
  "ModelButtons.js"() {
    "use strict";

    I(), d8(), LPe(), G7t(), UX(), IG(), AJe(), ip();
  }
});
function Tbv(e) {
  const t = e.closest(Vgu);
  if (t === null) {
    typeof e.scrollIntoView == "function" && e.scrollIntoView({
      block: "nearest",
      inline: "nearest"
    });
    return;
  }
  const n = e.getBoundingClientRect(),
    i = t.getBoundingClientRect();
  n.bottom > i.bottom ? t.scrollTop += n.bottom - i.bottom : n.top < i.top && (t.scrollTop -= i.top - n.top);
}
var Vgu,
  Ebv = W({
    "scroll-selected-row.js"() {
      "use strict";

      I(), Vgu = ".ui-scroll-area__viewport";
    }
  });
import { jsx as kN, jsxs as n$t, Fragment as d9s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as PSt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Ibv, useRef as i$t, useState as xbv, useLayoutEffect as Abv, useMemo as LSt, useCallback as h9i, useEffect as h9s } from "./react-runtime/react/esm-index-production.js";
function r$t(e) {
  return e.namedModelSectionIndex;
}
function Rbv(e) {
  let t = Number.POSITIVE_INFINITY;
  for (const n of e) {
    const i = r$t(n);
    i !== void 0 && i < t && (t = i);
  }
  return t;
}
function qgu(e, t, n, i) {
  return e.defaultOn === !1 && !t.includes(e.name) && !i || n;
}
function NSt(e) {
  const t = PSt(12),
    {
      models: n,
      onShowAllModels: i,
      renderModel: r,
      title: s,
      titleTrailing: o,
      noDivider: a
    } = e;
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "ui-19aaqeu"
  }, t[0] = c) : c = t[0];
  const l = c;
  let u;
  t[1] !== n || t[2] !== r ? (u = n.map(r), t[1] = n, t[2] = r, t[3] = u) : u = t[3];
  let h;
  t[4] !== i ? (h = i !== void 0 && kN(vl.Item, {
    onSelect: i,
    closeOnSelect: !1,
    children: kN("span", {
      className: l.className,
      style: l.style,
      children: "Show all models\u2026"
    })
  }), t[4] = i, t[5] = h) : h = t[5];
  let p;
  return t[6] !== a || t[7] !== u || t[8] !== h || t[9] !== s || t[10] !== o ? (p = n$t(vl.Section, {
    noDivider: a,
    title: s,
    titleTrailing: o,
    children: [u, h]
  }), t[6] = a, t[7] = u, t[8] = h, t[9] = s, t[10] = o, t[11] = p) : p = t[11], p;
}
function Mbv(e) {
  const t = PSt(37),
    {
      title: n,
      expanded: i,
      onToggleExpanded: r,
      models: s,
      pinnedModels: o,
      renderModel: a,
      onShowAllModels: c,
      onAddModels: l,
      usageLabel: u
    } = e,
    h = o === void 0 ? Xgu : o;
  let p;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-19aaqeu"
  }, t[0] = p) : p = t[0];
  const g = p,
    f = i ? "chevron-up" : "chevron-down";
  let v;
  t[1] !== f ? (v = kN(ki, {
    name: f,
    color: "tertiary"
  }), t[1] = f, t[2] = v) : v = t[2];
  const b = v;
  let y;
  t[3] !== h || t[4] !== a ? (y = h.map(a), t[3] = h, t[4] = a, t[5] = y) : y = t[5];
  let w;
  t[6] !== b || t[7] !== u ? (w = u === void 0 ? b : kN("span", {
    ...Pn(zV.root, f9s.usageLabel),
    children: u
  }), t[6] = b, t[7] = u, t[8] = w) : w = t[8];
  let E;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (E = Pn(zV.root, f9s.drawerLabel), t[9] = E) : E = t[9];
  let x;
  t[10] !== b || t[11] !== n || t[12] !== u ? (x = u === void 0 ? n : n$t("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-euugli",
    children: [n, b]
  }), t[10] = b, t[11] = n, t[12] = u, t[13] = x) : x = t[13];
  let A;
  t[14] !== x ? (A = kN("span", {
    ...E,
    children: x
  }), t[14] = x, t[15] = A) : A = t[15];
  let M;
  t[16] !== r || t[17] !== w || t[18] !== A || t[19] !== n ? (M = kN(vl.Item, {
    label: n,
    onSelect: r,
    closeOnSelect: !1,
    trailing: w,
    "data-testid": "model-picker-other-models-toggle",
    children: A
  }), t[16] = r, t[17] = w, t[18] = A, t[19] = n, t[20] = M) : M = t[20];
  let D;
  t[21] !== i || t[22] !== s || t[23] !== a ? (D = i && s.map(a), t[21] = i, t[22] = s, t[23] = a, t[24] = D) : D = t[24];
  let L;
  t[25] !== i || t[26] !== c ? (L = i && c !== void 0 && kN(vl.Item, {
    onSelect: c,
    closeOnSelect: !1,
    children: kN("span", {
      className: g.className,
      style: g.style,
      children: "Show all models\u2026"
    })
  }), t[25] = i, t[26] = c, t[27] = L) : L = t[27];
  let O;
  t[28] !== i || t[29] !== l ? (O = i && l !== void 0 && kN(vl.Item, {
    onSelect: l,
    children: kN("span", {
      className: g.className,
      style: g.style,
      children: "Add Models"
    })
  }), t[28] = i, t[29] = l, t[30] = O) : O = t[30];
  let F;
  return t[31] !== M || t[32] !== D || t[33] !== L || t[34] !== O || t[35] !== y ? (F = n$t(vl.Section, {
    children: [y, M, D, L, O]
  }), t[31] = M, t[32] = D, t[33] = L, t[34] = O, t[35] = y, t[36] = F) : F = t[36], F;
}
function p9s(e) {
  const t = PSt(45),
    {
      model: n,
      selection: i,
      isAtSelectionLimit: r,
      searchQuery: s
    } = e,
    {
      state: o,
      getParametersForModel: a,
      selectModel: c,
      toggleModelSelection: l,
      areNamedModelsDisabled: u,
      additionalVisibleModelIds: h,
      onInteraction: p,
      markDismissibleModelBadgesSelected: g
    } = uy(),
    f = !!i;
  let v;
  t[0] !== a || t[1] !== n.name || t[2] !== i ? (v = i ? i.parameters : a(n.name), t[0] = a, t[1] = n.name, t[2] = i, t[3] = v) : v = t[3];
  const b = v;
  let y;
  t[4] !== n || t[5] !== b || t[6] !== o.maxMode ? (y = k1e(n, b, o.maxMode), t[4] = n, t[5] = b, t[6] = o.maxMode, t[7] = y) : y = t[7];
  const w = y;
  let E;
  t[8] !== n || t[9] !== w || t[10] !== o.maxMode ? (E = Yxn(n, w, o.maxMode) ?? zru(n, o.maxMode), t[8] = n, t[9] = w, t[10] = o.maxMode, t[11] = E) : E = t[11];
  const x = E,
    A = o.multiModelMode && !f && r;
  let M;
  t[12] !== s ? (M = s.trim(), t[12] = s, t[13] = M) : M = t[13];
  const D = M.length > 0;
  let L;
  t[14] !== h || t[15] !== u || t[16] !== n || t[17] !== D ? (L = qgu(n, h, u, D), t[14] = h, t[15] = u, t[16] = n, t[17] = D, t[18] = L) : L = t[18];
  const O = L;
  let F;
  t[19] !== A || t[20] !== O || t[21] !== f || t[22] !== n.name || t[23] !== b || t[24] !== c || t[25] !== o.multiModelMode || t[26] !== o.selections.length || t[27] !== l ? (F = q => O || A ? "blocked" : o.multiModelMode ? f ? !q || o.selections.length <= 1 ? "selected" : (l(n.name, b), "deselected") : (l(n.name, b), "selected") : (f || c(n.name, b), "selected"), t[19] = A, t[20] = O, t[21] = f, t[22] = n.name, t[23] = b, t[24] = c, t[25] = o.multiModelMode, t[26] = o.selections.length, t[27] = l, t[28] = F) : F = t[28];
  const H = F;
  let B;
  t[29] !== H || t[30] !== f || t[31] !== g || t[32] !== n.name || t[33] !== w || t[34] !== p || t[35] !== o.multiModelMode || t[36] !== o.selections[0] ? (B = () => {
    if (H(!0) !== "selected") return;
    f && g(n.name);
    const q = o.multiModelMode ? void 0 : o.selections[0];
    p?.({
      kind: "modelSelected",
      modelId: n.name,
      previousModelId: q?.modelId,
      parameters: w
    });
  }, t[29] = H, t[30] = f, t[31] = g, t[32] = n.name, t[33] = w, t[34] = p, t[35] = o.multiModelMode, t[36] = o.selections[0], t[37] = B) : B = t[37];
  const G = B;
  let j;
  return t[38] !== A || t[39] !== H || t[40] !== G || t[41] !== O || t[42] !== w || t[43] !== x ? (j = {
    modelParams: w,
    variant: x,
    isModelDisabled: O,
    disabledBySelectionLimit: A,
    ensureModelSelected: H,
    handleModelSelect: G
  }, t[38] = A, t[39] = H, t[40] = G, t[41] = O, t[42] = w, t[43] = x, t[44] = j) : j = t[44], j;
}
function m9s(e, t) {
  const n = e.reduce((i, r) => i + (r.count ?? 1), 0);
  return t !== void 0 && n >= t;
}
function zgu(e, t) {
  const {
      state: n,
      areNamedModelsDisabled: i,
      additionalVisibleModelIds: r,
      maxSelectedModelCount: s,
      models: o,
      disableModelParameterEditing: a
    } = uy(),
    {
      isOpen: c
    } = yUe(),
    l = i$t(new Map()),
    u = i$t(new Map()),
    [h, p] = xbv(null),
    g = i$t("closed"),
    f = i$t(n.selections[0]?.modelId);
  f.current = n.selections[0]?.modelId;
  const v = i$t(() => {});
  v.current = () => {
    if (g.current !== "pending") return;
    const A = f.current;
    if (A === void 0) return;
    const M = l.current.get(A);
    M !== void 0 && (Tbv(M), g.current = "scrolled");
  }, Abv(() => {
    if (!c) {
      g.current = "closed";
      return;
    }
    g.current === "closed" && (g.current = "pending", v.current());
  }, [c]);
  const b = LSt(() => {
      const A = new Map();
      for (const M of n.selections) A.set(M.modelId, M);
      return A;
    }, [n.selections]),
    y = m9s(n.selections, s),
    w = h9i((A, M) => {
      const D = n.multiModelMode && !M && y;
      return t === "hover-options" && !a && A.parameterDefinitions.length > 0 && !qgu(A, r, i, e.trim().length > 0) && !D;
    }, [r, i, a, y, t, e, n.multiModelMode]);
  h9s(() => {
    if (h === null) return;
    const A = o.find(M => M.name === h);
    (A === void 0 || !w(A, b.has(h))) && p(null);
  }, [w, o, h, b]);
  const E = h9i(A => {
      let M = u.current.get(A);
      return M || (M = {
        get current() {
          return l.current.get(A) ?? null;
        }
      }, u.current.set(A, M)), M;
    }, []),
    x = h9i((A, M) => {
      M ? (l.current.set(A, M), f.current === A && v.current()) : l.current.delete(A);
    }, []);
  return h9i(A => {
    const M = b.get(A.name);
    return kN(Zgu, {
      model: A,
      selection: M,
      rowMode: t,
      isAtSelectionLimit: y,
      canOpenHoverOptions: w,
      itemRef: x,
      getAnchorRef: E,
      searchQuery: e,
      optionsOpen: h === A.name,
      setOpenOptionsModelName: p
    }, A.name);
  }, [E, w, y, t, h, e, b, x]);
}
function Kgu(e, t) {
  const {
      state: n,
      models: i,
      showAllModels: r,
      defaultVisibleModelIds: s,
      promotedSectionLayout: o,
      promotedLayoutPlan: a,
      additionalVisibleModelIds: c
    } = uy(),
    l = LSt(() => new Set(n.selections.map(E => E.modelId)), [n.selections]),
    {
      visibleModels: u,
      hasHiddenModels: h
    } = LSt(() => {
      if (e) {
        const M = i.filter(D => (!t || D.name !== "default") && (D.visibleInRoutedModelView === !0 || r$t(D) !== void 0)).filter(D => lmu(D, e));
        return M.sort((D, L) => umu(D, e) - umu(L, e)), {
          visibleModels: M,
          hasHiddenModels: !1
        };
      }
      const E = i.filter(A => r$t(A) !== void 0);
      if (s !== void 0) {
        if (r) return {
          visibleModels: E.filter(O => O.defaultOn !== !1 || l.has(O.name)),
          hasHiddenModels: !1
        };
        const A = new Set(s),
          M = E.filter(L => A.has(L.name) || l.has(L.name)),
          D = E.some(L => L.defaultOn !== !1 && !A.has(L.name) && !l.has(L.name));
        return {
          visibleModels: M,
          hasHiddenModels: D
        };
      }
      return {
        visibleModels: E.filter(A => A.defaultOn !== !1),
        hasHiddenModels: !1
      };
    }, [i, t, e, s, r, l]),
    p = LSt(() => {
      if (u.length === 0) return [];
      const E = u.filter(M => r$t(M) !== void 0);
      return E.length === 0 || E.length !== u.length ? [u] : [...new Set(E.map(M => M.namedModelSectionIndex))].sort((M, D) => M - D).map(M => E.filter(D => D.namedModelSectionIndex === M)).filter(M => M.length > 0);
    }, [u]),
    g = LSt(() => {
      if (e) return [];
      const E = new Set(u.map(D => D.name)),
        x = new Map(i.map(D => [D.name, D])),
        A = [...c, ...n.selections.map(D => D.modelId)],
        M = new Set();
      return A.flatMap(D => {
        if (M.has(D)) return [];
        if (M.add(D), E.has(D)) return [];
        const L = x.get(D);
        return t && D === "default" ? [] : L ? [L] : [];
      });
    }, [c, t, i, e, n.selections, u]),
    f = u.length > 0 || h || g.length > 0,
    v = LSt(() => {
      if (o === void 0 || e) return;
      const E = new Set(o.promotedModelIds),
        x = o.priorityOtherModelIds === void 0 ? void 0 : new Set(o.priorityOtherModelIds),
        A = new Set(c),
        M = [],
        D = [],
        L = G => {
          E.has(G.name) ? M.push(G) : D.push(G);
        };
      for (const G of u) L(G);
      for (const G of g) r$t(G) === void 0 && !A.has(G.name) || L(G);
      if (M.length === 0) return;
      const O = Rbv(M),
        F = [],
        H = [];
      for (const G of D) {
        const j = r$t(G);
        j !== void 0 && j < O ? F.push(G) : H.push(G);
      }
      const B = x === void 0 ? H : [...H.filter(G => x.has(G.name)), ...H.filter(G => !x.has(G.name))];
      return o.mergeLeadingIntoPromotedSection === !0 ? {
        leading: [],
        promoted: [...F, ...M],
        others: B
      } : {
        leading: F,
        promoted: M,
        others: B
      };
    }, [o, e, u, g, c]),
    b = LSt(() => new Set(a?.pinnedAboveDrawer ?? []), [a]),
    y = v?.others.filter(E => b.has(E.name)) ?? [],
    w = v?.others.filter(E => !b.has(E.name)) ?? [];
  return {
    hasHiddenModels: h,
    visibleModelSections: p,
    additionalVisibleModels: g,
    showModelsSection: f,
    promotedGrouping: v,
    pinnedOtherModels: y,
    drawerModels: w
  };
}
function g9s(e) {
  const t = PSt(19),
    {
      showAllModels: n,
      setShowAllModels: i,
      defaultVisibleModelIds: r,
      promotedSectionLayout: s,
      promotedLayoutPlan: o,
      otherModelsExpandedOverride: a,
      setOtherModelsExpandedOverride: c,
      onInteraction: l,
      displayConfiguration: u
    } = uy(),
    h = a ?? o?.startExpanded ?? !1,
    p = s?.selectedOtherModelsBehavior === "flat";
  let g;
  t[0] !== l || t[1] !== i ? (g = () => {
    i(!0), l?.({
      kind: "showAllModelsRequested"
    });
  }, t[0] = l, t[1] = i, t[2] = g) : g = t[2];
  const f = g;
  let v;
  t[3] !== r || t[4] !== u || t[5] !== e || t[6] !== l || t[7] !== n ? (v = e !== void 0 && !Ypu(u) && !(r !== void 0 && !n) ? () => {
    e(), l?.({
      kind: "addModelsRequested"
    });
  } : void 0, t[3] = r, t[4] = u, t[5] = e, t[6] = l, t[7] = n, t[8] = v) : v = t[8];
  const b = v;
  let y;
  t[9] !== l || t[10] !== h || t[11] !== c ? (y = () => {
    const x = !h;
    c(x), l?.({
      kind: "otherModelsExpandedChanged",
      expanded: x
    });
  }, t[9] = l, t[10] = h, t[11] = c, t[12] = y) : y = t[12];
  const w = y;
  let E;
  return t[13] !== b || t[14] !== f || t[15] !== p || t[16] !== h || t[17] !== w ? (E = {
    otherModelsExpanded: h,
    toggleOtherModelsExpanded: w,
    isFlatOtherModels: p,
    handleShowAllModels: f,
    handleAddModels: b
  }, t[13] = b, t[14] = f, t[15] = p, t[16] = h, t[17] = w, t[18] = E) : E = t[18], E;
}
function Ygu(e) {
  const t = PSt(59),
    {
      rowMode: n,
      onAddModels: i,
      hideSyntheticAutoRow: r
    } = e,
    s = r === void 0 ? !1 : r,
    {
      promotedSectionLayout: o,
      onInteraction: a,
      showNewModelsDot: c,
      markNewModelBadgesSeen: l
    } = uy(),
    {
      searchValue: u,
      setActiveIndex: h,
      listRef: p
    } = yUe();
  let g, f;
  t[0] !== l || t[1] !== c ? (g = () => {
    c && l();
  }, f = [c, l], t[0] = l, t[1] = c, t[2] = g, t[3] = f) : (g = t[2], f = t[3]), h9s(g, f);
  let v;
  t[4] !== u ? (v = u.toLowerCase().trim(), t[4] = u, t[5] = v) : v = t[5];
  const b = v,
    y = zgu(b, n),
    {
      visibleModelSections: w,
      additionalVisibleModels: E,
      hasHiddenModels: x,
      showModelsSection: A,
      promotedGrouping: M,
      pinnedOtherModels: D,
      drawerModels: L
    } = Kgu(b, s),
    O = i$t("");
  let F, H;
  t[6] !== p || t[7] !== a || t[8] !== u || t[9] !== h ? (F = () => {
    const Q = O.current,
      te = u.trim();
    if (Q === te || (O.current = te, !te)) return;
    Q || a?.({
      kind: "searchStarted"
    });
    const ee = requestAnimationFrame(() => {
      const ne = p.current.findIndex(Dbv);
      ne >= 0 && h(ne);
    });
    return () => cancelAnimationFrame(ee);
  }, H = [u, h, p, a], t[6] = p, t[7] = a, t[8] = u, t[9] = h, t[10] = F, t[11] = H) : (F = t[10], H = t[11]), h9s(F, H);
  const {
    otherModelsExpanded: B,
    toggleOtherModelsExpanded: G,
    isFlatOtherModels: j,
    handleShowAllModels: q,
    handleAddModels: z
  } = g9s(i);
  if (A && M !== void 0) {
    let Q;
    t[12] !== M.leading || t[13] !== y ? (Q = M.leading.length > 0 && kN(NSt, {
      models: M.leading,
      renderModel: y
    }, "leading-models"), t[12] = M.leading, t[13] = y, t[14] = Q) : Q = t[14];
    const te = o?.promotedSectionTitle;
    let ee;
    t[15] !== o ? (ee = o?.promotedSectionUsageLabel === void 0 ? void 0 : kN("span", {
      className: "ui-4b2ntj ui-2lah0s",
      children: o.promotedSectionUsageLabel
    }), t[15] = o, t[16] = ee) : ee = t[16];
    let ne;
    t[17] !== M.promoted || t[18] !== y || t[19] !== te || t[20] !== ee ? (ne = kN(NSt, {
      models: M.promoted,
      title: te,
      titleTrailing: ee,
      renderModel: y
    }, "promoted-models"), t[17] = M.promoted, t[18] = y, t[19] = te, t[20] = ee, t[21] = ne) : ne = t[21];
    let oe;
    t[22] !== D || t[23] !== o?.groupPinnedModelsWithDrawer || t[24] !== y ? (oe = D.length > 0 && o?.groupPinnedModelsWithDrawer !== !0 && kN(NSt, {
      models: D,
      renderModel: y
    }, "pinned-other-models"), t[22] = D, t[23] = o?.groupPinnedModelsWithDrawer, t[24] = y, t[25] = oe) : oe = t[25];
    let ce;
    t[26] !== L || t[27] !== z || t[28] !== q || t[29] !== x || t[30] !== j || t[31] !== i || t[32] !== B || t[33] !== D || t[34] !== M.others || t[35] !== o || t[36] !== y || t[37] !== G ? (ce = j && M.others.length > 0 ? n$t(d9s, {
      children: [kN(NSt, {
        models: M.others,
        title: o?.otherModelsSectionTitle ?? "",
        titleTrailing: o?.otherModelsSectionUsageLabel === void 0 ? void 0 : kN("span", {
          className: "ui-4b2ntj ui-2lah0s",
          children: o.otherModelsSectionUsageLabel
        }),
        renderModel: y,
        onShowAllModels: x ? q : void 0
      }, "other-models-flat"), z !== void 0 && kN(d9i, {
        onAddModels: z
      })]
    }) : M.others.length > 0 ? kN(Mbv, {
      title: o?.otherModelsSectionTitle ?? "",
      usageLabel: o?.otherModelsSectionUsageLabel,
      expanded: B,
      onToggleExpanded: G,
      models: L,
      pinnedModels: o?.groupPinnedModelsWithDrawer === !0 ? D : void 0,
      renderModel: y,
      onShowAllModels: x ? q : void 0,
      onAddModels: z
    }) : i !== void 0 && kN(d9i, {
      onAddModels: i
    }), t[26] = L, t[27] = z, t[28] = q, t[29] = x, t[30] = j, t[31] = i, t[32] = B, t[33] = D, t[34] = M.others, t[35] = o, t[36] = y, t[37] = G, t[38] = ce) : ce = t[38];
    let le;
    return t[39] !== ne || t[40] !== oe || t[41] !== ce || t[42] !== Q ? (le = n$t(d9s, {
      children: [Q, ne, oe, ce]
    }), t[39] = ne, t[40] = oe, t[41] = ce, t[42] = Q, t[43] = le) : le = t[43], le;
  }
  let Y;
  t[44] !== q || t[45] !== x || t[46] !== y || t[47] !== A || t[48] !== w ? (Y = A && w.map((Q, te) => kN(NSt, {
    models: Q,
    onShowAllModels: te === w.length - 1 && x ? q : void 0,
    renderModel: y
  }, Q[0]?.name ?? `section-${te}`)), t[44] = q, t[45] = x, t[46] = y, t[47] = A, t[48] = w, t[49] = Y) : Y = t[49];
  let Z;
  t[50] !== E || t[51] !== y ? (Z = E.length > 0 && kN(NSt, {
    models: E,
    renderModel: y
  }, "additional-visible-models"), t[50] = E, t[51] = y, t[52] = Z) : Z = t[52];
  let X;
  t[53] !== i ? (X = i !== void 0 && kN(d9i, {
    onAddModels: i
  }), t[53] = i, t[54] = X) : X = t[54];
  let K;
  return t[55] !== Y || t[56] !== Z || t[57] !== X ? (K = n$t(d9s, {
    children: [Y, Z, X]
  }), t[55] = Y, t[56] = Z, t[57] = X, t[58] = K) : K = t[58], K;
}
function Dbv(e) {
  return e !== null;
}
function Pbv(e) {
  const t = PSt(6),
    {
      title: n,
      rowMode: i
    } = e,
    {
      models: r
    } = uy(),
    s = zgu("", i);
  let o;
  t[0] !== r ? (o = r.filter(Lbv), t[0] = r, t[1] = o) : o = t[1];
  const a = o;
  if (a.length === 0) return null;
  let c;
  return t[2] !== s || t[3] !== n || t[4] !== a ? (c = kN(NSt, {
    models: a,
    renderModel: s,
    title: n,
    noDivider: !0
  }), t[2] = s, t[3] = n, t[4] = a, t[5] = c) : c = t[5], c;
}
function Lbv(e) {
  return e.visibleInRoutedModelView === !0 && e.defaultOn !== !1;
}
var f9s,
  Xgu,
  Zgu,
  p9i = W({
    "ModelList.js"() {
      "use strict";

      I(), Ac(), cG(), gbv(), d8(), LPe(), G7t(), w1e(), Ggu(), jgu(), Ebv(), IG(), ip(), AJe(), f9s = {
        usageLabel: {
          kMwMTN: "ui-4b2ntj",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        drawerLabel: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        }
      }, Xgu = [], Zgu = Ibv(function (t) {
        const n = PSt(44),
          {
            model: i,
            selection: r,
            rowMode: s,
            isAtSelectionLimit: o,
            canOpenHoverOptions: a,
            itemRef: c,
            getAnchorRef: l,
            searchQuery: u,
            optionsOpen: h,
            setOpenOptionsModelName: p
          } = t,
          {
            state: g,
            savedModelParameters: f,
            namedModelSelectionDisabledTooltipMarkdown: v,
            onInteraction: b
          } = uy(),
          y = !!r;
        let w;
        n[0] !== o || n[1] !== i || n[2] !== u || n[3] !== r ? (w = {
          model: i,
          selection: r,
          isAtSelectionLimit: o,
          searchQuery: u
        }, n[0] = o, n[1] = i, n[2] = u, n[3] = r, n[4] = w) : w = n[4];
        const {
          modelParams: E,
          variant: x,
          isModelDisabled: A,
          disabledBySelectionLimit: M,
          ensureModelSelected: D,
          handleModelSelect: L
        } = p9s(w);
        let O;
        n[5] !== l || n[6] !== i.name ? (O = l(i.name), n[5] = l, n[6] = i.name, n[7] = O) : O = n[7];
        const F = O;
        let H;
        n[8] !== c || n[9] !== i.name ? (H = ee => {
          c(i.name, ee);
        }, n[8] = c, n[9] = i.name, n[10] = H) : H = n[10];
        const B = H;
        let G;
        n[11] !== D || n[12] !== i.name || n[13] !== b ? (G = () => D(!1) === "blocked" ? !1 : (b?.({
          kind: "modelOptionsOpened",
          modelId: i.name
        }), !0), n[11] = D, n[12] = i.name, n[13] = b, n[14] = G) : G = n[14];
        const j = G;
        let q;
        n[15] !== i.name || n[16] !== p ? (q = ee => {
          p(ne => ee ? i.name : ne === i.name ? null : ne);
        }, n[15] = i.name, n[16] = p, n[17] = q) : q = n[17];
        const z = q,
          Y = (f?.[i.name]?.length ?? 0) > 0 || (r?.parameters.length ?? 0) > 0;
        let Z;
        n[18] !== a || n[19] !== A || n[20] !== y || n[21] !== i ? (Z = !A && a(i, y), n[18] = a, n[19] = A, n[20] = y, n[21] = i, n[22] = Z) : Z = n[22];
        const X = Z,
          K = v,
          Q = v !== void 0;
        let te;
        return n[23] !== F || n[24] !== M || n[25] !== K || n[26] !== j || n[27] !== L || n[28] !== z || n[29] !== Y || n[30] !== X || n[31] !== A || n[32] !== y || n[33] !== Q || n[34] !== i || n[35] !== E || n[36] !== h || n[37] !== s || n[38] !== u || n[39] !== r?.count || n[40] !== B || n[41] !== g.multiModelMode || n[42] !== x ? (te = s === "hover-options" ? kN($gu, {
          model: i,
          variant: x,
          isSelected: y,
          multiModelMode: g.multiModelMode,
          count: r?.count ?? 1,
          parameters: E,
          itemRef: B,
          anchorRef: F,
          isDisabled: A,
          disabled: (Q ? !1 : A) || M,
          onSelect: L,
          onOpenOptions: j,
          optionsOpen: h,
          onOptionsOpenChange: z,
          hoverOptionsEnabled: X,
          hasSavedParameters: Y,
          searchQuery: u,
          tooltipMarkdown: K
        }) : kN(Sbv, {
          model: i,
          variant: x,
          isSelected: y,
          multiModelMode: g.multiModelMode,
          count: r?.count ?? 1,
          parameters: E,
          itemRef: B,
          anchorRef: F,
          isDisabled: A,
          disabled: (Q ? !1 : A) || M,
          onSelect: L,
          onEdit: j,
          hasSavedParameters: Y,
          searchQuery: u,
          tooltipOverride: K,
          hideOptionsEdit: s === "no-options"
        }), n[23] = F, n[24] = M, n[25] = K, n[26] = j, n[27] = L, n[28] = z, n[29] = Y, n[30] = X, n[31] = A, n[32] = y, n[33] = Q, n[34] = i, n[35] = E, n[36] = h, n[37] = s, n[38] = u, n[39] = r?.count, n[40] = B, n[41] = g.multiModelMode, n[42] = x, n[43] = te) : te = n[43], te;
      });
    }
  });
import { jsx as OSt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as s$t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Nbv, useRef as Obv, useEffect as Fbv } from "./react-runtime/react/esm-index-production.js";
function v9s() {
  const e = s$t(55),
    {
      state: t,
      setAutoMode: n,
      enterNamedModelsView: i,
      enterRoutedModelView: r,
      areNamedModelsDisabled: s,
      displayConfiguration: o,
      onInteraction: a
    } = uy();
  let c;
  e[0] !== o ? (c = l5s(o), e[0] = o, e[1] = c) : c = e[1];
  const l = c,
    [u, h] = Nbv(null),
    p = Obv(null);
  let g, f;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = () => () => {
    p.current != null && clearTimeout(p.current);
  }, f = [], e[2] = g, e[3] = f) : (g = e[2], f = e[3]), Fbv(g, f);
  let v, b, y, w, E, x, A, M, D;
  if (e[4] !== s || e[5] !== o || e[6] !== i || e[7] !== r || e[8] !== a || e[9] !== n || e[10] !== l || e[11] !== t.selections || e[12] !== t.viewWhileOpened || e[13] !== u) {
    const F = zpu(o);
    let H;
    e[23] !== t.selections ? (H = xSt(t.selections), e[23] = t.selections, e[24] = H) : H = e[24], y = H;
    let B;
    e[25] !== s || e[26] !== r || e[27] !== y || e[28] !== a || e[29] !== n ? (B = () => {
      s || (y || (n(!0), a?.({
        kind: "toggleChanged",
        toggle: "auto",
        enabled: !0
      })), r());
    }, e[25] = s, e[26] = r, e[27] = y, e[28] = a, e[29] = n, e[30] = B) : B = e[30], w = B, b = u ?? y, l ? E = b : E = y && t.viewWhileOpened === "routed-model";
    let G;
    e[31] !== o ? (G = qpu(o), e[31] = o, e[32] = G) : G = e[32], D = G;
    let j;
    e[33] !== s || e[34] !== i || e[35] !== r || e[36] !== b || e[37] !== y || e[38] !== a || e[39] !== n || e[40] !== l ? (j = () => {
      if (s) return;
      if (!l) {
        p.current != null && clearTimeout(p.current), h(!b), a?.({
          kind: "toggleChanged",
          toggle: "auto",
          enabled: !b
        }), p.current = setTimeout(() => {
          i();
        }, nfu);
        return;
      }
      const q = !y;
      n(q), a?.({
        kind: "toggleChanged",
        toggle: "auto",
        enabled: q
      }), q ? r() : i();
    }, e[33] = s, e[34] = i, e[35] = r, e[36] = b, e[37] = y, e[38] = a, e[39] = n, e[40] = l, e[41] = j) : j = e[41], v = j, e[42] !== o ? (x = j5i(o), e[42] = o, e[43] = x) : x = e[43], A = F, M = VX(F), e[4] = s, e[5] = o, e[6] = i, e[7] = r, e[8] = a, e[9] = n, e[10] = l, e[11] = t.selections, e[12] = t.viewWhileOpened, e[13] = u, e[14] = v, e[15] = b, e[16] = y, e[17] = w, e[18] = E, e[19] = x, e[20] = A, e[21] = M, e[22] = D;
  } else v = e[14], b = e[15], y = e[16], w = e[17], E = e[18], x = e[19], A = e[20], M = e[21], D = e[22];
  const L = E ? D : void 0;
  let O;
  return e[44] !== s || e[45] !== v || e[46] !== b || e[47] !== y || e[48] !== w || e[49] !== l || e[50] !== x || e[51] !== A || e[52] !== M || e[53] !== L ? (O = {
    visible: x,
    titleMarkdown: A,
    label: M,
    setToLastNamedModel: l,
    isDefaultAuto: y,
    checked: b,
    subtitle: L,
    disabled: s,
    toggle: v,
    select: w
  }, e[44] = s, e[45] = v, e[46] = b, e[47] = y, e[48] = w, e[49] = l, e[50] = x, e[51] = A, e[52] = M, e[53] = L, e[54] = O) : O = e[54], O;
}
function _9s(e) {
  const t = s$t(19),
    {
      selectLikeNamedModel: n
    } = e === void 0 ? {} : e,
    i = v9s();
  if (!i.visible) return null;
  let r;
  t[0] !== i.titleMarkdown ? (r = i.titleMarkdown != null && OSt(R2, {
    children: i.titleMarkdown
  }), t[0] = i.titleMarkdown, t[1] = r) : r = t[1];
  const s = r;
  if (n === !0 && i.setToLastNamedModel === !0) {
    let c;
    t[2] !== i.isDefaultAuto ? (c = i.isDefaultAuto ? OSt(ki, {
      name: "check",
      size: "sm"
    }) : void 0, t[2] = i.isDefaultAuto, t[3] = c) : c = t[3];
    let l;
    return t[4] !== i.disabled || t[5] !== i.label || t[6] !== i.select || t[7] !== c || t[8] !== s ? (l = OSt(vl.Item, {
      onSelect: i.select,
      closeOnSelect: !0,
      disabled: i.disabled,
      label: i.label,
      "data-testid": "auto-mode-select",
      trailing: c,
      children: s
    }), t[4] = i.disabled, t[5] = i.label, t[6] = i.select, t[7] = c, t[8] = s, t[9] = l) : l = t[9], l;
  }
  let o;
  t[10] !== i.subtitle || t[11] !== s ? (o = OSt(vl.TextItem, {
    title: s,
    subtitle: i.subtitle,
    wrapSubtitle: !0
  }), t[10] = i.subtitle, t[11] = s, t[12] = o) : o = t[12];
  let a;
  return t[13] !== i.checked || t[14] !== i.disabled || t[15] !== i.label || t[16] !== i.toggle || t[17] !== o ? (a = OSt(vl.SwitchItem, {
    checked: i.checked,
    onChange: i.toggle,
    disabled: i.disabled,
    label: i.label,
    "data-testid": "auto-mode-toggle",
    children: o
  }), t[13] = i.checked, t[14] = i.disabled, t[15] = i.label, t[16] = i.toggle, t[17] = o, t[18] = a) : a = t[18], a;
}