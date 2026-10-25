function _lk(t) {
  const e = jWp(),
    n = jWp(),
    i = Y2e(null),
    r = Y2e(null),
    s = Y2e(null),
    o = Y2e(new Map()),
    a = Y2e([]),
    l = Y2e(new Map()),
    c = Y2e(new Set()),
    u = Y2e(0),
    d = Y2e(new Set()),
    h = Y2e(null);
  h.current || (h.current = vlk({
    initialValue: t.value ?? t.defaultValue ?? "",
    filter: t.filter,
    shouldFilter: t.shouldFilter,
    onValueChange: t.onValueChange,
    onSearchChange: t.onSearchChange,
    controlledValue: t.value,
    controlledSearch: t.search !== void 0 ? t.search : void 0,
    listViewportRef: s,
    itemRefs: o,
    inputId: n,
    loadingGroupIds: c,
    forceMountGroupIds: d,
    groupOrder: a,
    itemToGroupId: l
  }));
  const {
      store: p,
      state: f,
      allItems: g,
      allGroups: _,
      forceMountedItems: b,
      disabledItems: y,
      ids: S,
      propsRef: k,
      setValueInternal: w
    } = h.current,
    T = Y2e(null);
  T.current || (T.current = qWp(() => {
    if (!h.current) return;
    const {
        store: N,
        state: O
      } = h.current,
      U = k.current.shouldFilter !== !1,
      j = O.current.orderedItemIds,
      $ = O.current.value,
      H = h.current.valueToIndex.current.get($) ?? -1;
    (!O.current.search || !U) && (O.current.filtered.count = g.current.size), blk(h.current, o);
    const W = hlk(j, O.current.orderedItemIds),
      z = mlk({
        selectedValue: $,
        orderedItemIds: O.current.orderedItemIds,
        ids: S
      }),
      K = O.current.orderedItemIds[0],
      G = K ? S.current.get(K) : void 0;
    if (O.current.deferAutoFocus) O.current.value = "";else {
      const X = h.current.userHighlightChangedSinceSearch.current,
        ee = glk({
          userMovedOrActed: X,
          selectedValueStillVisible: z,
          orderedItemsChanged: W,
          previousSelectedValue: $,
          previousSelectedIndex: H,
          previousOrderedItemIds: j,
          nextOrderedItemIds: O.current.orderedItemIds,
          isControlled: k.current.controlledValue !== void 0
        });
      if (ee !== void 0) {
        const te = O.current.orderedItemIds[ee],
          ie = te ? S.current.get(te) : void 0;
        ie && (O.current.value = ie.value);
      } else if (plk({
        search: O.current.search,
        loadingGroupCount: c.current.size,
        firstValue: G?.value,
        previousSelectedValue: $,
        userHighlightChangedSinceSearch: X,
        orderedItemsChanged: W,
        selectedValueStillVisible: z,
        isControlled: k.current.controlledValue !== void 0,
        orderedItemCount: O.current.orderedItemIds.length
      })) {
        const ie = O.current.orderedItemIds[0],
          re = S.current.get(ie);
        re && (O.current.value = re.value);
      }
    }
    const Y = c.current.size,
      Q = u.current;
    if (u.current = Y, k.current.controlledValue === void 0 && Q > Y && !h.current.userHighlightChangedSinceSearch.current) if (O.current.deferAutoFocus) O.current.value = "";else {
      const X = O.current.orderedItemIds[0],
        ee = X ? S.current.get(X) : void 0;
      O.current.value = ee?.value ?? "";
    }
    N.emit();
  }));
  const I = T.current,
    A = Y2e(null);
  A.current || (A.current = qWp(() => {
    p.emit();
  }));
  const P = A.current.schedule;
  return k.current = {
    ...k.current,
    filter: t.filter,
    shouldFilter: t.shouldFilter,
    onValueChange: t.onValueChange,
    onSearchChange: t.onSearchChange,
    controlledValue: t.value,
    controlledSearch: t.search !== void 0 ? t.search : void 0,
    loadingGroupIds: c,
    forceMountGroupIds: d,
    groupOrder: a,
    itemToGroupId: l
  }, slk(() => {
    t.value !== void 0 && f.current.value !== t.value && w(t.value, !0);
  }, [t.value, w, f]), {
    contextValue: olk(() => ({
      registerValue: (N, O, U) => {
        const j = S.current.get(N),
          $ = j?.keywords,
          H = $?.length !== U?.length || $?.some((K, G) => K !== U?.[G]);
        if (j?.value === O && !H || (S.current.set(N, {
          value: O,
          keywords: U
        }), !h.current)) return;
        const {
            state: W
          } = h.current,
          z = k.current.filter ?? rC.scoreSingle;
        if (W.current.filtered.items.set(N, z(O, W.current.search, U)), H && W.current.search && k.current.shouldFilter !== !1) {
          I.schedule();
          return;
        }
        P();
      },
      registerItem: ({
        id: N,
        groupId: O,
        disabled: U,
        forceMount: j
      }) => (g.current.add(N), l.current.set(N, O), U ? y.current.add(N) : y.current.delete(N), O && (_.current.has(O) ? _.current.get(O)?.add(N) : _.current.set(O, new Set([N]))), j ? b.current.add(N) : b.current.delete(N), I.schedule(), () => {
        S.current.delete(N), g.current.delete(N), y.current.delete(N), b.current.delete(N), l.current.delete(N), o.current.delete(N), h.current?.state.current.filtered.items.delete(N), O && _.current.get(O)?.delete(N), I.schedule();
      }),
      registerGroup: N => (_.current.has(N) || _.current.set(N, new Set()), a.current.includes(N) || a.current.push(N), I.schedule(), () => {
        S.current.delete(N), _.current.delete(N), c.current.delete(N), d.current.delete(N);
        const O = a.current,
          U = O.indexOf(N);
        U !== -1 && O.splice(U, 1), I.schedule();
      }),
      notifySearchInputChange: N => {
        k.current.onSearchChange?.(N);
      },
      notifyGroupLoading: (N, O) => {
        O ? c.current.add(N) : c.current.delete(N), h.current && I.schedule();
      },
      notifyGroupForceMount: (N, O) => {
        O ? d.current.add(N) : d.current.delete(N), h.current && I.schedule();
      },
      shouldFilter: () => k.current.shouldFilter !== !1,
      searchInputRef: i,
      listInnerRef: r,
      listViewportRef: s,
      itemRefs: o,
      store: p,
      listId: e,
      inputId: n,
      loadingGroupIds: c,
      groupOrder: a,
      itemToGroupId: l,
      forceMountGroupIds: d,
      getControlledSearch: () => k.current.controlledSearch
    }), [p, e, n, I, P]),
    store: p,
    searchInputRef: i,
    listInnerRef: r,
    listViewportRef: s,
    itemRefs: o
  };
}
function blk(t, e) {
  const {
      state: n,
      allItems: i,
      allGroups: r,
      ids: s,
      disabledItems: o,
      forceMountedItems: a,
      propsRef: l,
      valueToIndex: c
    } = t,
    u = l.current.shouldFilter !== !1,
    d = HWp({
      allItems: i.current,
      disabledItems: o.current,
      scores: n.current.filtered.items,
      forceMountedItems: a.current,
      search: n.current.search,
      shouldFilterEnabled: u,
      itemRefs: e
    });
  if (n.current.orderedItemIds = d, n.current.hasVisibleOption = d.length > 0 || WWp({
    disabledItems: o.current,
    scores: n.current.filtered.items,
    forceMountedItems: a.current,
    search: n.current.search,
    shouldFilterEnabled: u
  }), n.current.isSectionLoading = l.current.loadingGroupIds.current.size > 0, n.current.deferAutoFocus = GWp({
    rawOrdered: d,
    loadingGroupIds: l.current.loadingGroupIds.current,
    groupOrder: l.current.groupOrder.current,
    itemToGroupId: l.current.itemToGroupId.current,
    forceMountGroupIds: l.current.forceMountGroupIds.current
  }), n.current.search && u) {
    n.current.filtered.groups = new Set();
    for (const [p, f] of r.current) for (const g of f) if ((n.current.filtered.items.get(g) ?? 0) > 0) {
      n.current.filtered.groups.add(p);
      break;
    }
  }
  c.current.clear();
  const h = n.current.orderedItemIds;
  for (let p = 0; p < h.length; p++) {
    const f = h[p],
      g = s.current.get(f);
    g && c.current.set(g.value, p);
  }
}
var zWp,
  VWp,
  W9a,
  G9a,
  ylk,
  q9a,
  KWp = L({
    "PaletteContext.js"() {
      "use strict";

      E(), zga(), zWp = 10, VWp = 32, W9a = H9a(void 0), G9a = H9a(void 0), ylk = H9a({
        isKeyboardNav: !1,
        setIsKeyboardNav: () => {},
        navigateByDelta: () => {}
      }), q9a = "data-value";
    }
  });
