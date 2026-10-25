function fIp(t, e) {
  const {
      state: n,
      models: i,
      showAllModels: r,
      defaultVisibleModelIds: s,
      promotedSectionLayout: o,
      promotedLayoutPlan: a,
      additionalVisibleModelIds: l
    } = zS(),
    c = LWt(() => new Set(n.selections.map(S => S.modelId)), [n.selections]),
    {
      visibleModels: u,
      hasHiddenModels: d
    } = LWt(() => {
      if (t) {
        const T = i.filter(I => (!e || I.name !== "default") && (I.visibleInRoutedModelView === !0 || sCn(I) !== void 0)).filter(I => PTp(I, t));
        return T.sort((I, A) => MTp(I, t) - MTp(A, t)), {
          visibleModels: T,
          hasHiddenModels: !1
        };
      }
      const S = i.filter(w => sCn(w) !== void 0);
      if (s !== void 0) {
        if (r) return {
          visibleModels: S.filter(P => P.defaultOn !== !1 || c.has(P.name)),
          hasHiddenModels: !1
        };
        const w = new Set(s),
          T = S.filter(A => w.has(A.name) || c.has(A.name)),
          I = S.some(A => A.defaultOn !== !1 && !w.has(A.name) && !c.has(A.name));
        return {
          visibleModels: T,
          hasHiddenModels: I
        };
      }
      return {
        visibleModels: S.filter(w => w.defaultOn !== !1),
        hasHiddenModels: !1
      };
    }, [i, e, t, s, r, c]),
    h = LWt(() => {
      if (u.length === 0) return [];
      const S = u.filter(T => sCn(T) !== void 0);
      return S.length === 0 || S.length !== u.length ? [u] : [...new Set(S.map(T => T.namedModelSectionIndex))].sort((T, I) => T - I).map(T => S.filter(I => I.namedModelSectionIndex === T)).filter(T => T.length > 0);
    }, [u]),
    p = LWt(() => {
      if (t) return [];
      const S = new Set(u.map(I => I.name)),
        k = new Map(i.map(I => [I.name, I])),
        w = [...l, ...n.selections.map(I => I.modelId)],
        T = new Set();
      return w.flatMap(I => {
        if (T.has(I)) return [];
        if (T.add(I), S.has(I)) return [];
        const A = k.get(I);
        return e && I === "default" ? [] : A ? [A] : [];
      });
    }, [l, e, i, t, n.selections, u]),
    f = u.length > 0 || d || p.length > 0,
    g = LWt(() => {
      if (o === void 0 || t) return;
      const S = new Set(o.promotedModelIds),
        k = o.priorityOtherModelIds === void 0 ? void 0 : new Set(o.priorityOtherModelIds),
        w = new Set(l),
        T = [],
        I = [],
        A = U => {
          S.has(U.name) ? T.push(U) : I.push(U);
        };
      for (const U of u) A(U);
      for (const U of p) sCn(U) === void 0 && !w.has(U.name) || A(U);
      if (T.length === 0) return;
      const P = L6S(T),
        M = [],
        N = [];
      for (const U of I) {
        const j = sCn(U);
        j !== void 0 && j < P ? M.push(U) : N.push(U);
      }
      const O = k === void 0 ? N : [...N.filter(U => k.has(U.name)), ...N.filter(U => !k.has(U.name))];
      return o.mergeLeadingIntoPromotedSection === !0 ? {
        leading: [],
        promoted: [...M, ...T],
        others: O
      } : {
        leading: M,
        promoted: T,
        others: O
      };
    }, [o, t, u, p, l]),
    _ = LWt(() => new Set(a?.pinnedAboveDrawer ?? []), [a]),
    b = g?.others.filter(S => _.has(S.name)) ?? [],
    y = g?.others.filter(S => !_.has(S.name)) ?? [];
  return {
    hasHiddenModels: d,
    visibleModelSections: h,
    additionalVisibleModels: p,
    showModelsSection: f,
    promotedGrouping: g,
    pinnedOtherModels: b,
    drawerModels: y
  };
}
function y3a(t) {
  const e = NWt(19),
    {
      showAllModels: n,
      setShowAllModels: i,
      defaultVisibleModelIds: r,
      promotedSectionLayout: s,
      promotedLayoutPlan: o,
      otherModelsExpandedOverride: a,
      setOtherModelsExpandedOverride: l,
      onInteraction: c,
      displayConfiguration: u
    } = zS(),
    d = a ?? o?.startExpanded ?? !1,
    h = s?.selectedOtherModelsBehavior === "flat";
  let p;
  e[0] !== c || e[1] !== i ? (p = () => {
    i(!0), c?.({
      kind: "showAllModelsRequested"
    });
  }, e[0] = c, e[1] = i, e[2] = p) : p = e[2];
  const f = p;
  let g;
  e[3] !== r || e[4] !== u || e[5] !== t || e[6] !== c || e[7] !== n ? (g = t !== void 0 && !mDa(u) && !(r !== void 0 && !n) ? () => {
    t(), c?.({
      kind: "addModelsRequested"
    });
  } : void 0, e[3] = r, e[4] = u, e[5] = t, e[6] = c, e[7] = n, e[8] = g) : g = e[8];
  const _ = g;
  let b;
  e[9] !== c || e[10] !== d || e[11] !== l ? (b = () => {
    const k = !d;
    l(k), c?.({
      kind: "otherModelsExpandedChanged",
      expanded: k
    });
  }, e[9] = c, e[10] = d, e[11] = l, e[12] = b) : b = e[12];
  const y = b;
  let S;
  return e[13] !== _ || e[14] !== f || e[15] !== h || e[16] !== d || e[17] !== y ? (S = {
    otherModelsExpanded: d,
    toggleOtherModelsExpanded: y,
    isFlatOtherModels: h,
    handleShowAllModels: f,
    handleAddModels: _
  }, e[13] = _, e[14] = f, e[15] = h, e[16] = d, e[17] = y, e[18] = S) : S = e[18], S;
}
function gIp(t) {
  const e = NWt(59),
    {
      rowMode: n,
      onAddModels: i,
      hideSyntheticAutoRow: r
    } = t,
    s = r === void 0 ? !1 : r,
    {
      promotedSectionLayout: o,
      onInteraction: a,
      showNewModelsDot: l,
      markNewModelBadgesSeen: c
    } = zS(),
    {
      searchValue: u,
      setActiveIndex: d,
      listRef: h
    } = nFe();
  let p, f;
  e[0] !== c || e[1] !== l ? (p = () => {
    l && c();
  }, f = [l, c], e[0] = c, e[1] = l, e[2] = p, e[3] = f) : (p = e[2], f = e[3]), v3a(p, f);
  let g;
  e[4] !== u ? (g = u.toLowerCase().trim(), e[4] = u, e[5] = g) : g = e[5];
  const _ = g,
    b = mIp(_, n),
    {
      visibleModelSections: y,
      additionalVisibleModels: S,
      hasHiddenModels: k,
      showModelsSection: w,
      promotedGrouping: T,
      pinnedOtherModels: I,
      drawerModels: A
    } = fIp(_, s),
    P = rCn("");
  let M, N;
  e[6] !== h || e[7] !== a || e[8] !== u || e[9] !== d ? (M = () => {
    const Y = P.current,
      Q = u.trim();
    if (Y === Q || (P.current = Q, !Q)) return;
    Y || a?.({
      kind: "searchStarted"
    });
    const X = requestAnimationFrame(() => {
      const ee = h.current.findIndex(F6S);
      ee >= 0 && d(ee);
    });
    return () => cancelAnimationFrame(X);
  }, N = [u, d, h, a], e[6] = h, e[7] = a, e[8] = u, e[9] = d, e[10] = M, e[11] = N) : (M = e[10], N = e[11]), v3a(M, N);
  const {
    otherModelsExpanded: O,
    toggleOtherModelsExpanded: U,
    isFlatOtherModels: j,
    handleShowAllModels: $,
    handleAddModels: H
  } = y3a(i);
  if (w && T !== void 0) {
    let Y;
    e[12] !== T.leading || e[13] !== b ? (Y = T.leading.length > 0 && _F(OWt, {
      models: T.leading,
      renderModel: b
    }, "leading-models"), e[12] = T.leading, e[13] = b, e[14] = Y) : Y = e[14];
    const Q = o?.promotedSectionTitle;
    let X;
    e[15] !== o ? (X = o?.promotedSectionUsageLabel === void 0 ? void 0 : _F("span", {
      className: "ui-4b2ntj ui-2lah0s",
      children: o.promotedSectionUsageLabel
    }), e[15] = o, e[16] = X) : X = e[16];
    let ee;
    e[17] !== T.promoted || e[18] !== b || e[19] !== Q || e[20] !== X ? (ee = _F(OWt, {
      models: T.promoted,
      title: Q,
      titleTrailing: X,
      renderModel: b
    }, "promoted-models"), e[17] = T.promoted, e[18] = b, e[19] = Q, e[20] = X, e[21] = ee) : ee = e[21];
    let te;
    e[22] !== I || e[23] !== o?.groupPinnedModelsWithDrawer || e[24] !== b ? (te = I.length > 0 && o?.groupPinnedModelsWithDrawer !== !0 && _F(OWt, {
      models: I,
      renderModel: b
    }, "pinned-other-models"), e[22] = I, e[23] = o?.groupPinnedModelsWithDrawer, e[24] = b, e[25] = te) : te = e[25];
    let ie;
    e[26] !== A || e[27] !== H || e[28] !== $ || e[29] !== k || e[30] !== j || e[31] !== i || e[32] !== O || e[33] !== I || e[34] !== T.others || e[35] !== o || e[36] !== b || e[37] !== U ? (ie = j && T.others.length > 0 ? iCn(g3a, {
      children: [_F(OWt, {
        models: T.others,
        title: o?.otherModelsSectionTitle ?? "",
        titleTrailing: o?.otherModelsSectionUsageLabel === void 0 ? void 0 : _F("span", {
          className: "ui-4b2ntj ui-2lah0s",
          children: o.otherModelsSectionUsageLabel
        }),
        renderModel: b,
        onShowAllModels: k ? $ : void 0
      }, "other-models-flat"), H !== void 0 && _F($Wr, {
        onAddModels: H
      })]
    }) : T.others.length > 0 ? _F(O6S, {
      title: o?.otherModelsSectionTitle ?? "",
      usageLabel: o?.otherModelsSectionUsageLabel,
      expanded: O,
      onToggleExpanded: U,
      models: A,
      pinnedModels: o?.groupPinnedModelsWithDrawer === !0 ? I : void 0,
      renderModel: b,
      onShowAllModels: k ? $ : void 0,
      onAddModels: H
    }) : i !== void 0 && _F($Wr, {
      onAddModels: i
    }), e[26] = A, e[27] = H, e[28] = $, e[29] = k, e[30] = j, e[31] = i, e[32] = O, e[33] = I, e[34] = T.others, e[35] = o, e[36] = b, e[37] = U, e[38] = ie) : ie = e[38];
    let re;
    return e[39] !== ee || e[40] !== te || e[41] !== ie || e[42] !== Y ? (re = iCn(g3a, {
      children: [Y, ee, te, ie]
    }), e[39] = ee, e[40] = te, e[41] = ie, e[42] = Y, e[43] = re) : re = e[43], re;
  }
  let W;
  e[44] !== $ || e[45] !== k || e[46] !== b || e[47] !== w || e[48] !== y ? (W = w && y.map((Y, Q) => _F(OWt, {
    models: Y,
    onShowAllModels: Q === y.length - 1 && k ? $ : void 0,
    renderModel: b
  }, Y[0]?.name ?? `section-${Q}`)), e[44] = $, e[45] = k, e[46] = b, e[47] = w, e[48] = y, e[49] = W) : W = e[49];
  let z;
  e[50] !== S || e[51] !== b ? (z = S.length > 0 && _F(OWt, {
    models: S,
    renderModel: b
  }, "additional-visible-models"), e[50] = S, e[51] = b, e[52] = z) : z = e[52];
  let K;
  e[53] !== i ? (K = i !== void 0 && _F($Wr, {
    onAddModels: i
  }), e[53] = i, e[54] = K) : K = e[54];
  let G;
  return e[55] !== W || e[56] !== z || e[57] !== K ? (G = iCn(g3a, {
    children: [W, z, K]
  }), e[55] = W, e[56] = z, e[57] = K, e[58] = G) : G = e[58], G;
}
function F6S(t) {
  return t !== null;
}
function B6S(t) {
  const e = NWt(6),
    {
      title: n,
      rowMode: i
    } = t,
    {
      models: r
    } = zS(),
    s = mIp("", i);
  let o;
  e[0] !== r ? (o = r.filter(U6S), e[0] = r, e[1] = o) : o = e[1];
  const a = o;
  if (a.length === 0) return null;
  let l;
  return e[2] !== s || e[3] !== n || e[4] !== a ? (l = _F(OWt, {
    models: a,
    renderModel: s,
    title: n,
    noDivider: !0
  }), e[2] = s, e[3] = n, e[4] = a, e[5] = l) : l = e[5], l;
}
function U6S(t) {
  return t.visibleInRoutedModelView === !0 && t.defaultOn !== !1;
}
var S3a,
  vIp,
  _Ip,
  WWr = L({
    "ModelList.js"() {
      "use strict";

      E(), Za(), $8(), y6S(), Xz(), eFe(), $wn(), z5e(), uIp(), dIp(), P6S(), ZZ(), xd(), uwt(), S3a = {
        usageLabel: {
          kMwMTN: "ui-4b2ntj",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        drawerLabel: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        }
      }, vIp = [], _Ip = M6S(function (e) {
        const n = NWt(44),
          {
            model: i,
            selection: r,
            rowMode: s,
            isAtSelectionLimit: o,
            canOpenHoverOptions: a,
            itemRef: l,
            getAnchorRef: c,
            searchQuery: u,
            optionsOpen: d,
            setOpenOptionsModelName: h
          } = e,
          {
            state: p,
            savedModelParameters: f,
            namedModelSelectionDisabledTooltipMarkdown: g,
            onInteraction: _
          } = zS(),
          b = !!r;
        let y;
        n[0] !== o || n[1] !== i || n[2] !== u || n[3] !== r ? (y = {
          model: i,
          selection: r,
          isAtSelectionLimit: o,
          searchQuery: u
        }, n[0] = o, n[1] = i, n[2] = u, n[3] = r, n[4] = y) : y = n[4];
        const {
          modelParams: S,
          variant: k,
          isModelDisabled: w,
          disabledBySelectionLimit: T,
          ensureModelSelected: I,
          handleModelSelect: A
        } = _3a(y);
        let P;
        n[5] !== c || n[6] !== i.name ? (P = c(i.name), n[5] = c, n[6] = i.name, n[7] = P) : P = n[7];
        const M = P;
        let N;
        n[8] !== l || n[9] !== i.name ? (N = X => {
          l(i.name, X);
        }, n[8] = l, n[9] = i.name, n[10] = N) : N = n[10];
        const O = N;
        let U;
        n[11] !== I || n[12] !== i.name || n[13] !== _ ? (U = () => I(!1) === "blocked" ? !1 : (_?.({
          kind: "modelOptionsOpened",
          modelId: i.name
        }), !0), n[11] = I, n[12] = i.name, n[13] = _, n[14] = U) : U = n[14];
        const j = U;
        let $;
        n[15] !== i.name || n[16] !== h ? ($ = X => {
          h(ee => X ? i.name : ee === i.name ? null : ee);
        }, n[15] = i.name, n[16] = h, n[17] = $) : $ = n[17];
        const H = $,
          W = (f?.[i.name]?.length ?? 0) > 0 || (r?.parameters.length ?? 0) > 0;
        let z;
        n[18] !== a || n[19] !== w || n[20] !== b || n[21] !== i ? (z = !w && a(i, b), n[18] = a, n[19] = w, n[20] = b, n[21] = i, n[22] = z) : z = n[22];
        const K = z,
          G = g,
          Y = g !== void 0;
        let Q;
        return n[23] !== M || n[24] !== T || n[25] !== G || n[26] !== j || n[27] !== A || n[28] !== H || n[29] !== W || n[30] !== K || n[31] !== w || n[32] !== b || n[33] !== Y || n[34] !== i || n[35] !== S || n[36] !== d || n[37] !== s || n[38] !== u || n[39] !== r?.count || n[40] !== O || n[41] !== p.multiModelMode || n[42] !== k ? (Q = s === "hover-options" ? _F(aIp, {
          model: i,
          variant: k,
          isSelected: b,
          multiModelMode: p.multiModelMode,
          count: r?.count ?? 1,
          parameters: S,
          itemRef: O,
          anchorRef: M,
          isDisabled: w,
          disabled: (Y ? !1 : w) || T,
          onSelect: A,
          onOpenOptions: j,
          optionsOpen: d,
          onOptionsOpenChange: H,
          hoverOptionsEnabled: K,
          hasSavedParameters: W,
          searchQuery: u,
          tooltipMarkdown: G
        }) : _F(E6S, {
          model: i,
          variant: k,
          isSelected: b,
          multiModelMode: p.multiModelMode,
          count: r?.count ?? 1,
          parameters: S,
          itemRef: O,
          anchorRef: M,
          isDisabled: w,
          disabled: (Y ? !1 : w) || T,
          onSelect: A,
          onEdit: j,
          hasSavedParameters: W,
          searchQuery: u,
          tooltipOverride: G,
          hideOptionsEdit: s === "no-options"
        }), n[23] = M, n[24] = T, n[25] = G, n[26] = j, n[27] = A, n[28] = H, n[29] = W, n[30] = K, n[31] = w, n[32] = b, n[33] = Y, n[34] = i, n[35] = S, n[36] = d, n[37] = s, n[38] = u, n[39] = r?.count, n[40] = O, n[41] = p.multiModelMode, n[42] = k, n[43] = Q) : Q = n[43], Q;
      });
    }
  });
