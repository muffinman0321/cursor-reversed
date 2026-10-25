function n4S(t) {
  const e = gCn(43);
  let n, i, r, s;
  e[0] !== t ? ({
    "aria-label": n,
    children: i,
    ref: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const {
      inputRef: o
    } = Hne("SubMenuSearchContent"),
    {
      contentType: a,
      isParentRootOpen: l,
      isSubmenuOpen: c,
      parent: u,
      returnFocusOnClose: d
    } = dyi("SubMenuSearchContent"),
    {
      contentId: h,
      contentRef: p,
      handleKeyDown: f,
      open: g
    } = hAp();
  if (a !== "search") throw new Error('SearchMenu.SubMenuSearchContent requires SearchMenu.SubMenu contentType="search"');
  const _ = xD();
  let b;
  e[5] !== p || e[6] !== s ? (b = [p, s], e[5] = p, e[6] = s, e[7] = b) : b = e[7];
  const y = H6(b),
    S = mAp(),
    [k, w] = XFS(null);
  let T, I;
  e[8] !== o || e[9] !== l || e[10] !== c || e[11] !== g ? (T = () => {
    if (!g) return;
    const K = requestAnimationFrame(() => {
      l() && c() && o.current?.isConnected && o.current.focus({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(K);
  }, I = [o, l, c, g], e[8] = o, e[9] = l, e[10] = c, e[11] = g, e[12] = T, e[13] = I) : (T = e[12], I = e[13]), hNa(T, I);
  let A;
  e[14] !== n || e[15] !== h ? (A = {
    ariaLabel: n,
    listId: h
  }, e[14] = n, e[15] = h, e[16] = A) : A = e[16];
  let P;
  e[17] !== i || e[18] !== k ? (P = sFe(SGr.Provider, {
    value: k,
    children: i
  }), e[17] = i, e[18] = k, e[19] = P) : P = e[19];
  let M;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (M = sFe(pAp, {
    ref: w
  }), e[20] = M) : M = e[20];
  let N;
  e[21] !== A || e[22] !== P ? (N = dAp(yGr.Provider, {
    value: A,
    children: [P, M]
  }), e[21] = A, e[22] = P, e[23] = N) : N = e[23];
  const O = N,
    U = u7r[_],
    j = u === "menu" ? void 0 : !1;
  let $;
  e[24] !== u || e[25] !== d ? ($ = u === "menu" && d !== void 0 ? {
    returnFocus: d
  } : void 0, e[24] = u, e[25] = d, e[26] = $) : $ = e[26];
  let H;
  e[27] !== n || e[28] !== O || e[29] !== u ? (H = u === "menu" ? O : sFe(ayi, {
    "aria-label": n,
    finalFocus: !1,
    render: sFe("div", {
      role: "presentation",
      style: {
        display: "contents"
      }
    }),
    ...Kxp(),
    children: O
  }), e[27] = n, e[28] = O, e[29] = u, e[30] = H) : H = e[30];
  let W;
  e[31] !== n || e[32] !== f || e[33] !== y || e[34] !== r || e[35] !== $ || e[36] !== H || e[37] !== U || e[38] !== j ? (W = sFe(_ep, {
    ...r,
    ref: y,
    "aria-label": n,
    backdrop: !1,
    "data-component": "search-menu-popup",
    offset: mvi,
    onKeyDown: f,
    placement: U,
    popupRole: "presentation",
    returnFocus: j,
    submenu: $,
    children: H
  }), e[31] = n, e[32] = f, e[33] = y, e[34] = r, e[35] = $, e[36] = H, e[37] = U, e[38] = j, e[39] = W) : W = e[39];
  let z;
  return e[40] !== S || e[41] !== W ? (z = S(W), e[40] = S, e[41] = W, e[42] = z) : z = e[42], z;
}
var i4S = L({
  "search-menu-submenu.js"() {
    "use strict";

    E(), W6(), Xka(), yep(), iwa(), $Wt(), CGr(), rAp(), IGr(), Vj(), Ob(), xd(), j3a();
  }
});
import { jsx as Xy, jsxs as HWt, Fragment as pNa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nX } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isValidElement as fAp, useId as r4S, useRef as gAp, useState as vAp, useLayoutEffect as s4S } from "./react-runtime/react/esm-index-production.js";
function o4S(t) {
  const e = nX(7),
    {
      children: n,
      disabled: i,
      nativeButton: r
    } = t,
    {
      triggerRef: s
    } = Hne("Trigger");
  let o;
  e[0] !== s ? (o = u => {
    s.current = u;
  }, e[0] = s, e[1] = o) : o = e[1];
  const a = o;
  if (!fAp(n)) return n;
  const l = r ?? (typeof n.type == "string" ? n.type === "button" : !0);
  let c;
  return e[2] !== n || e[3] !== i || e[4] !== a || e[5] !== l ? (c = Xy(sGr, {
    disabled: i,
    nativeButton: l,
    ref: a,
    render: n
  }), e[2] = n, e[3] = i, e[4] = a, e[5] = l, e[6] = c) : c = e[6], c;
}
function a4S(t) {
  const e = nX(5),
    i = eL() ?? void 0;
  let r;
  e[0] !== t ? (r = Xy(l4S, {
    ...t
  }), e[0] = t, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = Xy(lGr, {
    container: i,
    children: r
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function l4S(t) {
  const e = nX(61),
    {
      children: n,
      "aria-label": i,
      placement: r,
      offset: s,
      width: o,
      minWidth: a,
      maxWidth: l,
      maxHeight: c,
      flip: u,
      surfaceStyle: d,
      ref: h
    } = t,
    p = r === void 0 ? "bottom-start" : r,
    f = s === void 0 ? 4 : s,
    g = u === void 0 ? !0 : u,
    {
      inputRef: _,
      isDismissClosing: b,
      isOpen: y,
      listRef: S,
      resolveFinalFocus: k
    } = Hne("Content");
  let w;
  e[0] !== b ? (w = b ? {
    "data-instant": "dismiss"
  } : {}, e[0] = b, e[1] = w) : w = e[1];
  const T = w,
    {
      zIndex: I,
      portalLayerStyles: A
    } = Zj("popover", !0),
    P = fWe(p, f, !1);
  let M;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (M = Hit(ZSt, Jhi, JSt), e[2] = M) : M = e[2];
  const N = M,
    O = r4S(),
    U = gAp(null);
  let j;
  e[3] !== h ? (j = [U, h], e[3] = h, e[4] = j) : j = e[4];
  const $ = H6(j);
  let H;
  e[5] !== _ || e[6] !== S ? (H = De => {
    const Re = _.current;
    return Re !== null ? De === "touch" ? U.current : Re : S.current ?? U.current;
  }, e[5] = _, e[6] = S, e[7] = H) : H = e[7];
  const W = H,
    [z, K] = vAp(null);
  let G;
  e[8] !== i || e[9] !== O ? (G = {
    ariaLabel: i,
    listId: O
  }, e[8] = i, e[9] = O, e[10] = G) : G = e[10];
  const Y = G,
    Q = o !== void 0,
    X = !Q && (a !== void 0 || l !== void 0);
  let ee;
  e[11] !== I ? (ee = yn(epi, I !== null && tpi(I - 1)), e[11] = I, e[12] = ee) : ee = e[12];
  let te;
  e[13] !== ee ? (te = Xy(cGr, {
    "data-component": "search-menu-backdrop",
    onMouseDown: c4S,
    ...ee
  }), e[13] = ee, e[14] = te) : te = e[14];
  const ie = P.align,
    re = P.alignOffset;
  let se;
  e[15] !== g || e[16] !== P.collisionAvoidance ? (se = g ? P.collisionAvoidance : {
    side: "none",
    align: "shift",
    fallbackAxisSide: "none"
  }, e[15] = g, e[16] = P.collisionAvoidance, e[17] = se) : se = e[17];
  const oe = N.className,
    le = P.positionMethod,
    ce = P.side,
    ae = P.sideOffset;
  let de;
  e[18] !== A ? (de = {
    ...N.style,
    ...A
  }, e[18] = A, e[19] = de) : de = e[19];
  const ue = y ? "Escape" : void 0;
  let pe;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (pe = Kxp(), e[20] = pe) : pe = e[20];
  let me;
  e[21] !== Q || e[22] !== X || e[23] !== b || e[24] !== c || e[25] !== l || e[26] !== a || e[27] !== d || e[28] !== o ? (me = yn(Qhi, ILr, Nca, pWe, o !== void 0 && Oca(o), X && jca, !Q && !X && Fca, a !== void 0 && Bca(a), l !== void 0 && Uca(l), c !== void 0 && $ca(c), d, b && PGr.dismissClosingPopup), e[21] = Q, e[22] = X, e[23] = b, e[24] = c, e[25] = l, e[26] = a, e[27] = d, e[28] = o, e[29] = me) : me = e[29];
  let fe;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (fe = yn(Lca), e[30] = fe) : fe = e[30];
  let be;
  e[31] !== n ? (be = Xy("div", {
    "data-component": "menu-popup-content",
    ...fe,
    children: Xy(yw, {
      children: n
    })
  }), e[31] = n, e[32] = be) : be = e[32];
  let ge;
  e[33] !== z || e[34] !== be ? (ge = Xy(SGr.Provider, {
    value: z,
    children: be
  }), e[33] = z, e[34] = be, e[35] = ge) : ge = e[35];
  let _e;
  e[36] !== Y || e[37] !== ge ? (_e = Xy(yGr.Provider, {
    value: Y,
    children: ge
  }), e[36] = Y, e[37] = ge, e[38] = _e) : _e = e[38];
  let Ee;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (Ee = Xy(pAp, {
    ref: K
  }), e[39] = Ee) : Ee = e[39];
  let ye;
  e[40] !== i || e[41] !== T || e[42] !== $ || e[43] !== k || e[44] !== W || e[45] !== ue || e[46] !== me || e[47] !== _e ? (ye = HWt(ayi, {
    ref: $,
    "aria-label": i,
    "data-block-global-shortcuts": ue,
    "data-component": "search-menu-popup",
    ...T,
    initialFocus: W,
    finalFocus: k,
    ...J3a,
    ...pe,
    ...me,
    children: [_e, Ee]
  }), e[40] = i, e[41] = T, e[42] = $, e[43] = k, e[44] = W, e[45] = ue, e[46] = me, e[47] = _e, e[48] = ye) : ye = e[48];
  let Te;
  e[49] !== P.align || e[50] !== P.alignOffset || e[51] !== P.positionMethod || e[52] !== P.side || e[53] !== P.sideOffset || e[54] !== se || e[55] !== de || e[56] !== ye ? (Te = Xy(uGr, {
    align: ie,
    alignOffset: re,
    collisionAvoidance: se,
    collisionPadding: 12,
    className: oe,
    "data-component": "search-menu-positioner",
    positionMethod: le,
    side: ce,
    sideOffset: ae,
    style: de,
    children: ye
  }), e[49] = P.align, e[50] = P.alignOffset, e[51] = P.positionMethod, e[52] = P.side, e[53] = P.sideOffset, e[54] = se, e[55] = de, e[56] = ye, e[57] = Te) : Te = e[57];
  let Ce;
  return e[58] !== te || e[59] !== Te ? (Ce = HWt(pNa, {
    children: [te, Te]
  }), e[58] = te, e[59] = Te, e[60] = Ce) : Ce = e[60], Ce;
}
function c4S(t) {
  return t.preventDefault();
}
function u4S(t) {
  const e = t.ownerDocument.defaultView;
  e !== null && (Object.getOwnPropertyDescriptor(e.HTMLInputElement.prototype, "value")?.set?.call(t, ""), t.dispatchEvent(new e.Event("input", {
    bubbles: !0
  })));
}
function d4S(t, e, n, i) {
  if (t.key === "Escape" && !t.nativeEvent.isComposing && !t.metaKey && !t.ctrlKey && !t.altKey && !t.shiftKey && t.currentTarget.value !== "") {
    t.preventBaseUIHandler(), t.preventDefault(), t.stopPropagation(), u4S(t.currentTarget);
    return;
  }
  if (t.key === " " && !t.nativeEvent.isComposing && !t.metaKey && !t.ctrlKey && !t.altKey && n()) {
    t.preventDefault(), t.stopPropagation();
    return;
  }
  const r = i === "rtl" ? "ArrowLeft" : "ArrowRight";
  if (t.key === "Enter" && e()) {
    t.preventDefault(), t.stopPropagation();
    return;
  }
  if (t.key === r) {
    const s = t.currentTarget,
      o = s.value.length;
    if (s.selectionStart === o && s.selectionEnd === o && e()) {
      t.preventDefault(), t.stopPropagation();
      return;
    }
  }
  TAp.has(t.key) || t.metaKey || t.ctrlKey || t.altKey || t.stopPropagation();
}
function h4S(t, {
  direction: e,
  openHighlightedSubmenu: n,
  toggleHighlighted: i
}) {
  if (t.target !== t.currentTarget || t.metaKey || t.ctrlKey || t.altKey || t.shiftKey) return;
  const r = e === "rtl" ? "ArrowLeft" : "ArrowRight";
  ((t.key === "Enter" || t.key === r) && n() || t.key === " " && i()) && (t.preventBaseUIHandler(), t.preventDefault(), t.stopPropagation());
}
function _Ap(t, e) {
  return t.selectionStart === e && t.selectionEnd === e;
}
function p4S(t, e) {
  if (t.key === "Enter" && (t.nativeEvent.isComposing || t.nativeEvent.keyCode === 229)) {
    t.nativeEvent.stopImmediatePropagation(), t.stopPropagation();
    return;
  }
  if (t.altKey || t.ctrlKey || t.metaKey || t.nativeEvent.isComposing || !EAp.has(t.key)) return;
  const n = t.currentTarget;
  if (n.value.length === 0) return;
  const i = e === "rtl" ? "ArrowRight" : "ArrowLeft",
    r = e === "rtl" ? "ArrowLeft" : "ArrowRight",
    s = e === "rtl" ? n.value.length : 0;
  t.key === i && _Ap(n, s) || t.key === r && _Ap(n, n.value.length) || (t.nativeEvent.stopImmediatePropagation(), t.stopPropagation());
}
function m4S({
  placeholder: t = "Search\u2026",
  leading: e = Xy($t, {
    name: "search",
    "aria-hidden": !0
  }),
  "aria-label": n,
  ref: i
}) {
  const r = xD(),
    {
      inputRef: s,
      openHighlightedSubmenu: o,
      requestRootDismissFromTab: a,
      toggleHighlighted: l
    } = Hne("Input"),
    c = H6([s, i]);
  return Xy("div", {
    "data-component": "search-menu-input",
    ...yn(Wca),
    children: Xy(Qep, {
      leading: e,
      scope: "search-menu-input",
      children: Xy(rGr, {
        ref: c,
        "aria-label": n ?? "Search menu items",
        onKeyDown: u => {
          if (u.key === "Tab") {
            a(u.nativeEvent);
            return;
          }
          d4S(u, o, l, r);
        },
        placeholder: t,
        render: Xy(Fu.Input, {
          autoComplete: "off",
          onKeyDownCapture: u => p4S(u, r)
        })
      })
    })
  });
}
function f4S(t) {
  const e = nX(24),
    {
      children: n,
      footer: i
    } = t,
    {
      ariaLabel: r,
      listId: s
    } = lFS("List"),
    o = xD(),
    {
      catalog: a,
      hasFilterableCatalog: l,
      listRef: c,
      openHighlightedSubmenu: u,
      toggleHighlighted: d,
      virtualization: h
    } = Hne("List");
  if (h !== null && typeof n != "function") throw new Error("SearchMenu virtualization requires function children in SearchMenu.List");
  let p;
  if (typeof n == "function" && h !== null) e: switch (a.type) {
    case "flat":
      {
        let y;
        e[0] !== n ? (y = Xy(v4S, {
          children: n
        }), e[0] = n, e[1] = y) : y = e[1], p = y;
        break e;
      }
    case "grouped":
      {
        const y = fAp(i) && i.type === SAp ? i.props.group.id : void 0;
        let S;
        e[2] !== n || e[3] !== y ? (S = Xy(b4S, {
          footerGroupId: y,
          children: n
        }), e[2] = n, e[3] = y, e[4] = S) : S = e[4], p = S;
        break e;
      }
    default:
      p = a;
  } else if (typeof n == "function") {
    let y;
    e[5] !== n ? (y = Xy(bAp, {
      children: Xy(uCn, {
        children: n
      })
    }), e[5] = n, e[6] = y) : y = e[6], p = y;
  } else {
    let y;
    e[7] !== n ? (y = Xy(bAp, {
      children: n
    }), e[7] = n, e[8] = y) : y = e[8], p = y;
  }
  let f;
  e[9] !== p || e[10] !== n || e[11] !== i || e[12] !== l ? (f = l && typeof n != "function" ? HWt(yAp, {
    children: [p, i]
  }) : HWt(pNa, {
    children: [typeof n == "function" ? Xy(kGr.Provider, {
      value: null,
      children: p
    }) : p, l && i != null ? Xy(yAp, {
      children: i
    }) : i]
  }), e[9] = p, e[10] = n, e[11] = i, e[12] = l, e[13] = f) : f = e[13];
  const g = f;
  let _;
  e[14] !== o || e[15] !== u || e[16] !== d ? (_ = y => {
    h4S(y, {
      direction: o,
      openHighlightedSubmenu: u,
      toggleHighlighted: d
    });
  }, e[14] = o, e[15] = u, e[16] = d, e[17] = _) : _ = e[17];
  let b;
  return e[18] !== r || e[19] !== g || e[20] !== s || e[21] !== c || e[22] !== _ ? (b = Xy(fFS, {
    children: Xy(oyi, {
      ref: c,
      "aria-label": r,
      "data-component": "search-menu-list",
      id: s,
      onKeyDown: _,
      className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-s83m0k ui-2lwn1j ui-1k57tk5 ui-1t137rt",
      children: g
    })
  }), e[18] = r, e[19] = g, e[20] = s, e[21] = c, e[22] = _, e[23] = b) : b = e[23], b;
}
function bAp(t) {
  const e = nX(8),
    {
      children: n
    } = t,
    i = gAp(null),
    [r, s] = vAp(!0);
  let o, a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    const h = i.current;
    if (h === null) return;
    const p = () => {
      s(h.childElementCount > 0);
    };
    p();
    const f = new MutationObserver(p);
    return f.observe(h, {
      childList: !0
    }), () => f.disconnect();
  }, a = [], e[0] = o, e[1] = a) : (o = e[0], a = e[1]), s4S(o, a);
  const l = !r;
  let c;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (c = yn(djt, Hca), e[2] = c) : c = e[2];
  let u;
  e[3] !== n ? (u = Xy("div", {
    ref: i,
    "data-component": "search-menu-scroll-content",
    ...c,
    children: n
  }), e[3] = n, e[4] = u) : u = e[4];
  let d;
  return e[5] !== l || e[6] !== u ? (d = Xy(lpi, {
    hidden: l,
    children: u
  }), e[5] = l, e[6] = u, e[7] = d) : d = e[7], d;
}
function g4S(t) {
  return typeof t == "object" && t !== null && "id" in t && typeof t.id == "string" && "items" in t && Array.isArray(t.items);
}
function yAp(t) {
  const e = nX(7),
    {
      children: n
    } = t,
    i = jWt(),
    {
      catalog: r
    } = Hne("List");
  let s;
  e: switch (r.type) {
    case "flat":
      {
        let l;
        e[0] !== i ? (l = new Set(i), e[0] = i, e[1] = l) : l = e[1], s = l;
        break e;
      }
    case "grouped":
      {
        let l;
        if (e[2] !== i) {
          l = new Set();
          for (const c of i) if (g4S(c)) for (const u of c.items) l.add(u);
          e[2] = i, e[3] = l;
        } else l = e[3];
        s = l;
        break e;
      }
    default:
      {
        const l = r;
        throw new Error(`Unsupported SearchMenu catalog: ${l}`);
      }
  }
  const o = s;
  let a;
  return e[4] !== n || e[5] !== o ? (a = Xy(kGr.Provider, {
    value: o,
    children: n
  }), e[4] = n, e[5] = o, e[6] = a) : a = e[6], a;
}
function v4S(t) {
  const e = nX(7),
    {
      children: n
    } = t,
    {
      virtualization: i,
      virtualizerRef: r
    } = Hne("List"),
    s = jWt();
  if (i === null) throw new Error("SearchMenu virtualized items require Root virtualization");
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(djt), e[0] = o) : o = e[0];
  const a = o;
  let l;
  return e[1] !== n || e[2] !== s || e[3] !== i.estimateSize || e[4] !== i.getItemKey || e[5] !== r ? (l = Xy(Fxp, {
    contentClassName: a.className,
    contentStyle: a.style,
    estimateSize: i.estimateSize,
    getItemKey: i.getItemKey,
    items: s,
    virtualizerRef: r,
    children: n
  }), e[1] = n, e[2] = s, e[3] = i.estimateSize, e[4] = i.getItemKey, e[5] = r, e[6] = l) : l = e[6], l;
}
function _4S(t) {
  const e = nX(7),
    {
      showDivider: n,
      title: i
    } = t;
  let r;
  e[0] !== n ? (r = n ? Xy(Qka, {
    hideWhenFirst: !1,
    scope: "search-menu"
  }) : null, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = i !== null ? Xy(OBr, {
    label: Xy("span", {
      ...yn(Zhi),
      children: Xy("span", {
        children: i
      })
    }),
    scope: "search-menu"
  }) : null, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = HWt("div", {
    "aria-hidden": "true",
    "data-component": "search-menu-virtualized-group-header",
    role: "presentation",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
function b4S(t) {
  const e = nX(13),
    {
      children: n,
      footerGroupId: i
    } = t,
    {
      catalog: r,
      virtualization: s,
      virtualizerRef: o
    } = Hne("List"),
    a = jWt();
  if (s === null) throw new Error("SearchMenu virtualized items require Root virtualization");
  if (r.type !== "grouped") throw new Error("SearchMenu grouped virtualized items require a grouped catalog");
  const l = s.getItemKey;
  let c;
  if (e[0] !== r.groups || e[1] !== a || e[2] !== i || e[3] !== l) {
    c = [];
    let f;
    if (e[5] !== r.groups) {
      f = new Map();
      for (const g of r.groups) f.set(g.id, g.title);
      e[5] = r.groups, e[6] = f;
    } else f = e[6];
    for (const g of a) {
      if (g.items.length === 0 || g.id === i) continue;
      const _ = f.get(g.id),
        b = {
          key: g.id,
          label: _
        },
        y = c.length === 0,
        S = _ !== void 0,
        k = S || !y;
      for (const [w, T] of g.items.entries()) c.push({
        group: b,
        item: T,
        key: l(T),
        before: k && w === 0 ? Xy(_4S, {
          showDivider: !y,
          title: S ? _ : null
        }) : void 0,
        beforeEstimateSize: k && w === 0 ? (S ? IAp : 0) + (y ? 0 : xAp) : void 0
      });
    }
    e[0] = r.groups, e[1] = a, e[2] = i, e[3] = l, e[4] = c;
  } else c = e[4];
  const u = c;
  let d;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (d = yn(djt), e[7] = d) : d = e[7];
  const h = d;
  let p;
  return e[8] !== n || e[9] !== u || e[10] !== s.estimateSize || e[11] !== o ? (p = Xy(Oxp, {
    contentClassName: h.className,
    contentStyle: h.style,
    estimateSize: s.estimateSize,
    rows: u,
    virtualizerRef: o,
    children: n
  }), e[8] = n, e[9] = u, e[10] = s.estimateSize, e[11] = o, e[12] = p) : p = e[12], p;
}
function y4S(t) {
  const e = nX(3),
    {
      children: n,
      group: i
    } = t;
  if (i !== void 0) {
    let r;
    return e[0] !== n || e[1] !== i ? (r = Xy(S4S, {
      group: i,
      children: n
    }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
  }
  return n;
}
function S4S(t) {
  const e = nX(5),
    {
      children: n,
      group: i
    } = t,
    r = RGr("ScrollArea", i);
  if (r.items.length === 0) return null;
  let s;
  e[0] !== n ? (s = Xy(uCn, {
    children: n
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  return e[2] !== r.items || e[3] !== s ? (o = Xy(UWt, {
    items: r.items,
    role: "presentation",
    children: s
  }), e[2] = r.items, e[3] = s, e[4] = o) : o = e[4], o;
}
function RGr(t, e, n) {
  const i = nX(3),
    {
      allowVirtualization: r
    } = n === void 0 ? {} : n,
    s = r === void 0 ? !1 : r,
    {
      catalog: o,
      virtualization: a
    } = Hne(t),
    l = jWt();
  if (!s && a !== null) throw new Error(`SearchMenu.${t} is not supported with virtualization; all groups render through the SearchMenu.List function child`);
  if (o.type !== "grouped" || !o.groups.includes(e)) throw new Error(`SearchMenu.${t} group must come from Root groups`);
  let c;
  return i[0] !== l || i[1] !== e ? (c = l.find(u => u.id === e.id) ?? {
    id: e.id,
    items: []
  }, i[0] = l, i[1] = e, i[2] = c) : c = i[2], c;
}
function SAp(t) {
  const e = nX(8),
    {
      children: n,
      group: i,
      ref: r
    } = t,
    {
      catalog: s,
      virtualization: o
    } = Hne("Footer");
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    allowVirtualization: !0
  }, e[0] = a) : a = e[0];
  const l = RGr("Footer", i, a);
  if (o !== null && s.type === "grouped" && s.groups.at(-1) !== i) throw new Error("SearchMenu.Footer group must be the last Root group with virtualization");
  if (l.items.length === 0) return null;
  const c = l.items;
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = yn(Gca, RLr), e[1] = u) : u = e[1];
  let d;
  e[2] !== n ? (d = Xy(uCn, {
    children: n
  }), e[2] = n, e[3] = d) : d = e[3];
  let h;
  return e[4] !== l.items || e[5] !== r || e[6] !== d ? (h = Xy(UWt, {
    ref: r,
    "data-component": "search-menu-footer",
    items: c,
    role: "presentation",
    ...u,
    children: d
  }), e[4] = l.items, e[5] = r, e[6] = d, e[7] = h) : h = e[7], h;
}
function k4S(t) {
  const e = nX(12),
    {
      children: n,
      group: i,
      title: r,
      trailing: s,
      ref: o
    } = t,
    a = RGr("Section", i);
  if (a.items.length === 0) return null;
  const l = r === void 0 ? i.title : r;
  let c;
  e[0] !== l || e[1] !== s ? (c = l != null && l !== !1 ? Xy(OBr, {
    label: Xy(lyi, {
      ...yn(Zhi),
      children: Xy("span", {
        children: l
      })
    }),
    scope: "search-menu",
    trailing: s
  }) : null, e[0] = l, e[1] = s, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (d = Xy(Qka, {
    scope: "search-menu"
  }), e[3] = d) : d = e[3];
  const h = a.items;
  let p;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (p = yn(RLr), e[4] = p) : p = e[4];
  let f;
  e[5] !== n ? (f = Xy(uCn, {
    children: n
  }), e[5] = n, e[6] = f) : f = e[6];
  let g;
  return e[7] !== a.items || e[8] !== u || e[9] !== o || e[10] !== f ? (g = HWt(pNa, {
    children: [d, HWt(UWt, {
      ref: o,
      "data-search-menu-section": !0,
      items: h,
      ...p,
      children: [u, f]
    })]
  }), e[7] = a.items, e[8] = u, e[9] = o, e[10] = f, e[11] = g) : g = e[11], g;
}
function w4S() {
  const t = nX(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Xy(Qka, {
    scope: "search-menu"
  }), t[0] = e) : e = t[0], e;
}
function C4S(t) {
  const e = nX(6),
    {
      children: n,
      trailing: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(Zhi), e[0] = r) : r = e[0];
  let s;
  e[1] !== n ? (s = Xy("span", {
    ...r,
    children: Xy("span", {
      children: n
    })
  }), e[1] = n, e[2] = s) : s = e[2];
  let o;
  return e[3] !== s || e[4] !== i ? (o = Xy(OBr, {
    label: s,
    scope: "search-menu",
    trailing: i
  }), e[3] = s, e[4] = i, e[5] = o) : o = e[5], o;
}
function kAp(t) {
  const e = nX(5),
    {
      children: n,
      ref: i
    } = t;
  let r;
  e[0] !== n ? (r = n != null && n !== !1 ? Xy("div", {
    "data-component": "search-menu-status-list",
    ...yn(djt),
    children: Xy("div", {
      "data-component": "search-menu-status-row",
      ...yn(wAp, npi, PGr.emptyStatus),
      children: Xy(f2e, {
        children: n
      })
    })
  }) : null, e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = Xy(U3a, {
    ref: i,
    "data-component": "search-menu-status",
    children: r
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function T4S(t) {
  const e = nX(4),
    {
      children: n,
      group: i,
      ref: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    allowVirtualization: !0
  }, e[0] = s) : s = e[0];
  const a = RGr("GroupEmptyState", i, s).items.length === 0 ? n : null;
  let l;
  return e[1] !== r || e[2] !== a ? (l = Xy(kAp, {
    ref: r,
    children: a
  }), e[1] = r, e[2] = a, e[3] = l) : l = e[3], l;
}
function E4S(t) {
  const e = nX(7),
    {
      children: n,
      ref: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(djt, Hca), e[0] = r) : r = e[0];
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = yn(CAp, npi, PGr.emptyStatus), e[1] = s) : s = e[1];
  let o;
  e[2] !== n ? (o = Xy("div", {
    "data-component": "search-menu-empty-row",
    ...s,
    children: Xy(f2e, {
      children: n
    })
  }), e[2] = n, e[3] = o) : o = e[3];
  let a;
  return e[4] !== i || e[5] !== o ? (a = Xy(gGr, {
    ref: i,
    "data-component": "search-menu-empty",
    ...r,
    children: o
  }), e[4] = i, e[5] = o, e[6] = a) : a = e[6], a;
}
var wAp,
  CAp,
  PGr,
  TAp,
  EAp,
  IAp,
  xAp,
  Ua,
  mNa = L({
    "SearchMenu.js"() {
      "use strict";

      E(), W6(), Za(), mWe(), d_e(), h_e(), uyi(), xhe(), Uhe(), cpi(), $xp(), itp(), Lrt(), Cep(), $Wt(), CGr(), rAp(), iNa(), VFS(), uAp(), i4S(), qIp(), gB(), rxp(), joe(), oxp(), uR(), j3a(), axp(), Vj(), WIp(), xd(), B3a(), YIp(), kxp(), H3a(), W3a(), A5S(), Sxp(), IGr(), wAp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, CAp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, PGr = {
        emptyStatus: {
          kkrTdU: "ui-t0e3qv",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        dismissClosingPopup: {
          kfzvcC: "ui-67bb7w",
          $$css: !0
        }
      }, TAp = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown", "Enter", "Tab", "Escape"]), EAp = new Set(["ArrowLeft", "ArrowRight", "Home", "End"]), IAp = 28, xAp = 13, Ua = {
        Root: UFS,
        Trigger: o4S,
        Content: a4S,
        Input: m4S,
        List: f4S,
        ScrollArea: y4S,
        Footer: SAp,
        Section: k4S,
        SectionDivider: w4S,
        SectionTitle: C4S,
        GroupEmptyState: T4S,
        Status: kAp,
        Item: wFS,
        ItemIndicator: nAp,
        ToggleItem: CFS,
        EmptyState: E4S,
        SubMenu: DFS,
        SubMenuTrigger: JFS,
        SubMenuContent: t4S,
        SubMenuSearchContent: n4S,
        MenuSubMenu: GFS
      };
    }
  });
import { jsx as JZ, jsxs as I4S, Fragment as x4S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mwt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function AAp(t) {
  return typeof t != "string" && "kind" in t;
}
function A4S(t, e) {
  const n = mwt(45),
    {
      displayConfiguration: i,
      contentConfiguration: r
    } = zS(),
    s = k3a();
  let o, a, l, c, u;
  if (n[0] !== s || n[1] !== r.hideAutoToggle || n[2] !== r.hideMaxToggle || n[3] !== r.hideMultiModelToggle || n[4] !== i || n[5] !== t) {
    o = wae(t);
    const T = o.length > 0;
    let I;
    n[11] !== r.hideAutoToggle || n[12] !== r.hideMaxToggle || n[13] !== r.hideMultiModelToggle || n[14] !== i || n[15] !== T ? (I = I3a({
      displayConfiguration: i,
      searching: T,
      effortFirstSubmenu: !0,
      hideAutoToggle: r.hideAutoToggle,
      hideMaxToggle: r.hideMaxToggle,
      hideMultiModelToggle: r.hideMultiModelToggle
    }), n[11] = r.hideAutoToggle, n[12] = r.hideMaxToggle, n[13] = r.hideMultiModelToggle, n[14] = i, n[15] = T, n[16] = I) : I = n[16];
    const {
      showAutoToggle: A,
      showMaxToggle: P,
      showMultiModelToggle: M,
      useLegacyAutoRow: N
    } = I;
    u = N;
    const O = U => wae(U).includes(o);
    a = A && s.visible && O(s.label), l = P && O(fNa), c = M && O(gNa), n[0] = s, n[1] = r.hideAutoToggle, n[2] = r.hideMaxToggle, n[3] = r.hideMultiModelToggle, n[4] = i, n[5] = t, n[6] = o, n[7] = a, n[8] = l, n[9] = c, n[10] = u;
  } else o = n[6], a = n[7], l = n[8], c = n[9], u = n[10];
  const d = c;
  let h;
  n[17] !== r.hideAutoToggle || n[18] !== i || n[19] !== o.length ? (h = o.length === 0 && gDa(i, r.hideAutoToggle), n[17] = r.hideAutoToggle, n[18] = i, n[19] = o.length, n[20] = h) : h = n[20];
  const p = h;
  let f;
  if (n[21] !== e || n[22] !== o) {
    let T;
    n[24] !== o ? (T = I => wae(I.label).includes(o), n[24] = o, n[25] = T) : T = n[25], f = e.filter(T).map(R4S), n[21] = e, n[22] = o, n[23] = f;
  } else f = n[23];
  const g = f;
  let _;
  n[26] !== a || n[27] !== l || n[28] !== d || n[29] !== u ? (_ = [], a && !u && _.push("auto"), l && _.push("max-mode"), d && _.push("multi-model"), n[26] = a, n[27] = l, n[28] = d, n[29] = u, n[30] = _) : _ = n[30];
  let b;
  n[31] !== g ? (b = {
    id: "host-controls",
    items: g
  }, n[31] = g, n[32] = b) : b = n[32];
  let y;
  n[33] !== a || n[34] !== u ? (y = {
    id: "legacy-auto",
    items: a && u ? ["auto"] : []
  }, n[33] = a, n[34] = u, n[35] = y) : y = n[35];
  let S;
  n[36] !== _ ? (S = {
    id: "toggles",
    items: _
  }, n[36] = _, n[37] = S) : S = n[37];
  let k;
  n[38] !== p ? (k = {
    id: "routed-model-view",
    items: p ? ["routed-model-view"] : []
  }, n[38] = p, n[39] = k) : k = n[39];
  let w;
  return n[40] !== b || n[41] !== y || n[42] !== S || n[43] !== k ? (w = [b, y, S, k], n[40] = b, n[41] = y, n[42] = S, n[43] = k, n[44] = w) : w = n[44], w;
}
function R4S(t) {
  return {
    kind: "host-control",
    control: t
  };
}
function P4S(t) {
  const e = mwt(2),
    {
      row: n
    } = t;
  let i;
  return e[0] !== n ? (i = JZ(Ua.ToggleItem, {
    value: n,
    checked: n.control.checked,
    onCheckedChange: n.control.onCheckedChange,
    children: n.control.label
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function M4S() {
  const t = mwt(15),
    e = k3a();
  let n;
  t[0] !== e.titleMarkdown ? (n = e.titleMarkdown === void 0 ? null : JZ(V6, {
    children: e.titleMarkdown
  }), t[0] = e.titleMarkdown, t[1] = n) : n = t[1];
  const i = n;
  if (e.setToLastNamedModel === !0) {
    let s;
    t[2] !== e.isDefaultAuto ? (s = e.isDefaultAuto ? JZ($t, {
      name: "check",
      size: "sm"
    }) : void 0, t[2] = e.isDefaultAuto, t[3] = s) : s = t[3];
    let o;
    return t[4] !== e.disabled || t[5] !== e.select || t[6] !== s || t[7] !== i ? (o = JZ(Ua.Item, {
      value: "auto",
      disabled: e.disabled,
      onSelect: e.select,
      trailing: s,
      children: i
    }), t[4] = e.disabled, t[5] = e.select, t[6] = s, t[7] = i, t[8] = o) : o = t[8], o;
  }
  let r;
  return t[9] !== e.checked || t[10] !== e.disabled || t[11] !== e.subtitle || t[12] !== e.toggle || t[13] !== i ? (r = JZ(Ua.ToggleItem, {
    value: "auto",
    checked: e.checked,
    disabled: e.disabled,
    onCheckedChange: e.toggle,
    description: e.subtitle,
    children: i
  }), t[9] = e.checked, t[10] = e.disabled, t[11] = e.subtitle, t[12] = e.toggle, t[13] = i, t[14] = r) : r = t[14], r;
}
function D4S() {
  const t = mwt(7),
    e = bIp();
  let n;
  t[0] !== e.tooltip ? (n = e.tooltip ? () => e.tooltip : void 0, t[0] = e.tooltip, t[1] = n) : n = t[1];
  let i;
  return t[2] !== e.checked || t[3] !== e.disabled || t[4] !== e.toggle || t[5] !== n ? (i = JZ(Ua.ToggleItem, {
    value: "max-mode",
    checked: e.checked,
    disabled: e.disabled,
    onCheckedChange: e.toggle,
    tooltip: n,
    children: fNa
  }), t[2] = e.checked, t[3] = e.disabled, t[4] = e.toggle, t[5] = n, t[6] = i) : i = t[6], i;
}
function N4S() {
  const t = mwt(7),
    e = SIp();
  let n;
  t[0] !== e.tooltip ? (n = e.tooltip ? () => e.tooltip : void 0, t[0] = e.tooltip, t[1] = n) : n = t[1];
  let i;
  return t[2] !== e.checked || t[3] !== e.disabled || t[4] !== e.toggle || t[5] !== n ? (i = JZ(Ua.ToggleItem, {
    value: "multi-model",
    checked: e.checked,
    disabled: e.disabled,
    onCheckedChange: e.toggle,
    tooltip: n,
    children: gNa
  }), t[2] = e.checked, t[3] = e.disabled, t[4] = e.toggle, t[5] = n, t[6] = i) : i = t[6], i;
}
function L4S(t) {
  const e = mwt(7),
    {
      onEnterRoutedModelView: n
    } = t,
    {
      enterRoutedModelView: i,
      onInteraction: r
    } = zS();
  let s;
  e[0] !== i || e[1] !== n || e[2] !== r ? (s = l => {
    l.preventDefault(), n?.(), i(), r?.({
      kind: "viewChanged",
      from: "named",
      to: "routed"
    });
  }, e[0] = i, e[1] = n, e[2] = r, e[3] = s) : s = e[3];
  let o;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = JZ($t, {
    name: "chevron-right",
    color: "tertiary"
  }), e[4] = o) : o = e[4];
  let a;
  return e[5] !== s ? (a = JZ(Ua.Item, {
    value: "routed-model-view",
    onSelect: s,
    trailing: o,
    children: RAp
  }), e[5] = s, e[6] = a) : a = e[6], a;
}
function O4S(t) {
  const e = mwt(22),
    {
      row: n
    } = t,
    {
      promotedSectionLayout: i,
      contentConfiguration: r
    } = zS(),
    {
      otherModelsExpanded: s,
      toggleOtherModelsExpanded: o,
      handleShowAllModels: a,
      handleAddModels: l
    } = y3a(r.onAddModels);
  if (n === "other-models") {
    let d;
    e[0] !== o ? (d = y => {
      y.preventDefault(), o();
    }, e[0] = o, e[1] = d) : d = e[1];
    const h = i?.otherModelsSectionUsageLabel,
      p = s ? "chevron-up" : "chevron-down";
    let f;
    e[2] !== p ? (f = JZ($t, {
      name: p,
      color: "tertiary"
    }), e[2] = p, e[3] = f) : f = e[3];
    let g;
    e[4] !== h || e[5] !== f ? (g = I4S(x4S, {
      children: [h, f]
    }), e[4] = h, e[5] = f, e[6] = g) : g = e[6];
    const _ = i?.otherModelsSectionTitle;
    let b;
    return e[7] !== n || e[8] !== d || e[9] !== g || e[10] !== _ ? (b = JZ(Ua.Item, {
      value: n,
      priority: "tertiary",
      onSelect: d,
      trailing: g,
      children: _
    }), e[7] = n, e[8] = d, e[9] = g, e[10] = _, e[11] = b) : b = e[11], b;
  }
  if (n === "show-all-models") {
    let d;
    e[12] !== a ? (d = p => {
      p.preventDefault(), a();
    }, e[12] = a, e[13] = d) : d = e[13];
    let h;
    return e[14] !== n || e[15] !== d ? (h = JZ(Ua.Item, {
      value: n,
      priority: "tertiary",
      onSelect: d,
      children: "Show all models\u2026"
    }), e[14] = n, e[15] = d, e[16] = h) : h = e[16], h;
  }
  let c;
  e[17] !== l ? (c = () => l?.(), e[17] = l, e[18] = c) : c = e[18];
  let u;
  return e[19] !== n || e[20] !== c ? (u = JZ(Ua.Item, {
    value: n,
    priority: "tertiary",
    onSelect: c,
    children: "Add Models"
  }), e[19] = n, e[20] = c, e[21] = u) : u = e[21], u;
}
function F4S(t) {
  const e = mwt(7),
    {
      row: n,
      onEnterRoutedModelView: i
    } = t;
  switch (n) {
    case "auto":
      {
        let r;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = JZ(M4S, {}), e[0] = r) : r = e[0], r;
      }
    case "max-mode":
      {
        let r;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = JZ(D4S, {}), e[1] = r) : r = e[1], r;
      }
    case "multi-model":
      {
        let r;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = JZ(N4S, {}), e[2] = r) : r = e[2], r;
      }
    case "routed-model-view":
      {
        let r;
        return e[3] !== i ? (r = JZ(L4S, {
          onEnterRoutedModelView: i
        }), e[3] = i, e[4] = r) : r = e[4], r;
      }
    case "other-models":
    case "show-all-models":
    case "add-models":
      {
        let r;
        return e[5] !== n ? (r = JZ(O4S, {
          row: n
        }), e[5] = n, e[6] = r) : r = e[6], r;
      }
    default:
      return n;
  }
}