function Qgu() {
  const e = s$t(10),
    {
      state: t,
      setMaxMode: n,
      areNamedModelsDisabled: i,
      maxModeToggleDisabled: r,
      maxModeToggleDisabledTooltip: s,
      onInteraction: o
    } = uy(),
    a = s,
    c = i || r || a != null;
  let l;
  e[0] !== c || e[1] !== o || e[2] !== n || e[3] !== t.maxMode ? (l = () => {
    if (c) return;
    const p = !t.maxMode;
    n(p), o?.({
      kind: "toggleChanged",
      toggle: "max",
      enabled: p
    });
  }, e[0] = c, e[1] = o, e[2] = n, e[3] = t.maxMode, e[4] = l) : l = e[4];
  const u = l;
  let h;
  return e[5] !== a || e[6] !== u || e[7] !== c || e[8] !== t.maxMode ? (h = {
    checked: t.maxMode,
    disabled: c,
    tooltip: a,
    toggle: u
  }, e[5] = a, e[6] = u, e[7] = c, e[8] = t.maxMode, e[9] = h) : h = e[9], h;
}
function Jgu() {
  const e = s$t(5),
    t = Qgu();
  let n;
  return e[0] !== t.checked || e[1] !== t.disabled || e[2] !== t.toggle || e[3] !== t.tooltip ? (n = OSt(vl.SwitchItem, {
    checked: t.checked,
    onChange: t.toggle,
    disabled: t.disabled,
    label: "MAX Mode",
    tooltip: t.tooltip,
    "data-testid": "max-mode-toggle",
    children: "MAX Mode"
  }), e[0] = t.checked, e[1] = t.disabled, e[2] = t.toggle, e[3] = t.tooltip, e[4] = n) : n = e[4], n;
}
function efu() {
  const e = s$t(10),
    {
      state: t,
      setMultiModelMode: n,
      onInteraction: i,
      multiModelToggleDisabled: r,
      multiModelToggleDisabledTooltip: s,
      areNamedModelsDisabled: o
    } = uy(),
    a = r || o,
    c = t.multiModelMode && !a;
  let l;
  e[0] !== a || e[1] !== i || e[2] !== n || e[3] !== t.multiModelMode ? (l = () => {
    if (a) return;
    const h = !t.multiModelMode;
    n(h), i?.({
      kind: "toggleChanged",
      toggle: "multiModel",
      enabled: h
    });
  }, e[0] = a, e[1] = i, e[2] = n, e[3] = t.multiModelMode, e[4] = l) : l = e[4];
  let u;
  return e[5] !== a || e[6] !== s || e[7] !== c || e[8] !== l ? (u = {
    checked: c,
    disabled: a,
    tooltip: s,
    toggle: l
  }, e[5] = a, e[6] = s, e[7] = c, e[8] = l, e[9] = u) : u = e[9], u;
}
function tfu() {
  const e = s$t(7),
    t = efu();
  let n;
  e[0] !== t.tooltip ? (n = t.tooltip ? () => t.tooltip : void 0, e[0] = t.tooltip, e[1] = n) : n = e[1];
  let i;
  return e[2] !== t.checked || e[3] !== t.disabled || e[4] !== t.toggle || e[5] !== n ? (i = OSt(vl.SwitchItem, {
    checked: t.checked,
    disabled: t.disabled,
    onChange: t.toggle,
    label: "Use Multiple Models",
    "data-testid": "multi-model-toggle",
    tooltip: n,
    children: "Use Multiple Models"
  }), e[2] = t.checked, e[3] = t.disabled, e[4] = t.toggle, e[5] = n, e[6] = i) : i = e[6], i;
}
var nfu,
  ifu = W({
    "ModelToggles.js"() {
      "use strict";

      I(), d8(), LPe(), G7t(), UX(), ip(), IG(), nfu = 150;
    }
  });