import { jsx as FWt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as oCn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as j6S, useRef as $6S, useEffect as H6S } from "./react-runtime/react/esm-index-production.js";
function k3a() {
  const t = oCn(55),
    {
      state: e,
      setAutoMode: n,
      enterNamedModelsView: i,
      enterRoutedModelView: r,
      areNamedModelsDisabled: s,
      displayConfiguration: o,
      onInteraction: a
    } = zS();
  let l;
  t[0] !== o ? (l = pDa(o), t[0] = o, t[1] = l) : l = t[1];
  const c = l,
    [u, d] = j6S(null),
    h = $6S(null);
  let p, f;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (p = () => () => {
    h.current != null && clearTimeout(h.current);
  }, f = [], t[2] = p, t[3] = f) : (p = t[2], f = t[3]), H6S(p, f);
  let g, _, b, y, S, k, w, T, I;
  if (t[4] !== s || t[5] !== o || t[6] !== i || t[7] !== r || t[8] !== a || t[9] !== n || t[10] !== c || t[11] !== e.selections || t[12] !== e.viewWhileOpened || t[13] !== u) {
    const M = gTp(o);
    let N;
    t[23] !== e.selections ? (N = xWt(e.selections), t[23] = e.selections, t[24] = N) : N = t[24], b = N;
    let O;
    t[25] !== s || t[26] !== r || t[27] !== b || t[28] !== a || t[29] !== n ? (O = () => {
      s || (b || (n(!0), a?.({
        kind: "toggleChanged",
        toggle: "auto",
        enabled: !0
      })), r());
    }, t[25] = s, t[26] = r, t[27] = b, t[28] = a, t[29] = n, t[30] = O) : O = t[30], y = O, _ = u ?? b, c ? S = _ : S = b && e.viewWhileOpened === "routed-model";
    let U;
    t[31] !== o ? (U = fTp(o), t[31] = o, t[32] = U) : U = t[32], I = U;
    let j;
    t[33] !== s || t[34] !== i || t[35] !== r || t[36] !== _ || t[37] !== b || t[38] !== a || t[39] !== n || t[40] !== c ? (j = () => {
      if (s) return;
      if (!c) {
        h.current != null && clearTimeout(h.current), d(!_), a?.({
          kind: "toggleChanged",
          toggle: "auto",
          enabled: !_
        }), h.current = setTimeout(() => {
          i();
        }, wIp);
        return;
      }
      const $ = !b;
      n($), a?.({
        kind: "toggleChanged",
        toggle: "auto",
        enabled: $
      }), $ ? r() : i();
    }, t[33] = s, t[34] = i, t[35] = r, t[36] = _, t[37] = b, t[38] = a, t[39] = n, t[40] = c, t[41] = j) : j = t[41], g = j, t[42] !== o ? (k = gWr(o), t[42] = o, t[43] = k) : k = t[43], w = M, T = wae(M), t[4] = s, t[5] = o, t[6] = i, t[7] = r, t[8] = a, t[9] = n, t[10] = c, t[11] = e.selections, t[12] = e.viewWhileOpened, t[13] = u, t[14] = g, t[15] = _, t[16] = b, t[17] = y, t[18] = S, t[19] = k, t[20] = w, t[21] = T, t[22] = I;
  } else g = t[14], _ = t[15], b = t[16], y = t[17], S = t[18], k = t[19], w = t[20], T = t[21], I = t[22];
  const A = S ? I : void 0;
  let P;
  return t[44] !== s || t[45] !== g || t[46] !== _ || t[47] !== b || t[48] !== y || t[49] !== c || t[50] !== k || t[51] !== w || t[52] !== T || t[53] !== A ? (P = {
    visible: k,
    titleMarkdown: w,
    label: T,
    setToLastNamedModel: c,
    isDefaultAuto: b,
    checked: _,
    subtitle: A,
    disabled: s,
    toggle: g,
    select: y
  }, t[44] = s, t[45] = g, t[46] = _, t[47] = b, t[48] = y, t[49] = c, t[50] = k, t[51] = w, t[52] = T, t[53] = A, t[54] = P) : P = t[54], P;
}
function w3a(t) {
  const e = oCn(19),
    {
      selectLikeNamedModel: n
    } = t === void 0 ? {} : t,
    i = k3a();
  if (!i.visible) return null;
  let r;
  e[0] !== i.titleMarkdown ? (r = i.titleMarkdown != null && FWt(V6, {
    children: i.titleMarkdown
  }), e[0] = i.titleMarkdown, e[1] = r) : r = e[1];
  const s = r;
  if (n === !0 && i.setToLastNamedModel === !0) {
    let l;
    e[2] !== i.isDefaultAuto ? (l = i.isDefaultAuto ? FWt($t, {
      name: "check",
      size: "sm"
    }) : void 0, e[2] = i.isDefaultAuto, e[3] = l) : l = e[3];
    let c;
    return e[4] !== i.disabled || e[5] !== i.label || e[6] !== i.select || e[7] !== l || e[8] !== s ? (c = FWt(Cl.Item, {
      onSelect: i.select,
      closeOnSelect: !0,
      disabled: i.disabled,
      label: i.label,
      "data-testid": "auto-mode-select",
      trailing: l,
      children: s
    }), e[4] = i.disabled, e[5] = i.label, e[6] = i.select, e[7] = l, e[8] = s, e[9] = c) : c = e[9], c;
  }
  let o;
  e[10] !== i.subtitle || e[11] !== s ? (o = FWt(Cl.TextItem, {
    title: s,
    subtitle: i.subtitle,
    wrapSubtitle: !0
  }), e[10] = i.subtitle, e[11] = s, e[12] = o) : o = e[12];
  let a;
  return e[13] !== i.checked || e[14] !== i.disabled || e[15] !== i.label || e[16] !== i.toggle || e[17] !== o ? (a = FWt(Cl.SwitchItem, {
    checked: i.checked,
    onChange: i.toggle,
    disabled: i.disabled,
    label: i.label,
    "data-testid": "auto-mode-toggle",
    children: o
  }), e[13] = i.checked, e[14] = i.disabled, e[15] = i.label, e[16] = i.toggle, e[17] = o, e[18] = a) : a = e[18], a;
}
function bIp() {
  const t = oCn(10),
    {
      state: e,
      setMaxMode: n,
      areNamedModelsDisabled: i,
      maxModeToggleDisabled: r,
      maxModeToggleDisabledTooltip: s,
      onInteraction: o
    } = zS(),
    a = s,
    l = i || r || a != null;
  let c;
  t[0] !== l || t[1] !== o || t[2] !== n || t[3] !== e.maxMode ? (c = () => {
    if (l) return;
    const h = !e.maxMode;
    n(h), o?.({
      kind: "toggleChanged",
      toggle: "max",
      enabled: h
    });
  }, t[0] = l, t[1] = o, t[2] = n, t[3] = e.maxMode, t[4] = c) : c = t[4];
  const u = c;
  let d;
  return t[5] !== a || t[6] !== u || t[7] !== l || t[8] !== e.maxMode ? (d = {
    checked: e.maxMode,
    disabled: l,
    tooltip: a,
    toggle: u
  }, t[5] = a, t[6] = u, t[7] = l, t[8] = e.maxMode, t[9] = d) : d = t[9], d;
}
function yIp() {
  const t = oCn(5),
    e = bIp();
  let n;
  return t[0] !== e.checked || t[1] !== e.disabled || t[2] !== e.toggle || t[3] !== e.tooltip ? (n = FWt(Cl.SwitchItem, {
    checked: e.checked,
    onChange: e.toggle,
    disabled: e.disabled,
    label: "MAX Mode",
    tooltip: e.tooltip,
    "data-testid": "max-mode-toggle",
    children: "MAX Mode"
  }), t[0] = e.checked, t[1] = e.disabled, t[2] = e.toggle, t[3] = e.tooltip, t[4] = n) : n = t[4], n;
}
function SIp() {
  const t = oCn(10),
    {
      state: e,
      setMultiModelMode: n,
      onInteraction: i,
      multiModelToggleDisabled: r,
      multiModelToggleDisabledTooltip: s,
      areNamedModelsDisabled: o
    } = zS(),
    a = r || o,
    l = e.multiModelMode && !a;
  let c;
  t[0] !== a || t[1] !== i || t[2] !== n || t[3] !== e.multiModelMode ? (c = () => {
    if (a) return;
    const d = !e.multiModelMode;
    n(d), i?.({
      kind: "toggleChanged",
      toggle: "multiModel",
      enabled: d
    });
  }, t[0] = a, t[1] = i, t[2] = n, t[3] = e.multiModelMode, t[4] = c) : c = t[4];
  let u;
  return t[5] !== a || t[6] !== s || t[7] !== l || t[8] !== c ? (u = {
    checked: l,
    disabled: a,
    tooltip: s,
    toggle: c
  }, t[5] = a, t[6] = s, t[7] = l, t[8] = c, t[9] = u) : u = t[9], u;
}
function kIp() {
  const t = oCn(7),
    e = SIp();
  let n;
  t[0] !== e.tooltip ? (n = e.tooltip ? () => e.tooltip : void 0, t[0] = e.tooltip, t[1] = n) : n = t[1];
  let i;
  return t[2] !== e.checked || t[3] !== e.disabled || t[4] !== e.toggle || t[5] !== n ? (i = FWt(Cl.SwitchItem, {
    checked: e.checked,
    disabled: e.disabled,
    onChange: e.toggle,
    label: "Use Multiple Models",
    "data-testid": "multi-model-toggle",
    tooltip: n,
    children: "Use Multiple Models"
  }), t[2] = e.checked, t[3] = e.disabled, t[4] = e.toggle, t[5] = n, t[6] = i) : i = t[6], i;
}
var wIp,
  CIp = L({
    "ModelToggles.js"() {
      "use strict";

      E(), Xz(), eFe(), $wn(), vae(), xd(), ZZ(), wIp = 150;
    }
  });
