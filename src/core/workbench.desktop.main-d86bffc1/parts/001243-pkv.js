function pkv(e) {
  const t = G$(7),
    {
      children: n,
      disabled: i,
      nativeButton: r
    } = e,
    {
      triggerRef: s
    } = Sq("Trigger");
  let o;
  t[0] !== s ? (o = u => {
    s.current = u;
  }, t[0] = s, t[1] = o) : o = t[1];
  const a = o;
  if (!Fvu(n)) return n;
  const c = r ?? (typeof n.type == "string" ? n.type === "button" : !0);
  let l;
  return t[2] !== n || t[3] !== i || t[4] !== a || t[5] !== c ? (l = r_(M9s, {
    disabled: i,
    nativeButton: c,
    ref: a,
    render: n
  }), t[2] = n, t[3] = i, t[4] = a, t[5] = c, t[6] = l) : l = t[6], l;
}
function mkv(e) {
  const t = G$(5),
    i = U6() ?? void 0;
  let r;
  t[0] !== e ? (r = r_(gkv, {
    ...e
  }), t[0] = e, t[1] = r) : r = t[1];
  let s;
  return t[2] !== i || t[3] !== r ? (s = r_(N9s, {
    container: i,
    children: r
  }), t[2] = i, t[3] = r, t[4] = s) : s = t[4], s;
}
function gkv(e) {
  const t = G$(61),
    {
      children: n,
      "aria-label": i,
      placement: r,
      offset: s,
      width: o,
      minWidth: a,
      maxWidth: c,
      maxHeight: l,
      flip: u,
      surfaceStyle: h,
      ref: p
    } = e,
    g = r === void 0 ? "bottom-start" : r,
    f = s === void 0 ? 4 : s,
    v = u === void 0 ? !0 : u,
    {
      inputRef: b,
      isDismissClosing: y,
      isOpen: w,
      listRef: E,
      resolveFinalFocus: x
    } = Sq("Content");
  let A;
  t[0] !== y ? (A = y ? {
    "data-instant": "dismiss"
  } : {}, t[0] = y, t[1] = A) : A = t[1];
  const M = A,
    {
      zIndex: D,
      portalLayerStyles: L
    } = Uee("popover", !0),
    O = UZe(g, f, !1);
  let F;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (F = K_t(Y_t, y1n, X_t), t[2] = F) : F = t[2];
  const H = F,
    B = dkv(),
    G = Bvu(null);
  let j;
  t[3] !== p ? (j = [G, p], t[3] = p, t[4] = j) : j = t[4];
  const q = sq(j);
  let z;
  t[5] !== b || t[6] !== E ? (z = dt => {
    const et = b.current;
    return et !== null ? dt === "touch" ? G.current : et : E.current ?? G.current;
  }, t[5] = b, t[6] = E, t[7] = z) : z = t[7];
  const Y = z,
    [Z, X] = Uvu(null);
  let K;
  t[8] !== i || t[9] !== B ? (K = {
    ariaLabel: i,
    listId: B
  }, t[8] = i, t[9] = B, t[10] = K) : K = t[10];
  const Q = K,
    te = o !== void 0,
    ee = !te && (a !== void 0 || c !== void 0);
  let ne;
  t[11] !== D ? (ne = Pn(nMi, D !== null && iMi(D - 1)), t[11] = D, t[12] = ne) : ne = t[12];
  let oe;
  t[13] !== ne ? (oe = r_(O9s, {
    "data-component": "search-menu-backdrop",
    onMouseDown: fkv,
    ...ne
  }), t[13] = ne, t[14] = oe) : oe = t[14];
  const ce = O.align,
    le = O.alignOffset;
  let ue;
  t[15] !== v || t[16] !== O.collisionAvoidance ? (ue = v ? O.collisionAvoidance : {
    side: "none",
    align: "shift",
    fallbackAxisSide: "none"
  }, t[15] = v, t[16] = O.collisionAvoidance, t[17] = ue) : ue = t[17];
  const de = H.className,
    pe = O.positionMethod,
    fe = O.side,
    me = O.sideOffset;
  let Ce;
  t[18] !== L ? (Ce = {
    ...H.style,
    ...L
  }, t[18] = L, t[19] = Ce) : Ce = t[19];
  const ye = w ? "Escape" : void 0;
  let ke;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (ke = fvu(), t[20] = ke) : ke = t[20];
  let Re;
  t[21] !== te || t[22] !== ee || t[23] !== y || t[24] !== l || t[25] !== c || t[26] !== a || t[27] !== h || t[28] !== o ? (Re = Pn(_1n, QRi, mks, OZe, o !== void 0 && fks(o), ee && yks, !te && !ee && vks, a !== void 0 && _ks(a), c !== void 0 && bks(c), l !== void 0 && Sks(l), h, y && Q9i.dismissClosingPopup), t[21] = te, t[22] = ee, t[23] = y, t[24] = l, t[25] = c, t[26] = a, t[27] = h, t[28] = o, t[29] = Re) : Re = t[29];
  let Ne;
  t[30] === Symbol.for("react.memo_cache_sentinel") ? (Ne = Pn(gks), t[30] = Ne) : Ne = t[30];
  let Ke;
  t[31] !== n ? (Ke = r_("div", {
    "data-component": "menu-popup-content",
    ...Ne,
    children: r_(LI, {
      children: n
    })
  }), t[31] = n, t[32] = Ke) : Ke = t[32];
  let qe;
  t[33] !== Z || t[34] !== Ke ? (qe = r_(W9i.Provider, {
    value: Z,
    children: Ke
  }), t[33] = Z, t[34] = Ke, t[35] = qe) : qe = t[35];
  let je;
  t[36] !== Q || t[37] !== qe ? (je = r_(H9i.Provider, {
    value: Q,
    children: qe
  }), t[36] = Q, t[37] = qe, t[38] = je) : je = t[38];
  let it;
  t[39] === Symbol.for("react.memo_cache_sentinel") ? (it = r_(Nvu, {
    ref: X
  }), t[39] = it) : it = t[39];
  let Ge;
  t[40] !== i || t[41] !== M || t[42] !== q || t[43] !== x || t[44] !== Y || t[45] !== ye || t[46] !== Re || t[47] !== je ? (Ge = USt(A9i, {
    ref: q,
    "aria-label": i,
    "data-block-global-shortcuts": ye,
    "data-component": "search-menu-popup",
    ...M,
    initialFocus: Y,
    finalFocus: x,
    ...lvu,
    ...ke,
    ...Re,
    children: [je, it]
  }), t[40] = i, t[41] = M, t[42] = q, t[43] = x, t[44] = Y, t[45] = ye, t[46] = Re, t[47] = je, t[48] = Ge) : Ge = t[48];
  let Xe;
  t[49] !== O.align || t[50] !== O.alignOffset || t[51] !== O.positionMethod || t[52] !== O.side || t[53] !== O.sideOffset || t[54] !== ue || t[55] !== Ce || t[56] !== Ge ? (Xe = r_(F9s, {
    align: ce,
    alignOffset: le,
    collisionAvoidance: ue,
    collisionPadding: 12,
    className: de,
    "data-component": "search-menu-positioner",
    positionMethod: pe,
    side: fe,
    sideOffset: me,
    style: Ce,
    children: Ge
  }), t[49] = O.align, t[50] = O.alignOffset, t[51] = O.positionMethod, t[52] = O.side, t[53] = O.sideOffset, t[54] = ue, t[55] = Ce, t[56] = Ge, t[57] = Xe) : Xe = t[57];
  let Be;
  return t[58] !== oe || t[59] !== Xe ? (Be = USt(u6s, {
    children: [oe, Xe]
  }), t[58] = oe, t[59] = Xe, t[60] = Be) : Be = t[60], Be;
}
function fkv(e) {
  return e.preventDefault();
}
function vkv(e) {
  const t = e.ownerDocument.defaultView;
  t !== null && (Object.getOwnPropertyDescriptor(t.HTMLInputElement.prototype, "value")?.set?.call(e, ""), e.dispatchEvent(new t.Event("input", {
    bubbles: !0
  })));
}
function _kv(e, t, n, i) {
  if (e.key === "Escape" && !e.nativeEvent.isComposing && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey && e.currentTarget.value !== "") {
    e.preventBaseUIHandler(), e.preventDefault(), e.stopPropagation(), vkv(e.currentTarget);
    return;
  }
  if (e.key === " " && !e.nativeEvent.isComposing && !e.metaKey && !e.ctrlKey && !e.altKey && n()) {
    e.preventDefault(), e.stopPropagation();
    return;
  }
  const r = i === "rtl" ? "ArrowLeft" : "ArrowRight";
  if (e.key === "Enter" && t()) {
    e.preventDefault(), e.stopPropagation();
    return;
  }
  if (e.key === r) {
    const s = e.currentTarget,
      o = s.value.length;
    if (s.selectionStart === o && s.selectionEnd === o && t()) {
      e.preventDefault(), e.stopPropagation();
      return;
    }
  }
  zvu.has(e.key) || e.metaKey || e.ctrlKey || e.altKey || e.stopPropagation();
}
function bkv(e, {
  direction: t,
  openHighlightedSubmenu: n,
  toggleHighlighted: i
}) {
  if (e.target !== e.currentTarget || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const r = t === "rtl" ? "ArrowLeft" : "ArrowRight";
  ((e.key === "Enter" || e.key === r) && n() || e.key === " " && i()) && (e.preventBaseUIHandler(), e.preventDefault(), e.stopPropagation());
}
function $vu(e, t) {
  return e.selectionStart === t && e.selectionEnd === t;
}
function ykv(e, t) {
  if (e.key === "Enter" && (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229)) {
    e.nativeEvent.stopImmediatePropagation(), e.stopPropagation();
    return;
  }
  if (e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent.isComposing || !Kvu.has(e.key)) return;
  const n = e.currentTarget;
  if (n.value.length === 0) return;
  const i = t === "rtl" ? "ArrowRight" : "ArrowLeft",
    r = t === "rtl" ? "ArrowLeft" : "ArrowRight",
    s = t === "rtl" ? n.value.length : 0;
  e.key === i && $vu(n, s) || e.key === r && $vu(n, n.value.length) || (e.nativeEvent.stopImmediatePropagation(), e.stopPropagation());
}
function Skv({
  placeholder: e = "Search\u2026",
  leading: t = r_(ki, {
    name: "search",
    "aria-hidden": !0
  }),
  "aria-label": n,
  ref: i
}) {
  const r = IM(),
    {
      inputRef: s,
      openHighlightedSubmenu: o,
      requestRootDismissFromTab: a,
      toggleHighlighted: c
    } = Sq("Input"),
    l = sq([s, i]);
  return r_("div", {
    "data-component": "search-menu-input",
    ...Pn(wks),
    children: r_(SXl, {
      leading: t,
      scope: "search-menu-input",
      children: r_(R9s, {
        ref: l,
        "aria-label": n ?? "Search menu items",
        onKeyDown: u => {
          if (u.key === "Tab") {
            a(u.nativeEvent);
            return;
          }
          _kv(u, o, c, r);
        },
        placeholder: e,
        render: r_(m_.Input, {
          autoComplete: "off",
          onKeyDownCapture: u => ykv(u, r)
        })
      })
    })
  });
}
function kkv(e) {
  const t = G$(24),
    {
      children: n,
      footer: i
    } = e,
    {
      ariaLabel: r,
      listId: s
    } = gSv("List"),
    o = IM(),
    {
      catalog: a,
      hasFilterableCatalog: c,
      listRef: l,
      openHighlightedSubmenu: u,
      toggleHighlighted: h,
      virtualization: p
    } = Sq("List");
  if (p !== null && typeof n != "function") throw new Error("SearchMenu virtualization requires function children in SearchMenu.List");
  let g;
  if (typeof n == "function" && p !== null) e: switch (a.type) {
    case "flat":
      {
        let w;
        t[0] !== n ? (w = r_(Ckv, {
          children: n
        }), t[0] = n, t[1] = w) : w = t[1], g = w;
        break e;
      }
    case "grouped":
      {
        const w = Fvu(i) && i.type === Gvu ? i.props.group.id : void 0;
        let E;
        t[2] !== n || t[3] !== w ? (E = r_(Ekv, {
          footerGroupId: w,
          children: n
        }), t[2] = n, t[3] = w, t[4] = E) : E = t[4], g = E;
        break e;
      }
    default:
      g = a;
  } else if (typeof n == "function") {
    let w;
    t[5] !== n ? (w = r_(Hvu, {
      children: r_(uRn, {
        children: n
      })
    }), t[5] = n, t[6] = w) : w = t[6], g = w;
  } else {
    let w;
    t[7] !== n ? (w = r_(Hvu, {
      children: n
    }), t[7] = n, t[8] = w) : w = t[8], g = w;
  }
  let f;
  t[9] !== g || t[10] !== n || t[11] !== i || t[12] !== c ? (f = c && typeof n != "function" ? USt(Wvu, {
    children: [g, i]
  }) : USt(u6s, {
    children: [typeof n == "function" ? r_(G9i.Provider, {
      value: null,
      children: g
    }) : g, c && i != null ? r_(Wvu, {
      children: i
    }) : i]
  }), t[9] = g, t[10] = n, t[11] = i, t[12] = c, t[13] = f) : f = t[13];
  const v = f;
  let b;
  t[14] !== o || t[15] !== u || t[16] !== h ? (b = w => {
    bkv(w, {
      direction: o,
      openHighlightedSubmenu: u,
      toggleHighlighted: h
    });
  }, t[14] = o, t[15] = u, t[16] = h, t[17] = b) : b = t[17];
  let y;
  return t[18] !== r || t[19] !== v || t[20] !== s || t[21] !== l || t[22] !== b ? (y = r_(kSv, {
    children: r_(P9s, {
      ref: l,
      "aria-label": r,
      "data-component": "search-menu-list",
      id: s,
      onKeyDown: b,
      className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-s83m0k ui-2lwn1j ui-1k57tk5 ui-1t137rt",
      children: v
    })
  }), t[18] = r, t[19] = v, t[20] = s, t[21] = l, t[22] = b, t[23] = y) : y = t[23], y;
}
function Hvu(e) {
  const t = G$(8),
    {
      children: n
    } = e,
    i = Bvu(null),
    [r, s] = Uvu(!0);
  let o, a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    const p = i.current;
    if (p === null) return;
    const g = () => {
      s(p.childElementCount > 0);
    };
    g();
    const f = new MutationObserver(g);
    return f.observe(p, {
      childList: !0
    }), () => f.disconnect();
  }, a = [], t[0] = o, t[1] = a) : (o = t[0], a = t[1]), hkv(o, a);
  const c = !r;
  let l;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = Pn(Z_t, kks), t[2] = l) : l = t[2];
  let u;
  t[3] !== n ? (u = r_("div", {
    ref: i,
    "data-component": "search-menu-scroll-content",
    ...l,
    children: n
  }), t[3] = n, t[4] = u) : u = t[4];
  let h;
  return t[5] !== c || t[6] !== u ? (h = r_(hMi, {
    hidden: c,
    children: u
  }), t[5] = c, t[6] = u, t[7] = h) : h = t[7], h;
}
function wkv(e) {
  return typeof e == "object" && e !== null && "id" in e && typeof e.id == "string" && "items" in e && Array.isArray(e.items);
}
function Wvu(e) {
  const t = G$(7),
    {
      children: n
    } = e,
    i = O9i(),
    {
      catalog: r
    } = Sq("List");
  let s;
  e: switch (r.type) {
    case "flat":
      {
        let c;
        t[0] !== i ? (c = new Set(i), t[0] = i, t[1] = c) : c = t[1], s = c;
        break e;
      }
    case "grouped":
      {
        let c;
        if (t[2] !== i) {
          c = new Set();
          for (const l of i) if (wkv(l)) for (const u of l.items) c.add(u);
          t[2] = i, t[3] = c;
        } else c = t[3];
        s = c;
        break e;
      }
    default:
      {
        const c = r;
        throw new Error(`Unsupported SearchMenu catalog: ${c}`);
      }
  }
  const o = s;
  let a;
  return t[4] !== n || t[5] !== o ? (a = r_(G9i.Provider, {
    value: o,
    children: n
  }), t[4] = n, t[5] = o, t[6] = a) : a = t[6], a;
}
function Ckv(e) {
  const t = G$(7),
    {
      children: n
    } = e,
    {
      virtualization: i,
      virtualizerRef: r
    } = Sq("List"),
    s = O9i();
  if (i === null) throw new Error("SearchMenu virtualized items require Root virtualization");
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = Pn(Z_t), t[0] = o) : o = t[0];
  const a = o;
  let c;
  return t[1] !== n || t[2] !== s || t[3] !== i.estimateSize || t[4] !== i.getItemKey || t[5] !== r ? (c = r_(aSv, {
    contentClassName: a.className,
    contentStyle: a.style,
    estimateSize: i.estimateSize,
    getItemKey: i.getItemKey,
    items: s,
    virtualizerRef: r,
    children: n
  }), t[1] = n, t[2] = s, t[3] = i.estimateSize, t[4] = i.getItemKey, t[5] = r, t[6] = c) : c = t[6], c;
}
function Tkv(e) {
  const t = G$(7),
    {
      showDivider: n,
      title: i
    } = e;
  let r;
  t[0] !== n ? (r = n ? r_(GPs, {
    hideWhenFirst: !1,
    scope: "search-menu"
  }) : null, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = i !== null ? r_(GOi, {
    label: r_("span", {
      ...Pn(b1n),
      children: r_("span", {
        children: i
      })
    }),
    scope: "search-menu"
  }) : null, t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = USt("div", {
    "aria-hidden": "true",
    "data-component": "search-menu-virtualized-group-header",
    role: "presentation",
    children: [r, s]
  }), t[4] = r, t[5] = s, t[6] = o) : o = t[6], o;
}
function Ekv(e) {
  const t = G$(13),
    {
      children: n,
      footerGroupId: i
    } = e,
    {
      catalog: r,
      virtualization: s,
      virtualizerRef: o
    } = Sq("List"),
    a = O9i();
  if (s === null) throw new Error("SearchMenu virtualized items require Root virtualization");
  if (r.type !== "grouped") throw new Error("SearchMenu grouped virtualized items require a grouped catalog");
  const c = s.getItemKey;
  let l;
  if (t[0] !== r.groups || t[1] !== a || t[2] !== i || t[3] !== c) {
    l = [];
    let f;
    if (t[5] !== r.groups) {
      f = new Map();
      for (const v of r.groups) f.set(v.id, v.title);
      t[5] = r.groups, t[6] = f;
    } else f = t[6];
    for (const v of a) {
      if (v.items.length === 0 || v.id === i) continue;
      const b = f.get(v.id),
        y = {
          key: v.id,
          label: b
        },
        w = l.length === 0,
        E = b !== void 0,
        x = E || !w;
      for (const [A, M] of v.items.entries()) l.push({
        group: y,
        item: M,
        key: c(M),
        before: x && A === 0 ? r_(Tkv, {
          showDivider: !w,
          title: E ? b : null
        }) : void 0,
        beforeEstimateSize: x && A === 0 ? (E ? Yvu : 0) + (w ? 0 : Xvu) : void 0
      });
    }
    t[0] = r.groups, t[1] = a, t[2] = i, t[3] = c, t[4] = l;
  } else l = t[4];
  const u = l;
  let h;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (h = Pn(Z_t), t[7] = h) : h = t[7];
  const p = h;
  let g;
  return t[8] !== n || t[9] !== u || t[10] !== s.estimateSize || t[11] !== o ? (g = r_(ovu, {
    contentClassName: p.className,
    contentStyle: p.style,
    estimateSize: s.estimateSize,
    rows: u,
    virtualizerRef: o,
    children: n
  }), t[8] = n, t[9] = u, t[10] = s.estimateSize, t[11] = o, t[12] = g) : g = t[12], g;
}
function Ikv(e) {
  const t = G$(3),
    {
      children: n,
      group: i
    } = e;
  if (i !== void 0) {
    let r;
    return t[0] !== n || t[1] !== i ? (r = r_(xkv, {
      group: i,
      children: n
    }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
  }
  return n;
}
function xkv(e) {
  const t = G$(5),
    {
      children: n,
      group: i
    } = e,
    r = Z9i("ScrollArea", i);
  if (r.items.length === 0) return null;
  let s;
  t[0] !== n ? (s = r_(uRn, {
    children: n
  }), t[0] = n, t[1] = s) : s = t[1];
  let o;
  return t[2] !== r.items || t[3] !== s ? (o = r_(c$t, {
    items: r.items,
    role: "presentation",
    children: s
  }), t[2] = r.items, t[3] = s, t[4] = o) : o = t[4], o;
}
function Z9i(e, t, n) {
  const i = G$(3),
    {
      allowVirtualization: r
    } = n === void 0 ? {} : n,
    s = r === void 0 ? !1 : r,
    {
      catalog: o,
      virtualization: a
    } = Sq(e),
    c = O9i();
  if (!s && a !== null) throw new Error(`SearchMenu.${e} is not supported with virtualization; all groups render through the SearchMenu.List function child`);
  if (o.type !== "grouped" || !o.groups.includes(t)) throw new Error(`SearchMenu.${e} group must come from Root groups`);
  let l;
  return i[0] !== c || i[1] !== t ? (l = c.find(u => u.id === t.id) ?? {
    id: t.id,
    items: []
  }, i[0] = c, i[1] = t, i[2] = l) : l = i[2], l;
}
function Gvu(e) {
  const t = G$(8),
    {
      children: n,
      group: i,
      ref: r
    } = e,
    {
      catalog: s,
      virtualization: o
    } = Sq("Footer");
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    allowVirtualization: !0
  }, t[0] = a) : a = t[0];
  const c = Z9i("Footer", i, a);
  if (o !== null && s.type === "grouped" && s.groups.at(-1) !== i) throw new Error("SearchMenu.Footer group must be the last Root group with virtualization");
  if (c.items.length === 0) return null;
  const l = c.items;
  let u;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (u = Pn(Cks, tMi), t[1] = u) : u = t[1];
  let h;
  t[2] !== n ? (h = r_(uRn, {
    children: n
  }), t[2] = n, t[3] = h) : h = t[3];
  let p;
  return t[4] !== c.items || t[5] !== r || t[6] !== h ? (p = r_(c$t, {
    ref: r,
    "data-component": "search-menu-footer",
    items: l,
    role: "presentation",
    ...u,
    children: h
  }), t[4] = c.items, t[5] = r, t[6] = h, t[7] = p) : p = t[7], p;
}
function Akv(e) {
  const t = G$(12),
    {
      children: n,
      group: i,
      title: r,
      trailing: s,
      ref: o
    } = e,
    a = Z9i("Section", i);
  if (a.items.length === 0) return null;
  const c = r === void 0 ? i.title : r;
  let l;
  t[0] !== c || t[1] !== s ? (l = c != null && c !== !1 ? r_(GOi, {
    label: r_(M9i, {
      ...Pn(b1n),
      children: r_("span", {
        children: c
      })
    }),
    scope: "search-menu",
    trailing: s
  }) : null, t[0] = c, t[1] = s, t[2] = l) : l = t[2];
  const u = l;
  let h;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = r_(GPs, {
    scope: "search-menu"
  }), t[3] = h) : h = t[3];
  const p = a.items;
  let g;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (g = Pn(tMi), t[4] = g) : g = t[4];
  let f;
  t[5] !== n ? (f = r_(uRn, {
    children: n
  }), t[5] = n, t[6] = f) : f = t[6];
  let v;
  return t[7] !== a.items || t[8] !== u || t[9] !== o || t[10] !== f ? (v = USt(u6s, {
    children: [h, USt(c$t, {
      ref: o,
      "data-search-menu-section": !0,
      items: p,
      ...g,
      children: [u, f]
    })]
  }), t[7] = a.items, t[8] = u, t[9] = o, t[10] = f, t[11] = v) : v = t[11], v;
}
function Rkv() {
  const e = G$(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = r_(GPs, {
    scope: "search-menu"
  }), e[0] = t) : t = e[0], t;
}
function Mkv(e) {
  const t = G$(6),
    {
      children: n,
      trailing: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Pn(b1n), t[0] = r) : r = t[0];
  let s;
  t[1] !== n ? (s = r_("span", {
    ...r,
    children: r_("span", {
      children: n
    })
  }), t[1] = n, t[2] = s) : s = t[2];
  let o;
  return t[3] !== s || t[4] !== i ? (o = r_(GOi, {
    label: s,
    scope: "search-menu",
    trailing: i
  }), t[3] = s, t[4] = i, t[5] = o) : o = t[5], o;
}
function jvu(e) {
  const t = G$(5),
    {
      children: n,
      ref: i
    } = e;
  let r;
  t[0] !== n ? (r = n != null && n !== !1 ? r_("div", {
    "data-component": "search-menu-status-list",
    ...Pn(Z_t),
    children: r_("div", {
      "data-component": "search-menu-status-row",
      ...Pn(Vvu, S1n, Q9i.emptyStatus),
      children: r_(hPe, {
        children: n
      })
    })
  }) : null, t[0] = n, t[1] = r) : r = t[1];
  let s;
  return t[2] !== i || t[3] !== r ? (s = r_(L9s, {
    ref: i,
    "data-component": "search-menu-status",
    children: r
  }), t[2] = i, t[3] = r, t[4] = s) : s = t[4], s;
}
function Dkv(e) {
  const t = G$(4),
    {
      children: n,
      group: i,
      ref: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    allowVirtualization: !0
  }, t[0] = s) : s = t[0];
  const a = Z9i("GroupEmptyState", i, s).items.length === 0 ? n : null;
  let c;
  return t[1] !== r || t[2] !== a ? (c = r_(jvu, {
    ref: r,
    children: a
  }), t[1] = r, t[2] = a, t[3] = c) : c = t[3], c;
}
function Pkv(e) {
  const t = G$(7),
    {
      children: n,
      ref: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Pn(Z_t, kks), t[0] = r) : r = t[0];
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = Pn(qvu, S1n, Q9i.emptyStatus), t[1] = s) : s = t[1];
  let o;
  t[2] !== n ? (o = r_("div", {
    "data-component": "search-menu-empty-row",
    ...s,
    children: r_(hPe, {
      children: n
    })
  }), t[2] = n, t[3] = o) : o = t[3];
  let a;
  return t[4] !== i || t[5] !== o ? (a = r_(W9s, {
    ref: i,
    "data-component": "search-menu-empty",
    ...r,
    children: o
  }), t[4] = i, t[5] = o, t[6] = a) : a = t[6], a;
}
var Vvu,
  qvu,
  Q9i,
  zvu,
  Kvu,
  Yvu,
  Xvu,
  Hk,
  d6s = W({
    "SearchMenu.js"() {
      "use strict";

      I(), G5(), Ac(), FZe(), h_e(), ide(), X9s(), sde(), Sde(), mMi(), hSv(), IXl(), myt(), qYl(), BSt(), V9i(), Evu(), e6s(), ekv(), Dvu(), ukv(), fyv(), $6(), xyv(), $ee(), Ryv(), xM(), Ffu(), Lyv(), JU(), gyv(), ip(), kfu(), kyv(), zyv(), Hfu(), Wfu(), Tyv(), qyv(), K9i(), Vvu = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, qvu = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Q9i = {
        emptyStatus: {
          kkrTdU: "ui-t0e3qv",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        dismissClosingPopup: {
          kfzvcC: "ui-67bb7w",
          $$css: !0
        }
      }, zvu = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown", "Enter", "Tab", "Escape"]), Kvu = new Set(["ArrowLeft", "ArrowRight", "Home", "End"]), Yvu = 28, Xvu = 13, Hk = {
        Root: qSv,
        Trigger: pkv,
        Content: mkv,
        Input: Skv,
        List: kkv,
        ScrollArea: Ikv,
        Footer: Gvu,
        Section: Akv,
        SectionDivider: Rkv,
        SectionTitle: Mkv,
        GroupEmptyState: Dkv,
        Status: jvu,
        Item: RSv,
        ItemIndicator: Cvu,
        ToggleItem: MSv,
        EmptyState: Pkv,
        SubMenu: $Sv,
        SubMenuTrigger: okv,
        SubMenuContent: ckv,
        SubMenuSearchContent: lkv,
        MenuSubMenu: ZSv
      };
    }
  });