import { jsx as oL, jsxs as b9s, Fragment as y9s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as m9i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as Bbv } from "./react-runtime/react/esm-index-production.js";
function S9s({
  controls: e
}) {
  return e.map(t => oL(Bbv, {
    children: t.element
  }, t.id));
}
function k9s({
  displayConfiguration: e,
  searching: t,
  effortFirstSubmenu: n,
  hideAutoToggle: i,
  hideMaxToggle: r,
  hideMultiModelToggle: s
}) {
  return {
    showAutoToggle: !i && afv(e) && (!t || !Xpu(e) && j5i(e)),
    showMaxToggle: !r,
    showMultiModelToggle: !s,
    useLegacyAutoRow: n && l5s(e) === !0
  };
}
function rfu({
  viewWhileOpened: e,
  models: t,
  displayConfiguration: n,
  effortFirstSubmenu: i,
  hideAutoToggle: r
}) {
  const s = Xpu(n),
    o = e === "routed-model",
    a = o && !s && t.some(h => h.visibleInRoutedModelView === !0),
    c = o && !s && r !== !0 && (j5i(n) || Kpu(n));
  return i && !d5s(n, r) || o && (s || !a && !c) ? "named-model" : e;
}
function sfu(e) {
  const t = m9i(2),
    {
      useLegacyAutoRow: n
    } = e;
  if (!n) {
    let r;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = oL(_9s, {}), t[0] = r) : r = t[0], r;
  }
  let i;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = oL(vl.Section, {
    children: oL(_9s, {
      selectLikeNamedModel: !0
    })
  }), t[1] = i) : i = t[1], i;
}
function Ubv(e) {
  const t = m9i(53),
    {
      composedControls: n,
      hideAutoToggle: i,
      effortFirstSubmenu: r,
      hideMaxToggle: s,
      hideSearchBar: o,
      hideMultiModelToggle: a,
      onAddModels: c,
      rowMode: l
    } = e,
    u = n === void 0 ? g9i : n,
    h = r === void 0 ? !1 : r,
    {
      models: p,
      displayConfiguration: g,
      labels: f
    } = uy(),
    {
      searchValue: v
    } = yUe();
  let b;
  t[0] !== v ? (b = VX(v), t[0] = v, t[1] = b) : b = t[1];
  const y = b;
  let w;
  t[2] !== g || t[3] !== h || t[4] !== i || t[5] !== s || t[6] !== a ? (w = k9s({
    displayConfiguration: g,
    searching: !0,
    effortFirstSubmenu: h,
    hideAutoToggle: i,
    hideMaxToggle: s,
    hideMultiModelToggle: a
  }), t[2] = g, t[3] = h, t[4] = i, t[5] = s, t[6] = a, t[7] = w) : w = t[7];
  const {
    showAutoToggle: E,
    showMaxToggle: x,
    showMultiModelToggle: A,
    useLegacyAutoRow: M
  } = w;
  let D = 0;
  E && "auto".includes(y) && D++, x && "max mode".includes(y) && D++, A && "use multiple models".includes(y) && D++;
  const L = D;
  let O;
  if (t[8] !== u || t[9] !== y) {
    let ne;
    t[11] !== y ? (ne = oe => VX(oe.searchText).includes(y), t[11] = y, t[12] = ne) : ne = t[12], O = u.filter(ne), t[8] = u, t[9] = y, t[10] = O;
  } else O = t[10];
  D = L + O.length;
  const F = D;
  let H;
  if (t[13] !== p || t[14] !== y) {
    let ne;
    t[16] !== y ? (ne = oe => lmu(oe, y), t[16] = y, t[17] = ne) : ne = t[17], H = p.filter(ne), t[13] = p, t[14] = y, t[15] = H;
  } else H = t[15];
  D = F + H.length;
  const B = D;
  let G;
  t[18] !== o || t[19] !== f ? (G = !o && oL(vl.SearchInput, {
    placeholder: f.searchPlaceholder
  }), t[18] = o, t[19] = f, t[20] = G) : G = t[20];
  let j;
  if (t[21] !== u || t[22] !== y) {
    let ne;
    t[24] !== y ? (ne = oe => VX(oe.searchText).includes(y), t[24] = y, t[25] = ne) : ne = t[25], j = u.filter(ne), t[21] = u, t[22] = y, t[23] = j;
  } else j = t[23];
  let q;
  t[26] !== j ? (q = oL(S9s, {
    controls: j
  }), t[26] = j, t[27] = q) : q = t[27];
  let z;
  t[28] !== E || t[29] !== M ? (z = E && oL(sfu, {
    useLegacyAutoRow: M
  }), t[28] = E, t[29] = M, t[30] = z) : z = t[30];
  let Y;
  t[31] !== x ? (Y = x && oL(Jgu, {}), t[31] = x, t[32] = Y) : Y = t[32];
  let Z;
  t[33] !== A ? (Z = A && oL(tfu, {}), t[33] = A, t[34] = Z) : Z = t[34];
  let X;
  t[35] !== l || t[36] !== M ? (X = oL(Ygu, {
    rowMode: l,
    hideSyntheticAutoRow: M
  }), t[35] = l, t[36] = M, t[37] = X) : X = t[37];
  let K;
  t[38] === Symbol.for("react.memo_cache_sentinel") ? (K = oL(u9s, {}), t[38] = K) : K = t[38];
  let Q;
  t[39] !== f || t[40] !== B ? (Q = B === 0 && oL(vl.EmptyState, {
    children: f.noModelsFound
  }), t[39] = f, t[40] = B, t[41] = Q) : Q = t[41];
  let te;
  t[42] !== c ? (te = oL(d9i, {
    onAddModels: c
  }), t[42] = c, t[43] = te) : te = t[43];
  let ee;
  return t[44] !== q || t[45] !== z || t[46] !== Y || t[47] !== Z || t[48] !== X || t[49] !== Q || t[50] !== te || t[51] !== G ? (ee = b9s(y9s, {
    children: [G, q, z, Y, Z, X, K, Q, te]
  }), t[44] = q, t[45] = z, t[46] = Y, t[47] = Z, t[48] = X, t[49] = Q, t[50] = te, t[51] = G, t[52] = ee) : ee = t[52], ee;
}
function $bv(e) {
  const t = m9i(37),
    {
      composedControls: n,
      hideAutoToggle: i,
      effortFirstSubmenu: r,
      footer: s,
      hideMaxToggle: o,
      hideSearchBar: a,
      hideMultiModelToggle: c,
      onAddModels: l,
      rowMode: u
    } = e,
    h = n === void 0 ? g9i : n,
    p = r === void 0 ? !1 : r,
    {
      displayConfiguration: g,
      labels: f
    } = uy();
  let v;
  t[0] !== g || t[1] !== p || t[2] !== i || t[3] !== o || t[4] !== c ? (v = k9s({
    displayConfiguration: g,
    searching: !1,
    effortFirstSubmenu: p,
    hideAutoToggle: i,
    hideMaxToggle: o,
    hideMultiModelToggle: c
  }), t[0] = g, t[1] = p, t[2] = i, t[3] = o, t[4] = c, t[5] = v) : v = t[5];
  const {
    showAutoToggle: b,
    showMaxToggle: y,
    showMultiModelToggle: w,
    useLegacyAutoRow: E
  } = v;
  let x;
  t[6] !== g || t[7] !== i ? (x = d5s(g, i), t[6] = g, t[7] = i, t[8] = x) : x = t[8];
  const A = x;
  let M;
  t[9] !== a || t[10] !== f ? (M = !a && oL(vl.SearchInput, {
    placeholder: f.searchPlaceholder
  }), t[9] = a, t[10] = f, t[11] = M) : M = t[11];
  let D;
  t[12] !== h ? (D = oL(S9s, {
    controls: h
  }), t[12] = h, t[13] = D) : D = t[13];
  let L;
  t[14] !== b || t[15] !== E ? (L = b && oL(sfu, {
    useLegacyAutoRow: E
  }), t[14] = b, t[15] = E, t[16] = L) : L = t[16];
  let O;
  t[17] !== y ? (O = y && oL(Jgu, {}), t[17] = y, t[18] = O) : O = t[18];
  let F;
  t[19] !== w ? (F = w && oL(tfu, {}), t[19] = w, t[20] = F) : F = t[20];
  let H;
  t[21] !== A ? (H = A && oL(wbv, {}), t[21] = A, t[22] = H) : H = t[22];
  let B;
  t[23] !== l || t[24] !== u || t[25] !== E ? (B = oL(Ygu, {
    rowMode: u,
    onAddModels: l,
    hideSyntheticAutoRow: E
  }), t[23] = l, t[24] = u, t[25] = E, t[26] = B) : B = t[26];
  let G;
  t[27] === Symbol.for("react.memo_cache_sentinel") ? (G = oL(u9s, {}), t[27] = G) : G = t[27];
  let j;
  return t[28] !== s || t[29] !== H || t[30] !== B || t[31] !== M || t[32] !== D || t[33] !== L || t[34] !== O || t[35] !== F ? (j = b9s(y9s, {
    children: [M, D, L, O, F, H, B, G, s]
  }), t[28] = s, t[29] = H, t[30] = B, t[31] = M, t[32] = D, t[33] = L, t[34] = O, t[35] = F, t[36] = j) : j = t[36], j;
}
function Hbv(e) {
  const t = m9i(34),
    {
      composedControls: n,
      footer: i,
      hideAutoToggle: r,
      hideSearchBar: s,
      rowMode: o
    } = e,
    a = n === void 0 ? g9i : n,
    {
      models: c,
      displayConfiguration: l,
      labels: u
    } = uy();
  let h;
  t[0] !== l ? (h = Vpu(l), t[0] = l, t[1] = h) : h = t[1];
  const p = h;
  let g;
  t[2] !== l || t[3] !== r ? (g = !r && j5i(l), t[2] = l, t[3] = r, t[4] = g) : g = t[4];
  const f = g;
  let v;
  t[5] !== c ? (v = c.some(Wbv), t[5] = c, t[6] = v) : v = t[6];
  const b = v;
  let y;
  t[7] !== l || t[8] !== r ? (y = !r && Kpu(l), t[7] = l, t[8] = r, t[9] = y) : y = t[9];
  const w = y;
  let E;
  t[10] !== l ? (E = rfv(l), t[10] = l, t[11] = E) : E = t[11];
  const x = E;
  let A;
  t[12] !== s || t[13] !== x || t[14] !== u ? (A = !s && !x && oL(vl.SearchInput, {
    placeholder: u.searchPlaceholder
  }), t[12] = s, t[13] = x, t[14] = u, t[15] = A) : A = t[15];
  let M;
  t[16] !== a ? (M = oL(S9s, {
    controls: a
  }), t[16] = a, t[17] = M) : M = t[17];
  let D;
  t[18] !== f ? (D = f && oL(_9s, {}), t[18] = f, t[19] = D) : D = t[19];
  let L;
  t[20] !== p || t[21] !== o || t[22] !== b ? (L = b && oL(Pbv, {
    title: p,
    rowMode: o
  }), t[20] = p, t[21] = o, t[22] = b, t[23] = L) : L = t[23];
  let O;
  t[24] === Symbol.for("react.memo_cache_sentinel") ? (O = oL(u9s, {}), t[24] = O) : O = t[24];
  let F;
  t[25] !== w ? (F = w && oL(kbv, {}), t[25] = w, t[26] = F) : F = t[26];
  let H;
  return t[27] !== i || t[28] !== L || t[29] !== F || t[30] !== A || t[31] !== M || t[32] !== D ? (H = b9s(y9s, {
    children: [A, M, D, L, O, F, i]
  }), t[27] = i, t[28] = L, t[29] = F, t[30] = A, t[31] = M, t[32] = D, t[33] = H) : H = t[33], H;
}
function Wbv(e) {
  return e.visibleInRoutedModelView === !0;
}
var g9i,
  w9s = W({
    "ModelPickerViews.js"() {
      "use strict";

      I(), d8(), LPe(), G7t(), jgu(), p9i(), ifu(), IG(), AJe(), g9i = [];
    }
  });
