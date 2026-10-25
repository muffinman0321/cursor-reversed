function Pwv(e) {
  const t = y_u(26),
    {
      openParameterFlyoutId: n,
      keepParameterFlyoutOpenOnHoverOut: i,
      onParameterFlyoutOpenChange: r,
      onParameterFlyoutPointerEnter: s,
      view: o
    } = e,
    a = o9s(o.model.name);
  let c, l;
  if (t[0] !== a || t[1] !== i || t[2] !== r || t[3] !== s || t[4] !== n || t[5] !== o.model.name || t[6] !== o.model.parameterDefinitions || t[7] !== o.parameters) {
    const h = cRn(o.model.parameterDefinitions);
    let p;
    t[10] !== o.parameters ? (p = b => o.parameters.find(y => y.id === b)?.value, t[10] = o.parameters, t[11] = p) : p = t[11];
    const g = p;
    let f;
    t[12] !== a || t[13] !== g ? (f = b => q_e(r9s, {
      parameter: b,
      currentValue: g(b.id),
      onValueChange: y => a({
        parameterId: b.id,
        value: y
      })
    }, b.id), t[12] = a, t[13] = g, t[14] = f) : f = t[14], c = h.filter(Nwv).map(f);
    let v;
    t[15] !== a || t[16] !== i || t[17] !== r || t[18] !== s || t[19] !== n || t[20] !== g || t[21] !== o.model.name ? (v = b => q_e(Mwv, {
      modelId: o.model.name,
      parameter: b,
      currentValue: g(b.id),
      onValueChange: y => a({
        parameterId: b.id,
        value: y
      }),
      open: n === b.id,
      keepOpenOnHoverOut: n === b.id && i,
      onOpenChange: y => r(b.id, y),
      onPointerEnter: () => s(b.id)
    }, b.id), t[15] = a, t[16] = i, t[17] = r, t[18] = s, t[19] = n, t[20] = g, t[21] = o.model.name, t[22] = v) : v = t[22], l = h.filter(Lwv).map(v), t[0] = a, t[1] = i, t[2] = r, t[3] = s, t[4] = n, t[5] = o.model.name, t[6] = o.model.parameterDefinitions, t[7] = o.parameters, t[8] = c, t[9] = l;
  } else c = t[8], l = t[9];
  let u;
  return t[23] !== c || t[24] !== l ? (u = __u(b_u, {
    children: [c, l]
  }), t[23] = c, t[24] = l, t[25] = u) : u = t[25], u;
}
function Lwv(e) {
  return e.kind === "enum";
}
function Nwv(e) {
  return e.kind === "boolean";
}
function Owv(e) {
  const t = y_u(42),
    {
      fallback: n,
      menuWidth: i,
      menuMaxHeight: r,
      menuStyle: s,
      keepModelSelectionOpenOnHoverOut: o,
      modelSelectionOpen: a,
      onModelSelectionOpenChange: c,
      openParameterFlyoutId: l,
      keepParameterFlyoutOpenOnHoverOut: u,
      onParameterFlyoutOpenChange: h,
      onParameterFlyoutPointerEnter: p,
      onModelParametersPointerEnter: g,
      onModelSelectionPointerEnter: f,
      nestedModelList: v,
      nestedModelListKey: b
    } = e,
    y = m6s(vl.useContext().isOpen);
  if (y.kind === "fallback") return n;
  const w = y.kind === "auto";
  let E;
  t[0] !== s ? (E = qr({
    rootClass: "ui-model-picker__menu",
    stylexStyles: s
  }), t[0] = s, t[1] = E) : E = t[1];
  const x = E;
  let A;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    className: "ui-4b2ntj ui-uxw1ft ui-euugli ui-b3r6kr ui-lyipyv"
  }, t[2] = A) : A = t[2];
  const M = A;
  let D;
  t[3] !== w || t[4] !== y.model ? (D = w ? void 0 : Qyt(y.model), t[3] = w, t[4] = y.model, t[5] = D) : D = t[5];
  const L = D,
    O = w ? "Auto" : `${y.model.name} parameters`,
    F = w ? "selected-auto-menu" : "selected-model-parameters-submenu-menu";
  let H;
  t[6] !== w || t[7] !== L || t[8] !== y.titleMarkdown ? (H = w ? q_e(R2, {
    stylexStyles: n6i.caption,
    children: y.titleMarkdown
  }) : q_e("span", {
    className: M.className,
    style: M.style,
    title: L,
    "data-testid": "selected-model-parameters-model-caption",
    children: L
  }), t[6] = w, t[7] = L, t[8] = y.titleMarkdown, t[9] = H) : H = t[9];
  let B;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (B = q_e(ki, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), t[10] = B) : B = t[10];
  let G;
  t[11] !== H ? (G = __u(b_u, {
    children: [H, B]
  }), t[11] = H, t[12] = G) : G = t[12];
  let j;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (j = q_e(J9i, {
    children: "Model"
  }), t[13] = j) : j = t[13];
  let q;
  t[14] !== G ? (q = q_e(vl.SubMenuTrigger, {
    label: "Model",
    contentStyle: n6i.modelLabel,
    trailingStyle: n6i.modelValue,
    trailing: G,
    children: j
  }), t[14] = G, t[15] = q) : q = t[15];
  let z;
  t[16] !== o || t[17] !== r || t[18] !== i || t[19] !== a || t[20] !== v || t[21] !== b || t[22] !== c || t[23] !== f || t[24] !== q ? (z = q_e(vl.Section, {
    noDivider: !0,
    children: q_e(m_u, {
      keepOpenOnHoverOut: o,
      open: a,
      onOpenChange: c,
      onPointerEnter: f,
      contentKey: b,
      maxHeight: r,
      width: i,
      trigger: q,
      children: v
    })
  }), t[16] = o, t[17] = r, t[18] = i, t[19] = a, t[20] = v, t[21] = b, t[22] = c, t[23] = f, t[24] = q, t[25] = z) : z = t[25];
  let Y;
  t[26] !== w || t[27] !== u || t[28] !== h || t[29] !== p || t[30] !== l || t[31] !== y ? (Y = w ? y.subtitle === void 0 ? null : q_e("div", {
    "data-testid": "selected-auto-description",
    className: "ui-1xgckd ui-yupq46 ui-1mv37q2 ui-1xc7y5k ui-eaf4i8",
    children: y.subtitle
  }) : q_e(Pwv, {
    view: y,
    openParameterFlyoutId: l,
    keepParameterFlyoutOpenOnHoverOut: u,
    onParameterFlyoutOpenChange: h,
    onParameterFlyoutPointerEnter: p
  }), t[26] = w, t[27] = u, t[28] = h, t[29] = p, t[30] = l, t[31] = y, t[32] = Y) : Y = t[32];
  let Z;
  return t[33] !== x.className || t[34] !== x.style || t[35] !== i || t[36] !== g || t[37] !== z || t[38] !== Y || t[39] !== O || t[40] !== F ? (Z = q_e(vl.Content, {
    "aria-label": O,
    className: x.className,
    style: x.style,
    "data-testid": F,
    maxHeight: "100vh",
    minWidth: i,
    maxWidth: i,
    onBodyPointerEnter: g,
    footer: z,
    children: Y
  }), t[33] = x.className, t[34] = x.style, t[35] = i, t[36] = g, t[37] = z, t[38] = Y, t[39] = O, t[40] = F, t[41] = Z) : Z = t[41], Z;
}
var n6i,
  Fwv = W({
    "SelectedModelParametersSubmenuContent.js"() {
      "use strict";

      I(), w1e(), e6i(), Dwv(), e$t(), UX(), g_u(), g6s(), IG(), yh(), ip(), n6i = {
        caption: {
          kMwMTN: "ui-4b2ntj",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        modelLabel: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          $$css: !0
        },
        modelValue: {
          kmuXW: "ui-s83m0k",
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      };
    }
  });
import { jsx as qde, jsxs as S_u, Fragment as Bwv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kUe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as Uwv, isValidElement as k_u, useContext as b6s, useState as $wv, useRef as Hwv, useLayoutEffect as Wwv } from "./react-runtime/react/esm-index-production.js";
function w_u() {
  return R_u.root;
}
function C_u(e) {
  const t = kUe(6);
  let n, i;
  if (t[0] !== e) {
    n = [], i = [];
    for (const o of Uwv.toArray(e)) k_u(o) && o.type === I_u ? n.push({
      id: o.props.id,
      searchText: o.props.searchText,
      element: o
    }) : k_u(o) && o.type === x_u && i.push(o);
    t[0] = e, t[1] = n, t[2] = i;
  } else n = t[1], i = t[2];
  const r = i.length === 0 ? void 0 : i;
  let s;
  return t[3] !== n || t[4] !== r ? (s = {
    controls: n,
    footer: r
  }, t[3] = n, t[4] = r, t[5] = s) : s = t[5], s;
}
function T_u(e) {
  const t = kUe(8),
    {
      children: n,
      menuWidth: i,
      menuMaxHeight: r
    } = e,
    s = b6s(xJe),
    {
      labels: o
    } = uy();
  if (s !== null) return n;
  const a = i ?? B5i;
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = qr({
    rootClass: "ui-model-picker__menu",
    stylexStyles: w_u()
  }), t[0] = c) : c = t[0];
  const l = c,
    u = r ?? U5i;
  let h;
  return t[1] !== n || t[2] !== o.modelSelection || t[3] !== l.className || t[4] !== l.style || t[5] !== a || t[6] !== u ? (h = qde(vl.Content, {
    "aria-label": o.modelSelection,
    className: l.className,
    style: l.style,
    "data-testid": "model-picker-menu",
    maxHeight: u,
    minWidth: a,
    maxWidth: a,
    children: n
  }), t[1] = n, t[2] = o.modelSelection, t[3] = l.className, t[4] = l.style, t[5] = a, t[6] = u, t[7] = h) : h = t[7], h;
}
function E_u(e) {
  const t = kUe(38),
    {
      children: n,
      effortFirstSubmenu: i,
      rowMode: r
    } = e,
    s = i === void 0 ? !1 : i,
    {
      state: o,
      models: a,
      displayConfiguration: c,
      contentConfiguration: l
    } = uy(),
    {
      searchValue: u
    } = yUe(),
    {
      controls: h,
      footer: p
    } = C_u(n),
    {
      hideAutoToggle: g,
      hideMaxToggle: f,
      hideSearchBar: v,
      hideMultiModelToggle: b,
      onAddModels: y,
      rowMode: w,
      menuWidth: E,
      menuMaxHeight: x
    } = l,
    A = r ?? w;
  let M;
  t[0] !== c || t[1] !== v ? (M = v === !0 || sfv(c), t[0] = c, t[1] = v, t[2] = M) : M = t[2];
  const D = M,
    L = u.trim().length > 0;
  let O;
  if (L) {
    let H;
    t[3] !== h || t[4] !== D || t[5] !== A || t[6] !== s || t[7] !== g || t[8] !== f || t[9] !== b || t[10] !== y ? (H = qde(Ubv, {
      composedControls: h,
      hideAutoToggle: g,
      effortFirstSubmenu: s,
      hideMaxToggle: f,
      hideSearchBar: D,
      hideMultiModelToggle: b,
      onAddModels: y,
      rowMode: A
    }), t[3] = h, t[4] = D, t[5] = A, t[6] = s, t[7] = g, t[8] = f, t[9] = b, t[10] = y, t[11] = H) : H = t[11], O = H;
  } else {
    let H;
    t[12] !== c || t[13] !== s || t[14] !== g || t[15] !== a || t[16] !== o.viewWhileOpened ? (H = rfu({
      viewWhileOpened: o.viewWhileOpened,
      models: a,
      displayConfiguration: c,
      effortFirstSubmenu: s,
      hideAutoToggle: g
    }), t[12] = c, t[13] = s, t[14] = g, t[15] = a, t[16] = o.viewWhileOpened, t[17] = H) : H = t[17];
    const B = H;
    e: switch (B) {
      case "routed-model":
        {
          let G;
          t[18] !== h || t[19] !== D || t[20] !== A || t[21] !== p || t[22] !== g ? (G = qde(Hbv, {
            composedControls: h,
            footer: p,
            hideAutoToggle: g,
            hideSearchBar: D,
            rowMode: A
          }), t[18] = h, t[19] = D, t[20] = A, t[21] = p, t[22] = g, t[23] = G) : G = t[23], O = G;
          break e;
        }
      case "named-model":
        {
          let G;
          t[24] !== h || t[25] !== D || t[26] !== A || t[27] !== s || t[28] !== p || t[29] !== g || t[30] !== f || t[31] !== b || t[32] !== y ? (G = qde($bv, {
            composedControls: h,
            effortFirstSubmenu: s,
            footer: p,
            hideAutoToggle: g,
            hideMaxToggle: f,
            hideSearchBar: D,
            hideMultiModelToggle: b,
            onAddModels: y,
            rowMode: A
          }), t[24] = h, t[25] = D, t[26] = A, t[27] = s, t[28] = p, t[29] = g, t[30] = f, t[31] = b, t[32] = y, t[33] = G) : G = t[33], O = G;
          break e;
        }
      default:
        O = B;
    }
  }
  let F;
  return t[34] !== O || t[35] !== x || t[36] !== E ? (F = qde(T_u, {
    menuWidth: E,
    menuMaxHeight: x,
    children: O
  }), t[34] = O, t[35] = x, t[36] = E, t[37] = F) : F = t[37], F;
}
function y6s(e) {
  const t = kUe(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = qde(E_u, {
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function I_u({
  children: e
}) {
  return e;
}
function x_u({
  children: e
}) {
  return e;
}
function Gwv(e) {
  const t = kUe(27),
    {
      children: n
    } = e,
    {
      contentConfiguration: i,
      labels: r
    } = uy(),
    {
      searchValue: s
    } = yUe(),
    {
      controls: o,
      footer: a
    } = C_u(n);
  let c, l, u, h, p, g, f;
  t[0] !== i.hideSearchBar || t[1] !== i.menuMaxHeight || t[2] !== i.menuWidth || t[3] !== o || t[4] !== r || t[5] !== s ? (l = VX(s), f = o.filter(w => VX(w.searchText).includes(l)), c = T_u, u = i.menuWidth, h = i.menuMaxHeight, t[13] !== i.hideSearchBar || t[14] !== r ? (p = !i.hideSearchBar && qde(vl.SearchInput, {
    placeholder: r.searchPlaceholder
  }), t[13] = i.hideSearchBar, t[14] = r, t[15] = p) : p = t[15], g = f.map(jwv), t[0] = i.hideSearchBar, t[1] = i.menuMaxHeight, t[2] = i.menuWidth, t[3] = o, t[4] = r, t[5] = s, t[6] = c, t[7] = l, t[8] = u, t[9] = h, t[10] = p, t[11] = g, t[12] = f) : (c = t[6], l = t[7], u = t[8], h = t[9], p = t[10], g = t[11], f = t[12]);
  let v;
  t[16] !== r || t[17] !== f.length ? (v = f.length === 0 && qde(vl.EmptyState, {
    children: r.noModelsFound
  }), t[16] = r, t[17] = f.length, t[18] = v) : v = t[18];
  const b = l.length === 0 ? a : null;
  let y;
  return t[19] !== c || t[20] !== u || t[21] !== h || t[22] !== p || t[23] !== g || t[24] !== v || t[25] !== b ? (y = S_u(c, {
    menuWidth: u,
    menuMaxHeight: h,
    children: [p, g, v, b]
  }), t[19] = c, t[20] = u, t[21] = h, t[22] = p, t[23] = g, t[24] = v, t[25] = b, t[26] = y) : y = t[26], y;
}
function jwv(e) {
  return e.element;
}
function A_u(e) {
  const t = kUe(35),
    n = b6s(xJe),
    {
      contentConfiguration: i
    } = uy();
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    kind: "closed"
  }, t[0] = r) : r = t[0];
  const [s, o] = $wv(r),
    a = i.onModelSelectionOpenChange !== void 0,
    c = i.onParameterFlyoutOpenChange !== void 0,
    l = a ? i.modelSelectionOpen ?? !1 : s.kind === "model",
    u = a ? i.keepModelSelectionOpenOnHoverOut ?? !1 : s.kind === "model" && s.sticky,
    h = c ? i.openParameterFlyoutId : s.kind === "parameter" ? s.parameterId : void 0,
    p = c ? i.keepParameterFlyoutOpenOnHoverOut ?? !1 : s.kind === "parameter" && s.sticky;
  let g;
  t[1] !== i ? (g = Y => {
    if (i.onModelSelectionOpenChange !== void 0) {
      i.onModelSelectionOpenChange(Y);
      return;
    }
    o(Z => Y ? Z.kind === "model" ? Z : {
      kind: "model",
      sticky: !1
    } : Z.kind === "model" ? {
      kind: "closed"
    } : Z);
  }, t[1] = i, t[2] = g) : g = t[2];
  const f = g;
  let v;
  t[3] !== i ? (v = () => {
    if (i.onModelSelectionPointerEnter !== void 0) {
      i.onModelSelectionPointerEnter();
      return;
    }
    o(qwv);
  }, t[3] = i, t[4] = v) : v = t[4];
  const b = v;
  let y;
  t[5] !== i ? (y = () => {
    if (i.onModelParametersPointerEnter !== void 0) {
      i.onModelParametersPointerEnter();
      return;
    }
    o(Vwv);
  }, t[5] = i, t[6] = y) : y = t[6];
  const w = y;
  let E;
  t[7] !== i ? (E = (Y, Z) => {
    if (i.onParameterFlyoutOpenChange !== void 0) {
      i.onParameterFlyoutOpenChange(Y, Z);
      return;
    }
    o(X => Z ? X.kind === "parameter" && X.parameterId === Y ? X : {
      kind: "parameter",
      parameterId: Y,
      sticky: !1
    } : X.kind === "parameter" && X.parameterId === Y ? {
      kind: "closed"
    } : X);
  }, t[7] = i, t[8] = E) : E = t[8];
  const x = E;
  let A;
  t[9] !== i ? (A = Y => {
    if (i.onParameterFlyoutPointerEnter !== void 0) {
      i.onParameterFlyoutPointerEnter(Y);
      return;
    }
    o(Z => Z.kind === "parameter" && Z.parameterId === Y && !Z.sticky ? {
      ...Z,
      sticky: !0
    } : Z);
  }, t[9] = i, t[10] = A) : A = t[10];
  const M = A;
  let D;
  t[11] !== e ? (D = qde(y6s, {
    children: e
  }), t[11] = e, t[12] = D) : D = t[12];
  const L = D,
    O = n !== null,
    F = i.menuWidth ?? B5i,
    H = i.menuMaxHeight ?? U5i;
  let B;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (B = w_u(), t[13] = B) : B = t[13];
  let G;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (G = qde(Ywv, {}), t[14] = G) : G = t[14];
  let j;
  t[15] !== e ? (j = S_u(Bwv, {
    children: [G, qde(E_u, {
      effortFirstSubmenu: !0,
      rowMode: "no-options",
      children: e
    })]
  }), t[15] = e, t[16] = j) : j = t[16];
  let q;
  t[17] !== w || t[18] !== f || t[19] !== b || t[20] !== x || t[21] !== M || t[22] !== u || t[23] !== p || t[24] !== l || t[25] !== h || t[26] !== L || t[27] !== j || t[28] !== F || t[29] !== H ? (q = {
    fallback: L,
    menuWidth: F,
    menuMaxHeight: H,
    menuStyle: B,
    keepModelSelectionOpenOnHoverOut: u,
    modelSelectionOpen: l,
    onModelSelectionOpenChange: f,
    openParameterFlyoutId: h,
    keepParameterFlyoutOpenOnHoverOut: p,
    onParameterFlyoutOpenChange: x,
    onParameterFlyoutPointerEnter: M,
    onModelParametersPointerEnter: w,
    onModelSelectionPointerEnter: b,
    nestedModelList: j
  }, t[17] = w, t[18] = f, t[19] = b, t[20] = x, t[21] = M, t[22] = u, t[23] = p, t[24] = l, t[25] = h, t[26] = L, t[27] = j, t[28] = F, t[29] = H, t[30] = q) : q = t[30];
  let z;
  return t[31] !== L || t[32] !== q || t[33] !== O ? (z = {
    insideSubmenu: O,
    passthroughContent: L,
    contentProps: q
  }, t[31] = L, t[32] = q, t[33] = O, t[34] = z) : z = t[34], z;
}
function Vwv(e) {
  return e.kind === "model" && !e.sticky ? {
    kind: "closed"
  } : e;
}
function qwv(e) {
  return e.kind === "model" && !e.sticky ? {
    kind: "model",
    sticky: !0
  } : e;
}
function zwv(e) {
  const t = kUe(4),
    {
      children: n
    } = e,
    i = A_u(n);
  let r;
  return t[0] !== i.contentProps || t[1] !== i.insideSubmenu || t[2] !== i.passthroughContent ? (r = i.insideSubmenu ? i.passthroughContent : qde(Iwv, {
    ...i.contentProps
  }), t[0] = i.contentProps, t[1] = i.insideSubmenu, t[2] = i.passthroughContent, t[3] = r) : r = t[3], r;
}
function Kwv(e) {
  const t = kUe(4),
    {
      children: n
    } = e,
    i = A_u(n);
  let r;
  return t[0] !== i.contentProps || t[1] !== i.insideSubmenu || t[2] !== i.passthroughContent ? (r = i.insideSubmenu ? i.passthroughContent : qde(Owv, {
    ...i.contentProps
  }), t[0] = i.contentProps, t[1] = i.insideSubmenu, t[2] = i.passthroughContent, t[3] = r) : r = t[3], r;
}
function Ywv() {
  const e = kUe(4),
    t = b6s(xJe),
    n = t?.isMounted ?? !1,
    i = t?.searchInputRef,
    r = Hwv(!1);
  let s, o;
  return e[0] !== n || e[1] !== i ? (s = () => {
    if (!i) return;
    const a = r.current;
    if (r.current = n, !a && n) {
      const c = () => {
        const l = i.current;
        l && document.activeElement !== l && l.focus({
          preventScroll: !0
        });
      };
      requestAnimationFrame(() => {
        requestAnimationFrame(c);
      });
    }
  }, o = [n, i], e[0] = n, e[1] = i, e[2] = s, e[3] = o) : (s = e[2], o = e[3]), Wwv(s, o), null;
}
var R_u,
  Xwv = W({
    "ModelPickerContent.js"() {
      "use strict";

      I(), $5i(), d8(), LPe(), G7t(), w9s(), xwv(), Fwv(), nRn(), yh(), IG(), AJe(), R_u = {
        root: {
          kcJrgF: "ui-lfarnw",
          kVlHPT: "ui-auhbfc",
          $$css: !0
        }
      };
    }
  });
import { jsx as OPe, jsxs as Zwv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as M_u } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as D_u, useState as Qwv } from "./react-runtime/react/esm-index-production.js";
function P_u() {
  return i6i.root;
}
function L_u(e) {
  return e === "prompt" ? i6i.prompt : e === "input-shell" ? i6i.inputShell : !1;
}
function N_u() {
  return M1e.nonSelectableLabel;
}
function Jwv(e, t) {
  if (!e.startsWith(`${t} `) || /[<>]/.test(e)) return;
  const n = e.slice(t.length + 1).trim();
  return n.length === 0 ? void 0 : {
    name: t,
    detail: n
  };
}
function eCv(e, t, n) {
  if (e.selections.length === 0) return "Select model";
  const i = e.selections.reduce((s, o) => s + (o.count ?? 1), 0);
  return i <= 1 ? n ? Zxn(e.selections[0], t) : B3i(e.selections[0], t, e.maxMode) : `${n ? Zxn(e.selections[0], t) : B3i(e.selections[0], t, e.maxMode)} + ${i - 1}`;
}
var i6i,
  M1e,
  O_u,
  S6s,
  F_u,
  B_u = W({
    "ModelPickerTrigger.js"() {
      "use strict";

      I(), d8(), w1e(), UX(), yh(), ip(), pw(), C2(), i6i = {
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
      }, M1e = {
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
      }, O_u = {
        p: M1e.markdownLabelParagraph
      }, S6s = D_u(function (t) {
        const n = M_u(5),
          {
            displayName: i,
            inheritColor: r
          } = t,
          o = (r === void 0 ? !1 : r) && M1e.markdownInheritColor;
        let a;
        n[0] !== o ? (a = [M1e.nonSelectableLabel, M1e.markdownFill, o], n[0] = o, n[1] = a) : a = n[1];
        let c;
        return n[2] !== i || n[3] !== a ? (c = OPe(R2, {
          singleLine: !0,
          generatedChildStyles: O_u,
          stylexStyles: a,
          children: i
        }), n[2] = i, n[3] = a, n[4] = c) : c = n[4], c;
      }), F_u = D_u(function (t) {
        const n = M_u(61),
          {
            displayName: i,
            buttonVariant: r,
            size: s,
            rounded: o,
            appearance: a,
            showChevron: c,
            splitVariantDetail: l,
            chevronSize: u,
            triggerProps: h,
            triggerStyle: p,
            triggerTextStyle: g,
            ref: f,
            useBaseModelDisplayName: v,
            tooltipTitle: b,
            tooltipShortcut: y,
            tooltipShortcutRows: w,
            tooltipPlacement: E
          } = t,
          x = r === void 0 ? "ghost" : r,
          A = s === void 0 ? "sm" : s,
          M = a === void 0 ? "default" : a,
          D = c === void 0 ? !0 : c,
          L = l === void 0 ? !1 : l,
          O = u === void 0 ? 9 : u,
          F = v === void 0 ? !1 : v,
          H = E === void 0 ? "bottom" : E,
          B = nfv();
        let G, j;
        n[0] !== B || n[1] !== i || n[2] !== L || n[3] !== F ? (i !== void 0 ? G = i : B ? G = eCv(B.state, B.models, F) : G = "Select model", j = L && B !== null && B.state.selections.length > 0 ? Jwv(G, Zxn(B.state.selections[0], B.models)) : void 0, n[0] = B, n[1] = i, n[2] = L, n[3] = F, n[4] = G, n[5] = j) : (G = n[4], j = n[5]);
        const q = j,
          Y = (q ? G : void 0) ?? G,
          Z = typeof h?.["aria-label"] == "string" && h["aria-label"].length > 0 ? h["aria-label"] : Y === "Select model" ? Y : `${Y}, select model`,
          X = p != null && p !== !1;
        let K;
        n[6] !== M ? (K = L_u(M), n[6] = M, n[7] = K) : K = n[7];
        const Q = K;
        let te;
        n[8] !== X ? (te = qr({
          rootClass: "ui-model-picker__trigger",
          stylexStyles: X ? !1 : P_u()
        }), n[8] = X, n[9] = te) : te = n[9];
        const ee = te,
          ne = M === "input-shell" && M1e.textInputShell;
        let oe;
        n[10] !== ne || n[11] !== g ? (oe = qr({
          rootClass: "ui-model-picker__trigger-text",
          stylexStyles: [M1e.text, ne, g]
        }), n[10] = ne, n[11] = g, n[12] = oe) : oe = n[12];
        const ce = oe,
          le = M === "input-shell" && M1e.chevronInputShell;
        let ue;
        n[13] !== le ? (ue = qr({
          rootClass: "ui-model-picker__trigger-chevron",
          stylexStyles: [M1e.chevron, le]
        }), n[13] = le, n[14] = ue) : ue = n[14];
        const de = ue;
        let pe;
        n[15] === Symbol.for("react.memo_cache_sentinel") ? (pe = qr({
          rootClass: "ui-model-picker__trigger-variant-suffix",
          stylexStyles: M1e.variantSuffix
        }), n[15] = pe) : pe = n[15];
        const fe = pe,
          [me, Ce] = Qwv(!1),
          ye = h?.onPointerMove,
          ke = h?.onPointerLeave;
        let Re;
        n[16] !== ye ? (Re = at => {
          ye?.(at), Ce(!0);
        }, n[16] = ye, n[17] = Re) : Re = n[17];
        const Ne = Re;
        let Ke;
        n[18] !== ke ? (Ke = at => {
          ke?.(at), Ce(!1);
        }, n[18] = ke, n[19] = Ke) : Ke = n[19];
        const qe = Ke;
        let je;
        n[20] !== Q || n[21] !== X || n[22] !== p ? (je = X ? [P_u(), Q, p] : Q, n[20] = Q, n[21] = X, n[22] = p, n[23] = je) : je = n[23];
        const it = me ? !0 : void 0,
          Ge = q?.name ?? G,
          Xe = q?.name ?? G;
        let Be;
        n[24] !== Ge || n[25] !== Xe ? (Be = OPe(S6s, {
          displayName: Xe,
          inheritColor: !0
        }, Ge), n[24] = Ge, n[25] = Xe, n[26] = Be) : Be = n[26];
        let dt;
        n[27] !== Be || n[28] !== ce.className || n[29] !== ce.style ? (dt = OPe("span", {
          className: ce.className,
          style: ce.style,
          children: Be
        }), n[27] = Be, n[28] = ce.className, n[29] = ce.style, n[30] = dt) : dt = n[30];
        let et;
        n[31] !== q ? (et = q && OPe("span", {
          className: fe.className,
          style: fe.style,
          children: OPe(S6s, {
            displayName: q.detail
          }, q.detail)
        }), n[31] = q, n[32] = et) : et = n[32];
        let Qe;
        n[33] !== de || n[34] !== O || n[35] !== D ? (Qe = D && OPe(ki, {
          name: "chevron-down",
          size: O,
          className: de.className,
          style: de.style
        }), n[33] = de, n[34] = O, n[35] = D, n[36] = Qe) : Qe = n[36];
        let lt;
        n[37] !== x || n[38] !== qe || n[39] !== Ne || n[40] !== f || n[41] !== o || n[42] !== A || n[43] !== je || n[44] !== it || n[45] !== dt || n[46] !== et || n[47] !== Qe || n[48] !== Z || n[49] !== ee.className || n[50] !== ee.style || n[51] !== h ? (lt = Zwv(Sr, {
          ref: f,
          variant: x,
          size: A,
          rounded: o,
          rootStyle: je,
          className: ee.className,
          style: ee.style,
          ...h,
          "aria-label": Z,
          "data-pointer-hover-intent": it,
          onPointerLeave: qe,
          onPointerMove: Ne,
          children: [dt, et, Qe]
        }), n[37] = x, n[38] = qe, n[39] = Ne, n[40] = f, n[41] = o, n[42] = A, n[43] = je, n[44] = it, n[45] = dt, n[46] = et, n[47] = Qe, n[48] = Z, n[49] = ee.className, n[50] = ee.style, n[51] = h, n[52] = lt) : lt = n[52];
        const xe = lt;
        if (!b && !y && !w?.length) return xe;
        let rt;
        n[53] !== y || n[54] !== w || n[55] !== b ? (rt = w?.length ? OPe(cy, {
          shortcutRows: w,
          title: b
        }) : y ? OPe(cy, {
          shortcut: y,
          title: b
        }) : OPe(cy, {
          title: b
        }), n[53] = y, n[54] = w, n[55] = b, n[56] = rt) : rt = n[56];
        const Ue = rt;
        let mt;
        return n[57] !== Ue || n[58] !== H || n[59] !== xe ? (mt = OPe(Zh, {
          content: Ue,
          offset: 6,
          placement: H,
          sameAxisOnly: !0,
          children: xe
        }), n[57] = Ue, n[58] = H, n[59] = xe, n[60] = mt) : mt = n[60], mt;
      });
    }
  });
function k6s(e) {
  const t = e.parameterType?.enumParameter?.values;
  if (t !== void 0) return t.filter(i => !B7t(i)).length;
  const n = e.parameterType?.booleanParameter?.values;
  return n !== void 0 ? n.filter(i => !B7t(i)).length : 0;
}
function tCv(e) {
  return e.parameterDefinitions.some(t => k6s(t) > 1);
}
function nCv(e) {
  return e.length > 1 ? !0 : e.length === 0 ? !1 : tCv(e[0]);
}
function U_u(e, t) {
  const n = V5i(e);
  if (n !== void 0 && !nCv(t)) return n;
}
var $_u = W({
  "pickerChoices.js"() {
    "use strict";

    I(), LPe(), a5s();
  }
});
import { jsx as ite, jsxs as H_u } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $St } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as iCv, useRef as D1e, useEffect as r6i, useLayoutEffect as rCv, useState as w6s, useImperativeHandle as sCv, forwardRef as oCv } from "./react-runtime/react/esm-index-production.js";
function aCv(e, t) {
  if (!e) return {
    shouldDisableMultiModel: !1,
    shouldEnableAuto: !1
  };
  const n = t.reduce((i, r) => i + (r.count ?? 1), 0);
  return {
    shouldDisableMultiModel: n <= 1,
    shouldEnableAuto: n === 0
  };
}
function cCv({
  children: e,
  models: t = [],
  initialSelections: n = [],
  initialAutoMode: i,
  initialMaxMode: r = !1,
  initialMultiModelMode: s,
  preventCloseRef: o,
  compactRoot: a,
  ...c
}) {
  const l = iCv(() => n.length > 0 || !i ? n : [{
      modelId: "default",
      count: 1,
      parameters: []
    }], [n, i]),
    u = l.length > 1 || l.some(v => (v.count ?? 1) > 1),
    h = D1e(s ?? u),
    p = D1e(!1),
    g = o ?? p,
    f = {
      selections: l,
      maxMode: r,
      multiModelMode: s ?? h.current
    };
  return ite(ifv, {
    ...c,
    models: t,
    initialState: f,
    preventCloseRef: g,
    children: a ?? e
  });
}
function W_u(e) {
  const t = $St(17),
    {
      isOpen: n,
      isMounted: i,
      onClose: r,
      notifyCloseOnTeardown: s
    } = e,
    {
      state: o,
      setAutoMode: a,
      beginPickerSession: c,
      setMultiModelMode: l
    } = uy(),
    u = D1e(n),
    h = D1e(i),
    p = D1e(!1),
    g = D1e(!1),
    f = D1e(!1);
  let v, b;
  t[0] !== n || t[1] !== s || t[2] !== r || t[3] !== o.multiModelMode || t[4] !== o.selections ? (v = () => {
    const M = u.current;
    if (u.current = n, !M && n && (p.current = !1, g.current = !1, f.current = !1), M && !n) {
      const D = aCv(o.multiModelMode, o.selections);
      p.current = D.shouldDisableMultiModel, g.current = D.shouldEnableAuto, s ? f.current = !0 : r?.();
    }
  }, b = [n, s, r, o.multiModelMode, o.selections], t[0] = n, t[1] = s, t[2] = r, t[3] = o.multiModelMode, t[4] = o.selections, t[5] = v, t[6] = b) : (v = t[5], b = t[6]), r6i(v, b);
  const y = D1e(!1);
  let w, E;
  t[7] !== c || t[8] !== n ? (w = () => {
    const M = y.current;
    y.current = n, !M && n && c();
  }, E = [n, c], t[7] = c, t[8] = n, t[9] = w, t[10] = E) : (w = t[9], E = t[10]), rCv(w, E);
  let x, A;
  return t[11] !== i || t[12] !== r || t[13] !== a || t[14] !== l ? (x = () => {
    const M = h.current;
    h.current = i, M && !i && (p.current && (p.current = !1, l(!1)), g.current && (g.current = !1, a(!0)), f.current && (f.current = !1, r?.()));
  }, A = [i, r, a, l], t[11] = i, t[12] = r, t[13] = a, t[14] = l, t[15] = x, t[16] = A) : (x = t[15], A = t[16]), r6i(x, A), null;
}
function lCv(e) {
  const t = $St(3),
    {
      isMounted: n
    } = yUe();
  let i;
  return t[0] !== n || t[1] !== e ? (i = ite(W_u, {
    ...e,
    isMounted: n
  }), t[0] = n, t[1] = e, t[2] = i) : i = t[2], i;
}
function G_u(e) {
  const t = $St(19),
    {
      trigger: n,
      useBaseModelDisplayNameInTrigger: i,
      showChevronInTrigger: r,
      splitVariantDetailInTrigger: s,
      triggerSize: o,
      triggerAppearance: a,
      triggerStyle: c,
      triggerTextStyle: l,
      tooltipTitle: u,
      tooltipShortcut: h,
      tooltipShortcutRows: p,
      tooltipPlacement: g,
      triggerProps: f
    } = e,
    {
      state: v,
      models: b
    } = uy();
  if (typeof n == "function") {
    let w;
    return t[0] !== b || t[1] !== v.maxMode || t[2] !== v.selections || t[3] !== n || t[4] !== f ? (w = n({
      selections: v.selections,
      autoMode: xSt(v.selections),
      isMaxMode: v.maxMode,
      models: b,
      triggerProps: f
    }), t[0] = b, t[1] = v.maxMode, t[2] = v.selections, t[3] = n, t[4] = f, t[5] = w) : w = t[5], w;
  }
  if (n) return n;
  let y;
  return t[6] !== r || t[7] !== s || t[8] !== g || t[9] !== h || t[10] !== p || t[11] !== u || t[12] !== a || t[13] !== f || t[14] !== o || t[15] !== c || t[16] !== l || t[17] !== i ? (y = ite(F_u, {
    appearance: a,
    triggerStyle: c,
    triggerTextStyle: l,
    triggerProps: f,
    size: o,
    tooltipPlacement: g,
    tooltipShortcut: h,
    tooltipShortcutRows: p,
    tooltipTitle: u,
    useBaseModelDisplayName: i,
    showChevron: r,
    splitVariantDetail: s
  }), t[6] = r, t[7] = s, t[8] = g, t[9] = h, t[10] = p, t[11] = u, t[12] = a, t[13] = f, t[14] = o, t[15] = c, t[16] = l, t[17] = i, t[18] = y) : y = t[18], y;
}
function uCv(e) {
  const t = $St(5),
    {
      getTriggerProps: n
    } = vl.useContext();
  let i;
  t[0] !== n ? (i = n(), t[0] = n, t[1] = i) : i = t[1];
  let r;
  return t[2] !== e || t[3] !== i ? (r = ite(G_u, {
    ...e,
    triggerProps: i
  }), t[2] = e, t[3] = i, t[4] = r) : r = t[4], r;
}
function dCv(e) {
  const t = $St(6);
  let n, i;
  t[0] !== e ? ({
    options: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  return t[3] !== n || t[4] !== i ? (r = ite(G_u, {
    ...n,
    triggerProps: i
  }), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}