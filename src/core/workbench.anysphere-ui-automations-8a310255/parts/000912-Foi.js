function Foi(r) {
  const e = B$e(37),
    {
      composedControls: a,
      hideAutoToggle: s,
      effortFirstSubmenu: l,
      footer: u,
      hideMaxToggle: p,
      hideSearchBar: m,
      hideMultiModelToggle: b,
      onAddModels: g,
      rowMode: _
    } = r,
    k = a === void 0 ? qin : a,
    x = l === void 0 ? !1 : l,
    {
      displayConfiguration: C,
      labels: E
    } = Ms();
  let A;
  e[0] !== C || e[1] !== x || e[2] !== s || e[3] !== p || e[4] !== b ? (A = bBe({
    displayConfiguration: C,
    searching: !1,
    effortFirstSubmenu: x,
    hideAutoToggle: s,
    hideMaxToggle: p,
    hideMultiModelToggle: b
  }), e[0] = C, e[1] = x, e[2] = s, e[3] = p, e[4] = b, e[5] = A) : A = e[5];
  const {
    showAutoToggle: $,
    showMaxToggle: I,
    showMultiModelToggle: R,
    useLegacyAutoRow: M
  } = A;
  let P;
  e[6] !== C || e[7] !== s ? (P = nBe(C, s), e[6] = C, e[7] = s, e[8] = P) : P = e[8];
  const j = P;
  let L;
  e[9] !== m || e[10] !== E ? (L = !m && Ep(Bi.SearchInput, {
    placeholder: E.searchPlaceholder
  }), e[9] = m, e[10] = E, e[11] = L) : L = e[11];
  let z;
  e[12] !== k ? (z = Ep(gBe, {
    controls: k
  }), e[12] = k, e[13] = z) : z = e[13];
  let B;
  e[14] !== $ || e[15] !== M ? (B = $ && Ep(Gin, {
    useLegacyAutoRow: M
  }), e[14] = $, e[15] = M, e[16] = B) : B = e[16];
  let F;
  e[17] !== I ? (F = I && Ep(Oin, {}), e[17] = I, e[18] = F) : F = e[18];
  let q;
  e[19] !== R ? (q = R && Ep(Bin, {}), e[19] = R, e[20] = q) : q = e[20];
  let H;
  e[21] !== j ? (H = j && Ep(Toi, {}), e[21] = j, e[22] = H) : H = e[22];
  let Z;
  e[23] !== g || e[24] !== _ || e[25] !== M ? (Z = Ep(Din, {
    rowMode: _,
    onAddModels: g,
    hideSyntheticAutoRow: M
  }), e[23] = g, e[24] = _, e[25] = M, e[26] = Z) : Z = e[26];
  let V;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (V = Ep(uBe, {}), e[27] = V) : V = e[27];
  let K;
  return e[28] !== u || e[29] !== H || e[30] !== Z || e[31] !== L || e[32] !== z || e[33] !== B || e[34] !== F || e[35] !== q ? (K = WAt(GAt, {
    children: [L, z, B, F, q, H, Z, V, u]
  }), e[28] = u, e[29] = H, e[30] = Z, e[31] = L, e[32] = z, e[33] = B, e[34] = F, e[35] = q, e[36] = K) : K = e[36], K;
}
i(Foi, "ModelPickerMenuViewNamedModels");
function Ooi(r) {
  const e = B$e(34),
    {
      composedControls: a,
      footer: s,
      hideAutoToggle: l,
      hideSearchBar: u,
      rowMode: p
    } = r,
    m = a === void 0 ? qin : a,
    {
      models: b,
      displayConfiguration: g,
      labels: _
    } = Ms();
  let k;
  e[0] !== g ? (k = uin(g), e[0] = g, e[1] = k) : k = e[1];
  const x = k;
  let C;
  e[2] !== g || e[3] !== l ? (C = !l && K0e(g), e[2] = g, e[3] = l, e[4] = C) : C = e[4];
  const E = C;
  let A;
  e[5] !== b ? (A = b.some(zoi), e[5] = b, e[6] = A) : A = e[6];
  const $ = A;
  let I;
  e[7] !== g || e[8] !== l ? (I = !l && min(g), e[7] = g, e[8] = l, e[9] = I) : I = e[9];
  const R = I;
  let M;
  e[10] !== g ? (M = jai(g), e[10] = g, e[11] = M) : M = e[11];
  const P = M;
  let j;
  e[12] !== u || e[13] !== P || e[14] !== _ ? (j = !u && !P && Ep(Bi.SearchInput, {
    placeholder: _.searchPlaceholder
  }), e[12] = u, e[13] = P, e[14] = _, e[15] = j) : j = e[15];
  let L;
  e[16] !== m ? (L = Ep(gBe, {
    controls: m
  }), e[16] = m, e[17] = L) : L = e[17];
  let z;
  e[18] !== E ? (z = E && Ep(hBe, {}), e[18] = E, e[19] = z) : z = e[19];
  let B;
  e[20] !== x || e[21] !== p || e[22] !== $ ? (B = $ && Ep(joi, {
    title: x,
    rowMode: p
  }), e[20] = x, e[21] = p, e[22] = $, e[23] = B) : B = e[23];
  let F;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (F = Ep(uBe, {}), e[24] = F) : F = e[24];
  let q;
  e[25] !== R ? (q = R && Ep(Aoi, {}), e[25] = R, e[26] = q) : q = e[26];
  let H;
  return e[27] !== s || e[28] !== B || e[29] !== q || e[30] !== j || e[31] !== L || e[32] !== z ? (H = WAt(GAt, {
    children: [j, L, z, B, F, q, s]
  }), e[27] = s, e[28] = B, e[29] = q, e[30] = j, e[31] = L, e[32] = z, e[33] = H) : H = e[33], H;
}
i(Ooi, "ModelPickerMenuViewRoutedModelView");
function zoi(r) {
  return r.visibleInRoutedModelView === !0;
}
i(zoi, "_temp");
function Win(r) {
  return typeof r != "string" && "kind" in r;
}
i(Win, "isFlyoutHostControlRow");
var Boi = "MAX Mode",
  qoi = "Use Multiple Models",
  XFi = "Auto";
