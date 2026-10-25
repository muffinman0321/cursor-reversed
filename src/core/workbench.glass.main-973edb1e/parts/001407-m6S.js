function m6S(t) {
  const e = DWt(39),
    {
      modelId: n,
      parameter: i,
      currentValue: r,
      onValueChange: s
    } = t,
    o = i.values;
  let a;
  if (e[0] !== r || e[1] !== o) {
    let P;
    e[3] !== r ? (P = M => M.value === r, e[3] = r, e[4] = P) : P = e[4], a = o.find(P), e[0] = r, e[1] = o, e[2] = a;
  } else a = e[2];
  const l = a;
  let c;
  e[5] !== i ? (c = d6S(i), e[5] = i, e[6] = c) : c = e[6];
  const u = c,
    d = l?.displayName ?? r ?? "",
    h = i.markdownTooltip;
  if (o.length <= 1) {
    let P;
    return e[7] !== d || e[8] !== u || e[9] !== i.name ? (P = Ux(h6S, {
      iconName: u,
      label: i.name,
      value: d
    }), e[7] = d, e[8] = u, e[9] = i.name, e[10] = P) : P = e[10], P;
  }
  let p;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, e[11] = p) : p = e[11];
  const f = p;
  let g;
  e[12] !== u ? (g = Ux($t, {
    name: u,
    size: "sm",
    color: "tertiary"
  }), e[12] = u, e[13] = g) : g = e[13];
  let _;
  e[14] !== d ? (_ = Ux("span", {
    ...f,
    children: d
  }), e[14] = d, e[15] = _) : _ = e[15];
  let b;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (b = Ux($t, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), e[16] = b) : b = e[16];
  let y;
  e[17] !== _ ? (y = iFe(h3a, {
    children: [_, b]
  }), e[17] = _, e[18] = y) : y = e[18];
  let S;
  e[19] !== i.name || e[20] !== g || e[21] !== y ? (S = Ux(Cl.SubMenuTrigger, {
    label: i.name,
    leading: g,
    trailing: y,
    children: i.name
  }), e[19] = i.name, e[20] = g, e[21] = y, e[22] = S) : S = e[22];
  const k = `${i.name} options`;
  let w;
  e[23] !== i.name || e[24] !== h ? (w = Ux(sIp, {
    name: i.name,
    markdown: h
  }), e[23] = i.name, e[24] = h, e[25] = w) : w = e[25];
  let T;
  e[26] !== r || e[27] !== n || e[28] !== s || e[29] !== o || e[30] !== i.id ? (T = Ux(Cl.Section, {
    noDivider: !0,
    children: Ux(u3a, {
      modelId: n,
      parameterId: i.id,
      values: o,
      currentValue: r,
      onValueChange: s,
      closeOnSelect: !1,
      selectionAppearance: "indicator-and-background"
    })
  }), e[26] = r, e[27] = n, e[28] = s, e[29] = o, e[30] = i.id, e[31] = T) : T = e[31];
  let I;
  e[32] !== w || e[33] !== T || e[34] !== k ? (I = iFe(Cl.SubMenuContent, {
    "aria-label": k,
    "data-testid": "parameter-value-submenu",
    minWidth: EWt,
    maxWidth: EWt,
    children: [w, T]
  }), e[32] = w, e[33] = T, e[34] = k, e[35] = I) : I = e[35];
  let A;
  return e[36] !== I || e[37] !== S ? (A = iFe(Cl.SubMenu, {
    trigger: "hover",
    placement: "right",
    closeOnSelect: !1,
    children: [S, I]
  }), e[36] = I, e[37] = S, e[38] = A) : A = e[38], A;
}
var hwt,
  oIp,
  f6S = L({
    "HoverOptionsSubmenu.js"() {
      "use strict";

      E(), Za(), XEp(), tCn(), vae(), pWr(), Xz(), z5e(), s6S(), ZZ(), xd(), Zu(), _ne(), RWt(), hwt = {
        details: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-137clkk",
          kMwMTN: "ui-1wd3ewq",
          kLKAdn: "ui-uve7l6",
          kwRFfy: "ui-196pc8s",
          kGO01o: "ui-1rgtt3y",
          kZCmMZ: "ui-22095l",
          $$css: !0
        },
        readOnlyRow: {
          kkrTdU: "ui-t0e3qv",
          $$css: !0
        },
        alert: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kLKAdn: "ui-1to6kjf",
          kwRFfy: "ui-1msowdo",
          kGO01o: "ui-5wifs",
          kZCmMZ: "ui-ms6hlh",
          kaIpWk: "ui-1e1y6u3",
          keoZOQ: "ui-1om1abp",
          k1K539: "ui-1qaq26d",
          $$css: !0
        },
        alertDefault: {
          kWkggS: "ui-162gavy",
          kMwMTN: "ui-9mox06",
          "--markdown-foreground": "ui-1hortij",
          $$css: !0
        },
        alertWarning: {
          kWkggS: "ui-1xvwvse",
          kMwMTN: "ui-1izesbo",
          "--markdown-foreground": "ui-18g1onh",
          $$css: !0
        },
        alertSerious: {
          kWkggS: "ui-1xnwcy6",
          kMwMTN: "ui-1jh5svw",
          "--markdown-foreground": "ui-riqozk",
          $$css: !0
        }
      }, oIp = {
        alert: l6S
      };
    }
  });
