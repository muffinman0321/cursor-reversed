var Noi = {
  usageLabel: {
    kMwMTN: "ui-4b2ntj",
    kmuXW: "ui-2lah0s",
    $$css: !0
  },
  drawerLabel: {
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function oU(r) {
  return r.namedModelSectionIndex;
}
i(oU, "getNamedModelSectionIndex");
function Roi(r) {
  let e = Number.POSITIVE_INFINITY;
  for (const a of r) {
    const s = oU(a);
    s !== void 0 && s < e && (e = s);
  }
  return e;
}
i(Roi, "getMinNamedSectionIndex");
function Pin(r, e, a, s) {
  return r.defaultOn === !1 && !e.includes(r.name) && !s || a;
}
i(Pin, "isModelDisabledForPicker");
function wj(r) {
  const e = cB(12),
    {
      models: a,
      onShowAllModels: s,
      renderModel: l,
      title: u,
      titleTrailing: p,
      noDivider: m
    } = r;
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-19aaqeu"
  }, e[0] = b) : b = e[0];
  const g = b;
  let _;
  e[1] !== a || e[2] !== l ? (_ = a.map(l), e[1] = a, e[2] = l, e[3] = _) : _ = e[3];
  let k;
  e[4] !== s ? (k = s !== void 0 && Up(Bi.Item, {
    onSelect: s,
    closeOnSelect: !1,
    children: Up("span", {
      className: g.className,
      style: g.style,
      children: "Show all models\u2026"
    })
  }), e[4] = s, e[5] = k) : k = e[5];
  let x;
  return e[6] !== m || e[7] !== _ || e[8] !== k || e[9] !== u || e[10] !== p ? (x = AY(Bi.Section, {
    noDivider: m,
    title: u,
    titleTrailing: p,
    children: [_, k]
  }), e[6] = m, e[7] = _, e[8] = k, e[9] = u, e[10] = p, e[11] = x) : x = e[11], x;
}
i(wj, "ModelListSection");
var VFi = [];
function Moi(r) {
  const e = cB(37),
    {
      title: a,
      expanded: s,
      onToggleExpanded: l,
      models: u,
      pinnedModels: p,
      renderModel: m,
      onShowAllModels: b,
      onAddModels: g,
      usageLabel: _
    } = r,
    k = p === void 0 ? VFi : p;
  let x;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (x = {
    className: "ui-19aaqeu"
  }, e[0] = x) : x = e[0];
  const C = x,
    E = s ? "chevron-up" : "chevron-down";
  let A;
  e[1] !== E ? (A = Up(Mn, {
    name: E,
    color: "tertiary"
  }), e[1] = E, e[2] = A) : A = e[2];
  const $ = A;
  let I;
  e[3] !== k || e[4] !== m ? (I = k.map(m), e[3] = k, e[4] = m, e[5] = I) : I = e[5];
  let R;
  e[6] !== $ || e[7] !== _ ? (R = _ === void 0 ? $ : Up("span", {
    ..._n(Fy.root, Noi.usageLabel),
    children: _
  }), e[6] = $, e[7] = _, e[8] = R) : R = e[8];
  let M;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (M = _n(Fy.root, Noi.drawerLabel), e[9] = M) : M = e[9];
  let P;
  e[10] !== $ || e[11] !== a || e[12] !== _ ? (P = _ === void 0 ? a : AY("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-euugli",
    children: [a, $]
  }), e[10] = $, e[11] = a, e[12] = _, e[13] = P) : P = e[13];
  let j;
  e[14] !== P ? (j = Up("span", {
    ...M,
    children: P
  }), e[14] = P, e[15] = j) : j = e[15];
  let L;
  e[16] !== l || e[17] !== R || e[18] !== j || e[19] !== a ? (L = Up(Bi.Item, {
    label: a,
    onSelect: l,
    closeOnSelect: !1,
    trailing: R,
    "data-testid": "model-picker-other-models-toggle",
    children: j
  }), e[16] = l, e[17] = R, e[18] = j, e[19] = a, e[20] = L) : L = e[20];
  let z;
  e[21] !== s || e[22] !== u || e[23] !== m ? (z = s && u.map(m), e[21] = s, e[22] = u, e[23] = m, e[24] = z) : z = e[24];
  let B;
  e[25] !== s || e[26] !== b ? (B = s && b !== void 0 && Up(Bi.Item, {
    onSelect: b,
    closeOnSelect: !1,
    children: Up("span", {
      className: C.className,
      style: C.style,
      children: "Show all models\u2026"
    })
  }), e[25] = s, e[26] = b, e[27] = B) : B = e[27];
  let F;
  e[28] !== s || e[29] !== g ? (F = s && g !== void 0 && Up(Bi.Item, {
    onSelect: g,
    children: Up("span", {
      className: C.className,
      style: C.style,
      children: "Add Models"
    })
  }), e[28] = s, e[29] = g, e[30] = F) : F = e[30];
  let q;
  return e[31] !== L || e[32] !== z || e[33] !== B || e[34] !== F || e[35] !== I ? (q = AY(Bi.Section, {
    children: [I, L, z, B, F]
  }), e[31] = L, e[32] = z, e[33] = B, e[34] = F, e[35] = I, e[36] = q) : q = e[36], q;
}
i(Moi, "OtherModelsDrawerSection");
function dBe(r) {
  const e = cB(45),
    {
      model: a,
      selection: s,
      isAtSelectionLimit: l,
      searchQuery: u
    } = r,
    {
      state: p,
      getParametersForModel: m,
      selectModel: b,
      toggleModelSelection: g,
      areNamedModelsDisabled: _,
      additionalVisibleModelIds: k,
      onInteraction: x,
      markDismissibleModelBadgesSelected: C
    } = Ms(),
    E = !!s;
  let A;
  e[0] !== m || e[1] !== a.name || e[2] !== s ? (A = s ? s.parameters : m(a.name), e[0] = m, e[1] = a.name, e[2] = s, e[3] = A) : A = e[3];
  const $ = A;
  let I;
  e[4] !== a || e[5] !== $ || e[6] !== p.maxMode ? (I = Kze(a, $, p.maxMode), e[4] = a, e[5] = $, e[6] = p.maxMode, e[7] = I) : I = e[7];
  const R = I;
  let M;
  e[8] !== a || e[9] !== R || e[10] !== p.maxMode ? (M = iin(a, R, p.maxMode) ?? ain(a, p.maxMode), e[8] = a, e[9] = R, e[10] = p.maxMode, e[11] = M) : M = e[11];
  const P = M,
    j = p.multiModelMode && !E && l;
  let L;
  e[12] !== u ? (L = u.trim(), e[12] = u, e[13] = L) : L = e[13];
  const z = L.length > 0;
  let B;
  e[14] !== k || e[15] !== _ || e[16] !== a || e[17] !== z ? (B = Pin(a, k, _, z), e[14] = k, e[15] = _, e[16] = a, e[17] = z, e[18] = B) : B = e[18];
  const F = B;
  let q;
  e[19] !== j || e[20] !== F || e[21] !== E || e[22] !== a.name || e[23] !== $ || e[24] !== b || e[25] !== p.multiModelMode || e[26] !== p.selections.length || e[27] !== g ? (q = i(X => F || j ? "blocked" : p.multiModelMode ? E ? !X || p.selections.length <= 1 ? "selected" : (g(a.name, $), "deselected") : (g(a.name, $), "selected") : (E || b(a.name, $), "selected"), "t7"), e[19] = j, e[20] = F, e[21] = E, e[22] = a.name, e[23] = $, e[24] = b, e[25] = p.multiModelMode, e[26] = p.selections.length, e[27] = g, e[28] = q) : q = e[28];
  const H = q;
  let Z;
  e[29] !== H || e[30] !== E || e[31] !== C || e[32] !== a.name || e[33] !== R || e[34] !== x || e[35] !== p.multiModelMode || e[36] !== p.selections[0] ? (Z = i(() => {
    if (H(!0) !== "selected") return;
    E && C(a.name);
    const X = p.multiModelMode ? void 0 : p.selections[0];
    x?.({
      kind: "modelSelected",
      modelId: a.name,
      previousModelId: X?.modelId,
      parameters: R
    });
  }, "t8"), e[29] = H, e[30] = E, e[31] = C, e[32] = a.name, e[33] = R, e[34] = x, e[35] = p.multiModelMode, e[36] = p.selections[0], e[37] = Z) : Z = e[37];
  const V = Z;
  let K;
  return e[38] !== j || e[39] !== H || e[40] !== V || e[41] !== F || e[42] !== R || e[43] !== P ? (K = {
    modelParams: R,
    variant: P,
    isModelDisabled: F,
    disabledBySelectionLimit: j,
    ensureModelSelected: H,
    handleModelSelect: V
  }, e[38] = j, e[39] = H, e[40] = V, e[41] = F, e[42] = R, e[43] = P, e[44] = K) : K = e[44], K;
}
i(dBe, "useModelRowSelection");
var ZFi = ski(i(function (e) {
  const a = cB(44),
    {
      model: s,
      selection: l,
      rowMode: u,
      isAtSelectionLimit: p,
      canOpenHoverOptions: m,
      itemRef: b,
      getAnchorRef: g,
      searchQuery: _,
      optionsOpen: k,
      setOpenOptionsModelName: x
    } = e,
    {
      state: C,
      savedModelParameters: E,
      namedModelSelectionDisabledTooltipMarkdown: A,
      onInteraction: $
    } = Ms(),
    I = !!l;
  let R;
  a[0] !== p || a[1] !== s || a[2] !== _ || a[3] !== l ? (R = {
    model: s,
    selection: l,
    isAtSelectionLimit: p,
    searchQuery: _
  }, a[0] = p, a[1] = s, a[2] = _, a[3] = l, a[4] = R) : R = a[4];
  const {
    modelParams: M,
    variant: P,
    isModelDisabled: j,
    disabledBySelectionLimit: L,
    ensureModelSelected: z,
    handleModelSelect: B
  } = dBe(R);
  let F;
  a[5] !== g || a[6] !== s.name ? (F = g(s.name), a[5] = g, a[6] = s.name, a[7] = F) : F = a[7];
  const q = F;
  let H;
  a[8] !== b || a[9] !== s.name ? (H = i(Q => {
    b(s.name, Q);
  }, "t3"), a[8] = b, a[9] = s.name, a[10] = H) : H = a[10];
  const Z = H;
  let V;
  a[11] !== z || a[12] !== s.name || a[13] !== $ ? (V = i(() => z(!1) === "blocked" ? !1 : ($?.({
    kind: "modelOptionsOpened",
    modelId: s.name
  }), !0), "t4"), a[11] = z, a[12] = s.name, a[13] = $, a[14] = V) : V = a[14];
  const K = V;
  let X;
  a[15] !== s.name || a[16] !== x ? (X = i(Q => {
    x(ce => Q ? s.name : ce === s.name ? null : ce);
  }, "t5"), a[15] = s.name, a[16] = x, a[17] = X) : X = a[17];
  const J = X,
    te = (E?.[s.name]?.length ?? 0) > 0 || (l?.parameters.length ?? 0) > 0;
  let ne;
  a[18] !== m || a[19] !== j || a[20] !== I || a[21] !== s ? (ne = !j && m(s, I), a[18] = m, a[19] = j, a[20] = I, a[21] = s, a[22] = ne) : ne = a[22];
  const ie = ne,
    W = A,
    oe = A !== void 0;
  let le;
  return a[23] !== q || a[24] !== L || a[25] !== W || a[26] !== K || a[27] !== B || a[28] !== J || a[29] !== te || a[30] !== ie || a[31] !== j || a[32] !== I || a[33] !== oe || a[34] !== s || a[35] !== M || a[36] !== k || a[37] !== u || a[38] !== _ || a[39] !== l?.count || a[40] !== Z || a[41] !== C.multiModelMode || a[42] !== P ? (le = u === "hover-options" ? Up(WFi, {
    model: s,
    variant: P,
    isSelected: I,
    multiModelMode: C.multiModelMode,
    count: l?.count ?? 1,
    parameters: M,
    itemRef: Z,
    anchorRef: q,
    isDisabled: j,
    disabled: (oe ? !1 : j) || L,
    onSelect: B,
    onOpenOptions: K,
    optionsOpen: k,
    onOptionsOpenChange: J,
    hoverOptionsEnabled: ie,
    hasSavedParameters: te,
    searchQuery: _,
    tooltipMarkdown: W
  }) : Up(Eoi, {
    model: s,
    variant: P,
    isSelected: I,
    multiModelMode: C.multiModelMode,
    count: l?.count ?? 1,
    parameters: M,
    itemRef: Z,
    anchorRef: q,
    isDisabled: j,
    disabled: (oe ? !1 : j) || L,
    onSelect: B,
    onEdit: K,
    hasSavedParameters: te,
    searchQuery: _,
    tooltipOverride: W,
    hideOptionsEdit: u === "no-options"
  }), a[23] = q, a[24] = L, a[25] = W, a[26] = K, a[27] = B, a[28] = J, a[29] = te, a[30] = ie, a[31] = j, a[32] = I, a[33] = oe, a[34] = s, a[35] = M, a[36] = k, a[37] = u, a[38] = _, a[39] = l?.count, a[40] = Z, a[41] = C.multiModelMode, a[42] = P, a[43] = le) : le = a[43], le;
}, "ModelListItemContainer"));
function pBe(r, e) {
  const a = r.reduce((s, l) => s + (l.count ?? 1), 0);
  return e !== void 0 && a >= e;
}
i(pBe, "isAtModelSelectionLimit");
function jin(r, e) {
  const {
      state: a,
      areNamedModelsDisabled: s,
      additionalVisibleModelIds: l,
      maxSelectedModelCount: u,
      models: p,
      disableModelParameterEditing: m
    } = Ms(),
    {
      isOpen: b
    } = Z$(),
    g = SY(new Map()),
    _ = SY(new Map()),
    [k, x] = lki(null),
    C = SY("closed"),
    E = SY(a.selections[0]?.modelId);
  E.current = a.selections[0]?.modelId;
  const A = SY(() => {});
  A.current = () => {
    if (C.current !== "pending") return;
    const j = E.current;
    if (j === void 0) return;
    const L = g.current.get(j);
    L !== void 0 && (Ioi(L), C.current = "scrolled");
  }, cki(() => {
    if (!b) {
      C.current = "closed";
      return;
    }
    C.current === "closed" && (C.current = "pending", A.current());
  }, [b]);
  const $ = lB(() => {
      const j = new Map();
      for (const L of a.selections) j.set(L.modelId, L);
      return j;
    }, [a.selections]),
    I = pBe(a.selections, u),
    R = L$e((j, L) => {
      const z = a.multiModelMode && !L && I;
      return e === "hover-options" && !m && j.parameterDefinitions.length > 0 && !Pin(j, l, s, r.trim().length > 0) && !z;
    }, [l, s, m, I, e, r, a.multiModelMode]);
  FAt(() => {
    if (k === null) return;
    const j = p.find(L => L.name === k);
    (j === void 0 || !R(j, $.has(k))) && x(null);
  }, [R, p, k, $]);
  const M = L$e(j => {
      let L = _.current.get(j);
      return L || (L = {
        get current() {
          return g.current.get(j) ?? null;
        }
      }, _.current.set(j, L)), L;
    }, []),
    P = L$e((j, L) => {
      L ? (g.current.set(j, L), E.current === j && A.current()) : g.current.delete(j);
    }, []);
  return L$e(j => {
    const L = $.get(j.name);
    return Up(ZFi, {
      model: j,
      selection: L,
      rowMode: e,
      isAtSelectionLimit: I,
      canOpenHoverOptions: R,
      itemRef: P,
      getAnchorRef: M,
      searchQuery: r,
      optionsOpen: k === j.name,
      setOpenOptionsModelName: x
    }, j.name);
  }, [M, R, I, e, k, r, $, P]);
}
i(jin, "useRenderModelListItem");
function Lin(r, e) {
  const {
      state: a,
      models: s,
      showAllModels: l,
      defaultVisibleModelIds: u,
      promotedSectionLayout: p,
      promotedLayoutPlan: m,
      additionalVisibleModelIds: b
    } = Ms(),
    g = lB(() => new Set(a.selections.map(M => M.modelId)), [a.selections]),
    {
      visibleModels: _,
      hasHiddenModels: k
    } = lB(() => {
      if (r) {
        const L = s.filter(z => (!e || z.name !== "default") && (z.visibleInRoutedModelView === !0 || oU(z) !== void 0)).filter(z => xin(z, r));
        return L.sort((z, B) => Cin(z, r) - Cin(B, r)), {
          visibleModels: L,
          hasHiddenModels: !1
        };
      }
      const M = s.filter(j => oU(j) !== void 0);
      if (u !== void 0) {
        if (l) return {
          visibleModels: M.filter(F => F.defaultOn !== !1 || g.has(F.name)),
          hasHiddenModels: !1
        };
        const j = new Set(u),
          L = M.filter(B => j.has(B.name) || g.has(B.name)),
          z = M.some(B => B.defaultOn !== !1 && !j.has(B.name) && !g.has(B.name));
        return {
          visibleModels: L,
          hasHiddenModels: z
        };
      }
      return {
        visibleModels: M.filter(j => j.defaultOn !== !1),
        hasHiddenModels: !1
      };
    }, [s, e, r, u, l, g]),
    x = lB(() => {
      if (_.length === 0) return [];
      const M = _.filter(L => oU(L) !== void 0);
      return M.length === 0 || M.length !== _.length ? [_] : [...new Set(M.map(L => L.namedModelSectionIndex))].sort((L, z) => L - z).map(L => M.filter(z => z.namedModelSectionIndex === L)).filter(L => L.length > 0);
    }, [_]),
    C = lB(() => {
      if (r) return [];
      const M = new Set(_.map(z => z.name)),
        P = new Map(s.map(z => [z.name, z])),
        j = [...b, ...a.selections.map(z => z.modelId)],
        L = new Set();
      return j.flatMap(z => {
        if (L.has(z)) return [];
        if (L.add(z), M.has(z)) return [];
        const B = P.get(z);
        return e && z === "default" ? [] : B ? [B] : [];
      });
    }, [b, e, s, r, a.selections, _]),
    E = _.length > 0 || k || C.length > 0,
    A = lB(() => {
      if (p === void 0 || r) return;
      const M = new Set(p.promotedModelIds),
        P = p.priorityOtherModelIds === void 0 ? void 0 : new Set(p.priorityOtherModelIds),
        j = new Set(b),
        L = [],
        z = [],
        B = i(V => {
          M.has(V.name) ? L.push(V) : z.push(V);
        }, "classify");
      for (const V of _) B(V);
      for (const V of C) oU(V) === void 0 && !j.has(V.name) || B(V);
      if (L.length === 0) return;
      const F = Roi(L),
        q = [],
        H = [];
      for (const V of z) {
        const K = oU(V);
        K !== void 0 && K < F ? q.push(V) : H.push(V);
      }
      const Z = P === void 0 ? H : [...H.filter(V => P.has(V.name)), ...H.filter(V => !P.has(V.name))];
      return p.mergeLeadingIntoPromotedSection === !0 ? {
        leading: [],
        promoted: [...q, ...L],
        others: Z
      } : {
        leading: q,
        promoted: L,
        others: Z
      };
    }, [p, r, _, C, b]),
    $ = lB(() => new Set(m?.pinnedAboveDrawer ?? []), [m]),
    I = A?.others.filter(M => $.has(M.name)) ?? [],
    R = A?.others.filter(M => !$.has(M.name)) ?? [];
  return {
    hasHiddenModels: k,
    visibleModelSections: x,
    additionalVisibleModels: C,
    showModelsSection: E,
    promotedGrouping: A,
    pinnedOtherModels: I,
    drawerModels: R
  };
}
i(Lin, "useModelListLayout");
function mBe(r) {
  const e = cB(19),
    {
      showAllModels: a,
      setShowAllModels: s,
      defaultVisibleModelIds: l,
      promotedSectionLayout: u,
      promotedLayoutPlan: p,
      otherModelsExpandedOverride: m,
      setOtherModelsExpandedOverride: b,
      onInteraction: g,
      displayConfiguration: _
    } = Ms(),
    k = m ?? p?.startExpanded ?? !1,
    x = u?.selectedOtherModelsBehavior === "flat";
  let C;
  e[0] !== g || e[1] !== s ? (C = i(() => {
    s(!0), g?.({
      kind: "showAllModelsRequested"
    });
  }, "t0"), e[0] = g, e[1] = s, e[2] = C) : C = e[2];
  const E = C;
  let A;
  e[3] !== l || e[4] !== _ || e[5] !== r || e[6] !== g || e[7] !== a ? (A = r !== void 0 && !fin(_) && !(l !== void 0 && !a) ? () => {
    r(), g?.({
      kind: "addModelsRequested"
    });
  } : void 0, e[3] = l, e[4] = _, e[5] = r, e[6] = g, e[7] = a, e[8] = A) : A = e[8];
  const $ = A;
  let I;
  e[9] !== g || e[10] !== k || e[11] !== b ? (I = i(() => {
    const P = !k;
    b(P), g?.({
      kind: "otherModelsExpandedChanged",
      expanded: P
    });
  }, "t2"), e[9] = g, e[10] = k, e[11] = b, e[12] = I) : I = e[12];
  const R = I;
  let M;
  return e[13] !== $ || e[14] !== E || e[15] !== x || e[16] !== k || e[17] !== R ? (M = {
    otherModelsExpanded: k,
    toggleOtherModelsExpanded: R,
    isFlatOtherModels: x,
    handleShowAllModels: E,
    handleAddModels: $
  }, e[13] = $, e[14] = E, e[15] = x, e[16] = k, e[17] = R, e[18] = M) : M = e[18], M;
}
i(mBe, "useModelListActions");
function Din(r) {
  const e = cB(59),
    {
      rowMode: a,
      onAddModels: s,
      hideSyntheticAutoRow: l
    } = r,
    u = l === void 0 ? !1 : l,
    {
      promotedSectionLayout: p,
      onInteraction: m,
      showNewModelsDot: b,
      markNewModelBadgesSeen: g
    } = Ms(),
    {
      searchValue: _,
      setActiveIndex: k,
      listRef: x
    } = Z$();
  let C, E;
  e[0] !== g || e[1] !== b ? (C = i(() => {
    b && g();
  }, "t2"), E = [b, g], e[0] = g, e[1] = b, e[2] = C, e[3] = E) : (C = e[2], E = e[3]), FAt(C, E);
  let A;
  e[4] !== _ ? (A = _.toLowerCase().trim(), e[4] = _, e[5] = A) : A = e[5];
  const $ = A,
    I = jin($, a),
    {
      visibleModelSections: R,
      additionalVisibleModels: M,
      hasHiddenModels: P,
      showModelsSection: j,
      promotedGrouping: L,
      pinnedOtherModels: z,
      drawerModels: B
    } = Lin($, u),
    F = SY("");
  let q, H;
  e[6] !== x || e[7] !== m || e[8] !== _ || e[9] !== k ? (q = i(() => {
    const oe = F.current,
      le = _.trim();
    if (oe === le || (F.current = le, !le)) return;
    oe || m?.({
      kind: "searchStarted"
    });
    const Q = requestAnimationFrame(() => {
      const ce = x.current.findIndex(Poi);
      ce >= 0 && k(ce);
    });
    return () => cancelAnimationFrame(Q);
  }, "t5"), H = [_, k, x, m], e[6] = x, e[7] = m, e[8] = _, e[9] = k, e[10] = q, e[11] = H) : (q = e[10], H = e[11]), FAt(q, H);
  const {
    otherModelsExpanded: Z,
    toggleOtherModelsExpanded: V,
    isFlatOtherModels: K,
    handleShowAllModels: X,
    handleAddModels: J
  } = mBe(s);
  if (j && L !== void 0) {
    let oe;
    e[12] !== L.leading || e[13] !== I ? (oe = L.leading.length > 0 && Up(wj, {
      models: L.leading,
      renderModel: I
    }, "leading-models"), e[12] = L.leading, e[13] = I, e[14] = oe) : oe = e[14];
    const le = p?.promotedSectionTitle;
    let Q;
    e[15] !== p ? (Q = p?.promotedSectionUsageLabel === void 0 ? void 0 : Up("span", {
      className: "ui-4b2ntj ui-2lah0s",
      children: p.promotedSectionUsageLabel
    }), e[15] = p, e[16] = Q) : Q = e[16];
    let ce;
    e[17] !== L.promoted || e[18] !== I || e[19] !== le || e[20] !== Q ? (ce = Up(wj, {
      models: L.promoted,
      title: le,
      titleTrailing: Q,
      renderModel: I
    }, "promoted-models"), e[17] = L.promoted, e[18] = I, e[19] = le, e[20] = Q, e[21] = ce) : ce = e[21];
    let de;
    e[22] !== z || e[23] !== p?.groupPinnedModelsWithDrawer || e[24] !== I ? (de = z.length > 0 && p?.groupPinnedModelsWithDrawer !== !0 && Up(wj, {
      models: z,
      renderModel: I
    }, "pinned-other-models"), e[22] = z, e[23] = p?.groupPinnedModelsWithDrawer, e[24] = I, e[25] = de) : de = e[25];
    let pe;
    e[26] !== B || e[27] !== J || e[28] !== X || e[29] !== P || e[30] !== K || e[31] !== s || e[32] !== Z || e[33] !== z || e[34] !== L.others || e[35] !== p || e[36] !== I || e[37] !== V ? (pe = K && L.others.length > 0 ? AY(UAt, {
      children: [Up(wj, {
        models: L.others,
        title: p?.otherModelsSectionTitle ?? "",
        titleTrailing: p?.otherModelsSectionUsageLabel === void 0 ? void 0 : Up("span", {
          className: "ui-4b2ntj ui-2lah0s",
          children: p.otherModelsSectionUsageLabel
        }),
        renderModel: I,
        onShowAllModels: P ? X : void 0
      }, "other-models-flat"), J !== void 0 && Up(Y0e, {
        onAddModels: J
      })]
    }) : L.others.length > 0 ? Up(Moi, {
      title: p?.otherModelsSectionTitle ?? "",
      usageLabel: p?.otherModelsSectionUsageLabel,
      expanded: Z,
      onToggleExpanded: V,
      models: B,
      pinnedModels: p?.groupPinnedModelsWithDrawer === !0 ? z : void 0,
      renderModel: I,
      onShowAllModels: P ? X : void 0,
      onAddModels: J
    }) : s !== void 0 && Up(Y0e, {
      onAddModels: s
    }), e[26] = B, e[27] = J, e[28] = X, e[29] = P, e[30] = K, e[31] = s, e[32] = Z, e[33] = z, e[34] = L.others, e[35] = p, e[36] = I, e[37] = V, e[38] = pe) : pe = e[38];
    let ye;
    return e[39] !== ce || e[40] !== de || e[41] !== pe || e[42] !== oe ? (ye = AY(UAt, {
      children: [oe, ce, de, pe]
    }), e[39] = ce, e[40] = de, e[41] = pe, e[42] = oe, e[43] = ye) : ye = e[43], ye;
  }
  let te;
  e[44] !== X || e[45] !== P || e[46] !== I || e[47] !== j || e[48] !== R ? (te = j && R.map((oe, le) => Up(wj, {
    models: oe,
    onShowAllModels: le === R.length - 1 && P ? X : void 0,
    renderModel: I
  }, oe[0]?.name ?? `section-${le}`)), e[44] = X, e[45] = P, e[46] = I, e[47] = j, e[48] = R, e[49] = te) : te = e[49];
  let ne;
  e[50] !== M || e[51] !== I ? (ne = M.length > 0 && Up(wj, {
    models: M,
    renderModel: I
  }, "additional-visible-models"), e[50] = M, e[51] = I, e[52] = ne) : ne = e[52];
  let ie;
  e[53] !== s ? (ie = s !== void 0 && Up(Y0e, {
    onAddModels: s
  }), e[53] = s, e[54] = ie) : ie = e[54];
  let W;
  return e[55] !== te || e[56] !== ne || e[57] !== ie ? (W = AY(UAt, {
    children: [te, ne, ie]
  }), e[55] = te, e[56] = ne, e[57] = ie, e[58] = W) : W = e[58], W;
}
i(Din, "ModelList");
function Poi(r) {
  return r !== null;
}
i(Poi, "_temp1");
function joi(r) {
  const e = cB(6),
    {
      title: a,
      rowMode: s
    } = r,
    {
      models: l
    } = Ms(),
    u = jin("", s);
  let p;
  e[0] !== l ? (p = l.filter(Loi), e[0] = l, e[1] = p) : p = e[1];
  const m = p;
  if (m.length === 0) return null;
  let b;
  return e[2] !== u || e[3] !== a || e[4] !== m ? (b = Up(wj, {
    models: m,
    renderModel: u,
    title: a,
    noDivider: !0
  }), e[2] = u, e[3] = a, e[4] = m, e[5] = b) : b = e[5], b;
}
i(joi, "RoutedModelList");
function Loi(r) {
  return r.visibleInRoutedModelView === !0 && r.defaultOn !== !1;
}
i(Loi, "_temp10"), Aa();
var KFi = 150;
function fBe() {
  const r = TY(55),
    {
      state: e,
      setAutoMode: a,
      enterNamedModelsView: s,
      enterRoutedModelView: l,
      areNamedModelsDisabled: u,
      displayConfiguration: p,
      onInteraction: m
    } = Ms();
  let b;
  r[0] !== p ? (b = eBe(p), r[0] = p, r[1] = b) : b = r[1];
  const g = b,
    [_, k] = kki(null),
    x = vki(null);
  let C, E;
  r[2] === Symbol.for("react.memo_cache_sentinel") ? (C = i(() => () => {
    x.current != null && clearTimeout(x.current);
  }, "t1"), E = [], r[2] = C, r[3] = E) : (C = r[2], E = r[3]), _ki(C, E);
  let A, $, I, R, M, P, j, L, z;
  if (r[4] !== u || r[5] !== p || r[6] !== s || r[7] !== l || r[8] !== m || r[9] !== a || r[10] !== g || r[11] !== e.selections || r[12] !== e.viewWhileOpened || r[13] !== _) {
    const q = pin(p);
    let H;
    r[23] !== e.selections ? (H = yj(e.selections), r[23] = e.selections, r[24] = H) : H = r[24], I = H;
    let Z;
    r[25] !== u || r[26] !== l || r[27] !== I || r[28] !== m || r[29] !== a ? (Z = i(() => {
      u || (I || (a(!0), m?.({
        kind: "toggleChanged",
        toggle: "auto",
        enabled: !0
      })), l());
    }, "t7"), r[25] = u, r[26] = l, r[27] = I, r[28] = m, r[29] = a, r[30] = Z) : Z = r[30], R = Z, $ = _ ?? I, g ? M = $ : M = I && e.viewWhileOpened === "routed-model";
    let V;
    r[31] !== p ? (V = din(p), r[31] = p, r[32] = V) : V = r[32], z = V;
    let K;
    r[33] !== u || r[34] !== s || r[35] !== l || r[36] !== $ || r[37] !== I || r[38] !== m || r[39] !== a || r[40] !== g ? (K = i(() => {
      if (u) return;
      if (!g) {
        x.current != null && clearTimeout(x.current), k(!$), m?.({
          kind: "toggleChanged",
          toggle: "auto",
          enabled: !$
        }), x.current = setTimeout(() => {
          s();
        }, KFi);
        return;
      }
      const X = !I;
      a(X), m?.({
        kind: "toggleChanged",
        toggle: "auto",
        enabled: X
      }), X ? l() : s();
    }, "t9"), r[33] = u, r[34] = s, r[35] = l, r[36] = $, r[37] = I, r[38] = m, r[39] = a, r[40] = g, r[41] = K) : K = r[41], A = K, r[42] !== p ? (P = K0e(p), r[42] = p, r[43] = P) : P = r[43], j = q, L = O0(q), r[4] = u, r[5] = p, r[6] = s, r[7] = l, r[8] = m, r[9] = a, r[10] = g, r[11] = e.selections, r[12] = e.viewWhileOpened, r[13] = _, r[14] = A, r[15] = $, r[16] = I, r[17] = R, r[18] = M, r[19] = P, r[20] = j, r[21] = L, r[22] = z;
  } else A = r[14], $ = r[15], I = r[16], R = r[17], M = r[18], P = r[19], j = r[20], L = r[21], z = r[22];
  const B = M ? z : void 0;
  let F;
  return r[44] !== u || r[45] !== A || r[46] !== $ || r[47] !== I || r[48] !== R || r[49] !== g || r[50] !== P || r[51] !== j || r[52] !== L || r[53] !== B ? (F = {
    visible: P,
    titleMarkdown: j,
    label: L,
    setToLastNamedModel: g,
    isDefaultAuto: I,
    checked: $,
    subtitle: B,
    disabled: u,
    toggle: A,
    select: R
  }, r[44] = u, r[45] = A, r[46] = $, r[47] = I, r[48] = R, r[49] = g, r[50] = P, r[51] = j, r[52] = L, r[53] = B, r[54] = F) : F = r[54], F;
}
i(fBe, "useAutoModeToggle");
function hBe(r) {
  const e = TY(19),
    {
      selectLikeNamedModel: a
    } = r === void 0 ? {} : r,
    s = fBe();
  if (!s.visible) return null;
  let l;
  e[0] !== s.titleMarkdown ? (l = s.titleMarkdown != null && dB(og, {
    children: s.titleMarkdown
  }), e[0] = s.titleMarkdown, e[1] = l) : l = e[1];
  const u = l;
  if (a === !0 && s.setToLastNamedModel === !0) {
    let b;
    e[2] !== s.isDefaultAuto ? (b = s.isDefaultAuto ? dB(Mn, {
      name: "check",
      size: "sm"
    }) : void 0, e[2] = s.isDefaultAuto, e[3] = b) : b = e[3];
    let g;
    return e[4] !== s.disabled || e[5] !== s.label || e[6] !== s.select || e[7] !== b || e[8] !== u ? (g = dB(Bi.Item, {
      onSelect: s.select,
      closeOnSelect: !0,
      disabled: s.disabled,
      label: s.label,
      "data-testid": "auto-mode-select",
      trailing: b,
      children: u
    }), e[4] = s.disabled, e[5] = s.label, e[6] = s.select, e[7] = b, e[8] = u, e[9] = g) : g = e[9], g;
  }
  let p;
  e[10] !== s.subtitle || e[11] !== u ? (p = dB(Bi.TextItem, {
    title: u,
    subtitle: s.subtitle,
    wrapSubtitle: !0
  }), e[10] = s.subtitle, e[11] = u, e[12] = p) : p = e[12];
  let m;
  return e[13] !== s.checked || e[14] !== s.disabled || e[15] !== s.label || e[16] !== s.toggle || e[17] !== p ? (m = dB(Bi.SwitchItem, {
    checked: s.checked,
    onChange: s.toggle,
    disabled: s.disabled,
    label: s.label,
    "data-testid": "auto-mode-toggle",
    children: p
  }), e[13] = s.checked, e[14] = s.disabled, e[15] = s.label, e[16] = s.toggle, e[17] = p, e[18] = m) : m = e[18], m;
}
i(hBe, "AutoModeToggle");
function Fin() {
  const r = TY(10),
    {
      state: e,
      setMaxMode: a,
      areNamedModelsDisabled: s,
      maxModeToggleDisabled: l,
      maxModeToggleDisabledTooltip: u,
      onInteraction: p
    } = Ms(),
    m = u,
    b = s || l || m != null;
  let g;
  r[0] !== b || r[1] !== p || r[2] !== a || r[3] !== e.maxMode ? (g = i(() => {
    if (b) return;
    const x = !e.maxMode;
    a(x), p?.({
      kind: "toggleChanged",
      toggle: "max",
      enabled: x
    });
  }, "t0"), r[0] = b, r[1] = p, r[2] = a, r[3] = e.maxMode, r[4] = g) : g = r[4];
  const _ = g;
  let k;
  return r[5] !== m || r[6] !== _ || r[7] !== b || r[8] !== e.maxMode ? (k = {
    checked: e.maxMode,
    disabled: b,
    tooltip: m,
    toggle: _
  }, r[5] = m, r[6] = _, r[7] = b, r[8] = e.maxMode, r[9] = k) : k = r[9], k;
}
i(Fin, "useMaxModeToggle");
function Oin() {
  const r = TY(5),
    e = Fin();
  let a;
  return r[0] !== e.checked || r[1] !== e.disabled || r[2] !== e.toggle || r[3] !== e.tooltip ? (a = dB(Bi.SwitchItem, {
    checked: e.checked,
    onChange: e.toggle,
    disabled: e.disabled,
    label: "MAX Mode",
    tooltip: e.tooltip,
    "data-testid": "max-mode-toggle",
    children: "MAX Mode"
  }), r[0] = e.checked, r[1] = e.disabled, r[2] = e.toggle, r[3] = e.tooltip, r[4] = a) : a = r[4], a;
}
i(Oin, "MaxModeToggle");
function zin() {
  const r = TY(10),
    {
      state: e,
      setMultiModelMode: a,
      onInteraction: s,
      multiModelToggleDisabled: l,
      multiModelToggleDisabledTooltip: u,
      areNamedModelsDisabled: p
    } = Ms(),
    m = l || p,
    b = e.multiModelMode && !m;
  let g;
  r[0] !== m || r[1] !== s || r[2] !== a || r[3] !== e.multiModelMode ? (g = i(() => {
    if (m) return;
    const k = !e.multiModelMode;
    a(k), s?.({
      kind: "toggleChanged",
      toggle: "multiModel",
      enabled: k
    });
  }, "t1"), r[0] = m, r[1] = s, r[2] = a, r[3] = e.multiModelMode, r[4] = g) : g = r[4];
  let _;
  return r[5] !== m || r[6] !== u || r[7] !== b || r[8] !== g ? (_ = {
    checked: b,
    disabled: m,
    tooltip: u,
    toggle: g
  }, r[5] = m, r[6] = u, r[7] = b, r[8] = g, r[9] = _) : _ = r[9], _;
}
i(zin, "useMultiModelModeToggle");
function Bin() {
  const r = TY(7),
    e = zin();
  let a;
  r[0] !== e.tooltip ? (a = e.tooltip ? () => e.tooltip : void 0, r[0] = e.tooltip, r[1] = a) : a = r[1];
  let s;
  return r[2] !== e.checked || r[3] !== e.disabled || r[4] !== e.toggle || r[5] !== a ? (s = dB(Bi.SwitchItem, {
    checked: e.checked,
    disabled: e.disabled,
    onChange: e.toggle,
    label: "Use Multiple Models",
    "data-testid": "multi-model-toggle",
    tooltip: a,
    children: "Use Multiple Models"
  }), r[2] = e.checked, r[3] = e.disabled, r[4] = e.toggle, r[5] = a, r[6] = s) : s = r[6], s;
}
i(Bin, "MultiModelModeToggle");
var qin = [];
function gBe({
  controls: r
}) {
  return r.map(e => Ep(wki, {
    children: e.element
  }, e.id));
}
i(gBe, "ComposedControls");
function bBe({
  displayConfiguration: r,
  searching: e,
  effortFirstSubmenu: a,
  hideAutoToggle: s,
  hideMaxToggle: l,
  hideMultiModelToggle: u
}) {
  return {
    showAutoToggle: !s && Fai(r) && (!e || !hin(r) && K0e(r)),
    showMaxToggle: !l,
    showMultiModelToggle: !u,
    useLegacyAutoRow: a && eBe(r) === !0
  };
}
i(bBe, "getModelListControlVisibility");
function Uin({
  viewWhileOpened: r,
  models: e,
  displayConfiguration: a,
  effortFirstSubmenu: s,
  hideAutoToggle: l
}) {
  const u = hin(a),
    p = r === "routed-model",
    m = p && !u && e.some(k => k.visibleInRoutedModelView === !0),
    b = p && !u && l !== !0 && (K0e(a) || min(a));
  return s && !nBe(a, l) || p && (u || !m && !b) ? "named-model" : r;
}
i(Uin, "resolveModelListView");
function Gin(r) {
  const e = B$e(2),
    {
      useLegacyAutoRow: a
    } = r;
  if (!a) {
    let l;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Ep(hBe, {}), e[0] = l) : l = e[0], l;
  }
  let s;
  return e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = Ep(Bi.Section, {
    children: Ep(hBe, {
      selectLikeNamedModel: !0
    })
  }), e[1] = s) : s = e[1], s;
}
i(Gin, "AutoControl");
function Doi(r) {
  const e = B$e(53),
    {
      composedControls: a,
      hideAutoToggle: s,
      effortFirstSubmenu: l,
      hideMaxToggle: u,
      hideSearchBar: p,
      hideMultiModelToggle: m,
      onAddModels: b,
      rowMode: g
    } = r,
    _ = a === void 0 ? qin : a,
    k = l === void 0 ? !1 : l,
    {
      models: x,
      displayConfiguration: C,
      labels: E
    } = Ms(),
    {
      searchValue: A
    } = Z$();
  let $;
  e[0] !== A ? ($ = O0(A), e[0] = A, e[1] = $) : $ = e[1];
  const I = $;
  let R;
  e[2] !== C || e[3] !== k || e[4] !== s || e[5] !== u || e[6] !== m ? (R = bBe({
    displayConfiguration: C,
    searching: !0,
    effortFirstSubmenu: k,
    hideAutoToggle: s,
    hideMaxToggle: u,
    hideMultiModelToggle: m
  }), e[2] = C, e[3] = k, e[4] = s, e[5] = u, e[6] = m, e[7] = R) : R = e[7];
  const {
    showAutoToggle: M,
    showMaxToggle: P,
    showMultiModelToggle: j,
    useLegacyAutoRow: L
  } = R;
  let z = 0;
  M && "auto".includes(I) && z++, P && "max mode".includes(I) && z++, j && "use multiple models".includes(I) && z++;
  const B = z;
  let F;
  if (e[8] !== _ || e[9] !== I) {
    let ce;
    e[11] !== I ? (ce = i(de => O0(de.searchText).includes(I), "t7"), e[11] = I, e[12] = ce) : ce = e[12], F = _.filter(ce), e[8] = _, e[9] = I, e[10] = F;
  } else F = e[10];
  z = B + F.length;
  const q = z;
  let H;
  if (e[13] !== x || e[14] !== I) {
    let ce;
    e[16] !== I ? (ce = i(de => xin(de, I), "t9"), e[16] = I, e[17] = ce) : ce = e[17], H = x.filter(ce), e[13] = x, e[14] = I, e[15] = H;
  } else H = e[15];
  z = q + H.length;
  const Z = z;
  let V;
  e[18] !== p || e[19] !== E ? (V = !p && Ep(Bi.SearchInput, {
    placeholder: E.searchPlaceholder
  }), e[18] = p, e[19] = E, e[20] = V) : V = e[20];
  let K;
  if (e[21] !== _ || e[22] !== I) {
    let ce;
    e[24] !== I ? (ce = i(de => O0(de.searchText).includes(I), "t11"), e[24] = I, e[25] = ce) : ce = e[25], K = _.filter(ce), e[21] = _, e[22] = I, e[23] = K;
  } else K = e[23];
  let X;
  e[26] !== K ? (X = Ep(gBe, {
    controls: K
  }), e[26] = K, e[27] = X) : X = e[27];
  let J;
  e[28] !== M || e[29] !== L ? (J = M && Ep(Gin, {
    useLegacyAutoRow: L
  }), e[28] = M, e[29] = L, e[30] = J) : J = e[30];
  let te;
  e[31] !== P ? (te = P && Ep(Oin, {}), e[31] = P, e[32] = te) : te = e[32];
  let ne;
  e[33] !== j ? (ne = j && Ep(Bin, {}), e[33] = j, e[34] = ne) : ne = e[34];
  let ie;
  e[35] !== g || e[36] !== L ? (ie = Ep(Din, {
    rowMode: g,
    hideSyntheticAutoRow: L
  }), e[35] = g, e[36] = L, e[37] = ie) : ie = e[37];
  let W;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (W = Ep(uBe, {}), e[38] = W) : W = e[38];
  let oe;
  e[39] !== E || e[40] !== Z ? (oe = Z === 0 && Ep(Bi.EmptyState, {
    children: E.noModelsFound
  }), e[39] = E, e[40] = Z, e[41] = oe) : oe = e[41];
  let le;
  e[42] !== b ? (le = Ep(Y0e, {
    onAddModels: b
  }), e[42] = b, e[43] = le) : le = e[43];
  let Q;
  return e[44] !== X || e[45] !== J || e[46] !== te || e[47] !== ne || e[48] !== ie || e[49] !== oe || e[50] !== le || e[51] !== V ? (Q = WAt(GAt, {
    children: [V, X, J, te, ne, ie, W, oe, le]
  }), e[44] = X, e[45] = J, e[46] = te, e[47] = ne, e[48] = ie, e[49] = oe, e[50] = le, e[51] = V, e[52] = Q) : Q = e[52], Q;
}
i(Doi, "ModelPickerMenuViewSearching");