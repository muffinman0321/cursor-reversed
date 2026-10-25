function Hin(r) {
  const e = dme(39),
    {
      panel: a,
      flyoutControls: s
    } = r,
    l = s === void 0 ? tOi : s,
    {
      isOpen: u,
      placement: p,
      offset: m,
      modelFlyoutFocusRef: b
    } = osi(),
    {
      state: g,
      models: _,
      labels: k,
      contentConfiguration: x,
      displayConfiguration: C
    } = Ms(),
    E = a !== void 0,
    A = yBe(u && !E),
    $ = YYn(null);
  let I, R;
  e[0] !== E ? (I = i(() => {
    const oe = $.current;
    if (!E || oe === null) return;
    const le = oe.ownerDocument,
      Q = HQ(le),
      ce = Q !== null && oe.contains(Q) ? Q : null,
      de = requestAnimationFrame(() => {
        if (ce !== null) {
          ce.isConnected && le.activeElement !== ce && ce.focus({
            preventScroll: !0
          });
          return;
        }
        oe.isConnected && !oe.contains(le.activeElement) && oe.focus({
          preventScroll: !0
        });
      });
    return () => cancelAnimationFrame(de);
  }, "t2"), R = [E], e[0] = E, e[1] = I, e[2] = R) : (I = e[1], R = e[2]), DAt(I, R);
  const M = g.selections.length === 1 ? _.find(oe => oe.name === g.selections[0]?.modelId) : void 0,
    P = x.menuWidth ?? Xrn,
    j = (x.menuMaxHeight ?? Yrn) + JFi;
  let L;
  e[3] !== x.hideAutoToggle || e[4] !== C || e[5] !== _ || e[6] !== g.viewWhileOpened ? (L = Uin({
    viewWhileOpened: g.viewWhileOpened,
    models: _,
    displayConfiguration: C,
    effortFirstSubmenu: !0,
    hideAutoToggle: x.hideAutoToggle
  }), e[3] = x.hideAutoToggle, e[4] = C, e[5] = _, e[6] = g.viewWhileOpened, e[7] = L) : L = e[7];
  const z = L,
    B = YYn(!1);
  let F;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (F = i(() => {
    B.current = !0;
  }, "t5"), e[8] = F) : F = e[8];
  const q = F;
  let H, Z;
  e[9] !== u ? (H = i(() => {
    u || (B.current = !1);
  }, "t6"), Z = [u], e[9] = u, e[10] = H, e[11] = Z) : (H = e[10], Z = e[11]), DAt(H, Z);
  let V = null,
    K,
    X;
  e: switch (A.kind) {
    case "model":
      {
        let oe;
        e[12] !== A ? (oe = Qu(gsi, {
          view: A
        }), e[12] = A, e[13] = oe) : oe = e[13], V = oe;
        let le;
        e[14] !== A.model ? (le = bj(A.model), e[14] = A.model, e[15] = le) : le = e[15], K = le, X = `${A.model.name} parameters`;
        break e;
      }
    case "auto":
      {
        let oe;
        e[16] !== A.subtitle ? (oe = A.subtitle === void 0 ? null : Qu("div", {
          "data-testid": "selected-auto-description",
          className: "ui-1lqmthn ui-2f45yy ui-eaf4i8",
          children: A.subtitle
        }), e[16] = A.subtitle, e[17] = oe) : oe = e[17], V = oe;
        let le;
        e[18] !== A.titleMarkdown ? (le = Qu(og, {
          stylexStyles: QFi.markdownCaption,
          children: A.titleMarkdown
        }), e[18] = A.titleMarkdown, e[19] = le) : le = e[19], K = le, X = "Auto";
        break e;
      }
    case "fallback":
      {
        K = M === void 0 ? void 0 : bj(M), X = k.modelSelection;
        break e;
      }
    default:
      return A;
  }
  const J = a?.["aria-label"] ?? X,
    te = a?.width ?? P,
    ne = a === void 0 ? P : a.width;
  let ie;
  e[20] !== V || e[21] !== K || e[22] !== x || e[23] !== l || e[24] !== j || e[25] !== z || e[26] !== q || e[27] !== P || e[28] !== b || e[29] !== a || e[30] !== M ? (ie = a === void 0 ? q$e(iJn, {
    children: [V, V === null ? null : Qu(ln.Separator, {}), z === "routed-model" ? Qu(Qoi, {
      open: x.modelSelectionOpen ?? !1,
      onOpenChange: wBe(x.keepModelSelectionOpenOnHoverOut === !0, oe => x.onModelSelectionOpenChange?.(oe)),
      caption: K,
      hostControls: l,
      focusRef: b,
      focusFirstRowOnMountRef: B,
      width: P,
      maxHeight: j
    }) : Qu(dsi, {
      caption: K,
      selectedModel: M,
      focusRef: b,
      hostControls: l,
      width: P,
      maxHeight: j,
      onEnterRoutedModelView: q
    })]
  }) : a.trapFocus === !0 ? Qu("div", {
    onKeyDown: hsi,
    children: a.content
  }) : a.content, e[20] = V, e[21] = K, e[22] = x, e[23] = l, e[24] = j, e[25] = z, e[26] = q, e[27] = P, e[28] = b, e[29] = a, e[30] = M, e[31] = ie) : ie = e[31];
  let W;
  return e[32] !== m || e[33] !== p || e[34] !== ne || e[35] !== ie || e[36] !== J || e[37] !== te ? (W = Qu("div", {
    onClick: Pai,
    className: "ui-jp7ctv",
    children: Qu(ln.Content, {
      ref: $,
      "aria-label": J,
      placement: p,
      offset: m,
      minWidth: te,
      maxWidth: ne,
      children: ie
    })
  }), e[32] = m, e[33] = p, e[34] = ne, e[35] = ie, e[36] = J, e[37] = te, e[38] = W) : W = e[38], W;
}
i(Hin, "CompactModelPickerContent");
function gsi(r) {
  const e = dme(22),
    {
      view: a
    } = r,
    {
      contentConfiguration: s
    } = Ms(),
    l = lBe(a.model.name);
  let u, p;
  if (e[0] !== s || e[1] !== l || e[2] !== a.model.name || e[3] !== a.model.parameterDefinitions || e[4] !== a.parameters) {
    const b = Qee(a.model.parameterDefinitions);
    let g;
    e[7] !== a.parameters ? (g = i(A => a.parameters.find($ => $.id === A)?.value, "t3"), e[7] = a.parameters, e[8] = g) : g = e[8];
    const _ = g;
    let k;
    e[9] !== l ? (k = i((A, $) => l({
      parameterId: A,
      value: $
    }), "t4"), e[9] = l, e[10] = k) : k = e[10];
    const x = k;
    let C;
    e[11] !== x || e[12] !== _ ? (C = i(A => {
      const {
        isEnabled: $,
        nextValue: I,
        isBlocked: R,
        paramTooltip: M
      } = $in(A, _(A.id));
      return Qu(ln.SwitchItem, {
        checked: $,
        disabled: R,
        onChange: () => x(A.id, I),
        tooltip: M === void 0 ? void 0 : () => Qu(og, {
          children: M
        }),
        children: A.name
      }, A.id);
    }, "t5"), e[11] = x, e[12] = _, e[13] = C) : C = e[13], u = b.filter(ysi).map(C);
    let E;
    e[14] !== x || e[15] !== s || e[16] !== _ || e[17] !== a.model.name ? (E = i(A => Qu(coi, {
      modelId: a.model.name,
      parameter: A,
      currentValue: _(A.id),
      onValueChange: $ => x(A.id, $),
      open: s.openParameterFlyoutId === A.id,
      onOpenChange: wBe(s.openParameterFlyoutId === A.id && s.keepParameterFlyoutOpenOnHoverOut === !0, $ => s.onParameterFlyoutOpenChange?.(A.id, $))
    }, A.id), "t6"), e[14] = x, e[15] = s, e[16] = _, e[17] = a.model.name, e[18] = E) : E = e[18], p = b.filter(bsi).map(E), e[0] = s, e[1] = l, e[2] = a.model.name, e[3] = a.model.parameterDefinitions, e[4] = a.parameters, e[5] = u, e[6] = p;
  } else u = e[5], p = e[6];
  let m;
  return e[19] !== u || e[20] !== p ? (m = q$e(iJn, {
    children: [u, p]
  }), e[19] = u, e[20] = p, e[21] = m) : m = e[21], m;
}
i(gsi, "CompactModelParameterRows");
function bsi(r) {
  return r.kind === "enum";
}
i(bsi, "_temp6");
function ysi(r) {
  return r.kind === "boolean";
}
i(ysi, "_temp5"), Li(), Li();
function Vin(r) {
  const e = Lki(13),
    {
      trigger: a,
      children: s,
      keepOpenOnHoverOut: l,
      open: u,
      onOpenChange: p,
      onPointerEnter: m,
      contentKey: b,
      maxHeight: g,
      width: _
    } = r,
    {
      labels: k
    } = Ms();
  let x;
  e[0] !== s || e[1] !== b || e[2] !== k.modelSelection || e[3] !== g || e[4] !== m || e[5] !== _ ? (x = Dki(Bi.SubMenuContent, {
    "aria-label": k.modelSelection,
    "data-testid": "selected-model-list-submenu",
    keepSearchFocus: !0,
    onPointerEnter: m,
    maxHeight: g,
    minWidth: _,
    maxWidth: _,
    children: s
  }, b), e[0] = s, e[1] = b, e[2] = k.modelSelection, e[3] = g, e[4] = m, e[5] = _, e[6] = x) : x = e[6];
  let C;
  return e[7] !== l || e[8] !== p || e[9] !== u || e[10] !== x || e[11] !== a ? (C = Fki(Bi.SubMenu, {
    trigger: "hover",
    keepOpenOnHoverOut: l,
    suppressSiblingPointerGuard: l,
    placement: "right",
    offset: 6,
    virtualFocus: !0,
    open: u,
    onOpenChange: p,
    children: [a, x]
  }), e[7] = l, e[8] = p, e[9] = u, e[10] = x, e[11] = a, e[12] = C) : C = e[12], C;
}
i(Vin, "NestedModelListSubmenu");
var rOi = {
  description: {
    kLKAdn: "ui-1xgckd",
    kwRFfy: "ui-yupq46",
    kGO01o: "ui-1mv37q2",
    kZCmMZ: "ui-1xc7y5k",
    khDVqt: "ui-eaf4i8",
    $$css: !0
  }
};
function wsi(r) {
  const e = jki(39),
    {
      fallback: a,
      menuWidth: s,
      menuMaxHeight: l,
      menuStyle: u,
      keepModelSelectionOpenOnHoverOut: p,
      modelSelectionOpen: m,
      onModelSelectionOpenChange: b,
      onModelParametersPointerEnter: g,
      onModelSelectionPointerEnter: _,
      nestedModelList: k,
      nestedModelListKey: x
    } = r,
    C = yBe(Bi.useContext().isOpen);
  if (C.kind === "fallback") return a;
  let E;
  e[0] !== u ? (E = Ne({
    rootClass: "ui-model-picker__menu",
    stylexStyles: u
  }), e[0] = u, e[1] = E) : E = e[1];
  const A = E,
    $ = C.kind === "auto";
  let I;
  e[2] !== $ || e[3] !== C.model || e[4] !== C.titleMarkdown ? (I = $ ? C.titleMarkdown : bj(C.model), e[2] = $, e[3] = C.model, e[4] = C.titleMarkdown, e[5] = I) : I = e[5];
  const R = I,
    M = $ ? "Auto" : `${C.model.name} parameters`,
    P = $ ? "selected-auto-menu" : "selected-model-parameters-menu";
  let j;
  e[6] !== R || e[7] !== $ || e[8] !== C.titleMarkdown ? (j = $ ? jT(og, {
    children: C.titleMarkdown
  }) : R, e[6] = R, e[7] = $, e[8] = C.titleMarkdown, e[9] = j) : j = e[9];
  let L;
  e[10] !== j ? (L = jT(J0e, {
    children: j
  }), e[10] = j, e[11] = L) : L = e[11];
  let z;
  e[12] !== R || e[13] !== L ? (z = jT(Bi.SubMenuTrigger, {
    label: R,
    children: L
  }), e[12] = R, e[13] = L, e[14] = z) : z = e[14];
  let B;
  e[15] !== p || e[16] !== l || e[17] !== s || e[18] !== m || e[19] !== k || e[20] !== x || e[21] !== b || e[22] !== _ || e[23] !== z ? (B = jT(Bi.Section, {
    title: "Model",
    noDivider: !0,
    children: jT(Vin, {
      keepOpenOnHoverOut: p,
      open: m,
      onOpenChange: b,
      onPointerEnter: _,
      contentKey: x,
      maxHeight: l,
      width: s,
      trigger: z,
      children: k
    })
  }), e[15] = p, e[16] = l, e[17] = s, e[18] = m, e[19] = k, e[20] = x, e[21] = b, e[22] = _, e[23] = z, e[24] = B) : B = e[24];
  let F;
  e[25] !== $ || e[26] !== C.model || e[27] !== C.parameters || e[28] !== C.subtitle ? (F = $ ? C.subtitle === void 0 ? null : jT(Bi.Section, {
    noDivider: !0,
    rootStyle: rOi.description,
    children: jT("div", {
      "data-testid": "selected-auto-description",
      children: C.subtitle
    })
  }) : jT(Min, {
    model: C.model,
    parameters: C.parameters
  }), e[25] = $, e[26] = C.model, e[27] = C.parameters, e[28] = C.subtitle, e[29] = F) : F = e[29];
  let q;
  return e[30] !== A.className || e[31] !== A.style || e[32] !== s || e[33] !== g || e[34] !== M || e[35] !== P || e[36] !== B || e[37] !== F ? (q = jT(Bi.Content, {
    "aria-label": M,
    className: A.className,
    style: A.style,
    "data-testid": P,
    maxHeight: "100vh",
    minWidth: s,
    maxWidth: s,
    onBodyPointerEnter: g,
    footer: B,
    children: F
  }), e[30] = A.className, e[31] = A.style, e[32] = s, e[33] = g, e[34] = M, e[35] = P, e[36] = B, e[37] = F, e[38] = q) : q = e[38], q;
}
i(wsi, "SelectedModelParametersMenuContent"), Aa(), Li(), Aa();
function _si(r) {
  const e = Oki(31),
    {
      modelId: a,
      parameter: s,
      currentValue: l,
      onValueChange: u,
      open: p,
      keepOpenOnHoverOut: m,
      onOpenChange: b,
      onPointerEnter: g
    } = r;
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, e[0] = _) : _ = e[0];
  const k = _;
  let x;
  if (e[1] !== l || e[2] !== s.values) {
    let B;
    e[4] !== l ? (B = i(F => F.value === l, "t3"), e[4] = l, e[5] = B) : B = e[5], x = s.values.find(B), e[1] = l, e[2] = s.values, e[3] = x;
  } else x = e[3];
  const C = x,
    E = C?.displayName ?? C?.value;
  let A;
  e[6] !== E ? (A = E === void 0 ? null : hme("span", {
    className: k.className,
    style: k.style,
    children: E
  }), e[6] = E, e[7] = A) : A = e[7];
  let $;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? ($ = hme(Mn, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), e[8] = $) : $ = e[8];
  let I;
  e[9] !== A ? (I = sJn(zki, {
    children: [A, $]
  }), e[9] = A, e[10] = I) : I = e[10];
  let R;
  e[11] !== s.name || e[12] !== I ? (R = hme(Bi.SubMenuTrigger, {
    label: s.name,
    trailing: I,
    children: s.name
  }), e[11] = s.name, e[12] = I, e[13] = R) : R = e[13];
  const M = `${s.name} options`,
    P = `parameter-submenu-${s.id}`;
  let j;
  e[14] !== l || e[15] !== a || e[16] !== u || e[17] !== s.id || e[18] !== s.values ? (j = hme(cBe, {
    modelId: a,
    parameterId: s.id,
    values: s.values,
    currentValue: l,
    onValueChange: u,
    closeOnSelect: !1
  }), e[14] = l, e[15] = a, e[16] = u, e[17] = s.id, e[18] = s.values, e[19] = j) : j = e[19];
  let L;
  e[20] !== g || e[21] !== M || e[22] !== P || e[23] !== j ? (L = hme(Bi.SubMenuContent, {
    "aria-label": M,
    "data-testid": P,
    onPointerEnter: g,
    children: j
  }), e[20] = g, e[21] = M, e[22] = P, e[23] = j, e[24] = L) : L = e[24];
  let z;
  return e[25] !== m || e[26] !== b || e[27] !== p || e[28] !== L || e[29] !== R ? (z = sJn(Bi.SubMenu, {
    open: p,
    onOpenChange: b,
    trigger: "hover",
    keepOpenOnHoverOut: m,
    placement: "right",
    offset: 6,
    suppressSiblingPointerGuard: m,
    closeOnSelect: !1,
    children: [R, L]
  }), e[25] = m, e[26] = b, e[27] = p, e[28] = L, e[29] = R, e[30] = z) : z = e[30], z;
}
i(_si, "EnumParameterSubMenu");
var Zin = {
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
function vsi(r) {
  const e = oJn(26),
    {
      openParameterFlyoutId: a,
      keepParameterFlyoutOpenOnHoverOut: s,
      onParameterFlyoutOpenChange: l,
      onParameterFlyoutPointerEnter: u,
      view: p
    } = r,
    m = lBe(p.model.name);
  let b, g;
  if (e[0] !== m || e[1] !== s || e[2] !== l || e[3] !== u || e[4] !== a || e[5] !== p.model.name || e[6] !== p.model.parameterDefinitions || e[7] !== p.parameters) {
    const k = Qee(p.model.parameterDefinitions);
    let x;
    e[10] !== p.parameters ? (x = i($ => p.parameters.find(I => I.id === $)?.value, "t3"), e[10] = p.parameters, e[11] = x) : x = e[11];
    const C = x;
    let E;
    e[12] !== m || e[13] !== C ? (E = i($ => L4(sBe, {
      parameter: $,
      currentValue: C($.id),
      onValueChange: I => m({
        parameterId: $.id,
        value: I
      })
    }, $.id), "t4"), e[12] = m, e[13] = C, e[14] = E) : E = e[14], b = k.filter(xsi).map(E);
    let A;
    e[15] !== m || e[16] !== s || e[17] !== l || e[18] !== u || e[19] !== a || e[20] !== C || e[21] !== p.model.name ? (A = i($ => L4(_si, {
      modelId: p.model.name,
      parameter: $,
      currentValue: C($.id),
      onValueChange: I => m({
        parameterId: $.id,
        value: I
      }),
      open: a === $.id,
      keepOpenOnHoverOut: a === $.id && s,
      onOpenChange: I => l($.id, I),
      onPointerEnter: () => u($.id)
    }, $.id), "t5"), e[15] = m, e[16] = s, e[17] = l, e[18] = u, e[19] = a, e[20] = C, e[21] = p.model.name, e[22] = A) : A = e[22], g = k.filter(ksi).map(A), e[0] = m, e[1] = s, e[2] = l, e[3] = u, e[4] = a, e[5] = p.model.name, e[6] = p.model.parameterDefinitions, e[7] = p.parameters, e[8] = b, e[9] = g;
  } else b = e[8], g = e[9];
  let _;
  return e[23] !== b || e[24] !== g ? (_ = lJn(cJn, {
    children: [b, g]
  }), e[23] = b, e[24] = g, e[25] = _) : _ = e[25], _;
}
i(vsi, "SelectedModelParametersSubmenuModelBody");
function ksi(r) {
  return r.kind === "enum";
}
i(ksi, "_temp2");
function xsi(r) {
  return r.kind === "boolean";
}
i(xsi, "_temp");
function Csi(r) {
  const e = oJn(42),
    {
      fallback: a,
      menuWidth: s,
      menuMaxHeight: l,
      menuStyle: u,
      keepModelSelectionOpenOnHoverOut: p,
      modelSelectionOpen: m,
      onModelSelectionOpenChange: b,
      openParameterFlyoutId: g,
      keepParameterFlyoutOpenOnHoverOut: _,
      onParameterFlyoutOpenChange: k,
      onParameterFlyoutPointerEnter: x,
      onModelParametersPointerEnter: C,
      onModelSelectionPointerEnter: E,
      nestedModelList: A,
      nestedModelListKey: $
    } = r,
    I = yBe(Bi.useContext().isOpen);
  if (I.kind === "fallback") return a;
  const R = I.kind === "auto";
  let M;
  e[0] !== u ? (M = Ne({
    rootClass: "ui-model-picker__menu",
    stylexStyles: u
  }), e[0] = u, e[1] = M) : M = e[1];
  const P = M;
  let j;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    className: "ui-4b2ntj ui-uxw1ft ui-euugli ui-b3r6kr ui-lyipyv"
  }, e[2] = j) : j = e[2];
  const L = j;
  let z;
  e[3] !== R || e[4] !== I.model ? (z = R ? void 0 : bj(I.model), e[3] = R, e[4] = I.model, e[5] = z) : z = e[5];
  const B = z,
    F = R ? "Auto" : `${I.model.name} parameters`,
    q = R ? "selected-auto-menu" : "selected-model-parameters-submenu-menu";
  let H;
  e[6] !== R || e[7] !== B || e[8] !== I.titleMarkdown ? (H = R ? L4(og, {
    stylexStyles: Zin.caption,
    children: I.titleMarkdown
  }) : L4("span", {
    className: L.className,
    style: L.style,
    title: B,
    "data-testid": "selected-model-parameters-model-caption",
    children: B
  }), e[6] = R, e[7] = B, e[8] = I.titleMarkdown, e[9] = H) : H = e[9];
  let Z;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (Z = L4(Mn, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), e[10] = Z) : Z = e[10];
  let V;
  e[11] !== H ? (V = lJn(cJn, {
    children: [H, Z]
  }), e[11] = H, e[12] = V) : V = e[12];
  let K;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (K = L4(J0e, {
    children: "Model"
  }), e[13] = K) : K = e[13];
  let X;
  e[14] !== V ? (X = L4(Bi.SubMenuTrigger, {
    label: "Model",
    contentStyle: Zin.modelLabel,
    trailingStyle: Zin.modelValue,
    trailing: V,
    children: K
  }), e[14] = V, e[15] = X) : X = e[15];
  let J;
  e[16] !== p || e[17] !== l || e[18] !== s || e[19] !== m || e[20] !== A || e[21] !== $ || e[22] !== b || e[23] !== E || e[24] !== X ? (J = L4(Bi.Section, {
    noDivider: !0,
    children: L4(Vin, {
      keepOpenOnHoverOut: p,
      open: m,
      onOpenChange: b,
      onPointerEnter: E,
      contentKey: $,
      maxHeight: l,
      width: s,
      trigger: X,
      children: A
    })
  }), e[16] = p, e[17] = l, e[18] = s, e[19] = m, e[20] = A, e[21] = $, e[22] = b, e[23] = E, e[24] = X, e[25] = J) : J = e[25];
  let te;
  e[26] !== R || e[27] !== _ || e[28] !== k || e[29] !== x || e[30] !== g || e[31] !== I ? (te = R ? I.subtitle === void 0 ? null : L4("div", {
    "data-testid": "selected-auto-description",
    className: "ui-1xgckd ui-yupq46 ui-1mv37q2 ui-1xc7y5k ui-eaf4i8",
    children: I.subtitle
  }) : L4(vsi, {
    view: I,
    openParameterFlyoutId: g,
    keepParameterFlyoutOpenOnHoverOut: _,
    onParameterFlyoutOpenChange: k,
    onParameterFlyoutPointerEnter: x
  }), e[26] = R, e[27] = _, e[28] = k, e[29] = x, e[30] = g, e[31] = I, e[32] = te) : te = e[32];
  let ne;
  return e[33] !== P.className || e[34] !== P.style || e[35] !== s || e[36] !== C || e[37] !== J || e[38] !== te || e[39] !== F || e[40] !== q ? (ne = L4(Bi.Content, {
    "aria-label": F,
    className: P.className,
    style: P.style,
    "data-testid": q,
    maxHeight: "100vh",
    minWidth: s,
    maxWidth: s,
    onBodyPointerEnter: C,
    footer: J,
    children: te
  }), e[33] = P.className, e[34] = P.style, e[35] = s, e[36] = C, e[37] = J, e[38] = te, e[39] = F, e[40] = q, e[41] = ne) : ne = e[41], ne;
}
i(Csi, "SelectedModelParametersSubmenuContent");
var iOi = {
  root: {
    kcJrgF: "ui-lfarnw",
    kVlHPT: "ui-auhbfc",
    $$css: !0
  }
};
function Kin() {
  return iOi.root;
}
i(Kin, "modelPickerMenuStyleForProps");
function Xin(r) {
  const e = PT(6);
  let a, s;
  if (e[0] !== r) {
    a = [], s = [];
    for (const p of Nki.toArray(r)) aJn(p) && p.type === Qin ? a.push({
      id: p.props.id,
      searchText: p.props.searchText,
      element: p
    }) : aJn(p) && p.type === ean && s.push(p);
    e[0] = r, e[1] = a, e[2] = s;
  } else a = e[1], s = e[2];
  const l = s.length === 0 ? void 0 : s;
  let u;
  return e[3] !== a || e[4] !== l ? (u = {
    controls: a,
    footer: l
  }, e[3] = a, e[4] = l, e[5] = u) : u = e[5], u;
}
i(Xin, "useCompositionParts");
function Yin(r) {
  const e = PT(8),
    {
      children: a,
      menuWidth: s,
      menuMaxHeight: l
    } = r,
    u = HAt(Kq),
    {
      labels: p
    } = Ms();
  if (u !== null) return a;
  const m = s ?? Xrn;
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = Ne({
    rootClass: "ui-model-picker__menu",
    stylexStyles: Kin()
  }), e[0] = b) : b = e[0];
  const g = b,
    _ = l ?? Yrn;
  let k;
  return e[1] !== a || e[2] !== p.modelSelection || e[3] !== g.className || e[4] !== g.style || e[5] !== m || e[6] !== _ ? (k = Yk(Bi.Content, {
    "aria-label": p.modelSelection,
    className: g.className,
    style: g.style,
    "data-testid": "model-picker-menu",
    maxHeight: _,
    minWidth: m,
    maxWidth: m,
    children: a
  }), e[1] = a, e[2] = p.modelSelection, e[3] = g.className, e[4] = g.style, e[5] = m, e[6] = _, e[7] = k) : k = e[7], k;
}
i(Yin, "ModelPickerContentSurface");
function Jin(r) {
  const e = PT(38),
    {
      children: a,
      effortFirstSubmenu: s,
      rowMode: l
    } = r,
    u = s === void 0 ? !1 : s,
    {
      state: p,
      models: m,
      displayConfiguration: b,
      contentConfiguration: g
    } = Ms(),
    {
      searchValue: _
    } = Z$(),
    {
      controls: k,
      footer: x
    } = Xin(a),
    {
      hideAutoToggle: C,
      hideMaxToggle: E,
      hideSearchBar: A,
      hideMultiModelToggle: $,
      onAddModels: I,
      rowMode: R,
      menuWidth: M,
      menuMaxHeight: P
    } = g,
    j = l ?? R;
  let L;
  e[0] !== b || e[1] !== A ? (L = A === !0 || Lai(b), e[0] = b, e[1] = A, e[2] = L) : L = e[2];
  const z = L,
    B = _.trim().length > 0;
  let F;
  if (B) {
    let H;
    e[3] !== k || e[4] !== z || e[5] !== j || e[6] !== u || e[7] !== C || e[8] !== E || e[9] !== $ || e[10] !== I ? (H = Yk(Doi, {
      composedControls: k,
      hideAutoToggle: C,
      effortFirstSubmenu: u,
      hideMaxToggle: E,
      hideSearchBar: z,
      hideMultiModelToggle: $,
      onAddModels: I,
      rowMode: j
    }), e[3] = k, e[4] = z, e[5] = j, e[6] = u, e[7] = C, e[8] = E, e[9] = $, e[10] = I, e[11] = H) : H = e[11], F = H;
  } else {
    let H;
    e[12] !== b || e[13] !== u || e[14] !== C || e[15] !== m || e[16] !== p.viewWhileOpened ? (H = Uin({
      viewWhileOpened: p.viewWhileOpened,
      models: m,
      displayConfiguration: b,
      effortFirstSubmenu: u,
      hideAutoToggle: C
    }), e[12] = b, e[13] = u, e[14] = C, e[15] = m, e[16] = p.viewWhileOpened, e[17] = H) : H = e[17];
    const Z = H;
    e: switch (Z) {
      case "routed-model":
        {
          let V;
          e[18] !== k || e[19] !== z || e[20] !== j || e[21] !== x || e[22] !== C ? (V = Yk(Ooi, {
            composedControls: k,
            footer: x,
            hideAutoToggle: C,
            hideSearchBar: z,
            rowMode: j
          }), e[18] = k, e[19] = z, e[20] = j, e[21] = x, e[22] = C, e[23] = V) : V = e[23], F = V;
          break e;
        }
      case "named-model":
        {
          let V;
          e[24] !== k || e[25] !== z || e[26] !== j || e[27] !== u || e[28] !== x || e[29] !== C || e[30] !== E || e[31] !== $ || e[32] !== I ? (V = Yk(Foi, {
            composedControls: k,
            effortFirstSubmenu: u,
            footer: x,
            hideAutoToggle: C,
            hideMaxToggle: E,
            hideSearchBar: z,
            hideMultiModelToggle: $,
            onAddModels: I,
            rowMode: j
          }), e[24] = k, e[25] = z, e[26] = j, e[27] = u, e[28] = x, e[29] = C, e[30] = E, e[31] = $, e[32] = I, e[33] = V) : V = e[33], F = V;
          break e;
        }
      default:
        F = Z;
    }
  }
  let q;
  return e[34] !== F || e[35] !== P || e[36] !== M ? (q = Yk(Yin, {
    menuWidth: M,
    menuMaxHeight: P,
    children: F
  }), e[34] = F, e[35] = P, e[36] = M, e[37] = q) : q = e[37], q;
}
i(Jin, "ModelPickerContentInternal");
function _Be(r) {
  const e = PT(2),
    {
      children: a
    } = r;
  let s;
  return e[0] !== a ? (s = Yk(Jin, {
    children: a
  }), e[0] = a, e[1] = s) : s = e[1], s;
}
i(_Be, "ModelPickerContent");
function Qin({
  children: r
}) {
  return r;
}
i(Qin, "ModelPickerControl");
function ean({
  children: r
}) {
  return r;
}
i(ean, "ModelPickerFooter");
function Ssi(r) {
  const e = PT(27),
    {
      children: a
    } = r,
    {
      contentConfiguration: s,
      labels: l
    } = Ms(),
    {
      searchValue: u
    } = Z$(),
    {
      controls: p,
      footer: m
    } = Xin(a);
  let b, g, _, k, x, C, E;
  e[0] !== s.hideSearchBar || e[1] !== s.menuMaxHeight || e[2] !== s.menuWidth || e[3] !== p || e[4] !== l || e[5] !== u ? (g = O0(u), E = p.filter(R => O0(R.searchText).includes(g)), b = Yin, _ = s.menuWidth, k = s.menuMaxHeight, e[13] !== s.hideSearchBar || e[14] !== l ? (x = !s.hideSearchBar && Yk(Bi.SearchInput, {
    placeholder: l.searchPlaceholder
  }), e[13] = s.hideSearchBar, e[14] = l, e[15] = x) : x = e[15], C = E.map(Esi), e[0] = s.hideSearchBar, e[1] = s.menuMaxHeight, e[2] = s.menuWidth, e[3] = p, e[4] = l, e[5] = u, e[6] = b, e[7] = g, e[8] = _, e[9] = k, e[10] = x, e[11] = C, e[12] = E) : (b = e[6], g = e[7], _ = e[8], k = e[9], x = e[10], C = e[11], E = e[12]);
  let A;
  e[16] !== l || e[17] !== E.length ? (A = E.length === 0 && Yk(Bi.EmptyState, {
    children: l.noModelsFound
  }), e[16] = l, e[17] = E.length, e[18] = A) : A = e[18];
  const $ = g.length === 0 ? m : null;
  let I;
  return e[19] !== b || e[20] !== _ || e[21] !== k || e[22] !== x || e[23] !== C || e[24] !== A || e[25] !== $ ? (I = uJn(b, {
    menuWidth: _,
    menuMaxHeight: k,
    children: [x, C, A, $]
  }), e[19] = b, e[20] = _, e[21] = k, e[22] = x, e[23] = C, e[24] = A, e[25] = $, e[26] = I) : I = e[26], I;
}
i(Ssi, "ModelPickerControlsContent");
function Esi(r) {
  return r.element;
}
i(Esi, "_temp");
function tan(r) {
  const e = PT(35),
    a = HAt(Kq),
    {
      contentConfiguration: s
    } = Ms();
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    kind: "closed"
  }, e[0] = l) : l = e[0];
  const [u, p] = Pki(l),
    m = s.onModelSelectionOpenChange !== void 0,
    b = s.onParameterFlyoutOpenChange !== void 0,
    g = m ? s.modelSelectionOpen ?? !1 : u.kind === "model",
    _ = m ? s.keepModelSelectionOpenOnHoverOut ?? !1 : u.kind === "model" && u.sticky,
    k = b ? s.openParameterFlyoutId : u.kind === "parameter" ? u.parameterId : void 0,
    x = b ? s.keepParameterFlyoutOpenOnHoverOut ?? !1 : u.kind === "parameter" && u.sticky;
  let C;
  e[1] !== s ? (C = i(te => {
    if (s.onModelSelectionOpenChange !== void 0) {
      s.onModelSelectionOpenChange(te);
      return;
    }
    p(ne => te ? ne.kind === "model" ? ne : {
      kind: "model",
      sticky: !1
    } : ne.kind === "model" ? {
      kind: "closed"
    } : ne);
  }, "t1"), e[1] = s, e[2] = C) : C = e[2];
  const E = C;
  let A;
  e[3] !== s ? (A = i(() => {
    if (s.onModelSelectionPointerEnter !== void 0) {
      s.onModelSelectionPointerEnter();
      return;
    }
    p(Tsi);
  }, "t2"), e[3] = s, e[4] = A) : A = e[4];
  const $ = A;
  let I;
  e[5] !== s ? (I = i(() => {
    if (s.onModelParametersPointerEnter !== void 0) {
      s.onModelParametersPointerEnter();
      return;
    }
    p(Asi);
  }, "t3"), e[5] = s, e[6] = I) : I = e[6];
  const R = I;
  let M;
  e[7] !== s ? (M = i((te, ne) => {
    if (s.onParameterFlyoutOpenChange !== void 0) {
      s.onParameterFlyoutOpenChange(te, ne);
      return;
    }
    p(ie => ne ? ie.kind === "parameter" && ie.parameterId === te ? ie : {
      kind: "parameter",
      parameterId: te,
      sticky: !1
    } : ie.kind === "parameter" && ie.parameterId === te ? {
      kind: "closed"
    } : ie);
  }, "t4"), e[7] = s, e[8] = M) : M = e[8];
  const P = M;
  let j;
  e[9] !== s ? (j = i(te => {
    if (s.onParameterFlyoutPointerEnter !== void 0) {
      s.onParameterFlyoutPointerEnter(te);
      return;
    }
    p(ne => ne.kind === "parameter" && ne.parameterId === te && !ne.sticky ? {
      ...ne,
      sticky: !0
    } : ne);
  }, "t5"), e[9] = s, e[10] = j) : j = e[10];
  const L = j;
  let z;
  e[11] !== r ? (z = Yk(_Be, {
    children: r
  }), e[11] = r, e[12] = z) : z = e[12];
  const B = z,
    F = a !== null,
    q = s.menuWidth ?? Xrn,
    H = s.menuMaxHeight ?? Yrn;
  let Z;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (Z = Kin(), e[13] = Z) : Z = e[13];
  let V;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (V = Yk(Nsi, {}), e[14] = V) : V = e[14];
  let K;
  e[15] !== r ? (K = uJn(Bki, {
    children: [V, Yk(Jin, {
      effortFirstSubmenu: !0,
      rowMode: "no-options",
      children: r
    })]
  }), e[15] = r, e[16] = K) : K = e[16];
  let X;
  e[17] !== R || e[18] !== E || e[19] !== $ || e[20] !== P || e[21] !== L || e[22] !== _ || e[23] !== x || e[24] !== g || e[25] !== k || e[26] !== B || e[27] !== K || e[28] !== q || e[29] !== H ? (X = {
    fallback: B,
    menuWidth: q,
    menuMaxHeight: H,
    menuStyle: Z,
    keepModelSelectionOpenOnHoverOut: _,
    modelSelectionOpen: g,
    onModelSelectionOpenChange: E,
    openParameterFlyoutId: k,
    keepParameterFlyoutOpenOnHoverOut: x,
    onParameterFlyoutOpenChange: P,
    onParameterFlyoutPointerEnter: L,
    onModelParametersPointerEnter: R,
    onModelSelectionPointerEnter: $,
    nestedModelList: K
  }, e[17] = R, e[18] = E, e[19] = $, e[20] = P, e[21] = L, e[22] = _, e[23] = x, e[24] = g, e[25] = k, e[26] = B, e[27] = K, e[28] = q, e[29] = H, e[30] = X) : X = e[30];
  let J;
  return e[31] !== B || e[32] !== X || e[33] !== F ? (J = {
    insideSubmenu: F,
    passthroughContent: B,
    contentProps: X
  }, e[31] = B, e[32] = X, e[33] = F, e[34] = J) : J = e[34], J;
}
i(tan, "useSelectedModelParametersContentFrame");
function Asi(r) {
  return r.kind === "model" && !r.sticky ? {
    kind: "closed"
  } : r;
}
i(Asi, "_temp3");
function Tsi(r) {
  return r.kind === "model" && !r.sticky ? {
    kind: "model",
    sticky: !0
  } : r;
}
i(Tsi, "_temp2");
function $si(r) {
  const e = PT(4),
    {
      children: a
    } = r,
    s = tan(a);
  let l;
  return e[0] !== s.contentProps || e[1] !== s.insideSubmenu || e[2] !== s.passthroughContent ? (l = s.insideSubmenu ? s.passthroughContent : Yk(wsi, {
    ...s.contentProps
  }), e[0] = s.contentProps, e[1] = s.insideSubmenu, e[2] = s.passthroughContent, e[3] = l) : l = e[3], l;
}
i($si, "ModelPickerSelectedModelParametersContent");
function Isi(r) {
  const e = PT(4),
    {
      children: a
    } = r,
    s = tan(a);
  let l;
  return e[0] !== s.contentProps || e[1] !== s.insideSubmenu || e[2] !== s.passthroughContent ? (l = s.insideSubmenu ? s.passthroughContent : Yk(Csi, {
    ...s.contentProps
  }), e[0] = s.contentProps, e[1] = s.insideSubmenu, e[2] = s.passthroughContent, e[3] = l) : l = e[3], l;
}
i(Isi, "ModelPickerSelectedModelParametersSubmenuContent");
function Nsi() {
  const r = PT(4),
    e = HAt(Kq),
    a = e?.isMounted ?? !1,
    s = e?.searchInputRef,
    l = Mki(!1);
  let u, p;
  return r[0] !== a || r[1] !== s ? (u = i(() => {
    if (!s) return;
    const m = l.current;
    if (l.current = a, !m && a) {
      const b = i(() => {
        const g = s.current;
        g && document.activeElement !== g && g.focus({
          preventScroll: !0
        });
      }, "focusSearch");
      requestAnimationFrame(() => {
        requestAnimationFrame(b);
      });
    }
  }, "t0"), p = [a, s], r[0] = a, r[1] = s, r[2] = u, r[3] = p) : (u = r[2], p = r[3]), Rki(u, p), null;
}
i(Nsi, "SubMenuFocusSearchOnOpen");
function Rsi(r) {
  const e = r.parameterType?.enumParameter?.values;
  if (e !== void 0) return e.filter(s => !nU(s)).length;
  const a = r.parameterType?.booleanParameter?.values;
  return a !== void 0 ? a.filter(s => !nU(s)).length : 0;
}
i(Rsi, "countSelectableParameterValues");
function Msi(r) {
  return r.parameterDefinitions.some(e => Rsi(e) > 1);
}
i(Msi, "modelHasParameterSelectionChoices");
function Psi(r) {
  return r.length > 1 ? !0 : r.length === 0 ? !1 : Msi(r[0]);
}
i(Psi, "hasModelPickerSelectionChoices");
function jsi(r, e) {
  const a = X0e(r);
  if (a !== void 0 && !Psi(e)) return a;
}
i(jsi, "getModelPickerOpenBlockedTooltip");
var aOi = i(() => {}, "noop");
function Lsi(r, e) {
  if (!r) return {
    shouldDisableMultiModel: !1,
    shouldEnableAuto: !1
  };
  const a = e.reduce((s, l) => s + (l.count ?? 1), 0);
  return {
    shouldDisableMultiModel: a <= 1,
    shouldEnableAuto: a === 0
  };
}
i(Lsi, "computeMultiModelCleanup");
function Dsi({
  children: r,
  models: e = [],
  initialSelections: a = [],
  initialAutoMode: s,
  initialMaxMode: l = !1,
  initialMultiModelMode: u,
  preventCloseRef: p,
  compactRoot: m,
  ...b
}) {
  const g = rki(() => a.length > 0 || !s ? a : [{
      modelId: "default",
      count: 1,
      parameters: []
    }], [a, s]),
    _ = g.length > 1 || g.some(A => (A.count ?? 1) > 1),
    k = hC(u ?? _),
    x = hC(!1),
    C = p ?? x,
    E = {
      selections: g,
      maxMode: l,
      multiModelMode: u ?? k.current
    };
  return mw($ai, {
    ...b,
    models: e,
    initialState: E,
    preventCloseRef: C,
    children: m ?? r
  });
}
i(Dsi, "ModelPickerShell");
function nan(r) {
  const e = sB(17),
    {
      isOpen: a,
      isMounted: s,
      onClose: l,
      notifyCloseOnTeardown: u
    } = r,
    {
      state: p,
      setAutoMode: m,
      beginPickerSession: b,
      setMultiModelMode: g
    } = Ms(),
    _ = hC(a),
    k = hC(s),
    x = hC(!1),
    C = hC(!1),
    E = hC(!1);
  let A, $;
  e[0] !== a || e[1] !== u || e[2] !== l || e[3] !== p.multiModelMode || e[4] !== p.selections ? (A = i(() => {
    const L = _.current;
    if (_.current = a, !L && a && (x.current = !1, C.current = !1, E.current = !1), L && !a) {
      const z = Lsi(p.multiModelMode, p.selections);
      x.current = z.shouldDisableMultiModel, C.current = z.shouldEnableAuto, u ? E.current = !0 : l?.();
    }
  }, "t1"), $ = [a, u, l, p.multiModelMode, p.selections], e[0] = a, e[1] = u, e[2] = l, e[3] = p.multiModelMode, e[4] = p.selections, e[5] = A, e[6] = $) : (A = e[5], $ = e[6]), j$e(A, $);
  const I = hC(!1);
  let R, M;
  e[7] !== b || e[8] !== a ? (R = i(() => {
    const L = I.current;
    I.current = a, !L && a && b();
  }, "t3"), M = [a, b], e[7] = b, e[8] = a, e[9] = R, e[10] = M) : (R = e[9], M = e[10]), nki(R, M);
  let P, j;
  return e[11] !== s || e[12] !== l || e[13] !== m || e[14] !== g ? (P = i(() => {
    const L = k.current;
    k.current = s, L && !s && (x.current && (x.current = !1, g(!1)), C.current && (C.current = !1, m(!0)), E.current && (E.current = !1, l?.()));
  }, "t5"), j = [s, l, m, g], e[11] = s, e[12] = l, e[13] = m, e[14] = g, e[15] = P, e[16] = j) : (P = e[15], j = e[16]), j$e(P, j), null;
}
i(nan, "PickerCloseHandler");
function Fsi(r) {
  const e = sB(3),
    {
      isMounted: a
    } = Z$();
  let s;
  return e[0] !== a || e[1] !== r ? (s = mw(nan, {
    ...r,
    isMounted: a
  }), e[0] = a, e[1] = r, e[2] = s) : s = e[2], s;
}
i(Fsi, "CloseHandler");