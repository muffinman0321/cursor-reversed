function w9S(t) {
  const e = k9S(31),
    {
      modelId: n,
      parameter: i,
      currentValue: r,
      onValueChange: s,
      open: o,
      keepOpenOnHoverOut: a,
      onOpenChange: l,
      onPointerEnter: c
    } = t;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, e[0] = u) : u = e[0];
  const d = u;
  let h;
  if (e[1] !== r || e[2] !== i.values) {
    let A;
    e[4] !== r ? (A = P => P.value === r, e[4] = r, e[5] = A) : A = e[5], h = i.values.find(A), e[1] = r, e[2] = i.values, e[3] = h;
  } else h = e[3];
  const p = h,
    f = p?.displayName ?? p?.value;
  let g;
  e[6] !== f ? (g = f === void 0 ? null : hyi("span", {
    className: d.className,
    style: d.style,
    children: f
  }), e[6] = f, e[7] = g) : g = e[7];
  let _;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = hyi($t, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), e[8] = _) : _ = e[8];
  let b;
  e[9] !== g ? (b = XAp(S9S, {
    children: [g, _]
  }), e[9] = g, e[10] = b) : b = e[10];
  let y;
  e[11] !== i.name || e[12] !== b ? (y = hyi(Cl.SubMenuTrigger, {
    label: i.name,
    trailing: b,
    children: i.name
  }), e[11] = i.name, e[12] = b, e[13] = y) : y = e[13];
  const S = `${i.name} options`,
    k = `parameter-submenu-${i.id}`;
  let w;
  e[14] !== r || e[15] !== n || e[16] !== s || e[17] !== i.id || e[18] !== i.values ? (w = hyi(u3a, {
    modelId: n,
    parameterId: i.id,
    values: i.values,
    currentValue: r,
    onValueChange: s,
    closeOnSelect: !1
  }), e[14] = r, e[15] = n, e[16] = s, e[17] = i.id, e[18] = i.values, e[19] = w) : w = e[19];
  let T;
  e[20] !== c || e[21] !== S || e[22] !== k || e[23] !== w ? (T = hyi(Cl.SubMenuContent, {
    "aria-label": S,
    "data-testid": k,
    onPointerEnter: c,
    children: w
  }), e[20] = c, e[21] = S, e[22] = k, e[23] = w, e[24] = T) : T = e[24];
  let I;
  return e[25] !== a || e[26] !== l || e[27] !== o || e[28] !== T || e[29] !== y ? (I = XAp(Cl.SubMenu, {
    open: o,
    onOpenChange: l,
    trigger: "hover",
    keepOpenOnHoverOut: a,
    placement: "right",
    offset: 6,
    suppressSiblingPointerGuard: a,
    closeOnSelect: !1,
    children: [y, T]
  }), e[25] = a, e[26] = l, e[27] = o, e[28] = T, e[29] = y, e[30] = I) : I = e[30], I;
}
var C9S = L({
  "EnumParameterSubMenu.js"() {
    "use strict";

    E(), tCn(), xd(), ZZ();
  }
});
import { jsx as B2e, jsxs as QAp, Fragment as ZAp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as JAp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function T9S(t) {
  const e = JAp(26),
    {
      openParameterFlyoutId: n,
      keepParameterFlyoutOpenOnHoverOut: i,
      onParameterFlyoutOpenChange: r,
      onParameterFlyoutPointerEnter: s,
      view: o
    } = t,
    a = d3a(o.model.name);
  let l, c;
  if (e[0] !== a || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== n || e[5] !== o.model.name || e[6] !== o.model.parameterDefinitions || e[7] !== o.parameters) {
    const d = ryi(o.model.parameterDefinitions);
    let h;
    e[10] !== o.parameters ? (h = _ => o.parameters.find(b => b.id === _)?.value, e[10] = o.parameters, e[11] = h) : h = e[11];
    const p = h;
    let f;
    e[12] !== a || e[13] !== p ? (f = _ => B2e(c3a, {
      parameter: _,
      currentValue: p(_.id),
      onValueChange: b => a({
        parameterId: _.id,
        value: b
      })
    }, _.id), e[12] = a, e[13] = p, e[14] = f) : f = e[14], l = d.filter(I9S).map(f);
    let g;
    e[15] !== a || e[16] !== i || e[17] !== r || e[18] !== s || e[19] !== n || e[20] !== p || e[21] !== o.model.name ? (g = _ => B2e(w9S, {
      modelId: o.model.name,
      parameter: _,
      currentValue: p(_.id),
      onValueChange: b => a({
        parameterId: _.id,
        value: b
      }),
      open: n === _.id,
      keepOpenOnHoverOut: n === _.id && i,
      onOpenChange: b => r(_.id, b),
      onPointerEnter: () => s(_.id)
    }, _.id), e[15] = a, e[16] = i, e[17] = r, e[18] = s, e[19] = n, e[20] = p, e[21] = o.model.name, e[22] = g) : g = e[22], c = d.filter(E9S).map(g), e[0] = a, e[1] = i, e[2] = r, e[3] = s, e[4] = n, e[5] = o.model.name, e[6] = o.model.parameterDefinitions, e[7] = o.parameters, e[8] = l, e[9] = c;
  } else l = e[8], c = e[9];
  let u;
  return e[23] !== l || e[24] !== c ? (u = QAp(ZAp, {
    children: [l, c]
  }), e[23] = l, e[24] = c, e[25] = u) : u = e[25], u;
}
function E9S(t) {
  return t.kind === "enum";
}
function I9S(t) {
  return t.kind === "boolean";
}
function x9S(t) {
  const e = JAp(42),
    {
      fallback: n,
      menuWidth: i,
      menuMaxHeight: r,
      menuStyle: s,
      keepModelSelectionOpenOnHoverOut: o,
      modelSelectionOpen: a,
      onModelSelectionOpenChange: l,
      openParameterFlyoutId: c,
      keepParameterFlyoutOpenOnHoverOut: u,
      onParameterFlyoutOpenChange: d,
      onParameterFlyoutPointerEnter: h,
      onModelParametersPointerEnter: p,
      onModelSelectionPointerEnter: f,
      nestedModelList: g,
      nestedModelListKey: _
    } = t,
    b = vNa(Cl.useContext().isOpen);
  if (b.kind === "fallback") return n;
  const y = b.kind === "auto";
  let S;
  e[0] !== s ? (S = yr({
    rootClass: "ui-model-picker__menu",
    stylexStyles: s
  }), e[0] = s, e[1] = S) : S = e[1];
  const k = S;
  let w;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    className: "ui-4b2ntj ui-uxw1ft ui-euugli ui-b3r6kr ui-lyipyv"
  }, e[2] = w) : w = e[2];
  const T = w;
  let I;
  e[3] !== y || e[4] !== b.model ? (I = y ? void 0 : AHt(b.model), e[3] = y, e[4] = b.model, e[5] = I) : I = e[5];
  const A = I,
    P = y ? "Auto" : `${b.model.name} parameters`,
    M = y ? "selected-auto-menu" : "selected-model-parameters-submenu-menu";
  let N;
  e[6] !== y || e[7] !== A || e[8] !== b.titleMarkdown ? (N = y ? B2e(V6, {
    stylexStyles: LGr.caption,
    children: b.titleMarkdown
  }) : B2e("span", {
    className: T.className,
    style: T.style,
    title: A,
    "data-testid": "selected-model-parameters-model-caption",
    children: A
  }), e[6] = y, e[7] = A, e[8] = b.titleMarkdown, e[9] = N) : N = e[9];
  let O;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (O = B2e($t, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), e[10] = O) : O = e[10];
  let U;
  e[11] !== N ? (U = QAp(ZAp, {
    children: [N, O]
  }), e[11] = N, e[12] = U) : U = e[12];
  let j;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (j = B2e(MGr, {
    children: "Model"
  }), e[13] = j) : j = e[13];
  let $;
  e[14] !== U ? ($ = B2e(Cl.SubMenuTrigger, {
    label: "Model",
    contentStyle: LGr.modelLabel,
    trailingStyle: LGr.modelValue,
    trailing: U,
    children: j
  }), e[14] = U, e[15] = $) : $ = e[15];
  let H;
  e[16] !== o || e[17] !== r || e[18] !== i || e[19] !== a || e[20] !== g || e[21] !== _ || e[22] !== l || e[23] !== f || e[24] !== $ ? (H = B2e(Cl.Section, {
    noDivider: !0,
    children: B2e(VAp, {
      keepOpenOnHoverOut: o,
      open: a,
      onOpenChange: l,
      onPointerEnter: f,
      contentKey: _,
      maxHeight: r,
      width: i,
      trigger: $,
      children: g
    })
  }), e[16] = o, e[17] = r, e[18] = i, e[19] = a, e[20] = g, e[21] = _, e[22] = l, e[23] = f, e[24] = $, e[25] = H) : H = e[25];
  let W;
  e[26] !== y || e[27] !== u || e[28] !== d || e[29] !== h || e[30] !== c || e[31] !== b ? (W = y ? b.subtitle === void 0 ? null : B2e("div", {
    "data-testid": "selected-auto-description",
    className: "ui-1xgckd ui-yupq46 ui-1mv37q2 ui-1xc7y5k ui-eaf4i8",
    children: b.subtitle
  }) : B2e(T9S, {
    view: b,
    openParameterFlyoutId: c,
    keepParameterFlyoutOpenOnHoverOut: u,
    onParameterFlyoutOpenChange: d,
    onParameterFlyoutPointerEnter: h
  }), e[26] = y, e[27] = u, e[28] = d, e[29] = h, e[30] = c, e[31] = b, e[32] = W) : W = e[32];
  let z;
  return e[33] !== k.className || e[34] !== k.style || e[35] !== i || e[36] !== p || e[37] !== H || e[38] !== W || e[39] !== P || e[40] !== M ? (z = B2e(Cl.Content, {
    "aria-label": P,
    className: k.className,
    style: k.style,
    "data-testid": M,
    maxHeight: "100vh",
    minWidth: i,
    maxWidth: i,
    onBodyPointerEnter: p,
    footer: H,
    children: W
  }), e[33] = k.className, e[34] = k.style, e[35] = i, e[36] = p, e[37] = H, e[38] = W, e[39] = P, e[40] = M, e[41] = z) : z = e[41], z;
}
var LGr,
  A9S = L({
    "SelectedModelParametersSubmenuContent.js"() {
      "use strict";

      E(), z5e(), DGr(), C9S(), tCn(), vae(), KAp(), _Na(), ZZ(), Zu(), xd(), LGr = {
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
import { jsx as Bwe, jsxs as eRp, Fragment as R9S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Tst } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as P9S, isValidElement as tRp, useContext as kNa, useState as M9S, useRef as D9S, useLayoutEffect as N9S } from "./react-runtime/react/esm-index-production.js";
function nRp() {
  return uRp.root;
}
function iRp(t) {
  const e = Tst(6);
  let n, i;
  if (e[0] !== t) {
    n = [], i = [];
    for (const o of P9S.toArray(t)) tRp(o) && o.type === oRp ? n.push({
      id: o.props.id,
      searchText: o.props.searchText,
      element: o
    }) : tRp(o) && o.type === aRp && i.push(o);
    e[0] = t, e[1] = n, e[2] = i;
  } else n = e[1], i = e[2];
  const r = i.length === 0 ? void 0 : i;
  let s;
  return e[3] !== n || e[4] !== r ? (s = {
    controls: n,
    footer: r
  }, e[3] = n, e[4] = r, e[5] = s) : s = e[5], s;
}
function rRp(t) {
  const e = Tst(8),
    {
      children: n,
      menuWidth: i,
      menuMaxHeight: r
    } = t,
    s = kNa(wst),
    {
      labels: o
    } = zS();
  if (s !== null) return n;
  const a = i ?? dWr;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = yr({
    rootClass: "ui-model-picker__menu",
    stylexStyles: nRp()
  }), e[0] = l) : l = e[0];
  const c = l,
    u = r ?? hWr;
  let d;
  return e[1] !== n || e[2] !== o.modelSelection || e[3] !== c.className || e[4] !== c.style || e[5] !== a || e[6] !== u ? (d = Bwe(Cl.Content, {
    "aria-label": o.modelSelection,
    className: c.className,
    style: c.style,
    "data-testid": "model-picker-menu",
    maxHeight: u,
    minWidth: a,
    maxWidth: a,
    children: n
  }), e[1] = n, e[2] = o.modelSelection, e[3] = c.className, e[4] = c.style, e[5] = a, e[6] = u, e[7] = d) : d = e[7], d;
}
function sRp(t) {
  const e = Tst(38),
    {
      children: n,
      effortFirstSubmenu: i,
      rowMode: r
    } = t,
    s = i === void 0 ? !1 : i,
    {
      state: o,
      models: a,
      displayConfiguration: l,
      contentConfiguration: c
    } = zS(),
    {
      searchValue: u
    } = nFe(),
    {
      controls: d,
      footer: h
    } = iRp(n),
    {
      hideAutoToggle: p,
      hideMaxToggle: f,
      hideSearchBar: g,
      hideMultiModelToggle: _,
      onAddModels: b,
      rowMode: y,
      menuWidth: S,
      menuMaxHeight: k
    } = c,
    w = r ?? y;
  let T;
  e[0] !== l || e[1] !== g ? (T = g === !0 || _Tp(l), e[0] = l, e[1] = g, e[2] = T) : T = e[2];
  const I = T,
    A = u.trim().length > 0;
  let P;
  if (A) {
    let N;
    e[3] !== d || e[4] !== I || e[5] !== w || e[6] !== s || e[7] !== p || e[8] !== f || e[9] !== _ || e[10] !== b ? (N = Bwe(G6S, {
      composedControls: d,
      hideAutoToggle: p,
      effortFirstSubmenu: s,
      hideMaxToggle: f,
      hideSearchBar: I,
      hideMultiModelToggle: _,
      onAddModels: b,
      rowMode: w
    }), e[3] = d, e[4] = I, e[5] = w, e[6] = s, e[7] = p, e[8] = f, e[9] = _, e[10] = b, e[11] = N) : N = e[11], P = N;
  } else {
    let N;
    e[12] !== l || e[13] !== s || e[14] !== p || e[15] !== a || e[16] !== o.viewWhileOpened ? (N = TIp({
      viewWhileOpened: o.viewWhileOpened,
      models: a,
      displayConfiguration: l,
      effortFirstSubmenu: s,
      hideAutoToggle: p
    }), e[12] = l, e[13] = s, e[14] = p, e[15] = a, e[16] = o.viewWhileOpened, e[17] = N) : N = e[17];
    const O = N;
    e: switch (O) {
      case "routed-model":
        {
          let U;
          e[18] !== d || e[19] !== I || e[20] !== w || e[21] !== h || e[22] !== p ? (U = Bwe(z6S, {
            composedControls: d,
            footer: h,
            hideAutoToggle: p,
            hideSearchBar: I,
            rowMode: w
          }), e[18] = d, e[19] = I, e[20] = w, e[21] = h, e[22] = p, e[23] = U) : U = e[23], P = U;
          break e;
        }
      case "named-model":
        {
          let U;
          e[24] !== d || e[25] !== I || e[26] !== w || e[27] !== s || e[28] !== h || e[29] !== p || e[30] !== f || e[31] !== _ || e[32] !== b ? (U = Bwe(q6S, {
            composedControls: d,
            effortFirstSubmenu: s,
            footer: h,
            hideAutoToggle: p,
            hideMaxToggle: f,
            hideSearchBar: I,
            hideMultiModelToggle: _,
            onAddModels: b,
            rowMode: w
          }), e[24] = d, e[25] = I, e[26] = w, e[27] = s, e[28] = h, e[29] = p, e[30] = f, e[31] = _, e[32] = b, e[33] = U) : U = e[33], P = U;
          break e;
        }
      default:
        P = O;
    }
  }
  let M;
  return e[34] !== P || e[35] !== k || e[36] !== S ? (M = Bwe(rRp, {
    menuWidth: S,
    menuMaxHeight: k,
    children: P
  }), e[34] = P, e[35] = k, e[36] = S, e[37] = M) : M = e[37], M;
}
function OGr(t) {
  const e = Tst(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Bwe(sRp, {
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function oRp({
  children: t
}) {
  return t;
}
function aRp({
  children: t
}) {
  return t;
}
function L9S(t) {
  const e = Tst(27),
    {
      children: n
    } = t,
    {
      contentConfiguration: i,
      labels: r
    } = zS(),
    {
      searchValue: s
    } = nFe(),
    {
      controls: o,
      footer: a
    } = iRp(n);
  let l, c, u, d, h, p, f;
  e[0] !== i.hideSearchBar || e[1] !== i.menuMaxHeight || e[2] !== i.menuWidth || e[3] !== o || e[4] !== r || e[5] !== s ? (c = wae(s), f = o.filter(y => wae(y.searchText).includes(c)), l = rRp, u = i.menuWidth, d = i.menuMaxHeight, e[13] !== i.hideSearchBar || e[14] !== r ? (h = !i.hideSearchBar && Bwe(Cl.SearchInput, {
    placeholder: r.searchPlaceholder
  }), e[13] = i.hideSearchBar, e[14] = r, e[15] = h) : h = e[15], p = f.map(O9S), e[0] = i.hideSearchBar, e[1] = i.menuMaxHeight, e[2] = i.menuWidth, e[3] = o, e[4] = r, e[5] = s, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f) : (l = e[6], c = e[7], u = e[8], d = e[9], h = e[10], p = e[11], f = e[12]);
  let g;
  e[16] !== r || e[17] !== f.length ? (g = f.length === 0 && Bwe(Cl.EmptyState, {
    children: r.noModelsFound
  }), e[16] = r, e[17] = f.length, e[18] = g) : g = e[18];
  const _ = c.length === 0 ? a : null;
  let b;
  return e[19] !== l || e[20] !== u || e[21] !== d || e[22] !== h || e[23] !== p || e[24] !== g || e[25] !== _ ? (b = eRp(l, {
    menuWidth: u,
    menuMaxHeight: d,
    children: [h, p, g, _]
  }), e[19] = l, e[20] = u, e[21] = d, e[22] = h, e[23] = p, e[24] = g, e[25] = _, e[26] = b) : b = e[26], b;
}
function O9S(t) {
  return t.element;
}
function lRp(t) {
  const e = Tst(35),
    n = kNa(wst),
    {
      contentConfiguration: i
    } = zS();
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    kind: "closed"
  }, e[0] = r) : r = e[0];
  const [s, o] = M9S(r),
    a = i.onModelSelectionOpenChange !== void 0,
    l = i.onParameterFlyoutOpenChange !== void 0,
    c = a ? i.modelSelectionOpen ?? !1 : s.kind === "model",
    u = a ? i.keepModelSelectionOpenOnHoverOut ?? !1 : s.kind === "model" && s.sticky,
    d = l ? i.openParameterFlyoutId : s.kind === "parameter" ? s.parameterId : void 0,
    h = l ? i.keepParameterFlyoutOpenOnHoverOut ?? !1 : s.kind === "parameter" && s.sticky;
  let p;
  e[1] !== i ? (p = W => {
    if (i.onModelSelectionOpenChange !== void 0) {
      i.onModelSelectionOpenChange(W);
      return;
    }
    o(z => W ? z.kind === "model" ? z : {
      kind: "model",
      sticky: !1
    } : z.kind === "model" ? {
      kind: "closed"
    } : z);
  }, e[1] = i, e[2] = p) : p = e[2];
  const f = p;
  let g;
  e[3] !== i ? (g = () => {
    if (i.onModelSelectionPointerEnter !== void 0) {
      i.onModelSelectionPointerEnter();
      return;
    }
    o(B9S);
  }, e[3] = i, e[4] = g) : g = e[4];
  const _ = g;
  let b;
  e[5] !== i ? (b = () => {
    if (i.onModelParametersPointerEnter !== void 0) {
      i.onModelParametersPointerEnter();
      return;
    }
    o(F9S);
  }, e[5] = i, e[6] = b) : b = e[6];
  const y = b;
  let S;
  e[7] !== i ? (S = (W, z) => {
    if (i.onParameterFlyoutOpenChange !== void 0) {
      i.onParameterFlyoutOpenChange(W, z);
      return;
    }
    o(K => z ? K.kind === "parameter" && K.parameterId === W ? K : {
      kind: "parameter",
      parameterId: W,
      sticky: !1
    } : K.kind === "parameter" && K.parameterId === W ? {
      kind: "closed"
    } : K);
  }, e[7] = i, e[8] = S) : S = e[8];
  const k = S;
  let w;
  e[9] !== i ? (w = W => {
    if (i.onParameterFlyoutPointerEnter !== void 0) {
      i.onParameterFlyoutPointerEnter(W);
      return;
    }
    o(z => z.kind === "parameter" && z.parameterId === W && !z.sticky ? {
      ...z,
      sticky: !0
    } : z);
  }, e[9] = i, e[10] = w) : w = e[10];
  const T = w;
  let I;
  e[11] !== t ? (I = Bwe(OGr, {
    children: t
  }), e[11] = t, e[12] = I) : I = e[12];
  const A = I,
    P = n !== null,
    M = i.menuWidth ?? dWr,
    N = i.menuMaxHeight ?? hWr;
  let O;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (O = nRp(), e[13] = O) : O = e[13];
  let U;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (U = Bwe(cRp, {}), e[14] = U) : U = e[14];
  let j;
  e[15] !== t ? (j = eRp(R9S, {
    children: [U, Bwe(sRp, {
      effortFirstSubmenu: !0,
      rowMode: "no-options",
      children: t
    })]
  }), e[15] = t, e[16] = j) : j = e[16];
  let $;
  e[17] !== y || e[18] !== f || e[19] !== _ || e[20] !== k || e[21] !== T || e[22] !== u || e[23] !== h || e[24] !== c || e[25] !== d || e[26] !== A || e[27] !== j || e[28] !== M || e[29] !== N ? ($ = {
    fallback: A,
    menuWidth: M,
    menuMaxHeight: N,
    menuStyle: O,
    keepModelSelectionOpenOnHoverOut: u,
    modelSelectionOpen: c,
    onModelSelectionOpenChange: f,
    openParameterFlyoutId: d,
    keepParameterFlyoutOpenOnHoverOut: h,
    onParameterFlyoutOpenChange: k,
    onParameterFlyoutPointerEnter: T,
    onModelParametersPointerEnter: y,
    onModelSelectionPointerEnter: _,
    nestedModelList: j
  }, e[17] = y, e[18] = f, e[19] = _, e[20] = k, e[21] = T, e[22] = u, e[23] = h, e[24] = c, e[25] = d, e[26] = A, e[27] = j, e[28] = M, e[29] = N, e[30] = $) : $ = e[30];
  let H;
  return e[31] !== A || e[32] !== $ || e[33] !== P ? (H = {
    insideSubmenu: P,
    passthroughContent: A,
    contentProps: $
  }, e[31] = A, e[32] = $, e[33] = P, e[34] = H) : H = e[34], H;
}
function F9S(t) {
  return t.kind === "model" && !t.sticky ? {
    kind: "closed"
  } : t;
}
function B9S(t) {
  return t.kind === "model" && !t.sticky ? {
    kind: "model",
    sticky: !0
  } : t;
}
function U9S(t) {
  const e = Tst(4),
    {
      children: n
    } = t,
    i = lRp(n);
  let r;
  return e[0] !== i.contentProps || e[1] !== i.insideSubmenu || e[2] !== i.passthroughContent ? (r = i.insideSubmenu ? i.passthroughContent : Bwe(b9S, {
    ...i.contentProps
  }), e[0] = i.contentProps, e[1] = i.insideSubmenu, e[2] = i.passthroughContent, e[3] = r) : r = e[3], r;
}
function j9S(t) {
  const e = Tst(4),
    {
      children: n
    } = t,
    i = lRp(n);
  let r;
  return e[0] !== i.contentProps || e[1] !== i.insideSubmenu || e[2] !== i.passthroughContent ? (r = i.insideSubmenu ? i.passthroughContent : Bwe(x9S, {
    ...i.contentProps
  }), e[0] = i.contentProps, e[1] = i.insideSubmenu, e[2] = i.passthroughContent, e[3] = r) : r = e[3], r;
}
function cRp() {
  const t = Tst(4),
    e = kNa(wst),
    n = e?.isMounted ?? !1,
    i = e?.searchInputRef,
    r = D9S(!1);
  let s, o;
  return t[0] !== n || t[1] !== i ? (s = () => {
    if (!i) return;
    const a = r.current;
    if (r.current = n, !a && n) {
      const l = () => {
        const c = i.current;
        c && document.activeElement !== c && c.focus({
          preventScroll: !0
        });
      };
      requestAnimationFrame(() => {
        requestAnimationFrame(l);
      });
    }
  }, o = [n, i], t[0] = n, t[1] = i, t[2] = s, t[3] = o) : (s = t[2], o = t[3]), N9S(s, o), null;
}
var uRp,
  $9S = L({
    "ModelPickerContent.js"() {
      "use strict";

      E(), pWr(), Xz(), eFe(), $wn(), x3a(), y9S(), A9S(), Xwn(), Zu(), ZZ(), uwt(), uRp = {
        root: {
          kcJrgF: "ui-lfarnw",
          kVlHPT: "ui-auhbfc",
          $$css: !0
        }
      };
    }
  });
import { jsx as AGe, jsxs as H9S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dRp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as hRp, useState as W9S } from "./react-runtime/react/esm-index-production.js";
function pRp() {
  return FGr.root;
}
function wNa(t) {
  return t === "prompt" ? FGr.prompt : t === "input-shell" ? FGr.inputShell : !1;
}
function CNa() {
  return oFe.nonSelectableLabel;
}
function G9S(t, e) {
  if (!t.startsWith(`${e} `) || /[<>]/.test(t)) return;
  const n = t.slice(e.length + 1).trim();
  return n.length === 0 ? void 0 : {
    name: e,
    detail: n
  };
}
function q9S(t, e, n) {
  if (t.selections.length === 0) return "Select model";
  const i = t.selections.reduce((s, o) => s + (o.count ?? 1), 0);
  return i <= 1 ? n ? RHt(t.selections[0], e) : R0n(t.selections[0], e, t.maxMode) : `${n ? RHt(t.selections[0], e) : R0n(t.selections[0], e, t.maxMode)} + ${i - 1}`;
}
var FGr,
  oFe,
  mRp,
  TNa,
  _Cn,
  fRp = L({
    "ModelPickerTrigger.js"() {
      "use strict";

      E(), Xz(), z5e(), vae(), Zu(), xd(), Sw(), tL(), FGr = {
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
      }, oFe = {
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
      }, mRp = {
        p: oFe.markdownLabelParagraph
      }, TNa = hRp(function (e) {
        const n = dRp(5),
          {
            displayName: i,
            inheritColor: r
          } = e,
          o = (r === void 0 ? !1 : r) && oFe.markdownInheritColor;
        let a;
        n[0] !== o ? (a = [oFe.nonSelectableLabel, oFe.markdownFill, o], n[0] = o, n[1] = a) : a = n[1];
        let l;
        return n[2] !== i || n[3] !== a ? (l = AGe(V6, {
          singleLine: !0,
          generatedChildStyles: mRp,
          stylexStyles: a,
          children: i
        }), n[2] = i, n[3] = a, n[4] = l) : l = n[4], l;
      }), _Cn = hRp(function (e) {
        const n = dRp(61),
          {
            displayName: i,
            buttonVariant: r,
            size: s,
            rounded: o,
            appearance: a,
            showChevron: l,
            splitVariantDetail: c,
            chevronSize: u,
            triggerProps: d,
            triggerStyle: h,
            triggerTextStyle: p,
            ref: f,
            useBaseModelDisplayName: g,
            tooltipTitle: _,
            tooltipShortcut: b,
            tooltipShortcutRows: y,
            tooltipPlacement: S
          } = e,
          k = r === void 0 ? "ghost" : r,
          w = s === void 0 ? "sm" : s,
          T = a === void 0 ? "default" : a,
          I = l === void 0 ? !0 : l,
          A = c === void 0 ? !1 : c,
          P = u === void 0 ? 9 : u,
          M = g === void 0 ? !1 : g,
          N = S === void 0 ? "bottom" : S,
          O = aTp();
        let U, j;
        n[0] !== O || n[1] !== i || n[2] !== A || n[3] !== M ? (i !== void 0 ? U = i : O ? U = q9S(O.state, O.models, M) : U = "Select model", j = A && O !== null && O.state.selections.length > 0 ? G9S(U, RHt(O.state.selections[0], O.models)) : void 0, n[0] = O, n[1] = i, n[2] = A, n[3] = M, n[4] = U, n[5] = j) : (U = n[4], j = n[5]);
        const $ = j,
          W = ($ ? U : void 0) ?? U,
          z = typeof d?.["aria-label"] == "string" && d["aria-label"].length > 0 ? d["aria-label"] : W === "Select model" ? W : `${W}, select model`,
          K = h != null && h !== !1;
        let G;
        n[6] !== T ? (G = wNa(T), n[6] = T, n[7] = G) : G = n[7];
        const Y = G;
        let Q;
        n[8] !== K ? (Q = yr({
          rootClass: "ui-model-picker__trigger",
          stylexStyles: K ? !1 : pRp()
        }), n[8] = K, n[9] = Q) : Q = n[9];
        const X = Q,
          ee = T === "input-shell" && oFe.textInputShell;
        let te;
        n[10] !== ee || n[11] !== p ? (te = yr({
          rootClass: "ui-model-picker__trigger-text",
          stylexStyles: [oFe.text, ee, p]
        }), n[10] = ee, n[11] = p, n[12] = te) : te = n[12];
        const ie = te,
          re = T === "input-shell" && oFe.chevronInputShell;
        let se;
        n[13] !== re ? (se = yr({
          rootClass: "ui-model-picker__trigger-chevron",
          stylexStyles: [oFe.chevron, re]
        }), n[13] = re, n[14] = se) : se = n[14];
        const oe = se;
        let le;
        n[15] === Symbol.for("react.memo_cache_sentinel") ? (le = yr({
          rootClass: "ui-model-picker__trigger-variant-suffix",
          stylexStyles: oFe.variantSuffix
        }), n[15] = le) : le = n[15];
        const ce = le,
          [ae, de] = W9S(!1),
          ue = d?.onPointerMove,
          pe = d?.onPointerLeave;
        let me;
        n[16] !== ue ? (me = Ue => {
          ue?.(Ue), de(!0);
        }, n[16] = ue, n[17] = me) : me = n[17];
        const fe = me;
        let be;
        n[18] !== pe ? (be = Ue => {
          pe?.(Ue), de(!1);
        }, n[18] = pe, n[19] = be) : be = n[19];
        const ge = be;
        let _e;
        n[20] !== Y || n[21] !== K || n[22] !== h ? (_e = K ? [pRp(), Y, h] : Y, n[20] = Y, n[21] = K, n[22] = h, n[23] = _e) : _e = n[23];
        const Ee = ae ? !0 : void 0,
          ye = $?.name ?? U,
          Te = $?.name ?? U;
        let Ce;
        n[24] !== ye || n[25] !== Te ? (Ce = AGe(TNa, {
          displayName: Te,
          inheritColor: !0
        }, ye), n[24] = ye, n[25] = Te, n[26] = Ce) : Ce = n[26];
        let De;
        n[27] !== Ce || n[28] !== ie.className || n[29] !== ie.style ? (De = AGe("span", {
          className: ie.className,
          style: ie.style,
          children: Ce
        }), n[27] = Ce, n[28] = ie.className, n[29] = ie.style, n[30] = De) : De = n[30];
        let Re;
        n[31] !== $ ? (Re = $ && AGe("span", {
          className: ce.className,
          style: ce.style,
          children: AGe(TNa, {
            displayName: $.detail
          }, $.detail)
        }), n[31] = $, n[32] = Re) : Re = n[32];
        let Me;
        n[33] !== oe || n[34] !== P || n[35] !== I ? (Me = I && AGe($t, {
          name: "chevron-down",
          size: P,
          className: oe.className,
          style: oe.style
        }), n[33] = oe, n[34] = P, n[35] = I, n[36] = Me) : Me = n[36];
        let Fe;
        n[37] !== k || n[38] !== ge || n[39] !== fe || n[40] !== f || n[41] !== o || n[42] !== w || n[43] !== _e || n[44] !== Ee || n[45] !== De || n[46] !== Re || n[47] !== Me || n[48] !== z || n[49] !== X.className || n[50] !== X.style || n[51] !== d ? (Fe = H9S(Fn, {
          ref: f,
          variant: k,
          size: w,
          rounded: o,
          rootStyle: _e,
          className: X.className,
          style: X.style,
          ...d,
          "aria-label": z,
          "data-pointer-hover-intent": Ee,
          onPointerLeave: ge,
          onPointerMove: fe,
          children: [De, Re, Me]
        }), n[37] = k, n[38] = ge, n[39] = fe, n[40] = f, n[41] = o, n[42] = w, n[43] = _e, n[44] = Ee, n[45] = De, n[46] = Re, n[47] = Me, n[48] = z, n[49] = X.className, n[50] = X.style, n[51] = d, n[52] = Fe) : Fe = n[52];
        const we = Fe;
        if (!_ && !b && !y?.length) return we;
        let $e;
        n[53] !== b || n[54] !== y || n[55] !== _ ? ($e = y?.length ? AGe(to, {
          shortcutRows: y,
          title: _
        }) : b ? AGe(to, {
          shortcut: b,
          title: _
        }) : AGe(to, {
          title: _
        }), n[53] = b, n[54] = y, n[55] = _, n[56] = $e) : $e = n[56];
        const Le = $e;
        let qe;
        return n[57] !== Le || n[58] !== N || n[59] !== we ? (qe = AGe(Cs, {
          content: Le,
          offset: 6,
          placement: N,
          sameAxisOnly: !0,
          children: we
        }), n[57] = Le, n[58] = N, n[59] = we, n[60] = qe) : qe = n[60], qe;
      });
    }
  });
function pyi(t) {
  const e = t.parameterType?.enumParameter?.values;
  if (e !== void 0) return e.filter(i => !Fwn(i)).length;
  const n = t.parameterType?.booleanParameter?.values;
  return n !== void 0 ? n.filter(i => !Fwn(i)).length : 0;
}
function z9S(t) {
  return t.parameterDefinitions.some(e => pyi(e) > 1);
}
function gRp(t) {
  return t.length > 1 ? !0 : t.length === 0 ? !1 : z9S(t[0]);
}
function BGr(t, e) {
  const n = qbi(t);
  if (n !== void 0 && !gRp(e)) return n;
}
var vRp = L({
  "pickerChoices.js"() {
    "use strict";

    E(), eFe(), lDa();
  }
});
import { jsx as eJ, jsxs as ENa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Est } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as V9S, useRef as Uwe, useEffect as myi, useLayoutEffect as _Rp, useState as INa, useImperativeHandle as K9S, forwardRef as Y9S } from "./react-runtime/react/esm-index-production.js";
function bRp(t, e) {
  if (!t) return {
    shouldDisableMultiModel: !1,
    shouldEnableAuto: !1
  };
  const n = e.reduce((i, r) => i + (r.count ?? 1), 0);
  return {
    shouldDisableMultiModel: n <= 1,
    shouldEnableAuto: n === 0
  };
}
function yRp({
  children: t,
  models: e = [],
  initialSelections: n = [],
  initialAutoMode: i,
  initialMaxMode: r = !1,
  initialMultiModelMode: s,
  preventCloseRef: o,
  compactRoot: a,
  ...l
}) {
  const c = V9S(() => n.length > 0 || !i ? n : [{
      modelId: "default",
      count: 1,
      parameters: []
    }], [n, i]),
    u = c.length > 1 || c.some(g => (g.count ?? 1) > 1),
    d = Uwe(s ?? u),
    h = Uwe(!1),
    p = o ?? h,
    f = {
      selections: c,
      maxMode: r,
      multiModelMode: s ?? d.current
    };
  return eJ(lTp, {
    ...l,
    models: e,
    initialState: f,
    preventCloseRef: p,
    children: a ?? t
  });
}
function SRp(t) {
  const e = Est(17),
    {
      isOpen: n,
      isMounted: i,
      onClose: r,
      notifyCloseOnTeardown: s
    } = t,
    {
      state: o,
      setAutoMode: a,
      beginPickerSession: l,
      setMultiModelMode: c
    } = zS(),
    u = Uwe(n),
    d = Uwe(i),
    h = Uwe(!1),
    p = Uwe(!1),
    f = Uwe(!1);
  let g, _;
  e[0] !== n || e[1] !== s || e[2] !== r || e[3] !== o.multiModelMode || e[4] !== o.selections ? (g = () => {
    const T = u.current;
    if (u.current = n, !T && n && (h.current = !1, p.current = !1, f.current = !1), T && !n) {
      const I = bRp(o.multiModelMode, o.selections);
      h.current = I.shouldDisableMultiModel, p.current = I.shouldEnableAuto, s ? f.current = !0 : r?.();
    }
  }, _ = [n, s, r, o.multiModelMode, o.selections], e[0] = n, e[1] = s, e[2] = r, e[3] = o.multiModelMode, e[4] = o.selections, e[5] = g, e[6] = _) : (g = e[5], _ = e[6]), myi(g, _);
  const b = Uwe(!1);
  let y, S;
  e[7] !== l || e[8] !== n ? (y = () => {
    const T = b.current;
    b.current = n, !T && n && l();
  }, S = [n, l], e[7] = l, e[8] = n, e[9] = y, e[10] = S) : (y = e[9], S = e[10]), _Rp(y, S);
  let k, w;
  return e[11] !== i || e[12] !== r || e[13] !== a || e[14] !== c ? (k = () => {
    const T = d.current;
    d.current = i, T && !i && (h.current && (h.current = !1, c(!1)), p.current && (p.current = !1, a(!0)), f.current && (f.current = !1, r?.()));
  }, w = [i, r, a, c], e[11] = i, e[12] = r, e[13] = a, e[14] = c, e[15] = k, e[16] = w) : (k = e[15], w = e[16]), myi(k, w), null;
}
function X9S(t) {
  const e = Est(3),
    {
      isMounted: n
    } = nFe();
  let i;
  return e[0] !== n || e[1] !== t ? (i = eJ(SRp, {
    ...t,
    isMounted: n
  }), e[0] = n, e[1] = t, e[2] = i) : i = e[2], i;
}
function kRp(t) {
  const e = Est(19),
    {
      trigger: n,
      useBaseModelDisplayNameInTrigger: i,
      showChevronInTrigger: r,
      splitVariantDetailInTrigger: s,
      triggerSize: o,
      triggerAppearance: a,
      triggerStyle: l,
      triggerTextStyle: c,
      tooltipTitle: u,
      tooltipShortcut: d,
      tooltipShortcutRows: h,
      tooltipPlacement: p,
      triggerProps: f
    } = t,
    {
      state: g,
      models: _
    } = zS();
  if (typeof n == "function") {
    let y;
    return e[0] !== _ || e[1] !== g.maxMode || e[2] !== g.selections || e[3] !== n || e[4] !== f ? (y = n({
      selections: g.selections,
      autoMode: xWt(g.selections),
      isMaxMode: g.maxMode,
      models: _,
      triggerProps: f
    }), e[0] = _, e[1] = g.maxMode, e[2] = g.selections, e[3] = n, e[4] = f, e[5] = y) : y = e[5], y;
  }
  if (n) return n;
  let b;
  return e[6] !== r || e[7] !== s || e[8] !== p || e[9] !== d || e[10] !== h || e[11] !== u || e[12] !== a || e[13] !== f || e[14] !== o || e[15] !== l || e[16] !== c || e[17] !== i ? (b = eJ(_Cn, {
    appearance: a,
    triggerStyle: l,
    triggerTextStyle: c,
    triggerProps: f,
    size: o,
    tooltipPlacement: p,
    tooltipShortcut: d,
    tooltipShortcutRows: h,
    tooltipTitle: u,
    useBaseModelDisplayName: i,
    showChevron: r,
    splitVariantDetail: s
  }), e[6] = r, e[7] = s, e[8] = p, e[9] = d, e[10] = h, e[11] = u, e[12] = a, e[13] = f, e[14] = o, e[15] = l, e[16] = c, e[17] = i, e[18] = b) : b = e[18], b;
}