function Uoi(r, e) {
  const a = YM(45),
    {
      displayConfiguration: s,
      contentConfiguration: l
    } = Ms(),
    u = fBe();
  let p, m, b, g, _;
  if (a[0] !== u || a[1] !== l.hideAutoToggle || a[2] !== l.hideMaxToggle || a[3] !== l.hideMultiModelToggle || a[4] !== s || a[5] !== r) {
    p = O0(r);
    const L = p.length > 0;
    let z;
    a[11] !== l.hideAutoToggle || a[12] !== l.hideMaxToggle || a[13] !== l.hideMultiModelToggle || a[14] !== s || a[15] !== L ? (z = bBe({
      displayConfiguration: s,
      searching: L,
      effortFirstSubmenu: !0,
      hideAutoToggle: l.hideAutoToggle,
      hideMaxToggle: l.hideMaxToggle,
      hideMultiModelToggle: l.hideMultiModelToggle
    }), a[11] = l.hideAutoToggle, a[12] = l.hideMaxToggle, a[13] = l.hideMultiModelToggle, a[14] = s, a[15] = L, a[16] = z) : z = a[16];
    const {
      showAutoToggle: B,
      showMaxToggle: F,
      showMultiModelToggle: q,
      useLegacyAutoRow: H
    } = z;
    _ = H;
    const Z = i(V => O0(V).includes(p), "matches");
    m = B && u.visible && Z(u.label), b = F && Z(Boi), g = q && Z(qoi), a[0] = u, a[1] = l.hideAutoToggle, a[2] = l.hideMaxToggle, a[3] = l.hideMultiModelToggle, a[4] = s, a[5] = r, a[6] = p, a[7] = m, a[8] = b, a[9] = g, a[10] = _;
  } else p = a[6], m = a[7], b = a[8], g = a[9], _ = a[10];
  const k = g;
  let x;
  a[17] !== l.hideAutoToggle || a[18] !== s || a[19] !== p.length ? (x = p.length === 0 && nBe(s, l.hideAutoToggle), a[17] = l.hideAutoToggle, a[18] = s, a[19] = p.length, a[20] = x) : x = a[20];
  const C = x;
  let E;
  if (a[21] !== e || a[22] !== p) {
    let L;
    a[24] !== p ? (L = i(z => O0(z.label).includes(p), "t3"), a[24] = p, a[25] = L) : L = a[25], E = e.filter(L).map(Goi), a[21] = e, a[22] = p, a[23] = E;
  } else E = a[23];
  const A = E;
  let $;
  a[26] !== m || a[27] !== b || a[28] !== k || a[29] !== _ ? ($ = [], m && !_ && $.push("auto"), b && $.push("max-mode"), k && $.push("multi-model"), a[26] = m, a[27] = b, a[28] = k, a[29] = _, a[30] = $) : $ = a[30];
  let I;
  a[31] !== A ? (I = {
    id: "host-controls",
    items: A
  }, a[31] = A, a[32] = I) : I = a[32];
  let R;
  a[33] !== m || a[34] !== _ ? (R = {
    id: "legacy-auto",
    items: m && _ ? ["auto"] : []
  }, a[33] = m, a[34] = _, a[35] = R) : R = a[35];
  let M;
  a[36] !== $ ? (M = {
    id: "toggles",
    items: $
  }, a[36] = $, a[37] = M) : M = a[37];
  let P;
  a[38] !== C ? (P = {
    id: "routed-model-view",
    items: C ? ["routed-model-view"] : []
  }, a[38] = C, a[39] = P) : P = a[39];
  let j;
  return a[40] !== I || a[41] !== R || a[42] !== M || a[43] !== P ? (j = [I, R, M, P], a[40] = I, a[41] = R, a[42] = M, a[43] = P, a[44] = j) : j = a[44], j;
}
i(Uoi, "useFlyoutControlGroups");
function Goi(r) {
  return {
    kind: "host-control",
    control: r
  };
}
i(Goi, "_temp");
function Woi(r) {
  const e = YM(2),
    {
      row: a
    } = r;
  let s;
  return e[0] !== a ? (s = h1(mn.ToggleItem, {
    value: a,
    checked: a.control.checked,
    onCheckedChange: a.control.onCheckedChange,
    children: a.control.label
  }), e[0] = a, e[1] = s) : s = e[1], s;
}
i(Woi, "CompactFlyoutHostControlRow");
function Hoi() {
  const r = YM(15),
    e = fBe();
  let a;
  r[0] !== e.titleMarkdown ? (a = e.titleMarkdown === void 0 ? null : h1(og, {
    children: e.titleMarkdown
  }), r[0] = e.titleMarkdown, r[1] = a) : a = r[1];
  const s = a;
  if (e.setToLastNamedModel === !0) {
    let u;
    r[2] !== e.isDefaultAuto ? (u = e.isDefaultAuto ? h1(Mn, {
      name: "check",
      size: "sm"
    }) : void 0, r[2] = e.isDefaultAuto, r[3] = u) : u = r[3];
    let p;
    return r[4] !== e.disabled || r[5] !== e.select || r[6] !== u || r[7] !== s ? (p = h1(mn.Item, {
      value: "auto",
      disabled: e.disabled,
      onSelect: e.select,
      trailing: u,
      children: s
    }), r[4] = e.disabled, r[5] = e.select, r[6] = u, r[7] = s, r[8] = p) : p = r[8], p;
  }
  let l;
  return r[9] !== e.checked || r[10] !== e.disabled || r[11] !== e.subtitle || r[12] !== e.toggle || r[13] !== s ? (l = h1(mn.ToggleItem, {
    value: "auto",
    checked: e.checked,
    disabled: e.disabled,
    onCheckedChange: e.toggle,
    description: e.subtitle,
    children: s
  }), r[9] = e.checked, r[10] = e.disabled, r[11] = e.subtitle, r[12] = e.toggle, r[13] = s, r[14] = l) : l = r[14], l;
}
i(Hoi, "AutoRow");
function Voi() {
  const r = YM(7),
    e = Fin();
  let a;
  r[0] !== e.tooltip ? (a = e.tooltip ? () => e.tooltip : void 0, r[0] = e.tooltip, r[1] = a) : a = r[1];
  let s;
  return r[2] !== e.checked || r[3] !== e.disabled || r[4] !== e.toggle || r[5] !== a ? (s = h1(mn.ToggleItem, {
    value: "max-mode",
    checked: e.checked,
    disabled: e.disabled,
    onCheckedChange: e.toggle,
    tooltip: a,
    children: Boi
  }), r[2] = e.checked, r[3] = e.disabled, r[4] = e.toggle, r[5] = a, r[6] = s) : s = r[6], s;
}
i(Voi, "MaxModeRow");
function Zoi() {
  const r = YM(7),
    e = zin();
  let a;
  r[0] !== e.tooltip ? (a = e.tooltip ? () => e.tooltip : void 0, r[0] = e.tooltip, r[1] = a) : a = r[1];
  let s;
  return r[2] !== e.checked || r[3] !== e.disabled || r[4] !== e.toggle || r[5] !== a ? (s = h1(mn.ToggleItem, {
    value: "multi-model",
    checked: e.checked,
    disabled: e.disabled,
    onCheckedChange: e.toggle,
    tooltip: a,
    children: qoi
  }), r[2] = e.checked, r[3] = e.disabled, r[4] = e.toggle, r[5] = a, r[6] = s) : s = r[6], s;
}
i(Zoi, "MultiModelRow");
function Koi(r) {
  const e = YM(7),
    {
      onEnterRoutedModelView: a
    } = r,
    {
      enterRoutedModelView: s,
      onInteraction: l
    } = Ms();
  let u;
  e[0] !== s || e[1] !== a || e[2] !== l ? (u = i(b => {
    b.preventDefault(), a?.(), s(), l?.({
      kind: "viewChanged",
      from: "named",
      to: "routed"
    });
  }, "t1"), e[0] = s, e[1] = a, e[2] = l, e[3] = u) : u = e[3];
  let p;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (p = h1(Mn, {
    name: "chevron-right",
    color: "tertiary"
  }), e[4] = p) : p = e[4];
  let m;
  return e[5] !== u ? (m = h1(mn.Item, {
    value: "routed-model-view",
    onSelect: u,
    trailing: p,
    children: XFi
  }), e[5] = u, e[6] = m) : m = e[6], m;
}
i(Koi, "RoutedModelViewRow");
function Xoi(r) {
  const e = YM(22),
    {
      row: a
    } = r,
    {
      promotedSectionLayout: s,
      contentConfiguration: l
    } = Ms(),
    {
      otherModelsExpanded: u,
      toggleOtherModelsExpanded: p,
      handleShowAllModels: m,
      handleAddModels: b
    } = mBe(l.onAddModels);
  if (a === "other-models") {
    let k;
    e[0] !== p ? (k = i(R => {
      R.preventDefault(), p();
    }, "t1"), e[0] = p, e[1] = k) : k = e[1];
    const x = s?.otherModelsSectionUsageLabel,
      C = u ? "chevron-up" : "chevron-down";
    let E;
    e[2] !== C ? (E = h1(Mn, {
      name: C,
      color: "tertiary"
    }), e[2] = C, e[3] = E) : E = e[3];
    let A;
    e[4] !== x || e[5] !== E ? (A = Cki(xki, {
      children: [x, E]
    }), e[4] = x, e[5] = E, e[6] = A) : A = e[6];
    const $ = s?.otherModelsSectionTitle;
    let I;
    return e[7] !== a || e[8] !== k || e[9] !== A || e[10] !== $ ? (I = h1(mn.Item, {
      value: a,
      priority: "tertiary",
      onSelect: k,
      trailing: A,
      children: $
    }), e[7] = a, e[8] = k, e[9] = A, e[10] = $, e[11] = I) : I = e[11], I;
  }
  if (a === "show-all-models") {
    let k;
    e[12] !== m ? (k = i(C => {
      C.preventDefault(), m();
    }, "t1"), e[12] = m, e[13] = k) : k = e[13];
    let x;
    return e[14] !== a || e[15] !== k ? (x = h1(mn.Item, {
      value: a,
      priority: "tertiary",
      onSelect: k,
      children: "Show all models\u2026"
    }), e[14] = a, e[15] = k, e[16] = x) : x = e[16], x;
  }
  let g;
  e[17] !== b ? (g = i(() => b?.(), "t1"), e[17] = b, e[18] = g) : g = e[18];
  let _;
  return e[19] !== a || e[20] !== g ? (_ = h1(mn.Item, {
    value: a,
    priority: "tertiary",
    onSelect: g,
    children: "Add Models"
  }), e[19] = a, e[20] = g, e[21] = _) : _ = e[21], _;
}
i(Xoi, "ListActionRow");
function Yoi(r) {
  const e = YM(7),
    {
      row: a,
      onEnterRoutedModelView: s
    } = r;
  switch (a) {
    case "auto":
      {
        let l;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = h1(Hoi, {}), e[0] = l) : l = e[0], l;
      }
    case "max-mode":
      {
        let l;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = h1(Voi, {}), e[1] = l) : l = e[1], l;
      }
    case "multi-model":
      {
        let l;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = h1(Zoi, {}), e[2] = l) : l = e[2], l;
      }
    case "routed-model-view":
      {
        let l;
        return e[3] !== s ? (l = h1(Koi, {
          onEnterRoutedModelView: s
        }), e[3] = s, e[4] = l) : l = e[4], l;
      }
    case "other-models":
    case "show-all-models":
    case "add-models":
      {
        let l;
        return e[5] !== a ? (l = h1(Xoi, {
          row: a
        }), e[5] = a, e[6] = l) : l = e[6], l;
      }
    default:
      return a;
  }
}
i(Yoi, "CompactFlyoutExtraRow");
function J0e(r) {
  const e = Eki(3),
    {
      children: a
    } = r,
    {
      showNewModelsDot: s
    } = Ms();
  if (!s) return a;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Aki(oBe, {
    testId: "model-list-dismissible-dot"
  }), e[0] = l) : l = e[0];
  let u;
  return e[1] !== a ? (u = Tki("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-euugli",
    children: [a, l]
  }), e[1] = a, e[2] = u) : u = e[2], u;
}
i(J0e, "ModelListRowLabel");
var YFi = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
function Joi(r) {
  const e = eJn(43),
    {
      model: a
    } = r,
    {
      state: s,
      maxSelectedModelCount: l,
      namedModelSelectionDisabledTooltipMarkdown: u
    } = Ms();
  let p;
  if (e[0] !== a.name || e[1] !== s.selections) {
    let Z;
    e[3] !== a.name ? (Z = i(V => V.modelId === a.name, "t2"), e[3] = a.name, e[4] = Z) : Z = e[4], p = s.selections.find(Z), e[0] = a.name, e[1] = s.selections, e[2] = p;
  } else p = e[2];
  const m = p;
  let b;
  e[5] !== l || e[6] !== s.selections ? (b = pBe(s.selections, l), e[5] = l, e[6] = s.selections, e[7] = b) : b = e[7];
  let g;
  e[8] !== a || e[9] !== m || e[10] !== b ? (g = {
    model: a,
    selection: m,
    isAtSelectionLimit: b,
    searchQuery: ""
  }, e[8] = a, e[9] = m, e[10] = b, e[11] = g) : g = e[11];
  const {
      variant: _,
      isModelDisabled: k,
      disabledBySelectionLimit: x,
      handleModelSelect: C
    } = dBe(g),
    E = u !== void 0;
  let A;
  e[12] !== a || e[13] !== u || e[14] !== s.maxMode || e[15] !== _ ? (A = rBe({
    model: a,
    variant: _,
    maxMode: s.maxMode,
    override: u
  }), e[12] = a, e[13] = u, e[14] = s.maxMode, e[15] = _, e[16] = A) : A = e[16];
  const $ = A,
    I = `model-item-${a.name}`,
    R = s.multiModelMode ? void 0 : m !== void 0,
    M = (E ? !1 : k) || x;
  let P;
  e[17] !== $ ? (P = $ ? () => V_(og, {
    children: $
  }) : void 0, e[17] = $, e[18] = P) : P = e[18];
  let j;
  e[19] !== C || e[20] !== s.multiModelMode ? (j = i(Z => {
    s.multiModelMode && Z.preventDefault(), C();
  }, "t9"), e[19] = C, e[20] = s.multiModelMode, e[21] = j) : j = e[21];
  let L;
  e[22] !== m || e[23] !== s.multiModelMode ? (L = s.multiModelMode ? V_(b8, {
    checked: m !== void 0,
    variant: "neutral"
  }) : void 0, e[22] = m, e[23] = s.multiModelMode, e[24] = L) : L = e[24];
  const z = m !== void 0,
    B = m?.count ?? 1;
  let F;
  e[25] !== s.multiModelMode || e[26] !== z || e[27] !== B ? (F = V_(aBe, {
    isSelected: z,
    multiModelMode: s.multiModelMode,
    count: B
  }), e[25] = s.multiModelMode, e[26] = z, e[27] = B, e[28] = F) : F = e[28];
  let q;
  e[29] !== k || e[30] !== a || e[31] !== s.multiModelMode || e[32] !== _ ? (q = V_(Jee, {
    model: a,
    variant: _,
    multiModelMode: s.multiModelMode,
    isDisabled: k
  }), e[29] = k, e[30] = a, e[31] = s.multiModelMode, e[32] = _, e[33] = q) : q = e[33];
  let H;
  return e[34] !== L || e[35] !== F || e[36] !== q || e[37] !== I || e[38] !== R || e[39] !== M || e[40] !== P || e[41] !== j ? (H = V_(ln.Item, {
    "data-testid": I,
    radioChecked: R,
    disabled: M,
    tooltip: P,
    onSelect: j,
    leading: L,
    trailing: F,
    children: q
  }), e[34] = L, e[35] = F, e[36] = q, e[37] = I, e[38] = R, e[39] = M, e[40] = P, e[41] = j, e[42] = H) : H = e[42], H;
}
i(Joi, "CompactRoutedModelRow");
function Qoi(r) {
  const e = eJn(42),
    {
      open: a,
      onOpenChange: s,
      caption: l,
      hostControls: u,
      focusRef: p,
      focusFirstRowOnMountRef: m,
      width: b,
      maxHeight: g
    } = r,
    {
      models: _,
      labels: k,
      displayConfiguration: x,
      enterNamedModelsView: C,
      onInteraction: E
    } = Ms(),
    A = Ski(null);
  let $;
  e[0] !== _ ? ($ = _.filter(nsi), e[0] = _, e[1] = $) : $ = e[1];
  const I = $;
  let R;
  e[2] !== x ? (R = uin(x), e[2] = x, e[3] = R) : R = e[3];
  const M = R;
  let P;
  e[4] !== x ? (P = gin(x), e[4] = x, e[5] = P) : P = e[5];
  const j = P;
  let L;
  e[6] !== x ? (L = X0e(x), e[6] = x, e[7] = L) : L = e[7];
  const z = L;
  let B;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (B = i(Q => {
    A.current?.querySelector(YFi)?.focus(Q);
  }, "t5"), e[8] = B) : B = e[8];
  const F = B;
  let q, H;
  e[9] !== p ? (q = i(() => {
    const Q = {
      focus: i(ce => A.current?.focus(ce), "focus")
    };
    return p.current = Q, () => {
      p.current === Q && (p.current = null);
    };
  }, "t6"), H = [p], e[9] = p, e[10] = q, e[11] = H) : (q = e[10], H = e[11]), tJn(q, H);
  let Z, V;
  e[12] !== m ? (Z = i(() => {
    if (!m.current) return;
    const Q = requestAnimationFrame(() => {
      m.current = !1, F({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(Q);
  }, "t8"), V = [F, m], e[12] = m, e[13] = Z, e[14] = V) : (Z = e[13], V = e[14]), tJn(Z, V);
  let K;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (K = V_(J0e, {
    children: "Model"
  }), e[15] = K) : K = e[15];
  let X;
  e[16] !== l ? (X = V_(ln.SubMenuTrigger, {
    trailing: l,
    children: K
  }), e[16] = l, e[17] = X) : X = e[17];
  const J = k.modelSelection;
  let te;
  e[18] !== u ? (te = u.map(tsi), e[18] = u, e[19] = te) : te = e[19];
  let ne;
  e[20] !== I || e[21] !== M ? (ne = I.length === 0 ? null : V_(ln.Section, {
    title: M,
    children: I.map(esi)
  }), e[20] = I, e[21] = M, e[22] = ne) : ne = e[22];
  let ie;
  e[23] !== z ? (ie = z === void 0 ? null : V_("div", {
    "data-testid": "model-selection-restriction-notice",
    className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
    children: z
  }), e[23] = z, e[24] = ie) : ie = e[24];
  let W;
  e[25] !== C || e[26] !== j || e[27] !== E ? (W = j === void 0 ? null : V_(ln.Section, {
    children: V_(ln.Item, {
      "data-testid": "routed-model-to-named-view-button",
      onSelect: Q => {
        Q.preventDefault(), C(), E?.({
          kind: "viewChanged",
          from: "routed",
          to: "named"
        });
      },
      children: V_(og, {
        children: j
      })
    })
  }), e[25] = C, e[26] = j, e[27] = E, e[28] = W) : W = e[28];
  let oe;
  e[29] !== k.modelSelection || e[30] !== g || e[31] !== te || e[32] !== ne || e[33] !== ie || e[34] !== W || e[35] !== b ? (oe = nJn(ln.SubMenuContent, {
    ref: A,
    "aria-label": J,
    minWidth: b,
    maxWidth: b,
    maxHeight: g,
    children: [te, ne, ie, W]
  }), e[29] = k.modelSelection, e[30] = g, e[31] = te, e[32] = ne, e[33] = ie, e[34] = W, e[35] = b, e[36] = oe) : oe = e[36];
  let le;
  return e[37] !== s || e[38] !== a || e[39] !== X || e[40] !== oe ? (le = nJn(ln.SubMenu, {
    open: a,
    onOpenChange: s,
    children: [X, oe]
  }), e[37] = s, e[38] = a, e[39] = X, e[40] = oe, e[41] = le) : le = e[41], le;
}
i(Qoi, "CompactRoutedModelFlyout");
function esi(r) {
  return V_(Joi, {
    model: r
  }, r.name);
}
i(esi, "_temp3");
function tsi(r) {
  return V_(ln.SwitchItem, {
    checked: r.checked,
    onChange: e => r.onCheckedChange(e),
    children: r.label
  }, r.id);
}
i(tsi, "_temp2");
function nsi(r) {
  return r.visibleInRoutedModelView === !0 && r.defaultOn !== !1;
}
i(nsi, "_temp");
function rsi({
  isOpen: r,
  shouldPin: e,
  liveSelection: a,
  liveModel: s
}) {
  const l = rJn({
      selection: a,
      model: s
    }),
    u = rJn(!1),
    p = r && !u.current,
    m = l.current,
    b = r && u.current && e && m.model === void 0 && s !== void 0 && a?.modelId === s.name && (m.selection === void 0 || m.selection.modelId === s.name);
  return Iki(() => {
    (p || b) && (l.current = {
      selection: a,
      model: s
    }), u.current = r;
  }, [b, r, p, s, a]), e && !p && !b ? m : {
    selection: a,
    model: s
  };
}
i(rsi, "usePinnedModelPickerFrame");
function yBe(r) {
  const e = $ki(26),
    {
      state: a,
      models: s,
      closeMenuOnModelSelect: l,
      displayConfiguration: u
    } = Ms(),
    p = a.selections.length === 1 ? a.selections[0] : void 0;
  let m;
  if (e[0] !== p?.modelId || e[1] !== s) {
    let R;
    e[3] !== p?.modelId ? (R = i(M => M.name === p?.modelId, "t1"), e[3] = p?.modelId, e[4] = R) : R = e[4], m = s.find(R), e[0] = p?.modelId, e[1] = s, e[2] = m;
  } else m = e[2];
  const b = m,
    g = l && !a.multiModelMode;
  let _;
  e[5] !== r || e[6] !== b || e[7] !== p || e[8] !== g ? (_ = {
    isOpen: r,
    shouldPin: g,
    liveSelection: p,
    liveModel: b
  }, e[5] = r, e[6] = b, e[7] = p, e[8] = g, e[9] = _) : _ = e[9];
  const k = rsi(_),
    x = k.model,
    E = p?.modelId === x?.name ? p : k.selection;
  if (isi(E, u)) {
    let R;
    e[10] !== u ? (R = pin(u) ?? "Auto", e[10] = u, e[11] = R) : R = e[11];
    let M;
    e[12] !== u ? (M = din(u), e[12] = u, e[13] = M) : M = e[13];
    let P;
    return e[14] !== R || e[15] !== M ? (P = {
      kind: "auto",
      titleMarkdown: R,
      subtitle: M
    }, e[14] = R, e[15] = M, e[16] = P) : P = e[16], P;
  }
  if (E === void 0 || x === void 0) {
    let R;
    return e[17] === Symbol.for("react.memo_cache_sentinel") ? (R = {
      kind: "fallback"
    }, e[17] = R) : R = e[17], R;
  }
  if (!(Qee(x.parameterDefinitions).length > 0)) {
    let R;
    return e[18] === Symbol.for("react.memo_cache_sentinel") ? (R = {
      kind: "fallback"
    }, e[18] = R) : R = e[18], R;
  }
  let $;
  e[19] !== x || e[20] !== E.parameters || e[21] !== a.maxMode ? ($ = Kze(x, E.parameters, a.maxMode), e[19] = x, e[20] = E.parameters, e[21] = a.maxMode, e[22] = $) : $ = e[22];
  let I;
  return e[23] !== x || e[24] !== $ ? (I = {
    kind: "model",
    model: x,
    parameters: $
  }, e[23] = x, e[24] = $, e[25] = I) : I = e[25], I;
}
i(yBe, "useSelectedModelParametersView");
function isi(r, e) {
  return r !== void 0 && yj([r]) && eBe(e) === !0;
}
i(isi, "isAutoView");
var JFi = 72,
  QFi = {
    markdownCaption: {
      kMwMTN: "ui-4b2ntj",
      khDVqt: "ui-uxw1ft",
      $$css: !0
    }
  },
  asi = iki(null);
function osi() {
  const r = aki(asi);
  if (r === null) throw new Error("ModelPicker.CompactContent must render inside the compact ModelPicker root");
  return r;
}
i(osi, "useCompactModelPickerRootContext");
var eOi = new Set(["add-models", "show-all-models", "other-models"]);
function ssi(r) {
  return eOi.has(r);
}
i(ssi, "isFlyoutNavigationRow");
function csi(r, e) {
  const a = dme(19),
    {
      promotedSectionLayout: s,
      contentConfiguration: l
    } = Ms(),
    u = Uoi(r, e),
    {
      hasHiddenModels: p,
      showModelsSection: m,
      promotedGrouping: b,
      visibleModelSections: g,
      additionalVisibleModels: _,
      pinnedOtherModels: k,
      drawerModels: x
    } = Lin(r, !0),
    {
      otherModelsExpanded: C,
      isFlatOtherModels: E,
      handleAddModels: A
    } = mBe(l.onAddModels),
    $ = A !== void 0;
  let I;
  if (a[0] !== _ || a[1] !== $ || a[2] !== u || a[3] !== x || a[4] !== p || a[5] !== E || a[6] !== C || a[7] !== k || a[8] !== b || a[9] !== s?.groupPinnedModelsWithDrawer || a[10] !== s?.otherModelsSectionTitle || a[11] !== s?.promotedSectionTitle || a[12] !== m || a[13] !== g) {
    const R = p ? ["show-all-models"] : [],
      M = $ ? ["add-models"] : [],
      P = [...u];
    if (m && b !== void 0) {
      const j = s?.groupPinnedModelsWithDrawer === !0;
      P.push({
        id: "leading",
        items: b.leading
      }, {
        id: "promoted",
        items: b.promoted,
        title: s?.promotedSectionTitle
      }, {
        id: "pinned-others",
        items: j ? [] : k
      }), b.others.length === 0 ? P.push({
        id: "add-models",
        items: M
      }) : E ? P.push({
        id: "others",
        items: [...b.others, ...R],
        title: s?.otherModelsSectionTitle
      }, {
        id: "add-models",
        items: M
      }) : P.push({
        id: "others",
        items: [...(j ? k : []), "other-models", ...(C ? [...x, ...R, ...M] : [])]
      });
    } else {
      if (m) {
        let L;
        a[15] !== _ ? (L = {
          id: "additional",
          items: _
        }, a[15] = _, a[16] = L) : L = a[16], P.push(...g.map((z, B) => ({
          id: `section-${B}`,
          items: B === g.length - 1 ? [...z, ...R] : z
        })), L);
      }
      let j;
      a[17] !== M ? (j = {
        id: "add-models",
        items: M
      }, a[17] = M, a[18] = j) : j = a[18], P.push(j);
    }
    I = P.filter(lsi), a[0] = _, a[1] = $, a[2] = u, a[3] = x, a[4] = p, a[5] = E, a[6] = C, a[7] = k, a[8] = b, a[9] = s?.groupPinnedModelsWithDrawer, a[10] = s?.otherModelsSectionTitle, a[11] = s?.promotedSectionTitle, a[12] = m, a[13] = g, a[14] = I;
  } else I = a[14];
  return I;
}
i(csi, "useModelFlyoutGroups");
function lsi(r) {
  return r.items.length > 0;
}
i(lsi, "_temp");
function wBe(r, e) {
  return (a, s) => {
    if (!a && r && (s.reason === "trigger-hover" || s.reason === "sibling-open")) {
      s.cancel();
      return;
    }
    e(a);
  };
}
i(wBe, "holdStickyFlyoutOnHoverOut");
function usi(r) {
  const e = dme(43),
    {
      model: a,
      searchQuery: s
    } = r,
    {
      state: l,
      maxSelectedModelCount: u,
      namedModelSelectionDisabledTooltipMarkdown: p
    } = Ms();
  let m;
  if (e[0] !== a || e[1] !== l.selections) {
    let F;
    e[3] !== a ? (F = i(q => q.modelId === a.name, "t2"), e[3] = a, e[4] = F) : F = e[4], m = l.selections.find(F), e[0] = a, e[1] = l.selections, e[2] = m;
  } else m = e[2];
  const b = m;
  let g;
  e[5] !== u || e[6] !== l.selections ? (g = pBe(l.selections, u), e[5] = u, e[6] = l.selections, e[7] = g) : g = e[7];
  let _;
  e[8] !== a || e[9] !== s || e[10] !== b || e[11] !== g ? (_ = {
    model: a,
    selection: b,
    isAtSelectionLimit: g,
    searchQuery: s
  }, e[8] = a, e[9] = s, e[10] = b, e[11] = g, e[12] = _) : _ = e[12];
  const {
      variant: k,
      isModelDisabled: x,
      disabledBySelectionLimit: C,
      handleModelSelect: E
    } = dBe(_),
    A = p !== void 0;
  let $;
  e[13] !== a || e[14] !== p || e[15] !== l.maxMode || e[16] !== k ? ($ = rBe({
    model: a,
    variant: k,
    maxMode: l.maxMode,
    override: p
  }), e[13] = a, e[14] = p, e[15] = l.maxMode, e[16] = k, e[17] = $) : $ = e[17];
  const I = $,
    R = (A ? !1 : x) || C;
  let M;
  e[18] !== I ? (M = I ? () => Qu(og, {
    children: I
  }) : void 0, e[18] = I, e[19] = M) : M = e[19];
  let P;
  e[20] !== E || e[21] !== l.multiModelMode ? (P = i(F => {
    l.multiModelMode && F.preventDefault(), E();
  }, "t7"), e[20] = E, e[21] = l.multiModelMode, e[22] = P) : P = e[22];
  let j;
  e[23] !== b || e[24] !== l.multiModelMode ? (j = l.multiModelMode ? Qu(b8, {
    checked: b !== void 0,
    variant: "neutral"
  }) : void 0, e[23] = b, e[24] = l.multiModelMode, e[25] = j) : j = e[25];
  let L;
  e[26] !== b || e[27] !== l.multiModelMode ? (L = l.multiModelMode ? Qu(aBe, {
    isSelected: b !== void 0,
    multiModelMode: !0,
    count: b?.count ?? 1
  }) : Qu(mn.ItemIndicator, {}), e[26] = b, e[27] = l.multiModelMode, e[28] = L) : L = e[28];
  let z;
  e[29] !== x || e[30] !== a || e[31] !== s || e[32] !== l.multiModelMode || e[33] !== k ? (z = Qu(Jee, {
    model: a,
    variant: k,
    multiModelMode: l.multiModelMode,
    isDisabled: x,
    searchQuery: s
  }), e[29] = x, e[30] = a, e[31] = s, e[32] = l.multiModelMode, e[33] = k, e[34] = z) : z = e[34];
  let B;
  return e[35] !== a || e[36] !== z || e[37] !== R || e[38] !== M || e[39] !== P || e[40] !== j || e[41] !== L ? (B = Qu(mn.Item, {
    value: a,
    disabled: R,
    tooltip: M,
    onSelect: P,
    leading: j,
    trailing: L,
    children: z
  }), e[35] = a, e[36] = z, e[37] = R, e[38] = M, e[39] = P, e[40] = j, e[41] = L, e[42] = B) : B = e[42], B;
}
i(usi, "CompactModelRow");
function dsi(r) {
  const e = dme(70),
    {
      caption: a,
      selectedModel: s,
      focusRef: l,
      hostControls: u,
      width: p,
      maxHeight: m,
      onEnterRoutedModelView: b
    } = r,
    {
      state: g,
      labels: _,
      contentConfiguration: k,
      displayConfiguration: x,
      promotedSectionLayout: C,
      showNewModelsDot: E,
      markNewModelBadgesSeen: A,
      onInteraction: $
    } = Ms(),
    I = k.modelSelectionOpen ?? !1,
    [R, M] = oki("");
  let P;
  e[0] !== $ || e[1] !== R ? (P = i(He => {
    R.trim() === "" && He.trim() !== "" && $?.({
      kind: "searchStarted"
    }), M(He);
  }, "t1"), e[0] = $, e[1] = R, e[2] = P) : P = e[2];
  const j = P;
  let L, z;
  e[3] !== A || e[4] !== I || e[5] !== E ? (L = i(() => {
    I && E && A();
  }, "t2"), z = [I, E, A], e[3] = A, e[4] = I, e[5] = E, e[6] = L, e[7] = z) : (L = e[6], z = e[7]), DAt(L, z);
  let B;
  e[8] !== R ? (B = R.toLowerCase().trim(), e[8] = R, e[9] = B) : B = e[9];
  const F = B,
    q = csi(F, u);
  let H;
  e[10] !== q || e[11] !== F ? (H = F !== "" && q.length > 0 && q.every(msi), e[10] = q, e[11] = F, e[12] = H) : H = e[12];
  const Z = H;
  let V;
  e[13] !== x ? (V = X0e(x), e[13] = x, e[14] = V) : V = e[14];
  const K = V;
  let X;
  e[15] !== l ? (X = i(He => (l.current = He, () => {
    l.current === He && (l.current = null);
  }), "t7"), e[15] = l, e[16] = X) : X = e[16];
  const J = X,
    te = k.keepModelSelectionOpenOnHoverOut === !0;
  let ne;
  e[17] !== k ? (ne = i(He => k.onModelSelectionOpenChange?.(He), "t9"), e[17] = k, e[18] = ne) : ne = e[18];
  let ie;
  e[19] !== te || e[20] !== ne ? (ie = wBe(te, ne), e[19] = te, e[20] = ne, e[21] = ie) : ie = e[21];
  let W;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (W = Qu(J0e, {
    children: "Model"
  }), e[22] = W) : W = e[22];
  let oe;
  e[23] !== a ? (oe = Qu(ln.SubMenuTrigger, {
    trailing: a,
    children: W
  }), e[23] = a, e[24] = oe) : oe = e[24];
  const le = yj(g.selections) ? "auto" : s ?? null,
    Q = _.modelSelection;
  let ce;
  e[25] !== _.searchPlaceholder || e[26] !== J ? (ce = Qu(mn.Input, {
    ref: J,
    placeholder: _.searchPlaceholder,
    "aria-label": _.searchPlaceholder
  }), e[25] = _.searchPlaceholder, e[26] = J, e[27] = ce) : ce = e[27];
  const de = Z ? _.noModelsFound : null;
  let pe;
  e[28] !== de ? (pe = Qu(mn.Status, {
    children: de
  }), e[28] = de, e[29] = pe) : pe = e[29];
  let ye;
  e[30] !== Z ? (ye = Z ? Qu(mn.SectionDivider, {}) : null, e[30] = Z, e[31] = ye) : ye = e[31];
  let ue;
  if (e[32] !== q || e[33] !== b || e[34] !== C?.otherModelsSectionUsageLabel || e[35] !== C?.promotedSectionUsageLabel || e[36] !== F) {
    let He;
    e[38] !== b || e[39] !== C?.otherModelsSectionUsageLabel || e[40] !== C?.promotedSectionUsageLabel || e[41] !== F ? (He = i(Ue => Qu(mn.Section, {
      group: Ue,
      trailing: Ue.id === "promoted" ? C?.promotedSectionUsageLabel : Ue.id === "others" ? C?.otherModelsSectionUsageLabel : void 0,
      children: et => typeof et == "string" ? Qu(Yoi, {
        row: et,
        onEnterRoutedModelView: b
      }, et) : Win(et) ? Qu(Woi, {
        row: et
      }, et.control.id) : Qu(usi, {
        model: et,
        searchQuery: F
      }, et.name)
    }, Ue.id), "t20"), e[38] = b, e[39] = C?.otherModelsSectionUsageLabel, e[40] = C?.promotedSectionUsageLabel, e[41] = F, e[42] = He) : He = e[42], ue = q.map(He), e[32] = q, e[33] = b, e[34] = C?.otherModelsSectionUsageLabel, e[35] = C?.promotedSectionUsageLabel, e[36] = F, e[37] = ue;
  } else ue = e[37];
  let ge;
  e[43] !== ue ? (ge = Qu(mn.List, {
    children: ue
  }), e[43] = ue, e[44] = ge) : ge = e[44];
  let we;
  e[45] !== K ? (we = K === void 0 ? null : Qu("div", {
    "data-testid": "model-selection-restriction-notice",
    className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
    children: K
  }), e[45] = K, e[46] = we) : we = e[46];
  let Ce;
  e[47] !== _.noModelsFound ? (Ce = Qu(mn.EmptyState, {
    children: _.noModelsFound
  }), e[47] = _.noModelsFound, e[48] = Ce) : Ce = e[48];
  let Ae;
  e[49] !== _.modelSelection || e[50] !== m || e[51] !== ce || e[52] !== pe || e[53] !== ye || e[54] !== ge || e[55] !== we || e[56] !== Ce || e[57] !== p ? (Ae = q$e(mn.SubMenuSearchContent, {
    "aria-label": Q,
    minWidth: p,
    maxWidth: p,
    maxHeight: m,
    children: [ce, pe, ye, ge, we, Ce]
  }), e[49] = _.modelSelection, e[50] = m, e[51] = ce, e[52] = pe, e[53] = ye, e[54] = ge, e[55] = we, e[56] = Ce, e[57] = p, e[58] = Ae) : Ae = e[58];
  let Se;
  e[59] !== q || e[60] !== j || e[61] !== R || e[62] !== le || e[63] !== Ae ? (Se = Qu(mn.Root, {
    mode: "selection",
    groups: q,
    filteredItems: q,
    inputValue: R,
    onInputValueChange: j,
    itemToStringLabel: psi,
    value: le,
    children: Ae
  }), e[59] = q, e[60] = j, e[61] = R, e[62] = le, e[63] = Ae, e[64] = Se) : Se = e[64];
  let je;
  return e[65] !== I || e[66] !== ie || e[67] !== oe || e[68] !== Se ? (je = q$e(mn.MenuSubMenu, {
    open: I,
    onOpenChange: ie,
    children: [oe, Se]
  }), e[65] = I, e[66] = ie, e[67] = oe, e[68] = Se, e[69] = je) : je = e[69], je;
}
i(dsi, "CompactModelFlyout");
function psi(r) {
  return typeof r == "string" ? r : Win(r) ? r.control.label : bj(r);
}
i(psi, "_temp4");
function msi(r) {
  return r.items.every(fsi);
}
i(msi, "_temp3");
function fsi(r) {
  return ssi(r);
}
i(fsi, "_temp2");
var tOi = [],
  nOi = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
function hsi(r) {
  if (r.key !== "Tab") return;
  const e = Array.from(r.currentTarget.querySelectorAll(nOi));
  if (e.length === 0) return;
  const a = e.findIndex(l => l === r.currentTarget.ownerDocument.activeElement),
    s = r.shiftKey ? (a <= 0 ? e.length : a) - 1 : (a + 1) % e.length;
  r.preventDefault(), r.stopPropagation(), e[s]?.focus();
}
i(hsi, "cycleTabWithinPanel");