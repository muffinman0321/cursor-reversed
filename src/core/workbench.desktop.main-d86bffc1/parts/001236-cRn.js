function cRn(e) {
  const t = [];
  for (const n of e) {
    const i = n.parameterType?.booleanParameter;
    if (i !== void 0) {
      const s = i.values !== void 0 && i.values.length > 0 ? i.values : [{
        value: "true"
      }, {
        value: "false"
      }];
      t.push({
        kind: "boolean",
        id: n.id,
        name: n.name,
        markdownTooltip: n.markdownTooltip,
        values: s.map(o => ({
          value: o.value,
          displayName: o.displayName ?? (o.value === "true" ? "On" : "Off"),
          blockedByAdminAllowlist: o.blockedByAdminAllowlist
        }))
      });
      continue;
    }
    const r = n.parameterType?.enumParameter;
    r !== void 0 && t.push({
      kind: "enum",
      id: n.id,
      name: n.name,
      markdownTooltip: n.markdownTooltip,
      values: r.values.map(s => ({
        value: s.value,
        displayName: s.displayName ?? s.value,
        markdownTooltip: s.markdownTooltip,
        modelPickerBadges: s.modelPickerBadges,
        blockedByAdminAllowlist: s.blockedByAdminAllowlist
      }))
    });
  }
  return t;
}
function Ogu(e, t) {
  const n = t === "true",
    i = n ? "false" : "true",
    r = B7t(e.values.find(c => c.value === i) ?? {}),
    s = B7t(e.values.find(c => c.value === t) ?? {}),
    o = r || s,
    a = o ? o5s : e.markdownTooltip;
  return {
    isEnabled: n,
    nextValue: i,
    isBlocked: o,
    paramTooltip: a
  };
}
function r9s(e) {
  const t = aRn(18),
    {
      parameter: n,
      currentValue: i,
      onValueChange: r
    } = e;
  let s;
  t[0] !== i || t[1] !== n ? (s = Ogu(n, i), t[0] = i, t[1] = n, t[2] = s) : s = t[2];
  const {
    isEnabled: o,
    nextValue: a,
    isBlocked: c,
    paramTooltip: l
  } = s;
  let u;
  t[3] !== c || t[4] !== a || t[5] !== r ? (u = () => {
    c || r(a);
  }, t[3] = c, t[4] = a, t[5] = r, t[6] = u) : u = t[6];
  let h;
  t[7] !== l ? (h = l ? () => eoe(R2, {
    children: l
  }) : void 0, t[7] = l, t[8] = h) : h = t[8];
  let p;
  t[9] !== c ? (p = c ? eoe("span", {
    className: "ui-4so5ww",
    children: eoe(ki, {
      name: "lock",
      size: "sm",
      className: "ui-model-picker__param-lock"
    })
  }) : void 0, t[9] = c, t[10] = p) : p = t[10];
  let g;
  return t[11] !== c || t[12] !== o || t[13] !== n.name || t[14] !== u || t[15] !== h || t[16] !== p ? (g = eoe(vl.SwitchItem, {
    checked: o,
    disabled: c,
    onChange: u,
    label: n.name,
    tooltip: h,
    trailing: p,
    children: n.name
  }), t[11] = c, t[12] = o, t[13] = n.name, t[14] = u, t[15] = h, t[16] = p, t[17] = g) : g = t[17], g;
}
function Fgu(e) {
  const t = aRn(13),
    {
      modelId: n,
      parameterId: i,
      values: r,
      onValueChange: s
    } = e,
    {
      hasSeenDismissibleParameterBadge: o,
      markDismissibleParameterBadgesSeen: a
    } = uy();
  let c;
  if (t[0] !== o || t[1] !== a || t[2] !== n || t[3] !== s || t[4] !== i || t[5] !== r) {
    let l;
    t[7] !== o || t[8] !== a || t[9] !== n || t[10] !== s || t[11] !== i ? (l = u => {
      const h = B7t(u),
        p = h ? o5s : u.markdownTooltip,
        g = h ? [] : zAn(u.modelPickerBadges).filter(E => !$7t(E) || !o(n, i, u.value, E)),
        f = g.some($7t),
        v = p !== void 0 || g.length > 0;
      return {
        value: u,
        isBlocked: h,
        showDismissibleBadgeDot: f && !h,
        tooltip: v ? () => eoe(z_v, {
          badges: g,
          markdown: p
        }) : void 0,
        select: () => {
          h || (f && a(n, i, u.value, u.modelPickerBadges), s(u.value));
        }
      };
    }, t[7] = o, t[8] = a, t[9] = n, t[10] = s, t[11] = i, t[12] = l) : l = t[12], c = r.map(l), t[0] = o, t[1] = a, t[2] = n, t[3] = s, t[4] = i, t[5] = r, t[6] = c;
  } else c = t[6];
  return c;
}
function s9s(e) {
  const t = aRn(14),
    {
      modelId: n,
      parameterId: i,
      values: r,
      currentValue: s,
      onValueChange: o,
      closeOnSelect: a,
      selectionAppearance: c
    } = e,
    l = c === void 0 ? "indicator" : c;
  let u;
  t[0] !== n || t[1] !== o || t[2] !== i || t[3] !== r ? (u = {
    modelId: n,
    parameterId: i,
    values: r,
    onValueChange: o
  }, t[0] = n, t[1] = o, t[2] = i, t[3] = r, t[4] = u) : u = t[4];
  const h = Fgu(u);
  let p;
  if (t[5] !== a || t[6] !== s || t[7] !== h || t[8] !== l) {
    let g;
    t[10] !== a || t[11] !== s || t[12] !== l ? (g = f => {
      const {
        value: v,
        isBlocked: b,
        showDismissibleBadgeDot: y,
        tooltip: w,
        select: E
      } = f;
      return eoe(vl.Item, {
        disabled: b,
        closeOnSelect: a,
        selected: l === "indicator-and-background" && s === v.value ? !0 : void 0,
        onSelect: E,
        tooltip: w,
        trailing: y || b || s === v.value ? eoe(q_v, {
          showDismissibleBadgeDot: y,
          children: b ? eoe(ki, {
            name: "lock",
            size: "sm",
            className: "ui-model-picker__param-lock"
          }) : s === v.value ? eoe(ki, {
            name: "check",
            size: "sm",
            className: "ui-model-picker__param-check"
          }) : null
        }) : void 0,
        children: v.displayName
      }, v.value);
    }, t[10] = a, t[11] = s, t[12] = l, t[13] = g) : g = t[13], p = h.map(g), t[5] = a, t[6] = s, t[7] = h, t[8] = l, t[9] = p;
  } else p = t[9];
  return p;
}
function Z_v(e) {
  const t = aRn(26),
    {
      modelId: n,
      parameter: i,
      currentValue: r,
      onValueChange: s,
      open: o,
      onOpenChange: a
    } = e;
  let c;
  t[0] !== n || t[1] !== s || t[2] !== i.id || t[3] !== i.values ? (c = {
    modelId: n,
    parameterId: i.id,
    values: i.values,
    onValueChange: s
  }, t[0] = n, t[1] = s, t[2] = i.id, t[3] = i.values, t[4] = c) : c = t[4];
  const l = Fgu(c);
  let u;
  t[5] !== r || t[6] !== l ? (u = l.find(x => x.value.value === r)?.value.displayName, t[5] = r, t[6] = l, t[7] = u) : u = t[7];
  const h = u;
  let p;
  t[8] !== h || t[9] !== i.name ? (p = eoe(Pi.SubMenuTrigger, {
    trailing: h,
    children: i.name
  }), t[8] = h, t[9] = i.name, t[10] = p) : p = t[10];
  const g = `${i.name} options`,
    f = r ?? "";
  let v, b;
  t[11] !== l ? (v = x => l.find(A => A.value.value === x)?.select(), b = l.map(Q_v), t[11] = l, t[12] = v, t[13] = b) : (v = t[12], b = t[13]);
  let y;
  t[14] !== f || t[15] !== v || t[16] !== b ? (y = eoe(Pi.RadioGroup, {
    value: f,
    onValueChange: v,
    children: b
  }), t[14] = f, t[15] = v, t[16] = b, t[17] = y) : y = t[17];
  let w;
  t[18] !== g || t[19] !== y ? (w = eoe(Pi.SubMenuContent, {
    "aria-label": g,
    children: y
  }), t[18] = g, t[19] = y, t[20] = w) : w = t[20];
  let E;
  return t[21] !== a || t[22] !== o || t[23] !== p || t[24] !== w ? (E = X_v(Pi.SubMenu, {
    open: o,
    onOpenChange: a,
    children: [p, w]
  }), t[21] = a, t[22] = o, t[23] = p, t[24] = w, t[25] = E) : E = t[25], E;
}
function Q_v(e) {
  return eoe(Pi.RadioItem, {
    value: e.value.value,
    disabled: e.isBlocked,
    tooltip: e.tooltip,
    leading: e.showDismissibleBadgeDot ? eoe(n9s, {
      testId: "parameter-value-dismissible-dot"
    }) : void 0,
    children: e.value.displayName
  }, e.value.value);
}
function o9s(e) {
  const t = aRn(4),
    {
      setModelParameter: n,
      onInteraction: i
    } = uy();
  let r;
  return t[0] !== e || t[1] !== i || t[2] !== n ? (r = s => {
    const {
      parameterId: o,
      value: a
    } = s;
    n(e, o, a), i?.({
      kind: "variantSelected",
      modelId: e,
      parameterId: o,
      value: a
    });
  }, t[0] = e, t[1] = i, t[2] = n, t[3] = r) : r = t[3], r;
}
var e$t = W({
  "ModelParameterControls.js"() {
    "use strict";

    I(), d8(), a5s(), KAn(), i9s(), UX(), Y_v(), ip(), IG(), $$();
  }
});
function J_v(e, t) {
  return e.length !== t.length ? !1 : e.every(n => t.find(r => r.id === n.id)?.value === n.value);
}
var ebv = W({
  "parameter-defaults.js"() {
    "use strict";

    I();
  }
});
import { jsx as y1, jsxs as x1e, Fragment as a9s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DSt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tbv(e) {
  const t = DSt(51),
    {
      model: n,
      parameters: i,
      variant: r,
      hasSavedParameters: s,
      tooltipOverride: o
    } = e,
    {
      state: a,
      clearParameterPreferences: c,
      onInteraction: l,
      setModelParameter: u
    } = uy();
  let h;
  t[0] !== i ? (h = F => i.find(H => H.id === F)?.value, t[0] = i, t[1] = h) : h = t[1];
  const p = h;
  let g;
  if (t[2] !== s || t[3] !== n || t[4] !== i || t[5] !== a.maxMode) {
    const F = zru(n, a.maxMode).parameterValues;
    g = s || !J_v(i, F), t[2] = s, t[3] = n, t[4] = i, t[5] = a.maxMode, t[6] = g;
  } else g = t[6];
  const f = g;
  let v;
  if (t[7] !== n.name || t[8] !== a.selections) {
    let F;
    t[10] !== n.name ? (F = H => H.modelId === n.name, t[10] = n.name, t[11] = F) : F = t[11], v = a.selections.find(F), t[7] = n.name, t[8] = a.selections, t[9] = v;
  } else v = t[9];
  const b = v,
    y = a.multiModelMode && b !== void 0 ? b.count ?? 1 : void 0;
  let w, E, x, A, M;
  if (t[12] !== p || t[13] !== n || t[14] !== l || t[15] !== y || t[16] !== u || t[17] !== o || t[18] !== r) {
    const F = cRn(n.parameterDefinitions);
    let H;
    t[24] !== n ? (H = Qyt(n), t[24] = n, t[25] = H) : H = t[25];
    const B = o ?? r.tooltipData?.markdownContent;
    t[26] !== H || t[27] !== B ? (M = y1(nbv, {
      title: H,
      markdown: B
    }), t[26] = H, t[27] = B, t[28] = M) : M = t[28], w = vl.Section, E = !0, t[29] !== n.name || t[30] !== y ? (x = y !== void 0 && y1(cbv, {
      count: y,
      modelId: n.name
    }), t[29] = n.name, t[30] = y, t[31] = x) : x = t[31];
    let G;
    t[32] !== p || t[33] !== n.name || t[34] !== l || t[35] !== u ? (G = j => y1(lbv, {
      modelId: n.name,
      parameter: j,
      currentValue: p(j.id),
      onValueChange: q => {
        u(n.name, j.id, q, {
          selectModelIfNeeded: !0,
          onApplied: () => {
            l?.({
              kind: "variantSelected",
              modelId: n.name,
              parameterId: j.id,
              value: q
            });
          }
        });
      }
    }, j.id), t[32] = p, t[33] = n.name, t[34] = l, t[35] = u, t[36] = G) : G = t[36], A = F.map(G), t[12] = p, t[13] = n, t[14] = l, t[15] = y, t[16] = u, t[17] = o, t[18] = r, t[19] = w, t[20] = E, t[21] = x, t[22] = A, t[23] = M;
  } else w = t[19], E = t[20], x = t[21], A = t[22], M = t[23];
  let D;
  t[37] !== w || t[38] !== E || t[39] !== x || t[40] !== A ? (D = x1e(w, {
    noDivider: E,
    children: [x, A]
  }), t[37] = w, t[38] = E, t[39] = x, t[40] = A, t[41] = D) : D = t[41];
  let L;
  t[42] !== c || t[43] !== n.name || t[44] !== l || t[45] !== f ? (L = f && y1(vl.Section, {
    children: y1(vl.Item, {
      closeOnSelect: !1,
      "data-testid": "restore-defaults-submenu-btn",
      leading: y1(ki, {
        name: "arrow-ccw",
        size: "sm",
        color: "tertiary"
      }),
      onSelect: () => {
        c(n.name), l?.({
          kind: "modelParametersReset",
          modelId: n.name
        });
      },
      children: "Restore defaults"
    })
  }), t[42] = c, t[43] = n.name, t[44] = l, t[45] = f, t[46] = L) : L = t[46];
  let O;
  return t[47] !== M || t[48] !== D || t[49] !== L ? (O = x1e(a9s, {
    children: [M, D, L]
  }), t[47] = M, t[48] = D, t[49] = L, t[50] = O) : O = t[50], O;
}
function nbv(e) {
  const t = DSt(10),
    {
      title: n,
      markdown: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "ui-1yl5bsf"
  }, t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "ui-19aaqeu ui-ue2tf0"
  }, t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = qr({
    rootClass: "ui-model-picker__parameter-submenu-details",
    stylexStyles: MJe.details
  }), t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] !== n ? (u = y1("div", {
    ...s,
    "data-testid": "parameter-submenu-title",
    children: n
  }), t[3] = n, t[4] = u) : u = t[4];
  let h;
  t[5] !== i ? (h = i !== void 0 && y1("div", {
    ...a,
    "data-testid": "parameter-submenu-description",
    children: y1(R2, {
      customComponents: Ugu,
      children: i
    })
  }), t[5] = i, t[6] = h) : h = t[6];
  let p;
  return t[7] !== u || t[8] !== h ? (p = y1(vl.Section, {
    noDivider: !0,
    children: x1e("div", {
      className: l.className,
      style: l.style,
      children: [u, h]
    })
  }), t[7] = u, t[8] = h, t[9] = p) : p = t[9], p;
}
function ibv(e) {
  const t = DSt(11);
  let n, i;
  t[0] !== e.variant ? (i = rbv(e.variant), n = Pn(MJe.alert, sbv(i)), t[0] = e.variant, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const r = n;
  let s;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9"
  }, t[3] = s) : s = t[3];
  const o = s,
    a = `parameter-warning-${i}`;
  let c;
  t[4] !== e.children ? (c = y1("div", {
    ...o,
    children: e.children
  }), t[4] = e.children, t[5] = c) : c = t[5];
  let l;
  return t[6] !== r || t[7] !== a || t[8] !== c || t[9] !== i ? (l = y1("div", {
    ...r,
    "data-alert-tone": i,
    "data-testid": a,
    children: c
  }), t[6] = r, t[7] = a, t[8] = c, t[9] = i, t[10] = l) : l = t[10], l;
}
function rbv(e) {
  switch (e) {
    case "default":
    case "warning":
    case "serious":
      return e;
    default:
      return "default";
  }
}
function sbv(e) {
  switch (e) {
    case "default":
      return MJe.alertDefault;
    case "warning":
      return MJe.alertWarning;
    case "serious":
      return MJe.alertSerious;
  }
}
function obv(e) {
  switch (e.id) {
    case "fast":
      return "lightning";
    case "context":
      return "book-open";
    case "thinking":
      return "thinking-high";
    case "effort":
    case "reasoning":
      return "brain";
    default:
      return "settings-gear";
  }
}
function abv(e) {
  const t = DSt(20),
    {
      iconName: n,
      label: i,
      value: r,
      emphasis: s,
      "data-testid": o
    } = e,
    a = s === void 0 ? !1 : s;
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = PMi({}, MJe.readOnlyRow), t[0] = c) : c = t[0];
  const l = c;
  let u;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (u = V1l(), t[1] = u) : u = t[1];
  const h = u;
  let p;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {},
    1: {
      className: "ui-1izesbo"
    }
  }, t[2] = p) : p = t[2];
  const g = p[!!a << 0];
  let f;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-4b2ntj ui-uxw1ft"
    },
    1: {
      className: "ui-uxw1ft ui-1izesbo"
    }
  }, t[3] = f) : f = t[3];
  const v = f[!!a << 0],
    b = a ? "yellow" : "tertiary";
  let y;
  t[4] !== n || t[5] !== b ? (y = y1(ki, {
    name: n,
    size: "sm",
    color: b
  }), t[4] = n, t[5] = b, t[6] = y) : y = t[6];
  let w;
  t[7] !== r || t[8] !== v ? (w = y1("div", {
    className: h.className,
    style: h.style,
    children: y1("span", {
      ...v,
      children: r
    })
  }), t[7] = r, t[8] = v, t[9] = w) : w = t[9];
  let E;
  t[10] !== i || t[11] !== g ? (E = y1("span", {
    ...g,
    children: i
  }), t[10] = i, t[11] = g, t[12] = E) : E = t[12];
  let x;
  t[13] !== y || t[14] !== w || t[15] !== E ? (x = y1(RSt, {
    leading: y,
    trailing: w,
    children: E
  }), t[13] = y, t[14] = w, t[15] = E, t[16] = x) : x = t[16];
  let A;
  return t[17] !== o || t[18] !== x ? (A = y1("div", {
    "data-testid": o,
    className: l.className,
    style: l.style,
    children: x
  }), t[17] = o, t[18] = x, t[19] = A) : A = t[19], A;
}
function Bgu(e) {
  const t = DSt(12),
    {
      name: n,
      markdown: i
    } = e;
  let r;
  t[0] !== i ? (r = i?.trim(), t[0] = i, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (o = qr({
    rootClass: "ui-model-picker__parameter-submenu-details",
    stylexStyles: MJe.details
  }), t[2] = o) : o = t[2];
  const a = o;
  let c;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "ui-1yl5bsf"
  }, t[3] = c) : c = t[3];
  const l = c;
  let u;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-19aaqeu ui-ue2tf0"
  }, t[4] = u) : u = t[4];
  const h = u;
  let p;
  t[5] !== n ? (p = y1("span", {
    ...l,
    children: y1(R2, {
      children: n
    })
  }), t[5] = n, t[6] = p) : p = t[6];
  let g;
  t[7] !== s ? (g = s !== void 0 && s.length > 0 && y1("span", {
    ...h,
    "data-testid": "parameter-value-info",
    children: y1(R2, {
      children: s
    })
  }), t[7] = s, t[8] = g) : g = t[8];
  let f;
  return t[9] !== p || t[10] !== g ? (f = y1(vl.Section, {
    noDivider: !0,
    children: x1e("div", {
      className: a.className,
      style: a.style,
      children: [p, g]
    })
  }), t[9] = p, t[10] = g, t[11] = f) : f = t[11], f;
}
function cbv(e) {
  const t = DSt(17),
    {
      count: n,
      modelId: i
    } = e,
    {
      labels: r
    } = uy();
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, t[0] = s) : s = t[0];
  const o = s;
  let a;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (a = y1(ki, {
    name: "layers",
    size: "sm",
    color: "tertiary"
  }), t[1] = a) : a = t[1];
  let c;
  t[2] !== n ? (c = x1e("span", {
    ...o,
    children: [n, "x"]
  }), t[2] = n, t[3] = c) : c = t[3];
  let l;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (l = y1(ki, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), t[4] = l) : l = t[4];
  let u;
  t[5] !== c ? (u = y1(vl.SubMenuTrigger, {
    label: "Count",
    leading: a,
    trailing: x1e(a9s, {
      children: [c, l]
    }),
    children: "Count"
  }), t[5] = c, t[6] = u) : u = t[6];
  let h;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (h = y1(Bgu, {
    name: "Count",
    markdown: void 0
  }), t[7] = h) : h = t[7];
  let p;
  t[8] !== n || t[9] !== i ? (p = y1(vl.Section, {
    noDivider: !0,
    children: y1(xgu, {
      count: n,
      modelId: i
    })
  }), t[8] = n, t[9] = i, t[10] = p) : p = t[10];
  let g;
  t[11] !== r.countOptions || t[12] !== p ? (g = x1e(vl.SubMenuContent, {
    "aria-label": r.countOptions,
    "data-testid": "model-count-options-submenu",
    minWidth: ISt,
    maxWidth: ISt,
    children: [h, p]
  }), t[11] = r.countOptions, t[12] = p, t[13] = g) : g = t[13];
  let f;
  return t[14] !== u || t[15] !== g ? (f = x1e(vl.SubMenu, {
    trigger: "hover",
    placement: "right",
    closeOnSelect: !1,
    children: [u, g]
  }), t[14] = u, t[15] = g, t[16] = f) : f = t[16], f;
}
function lbv(e) {
  const t = DSt(39),
    {
      modelId: n,
      parameter: i,
      currentValue: r,
      onValueChange: s
    } = e,
    o = i.values;
  let a;
  if (t[0] !== r || t[1] !== o) {
    let O;
    t[3] !== r ? (O = F => F.value === r, t[3] = r, t[4] = O) : O = t[4], a = o.find(O), t[0] = r, t[1] = o, t[2] = a;
  } else a = t[2];
  const c = a;
  let l;
  t[5] !== i ? (l = obv(i), t[5] = i, t[6] = l) : l = t[6];
  const u = l,
    h = c?.displayName ?? r ?? "",
    p = i.markdownTooltip;
  if (o.length <= 1) {
    let O;
    return t[7] !== h || t[8] !== u || t[9] !== i.name ? (O = y1(abv, {
      iconName: u,
      label: i.name,
      value: h
    }), t[7] = h, t[8] = u, t[9] = i.name, t[10] = O) : O = t[10], O;
  }
  let g;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, t[11] = g) : g = t[11];
  const f = g;
  let v;
  t[12] !== u ? (v = y1(ki, {
    name: u,
    size: "sm",
    color: "tertiary"
  }), t[12] = u, t[13] = v) : v = t[13];
  let b;
  t[14] !== h ? (b = y1("span", {
    ...f,
    children: h
  }), t[14] = h, t[15] = b) : b = t[15];
  let y;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (y = y1(ki, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), t[16] = y) : y = t[16];
  let w;
  t[17] !== b ? (w = x1e(a9s, {
    children: [b, y]
  }), t[17] = b, t[18] = w) : w = t[18];
  let E;
  t[19] !== i.name || t[20] !== v || t[21] !== w ? (E = y1(vl.SubMenuTrigger, {
    label: i.name,
    leading: v,
    trailing: w,
    children: i.name
  }), t[19] = i.name, t[20] = v, t[21] = w, t[22] = E) : E = t[22];
  const x = `${i.name} options`;
  let A;
  t[23] !== i.name || t[24] !== p ? (A = y1(Bgu, {
    name: i.name,
    markdown: p
  }), t[23] = i.name, t[24] = p, t[25] = A) : A = t[25];
  let M;
  t[26] !== r || t[27] !== n || t[28] !== s || t[29] !== o || t[30] !== i.id ? (M = y1(vl.Section, {
    noDivider: !0,
    children: y1(s9s, {
      modelId: n,
      parameterId: i.id,
      values: o,
      currentValue: r,
      onValueChange: s,
      closeOnSelect: !1,
      selectionAppearance: "indicator-and-background"
    })
  }), t[26] = r, t[27] = n, t[28] = s, t[29] = o, t[30] = i.id, t[31] = M) : M = t[31];
  let D;
  t[32] !== A || t[33] !== M || t[34] !== x ? (D = x1e(vl.SubMenuContent, {
    "aria-label": x,
    "data-testid": "parameter-value-submenu",
    minWidth: ISt,
    maxWidth: ISt,
    children: [A, M]
  }), t[32] = A, t[33] = M, t[34] = x, t[35] = D) : D = t[35];
  let L;
  return t[36] !== D || t[37] !== E ? (L = x1e(vl.SubMenu, {
    trigger: "hover",
    placement: "right",
    closeOnSelect: !1,
    children: [E, D]
  }), t[36] = D, t[37] = E, t[38] = L) : L = t[38], L;
}
var MJe,
  Ugu,
  ubv = W({
    "HoverOptionsSubmenu.js"() {
      "use strict";

      I(), Ac(), Agu(), e$t(), UX(), $5i(), d8(), w1e(), ebv(), IG(), ip(), yh(), cX(), V7t(), MJe = {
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
      }, Ugu = {
        alert: ibv
      };
    }
  });