import { jsx as K6, jsxs as C3a, Fragment as T3a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as GWr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as W6S } from "./react-runtime/react/esm-index-production.js";
function E3a({
  controls: t
}) {
  return t.map(e => K6(W6S, {
    children: e.element
  }, e.id));
}
function I3a({
  displayConfiguration: t,
  searching: e,
  effortFirstSubmenu: n,
  hideAutoToggle: i,
  hideMaxToggle: r,
  hideMultiModelToggle: s
}) {
  return {
    showAutoToggle: !i && hNS(t) && (!e || !bTp(t) && gWr(t)),
    showMaxToggle: !r,
    showMultiModelToggle: !s,
    useLegacyAutoRow: n && pDa(t) === !0
  };
}
function TIp({
  viewWhileOpened: t,
  models: e,
  displayConfiguration: n,
  effortFirstSubmenu: i,
  hideAutoToggle: r
}) {
  const s = bTp(n),
    o = t === "routed-model",
    a = o && !s && e.some(d => d.visibleInRoutedModelView === !0),
    l = o && !s && r !== !0 && (gWr(n) || vTp(n));
  return i && !gDa(n, r) || o && (s || !a && !l) ? "named-model" : t;
}
function EIp(t) {
  const e = GWr(2),
    {
      useLegacyAutoRow: n
    } = t;
  if (!n) {
    let r;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = K6(w3a, {}), e[0] = r) : r = e[0], r;
  }
  let i;
  return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = K6(Cl.Section, {
    children: K6(w3a, {
      selectLikeNamedModel: !0
    })
  }), e[1] = i) : i = e[1], i;
}
function G6S(t) {
  const e = GWr(53),
    {
      composedControls: n,
      hideAutoToggle: i,
      effortFirstSubmenu: r,
      hideMaxToggle: s,
      hideSearchBar: o,
      hideMultiModelToggle: a,
      onAddModels: l,
      rowMode: c
    } = t,
    u = n === void 0 ? qWr : n,
    d = r === void 0 ? !1 : r,
    {
      models: h,
      displayConfiguration: p,
      labels: f
    } = zS(),
    {
      searchValue: g
    } = nFe();
  let _;
  e[0] !== g ? (_ = wae(g), e[0] = g, e[1] = _) : _ = e[1];
  const b = _;
  let y;
  e[2] !== p || e[3] !== d || e[4] !== i || e[5] !== s || e[6] !== a ? (y = I3a({
    displayConfiguration: p,
    searching: !0,
    effortFirstSubmenu: d,
    hideAutoToggle: i,
    hideMaxToggle: s,
    hideMultiModelToggle: a
  }), e[2] = p, e[3] = d, e[4] = i, e[5] = s, e[6] = a, e[7] = y) : y = e[7];
  const {
    showAutoToggle: S,
    showMaxToggle: k,
    showMultiModelToggle: w,
    useLegacyAutoRow: T
  } = y;
  let I = 0;
  S && "auto".includes(b) && I++, k && "max mode".includes(b) && I++, w && "use multiple models".includes(b) && I++;
  const A = I;
  let P;
  if (e[8] !== u || e[9] !== b) {
    let ee;
    e[11] !== b ? (ee = te => wae(te.searchText).includes(b), e[11] = b, e[12] = ee) : ee = e[12], P = u.filter(ee), e[8] = u, e[9] = b, e[10] = P;
  } else P = e[10];
  I = A + P.length;
  const M = I;
  let N;
  if (e[13] !== h || e[14] !== b) {
    let ee;
    e[16] !== b ? (ee = te => PTp(te, b), e[16] = b, e[17] = ee) : ee = e[17], N = h.filter(ee), e[13] = h, e[14] = b, e[15] = N;
  } else N = e[15];
  I = M + N.length;
  const O = I;
  let U;
  e[18] !== o || e[19] !== f ? (U = !o && K6(Cl.SearchInput, {
    placeholder: f.searchPlaceholder
  }), e[18] = o, e[19] = f, e[20] = U) : U = e[20];
  let j;
  if (e[21] !== u || e[22] !== b) {
    let ee;
    e[24] !== b ? (ee = te => wae(te.searchText).includes(b), e[24] = b, e[25] = ee) : ee = e[25], j = u.filter(ee), e[21] = u, e[22] = b, e[23] = j;
  } else j = e[23];
  let $;
  e[26] !== j ? ($ = K6(E3a, {
    controls: j
  }), e[26] = j, e[27] = $) : $ = e[27];
  let H;
  e[28] !== S || e[29] !== T ? (H = S && K6(EIp, {
    useLegacyAutoRow: T
  }), e[28] = S, e[29] = T, e[30] = H) : H = e[30];
  let W;
  e[31] !== k ? (W = k && K6(yIp, {}), e[31] = k, e[32] = W) : W = e[32];
  let z;
  e[33] !== w ? (z = w && K6(kIp, {}), e[33] = w, e[34] = z) : z = e[34];
  let K;
  e[35] !== c || e[36] !== T ? (K = K6(gIp, {
    rowMode: c,
    hideSyntheticAutoRow: T
  }), e[35] = c, e[36] = T, e[37] = K) : K = e[37];
  let G;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (G = K6(f3a, {}), e[38] = G) : G = e[38];
  let Y;
  e[39] !== f || e[40] !== O ? (Y = O === 0 && K6(Cl.EmptyState, {
    children: f.noModelsFound
  }), e[39] = f, e[40] = O, e[41] = Y) : Y = e[41];
  let Q;
  e[42] !== l ? (Q = K6($Wr, {
    onAddModels: l
  }), e[42] = l, e[43] = Q) : Q = e[43];
  let X;
  return e[44] !== $ || e[45] !== H || e[46] !== W || e[47] !== z || e[48] !== K || e[49] !== Y || e[50] !== Q || e[51] !== U ? (X = C3a(T3a, {
    children: [U, $, H, W, z, K, G, Y, Q]
  }), e[44] = $, e[45] = H, e[46] = W, e[47] = z, e[48] = K, e[49] = Y, e[50] = Q, e[51] = U, e[52] = X) : X = e[52], X;
}
function q6S(t) {
  const e = GWr(37),
    {
      composedControls: n,
      hideAutoToggle: i,
      effortFirstSubmenu: r,
      footer: s,
      hideMaxToggle: o,
      hideSearchBar: a,
      hideMultiModelToggle: l,
      onAddModels: c,
      rowMode: u
    } = t,
    d = n === void 0 ? qWr : n,
    h = r === void 0 ? !1 : r,
    {
      displayConfiguration: p,
      labels: f
    } = zS();
  let g;
  e[0] !== p || e[1] !== h || e[2] !== i || e[3] !== o || e[4] !== l ? (g = I3a({
    displayConfiguration: p,
    searching: !1,
    effortFirstSubmenu: h,
    hideAutoToggle: i,
    hideMaxToggle: o,
    hideMultiModelToggle: l
  }), e[0] = p, e[1] = h, e[2] = i, e[3] = o, e[4] = l, e[5] = g) : g = e[5];
  const {
    showAutoToggle: _,
    showMaxToggle: b,
    showMultiModelToggle: y,
    useLegacyAutoRow: S
  } = g;
  let k;
  e[6] !== p || e[7] !== i ? (k = gDa(p, i), e[6] = p, e[7] = i, e[8] = k) : k = e[8];
  const w = k;
  let T;
  e[9] !== a || e[10] !== f ? (T = !a && K6(Cl.SearchInput, {
    placeholder: f.searchPlaceholder
  }), e[9] = a, e[10] = f, e[11] = T) : T = e[11];
  let I;
  e[12] !== d ? (I = K6(E3a, {
    controls: d
  }), e[12] = d, e[13] = I) : I = e[13];
  let A;
  e[14] !== _ || e[15] !== S ? (A = _ && K6(EIp, {
    useLegacyAutoRow: S
  }), e[14] = _, e[15] = S, e[16] = A) : A = e[16];
  let P;
  e[17] !== b ? (P = b && K6(yIp, {}), e[17] = b, e[18] = P) : P = e[18];
  let M;
  e[19] !== y ? (M = y && K6(kIp, {}), e[19] = y, e[20] = M) : M = e[20];
  let N;
  e[21] !== w ? (N = w && K6(x6S, {}), e[21] = w, e[22] = N) : N = e[22];
  let O;
  e[23] !== c || e[24] !== u || e[25] !== S ? (O = K6(gIp, {
    rowMode: u,
    onAddModels: c,
    hideSyntheticAutoRow: S
  }), e[23] = c, e[24] = u, e[25] = S, e[26] = O) : O = e[26];
  let U;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (U = K6(f3a, {}), e[27] = U) : U = e[27];
  let j;
  return e[28] !== s || e[29] !== N || e[30] !== O || e[31] !== T || e[32] !== I || e[33] !== A || e[34] !== P || e[35] !== M ? (j = C3a(T3a, {
    children: [T, I, A, P, M, N, O, U, s]
  }), e[28] = s, e[29] = N, e[30] = O, e[31] = T, e[32] = I, e[33] = A, e[34] = P, e[35] = M, e[36] = j) : j = e[36], j;
}
function z6S(t) {
  const e = GWr(34),
    {
      composedControls: n,
      footer: i,
      hideAutoToggle: r,
      hideSearchBar: s,
      rowMode: o
    } = t,
    a = n === void 0 ? qWr : n,
    {
      models: l,
      displayConfiguration: c,
      labels: u
    } = zS();
  let d;
  e[0] !== c ? (d = mTp(c), e[0] = c, e[1] = d) : d = e[1];
  const h = d;
  let p;
  e[2] !== c || e[3] !== r ? (p = !r && gWr(c), e[2] = c, e[3] = r, e[4] = p) : p = e[4];
  const f = p;
  let g;
  e[5] !== l ? (g = l.some(V6S), e[5] = l, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] !== c || e[8] !== r ? (b = !r && vTp(c), e[7] = c, e[8] = r, e[9] = b) : b = e[9];
  const y = b;
  let S;
  e[10] !== c ? (S = uNS(c), e[10] = c, e[11] = S) : S = e[11];
  const k = S;
  let w;
  e[12] !== s || e[13] !== k || e[14] !== u ? (w = !s && !k && K6(Cl.SearchInput, {
    placeholder: u.searchPlaceholder
  }), e[12] = s, e[13] = k, e[14] = u, e[15] = w) : w = e[15];
  let T;
  e[16] !== a ? (T = K6(E3a, {
    controls: a
  }), e[16] = a, e[17] = T) : T = e[17];
  let I;
  e[18] !== f ? (I = f && K6(w3a, {}), e[18] = f, e[19] = I) : I = e[19];
  let A;
  e[20] !== h || e[21] !== o || e[22] !== _ ? (A = _ && K6(B6S, {
    title: h,
    rowMode: o
  }), e[20] = h, e[21] = o, e[22] = _, e[23] = A) : A = e[23];
  let P;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (P = K6(f3a, {}), e[24] = P) : P = e[24];
  let M;
  e[25] !== y ? (M = y && K6(I6S, {}), e[25] = y, e[26] = M) : M = e[26];
  let N;
  return e[27] !== i || e[28] !== A || e[29] !== M || e[30] !== w || e[31] !== T || e[32] !== I ? (N = C3a(T3a, {
    children: [w, T, I, A, P, M, i]
  }), e[27] = i, e[28] = A, e[29] = M, e[30] = w, e[31] = T, e[32] = I, e[33] = N) : N = e[33], N;
}
function V6S(t) {
  return t.visibleInRoutedModelView === !0;
}
var qWr,
  x3a = L({
    "ModelPickerViews.js"() {
      "use strict";

      E(), Xz(), eFe(), $wn(), dIp(), WWr(), CIp(), ZZ(), uwt(), qWr = [];
    }
  });
