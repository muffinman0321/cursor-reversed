function zVr(r) {
  const e = Sb(7),
    {
      children: a,
      disabled: s,
      nativeButton: l
    } = r,
    {
      triggerRef: u
    } = T1("Trigger");
  let p;
  e[0] !== u ? (p = i(_ => {
    u.current = _;
  }, "t1"), e[0] = u, e[1] = p) : p = e[1];
  const m = p;
  if (!_Xn(a)) return a;
  const b = l ?? (typeof a.type == "string" ? a.type === "button" : !0);
  let g;
  return e[2] !== a || e[3] !== s || e[4] !== m || e[5] !== b ? (g = Oo(xd.Trigger, {
    disabled: s,
    nativeButton: b,
    ref: m,
    render: a
  }), e[2] = a, e[3] = s, e[4] = m, e[5] = b, e[6] = g) : g = e[6], g;
}
i(zVr, "SearchMenuTrigger");
function BVr(r) {
  const e = Sb(5),
    s = a3() ?? void 0;
  let l;
  e[0] !== r ? (l = Oo(qVr, {
    ...r
  }), e[0] = r, e[1] = l) : l = e[1];
  let u;
  return e[2] !== s || e[3] !== l ? (u = Oo(xd.Portal, {
    container: s,
    children: l
  }), e[2] = s, e[3] = l, e[4] = u) : u = e[4], u;
}
i(BVr, "SearchMenuContent");
function qVr(r) {
  const e = Sb(61),
    {
      children: a,
      "aria-label": s,
      placement: l,
      offset: u,
      width: p,
      minWidth: m,
      maxWidth: b,
      maxHeight: g,
      flip: _,
      surfaceStyle: k,
      ref: x
    } = r,
    C = l === void 0 ? "bottom-start" : l,
    E = u === void 0 ? 4 : u,
    A = _ === void 0 ? !0 : _,
    {
      inputRef: $,
      isDismissClosing: I,
      isOpen: R,
      listRef: M,
      resolveFinalFocus: P
    } = T1("Content");
  let j;
  e[0] !== I ? (j = I ? {
    "data-instant": "dismiss"
  } : {}, e[0] = I, e[1] = j) : j = e[1];
  const L = j,
    {
      zIndex: z,
      portalLayerStyles: B
    } = o3("popover", !0),
    F = KP(C, E, !1);
  let q;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (q = $q(Obe, LDe, Ybe), e[2] = q) : q = e[2];
  const H = q,
    Z = myi(),
    V = vXn(null);
  let K;
  e[3] !== x ? (K = [V, x], e[3] = x, e[4] = K) : K = e[4];
  const X = ev(K);
  let J;
  e[5] !== $ || e[6] !== M ? (J = i(at => {
    const Me = $.current;
    return Me !== null ? at === "touch" ? V.current : Me : M.current ?? V.current;
  }, "t7"), e[5] = $, e[6] = M, e[7] = J) : J = e[7];
  const te = J,
    [ne, ie] = kXn(null);
  let W;
  e[8] !== s || e[9] !== Z ? (W = {
    ariaLabel: s,
    listId: Z
  }, e[8] = s, e[9] = Z, e[10] = W) : W = e[10];
  const oe = W,
    le = p !== void 0,
    Q = !le && (m !== void 0 || b !== void 0);
  let ce;
  e[11] !== z ? (ce = _n(pZt, z !== null && mZt(z - 1)), e[11] = z, e[12] = ce) : ce = e[12];
  let de;
  e[13] !== ce ? (de = Oo(xd.Backdrop, {
    "data-component": "search-menu-backdrop",
    onMouseDown: UVr,
    ...ce
  }), e[13] = ce, e[14] = de) : de = e[14];
  const pe = F.align,
    ye = F.alignOffset;
  let ue;
  e[15] !== A || e[16] !== F.collisionAvoidance ? (ue = A ? F.collisionAvoidance : {
    side: "none",
    align: "shift",
    fallbackAxisSide: "none"
  }, e[15] = A, e[16] = F.collisionAvoidance, e[17] = ue) : ue = e[17];
  const ge = H.className,
    we = F.positionMethod,
    Ce = F.side,
    Ae = F.sideOffset;
  let Se;
  e[18] !== B ? (Se = {
    ...H.style,
    ...B
  }, e[18] = B, e[19] = Se) : Se = e[19];
  const je = R ? "Escape" : void 0;
  let He;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (He = yQt(), e[20] = He) : He = e[20];
  let Ue;
  e[21] !== le || e[22] !== Q || e[23] !== I || e[24] !== g || e[25] !== b || e[26] !== m || e[27] !== k || e[28] !== p ? (Ue = _n(bDe, cZt, SLr, GQ, p !== void 0 && ALr(p), Q && NLr, !le && !Q && TLr, m !== void 0 && $Lr(m), b !== void 0 && ILr(b), g !== void 0 && RLr(g), k, I && $Qt.dismissClosingPopup), e[21] = le, e[22] = Q, e[23] = I, e[24] = g, e[25] = b, e[26] = m, e[27] = k, e[28] = p, e[29] = Ue) : Ue = e[29];
  let et;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (et = _n(ELr), e[30] = et) : et = e[30];
  let ut;
  e[31] !== a ? (ut = Oo("div", {
    "data-component": "menu-popup-content",
    ...et,
    children: Oo(t3, {
      children: a
    })
  }), e[31] = a, e[32] = ut) : ut = e[32];
  let nt;
  e[33] !== ne || e[34] !== ut ? (nt = Oo(uQt.Provider, {
    value: ne,
    children: ut
  }), e[33] = ne, e[34] = ut, e[35] = nt) : nt = e[35];
  let Ve;
  e[36] !== oe || e[37] !== nt ? (Ve = Oo(lQt.Provider, {
    value: oe,
    children: nt
  }), e[36] = oe, e[37] = nt, e[38] = Ve) : Ve = e[38];
  let Ie;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (Ie = Oo(AQt, {
    ref: ie
  }), e[39] = Ie) : Ie = e[39];
  let De;
  e[40] !== s || e[41] !== L || e[42] !== X || e[43] !== P || e[44] !== te || e[45] !== je || e[46] !== Ue || e[47] !== Ve ? (De = Yz(xd.Popup, {
    ref: X,
    "aria-label": s,
    "data-block-global-shortcuts": je,
    "data-component": "search-menu-popup",
    ...L,
    initialFocus: te,
    finalFocus: P,
    ...BAi,
    ...He,
    ...Ue,
    children: [Ve, Ie]
  }), e[40] = s, e[41] = L, e[42] = X, e[43] = P, e[44] = te, e[45] = je, e[46] = Ue, e[47] = Ve, e[48] = De) : De = e[48];
  let Ze;
  e[49] !== F.align || e[50] !== F.alignOffset || e[51] !== F.positionMethod || e[52] !== F.side || e[53] !== F.sideOffset || e[54] !== ue || e[55] !== Se || e[56] !== De ? (Ze = Oo(xd.Positioner, {
    align: pe,
    alignOffset: ye,
    collisionAvoidance: ue,
    collisionPadding: 12,
    className: ge,
    "data-component": "search-menu-positioner",
    positionMethod: we,
    side: Ce,
    sideOffset: Ae,
    style: Se,
    children: De
  }), e[49] = F.align, e[50] = F.alignOffset, e[51] = F.positionMethod, e[52] = F.side, e[53] = F.sideOffset, e[54] = ue, e[55] = Se, e[56] = De, e[57] = Ze) : Ze = e[57];
  let Ge;
  return e[58] !== de || e[59] !== Ze ? (Ge = Yz(VEt, {
    children: [de, Ze]
  }), e[58] = de, e[59] = Ze, e[60] = Ge) : Ge = e[60], Ge;
}
i(qVr, "SearchMenuContentPortal");
function UVr(r) {
  return r.preventDefault();
}
i(UVr, "_temp");
var iMi = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown", "Enter", "Tab", "Escape"]),
  aMi = new Set(["ArrowLeft", "ArrowRight", "Home", "End"]),
  oMi = 28,
  sMi = 13;