import { jsx as Wde, jsxs as dbv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as c9s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as hbv } from "./react-runtime/react/esm-index-production.js";
function pbv(e) {
  const t = c9s(29),
    {
      model: n,
      variant: i,
      isSelected: r,
      multiModelMode: s,
      count: o,
      itemRef: a,
      anchorRef: c,
      isDisabled: l,
      disabled: u,
      onSelect: h,
      searchQuery: p,
      tooltipMarkdown: g
    } = e,
    {
      closeMenuOnModelSelect: f
    } = uy();
  let v;
  t[0] !== a ? (v = L => {
    a(L instanceof HTMLLIElement ? L : null);
  }, t[0] = a, t[1] = v) : v = t[1];
  const b = v,
    y = !s && f,
    w = `model-item-${n.name}`;
  let E;
  t[2] !== r || t[3] !== s ? (E = s ? Wde(_1e, {
    checked: r,
    variant: "neutral"
  }) : void 0, t[2] = r, t[3] = s, t[4] = E) : E = t[4];
  let x;
  t[5] !== c || t[6] !== o || t[7] !== r || t[8] !== n.name || t[9] !== s ? (x = r ? Wde(Dgu, {
    modelId: n.name,
    anchorRef: c,
    isSelected: r,
    multiModelMode: s,
    count: o
  }) : void 0, t[5] = c, t[6] = o, t[7] = r, t[8] = n.name, t[9] = s, t[10] = x) : x = t[10];
  let A;
  t[11] !== g ? (A = g ? () => Wde(R2, {
    children: g
  }) : void 0, t[11] = g, t[12] = A) : A = t[12];
  let M;
  t[13] !== l || t[14] !== n || t[15] !== s || t[16] !== p || t[17] !== i ? (M = Wde(sRn, {
    model: n,
    variant: i,
    multiModelMode: s,
    isDisabled: l,
    searchQuery: p
  }), t[13] = l, t[14] = n, t[15] = s, t[16] = p, t[17] = i, t[18] = M) : M = t[18];
  let D;
  return t[19] !== u || t[20] !== h || t[21] !== b || t[22] !== y || t[23] !== w || t[24] !== E || t[25] !== x || t[26] !== A || t[27] !== M ? (D = Wde(vl.Item, {
    ref: b,
    onSelect: h,
    disabled: u,
    closeOnSelect: y,
    "data-testid": w,
    leading: E,
    trailing: x,
    tooltip: A,
    children: M
  }), t[19] = u, t[20] = h, t[21] = b, t[22] = y, t[23] = w, t[24] = E, t[25] = x, t[26] = A, t[27] = M, t[28] = D) : D = t[28], D;
}
function mbv(e) {
  const t = c9s(28),
    {
      model: n,
      variant: i,
      isSelected: r,
      multiModelMode: s,
      count: o,
      itemRef: a,
      isDisabled: c,
      disabled: l,
      onSelect: u,
      onOpenOptions: h,
      searchQuery: p
    } = e,
    {
      closeMenuOnModelSelect: g
    } = uy(),
    f = IM();
  let v;
  t[0] !== a ? (v = L => {
    a(L instanceof HTMLLIElement ? L : null);
  }, t[0] = a, t[1] = v) : v = t[1];
  const b = v;
  let y;
  t[2] !== f || t[3] !== h ? (y = L => {
    GQe(L.key, f) === "end" && h() === !1 && (L.preventDefault(), L.stopPropagation());
  }, t[2] = f, t[3] = h, t[4] = y) : y = t[4];
  const w = !s && g,
    E = `model-item-${n.name}`;
  let x;
  t[5] !== r || t[6] !== s ? (x = s ? Wde(_1e, {
    checked: r,
    variant: "neutral"
  }) : void 0, t[5] = r, t[6] = s, t[7] = x) : x = t[7];
  let A;
  t[8] !== o || t[9] !== r || t[10] !== s ? (A = r ? Wde(t9s, {
    isSelected: r,
    multiModelMode: s,
    count: o
  }) : void 0, t[8] = o, t[9] = r, t[10] = s, t[11] = A) : A = t[11];
  let M;
  t[12] !== c || t[13] !== n || t[14] !== s || t[15] !== p || t[16] !== i ? (M = Wde(sRn, {
    model: n,
    variant: i,
    multiModelMode: s,
    isDisabled: c,
    searchQuery: p
  }), t[12] = c, t[13] = n, t[14] = s, t[15] = p, t[16] = i, t[17] = M) : M = t[17];
  let D;
  return t[18] !== l || t[19] !== u || t[20] !== b || t[21] !== y || t[22] !== w || t[23] !== E || t[24] !== x || t[25] !== A || t[26] !== M ? (D = Wde(vl.SubMenuItem, {
    ref: b,
    onSelect: u,
    onKeyDown: y,
    disabled: l,
    closeOnSelect: w,
    "data-testid": E,
    leading: x,
    trailing: A,
    showChevron: !1,
    children: M
  }), t[18] = l, t[19] = u, t[20] = b, t[21] = y, t[22] = w, t[23] = E, t[24] = x, t[25] = A, t[26] = M, t[27] = D) : D = t[27], D;
}
var $gu,
  gbv = W({
    "HoverModelItem.js"() {
      "use strict";

      I(), Tyt(), l9i(), UX(), $5i(), d8(), q5i(), ubv(), IG(), qse(), JU(), $gu = hbv(function (t) {
        const n = c9s(41),
          {
            model: i,
            variant: r,
            isSelected: s,
            multiModelMode: o,
            count: a,
            parameters: c,
            itemRef: l,
            anchorRef: u,
            isDisabled: h,
            disabled: p,
            onSelect: g,
            onOpenOptions: f,
            optionsOpen: v,
            onOptionsOpenChange: b,
            hoverOptionsEnabled: y,
            hasSavedParameters: w,
            searchQuery: E,
            tooltipMarkdown: x
          } = t,
          A = p === void 0 ? !1 : p,
          M = w === void 0 ? !1 : w,
          {
            state: D
          } = uy();
        if (!y) {
          let H;
          n[0] !== i || n[1] !== D || n[2] !== x ? (H = x ?? Qpu(i, D.maxMode), n[0] = i, n[1] = D, n[2] = x, n[3] = H) : H = n[3];
          let B;
          return n[4] !== u || n[5] !== a || n[6] !== A || n[7] !== h || n[8] !== s || n[9] !== l || n[10] !== i || n[11] !== o || n[12] !== g || n[13] !== E || n[14] !== H || n[15] !== r ? (B = Wde(pbv, {
            model: i,
            variant: r,
            isSelected: s,
            multiModelMode: o,
            count: a,
            itemRef: l,
            anchorRef: u,
            isDisabled: h,
            disabled: A,
            onSelect: g,
            searchQuery: E,
            tooltipMarkdown: H
          }), n[4] = u, n[5] = a, n[6] = A, n[7] = h, n[8] = s, n[9] = l, n[10] = i, n[11] = o, n[12] = g, n[13] = E, n[14] = H, n[15] = r, n[16] = B) : B = n[16], B;
        }
        let L;
        n[17] !== a || n[18] !== A || n[19] !== h || n[20] !== s || n[21] !== l || n[22] !== i || n[23] !== o || n[24] !== f || n[25] !== g || n[26] !== E || n[27] !== r ? (L = Wde(mbv, {
          model: i,
          variant: r,
          isSelected: s,
          multiModelMode: o,
          count: a,
          itemRef: l,
          isDisabled: h,
          disabled: A,
          onSelect: g,
          onOpenOptions: f,
          searchQuery: E
        }), n[17] = a, n[18] = A, n[19] = h, n[20] = s, n[21] = l, n[22] = i, n[23] = o, n[24] = f, n[25] = g, n[26] = E, n[27] = r, n[28] = L) : L = n[28];
        let O;
        n[29] !== M || n[30] !== i || n[31] !== v || n[32] !== c || n[33] !== x || n[34] !== r ? (O = v && Wde(vl.SubMenuContent, {
          "aria-label": `${i.name} parameters`,
          "data-testid": "parameter-submenu",
          minWidth: ISt,
          maxWidth: ISt,
          children: Wde(tbv, {
            model: i,
            parameters: c,
            variant: r,
            hasSavedParameters: M,
            tooltipOverride: x
          })
        }), n[29] = M, n[30] = i, n[31] = v, n[32] = c, n[33] = x, n[34] = r, n[35] = O) : O = n[35];
        let F;
        return n[36] !== b || n[37] !== v || n[38] !== L || n[39] !== O ? (F = dbv(vl.SubMenu, {
          trigger: "hover",
          hoverOpenDelay: 0,
          placement: "right",
          closeOnSelect: !1,
          open: v,
          onOpenChange: b,
          dismissOnReferenceScroll: !0,
          children: [L, O]
        }), n[36] = b, n[37] = v, n[38] = L, n[39] = O, n[40] = F) : F = n[40], F;
      });
    }
  });