function K6S(t, e, n, i, r, s, o, a, l, c = 2) {
  const u = MC1(n.current, {
    event: t,
    orientation: i,
    loopFocus: r,
    rtl: s,
    cols: c,
    disabledIndices: o,
    minIndex: a,
    maxIndex: l,
    prevIndex: e > l ? a : e,
    stopEvent: !0
  });
  return GSt(n.current, u) ? void 0 : u;
}
var Y6S = L({
  "gridNavigation.js"() {
    E(), u1n();
  }
});
import * as xGe from "./react-runtime/react/esm-index-production.js";
function F_e() {
  const t = xGe.useContext(VWr);
  if (!t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>." : N1(22));
  return t;
}
function zWr() {
  const t = xGe.useContext(KWr);
  if (!t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxFloatingContext is missing. Combobox parts must be placed within <Combobox.Root>." : N1(23));
  return t;
}
function aCn() {
  const t = xGe.useContext(YWr);
  if (!t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>." : N1(24));
  return t;
}
function IIp() {
  return xGe.useContext(QWr);
}
function X6S() {
  return xGe.useContext(XWr);
}
var VWr,
  KWr,
  YWr,
  XWr,
  QWr,
  Cae = L({
    "ComboboxRootContext.js"() {
      E(), Mk(), VWr = xGe.createContext(void 0), process.env.NODE_ENV !== "production" && (VWr.displayName = "ComboboxRootContext"), KWr = xGe.createContext(void 0), process.env.NODE_ENV !== "production" && (KWr.displayName = "ComboboxFloatingContext"), YWr = xGe.createContext(void 0), process.env.NODE_ENV !== "production" && (YWr.displayName = "ComboboxDerivedItemsContext"), XWr = xGe.createContext(!1), process.env.NODE_ENV !== "production" && (XWr.displayName = "ComboboxHasItemsContext"), QWr = xGe.createContext(""), process.env.NODE_ENV !== "production" && (QWr.displayName = "ComboboxInputValueContext");
    }
  }),
  xIp,
  Q6S = L({
    "store.js"() {
      E(), XSt(), tjt(), xIp = {
        id: t => t.id,
        labelId: t => t.labelId,
        items: t => t.items,
        selectedValue: t => t.selectedValue,
        hasSelectionChips: t => {
          const e = t.selectedValue;
          return Array.isArray(e) && e.length > 0;
        },
        hasSelectedValue: t => {
          const {
            selectedValue: e,
            selectionMode: n
          } = t;
          return e == null ? !1 : n === "multiple" && Array.isArray(e) ? e.length > 0 : !0;
        },
        hasNullItemLabel: (t, e) => e ? zTh(t.items) : !1,
        open: t => t.open,
        mounted: t => t.mounted,
        forceMounted: t => t.forceMounted,
        inline: t => t.inline,
        activeIndex: t => t.activeIndex,
        selectedIndex: t => t.selectedIndex,
        isActive: (t, e) => t.activeIndex === e,
        isSelected: (t, e) => {
          const n = t.isItemEqualToValue,
            i = t.selectedValue;
          return Array.isArray(i) ? i.some(r => XRe(e, r, n)) : XRe(e, i, n);
        },
        transitionStatus: t => t.transitionStatus,
        popupProps: t => t.popupProps,
        listProps: t => t.listProps,
        inputProps: t => t.inputProps,
        triggerProps: t => t.triggerProps,
        itemProps: t => t.itemProps,
        positionerElement: t => t.positionerElement,
        listElement: t => t.listElement,
        popupId: t => t.popupId,
        triggerElement: t => t.triggerElement,
        inputElement: t => t.inputElement,
        inputGroupElement: t => t.inputGroupElement,
        popupSide: t => t.popupSide,
        openMethod: t => t.openMethod,
        inputInsidePopup: t => t.inputInsidePopup,
        inputOwnsFormValue: t => t.inputOwnsFormValue,
        selectionMode: t => t.selectionMode,
        name: t => t.name,
        form: t => t.form,
        disabled: t => t.disabled,
        readOnly: t => t.readOnly,
        required: t => t.required,
        grid: t => t.grid,
        virtualized: t => t.virtualized,
        itemToStringLabel: t => t.itemToStringLabel,
        isItemEqualToValue: t => t.isItemEqualToValue,
        modal: t => t.modal,
        autoHighlight: t => t.autoHighlight
      };
    }
  });
function AIp(t) {
  return t == null ? void 0 : `${t}-popup`;
}
function RIp(t, e) {
  return (n, i) => n == null ? !1 : t.contains(n, i, e);
}
function Z6S(t, e, n) {
  return (i, r) => {
    if (i == null) return !1;
    if (!r) return !0;
    const s = e?.selected ?? e,
      o = n != null ? jit(n, s) : "";
    return o && t.contains(o, r) && o.length === r.length ? !0 : t.contains(i, r, e);
  };
}
var ZWr = L({
  "index.js"() {
    E(), tjt();
  }
});