function GVr(r) {
  const e = r.ownerDocument.defaultView;
  e !== null && (Object.getOwnPropertyDescriptor(e.HTMLInputElement.prototype, "value")?.set?.call(r, ""), r.dispatchEvent(new e.Event("input", {
    bubbles: !0
  })));
}
i(GVr, "clearSearchInput");
function WVr(r, e, a, s) {
  if (r.key === "Escape" && !r.nativeEvent.isComposing && !r.metaKey && !r.ctrlKey && !r.altKey && !r.shiftKey && r.currentTarget.value !== "") {
    r.preventBaseUIHandler(), r.preventDefault(), r.stopPropagation(), GVr(r.currentTarget);
    return;
  }
  if (r.key === " " && !r.nativeEvent.isComposing && !r.metaKey && !r.ctrlKey && !r.altKey && a()) {
    r.preventDefault(), r.stopPropagation();
    return;
  }
  const l = s === "rtl" ? "ArrowLeft" : "ArrowRight";
  if (r.key === "Enter" && e()) {
    r.preventDefault(), r.stopPropagation();
    return;
  }
  if (r.key === l) {
    const u = r.currentTarget,
      p = u.value.length;
    if (u.selectionStart === p && u.selectionEnd === p && e()) {
      r.preventDefault(), r.stopPropagation();
      return;
    }
  }
  iMi.has(r.key) || r.metaKey || r.ctrlKey || r.altKey || r.stopPropagation();
}
i(WVr, "handleSearchInputKeyDown");
function HVr(r, {
  direction: e,
  openHighlightedSubmenu: a,
  toggleHighlighted: s
}) {
  if (r.target !== r.currentTarget || r.metaKey || r.ctrlKey || r.altKey || r.shiftKey) return;
  const l = e === "rtl" ? "ArrowLeft" : "ArrowRight";
  ((r.key === "Enter" || r.key === l) && a() || r.key === " " && s()) && (r.preventBaseUIHandler(), r.preventDefault(), r.stopPropagation());
}
i(HVr, "handleSearchListKeyDown");
function IQt(r, e) {
  return r.selectionStart === e && r.selectionEnd === e;
}
i(IQt, "collapsedCaretAt");
function VVr(r, e) {
  if (r.key === "Enter" && (r.nativeEvent.isComposing || r.nativeEvent.keyCode === 229)) {
    r.nativeEvent.stopImmediatePropagation(), r.stopPropagation();
    return;
  }
  if (r.altKey || r.ctrlKey || r.metaKey || r.nativeEvent.isComposing || !aMi.has(r.key)) return;
  const a = r.currentTarget;
  if (a.value.length === 0) return;
  const s = e === "rtl" ? "ArrowRight" : "ArrowLeft",
    l = e === "rtl" ? "ArrowLeft" : "ArrowRight",
    u = e === "rtl" ? a.value.length : 0;
  r.key === s && IQt(a, u) || r.key === l && IQt(a, a.value.length) || (r.nativeEvent.stopImmediatePropagation(), r.stopPropagation());
}
i(VVr, "handleSearchInputKeyDownCapture");
function ZVr({
  placeholder: r = "Search\u2026",
  leading: e = Oo(Mn, {
    name: "search",
    "aria-hidden": !0
  }),
  "aria-label": a,
  ref: s
}) {
  const l = Bd(),
    {
      inputRef: u,
      openHighlightedSubmenu: p,
      requestRootDismissFromTab: m,
      toggleHighlighted: b
    } = T1("Input"),
    g = ev([u, s]);
  return Oo("div", {
    "data-component": "search-menu-input",
    ..._n(PLr),
    children: Oo(LZt, {
      leading: e,
      scope: "search-menu-input",
      children: Oo(xd.Input, {
        ref: g,
        "aria-label": a ?? "Search menu items",
        onKeyDown: _ => {
          if (_.key === "Tab") {
            m(_.nativeEvent);
            return;
          }
          WVr(_, p, b, l);
        },
        placeholder: r,
        render: Oo(Xy.Input, {
          autoComplete: "off",
          onKeyDownCapture: _ => VVr(_, l)
        })
      })
    })
  });
}
i(ZVr, "SearchMenuInput");
function KVr(r) {
  const e = Sb(24),
    {
      children: a,
      footer: s
    } = r,
    {
      ariaLabel: l,
      listId: u
    } = lVr("List"),
    p = Bd(),
    {
      catalog: m,
      hasFilterableCatalog: b,
      listRef: g,
      openHighlightedSubmenu: _,
      toggleHighlighted: k,
      virtualization: x
    } = T1("List");
  if (x !== null && typeof a != "function") throw new Error("SearchMenu virtualization requires function children in SearchMenu.List");
  let C;
  if (typeof a == "function" && x !== null) e: switch (m.type) {
    case "flat":
      {
        let R;
        e[0] !== a ? (R = Oo(YVr, {
          children: a
        }), e[0] = a, e[1] = R) : R = e[1], C = R;
        break e;
      }
    case "grouped":
      {
        const R = _Xn(s) && s.type === MQt ? s.props.group.id : void 0;
        let M;
        e[2] !== a || e[3] !== R ? (M = Oo(QVr, {
          footerGroupId: R,
          children: a
        }), e[2] = a, e[3] = R, e[4] = M) : M = e[4], C = M;
        break e;
      }
    default:
      C = m;
  } else if (typeof a == "function") {
    let R;
    e[5] !== a ? (R = Oo(NQt, {
      children: Oo(xd.Collection, {
        children: a
      })
    }), e[5] = a, e[6] = R) : R = e[6], C = R;
  } else {
    let R;
    e[7] !== a ? (R = Oo(NQt, {
      children: a
    }), e[7] = a, e[8] = R) : R = e[8], C = R;
  }
  let E;
  e[9] !== C || e[10] !== a || e[11] !== s || e[12] !== b ? (E = b && typeof a != "function" ? Yz(RQt, {
    children: [C, s]
  }) : Yz(VEt, {
    children: [typeof a == "function" ? Oo(dQt.Provider, {
      value: null,
      children: C
    }) : C, b && s != null ? Oo(RQt, {
      children: s
    }) : s]
  }), e[9] = C, e[10] = a, e[11] = s, e[12] = b, e[13] = E) : E = e[13];
  const A = E;
  let $;
  e[14] !== p || e[15] !== _ || e[16] !== k ? ($ = i(R => {
    HVr(R, {
      direction: p,
      openHighlightedSubmenu: _,
      toggleHighlighted: k
    });
  }, "t2"), e[14] = p, e[15] = _, e[16] = k, e[17] = $) : $ = e[17];
  let I;
  return e[18] !== l || e[19] !== A || e[20] !== u || e[21] !== g || e[22] !== $ ? (I = Oo(fVr, {
    children: Oo(xd.List, {
      ref: g,
      "aria-label": l,
      "data-component": "search-menu-list",
      id: u,
      onKeyDown: $,
      className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-s83m0k ui-2lwn1j ui-1k57tk5 ui-1t137rt",
      children: A
    })
  }), e[18] = l, e[19] = A, e[20] = u, e[21] = g, e[22] = $, e[23] = I) : I = e[23], I;
}
i(KVr, "SearchMenuList");
function NQt(r) {
  const e = Sb(8),
    {
      children: a
    } = r,
    s = vXn(null),
    [l, u] = kXn(!0);
  let p, m;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = i(() => {
    const x = s.current;
    if (x === null) return;
    const C = i(() => {
      u(x.childElementCount > 0);
    }, "update");
    C();
    const E = new MutationObserver(C);
    return E.observe(x, {
      childList: !0
    }), () => E.disconnect();
  }, "t1"), m = [], e[0] = p, e[1] = m) : (p = e[0], m = e[1]), fyi(p, m);
  const b = !l;
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = _n(ZQ, MLr), e[2] = g) : g = e[2];
  let _;
  e[3] !== a ? (_ = Oo("div", {
    ref: s,
    "data-component": "search-menu-scroll-content",
    ...g,
    children: a
  }), e[3] = a, e[4] = _) : _ = e[4];
  let k;
  return e[5] !== b || e[6] !== _ ? (k = Oo(Qbe, {
    hidden: b,
    children: _
  }), e[5] = b, e[6] = _, e[7] = k) : k = e[7], k;
}
i(NQt, "SearchMenuListScroll");
function XVr(r) {
  return typeof r == "object" && r !== null && "id" in r && typeof r.id == "string" && "items" in r && Array.isArray(r.items);
}
i(XVr, "isSearchMenuGroup");
function RQt(r) {
  const e = Sb(7),
    {
      children: a
    } = r,
    s = xd.useFilteredItems(),
    {
      catalog: l
    } = T1("List");
  let u;
  e: switch (l.type) {
    case "flat":
      {
        let b;
        e[0] !== s ? (b = new Set(s), e[0] = s, e[1] = b) : b = e[1], u = b;
        break e;
      }
    case "grouped":
      {
        let b;
        if (e[2] !== s) {
          b = new Set();
          for (const g of s) if (XVr(g)) for (const _ of g.items) b.add(_);
          e[2] = s, e[3] = b;
        } else b = e[3];
        u = b;
        break e;
      }
    default:
      {
        const b = l;
        throw new Error(`Unsupported SearchMenu catalog: ${b}`);
      }
  }
  const p = u;
  let m;
  return e[4] !== a || e[5] !== p ? (m = Oo(dQt.Provider, {
    value: p,
    children: a
  }), e[4] = a, e[5] = p, e[6] = m) : m = e[6], m;
}
i(RQt, "SearchMenuStaticItems");
function YVr(r) {
  const e = Sb(7),
    {
      children: a
    } = r,
    {
      virtualization: s,
      virtualizerRef: l
    } = T1("List"),
    u = xd.useFilteredItems();
  if (s === null) throw new Error("SearchMenu virtualized items require Root virtualization");
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = _n(ZQ), e[0] = p) : p = e[0];
  const m = p;
  let b;
  return e[1] !== a || e[2] !== u || e[3] !== s.estimateSize || e[4] !== s.getItemKey || e[5] !== l ? (b = Oo(iVr, {
    contentClassName: m.className,
    contentStyle: m.style,
    estimateSize: s.estimateSize,
    getItemKey: s.getItemKey,
    items: u,
    virtualizerRef: l,
    children: a
  }), e[1] = a, e[2] = u, e[3] = s.estimateSize, e[4] = s.getItemKey, e[5] = l, e[6] = b) : b = e[6], b;
}
i(YVr, "SearchMenuVirtualizedItems");
function JVr(r) {
  const e = Sb(7),
    {
      showDivider: a,
      title: s
    } = r;
  let l;
  e[0] !== a ? (l = a ? Oo(ODe, {
    hideWhenFirst: !1,
    scope: "search-menu"
  }) : null, e[0] = a, e[1] = l) : l = e[1];
  let u;
  e[2] !== s ? (u = s !== null ? Oo(e1e, {
    label: Oo("span", {
      ..._n(jDe),
      children: Oo("span", {
        children: s
      })
    }),
    scope: "search-menu"
  }) : null, e[2] = s, e[3] = u) : u = e[3];
  let p;
  return e[4] !== l || e[5] !== u ? (p = Yz("div", {
    "aria-hidden": "true",
    "data-component": "search-menu-virtualized-group-header",
    role: "presentation",
    children: [l, u]
  }), e[4] = l, e[5] = u, e[6] = p) : p = e[6], p;
}
i(JVr, "SearchMenuVirtualizedGroupHeader");
function QVr(r) {
  const e = Sb(13),
    {
      children: a,
      footerGroupId: s
    } = r,
    {
      catalog: l,
      virtualization: u,
      virtualizerRef: p
    } = T1("List"),
    m = xd.useFilteredItems();
  if (u === null) throw new Error("SearchMenu virtualized items require Root virtualization");
  if (l.type !== "grouped") throw new Error("SearchMenu grouped virtualized items require a grouped catalog");
  const b = u.getItemKey;
  let g;
  if (e[0] !== l.groups || e[1] !== m || e[2] !== s || e[3] !== b) {
    g = [];
    let E;
    if (e[5] !== l.groups) {
      E = new Map();
      for (const A of l.groups) E.set(A.id, A.title);
      e[5] = l.groups, e[6] = E;
    } else E = e[6];
    for (const A of m) {
      if (A.items.length === 0 || A.id === s) continue;
      const $ = E.get(A.id),
        I = {
          key: A.id,
          label: $
        },
        R = g.length === 0,
        M = $ !== void 0,
        P = M || !R;
      for (const [j, L] of A.items.entries()) g.push({
        group: I,
        item: L,
        key: b(L),
        before: P && j === 0 ? Oo(JVr, {
          showDivider: !R,
          title: M ? $ : null
        }) : void 0,
        beforeEstimateSize: P && j === 0 ? (M ? oMi : 0) + (R ? 0 : sMi) : void 0
      });
    }
    e[0] = l.groups, e[1] = m, e[2] = s, e[3] = b, e[4] = g;
  } else g = e[4];
  const _ = g;
  let k;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (k = _n(ZQ), e[7] = k) : k = e[7];
  const x = k;
  let C;
  return e[8] !== a || e[9] !== _ || e[10] !== u.estimateSize || e[11] !== p ? (C = Oo(sQt, {
    contentClassName: x.className,
    contentStyle: x.style,
    estimateSize: u.estimateSize,
    rows: _,
    virtualizerRef: p,
    children: a
  }), e[8] = a, e[9] = _, e[10] = u.estimateSize, e[11] = p, e[12] = C) : C = e[12], C;
}
i(QVr, "SearchMenuVirtualizedGroupedItems");
function eZr(r) {
  const e = Sb(3),
    {
      children: a,
      group: s
    } = r;
  if (s !== void 0) {
    let l;
    return e[0] !== a || e[1] !== s ? (l = Oo(tZr, {
      group: s,
      children: a
    }), e[0] = a, e[1] = s, e[2] = l) : l = e[2], l;
  }
  return a;
}
i(eZr, "SearchMenuScrollArea");
function tZr(r) {
  const e = Sb(5),
    {
      children: a,
      group: s
    } = r,
    l = X1e("ScrollArea", s);
  if (l.items.length === 0) return null;
  let u;
  e[0] !== a ? (u = Oo(xd.Collection, {
    children: a
  }), e[0] = a, e[1] = u) : u = e[1];
  let p;
  return e[2] !== l.items || e[3] !== u ? (p = Oo(xd.Group, {
    items: l.items,
    role: "presentation",
    children: u
  }), e[2] = l.items, e[3] = u, e[4] = p) : p = e[4], p;
}
i(tZr, "SearchMenuGroupedItems");
function X1e(r, e, a) {
  const s = Sb(3),
    {
      allowVirtualization: l
    } = a === void 0 ? {} : a,
    u = l === void 0 ? !1 : l,
    {
      catalog: p,
      virtualization: m
    } = T1(r),
    b = xd.useFilteredItems();
  if (!u && m !== null) throw new Error(`SearchMenu.${r} is not supported with virtualization; all groups render through the SearchMenu.List function child`);
  if (p.type !== "grouped" || !p.groups.includes(e)) throw new Error(`SearchMenu.${r} group must come from Root groups`);
  let g;
  return s[0] !== b || s[1] !== e ? (g = b.find(_ => _.id === e.id) ?? {
    id: e.id,
    items: []
  }, s[0] = b, s[1] = e, s[2] = g) : g = s[2], g;
}
i(X1e, "useSearchMenuFilteredGroup");
function MQt(r) {
  const e = Sb(8),
    {
      children: a,
      group: s,
      ref: l
    } = r,
    {
      catalog: u,
      virtualization: p
    } = T1("Footer");
  let m;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (m = {
    allowVirtualization: !0
  }, e[0] = m) : m = e[0];
  const b = X1e("Footer", s, m);
  if (p !== null && u.type === "grouped" && u.groups.at(-1) !== s) throw new Error("SearchMenu.Footer group must be the last Root group with virtualization");
  if (b.items.length === 0) return null;
  const g = b.items;
  let _;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (_ = _n(jLr, dZt), e[1] = _) : _ = e[1];
  let k;
  e[2] !== a ? (k = Oo(xd.Collection, {
    children: a
  }), e[2] = a, e[3] = k) : k = e[3];
  let x;
  return e[4] !== b.items || e[5] !== l || e[6] !== k ? (x = Oo(xd.Group, {
    ref: l,
    "data-component": "search-menu-footer",
    items: g,
    role: "presentation",
    ..._,
    children: k
  }), e[4] = b.items, e[5] = l, e[6] = k, e[7] = x) : x = e[7], x;
}
i(MQt, "SearchMenuFooter");
function nZr(r) {
  const e = Sb(12),
    {
      children: a,
      group: s,
      title: l,
      trailing: u,
      ref: p
    } = r,
    m = X1e("Section", s);
  if (m.items.length === 0) return null;
  const b = l === void 0 ? s.title : l;
  let g;
  e[0] !== b || e[1] !== u ? (g = b != null && b !== !1 ? Oo(e1e, {
    label: Oo(xd.GroupLabel, {
      ..._n(jDe),
      children: Oo("span", {
        children: b
      })
    }),
    scope: "search-menu",
    trailing: u
  }) : null, e[0] = b, e[1] = u, e[2] = g) : g = e[2];
  const _ = g;
  let k;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (k = Oo(ODe, {
    scope: "search-menu"
  }), e[3] = k) : k = e[3];
  const x = m.items;
  let C;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (C = _n(dZt), e[4] = C) : C = e[4];
  let E;
  e[5] !== a ? (E = Oo(xd.Collection, {
    children: a
  }), e[5] = a, e[6] = E) : E = e[6];
  let A;
  return e[7] !== m.items || e[8] !== _ || e[9] !== p || e[10] !== E ? (A = Yz(VEt, {
    children: [k, Yz(xd.Group, {
      ref: p,
      "data-search-menu-section": !0,
      items: x,
      ...C,
      children: [_, E]
    })]
  }), e[7] = m.items, e[8] = _, e[9] = p, e[10] = E, e[11] = A) : A = e[11], A;
}
i(nZr, "SearchMenuSection");
function rZr() {
  const r = Sb(1);
  let e;
  return r[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Oo(ODe, {
    scope: "search-menu"
  }), r[0] = e) : e = r[0], e;
}
i(rZr, "SearchMenuSectionDivider");
function iZr(r) {
  const e = Sb(6),
    {
      children: a,
      trailing: s
    } = r;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = _n(jDe), e[0] = l) : l = e[0];
  let u;
  e[1] !== a ? (u = Oo("span", {
    ...l,
    children: Oo("span", {
      children: a
    })
  }), e[1] = a, e[2] = u) : u = e[2];
  let p;
  return e[3] !== u || e[4] !== s ? (p = Oo(e1e, {
    label: u,
    scope: "search-menu",
    trailing: s
  }), e[3] = u, e[4] = s, e[5] = p) : p = e[5], p;
}
i(iZr, "SearchMenuSectionTitle");
function PQt(r) {
  const e = Sb(5),
    {
      children: a,
      ref: s
    } = r;
  let l;
  e[0] !== a ? (l = a != null && a !== !1 ? Oo("div", {
    "data-component": "search-menu-status-list",
    ..._n(ZQ),
    children: Oo("div", {
      "data-component": "search-menu-status-row",
      ..._n(nMi, DDe, $Qt.emptyStatus),
      children: Oo(HC, {
        children: a
      })
    })
  }) : null, e[0] = a, e[1] = l) : l = e[1];
  let u;
  return e[2] !== s || e[3] !== l ? (u = Oo(xd.Status, {
    ref: s,
    "data-component": "search-menu-status",
    children: l
  }), e[2] = s, e[3] = l, e[4] = u) : u = e[4], u;
}
i(PQt, "SearchMenuStatus");
function aZr(r) {
  const e = Sb(4),
    {
      children: a,
      group: s,
      ref: l
    } = r;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    allowVirtualization: !0
  }, e[0] = u) : u = e[0];
  const m = X1e("GroupEmptyState", s, u).items.length === 0 ? a : null;
  let b;
  return e[1] !== l || e[2] !== m ? (b = Oo(PQt, {
    ref: l,
    children: m
  }), e[1] = l, e[2] = m, e[3] = b) : b = e[3], b;
}
i(aZr, "SearchMenuGroupEmptyState");
function oZr(r) {
  const e = Sb(7),
    {
      children: a,
      ref: s
    } = r;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = _n(ZQ, MLr), e[0] = l) : l = e[0];
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = _n(rMi, DDe, $Qt.emptyStatus), e[1] = u) : u = e[1];
  let p;
  e[2] !== a ? (p = Oo("div", {
    "data-component": "search-menu-empty-row",
    ...u,
    children: Oo(HC, {
      children: a
    })
  }), e[2] = a, e[3] = p) : p = e[3];
  let m;
  return e[4] !== s || e[5] !== p ? (m = Oo(xd.Empty, {
    ref: s,
    "data-component": "search-menu-empty",
    ...l,
    children: p
  }), e[4] = s, e[5] = p, e[6] = m) : m = e[6], m;
}
i(oZr, "SearchMenuEmptyState");
var mn = {
  Root: IVr,
  Trigger: zVr,
  Content: BVr,
  Input: ZVr,
  List: KVr,
  ScrollArea: eZr,
  Footer: MQt,
  Section: nZr,
  SectionDivider: rZr,
  SectionTitle: iZr,
  GroupEmptyState: aZr,
  Status: PQt,
  Item: _Vr,
  ItemIndicator: _Qt,
  ToggleItem: vVr,
  EmptyState: oZr,
  SubMenu: CVr,
  SubMenuTrigger: LVr,
  SubMenuContent: FVr,
  SubMenuSearchContent: OVr,
  MenuSubMenu: RVr
};
g1();
var mOe = "__any_team__",
  fOe = "__any_status__",
  Y1e = "__any_project__",
  sZr = {
    id: "any",
    items: [mOe]
  },
  jQt = {
    id: "any-status",
    items: [fOe]
  },
  cZr = {
    id: "any-project",
    items: [Y1e]
  };