function Gbv(e, t, n, i, r, s, o, a, c, l = 2) {
  const u = oaf(n.current, {
    event: e,
    orientation: i,
    loopFocus: r,
    rtl: s,
    cols: l,
    disabledIndices: o,
    minIndex: a,
    maxIndex: c,
    prevIndex: t > c ? a : t,
    stopEvent: !0
  });
  return EZe(n.current, u) ? void 0 : u;
}
var jbv = W({
  "gridNavigation.js"() {
    I(), Q6t();
  }
});
import * as NPe from "./react-runtime/react/esm-index-production.js";
function Gde() {
  const e = NPe.useContext(v9i);
  if (!e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>." : G_(22));
  return e;
}
function f9i() {
  const e = NPe.useContext(_9i);
  if (!e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxFloatingContext is missing. Combobox parts must be placed within <Combobox.Root>." : G_(23));
  return e;
}
function o$t() {
  const e = NPe.useContext(b9i);
  if (!e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>." : G_(24));
  return e;
}
function ofu() {
  return NPe.useContext(S9i);
}
function Vbv() {
  return NPe.useContext(y9i);
}
var v9i,
  _9i,
  b9i,
  y9i,
  S9i,
  nte = W({
    "ComboboxRootContext.js"() {
      I(), Ey(), v9i = NPe.createContext(void 0), process.env.NODE_ENV !== "production" && (v9i.displayName = "ComboboxRootContext"), _9i = NPe.createContext(void 0), process.env.NODE_ENV !== "production" && (_9i.displayName = "ComboboxFloatingContext"), b9i = NPe.createContext(void 0), process.env.NODE_ENV !== "production" && (b9i.displayName = "ComboboxDerivedItemsContext"), y9i = NPe.createContext(!1), process.env.NODE_ENV !== "production" && (y9i.displayName = "ComboboxHasItemsContext"), S9i = NPe.createContext(""), process.env.NODE_ENV !== "production" && (S9i.displayName = "ComboboxInputValueContext");
    }
  }),
  afu,
  qbv = W({
    "store.js"() {
      I(), PZe(), f4t(), afu = {
        id: e => e.id,
        labelId: e => e.labelId,
        items: e => e.items,
        selectedValue: e => e.selectedValue,
        hasSelectionChips: e => {
          const t = e.selectedValue;
          return Array.isArray(t) && t.length > 0;
        },
        hasSelectedValue: e => {
          const {
            selectedValue: t,
            selectionMode: n
          } = e;
          return t == null ? !1 : n === "multiple" && Array.isArray(t) ? t.length > 0 : !0;
        },
        hasNullItemLabel: (e, t) => t ? owl(e.items) : !1,
        open: e => e.open,
        mounted: e => e.mounted,
        forceMounted: e => e.forceMounted,
        inline: e => e.inline,
        activeIndex: e => e.activeIndex,
        selectedIndex: e => e.selectedIndex,
        isActive: (e, t) => e.activeIndex === t,
        isSelected: (e, t) => {
          const n = e.isItemEqualToValue,
            i = e.selectedValue;
          return Array.isArray(i) ? i.some(r => l_e(t, r, n)) : l_e(t, i, n);
        },
        transitionStatus: e => e.transitionStatus,
        popupProps: e => e.popupProps,
        listProps: e => e.listProps,
        inputProps: e => e.inputProps,
        triggerProps: e => e.triggerProps,
        itemProps: e => e.itemProps,
        positionerElement: e => e.positionerElement,
        listElement: e => e.listElement,
        popupId: e => e.popupId,
        triggerElement: e => e.triggerElement,
        inputElement: e => e.inputElement,
        inputGroupElement: e => e.inputGroupElement,
        popupSide: e => e.popupSide,
        openMethod: e => e.openMethod,
        inputInsidePopup: e => e.inputInsidePopup,
        inputOwnsFormValue: e => e.inputOwnsFormValue,
        selectionMode: e => e.selectionMode,
        name: e => e.name,
        form: e => e.form,
        disabled: e => e.disabled,
        readOnly: e => e.readOnly,
        required: e => e.required,
        grid: e => e.grid,
        virtualized: e => e.virtualized,
        itemToStringLabel: e => e.itemToStringLabel,
        isItemEqualToValue: e => e.isItemEqualToValue,
        modal: e => e.modal,
        autoHighlight: e => e.autoHighlight
      };
    }
  });
function cfu(e) {
  return e == null ? void 0 : `${e}-popup`;
}
function zbv(e, t) {
  return (n, i) => n == null ? !1 : e.contains(n, i, t);
}
var C9s = W({
  "index.js"() {
    I();
  }
});
function Kbv(e = {}) {
  const t = {
      usage: "search",
      sensitivity: "base",
      ignorePunctuation: !0,
      ...e
    },
    n = `${MLs(e.locale)}|${JSON.stringify(t)}`,
    i = T9s.get(n);
  if (i) return i;
  const r = new Intl.Collator(e.locale, t),
    s = {
      contains(o, a, c) {
        if (!a) return !0;
        const l = LZe(o, c);
        for (let u = 0; u <= l.length - a.length; u += 1) if (r.compare(l.slice(u, u + a.length), a) === 0) return !0;
        return !1;
      },
      startsWith(o, a, c) {
        if (!a) return !0;
        const l = LZe(o, c);
        return r.compare(l.slice(0, a.length), a) === 0;
      },
      endsWith(o, a, c) {
        if (!a) return !0;
        const l = LZe(o, c),
          u = a.length;
        return l.length >= u && r.compare(l.slice(l.length - u), a) === 0;
      }
    };
  return T9s.set(n, s), s;
}
var T9s,
  Ybv = W({
    "filter.js"() {
      I(), uZl(), f4t(), T9s = new Map();
    }
  });
import "./react-runtime/react/esm-index-production.js";
var lfu,
  Xbv = W({
    "useFilter.js"() {
      I(), Ybv(), lfu = Kbv;
    }
  });
function Zbv(e, t = !1) {
  const {
    overflowY: n
  } = zY(e);
  return n !== "auto" && n !== "scroll" ? !1 : t ? e.clientHeight > 0 : e.scrollHeight > e.clientHeight;
}
var Qbv = W({
    "scrollable.js"() {
      I(), Uw();
    }
  }),
  E9s,
  k9i,
  Jbv = W({
    "constants.js"() {
      I(), E9s = Symbol("none"), k9i = {
        value: E9s,
        index: -1
      };
    }
  });
function eyv(e, t, n) {
  const i = e.get(t);
  if (i !== void 0 || n === a1n) return i;
  for (const [r, s] of e) if (l_e(r, t, n)) return s;
}
var tyv = W({
  "itemCollection.js"() {
    I(), PZe();
  }
});
import * as s0 from "./react-runtime/react/esm-index-production.js";
import { jsx as FSt, jsxs as nyv } from "./react-runtime/react/esm-jsx-runtime-production.js";