import { jsx as BD, jsxs as Jst, Fragment as YWp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ywt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as XWp, useSyncExternalStore as Slk, useLayoutEffect as jTn, useRef as z9a, useCallback as Xwt, useState as klk, useId as V9a, useContext as QWp } from "./react-runtime/react/esm-index-production.js";
import { createPortal as ZWp } from "./react-runtime/react-dom/esm-index-production.js";
function wlk() {
  return eGp.base;
}
function Clk() {
  return [MKr.root, Wit.border];
}
function Tlk() {
  return MKr.viewport;
}
function Elk() {
  return DKr.wrapper;
}
function Ilk() {
  return DKr.leading;
}
function xlk() {
  return [cit.root, PMr.root, DKr.input];
}
function Alk() {
  return NKr.root;
}
function Rlk() {
  return NKr.viewport;
}
function Plk() {
  return NKr.sizer;
}
function Mlk({
  disabled: t,
  hoverEnabled: e,
  selected: n,
  slotted: i
}) {
  return [cit.root, LW.root, $Tn.root, i ? $Tn.slotted : null, e ? $Tn.hoverEnabled : null, n ? $Tn.selected : null, t ? $Tn.disabled : null];
}
function Dlk(t = !1) {
  return [cit.root, jSi.root, t ? jSi.rootHidden : null];
}
function Nlk() {
  return jSi.items;
}
function Llk() {
  return [j8.root, jSi.heading];
}
function Olk() {
  return nGp.root;
}
function Flk() {
  return iGp.root;
}
function Blk(t) {
  return t instanceof HTMLElement ? t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement ? !0 : t.isContentEditable : !1;
}
function Ulk(t) {
  if (!(t instanceof HTMLElement)) return !1;
  const e = t.getAttribute("role");
  return t.tagName === "BUTTON" || e === "button" || e === "tab" ? !0 : t.hasAttribute("aria-haspopup");
}
function JWp(t) {
  const e = Ywt(46);
  let n, i, r, s, o, a, l, c, u, d, h;
  e[0] !== t ? ({
    ref: l,
    stylexStyles: u,
    onKeyDown: r,
    children: n,
    filter: i,
    shouldFilter: d,
    value: h,
    onValueChange: o,
    search: c,
    onSearchChange: s,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11]);
  const p = d === void 0 ? !0 : d;
  let f;
  e[12] !== i || e[13] !== s || e[14] !== o || e[15] !== c || e[16] !== p || e[17] !== h ? (f = {
    filter: i,
    shouldFilter: p,
    value: h,
    onValueChange: o,
    onSearchChange: s,
    search: c
  }, e[12] = i, e[13] = s, e[14] = o, e[15] = c, e[16] = p, e[17] = h, e[18] = f) : f = e[18];
  const {
    contextValue: g,
    searchInputRef: _,
    store: b
  } = _lk(f);
  let y, S;
  e[19] !== b ? (y = () => b.snapshot().isKeyboardNav, S = () => b.snapshot().isKeyboardNav, e[19] = b, e[20] = y, e[21] = S) : (y = e[20], S = e[21]);
  const k = Slk(b.subscribe, y, S);
  let w;
  e[22] !== r || e[23] !== _ || e[24] !== b ? (w = j => {
    const $ = j.ctrlKey && !j.metaKey && !j.altKey && !j.shiftKey,
      H = $ && (j.key === "n" || j.key === "N" || j.key === "j" || j.key === "J"),
      W = $ && (j.key === "p" || j.key === "P" || j.key === "k" || j.key === "K");
    if ((j.key === "ArrowUp" || j.key === "ArrowDown" || j.key === "PageUp" || j.key === "PageDown" || H || W) && b.setState("isKeyboardNav", !0), r?.(j), j.nativeEvent.isComposing || j.nativeEvent.keyCode === 229 || j.defaultPrevented) return;
    if (j.key.length === 1 && !j.ctrlKey && !j.metaKey && !j.altKey) {
      const Y = _.current,
        Q = j.target;
      if (Y !== null && Q instanceof HTMLElement && Q !== Y && j.currentTarget.contains(Q) && !Blk(Q) && !(j.key === " " && Ulk(Q))) {
        Y.focus();
        const X = Y.value.length;
        Y.setSelectionRange(X, X);
        return;
      }
    }
    if (H) {
      j.preventDefault(), j.nativeEvent.stopImmediatePropagation(), b.navigateByDelta(1);
      return;
    }
    if (W) {
      j.preventDefault(), j.nativeEvent.stopImmediatePropagation(), b.navigateByDelta(-1);
      return;
    }
    if ((j.key === "Home" || j.key === "End") && !j.ctrlKey && !j.metaKey && !j.altKey && !j.shiftKey && b.snapshot().search.length === 0) {
      const Y = b.snapshot().orderedItemIds;
      Y.length > 0 && (j.preventDefault(), b.setState("isKeyboardNav", !0), b.navigateToIndex(j.key === "Home" ? 0 : Y.length - 1));
      return;
    }
    e: switch (j.key) {
      case "PageDown":
        {
          b.navigateByPage(1) && j.preventDefault();
          break e;
        }
      case "PageUp":
        {
          b.navigateByPage(-1) && j.preventDefault();
          break e;
        }
      case "ArrowDown":
        {
          j.preventDefault(), b.navigateByDelta(1);
          break e;
        }
      case "ArrowUp":
        {
          j.preventDefault(), b.navigateByDelta(-1);
          break e;
        }
      case "Enter":
        j.preventDefault(), b.selectCurrent();
    }
  }, e[22] = r, e[23] = _, e[24] = b, e[25] = w) : w = e[25];
  const T = w;
  let I;
  e[26] !== b ? (I = () => {
    b.setState("isKeyboardNav", !1);
  }, e[26] = b, e[27] = I) : I = e[27];
  const A = I;
  let P;
  e[28] !== u ? (P = yn(wlk(), u), e[28] = u, e[29] = P) : P = e[29];
  let M;
  e[30] !== n || e[31] !== k ? (M = BD(K9a.Provider, {
    value: k,
    children: n
  }), e[30] = n, e[31] = k, e[32] = M) : M = e[32];
  let N;
  e[33] !== c ? (N = c !== void 0 ? BD(Hlk, {
    value: c
  }) : null, e[33] = c, e[34] = N) : N = e[34];
  let O;
  e[35] !== T || e[36] !== A || e[37] !== a || e[38] !== l || e[39] !== P || e[40] !== M || e[41] !== N ? (O = Jst("div", {
    ref: l,
    ...P,
    "data-component": "palette",
    onKeyDown: T,
    onMouseMove: A,
    tabIndex: -1,
    ...a,
    children: [M, N]
  }), e[35] = T, e[36] = A, e[37] = a, e[38] = l, e[39] = P, e[40] = M, e[41] = N, e[42] = O) : O = e[42];
  let U;
  return e[43] !== g || e[44] !== O ? (U = BD(W9a.Provider, {
    value: g,
    children: O
  }), e[43] = g, e[44] = O, e[45] = U) : U = e[45], U;
}
function jlk(t) {
  const e = Ywt(35),
    {
      children: n,
      filter: i,
      shouldFilter: r,
      title: s,
      value: o,
      onValueChange: a,
      search: l,
      onSearchChange: c,
      open: u,
      defaultOpen: d,
      onOpenChange: h,
      contentStyle: p,
      surfaceStyle: f,
      style: g,
      onKeyDown: _,
      modal: b,
      onOpenChangeComplete: y
    } = t,
    S = r === void 0 ? !0 : r,
    k = s === void 0 ? "Command palette" : s,
    w = b === void 0 ? !0 : b;
  let T;
  e[0] !== w ? (T = w ? BD(K_e.Backdrop, {
    render: BD("div", {
      className: "ui-dialog-backdrop"
    })
  }) : null, e[0] = w, e[1] = T) : T = e[1];
  let I;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (I = Tlk(), e[2] = I) : I = e[2];
  const A = w ? !0 : void 0;
  let P;
  e[3] !== g ? (P = BD("div", {
    className: "ui-dialog",
    style: g
  }), e[3] = g, e[4] = P) : P = e[4];
  let M;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (M = Clk(), e[5] = M) : M = e[5];
  const N = !w && MKr.noBackdropHold;
  let O;
  e[6] !== f || e[7] !== N ? (O = [M, N, f], e[6] = f, e[7] = N, e[8] = O) : O = e[8];
  let U;
  e[9] !== n || e[10] !== p || e[11] !== i || e[12] !== _ || e[13] !== c || e[14] !== a || e[15] !== l || e[16] !== S || e[17] !== o ? (U = BD(JWp, {
    filter: i,
    shouldFilter: S,
    value: o,
    onValueChange: a,
    search: l,
    onSearchChange: c,
    onKeyDown: _,
    stylexStyles: p,
    children: n
  }), e[9] = n, e[10] = p, e[11] = i, e[12] = _, e[13] = c, e[14] = a, e[15] = l, e[16] = S, e[17] = o, e[18] = U) : U = e[18];
  let j;
  e[19] !== O || e[20] !== U || e[21] !== A || e[22] !== P || e[23] !== k ? (j = BD(K_e.Viewport, {
    stylexStyles: I,
    children: BD(K_e.Popup, {
      "aria-label": k,
      "aria-modal": A,
      "data-ui-dialog-root": "",
      render: P,
      size: "xxl",
      stylexStyles: O,
      children: U
    })
  }), e[19] = O, e[20] = U, e[21] = A, e[22] = P, e[23] = k, e[24] = j) : j = e[24];
  let $;
  e[25] !== j || e[26] !== T ? ($ = Jst(K_e.Portal, {
    children: [T, j]
  }), e[25] = j, e[26] = T, e[27] = $) : $ = e[27];
  let H;
  return e[28] !== d || e[29] !== w || e[30] !== h || e[31] !== y || e[32] !== u || e[33] !== $ ? (H = BD(K_e.Root, {
    open: u,
    defaultOpen: d,
    onOpenChange: h,
    onOpenChangeComplete: y,
    modal: w,
    children: $
  }), e[28] = d, e[29] = w, e[30] = h, e[31] = y, e[32] = u, e[33] = $, e[34] = H) : H = e[34], H;
}
function $lk(t) {
  const e = Ywt(7),
    {
      children: n,
      toolbar: i
    } = t;
  let r;
  e[0] !== n ? (r = BD("div", {
    className: "ui-1vgzuhk ui-so031l ui-1q0q8m5 ui-17fyfba",
    children: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = i != null && i !== !1 ? BD("div", {
    "data-component": "palette-header-toolbar",
    className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-ehausa ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l",
    children: i
  }) : null, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = Jst("div", {
    "data-component": "palette-header",
    className: "ui-2lah0s",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
function Hlk(t) {
  const e = Ywt(4),
    {
      value: n
    } = t,
    {
      store: i
    } = OGt("Palette.Root");
  let r, s;
  return e[0] !== i || e[1] !== n ? (r = () => {
    i.setState("search", n);
  }, s = [n, i], e[0] = i, e[1] = n, e[2] = r, e[3] = s) : (r = e[2], s = e[3]), jTn(r, s), null;
}
function Wlk({
  ref: t,
  leading: e,
  ...n
}) {
  "use no memo";

  const {
      store: i,
      inputId: r,
      listId: s,
      notifySearchInputChange: o,
      getControlledSearch: a,
      searchInputRef: l
    } = OGt("Palette.Input"),
    c = Zst(S => S.search, "Palette.Input"),
    u = Zst(S => S.orderedItemIds[i.getSelectedIndex()], "Palette.Input"),
    d = Zst(S => S.hasVisibleOption, "Palette.Input"),
    h = a(),
    p = h !== void 0 ? h : c,
    f = z9a(null),
    g = Xwt(S => {
      const k = S.target.value;
      i.setState("isKeyboardNav", !0), a() === void 0 && i.setState("search", k), o(k);
    }, [i, o, a]),
    _ = Xwt(() => {
      f.current?.focus();
    }, []),
    b = Xwt(S => {
      if ((S.metaKey || S.ctrlKey) && !S.shiftKey && !S.altKey) switch (S.key) {
        case "a":
          S.preventDefault(), S.nativeEvent.stopImmediatePropagation(), f.current?.select();
          break;
        case "c":
        case "v":
        case "x":
        case "z":
          S.nativeEvent.stopImmediatePropagation();
          break;
      }
    }, []),
    y = Xwt(S => {
      f.current = S, l.current = S, typeof t == "function" ? t(S) : t && (t.current = S);
    }, [t, l]);
  return Jst("div", {
    ...yn(Elk()),
    "data-component": "palette-input-row",
    onClick: _,
    children: [e != null ? BD("span", {
      ...yn(Ilk()),
      "data-component": "palette-input-leading",
      children: BD(yw, {
        iconButtonFrame: "content",
        iconButtonIconSize: "base",
        iconButtonSize: "md",
        iconSize: "base",
        children: e
      })
    }) : null, BD("input", {
      ref: y,
      id: r,
      ...yn(xlk()),
      "data-component": "palette-input",
      type: "text",
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-expanded": d,
      "aria-controls": s,
      "aria-activedescendant": u,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      value: p,
      onChange: g,
      ...n,
      onKeyDown: b
    })]
  });
}
function Glk(t) {
  t.preventDefault();
}
function qlk(t) {
  const e = Ywt(29);
  let n, i, r, s;
  e[0] !== t ? ({
    ref: r,
    children: n,
    maxHeight: s,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? tGp : s,
    {
      listInnerRef: a,
      listViewportRef: l,
      listId: c
    } = OGt("Palette.List"),
    u = Zst(zlk, "Palette.List");
  let d;
  e[5] !== l ? (d = U => {
    l.current = U?.viewportElement ?? null;
  }, e[5] = l, e[6] = d) : d = e[6];
  const h = d;
  let p;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (p = yn(Rlk()), e[7] = p) : p = e[7];
  const f = p;
  let g;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (g = yn(Plk()), e[8] = g) : g = e[8];
  const _ = g;
  let b;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-b3r6kr ui-zpqnlu ui-uxw1ft"
  }, e[9] = b) : b = e[9];
  const y = b,
    [S, k] = klk(null);
  let w;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (w = yn(Alk()), e[10] = w) : w = e[10];
  const T = u ? "listbox" : void 0,
    I = u ? "Results" : void 0;
  let A;
  e[11] !== n || e[12] !== a ? (A = BD("div", {
    ref: a,
    className: _.className,
    style: _.style,
    "data-component": "palette-list-content",
    children: n
  }), e[11] = n, e[12] = a, e[13] = A) : A = e[13];
  let P;
  e[14] !== c || e[15] !== o || e[16] !== h || e[17] !== T || e[18] !== I || e[19] !== A ? (P = BD(Uf, {
    ref: h,
    viewportClassName: f.className,
    viewportTabIndex: -1,
    viewportId: c,
    viewportRole: T,
    viewportAriaLabel: I,
    maxHeight: o,
    topFadeSize: W0e,
    bottomFadeSize: W0e,
    scrollPadding: W0e,
    children: A
  }), e[14] = c, e[15] = o, e[16] = h, e[17] = T, e[18] = I, e[19] = A, e[20] = P) : P = e[20];
  let M;
  e[21] !== i || e[22] !== r || e[23] !== P ? (M = BD("div", {
    ref: r,
    ...w,
    "data-component": "palette-list",
    onMouseDown: Glk,
    ...i,
    children: P
  }), e[21] = i, e[22] = r, e[23] = P, e[24] = M) : M = e[24];
  let N;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (N = BD("div", {
    ref: k,
    className: y.className,
    style: y.style,
    "aria-atomic": "true",
    "aria-live": "polite",
    role: "status"
  }), e[25] = N) : N = e[25];
  let O;
  return e[26] !== S || e[27] !== M ? (O = Jst(Y9a.Provider, {
    value: S,
    children: [M, N]
  }), e[26] = S, e[27] = M, e[28] = O) : O = e[28], O;
}
function zlk(t) {
  return t.hasVisibleOption;
}
function Vlk({
  ref: t,
  onMouseDown: e,
  onKeyDown: n,
  onSelect: i,
  value: r,
  keywords: s,
  disabled: o,
  disablePointerHighlight: a,
  leading: l,
  trailing: c,
  children: u,
  ...d
}) {
  const h = l != null || c != null,
    p = h ? BD(f2e, {
      leading: l,
      trailing: c,
      children: u
    }) : u,
    f = V9a(),
    g = z9a(null),
    _ = QWp(K9a),
    b = clk(),
    {
      registerValue: y,
      registerItem: S,
      shouldFilter: k,
      store: w,
      itemRefs: T
    } = OGt("Palette.Item"),
    I = z9a(r ?? "");
  jTn(() => {
    if (r !== void 0) {
      I.current = r, y(f, r, s), g.current?.setAttribute(q9a, r);
      return;
    }
    const $ = g.current;
    if ($ && $.style.display !== "none") {
      const H = $.textContent?.trim() ?? "";
      I.current = H, y(f, H, s), $.setAttribute(q9a, H);
    } else y(f, I.current, s);
  }, [f, r, s, y]), jTn(() => S({
    id: f,
    groupId: b?.id,
    disabled: o,
    forceMount: b?.forceMount
  }), [f, b?.id, b?.forceMount, o, S]);
  const A = Xwt($ => {
      g.current = $, $ ? T.current.set(f, $) : T.current.delete(f), typeof t == "function" ? t($) : t && (t.current = $);
    }, [f, t, T]),
    P = Zst($ => b?.forceMount || !k() || !$.search ? !0 : ($.filtered.items.get(f) ?? 0) > 0, "Palette.Item"),
    M = Zst($ => $.value === I.current, "Palette.Item"),
    N = !a,
    O = Xwt(() => {
      N && !o && w.snapshot().value !== I.current && (w.markUserHighlightChange(), w.setState("value", I.current, !0));
    }, [o, N, w]),
    U = Xwt(() => {
      o || (w.snapshot().value !== I.current && w.markUserHighlightChange(), w.setState("value", I.current, !0), i?.(I.current));
    }, [o, i, w]),
    j = Xwt($ => {
      n?.($), !($.defaultPrevented || o) && $.key === " " && ($.preventDefault(), w.setState("value", I.current, !0), i?.(I.current));
    }, [o, n, i, w]);
  return P ? BD("div", {
    ref: A,
    id: f,
    ...yn(Mlk({
      disabled: !!o,
      hoverEnabled: !_ && N,
      selected: M,
      slotted: h
    })),
    role: "option",
    tabIndex: -1,
    "aria-selected": M,
    "aria-disabled": o,
    onMouseDown: e,
    onPointerMove: O,
    onClick: U,
    onKeyDown: j,
    ...d,
    "data-component": "palette-item",
    children: p
  }) : BD("div", {
    ref: A,
    id: f,
    className: "ui-1s85apg",
    "aria-hidden": "true",
    children: p
  });
}
function Klk(t) {
  const e = Ywt(44),
    {
      heading: n,
      children: i,
      forceMount: r,
      disabled: s,
      isLoading: o
    } = t,
    a = s === void 0 ? !1 : s,
    l = o === void 0 ? !1 : o,
    c = V9a(),
    u = V9a(),
    {
      registerGroup: d,
      shouldFilter: h,
      notifyGroupLoading: p,
      notifyGroupForceMount: f
    } = OGt("Palette.Section"),
    g = !a && l,
    _ = !a && !!r;
  let b, y;
  e[0] !== c || e[1] !== d ? (b = () => d(c), y = [c, d], e[0] = c, e[1] = d, e[2] = b, e[3] = y) : (b = e[2], y = e[3]), jTn(b, y);
  let S, k;
  e[4] !== g || e[5] !== c || e[6] !== p ? (S = () => (p(c, g), () => p(c, !1)), k = [c, g, p], e[4] = g, e[5] = c, e[6] = p, e[7] = S, e[8] = k) : (S = e[7], k = e[8]), jTn(S, k);
  let w, T;
  e[9] !== _ || e[10] !== c || e[11] !== f ? (w = () => (f(c, _), () => f(c, !1)), T = [c, _, f], e[9] = _, e[10] = c, e[11] = f, e[12] = w, e[13] = T) : (w = e[12], T = e[13]), jTn(w, T);
  let I;
  e[14] !== a || e[15] !== _ || e[16] !== c || e[17] !== h ? (I = ie => a ? !1 : _ || !h() || !ie.search ? !0 : ie.filtered.groups.has(c), e[14] = a, e[15] = _, e[16] = c, e[17] = h, e[18] = I) : I = e[18];
  const A = Zst(I, "Palette.Section"),
    P = g || A;
  let M;
  e[19] !== r || e[20] !== c ? (M = {
    id: c,
    forceMount: r
  }, e[19] = r, e[20] = c, e[21] = M) : M = e[21];
  const N = M;
  let O;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (O = yn(Llk()), e[22] = O) : O = e[22];
  const U = O;
  let j;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (j = yn(Nlk()), e[23] = j) : j = e[23];
  const $ = j;
  let H;
  e[24] !== P ? (H = yn(Dlk(!P)), e[24] = P, e[25] = H) : H = e[25];
  const W = g || void 0,
    z = !P,
    K = !P || void 0;
  let G;
  e[26] !== g || e[27] !== n || e[28] !== u ? (G = n && Jst("div", {
    id: u,
    "data-component": "palette-section-heading",
    className: U.className,
    style: U.style,
    "aria-hidden": g ? void 0 : !0,
    "aria-live": g ? "polite" : void 0,
    role: g ? "status" : void 0,
    children: [BD("span", {
      children: n
    }), g ? BD(Ig, {
      indeterminate: !0,
      "aria-label": "Loading",
      size: "xs",
      variant: "ring"
    }) : null]
  }), e[26] = g, e[27] = n, e[28] = u, e[29] = G) : G = e[29];
  const Y = n ? u : void 0,
    Q = a ? null : i;
  let X;
  e[30] !== Y || e[31] !== Q ? (X = BD("div", {
    className: $.className,
    style: $.style,
    "data-component": "palette-section-items",
    role: "group",
    "aria-labelledby": Y,
    children: Q
  }), e[30] = Y, e[31] = Q, e[32] = X) : X = e[32];
  let ee;
  e[33] !== n || e[34] !== H || e[35] !== W || e[36] !== z || e[37] !== K || e[38] !== G || e[39] !== X ? (ee = Jst("div", {
    ...H,
    "data-component": "palette-section",
    role: "presentation",
    "data-loading": W,
    "data-value": n,
    hidden: z,
    "aria-hidden": K,
    children: [G, X]
  }), e[33] = n, e[34] = H, e[35] = W, e[36] = z, e[37] = K, e[38] = G, e[39] = X, e[40] = ee) : ee = e[40];
  let te;
  return e[41] !== N || e[42] !== ee ? (te = BD(G9a.Provider, {
    value: N,
    children: ee
  }), e[41] = N, e[42] = ee, e[43] = te) : te = e[43], te;
}
function Ylk(t) {
  const e = Ywt(19),
    {
      announcement: n,
      children: i
    } = t,
    r = QWp(Y9a),
    s = Zst(Xlk, "Palette.Empty");
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(Olk()), e[0] = o) : o = e[0];
  const a = o;
  if (!s) return null;
  if (!r) {
    let d;
    return e[1] !== i ? (d = BD("div", {
      ...a,
      "aria-atomic": "true",
      "aria-live": "polite",
      "data-component": "palette-empty",
      role: "status",
      children: i
    }), e[1] = i, e[2] = d) : d = e[2], d;
  }
  if (n !== void 0) {
    let d;
    e[3] !== i ? (d = BD("div", {
      ...a,
      "data-component": "palette-empty",
      children: i
    }), e[3] = i, e[4] = d) : d = e[4];
    let h;
    e[5] !== n || e[6] !== r ? (h = ZWp(n, r), e[5] = n, e[6] = r, e[7] = h) : h = e[7];
    let p;
    return e[8] !== d || e[9] !== h ? (p = Jst(YWp, {
      children: [d, h]
    }), e[8] = d, e[9] = h, e[10] = p) : p = e[10], p;
  }
  let l;
  e[11] !== i ? (l = BD("div", {
    ...a,
    "data-component": "palette-empty",
    "aria-hidden": "true",
    children: i
  }), e[11] = i, e[12] = l) : l = e[12];
  let c;
  e[13] !== i || e[14] !== r ? (c = ZWp(i, r), e[13] = i, e[14] = r, e[15] = c) : c = e[15];
  let u;
  return e[16] !== l || e[17] !== c ? (u = Jst(YWp, {
    children: [l, c]
  }), e[16] = l, e[17] = c, e[18] = u) : u = e[18], u;
}
function Xlk(t) {
  return !t.hasVisibleOption && !t.isSectionLoading;
}
function Qlk(t) {
  const e = Ywt(6),
    {
      children: n
    } = t,
    i = typeof n == "string" ? n : void 0;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(Flk()), e[0] = r) : r = e[0];
  let s;
  e[1] !== n || e[2] !== i ? (s = i !== void 0 ? BD(yWe, {
    chipColor: "tertiary",
    shortcut: i,
    size: "sm"
  }) : n, e[1] = n, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== s ? (o = BD("span", {
    "aria-hidden": "true",
    ...r,
    "data-component": "palette-shortcut",
    children: s
  }), e[4] = s, e[5] = o) : o = e[5], o;
}
var K9a,
  Y9a,
  eGp,
  tGp,
  MKr,
  DKr,
  NKr,
  $Tn,
  jSi,
  nGp,
  iGp,
  Rp,
  Zlk = L({
    "Palette.js"() {
      "use strict";

      E(), Za(), F1n(), $8(), Lrt(), KWp(), P$p(), uR(), y2(), spi(), N0t(), jpi(), K9a = XWp(!1), Y9a = XWp(null), eGp = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kzqmXN: "ui-h8yej3",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-11wthnw",
          kMwMTN: "ui-1wd3ewq",
          kWkggS: "ui-f1vpex",
          kaIpWk: "ui-1828qc5",
          $$css: !0
        }
      }, tGp = 400, MKr = {
        viewport: {
          kGNEyG: "ui-1cy8zhl",
          kmVPX3: "ui-1717udv",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        root: {
          kVAEAm: "ui-1n2onr6",
          kmuXW: "ui-2lah0s",
          keoZOQ: "ui-188vntt",
          kaIpWk: "ui-1828qc5",
          kMzoRj: "ui-c342km",
          ksu8eU: "ui-ng3xce",
          k3nNDw: "ui-1dp6rp6",
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-11gisft ui-lyzjhp",
          kskxy: "ui-12ajvvl",
          kfzvcC: "ui-67bb7w",
          k1ekBW: "ui-13b0p5u",
          k3aq6I: "ui-1c071of ui-1ynp5j9 ui-1d2lqzt",
          kSiTet: "ui-1hc1fzr ui-1hw7zpd ui-iyypsa",
          kMeerF: "ui-1k57tk5 ui-1l9t207",
          k3XXqK: "ui-1t137rt ui-hlp2gg",
          $$css: !0
        },
        noBackdropHold: {
          kKVMdj: "ui-1a5igra",
          $$css: !0
        }
      }, DKr = {
        wrapper: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1yraood",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1jpuwqu",
          kOIVth: "ui-xhr3t",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kZKoxP: "ui-5yr21d",
          kkrTdU: "ui-1ed109x",
          $$css: !0
        },
        leading: {
          k1xSpc: "ui-3nfvp2",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-1q5geii",
          k71WvV: "ui-fkde4u",
          kMwMTN: "ui-1mh7f6w",
          $$css: !0
        },
        input: {
          kUk6DE: "ui-98rzlu",
          kZKoxP: "ui-1e94bgo",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kMv6JI: "ui-jb2p0i",
          kMwMTN: "ui-1wd3ewq",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          "--cursor-placeholder-opacity": "ui-16z7ny8",
          k8Qsv1: "ui-ltfok3",
          kkrTdU: "ui-1ed109x ui-1s07b3s",
          kSiTet: "ui-1hc1fzr ui-ijokvz",
          $$css: !0
        }
      }, NKr = {
        root: {
          kfzvcC: "ui-67bb7w",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kAzted: "ui-2lwn1j",
          $$css: !0
        },
        viewport: {
          kLKAdn: "ui-uve7l6",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-1lfpczk",
          $$css: !0
        },
        sizer: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1jlwbde",
          $$css: !0
        }
      }, $Tn = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1dbef6d",
          kLKAdn: "ui-uve7l6",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-yab65l",
          kAzted: "ui-phwom3",
          kaIpWk: "ui-1m7fhj7",
          kMwMTN: "ui-19aaqeu",
          kkrTdU: "ui-1ypdohk",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kfSwDN: "ui-87ps6o",
          kCygrm: "ui-b5mbof",
          kpMQ02: "ui-8g9dqa",
          $$css: !0
        },
        slotted: {
          kOIVth: "ui-xhr3t",
          $$css: !0
        },
        selected: {
          kWkggS: "ui-flfp0o",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        disabled: {
          kfzvcC: "ui-47corl",
          kSiTet: "ui-byyjgo",
          $$css: !0
        },
        hoverEnabled: {
          kWkggS: "ui-jbqb8w ui-qjnua1",
          kMwMTN: "ui-19aaqeu ui-7gh5u8",
          $$css: !0
        }
      }, jSi = {
        root: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-xhr3t",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        rootHidden: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        },
        items: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        },
        heading: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kAzted: "ui-pwgvza",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-yab65l",
          k63SB2: "ui-20ajya",
          kMwMTN: "ui-4b2ntj",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        }
      }, nGp = {
        root: {
          kLKAdn: "ui-1avjwpx",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-ab0n8b",
          kE3dHu: "ui-1uhho1l",
          k9WMMc: "ui-2b8uid",
          kGuDYH: "ui-11wthnw",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        }
      }, iGp = {
        root: {
          koQZXg: "ui-8x9d4c",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        }
      }, Rp = Object.assign(JWp, {
        Dialog: jlk,
        Header: $lk,
        Input: Wlk,
        List: qlk,
        Item: Vlk,
        Section: Klk,
        Empty: Ylk,
        Shortcut: Qlk
      });
    }
  });
function Qwt({
  count: t,
  label: e,
  pluralLabel: n
}) {
  const i = n !== void 0,
    r = i && t !== void 0 && t !== 1 ? n : e,
    s = t !== void 0 && !(i && t === 1) ? t : void 0;
  return {
    label: r,
    count: s,
    ariaLabel: s === void 0 ? r : `${r} ${s}`
  };
}
var Jlk = L({
  "pill-count.js"() {
    "use strict";

    E();
  }
});
function eck(t, e) {
  return t === e || t.endsWith(`.${e}`);
}