import { jsx as Lwe, jsxs as g6S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as p3a } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as v6S } from "./react-runtime/react/esm-index-production.js";
function _6S(t) {
  const e = p3a(29),
    {
      model: n,
      variant: i,
      isSelected: r,
      multiModelMode: s,
      count: o,
      itemRef: a,
      anchorRef: l,
      isDisabled: c,
      disabled: u,
      onSelect: d,
      searchQuery: h,
      tooltipMarkdown: p
    } = t,
    {
      closeMenuOnModelSelect: f
    } = zS();
  let g;
  e[0] !== a ? (g = A => {
    a(A instanceof HTMLLIElement ? A : null);
  }, e[0] = a, e[1] = g) : g = e[1];
  const _ = g,
    b = !s && f,
    y = `model-item-${n.name}`;
  let S;
  e[2] !== r || e[3] !== s ? (S = s ? Lwe(w_e, {
    checked: r,
    variant: "neutral"
  }) : void 0, e[2] = r, e[3] = s, e[4] = S) : S = e[4];
  let k;
  e[5] !== l || e[6] !== o || e[7] !== r || e[8] !== n.name || e[9] !== s ? (k = r ? Lwe(JEp, {
    modelId: n.name,
    anchorRef: l,
    isSelected: r,
    multiModelMode: s,
    count: o
  }) : void 0, e[5] = l, e[6] = o, e[7] = r, e[8] = n.name, e[9] = s, e[10] = k) : k = e[10];
  let w;
  e[11] !== p ? (w = p ? () => Lwe(V6, {
    children: p
  }) : void 0, e[11] = p, e[12] = w) : w = e[12];
  let T;
  e[13] !== c || e[14] !== n || e[15] !== s || e[16] !== h || e[17] !== i ? (T = Lwe(tyi, {
    model: n,
    variant: i,
    multiModelMode: s,
    isDisabled: c,
    searchQuery: h
  }), e[13] = c, e[14] = n, e[15] = s, e[16] = h, e[17] = i, e[18] = T) : T = e[18];
  let I;
  return e[19] !== u || e[20] !== d || e[21] !== _ || e[22] !== b || e[23] !== y || e[24] !== S || e[25] !== k || e[26] !== w || e[27] !== T ? (I = Lwe(Cl.Item, {
    ref: _,
    onSelect: d,
    disabled: u,
    closeOnSelect: b,
    "data-testid": y,
    leading: S,
    trailing: k,
    tooltip: w,
    children: T
  }), e[19] = u, e[20] = d, e[21] = _, e[22] = b, e[23] = y, e[24] = S, e[25] = k, e[26] = w, e[27] = T, e[28] = I) : I = e[28], I;
}
function b6S(t) {
  const e = p3a(28),
    {
      model: n,
      variant: i,
      isSelected: r,
      multiModelMode: s,
      count: o,
      itemRef: a,
      isDisabled: l,
      disabled: c,
      onSelect: u,
      onOpenOptions: d,
      searchQuery: h
    } = t,
    {
      closeMenuOnModelSelect: p
    } = zS(),
    f = xD();
  let g;
  e[0] !== a ? (g = A => {
    a(A instanceof HTMLLIElement ? A : null);
  }, e[0] = a, e[1] = g) : g = e[1];
  const _ = g;
  let b;
  e[2] !== f || e[3] !== d ? (b = A => {
    m0t(A.key, f) === "end" && d() === !1 && (A.preventDefault(), A.stopPropagation());
  }, e[2] = f, e[3] = d, e[4] = b) : b = e[4];
  const y = !s && p,
    S = `model-item-${n.name}`;
  let k;
  e[5] !== r || e[6] !== s ? (k = s ? Lwe(w_e, {
    checked: r,
    variant: "neutral"
  }) : void 0, e[5] = r, e[6] = s, e[7] = k) : k = e[7];
  let w;
  e[8] !== o || e[9] !== r || e[10] !== s ? (w = r ? Lwe(o3a, {
    isSelected: r,
    multiModelMode: s,
    count: o
  }) : void 0, e[8] = o, e[9] = r, e[10] = s, e[11] = w) : w = e[11];
  let T;
  e[12] !== l || e[13] !== n || e[14] !== s || e[15] !== h || e[16] !== i ? (T = Lwe(tyi, {
    model: n,
    variant: i,
    multiModelMode: s,
    isDisabled: l,
    searchQuery: h
  }), e[12] = l, e[13] = n, e[14] = s, e[15] = h, e[16] = i, e[17] = T) : T = e[17];
  let I;
  return e[18] !== c || e[19] !== u || e[20] !== _ || e[21] !== b || e[22] !== y || e[23] !== S || e[24] !== k || e[25] !== w || e[26] !== T ? (I = Lwe(Cl.SubMenuItem, {
    ref: _,
    onSelect: u,
    onKeyDown: b,
    disabled: c,
    closeOnSelect: y,
    "data-testid": S,
    leading: k,
    trailing: w,
    showChevron: !1,
    children: T
  }), e[18] = c, e[19] = u, e[20] = _, e[21] = b, e[22] = y, e[23] = S, e[24] = k, e[25] = w, e[26] = T, e[27] = I) : I = e[27], I;
}
var aIp,
  y6S = L({
    "HoverModelItem.js"() {
      "use strict";

      E(), Y$t(), UWr(), vae(), pWr(), Xz(), vWr(), f6S(), ZZ(), C_e(), Vj(), aIp = v6S(function (e) {
        const n = p3a(41),
          {
            model: i,
            variant: r,
            isSelected: s,
            multiModelMode: o,
            count: a,
            parameters: l,
            itemRef: c,
            anchorRef: u,
            isDisabled: d,
            disabled: h,
            onSelect: p,
            onOpenOptions: f,
            optionsOpen: g,
            onOptionsOpenChange: _,
            hoverOptionsEnabled: b,
            hasSavedParameters: y,
            searchQuery: S,
            tooltipMarkdown: k
          } = e,
          w = h === void 0 ? !1 : h,
          T = y === void 0 ? !1 : y,
          {
            state: I
          } = zS();
        if (!b) {
          let N;
          n[0] !== i || n[1] !== I || n[2] !== k ? (N = k ?? STp(i, I.maxMode), n[0] = i, n[1] = I, n[2] = k, n[3] = N) : N = n[3];
          let O;
          return n[4] !== u || n[5] !== a || n[6] !== w || n[7] !== d || n[8] !== s || n[9] !== c || n[10] !== i || n[11] !== o || n[12] !== p || n[13] !== S || n[14] !== N || n[15] !== r ? (O = Lwe(_6S, {
            model: i,
            variant: r,
            isSelected: s,
            multiModelMode: o,
            count: a,
            itemRef: c,
            anchorRef: u,
            isDisabled: d,
            disabled: w,
            onSelect: p,
            searchQuery: S,
            tooltipMarkdown: N
          }), n[4] = u, n[5] = a, n[6] = w, n[7] = d, n[8] = s, n[9] = c, n[10] = i, n[11] = o, n[12] = p, n[13] = S, n[14] = N, n[15] = r, n[16] = O) : O = n[16], O;
        }
        let A;
        n[17] !== a || n[18] !== w || n[19] !== d || n[20] !== s || n[21] !== c || n[22] !== i || n[23] !== o || n[24] !== f || n[25] !== p || n[26] !== S || n[27] !== r ? (A = Lwe(b6S, {
          model: i,
          variant: r,
          isSelected: s,
          multiModelMode: o,
          count: a,
          itemRef: c,
          isDisabled: d,
          disabled: w,
          onSelect: p,
          onOpenOptions: f,
          searchQuery: S
        }), n[17] = a, n[18] = w, n[19] = d, n[20] = s, n[21] = c, n[22] = i, n[23] = o, n[24] = f, n[25] = p, n[26] = S, n[27] = r, n[28] = A) : A = n[28];
        let P;
        n[29] !== T || n[30] !== i || n[31] !== g || n[32] !== l || n[33] !== k || n[34] !== r ? (P = g && Lwe(Cl.SubMenuContent, {
          "aria-label": `${i.name} parameters`,
          "data-testid": "parameter-submenu",
          minWidth: EWt,
          maxWidth: EWt,
          children: Lwe(o6S, {
            model: i,
            parameters: l,
            variant: r,
            hasSavedParameters: T,
            tooltipOverride: k
          })
        }), n[29] = T, n[30] = i, n[31] = g, n[32] = l, n[33] = k, n[34] = r, n[35] = P) : P = n[35];
        let M;
        return n[36] !== _ || n[37] !== g || n[38] !== A || n[39] !== P ? (M = g6S(Cl.SubMenu, {
          trigger: "hover",
          hoverOpenDelay: 0,
          placement: "right",
          closeOnSelect: !1,
          open: g,
          onOpenChange: _,
          dismissOnReferenceScroll: !0,
          children: [A, P]
        }), n[36] = _, n[37] = g, n[38] = A, n[39] = P, n[40] = M) : M = n[40], M;
      });
    }
  });
