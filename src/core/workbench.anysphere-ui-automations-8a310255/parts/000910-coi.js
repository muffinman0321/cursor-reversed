function coi(r) {
  const e = mme(26),
    {
      modelId: a,
      parameter: s,
      currentValue: l,
      onValueChange: u,
      open: p,
      onOpenChange: m
    } = r;
  let b;
  e[0] !== a || e[1] !== u || e[2] !== s.id || e[3] !== s.values ? (b = {
    modelId: a,
    parameterId: s.id,
    values: s.values,
    onValueChange: u
  }, e[0] = a, e[1] = u, e[2] = s.id, e[3] = s.values, e[4] = b) : b = e[4];
  const g = Iin(b);
  let _;
  e[5] !== l || e[6] !== g ? (_ = g.find(P => P.value.value === l)?.value.displayName, e[5] = l, e[6] = g, e[7] = _) : _ = e[7];
  const k = _;
  let x;
  e[8] !== k || e[9] !== s.name ? (x = H_(ln.SubMenuTrigger, {
    trailing: k,
    children: s.name
  }), e[8] = k, e[9] = s.name, e[10] = x) : x = e[10];
  const C = `${s.name} options`,
    E = l ?? "";
  let A, $;
  e[11] !== g ? (A = i(P => g.find(j => j.value.value === P)?.select(), "t6"), $ = g.map(loi), e[11] = g, e[12] = A, e[13] = $) : (A = e[12], $ = e[13]);
  let I;
  e[14] !== E || e[15] !== A || e[16] !== $ ? (I = H_(ln.RadioGroup, {
    value: E,
    onValueChange: A,
    children: $
  }), e[14] = E, e[15] = A, e[16] = $, e[17] = I) : I = e[17];
  let R;
  e[18] !== C || e[19] !== I ? (R = H_(ln.SubMenuContent, {
    "aria-label": C,
    children: I
  }), e[18] = C, e[19] = I, e[20] = R) : R = e[20];
  let M;
  return e[21] !== m || e[22] !== p || e[23] !== x || e[24] !== R ? (M = gki(ln.SubMenu, {
    open: p,
    onOpenChange: m,
    children: [x, R]
  }), e[21] = m, e[22] = p, e[23] = x, e[24] = R, e[25] = M) : M = e[25], M;
}
i(coi, "MenuEnumParameterSubMenu");
function loi(r) {
  return H_(ln.RadioItem, {
    value: r.value.value,
    disabled: r.isBlocked,
    tooltip: r.tooltip,
    leading: r.showDismissibleBadgeDot ? H_(oBe, {
      testId: "parameter-value-dismissible-dot"
    }) : void 0,
    children: r.value.displayName
  }, r.value.value);
}
i(loi, "_temp");
function lBe(r) {
  const e = mme(4),
    {
      setModelParameter: a,
      onInteraction: s
    } = Ms();
  let l;
  return e[0] !== r || e[1] !== s || e[2] !== a ? (l = i(u => {
    const {
      parameterId: p,
      value: m
    } = u;
    a(r, p, m), s?.({
      kind: "variantSelected",
      modelId: r,
      parameterId: p,
      value: m
    });
  }, "t0"), e[0] = r, e[1] = s, e[2] = a, e[3] = l) : l = e[3], l;
}
i(lBe, "useModelParameterChangeHandler");
function uoi(r, e) {
  return r.length !== e.length ? !1 : r.every(a => e.find(l => l.id === a.id)?.value === a.value);
}
i(uoi, "parameterValuesMatchDefaults");
var aU = {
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
  },
  GFi = {
    alert: moi
  };