import { jsx as W$, jsxs as l9s, Fragment as fbv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as t$t } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vbv(e) {
  const t = t$t(12),
    {
      modelId: n,
      parameter: i,
      currentValue: r,
      onValueChange: s
    } = e,
    o = i.markdownTooltip;
  let a;
  t[0] !== o ? (a = o ? () => W$(R2, {
    children: o
  }) : void 0, t[0] = o, t[1] = a) : a = t[1];
  let c;
  t[2] !== r || t[3] !== n || t[4] !== s || t[5] !== i.id || t[6] !== i.values ? (c = W$(s9s, {
    modelId: n,
    parameterId: i.id,
    values: i.values,
    currentValue: r,
    onValueChange: s,
    closeOnSelect: !1
  }), t[2] = r, t[3] = n, t[4] = s, t[5] = i.id, t[6] = i.values, t[7] = c) : c = t[7];
  let l;
  return t[8] !== i.name || t[9] !== a || t[10] !== c ? (l = W$(vl.Section, {
    title: i.name,
    tooltip: a,
    children: c
  }), t[8] = i.name, t[9] = a, t[10] = c, t[11] = l) : l = t[11], l;
}
function Hgu(e) {
  const t = t$t(6);
  if (e.parameter.kind === "boolean") {
    let i;
    return t[0] !== e.currentValue || t[1] !== e.onValueChange || t[2] !== e.parameter ? (i = W$(r9s, {
      parameter: e.parameter,
      currentValue: e.currentValue,
      onValueChange: e.onValueChange
    }), t[0] = e.currentValue, t[1] = e.onValueChange, t[2] = e.parameter, t[3] = i) : i = t[3], i;
  }
  let n;
  return t[4] !== e ? (n = W$(vbv, {
    ...e,
    parameter: e.parameter
  }), t[4] = e, t[5] = n) : n = t[5], n;
}
function _bv(e) {
  const t = e.findIndex(s => s.kind === "boolean");
  if (t === -1) return {
    beforeOptions: e.filter(s => s.kind === "enum"),
    booleanParams: [],
    afterOptions: []
  };
  const n = [],
    i = [],
    r = [];
  return e.forEach((s, o) => {
    s.kind === "boolean" ? i.push(s) : o < t ? n.push(s) : r.push(s);
  }), {
    beforeOptions: n,
    booleanParams: i,
    afterOptions: r
  };
}
function bbv(e) {
  const t = t$t(13),
    {
      onEdit: n,
      rootStyle: i
    } = e,
    {
      labels: r
    } = uy(),
    {
      getTriggerProps: s
    } = vl.SubMenu.useContext();
  let o;
  t[0] !== s ? (o = s(), t[0] = s, t[1] = o) : o = t[1];
  const a = o;
  let c, l;
  t[2] !== a ? ({
    onClick: c,
    ...l
  } = a, t[2] = a, t[3] = c, t[4] = l) : (c = t[3], l = t[4]);
  let u;
  t[5] !== c || t[6] !== n ? (u = p => {
    p.stopPropagation(), n?.(), typeof c == "function" && c(p);
  }, t[5] = c, t[6] = n, t[7] = u) : u = t[7];
  let h;
  return t[8] !== r.editParameters || t[9] !== l || t[10] !== i || t[11] !== u ? (h = W$(Sr, {
    variant: "text",
    size: "sm",
    rootStyle: i,
    frame: "content",
    className: "ui-model-picker__edit-btn",
    "data-testid": "parameter-edit-btn",
    ...l,
    onClick: u,
    children: r.editParameters
  }), t[8] = r.editParameters, t[9] = l, t[10] = i, t[11] = u, t[12] = h) : h = t[12], h;
}
function Wgu(e) {
  const t = t$t(32),
    {
      model: n,
      parameters: i
    } = e;
  let r;
  t[0] !== n.parameterDefinitions ? (r = cRn(n.parameterDefinitions), t[0] = n.parameterDefinitions, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] !== s ? (o = _bv(s), t[2] = s, t[3] = o) : o = t[3];
  const {
    beforeOptions: a,
    booleanParams: c,
    afterOptions: l
  } = o;
  let u;
  t[4] !== i ? (u = y => i.find(w => w.id === y)?.value, t[4] = i, t[5] = u) : u = t[5];
  const h = u,
    p = o9s(n.name);
  let g;
  if (t[6] !== a || t[7] !== h || t[8] !== p || t[9] !== n.name) {
    let y;
    t[11] !== h || t[12] !== p || t[13] !== n.name ? (y = w => W$(Hgu, {
      modelId: n.name,
      parameter: w,
      currentValue: h(w.id),
      onValueChange: E => p({
        parameterId: w.id,
        value: E
      })
    }, w.id), t[11] = h, t[12] = p, t[13] = n.name, t[14] = y) : y = t[14], g = a.map(y), t[6] = a, t[7] = h, t[8] = p, t[9] = n.name, t[10] = g;
  } else g = t[10];
  let f;
  t[15] !== c || t[16] !== h || t[17] !== p ? (f = c.length > 0 && W$(vl.Section, {
    title: "Options",
    children: c.map(y => W$(r9s, {
      parameter: y,
      currentValue: h(y.id),
      onValueChange: w => p({
        parameterId: y.id,
        value: w
      })
    }, y.id))
  }), t[15] = c, t[16] = h, t[17] = p, t[18] = f) : f = t[18];
  let v;
  if (t[19] !== l || t[20] !== h || t[21] !== p || t[22] !== n.name) {
    let y;
    t[24] !== h || t[25] !== p || t[26] !== n.name ? (y = w => W$(Hgu, {
      modelId: n.name,
      parameter: w,
      currentValue: h(w.id),
      onValueChange: E => p({
        parameterId: w.id,
        value: E
      })
    }, w.id), t[24] = h, t[25] = p, t[26] = n.name, t[27] = y) : y = t[27], v = l.map(y), t[19] = l, t[20] = h, t[21] = p, t[22] = n.name, t[23] = v;
  } else v = t[23];
  let b;
  return t[28] !== g || t[29] !== f || t[30] !== v ? (b = l9s(fbv, {
    children: [g, f, v]
  }), t[28] = g, t[29] = f, t[30] = v, t[31] = b) : b = t[31], b;
}
function ybv(e) {
  const t = t$t(6),
    {
      model: n,
      parameters: i
    } = e,
    r = `${n.name} parameters`;
  let s;
  t[0] !== n || t[1] !== i ? (s = W$(Wgu, {
    model: n,
    parameters: i
  }), t[0] = n, t[1] = i, t[2] = s) : s = t[2];
  let o;
  return t[3] !== r || t[4] !== s ? (o = W$(vl.SubMenuContent, {
    "aria-label": r,
    "data-testid": "parameter-submenu",
    children: s
  }), t[3] = r, t[4] = s, t[5] = o) : o = t[5], o;
}