function lZr(r, e) {
  return r.length === 0 ? "Any Team" : r.length === 1 ? e.find(a => a.id === r[0])?.name ?? "1 team" : `${r.length} teams`;
}
i(lZr, "getTeamLabel");
function uZr(r, e) {
  return r === void 0 || r === "" ? "Any Project" : e.find(a => a.id === r)?.name ?? "1 project";
}
i(uZr, "getProjectLabel");
function LQt(r, e, a, s) {
  if (r === Y1e) return e.trim() === "";
  const l = e.trim().toLowerCase();
  if (l === "") return !0;
  const u = (a.get(r)?.name ?? r).toLowerCase(),
    p = (s.get(r) ?? "").toLowerCase();
  return u.includes(l) || p.includes(l);
}
i(LQt, "matchesLinearProjectFilter");
function DQt(r, e) {
  return (e.length === 0 ? r : r.filter(s => e.includes(s.id))).map(s => ({
    teamId: s.id,
    teamName: s.name,
    projects: s.projects ?? []
  })).filter(s => s.projects.length > 0);
}
i(DQt, "getScopedProjectGroups");
function FQt(r, e) {
  return (e.length === 0 ? r : r.filter(s => e.includes(s.id))).map(s => ({
    teamId: s.id,
    teamName: s.name,
    statuses: s.states ?? []
  })).filter(s => s.statuses.length > 0);
}
i(FQt, "getScopedStatusGroups");
function dZr(r, e) {
  return new Set(FQt(r, e).flatMap(a => a.statuses.map(s => s.id)));
}
i(dZr, "getScopedStatusIds");
function pZr(r, e) {
  return (e.length === 0 ? r : r.filter(s => e.includes(s.id))).every(s => s.states !== void 0);
}
i(pZr, "hasCompleteScopedStatusData");
function mZr(r, e) {
  return r.length === 0 ? "Any status" : r.length === 1 ? e.find(a => a.id === r[0])?.name ?? "1 status" : `${r.length} statuses`;
}
i(mZr, "getStatusLabel");
function OQt(r) {
  const e = JTe(22),
    {
      trigger: a,
      data: s,
      linearTeams: l,
      onUpdate: u
    } = r,
    p = s.eventType === "end_of_cycle",
    m = s.eventType === "status_changed";
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = Rc(oc, {
    children: "in"
  }), e[0] = b) : b = e[0];
  let g;
  e[1] !== s || e[2] !== l || e[3] !== u || e[4] !== a ? (g = Rc(fZr, {
    trigger: a,
    data: s,
    linearTeams: l,
    onUpdate: u
  }), e[1] = s, e[2] = l, e[3] = u, e[4] = a, e[5] = g) : g = e[5];
  let _;
  e[6] !== s || e[7] !== p || e[8] !== l || e[9] !== u || e[10] !== a ? (_ = !p && G_(ZEt, {
    children: [Rc(oc, {
      children: "in"
    }), Rc(AZr, {
      trigger: a,
      data: s,
      linearTeams: l,
      onUpdate: u
    })]
  }), e[6] = s, e[7] = p, e[8] = l, e[9] = u, e[10] = a, e[11] = _) : _ = e[11];
  let k;
  e[12] !== s || e[13] !== m || e[14] !== l || e[15] !== u || e[16] !== a ? (k = m && G_(ZEt, {
    children: [Rc(oc, {
      children: "to"
    }), Rc(vZr, {
      trigger: a,
      data: s,
      linearTeams: l,
      onUpdate: u
    })]
  }), e[12] = s, e[13] = m, e[14] = l, e[15] = u, e[16] = a, e[17] = k) : k = e[17];
  let x;
  return e[18] !== g || e[19] !== _ || e[20] !== k ? (x = G_(ZEt, {
    children: [b, g, _, k]
  }), e[18] = g, e[19] = _, e[20] = k, e[21] = x) : x = e[21], x;
}
i(OQt, "InlineLinearConfig");
function fZr(r) {
  const e = JTe(57),
    {
      trigger: a,
      data: s,
      linearTeams: l,
      onUpdate: u
    } = r,
    [p, m] = XX(!1),
    [b, g] = XX(""),
    _ = l.flatMap(_Zr);
  let k;
  e[0] !== l ? (k = l.map(wZr), e[0] = l, e[1] = k) : k = e[1];
  let x;
  e[2] !== k ? (x = {
    id: "teams",
    items: k
  }, e[2] = k, e[3] = x) : x = e[3];
  const C = x;
  let E;
  e[4] !== C ? (E = [sZr, C], e[4] = C, e[5] = E) : E = e[5];
  const A = E;
  let $;
  if (e[6] !== l) {
    $ = new Map();
    for (const de of l) $.set(de.id, de);
    e[6] = l, e[7] = $;
  } else $ = e[7];
  const I = $;
  let R;
  e[8] !== s || e[9] !== l || e[10] !== u || e[11] !== a ? (R = i(de => {
    const pe = DQt(l, de),
      ye = new Set(pe.flatMap(bZr)),
      ue = s.projectIds.filter(Ae => ye.has(Ae)).slice(0, 1);
    let ge = s.statusIds;
    if (pZr(l, de)) {
      const Ae = dZr(l, de);
      ge = s.statusIds.filter(Se => Ae.has(Se));
    }
    let we = QFe(a, s, de);
    const Ce = {
      ...s,
      teamIds: de,
      projectIds: ue
    };
    we = fee(we, Ce, ue), we = eOe(we, Ce, ge), u(we);
  }, "t4"), e[8] = s, e[9] = l, e[10] = u, e[11] = a, e[12] = R) : R = e[12];
  const M = R;
  let P;
  e[13] !== s || e[14] !== u || e[15] !== a ? (P = i(() => {
    const de = {
      ...s,
      teamIds: [],
      projectIds: []
    };
    let pe = QFe(a, s, []);
    pe = fee(pe, de, []), pe = eOe(pe, de, s.statusIds), u(pe);
  }, "t5"), e[13] = s, e[14] = u, e[15] = a, e[16] = P) : P = e[16];
  const j = P;
  let L;
  e[17] !== s.teamIds || e[18] !== l ? (L = lZr(s.teamIds, l), e[17] = s.teamIds, e[18] = l, e[19] = L) : L = e[19];
  const z = L,
    B = b.trim().length > 0,
    F = l.length === 0 && !B ? "No teams available" : null,
    q = _.length === 0 && l.length > 0 ? "No projects found in connected teams" : null;
  let H;
  e[20] !== I ? (H = i(de => de === mOe ? "Any Team" : I.get(de)?.name ?? de, "t7"), e[20] = I, e[21] = H) : H = e[21];
  let Z;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (Z = i(de => {
    m(de), de || g("");
  }, "t8"), e[22] = Z) : Z = e[22];
  let V;
  e[23] !== M ? (V = i(de => {
    M(de.filter(hZr));
  }, "t9"), e[23] = M, e[24] = V) : V = e[24];
  let K;
  e[25] !== z ? (K = Rc(mn.Trigger, {
    children: Rc(Rs, {
      label: z,
      "aria-label": z,
      truncateLabel: !0
    })
  }), e[25] = z, e[26] = K) : K = e[26];
  let X;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (X = Rc(mn.Input, {
    "aria-label": "Search Linear teams",
    placeholder: "Search teams..."
  }), e[27] = X) : X = e[27];
  let J;
  e[28] !== s.teamIds.length || e[29] !== j ? (J = Rc(mn.Section, {
    group: sZr,
    title: null,
    children: de => Rc(mn.Item, {
      value: de,
      onSelect: pe => {
        pe.preventDefault(), j();
      },
      trailing: s.teamIds.length === 0 ? Rc(Mn, {
        name: "check"
      }) : void 0,
      children: "Any Team"
    }, de)
  }), e[28] = s.teamIds.length, e[29] = j, e[30] = J) : J = e[30];
  let te;
  e[31] !== I ? (te = i(de => Rc(mn.Item, {
    value: de,
    trailing: Rc(mn.ItemIndicator, {
      variant: "checkbox"
    }),
    children: Rc("span", {
      ..._n(wC.root),
      children: I.get(de)?.name ?? de
    })
  }, de), "t13"), e[31] = I, e[32] = te) : te = e[32];
  let ne;
  e[33] !== te || e[34] !== C ? (ne = Rc(mn.Section, {
    group: C,
    title: null,
    children: te
  }), e[33] = te, e[34] = C, e[35] = ne) : ne = e[35];
  let ie;
  e[36] !== J || e[37] !== ne ? (ie = G_(mn.List, {
    children: [J, ne]
  }), e[36] = J, e[37] = ne, e[38] = ie) : ie = e[38];
  let W;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (W = Rc(mn.EmptyState, {
    children: "No teams found"
  }), e[39] = W) : W = e[39];
  let oe;
  e[40] !== F ? (oe = F === null ? null : Rc("div", {
    className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-4b2ntj ui-11wthnw ui-1ja60sm",
    children: F
  }), e[40] = F, e[41] = oe) : oe = e[41];
  let le;
  e[42] !== q ? (le = q === null ? null : Rc("div", {
    className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-4b2ntj ui-11wthnw ui-1ja60sm",
    children: q
  }), e[42] = q, e[43] = le) : le = e[43];
  let Q;
  e[44] !== ie || e[45] !== oe || e[46] !== le ? (Q = G_(mn.Content, {
    "aria-label": "Linear teams",
    width: 280,
    maxHeight: 420,
    children: [X, ie, W, oe, le]
  }), e[44] = ie, e[45] = oe, e[46] = le, e[47] = Q) : Q = e[47];
  let ce;
  return e[48] !== s.teamIds || e[49] !== A || e[50] !== p || e[51] !== b || e[52] !== K || e[53] !== Q || e[54] !== H || e[55] !== V ? (ce = G_(mn.Root, {
    filter: gZr,
    groups: A,
    inputValue: b,
    itemToStringLabel: H,
    mode: "multiple",
    onInputValueChange: g,
    onOpenChange: Z,
    onValueChange: V,
    open: p,
    value: s.teamIds,
    children: [K, Q]
  }), e[48] = s.teamIds, e[49] = A, e[50] = p, e[51] = b, e[52] = K, e[53] = Q, e[54] = H, e[55] = V, e[56] = ce) : ce = e[56], ce;
}
i(fZr, "InlineLinearTeamsSelect");
function hZr(r) {
  return r !== mOe;
}
i(hZr, "_temp6");
function gZr(r, e, a) {
  return r === mOe ? e.trim() === "" : (a?.(r) ?? r).toLowerCase().includes(e.trim().toLowerCase());
}
i(gZr, "_temp5");
function bZr(r) {
  return r.projects.map(yZr);
}
i(bZr, "_temp4");
function yZr(r) {
  return r.id;
}
i(yZr, "_temp3");
function wZr(r) {
  return r.id;
}
i(wZr, "_temp2");
function _Zr(r) {
  return r.projects ?? [];
}
i(_Zr, "_temp");