function doi(r) {
  const e = uB(51),
    {
      model: a,
      parameters: s,
      variant: l,
      hasSavedParameters: u,
      tooltipOverride: p
    } = r,
    {
      state: m,
      clearParameterPreferences: b,
      onInteraction: g,
      setModelParameter: _
    } = Ms();
  let k;
  e[0] !== s ? (k = i(q => s.find(H => H.id === q)?.value, "t1"), e[0] = s, e[1] = k) : k = e[1];
  const x = k;
  let C;
  if (e[2] !== u || e[3] !== a || e[4] !== s || e[5] !== m.maxMode) {
    const q = ain(a, m.maxMode).parameterValues;
    C = u || !uoi(s, q), e[2] = u, e[3] = a, e[4] = s, e[5] = m.maxMode, e[6] = C;
  } else C = e[6];
  const E = C;
  let A;
  if (e[7] !== a.name || e[8] !== m.selections) {
    let q;
    e[10] !== a.name ? (q = i(H => H.modelId === a.name, "t4"), e[10] = a.name, e[11] = q) : q = e[11], A = m.selections.find(q), e[7] = a.name, e[8] = m.selections, e[9] = A;
  } else A = e[9];
  const $ = A,
    I = m.multiModelMode && $ !== void 0 ? $.count ?? 1 : void 0;
  let R, M, P, j, L;
  if (e[12] !== x || e[13] !== a || e[14] !== g || e[15] !== I || e[16] !== _ || e[17] !== p || e[18] !== l) {
    const q = Qee(a.parameterDefinitions);
    let H;
    e[24] !== a ? (H = bj(a), e[24] = a, e[25] = H) : H = e[25];
    const Z = p ?? l.tooltipData?.markdownContent;
    e[26] !== H || e[27] !== Z ? (L = Tl(poi, {
      title: H,
      markdown: Z
    }), e[26] = H, e[27] = Z, e[28] = L) : L = e[28], R = Bi.Section, M = !0, e[29] !== a.name || e[30] !== I ? (P = I !== void 0 && Tl(yoi, {
      count: I,
      modelId: a.name
    }), e[29] = a.name, e[30] = I, e[31] = P) : P = e[31];
    let V;
    e[32] !== x || e[33] !== a.name || e[34] !== g || e[35] !== _ ? (V = i(K => Tl(woi, {
      modelId: a.name,
      parameter: K,
      currentValue: x(K.id),
      onValueChange: X => {
        _(a.name, K.id, X, {
          selectModelIfNeeded: !0,
          onApplied: i(() => {
            g?.({
              kind: "variantSelected",
              modelId: a.name,
              parameterId: K.id,
              value: X
            });
          }, "onApplied")
        });
      }
    }, K.id), "t10"), e[32] = x, e[33] = a.name, e[34] = g, e[35] = _, e[36] = V) : V = e[36], j = q.map(V), e[12] = x, e[13] = a, e[14] = g, e[15] = I, e[16] = _, e[17] = p, e[18] = l, e[19] = R, e[20] = M, e[21] = P, e[22] = j, e[23] = L;
  } else R = e[19], M = e[20], P = e[21], j = e[22], L = e[23];
  let z;
  e[37] !== R || e[38] !== M || e[39] !== P || e[40] !== j ? (z = gC(R, {
    noDivider: M,
    children: [P, j]
  }), e[37] = R, e[38] = M, e[39] = P, e[40] = j, e[41] = z) : z = e[41];
  let B;
  e[42] !== b || e[43] !== a.name || e[44] !== g || e[45] !== E ? (B = E && Tl(Bi.Section, {
    children: Tl(Bi.Item, {
      closeOnSelect: !1,
      "data-testid": "restore-defaults-submenu-btn",
      leading: Tl(Mn, {
        name: "arrow-ccw",
        size: "sm",
        color: "tertiary"
      }),
      onSelect: () => {
        b(a.name), g?.({
          kind: "modelParametersReset",
          modelId: a.name
        });
      },
      children: "Restore defaults"
    })
  }), e[42] = b, e[43] = a.name, e[44] = g, e[45] = E, e[46] = B) : B = e[46];
  let F;
  return e[47] !== L || e[48] !== z || e[49] !== B ? (F = gC(BAt, {
    children: [L, z, B]
  }), e[47] = L, e[48] = z, e[49] = B, e[50] = F) : F = e[50], F;
}
i(doi, "HoverOptionsSubmenu");
function poi(r) {
  const e = uB(10),
    {
      title: a,
      markdown: s
    } = r;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "ui-1yl5bsf"
  }, e[0] = l) : l = e[0];
  const u = l;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-19aaqeu ui-ue2tf0"
  }, e[1] = p) : p = e[1];
  const m = p;
  let b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = Ne({
    rootClass: "ui-model-picker__parameter-submenu-details",
    stylexStyles: aU.details
  }), e[2] = b) : b = e[2];
  const g = b;
  let _;
  e[3] !== a ? (_ = Tl("div", {
    ...u,
    "data-testid": "parameter-submenu-title",
    children: a
  }), e[3] = a, e[4] = _) : _ = e[4];
  let k;
  e[5] !== s ? (k = s !== void 0 && Tl("div", {
    ...m,
    "data-testid": "parameter-submenu-description",
    children: Tl(og, {
      customComponents: GFi,
      children: s
    })
  }), e[5] = s, e[6] = k) : k = e[6];
  let x;
  return e[7] !== _ || e[8] !== k ? (x = Tl(Bi.Section, {
    noDivider: !0,
    children: gC("div", {
      className: g.className,
      style: g.style,
      children: [_, k]
    })
  }), e[7] = _, e[8] = k, e[9] = x) : x = e[9], x;
}
i(poi, "OptionsHeader");
function moi(r) {
  const e = uB(11);
  let a, s;
  e[0] !== r.variant ? (s = foi(r.variant), a = _n(aU.alert, hoi(s)), e[0] = r.variant, e[1] = a, e[2] = s) : (a = e[1], s = e[2]);
  const l = a;
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9"
  }, e[3] = u) : u = e[3];
  const p = u,
    m = `parameter-warning-${s}`;
  let b;
  e[4] !== r.children ? (b = Tl("div", {
    ...p,
    children: r.children
  }), e[4] = r.children, e[5] = b) : b = e[5];
  let g;
  return e[6] !== l || e[7] !== m || e[8] !== b || e[9] !== s ? (g = Tl("div", {
    ...l,
    "data-alert-tone": s,
    "data-testid": m,
    children: b
  }), e[6] = l, e[7] = m, e[8] = b, e[9] = s, e[10] = g) : g = e[10], g;
}
i(moi, "BackendAlertBanner");
function foi(r) {
  switch (r) {
    case "default":
    case "warning":
    case "serious":
      return r;
    default:
      return "default";
  }
}
i(foi, "backendAlertVariant");
function hoi(r) {
  switch (r) {
    case "default":
      return aU.alertDefault;
    case "warning":
      return aU.alertWarning;
    case "serious":
      return aU.alertSerious;
  }
}
i(hoi, "alertStyleForVariant");
function goi(r) {
  switch (r.id) {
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
i(goi, "parameterRowIconName");
function boi(r) {
  const e = uB(20),
    {
      iconName: a,
      label: s,
      value: l,
      emphasis: u,
      "data-testid": p
    } = r,
    m = u === void 0 ? !1 : u;
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = c0e({}, aU.readOnlyRow), e[0] = b) : b = e[0];
  const g = b;
  let _;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (_ = Pen(), e[1] = _) : _ = e[1];
  const k = _;
  let x;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (x = {
    0: {},
    1: {
      className: "ui-1izesbo"
    }
  }, e[2] = x) : x = e[2];
  const C = x[!!m << 0];
  let E;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (E = {
    0: {
      className: "ui-4b2ntj ui-uxw1ft"
    },
    1: {
      className: "ui-uxw1ft ui-1izesbo"
    }
  }, e[3] = E) : E = e[3];
  const A = E[!!m << 0],
    $ = m ? "yellow" : "tertiary";
  let I;
  e[4] !== a || e[5] !== $ ? (I = Tl(Mn, {
    name: a,
    size: "sm",
    color: $
  }), e[4] = a, e[5] = $, e[6] = I) : I = e[6];
  let R;
  e[7] !== l || e[8] !== A ? (R = Tl("div", {
    className: k.className,
    style: k.style,
    children: Tl("span", {
      ...A,
      children: l
    })
  }), e[7] = l, e[8] = A, e[9] = R) : R = e[9];
  let M;
  e[10] !== s || e[11] !== C ? (M = Tl("span", {
    ...C,
    children: s
  }), e[10] = s, e[11] = C, e[12] = M) : M = e[12];
  let P;
  e[13] !== I || e[14] !== R || e[15] !== M ? (P = Tl(pj, {
    leading: I,
    trailing: R,
    children: M
  }), e[13] = I, e[14] = R, e[15] = M, e[16] = P) : P = e[16];
  let j;
  return e[17] !== p || e[18] !== P ? (j = Tl("div", {
    "data-testid": p,
    className: g.className,
    style: g.style,
    children: P
  }), e[17] = p, e[18] = P, e[19] = j) : j = e[19], j;
}
i(boi, "InfoRow");
function Nin(r) {
  const e = uB(12),
    {
      name: a,
      markdown: s
    } = r;
  let l;
  e[0] !== s ? (l = s?.trim(), e[0] = s, e[1] = l) : l = e[1];
  const u = l;
  let p;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (p = Ne({
    rootClass: "ui-model-picker__parameter-submenu-details",
    stylexStyles: aU.details
  }), e[2] = p) : p = e[2];
  const m = p;
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-1yl5bsf"
  }, e[3] = b) : b = e[3];
  const g = b;
  let _;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "ui-19aaqeu ui-ue2tf0"
  }, e[4] = _) : _ = e[4];
  const k = _;
  let x;
  e[5] !== a ? (x = Tl("span", {
    ...g,
    children: Tl(og, {
      children: a
    })
  }), e[5] = a, e[6] = x) : x = e[6];
  let C;
  e[7] !== u ? (C = u !== void 0 && u.length > 0 && Tl("span", {
    ...k,
    "data-testid": "parameter-value-info",
    children: Tl(og, {
      children: u
    })
  }), e[7] = u, e[8] = C) : C = e[8];
  let E;
  return e[9] !== x || e[10] !== C ? (E = Tl(Bi.Section, {
    noDivider: !0,
    children: gC("div", {
      className: m.className,
      style: m.style,
      children: [x, C]
    })
  }), e[9] = x, e[10] = C, e[11] = E) : E = e[11], E;
}
i(Nin, "ParameterValueMenuHeader");
function yoi(r) {
  const e = uB(17),
    {
      count: a,
      modelId: s
    } = r,
    {
      labels: l
    } = Ms();
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, e[0] = u) : u = e[0];
  const p = u;
  let m;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (m = Tl(Mn, {
    name: "layers",
    size: "sm",
    color: "tertiary"
  }), e[1] = m) : m = e[1];
  let b;
  e[2] !== a ? (b = gC("span", {
    ...p,
    children: [a, "x"]
  }), e[2] = a, e[3] = b) : b = e[3];
  let g;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (g = Tl(Mn, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), e[4] = g) : g = e[4];
  let _;
  e[5] !== b ? (_ = Tl(Bi.SubMenuTrigger, {
    label: "Count",
    leading: m,
    trailing: gC(BAt, {
      children: [b, g]
    }),
    children: "Count"
  }), e[5] = b, e[6] = _) : _ = e[6];
  let k;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (k = Tl(Nin, {
    name: "Count",
    markdown: void 0
  }), e[7] = k) : k = e[7];
  let x;
  e[8] !== a || e[9] !== s ? (x = Tl(Bi.Section, {
    noDivider: !0,
    children: Tl(Ain, {
      count: a,
      modelId: s
    })
  }), e[8] = a, e[9] = s, e[10] = x) : x = e[10];
  let C;
  e[11] !== l.countOptions || e[12] !== x ? (C = gC(Bi.SubMenuContent, {
    "aria-label": l.countOptions,
    "data-testid": "model-count-options-submenu",
    minWidth: Xee,
    maxWidth: Xee,
    children: [k, x]
  }), e[11] = l.countOptions, e[12] = x, e[13] = C) : C = e[13];
  let E;
  return e[14] !== _ || e[15] !== C ? (E = gC(Bi.SubMenu, {
    trigger: "hover",
    placement: "right",
    closeOnSelect: !1,
    children: [_, C]
  }), e[14] = _, e[15] = C, e[16] = E) : E = e[16], E;
}
i(yoi, "ModelCountRow");
function woi(r) {
  const e = uB(39),
    {
      modelId: a,
      parameter: s,
      currentValue: l,
      onValueChange: u
    } = r,
    p = s.values;
  let m;
  if (e[0] !== l || e[1] !== p) {
    let F;
    e[3] !== l ? (F = i(q => q.value === l, "t2"), e[3] = l, e[4] = F) : F = e[4], m = p.find(F), e[0] = l, e[1] = p, e[2] = m;
  } else m = e[2];
  const b = m;
  let g;
  e[5] !== s ? (g = goi(s), e[5] = s, e[6] = g) : g = e[6];
  const _ = g,
    k = b?.displayName ?? l ?? "",
    x = s.markdownTooltip;
  if (p.length <= 1) {
    let F;
    return e[7] !== k || e[8] !== _ || e[9] !== s.name ? (F = Tl(boi, {
      iconName: _,
      label: s.name,
      value: k
    }), e[7] = k, e[8] = _, e[9] = s.name, e[10] = F) : F = e[10], F;
  }
  let C;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (C = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, e[11] = C) : C = e[11];
  const E = C;
  let A;
  e[12] !== _ ? (A = Tl(Mn, {
    name: _,
    size: "sm",
    color: "tertiary"
  }), e[12] = _, e[13] = A) : A = e[13];
  let $;
  e[14] !== k ? ($ = Tl("span", {
    ...E,
    children: k
  }), e[14] = k, e[15] = $) : $ = e[15];
  let I;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (I = Tl(Mn, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), e[16] = I) : I = e[16];
  let R;
  e[17] !== $ ? (R = gC(BAt, {
    children: [$, I]
  }), e[17] = $, e[18] = R) : R = e[18];
  let M;
  e[19] !== s.name || e[20] !== A || e[21] !== R ? (M = Tl(Bi.SubMenuTrigger, {
    label: s.name,
    leading: A,
    trailing: R,
    children: s.name
  }), e[19] = s.name, e[20] = A, e[21] = R, e[22] = M) : M = e[22];
  const P = `${s.name} options`;
  let j;
  e[23] !== s.name || e[24] !== x ? (j = Tl(Nin, {
    name: s.name,
    markdown: x
  }), e[23] = s.name, e[24] = x, e[25] = j) : j = e[25];
  let L;
  e[26] !== l || e[27] !== a || e[28] !== u || e[29] !== p || e[30] !== s.id ? (L = Tl(Bi.Section, {
    noDivider: !0,
    children: Tl(cBe, {
      modelId: a,
      parameterId: s.id,
      values: p,
      currentValue: l,
      onValueChange: u,
      closeOnSelect: !1,
      selectionAppearance: "indicator-and-background"
    })
  }), e[26] = l, e[27] = a, e[28] = u, e[29] = p, e[30] = s.id, e[31] = L) : L = e[31];
  let z;
  e[32] !== j || e[33] !== L || e[34] !== P ? (z = gC(Bi.SubMenuContent, {
    "aria-label": P,
    "data-testid": "parameter-value-submenu",
    minWidth: Xee,
    maxWidth: Xee,
    children: [j, L]
  }), e[32] = j, e[33] = L, e[34] = P, e[35] = z) : z = e[35];
  let B;
  return e[36] !== z || e[37] !== M ? (B = gC(Bi.SubMenu, {
    trigger: "hover",
    placement: "right",
    closeOnSelect: !1,
    children: [M, z]
  }), e[36] = z, e[37] = M, e[38] = B) : B = e[38], B;
}
i(woi, "ParameterRow");
var WFi = uki(i(function (e) {
  const a = OAt(41),
    {
      model: s,
      variant: l,
      isSelected: u,
      multiModelMode: p,
      count: m,
      parameters: b,
      itemRef: g,
      anchorRef: _,
      isDisabled: k,
      disabled: x,
      onSelect: C,
      onOpenOptions: E,
      optionsOpen: A,
      onOptionsOpenChange: $,
      hoverOptionsEnabled: I,
      hasSavedParameters: R,
      searchQuery: M,
      tooltipMarkdown: P
    } = e,
    j = x === void 0 ? !1 : x,
    L = R === void 0 ? !1 : R,
    {
      state: z
    } = Ms();
  if (!I) {
    let H;
    a[0] !== s || a[1] !== z || a[2] !== P ? (H = P ?? bin(s, z.maxMode), a[0] = s, a[1] = z, a[2] = P, a[3] = H) : H = a[3];
    let Z;
    return a[4] !== _ || a[5] !== m || a[6] !== j || a[7] !== k || a[8] !== u || a[9] !== g || a[10] !== s || a[11] !== p || a[12] !== C || a[13] !== M || a[14] !== H || a[15] !== l ? (Z = Xk(_oi, {
      model: s,
      variant: l,
      isSelected: u,
      multiModelMode: p,
      count: m,
      itemRef: g,
      anchorRef: _,
      isDisabled: k,
      disabled: j,
      onSelect: C,
      searchQuery: M,
      tooltipMarkdown: H
    }), a[4] = _, a[5] = m, a[6] = j, a[7] = k, a[8] = u, a[9] = g, a[10] = s, a[11] = p, a[12] = C, a[13] = M, a[14] = H, a[15] = l, a[16] = Z) : Z = a[16], Z;
  }
  let B;
  a[17] !== m || a[18] !== j || a[19] !== k || a[20] !== u || a[21] !== g || a[22] !== s || a[23] !== p || a[24] !== E || a[25] !== C || a[26] !== M || a[27] !== l ? (B = Xk(voi, {
    model: s,
    variant: l,
    isSelected: u,
    multiModelMode: p,
    count: m,
    itemRef: g,
    isDisabled: k,
    disabled: j,
    onSelect: C,
    onOpenOptions: E,
    searchQuery: M
  }), a[17] = m, a[18] = j, a[19] = k, a[20] = u, a[21] = g, a[22] = s, a[23] = p, a[24] = E, a[25] = C, a[26] = M, a[27] = l, a[28] = B) : B = a[28];
  let F;
  a[29] !== L || a[30] !== s || a[31] !== A || a[32] !== b || a[33] !== P || a[34] !== l ? (F = A && Xk(Bi.SubMenuContent, {
    "aria-label": `${s.name} parameters`,
    "data-testid": "parameter-submenu",
    minWidth: Xee,
    maxWidth: Xee,
    children: Xk(doi, {
      model: s,
      parameters: b,
      variant: l,
      hasSavedParameters: L,
      tooltipOverride: P
    })
  }), a[29] = L, a[30] = s, a[31] = A, a[32] = b, a[33] = P, a[34] = l, a[35] = F) : F = a[35];
  let q;
  return a[36] !== $ || a[37] !== A || a[38] !== B || a[39] !== F ? (q = bki(Bi.SubMenu, {
    trigger: "hover",
    hoverOpenDelay: 0,
    placement: "right",
    closeOnSelect: !1,
    open: A,
    onOpenChange: $,
    dismissOnReferenceScroll: !0,
    children: [B, F]
  }), a[36] = $, a[37] = A, a[38] = B, a[39] = F, a[40] = q) : q = a[40], q;
}, "HoverModelItem"));
function _oi(r) {
  const e = OAt(29),
    {
      model: a,
      variant: s,
      isSelected: l,
      multiModelMode: u,
      count: p,
      itemRef: m,
      anchorRef: b,
      isDisabled: g,
      disabled: _,
      onSelect: k,
      searchQuery: x,
      tooltipMarkdown: C
    } = r,
    {
      closeMenuOnModelSelect: E
    } = Ms();
  let A;
  e[0] !== m ? (A = i(B => {
    m(B instanceof HTMLLIElement ? B : null);
  }, "t1"), e[0] = m, e[1] = A) : A = e[1];
  const $ = A,
    I = !u && E,
    R = `model-item-${a.name}`;
  let M;
  e[2] !== l || e[3] !== u ? (M = u ? Xk(b8, {
    checked: l,
    variant: "neutral"
  }) : void 0, e[2] = l, e[3] = u, e[4] = M) : M = e[4];
  let P;
  e[5] !== b || e[6] !== p || e[7] !== l || e[8] !== a.name || e[9] !== u ? (P = l ? Xk(Tin, {
    modelId: a.name,
    anchorRef: b,
    isSelected: l,
    multiModelMode: u,
    count: p
  }) : void 0, e[5] = b, e[6] = p, e[7] = l, e[8] = a.name, e[9] = u, e[10] = P) : P = e[10];
  let j;
  e[11] !== C ? (j = C ? () => Xk(og, {
    children: C
  }) : void 0, e[11] = C, e[12] = j) : j = e[12];
  let L;
  e[13] !== g || e[14] !== a || e[15] !== u || e[16] !== x || e[17] !== s ? (L = Xk(Jee, {
    model: a,
    variant: s,
    multiModelMode: u,
    isDisabled: g,
    searchQuery: x
  }), e[13] = g, e[14] = a, e[15] = u, e[16] = x, e[17] = s, e[18] = L) : L = e[18];
  let z;
  return e[19] !== _ || e[20] !== k || e[21] !== $ || e[22] !== I || e[23] !== R || e[24] !== M || e[25] !== P || e[26] !== j || e[27] !== L ? (z = Xk(Bi.Item, {
    ref: $,
    onSelect: k,
    disabled: _,
    closeOnSelect: I,
    "data-testid": R,
    leading: M,
    trailing: P,
    tooltip: j,
    children: L
  }), e[19] = _, e[20] = k, e[21] = $, e[22] = I, e[23] = R, e[24] = M, e[25] = P, e[26] = j, e[27] = L, e[28] = z) : z = e[28], z;
}
i(_oi, "PlainModelRow");
function voi(r) {
  const e = OAt(28),
    {
      model: a,
      variant: s,
      isSelected: l,
      multiModelMode: u,
      count: p,
      itemRef: m,
      isDisabled: b,
      disabled: g,
      onSelect: _,
      onOpenOptions: k,
      searchQuery: x
    } = r,
    {
      closeMenuOnModelSelect: C
    } = Ms(),
    E = Bd();
  let A;
  e[0] !== m ? (A = i(B => {
    m(B instanceof HTMLLIElement ? B : null);
  }, "t1"), e[0] = m, e[1] = A) : A = e[1];
  const $ = A;
  let I;
  e[2] !== E || e[3] !== k ? (I = i(B => {
    V$(B.key, E) === "end" && k() === !1 && (B.preventDefault(), B.stopPropagation());
  }, "t2"), e[2] = E, e[3] = k, e[4] = I) : I = e[4];
  const R = !u && C,
    M = `model-item-${a.name}`;
  let P;
  e[5] !== l || e[6] !== u ? (P = u ? Xk(b8, {
    checked: l,
    variant: "neutral"
  }) : void 0, e[5] = l, e[6] = u, e[7] = P) : P = e[7];
  let j;
  e[8] !== p || e[9] !== l || e[10] !== u ? (j = l ? Xk(aBe, {
    isSelected: l,
    multiModelMode: u,
    count: p
  }) : void 0, e[8] = p, e[9] = l, e[10] = u, e[11] = j) : j = e[11];
  let L;
  e[12] !== b || e[13] !== a || e[14] !== u || e[15] !== x || e[16] !== s ? (L = Xk(Jee, {
    model: a,
    variant: s,
    multiModelMode: u,
    isDisabled: b,
    searchQuery: x
  }), e[12] = b, e[13] = a, e[14] = u, e[15] = x, e[16] = s, e[17] = L) : L = e[17];
  let z;
  return e[18] !== g || e[19] !== _ || e[20] !== $ || e[21] !== I || e[22] !== R || e[23] !== M || e[24] !== P || e[25] !== j || e[26] !== L ? (z = Xk(Bi.SubMenuItem, {
    ref: $,
    onSelect: _,
    onKeyDown: I,
    disabled: g,
    closeOnSelect: R,
    "data-testid": M,
    leading: P,
    trailing: j,
    showChevron: !1,
    children: L
  }), e[18] = g, e[19] = _, e[20] = $, e[21] = I, e[22] = R, e[23] = M, e[24] = P, e[25] = j, e[26] = L, e[27] = z) : z = e[27], z;
}
i(voi, "HoverOptionsTriggerRow"), e3(), mIe();
function koi(r) {
  const e = EY(12),
    {
      modelId: a,
      parameter: s,
      currentValue: l,
      onValueChange: u
    } = r,
    p = s.markdownTooltip;
  let m;
  e[0] !== p ? (m = p ? () => Ab(og, {
    children: p
  }) : void 0, e[0] = p, e[1] = m) : m = e[1];
  let b;
  e[2] !== l || e[3] !== a || e[4] !== u || e[5] !== s.id || e[6] !== s.values ? (b = Ab(cBe, {
    modelId: a,
    parameterId: s.id,
    values: s.values,
    currentValue: l,
    onValueChange: u,
    closeOnSelect: !1
  }), e[2] = l, e[3] = a, e[4] = u, e[5] = s.id, e[6] = s.values, e[7] = b) : b = e[7];
  let g;
  return e[8] !== s.name || e[9] !== m || e[10] !== b ? (g = Ab(Bi.Section, {
    title: s.name,
    tooltip: m,
    children: b
  }), e[8] = s.name, e[9] = m, e[10] = b, e[11] = g) : g = e[11], g;
}
i(koi, "EnumParameterSection");
function Rin(r) {
  const e = EY(6);
  if (r.parameter.kind === "boolean") {
    let s;
    return e[0] !== r.currentValue || e[1] !== r.onValueChange || e[2] !== r.parameter ? (s = Ab(sBe, {
      parameter: r.parameter,
      currentValue: r.currentValue,
      onValueChange: r.onValueChange
    }), e[0] = r.currentValue, e[1] = r.onValueChange, e[2] = r.parameter, e[3] = s) : s = e[3], s;
  }
  let a;
  return e[4] !== r ? (a = Ab(koi, {
    ...r,
    parameter: r.parameter
  }), e[4] = r, e[5] = a) : a = e[5], a;
}
i(Rin, "ParameterSection");
function xoi(r) {
  const e = r.findIndex(u => u.kind === "boolean");
  if (e === -1) return {
    beforeOptions: r.filter(u => u.kind === "enum"),
    booleanParams: [],
    afterOptions: []
  };
  const a = [],
    s = [],
    l = [];
  return r.forEach((u, p) => {
    u.kind === "boolean" ? s.push(u) : p < e ? a.push(u) : l.push(u);
  }), {
    beforeOptions: a,
    booleanParams: s,
    afterOptions: l
  };
}
i(xoi, "partitionParametersForOptionsSection");
function Coi(r) {
  const e = EY(13),
    {
      onEdit: a,
      rootStyle: s
    } = r,
    {
      labels: l
    } = Ms(),
    {
      getTriggerProps: u
    } = Bi.SubMenu.useContext();
  let p;
  e[0] !== u ? (p = u(), e[0] = u, e[1] = p) : p = e[1];
  const m = p;
  let b, g;
  e[2] !== m ? ({
    onClick: b,
    ...g
  } = m, e[2] = m, e[3] = b, e[4] = g) : (b = e[3], g = e[4]);
  let _;
  e[5] !== b || e[6] !== a ? (_ = i(x => {
    x.stopPropagation(), a?.(), typeof b == "function" && b(x);
  }, "t2"), e[5] = b, e[6] = a, e[7] = _) : _ = e[7];
  let k;
  return e[8] !== l.editParameters || e[9] !== g || e[10] !== s || e[11] !== _ ? (k = Ab($a, {
    variant: "text",
    size: "sm",
    rootStyle: s,
    frame: "content",
    className: "ui-model-picker__edit-btn",
    "data-testid": "parameter-edit-btn",
    ...g,
    onClick: _,
    children: l.editParameters
  }), e[8] = l.editParameters, e[9] = g, e[10] = s, e[11] = _, e[12] = k) : k = e[12], k;
}
i(Coi, "EditButton");
function Min(r) {
  const e = EY(32),
    {
      model: a,
      parameters: s
    } = r;
  let l;
  e[0] !== a.parameterDefinitions ? (l = Qee(a.parameterDefinitions), e[0] = a.parameterDefinitions, e[1] = l) : l = e[1];
  const u = l;
  let p;
  e[2] !== u ? (p = xoi(u), e[2] = u, e[3] = p) : p = e[3];
  const {
    beforeOptions: m,
    booleanParams: b,
    afterOptions: g
  } = p;
  let _;
  e[4] !== s ? (_ = i(I => s.find(R => R.id === I)?.value, "t3"), e[4] = s, e[5] = _) : _ = e[5];
  const k = _,
    x = lBe(a.name);
  let C;
  if (e[6] !== m || e[7] !== k || e[8] !== x || e[9] !== a.name) {
    let I;
    e[11] !== k || e[12] !== x || e[13] !== a.name ? (I = i(R => Ab(Rin, {
      modelId: a.name,
      parameter: R,
      currentValue: k(R.id),
      onValueChange: M => x({
        parameterId: R.id,
        value: M
      })
    }, R.id), "t5"), e[11] = k, e[12] = x, e[13] = a.name, e[14] = I) : I = e[14], C = m.map(I), e[6] = m, e[7] = k, e[8] = x, e[9] = a.name, e[10] = C;
  } else C = e[10];
  let E;
  e[15] !== b || e[16] !== k || e[17] !== x ? (E = b.length > 0 && Ab(Bi.Section, {
    title: "Options",
    children: b.map(I => Ab(sBe, {
      parameter: I,
      currentValue: k(I.id),
      onValueChange: R => x({
        parameterId: I.id,
        value: R
      })
    }, I.id))
  }), e[15] = b, e[16] = k, e[17] = x, e[18] = E) : E = e[18];
  let A;
  if (e[19] !== g || e[20] !== k || e[21] !== x || e[22] !== a.name) {
    let I;
    e[24] !== k || e[25] !== x || e[26] !== a.name ? (I = i(R => Ab(Rin, {
      modelId: a.name,
      parameter: R,
      currentValue: k(R.id),
      onValueChange: M => x({
        parameterId: R.id,
        value: M
      })
    }, R.id), "t7"), e[24] = k, e[25] = x, e[26] = a.name, e[27] = I) : I = e[27], A = g.map(I), e[19] = g, e[20] = k, e[21] = x, e[22] = a.name, e[23] = A;
  } else A = e[23];
  let $;
  return e[28] !== C || e[29] !== E || e[30] !== A ? ($ = qAt(yki, {
    children: [C, E, A]
  }), e[28] = C, e[29] = E, e[30] = A, e[31] = $) : $ = e[31], $;
}
i(Min, "LegacyModelOptionsContent");
function Soi(r) {
  const e = EY(6),
    {
      model: a,
      parameters: s
    } = r,
    l = `${a.name} parameters`;
  let u;
  e[0] !== a || e[1] !== s ? (u = Ab(Min, {
    model: a,
    parameters: s
  }), e[0] = a, e[1] = s, e[2] = u) : u = e[2];
  let p;
  return e[3] !== l || e[4] !== u ? (p = Ab(Bi.SubMenuContent, {
    "aria-label": l,
    "data-testid": "parameter-submenu",
    children: u
  }), e[3] = l, e[4] = u, e[5] = p) : p = e[5], p;
}
i(Soi, "LegacyOptionsSubmenu");
function Eoi(r) {
  const e = EY(45),
    {
      model: a,
      variant: s,
      isSelected: l,
      multiModelMode: u,
      count: p,
      parameters: m,
      itemRef: b,
      anchorRef: g,
      isDisabled: _,
      disabled: k,
      onSelect: x,
      onEdit: C,
      tagline: E,
      hasSavedParameters: A,
      searchQuery: $,
      tooltipOverride: I,
      hideOptionsEdit: R
    } = r,
    M = k === void 0 ? !1 : k,
    P = A === void 0 ? !1 : A,
    j = R === void 0 ? !1 : R,
    {
      state: L,
      clearParameterPreferences: z,
      closeMenuOnModelSelect: B,
      disableModelParameterEditing: F,
      onInteraction: q
    } = Ms(),
    H = Bd(),
    V = a.parameterDefinitions.length > 0 && !j && !F;
  let K;
  e[0] !== a || e[1] !== L.maxMode || e[2] !== I || e[3] !== s ? (K = rBe({
    model: a,
    variant: s,
    maxMode: L.maxMode,
    override: I
  }), e[0] = a, e[1] = L.maxMode, e[2] = I, e[3] = s, e[4] = K) : K = e[4];
  const X = K,
    J = V || l;
  let te;
  e[5] !== V || e[6] !== H || e[7] !== C ? (te = i(de => {
    V$(de.key, H) === "end" && V && C?.();
  }, "t5"), e[5] = V, e[6] = H, e[7] = C, e[8] = te) : te = e[8];
  const ne = !u && B,
    ie = `model-item-${a.name}`;
  let W;
  e[9] !== l || e[10] !== u ? (W = u ? Ab(b8, {
    checked: l,
    variant: "neutral"
  }) : void 0, e[9] = l, e[10] = u, e[11] = W) : W = e[11];
  let oe;
  e[12] !== g || e[13] !== V || e[14] !== z || e[15] !== p || e[16] !== J || e[17] !== P || e[18] !== l || e[19] !== a || e[20] !== u || e[21] !== C || e[22] !== q || e[23] !== m ? (oe = J ? qAt(Tin, {
    modelId: a.name,
    anchorRef: g,
    isSelected: l,
    multiModelMode: u,
    count: p,
    replaceSelectionIndicatorOnRowActive: V,
    children: [P && V && Ab(ioi, {
      onReset: () => {
        z(a.name), q?.({
          kind: "modelParametersReset",
          modelId: a.name
        });
      }
    }), V && qAt(Bi.SubMenu, {
      trigger: "click",
      placement: "right",
      anchorRef: g,
      offset: 6,
      closeOnSelect: !1,
      dismissOnReferenceScroll: !0,
      children: [Ab(Coi, {
        onEdit: C,
        rootStyle: l && u ? void 0 : FTt
      }), Ab(Soi, {
        model: a,
        parameters: m
      })]
    })]
  }) : void 0, e[12] = g, e[13] = V, e[14] = z, e[15] = p, e[16] = J, e[17] = P, e[18] = l, e[19] = a, e[20] = u, e[21] = C, e[22] = q, e[23] = m, e[24] = oe) : oe = e[24];
  let le;
  e[25] !== X ? (le = X ? () => Ab(og, {
    children: X
  }) : void 0, e[25] = X, e[26] = le) : le = e[26];
  let Q;
  e[27] !== _ || e[28] !== a || e[29] !== u || e[30] !== $ || e[31] !== E || e[32] !== s ? (Q = Ab(Jee, {
    model: a,
    variant: s,
    multiModelMode: u,
    isDisabled: _,
    searchQuery: $,
    tagline: E
  }), e[27] = _, e[28] = a, e[29] = u, e[30] = $, e[31] = E, e[32] = s, e[33] = Q) : Q = e[33];
  let ce;
  return e[34] !== M || e[35] !== b || e[36] !== x || e[37] !== le || e[38] !== Q || e[39] !== te || e[40] !== ne || e[41] !== ie || e[42] !== W || e[43] !== oe ? (ce = Ab(Bi.Item, {
    ref: b,
    onSelect: x,
    onKeyDown: te,
    disabled: M,
    closeOnSelect: ne,
    "data-testid": ie,
    leading: W,
    trailing: oe,
    tooltip: le,
    children: Q
  }), e[34] = M, e[35] = b, e[36] = x, e[37] = le, e[38] = Q, e[39] = te, e[40] = ne, e[41] = ie, e[42] = W, e[43] = oe, e[44] = ce) : ce = e[44], ce;
}
i(Eoi, "LegacyModelItem"), Aa();
function uBe() {
  const r = z$e(4),
    {
      displayConfiguration: e
    } = Ms();
  let a;
  r[0] !== e ? (a = X0e(e), r[0] = e, r[1] = a) : a = r[1];
  const s = a;
  if (s === void 0) return null;
  let l;
  return r[2] !== s ? (l = bC(Bi.Section, {
    children: bC("div", {
      className: "ui-f6zju3 ui-yupq46 ui-cnij5n ui-1xc7y5k ui-4b2ntj ui-fifm61 ui-1d3mw78 ui-20ajya ui-eaf4i8",
      "data-testid": "model-selection-restriction-notice",
      children: s
    })
  }), r[2] = s, r[3] = l) : l = r[3], l;
}
i(uBe, "ModelSelectionRestrictionNotice");
function Y0e(r) {
  const e = z$e(6),
    {
      onAddModels: a
    } = r,
    {
      showAllModels: s,
      defaultVisibleModelIds: l,
      onInteraction: u,
      displayConfiguration: p
    } = Ms();
  if (!(!!a && !fin(p) && !(l !== void 0 && !s))) return null;
  let b;
  e[0] !== a || e[1] !== u ? (b = i(() => {
    a?.(), u?.({
      kind: "addModelsRequested"
    });
  }, "t1"), e[0] = a, e[1] = u, e[2] = b) : b = e[2];
  let g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = bC("span", {
    className: "ui-19aaqeu",
    children: "Add Models"
  }), e[3] = g) : g = e[3];
  let _;
  return e[4] !== b ? (_ = bC(Bi.Section, {
    children: bC(Bi.Item, {
      onSelect: b,
      children: g
    })
  }), e[4] = b, e[5] = _) : _ = e[5], _;
}
i(Y0e, "ModelPickerAddModelsButton");
function Aoi() {
  const r = z$e(12),
    {
      enterNamedModelsView: e,
      displayConfiguration: a,
      onInteraction: s
    } = Ms();
  let l, u;
  r[0] !== a ? (l = gin(a), u = O0(l), r[0] = a, r[1] = l, r[2] = u) : (l = r[1], u = r[2]);
  const p = u;
  if (l == null) return null;
  let m;
  r[3] !== e || r[4] !== s ? (m = i(() => {
    e(), s?.({
      kind: "viewChanged",
      from: "routed",
      to: "named"
    });
  }, "t1"), r[3] = e, r[4] = s, r[5] = m) : m = r[5];
  let b;
  r[6] !== l ? (b = bC(og, {
    children: l
  }), r[6] = l, r[7] = b) : b = r[7];
  let g;
  return r[8] !== p || r[9] !== m || r[10] !== b ? (g = bC(Bi.Section, {
    children: bC(Bi.Item, {
      label: p,
      onSelect: m,
      closeOnSelect: !1,
      "data-testid": "routed-model-to-named-view-button",
      children: b
    })
  }), r[8] = p, r[9] = m, r[10] = b, r[11] = g) : g = r[11], g;
}
i(Aoi, "RoutedModelToNamedViewButton");
function Toi() {
  const r = z$e(8),
    {
      enterRoutedModelView: e,
      displayConfiguration: a,
      onInteraction: s
    } = Ms(),
    {
      listRef: l
    } = Z$(),
    u = Oai(a);
  let p;
  r[0] === Symbol.for("react.memo_cache_sentinel") ? (p = O0("Auto"), r[0] = p) : p = r[0];
  const m = p;
  if (u == null) return null;
  let b;
  r[1] !== e || r[2] !== l || r[3] !== s ? (b = i(() => {
    e(), requestAnimationFrame(() => {
      l.current.find($oi)?.focus({
        preventScroll: !0
      });
    }), s?.({
      kind: "viewChanged",
      from: "named",
      to: "routed"
    });
  }, "t1"), r[1] = e, r[2] = l, r[3] = s, r[4] = b) : b = r[4];
  let g;
  r[5] === Symbol.for("react.memo_cache_sentinel") ? (g = bC(Mn, {
    name: "chevron-right",
    color: "tertiary"
  }), r[5] = g) : g = r[5];
  let _;
  return r[6] !== b ? (_ = bC(Bi.Section, {
    children: bC(Bi.Item, {
      label: m,
      onSelect: b,
      closeOnSelect: !1,
      trailing: g,
      "data-testid": "named-view-to-routed-model-view",
      children: "Auto"
    })
  }), r[6] = b, r[7] = _) : _ = r[7], _;
}
i(Toi, "NamedViewToRoutedModelViewButton");
function $oi(r) {
  return r instanceof HTMLElement;
}
i($oi, "_temp");
var HFi = ".ui-scroll-area__viewport";
function Ioi(r) {
  const e = r.closest(HFi);
  if (e === null) {
    typeof r.scrollIntoView == "function" && r.scrollIntoView({
      block: "nearest",
      inline: "nearest"
    });
    return;
  }
  const a = r.getBoundingClientRect(),
    s = e.getBoundingClientRect();
  a.bottom > s.bottom ? e.scrollTop += a.bottom - s.bottom : a.top < s.top && (e.scrollTop -= s.top - a.top);
}
i(Ioi, "scrollElementIntoNearestScrollport");