import { jsx as xG, jsxs as Lkv, Fragment as Nkv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as PJe } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Zvu(e) {
  return typeof e != "string" && "kind" in e;
}
function Okv(e, t) {
  const n = PJe(45),
    {
      displayConfiguration: i,
      contentConfiguration: r
    } = uy(),
    s = v9s();
  let o, a, c, l, u;
  if (n[0] !== s || n[1] !== r.hideAutoToggle || n[2] !== r.hideMaxToggle || n[3] !== r.hideMultiModelToggle || n[4] !== i || n[5] !== e) {
    o = VX(e);
    const M = o.length > 0;
    let D;
    n[11] !== r.hideAutoToggle || n[12] !== r.hideMaxToggle || n[13] !== r.hideMultiModelToggle || n[14] !== i || n[15] !== M ? (D = k9s({
      displayConfiguration: i,
      searching: M,
      effortFirstSubmenu: !0,
      hideAutoToggle: r.hideAutoToggle,
      hideMaxToggle: r.hideMaxToggle,
      hideMultiModelToggle: r.hideMultiModelToggle
    }), n[11] = r.hideAutoToggle, n[12] = r.hideMaxToggle, n[13] = r.hideMultiModelToggle, n[14] = i, n[15] = M, n[16] = D) : D = n[16];
    const {
      showAutoToggle: L,
      showMaxToggle: O,
      showMultiModelToggle: F,
      useLegacyAutoRow: H
    } = D;
    u = H;
    const B = G => VX(G).includes(o);
    a = L && s.visible && B(s.label), c = O && B(h6s), l = F && B(p6s), n[0] = s, n[1] = r.hideAutoToggle, n[2] = r.hideMaxToggle, n[3] = r.hideMultiModelToggle, n[4] = i, n[5] = e, n[6] = o, n[7] = a, n[8] = c, n[9] = l, n[10] = u;
  } else o = n[6], a = n[7], c = n[8], l = n[9], u = n[10];
  const h = l;
  let p;
  n[17] !== r.hideAutoToggle || n[18] !== i || n[19] !== o.length ? (p = o.length === 0 && d5s(i, r.hideAutoToggle), n[17] = r.hideAutoToggle, n[18] = i, n[19] = o.length, n[20] = p) : p = n[20];
  const g = p;
  let f;
  if (n[21] !== t || n[22] !== o) {
    let M;
    n[24] !== o ? (M = D => VX(D.label).includes(o), n[24] = o, n[25] = M) : M = n[25], f = t.filter(M).map(Fkv), n[21] = t, n[22] = o, n[23] = f;
  } else f = n[23];
  const v = f;
  let b;
  n[26] !== a || n[27] !== c || n[28] !== h || n[29] !== u ? (b = [], a && !u && b.push("auto"), c && b.push("max-mode"), h && b.push("multi-model"), n[26] = a, n[27] = c, n[28] = h, n[29] = u, n[30] = b) : b = n[30];
  let y;
  n[31] !== v ? (y = {
    id: "host-controls",
    items: v
  }, n[31] = v, n[32] = y) : y = n[32];
  let w;
  n[33] !== a || n[34] !== u ? (w = {
    id: "legacy-auto",
    items: a && u ? ["auto"] : []
  }, n[33] = a, n[34] = u, n[35] = w) : w = n[35];
  let E;
  n[36] !== b ? (E = {
    id: "toggles",
    items: b
  }, n[36] = b, n[37] = E) : E = n[37];
  let x;
  n[38] !== g ? (x = {
    id: "routed-model-view",
    items: g ? ["routed-model-view"] : []
  }, n[38] = g, n[39] = x) : x = n[39];
  let A;
  return n[40] !== y || n[41] !== w || n[42] !== E || n[43] !== x ? (A = [y, w, E, x], n[40] = y, n[41] = w, n[42] = E, n[43] = x, n[44] = A) : A = n[44], A;
}
function Fkv(e) {
  return {
    kind: "host-control",
    control: e
  };
}
function Bkv(e) {
  const t = PJe(2),
    {
      row: n
    } = e;
  let i;
  return t[0] !== n ? (i = xG(Hk.ToggleItem, {
    value: n,
    checked: n.control.checked,
    onCheckedChange: n.control.onCheckedChange,
    children: n.control.label
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function Ukv() {
  const e = PJe(15),
    t = v9s();
  let n;
  e[0] !== t.titleMarkdown ? (n = t.titleMarkdown === void 0 ? null : xG(R2, {
    children: t.titleMarkdown
  }), e[0] = t.titleMarkdown, e[1] = n) : n = e[1];
  const i = n;
  if (t.setToLastNamedModel === !0) {
    let s;
    e[2] !== t.isDefaultAuto ? (s = t.isDefaultAuto ? xG(ki, {
      name: "check",
      size: "sm"
    }) : void 0, e[2] = t.isDefaultAuto, e[3] = s) : s = e[3];
    let o;
    return e[4] !== t.disabled || e[5] !== t.select || e[6] !== s || e[7] !== i ? (o = xG(Hk.Item, {
      value: "auto",
      disabled: t.disabled,
      onSelect: t.select,
      trailing: s,
      children: i
    }), e[4] = t.disabled, e[5] = t.select, e[6] = s, e[7] = i, e[8] = o) : o = e[8], o;
  }
  let r;
  return e[9] !== t.checked || e[10] !== t.disabled || e[11] !== t.subtitle || e[12] !== t.toggle || e[13] !== i ? (r = xG(Hk.ToggleItem, {
    value: "auto",
    checked: t.checked,
    disabled: t.disabled,
    onCheckedChange: t.toggle,
    description: t.subtitle,
    children: i
  }), e[9] = t.checked, e[10] = t.disabled, e[11] = t.subtitle, e[12] = t.toggle, e[13] = i, e[14] = r) : r = e[14], r;
}
function $kv() {
  const e = PJe(7),
    t = Qgu();
  let n;
  e[0] !== t.tooltip ? (n = t.tooltip ? () => t.tooltip : void 0, e[0] = t.tooltip, e[1] = n) : n = e[1];
  let i;
  return e[2] !== t.checked || e[3] !== t.disabled || e[4] !== t.toggle || e[5] !== n ? (i = xG(Hk.ToggleItem, {
    value: "max-mode",
    checked: t.checked,
    disabled: t.disabled,
    onCheckedChange: t.toggle,
    tooltip: n,
    children: h6s
  }), e[2] = t.checked, e[3] = t.disabled, e[4] = t.toggle, e[5] = n, e[6] = i) : i = e[6], i;
}
function Hkv() {
  const e = PJe(7),
    t = efu();
  let n;
  e[0] !== t.tooltip ? (n = t.tooltip ? () => t.tooltip : void 0, e[0] = t.tooltip, e[1] = n) : n = e[1];
  let i;
  return e[2] !== t.checked || e[3] !== t.disabled || e[4] !== t.toggle || e[5] !== n ? (i = xG(Hk.ToggleItem, {
    value: "multi-model",
    checked: t.checked,
    disabled: t.disabled,
    onCheckedChange: t.toggle,
    tooltip: n,
    children: p6s
  }), e[2] = t.checked, e[3] = t.disabled, e[4] = t.toggle, e[5] = n, e[6] = i) : i = e[6], i;
}
function Wkv(e) {
  const t = PJe(7),
    {
      onEnterRoutedModelView: n
    } = e,
    {
      enterRoutedModelView: i,
      onInteraction: r
    } = uy();
  let s;
  t[0] !== i || t[1] !== n || t[2] !== r ? (s = c => {
    c.preventDefault(), n?.(), i(), r?.({
      kind: "viewChanged",
      from: "named",
      to: "routed"
    });
  }, t[0] = i, t[1] = n, t[2] = r, t[3] = s) : s = t[3];
  let o;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (o = xG(ki, {
    name: "chevron-right",
    color: "tertiary"
  }), t[4] = o) : o = t[4];
  let a;
  return t[5] !== s ? (a = xG(Hk.Item, {
    value: "routed-model-view",
    onSelect: s,
    trailing: o,
    children: Qvu
  }), t[5] = s, t[6] = a) : a = t[6], a;
}
function Gkv(e) {
  const t = PJe(22),
    {
      row: n
    } = e,
    {
      promotedSectionLayout: i,
      contentConfiguration: r
    } = uy(),
    {
      otherModelsExpanded: s,
      toggleOtherModelsExpanded: o,
      handleShowAllModels: a,
      handleAddModels: c
    } = g9s(r.onAddModels);
  if (n === "other-models") {
    let h;
    t[0] !== o ? (h = w => {
      w.preventDefault(), o();
    }, t[0] = o, t[1] = h) : h = t[1];
    const p = i?.otherModelsSectionUsageLabel,
      g = s ? "chevron-up" : "chevron-down";
    let f;
    t[2] !== g ? (f = xG(ki, {
      name: g,
      color: "tertiary"
    }), t[2] = g, t[3] = f) : f = t[3];
    let v;
    t[4] !== p || t[5] !== f ? (v = Lkv(Nkv, {
      children: [p, f]
    }), t[4] = p, t[5] = f, t[6] = v) : v = t[6];
    const b = i?.otherModelsSectionTitle;
    let y;
    return t[7] !== n || t[8] !== h || t[9] !== v || t[10] !== b ? (y = xG(Hk.Item, {
      value: n,
      priority: "tertiary",
      onSelect: h,
      trailing: v,
      children: b
    }), t[7] = n, t[8] = h, t[9] = v, t[10] = b, t[11] = y) : y = t[11], y;
  }
  if (n === "show-all-models") {
    let h;
    t[12] !== a ? (h = g => {
      g.preventDefault(), a();
    }, t[12] = a, t[13] = h) : h = t[13];
    let p;
    return t[14] !== n || t[15] !== h ? (p = xG(Hk.Item, {
      value: n,
      priority: "tertiary",
      onSelect: h,
      children: "Show all models\u2026"
    }), t[14] = n, t[15] = h, t[16] = p) : p = t[16], p;
  }
  let l;
  t[17] !== c ? (l = () => c?.(), t[17] = c, t[18] = l) : l = t[18];
  let u;
  return t[19] !== n || t[20] !== l ? (u = xG(Hk.Item, {
    value: n,
    priority: "tertiary",
    onSelect: l,
    children: "Add Models"
  }), t[19] = n, t[20] = l, t[21] = u) : u = t[21], u;
}
function jkv(e) {
  const t = PJe(7),
    {
      row: n,
      onEnterRoutedModelView: i
    } = e;
  switch (n) {
    case "auto":
      {
        let r;
        return t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = xG(Ukv, {}), t[0] = r) : r = t[0], r;
      }
    case "max-mode":
      {
        let r;
        return t[1] === Symbol.for("react.memo_cache_sentinel") ? (r = xG($kv, {}), t[1] = r) : r = t[1], r;
      }
    case "multi-model":
      {
        let r;
        return t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = xG(Hkv, {}), t[2] = r) : r = t[2], r;
      }
    case "routed-model-view":
      {
        let r;
        return t[3] !== i ? (r = xG(Wkv, {
          onEnterRoutedModelView: i
        }), t[3] = i, t[4] = r) : r = t[4], r;
      }
    case "other-models":
    case "show-all-models":
    case "add-models":
      {
        let r;
        return t[5] !== n ? (r = xG(Gkv, {
          row: n
        }), t[5] = n, t[6] = r) : r = t[6], r;
      }
    default:
      return n;
  }
}
var h6s,
  p6s,
  Qvu,
  Vkv = W({
    "CompactModelFlyoutRows.js"() {
      "use strict";

      I(), d8(), LPe(), G7t(), p9i(), UX(), w9s(), ifu(), d6s(), ip(), h6s = "MAX Mode", p6s = "Use Multiple Models", Qvu = "Auto";
    }
  });
import { jsx as qkv, jsxs as zkv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Kkv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function J9i(e) {
  const t = Kkv(3),
    {
      children: n
    } = e,
    {
      showNewModelsDot: i
    } = uy();
  if (!i) return n;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = qkv(n9s, {
    testId: "model-list-dismissible-dot"
  }), t[0] = r) : r = t[0];
  let s;
  return t[1] !== n ? (s = zkv("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-euugli",
    children: [n, r]
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
var e6i = W({
  "ModelListRowLabel.js"() {
    "use strict";

    I(), d8(), i9s();
  }
});
import { jsx as toe, jsxs as Jvu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as e_u } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Ykv, useLayoutEffect as t_u } from "./react-runtime/react/esm-index-production.js";