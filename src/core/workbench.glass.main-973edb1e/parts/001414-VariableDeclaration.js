var fNa,
  gNa,
  RAp,
  B4S = L({
    "CompactModelFlyoutRows.js"() {
      "use strict";

      E(), Xz(), eFe(), $wn(), WWr(), vae(), x3a(), CIp(), mNa(), xd(), fNa = "MAX Mode", gNa = "Use Multiple Models", RAp = "Auto";
    }
  });
import { jsx as U4S, jsxs as j4S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $4S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function MGr(t) {
  const e = $4S(3),
    {
      children: n
    } = t,
    {
      showNewModelsDot: i
    } = zS();
  if (!i) return n;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = U4S(a3a, {
    testId: "model-list-dismissible-dot"
  }), e[0] = r) : r = e[0];
  let s;
  return e[1] !== n ? (s = j4S("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-euugli",
    children: [n, r]
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
var DGr = L({
  "ModelListRowLabel.js"() {
    "use strict";

    E(), Xz(), l3a();
  }
});
import { jsx as B_e, jsxs as PAp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as MAp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as H4S, useLayoutEffect as DAp } from "./react-runtime/react/esm-index-production.js";
function W4S(t) {
  const e = MAp(43),
    {
      model: n
    } = t,
    {
      state: i,
      maxSelectedModelCount: r,
      namedModelSelectionDisabledTooltipMarkdown: s
    } = zS();
  let o;
  if (e[0] !== n.name || e[1] !== i.selections) {
    let O;
    e[3] !== n.name ? (O = U => U.modelId === n.name, e[3] = n.name, e[4] = O) : O = e[4], o = i.selections.find(O), e[0] = n.name, e[1] = i.selections, e[2] = o;
  } else o = e[2];
  const a = o;
  let l;
  e[5] !== r || e[6] !== i.selections ? (l = b3a(i.selections, r), e[5] = r, e[6] = i.selections, e[7] = l) : l = e[7];
  let c;
  e[8] !== n || e[9] !== a || e[10] !== l ? (c = {
    model: n,
    selection: a,
    isAtSelectionLimit: l,
    searchQuery: ""
  }, e[8] = n, e[9] = a, e[10] = l, e[11] = c) : c = e[11];
  const {
      variant: u,
      isModelDisabled: d,
      disabledBySelectionLimit: h,
      handleModelSelect: p
    } = _3a(c),
    f = s !== void 0;
  let g;
  e[12] !== n || e[13] !== s || e[14] !== i.maxMode || e[15] !== u ? (g = vDa({
    model: n,
    variant: u,
    maxMode: i.maxMode,
    override: s
  }), e[12] = n, e[13] = s, e[14] = i.maxMode, e[15] = u, e[16] = g) : g = e[16];
  const _ = g,
    b = `model-item-${n.name}`,
    y = i.multiModelMode ? void 0 : a !== void 0,
    S = (f ? !1 : d) || h;
  let k;
  e[17] !== _ ? (k = _ ? () => B_e(V6, {
    children: _
  }) : void 0, e[17] = _, e[18] = k) : k = e[18];
  let w;
  e[19] !== p || e[20] !== i.multiModelMode ? (w = O => {
    i.multiModelMode && O.preventDefault(), p();
  }, e[19] = p, e[20] = i.multiModelMode, e[21] = w) : w = e[21];
  let T;
  e[22] !== a || e[23] !== i.multiModelMode ? (T = i.multiModelMode ? B_e(w_e, {
    checked: a !== void 0,
    variant: "neutral"
  }) : void 0, e[22] = a, e[23] = i.multiModelMode, e[24] = T) : T = e[24];
  const I = a !== void 0,
    A = a?.count ?? 1;
  let P;
  e[25] !== i.multiModelMode || e[26] !== I || e[27] !== A ? (P = B_e(o3a, {
    isSelected: I,
    multiModelMode: i.multiModelMode,
    count: A
  }), e[25] = i.multiModelMode, e[26] = I, e[27] = A, e[28] = P) : P = e[28];
  let M;
  e[29] !== d || e[30] !== n || e[31] !== i.multiModelMode || e[32] !== u ? (M = B_e(tyi, {
    model: n,
    variant: u,
    multiModelMode: i.multiModelMode,
    isDisabled: d
  }), e[29] = d, e[30] = n, e[31] = i.multiModelMode, e[32] = u, e[33] = M) : M = e[33];
  let N;
  return e[34] !== T || e[35] !== P || e[36] !== M || e[37] !== b || e[38] !== y || e[39] !== S || e[40] !== k || e[41] !== w ? (N = B_e(mn.Item, {
    "data-testid": b,
    radioChecked: y,
    disabled: S,
    tooltip: k,
    onSelect: w,
    leading: T,
    trailing: P,
    children: M
  }), e[34] = T, e[35] = P, e[36] = M, e[37] = b, e[38] = y, e[39] = S, e[40] = k, e[41] = w, e[42] = N) : N = e[42], N;
}
function G4S(t) {
  const e = MAp(42),
    {
      open: n,
      onOpenChange: i,
      caption: r,
      hostControls: s,
      focusRef: o,
      focusFirstRowOnMountRef: a,
      width: l,
      maxHeight: c
    } = t,
    {
      models: u,
      labels: d,
      displayConfiguration: h,
      enterNamedModelsView: p,
      onInteraction: f
    } = zS(),
    g = H4S(null);
  let _;
  e[0] !== u ? (_ = u.filter(V4S), e[0] = u, e[1] = _) : _ = e[1];
  const b = _;
  let y;
  e[2] !== h ? (y = mTp(h), e[2] = h, e[3] = y) : y = e[3];
  const S = y;
  let k;
  e[4] !== h ? (k = yTp(h), e[4] = h, e[5] = k) : k = e[5];
  const w = k;
  let T;
  e[6] !== h ? (T = qbi(h), e[6] = h, e[7] = T) : T = e[7];
  const I = T;
  let A;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (A = X => {
    g.current?.querySelector(NAp)?.focus(X);
  }, e[8] = A) : A = e[8];
  const P = A;
  let M, N;
  e[9] !== o ? (M = () => {
    const X = {
      focus: ee => g.current?.focus(ee)
    };
    return o.current = X, () => {
      o.current === X && (o.current = null);
    };
  }, N = [o], e[9] = o, e[10] = M, e[11] = N) : (M = e[10], N = e[11]), DAp(M, N);
  let O, U;
  e[12] !== a ? (O = () => {
    if (!a.current) return;
    const X = requestAnimationFrame(() => {
      a.current = !1, P({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(X);
  }, U = [P, a], e[12] = a, e[13] = O, e[14] = U) : (O = e[13], U = e[14]), DAp(O, U);
  let j;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (j = B_e(MGr, {
    children: "Model"
  }), e[15] = j) : j = e[15];
  let $;
  e[16] !== r ? ($ = B_e(mn.SubMenuTrigger, {
    trailing: r,
    children: j
  }), e[16] = r, e[17] = $) : $ = e[17];
  const H = d.modelSelection;
  let W;
  e[18] !== s ? (W = s.map(z4S), e[18] = s, e[19] = W) : W = e[19];
  let z;
  e[20] !== b || e[21] !== S ? (z = b.length === 0 ? null : B_e(mn.Section, {
    title: S,
    children: b.map(q4S)
  }), e[20] = b, e[21] = S, e[22] = z) : z = e[22];
  let K;
  e[23] !== I ? (K = I === void 0 ? null : B_e("div", {
    "data-testid": "model-selection-restriction-notice",
    className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
    children: I
  }), e[23] = I, e[24] = K) : K = e[24];
  let G;
  e[25] !== p || e[26] !== w || e[27] !== f ? (G = w === void 0 ? null : B_e(mn.Section, {
    children: B_e(mn.Item, {
      "data-testid": "routed-model-to-named-view-button",
      onSelect: X => {
        X.preventDefault(), p(), f?.({
          kind: "viewChanged",
          from: "routed",
          to: "named"
        });
      },
      children: B_e(V6, {
        children: w
      })
    })
  }), e[25] = p, e[26] = w, e[27] = f, e[28] = G) : G = e[28];
  let Y;
  e[29] !== d.modelSelection || e[30] !== c || e[31] !== W || e[32] !== z || e[33] !== K || e[34] !== G || e[35] !== l ? (Y = PAp(mn.SubMenuContent, {
    ref: g,
    "aria-label": H,
    minWidth: l,
    maxWidth: l,
    maxHeight: c,
    children: [W, z, K, G]
  }), e[29] = d.modelSelection, e[30] = c, e[31] = W, e[32] = z, e[33] = K, e[34] = G, e[35] = l, e[36] = Y) : Y = e[36];
  let Q;
  return e[37] !== i || e[38] !== n || e[39] !== $ || e[40] !== Y ? (Q = PAp(mn.SubMenu, {
    open: n,
    onOpenChange: i,
    children: [$, Y]
  }), e[37] = i, e[38] = n, e[39] = $, e[40] = Y, e[41] = Q) : Q = e[41], Q;
}
function q4S(t) {
  return B_e(W4S, {
    model: t
  }, t.name);
}
function z4S(t) {
  return B_e(mn.SwitchItem, {
    checked: t.checked,
    onChange: e => t.onCheckedChange(e),
    children: t.label
  }, t.id);
}
function V4S(t) {
  return t.visibleInRoutedModelView === !0 && t.defaultOn !== !1;
}
var NAp,
  K4S = L({
    "CompactRoutedModelFlyout.js"() {
      "use strict";

      E(), Xz(), eFe(), vWr(), UWr(), WWr(), DGr(), vae(), C_e(), n$(), NAp = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
    }
  });
import { useRef as LAp, useLayoutEffect as Y4S } from "./react-runtime/react/esm-index-production.js";
function X4S({
  isOpen: t,
  shouldPin: e,
  liveSelection: n,
  liveModel: i
}) {
  const r = LAp({
      selection: n,
      model: i
    }),
    s = LAp(!1),
    o = t && !s.current,
    a = r.current,
    l = t && s.current && e && a.model === void 0 && i !== void 0 && n?.modelId === i.name && (a.selection === void 0 || a.selection.modelId === i.name);
  return Y4S(() => {
    (o || l) && (r.current = {
      selection: n,
      model: i
    }), s.current = t;
  }, [l, t, o, i, n]), e && !o && !l ? a : {
    selection: n,
    model: i
  };
}
var Q4S = L({
  "use-pinned-model-picker-frame.js"() {
    "use strict";

    E();
  }
});
import { c as Z4S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vNa(t) {
  const e = Z4S(26),
    {
      state: n,
      models: i,
      closeMenuOnModelSelect: r,
      displayConfiguration: s
    } = zS(),
    o = n.selections.length === 1 ? n.selections[0] : void 0;
  let a;
  if (e[0] !== o?.modelId || e[1] !== i) {
    let y;
    e[3] !== o?.modelId ? (y = S => S.name === o?.modelId, e[3] = o?.modelId, e[4] = y) : y = e[4], a = i.find(y), e[0] = o?.modelId, e[1] = i, e[2] = a;
  } else a = e[2];
  const l = a,
    c = r && !n.multiModelMode;
  let u;
  e[5] !== t || e[6] !== l || e[7] !== o || e[8] !== c ? (u = {
    isOpen: t,
    shouldPin: c,
    liveSelection: o,
    liveModel: l
  }, e[5] = t, e[6] = l, e[7] = o, e[8] = c, e[9] = u) : u = e[9];
  const d = X4S(u),
    h = d.model,
    f = o?.modelId === h?.name ? o : d.selection;
  if (J4S(f, s)) {
    let y;
    e[10] !== s ? (y = gTp(s) ?? "Auto", e[10] = s, e[11] = y) : y = e[11];
    let S;
    e[12] !== s ? (S = fTp(s), e[12] = s, e[13] = S) : S = e[13];
    let k;
    return e[14] !== y || e[15] !== S ? (k = {
      kind: "auto",
      titleMarkdown: y,
      subtitle: S
    }, e[14] = y, e[15] = S, e[16] = k) : k = e[16], k;
  }
  if (f === void 0 || h === void 0) {
    let y;
    return e[17] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      kind: "fallback"
    }, e[17] = y) : y = e[17], y;
  }
  if (!(ryi(h.parameterDefinitions).length > 0)) {
    let y;
    return e[18] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      kind: "fallback"
    }, e[18] = y) : y = e[18], y;
  }
  let _;
  e[19] !== h || e[20] !== f.parameters || e[21] !== n.maxMode ? (_ = _we(h, f.parameters, n.maxMode), e[19] = h, e[20] = f.parameters, e[21] = n.maxMode, e[22] = _) : _ = e[22];
  let b;
  return e[23] !== h || e[24] !== _ ? (b = {
    kind: "model",
    model: h,
    parameters: _
  }, e[23] = h, e[24] = _, e[25] = b) : b = e[25], b;
}
function J4S(t, e) {
  return t !== void 0 && xWt([t]) && pDa(e) === !0;
}
var _Na = L({
  "use-selected-model-parameters-view.js"() {
    "use strict";

    E(), Xz(), eFe(), z5e(), tCn(), Q4S();
  }
});
import { jsx as LD, jsxs as NGr, Fragment as OAp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vCn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as e9S, useContext as t9S, useState as n9S, useEffect as bNa, useRef as FAp } from "./react-runtime/react/esm-index-production.js";
function BAp() {
  const t = t9S(SNa);
  if (t === null) throw new Error("ModelPicker.CompactContent must render inside the compact ModelPicker root");
  return t;
}
function UAp() {
  const t = vCn(2),
    {
      close: e
    } = BAp();
  let n;
  return t[0] !== e ? (n = {
    close: e
  }, t[0] = e, t[1] = n) : n = t[1], n;
}
function i9S(t) {
  return WAp.has(t);
}
function r9S(t, e) {
  const n = vCn(19),
    {
      promotedSectionLayout: i,
      contentConfiguration: r
    } = zS(),
    s = A4S(t, e),
    {
      hasHiddenModels: o,
      showModelsSection: a,
      promotedGrouping: l,
      visibleModelSections: c,
      additionalVisibleModels: u,
      pinnedOtherModels: d,
      drawerModels: h
    } = fIp(t, !0),
    {
      otherModelsExpanded: p,
      isFlatOtherModels: f,
      handleAddModels: g
    } = y3a(r.onAddModels),
    _ = g !== void 0;
  let b;
  if (n[0] !== u || n[1] !== _ || n[2] !== s || n[3] !== h || n[4] !== o || n[5] !== f || n[6] !== p || n[7] !== d || n[8] !== l || n[9] !== i?.groupPinnedModelsWithDrawer || n[10] !== i?.otherModelsSectionTitle || n[11] !== i?.promotedSectionTitle || n[12] !== a || n[13] !== c) {
    const y = o ? ["show-all-models"] : [],
      S = _ ? ["add-models"] : [],
      k = [...s];
    if (a && l !== void 0) {
      const w = i?.groupPinnedModelsWithDrawer === !0;
      k.push({
        id: "leading",
        items: l.leading
      }, {
        id: "promoted",
        items: l.promoted,
        title: i?.promotedSectionTitle
      }, {
        id: "pinned-others",
        items: w ? [] : d
      }), l.others.length === 0 ? k.push({
        id: "add-models",
        items: S
      }) : f ? k.push({
        id: "others",
        items: [...l.others, ...y],
        title: i?.otherModelsSectionTitle
      }, {
        id: "add-models",
        items: S
      }) : k.push({
        id: "others",
        items: [...(w ? d : []), "other-models", ...(p ? [...h, ...y, ...S] : [])]
      });
    } else {
      if (a) {
        let T;
        n[15] !== u ? (T = {
          id: "additional",
          items: u
        }, n[15] = u, n[16] = T) : T = n[16], k.push(...c.map((I, A) => ({
          id: `section-${A}`,
          items: A === c.length - 1 ? [...I, ...y] : I
        })), T);
      }
      let w;
      n[17] !== S ? (w = {
        id: "add-models",
        items: S
      }, n[17] = S, n[18] = w) : w = n[18], k.push(w);
    }
    b = k.filter(s9S), n[0] = u, n[1] = _, n[2] = s, n[3] = h, n[4] = o, n[5] = f, n[6] = p, n[7] = d, n[8] = l, n[9] = i?.groupPinnedModelsWithDrawer, n[10] = i?.otherModelsSectionTitle, n[11] = i?.promotedSectionTitle, n[12] = a, n[13] = c, n[14] = b;
  } else b = n[14];
  return b;
}
function s9S(t) {
  return t.items.length > 0;
}
function yNa(t, e) {
  return (n, i) => {
    if (!n && t && (i.reason === "trigger-hover" || i.reason === "sibling-open")) {
      i.cancel();
      return;
    }
    e(n);
  };
}
function o9S(t) {
  const e = vCn(43),
    {
      model: n,
      searchQuery: i
    } = t,
    {
      state: r,
      maxSelectedModelCount: s,
      namedModelSelectionDisabledTooltipMarkdown: o
    } = zS();
  let a;
  if (e[0] !== n || e[1] !== r.selections) {
    let P;
    e[3] !== n ? (P = M => M.modelId === n.name, e[3] = n, e[4] = P) : P = e[4], a = r.selections.find(P), e[0] = n, e[1] = r.selections, e[2] = a;
  } else a = e[2];
  const l = a;
  let c;
  e[5] !== s || e[6] !== r.selections ? (c = b3a(r.selections, s), e[5] = s, e[6] = r.selections, e[7] = c) : c = e[7];
  let u;
  e[8] !== n || e[9] !== i || e[10] !== l || e[11] !== c ? (u = {
    model: n,
    selection: l,
    isAtSelectionLimit: c,
    searchQuery: i
  }, e[8] = n, e[9] = i, e[10] = l, e[11] = c, e[12] = u) : u = e[12];
  const {
      variant: d,
      isModelDisabled: h,
      disabledBySelectionLimit: p,
      handleModelSelect: f
    } = _3a(u),
    g = o !== void 0;
  let _;
  e[13] !== n || e[14] !== o || e[15] !== r.maxMode || e[16] !== d ? (_ = vDa({
    model: n,
    variant: d,
    maxMode: r.maxMode,
    override: o
  }), e[13] = n, e[14] = o, e[15] = r.maxMode, e[16] = d, e[17] = _) : _ = e[17];
  const b = _,
    y = (g ? !1 : h) || p;
  let S;
  e[18] !== b ? (S = b ? () => LD(V6, {
    children: b
  }) : void 0, e[18] = b, e[19] = S) : S = e[19];
  let k;
  e[20] !== f || e[21] !== r.multiModelMode ? (k = P => {
    r.multiModelMode && P.preventDefault(), f();
  }, e[20] = f, e[21] = r.multiModelMode, e[22] = k) : k = e[22];
  let w;
  e[23] !== l || e[24] !== r.multiModelMode ? (w = r.multiModelMode ? LD(w_e, {
    checked: l !== void 0,
    variant: "neutral"
  }) : void 0, e[23] = l, e[24] = r.multiModelMode, e[25] = w) : w = e[25];
  let T;
  e[26] !== l || e[27] !== r.multiModelMode ? (T = r.multiModelMode ? LD(o3a, {
    isSelected: l !== void 0,
    multiModelMode: !0,
    count: l?.count ?? 1
  }) : LD(Ua.ItemIndicator, {}), e[26] = l, e[27] = r.multiModelMode, e[28] = T) : T = e[28];
  let I;
  e[29] !== h || e[30] !== n || e[31] !== i || e[32] !== r.multiModelMode || e[33] !== d ? (I = LD(tyi, {
    model: n,
    variant: d,
    multiModelMode: r.multiModelMode,
    isDisabled: h,
    searchQuery: i
  }), e[29] = h, e[30] = n, e[31] = i, e[32] = r.multiModelMode, e[33] = d, e[34] = I) : I = e[34];
  let A;
  return e[35] !== n || e[36] !== I || e[37] !== y || e[38] !== S || e[39] !== k || e[40] !== w || e[41] !== T ? (A = LD(Ua.Item, {
    value: n,
    disabled: y,
    tooltip: S,
    onSelect: k,
    leading: w,
    trailing: T,
    children: I
  }), e[35] = n, e[36] = I, e[37] = y, e[38] = S, e[39] = k, e[40] = w, e[41] = T, e[42] = A) : A = e[42], A;
}
function a9S(t) {
  const e = vCn(70),
    {
      caption: n,
      selectedModel: i,
      focusRef: r,
      hostControls: s,
      width: o,
      maxHeight: a,
      onEnterRoutedModelView: l
    } = t,
    {
      state: c,
      labels: u,
      contentConfiguration: d,
      displayConfiguration: h,
      promotedSectionLayout: p,
      showNewModelsDot: f,
      markNewModelBadgesSeen: g,
      onInteraction: _
    } = zS(),
    b = d.modelSelectionOpen ?? !1,
    [y, S] = n9S("");
  let k;
  e[0] !== _ || e[1] !== y ? (k = pe => {
    y.trim() === "" && pe.trim() !== "" && _?.({
      kind: "searchStarted"
    }), S(pe);
  }, e[0] = _, e[1] = y, e[2] = k) : k = e[2];
  const w = k;
  let T, I;
  e[3] !== g || e[4] !== b || e[5] !== f ? (T = () => {
    b && f && g();
  }, I = [b, f, g], e[3] = g, e[4] = b, e[5] = f, e[6] = T, e[7] = I) : (T = e[6], I = e[7]), bNa(T, I);
  let A;
  e[8] !== y ? (A = y.toLowerCase().trim(), e[8] = y, e[9] = A) : A = e[9];
  const P = A,
    M = r9S(P, s);
  let N;
  e[10] !== M || e[11] !== P ? (N = P !== "" && M.length > 0 && M.every(c9S), e[10] = M, e[11] = P, e[12] = N) : N = e[12];
  const O = N;
  let U;
  e[13] !== h ? (U = qbi(h), e[13] = h, e[14] = U) : U = e[14];
  const j = U;
  let $;
  e[15] !== r ? ($ = pe => (r.current = pe, () => {
    r.current === pe && (r.current = null);
  }), e[15] = r, e[16] = $) : $ = e[16];
  const H = $,
    W = d.keepModelSelectionOpenOnHoverOut === !0;
  let z;
  e[17] !== d ? (z = pe => d.onModelSelectionOpenChange?.(pe), e[17] = d, e[18] = z) : z = e[18];
  let K;
  e[19] !== W || e[20] !== z ? (K = yNa(W, z), e[19] = W, e[20] = z, e[21] = K) : K = e[21];
  let G;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (G = LD(MGr, {
    children: "Model"
  }), e[22] = G) : G = e[22];
  let Y;
  e[23] !== n ? (Y = LD(mn.SubMenuTrigger, {
    trailing: n,
    children: G
  }), e[23] = n, e[24] = Y) : Y = e[24];
  const Q = xWt(c.selections) ? "auto" : i ?? null,
    X = u.modelSelection;
  let ee;
  e[25] !== u.searchPlaceholder || e[26] !== H ? (ee = LD(Ua.Input, {
    ref: H,
    placeholder: u.searchPlaceholder,
    "aria-label": u.searchPlaceholder
  }), e[25] = u.searchPlaceholder, e[26] = H, e[27] = ee) : ee = e[27];
  const te = O ? u.noModelsFound : null;
  let ie;
  e[28] !== te ? (ie = LD(Ua.Status, {
    children: te
  }), e[28] = te, e[29] = ie) : ie = e[29];
  let re;
  e[30] !== O ? (re = O ? LD(Ua.SectionDivider, {}) : null, e[30] = O, e[31] = re) : re = e[31];
  let se;
  if (e[32] !== M || e[33] !== l || e[34] !== p?.otherModelsSectionUsageLabel || e[35] !== p?.promotedSectionUsageLabel || e[36] !== P) {
    let pe;
    e[38] !== l || e[39] !== p?.otherModelsSectionUsageLabel || e[40] !== p?.promotedSectionUsageLabel || e[41] !== P ? (pe = me => LD(Ua.Section, {
      group: me,
      trailing: me.id === "promoted" ? p?.promotedSectionUsageLabel : me.id === "others" ? p?.otherModelsSectionUsageLabel : void 0,
      children: fe => typeof fe == "string" ? LD(F4S, {
        row: fe,
        onEnterRoutedModelView: l
      }, fe) : AAp(fe) ? LD(P4S, {
        row: fe
      }, fe.control.id) : LD(o9S, {
        model: fe,
        searchQuery: P
      }, fe.name)
    }, me.id), e[38] = l, e[39] = p?.otherModelsSectionUsageLabel, e[40] = p?.promotedSectionUsageLabel, e[41] = P, e[42] = pe) : pe = e[42], se = M.map(pe), e[32] = M, e[33] = l, e[34] = p?.otherModelsSectionUsageLabel, e[35] = p?.promotedSectionUsageLabel, e[36] = P, e[37] = se;
  } else se = e[37];
  let oe;
  e[43] !== se ? (oe = LD(Ua.List, {
    children: se
  }), e[43] = se, e[44] = oe) : oe = e[44];
  let le;
  e[45] !== j ? (le = j === void 0 ? null : LD("div", {
    "data-testid": "model-selection-restriction-notice",
    className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
    children: j
  }), e[45] = j, e[46] = le) : le = e[46];
  let ce;
  e[47] !== u.noModelsFound ? (ce = LD(Ua.EmptyState, {
    children: u.noModelsFound
  }), e[47] = u.noModelsFound, e[48] = ce) : ce = e[48];
  let ae;
  e[49] !== u.modelSelection || e[50] !== a || e[51] !== ee || e[52] !== ie || e[53] !== re || e[54] !== oe || e[55] !== le || e[56] !== ce || e[57] !== o ? (ae = NGr(Ua.SubMenuSearchContent, {
    "aria-label": X,
    minWidth: o,
    maxWidth: o,
    maxHeight: a,
    children: [ee, ie, re, oe, le, ce]
  }), e[49] = u.modelSelection, e[50] = a, e[51] = ee, e[52] = ie, e[53] = re, e[54] = oe, e[55] = le, e[56] = ce, e[57] = o, e[58] = ae) : ae = e[58];
  let de;
  e[59] !== M || e[60] !== w || e[61] !== y || e[62] !== Q || e[63] !== ae ? (de = LD(Ua.Root, {
    mode: "selection",
    groups: M,
    filteredItems: M,
    inputValue: y,
    onInputValueChange: w,
    itemToStringLabel: l9S,
    value: Q,
    children: ae
  }), e[59] = M, e[60] = w, e[61] = y, e[62] = Q, e[63] = ae, e[64] = de) : de = e[64];
  let ue;
  return e[65] !== b || e[66] !== K || e[67] !== Y || e[68] !== de ? (ue = NGr(Ua.MenuSubMenu, {
    open: b,
    onOpenChange: K,
    children: [Y, de]
  }), e[65] = b, e[66] = K, e[67] = Y, e[68] = de, e[69] = ue) : ue = e[69], ue;
}
function l9S(t) {
  return typeof t == "string" ? t : AAp(t) ? t.control.label : AHt(t);
}
function c9S(t) {
  return t.items.every(u9S);
}
function u9S(t) {
  return i9S(t);
}
function d9S(t) {
  if (t.key !== "Tab") return;
  const e = Array.from(t.currentTarget.querySelectorAll(qAp));
  if (e.length === 0) return;
  const n = e.findIndex(r => r === t.currentTarget.ownerDocument.activeElement),
    i = t.shiftKey ? (n <= 0 ? e.length : n) - 1 : (n + 1) % e.length;
  t.preventDefault(), t.stopPropagation(), e[i]?.focus();
}
function jAp(t) {
  const e = vCn(39),
    {
      panel: n,
      flyoutControls: i
    } = t,
    r = i === void 0 ? GAp : i,
    {
      isOpen: s,
      placement: o,
      offset: a,
      modelFlyoutFocusRef: l
    } = BAp(),
    {
      state: c,
      models: u,
      labels: d,
      contentConfiguration: h,
      displayConfiguration: p
    } = zS(),
    f = n !== void 0,
    g = vNa(s && !f),
    _ = FAp(null);
  let b, y;
  e[0] !== f ? (b = () => {
    const Y = _.current;
    if (!f || Y === null) return;
    const Q = Y.ownerDocument,
      X = Kgi(Q),
      ee = X !== null && Y.contains(X) ? X : null,
      te = requestAnimationFrame(() => {
        if (ee !== null) {
          ee.isConnected && Q.activeElement !== ee && ee.focus({
            preventScroll: !0
          });
          return;
        }
        Y.isConnected && !Y.contains(Q.activeElement) && Y.focus({
          preventScroll: !0
        });
      });
    return () => cancelAnimationFrame(te);
  }, y = [f], e[0] = f, e[1] = b, e[2] = y) : (b = e[1], y = e[2]), bNa(b, y);
  const S = c.selections.length === 1 ? u.find(Y => Y.name === c.selections[0]?.modelId) : void 0,
    k = h.menuWidth ?? dWr,
    w = (h.menuMaxHeight ?? hWr) + $Ap;
  let T;
  e[3] !== h.hideAutoToggle || e[4] !== p || e[5] !== u || e[6] !== c.viewWhileOpened ? (T = TIp({
    viewWhileOpened: c.viewWhileOpened,
    models: u,
    displayConfiguration: p,
    effortFirstSubmenu: !0,
    hideAutoToggle: h.hideAutoToggle
  }), e[3] = h.hideAutoToggle, e[4] = p, e[5] = u, e[6] = c.viewWhileOpened, e[7] = T) : T = e[7];
  const I = T,
    A = FAp(!1);
  let P;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (P = () => {
    A.current = !0;
  }, e[8] = P) : P = e[8];
  const M = P;
  let N, O;
  e[9] !== s ? (N = () => {
    s || (A.current = !1);
  }, O = [s], e[9] = s, e[10] = N, e[11] = O) : (N = e[10], O = e[11]), bNa(N, O);
  let U = null,
    j,
    $;
  e: switch (g.kind) {
    case "model":
      {
        let Y;
        e[12] !== g ? (Y = LD(h9S, {
          view: g
        }), e[12] = g, e[13] = Y) : Y = e[13], U = Y;
        let Q;
        e[14] !== g.model ? (Q = AHt(g.model), e[14] = g.model, e[15] = Q) : Q = e[15], j = Q, $ = `${g.model.name} parameters`;
        break e;
      }
    case "auto":
      {
        let Y;
        e[16] !== g.subtitle ? (Y = g.subtitle === void 0 ? null : LD("div", {
          "data-testid": "selected-auto-description",
          className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
          children: g.subtitle
        }), e[16] = g.subtitle, e[17] = Y) : Y = e[17], U = Y;
        let Q;
        e[18] !== g.titleMarkdown ? (Q = LD(V6, {
          stylexStyles: HAp.markdownCaption,
          children: g.titleMarkdown
        }), e[18] = g.titleMarkdown, e[19] = Q) : Q = e[19], j = Q, $ = "Auto";
        break e;
      }
    case "fallback":
      {
        j = S === void 0 ? void 0 : AHt(S), $ = d.modelSelection;
        break e;
      }
    default:
      return g;
  }
  const H = n?.["aria-label"] ?? $,
    W = n?.width ?? k,
    z = n === void 0 ? k : n.width;
  let K;
  e[20] !== U || e[21] !== j || e[22] !== h || e[23] !== r || e[24] !== w || e[25] !== I || e[26] !== M || e[27] !== k || e[28] !== l || e[29] !== n || e[30] !== S ? (K = n === void 0 ? NGr(OAp, {
    children: [U, U === null ? null : LD(mn.Separator, {}), I === "routed-model" ? LD(G4S, {
      open: h.modelSelectionOpen ?? !1,
      onOpenChange: yNa(h.keepModelSelectionOpenOnHoverOut === !0, Y => h.onModelSelectionOpenChange?.(Y)),
      caption: j,
      hostControls: r,
      focusRef: l,
      focusFirstRowOnMountRef: A,
      width: k,
      maxHeight: w
    }) : LD(a9S, {
      caption: j,
      selectedModel: S,
      focusRef: l,
      hostControls: r,
      width: k,
      maxHeight: w,
      onEnterRoutedModelView: M
    })]
  }) : n.trapFocus === !0 ? LD("div", {
    onKeyDown: d9S,
    children: n.content
  }) : n.content, e[20] = U, e[21] = j, e[22] = h, e[23] = r, e[24] = w, e[25] = I, e[26] = M, e[27] = k, e[28] = l, e[29] = n, e[30] = S, e[31] = K) : K = e[31];
  let G;
  return e[32] !== a || e[33] !== o || e[34] !== z || e[35] !== K || e[36] !== H || e[37] !== W ? (G = LD("div", {
    onClick: Q3S,
    className: "ui-jp7ctv",
    children: LD(mn.Content, {
      ref: _,
      "aria-label": H,
      placement: o,
      offset: a,
      minWidth: W,
      maxWidth: z,
      children: K
    })
  }), e[32] = a, e[33] = o, e[34] = z, e[35] = K, e[36] = H, e[37] = W, e[38] = G) : G = e[38], G;
}
function h9S(t) {
  const e = vCn(22),
    {
      view: n
    } = t,
    {
      contentConfiguration: i
    } = zS(),
    r = d3a(n.model.name);
  let s, o;
  if (e[0] !== i || e[1] !== r || e[2] !== n.model.name || e[3] !== n.model.parameterDefinitions || e[4] !== n.parameters) {
    const l = ryi(n.model.parameterDefinitions);
    let c;
    e[7] !== n.parameters ? (c = g => n.parameters.find(_ => _.id === g)?.value, e[7] = n.parameters, e[8] = c) : c = e[8];
    const u = c;
    let d;
    e[9] !== r ? (d = (g, _) => r({
      parameterId: g,
      value: _
    }), e[9] = r, e[10] = d) : d = e[10];
    const h = d;
    let p;
    e[11] !== h || e[12] !== u ? (p = g => {
      const {
        isEnabled: _,
        nextValue: b,
        isBlocked: y,
        paramTooltip: S
      } = iIp(g, u(g.id));
      return LD(mn.SwitchItem, {
        checked: _,
        disabled: y,
        onChange: () => h(g.id, b),
        tooltip: S === void 0 ? void 0 : () => LD(V6, {
          children: S
        }),
        children: g.name
      }, g.id);
    }, e[11] = h, e[12] = u, e[13] = p) : p = e[13], s = l.filter(m9S).map(p);
    let f;
    e[14] !== h || e[15] !== i || e[16] !== u || e[17] !== n.model.name ? (f = g => LD(n6S, {
      modelId: n.model.name,
      parameter: g,
      currentValue: u(g.id),
      onValueChange: _ => h(g.id, _),
      open: i.openParameterFlyoutId === g.id,
      onOpenChange: yNa(i.openParameterFlyoutId === g.id && i.keepParameterFlyoutOpenOnHoverOut === !0, _ => i.onParameterFlyoutOpenChange?.(g.id, _))
    }, g.id), e[14] = h, e[15] = i, e[16] = u, e[17] = n.model.name, e[18] = f) : f = e[18], o = l.filter(p9S).map(f), e[0] = i, e[1] = r, e[2] = n.model.name, e[3] = n.model.parameterDefinitions, e[4] = n.parameters, e[5] = s, e[6] = o;
  } else s = e[5], o = e[6];
  let a;
  return e[19] !== s || e[20] !== o ? (a = NGr(OAp, {
    children: [s, o]
  }), e[19] = s, e[20] = o, e[21] = a) : a = e[21], a;
}
function p9S(t) {
  return t.kind === "enum";
}
function m9S(t) {
  return t.kind === "boolean";
}
var $Ap,
  HAp,
  SNa,
  WAp,
  GAp,
  qAp,
  zAp = L({
    "CompactModelPickerContent.js"() {
      "use strict";

      E(), Fkn(), JCp(), pWr(), Xz(), eFe(), vWr(), z5e(), B4S(), K4S(), UWr(), WWr(), DGr(), tCn(), vae(), x3a(), _Na(), C_e(), mNa(), n$(), $Ap = 72, HAp = {
        markdownCaption: {
          kMwMTN: "ui-4b2ntj",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        }
      }, SNa = e9S(null), WAp = new Set(["add-models", "show-all-models", "other-models"]), GAp = [], qAp = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
    }
  });
import { jsx as f9S, jsxs as g9S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as v9S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function VAp(t) {
  const e = v9S(13),
    {
      trigger: n,
      children: i,
      keepOpenOnHoverOut: r,
      open: s,
      onOpenChange: o,
      onPointerEnter: a,
      contentKey: l,
      maxHeight: c,
      width: u
    } = t,
    {
      labels: d
    } = zS();
  let h;
  e[0] !== i || e[1] !== l || e[2] !== d.modelSelection || e[3] !== c || e[4] !== a || e[5] !== u ? (h = f9S(Cl.SubMenuContent, {
    "aria-label": d.modelSelection,
    "data-testid": "selected-model-list-submenu",
    keepSearchFocus: !0,
    onPointerEnter: a,
    maxHeight: c,
    minWidth: u,
    maxWidth: u,
    children: i
  }, l), e[0] = i, e[1] = l, e[2] = d.modelSelection, e[3] = c, e[4] = a, e[5] = u, e[6] = h) : h = e[6];
  let p;
  return e[7] !== r || e[8] !== o || e[9] !== s || e[10] !== h || e[11] !== n ? (p = g9S(Cl.SubMenu, {
    trigger: "hover",
    keepOpenOnHoverOut: r,
    suppressSiblingPointerGuard: r,
    placement: "right",
    offset: 6,
    virtualFocus: !0,
    open: s,
    onOpenChange: o,
    children: [n, h]
  }), e[7] = r, e[8] = o, e[9] = s, e[10] = h, e[11] = n, e[12] = p) : p = e[12], p;
}
var KAp = L({
  "NestedModelListSubmenu.js"() {
    "use strict";

    E(), Xz(), ZZ();
  }
});
import { jsx as Cst } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _9S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function b9S(t) {
  const e = _9S(39),
    {
      fallback: n,
      menuWidth: i,
      menuMaxHeight: r,
      menuStyle: s,
      keepModelSelectionOpenOnHoverOut: o,
      modelSelectionOpen: a,
      onModelSelectionOpenChange: l,
      onModelParametersPointerEnter: c,
      onModelSelectionPointerEnter: u,
      nestedModelList: d,
      nestedModelListKey: h
    } = t,
    p = vNa(Cl.useContext().isOpen);
  if (p.kind === "fallback") return n;
  let f;
  e[0] !== s ? (f = yr({
    rootClass: "ui-model-picker__menu",
    stylexStyles: s
  }), e[0] = s, e[1] = f) : f = e[1];
  const g = f,
    _ = p.kind === "auto";
  let b;
  e[2] !== _ || e[3] !== p.model || e[4] !== p.titleMarkdown ? (b = _ ? p.titleMarkdown : AHt(p.model), e[2] = _, e[3] = p.model, e[4] = p.titleMarkdown, e[5] = b) : b = e[5];
  const y = b,
    S = _ ? "Auto" : `${p.model.name} parameters`,
    k = _ ? "selected-auto-menu" : "selected-model-parameters-menu";
  let w;
  e[6] !== y || e[7] !== _ || e[8] !== p.titleMarkdown ? (w = _ ? Cst(V6, {
    children: p.titleMarkdown
  }) : y, e[6] = y, e[7] = _, e[8] = p.titleMarkdown, e[9] = w) : w = e[9];
  let T;
  e[10] !== w ? (T = Cst(MGr, {
    children: w
  }), e[10] = w, e[11] = T) : T = e[11];
  let I;
  e[12] !== y || e[13] !== T ? (I = Cst(Cl.SubMenuTrigger, {
    label: y,
    children: T
  }), e[12] = y, e[13] = T, e[14] = I) : I = e[14];
  let A;
  e[15] !== o || e[16] !== r || e[17] !== i || e[18] !== a || e[19] !== d || e[20] !== h || e[21] !== l || e[22] !== u || e[23] !== I ? (A = Cst(Cl.Section, {
    title: "Model",
    noDivider: !0,
    children: Cst(VAp, {
      keepOpenOnHoverOut: o,
      open: a,
      onOpenChange: l,
      onPointerEnter: u,
      contentKey: h,
      maxHeight: r,
      width: i,
      trigger: I,
      children: d
    })
  }), e[15] = o, e[16] = r, e[17] = i, e[18] = a, e[19] = d, e[20] = h, e[21] = l, e[22] = u, e[23] = I, e[24] = A) : A = e[24];
  let P;
  e[25] !== _ || e[26] !== p.model || e[27] !== p.parameters || e[28] !== p.subtitle ? (P = _ ? p.subtitle === void 0 ? null : Cst(Cl.Section, {
    noDivider: !0,
    rootStyle: YAp.description,
    children: Cst("div", {
      "data-testid": "selected-auto-description",
      children: p.subtitle
    })
  }) : Cst(cIp, {
    model: p.model,
    parameters: p.parameters
  }), e[25] = _, e[26] = p.model, e[27] = p.parameters, e[28] = p.subtitle, e[29] = P) : P = e[29];
  let M;
  return e[30] !== g.className || e[31] !== g.style || e[32] !== i || e[33] !== c || e[34] !== S || e[35] !== k || e[36] !== A || e[37] !== P ? (M = Cst(Cl.Content, {
    "aria-label": S,
    className: g.className,
    style: g.style,
    "data-testid": k,
    maxHeight: "100vh",
    minWidth: i,
    maxWidth: i,
    onBodyPointerEnter: c,
    footer: A,
    children: P
  }), e[30] = g.className, e[31] = g.style, e[32] = i, e[33] = c, e[34] = S, e[35] = k, e[36] = A, e[37] = P, e[38] = M) : M = e[38], M;
}
var YAp,
  y9S = L({
    "SelectedModelParametersMenuContent.js"() {
      "use strict";

      E(), z5e(), DGr(), uIp(), vae(), KAp(), _Na(), ZZ(), Zu(), YAp = {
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
import { jsx as hyi, jsxs as XAp, Fragment as S9S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as k9S } from "./react-runtime/react/esm-compiler-runtime-production.js";