import { jsx as tX, jsxs as m3a, Fragment as S6S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nCn } from "./react-runtime/react/esm-compiler-runtime-production.js";
function k6S(t) {
  const e = nCn(12),
    {
      modelId: n,
      parameter: i,
      currentValue: r,
      onValueChange: s
    } = t,
    o = i.markdownTooltip;
  let a;
  e[0] !== o ? (a = o ? () => tX(V6, {
    children: o
  }) : void 0, e[0] = o, e[1] = a) : a = e[1];
  let l;
  e[2] !== r || e[3] !== n || e[4] !== s || e[5] !== i.id || e[6] !== i.values ? (l = tX(u3a, {
    modelId: n,
    parameterId: i.id,
    values: i.values,
    currentValue: r,
    onValueChange: s,
    closeOnSelect: !1
  }), e[2] = r, e[3] = n, e[4] = s, e[5] = i.id, e[6] = i.values, e[7] = l) : l = e[7];
  let c;
  return e[8] !== i.name || e[9] !== a || e[10] !== l ? (c = tX(Cl.Section, {
    title: i.name,
    tooltip: a,
    children: l
  }), e[8] = i.name, e[9] = a, e[10] = l, e[11] = c) : c = e[11], c;
}
function lIp(t) {
  const e = nCn(6);
  if (t.parameter.kind === "boolean") {
    let i;
    return e[0] !== t.currentValue || e[1] !== t.onValueChange || e[2] !== t.parameter ? (i = tX(c3a, {
      parameter: t.parameter,
      currentValue: t.currentValue,
      onValueChange: t.onValueChange
    }), e[0] = t.currentValue, e[1] = t.onValueChange, e[2] = t.parameter, e[3] = i) : i = e[3], i;
  }
  let n;
  return e[4] !== t ? (n = tX(k6S, {
    ...t,
    parameter: t.parameter
  }), e[4] = t, e[5] = n) : n = e[5], n;
}
function w6S(t) {
  const e = t.findIndex(s => s.kind === "boolean");
  if (e === -1) return {
    beforeOptions: t.filter(s => s.kind === "enum"),
    booleanParams: [],
    afterOptions: []
  };
  const n = [],
    i = [],
    r = [];
  return t.forEach((s, o) => {
    s.kind === "boolean" ? i.push(s) : o < e ? n.push(s) : r.push(s);
  }), {
    beforeOptions: n,
    booleanParams: i,
    afterOptions: r
  };
}
function C6S(t) {
  const e = nCn(13),
    {
      onEdit: n,
      rootStyle: i
    } = t,
    {
      labels: r
    } = zS(),
    {
      getTriggerProps: s
    } = Cl.SubMenu.useContext();
  let o;
  e[0] !== s ? (o = s(), e[0] = s, e[1] = o) : o = e[1];
  const a = o;
  let l, c;
  e[2] !== a ? ({
    onClick: l,
    ...c
  } = a, e[2] = a, e[3] = l, e[4] = c) : (l = e[3], c = e[4]);
  let u;
  e[5] !== l || e[6] !== n ? (u = h => {
    h.stopPropagation(), n?.(), typeof l == "function" && l(h);
  }, e[5] = l, e[6] = n, e[7] = u) : u = e[7];
  let d;
  return e[8] !== r.editParameters || e[9] !== c || e[10] !== i || e[11] !== u ? (d = tX(Fn, {
    variant: "text",
    size: "sm",
    rootStyle: i,
    frame: "content",
    className: "ui-model-picker__edit-btn",
    "data-testid": "parameter-edit-btn",
    ...c,
    onClick: u,
    children: r.editParameters
  }), e[8] = r.editParameters, e[9] = c, e[10] = i, e[11] = u, e[12] = d) : d = e[12], d;
}
function cIp(t) {
  const e = nCn(32),
    {
      model: n,
      parameters: i
    } = t;
  let r;
  e[0] !== n.parameterDefinitions ? (r = ryi(n.parameterDefinitions), e[0] = n.parameterDefinitions, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== s ? (o = w6S(s), e[2] = s, e[3] = o) : o = e[3];
  const {
    beforeOptions: a,
    booleanParams: l,
    afterOptions: c
  } = o;
  let u;
  e[4] !== i ? (u = b => i.find(y => y.id === b)?.value, e[4] = i, e[5] = u) : u = e[5];
  const d = u,
    h = d3a(n.name);
  let p;
  if (e[6] !== a || e[7] !== d || e[8] !== h || e[9] !== n.name) {
    let b;
    e[11] !== d || e[12] !== h || e[13] !== n.name ? (b = y => tX(lIp, {
      modelId: n.name,
      parameter: y,
      currentValue: d(y.id),
      onValueChange: S => h({
        parameterId: y.id,
        value: S
      })
    }, y.id), e[11] = d, e[12] = h, e[13] = n.name, e[14] = b) : b = e[14], p = a.map(b), e[6] = a, e[7] = d, e[8] = h, e[9] = n.name, e[10] = p;
  } else p = e[10];
  let f;
  e[15] !== l || e[16] !== d || e[17] !== h ? (f = l.length > 0 && tX(Cl.Section, {
    title: "Options",
    children: l.map(b => tX(c3a, {
      parameter: b,
      currentValue: d(b.id),
      onValueChange: y => h({
        parameterId: b.id,
        value: y
      })
    }, b.id))
  }), e[15] = l, e[16] = d, e[17] = h, e[18] = f) : f = e[18];
  let g;
  if (e[19] !== c || e[20] !== d || e[21] !== h || e[22] !== n.name) {
    let b;
    e[24] !== d || e[25] !== h || e[26] !== n.name ? (b = y => tX(lIp, {
      modelId: n.name,
      parameter: y,
      currentValue: d(y.id),
      onValueChange: S => h({
        parameterId: y.id,
        value: S
      })
    }, y.id), e[24] = d, e[25] = h, e[26] = n.name, e[27] = b) : b = e[27], g = c.map(b), e[19] = c, e[20] = d, e[21] = h, e[22] = n.name, e[23] = g;
  } else g = e[23];
  let _;
  return e[28] !== p || e[29] !== f || e[30] !== g ? (_ = m3a(S6S, {
    children: [p, f, g]
  }), e[28] = p, e[29] = f, e[30] = g, e[31] = _) : _ = e[31], _;
}
function T6S(t) {
  const e = nCn(6),
    {
      model: n,
      parameters: i
    } = t,
    r = `${n.name} parameters`;
  let s;
  e[0] !== n || e[1] !== i ? (s = tX(cIp, {
    model: n,
    parameters: i
  }), e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  let o;
  return e[3] !== r || e[4] !== s ? (o = tX(Cl.SubMenuContent, {
    "aria-label": r,
    "data-testid": "parameter-submenu",
    children: s
  }), e[3] = r, e[4] = s, e[5] = o) : o = e[5], o;
}
function E6S(t) {
  const e = nCn(45),
    {
      model: n,
      variant: i,
      isSelected: r,
      multiModelMode: s,
      count: o,
      parameters: a,
      itemRef: l,
      anchorRef: c,
      isDisabled: u,
      disabled: d,
      onSelect: h,
      onEdit: p,
      tagline: f,
      hasSavedParameters: g,
      searchQuery: _,
      tooltipOverride: b,
      hideOptionsEdit: y
    } = t,
    S = d === void 0 ? !1 : d,
    k = g === void 0 ? !1 : g,
    w = y === void 0 ? !1 : y,
    {
      state: T,
      clearParameterPreferences: I,
      closeMenuOnModelSelect: A,
      disableModelParameterEditing: P,
      onInteraction: M
    } = zS(),
    N = xD(),
    U = n.parameterDefinitions.length > 0 && !w && !P;
  let j;
  e[0] !== n || e[1] !== T.maxMode || e[2] !== b || e[3] !== i ? (j = vDa({
    model: n,
    variant: i,
    maxMode: T.maxMode,
    override: b
  }), e[0] = n, e[1] = T.maxMode, e[2] = b, e[3] = i, e[4] = j) : j = e[4];
  const $ = j,
    H = U || r;
  let W;
  e[5] !== U || e[6] !== N || e[7] !== p ? (W = te => {
    m0t(te.key, N) === "end" && U && p?.();
  }, e[5] = U, e[6] = N, e[7] = p, e[8] = W) : W = e[8];
  const z = !s && A,
    K = `model-item-${n.name}`;
  let G;
  e[9] !== r || e[10] !== s ? (G = s ? tX(w_e, {
    checked: r,
    variant: "neutral"
  }) : void 0, e[9] = r, e[10] = s, e[11] = G) : G = e[11];
  let Y;
  e[12] !== c || e[13] !== U || e[14] !== I || e[15] !== o || e[16] !== H || e[17] !== k || e[18] !== r || e[19] !== n || e[20] !== s || e[21] !== p || e[22] !== M || e[23] !== a ? (Y = H ? m3a(JEp, {
    modelId: n.name,
    anchorRef: c,
    isSelected: r,
    multiModelMode: s,
    count: o,
    replaceSelectionIndicatorOnRowActive: U,
    children: [k && U && tX(KOS, {
      onReset: () => {
        I(n.name), M?.({
          kind: "modelParametersReset",
          modelId: n.name
        });
      }
    }), U && m3a(Cl.SubMenu, {
      trigger: "click",
      placement: "right",
      anchorRef: c,
      offset: 6,
      closeOnSelect: !1,
      dismissOnReferenceScroll: !0,
      children: [tX(C6S, {
        onEdit: p,
        rootStyle: r && s ? void 0 : r3a
      }), tX(T6S, {
        model: n,
        parameters: a
      })]
    })]
  }) : void 0, e[12] = c, e[13] = U, e[14] = I, e[15] = o, e[16] = H, e[17] = k, e[18] = r, e[19] = n, e[20] = s, e[21] = p, e[22] = M, e[23] = a, e[24] = Y) : Y = e[24];
  let Q;
  e[25] !== $ ? (Q = $ ? () => tX(V6, {
    children: $
  }) : void 0, e[25] = $, e[26] = Q) : Q = e[26];
  let X;
  e[27] !== u || e[28] !== n || e[29] !== s || e[30] !== _ || e[31] !== f || e[32] !== i ? (X = tX(tyi, {
    model: n,
    variant: i,
    multiModelMode: s,
    isDisabled: u,
    searchQuery: _,
    tagline: f
  }), e[27] = u, e[28] = n, e[29] = s, e[30] = _, e[31] = f, e[32] = i, e[33] = X) : X = e[33];
  let ee;
  return e[34] !== S || e[35] !== l || e[36] !== h || e[37] !== Q || e[38] !== X || e[39] !== W || e[40] !== z || e[41] !== K || e[42] !== G || e[43] !== Y ? (ee = tX(Cl.Item, {
    ref: l,
    onSelect: h,
    onKeyDown: W,
    disabled: S,
    closeOnSelect: z,
    "data-testid": K,
    leading: G,
    trailing: Y,
    tooltip: Q,
    children: X
  }), e[34] = S, e[35] = l, e[36] = h, e[37] = Q, e[38] = X, e[39] = W, e[40] = z, e[41] = K, e[42] = G, e[43] = Y, e[44] = ee) : ee = e[44], ee;
}
var uIp = L({
  "LegacyModelItem.js"() {
    "use strict";

    E(), Y$t(), Xz(), vWr(), UWr(), tCn(), vae(), ZZ(), Sw(), Vj(), C_e(), ZEp();
  }
});
import { jsx as rFe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jWr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function f3a() {
  const t = jWr(4),
    {
      displayConfiguration: e
    } = zS();
  let n;
  t[0] !== e ? (n = qbi(e), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  if (i === void 0) return null;
  let r;
  return t[2] !== i ? (r = rFe(Cl.Section, {
    children: rFe("div", {
      className: "ui-f6zju3 ui-yupq46 ui-cnij5n ui-1xc7y5k ui-4b2ntj ui-fifm61 ui-1d3mw78 ui-20ajya ui-eaf4i8",
      "data-testid": "model-selection-restriction-notice",
      children: i
    })
  }), t[2] = i, t[3] = r) : r = t[3], r;
}
function $Wr(t) {
  const e = jWr(6),
    {
      onAddModels: n
    } = t,
    {
      showAllModels: i,
      defaultVisibleModelIds: r,
      onInteraction: s,
      displayConfiguration: o
    } = zS();
  if (!(!!n && !mDa(o) && !(r !== void 0 && !i))) return null;
  let l;
  e[0] !== n || e[1] !== s ? (l = () => {
    n?.(), s?.({
      kind: "addModelsRequested"
    });
  }, e[0] = n, e[1] = s, e[2] = l) : l = e[2];
  let c;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = rFe("span", {
    className: "ui-19aaqeu",
    children: "Add Models"
  }), e[3] = c) : c = e[3];
  let u;
  return e[4] !== l ? (u = rFe(Cl.Section, {
    children: rFe(Cl.Item, {
      onSelect: l,
      children: c
    })
  }), e[4] = l, e[5] = u) : u = e[5], u;
}
function I6S() {
  const t = jWr(12),
    {
      enterNamedModelsView: e,
      displayConfiguration: n,
      onInteraction: i
    } = zS();
  let r, s;
  t[0] !== n ? (r = yTp(n), s = wae(r), t[0] = n, t[1] = r, t[2] = s) : (r = t[1], s = t[2]);
  const o = s;
  if (r == null) return null;
  let a;
  t[3] !== e || t[4] !== i ? (a = () => {
    e(), i?.({
      kind: "viewChanged",
      from: "routed",
      to: "named"
    });
  }, t[3] = e, t[4] = i, t[5] = a) : a = t[5];
  let l;
  t[6] !== r ? (l = rFe(V6, {
    children: r
  }), t[6] = r, t[7] = l) : l = t[7];
  let c;
  return t[8] !== o || t[9] !== a || t[10] !== l ? (c = rFe(Cl.Section, {
    children: rFe(Cl.Item, {
      label: o,
      onSelect: a,
      closeOnSelect: !1,
      "data-testid": "routed-model-to-named-view-button",
      children: l
    })
  }), t[8] = o, t[9] = a, t[10] = l, t[11] = c) : c = t[11], c;
}
function x6S() {
  const t = jWr(8),
    {
      enterRoutedModelView: e,
      displayConfiguration: n,
      onInteraction: i
    } = zS(),
    {
      listRef: r
    } = nFe(),
    s = pNS(n);
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = wae("Auto"), t[0] = o) : o = t[0];
  const a = o;
  if (s == null) return null;
  let l;
  t[1] !== e || t[2] !== r || t[3] !== i ? (l = () => {
    e(), requestAnimationFrame(() => {
      r.current.find(A6S)?.focus({
        preventScroll: !0
      });
    }), i?.({
      kind: "viewChanged",
      from: "named",
      to: "routed"
    });
  }, t[1] = e, t[2] = r, t[3] = i, t[4] = l) : l = t[4];
  let c;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (c = rFe($t, {
    name: "chevron-right",
    color: "tertiary"
  }), t[5] = c) : c = t[5];
  let u;
  return t[6] !== l ? (u = rFe(Cl.Section, {
    children: rFe(Cl.Item, {
      label: a,
      onSelect: l,
      closeOnSelect: !1,
      trailing: c,
      "data-testid": "named-view-to-routed-model-view",
      children: "Auto"
    })
  }), t[6] = l, t[7] = u) : u = t[7], u;
}
function A6S(t) {
  return t instanceof HTMLElement;
}
var dIp = L({
  "ModelButtons.js"() {
    "use strict";

    E(), Xz(), eFe(), $wn(), vae(), ZZ(), uwt(), xd();
  }
});
function R6S(t) {
  const e = t.closest(hIp);
  if (e === null) {
    typeof t.scrollIntoView == "function" && t.scrollIntoView({
      block: "nearest",
      inline: "nearest"
    });
    return;
  }
  const n = t.getBoundingClientRect(),
    i = e.getBoundingClientRect();
  n.bottom > i.bottom ? e.scrollTop += n.bottom - i.bottom : n.top < i.top && (e.scrollTop -= i.top - n.top);
}
var hIp,
  P6S = L({
    "scroll-selected-row.js"() {
      "use strict";

      E(), hIp = ".ui-scroll-area__viewport";
    }
  });
import { jsx as _F, jsxs as iCn, Fragment as g3a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NWt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as M6S, useRef as rCn, useState as D6S, useLayoutEffect as N6S, useMemo as LWt, useCallback as HWr, useEffect as v3a } from "./react-runtime/react/esm-index-production.js";
function sCn(t) {
  return t.namedModelSectionIndex;
}
function L6S(t) {
  let e = Number.POSITIVE_INFINITY;
  for (const n of t) {
    const i = sCn(n);
    i !== void 0 && i < e && (e = i);
  }
  return e;
}
function pIp(t, e, n, i) {
  return t.defaultOn === !1 && !e.includes(t.name) && !i || n;
}
function OWt(t) {
  const e = NWt(12),
    {
      models: n,
      onShowAllModels: i,
      renderModel: r,
      title: s,
      titleTrailing: o,
      noDivider: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "ui-19aaqeu"
  }, e[0] = l) : l = e[0];
  const c = l;
  let u;
  e[1] !== n || e[2] !== r ? (u = n.map(r), e[1] = n, e[2] = r, e[3] = u) : u = e[3];
  let d;
  e[4] !== i ? (d = i !== void 0 && _F(Cl.Item, {
    onSelect: i,
    closeOnSelect: !1,
    children: _F("span", {
      className: c.className,
      style: c.style,
      children: "Show all models\u2026"
    })
  }), e[4] = i, e[5] = d) : d = e[5];
  let h;
  return e[6] !== a || e[7] !== u || e[8] !== d || e[9] !== s || e[10] !== o ? (h = iCn(Cl.Section, {
    noDivider: a,
    title: s,
    titleTrailing: o,
    children: [u, d]
  }), e[6] = a, e[7] = u, e[8] = d, e[9] = s, e[10] = o, e[11] = h) : h = e[11], h;
}
function O6S(t) {
  const e = NWt(37),
    {
      title: n,
      expanded: i,
      onToggleExpanded: r,
      models: s,
      pinnedModels: o,
      renderModel: a,
      onShowAllModels: l,
      onAddModels: c,
      usageLabel: u
    } = t,
    d = o === void 0 ? vIp : o;
  let h;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-19aaqeu"
  }, e[0] = h) : h = e[0];
  const p = h,
    f = i ? "chevron-up" : "chevron-down";
  let g;
  e[1] !== f ? (g = _F($t, {
    name: f,
    color: "tertiary"
  }), e[1] = f, e[2] = g) : g = e[2];
  const _ = g;
  let b;
  e[3] !== d || e[4] !== a ? (b = d.map(a), e[3] = d, e[4] = a, e[5] = b) : b = e[5];
  let y;
  e[6] !== _ || e[7] !== u ? (y = u === void 0 ? _ : _F("span", {
    ...yn(j8.root, S3a.usageLabel),
    children: u
  }), e[6] = _, e[7] = u, e[8] = y) : y = e[8];
  let S;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (S = yn(j8.root, S3a.drawerLabel), e[9] = S) : S = e[9];
  let k;
  e[10] !== _ || e[11] !== n || e[12] !== u ? (k = u === void 0 ? n : iCn("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-euugli",
    children: [n, _]
  }), e[10] = _, e[11] = n, e[12] = u, e[13] = k) : k = e[13];
  let w;
  e[14] !== k ? (w = _F("span", {
    ...S,
    children: k
  }), e[14] = k, e[15] = w) : w = e[15];
  let T;
  e[16] !== r || e[17] !== y || e[18] !== w || e[19] !== n ? (T = _F(Cl.Item, {
    label: n,
    onSelect: r,
    closeOnSelect: !1,
    trailing: y,
    "data-testid": "model-picker-other-models-toggle",
    children: w
  }), e[16] = r, e[17] = y, e[18] = w, e[19] = n, e[20] = T) : T = e[20];
  let I;
  e[21] !== i || e[22] !== s || e[23] !== a ? (I = i && s.map(a), e[21] = i, e[22] = s, e[23] = a, e[24] = I) : I = e[24];
  let A;
  e[25] !== i || e[26] !== l ? (A = i && l !== void 0 && _F(Cl.Item, {
    onSelect: l,
    closeOnSelect: !1,
    children: _F("span", {
      className: p.className,
      style: p.style,
      children: "Show all models\u2026"
    })
  }), e[25] = i, e[26] = l, e[27] = A) : A = e[27];
  let P;
  e[28] !== i || e[29] !== c ? (P = i && c !== void 0 && _F(Cl.Item, {
    onSelect: c,
    children: _F("span", {
      className: p.className,
      style: p.style,
      children: "Add Models"
    })
  }), e[28] = i, e[29] = c, e[30] = P) : P = e[30];
  let M;
  return e[31] !== T || e[32] !== I || e[33] !== A || e[34] !== P || e[35] !== b ? (M = iCn(Cl.Section, {
    children: [b, T, I, A, P]
  }), e[31] = T, e[32] = I, e[33] = A, e[34] = P, e[35] = b, e[36] = M) : M = e[36], M;
}
function _3a(t) {
  const e = NWt(45),
    {
      model: n,
      selection: i,
      isAtSelectionLimit: r,
      searchQuery: s
    } = t,
    {
      state: o,
      getParametersForModel: a,
      selectModel: l,
      toggleModelSelection: c,
      areNamedModelsDisabled: u,
      additionalVisibleModelIds: d,
      onInteraction: h,
      markDismissibleModelBadgesSelected: p
    } = zS(),
    f = !!i;
  let g;
  e[0] !== a || e[1] !== n.name || e[2] !== i ? (g = i ? i.parameters : a(n.name), e[0] = a, e[1] = n.name, e[2] = i, e[3] = g) : g = e[3];
  const _ = g;
  let b;
  e[4] !== n || e[5] !== _ || e[6] !== o.maxMode ? (b = _we(n, _, o.maxMode), e[4] = n, e[5] = _, e[6] = o.maxMode, e[7] = b) : b = e[7];
  const y = b;
  let S;
  e[8] !== n || e[9] !== y || e[10] !== o.maxMode ? (S = E0n(n, y, o.maxMode) ?? KEa(n, o.maxMode), e[8] = n, e[9] = y, e[10] = o.maxMode, e[11] = S) : S = e[11];
  const k = S,
    w = o.multiModelMode && !f && r;
  let T;
  e[12] !== s ? (T = s.trim(), e[12] = s, e[13] = T) : T = e[13];
  const I = T.length > 0;
  let A;
  e[14] !== d || e[15] !== u || e[16] !== n || e[17] !== I ? (A = pIp(n, d, u, I), e[14] = d, e[15] = u, e[16] = n, e[17] = I, e[18] = A) : A = e[18];
  const P = A;
  let M;
  e[19] !== w || e[20] !== P || e[21] !== f || e[22] !== n.name || e[23] !== _ || e[24] !== l || e[25] !== o.multiModelMode || e[26] !== o.selections.length || e[27] !== c ? (M = $ => P || w ? "blocked" : o.multiModelMode ? f ? !$ || o.selections.length <= 1 ? "selected" : (c(n.name, _), "deselected") : (c(n.name, _), "selected") : (f || l(n.name, _), "selected"), e[19] = w, e[20] = P, e[21] = f, e[22] = n.name, e[23] = _, e[24] = l, e[25] = o.multiModelMode, e[26] = o.selections.length, e[27] = c, e[28] = M) : M = e[28];
  const N = M;
  let O;
  e[29] !== N || e[30] !== f || e[31] !== p || e[32] !== n.name || e[33] !== y || e[34] !== h || e[35] !== o.multiModelMode || e[36] !== o.selections[0] ? (O = () => {
    if (N(!0) !== "selected") return;
    f && p(n.name);
    const $ = o.multiModelMode ? void 0 : o.selections[0];
    h?.({
      kind: "modelSelected",
      modelId: n.name,
      previousModelId: $?.modelId,
      parameters: y
    });
  }, e[29] = N, e[30] = f, e[31] = p, e[32] = n.name, e[33] = y, e[34] = h, e[35] = o.multiModelMode, e[36] = o.selections[0], e[37] = O) : O = e[37];
  const U = O;
  let j;
  return e[38] !== w || e[39] !== N || e[40] !== U || e[41] !== P || e[42] !== y || e[43] !== k ? (j = {
    modelParams: y,
    variant: k,
    isModelDisabled: P,
    disabledBySelectionLimit: w,
    ensureModelSelected: N,
    handleModelSelect: U
  }, e[38] = w, e[39] = N, e[40] = U, e[41] = P, e[42] = y, e[43] = k, e[44] = j) : j = e[44], j;
}
function b3a(t, e) {
  const n = t.reduce((i, r) => i + (r.count ?? 1), 0);
  return e !== void 0 && n >= e;
}
function mIp(t, e) {
  const {
      state: n,
      areNamedModelsDisabled: i,
      additionalVisibleModelIds: r,
      maxSelectedModelCount: s,
      models: o,
      disableModelParameterEditing: a
    } = zS(),
    {
      isOpen: l
    } = nFe(),
    c = rCn(new Map()),
    u = rCn(new Map()),
    [d, h] = D6S(null),
    p = rCn("closed"),
    f = rCn(n.selections[0]?.modelId);
  f.current = n.selections[0]?.modelId;
  const g = rCn(() => {});
  g.current = () => {
    if (p.current !== "pending") return;
    const w = f.current;
    if (w === void 0) return;
    const T = c.current.get(w);
    T !== void 0 && (R6S(T), p.current = "scrolled");
  }, N6S(() => {
    if (!l) {
      p.current = "closed";
      return;
    }
    p.current === "closed" && (p.current = "pending", g.current());
  }, [l]);
  const _ = LWt(() => {
      const w = new Map();
      for (const T of n.selections) w.set(T.modelId, T);
      return w;
    }, [n.selections]),
    b = b3a(n.selections, s),
    y = HWr((w, T) => {
      const I = n.multiModelMode && !T && b;
      return e === "hover-options" && !a && w.parameterDefinitions.length > 0 && !pIp(w, r, i, t.trim().length > 0) && !I;
    }, [r, i, a, b, e, t, n.multiModelMode]);
  v3a(() => {
    if (d === null) return;
    const w = o.find(T => T.name === d);
    (w === void 0 || !y(w, _.has(d))) && h(null);
  }, [y, o, d, _]);
  const S = HWr(w => {
      let T = u.current.get(w);
      return T || (T = {
        get current() {
          return c.current.get(w) ?? null;
        }
      }, u.current.set(w, T)), T;
    }, []),
    k = HWr((w, T) => {
      T ? (c.current.set(w, T), f.current === w && g.current()) : c.current.delete(w);
    }, []);
  return HWr(w => {
    const T = _.get(w.name);
    return _F(_Ip, {
      model: w,
      selection: T,
      rowMode: e,
      isAtSelectionLimit: b,
      canOpenHoverOptions: y,
      itemRef: k,
      getAnchorRef: S,
      searchQuery: t,
      optionsOpen: d === w.name,
      setOpenOptionsModelName: h
    }, w.name);
  }, [S, y, b, e, d, t, _, k]);
}